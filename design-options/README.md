# Design options

Three clickable prototypes for the new site. Plain static HTML, no build step. Open `index.html` here or any option's `index.html` directly.

| Option | Concept | Signature moment |
|---|---|---|
| `a-departures/` | Railway station | Split-flap departure board for posts, live Marey time distance chart of the Cascais line |
| `b-yagos/` | Hyprland tiling desktop | One workspace per section, a terminal that takes commands, VRAM budget chart for the 3090 |
| `c-landscape/` | Topographic survey sheet | The home page is a loss surface; click to drop gradient descent walkers |

Shared content lives in `shared/content.src.js` (math as TeX). Run `node shared/prerender.js shared/content.src.js shared/content.js` (needs `npm i katex@0.16.9`) to pre-render math to native MathML, then copy `content.js` into each option folder.

Placeholders: the compute box CPU/RAM, every post except the workshop one, and project years are guesses to replace.
