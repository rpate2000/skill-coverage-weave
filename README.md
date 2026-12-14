# Coverage Weave
A workforce planning lab: which banking operations workflows lose qualified backup coverage after a headcount shock, and where can cross-training repair the gaps? **Synthetic portfolio practice; not employer or customer data.**

[Open the browser demo](https://rpate2000.github.io/skill-coverage-weave/)

## Decision
For synthetic week 519, all eight teams, 25% attrition, a qualification threshold of 74, and a target of 110 people per workflow, only **2 of 12** workflows meet the target using qualified current assignments. With 45 training places available and a 12-point training assumption, the planning heuristic reaches **12 of 12** and assigns 35 training places. With no training places it can still assign available qualified backups, but it cannot necessarily meet the target. Narrowing to Beacon, taking 50% attrition, raising the threshold to 86 and limiting each person to one workflow leaves **41** unfilled backup slots across 12 workflows even after four training places. These are simulated assignments, not measured training success.

## Data and audit
One fact is a weekly synthetic proficiency observation for a synthetic person × skill. 1,000 people in eight teams × 12 skills × 520 ordered weeks = **6,240,000** unique fact keys. Generator seed 2769 affects scores; home-workflow advantage, development, cyclical variation, and person-skill differences affect scores. The browser ships only 144,000 observations from the last 12 weeks. The generator evaluates the full corpus, with checksum 373,039,427 and 1,131,689 scores at least 75.

```sh
python3 audit.py
node test.js
python3 -m http.server 8789
```
Open localhost:8789 in a browser. No packages required for the dashboard or audits.

## Skills evidenced
- Workforce analytics, longitudinal data modelling, audit and reproducibility: `audit.py` and `audit.txt`.
- Capacity-constrained allocation and scenario analysis: `model.js`; eligibility, no duplication and hard budget/assignment capacity checks in `test.js`.
- BI dashboard design and operational storytelling: `index.html` and `ui.js` show the assignment weave, labeled values, live comparison, and CSV evidence.

## Method and limits
Attrition uses a deterministic selection of synthetic people so scenarios replay. Allocate qualified home assignments first; then fill the least-covered workflow with available backup candidates, preferring higher current scores; tie-breaking is deterministic. Unqualified candidates can enter only if the assumed training gain clears the threshold and training capacity remains. Existing assignments consume the per-person cap; existing over-target coverage is not rebalanced. The greedy heuristic is not a global optimum; coverage counts do not imply people can do simultaneous tasks, and simulated proficiency scores are not suitable for real personnel decisions.

Visual fingerprint: light butter paper (#f8f0bc), ink-indigo (#302587), and lilac (#8d59c7); single scorecard with slot-led horizontal threads and a target pin, not the existing Interval Capacity Studio's aubergine/lime half-hour queue model or Retail Transfer Map's geographic flow. Motion encodes entry of allocation layers and respects reduced motion.
