# Kalubowila Hospital 3D map

An unofficial prototype of a 3D wayfinding map for Colombo South Teaching Hospital (Kalubowila), Sri Lanka. Fly over the site, walk around it, go inside buildings and search for wards.

Open `index.html` in a browser. There is no build step.

**Not for finding your way yet.** Only the A&E and OPD tower has confirmed floors (from the hospital's signboards). Other places have a colour zone at best. Building heights and windows are guesses, and every room, corridor and piece of furniture inside is imagined.

- `basemap.js`: building and road shapes, © OpenStreetMap contributors, [ODbL](https://www.openstreetmap.org/copyright)
- `places.js`: wards, services and the published survey data
- `inside.js`: imagined interiors, furnished by what is on each floor
- `inside.html`: list of floors and rooms
- `app.js`: the 3D map
- `vendor/`: three.js r147 (MIT)
