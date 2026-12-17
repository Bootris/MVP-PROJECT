# MVP Project: brand assets

Upload these to Claude Design together with `docs/DESIGN-PROMPT.md`.

## Studio mark (v1, already live in every project's footer)

| File | What |
|---|---|
| `mvp-project-mark.svg` | Glyph: three rising steps (iteration → MVP → product), `currentColor` |
| `mvp-project-lockup.svg` | Footer lockup "Built by **MVP Project**" |

In the projects it renders at 11px, 50% opacity, inherits the footer color, full opacity on
hover, and becomes a link once `MVP_PROJECT_URL` (or the app's equivalent) is set.

## Project logos (`logos/`)

| File | Project | Source |
|---|---|---|
| `mvp-srbije.svg` | MVP Srbije (civic crowdfunding + volunteering) | mvp-app |
| `finansiranje-projekata.svg` | Finansiranje Projekata (grants search) | finansiranjeprojekata FE |
| `izbori-srbija.svg` | IZBORI SRBIJA (real-time election results) | izbori-rs favicon (ballot box mark) |
| `nadlezan-wordmark.svg` | Nadležan.rs | **rebuilt** from the site header, the site has no logo file |
| `nova-generacija.png` / `-white.png` | Nova Generacija (youth association) | nova-generacija |
| `fk-zeleznicar-nis.png` | FK Železničar Niš | FK--elezni-ar (converted from GIF) |

Missing: **Zepter** (logo only, no description: add the official file yourself).
No logo on purpose: **Tereni Medijane** (described as a community project) and **site-core** (internal platform).
