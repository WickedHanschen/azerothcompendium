# The Azeroth Compendium

[![The Azeroth Compendium home page with the Dark Portal](docs/banner.png)](https://wickedhanschen.github.io/azerothcompendium/)

**[Library](https://wickedhanschen.github.io/azerothcompendium/) · [Codex](https://wickedhanschen.github.io/azerothcompendium/#codex) · [Atlas](https://wickedhanschen.github.io/azerothcompendium/#atlas) · [Timeline](https://wickedhanschen.github.io/azerothcompendium/#timeline)**

An illustrated guide to Warcraft lore, from the shaping of Azeroth to *Midnight*. Follow the story in order, look up a character, or explore a region before you visit it in game.

## Where to start

- **Library** — Browse five ages and 19 volumes, including two alternate timelines. Choose a cover to see the Codex entries for that part of the story.
- **Codex** — Search 998 entries by name or keyword. Filter by volume, category, playable race or instance type. Instance filters cover dungeons, raids, delves, battlegrounds and arenas.
- **Atlas** — Choose one of 12 illustrated maps and open any of 119 locations from its marker or the alphabetical index. On smaller screens, the index sits below the map.
- **Timeline** — Follow the main chronology and see where the *Forever* and *Draenor* timelines branch off.

Try [Thrall’s entry](https://wickedhanschen.github.io/azerothcompendium/#thrall) to see how a character’s story changes across games. Each entry groups its text by volume and links to related entries and [Warcraft Wiki](https://warcraft.wiki.gg/). Copy the address to share the entry directly.

| Thrall in the Codex | Eastern Kingdoms in the Atlas |
|---|---|
| [![Thrall’s story grouped by volume](docs/screenshots/entry.png)](https://wickedhanschen.github.io/azerothcompendium/#thrall) | [![Eastern Kingdoms with interactive markers and a location index](docs/screenshots/map.png)](https://wickedhanschen.github.io/azerothcompendium/#atlas) |

## Maps

The maps are stylized and not to scale. The Atlas remembers the last region you selected in your browser.

- **Azeroth** — Eastern Kingdoms, Kalimdor, Northrend, Pandaria, Broken Isles, Kul Tiras & Zandalar, Dragon Isles, Khaz Algar and Quel’Thalas.
- **Other worlds and realms** — Outland, Draenor and the Shadowlands.

## Reading order

[The Ages Before](https://wickedhanschen.github.io/azerothcompendium/#ages) opens with *The Shaping of the World*, followed by *The First Empires*, *The War of the Ancients*, *After the Sundering* and *The Doom of Draenor*.

| Volume | Title | Game |
|---|---|---|
| I | The First War | Warcraft: Orcs & Humans |
| II | The Second War | Warcraft II: Tides of Darkness |
| III | The Invasion of Draenor | Warcraft II: Beyond the Dark Portal |
| IV | The Third War | Warcraft III: Reign of Chaos |
| V | A Crown of Ice | Warcraft III: The Frozen Throne |
| VI | Ashes of Lordaeron | Warcraft III Reforged: Forsaken Kingdom |
| VII | Azeroth Reborn | World of Warcraft |
| VIII | The Shattered Frontier | The Burning Crusade |
| IX | The Long Winter | Wrath of the Lich King |
| X | The World Torn Open | Cataclysm |
| XI | The Hidden Continent | Mists of Pandaria |
| XII | The Burning Return | Legion |
| XIII | The Fourth War | Battle for Azeroth |
| XIV | Beyond the Veil | Shadowlands |
| XV | Wings over the Isles | Dragonflight |
| XVI | The World Below | The War Within |
| XVII | The Sun Sets | Midnight |

Two companion volumes follow the alternate timelines:

| Volume | Title | Game |
|---|---|---|
| ∞ Forever | The Endless Year | World of Warcraft: Forever |
| ◐ Draenor | The Iron Tide | Warlords of Draenor |

Volume XVIII, *The Titan Stirs* (*The Last Titan*), is marked as forthcoming in the Library.

## On mobile

Swipe across the Codex filters to see more categories. Entries open in a sheet at the bottom of the screen. On iPhone, choose **Share → Add to Home Screen** in Safari to save the site as *Azeroth Companion*.

## Run locally

Clone the repository and open `index.html` in a browser. Keep the JavaScript and CSS files alongside it. No package installation or build step is required.

| File | Purpose |
|---|---|
| `index.html` | Lore entries, volume and region data, search, navigation, map markers and timeline |
| `design.css` | Site theme and responsive layouts |
| `atlas.js` | Canvas illustration of the Dark Portal on the home page |
| `volumes.js` | SVG artwork for the 25 Library covers and Codex headers |
| `plates.js` | SVG terrain, coastlines, landmarks and labels for the Atlas |
| `apple-touch-icon.png` | Home screen icon |
| `docs/` | README banner and screenshots |
| `.nojekyll` | Lets GitHub Pages serve the static files directly |

GitHub Pages publishes from the root of `main`. The site uses browser storage for the selected map and loads fonts from Google Fonts. It has no sign-in or analytics code.

## Contributing

[Report a mistake or suggest a feature](https://github.com/WickedHanschen/azerothcompendium/issues/new). For lore corrections, include the entry link and the relevant Warcraft Wiki article. Pull requests are welcome.

When editing a map, keep the artwork in `plates.js` and the entry coordinates in `index.html` aligned on the same 560 × 760 grid. Check that the marker and index link open the same entry on desktop and mobile.

## Credits and license

Lore summaries draw on [Warcraft Wiki](https://warcraft.wiki.gg/). The site uses [Cinzel](https://fonts.google.com/specimen/Cinzel), [EB Garamond](https://fonts.google.com/specimen/EB+Garamond) and [Inter](https://fonts.google.com/specimen/Inter). The original site was developed with Claude, and the redesign and illustrated Atlas were developed with OpenAI Codex.

Code released under the [MIT License](LICENSE).

Unofficial fan project, unaffiliated with Blizzard Entertainment. Warcraft and World of Warcraft are trademarks of Blizzard Entertainment, Inc.
