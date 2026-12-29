---
title: "Choosing frames for video captioning"
description: "Using OpenCV and a local Gemma model to describe a clip."
type: writing
weight: 20
---
{{< anchor "choosing-a-compact-visual-input" >}}My video captioning project selects four to eight keyframes from a clip using sharpness and contrast. Sending those frames to the model is much simpler than processing every frame.

There is a limitation: a sharp frame doesn't necessarily capture the important action. If the clip contains a brief event between the selected frames, the model may miss it.

{{< anchor "running-the-model-locally" >}}The Gemma model generates four captions from the same visual input. {{< anchor "an-interface-not-just-a-chat-response" >}}The program reads a JSON file containing task IDs and video URLs, then writes a JSON result with the matching ID and four captions. That means the caller can choose the tone without needing to parse a chat response.

[Implementation and example input](https://github.com/akhilt2/Video-Captioning-Agent)
