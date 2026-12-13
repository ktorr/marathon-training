# Road to Wilmington 🏃

An interactive tracker for a 16-week Delaware Marathon training block
(Dec 28, 2026 – Apr 18, 2027 · goal 4:22 @ 10:00 / mi).

**Live site:** https://ktorr.github.io/marathon-training/

## Features
- **Next run card** shows the workout, target pace, and which shoe to wear before you head out, plus any cross-training due today
- **Check off runs and cross-training sessions** (Tue glutes, Fri arms, Sun abs); log a run's actual distance, time (pace is calculated for you), effort, and notes
- **Progress ring, weekly mileage chart, and streak** show how training is going
- **Shoe tracker** for Saucony Guide 19, Hoka Mach 6, and Nike Zoom Fly 6
- **Reference** pages: training paces, what to do if a week goes sideways, prep races, the race-weekend timeline, the negative-split plan, and a pack list

## Weekly structure
| Day | Session | Usual shoe |
|---|---|---|
| Mon | Quality: tempo, tempo reps, intervals, hills (easy + strides in cutback weeks) | Hoka Mach 6 |
| Tue | Cross train — glutes | — |
| Thu | Steady (marathon pace) or easy | Zoom Fly 6 / Guide 19 |
| Fri | Cross train — arms | — |
| Sat | Long run | Zoom Fly 6 (Guide 19 in cutback weeks) |
| Sun | Cross train — abs | — |

The Wednesday run club isn't tracked. Distances for time-based and rep-based workouts are estimates
(shown with ≈); log the actual distance you ran.

## Saving progress
Progress is saved in your browser's localStorage, so it stays on the device you use. Weeks 1–5 come
pre-marked as done. To move progress to another device, open **Backup**, copy the backup code, and
paste it into **Import** on that device.

## Editing the plan
All of the schedule data is in `plan.js`. The site is plain HTML, CSS, and JS, with no build step.
