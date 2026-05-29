# Malrocut User Guide

Malrocut helps beta users test short video editing workflows through a browser UI and local backend renderer.

## Basic workflow

1. Upload a video.
2. Enter an editing instruction in natural language.
3. Preview the A/B segments and confirm the intended edit.
4. Render the edited result.
5. Download the generated video, thumbnail, subtitle file, or ZIP package.

## Example prompt

```text
1~3초 영상과 6~8초 영상 순서를 바꿔줘. 기존 자막을 가리고 새 한국어 자막을 크게 넣어줘. 화면도 살짝 밝게 해줘.
```

## What Malrocut can do now

- Upload a local video for a job.
- Interpret simple edit instructions for short clips.
- Preview A/B segment-style editing decisions before rendering.
- Cover existing subtitles and place new Korean subtitles.
- Apply basic visual adjustments such as a slight brightness change when supported by the current render flow.
- Render and download output assets, including video, thumbnail, subtitle, and ZIP files when available for the job.

## What Malrocut cannot do yet

- It is not a full Windows installer.
- It does not include payment, licensing, or a license server.
- It does not export CapCut projects.
- It does not include Whisper automatic subtitle generation in this beta package.
- It does not include distributed queues such as Celery or Redis.
- It may fail on long videos, unusual codecs, or environments without FFmpeg.

## Recommended beta video length

For the beta program, use short videos first. Recommended length is 10 to 60 seconds, with simple edit requests. Longer videos should be tested only after the customer's PC, FFmpeg installation, and render settings are confirmed.
