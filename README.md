# Neverest — a planet full of signals

An in-depth field note on [Neverest](https://github.com/meetfleet/neverest): the open-source 3D globe that brings public signals into one explorable picture. Follow a live aircraft, ride inside a tracked flight, inspect a satellite pass, replay the weather, ask the scene a question, or let an agent work with the same globe.

**[Read the full story](https://meetfleet.github.io/intelotfey/blog/neverest/)** · **[Explore the Neverest source](https://github.com/meetfleet/neverest)**

## The whole planet, one signal at a time

![Animated overview of Neverest — a sensor-style globe with public signals](public/blog/neverest/media/hero.webp)

Neverest turns a collection of separate public feeds into one shared spatial interface. Flights, vessels, satellites, earthquakes, fires, weather, public cameras, transit, radio, news, and recent imagery can be inspected in context on a 3D globe. Each source keeps its own identity and limits; putting them together makes exploration easier, not conclusions automatic.

## What you can do with it

<table>
<tr>
<td width="33%" valign="top"><img src="public/blog/neverest/media/voice.webp" alt="Voice and chat interaction with the Neverest globe" width="100%"><br><b>Ask the planet</b><br>Use voice or chat to ask about the current scene, search, filter, move the camera, and annotate the globe.</td>
<td width="33%" valign="top"><img src="public/blog/neverest/media/flights.webp" alt="Aircraft and vessels tracked on the Neverest globe" width="100%"><br><b>Track movement</b><br>Follow aircraft, ships, and transit. Select an object to bring its context, telemetry, and trail into view.</td>
<td width="33%" valign="top"><img src="public/blog/neverest/media/satellites.webp" alt="Satellite objects surrounding the globe" width="100%"><br><b>Look to orbit</b><br>Explore orbital objects, follow the ISS, and ask when a loaded satellite rises over a location.</td>
</tr>
<tr>
<td width="33%" valign="top"><img src="public/blog/neverest/media/cockpit.webp" alt="A rendered flight cockpit above terrain" width="100%"><br><b>Enter the cockpit</b><br>Ride with a tracked flight, keep the terrain under the aircraft, and switch sensor looks in motion.</td>
<td width="33%" valign="top"><img src="public/blog/neverest/media/cameras.webp" alt="Public camera views arranged over the globe" width="100%"><br><b>Look through public cameras</b><br>Project camera locations into the city and inspect estimated viewsheds: where each view reaches and where it goes blind.</td>
<td width="33%" valign="top"><img src="public/blog/neverest/media/weather.webp" alt="Weather layers and cyclone tracks on the globe" width="100%"><br><b>Read weather through time</b><br>Animate forecast wind, replay observed radar, clouds, and lightning, and inspect cyclone tracks and uncertainty cones.</td>
</tr>
<tr>
<td width="33%" valign="top"><img src="public/blog/neverest/media/imagery.webp" alt="Recent satellite imagery draped on terrain" width="100%"><br><b>Bring in recent imagery</b><br>Draw a search area and retrieve available Sentinel-2 scenes for fires and other events.</td>
<td width="33%" valign="top"><img src="public/blog/neverest/media/transit.webp" alt="Transit vehicles moving through a 3D city" width="100%"><br><b>Follow transit</b><br>Inspect live buses, trams, trains, and ferries in the cities with supported operator feeds.</td>
<td width="33%" valign="top"><img src="public/blog/neverest/media/sdr.webp" alt="RF spectrum and SDR activity in Neverest" width="100%"><br><b>Bring your own receiver</b><br>Connect an SDR and visualize the signals you are detecting.</td>
</tr>
<tr>
<td width="33%" valign="top"><img src="public/blog/neverest/media/radio.webp" alt="World radio stations tuned from the globe" width="100%"><br><b>Tune the world</b><br>Find radio near a place and move across a catalogue of up to 750 stations.</td>
<td width="33%" valign="top"><img src="public/blog/neverest/media/mcp.webp" alt="An AI agent interacting with the Neverest globe through MCP" width="100%"><br><b>Give agents the same picture</b><br>Use the local MCP server so Claude, Codex, or ChatGPT can query the scene and open a view in the globe.</td>
<td width="33%" valign="top"><img src="public/blog/neverest/media/director.webp" alt="Director Mode annotations and paths on the globe" width="100%"><br><b>Direct and annotate</b><br>Draw boundaries, sketch paths, place notes, and capture cinematic camera tours.</td>
</tr>
</table>

## Built to be explored carefully

The globe can look cinematic; the data still needs context. Feeds can be delayed, incomplete, unavailable, or regionally limited. Traffic is simulated along real roads from aggregate location data. Camera poses and some trajectories are estimates. Neverest labels uncertainty and source status, and the project explicitly says it is not for navigation, emergency response, or other safety-critical use.

The keyless baseline runs locally in a browser. Optional provider keys unlock additional layers and map styles, with the project documenting what each one enables, how credentials are stored, and where costs can arise. The source is open to inspection and extension.

**[Read the long-form Neverest feature](https://meetfleet.github.io/intelotfey/blog/neverest/)** · **[Quick start in the source README](https://github.com/meetfleet/neverest#-quick-start)**

### Media credit

The animated WebP clips above are from the Neverest project README and are included unchanged as project documentation. They were created by Bilawal Sidhu and Halfpixel, Inc.; some contain Google Photorealistic 3D Tiles and third-party data layers with in-frame attribution. See the [media provenance and permissions](https://github.com/meetfleet/neverest/blob/main/docs/media/README.md) and the [project data terms](https://github.com/meetfleet/neverest/blob/main/DATA_SOURCES.md). The previous MP4-derived GIF and stills have been removed.
