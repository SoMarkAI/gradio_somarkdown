---
tags: [gradio-custom-component, Markdown]
title: gradio_somarkdown
short_description: A custom Gradio component that renders SoMarkdown.
colorFrom: blue
colorTo: yellow
sdk: gradio
pinned: false
app_file: space.py
---

# `gradio_somarkdown`
<img alt="Static Badge" src="https://img.shields.io/badge/version%20-%200.3.0%20-%20orange">

A custom Gradio component that replaces `gr.Markdown` with the [SoMarkDown](https://github.com/SoMarkAI/SoMarkDown) renderer — adding KaTeX math, SMILES chemical structures, mhchem chemical equations, Mermaid diagrams, syntax-highlighted code blocks, and Table of Contents generation.

## News

### 🎉 2026-12-31: gradio_somarkdown 1.0.0 is released

The component now includes [SoMarkDown 2.0.0](https://github.com/SoMarkAI/SoMarkDown/releases/tag/v2.0.0) and shows scanned documents, exams and forms the way they look on the page: handwriting, corrections, checkboxes, blanks to fill in, stamps, footnotes, equation numbers and image placeholders. Handwriting fonts are included, so there is nothing else to install.

![The new syntax and what it looks like](https://raw.githubusercontent.com/SoMarkAI/SoMarkDown/v2.0.0/docs/assets/v2-syntax.png)

`typographer` is now `False` by default. Read the [release notes](https://github.com/SoMarkAI/gradio_somarkdown/releases/tag/v1.0.0) before you upgrade.

## Installation

```bash
pip install gradio_somarkdown
```

## Usage

```python
import gradio as gr
from gradio_somarkdown import SoMarkDown

example = r"""
## Math
$$ E = mc^2 $$  Inline: $e^{i\pi} + 1 = 0$

## Chemical Structure
$$ \smiles{CC(=O)Oc1ccccc1C(=O)O} $$

## Chemistry (mhchem)
$$ \ce{CO2 + C -> 2 CO} $$

## Code
```python
def fib(n):
    return n if n <= 1 else fib(n-1) + fib(n-2)
```
"""

with gr.Blocks() as demo:
    SoMarkDown(value=example, katex={"throwOnError": False})

demo.launch()
```

## `SoMarkDown`

### Initialization

| name | type | default | description |
|:-----|:-----|:--------|:------------|
| `value` | `str \| Callable \| None` | `None` | SoMarkdown content to render. Accepts a callable for dynamic values. |
| `linkify` | `bool` | `True` | Auto-convert URL-like text to links. |
| `typographer` | `bool` | `False` | Enable smart quotes and language-neutral typographic replacements. |
| `katex` | `dict \| None` | `None` | KaTeX options (e.g. `{"throwOnError": False}`). `trust` and `strict` are always forced to `True`/`False`. |
| `smiles` | `dict \| None` | `None` | SMILES renderer options (e.g. `{"disableColors": False, "width": 150, "height": 150}`). |
| `mermaid` | `dict \| bool \| None` | `None` | Mermaid diagram options (e.g. `{"theme": {"light": "default", "dark": "dark"}, "config": {"flowchart": {"curve": "basis"}}}`). `theme` can also be the name of one theme for both modes. `False` shows diagrams as source code. |
| `img_desc_enabled` | `bool` | `True` | Show image descriptions and the text recognized in images below the images: `![description](url "recognized text")`. |
| `rtl` | `bool` | `False` | Right-to-left text direction. |
| `height` | `int \| str \| None` | `None` | Fixed height; content scrolls when it overflows. |
| `max_height` | `int \| str \| None` | `None` | Maximum height; shrinks to content when shorter. |
| `min_height` | `int \| str \| None` | `None` | Minimum height; expands to content when taller. |
| `container` | `bool` | `False` | Wrap in a Gradio Block container. |
| `padding` | `bool` | `False` | Apply `--block-padding` CSS variable. |

Backward-compatibility parameters from `gr.Markdown` (`sanitize_html`, `header_links`, `line_breaks`, `buttons`, `latex_delimiters`) are accepted but ignored.

### Events

| name | description |
|:-----|:------------|
| `change` | Triggered when the value changes (user input or function update). |
| `copy` | Triggered when the user copies content. Carries copied text via `gradio.CopyData`. |

### User function

```python
def predict(value: str | None) -> str | None:
    return value
```
