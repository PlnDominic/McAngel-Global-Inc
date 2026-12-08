# Container loading sequence (Google Flow)

An original McAngel version of the motion in your screen recording: a reach stacker lifts a container off a stack, turns, and loads it onto a truck. No logos or lettering, and the layout is mirrored to match the truck already on the site (cab facing left).

One clip is too much for this, so make it as **four still frames and three clips**. Each clip starts on the frame the previous one ended on.

| Clip | Start frame | End frame | What happens |
|---|---|---|---|
| A | F1 | F2 | Lift the container off the stack |
| B | F2 | F3 | Stacker turns to face the camera |
| C | F3 | F4 | Load the truck and clear the frame |

## Style block (paste at the top of every prompt)

```text
STYLE: Photorealistic industrial product photography, 16:9. Seamless pure white studio background (#FFFFFF) with no horizon line, no floor texture and no scenery. Locked camera at mid-container height, long lens, almost orthographic, no perspective distortion. Soft even daylight from above and slightly front. Only a very faint contact shadow under tyres and containers. All equipment sits on one invisible ground line at 88% of frame height.

EQUIPMENT (identical in every image and clip):
- Reach stacker: heavy container-handling reach stacker, muted slate-blue body (#4F6D8F), one warm orange stripe (#FF7A1A) along the chassis, black telescopic boom, black hydraulic cylinders, glazed operator cab, four large black tyres, black spreader beam with orange-and-black hazard chevrons at both ends.
- Container 1: 40-foot corrugated steel shipping container, satin silver-white, black corner castings.
- Container 2: same type, deep navy blue.
- Container 3: same type, burnt orange.
- Truck (last frame only): dark graphite sleeper-cab tractor with a black skeletal container chassis, orange side reflectors.

NEVER: text, letters, numbers, logos, brand names, ID codes, licence plates, people, watermark, coloured or grey background, camera movement, cuts.
```

## Still frames

Generate F1 first. Attach F1 as a reference when making F2, and attach the earlier frames when making F3 and F4. Reject any take where the stacker's shape or colour changes.

### F1: the stack
```text
Side view. The reach stacker stands on the left-centre facing right, boom extended up and to the right at about 35 degrees. On the right, a stack seen end-on (short door side to camera): the navy container and the burnt orange container side by side on the ground, and the silver-white container stacked on top of the navy one. The spreader hovers a small gap directly above the silver container, not touching. The whole group occupies the middle 70% of the frame width with generous white space above.
```

### F2: container lifted
```text
Same scene and scale as the reference. The spreader is locked onto the top of the silver container and has lifted it clear, about one third of a container height above the navy one. The stacker has reversed a short distance to the left. The silver container is still seen mostly end-on. The navy and orange containers have not moved.
```

### F3: facing the camera
```text
Same equipment as the references, same scale. The reach stacker is now centred and seen exactly from the front, facing the camera. It holds the silver container horizontally in front of itself, long corrugated side facing the camera, perfectly level, spanning about 55% of the frame width and sitting just above the middle of the frame. The spreader beam runs along the top of the container. The boom and cab are partly visible below the container. No other containers in the frame. Perfectly symmetrical composition.
```

### F4: loaded truck
```text
Pure side view. The graphite tractor with its black chassis faces left, centred, spanning about 55% of the frame width, wheels on the ground line. The silver container from the references sits locked flat on the chassis, long side to camera. No reach stacker and no other containers. Large empty white area above the truck.
```

## Clips (Frames to Video, 8 seconds)

### A: lift (F1 to F2)
```text
Locked camera. 0 to 2s: the spreader lowers straight down and seats on top of the silver container with a small, heavy settle. 2 to 3s: brief pause as the twist locks engage. 3 to 6s: the boom raises the silver container straight up, clear of the navy container, with no swinging and no bending. 6 to 8s: the stacker reverses slowly to the left, wheels rotating to match the distance travelled, carrying the container. The navy and orange containers stay completely still. Slow, weighty, mechanically believable motion.
```

### B: turn (F2 to F3)
```text
Locked camera. The reach stacker makes one slow, smooth quarter turn on the spot toward the camera while moving to the centre of frame. The silver container turns with it as one rigid object, going from short end view to full long side view, staying level, with its length, height and corrugations unchanged. At the same time the navy and orange containers slide steadily out of the right edge of the frame. Finish front-on and symmetrical, then hold still for the last half second. No morphing, no extra wheels, no new objects.
```

### C: load (F3 to F4)
```text
Locked camera. 0 to 3s: the truck with its empty chassis rolls in from the right edge, facing left, and stops centred, in front of the reach stacker. 3 to 5s: the stacker lowers the silver container straight down onto the chassis; the truck suspension dips slightly under the weight. 5 to 6.5s: the empty spreader lifts straight up. 6.5 to 8s: the reach stacker backs away and leaves the frame, leaving only the loaded truck, completely still. The container never changes size and never passes through the stacker or the truck.
```

## Checks before keeping a take

- The container stays the same length and shape through the turn. Clip B is the one most likely to fail; expect several tries.
- No invented lettering appears on containers or the stacker.
- The background stays pure white in the first, middle and last frame.
- The ground line does not jump between clips.

## For the website

Send me the three clips. I will join them and tie them to scrolling, so the sequence runs backward when you scroll up. Headings and the dark panel under the truck are built in the page, so leave them out of the video.
