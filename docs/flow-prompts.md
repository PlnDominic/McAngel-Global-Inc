# Google Flow prompts for the McAngel homepage

The [United Carriers homepage](https://unitedcarriers.com/) opens on an oversized dotted globe with orange route lines. Below it, an aerial highway shot establishes scale, then isolated freight machinery and containers carry the motion. Overhead transport and cloud layers change the viewpoint farther down the page. The McAngel version uses its own Great Lakes viewpoint, equipment, compositions, and lettering. Start with stills and approve each composition before generating video.

| Homepage block | Reference cue | McAngel asset |
| --- | --- | --- |
| Hero | Oversized dotted globe, colored horizon, animated route arcs | G1 and G2, optional globe-only video. The site already has a procedural globe. |
| Company introduction | Aerial highway image | H1, a Greater Toronto Area freight corridor |
| Services and freight handling | Large cutout machinery, container plates, and truck | M1–M5 as independent, scrollable layers |
| Transition to customer proof | Overhead aircraft and drifting clouds | A1 and C1 as independent layers |
| Optional transport interlude | Overhead cargo ship and cloud cover | O1 only if marine imagery fits McAngel’s confirmed scope |

The previously generated airport-apron still can serve as a secondary Air Cargo image. The earlier loading clip and photoreal orbital still are separate from the reference-led hero sequence below.

## 1. Dotted globe hero

Generate G1 in **16:9**. Make G2 with G1 attached as the reference. If you want a portrait video, regenerate both stills in native **9:16** using the portrait add-on. The current [procedural globe](../components/Globe.js) is already the closest starting point for the reference’s visual effect and lets the map and route geometry remain consistent.

### G1 — Globe before routes extend

```text
Original cinematic 16:9 website hero for a Canadian freight forwarder. A giant near-black spherical globe extends beyond the right side of the frame. Its curved horizon sweeps from mid-left toward the upper-right. Render Earth’s land entirely as tiny, discrete, evenly spaced cool-white points on the sphere. Give the dots perspective and visibly compress their spacing toward the horizon. Recognizable North America and Great Lakes. Oceans are near-black and largely empty. Use a narrow cobalt-blue rim with a subtle warm orange glint near the top edge. Place one small, warm orange origin marker near Toronto, slightly right of center. The lower-left third is dark and quiet for real website typography. Quiet top edge for navigation. Deep black background with very faint atmosphere. No satellite photography, city-light texture, filled continents, white grid, captions, logos, people, flags, or watermarks.
```

### G2 — Globe with routes revealed

```text
Edit the supplied dotted-globe image. Preserve the sphere position, camera framing, land-dot pattern, Great Lakes geography, darkness, and horizon lighting. Extend three slender orange trajectories outward from the existing Toronto origin marker. The lines curve above the globe’s surface, have different lengths, and taper before they reach the outer frame. Place the brightest part of the arcs toward the middle and upper-right. Keep the lower-left third dark for the headline. The arcs are illustrative, with no destination names, labels, logos, or additional markers.
```

### Portrait add-on

```text
Recompose as native 9:16 using the supplied landscape image as reference. Put the globe edge and Great Lakes above the midpoint. Keep the same orange origin and curve directions, with the main line work between 20% and 55% of image height. Leave the lower 40% dark for the headline and buttons. Quiet top edge. Keep the planet recognizable on a narrow screen.
```

### Optional G1 → G2 video

Use the two approved globe images as the start and end frames. Choose a model with start and end frame support. Aim for 4–6 seconds. [Google Flow Frames guide](https://support.google.com/flow/answer/16353334?hl=en)

```text
One continuous shot of the supplied dotted globe. Keep the camera almost locked and hold the North American geography and dot spacing stable. The existing small Toronto origin glows softly as three thin orange routes progressively draw outward, one after another, around the visible curvature. Each completed route stays in place. Use slow, even progression throughout the clip so reverse scroll reads as the routes retracting. Keep the cobalt horizon steady and the lower-left copy area dark. End on the supplied route composition. No new continents, pulsing stars, text, drifting dots, camera cuts, zoom jumps, or audio.
```

## 2. Company introduction

### H1 — Aerial freight corridor

```text
Wide 16:9 daytime editorial photograph from a high drone viewpoint over an original Greater Toronto Area freight corridor. Two highway ramps form a broad S curve around a tree-lined median and cross a short rail spur beside low industrial buildings. Put a small unbranded charcoal tractor trailer on the nearer ramp and let the curve lead the eye through the frame. Early morning daylight, muted green, concrete grey, a hint of cool blue in the shadows. Keep the important road curve within the central 75% for responsive cropping. Natural Ontario landscape, credible lane markings and vehicle scale. No readable signs, logos, labels, watermarks, or text overlays.
```

## 3. Equipment layers for the services section

Generate each object separately. Reuse the same truck when changing its camera angle and the same container when generating its front plate. Use a high-contrast solid studio background and remove it in an editor. Export transparent WebP or PNG. Leave at least 12% empty margin around each silhouette. The movement comes from the page translating the cutouts, so each object keeps its shape and can reverse cleanly with scroll.

### M1 — Container handler

```text
Square studio cutout source. Exactly one unbranded compact container handler in muted slate blue with a warm orange safety stripe, black lifting assembly, and dark rubber tires. True left-facing side profile, lifting assembly low. Build it like real industrial lifting equipment with believable proportions, visible clearance below the chassis, and a clean silhouette. Soft neutral daylight from above-left. Entire machine fits comfortably inside the frame. Flat pale grey backdrop. No floor shadow, another object, text, serial numbers, or logos.
```

### M2 — Tractor and trailer

```text
Wide landscape studio cutout source. A complete unbranded dark graphite highway tractor facing left, pulling one plain satin-silver box trailer. Strict side elevation with the full bumper, wheels, trailer roof, and rear edge visible. Warm orange safety reflectors only. Neutral daylight from above-left matching the container handler. Realistic North American freight vehicle, clean silhouette, enough room around the whole vehicle for a transparent cutout. Flat pale grey backdrop. No floor shadow, road, lettering, logos, or people.
```

### M3 — Container door plate

```text
Portrait 3:4 studio photograph of a single unbranded dark silver corrugated cargo container viewed straight onto its short rear side. Keep both doors, vertical locking bars, hinges, corner fittings and full outer silhouette in the frame. Camera square to the doors, centered, no perspective tilt. Add two small orange corner details. Neutral daylight, soft brushed steel texture. Flat pale grey backdrop. No lettering, warning decals, decorative type, numbers, people, or floor shadow.
```

### M4 — Overhead vehicle

```text
Portrait 3:4 overhead cutout source. Use the approved graphite tractor and silver trailer as the vehicle reference. Show the entire same rig from directly above, cab pointing toward the top. Keep the silver roof ribbing, dark cab, and tiny orange safety accents clear. Perfectly vertical camera, physically plausible truck proportions, neutral light. Leave generous edge clearance for movement on the page. Flat contrasting background, no road, markings, cast shadow, lettering, or logos.
```

### M5 — Loader wheel detail

```text
Square studio cutout source of one heavy industrial rubber tire based on the approved blue container handler. Straight side view with a circular silhouette, dark tread, matte graphite steel hub, and eight clearly spaced lug nuts. Center it with generous margin. Neutral daylight. Flat pale grey backdrop, no lettering, logos, floor or shadow.
```

**Scroll direction for these layers.** Slide the truck into the handling scene and rotate the wheel only if it is mounted on a moving vehicle. Lift the door plate or container as a separate layer and keep the truck scale fixed. Use M4 to switch to the overhead viewpoint in the next block. Avoid putting essential service information inside the animated area. A composed still from the same layers can serve as the reduced-motion version. These sections need page integration.

## 4. Overhead transport and clouds

### A1 — Aircraft seen from directly above

```text
Wide 16:9 full silhouette studio cutout source of an original unbranded white twin-engine widebody freight aircraft, viewed directly from above. Nose points toward the upper right, wings fully visible, graphite engine inlets, a single safety-orange stripe on the vertical tail. Modern civil cargo aircraft with plausible proportions, realistic panel details, and soft daylight. Keep tip-to-tip clearance for vertical movement on the page. Flat medium-grey backdrop for masking. No runway, cloud, shadow, livery, lettering, logos, or cropping.
```

### C1 — Cloud layer

```text
Wide 16:9 isolated natural cloud bank, photographed from directly above. One broad, gently curved bank of white cloud with soft translucent feathered edges, plus two smaller wisps spaced to the right. Sunlight from upper left. Keep the shapes separate and leave substantial open space around each. Render on a flat solid black background for extraction. Natural vapor texture and smooth gradients. No ground, sky horizon, aircraft, glow, text, or logos.
```

Cut out or extract the cloud opacity before compositing. Generate a second bank by changing the shape and placement. Move the two cloud layers at different speeds while the aircraft glides underneath. Keep headline and buttons in HTML above the visuals. On a white section, composite against white and check edges for dark halos.

### O1 — Optional overhead ship

```text
Wide 16:9 aerial editorial photograph of a generic container vessel cutting across deep cobalt water on a diagonal from lower left to upper right. Camera straight down. Show orderly muted silver, rust-red, and slate container rows with realistic vessel geometry. White wake tapers behind the ship. Keep the image independent of any recognizable carrier or fleet. No readable markings, logos, text, or land.
```

If sea freight remains unconfirmed, use the overhead truck or aircraft and clouds as the interlude instead.

## 5. Export and verify

The existing website accepts a hero video and poster at `public/hero/wide.mp4` and `public/hero/poster.jpg`. The optional portrait pair is `public/hero/tall.mp4` and `public/hero/poster-tall.jpg`. Export a still from the completed globe frame for the poster, with the same orientation as the matching clip. The [README](../README.md#scroll-video-in-the-home-hero) has the encoding commands. Without the files, the existing procedural globe renders.

Check the globe and text at desktop and phone widths. Confirm the route origin remains near the Greater Toronto Area, the arcs reveal steadily, geometry stays fixed halfway through the motion, and the text stays readable over the poster and A/B frames. Review any equipment scene forward and backward before integrating it into the homepage.

## 6. Globe to highway transition

Frames to Video, 16:9. Start frame: [transition-start.png](flow-frames/transition-start.png) (the last frame of the hero clip). End frame: [transition-end.png](flow-frames/transition-end.png).

```text
One continuous 16:9 transition from the supplied dark dotted globe to the supplied daylight aerial highway. Begin on the blue curve of the globe. Glide steadily toward that curve until cool blue haze rises across the foreground. A soft bank of pale cloud briefly fills the frame and conceals the change in scale. As it passes, reveal the highway from above, with the main road curve continuing the direction of the blue horizon.

Preserve the highway layout and vehicle scale in the supplied end image. Match that exact composition before the final frame. Keep the camera direction consistent and change exposure gradually through the cloud. No flash, sudden zoom, cuts, generated text, or audio.
```
