---
{
  "title": "From Speech to Structured Prompts",
  "summary": "How to turn a spoken thought into a clear question or a set of instructions for an AI agent.",
  "updated": "2026-12-25",
  "tags": ["ai-agents"],
  "updateNote": "Added a walkthrough of my VoiceInk setup and two diagrams showing how I turn speech into prompts and refine them using past Codex conversations."
}
---

## 1. Thinking Aloud

When we work with AI agents, typing out detailed instructions and follow-up questions can be tiring. Dictation saves us some of that effort, but we often think aloud and change our minds as we go. For example, we might say, “Use the new version of the introduction. No, wait. Keep the original, but use the new opening sentence.” A verbatim transcript leaves both instructions in place. We would like a tool that turns these spoken revisions into a single, clear prompt.

## 2. Typeless

[Typeless](https://www.typeless.com/) is a popular dictation app that does much of this for us. It can

- remove filler words and repetitions,
- keep the final version when we correct ourselves,
- organize a series of instructions into a numbered list, and
- recognize names and technical terms we add to a personal dictionary.

<figure id="fig-1" style="margin: 1rem 0;">
  <img src="./figures/from-speech-to-structured-prompts/fig1-typeless.webp" alt="Keyboard shortcuts in the Typeless desktop app." style="display: block; width: 100%; max-width: 680px; margin: auto; height: auto;">
  <figcaption>FIG. 1. Keyboard shortcuts in the <a href="https://www.typeless.com/help/quickstart/settings">Typeless desktop app</a>.</figcaption>
</figure>

My only hesitation was the price. The free plan limits how many words I can dictate each week. [Typeless Pro](https://www.typeless.com/pricing) costs USD 30 a month, or USD 12 a month if billed annually. That seemed expensive for a single tool, especially since I already had access to a speech recognition model and a language model through the same API.

## 3. An Open-Source Alternative

This led me to explore open-source alternatives to Typeless. Among them, [VoiceInk](https://github.com/Beingpax/VoiceInk) caught my attention. It offers much of the same functionality and is designed specifically for macOS. For Windows and Linux users, [Handy](https://github.com/cjpais/Handy) is another option.

The basic idea is simple. An automatic speech recognition (ASR) model first converts speech into text. A large language model (LLM) then edits the transcript according to a user-defined prompt, as illustrated in [Fig. 2](#entry/from-speech-to-structured-prompts/fig-2).

<figure id="fig-2" style="margin: 1rem 0;">
  <img src="./figures/from-speech-to-structured-prompts/fig2-voiceink.png" alt="Speech recognition produces a raw transcript. Optionally, a language model combines that transcript with editing instructions to produce a structured prompt." style="display: block; width: 100%; max-width: 720px; margin: auto; height: auto;">
  <figcaption>FIG. 2. Speech recognition and optional text editing in my VoiceInk setup.</figcaption>
</figure>

Since I already had access to the MiMo API, I decided to use MiMo v2.5 ASR for transcription and MiMo v2.6 Flash for editing. With the help of Codex, I modified VoiceInk so that I could switch between the two modes using the side buttons on my mouse. (I also use these two buttons when I play Counter-Strike 2.)

The most interesting part was personalizing the editing prompt. I started with examples similar to those shown on the Typeless website. I then selected a few prompts from my previous conversations with Codex and asked GPT to rewrite them in the way I would have preferred. Using these as references, I repeatedly revised the editing prompt and compared the results, as illustrated in [Fig. 3](#entry/from-speech-to-structured-prompts/fig-3). After a few rounds of refinement, I was quite happy with the results.

<figure id="fig-3" style="margin: 1rem 0;">
  <img src="./figures/from-speech-to-structured-prompts/fig3-prompt-tuning.png" alt="GPT drafts a reference version of a past Codex prompt. I compare it with the MiMo Flash edit, revise the editing prompt, and test again." style="display: block; width: 100%; max-width: 720px; margin: auto; height: auto;">
  <figcaption>FIG. 3. Refining the editing prompt using past conversations with Codex.</figcaption>
</figure>

What I value most about this setup is the control it gives me. I can choose the models, customize the shortcuts, and adjust the editing prompt to suit my writing style. As my needs change, I can revisit the same examples and refine the prompt further. I can also keep a working version of the software without having to adopt every update.

<figure id="fig-4" style="margin: 1rem 0;">
  <img src="./figures/from-speech-to-structured-prompts/fig4-fifine-k668.jpg" alt="FIFINE K668 USB microphone on its tripod stand." style="display: block; width: 100%; max-width: 480px; margin: auto; height: auto;">
  <figcaption>FIG. 4. Incidentally, the <a href="https://www.amazon.com/dp/B01D4HTIOY">microphone</a> I bought to play Counter-Strike 2 has become one of my favorite productivity tools.</figcaption>
</figure>
