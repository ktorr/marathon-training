// Delaware Marathon training plan data.
// Schedule, workouts and shoes come from the "Marathon Training" spreadsheet (Train42.2K, Months 1–4).
// Paces, race plan and reference material come from the Delaware Marathon Training Plan PDF.
// 16 weeks: Mon Dec 28, 2026 – Sun Apr 18, 2027. Wednesday run club is intentionally not tracked.

const RACE = {
  name: "Delaware Running Festival Marathon",
  place: "Tubman Garrett Riverfront Park, Wilmington, DE",
  date: "2027-04-18",
  start: "7:00 AM",
  goal: "4:22:00 or better — 10:00 / mile, negative split",
};

const SHOES = {
  guide: {
    name: "Saucony Guide 19",
    short: "Guide 19",
    color: "#2f7bd8",
    role: "Easy runs, easy + strides, cutback-week long runs, race-eve shakeout",
  },
  mach: {
    name: "Hoka Mach 6",
    short: "Mach 6",
    color: "#e8a33d",
    role: "Tempo, intervals, hills and the race-week tune-up",
  },
  zoomfly: {
    name: "Nike Zoom Fly 6",
    short: "Zoom Fly 6",
    color: "#d64545",
    role: "Race shoe — marathon-pace steady runs, most long runs, race day",
  },
};

const PACES = [
  { effort: "Easy", pace: "10:45 – 11:15", feel: "Full conversation, nose-breathing possible", use: "Easy runs, warm-ups, recoveries" },
  { effort: "Long run", pace: "10:45 – 11:30", feel: "Easy, patient, finish tired but not wrecked", use: "Saturday long runs" },
  { effort: "Marathon pace (MP)", pace: "10:00", feel: "Steady, controlled — a 4:22 marathon if held", use: "Thursday steady runs" },
  { effort: "Tempo", pace: "9:30 – 9:45", feel: "Comfortably hard, short phrases only", use: "Monday tempo / tempo reps" },
  { effort: "Half pace", pace: "About 9:50", feel: "Your Baltimore effort", use: "Prep half marathons only" },
];

// Blocks follow the spreadsheet's four monthly tabs.
const BLOCKS = [
  { name: "🍁 Month 1", weeks: [1, 4], job: "Build the routine: first tempo, hills and MP runs. Long run 8 → 10 mi." },
  { name: "🍂 Month 2", weeks: [5, 8], job: "Intervals arrive. Long run 11 → 13 mi, then a cutback." },
  { name: "❄️ Month 3", weeks: [9, 12], job: "Long run 14 → 16 mi with MP steady runs, then a cutback." },
  { name: "🌨️ Month 4", weeks: [13, 16], job: "18- and 20-milers, then taper to race day." },
];

const CUTBACK_WEEKS = [4, 8, 12];
const TAPER_WEEKS = [15, 16];

// Runs that were completed before the tracker was set up (weeks 1–5, except Week 5 Sunday abs).
const PRE_COMPLETED_THROUGH_WEEK = 5;
const PRE_COMPLETED_EXCEPT = ["w5-sun"];

// One row per spreadsheet line (Wednesday run club omitted).
// Run:   [day, title, workout, shoe, miles, approx?]   — approx = distance estimated from a time/rep-based workout
// Cross: [day, "Cross train", focus]
// day: 0 Mon · 1 Tue · 3 Thu · 4 Fri · 5 Sat · 6 Sun
const XT = (day, focus) => [day, "Cross train", focus];
const WEEK_DATA = [
  [1, "", [
    [0, "Easy + Strides", "4 mi easy + 4 × 20 s strides", "guide", 4],
    XT(1, "Ass"),
    [3, "Steady", "4 mi at MP", "zoomfly", 4],
    XT(4, "Arms"),
    [5, "Long run", "8 mi easy", "zoomfly", 8],
    XT(6, "Abs"),
  ]],
  [2, "", [
    [0, "Tempo reps", "1 mi easy + 3 × 8 min tempo, 3 min easy between", "mach", 4.5, true],
    XT(1, "Ass"),
    [3, "Easy", "4 mi easy", "guide", 4],
    XT(4, "Arms"),
    [5, "Long run", "9 mi easy", "zoomfly", 9],
    XT(6, "Abs"),
  ]],
  [3, "", [
    [0, "Hills", "1 mi easy + 6 × 60 – 75 s hill intervals, jog recoveries", "mach", 2.5, true],
    XT(1, "Ass"),
    [3, "Steady", "5 mi at MP", "zoomfly", 5],
    XT(4, "Arms"),
    [5, "Long run", "10 mi easy", "zoomfly", 10],
    XT(6, "Abs"),
  ]],
  [4, "", [
    [0, "Easy + Strides", "4 mi easy + 4 × 20 s strides", "guide", 4],
    XT(1, "Ass"),
    [3, "Easy", "4 mi easy", "guide", 4],
    XT(4, "Arms"),
    [5, "Long run", "8 mi easy", "guide", 8],
    XT(6, "Abs"),
  ]],
  [5, "", [
    [0, "Tempo", "1 mi easy + 20 min tempo", "mach", 3, true],
    XT(1, "Ass"),
    [3, "Steady", "5 mi at MP", "zoomfly", 5],
    XT(4, "Arms"),
    [5, "Long run", "11 mi easy", "zoomfly", 11],
    XT(6, "Abs"),
  ]],
  [6, "", [
    [0, "Intervals", "1 mi easy + 5 × 800 m intervals, 400 m easy between", "mach", 4.5, true],
    XT(1, "Ass"),
    [3, "Easy", "4 mi easy", "guide", 4],
    XT(4, "Arms"),
    [5, "Long run", "12 mi easy", "zoomfly", 12],
    XT(6, "Abs"),
  ]],
  [7, "", [
    [0, "Hills", "1 mi easy + 8 × 60 s hill intervals, jog recoveries", "mach", 2.5, true],
    XT(1, "Ass"),
    [3, "Steady", "6 mi at MP", "zoomfly", 6],
    XT(4, "Arms"),
    [5, "Long run", "13 mi easy", "zoomfly", 13],
    XT(6, "Abs"),
  ]],
  [8, "", [
    [0, "Easy + Strides", "4 mi easy + 4 × 20 s strides", "guide", 4],
    XT(1, "Ass"),
    [3, "Easy", "4 mi easy", "guide", 4],
    XT(4, "Arms"),
    [5, "Long run", "10 mi easy", "guide", 10],
    XT(6, "Abs"),
  ]],
  [9, "", [
    [0, "Tempo reps", "1 mi easy + 3 × 10 min tempo, 3 min easy between", "mach", 5, true],
    XT(1, "Ass"),
    [3, "Steady", "5 mi at MP", "zoomfly", 5],
    XT(4, "Arms"),
    [5, "Long run", "14 mi easy", "zoomfly", 14],
    XT(6, "Abs"),
  ]],
  [10, "", [
    [0, "Intervals", "1 mi easy + 6 × 800 m intervals, 400 m easy between", "mach", 5.3, true],
    XT(1, "Ass"),
    [3, "Easy", "5 mi easy", "guide", 5],
    XT(4, "Arms"),
    [5, "Long run", "15 mi easy", "zoomfly", 15],
    XT(6, "Abs"),
  ]],
  [11, "", [
    [0, "Tempo", "1 mi easy + 25 min tempo", "mach", 3.5, true],
    XT(1, "Ass"),
    [3, "Steady", "6 mi at MP", "zoomfly", 6],
    XT(4, "Arms"),
    [5, "Long run", "16 mi easy", "zoomfly", 16],
    XT(6, "Abs"),
  ]],
  [12, "", [
    [0, "Easy + Strides", "4 mi easy + 4 × 20 s strides", "guide", 4],
    XT(1, "Ass"),
    [3, "Easy", "4 mi easy", "guide", 4],
    XT(4, "Arms"),
    [5, "Long run", "12 mi easy", "guide", 12],
    XT(6, "Abs"),
  ]],
  [13, "", [
    [0, "Tempo reps", "1 mi easy + 4 × 1 mi tempo, 3 min easy between", "mach", 5.8, true],
    XT(1, "Ass"),
    [3, "Steady", "6 mi at MP", "zoomfly", 6],
    XT(4, "Arms"),
    [5, "Long run", "18 mi easy", "zoomfly", 18],
    XT(6, "Abs"),
  ]],
  [14, "", [
    [0, "Tempo", "1 mi easy + 30 min tempo", "mach", 4, true],
    XT(1, "Ass"),
    [3, "Easy", "5 mi easy", "guide", 5],
    XT(4, "Arms"),
    [5, "Long run", "20 mi easy", "zoomfly", 20],
    XT(6, "Abs"),
  ]],
  [15, "", [
    [0, "Easy + Strides", "4 mi easy + 4 × 20 s strides", "guide", 4],
    XT(1, "Ass"),
    [3, "Steady", "5 mi at MP", "zoomfly", 5],
    XT(4, "Arms"),
    [5, "Long run", "12 mi easy", "zoomfly", 12],
    XT(6, "Abs"),
  ]],
  [16, "Race week. Drive up Saturday Apr 17 — packet pickup, recon the start, kit laid out, in bed early.", [
    [0, "Easy", "4 mi easy", "guide", 4],
    XT(1, "Ass"),
    [3, "Tune up", "3 mi easy + 4 × 1 min intervals, 1 min walk between", "mach", 3.5, true],
    XT(4, "Arms"),
    [5, "Shakeout", "15 – 20 min easy", "guide", 1.5, true],
    [6, "RACE", "26.2 mi — Delaware Marathon, 7:00 AM, Tubman Garrett Riverfront Park", "zoomfly", 26.2],
  ]],
];

const TYPE_BY_TITLE = {
  "Easy": "easy",
  "Easy + Strides": "easy",
  "Shakeout": "easy",
  "Tempo": "quality",
  "Tempo reps": "quality",
  "Intervals": "quality",
  "Hills": "quality",
  "Tune up": "quality",
  "Steady": "steady",
  "Long run": "long",
  "RACE": "marathon",
  "Cross train": "xtrain",
};

const PACE_BY_TITLE = {
  "Easy": "Easy 10:45 – 11:15 / mi — full conversation pace",
  "Easy + Strides": "Easy 10:45 – 11:15 / mi, then 20 s strides: quick and relaxed, not sprints",
  "Shakeout": "Very easy — just loosen the legs",
  "Tempo": "Warm up easy · tempo at 9:30 – 9:45 / mi (comfortably hard)",
  "Tempo reps": "Warm up easy · reps at 9:30 – 9:45 / mi · recoveries at easy pace",
  "Intervals": "Warm up easy · reps controlled-hard (faster than tempo, not all-out) · easy recoveries",
  "Hills": "Warm up easy · strong, controlled uphill efforts · easy jog back down",
  "Tune up": "Easy 10:45 – 11:15 / mi · 1 min pickups quick but relaxed",
  "Steady": "Marathon pace 10:00 / mi — steady and controlled",
  "Long run": "Long 10:45 – 11:30 / mi — easy and patient · gel every 30 – 40 min",
  "RACE": "Miles 1 – 13 ≈ 10:10 / mi · miles 14 – 26.2 ≈ 9:50 / mi · finish under 4:22",
};

function shoeWhy(shoe, type) {
  if (shoe === "guide") return "Guide 19 — stable, cushioned trainer for easy miles";
  if (shoe === "mach") return "Mach 6 — light and responsive for faster work";
  if (type === "marathon") return "Zoom Fly 6 — race day. Nothing new.";
  if (type === "steady") return "Zoom Fly 6 — race shoe, dialed in at marathon pace";
  return "Zoom Fly 6 — race shoe on long runs to rehearse race-day feel";
}

const RUN_NOTES = {
  "w16-sat": "Day before the race: drive to Wilmington, packet pickup, carb-forward dinner, kit laid out.",
  "w16-sun": "4:30 wake · leave 5:45 · arrive 6:00 · first 2 mi at 10:10 – 10:15. Gel ≈ mi 4, 8, 12, 16, 20, 23. See the Race plan tab.",
};

const DAY_NAMES = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const PLAN_START = new Date(2026, 11, 28); // Mon Dec 28, 2026 (local)

function isoDate(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function shortDate(d) {
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

const WEEKS = WEEK_DATA.map(([week, note, rows]) => {
  const monday = new Date(PLAN_START);
  monday.setDate(monday.getDate() + (week - 1) * 7);
  const sunday = new Date(monday);
  sunday.setDate(sunday.getDate() + 6);
  const block = BLOCKS.find((b) => week >= b.weeks[0] && week <= b.weeks[1]).name;
  const items = rows.map((row) => {
    const [offset, title] = row;
    const type = TYPE_BY_TITLE[title];
    const d = new Date(monday);
    d.setDate(d.getDate() + offset);
    const id = `w${week}-${DAY_NAMES[offset].toLowerCase()}`;
    if (type === "xtrain") {
      return { id, week, date: isoDate(d), day: DAY_NAMES[offset], type, miles: 0, title, workout: row[2], shoe: null };
    }
    const [, , workout, shoe, miles, approx] = row;
    return {
      id,
      week,
      date: isoDate(d),
      day: DAY_NAMES[offset],
      type,
      miles,
      approx: !!approx,
      title: title === "RACE" ? "Delaware Marathon" : title,
      workout,
      pace: PACE_BY_TITLE[title],
      shoe,
      why: shoeWhy(shoe, type),
      notes: RUN_NOTES[id] || "",
    };
  });
  return {
    week,
    dates: `${shortDate(monday)} – ${shortDate(sunday)}`,
    note,
    block,
    cutback: CUTBACK_WEEKS.includes(week),
    taper: TAPER_WEEKS.includes(week),
    items,
    runs: items.filter((i) => i.type !== "xtrain"),
    xtrain: items.filter((i) => i.type === "xtrain"),
  };
});

const ITEMS = WEEKS.flatMap((w) => w.items);
const RUNS = WEEKS.flatMap((w) => w.runs);
const XTRAIN = WEEKS.flatMap((w) => w.xtrain);
const PRE_COMPLETED = ITEMS
  .filter((i) => i.week <= PRE_COMPLETED_THROUGH_WEEK && !PRE_COMPLETED_EXCEPT.includes(i.id))
  .map((i) => i.id);

const SIDEWAYS = [
  ["Protect order", "Saturday long run first, Monday quality second, Thursday third. Never stack two hard days back to back to \"catch up.\""],
  ["Miss a Monday workout", "Let it go, or do a short version (15 – 20 min tempo) as the warm-up to Thursday. Don't add it on top of the long run."],
  ["Miss a Thursday run", "Nothing changes — keep the week moving."],
  ["Miss the Saturday long run", "Move it to Sunday and make Monday easy. It never moves to the following Saturday on top of the next long run."],
  ["Sick or a niggle that changes your stride", "Take the week off running. Sharp pain, pain that worsens mid-run, or pain still there days later — stop and get it checked."],
  ["Two bad weeks in a row", "Repeat the last good week instead of jumping ahead. The long-run sequence — 14, 15, 16, 18, 20 — matters more than the calendar."],
];

const RACES = [
  ["Sun Jan 31", "Little Patuxent River Half", "Columbia, MD — trail", "Optional fun. Easy effort only."],
  ["Sat Feb 13", "Falling for You Half", "Potomac, MD", "Could cover long-run miles. Do not race it."],
  ["Sun Feb 21", "District Dash Half", "Georgetown, DC — flat C&O towpath", "Tune-up option. $70 until Jan 31."],
  ["Sat Mar 6", "Half Donkey", "Alexandria, VA — Mount Vernon Trail", "Optional, steady effort inside a long run."],
  ["Sun Mar 14", "St. Patrick's Half", "Georgetown, DC", "Skip if running Rock 'n' Roll DC."],
  ["Sat Mar 20", "Rock 'n' Roll DC", "Washington, DC — hilly, monuments", "Dress-rehearsal option: first 8 mi at MP, full race kit."],
  ["Sun Mar 21", "Love Run Philadelphia Half", "Philadelphia, PA", "Skip — too close to other prep races."],
  ["Sat Apr 3", "Salisbury Half", "Salisbury, MD — flat and fast", "Easy only, if at all."],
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
  "Nike Zoom Fly 6",
  "Race socks",
  "Shorts and top tested on a long run",
  "Bib and pins / bib belt",
  "6 gels + 1 spare",
  "Anti-chafe",
  "Watch, charged",
  "Throwaway layer for the corral",
  "Change of clothes and food for the car",
];
