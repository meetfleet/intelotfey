# Neverest, seen from the ground

An editorial field note on **Neverest**: an open-source globe that brings public signals into one navigable view. The feature story lives at [`/blog/neverest/`](https://meetfleet.github.io/intelotfey/blog/neverest/).

<p align="center">
  <img src="public/blog/neverest/media/neverest-demo.gif" alt="A short Neverest globe demo: public signals, a tracked object, and the globe in motion" width="520" />
</p>

<p align="center"><em>The planet is broadcasting. Neverest gives those signals a shared place.</em></p>

## A world of separate signals

Aircraft transponders, vessel beacons, orbital elements, earthquakes, weather, public cameras and more each describe one part of the world. Neverest brings those layers together on a live 3D globe, then lets you move from a global pattern to an individual object and back again.

![Night-side view of the Neverest globe](public/blog/neverest/media/neverest-globe.jpg)

## From looking to following

Select a signal and Neverest can keep it in view, draw its path, surface available context, and let you return to the wider picture. The same interface can stage satellite passes, weather, public cameras, radio, transit and other layers alongside flights, ships and seismic activity.

| Track | Ask | Compare |
| --- | --- | --- |
| Follow an object and keep its context in view. | Use voice or chat to ask about the current globe. | Toggle layers and inspect the relationships between signals. |

![A tracked event and surrounding globe context](public/blog/neverest/media/neverest-tracking.jpg)

## A note about the data

“Live” does not mean omniscient. Feeds can be delayed, incomplete, unavailable, or limited by their source. Some visual layers are estimates: traffic is simulated along real roads from aggregate location data, and public camera poses are approximate until calibrated. Neverest makes room for these limits instead of disguising them as certainty.

![Sensor-style view of the globe](public/blog/neverest/media/neverest-sensors.jpg)

## Run it, inspect it, extend it

Neverest runs locally in a browser. Start with the included sources, then bring in a provider key only when you choose a capability that needs one. Its layers are designed as modules, so the project can grow through new data sources, city packs, visual styles and tools.

**[Read the Neverest story](https://meetfleet.github.io/intelotfey/blog/neverest/)** · **[Open the source project](https://github.com/meetfleet/neverest)**
