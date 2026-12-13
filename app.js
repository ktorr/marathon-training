(() => {
  "use strict";

  const KEY = "marathonProgress.v1";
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

  // ---------- helpers ----------
  const todayISO = () => isoDate(new Date());
  const parseISO = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const fmtDate = (s) => parseISO(s).toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
  const fmtMi = (n) => (Math.round(n * 10) / 10).toString();
  const isDone = (r) => !!(progress[r.id] && progress[r.id].done);
  const loggedMiles = (r) => {
    const p = progress[r.id];
    if (!p || !p.done) return 0;
    const m = parseFloat(p.actualMiles);
    return isFinite(m) && m > 0 ? m : r.miles;
  };
  const typeLabel = { easy: "Easy", quality: "Quality", long: "Long", race: "Race", marathon: "Marathon" };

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

  function currentWeek() {
    const t = todayISO();
    if (t < RUNS[0].date) return 1;
    for (const w of WEEKS) {
      const last = w.runs[w.runs.length - 1].date;
      if (t <= last) return w.week;
    }
    return 18;
  }

  // ---------- countdown ----------
  function renderCountdown() {
    const days = Math.ceil((parseISO(RACE.date) - parseISO(todayISO())) / 86400000);
    const wk = currentWeek();
    const startDays = Math.ceil((parseISO(RUNS[0].date) - parseISO(todayISO())) / 86400000);
    $("#countdown").innerHTML = `
      <div><strong>${days > 0 ? days : days === 0 ? "Today!" : "Done"}</strong><span>${days > 0 ? "days to race" : "race day"}</span></div>
      <div><strong>${startDays > 0 ? `Starts in ${startDays}d` : `Week ${wk}`}</strong><span>${startDays > 0 ? "Mon Dec 14" : "of 18 · " + WEEKS[wk - 1].block}</span></div>`;
  }

  // ---------- summary ----------
  function renderSummary() {
    const planned = RUNS.reduce((a, r) => a + r.miles, 0);
    const done = RUNS.filter(isDone);
    const doneMi = RUNS.reduce((a, r) => a + loggedMiles(r), 0);
    const plannedDoneMi = done.reduce((a, r) => a + r.miles, 0);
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
      else if (due[i].date === t) continue; // today's run not done yet doesn't break streak
      else break;
    }
    const missed = RUNS.filter((r) => r.date < t && !isDone(r)).length;
    const longest = Math.max(0, ...done.filter((r) => r.type !== "easy" && r.type !== "quality").map(loggedMiles));

    $("#stats").innerHTML = [
      [`${done.length} / ${RUNS.length}`, "runs completed"],
      [`${fmtMi(doneMi)} mi`, `logged of ${fmtMi(planned)} planned`],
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
    if (!next) {
      el.className = "card next";
      el.innerHTML = `<span class="label">All done</span><h2>Every run complete. 🏅</h2><p>See you at the riverfront.</p>`;
      return;
    }
    const isToday = next.date === t;
    const shoe = SHOES[next.shoe];
    el.className = "card next" + (isToday ? " today" : "");
    el.innerHTML = `
      <span class="label">${isToday ? "Today's run" : next.date < t ? "Overdue run" : "Next run"} · Week ${next.week}</span>
      <h2>${esc(next.title)} — ${fmtMi(next.miles)} mi</h2>
      <div class="grid">
        <div><b>When</b>${fmtDate(next.date)}</div>
        <div><b>Workout</b>${esc(next.workout)}</div>
        <div><b>Pace</b>${esc(next.pace)}</div>
        <div><b>Shoe</b><span class="shoe-badge" style="--c:${shoe.color}">${shoe.name}</span><br><small>${esc(next.why)}</small></div>
      </div>
      ${next.notes ? `<p class="week-note">${esc(next.notes)}</p>` : ""}
      <p class="focus"><b>This week:</b> ${esc(WEEKS[next.week - 1].focus)}</p>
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
    WEEKS.forEach((w, i) => {
      const trainMi = w.runs.filter((r) => r.type !== "marathon").reduce((a, r) => a + r.miles, 0);
      const doneMi = w.runs.filter((r) => r.type !== "marathon").reduce((a, r) => a + loggedMiles(r), 0);
      const x = padL + i * bw + bw * 0.15, bwi = bw * 0.7;
      out += `<rect class="bar-plan" x="${x}" y="${y(trainMi)}" width="${bwi}" height="${H - padB - y(trainMi)}" rx="3" opacity="${w.taper ? 0.6 : 1}"><title>Week ${w.week}: ${fmtMi(doneMi)} / ${fmtMi(trainMi)} mi</title></rect>`;
      if (doneMi > 0) out += `<rect class="bar-done" x="${x}" y="${y(doneMi)}" width="${bwi}" height="${H - padB - y(doneMi)}" rx="3"/>`;
      if (w.week === cw) out += `<rect class="bar-cur" x="${x - 2}" y="${y(trainMi) - 2}" width="${bwi + 4}" height="${H - padB - y(trainMi) + 4}" rx="4"/>`;
      out += `<text class="num" x="${x + bwi / 2}" y="${y(trainMi) - 5}" text-anchor="middle">${Math.round(trainMi)}</text>`;
      out += `<text x="${x + bwi / 2}" y="${H - 10}" text-anchor="middle">${w.week}</text>`;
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
        html += `<h3 class="block-title">${b.name} · Weeks ${b.weeks[0]}–${b.weeks[1]} · ${b.job}</h3>`;
        lastBlock = w.block;
      }
      const planned = w.runs.reduce((a, r) => a + r.miles, 0);
      const doneCount = w.runs.filter(isDone).length;
      const plannedDone = w.runs.filter(isDone).reduce((a, r) => a + r.miles, 0);
      const tags = [w.cutback ? "Cutback" : "", w.taper ? "Taper" : "", w.week === 15 ? "Peak week" : ""].filter(Boolean).join(" · ");
      html += `<details class="week${w.week === cw ? " current" : ""}" data-week="${w.week}" ${openWeeks.has(w.week) ? "open" : ""}>
        <summary>
          <div class="wk-num">${w.week}</div>
          <div class="wk-main">
            <div class="dates">${w.dates}${w.week === cw ? " · this week" : ""}</div>
            <div class="meta">${fmtMi(planned)} mi · ${doneCount}/${w.runs.length} runs${tags ? " · " + tags : ""}</div>
            <div class="wk-bar"><i style="width:${(plannedDone / planned) * 100}%"></i></div>
          </div>
          <div class="wk-check">${doneCount === w.runs.length ? "✅" : ""}</div>
        </summary>
        <div class="wk-body">
          <p class="focus">${esc(w.focus)}</p>
          ${w.note ? `<p class="week-note">${esc(w.note)}</p>` : ""}
          ${w.runs.map((r) => runHTML(r, t)).join("")}
        </div>
      </details>`;
    }
    $("#weeks").innerHTML = html;
  }

  function runHTML(r, t) {
    const p = progress[r.id] || {};
    const done = isDone(r);
    const missed = !done && r.date < t;
    const shoe = SHOES[r.shoe];
    const pace = paceOf(p);
    const logged = done
      ? `<p class="logged">✓ ${fmtMi(loggedMiles(r))} mi${p.time ? " in " + esc(p.time) : ""}${pace ? " · " + pace + " /mi" : ""}${p.feel ? " · feel " + p.feel + "/5" : ""}${p.notes ? " — " + esc(p.notes) : ""}</p>`
      : "";
    return `<div class="run${done ? " done" : ""}${missed ? " missed" : ""}">
      <button class="chk" data-toggle="${r.id}" aria-label="${done ? "Mark not done" : "Mark done"}: ${esc(r.title)} ${fmtDate(r.date)}">✓</button>
      <div class="run-info">
        <div class="run-head">
          <span class="date">${fmtDate(r.date)}</span>
          <span class="pill t-${r.type}">${typeLabel[r.type]}</span>
          <span class="shoe-badge" style="--c:${shoe.color}">${shoe.short}</span>
          <span class="mi">${fmtMi(r.miles)} mi</span>
        </div>
        <p class="workout">${esc(r.workout)}</p>
        <p class="pace">⏱ ${esc(r.pace)}</p>
        <p class="why">👟 ${esc(r.why)}</p>
        ${r.notes ? `<p class="rnote">📌 ${esc(r.notes)}</p>` : ""}
        ${logged}
        <button class="log-btn" data-log="${r.id}">${done ? "Edit log" : "Log details"}</button>
      </div>
    </div>`;
  }

  // ---------- shoes ----------
  function renderShoes() {
    const t = todayISO();
    $("#shoes").innerHTML = Object.entries(SHOES).map(([key, s]) => {
      const runs = RUNS.filter((r) => r.shoe === key);
      const preRace = runs.filter((r) => r.type !== "marathon");
      const logged = runs.reduce((a, r) => a + loggedMiles(r), 0);
      const plannedTotal = preRace.reduce((a, r) => a + r.miles, 0);
      const remaining = runs.filter((r) => !isDone(r) && r.type !== "marathon").reduce((a, r) => a + r.miles, 0);
      const nextRun = runs.find((r) => !isDone(r) && r.date >= t);
      const isRace = key === "zoomfly";
      const scale = isRace ? 120 : 400;
      let status = "";
      if (isRace) {
        const raceDone = runs.some((r) => r.type === "marathon" && isDone(r));
        const pre = preRace.reduce((a, r) => a + loggedMiles(r), 0);
        status = raceDone ? "🏁 Raced!" : pre >= 50 && pre <= 100 ? "✅ Race-ready (50–100 mi)" : pre > 100 ? "⚠️ Over 100 mi — still fine, but don't add extra" : `${fmtMi(Math.max(0, 50 - pre))} mi to race-ready`;
      } else {
        status = logged >= 400 ? "🔴 Retire this pair" : logged >= 300 ? "🟠 Getting worn — order a replacement" : "🟢 Good";
      }
      return `<div class="card shoe-card" style="--c:${s.color}">
        <h3><span>${s.name}</span><span class="pill" style="background:${s.color}">${runs.length} runs</span></h3>
        <p class="hint">${esc(s.role)}</p>
        <div class="meter">
          ${isRace ? `<span class="zone" style="left:${(50 / scale) * 100}%;width:${(50 / scale) * 100}%"></span>` : `<span class="zone" style="left:75%;width:25%;background:repeating-linear-gradient(45deg,transparent 0 4px,rgba(214,69,69,.35) 4px 8px)"></span>`}
          <i style="width:${Math.min(100, (logged / scale) * 100)}%"></i>
        </div>
        <div class="shoe-stats">
          <span><b>${fmtMi(logged)} mi</b> logged in plan</span>
          <span><b>${fmtMi(plannedTotal)} mi</b> planned${isRace ? " before race" : ""}</span>
          <span><b>${fmtMi(remaining)} mi</b> to go</span>
        </div>
        <p><b>${status}</b></p>
        ${nextRun ? `<p class="hint">Next: ${fmtDate(nextRun.date)} — ${esc(nextRun.title)}, ${fmtMi(nextRun.miles)} mi</p>` : ""}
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
    const p = progress[id] || {};
    logId = id;
    logFeel = p.feel || 0;
    $("#logTitle").textContent = `${r.title} — ${fmtMi(r.miles)} mi`;
    $("#logSub").textContent = `${fmtDate(r.date)} · ${r.workout} · ${SHOES[r.shoe].name}`;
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
      if (tab.dataset.tab === "backup") $("#backupText").value = JSON.stringify({ v: 1, progress, pack: load(PACK_KEY) });
    }
  });
  document.addEventListener("toggle", (e) => {
    const d = e.target;
    if (d.matches && d.matches("details.week")) {
      const w = Number(d.dataset.week);
      d.open ? openWeeks.add(w) : openWeeks.delete(w);
    }
  }, true);
  document.addEventListener("change", (e) => {
    if (e.target.matches("[data-pack]")) {
      const pack = load(PACK_KEY);
      pack[e.target.dataset.pack] = e.target.checked;
      save(PACK_KEY, pack);
    }
  });

  // backup
  $("#copyBtn").addEventListener("click", async () => {
    const txt = JSON.stringify({ v: 1, progress, pack: load(PACK_KEY) });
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
      renderAll(); renderReference();
      $("#copyStatus").textContent = `Imported ${Object.values(progress).filter((p) => p.done).length} completed runs.`;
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
