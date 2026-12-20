<p align="center">
  <img src="docs/banner.png" alt="The Azeroth Compendium: a lore companion to the world of Warcraft" width="100%">
</p>

<h1 align="center">The Azeroth Compendium</h1>
<h3 align="center">A lore companion to the world of Warcraft.</h3>

<p align="center">
  <a href="https://wickedhanschen.github.io/azerothcompendium/"><b>Read the Compendium</b></a> ·
  <a href="../../issues/new">Report a mistake</a>
</p>

<p align="center">
  <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-gold">
  <img alt="Website" src="https://img.shields.io/badge/website-GitHub%20Pages-blue">
  <img alt="Desktop and mobile" src="https://img.shields.io/badge/works%20on-desktop%20%7C%20mobile-blueviolet">
  <img alt="Checked on Warcraft Wiki" src="https://img.shields.io/badge/checked%20on-Warcraft%20Wiki-orange">
  <img alt="No dependencies" src="https://img.shields.io/badge/dependencies-none-success">
  <img alt="Vibecoded" src="https://img.shields.io/badge/vibecoded-claude-orange?logo=claude&logoColor=orange">
</p>

---

Know who they were before your character walks in.

**The Azeroth Compendium** gathers the places, peoples, powers and people of Warcraft, volume by volume: one volume for each game and expansion, from the coming of the Horde to the latest World of Warcraft expansion, after a prologue on the ages before the games. Every entry tells you what happened in each game it appears in, so you can read the story as it stood at any point, or all of it at once.

## Why you'll like it

- **Read it in order.** Each volume covers one game or expansion, so you can follow Azeroth's history one age at a time.
- **Or jump straight in.** Search the codex for a name, a place or an artifact and open its entry.
- **Know what happened when.** Inside an entry the text is split by volume, so you can see exactly what changed in each game.
- **Everything is linked.** Entries lead to related entries, to the dungeons, raids and delves tied to them, and to Warcraft Wiki for the full detail.
- **Checked, not guessed.** Every paragraph is written after reading the matching Warcraft Wiki article.
- **Works anywhere.** Desktop, tablet or phone. On iPhone it can sit on your home screen like an app.
- **Nothing to install.** One page, no accounts, no tracking.

## Features

### Volumes

A prologue, **The Ages Before**, comes first. It tells the history before the games, one age at a time, starting with **Age I · The Shaping of the World**: the titans, the Old Gods, the birth of the Burning Legion and the Ordering of Azeroth. More ages will follow.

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

Open a volume to read its story and see only its entries. The front page always shows how many entries, volumes and maps there are, so they aren't counted here.

### The codex

Every entry, with search and filters.

| Filter | What it shows |
|---|---|
| **Categories** | Places, factions, peoples, classes (with every specialization and hero talent tree), professions, figures, artifacts and events |
| **Dungeons, raids & delves** | Every entry tied to an instance, with a second filter for dungeons, raids or delves |
| **Playable races** | Every race you can play, with its faction, whether it is a core or allied race, and when it became playable |
| **Volume** | Only what happens in one game or expansion |

Each entry opens in full: a short summary, the text grouped by volume, the volumes it appears in, related entries, the instances tied to it, and a link to its Warcraft Wiki page.

### Maps

A map for each region, from the Eastern Kingdoms to the newest lands. Every place on a map opens its entry.

### Timeline

The main history runs down the page, volume by volume, and the alternate timelines branch off it. Open a volume to read its key moments. Dates are counted from the opening of the Dark Portal.

### Links to everything

Every section and entry has its own address, for example `#codex`, `#timeline` or `#arthas`, so you can bookmark or share it.

## Screenshots

| An entry | A map |
|---|---|
| ![Thrall's entry, with the text grouped by volume](docs/screenshots/entry.png) | ![The map of the Eastern Kingdoms](docs/screenshots/map.png) |

## Quick start

1. Open **[the Compendium](https://wickedhanschen.github.io/azerothcompendium/)**.
2. Search for a name, or pick a volume to start reading.
3. Click a place on the map, or any entry in the codex, to open it.

### On your phone

The menu and the codex filters become rows you can swipe sideways, and entries open as a sheet from the bottom. On iPhone, tap **Share → Add to Home Screen**: it gets its own icon, under the name *Azeroth Companion*.

## FAQ

**Where does the lore come from?**
From [Warcraft Wiki](https://warcraft.wiki.gg/). Every paragraph is written after reading the matching article and rewritten as a short summary; each entry links to its page for the full detail.

**Does it cover the latest patch?**
It grows with the game: new volumes, entries and patches are added over time.

**I found a mistake.**
Please [open an issue](../../issues/new) with the entry's name and, if you can, the Warcraft Wiki page that says otherwise.

**Does it collect anything about me?**
No. There are no accounts, cookies or analytics. The page loads its fonts from Google Fonts, and the Warcraft Wiki links open the wiki.

## Wishlist

Ideas, not promises. Open an issue if one of them matters to you:

- More maps
- Localisation

## Contributing

Corrections and ideas are welcome via [Issues](../../issues/new). Pull requests too: the whole site is one file, `index.html`, with no build step. Open it in a browser, or serve the folder with any static server; GitHub Pages publishes it straight from the `main` branch.

When suggesting a change to the lore, please link the Warcraft Wiki page it comes from.

<details>
<summary><b>Project layout</b></summary>

| Path | What's in it |
|---|---|
| `index.html` | The whole site: entries, maps, timeline, styles and script |
| `apple-touch-icon.png` | The home-screen icon for iPhone |
| `docs/banner.png` | The banner at the top of this file |
| `docs/screenshots/` | The screenshots above |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |

</details>

## Credits & License

Made for the people who want to know the world their characters live in.

- Lore researched on [Warcraft Wiki](https://warcraft.wiki.gg/) and rewritten in my own words.
- Fonts: [Cinzel](https://fonts.google.com/specimen/Cinzel), [EB Garamond](https://fonts.google.com/specimen/EB+Garamond) and [Inter](https://fonts.google.com/specimen/Inter), under the SIL Open Font License 1.1.
- The code of this site was written by [Claude](https://claude.ai), Anthropic's AI, following my ideas and directions.

Released under the [MIT License](LICENSE). The banner artwork was created for this project and is covered by the same license.

<sub>Unofficial fan project, not affiliated with or endorsed by Blizzard Entertainment. Warcraft, World of Warcraft and related names are trademarks of Blizzard Entertainment, Inc.</sub>
