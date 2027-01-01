# Steam Player Count Badge
Show live Steam player counts in the game details stats row (next to Play Time and Achievements) in Steam Desktop mode, similar to [playcount-decky](https://github.com/itsOwen/playcount-decky) which unfortunately only works in Big Picture mode.
Click the badge to open the game's charts page on [SteamDB](https://steamdb.info/).

![Badge Example](images/screenshot.png)

## Features
- Live player count from Valve's public Steam Web API (no API key required)
- Refreshes every 30 seconds while a game is selected
- Badge styling matches Steam's native stats tiles
- Click badge to open SteamDB charts in your system browser

## Requirements
- [Millennium](https://github.com/SteamClientHomebrew/Millennium)

## Installation
1. Build the plugin (below) to get `dist/playercount-badge.star`.
2. Copy that file into Millennium's `plugins` folder.
3. Restart Steam and enable the plugin.

## Building
Requires Node.js 22 or newer.
```bash
npm ci
npm run build
```
Or with Docker: `./scripts/build.sh`.

## Notes
Most of this plugin was written with Composer 2.5 as I don't work with TypeScript, but nobody had made this plugin yet. It works, which is all that I care about.
Data is sourced from
```text
https://api.steampowered.com/ISteamUserStats/GetNumberOfCurrentPlayers/v1/?appid={APPID}
```
