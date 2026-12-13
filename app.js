(() => {
  "use strict";

  const KEY = "marathonProgress.v3";
  const SEED_KEY = "marathonSeeded.v3";
  const OLD_KEY = "marathonProgress.v2";
  const PACK_KEY = "marathonPackList.v1";
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ---------- storage ----------
  function load(key) {
    try { return JSON.parse(localStorage.getItem(key)) || {}; } catch { return {}; }
  }
  function save(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch { /* storage unavailable */ }
  }
  let progress = load(KEY);

  // Carry over anything logged under the previous version: its Weeks 1–5 are now history weeks P1–P5.
  (function migrate() {
    let hasNew = false;
    try { hasNew = localStorage.getItem(KEY) !== null; } catch { /* ignore */ }
    if (hasNew) return;
    const old = load(OLD_KEY);
    for (const [id, val] of Object.entries(old)) {
      const m = /^w([1-5])-(\w+)$/.exec(id);
      if (m) progress[`p${m[1]}-${m[2]}`] = val;
    }
  })();

  // Mark runs/workouts completed before the tracker existed (once per device).
  (function seed() {
    let seeded = false;
    try { seeded = localStorage.getItem(SEED_KEY) === "1"; } catch { /* ignore */ }
    if (seeded) return;
    for (const id of PRE_COMPLETED) {
      if (!progress[id]) progress[id] = { done: true, preLogged: true };
    }
    save(KEY, progress);
    try { localStorage.setItem(SEED_KEY, "1"); } catch { /* ignore */ }
  })();

  // ---------- helpers ----------
  const todayISO = () => isoDate(new Date());
  const parseISO = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const fmtDate = (s) => parseISO(s).toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
  const fmtMi = (n) => (Math.round(n * 10) / 10).toString();
  const isDone = (r) => !!(progress[r.id] && progress[r.id].done);
  const loggedMiles = (r) => {
    const p = progress[r.id];
    if (!p || !p.done || r.type === "xtrain") return 0;
    const m = parseFloat(p.actualMiles);
    return isFinite(m) && m > 0 ? m : r.miles;
  };
  const sum = (arr, f) => arr.reduce((a, x) => a + f(x), 0);
  const typeLabel = { easy: "Easy", quality: "Quality", steady: "Steady · MP", long: "Long", race: "Half race", marathon: "Marathon", xtrain: "Cross train" };
  const miLabel = (r) => `${r.approx ? "≈" : ""}${fmtMi(r.miles)} mi`;

  function parseTime(str) {
    if (!str) return null;
    const parts = str.trim().split(":").map(Number);
    if (parts.some((n) => !isFinite(n))) return null;
    let s = 0;
    for (const p of parts) s = s * 60 + p;
    return parts.length >= 2 && s > 0 ? s : null;
  }
  function fmtPace(secPerMi) {
    const m = Math.floor(secPerMi / 60), s = Math.round(secPerMi % 60);
    return s === 60 ? `${m + 1}:00` : `${m}:${String(s).padStart(2, "0")}`;
  }
  function paceOf(p) {
    const t = parseTime(p && p.time), mi = parseFloat(p && p.actualMiles);
    return t && mi > 0 ? fmtPace(t / mi) : null;
  }

  // Key of the week containing today (e.g. "p5" or "w3").
  function currentWeek() {
    const t = todayISO();
    for (const w of WEEKS) {
      if (t <= w.items[w.items.length - 1].date) return w.key;
    }
    return WEEKS[WEEKS.length - 1].key;
  }

  // ---------- countdown ----------
  function renderCountdown() {
    const days = Math.ceil((parseISO(RACE.date) - parseISO(todayISO())) / 86400000);
    const wk = WEEK_BY_KEY[currentWeek()];
    const planStart = PLAN_WEEKS[0].items[0].date;
    const startDays = Math.ceil((parseISO(planStart) - parseISO(todayISO())) / 86400000);
    const phase = wk.history
      ? `<strong>${startDays > 0 ? `Plan starts in ${startDays}d` : "Plan starts today"}</strong><span>${fmtDate(planStart)} · 18-week block</span>`
      : `<strong>Week ${wk.num}</strong><span>of ${PLAN_WEEKS.length} · ${esc(wk.block)}</span>`;
    $("#countdown").innerHTML = `
      <div><strong>${days > 0 ? days : days === 0 ? "Today!" : "Done"}</strong><span>${days > 0 ? "days to race" : "race day"}</span></div>
      <div>${phase}</div>`;
  }

  // ---------- summary ----------
  function renderSummary() {
    const planned = sum(RUNS, (r) => r.miles);
    const done = RUNS.filter(isDone);
    const doneMi = sum(RUNS, loggedMiles);
    const plannedDoneMi = sum(done, (r) => r.miles);
    const pct = Math.min(100, Math.round((plannedDoneMi / planned) * 100));
    const C = 2 * Math.PI * 52;
    const fg = $("#ringFg");
    fg.style.strokeDasharray = C;
    fg.style.strokeDashoffset = C * (1 - pct / 100);
    fg.style.opacity = plannedDoneMi > 0 ? 1 : 0;
    $("#ringPct").textContent = pct + "%";

    // streak: consecutive completed runs counting back from the latest due run
    const t = todayISO();
    const due = RUNS.filter((r) => r.date <= t || isDone(r));
    let streak = 0;
    for (let i = due.length - 1; i >= 0; i--) {
      if (isDone(due[i])) streak++;
      else if (due[i].date === t) continue; // today's run not done yet doesn't break the streak
      else break;
    }
    const missed = RUNS.filter((r) => r.date < t && !isDone(r)).length;
    const longest = Math.max(0, ...done.filter((r) => ["long", "race", "marathon"].includes(r.type)).map(loggedMiles));
    const xDone = XTRAIN.filter(isDone).length;

    $("#stats").innerHTML = [
      [`${done.length} / ${RUNS.length}`, "runs completed"],
      [`${fmtMi(doneMi)} mi`, `logged of ${fmtMi(planned)} planned`],
      [`${xDone} / ${XTRAIN.length}`, "cross-training done"],
      [`${streak}`, streak === 1 ? "run streak" : "runs in a row"],
      [longest ? `${fmtMi(longest)} mi` : "—", "longest run so far"],
      [`${missed}`, "missed runs"],
    ].map(([v, l]) => `<div class="stat"><strong>${v}</strong><span>${l}</span></div>`).join("");
  }

  // ---------- next run ----------
  function renderNext() {
    const t = todayISO();
    const next = RUNS.find((r) => !isDone(r) && r.date >= t) || RUNS.find((r) => !isDone(r));
    const el = $("#nextRun");
    const todayX = XTRAIN.find((x) => x.date === t);
    const xLine = todayX
      ? `<p class="xt-today"><span class="pill t-xtrain">Cross train</span> Today: <b>${esc(todayX.workout)}</b> ${isDone(todayX) ? "✓ done" : `<button class="log-btn" data-toggle="${todayX.id}">Mark done</button>`}</p>`
      : "";
    if (!next) {
      el.className = "card next";
      el.innerHTML = `<span class="label">All done</span><h2>Every run complete. 🏅</h2><p>See you at the riverfront.</p>${xLine}`;
      return;
    }
    const isToday = next.date === t;
    const shoe = SHOES[next.shoe];
    const wk = WEEK_BY_KEY[next.weekKey];
    const longRun = wk.runs.find((r) => ["long", "race", "marathon"].includes(r.type));
    el.className = "card next" + (isToday ? " today" : "");
    el.innerHTML = `
      <span class="label">${isToday ? "Today's run" : next.date < t ? "Overdue run" : "Next run"} · ${wk.history ? "Pre-plan week " + wk.num : "Week " + wk.num}</span>
      <h2>${esc(next.title)} — ${miLabel(next)}</h2>
      <div class="grid">
        <div><b>When</b>${fmtDate(next.date)}</div>
        <div><b>Workout</b>${esc(next.workout)}</div>
        <div><b>Pace</b>${esc(next.pace)}</div>
        <div><b>Shoe</b><span class="shoe-badge" style="--c:${shoe.color}">${shoe.name}</span><br><small>${esc(next.why)}</small></div>
      </div>
      ${next.notes ? `<p class="week-note">${esc(next.notes)}</p>` : ""}
      <p class="focus"><b>This week:</b> ${esc(wk.focus)} <span class="hint">(${fmtMi(sum(wk.runs, (r) => r.miles))} mi planned${longRun ? ` · ${esc(longRun.title)} ${fmtMi(longRun.miles)} mi` : ""})</span></p>
      ${wk.note && next.type !== "xtrain" ? `<p class="week-note">${esc(wk.note)}</p>` : ""}
      ${xLine}
      <div class="btn-row"><button class="btn" data-log="${next.id}">✓ Log this run</button></div>`;
  }

  // ---------- chart ----------
  function renderChart() {
    const svg = $("#chart");
    const W = 720, H = 220, padL = 28, padB = 28, padT = 18;
    const max = 40;
    const bw = (W - padL - 10) / WEEKS.length;
    const y = (v) => H - padB - (Math.min(v, max) / max) * (H - padB - padT);
    const cw = currentWeek();
    let out = "";
    for (const g of [10, 20, 30, 40]) {
      out += `<line x1="${padL}" x2="${W}" y1="${y(g)}" y2="${y(g)}" stroke="currentColor" opacity=".08"/><text x="2" y="${y(g) + 4}">${g}</text>`;
    }
    const firstPlan = WEEKS.findIndex((w) => !w.history);
    if (firstPlan > 0) {
      const sx = padL + firstPlan * bw;
      out += `<line x1="${sx}" x2="${sx}" y1="${padT - 6}" y2="${H - padB}" stroke="currentColor" opacity=".25" stroke-dasharray="3 3"/>`;
      out += `<text x="${padL + 2}" y="${padT - 6}">completed base</text><text x="${sx + 4}" y="${padT - 6}">18-week plan →</text>`;
    }
    WEEKS.forEach((w, i) => {
      const training = w.runs.filter((r) => r.type !== "marathon");
      const trainMi = sum(training, (r) => r.miles);
      const doneMi = sum(training, loggedMiles);
      const x = padL + i * bw + bw * 0.15, bwi = bw * 0.7;
      out += `<rect class="bar-plan" x="${x}" y="${y(trainMi)}" width="${bwi}" height="${H - padB - y(trainMi)}" rx="3" opacity="${w.taper ? 0.6 : 1}"><title>${w.history ? "Pre-plan week " : "Week "}${w.num}: ${fmtMi(doneMi)} / ${fmtMi(trainMi)} mi</title></rect>`;
      if (doneMi > 0) out += `<rect class="bar-done" x="${x}" y="${y(doneMi)}" width="${bwi}" height="${H - padB - y(doneMi)}" rx="3"/>`;
      if (w.key === cw) out += `<rect class="bar-cur" x="${x - 2}" y="${y(trainMi) - 2}" width="${bwi + 4}" height="${H - padB - y(trainMi) + 4}" rx="4"/>`;
      out += `<text class="num" x="${x + bwi / 2}" y="${y(trainMi) - 5}" text-anchor="middle">${Math.round(trainMi)}</text>`;
      out += `<text x="${x + bwi / 2}" y="${H - 10}" text-anchor="middle">${w.label}</text>`;
      const lr = w.runs.find((r) => ["long", "race", "marathon"].includes(r.type));
      if (lr) out += `<circle class="dot" cx="${x + bwi / 2}" cy="${y(lr.miles)}" r="${isDone(lr) ? 5 : 3.5}" ${isDone(lr) ? "" : 'fill-opacity=".45"'}><title>${esc(lr.title)}: ${lr.miles} mi</title></circle>`;
    });
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.innerHTML = out;
  }

  // ---------- weeks ----------
  const openWeeks = new Set([currentWeek()]);
  function renderWeeks() {
    const t = todayISO();
    const cw = currentWeek();
    let html = "", lastBlock = "";
    for (const w of WEEKS) {
      if (w.block !== lastBlock) {
        const b = BLOCKS.find((x) => x.name === w.block);
        html += `<h3 class="block-title">${esc(b.name)} · ${b.weeks ? `Weeks ${b.weeks[0]}–${b.weeks[1]}` : b.dates} · ${esc(b.job)}</h3>`;
        lastBlock = w.block;
      }
      const planned = sum(w.runs, (r) => r.miles);
      const runsDone = w.runs.filter(isDone).length;
      const xDone = w.xtrain.filter(isDone).length;
      const plannedDone = sum(w.runs.filter(isDone), (r) => r.miles);
      const allDone = runsDone === w.runs.length && xDone === w.xtrain.length;
      const tags = [w.cutback ? "Cutback" : "", w.taper ? "Taper" : ""].filter(Boolean).join(" · ");
      html += `<details class="week${w.key === cw ? " current" : ""}${w.history ? " history" : ""}" data-week="${w.key}" ${openWeeks.has(w.key) ? "open" : ""}>
        <summary>
          <div class="wk-num">${w.label}</div>
          <div class="wk-main">
            <div class="dates">${w.dates}${w.key === cw ? " · this week" : ""}</div>
            <div class="meta">${fmtMi(planned)} mi · ${runsDone}/${w.runs.length} runs · ${xDone}/${w.xtrain.length} cross${tags ? " · " + tags : ""}</div>
            <div class="wk-bar"><i style="width:${(plannedDone / planned) * 100}%"></i></div>
          </div>
          <div class="wk-check">${allDone ? "✅" : ""}</div>
        </summary>
        <div class="wk-body">
          ${w.focus ? `<p class="focus">${esc(w.focus)}</p>` : ""}
          ${w.note ? `<p class="week-note">${esc(w.note)}</p>` : ""}
          ${w.items.map((r) => (r.type === "xtrain" ? xtrainHTML(r, t) : runHTML(r, t))).join("")}
        </div>
      </details>`;
    }
    $("#weeks").innerHTML = html;
  }

  function runHTML(r, t) {
    const p = progress[r.id] || {};
    const done = isDone(r);
    const missed = !done && r.date < t;
    const shoe = r.shoe ? SHOES[r.shoe] : null;
    const pace = paceOf(p);
    let logged = "";
    if (done) {
      const details = [p.time ? "in " + esc(p.time) : "", pace ? pace + " /mi" : "", p.feel ? "feel " + p.feel + "/5" : ""].filter(Boolean).join(" · ");
      logged = `<p class="logged">✓ ${fmtMi(loggedMiles(r))} mi${details ? " " + details : ""}${p.notes ? " — " + esc(p.notes) : ""}</p>`;
    }
    return `<div class="run${done ? " done" : ""}${missed ? " missed" : ""}">
      <button class="chk" data-toggle="${r.id}" aria-label="${done ? "Mark not done" : "Mark done"}: ${esc(r.title)} ${fmtDate(r.date)}">✓</button>
      <div class="run-info">
        <div class="run-head">
          <span class="date">${fmtDate(r.date)}</span>
          <span class="pill t-${r.type}">${typeLabel[r.type]}</span>
          ${shoe ? `<span class="shoe-badge" style="--c:${shoe.color}">${shoe.short}</span>` : ""}
          <span class="mi">${miLabel(r)}</span>
        </div>
        <p class="workout"><b>${esc(r.title)}:</b> ${esc(r.workout)}</p>
        <p class="pace">⏱ ${esc(r.pace)}</p>
        ${r.why ? `<p class="why">👟 ${esc(r.why)}</p>` : ""}
        ${r.notes ? `<p class="rnote">📌 ${esc(r.notes)}</p>` : ""}
        ${logged}
        <button class="log-btn" data-log="${r.id}">${done ? "Edit log" : "Log details"}</button>
      </div>
    </div>`;
  }

  function xtrainHTML(x, t) {
    const done = isDone(x);
    const missed = !done && x.date < t;
    return `<div class="run xt${done ? " done" : ""}${missed ? " missed" : ""}">
      <button class="chk" data-toggle="${x.id}" aria-label="${done ? "Mark not done" : "Mark done"}: cross train ${esc(x.workout)} ${fmtDate(x.date)}">✓</button>
      <div class="run-info">
        <div class="run-head">
          <span class="date">${fmtDate(x.date)}</span>
          <span class="pill t-xtrain">Cross train</span>
          <span class="workout">${esc(x.workout)}</span>
        </div>
      </div>
    </div>`;
  }

  // ---------- shoes ----------
  // Starting miles per shoe (as of Dec 13): user override in localStorage, else SHOE_START_MILES.
  const SHOE_START_KEY = "marathonShoeStart.v1";
  function shoeStart(key) {
    const o = load(SHOE_START_KEY);
    if (o[key] != null && o[key] !== "") return Number(o[key]);
    return SHOE_START_MILES[key];
  }

  function renderShoes() {
    const t = todayISO();
    $("#shoes").innerHTML = Object.entries(SHOES).map(([key, s]) => {
      const runs = RUNS.filter((r) => r.shoe === key);
      const start = shoeStart(key);
      const known = start != null && isFinite(start);
      const base = known ? start : 0;
      const logged = sum(runs, loggedMiles);
      const total = base + logged;
      const remainingPreRace = sum(runs.filter((r) => !isDone(r) && r.type !== "marathon"), (r) => r.miles);
      const raceMorning = total + remainingPreRace;
      const endOfPlan = total + sum(runs.filter((r) => !isDone(r)), (r) => r.miles);
      const nextRun = runs.find((r) => !isDone(r) && r.date >= t);
      const scale = 400;
      const status = !known
        ? "Enter this pair's current mileage for an accurate wear check."
        : total >= 400 ? "🔴 Retire this pair" : total >= 300 ? "🟠 Getting worn — order a replacement" : "🟢 Good";
      let projection;
      if (key === "zoomfly") {
        const [lo, hi] = RACE_SHOE_TARGET;
        const ok = raceMorning >= lo && raceMorning <= hi;
        projection = `<p class="proj ${ok ? "ok" : "warn"}">Projected on race morning: <b>≈${fmtMi(raceMorning)} mi</b> ${ok ? `✅ inside the ${lo} – ${hi} mi target` : `⚠️ outside the ${lo} – ${hi} mi target`}</p>`;
      } else {
        const warn = known && endOfPlan >= 300;
        projection = `<p class="proj ${warn ? "warn" : ""}">${known ? `Projected at the end of the plan: <b>≈${fmtMi(endOfPlan)} mi</b>${warn ? " — plan a replacement pair before then" : ""}` : `Plan adds ≈${fmtMi(sum(runs, (r) => r.miles))} mi to this pair.`}</p>`;
      }
      return `<div class="card shoe-card" style="--c:${s.color}">
        <h3><span>${s.name}</span><span class="pill" style="background:${s.color}">${runs.length} runs</span></h3>
        <p class="hint">${esc(s.role)}</p>
        <div class="meter">
          <span class="zone" style="left:75%;width:25%;background:repeating-linear-gradient(45deg,transparent 0 4px,rgba(214,69,69,.35) 4px 8px)"></span>
          <i style="width:${Math.min(100, (total / scale) * 100)}%"></i>
        </div>
        <div class="shoe-stats">
          <span><b>${known ? fmtMi(total) + " mi" : "?"}</b> on the shoe now</span>
          <span><b>${fmtMi(logged)} mi</b> logged since Dec 14</span>
          <span><b>${fmtMi(remainingPreRace)} mi</b> planned to go${key === "zoomfly" ? " before race day" : ""}</span>
        </div>
        <label class="start-mi">Miles on this pair at the start of the plan (Dec 13)
          <input type="number" min="0" step="1" data-shoe-start="${key}" value="${known ? start : ""}" placeholder="e.g. 120" />
        </label>
        <p><b>${status}</b></p>
        ${projection}
        ${nextRun ? `<p class="hint">Next: ${fmtDate(nextRun.date)} — ${esc(nextRun.title)}, ${miLabel(nextRun)}</p>` : ""}
      </div>`;
    }).join("");
  }

  // ---------- static reference ----------
  function table(el, head, rows) {
    $(el).innerHTML = `<thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody>`;
  }
  function renderReference() {
    table("#pacesTable", ["Effort", "Pace / mi", "How it should feel", "Where"], PACES.map((p) => [p.effort, p.pace, p.feel, p.use]));
    table("#racesTable", ["Date", "Race", "Where", "Verdict"], RACES);
    table("#splitsTable", ["Split", "Pace", "Clock", "Note"], SPLITS);
    $("#sideways").innerHTML = SIDEWAYS.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("");
    $("#raceMorning").innerHTML = RACE_MORNING.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("");
    const pack = load(PACK_KEY);
    $("#packList").innerHTML = PACK_LIST.map((item, i) =>
      `<li><label><input type="checkbox" data-pack="${i}" ${pack[i] ? "checked" : ""}/> ${esc(item)}</label></li>`).join("");
  }

  // ---------- render all ----------
  function renderAll() {
    renderCountdown();
    renderSummary();
    renderNext();
    renderChart();
    renderWeeks();
    renderShoes();
  }

  // ---------- interactions ----------
  function toggle(id) {
    const p = progress[id] || {};
    if (p.done) p.done = false;
    else { p.done = true; p.completedAt = new Date().toISOString(); }
    progress[id] = p;
    save(KEY, progress);
    renderAll();
  }

  // log dialog
  const dlg = $("#logDialog");
  let logId = null, logFeel = 0;
  const feelLabels = ["1 Rough", "2 Hard", "3 OK", "4 Good", "5 Great"];
  function updatePaceOut() {
    const pace = paceOf({ time: $("#logTime").value, actualMiles: $("#logMiles").value });
    $("#logPace").textContent = pace ? `Pace: ${pace} / mi` : "";
  }
  function renderFeel() {
    $("#feelBtns").innerHTML = feelLabels.map((l, i) => `<button type="button" data-feel="${i + 1}" class="${logFeel === i + 1 ? "on" : ""}">${l}</button>`).join("");
  }
  function openLog(id) {
    const r = RUNS.find((x) => x.id === id);
    if (!r) return;
    const p = progress[id] || {};
    logId = id;
    logFeel = p.feel || 0;
    $("#logTitle").textContent = `${r.title} — ${miLabel(r)}`;
    $("#logSub").textContent = [fmtDate(r.date), r.workout, r.shoe ? SHOES[r.shoe].name : ""].filter(Boolean).join(" · ");
    $("#logMiles").value = p.actualMiles != null ? p.actualMiles : r.miles;
    $("#logTime").value = p.time || "";
    $("#logNotes").value = p.notes || "";
    $("#logUndo").hidden = !p.done;
    renderFeel();
    updatePaceOut();
    if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
  }
  dlg.addEventListener("close", () => {
    if (!logId) return;
    const v = dlg.returnValue;
    const p = progress[logId] || {};
    if (v === "save") {
      const mi = parseFloat($("#logMiles").value);
      Object.assign(p, {
        done: true,
        actualMiles: isFinite(mi) ? mi : undefined,
        time: $("#logTime").value.trim(),
        feel: logFeel || undefined,
        notes: $("#logNotes").value.trim(),
        completedAt: p.completedAt || new Date().toISOString(),
      });
      progress[logId] = p;
    } else if (v === "undo") {
      p.done = false;
      progress[logId] = p;
    }
    save(KEY, progress);
    logId = null;
    renderAll();
  });
  $("#logMiles").addEventListener("input", updatePaceOut);
  $("#logTime").addEventListener("input", updatePaceOut);
  $("#feelBtns").addEventListener("click", (e) => {
    const b = e.target.closest("[data-feel]");
    if (!b) return;
    logFeel = Number(b.dataset.feel) === logFeel ? 0 : Number(b.dataset.feel);
    renderFeel();
  });

  document.addEventListener("click", (e) => {
    const tg = e.target.closest("[data-toggle]");
    if (tg) { toggle(tg.dataset.toggle); return; }
    const lg = e.target.closest("[data-log]");
    if (lg) { openLog(lg.dataset.log); return; }
    const tab = e.target.closest("[data-tab]");
    if (tab) {
      document.querySelectorAll("[data-tab]").forEach((b) => b.classList.toggle("active", b === tab));
      document.querySelectorAll(".tab-panel").forEach((p) => { p.hidden = p.id !== "tab-" + tab.dataset.tab; });
      if (tab.dataset.tab === "backup") $("#backupText").value = JSON.stringify({ v: 3, progress, pack: load(PACK_KEY), shoes: load(SHOE_START_KEY) });
    }
  });
  document.addEventListener("toggle", (e) => {
    const d = e.target;
    if (d.matches && d.matches("details.week")) {
      const w = d.dataset.week;
      d.open ? openWeeks.add(w) : openWeeks.delete(w);
    }
  }, true);
  document.addEventListener("change", (e) => {
    if (e.target.matches("[data-shoe-start]")) {
      const o = load(SHOE_START_KEY);
      const v = e.target.value.trim();
      o[e.target.dataset.shoeStart] = v === "" ? null : Math.max(0, Number(v));
      save(SHOE_START_KEY, o);
      renderShoes();
      return;
    }
    if (e.target.matches("[data-pack]")) {
      const pack = load(PACK_KEY);
      pack[e.target.dataset.pack] = e.target.checked;
      save(PACK_KEY, pack);
    }
  });

  // backup
  $("#copyBtn").addEventListener("click", async () => {
    const txt = JSON.stringify({ v: 3, progress, pack: load(PACK_KEY), shoes: load(SHOE_START_KEY) });
    $("#backupText").value = txt;
    try { await navigator.clipboard.writeText(txt); $("#copyStatus").textContent = "Copied!"; }
    catch { $("#backupText").select(); $("#copyStatus").textContent = "Selected — copy it manually."; }
  });
  function importText(txt) {
    try {
      const data = JSON.parse(txt);
      const prog = data.progress || data;
      if (typeof prog !== "object" || Array.isArray(prog)) throw new Error();
      progress = prog;
      save(KEY, progress);
      if (data.pack) save(PACK_KEY, data.pack);
      if (data.shoes) save(SHOE_START_KEY, data.shoes);
      renderAll(); renderReference();
      $("#copyStatus").textContent = `Imported ${Object.values(progress).filter((p) => p && p.done).length} completed items.`;
    } catch {
      $("#copyStatus").textContent = "That doesn't look like a valid backup code.";
    }
  }
  $("#importBtn").addEventListener("click", () => importText($("#backupText").value));
  $("#importFile").addEventListener("change", async (e) => {
    const f = e.target.files[0];
    if (f) importText(await f.text());
    e.target.value = "";
  });
  $("#resetBtn").addEventListener("click", () => { $("#resetConfirm").hidden = false; });
  $("#resetNo").addEventListener("click", () => { $("#resetConfirm").hidden = true; });
  $("#resetYes").addEventListener("click", () => {
    progress = {};
    save(KEY, progress);
    save(PACK_KEY, {});
    $("#resetConfirm").hidden = true;
    $("#backupText").value = "";
    renderAll(); renderReference();
  });

  renderReference();
  renderAll();
})();
