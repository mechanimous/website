# Creative experiment record

Copy this blank record for one run or one comparison. Keep it beside the workflow,
input files and original output. Write `not recorded` or `not applicable` where needed.
An observation from one run is not a controlled benchmark.

## Question and change

- Record ID and date:
- What am I trying to learn or improve?
- Previous/baseline record ID:
- One variable changed, with its old and new values:
- Settings and inputs held constant:

## Machine and software

- GPU model, GPU count used and VRAM per GPU:
- Operating system and driver version:
- ComfyUI version or commit:
- Python, PyTorch and CUDA versions:
- Container image and digest, if used:
- Custom-node packages and versions, if used:
- Saved workflow JSON filename:

## Model files

Add a row for each checkpoint, encoder, VAE, adapter or other model actually used.

| Role | Exact filename | Source repository and revision | Precision/quantization | File hash, if recorded |
| ---- | -------------- | ------------------------------ | ---------------------- | ---------------------- |
|      |                |                                |                        |                        |

## Inputs and generation settings

- Task/workflow branch (image, image-to-video, first/last frame, or other):
- Input image/audio filenames and hashes, if recorded:
- Positive prompt, verbatim:

```text

```

- Negative prompt, verbatim, if used:

```text

```

- Seed and seed behavior between runs:
- Sampler and scheduler:
- Steps, guidance/CFG and denoise strength:
- Width, height and batch size:
- Video frame count, frame rate and duration, if applicable:
- Prompt enhancement and other optional branches:
- Other settings that affect this run:

## Output and review

- Original output filenames:
- Exported/encoded versions and conversion settings, if any:
- What improved compared with the baseline?
- What became worse or stayed unresolved?
- Visual checks (composition, hands/objects, continuity, camera movement, loop seam):
- Keep or reject this version, and why?
- Next question or single change to try:

## Timing, only if measured

- Timing method/tool:
- Timer start event:
- Timer end event:
- Model state at start (not loaded / already loaded / not recorded):
- Cache state, if known; explain what “cold” or “warm” means for this run:
- Included work (model load, input processing, generation, decoding, saving/encoding):
- Excluded work:
- Other active jobs on the machine:
- Number of runs and individual elapsed times with units:
- Warmups or failed runs omitted, and why:
- Limit of this comparison:
