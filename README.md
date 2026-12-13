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
| Run | Shoe |
|---|---|
| Easy runs, easy + strides, cutback-week long runs | Saucony Guide 19 |
| Tempo and interval sessions, race-week shakeout | Hoka Mach 6 |
| Long runs, marathon-pace work, both prep halves, race day | Nike Zoom Fly 6 |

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
