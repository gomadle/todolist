---
description: Workflow for designing and building UI with the Stitch-First approach
---

# Stitch-First Design Workflow

This workflow enforces the rule: **"All designs must go through a Stitch-like process."**

## 1. Design Phase (MANDATORY)
Before writing any frontend code (HTML/CSS/React), you must establish the design.

**If the user provides Stitch code/image:**
- Analyze the input strictly.
- Replicate the design exactly in the codebase.

**If the user acts via chat (no input):**
- **Mental Simulation**: You act as the "Stitch" agent.
- **Generate Description**: Create a high-fidelity visual description of the component (Colors, Spacing, Typography, Layout).
- **Propose to User**: "I have designed a [Description]. Shall I build this?" (Skip if user said "Go ahead").

## 2. Implementation Phase
- Use **Tailwind CSS** for styling.
- Use **Lucide React** for icons.
- Ensure "Premium & Clean" aesthetics (unless specified otherwise).
- **Mobile First**: verifying responsiveness.

## 3. Verification
- Verify the UI matches the "Stitch" design.
