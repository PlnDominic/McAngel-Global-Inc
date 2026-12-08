# New loading video for Google Flow

The home page block where a reach stacker lifts a container and sets it on a truck. It plays as you scroll,
forwards and backwards, so it has to be one continuous shot with no cuts, crossfades or camera moves.

## Missing shot in the current homepage edit

The live edit shows a branded reach stacker lifting and turning the container, then cuts to the loaded truck.
The missing shot is the branded container descending onto the trailer and the spreader releasing it. Use the
current branded equipment stills as references for that shot. The archived unbranded set-down clip uses a
different reach stacker, cab, container and floor.

For a targeted replacement, export the final suspended-container frame from `mcangel-loading-scene.mp4`
just before the cut as the start reference. Use the loaded-truck frame immediately after the cut as the end
reference. Keep the blue reach stacker, dark cab, silver container and exact “McAngel Global Inc” wordmark
from those references. Keep the same white background, tyre baseline and container scale.

```
Begin on the attached branded reach stacker holding the silver container. The black tractor and empty
chassis are stationary underneath. Lower the container vertically onto the chassis. Hold for a beat after
contact, then release the spreader and lift it clear. The reach stacker backs away left, leaving the loaded
truck stationary and facing right in the end reference position. Keep the camera locked. Maintain the same
wordmark, equipment, lighting and wheel positions throughout. End on the supplied loaded-truck frame.
```

Use the following prompts only when regenerating the entire scene as a matched set.

## How to make it join cleanly

1. Make **four still keyframes** first (step A). Use each finished still as a reference for the next one so the
   vehicles stay identical.
2. Make **three clips with Frames to Video**: each clip starts on one keyframe and ends on the next (step B). The
   clips then meet on the same frame and can be cut together with no crossfade.
3. Repeat in **9:16** for phones and tall screens (step C). This is optional but removes the white space on
   those screens.
4. Download every still and clip at the highest quality, with sound off, and send them over. I'll join them on
   the matching frames, encode them for scrubbing, make the poster image, and cut the end truck out to replace
   the truck in the services block so both blocks match.

Don't use Flow's Extend or scene transitions to join clips; they add the crossfade we're removing.

## The shared style block

Paste this at the start of **every** prompt below, unchanged.

```
Photorealistic studio product shot, side elevation. Locked-off camera on a tripod: absolutely no camera movement,
no zoom, no pan, no cuts. Long lens, camera at 1.2 m height, near-orthographic side view with no perspective tilt.
Seamless pure white studio backdrop (#FFFFFF), evenly lit by large soft boxes, no gradient and no visible
horizon. The floor is flat matte near-black (#111317) with no texture; its top edge is one perfectly straight
horizontal line across the full width, 18% up from the bottom of the frame. Vehicles cast only soft contact
shadows on the floor. Cast: (1) a reach stacker container handler with a safety-orange body (#FF7A1A), charcoal
telescopic boom and black tyres, facing right; (2) one plain light-grey 20-foot steel shipping container with no
markings; (3) a matte graphite-black day-cab tractor unit with a short black skeletal container chassis, facing
right. No text, no logos, no numbers, no people visible, no other vehicles, no scenery, no watermarks.
Clean, calm, premium, industrial.
```

## Step A: four keyframes (Flow image generation, 16:9)

**K1: start**
```
[style block] The container rests on the black floor, right of centre. The reach stacker stands at the left with
its boom lowered and its spreader locked on top of the container. The rest of the frame is empty white.
```

**K2: container lifted** (attach K1 as the reference)
```
[style block] Same scene, same positions. The reach stacker has raised the container straight up: its underside is
now 2.5 m above the floor, directly above where it sat. The floor beneath it is empty.
```

**K3: truck under the load** (attach K2 as the reference)
```
[style block] Same scene. The tractor unit has reversed in from the right and stopped with its empty chassis
directly beneath the raised container. Its cab is at the right, facing right. The container is still held 2.5 m
above the floor.
```

**K4: end** (attach K3 as the reference)
```
[style block] Same scene. The container now sits on the truck's chassis. The reach stacker has driven out of
frame to the left. The loaded truck stands alone, centred, cab at the right, facing right, on the black floor.
The rest of the frame is empty white.
```

Before moving on, check that all four stills match: vehicle colours and details, container size, floor line
height and vehicle scale. Regenerate any still that drifts.

## Step B: three clips (Frames to Video, 16:9, 8 s each)

**Clip 1: lift.** First frame K1, last frame K2.
```
[style block] The reach stacker slowly and smoothly raises the container straight up until its underside is
2.5 m above the floor. The stacker's wheels do not move. Steady, mechanical, realistic speed.
```

**Clip 2: truck reverses in.** First frame K2, last frame K3.
```
[style block] The container is held perfectly still in the air. The tractor unit reverses slowly into frame from
the right and stops with its empty chassis exactly beneath the container. Smooth, even speed, no bouncing.
```

**Clip 3: set down and leave.** First frame K3, last frame K4.
```
[style block] The reach stacker slowly lowers the container straight down onto the truck's chassis, releases the
spreader, lifts the empty spreader clear, then reverses smoothly out of frame to the left. The truck does not
move. It ends with the loaded truck standing alone.
```

If a clip drifts (colours change, the camera moves, a vehicle morphs), regenerate that clip rather than keep it.

## Step C (optional): 9:16 version for phones and tall screens

Use the same style block, with one change: replace "18% up from the bottom" with "14% up from the bottom". Add
this line to each keyframe prompt:

```
Vertical 9:16 frame. Vehicles fill most of the frame width; the extra height is white space above them, with room
for the raised container and boom.
```

Generate K1 to K4 again in 9:16, attaching the matching 16:9 still as the reference each time. Then make the same
three clips with Frames to Video at 9:16.

## What to send

| File | Contents |
|---|---|
| `k1.png` … `k4.png` | 16:9 keyframes |
| `clip1.mp4` … `clip3.mp4` | 16:9 clips |
| `tall-k1.png` … `tall-k4.png`, `tall-clip1.mp4` … `tall-clip3.mp4` | 9:16 set (optional) |
