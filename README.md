# Road to Wilmington 🏃

An interactive tracker for an 18-week Delaware Marathon training plan
(Dec 14, 2026 – Apr 18, 2027 · goal 4:22 @ 10:00 / mi).

**Live site:** https://ktorr.github.io/marathon-training/

## Features
- **Next run card** shows the workout, target pace, and which shoe to wear before you head out
- **Check off runs** and log actual distance, time (pace is calculated for you), effort, and notes
- **Progress ring, weekly mileage chart, and streak** show how training is going
- **Shoe tracker** for Saucony Guide 19, Hoka Mach 6, and Nike Zoom Fly 6, including a race-ready (50–100 mi) meter for the Zoom Fly
- **Reference** pages: training paces, what to do if a week goes sideways, prep races, the race-weekend timeline, the negative-split plan, and a pack list

## Shoe rotation
| Run | Shoe |
|---|---|
| Monday easy, most Saturday long runs | Saucony Guide 19 |
| Thursday tempo / intervals / strides, District Dash Half | Hoka Mach 6 |
| Marathon-pace work from Week 12, 18- and 20-milers, Rock 'n' Roll DC, race day | Nike Zoom Fly 6 |

## Saving progress
Progress is saved in your browser's localStorage, so it stays on the device you use. To move it to
another device, open **Backup**, copy the backup code, and paste it into **Import** on that device.

## Editing the plan
All of the schedule data is in `plan.js`. The site is plain HTML, CSS, and JS, with no build step.
