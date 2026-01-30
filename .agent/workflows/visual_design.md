---
description: Workflow for Visual-First Development (Stitch Simulation)
---

# Visual-First Design Workflow

This workflow simulates the "Google Stitch" experience within Antigravity.

## 1. Visual Ideation (The "Stitch" Step)
**Context**: When the user requests a new UI or significant design change.
**Action**:
1.  **Do NOT write code immediately.**
2.  **Generate Image**: Use the `generate_image` tool to create a high-fidelity UI mockup based on the user's prompt.
    - *Prompt Tip*: Include "Clean UI, Modern, [Color Scheme], Dashboard, High Quality".
3.  **Present to User**: Show the generated image artifact.
4.  **Ask for Feedback**: "How is this design? What should I change?"

## 2. Iteration (Refining the Look)
**Context**: User gives feedback on the image (e.g., "Make the button bigger", "Change blue to red").
**Action**:
1.  **Regenerate Image**: Use `generate_image` again with the refined prompt OR `edit_image` (if available/supported) to adjust the visual.
2.  **Repeat** until user approves.

## 3. Implementation (Coding)
**Context**: User approves the visual design ("Looks good, build it").
**Action**:
1.  **Write Code**: Translate the approved image into React/Tailwind code.
2.  **Verify**: Ensure the code matches the visual artifact as closely as possible.
