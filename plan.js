// Delaware Marathon training plan data — transcribed from the 18-week plan PDF.
// Dec 14, 2026 – Apr 18, 2027. Mon easy / Thu quality / Sat long.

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
    role: "Daily trainer — easy Mondays and easy-paced long runs",
  },
  mach: {
    name: "Hoka Mach 6",
    short: "Mach 6",
    color: "#e8a33d",
    role: "Uptempo trainer — Thursday tempo, intervals and strides",
  },
  zoomfly: {
    name: "Nike Zoom Fly 6",
    short: "Zoom Fly 6",
    color: "#d64545",
    role: "Race shoe — marathon-pace work, dress rehearsals, race day. Target 50–100 mi by Apr 18.",
  },
};

const PACES = [
  { effort: "Easy", pace: "10:45 – 11:15", feel: "Full conversation, nose-breathing possible", use: "Most miles, Monday recovery runs" },
  { effort: "Long run", pace: "10:45 – 11:30", feel: "Easy, patient, finish tired but not wrecked", use: "Saturday long runs" },
  { effort: "Marathon pace (MP)", pace: "10:00", feel: "Steady, controlled — a 4:22 marathon if held", use: "MP blocks inside long runs, rehearsal half" },
  { effort: "Tempo", pace: "9:30 – 9:45", feel: "Comfortably hard, short phrases only", use: "Thursday quality sessions" },
  { effort: "Half pace", pace: "About 9:50", feel: "Your Baltimore effort", use: "Prep half marathons only" },
];

const BLOCKS = [
  { name: "Base", weeks: [1, 4], dates: "Dec 14 – Jan 10", job: "Rebuild routine. Easy miles, strides, first 12-miler." },
  { name: "Build 1", weeks: [5, 10], dates: "Jan 11 – Feb 21", job: "Long run to 16 miles. First tune-up half on Feb 21." },
  { name: "Build 2", weeks: [11, 15], dates: "Feb 22 – Mar 28", job: "Marathon-pace work, 17-, 18- and 20-milers, Rock 'n' Roll DC Sat Mar 20." },
  { name: "Taper + race", weeks: [16, 18], dates: "Mar 29 – Apr 18", job: "Cut volume, keep a little sharpness, arrive fresh. Race Sun, Apr 18." },
];

// Pace strings used below
const P = {
  easy: "Easy 10:45 – 11:15 / mi",
  long: "Long 10:45 – 11:30 / mi",
  longMP: "Long 10:45 – 11:30 / mi, finish last 2 – 4 mi at MP (10:00) or faster",
  tempo: "Warm up easy · tempo at 9:30 – 9:45 / mi · cool down easy",
  intervals: "Warm up easy · hard reps controlled (~9:15 – 9:30), easy jog recoveries",
  mp: "Warm up easy · MP block at 10:00 / mi · cool down easy",
  strides: "Easy 10:45 – 11:15 / mi + 6 × 20 sec strides (quick, relaxed — not sprints)",
};

const WHY = {
  guide: "Guide 19 — stable, cushioned daily trainer for easy miles",
  guideLong: "Guide 19 — cushioned and stable for long time on feet",
  mach: "Mach 6 — light and responsive for faster work",
  zoomflyMP: "Zoom Fly 6 — race shoe; break it in at marathon pace",
  zoomflyRehearsal: "Zoom Fly 6 — race-day dress rehearsal in race shoes",
  zoomflyRace: "Zoom Fly 6 — race day. Nothing new.",
};

// [week, dates label, focus, weekNote, runs[]]
// run: [dayOffsetFromMonday, type, miles, title, workout, pace, shoe, why, notes?]
const WEEK_DATA = [
  [1, "Dec 14 – 20", "Routine first. Relearn the 3-day rhythm.", "", [
    [0, "easy", 5, "Easy run", "5 mi easy", P.easy, "guide", WHY.guide],
    [3, "quality", 7, "Easy + strides", "7 mi, incl. 6 strides", P.strides, "mach", WHY.mach],
    [5, "long", 10, "Long run", "10 mi easy", P.long, "guide", WHY.guideLong],
  ]],
  [2, "Dec 21 – 27", "Holiday week — done beats perfect. Shift days, keep all three runs.", "", [
    [0, "easy", 5, "Easy run", "5 mi easy", P.easy, "guide", WHY.guide],
    [3, "quality", 8, "Tempo", "8 mi, incl. 20 min tempo", P.tempo, "mach", WHY.mach],
    [5, "long", 11, "Long run", "11 mi easy", P.long, "guide", WHY.guideLong],
  ]],
  [3, "Dec 28 – Jan 3", "First 12-miler. Start practicing long-run fueling now.", "", [
    [0, "easy", 6, "Easy run", "6 mi easy", P.easy, "guide", WHY.guide],
    [3, "quality", 8, "Tempo", "8 mi, incl. 2 × 10 min tempo", P.tempo, "mach", WHY.mach],
    [5, "long", 12, "Long run", "12 mi easy — first fueling rehearsal (gel every 30 – 40 min)", P.long, "guide", WHY.guideLong],
  ]],
  [4, "Jan 4 – 10", "Cutback. Absorb the block, sleep, reset.", "", [
    [0, "easy", 4, "Easy run", "4 mi easy", P.easy, "guide", WHY.guide],
    [3, "quality", 7, "Easy + strides", "7 mi easy + strides", P.strides, "mach", WHY.mach],
    [5, "long", 9, "Long run", "9 mi easy", P.long, "guide", WHY.guideLong],
  ]],
  [5, "Jan 11 – 17", "Long run past half distance. Gel every 30 – 40 min.", "", [
    [0, "easy", 6, "Easy run", "6 mi easy", P.easy, "guide", WHY.guide],
    [3, "quality", 9, "Tempo", "9 mi, incl. 25 min tempo", P.tempo, "mach", WHY.mach],
    [5, "long", 13, "Long run", "13 mi — finish the last 2 – 4 mi at MP or faster", P.longMP, "guide", WHY.guideLong],
  ]],
  [6, "Jan 18 – 24", "First intervals. Hard means controlled, not all-out.", "", [
    [0, "easy", 7, "Easy run", "7 mi easy", P.easy, "guide", WHY.guide],
    [3, "quality", 9, "Intervals", "9 mi, incl. 5 × 3 min hard", P.intervals, "mach", WHY.mach],
    [5, "long", 14, "Long run", "14 mi — finish the last 2 – 4 mi at MP or faster", P.longMP, "guide", WHY.guideLong],
  ]],
  [7, "Jan 25 – 31", "First marathon-pace taste.", "Optional: Sun Jan 31 Little Patuxent River trail half (Columbia, MD) — easy fun only, and drop Monday if you run it.", [
    [0, "easy", 7, "Easy run", "7 mi easy", P.easy, "guide", WHY.guide],
    [3, "quality", 9, "Marathon pace", "9 mi, incl. 3 mi at MP", P.mp, "mach", WHY.mach],
    [5, "long", 15, "Long run", "15 mi — finish the last 2 – 4 mi at MP or faster", P.longMP, "guide", WHY.guideLong],
  ]],
  [8, "Feb 1 – 7", "Cutback. Check shoe wear — order replacements before you need them.", "Buy the Zoom Fly 6 now if you don't have them — first run in them is Thu Mar 4.", [
    [0, "easy", 5, "Easy run", "5 mi easy", P.easy, "guide", WHY.guide],
    [3, "quality", 8, "Easy + strides", "8 mi easy + strides", P.strides, "mach", WHY.mach],
    [5, "long", 10, "Long run", "10 mi easy", P.long, "guide", WHY.guideLong],
  ]],
  [9, "Feb 8 – 14", "Biggest long run yet.", "Sat Feb 13 Falling for You Half (Potomac) can serve as the first 13.1 of the long run — add an easy 3 after, no racing it.", [
    [0, "easy", 7, "Easy run", "7 mi easy", P.easy, "guide", WHY.guide],
    [3, "quality", 9, "Tempo", "9 mi, incl. 30 min tempo", P.tempo, "mach", WHY.mach],
    [5, "long", 16, "Long run", "16 mi — finish the last 2 – 4 mi at MP or faster", P.longMP, "guide", WHY.guideLong],
  ]],
  [10, "Feb 15 – 21", "First tune-up: run at half effort, practice race-morning routine end to end.", "District Dash Half replaces this week's long run. Enter before the Jan 31 price rise ($70).", [
    [0, "easy", 5, "Easy run", "5 mi easy", P.easy, "guide", WHY.guide],
    [3, "quality", 7, "Tempo", "7 mi, incl. 15 min tempo", P.tempo, "mach", WHY.mach],
    [6, "race", 13.1, "District Dash Half", "RACE — Georgetown, DC. Flat C&O Canal towpath. Full race-morning rehearsal: wake-up, breakfast, gear, warm-up.", "Half effort ~9:50 / mi — match Baltimore on a flat course", "mach", "Mach 6 — fast, familiar shoe for a half-marathon effort"],
  ]],
  [11, "Feb 22 – 28", "Recovery from District Dash. Easy means easy all week.", "", [
    [0, "easy", 5, "Easy run", "5 mi easy — short and easy after the race", P.easy, "guide", WHY.guide],
    [3, "quality", 7, "Easy + strides", "7 mi easy + strides", P.strides, "mach", WHY.mach],
    [5, "long", 12, "Long run", "12 mi easy", P.long, "guide", WHY.guideLong],
  ]],
  [12, "Mar 1 – 7", "MP becomes real.", "Optional: Sat Mar 6 Half Donkey (Alexandria) as the middle 13.1 of the 17 — steady, not raced.", [
    [0, "easy", 7, "Easy run", "7 mi easy", P.easy, "guide", WHY.guide],
    [3, "quality", 10, "Marathon pace", "10 mi, incl. 4 mi at MP", P.mp, "zoomfly", WHY.zoomflyMP, "First run in the Zoom Fly 6."],
    [5, "long", 17, "Long run", "17 mi — finish the last 2 – 4 mi at MP or faster", P.longMP, "guide", WHY.guideLong],
  ]],
  [13, "Mar 8 – 14", "18-miler: the dress rehearsal for fueling and late-run form.", "", [
    [0, "easy", 8, "Easy run", "8 mi easy", P.easy, "guide", WHY.guide],
    [3, "quality", 10, "Tempo", "10 mi, incl. 2 × 20 min tempo", P.tempo, "mach", WHY.mach],
    [5, "long", 18, "18-miler", "18 mi — last 3 mi at MP or faster. Full fueling rehearsal.", P.longMP, "zoomfly", WHY.zoomflyRehearsal],
  ]],
  [14, "Mar 15 – 21", "Big prep run: Rock 'n' Roll DC — the rehearsal for Delaware.", "Test the complete race kit: shoes, socks, shorts, anti-chafe, bib belt/pins, gels. Anything untested does not travel to Wilmington.", [
    [0, "easy", 6, "Easy run", "6 mi easy", P.easy, "guide", WHY.guide],
    [3, "quality", 8, "Marathon pace", "8 mi, incl. 15 min at MP", P.mp, "zoomfly", WHY.zoomflyMP],
    [5, "race", 13.1, "Rock 'n' Roll DC Half", "RACE — Washington, DC. Hilly monuments course. First 8 mi locked at MP (10:00), then progress only if you feel strong. Don't chase the climbs.", "MP 10:00 / mi for 8 mi, then progress", "zoomfly", WHY.zoomflyRehearsal],
  ]],
  [15, "Mar 22 – 28", "Peak week. After this, the work is done — the taper just reveals it.", "", [
    [0, "easy", 8, "Easy run", "8 mi easy", P.easy, "guide", WHY.guide],
    [3, "quality", 10, "Marathon pace", "10 mi, incl. 5 mi at MP", P.mp, "zoomfly", WHY.zoomflyMP],
    [5, "long", 20, "20-miler", "20 mi — negative-split rehearsal: first 16 easy, last 4 at MP or faster", "First 16 at 10:45 – 11:30, last 4 at 10:00 or faster", "zoomfly", WHY.zoomflyRehearsal],
  ]],
  [16, "Mar 29 – Apr 4", "Taper 1.", "Optional: Sat Apr 3 Salisbury Half as this long run — easy effort only, walk the aid stations, no time goal.", [
    [0, "easy", 6, "Easy run", "6 mi easy", P.easy, "guide", WHY.guide],
    [3, "quality", 8, "Marathon pace", "8 mi, incl. 3 mi at MP", P.mp, "zoomfly", WHY.zoomflyMP],
    [5, "long", 14, "Long run", "14 mi easy", P.long, "guide", WHY.guideLong],
  ]],
  [17, "Apr 5 – 11", "Taper 2.", "Do NOT race Sun Apr 11 Coastal Delaware Half — seven days out, a hard 13.1 costs you the marathon.", [
    [0, "easy", 5, "Easy run", "5 mi easy", P.easy, "guide", WHY.guide],
    [3, "quality", 6, "Tempo", "6 mi, incl. 20 min tempo", P.tempo, "mach", WHY.mach],
    [5, "long", 10, "Long run", "10 mi easy", P.long, "guide", WHY.guideLong],
  ]],
  [18, "Apr 12 – 18", "Race week. Arrive fresh.", "Drive up Saturday Apr 17. Packet pickup, recon the start, kit laid out, in bed early.", [
    [0, "easy", 4, "Easy run", "4 mi easy", P.easy, "guide", WHY.guide],
    [3, "quality", 5, "Shakeout + strides", "5 mi shakeout + strides", P.strides, "zoomfly", "Zoom Fly 6 — last check in race shoes"],
    [6, "marathon", 26.2, "Delaware Marathon", "RACE — 7:00 AM, Tubman Garrett Riverfront Park. Miles 1 – 13 at ~10:10, miles 14 – 26.2 at ~9:50. Gel every 30 – 40 min (~mi 4, 8, 12, 16, 20, 23).", "First 2 mi 10:10 – 10:15 · halfway ~2:13 · home at 9:50 · finish under 4:22", "zoomfly", WHY.zoomflyRace],
  ]],
];

const DAY_NAMES = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const PLAN_START = new Date(2026, 11, 14); // Mon Dec 14, 2026 (local)

function isoDate(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

const WEEKS = WEEK_DATA.map(([week, dates, focus, note, runs]) => {
  const block = BLOCKS.find((b) => week >= b.weeks[0] && week <= b.weeks[1]).name;
  return {
    week,
    dates,
    focus,
    note,
    block,
    cutback: [4, 8, 11].includes(week),
    taper: week >= 16,
    runs: runs.map(([offset, type, miles, title, workout, pace, shoe, why, notes]) => {
      const d = new Date(PLAN_START);
      d.setDate(d.getDate() + (week - 1) * 7 + offset);
      return {
        id: `w${week}-${DAY_NAMES[offset].toLowerCase()}`,
        week,
        date: isoDate(d),
        day: DAY_NAMES[offset],
        type,
        miles,
        title,
        workout,
        pace,
        shoe,
        why,
        notes: notes || "",
      };
    }),
  };
});

const RUNS = WEEKS.flatMap((w) => w.runs);

const SIDEWAYS = [
  ["Miss Monday", "Nothing changes. Monday is the most expendable run in the plan."],
  ["Miss Thursday", "Do a shorter version Saturday before the long run (15 – 20 min tempo as a warm-up), or let it go. Do not move quality to Friday."],
  ["Miss Saturday", "The long run moves to Sunday and Monday becomes a rest day. It never moves to the following Saturday on top of the next long run."],
  ["Sick or a niggle that changes your stride", "Take the week off running. Sharp pain, pain that worsens mid-run, or pain still there Monday after Saturday — stop and get it checked."],
  ["Two bad weeks in a row", "Repeat the last good week instead of jumping to the scheduled one. The long-run sequence — 16, 17, 18, 20 — matters more than the calendar."],
  ["Protect order", "Saturday first, Thursday second, Monday last. Never stack two hard days back to back to \"catch up.\""],
];

const RACES = [
  ["Sun Jan 31", "Little Patuxent River Half", "Columbia, MD — trail", "Optional fun. Easy effort only. Drop Monday if you run it."],
  ["Sat Feb 13", "Falling for You Half", "Potomac, MD", "Use as Week 9 long-run miles. Do not race it."],
  ["Sun Feb 21", "District Dash Half ★", "Georgetown, DC — flat C&O towpath", "First tune-up — race it. $70 until Jan 31."],
  ["Sat Mar 6", "Half Donkey", "Alexandria, VA — Mount Vernon Trail", "Optional. Fits inside the Week 12 17-miler at steady effort."],
  ["Sun Mar 14", "St. Patrick's Half", "Georgetown, DC", "Skip — too close to Rock 'n' Roll DC."],
  ["Sat Mar 20", "Rock 'n' Roll DC ★", "Washington, DC — hilly, monuments", "The big rehearsal. First 8 mi at MP. Full race kit."],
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
  "Nike Zoom Fly 6 (50 – 100 mi on them)",
  "Race socks",
  "Shorts and top worn at Rock 'n' Roll DC",
  "Bib and pins / bib belt",
  "6 gels + 1 spare",
  "Anti-chafe",
  "Watch, charged",
  "Throwaway layer for the corral",
  "Change of clothes and food for the car",
];
