# Road to Wilmington 🏃

An interactive tracker for the Delaware Running Festival Marathon (Sun Apr 18, 2027 · goal 4:22 @ 10:00 / mi).

**Live site:** https://ktorr.github.io/marathon-training/

## The plan
- **Completed base (Nov 9 – Dec 13, 2026), weeks P1–P5.** Weeks 1–5 of the Marathon Training spreadsheet, kept as history.
- **18-week plan (Dec 14, 2026 – Apr 18, 2027).** The Delaware Marathon Training Plan PDF: Monday easy, Thursday quality, Saturday long, peaking at a 20-miler and 38 miles in Week 15. It includes two prep halves:
  - **District Dash Half**, Sun Feb 21: first tune-up, raced at half effort
  - **Rock 'n' Roll DC**, Sat Mar 20: dress rehearsal, first 8 mi at marathon pace, full race kit
- **Cross-training from the spreadsheet:** Tuesday glutes, Friday arms, Sunday abs (skipped on race Sundays). The Wednesday run club isn't tracked.

## Shoe rotation
| Shoe | Runs | Planned miles (Dec 14 to race) |
|---|---|---|
| Saucony Guide 19 | Every Monday easy run, easy + strides days, easy-paced long runs | ≈223 |
| Hoka Mach 6 | Tempo and interval Thursdays, long runs with MP finishes (13 to 17 mi and the 20-miler), District Dash Half, race-week shakeout | ≈196 |
| Nike Zoom Fly 6 | MP Thursdays in Weeks 12, 15 and 16, the 18-miler, Rock 'n' Roll DC, race day | ≈59 + 26.2 |

The Zoom Fly 6 had 26 mi on it at the start of the plan, so it reaches about 85 mi on race morning,
inside the plan's 50 to 100 mi target for race shoes. Shoe use in the completed base weeks wasn't
recorded. Enter each pair's mileage as of Dec 13 in the **Shoes** tab to get accurate wear warnings.

## Features
- **Next run card** shows the workout, target pace, which shoe to wear and why, the week's focus, and any cross-training due today
- **Check off runs and cross-training**, and log a run's actual distance, time (pace is calculated for you), effort, and notes
- **Progress ring, weekly mileage chart** (completed base plus the 18 weeks), and run streak
- **Shoe tracker** with 300–400 mi retirement warnings
- **Reference** pages: paces, what to do if a week goes sideways, prep races, race-weekend timeline, negative-split plan, and a pack list

## Saving progress
Progress is saved in your browser's localStorage, so it stays on the device you use. The completed base
comes pre-marked. To move progress to another device, open **Backup**, copy the backup code, and
paste it into **Import** on that device.

## Editing the plan
All of the schedule data is in `plan.js`. The site is plain HTML, CSS, and JS, with no build step.
