// Delaware Marathon training plan data.
//
// Two sources, merged:
//  • History (Nov 9 – Dec 13, 2026): Weeks 1–5 of the "Marathon Training" spreadsheet (Train42.2K),
//    already completed. Shown as pre-plan weeks P1–P5.
//  • Plan (Dec 14, 2026 – Apr 18, 2027): the 18-week Delaware Marathon Training Plan PDF — its runs,
//    distances, both prep half marathons and taper — with the spreadsheet's Tue/Fri/Sun cross-training
//    layered on. Wednesday run club is intentionally not tracked. Shoes: see the rotation note above SHOES.

const RACE = {
  name: "Delaware Running Festival Marathon",
  place: "Tubman Garrett Riverfront Park, Wilmington, DE",
  date: "2027-04-18",
  start: "7:00 AM",
  goal: "4:22:00 or better — 10:00 / mile, negative split",
};

// Shoe rotation (from Dec 14):
//  • Guide 19  — every Monday easy run, easy + strides days, easy-paced long runs.
//  • Mach 6    — tempo / interval Thursdays, long runs with MP finishes (incl. the 20-miler), District Dash.
//  • Zoom Fly 6 — planned break-in only: MP Thursdays in Weeks 12, 15, 16, the 18-miler, Rock 'n' Roll DC,
//                 then race day. 26 mi on Dec 13 + ≈59 planned = ≈85 mi on race morning (PDF target 50 – 100).
const SHOES = {
  guide: {
    name: "Saucony Guide 19",
    short: "Guide 19",
    color: "#2f7bd8",
    role: "Daily trainer — Monday easy runs, easy + strides, easy-paced long runs",
  },
  mach: {
    name: "Hoka Mach 6",
    short: "Mach 6",
    color: "#e8a33d",
    role: "Workhorse for faster running — tempo and intervals, long runs with MP finishes, the 20-miler, District Dash",
  },
  zoomfly: {
    name: "Nike Zoom Fly 6",
    short: "Zoom Fly 6",
    color: "#d64545",
    role: "Race shoe — limited break-in: three MP Thursdays, the 18-miler, Rock 'n' Roll DC, then race day",
  },
};

// Miles already on each shoe when the 18-week plan began (as of Dec 13, 2026).
// Editable in the Shoes tab; only the Zoom Fly 6 figure is known.
const SHOE_START_MILES = { guide: null, mach: null, zoomfly: 26 };
const RACE_SHOE_TARGET = [50, 100];

const PACES = [
  { effort: "Easy", pace: "10:45 – 11:15", feel: "Full conversation, nose-breathing possible", use: "Most miles, Monday recovery runs" },
  { effort: "Long run", pace: "10:45 – 11:30", feel: "Easy, patient, finish tired but not wrecked", use: "Saturday long runs" },
  { effort: "Marathon pace (MP)", pace: "10:00", feel: "Steady, controlled — a 4:22 marathon if held", use: "MP blocks inside long runs and Thursdays, Rock 'n' Roll DC" },
  { effort: "Tempo", pace: "9:30 – 9:45", feel: "Comfortably hard, short phrases only", use: "Thursday quality sessions" },
  { effort: "Half pace", pace: "About 9:50", feel: "Your Baltimore effort", use: "District Dash Half" },
];

const BLOCKS = [
  { name: "✅ Pre-plan base", key: "pre", dates: "Nov 9 – Dec 13", job: "Completed — spreadsheet Weeks 1–5." },
  { name: "Base", key: "base", weeks: [1, 4], dates: "Dec 14 – Jan 10", job: "Rebuild routine. Easy miles, strides, first 12-miler." },
  { name: "Build 1", key: "build1", weeks: [5, 10], dates: "Jan 11 – Feb 21", job: "Long run to 16 miles. First tune-up half on Feb 21." },
  { name: "Build 2", key: "build2", weeks: [11, 15], dates: "Feb 22 – Mar 28", job: "Marathon-pace work, 17-, 18- and 20-milers, Rock 'n' Roll DC Sat Mar 20." },
  { name: "Taper + race", key: "taper", weeks: [16, 18], dates: "Mar 29 – Apr 18", job: "Cut volume, keep a little sharpness, arrive fresh. Race Sun, Apr 18." },
];

const HISTORY_START = new Date(2026, 10, 9); // Mon Nov 9, 2026
const PLAN_START = new Date(2026, 11, 14);   // Mon Dec 14, 2026

// Everything in the history weeks is already done, except P5 Sunday abs (Dec 13).
const PRE_COMPLETED_EXCEPT = ["p5-sun"];

// ---------- pace strings ----------
const P = {
  easy: "Easy 10:45 – 11:15 / mi — full conversation pace",
  long: "Long 10:45 – 11:30 / mi — easy and patient · gel every 30 – 40 min",
  longMP: "Long 10:45 – 11:30 / mi, last 2 – 4 mi at MP (10:00) or faster · gel every 30 – 40 min",
  tempo: "Warm up easy · tempo at 9:30 – 9:45 / mi (comfortably hard) · cool down easy",
  tempoReps: "Warm up easy · reps at 9:30 – 9:45 / mi · recoveries at easy pace",
  intervals: "Warm up easy · reps controlled-hard (faster than tempo, not all-out) · easy recoveries",
  hills: "Warm up easy · strong, controlled uphill efforts · easy jog back down",
  mp: "Warm up easy · MP block at 10:00 / mi — steady and controlled · cool down easy",
  strides: "Easy 10:45 – 11:15 / mi, then strides: ~20 s quick and relaxed, not sprints",
};

const WHY = {
  guide: "Guide 19 — stable, durable daily trainer for easy miles",
  guideLong: "Guide 19 — cushioned and stable for easy time on feet",
  mach: "Mach 6 — light and responsive for faster work",
  machMP: "Mach 6 — responsive at marathon pace while saving race-shoe miles",
  machLong: "Mach 6 — lighter, livelier shoe for a long run with a fast finish",
  machHalf: "Mach 6 — fast, familiar shoe for a half at race effort; keeps race-shoe miles in check",
  machShake: "Mach 6 — light and familiar for a race-week shakeout",
  zfMP: "Zoom Fly 6 — race-shoe break-in at marathon pace",
  zfLong: "Zoom Fly 6 — the long race-shoe test: fit, fueling and late-run feel over 18 mi",
  zfHalf: "Zoom Fly 6 — full race-kit rehearsal",
  zfRace: "Zoom Fly 6 — race day. Nothing new.",
};

// ---------- rows ----------
// Run:   [day, type, miles, title, workout, pace, shoe, why, notes?, approx?]
// Cross: XT(day, focus)
// day: 0 Mon · 1 Tue · 3 Thu · 4 Fri · 5 Sat · 6 Sun
const XT = (day, focus) => [day, "xtrain", 0, "Cross train", focus];
const XT3 = [XT(1, "Ass"), XT(4, "Arms"), XT(6, "Abs")];
const XT2 = [XT(1, "Ass"), XT(4, "Arms")]; // race Sundays — no abs

// History: spreadsheet Weeks 1–5, completed Nov 9 – Dec 13.
const HISTORY_DATA = [
  [1, [
    [0, "easy", 4, "Easy + Strides", "4 mi easy + 4 × 20 s strides", P.strides, null, ""],
    [3, "steady", 4, "Steady", "4 mi at MP", P.mp, null, ""],
    [5, "long", 8, "Long run", "8 mi easy", P.long, null, ""],
    ...XT3,
  ]],
  [2, [
    [0, "quality", 4.5, "Tempo reps", "1 mi easy + 3 × 8 min tempo, 3 min easy between", P.tempoReps, null, "", "", true],
    [3, "easy", 4, "Easy", "4 mi easy", P.easy, null, ""],
    [5, "long", 9, "Long run", "9 mi easy", P.long, null, ""],
    ...XT3,
  ]],
  [3, [
    [0, "quality", 2.5, "Hills", "1 mi easy + 6 × 60 – 75 s hill intervals, jog recoveries", P.hills, null, "", "", true],
    [3, "steady", 5, "Steady", "5 mi at MP", P.mp, null, ""],
    [5, "long", 10, "Long run", "10 mi easy", P.long, null, ""],
    ...XT3,
  ]],
  [4, [
    [0, "easy", 4, "Easy + Strides", "4 mi easy + 4 × 20 s strides", P.strides, null, ""],
    [3, "easy", 4, "Easy", "4 mi easy", P.easy, null, ""],
    [5, "long", 8, "Long run", "8 mi easy", P.long, null, ""],
    ...XT3,
  ]],
  [5, [
    [0, "quality", 3, "Tempo", "1 mi easy + 20 min tempo", P.tempo, null, "", "", true],
    [3, "steady", 5, "Steady", "5 mi at MP", P.mp, null, ""],
    [5, "long", 11, "Long run", "11 mi easy", P.long, null, ""],
    ...XT3,
  ]],
];

// Plan: PDF Weeks 1–18. [week, focus, note, rows]
const PLAN_DATA = [
  [1, "Routine first. Relearn the 3-day rhythm.", "", [
    [0, "easy", 5, "Easy run", "5 mi easy", P.easy, "guide", WHY.guide],
    [3, "easy", 7, "Easy + strides", "7 mi, incl. 6 strides", P.strides, "guide", WHY.guide],
    [5, "long", 10, "Long run", "10 mi easy", P.long, "guide", WHY.guideLong],
    ...XT3,
  ]],
  [2, "Holiday week — done beats perfect. Shift days, keep all three runs.", "", [
    [0, "easy", 5, "Easy run", "5 mi easy", P.easy, "guide", WHY.guide],
    [3, "quality", 8, "Tempo", "8 mi, incl. 20 min tempo", P.tempo, "mach", WHY.mach],
    [5, "long", 11, "Long run", "11 mi easy", P.long, "guide", WHY.guideLong],
    ...XT3,
  ]],
  [3, "First 12-miler. Long-run fueling practice starts now.", "", [
    [0, "easy", 6, "Easy run", "6 mi easy", P.easy, "guide", WHY.guide],
    [3, "quality", 8, "Tempo", "8 mi, incl. 2 × 10 min tempo", P.tempoReps, "mach", WHY.mach],
    [5, "long", 12, "Long run", "12 mi easy — fueling rehearsal (gel every 30 – 40 min)", P.long, "guide", WHY.guideLong],
    ...XT3,
  ]],
  [4, "Cutback. Absorb the block, sleep, reset.", "", [
    [0, "easy", 4, "Easy run", "4 mi easy", P.easy, "guide", WHY.guide],
    [3, "easy", 7, "Easy + strides", "7 mi easy + strides", P.strides, "guide", WHY.guide],
    [5, "long", 9, "Long run", "9 mi easy", P.long, "guide", WHY.guideLong],
    ...XT3,
  ]],
  [5, "Long run past half distance. Gel every 30 – 40 min.", "", [
    [0, "easy", 6, "Easy run", "6 mi easy", P.easy, "guide", WHY.guide],
    [3, "quality", 9, "Tempo", "9 mi, incl. 25 min tempo", P.tempo, "mach", WHY.mach],
    [5, "long", 13, "Long run", "13 mi — finish the last 2 – 4 mi at MP or faster", P.longMP, "mach", WHY.machLong],
    ...XT3,
  ]],
  [6, "First intervals. Hard means controlled, not all-out.", "", [
    [0, "easy", 7, "Easy run", "7 mi easy", P.easy, "guide", WHY.guide],
    [3, "quality", 9, "Intervals", "9 mi, incl. 5 × 3 min hard", P.intervals, "mach", WHY.mach],
    [5, "long", 14, "Long run", "14 mi — finish the last 2 – 4 mi at MP or faster", P.longMP, "mach", WHY.machLong],
    ...XT3,
  ]],
  [7, "First marathon-pace taste.", "Optional: Sun Jan 31 Little Patuxent River trail half (Columbia, MD) — easy fun only, and drop Monday if you run it.", [
    [0, "easy", 7, "Easy run", "7 mi easy", P.easy, "guide", WHY.guide],
    [3, "steady", 9, "Marathon pace", "9 mi, incl. 3 mi at MP", P.mp, "mach", WHY.machMP],
    [5, "long", 15, "Long run", "15 mi — finish the last 2 – 4 mi at MP or faster", P.longMP, "mach", WHY.machLong],
    ...XT3,
  ]],
  [8, "Cutback. Check shoe wear — order replacements before you need them.", "", [
    [0, "easy", 5, "Easy run", "5 mi easy", P.easy, "guide", WHY.guide],
    [3, "easy", 8, "Easy + strides", "8 mi easy + strides", P.strides, "guide", WHY.guide],
    [5, "long", 10, "Long run", "10 mi easy", P.long, "guide", WHY.guideLong],
    ...XT3,
  ]],
  [9, "Biggest long run yet.", "Sat Feb 13 Falling for You Half (Potomac) can serve as the first 13.1 of the long run — add an easy 3 after, no racing it.", [
    [0, "easy", 7, "Easy run", "7 mi easy", P.easy, "guide", WHY.guide],
    [3, "quality", 9, "Tempo", "9 mi, incl. 30 min tempo", P.tempo, "mach", WHY.mach],
    [5, "long", 16, "Long run", "16 mi — finish the last 2 – 4 mi at MP or faster", P.longMP, "mach", WHY.machLong],
    ...XT3,
  ]],
  [10, "First tune-up: race it at half effort and practice the race-morning routine end to end.", "District Dash Half replaces this week's long run — no Saturday run. Enter before the Jan 31 price rise ($70).", [
    [0, "easy", 5, "Easy run", "5 mi easy", P.easy, "guide", WHY.guide],
    [3, "quality", 7, "Tempo", "7 mi, incl. 15 min tempo", P.tempo, "mach", WHY.mach],
    [6, "race", 13.1, "District Dash Half", "RACE — Georgetown, DC. Flat C&O Canal towpath. Full race-morning rehearsal: wake-up, breakfast, gear, warm-up.", "Half effort ≈ 9:50 / mi — match Baltimore on a flat course", "mach", WHY.machHalf],
    ...XT2,
  ]],
  [11, "Recovery from District Dash. Easy means easy all week.", "", [
    [0, "easy", 5, "Easy run", "5 mi easy — short and easy after the race", P.easy, "guide", WHY.guide],
    [3, "easy", 7, "Easy + strides", "7 mi easy + strides", P.strides, "guide", WHY.guide],
    [5, "long", 12, "Long run", "12 mi easy", P.long, "guide", WHY.guideLong],
    ...XT3,
  ]],
  [12, "Marathon pace becomes real.", "Optional: Sat Mar 6 Half Donkey (Alexandria) as the middle 13.1 of the 17 — steady, not raced.", [
    [0, "easy", 7, "Easy run", "7 mi easy", P.easy, "guide", WHY.guide],
    [3, "steady", 10, "Marathon pace", "10 mi, incl. 4 mi at MP", P.mp, "zoomfly", WHY.zfMP],
    [5, "long", 17, "Long run", "17 mi — finish the last 2 – 4 mi at MP or faster", P.longMP, "mach", WHY.machLong],
    ...XT3,
  ]],
  [13, "18-miler: the dress rehearsal for fueling and late-run form.", "", [
    [0, "easy", 8, "Easy run", "8 mi easy", P.easy, "guide", WHY.guide],
    [3, "quality", 10, "Tempo", "10 mi, incl. 2 × 20 min tempo", P.tempoReps, "mach", WHY.mach],
    [5, "long", 18, "18-miler", "18 mi — last 3 mi at MP or faster. Full fueling rehearsal.", P.longMP, "zoomfly", WHY.zfLong],
    ...XT3,
  ]],
  [14, "Big prep run: Rock 'n' Roll DC — the rehearsal for Delaware.", "Test the complete race kit: shoes, socks, shorts, anti-chafe, bib belt/pins, gels. Anything untested does not travel to Wilmington.", [
    [0, "easy", 6, "Easy run", "6 mi easy", P.easy, "guide", WHY.guide],
    [3, "steady", 8, "Marathon pace", "8 mi, incl. 15 min at MP", P.mp, "mach", WHY.machMP],
    [5, "race", 13.1, "Rock 'n' Roll DC Half", "RACE — Washington, DC. Hilly monuments course. First 8 mi locked at MP (10:00), then progress only if you feel strong. Don't chase the climbs.", "MP 10:00 / mi for 8 mi, then progress", "zoomfly", WHY.zfHalf],
    ...XT3,
  ]],
  [15, "Peak week. After this, the work is done — the taper just reveals it.", "", [
    [0, "easy", 8, "Easy run", "8 mi easy", P.easy, "guide", WHY.guide],
    [3, "steady", 10, "Marathon pace", "10 mi, incl. 5 mi at MP", P.mp, "zoomfly", WHY.zfMP],
    [5, "long", 20, "20-miler", "20 mi — negative-split rehearsal: first 16 easy, last 4 at MP or faster", "First 16 at 10:45 – 11:30, last 4 at 10:00 or faster · gel every 30 – 40 min", "mach", WHY.machLong],
    ...XT3,
  ]],
  [16, "Taper 1.", "Optional: Sat Apr 3 Salisbury Half as this long run — easy effort only, walk the aid stations, no time goal.", [
    [0, "easy", 6, "Easy run", "6 mi easy", P.easy, "guide", WHY.guide],
    [3, "steady", 8, "Marathon pace", "8 mi, incl. 3 mi at MP", P.mp, "zoomfly", WHY.zfMP],
    [5, "long", 14, "Long run", "14 mi easy", P.long, "guide", WHY.guideLong],
    ...XT3,
  ]],
  [17, "Taper 2.", "Do NOT race Sun Apr 11 Coastal Delaware Half — seven days out, a hard 13.1 costs you the marathon.", [
    [0, "easy", 5, "Easy run", "5 mi easy", P.easy, "guide", WHY.guide],
    [3, "quality", 6, "Tempo", "6 mi, incl. 20 min tempo", P.tempo, "mach", WHY.mach],
    [5, "long", 10, "Long run", "10 mi easy", P.long, "guide", WHY.guideLong],
    ...XT3,
  ]],
  [18, "Race week. Arrive fresh.", "Drive up Saturday Apr 17 — packet pickup, recon the start, kit laid out, in bed early. Keep Friday's arms session light.", [
    [0, "easy", 4, "Easy run", "4 mi easy", P.easy, "guide", WHY.guide],
    [3, "easy", 5, "Shakeout + strides", "5 mi shakeout + strides", P.strides, "mach", WHY.machShake],
    [6, "marathon", 26.2, "Delaware Marathon", "RACE — 7:00 AM, Tubman Garrett Riverfront Park. Miles 1 – 13 at ≈ 10:10, miles 14 – 26.2 at ≈ 9:50. Gel every 30 – 40 min (≈ mi 4, 8, 12, 16, 20, 23).", "First 2 mi 10:10 – 10:15 · halfway ≈ 2:13 · home at 9:50 · finish under 4:22", "zoomfly", WHY.zfRace, "4:30 wake · leave 5:45 · arrive 6:00 · see the Race plan tab."],
    ...XT2,
  ]],
];

// ---------- build ----------
const DAY_NAMES = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function isoDate(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function shortDate(d) {
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function buildWeek({ key, num, label, history, start, focus, note, rows }) {
  const monday = new Date(start);
  monday.setDate(monday.getDate() + (num - 1) * 7);
  const sunday = new Date(monday);
  sunday.setDate(sunday.getDate() + 6);
  const block = history
    ? BLOCKS[0].name
    : BLOCKS.find((b) => b.weeks && num >= b.weeks[0] && num <= b.weeks[1]).name;
  const items = rows
    .map(([offset, type, miles, title, workout, pace, shoe, why, notes, approx]) => {
      const d = new Date(monday);
      d.setDate(d.getDate() + offset);
      const base = { id: `${key}-${DAY_NAMES[offset].toLowerCase()}`, weekKey: key, date: isoDate(d), day: DAY_NAMES[offset], offset, type, title, workout };
      if (type === "xtrain") return { ...base, miles: 0, shoe: null };
      return { ...base, miles, approx: !!approx, pace, shoe, why, notes: notes || "" };
    })
    .sort((a, b) => a.offset - b.offset);
  return {
    key,
    num,
    label,
    history,
    dates: `${shortDate(monday)} – ${shortDate(sunday)}`,
    focus: focus || "",
    note: note || "",
    block,
    cutback: !history && [4, 8, 11].includes(num),
    taper: !history && num >= 16,
    items,
    runs: items.filter((i) => i.type !== "xtrain"),
    xtrain: items.filter((i) => i.type === "xtrain"),
  };
}

const WEEKS = [
  ...HISTORY_DATA.map(([num, rows]) =>
    buildWeek({ key: `p${num}`, num, label: `P${num}`, history: true, start: HISTORY_START, focus: "Spreadsheet Week " + num + " — completed.", rows })),
  ...PLAN_DATA.map(([num, focus, note, rows]) =>
    buildWeek({ key: `w${num}`, num, label: String(num), history: false, start: PLAN_START, focus, note, rows })),
];
const WEEK_BY_KEY = Object.fromEntries(WEEKS.map((w) => [w.key, w]));
const PLAN_WEEKS = WEEKS.filter((w) => !w.history);

const ITEMS = WEEKS.flatMap((w) => w.items);
const RUNS = WEEKS.flatMap((w) => w.runs);
const XTRAIN = WEEKS.flatMap((w) => w.xtrain);
const PRE_COMPLETED = WEEKS.filter((w) => w.history)
  .flatMap((w) => w.items)
  .filter((i) => !PRE_COMPLETED_EXCEPT.includes(i.id))
  .map((i) => i.id);

// ---------- reference ----------
const SIDEWAYS = [
  ["Miss Monday", "Nothing changes. Monday is the most expendable run in the plan."],
  ["Miss Thursday", "Do a shorter version Saturday before the long run (15 – 20 min tempo as a warm-up), or let it go. Do not move quality to Friday."],
  ["Miss Saturday", "The long run moves to Sunday and Monday becomes a rest day. It never moves to the following Saturday on top of the next long run."],
  ["Sick or a niggle that changes your stride", "Take the week off running. Sharp pain, pain that worsens mid-run, or pain still there Monday after Saturday — stop and get it checked."],
  ["Two bad weeks in a row", "Repeat the last good week instead of jumping to the scheduled one. The long-run sequence — 16, 17, 18, 20 — matters more than the calendar."],
  ["Protect order", "Saturday first, Thursday second, Monday last. Cross-training is the first thing to drop in a rough week. Never stack two hard days back to back to \"catch up.\""],
];

const RACES = [
  ["Sun Jan 31", "Little Patuxent River Half", "Columbia, MD — trail", "Optional fun. Easy effort only. Drop Monday if you run it."],
  ["Sat Feb 13", "Falling for You Half", "Potomac, MD", "Use as Week 9 long-run miles. Do not race it."],
  ["Sun Feb 21", "District Dash Half ★", "Georgetown, DC — flat C&O towpath", "In the plan. First tune-up — race it. $70 until Jan 31."],
  ["Sat Mar 6", "Half Donkey", "Alexandria, VA — Mount Vernon Trail", "Optional. Fits inside the Week 12 17-miler at steady effort."],
  ["Sun Mar 14", "St. Patrick's Half", "Georgetown, DC", "Skip — too close to Rock 'n' Roll DC."],
  ["Sat Mar 20", "Rock 'n' Roll DC ★", "Washington, DC — hilly, monuments", "In the plan. The big rehearsal: first 8 mi at MP, full race kit."],
  ["Sun Mar 21", "Love Run Philadelphia Half", "Philadelphia, PA", "Skip — the day after Rock 'n' Roll DC."],
  ["Sat Apr 3", "Salisbury Half (optional)", "Salisbury, MD — flat and fast", "Easy only, as the Week 16 long run."],
  ["Sun Apr 11", "Coastal Delaware Half", "Rehoboth Beach, DE", "Do NOT race. Seven days before the marathon."],
];

const RACE_MORNING = [
  ["Sat Apr 17", "Drive up (≈1 hr 15 from Pasadena). Packet pickup — confirm location/hours in your registration email. Recon start/finish, parking and corral. Carb-forward dinner, kit laid out, in bed early."],
  ["4:30 AM", "Wake. The breakfast you practiced all spring, finished by 5:00."],
  ["5:45 AM", "Leave for the riverfront. Arrive by 6:00 — a full hour early."],
  ["6:00 – 6:30", "Gear check, bathroom lines (go twice), drop bag if using one."],
  ["6:30 – 6:45", "Easy jog warm-up, a few strides, last gel and water."],
  ["7:00 AM", "Start. First 2 miles deliberately easy — 10:10 – 10:15. The race you want is run from mile 18 onward."],
];

const SPLITS = [
  ["5K", "10:10", "≈ 31:35", "Settle. If this feels too easy, it is going right."],
  ["10K", "10:10", "≈ 1:03:10", "Second gel in. Still holding back on purpose."],
  ["15K", "10:10", "≈ 1:34:45", "Form check: tall, relaxed shoulders, quick feet."],
  ["20K", "10:10", "≈ 2:06:20", "Last of the patient miles coming up."],
  ["Half", "10:10 avg", "≈ 2:13", "The turn. From here, the race starts."],
  ["25K", "9:50", "≈ 2:37:05", "Work down gradually — 10:00 first, then 9:50 by mile 16."],
  ["30K", "9:50", "≈ 3:07:40", "Hold form and cadence; the 20-miler pays you back here."],
  ["35K", "9:50", "≈ 3:38:10", "Last gel. Small surges only to crest rises, then settle."],
  ["40K", "9:50", "≈ 4:08:45", "Strong at 40K, hard from the last mile marker."],
  ["Finish", "9:50 or better", "Just under 4:22", "Everything left, spent at the riverfront."],
];

const PACK_LIST = [
  "Nike Zoom Fly 6 (≈85 mi — broken in, not worn out)",
  "Race socks",
  "Shorts and top worn at Rock 'n' Roll DC",
  "Bib and pins / bib belt",
  "6 gels + 1 spare",
  "Anti-chafe",
  "Watch, charged",
  "Throwaway layer for the corral",
  "Change of clothes and food for the car",
];
