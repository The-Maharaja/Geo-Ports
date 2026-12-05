# ✈️ Geo-ports

**Custom airport buildings for [GeoFS](https://www.geo-fs.com).** Hand-modelled terminals and towers, placed where they stand in the real world, loaded only when you're close enough to see them.

Join the [discord server](https://github.com/The-Maharaja/Geo-Ports/) for project status and development updates!

![Delhi ATC Tower in GeoFS](https://github.com/user-attachments/assets/bbe9b002-7aa2-46ea-8e48-5764a58c7db0)

---

## What you get

- **Real, detailed buildings** that GeoFS doesn't have by default, modelled by the community.
- **Light on your system.** Models load by distance. Fly 20 km from an airport and nothing from it is loaded. Models stream in one at a time as you approach, so busy airports don't freeze the game.
- **Nothing to configure.** Install it, load GeoFS, fly.

## Available now

| Airport | Buildings | Status |
| --- | --- | --- |
| Delhi (VIDP) | ATC Tower | ✅ Available |
| Bengaluru (VOBL) | ATC Tower, cargo building (DHL, FedEx, UPS), Shell gas station, IndiGo MRO, Blue Dart Express Terminal 2, arch and plane-spotting tower, water tank and plane spotter | ✅ Available |
| Hong Kong (VHHH) | Terminal 1, south tower | ✅ Available |
| Tokyo Haneda (RJTT) | Terminal 1, tower | ✅ Available |
| Shanghai Pudong (ZSPD) | Terminal 1, tower | ✅ Available |
| Beijing Capital (ZBAA) | West tower | ✅ Available |

More buildings and airports are on the way. Want to add one? See [Contributing](#contributing).

---

## Install

1. Install the [Tampermonkey](https://www.tampermonkey.net/) extension for your browser.
2. Open the script link: **[geo-ports.user.js](https://raw.githubusercontent.com/The-Maharaja/Geo-Ports/main/geo-ports.user.js)**
3. Click **Install** in the Tampermonkey tab that opens.
4. Open [GeoFS](https://www.geo-fs.com) and fly to an airport on the list above.

Tampermonkey checks for new versions automatically, so new buildings appear without you reinstalling anything.

---

## Troubleshooting

**I don't see a building.**
- Check that Tampermonkey is enabled and that **Geo-ports** shows as on for the GeoFS page.
- Fly closer. Models only load within their load distance, and it can take a few seconds after you arrive.
- Press **F12**, open the **Console** tab, and look for lines starting with `[Geo-ports]`. They say what loaded and what failed.

**Buildings look doubled.**
- Another airport-building addon is probably adding the same building. Turn one of them off.

**Some default buildings are missing around Hong Kong airport.**
- That's intended. So the old airport buildings don't overlap the custom terminal, one GeoFS map tile is hidden. It covers an area of about 18 × 20 km around the airport (roughly north Lantau, Tung Chung and Ma Wan), so other default buildings in that area disappear too. Other airports are not affected.

**A GeoFS building overlaps or flickers through a custom one.**
- Open the browser console (F12) and run `localStorage.setItem("geoports-debug-tiles", "1")`, then reload GeoFS and fly there. The console lists every building tile GeoFS requests and whether it was blocked. [Open an issue](../../issues) with those lines, the airport and a screenshot. To turn it off, run `localStorage.removeItem("geoports-debug-tiles")`.

**It's in the wrong place, or floating or sunk.**
- Please [open an issue](../../issues) with the airport, the building and a screenshot. Positions are tuned by hand and we're glad to fix them.

---

## Contributing

Geo-ports is community-built. If you can model, you can add a building:

1. **Model it** in Blender and export a `.glb`.
2. **Host it** on GitHub.
3. **Place it** with the Geo-ports Dev Tool.
4. **Send it to us** through Discord or a GitHub issue.

The full steps are in the **[Contribution Guide](ContributionGuide.md)**.

---

## Credits

- **Delhi ATC Tower:** The-Maharaja
- **Bengaluru (VOBL) buildings:** used with permission
  - ATC tower, cargo building (DHL, FedEx, UPS), Shell gas station, IndiGo MRO, Blue Dart Express Terminal 2: from [greenairways](https://github.com/greenairways)'s Bengaluru work
  - Arch and plane-spotting tower, water tank and plane spotter: from [SpeedBird4284](https://github.com/SpeedBird4284)'s [GeoFS-3D-buildings](https://github.com/SpeedBird4284/GeoFS-3D-buildings)
- **Tokyo Haneda (RJTT) Terminal 1 and tower, Hong Kong (VHHH) Terminal 1 and south tower, Shanghai Pudong (ZSPD) Terminal 1 and tower, Beijing Capital (ZBAA) west tower:** [rdpsitw](https://github.com/rdpsitw), used with permission. The Hong Kong model is an optimised copy (same geometry, smaller file and textures).
- **Hiding the old Hong Kong airport buildings:** uses the same map tile as [greenairways](https://github.com/greenairways)'s old GeoFS OSM Airport Models, used with permission

Everyone who contributes a model is credited here.

## Contact

- Discord: **`the_maharaja`**
- GitHub: [open an issue](../../issues)

## License

The scripts are released under the [MIT License](LICENSE). Models are the work of their credited creators.

---

*Geo-ports is a community project. It is not affiliated with or endorsed by GeoFS.*
