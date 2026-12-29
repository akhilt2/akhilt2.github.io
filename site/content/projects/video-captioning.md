{
  "title": "Video Captioning Agent",
  "description": "This captioner selects four to eight frames from a clip, weighing sharpness and contrast. A local Gemma model on an AMD GPU uses them to write four captions, from a straight description to a joke.",
  "weight": 2,
  "slug": "video-captioning",
  "discipline": "Applied AI",
  "technologies": [
    "Python",
    "OpenCV",
    "ROCm",
    "Docker"
  ],
  "source": "https://github.com/akhilt2/Video-Captioning-Agent",
  "source_label": "Source code",
  "evidence": "caption",
  "disciplines": [
    "ai",
    "software"
  ],
  "project_site": "https://akhilt2.github.io/Video-Captioning-Agent/"
}

## Frame selection

Generate captions from a video without processing every frame as a separate image.

## Local inference

OpenCV chooses keyframes. A locally hosted Gemma model uses those frames for caption generation; the pipeline is containerized for ROCm.

## Output

Structured caption output in four styles instead of a single undifferentiated model response.
