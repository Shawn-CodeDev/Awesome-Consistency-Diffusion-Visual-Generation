<!-- consistency-literature-update: 2026-09-16 -->
<a id="top"></a>

<div align="center">

# Consistency in Diffusion-Based Visual Generation: A Survey

<p>
  <img src="docs/USTC.png" height="92" alt="University of Science and Technology of China" />
  &nbsp;&nbsp;&nbsp;&nbsp;
  <img src="docs/THU.png" height="92" alt="Tsinghua University" />
  &nbsp;&nbsp;&nbsp;&nbsp;
  <img src="docs/HUST.png" height="92" alt="Huazhong University of Science and Technology" />
  &nbsp;&nbsp;&nbsp;&nbsp;
  <img src="docs/logo.png" height="92" alt="University of Cambridge" />
</p>

<p>
  <a href="https://www.preprints.org/manuscript/202606.0870/v1"><img src="https://img.shields.io/badge/Paper-Preprints.org-b31b1b?style=flat-square" alt="Paper"></a>
  <a href="https://gary.ac.cn/Awesome-Consistency-Diffusion-Visual-Generation/"><img src="https://img.shields.io/badge/Project%20Page-Website-217c70?style=flat-square&amp;logo=githubpages&amp;logoColor=white" alt="Project page"></a>
  <a href="https://doi.org/10.20944/preprints202606.0870.v1"><img src="https://img.shields.io/badge/DOI-10.20944%2Fpreprints202606.0870.v1-2f6f9f?style=flat-square" alt="DOI"></a>
  <a href="https://awesome.re"><img src="https://awesome.re/badge.svg" alt="Awesome"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square" alt="MIT License"></a>
</p>

<p>
  <a href="#overview">Overview</a> ·
  <a href="#taxonomy">Taxonomy</a> ·
  <a href="#evaluation-and-optimization">Evaluation & Optimization</a> ·
  <a href="#recent-literature">Recent papers</a> ·
  <a href="#additional-200-papers">Additional 200</a> ·
  <a href="#resource-collection">Resources</a> ·
  <a href="#machine-readable-resources">Data Files</a> ·
  <a href="#contribution-guide">Contribute</a> ·
  <a href="#citation">Citation</a>
</p>

<p align="center">
  <a href="https://github.com/Shawn-CodeDev/Awesome-Consistency-Diffusion-Visual-Generation/stargazers"><img src="https://img.shields.io/github/stars/Shawn-CodeDev/Awesome-Consistency-Diffusion-Visual-Generation?style=flat-square&amp;label=Stars&amp;color=E3B341" alt="GitHub stars"></a>
  <a href="https://github.com/Shawn-CodeDev/Awesome-Consistency-Diffusion-Visual-Generation"><img src="https://visitor-badge.laobi.icu/badge?page_id=Shawn-CodeDev.Awesome-Consistency-Diffusion-Visual-Generation" alt="Visitor badge requests"></a>
  <a href="#recent-literature"><img src="https://img.shields.io/badge/Recent%20papers-490-2563EB?style=flat-square" alt="490 recent papers"></a>
  <a href="#additional-200-papers"><img src="https://img.shields.io/badge/Additional%20papers-200-7C3AED?style=flat-square" alt="200 additional papers"></a>
</p>

</div>

---

## Overview

This repository accompanies the survey:

> **Consistency in Diffusion-Based Visual Generation: A Survey**  
> Song Yan, Wei Zhai, Chenfeng Wang, Ruixuan Li, Zhangping Yang, Yancheng Cai, Tao Zhang, Ling Wang, Yunwei Lan, Yujie He, Yang Cao, Min Li, and Zheng-Jun Zha.  
> *Preprints*, 2026 · [Paper](https://www.preprints.org/manuscript/202606.0870/v1) · [DOI](https://doi.org/10.20944/preprints202606.0870.v1)

Diffusion models now support text-to-image synthesis, editing, personalization, video generation, and 3D-aware content creation. Visual fidelity alone, however, does not guarantee that an output follows its prompt, preserves identity, remains coherent over time or viewpoint, or satisfies safety and physical-plausibility requirements.

The survey organizes these failures through a single question:

> **What should a generated visual output agree with?**

Its answer is a relation-based taxonomy of **external**, **internal**, and **normative** consistency. The repository turns this taxonomy into a navigable literature map covering representative methods, benchmarks, evaluators, datasets, and diagnostic resources.

### Key contributions

1. **Relation-based taxonomy** — organizes consistency according to the target of agreement rather than only by task or modality.
2. **Evaluation protocol abstraction** — separates observation units, agreement targets, evidence sources, and evaluation outputs.
3. **Optimization-locus analysis** — compares where consistency is imposed: before sampling, at the condition interface, during denoising, across coupled outputs, or after generation.
4. **Machine-readable resource map** — provides structured CSV and BibTeX files for maintenance, comparison, and downstream analysis.

<p align="center">
  <img src="https://img.shields.io/badge/Resources-357-4c78a8?style=flat-square" alt="357 resources">
  <img src="https://img.shields.io/badge/Methods-226-59a14f?style=flat-square" alt="226 methods">
  <img src="https://img.shields.io/badge/Benchmarks%20%26%20Evaluators-71-f28e2b?style=flat-square" alt="71 benchmarks and evaluators">
  <img src="https://img.shields.io/badge/Datasets%20%26%20Data-60-e15759?style=flat-square" alt="60 datasets and data resources">
</p>

---

## Taxonomy

<p align="center">
  <a href="paper/Cons_01.png">
    <img src="paper/Cons_01.png" width="96%" alt="Three consistency relations in diffusion-based visual generation">
  </a>
</p>

<p align="center"><sub><b>Figure 1.</b> Three consistency relations in diffusion-based visual generation.</sub></p>

| Relation | Agreement target | Representative failures | Typical settings | Resources |
|---|---|---|---|---:|
| **External consistency** | Prompts, references, layouts, masks, poses, controls, and editing instructions | Prompt omission, attribute-binding error, counting error, control mismatch, over-editing | Text-to-image generation, structural control, editing, inpainting, virtual try-on, typography | **126** |
| **Internal consistency** | Generated subjects, views, frames, shots, instances, and story states | Identity drift, view inconsistency, temporal flicker, state forgetting, narrative discontinuity | Personalization, multi-view/3D generation, video generation, story visualization | **123** |
| **Normative consistency** | Preference, safety, fairness, physical plausibility, commonsense, and causal/world-state criteria | Low preference, unsafe output, benign-capability loss, physical violation, causal failure | Preference optimization, safety editing, concept erasure, physical and world-model evaluation | **108** |

The categories are conceptually distinct but practically entangled. A method may address several relations simultaneously; the repository places it according to its **primary agreement target** while retaining its broader diagnostic role in the description and coverage files.

---

## Evaluation and optimization

<table>
<tr>
<td width="50%" valign="top" align="center">
  <a href="paper/Eval_01.png"><img src="paper/Eval_01.png" width="100%" alt="Evaluation protocol for consistency claims"></a>
</td>
<td width="50%" valign="top" align="center">
  <a href="paper/Optimize_01.png"><img src="paper/Optimize_01.png" width="100%" alt="Optimization loci for enforcing consistency"></a>
</td>
</tr>
<tr>
<td valign="top">
  <b>Evaluation view.</b> A consistency claim should specify the observation unit, agreement target, evidence source, and evaluation output. This prevents sequence-level claims from being supported only by frame-level evidence, or specific alignment claims from being reduced to broad preference scores.
</td>
<td valign="top">
  <b>Optimization view.</b> Consistency can be imposed before sampling, at the condition interface, during denoising, across coupled outputs, or after generation. Each locus creates different trade-offs among persistence, controllability, realism, diversity, memory cost, and modularity.
</td>
</tr>
</table>

---

> **Curation update · 2026-12-01.** Added 64 papers missing from the dated register: 5 first submitted November 23–27 and 59 earlier gap fills. The register now contains 490 distinct papers. The 357 legacy entries remain unchanged and are not a verified unique-paper count. [Research scope](docs/research-notes.md) · [Latest update report](docs/literature-update-2026-12-01.json).

<!-- BEGIN GENERATED RECENT PAPERS -->
<a id="recent-literature"></a>
## Recent literature · 2025–2026

**490 distinct papers · 431 first posted in 2026 · 59 first posted in 2025**<br>
Research snapshot: **2026-12-01**. Dates below are first arXiv submission dates, not conference publication dates.

[JSON](resources/recent_papers.json) · [CSV](resources/recent_papers.csv) · [BibTeX, abbreviated authors](resources/recent_papers.bib) · [Evidence register](docs/recent-papers.md#evidence-register) · [Scope and limitations](docs/research-notes.md)

> **Reading note.** Titles, dates and short summaries were checked against original arXiv records or their indexed abstracts. Conference status and empirical results were not comprehensively audited. The three-relation assignments are editorial annotations under this survey's taxonomy. A method and its associated benchmark are counted once when they share one paper.

| Primary relation | Papers in the register | Browse |
|:--|--:|:--|
| **External** | 162 | [External consistency](#recent-external) |
| **Internal** | 167 | [Internal consistency](#recent-internal) |
| **Normative** | 161 | [Normative consistency](#recent-normative) |

Within each topic, the most recently posted papers appear first. **Paper titles link to the original arXiv record**; optional code/project links are author-provided discovery links, not a deployment or availability guarantee.

<a id="recent-external"></a>
### 01 · External consistency

#### Image editing and in-context generation

| First posted | Paper and resources | Consistency focus |
|:--|:--|:--|
| 2026-11-27 | **[Intrinsic Layers](https://arxiv.org/abs/2611.37846)**<br><sub>Method · Image</sub><br>[Project](https://cr-1201.github.io/IntrinsicLayers/) | Separates editable object layers and intrinsic properties for object editing and reinsertion while preserving scene evidence. |
| 2026-11-27 | **[SimShoot](https://arxiv.org/abs/2611.37825)**<br><sub>Method · Image / Video</sub><br>[Project](https://shenouy03.github.io/simshoot/) | Simulates incremental portrait reshoots with video diffusion and selects frames that realize the requested camera, pose, expression or lighting change. |
| 2026-11-27 | **[Hint-AUC](https://arxiv.org/abs/2611.37315)**<br><sub>Benchmark + Evaluator · Image</sub><br>[Code](https://github.com/MADONOKOUKI/DetFill-with-DHT) | Provides deterministic region-level color hints to evaluate controllable line-art colorization. |
| 2026-11-27 | **[FCEdit](https://arxiv.org/abs/2611.37258)**<br><sub>Method · Image</sub> | Corrects flow endpoints in frequency space to preserve unchanged content during inversion-free image editing. |
| 2026-11-26 | **[IrisMix](https://arxiv.org/abs/2611.35956)**<br><sub>Method · Image</sub><br>[Project](https://ming053l.github.io/IrisMix/) | Keeps editable layered makeup representations to preserve identity and accepted regions under reference-based revisions. |
| 2026-11-26 | **[Evidence Faithfulness in Cloud Removal](https://arxiv.org/abs/2611.35527)**<br><sub>Method · Image</sub> | Uses interventions to test whether generative restoration honors visible source evidence when reconstructing obscured satellite scenes. |
| 2026-11-25 | **[UltraEdit](https://arxiv.org/abs/2611.35262)**<br><sub>Method · Image</sub> | Adapts source and target flow paths to balance strong structural edits with identity and background preservation. |
| 2026-11-25 | **[LayoutRecall](https://arxiv.org/abs/2611.33885)**<br><sub>Method · Image</sub><br>[Project](https://ykchizs.github.io/layoutrecall.github.io/) | Preserves established appearance across rounds of 3D layout-controlled image editing. |
| 2026-11-24 | **[MotifFlow](https://arxiv.org/abs/2611.33371)**<br><sub>Method · Image</sub><br>[Code](https://github.com/xiechun298/MotifFlow) · [Project](https://xiechun298.github.io/MotifFlow/;) | Transfers reference style from colors to motifs in rectified-flow transformers without training. |
| 2026-11-24 | **[StyleID++](https://arxiv.org/abs/2611.33323)**<br><sub>Method · Image</sub> | Decouples position from style retrieval to retain structure during reference stylization across diffusion architectures. |
| 2026-11-24 | **[Déjà-VAE](https://arxiv.org/abs/2611.32501)**<br><sub>Method · Image</sub> | Uses pseudo-invertible encoding and latent back-projection to reduce source drift during repeated training-free edits. |
| 2026-11-24 | **[TIDE](https://arxiv.org/abs/2611.32407)**<br><sub>Method · Image</sub> | Allocates a separate token budget per instruction to prevent missed requests in efficient multi-edit image generation. |
| 2026-11-23 | **[EditGRN](https://arxiv.org/abs/2611.30224)**<br><sub>Method · Image</sub> | Synchronizes source and target generative refinement trajectories to edit images without inversion while retaining source content. |
| 2026-11-23 | **[SF-Flow](https://arxiv.org/abs/2611.30073)**<br><sub>Method · Image</sub> | Uses spectral flow matching to prioritize structural fidelity and limit unsupported detail in scientific image generation. |
| 2026-11-23 | **[FolioWeaver](https://arxiv.org/abs/2611.30067)**<br><sub>Method + Benchmark · Image</sub> | Uses an explicit layer graph to preserve editable structure and relationships across image generation and editing. |
| 2026-11-22 | **[Seeing vs. Knowing](https://arxiv.org/abs/2611.29542)**<br><sub>Method · Image / 3D · also Internal</sub> | Trains on conflicting photo and 3D cues, then steers object edits to preserve visible appearance while following pose and hidden-surface geometry. |
| 2026-11-20 | **[ProStyle / ReConStyle](https://arxiv.org/abs/2611.27360)**<br><sub>Method + Dataset + Benchmark · Image · also Internal</sub> | Learns a content-suppressed style prior and a reference-detail residual; ReConStyle distinguishes target-content fidelity from reference leakage. |
| 2026-11-19 | **[Inject Where It Matters](https://arxiv.org/abs/2611.25811)**<br><sub>Method · Image</sub> | Selects rectified-flow feature-injection blocks for each editing objective to trade off prompt adherence against source preservation. |
| 2026-11-17 | **[SARA / Kiss3000](https://arxiv.org/abs/2611.28101)**<br><sub>Method + Dataset + Benchmark · Image · also Internal</sub> | Uses scale-aware attention to mannequin and fabric references, with zoom-crop evaluation for fine garment detail preservation. |
| 2026-11-17 | **[ConserveEdit](https://arxiv.org/abs/2611.22724)**<br><sub>Method · Image</sub> | Treats edits as transactions against a source reference and rolls back steps that drift beyond tolerance on protected content. |
| 2026-11-16 | **[PromptPack](https://arxiv.org/abs/2611.21865)**<br><sub>Method · Image</sub> | Keeps synthesis changes within designated regions and assigns edit concepts to locations using training-free guidance for diffusion editors. |
| 2026-11-16 | **[RAGE](https://arxiv.org/abs/2611.21177)**<br><sub>Method · Image</sub> | Gates flow-based image updates to preserve non-edited source areas without requiring inference-time masks. |
| 2026-11-14 | **[DecoEdit](https://arxiv.org/abs/2611.19121)**<br><sub>Method · Image / 3D</sub> | Unifies text, image-plane, and volumetric conditioning for 3D-aware editing of generated images. |
| 2026-11-14 | **[SearchChord](https://arxiv.org/abs/2611.19076)**<br><sub>Method + Benchmark · Image</sub> | Preselects promising prompt-seed edits and recomposes weighted latent fields to balance text alignment with preservation of unchanged regions. |
| 2026-11-09 | **[Latent Fusion](https://arxiv.org/abs/2611.18727)**<br><sub>Method · Image</sub> | Revisits channel-wise image conditioning in a flow editor for appearance changes that should retain the original scene layout. |
| 2026-11-06 | **[V2C-Edit](https://arxiv.org/abs/2611.10066)**<br><sub>Method · Image</sub> | Uses a visual-language model to choose source-coupled editing velocities and masks unrelated regions to preserve source content. |
| 2026-11-04 | **[TailSteer](https://arxiv.org/abs/2611.06741)**<br><sub>Method · Image</sub><br>[Project](https://lyricccco.github.io/tailsteer/) | Concentrates post-training corrections late in denoising to suppress accumulation of drift over multiple edit turns. |
| 2026-11-03 | **[Sparse Cross-Resolution Denoising](https://arxiv.org/abs/2611.04416)**<br><sub>Method · Image</sub> | Combines a structural low-resolution anchor with local reference attention to preserve detail in high-resolution edits. |
| 2026-10-19 | **[DemoiréEdit](https://arxiv.org/abs/2610.26644)**<br><sub>Method + Benchmark · Image</sub><br>[Code](https://github.com/Clausy9/DemoireEdit) | Switches conditioning back to the original capture to recover detail and evaluates paired source fidelity separately from residual moiré. |
| 2026-10-18 | **[MT Forcing](https://arxiv.org/abs/2610.25404)**<br><sub>Method · Image · also Internal</sub> | Combines single-turn distribution-matching supervision of self-rollouts with teacher-forcing guidance to reduce quality drift and preserve content across editing turns. |
| 2026-10-17 | **[LayerEditor](https://arxiv.org/abs/2610.24738)**<br><sub>Method + Dataset + Benchmark · Image · also Internal</sub> | Couples instruction editing with ordered RGBA-layer generation and compositional distillation to preserve editing fidelity and enable localized reusable layers. |
| 2026-10-15 | **[ACEdit](https://arxiv.org/abs/2610.22328)**<br><sub>Method · Image · also Internal</sub><br>[Project](https://saradorfman1.github.io/ACEdit/) | Trains on self-generated edit trajectories while anchoring a distillation teacher to the clean source and cumulative instructions to reduce cross-turn drift. |
| 2026-10-08 | **[VibeEdit](https://arxiv.org/abs/2610.12229)**<br><sub>Method + Dataset + Benchmark · Image · also Normative</sub><br>[Project](https://zhaojingjing713.github.io/VibeEdit/) | Separately conditions on source images and spatial canvas instructions, with region-weighted training and rubric-guided rewards for target selection and unedited-region preservation. |
| 2026-10-05 | **[ARRO](https://arxiv.org/abs/2610.06021)**<br><sub>Method · Image · also Normative</sub><br>[Code](https://github.com/Showwwwwwwww/ARRO) | Uses an agentic vision-language reward audit of missed requests and unintended changes to optimize source preservation without per-instruction human labels. |
| 2026-09-09 | **[Overpainting](https://arxiv.org/abs/2609.10811)**<br><sub>Method · Image · also Internal</sub><br>[Project](https://overpainting.github.io/) | Uses trimaps and joint-attention adaptation to distinguish required, optional and forbidden edit regions while preserving source context. |
| 2026-08-30 | **[Discrete Diffusion Bridges](https://arxiv.org/abs/2608.29997)**<br><sub>Method · Image · also Internal</sub><br>[Code](https://github.com/HKU-HealthAI/DDB) | Uses source-anchored corruption and an information-guided schedule to balance semantic editing with structural preservation in discrete diffusion. |
| 2026-08-18 | **[EditBridge](https://arxiv.org/abs/2608.18063)**<br><sub>Method · Image · also Internal</sub><br>[Code](https://github.com/songyangyifei/editbridge) · [Project](https://editbridge.github.io/) | Refines low-resolution edits through a source-conditioned diffusion bridge and correspondence-guided sparse attention to preserve authentic high-resolution details. |
| 2026-06-10 | **[AnchorEdit](https://arxiv.org/abs/2606.11751)**<br><sub>Method + Benchmark · Image · also Internal</sub><br>[Code](https://github.com/xuhang07/AnchorEdit) | Uses autoregressive diffusion, self-rollout training and persistent source memory to reduce identity drift and accumulated errors across editing turns. |
| 2026-05-16 | **[Edit-GRPO](https://arxiv.org/abs/2605.16951)**<br><sub>Method · Image · also Normative</sub> | Decouples region-specific editing and preservation rewards to reduce unintended changes outside target regions during diffusion-editor post-training. |
| 2026-02-15 | **[UniRef-Image-Edit](https://arxiv.org/abs/2602.14186)**<br><sub>Method · Image · also Internal/Normative</sub> | Serializes reference latents under a shared pixel budget and applies multi-source policy optimization to reconcile cross-reference constraints during image editing. |
| 2026-01-09 | **[Generalized multi-image editing](https://arxiv.org/abs/2601.05572)**<br><sub>Method + Benchmark · Image · also Internal</sub> | Disambiguates multiple input images through latent separators and image-index encoding; evaluates cross-image editing integration. |
| 2025-11-25 | **[ImageCritic](https://arxiv.org/abs/2511.20614)**<br><sub>Method + Dataset · Image · also Internal</sub><br>[Code](https://github.com/HVision-NKU/ImageCritic) · [Project](https://ouyangziheng.github.io/ImageCritic-Page/) | Uses reference-guided post-editing, a detail encoder and attention-alignment supervision to correct fine-grained subject inconsistencies in generated images. |
| 2025-11-09 | **[SuRe (formerly V-Shuffle)](https://arxiv.org/abs/2511.06365)**<br><sub>Method · Image</sub><br>[Code](https://github.com/XinR-Tang/SuRe) | Shuffles style value tokens and progressively restores their pairing with keys to reduce semantic leakage while retaining reference appearance. |
| 2025-10-28 | **[GRAG](https://arxiv.org/abs/2510.24657)**<br><sub>Method · Image · also Internal</sub><br>[Code](https://github.com/little-misfit/GRAG-Image-Editing) · [Project](https://little-misfit.github.io/GRAG-Image-Editing/) | Reweights content-specific attention signals relative to layer-dependent biases to balance source-image fidelity and instruction strength without fine-tuning. |
| 2025-06-23 | **[OmniGen2](https://arxiv.org/abs/2506.18871)**<br><sub>Method + Benchmark · Image · also Internal</sub><br>[Code](https://github.com/VectorSpaceLab/OmniGen2) · [Project](https://vectorspacelab.github.io/OmniGen2) | Unifies generation, editing and in-context tasks; introduces OmniContext to evaluate reference-conditioned subject consistency. |
| 2025-06-17 | **[FLUX.1 Kontext](https://arxiv.org/abs/2506.15742)**<br><sub>Method + Benchmark · Image · also Internal</sub> | Uses joint text-image context for generation and iterative editing; KontextBench separates local edits, reference consistency and text editing. |
| 2025-06-03 | **[UniWorld](https://arxiv.org/abs/2506.03147)**<br><sub>Method · Image · also Internal</sub> | Uses high-resolution semantic representations for unified perception, generation and image manipulation. |
| 2025-05-20 | **[BAGEL](https://arxiv.org/abs/2505.14683)**<br><sub>Method · Image / Video · also Internal</sub><br>[Project](https://bagel-ai.org/) | Unified multimodal pretraining supports image manipulation and future-frame prediction; relevant as a backbone rather than a dedicated consistency guarantee. |
| 2025-04-29 | **[IC-Edit](https://arxiv.org/abs/2504.20690)**<br><sub>Method · Image · also Internal</sub><br>[Project](https://river-zhang.github.io/ICEdit-gh-pages/) | Uses in-context diffusion-transformer generation, lightweight adaptation and early candidate filtering for instruction-guided editing. |
| 2025-04-24 | **[Step1X-Edit](https://arxiv.org/abs/2504.17761)**<br><sub>Method + Benchmark · Image · also Internal</sub> | Combines multimodal instruction understanding with diffusion editing and introduces GEdit-Bench for real-user editing requests. |
| 2025-02-10 | **[UniDemoiré](https://arxiv.org/abs/2502.06324)**<br><sub>Method + Dataset · Image</sub><br>[Code](https://github.com/4DVLab/UniDemoire) | Synthesizes training pairs from diffusion-sampled moiré patterns and examines clean-reference restoration across datasets. |

[Back to recent-literature navigation](#recent-literature)

#### Compositionality and spatial grounding

| First posted | Paper and resources | Consistency focus |
|:--|:--|:--|
| 2026-11-27 | **[Scene-Graph Steering](https://arxiv.org/abs/2611.37241)**<br><sub>Method · Video</sub><br>[Project](https://lilf4p.github.io/graphsteer/) | Uses scene relations as control signals for multi-object video diffusion without requiring an explicit box layout. |
| 2026-11-26 | **[FoLA](https://arxiv.org/abs/2611.36426)**<br><sub>Method · Image</sub> | Uses latent forethought to pass prompt requirements from a unified model's reasoning component to its image generator. |
| 2026-11-26 | **[GenDAG](https://arxiv.org/abs/2611.36311)**<br><sub>Method · Image</sub><br>[Project](https://a1henu.github.io/GenDAG) | Plans and verifies image generation in response to implicit content and explicit multi-constraint prompts. |
| 2026-11-26 | **[PartConcepts](https://arxiv.org/abs/2611.35775)**<br><sub>Method · Image</sub><br>[Project](https://visionpartconcepts.github.io/) | Learns part-specific conditioning tokens to localize and generate fine-grained parts in text-to-image diffusion. |
| 2026-11-26 | **[Wizmos](https://arxiv.org/abs/2611.35512)**<br><sub>Method · Image</sub> | Exposes parameterized visual attributes that text prompts otherwise leave underspecified in text-to-image models. |
| 2026-11-24 | **[LiSM](https://arxiv.org/abs/2611.33037)**<br><sub>Method · Image</sub><br>[Code](https://github.com/penway/LiSM) · [Project](https://penway.cn/lism/) | Uses a linear probe and frozen generator to steer generated representations toward requested semantic conditions. |
| 2026-11-24 | **[MAGPIE](https://arxiv.org/abs/2611.32462)**<br><sub>Method · Image</sub> | Builds and checks executable scene proxies before multi-reference synthesis to improve spatial and reference agreement. |
| 2026-11-23 | **[Graph2Scene](https://arxiv.org/abs/2611.30964)**<br><sub>Method · Image</sub> | Conditions diffusion on a scene graph to improve object-relation agreement in text-to-image generation. |
| 2026-11-23 | **[Spatial Plans for T2I](https://arxiv.org/abs/2611.30514)**<br><sub>Method · Image</sub> | Tests when an external spatial plan causally changes layout adherence and whether text responsiveness is retained. |
| 2026-11-23 | **[RoomTokens](https://arxiv.org/abs/2611.30219)**<br><sub>Method · 3D/4D</sub><br>[Project](https://3dlg-hcvc.github.io/RoomToken/) | Uses masked diffusion over structured scene tokens to synthesize indoor layouts. |
| 2026-11-20 | **[PP-CFG / NegElement-1K](https://arxiv.org/abs/2611.27266)**<br><sub>Method + Benchmark · Image / Video · also Normative</sub> | Separates positive and negative conditioning in a few-step student and benchmarks requested removal under negative prompts. |
| 2026-11-17 | **[LOCUS](https://arxiv.org/abs/2611.22867)**<br><sub>Method · Image</sub> | Uses causal support profiles to locate token intervals for controlling structural and visual attributes in autoregressive image generation. |
| 2026-11-13 | **[Structural Self-Teaching](https://arxiv.org/abs/2611.18261)**<br><sub>Method · Image · also Internal</sub> | Uses a unified model's visual understanding path to supervise diffusion generation on object, attribute and spatial composition. |
| 2026-11-03 | **[ScoreDial](https://arxiv.org/abs/2611.05004)**<br><sub>Method · Image</sub><br>[Code](https://github.com/Kamijo-Gen/ScoreDial) | Guides generation toward requested visual attribute scores learned from limited human ratings and checks agreement beyond the guidance regressor. |
| 2026-10-31 | **[ODC](https://arxiv.org/abs/2611.00819)**<br><sub>Method · Image</sub> | Diagnoses prompt-image drift from an initial sample and refines text conditioning through orthogonal correction for a second generation pass. |
| 2026-10-31 | **[Conditional Object Composition](https://arxiv.org/abs/2611.00804)**<br><sub>Method · Image · also Internal</sub> | Adds a selected object to an existing multi-object scene using training-free layout-guided inpainting to preserve and align earlier content. |
| 2026-10-18 | **[RGDR](https://arxiv.org/abs/2610.25139)**<br><sub>Method · Image</sub><br>[Project](https://mair-lab-hust.github.io/RGDR/) | Rectifies selected flow dynamics after initial optimization to correct residual prompt-grounding errors. |
| 2026-05-27 | **[BiDPO / BiComp](https://arxiv.org/abs/2605.28615)**<br><sub>Method + Dataset · Image · also Normative</sub> | Combines image-text preference optimization, compositional preference data and region-level guidance for prompt fidelity. |
| 2026-03-23 | **[SpatialReward / SpatRelBench](https://arxiv.org/abs/2603.22228)**<br><sub>Evaluator + Benchmark · Image · also Normative</sub> | Grounds spatial reward judgments in decomposed prompts and detected objects; introduces SpatRelBench for fine-grained spatial evaluation. |
| 2026-03-06 | **[StruVis](https://arxiv.org/abs/2603.06032)**<br><sub>Method · Image</sub> | Uses structured visual representations as intermediate reasoning states to improve prompt interpretation before image generation. |
| 2026-01-21 | **[Iterative refinement](https://arxiv.org/abs/2601.15286)**<br><sub>Method · Image</sub><br>[Project](https://iterative-img-gen.github.io/) | Uses a vision-language critic to guide sequential corrections of objects, attributes and relations during test-time generation. |

[Back to recent-literature navigation](#recent-literature)

#### Typography and text rendering

| First posted | Paper and resources | Consistency focus |
|:--|:--|:--|
| 2026-11-26 | **[InfoSceneBench](https://arxiv.org/abs/2611.36216)**<br><sub>Benchmark + Evaluator · Image</sub> | Tests joint typography, layout, attribute binding and logical associations in information-rich generated images. |
| 2026-11-24 | **[FlowVecFont](https://arxiv.org/abs/2611.32327)**<br><sub>Method · Image</sub> | Uses latent flow matching for scalable vector font generation under glyph and style conditions. |
| 2026-11-24 | **[EditText](https://arxiv.org/abs/2611.32134)**<br><sub>Method · Image</sub> | Uses structure-aware generation and selective visual transport for targeted editing of text inside images. |
| 2026-11-09 | **[Four-Step Text-Bearing Image Generation](https://arxiv.org/abs/2611.12042)**<br><sub>Method · Image</sub> | Distills a glyph-conditioned generator using local-response regularization and training data designed to preserve rendered character accuracy. |
| 2026-10-18 | **[RefAnchor-Bench](https://arxiv.org/abs/2611.00079)**<br><sub>Benchmark · Video</sub><br>[Code](https://github.com/geoywang/refanchor-bench) | Measures fabricated text outside the annotated sign to reveal image-to-video reference drift missed by anchor-only scores. |
| 2026-05-19 | **[TextAlign](https://arxiv.org/abs/2605.19320)**<br><sub>Method · Image · also Normative</sub> | Decomposes rendering defects into global, word and glyph levels to supply hierarchical rewards for preference alignment. |
| 2026-03-07 | **[TIQA / ANTIQA](https://arxiv.org/abs/2603.07119)**<br><sub>Evaluator + Dataset · Image · also Normative</sub> | Evaluates perceptual quality of rendered text with human-labeled crops and images rather than relying only on OCR correctness. |
| 2026-02-24 | **[TextPecker](https://arxiv.org/abs/2602.20903)**<br><sub>Method + Dataset · Image · also Normative</sub> | Uses character-level structural anomaly supervision to make text-rendering rewards sensitive to malformed glyphs and distortions. |
| 2026-01-02 | **[FreeText](https://arxiv.org/abs/2601.00535)**<br><sub>Method · Image</sub> | Separates text-region localization from glyph injection to improve visual text rendering without retraining the generator. |
| 2025-08-04 | **[Qwen-Image](https://arxiv.org/abs/2508.02324)**<br><sub>Method · Image · also Internal</sub> | Combines multilingual text-rendering training with semantic and reconstructive image encodings for editing fidelity. |

[Back to recent-literature navigation](#recent-literature)

#### Structural and camera control

| First posted | Paper and resources | Consistency focus |
|:--|:--|:--|
| 2026-11-27 | **[Let It Glow](https://arxiv.org/abs/2611.37798)**<br><sub>Method · 3D/4D</sub> | Adds controllable emissive material to an existing 3D asset while preserving geometry and non-emissive textures. |
| 2026-11-26 | **[CamCanvas](https://arxiv.org/abs/2611.36476)**<br><sub>Method · Video</sub> | Tests whether streaming world models reach absolute camera targets and preserve previously visited places. |
| 2026-11-26 | **[ReWorldBench](https://arxiv.org/abs/2611.36206)**<br><sub>Benchmark + Evaluator · 3D/4D</sub> | Evaluates executable 3D scene reconstructions and edits for appearance, structural agreement and plausibility. |
| 2026-11-25 | **[Hierarchy in Motion](https://arxiv.org/abs/2611.35268)**<br><sub>Method · Video</sub><br>[Project](https://tharindu-nirmal.github.io/HierarchyInMotion/) | Combines coarse autoregressive video tokens with continuous controls for streaming motion and memory. |
| 2026-11-25 | **[AnyCam](https://arxiv.org/abs/2611.34944)**<br><sub>Method · Video</sub><br>[Project](https://weijielyu.github.io/AnyCam/) | Controls the camera relative to a reconstructed reference object in generated video. |
| 2026-11-25 | **[ShowNow](https://arxiv.org/abs/2611.34693)**<br><sub>Method · Video</sub><br>[Code](https://github.com/showlab/ShowNow) | Uses fine-grained speculation for interactive world-model video and distinguishes display delay from action response. |
| 2026-11-25 | **[NeurCo](https://arxiv.org/abs/2611.34680)**<br><sub>Method · Video / 3D/4D</sub> | Uses a programmable rendering interface to control generative video outputs. |
| 2026-11-25 | **[SceneDesigner++](https://arxiv.org/abs/2611.34461)**<br><sub>Method · Image / Video</sub> | Uses unified nine-degree-of-freedom pose conditioning for image and video generation. |
| 2026-11-25 | **[ProxyGenBench](https://arxiv.org/abs/2611.34457)**<br><sub>Benchmark + Evaluator · Video</sub> | Separately evaluates proxy structure fidelity, completion of unspecified details and multimodal binding in video generation. |
| 2026-11-24 | **[One Take, Many Cameras](https://arxiv.org/abs/2611.33147)**<br><sub>Method · Video / Audio</sub><br>[Project](https://recinematography.github.io/) | Uses audio and source performance as anchors for synthesizing alternate dialogue shots. |
| 2026-11-24 | **[Residual Guidance](https://arxiv.org/abs/2611.32820)**<br><sub>Method · Video</sub><br>[Project](https://residual-guidance.github.io) | Uses early-step residual guidance to reduce stale prompt influence at interactive video prompt switches. |
| 2026-11-18 | **[Target-Consistent Action Guidance](https://arxiv.org/abs/2611.24222)**<br><sub>Method · Video · also Internal/Normative</sub> | Uses an optimal-transport objective to improve agreement between conditioning actions and predicted futures in one-pass drifting world models. |
| 2026-11-17 | **[Code World Model 2.0](https://arxiv.org/abs/2611.22925)**<br><sub>Method · Video · also Internal</sub> | Uses explicit world-state proxies to control a low-latency video renderer across varied interaction representations. |
| 2026-11-16 | **[LiveView](https://arxiv.org/abs/2611.20461)**<br><sub>Method · Video</sub> | Distills streaming video re-filming and injects incoming frames to preserve source motion under camera changes. |
| 2026-11-09 | **[Continuous Angular Control](https://arxiv.org/abs/2611.13172)**<br><sub>Method · Image</sub> | Encodes periodic target angles to condition text-to-image generation on clock-hand positions and orientations. |
| 2026-11-05 | **[Householder Motion Embedding](https://arxiv.org/abs/2611.07294)**<br><sub>Method · Video · also Internal</sub> | Introduces motion-conditioned cross-frame noise correlations while preserving each frame's Gaussian noise distribution. |
| 2026-11-04 | **[TouchéWorld](https://arxiv.org/abs/2611.06061)**<br><sub>Method · Video · also Internal</sub> | Aligns hand and camera conditions with egocentric frames for causal interactive generation under joint control. |
| 2026-10-31 | **[UniCaMo](https://arxiv.org/abs/2611.00810)**<br><sub>Method · Video</sub><br>[Project](https://phongnhhn.info/Unicamo/) | Combines camera and object-motion controls in image-to-video diffusion without reconstructing unseen geometry. |
| 2026-10-19 | **[Mise-en-Video](https://arxiv.org/abs/2610.26801)**<br><sub>Method + Dataset · Video · also Internal</sub> | Combines per-shot 3D layout guidance with hierarchical attention to jointly support controllable staging and cross-shot narrative consistency. |
| 2026-07-06 | **[From Open Loop to Closed Loop](https://arxiv.org/abs/2607.04691)**<br><sub>Method · Image · also Internal</sub><br>[Code](https://github.com/zzdrill/From-Open-Loop-to-Closed-Loop) | Uses test-time feedback and a modified PID controller to refine latent control signals for reference fidelity in identity-, pose- and depth-conditioned generation. |
| 2026-03-30 | **[MMFace-DiT](https://arxiv.org/abs/2603.29029)**<br><sub>Method · Image</sub><br>[Project](https://vcbsl.github.io/MMFace-DiT/) | Fuses semantic text and spatial mask or sketch conditions within a dual-stream diffusion transformer for controllable face synthesis. |
| 2025-12-15 | **[Beyond the Visible](https://arxiv.org/abs/2512.13392)**<br><sub>Method · Video · also Internal</sub><br>[Project](https://anranqi.github.io/beyondvisible.github.io/) | Separates articulated motion from appearance editing to control newly revealed regions in image-to-video generation. |
| 2025-03-13 | **[CameraCtrl II](https://arxiv.org/abs/2503.10592)**<br><sub>Method · Video · also Internal</sub> | Extends camera-controlled video generation toward wider scene exploration while preserving dynamic content and inter-clip continuity. |
| 2025-03-11 | **[OminiControl2](https://arxiv.org/abs/2503.08280)**<br><sub>Method · Image · also Internal</sub> | Compresses condition tokens and reuses conditional features across denoising steps for efficient multi-condition image generation. |
| 2025-01-07 | **[Diffusion as Shader](https://arxiv.org/abs/2501.03847)**<br><sub>Method · Video / 3D · also Internal</sub><br>[Code](https://github.com/IGL-HKUST/DiffusionAsShader) · [Project](https://igl-hkust.github.io/das/) | Uses 3D tracking videos as a common control interface for camera, motion and object manipulation with temporal correspondence. |

[Back to recent-literature navigation](#recent-literature)

#### Reference-conditioned video generation

| First posted | Paper and resources | Consistency focus |
|:--|:--|:--|
| 2026-11-27 | **[SANA-Video 2.5](https://arxiv.org/abs/2611.37711)**<br><sub>Method · Video / Audio · also Internal</sub> | Scales hybrid linear attention for video generation with synchronized sound. |
| 2026-11-27 | **[SAGA](https://arxiv.org/abs/2611.37029)**<br><sub>Method · Video</sub> | Uses perception and cross-segment feedback to verify and refine whether generated surgical clips follow specified instrument motions. |
| 2026-11-27 | **[HumanCtrl-Bench](https://arxiv.org/abs/2611.36824)**<br><sub>Benchmark + Evaluator · Video / Audio · also Internal</sub> | Separately evaluates identity, voice, performance, binding and preservation in human-centered audiovisual generation and editing. |
| 2026-11-26 | **[GenAV-1.5M](https://arxiv.org/abs/2611.36699)**<br><sub>Dataset + Benchmark · Video / Audio · also Internal</sub> | Curates jointly captioned audio-video pairs with audio-visual correspondence for conditional generation. |
| 2026-11-23 | **[LiveMirror](https://arxiv.org/abs/2611.30461)**<br><sub>Method · Video · also Internal</sub> | Adapts diffusion virtual try-on to streaming and assesses garment-conditioned appearance in real time. |
| 2026-11-20 | **[Refrain / DurMix-300K](https://arxiv.org/abs/2611.27806)**<br><sub>Method + Dataset · Video · also Internal</sub> | Reconstructs consistent multi-shot footage from independently perturbed references to learn shared style, identity and content despite varied clip durations. |
| 2026-11-10 | **[TaoMate-R1](https://arxiv.org/abs/2611.14307)**<br><sub>Method · Video · also Internal</sub> | Uses separate adapters for establishing and continuing a scene, with evaluation of continuity under changing multi-reference streaming instructions. |
| 2026-10-01 | **[MemComposer](https://arxiv.org/abs/2610.01884)**<br><sub>Method · Video · also Internal</sub> | MemComposer builds entity-centric memory from user footage and retrieves shot-specific references to ground generated B-roll in collection identities, settings and style. |

[Back to recent-literature navigation](#recent-literature)

#### Temporally consistent video editing

| First posted | Paper and resources | Consistency focus |
|:--|:--|:--|
| 2026-11-27 | **[SEGUE (Transition Effects)](https://arxiv.org/abs/2611.37712)**<br><sub>Method · Video · also Internal</sub><br>[Project](https://segue-video.github.io/) | Uses a visual reference as the exclusive effect cue for one-shot video transitions, distinct from the midstream SEGUE system. |
| 2026-11-27 | **[Film Look Transfer](https://arxiv.org/abs/2611.37237)**<br><sub>Method · Image · also Internal</sub> | Uses graded reference frames to transfer a film's palette, tonality and texture to a new still frame. |
| 2026-11-27 | **[InstructMontage](https://arxiv.org/abs/2611.36998)**<br><sub>Method · Video · also Internal</sub> | Learns shared-timeline instruction following and ordering for multi-track video edits. |
| 2026-11-26 | **[ReelCodeBench](https://arxiv.org/abs/2611.36565)**<br><sub>Benchmark + Evaluator · Video · also Internal</sub><br>[Project](https://mrakas.github.io/reelcode) | Evaluates executable motion-graphics reconstruction and subsequent editing against source content and edit requests. |
| 2026-11-26 | **[VideoBanana](https://arxiv.org/abs/2611.35928)**<br><sub>Method + Benchmark · Video · also Internal</sub><br>[Code](https://github.com/taco-group/VideoBanana) | Tracks cumulative requests, revisions and reversals over multiple conversational video edits. |
| 2026-11-26 | **[TriDiT](https://arxiv.org/abs/2611.35927)**<br><sub>Method · Video · also Internal</sub><br>[Code](https://github.com/Kimberley2006/TriDiT) · [Project](https://kimberley2006.github.io/TriDiT-page/) | Selects representative source tokens for faster video editing while retaining source conditioning. |
| 2026-11-26 | **[FiatLux](https://arxiv.org/abs/2611.35735)**<br><sub>Method · Video · also Internal</sub><br>[Project](https://jasongzy.github.io/FiatLux/) | Uses lightgrams and reciprocal illumination learning for controlled video relighting. |
| 2026-11-26 | **[DeltaStyle](https://arxiv.org/abs/2611.35664)**<br><sub>Method · Video · also Internal</sub> | Warps stylization residuals between keyframes to retain appearance while reducing streaming latency. |
| 2026-11-26 | **[DuoEdit](https://arxiv.org/abs/2611.35509)**<br><sub>Method · Video · also Internal</sub><br>[Project](https://jiayi-wu-leo.github.io/duoedit/) | Combines two local editing primitives to modify interacting subjects and associated scene effects. |
| 2026-11-26 | **[TACO-Zero](https://arxiv.org/abs/2611.35430)**<br><sub>Method · Video · also Internal</sub><br>[Project](https://kaist-viclab.github.io/taco-zero-site/) | Composes multiple reference-conditioned edits without training a separate multi-edit video model. |
| 2026-11-25 | **[I2VT](https://arxiv.org/abs/2611.34941)**<br><sub>Method · Video · also Internal</sub> | Transfers editing behavior from images to video and evaluates source retention and temporal consistency separately. |
| 2026-11-23 | **[Diffutoon-2](https://arxiv.org/abs/2611.30945)**<br><sub>Method · Video · also Internal</sub> | Uses video diffusion for temporally coherent toon shading conditioned on video input. |
| 2026-11-17 | **[Causal Dioramas](https://arxiv.org/abs/2611.28098)**<br><sub>Method · Video · also Internal/Normative</sub> | Uses graph interventions and reused noise to revise relevant video concepts while preserving the unaffected source content. |
| 2026-11-17 | **[Motion-Aware Reward Modeling](https://arxiv.org/abs/2611.22495)**<br><sub>Method + Benchmark · Video · also Internal/Normative</sub> | Diagnoses motion collapse in reward-guided video editing and trains a reward model that observes inter-frame changes as well as appearance. |
| 2026-11-16 | **[VIVID](https://arxiv.org/abs/2611.20688)**<br><sub>Method · Video / Audio</sub> | Links audiovisual observations to media versions and temporal coordinates so an editing agent can ground revisions in the relevant footage. |
| 2026-11-06 | **[AR-Edit](https://arxiv.org/abs/2611.09795)**<br><sub>Method · Video</sub> | Caches and reinjects source attention values to preserve identity and tone in streaming video editing without inversion. |
| 2026-11-02 | **[VideoEditor-MoE](https://arxiv.org/abs/2611.03043)**<br><sub>Method · Video</sub> | Routes attention through sparse experts while retaining global video-token interactions for edits that must satisfy multiple instructions. |
| 2026-11-02 | **[MoviEdit / MoviEdit-Bench](https://arxiv.org/abs/2611.02737)**<br><sub>Method + Dataset + Benchmark · Video · also Internal</sub><br>[Project](https://multi-shot-edit.github.io/) | Builds a globally coherent compressed editing draft before autoregressive refinement, with paired multi-shot editing data and a dedicated evaluation benchmark. |
| 2026-10-27 | **[LociArt](https://arxiv.org/abs/2610.36456)**<br><sub>Method + Benchmark · Video · also Internal</sub><br>[Project](https://higherhu.github.io/lociart/) | Evaluates regional video stylization, separate unedited-region preservation and short-term temporal similarity. |
| 2026-09-30 | **[SEGUE / OpenTrans-360](https://arxiv.org/abs/2609.38691)**<br><sub>Method + Benchmark · Video · also Internal</sub><br>[Project](https://jayjrao.github.io/SEGUE/) | Plans state-grounded prompt transitions and benchmarks old-state exit, new-state entry and preservation. |
| 2026-08-04 | **[JoyAI-Video-Edit](https://arxiv.org/abs/2608.03974)**<br><sub>Method · Video · also Internal</sub><br>[Code](https://github.com/jd-opensource/JoyAI-Video-Edit) | Combines source-anchored distillation and long-horizon autoregressive training to preserve source fidelity in streaming video editing. |
| 2026-06-07 | **[Temporal-structure-preserving editing](https://arxiv.org/abs/2606.08780)**<br><sub>Method · Video · also Internal</sub> | Preserves source-video temporal organization using semantic clip partitioning, anchor frames and clip-adaptive token merging. |
| 2026-02-02 | **[MLV-Edit](https://arxiv.org/abs/2602.02123)**<br><sub>Method · Video · also Internal</sub> | Uses flow blending at segment boundaries and attention anchors to reduce flicker and structural drift in minute-length editing. |
| 2026-01-22 | **[Memory-V2V](https://arxiv.org/abs/2601.16296)**<br><sub>Method · Video · also Internal</sub><br>[Project](https://dohunlee1.github.io/MemoryV2V) | Retrieves earlier edits from external memory and integrates them through relevance-aware tokenization and compression to preserve content across editing turns. |

[Back to recent-literature navigation](#recent-literature)

#### Editing and reasoning evaluation

| First posted | Paper and resources | Consistency focus |
|:--|:--|:--|
| 2026-11-18 | **[EVF-Bench / EVF-32K](https://arxiv.org/abs/2611.24116)**<br><sub>Dataset + Benchmark · Video · also Internal</sub> | Evaluates product consistency, text stability and motion alongside quality and relevance in product-centered generated video. |
| 2026-11-18 | **[TOGBench](https://arxiv.org/abs/2611.23840)**<br><sub>Method + Benchmark · Image</sub> | Measures small-object generation fidelity in aerial imagery and tests layout-conditioned techniques for improving it. |
| 2026-11-16 | **[EyeHeight](https://arxiv.org/abs/2611.21782)**<br><sub>Benchmark · Video</sub> | Measures whether world-model videos preserve calibrated camera elevation after turning and walking. |
| 2026-11-16 | **[Can Image Generators Hold a Scene Together?](https://arxiv.org/abs/2611.20906)**<br><sub>Benchmark · Image</sub> | Tests reference and layout adherence separately by asking generators to render spatially separated pieces of the same scene. |
| 2026-11-16 | **[VAHBench](https://arxiv.org/abs/2611.20535)**<br><sub>Benchmark · Video</sub> | Evaluates whether editing and generation agents deliver the requested long-video brief, including missing episodes and repeated or static filler. |
| 2026-11-16 | **[LEDGE](https://arxiv.org/abs/2611.20446)**<br><sub>Benchmark · Image</sub> | Uses oracle edit instructions on fixed generations and editors to separate visual diagnosis errors from limits in correction. |
| 2026-11-14 | **[StyleJudge](https://arxiv.org/abs/2611.19475)**<br><sub>Evaluator · Image · also Normative</sub><br>[Code](https://github.com/tomoeOOseven/StyleJudge) | Evaluates reference stylization quality with a style-sensitive judge. |
| 2026-11-13 | **[KnowVis](https://arxiv.org/abs/2611.18101)**<br><sub>Benchmark + Evaluator · Image</sub><br>[Code](https://github.com/QuantumWhisper42/KnowVis) | Tests and diagnoses world-knowledge grounding in text-to-image outputs using a skill hierarchy and structured visual questions. |
| 2026-11-13 | **[InfiHall-Bench](https://arxiv.org/abs/2611.18053)**<br><sub>Benchmark · Image</sub> | Tests object and attribute hallucination in visual autoregressive image generators; included as an evaluation counterpart to diffusion benchmarks. |
| 2026-11-12 | **[OverReal](https://arxiv.org/abs/2611.16630)**<br><sub>Benchmark · Image</sub> | Measures when image generators depict mentioned targets literally even though the prompt only implies, quotes or otherwise does not request their appearance. |
| 2026-11-11 | **[Structural Counting Verifier Audit](https://arxiv.org/abs/2611.15433)**<br><sub>Benchmark · Image</sub> | Audits how verifier choice and protocol affect object and substructure counting scores in text-to-image outputs. |
| 2026-11-06 | **[T2I-NSI](https://arxiv.org/abs/2611.09304)**<br><sub>Benchmark · Image</sub> | Pairs negated prompts with positive counterparts to separate concept suppression failures across linguistic forms and target categories. |
| 2026-11-04 | **[LongBanana](https://arxiv.org/abs/2611.06856)**<br><sub>Benchmark · Image</sub><br>[Project](https://long-banana.com/) | Turns multi-reference entity-relation graphs into expert-verified checks for content fidelity, relational binding and global constraints. |
| 2026-11-04 | **[Same Layout, Different Count](https://arxiv.org/abs/2611.06840)**<br><sub>Evaluator · Image</sub> | Holds starting noise or its coarse component fixed to distinguish numerical prompt adherence from layout changes. |
| 2026-11-02 | **[CAST-Bench](https://arxiv.org/abs/2611.05422)**<br><sub>Benchmark · Video / Audio · also Internal</sub> | Checks whether requested sounds match the right visible source and action timing across single-shot and multi-shot generated video. |
| 2026-10-31 | **[SAVIER](https://arxiv.org/abs/2611.00722)**<br><sub>Method + Benchmark · Image</sub><br>[Project](https://oxyzgiahuy.github.io/savier/) | Compares rendered details to source-grounded cultural requirements and repairs identified mismatches with reference-guided regeneration. |
| 2026-10-29 | **[EditAgent](https://arxiv.org/abs/2610.39664)**<br><sub>Method + Benchmark + Evaluator · Image · also Internal</sub> | Routes edits across general and specialized tools and uses verification records to compare parallel candidates for complex instruction following and source preservation. |
| 2026-07-08 | **[ReSpec / OCCUR-Bench](https://arxiv.org/abs/2607.07051)**<br><sub>Method + Benchmark · Image · also Internal</sub><br>[Code](https://github.com/anonymous745961852-cloud/implicit-preservation-editing) | Tests restoration of temporarily occluded but unchanged content and uses historical references with restoration-aware instructions to preserve editing history. |
| 2025-08-24 | **[T2I-ReasonBench](https://arxiv.org/abs/2508.17472)**<br><sub>Benchmark · Image · also Normative</sub> | Separates reasoning accuracy from image quality across idioms, textual design, entity reasoning and scientific reasoning. |
| 2025-06-09 | **[OneIG-Bench](https://arxiv.org/abs/2506.07977)**<br><sub>Benchmark · Image · also Normative</sub> | Separates prompt alignment, rendered text, reasoning, style and diversity into selectable image-generation evaluation dimensions. |
| 2025-06-02 | **[TIIF-Bench](https://arxiv.org/abs/2506.02161)**<br><sub>Benchmark · Image</sub><br>[Project](https://a113n-w3i.github.io/TIIF_Bench/) | Tests fine-grained instruction following across prompt complexity and length, including text rendering and style control. |
| 2025-05-22 | **[KRIS-Bench](https://arxiv.org/abs/2505.16707)**<br><sub>Benchmark · Image · also Normative</sub> | Organizes knowledge-based editing around factual, conceptual and procedural knowledge, with a knowledge-plausibility evaluation protocol. |
| 2025-04-03 | **[RISEBench](https://arxiv.org/abs/2504.02826)**<br><sub>Benchmark · Image · also Internal/Normative</sub><br>[Code](https://github.com/PhoenixZ810/RISEBench) | Evaluates temporal, causal, spatial and logical editing instructions alongside appearance preservation and visual plausibility. |

[Back to recent-literature navigation](#recent-literature)

<a id="recent-internal"></a>
### 02 · Internal consistency

#### Subject and identity preservation

| First posted | Paper and resources | Consistency focus |
|:--|:--|:--|
| 2026-11-24 | **[Identity Memory and Reranking](https://arxiv.org/abs/2611.32383)**<br><sub>Method + Benchmark · Image · also External</sub><br>[Code](https://github.com/MerryWex/character-consistency-visual-storytelling) | Combines identity memory and automatic reranking to preserve characters over generated visual stories. |
| 2026-11-19 | **[MultiBinder](https://arxiv.org/abs/2611.26164)**<br><sub>Method · Video · also External</sub> | Binds text entity phrases to visual references to reduce identity leakage between subjects in personalized video. |
| 2026-11-17 | **[Rescaling OLS-Merged Adapters](https://arxiv.org/abs/2611.22969)**<br><sub>Method · Image</sub> | Rescales merged personalization adapters to counter update shrinkage and preserve subject fidelity in multi-subject generation. |
| 2026-11-16 | **[Trait Collapse](https://arxiv.org/abs/2611.20381)**<br><sub>Method + Benchmark · Image · also External/Normative</sub> | Evaluates whether recurring characters behave consistently with personality traits across scenes rather than only preserving their visual appearance. |
| 2026-11-12 | **[TokenStream](https://arxiv.org/abs/2611.16897)**<br><sub>Method · Video · also External</sub> | Composes independently learned subject adapters with token-level guidance to reduce identity mixing in personalized videos. |
| 2026-11-11 | **[WaveletLoRA](https://arxiv.org/abs/2611.15617)**<br><sub>Method · Image · also External</sub> | Separates subject content and style with frequency-aware adaptation so they can be recombined in personalized generation. |
| 2026-11-07 | **[Disentangled Stylized Image Generation](https://arxiv.org/abs/2611.10717)**<br><sub>Method · Image</sub> | Rearranges image-prompt cross-attention to separate style transfer from unwanted content leakage. |
| 2026-11-05 | **[IDPrior](https://arxiv.org/abs/2611.07941)**<br><sub>Method · Image</sub> | Learns a diffusion prior over identity embeddings and reuses each sampled identity to condition multiple facial image generations. |
| 2026-11-04 | **[Chronos](https://arxiv.org/abs/2611.05893)**<br><sub>Method · Video · also External</sub><br>[Code](https://github.com/wenc-k/Chronos) · [Project](https://wenc-k.github.io/Chronos-page/) | Anchors prompts and visual conditions over sequential actions to retain facial identity without freezing motion. |
| 2026-11-04 | **[DualCast](https://arxiv.org/abs/2611.05825)**<br><sub>Method · Video</sub> | Separates product and person conditioning into role-specific slots to preserve appearance and human identity in the same video. |
| 2026-11-02 | **[One Image Is Enough](https://arxiv.org/abs/2611.02964)**<br><sub>Method · Video</sub><br>[Code](https://github.com/SadmanPinon/one-image-is-enough) | Selects identity-consistent pseudo-frames from one reference and adapts human video diffusion at test time. |
| 2026-10-25 | **[ReMoVe](https://arxiv.org/abs/2611.18666)**<br><sub>Method · Video / 3D · also External</sub> | Refines a generator's preliminary human motion into mesh and depth guidance to stabilize identity, deformation and scene geometry. |
| 2026-08-21 | **[AESR](https://arxiv.org/abs/2608.20749)**<br><sub>Method · Video · also External</sub><br>[Code](https://github.com/oceanflowlab/AESR) | Combines agentic prompt enhancement and segment-level semantic repair for identity-preserving video. |
| 2026-08-20 | **[WithEveryone](https://arxiv.org/abs/2608.20336)**<br><sub>Method + Benchmark · Image · also External</sub><br>[Project](https://doby-xu.github.io/WithEveryone/) | Uses addressed identity tokens, explicit identity-layout planning and region-grounded identity supervision to reduce identity mixing in group generation. |
| 2026-07-27 | **[Diff-ID](https://arxiv.org/abs/2607.25078)**<br><sub>Method + Dataset · Image · also External</sub> | Combines ArcFace and CLIP conditioning with timestep-weighted identity supervision, evaluating facial identity fidelity jointly with perceptual realism. |
| 2026-03-10 | **[ID-LoRA](https://arxiv.org/abs/2603.10256)**<br><sub>Method · Video / Audio · also External</sub> | Jointly personalizes visual appearance and voice using reference conditioning, separated temporal positions and identity guidance. |
| 2026-02-15 | **[SpatialID](https://arxiv.org/abs/2602.13994)**<br><sub>Method · Image · also External</sub> | Restricts identity injection spatially and schedules it over denoising to reduce interference with background and prompt-driven content. |
| 2025-08-05 | **[MoCA / CelebIPVid](https://arxiv.org/abs/2508.03034)**<br><sub>Method + Dataset · Video · also External</sub> | Uses temporally pooled identity features, cross-attention experts and video perceptual supervision to preserve facial identity across frames. |
| 2025-06-30 | **[Proteus-ID / Proteus-Bench](https://arxiv.org/abs/2506.23729)**<br><sub>Method + Dataset + Benchmark · Video · also External</sub><br>[Project](https://grenoble-zhang.github.io/Proteus-ID/) | Combines multimodal identity fusion, time-aware identity injection and motion-weighted learning to balance identity fidelity with natural motion. |
| 2025-06-11 | **[Asymmetry Zigzag Sampling](https://arxiv.org/abs/2506.09612)**<br><sub>Method · Image · also External</sub><br>[Code](https://github.com/Mingxiao-Li/Asymmetry-Zigzag-StoryDiffusion) | Alternates asymmetric prompts and shared visual cues during training-free sampling to preserve subjects across story panels. |
| 2025-04-23 | **[DreamO](https://arxiv.org/abs/2504.16915)**<br><sub>Method · Image · also External</sub> | Routes reference features and task conditions in a unified diffusion transformer for identity, subject, style and background customization. |
| 2025-04-02 | **[UNO](https://arxiv.org/abs/2504.02160)**<br><sub>Method · Image · also External</sub> | Builds consistent multi-subject training pairs and uses multi-image conditioning to preserve subjects under compositional control. |

[Back to recent-literature navigation](#recent-literature)

#### Subject and identity evaluation

| First posted | Paper and resources | Consistency focus |
|:--|:--|:--|
| 2026-11-15 | **[TF-VSM](https://arxiv.org/abs/2611.19780)**<br><sub>Study / Diagnostic · Image · also External</sub> | Evaluates local visual correspondence in subject-driven images with a continuous feature-matching score rather than discrete thresholds. |
| 2026-10-01 | **[DynSC-Eval](https://arxiv.org/abs/2610.01052)**<br><sub>Evaluator + Method · Video · also Normative</sub> | DynSC-Eval tracks changing subject sets and diagnoses local continuity and global identity; its signals also guide DiffusionNFT post-training. |
| 2026-09-03 | **[Persistent identity benchmark](https://arxiv.org/abs/2609.04151)**<br><sub>Benchmark + Evaluator · Image · also External</sub> | Compares context-based, parameter-based and persistent identity representations across generation, iterative editing, restoration and multi-subject composition. |
| 2026-06-14 | **[CogCanvas](https://arxiv.org/abs/2606.15867)**<br><sub>Benchmark · Image · also External</sub> | Jointly tests multi-person identity, per-subject object and fashion binding, background fidelity and interaction plausibility. |
| 2026-05-30 | **[MBench](https://arxiv.org/abs/2606.00793)**<br><sub>Benchmark + Evaluator · Video · also Normative</sub><br>[Code](https://github.com/study-overflow/MBench) · [Project](https://peanutup.github.io/MBench-project/) | Measures long-term entity, environment and causal memory using real-video conditions, rule-based metrics and VLM evaluation across twelve dimensions. |

[Back to recent-literature navigation](#recent-literature)

#### Multi-view and geometric consistency

| First posted | Paper and resources | Consistency focus |
|:--|:--|:--|
| 2026-11-27 | **[Sat3D-Bench](https://arxiv.org/abs/2611.37929)**<br><sub>Benchmark + Evaluator · 3D/4D · also External</sub><br>[Project](https://geox-research.github.io/Sat3D-Bench/) | Evaluates generated urban 3D scenes against paired structure beyond visual plausibility. |
| 2026-11-27 | **[AnyStitch](https://arxiv.org/abs/2611.37898)**<br><sub>Method · Image · also External</sub><br>[Project](https://cecret3350.github.io/AnyStitch/) | Uses generative stitching for large-parallax images while preserving correspondence across overlapping observations. |
| 2026-11-27 | **[TESLA](https://arxiv.org/abs/2611.37387)**<br><sub>Method · Video / 3D/4D · also External</sub><br>[Code](https://github.com/weiqi-zhang/TESLA) · [Project](https://weiqi-zhang.github.io/TESLA) | Models temporal structure directly in latents for native 4D Gaussian generation. |
| 2026-11-27 | **[Kiln](https://arxiv.org/abs/2611.37349)**<br><sub>Method · 3D/4D · also External</sub> | Uses asynchronous flow for localized mesh editing and topology-preserving generation. |
| 2026-11-27 | **[TOPFlow](https://arxiv.org/abs/2611.37005)**<br><sub>Method · 3D/4D · also External</sub> | Captures local spatial dependencies with tree-structured flows for coherent mesh vertex generation. |
| 2026-11-27 | **[World-R0](https://arxiv.org/abs/2611.37003)**<br><sub>Method · Video / 3D/4D · also External</sub><br>[Project](https://xmw666.github.io/world-r0-pages/) | Unifies visual representations across video, scene and action generation to connect different world-model readouts. |
| 2026-11-26 | **[RoboExpand](https://arxiv.org/abs/2611.36418)**<br><sub>Method · Video / 3D</sub> | Combines simulated trajectories and multi-view video translation to maintain geometry, contact and appearance in visual robot demonstrations. |
| 2026-11-26 | **[ArtReveal](https://arxiv.org/abs/2611.36394)**<br><sub>Method · 3D/4D · also External</sub><br>[Project](https://learnsyslab.github.io/artreveal/) | Updates generated articulated geometry as new parts are revealed while maintaining prior structure. |
| 2026-11-26 | **[BoschDreams-7V](https://arxiv.org/abs/2611.36334)**<br><sub>Method · Video · also External</sub><br>[Project](https://jiangchaokang.github.io/boschdreams-7v-report) | Generates seven synchronized camera streams and evaluates coherence, long-horizon stability and response to maneuvers. |
| 2026-11-26 | **[Edit2MeshGS](https://arxiv.org/abs/2611.36186)**<br><sub>Method · 3D/4D · also External</sub> | Connects instruction-driven 3D editing with geometry-preserving mesh reconstruction. |
| 2026-11-26 | **[EgoMirror](https://arxiv.org/abs/2611.35934)**<br><sub>Method · Video · also External</sub> | Synthesizes multiple views of robot demonstrations conditioned on egocentric data. |
| 2026-11-25 | **[Loop4D](https://arxiv.org/abs/2611.34199)**<br><sub>Method · Video / 3D/4D · also External</sub> | Uses a 4D latent representation and looped diffusion transformer for embodied world modeling. |
| 2026-11-25 | **[Spe3DUp](https://arxiv.org/abs/2611.34141)**<br><sub>Method · 3D/4D · also External</sub> | Distills image-to-3D generation trajectories with attention to faithfulness under faster sampling. |
| 2026-11-25 | **[WorldBridge](https://arxiv.org/abs/2611.34079)**<br><sub>Method + Benchmark · Video / 3D/4D · also External</sub><br>[Project](https://davidyan2001.github.io/WorldBridge/) | Jointly generates RGB and geometry from scattered views and tests on- and off-trajectory reference conditioning. |
| 2026-11-25 | **[SPARC](https://arxiv.org/abs/2611.34064)**<br><sub>Method · Video / 3D/4D · also External</sub><br>[Project](https://zju3dv.github.io/SPARC/) | Prunes video-history attention by geometric correspondence while retaining local attention for camera-controlled generation. |
| 2026-11-25 | **[VivaWorld](https://arxiv.org/abs/2611.33591)**<br><sub>Method · Video / 3D/4D · also External</sub> | Uses compositional 3D priors and camera representations to limit long-horizon geometric drift. |
| 2026-11-23 | **[GeoMVGen](https://arxiv.org/abs/2611.31689)**<br><sub>Method · Video / 3D/4D · also External</sub> | Jointly models appearance and geometry for coherent multi-view video of manipulation. |
| 2026-11-23 | **[WorldLatent](https://arxiv.org/abs/2611.31209)**<br><sub>Method · 3D/4D · also External</sub> | Proposes a shared 4D latent representation for world perception and generation. |
| 2026-11-23 | **[Target-Adaptive Token Routing](https://arxiv.org/abs/2611.31156)**<br><sub>Method · 3D/4D · also External</sub> | Routes locality-preserving tokens for novel-view synthesis conditioned on dense reference views. |
| 2026-11-23 | **[Head Anything](https://arxiv.org/abs/2611.31143)**<br><sub>Method · 3D/4D · also External</sub><br>[Project](https://kocasariumut.github.io/HeadAnything/) | Uses correspondence to maintain coherent 3D head generation from sparse images. |
| 2026-11-19 | **[Zero to Four Views](https://arxiv.org/abs/2611.25389)**<br><sub>Method · Image / 3D · also External/Normative</sub> | Generates one panoramic scene from zero to four perspective references and applies preference RL in unobserved regions. |
| 2026-11-18 | **[UltraTex](https://arxiv.org/abs/2611.24941)**<br><sub>Method · Image / 3D · also Normative</sub> | Uses multi-view diffusion and material priors to synthesize physically based textures with consistent appearance and surface cues. |
| 2026-11-18 | **[StrideWorld](https://arxiv.org/abs/2611.24408)**<br><sub>Benchmark · Video / 3D · also External/Normative</sub> | Tests physical scene rigidity and repeatability of commanded actions in interactive video world models with controlled reference measurements. |
| 2026-11-18 | **[WaveView](https://arxiv.org/abs/2611.23994)**<br><sub>Method · Image / Video</sub> | Injects geometry-linked wavelet phase into diffusion noise to constrain novel views while leaving more freedom in disoccluded regions. |
| 2026-11-16 | **[Global-Local Proxy Attention](https://arxiv.org/abs/2611.20703)**<br><sub>Method · Image / 3D</sub> | Exchanges lightweight shared proxy tokens across views and refines local features to keep synthesized RGB views and normals consistent. |
| 2026-11-14 | **[Multi-Zoom Map Generation](https://arxiv.org/abs/2611.19576)**<br><sub>Method + Dataset · Image</sub> | Models map tiles at different zoom levels as a sequence to preserve content across aerial-image-derived maps. |
| 2026-11-11 | **[CoCode-World](https://arxiv.org/abs/2611.15602)**<br><sub>Method · Video / 3D</sub><br>[Project](https://iapple233.github.io/CCW/) | Jointly generates player views from shared scene and motion proxies to keep entities and appearance aligned across observers. |
| 2026-11-06 | **[Align3D](https://arxiv.org/abs/2611.08861)**<br><sub>Method · Image / 3D · also External/Normative</sub> | Conditions layout diffusion on image and scene-graph evidence, distinguishing fidelity in observed regions from plausibility beyond view. |
| 2026-11-04 | **[RouTex](https://arxiv.org/abs/2611.06070)**<br><sub>Method · Image / 3D · also External</sub> | Routes multi-view texture references using positional encodings and combines local and global attention to retain cross-view fidelity. |
| 2026-11-02 | **[UniCross3D](https://arxiv.org/abs/2611.02631)**<br><sub>Method · Image / 3D · also Normative</sub> | Regularizes geometry across generated views and aligns appearance with predicted normals for single-image 3D generation. |
| 2026-10-31 | **[X-World 1.6](https://arxiv.org/abs/2611.00596)**<br><sub>Method + Benchmark · Video / 3D · also External/Normative</sub> | Generates controlled driving scenarios with consistency across cameras and over causal rollouts, and introduces a dedicated evaluation suite. |
| 2026-10-30 | **[AuroraWorld](https://arxiv.org/abs/2611.00177)**<br><sub>Method · Video / 4D</sub> | Uses structured four-dimensional scene modeling to generate ego-view robot videos consistent with external views under occlusion. |
| 2026-10-26 | **[OmniShowcase](https://arxiv.org/abs/2610.35684)**<br><sub>Method + Dataset + Benchmark · Video / 3D · also External</sub><br>[Code](https://github.com/justin4ai/OmniShowcase) · [Project](https://justin4ai.github.io/OmniShowcase/) | Conditions video diffusion on reconstructed surface-normal turntables and geometry-consistent training videos; ShowcaseBench evaluates identity and 3D consistency across camera paths. |
| 2026-10-23 | **[CompMVR](https://arxiv.org/abs/2610.32800)**<br><sub>Method + Dataset · Image / 3D · also External</sub> | Jointly restores compressed multiview observations with compression priors and cross-view correspondences to preserve geometry for reconstruction and novel-view synthesis. |
| 2026-10-08 | **[WorldAlign](https://arxiv.org/abs/2610.12382)**<br><sub>Method + Evaluator · Video · also Normative</sub><br>[Project](https://worldalign.github.io/) | Separates static-region geometric rewards from dynamic-subject checklist rewards to improve 4D coherence without favoring nearly motionless videos. |
| 2026-09-18 | **[ConsistWorld](https://arxiv.org/abs/2609.22641)**<br><sub>Method · Video</sub> | Routes pose-matched history and visible peer evidence across agents so their generated views agree over time. |
| 2026-09-09 | **[StreetDiff / Street360](https://arxiv.org/abs/2609.09890)**<br><sub>Method + Dataset · Image / 3D · also External</sub> | Uses panorama-perspective alignment constraints during denoising to preserve urban-scene layout across rotated views. |
| 2026-07-19 | **[HarmoHOI](https://arxiv.org/abs/2607.17097)**<br><sub>Method · Video / 3D · also Normative</sub><br>[Project](https://droliven.github.io/HarmoHOI_project) | Jointly models synchronized interaction videos and globally aligned 3D point tracks to couple appearance, motion and multi-view geometry. |
| 2026-07-06 | **[MV-Forcing](https://arxiv.org/abs/2607.05376)**<br><sub>Method · Video / 3D</sub><br>[Project](https://galfiebelman.github.io/mv-forcing/) | Bridges view-wise and temporal autoregression with reconstructed 4D geometry and spatio-temporal self-forcing. |
| 2026-06-09 | **[HarmoView](https://arxiv.org/abs/2606.10839)**<br><sub>Method · Video / 3D · also External</sub> | Combines appearance anchors, proxy tokens and identity-separated positional encoding with a progressive multi-view training curriculum. |
| 2026-05-19 | **[SEGS](https://arxiv.org/abs/2605.19876)**<br><sub>Method · 3D</sub> | Injects structural-energy gradients derived from diffusion features to mitigate inconsistent geometry and Janus artifacts across views. |
| 2026-04-13 | **[SyncFix](https://arxiv.org/abs/2604.11797)**<br><sub>Method · Image / 3D · also External</sub><br>[Project](https://syncfix.github.io/) | Learns a joint latent bridge across reconstructed views to synchronize refinement and reduce semantic and geometric inconsistency, with optional sparse references. |
| 2026-03-17 | **[MosaicMem](https://arxiv.org/abs/2603.17117)**<br><sub>Method · Video / 3D · also External</sub><br>[Project](https://mosaicmem.github.io/) | Lifts image patches into 3D for targeted retrieval and composes aligned observations in queried views while permitting dynamic scene changes. |
| 2026-02-10 | **[ConsID-Gen / ConsIDVid](https://arxiv.org/abs/2602.10113)**<br><sub>Method + Benchmark + Dataset · Video / 3D · also External</sub><br>[Project](https://myangwu.github.io/ConsID-Gen) | Augments image-to-video conditioning with auxiliary views and evaluates identity and geometry using the ConsIDVid data and benchmark. |
| 2026-01-25 | **[MV-S2V](https://arxiv.org/abs/2601.17756)**<br><sub>Method · Video / 3D · also External</sub><br>[Project](https://szy-young.github.io/mv-s2v) | Uses multiple reference views and temporally shifted positional encoding to separate subject identity from reference viewpoint. |
| 2025-12-16 | **[ViewMask-1-to-3](https://arxiv.org/abs/2512.14099)**<br><sub>Method · Image / 3D · also External</sub> | Models multiple views as visual-token sequences and uses joint masked-token diffusion to encourage cross-view agreement without explicit geometric priors. |
| 2025-11-27 | **[3DC-MVE](https://arxiv.org/abs/2511.22228)**<br><sub>Method · Image / 3D · also External</sub><br>[Project](https://3d-consistent-editing.github.io/) | Guides diffusion or flow editing with a correspondence-based consistency loss to preserve geometric and photometric agreement across scene views. |
| 2025-10-16 | **[Coupled Diffusion Sampling](https://arxiv.org/abs/2510.14981)**<br><sub>Method · Image / 3D · also External</sub><br>[Project](https://coupled-diffusion.github.io/) | Couples trajectories from pretrained image-editing and multiview distributions to regularize cross-view edits without explicit 3D optimization. |
| 2025-10-15 | **[MVCustom](https://arxiv.org/abs/2510.13702)**<br><sub>Method · Image / 3D · also External</sub><br>[Project](https://minjung-s.github.io/mvcustom) | Combines subject-specific feature fields, depth-aware rendering and latent completion to jointly control camera pose, appearance customization and cross-view geometry. |
| 2025-08-22 | **[MV-RAG](https://arxiv.org/abs/2508.16577)**<br><sub>Method + Benchmark · Image / 3D · also External</sub><br>[Code](https://github.com/yosefdayani/MV-RAG) · [Project](https://yosefdayani.github.io/MV-RAG/) | Conditions multiview diffusion on retrieved images and trains held-out-view prediction to improve 3D consistency and prompt fidelity for rare concepts. |
| 2025-06-30 | **[ViewPoint](https://arxiv.org/abs/2506.23513)**<br><sub>Method · Video · also External</sub><br>[Code](https://github.com/ali-vilab/ViewPoint) · [Project](https://becauseimbatman0.github.io/ViewPoint) | Adapts perspective diffusion models to maintain spatial coherence in panoramic video generation. |
| 2025-06-04 | **[Voyager](https://arxiv.org/abs/2506.04225)**<br><sub>Method · Video / 3D · also External</sub> | Jointly generates aligned RGB and depth while maintaining a culled world cache for camera-controlled, geometrically coherent scene exploration. |

[Back to recent-literature navigation](#recent-literature)

#### Multi-shot narratives and persistent memory

| First posted | Paper and resources | Consistency focus |
|:--|:--|:--|
| 2026-11-27 | **[MemoRenderer](https://arxiv.org/abs/2611.37359)**<br><sub>Method · Video / 3D/4D · also External</sub><br>[Project](https://dantargaryen.github.io/memorenderer-project-page/) | Aligns visual memory with engine geometry to preserve rendered appearance beyond the recent context. |
| 2026-11-27 | **[Continuo](https://arxiv.org/abs/2611.37030)**<br><sub>Method + Benchmark · Video · also External</sub> | Maintains narrative state in a ledger and evaluates consistency across distant shots in long-form video. |
| 2026-11-27 | **[Revisit with Evidence](https://arxiv.org/abs/2611.37026)**<br><sub>Method · Video · also External</sub> | Uses a planner to select historical views and geometry tools around a frozen video generator for consistent revisits. |
| 2026-11-26 | **[LongWM-Bench](https://arxiv.org/abs/2611.36088)**<br><sub>Benchmark + Evaluator · Video · also External</sub><br>[Project](https://nju-link.github.io/LongWM-Bench/) | Measures persistent navigability and state consistency over extended interactive world-model rollouts. |
| 2026-11-26 | **[IndoorMem](https://arxiv.org/abs/2611.35610)**<br><sub>Method · Image · also External</sub><br>[Project](https://riga2.github.io/indoormem) | Uses floorplans as reusable spatial scaffolds to preserve room layout during generated exploration and revisits. |
| 2026-11-25 | **[Agentic LongLive](https://arxiv.org/abs/2611.34907)**<br><sub>Method · Video · also External</sub><br>[Code](https://github.com/NVlabs/LongLive/tree/main/Agentic-LongLive) · [Project](https://nvlabs.github.io/LongLive/Agentic-LongLive/) | Tracks evolving entities and state outside the video model while evaluating cross-shot coherence and revisits. |
| 2026-11-25 | **[StateWeaver](https://arxiv.org/abs/2611.34290)**<br><sub>Method · Video · also External</sub> | Coordinates transitions between explicit story states to support coherent long-horizon video. |
| 2026-11-24 | **[OmniPersist](https://arxiv.org/abs/2611.32473)**<br><sub>Method · Video · also External</sub><br>[Code](https://github.com/cszhilu1998/OmniPersist) · [Project](https://omnipersist.github.io) | Evolves a sparse panoramic state alongside the perspective stream and separately assesses scene re-entry, identity and motion. |
| 2026-11-24 | **[Molt Forcing](https://arxiv.org/abs/2611.32116)**<br><sub>Method + Benchmark · Video · also External</sub> | Rebuilds scene context at hard cuts while retaining subject tokens, measuring stale-object leakage and identity separately. |
| 2026-11-24 | **[SceneMemBench](https://arxiv.org/abs/2611.31803)**<br><sub>Benchmark + Evaluator · Video · also External</sub><br>[Project](https://yuheng-si.github.io/SceneMemBench/) | Benchmarks scene memory in interactive video world models. |
| 2026-11-23 | **[Lyris](https://arxiv.org/abs/2611.31239)**<br><sub>Method · Video / 3D · also External</sub> | Combines persistent point-cloud memory with editable 3D layouts for unobserved areas to keep long camera-controlled walkthroughs consistent on return. |
| 2026-11-23 | **[CineAct](https://arxiv.org/abs/2611.30613)**<br><sub>Method + Benchmark · Video · also External</sub> | Uses interaction state to organize consistent branching film generation. |
| 2026-11-22 | **[MSBench](https://arxiv.org/abs/2611.29417)**<br><sub>Benchmark · Video · also External</sub> | Uses shot scripts with spans, camera states and transitions to distinguish cross-shot continuity and controllability from general video quality. |
| 2026-11-21 | **[RecallWorld](https://arxiv.org/abs/2611.28666)**<br><sub>Method · Video / 3D · also External</sub> | Stores jointly reconstructed short episodes as independent 3D scenelets and retrieves by coverage to preserve geometry and appearance when revisiting a scene. |
| 2026-11-19 | **[Choose What Returns](https://arxiv.org/abs/2611.28137)**<br><sub>Method + Benchmark · Video · also External</sub> | Stores tracked object-region keys and values and retrieves them by instruction to recall a specified subject appearance without restoring irrelevant background. |
| 2026-11-19 | **[CaT-Movie](https://arxiv.org/abs/2611.25620)**<br><sub>Method · Video · also External</sub> | Combines story-level planning and local-window rendering to maintain narrative progression and recurring visual identity over many shots. |
| 2026-11-17 | **[JointGV](https://arxiv.org/abs/2611.22543)**<br><sub>Method · Video · also Normative</sub> | Rolls out task-conditioned graph dynamics beside a visual world model and uses bounded corrections to limit drift in spatial relations. |
| 2026-11-13 | **[Découpage](https://arxiv.org/abs/2611.18866)**<br><sub>Method · Video / Audio · also External</sub> | Generates independently timed sound and visual tracks under a screenplay and persistent character identities across long multi-shot videos. |
| 2026-11-02 | **[History Forcing](https://arxiv.org/abs/2611.02782)**<br><sub>Method · Video · also External</sub><br>[Code](https://github.com/ziplab/History-Forcing) | Distills continuations guided by informative history, including updates to a scene while it is off-screen and later revisited. |
| 2026-11-02 | **[AgiWorld](https://arxiv.org/abs/2611.02341)**<br><sub>Method · Video / 3D · also External</sub> | Links an agent's semantic world state with a video model's spatial memory to keep long exploration coherent with both prior views and user intent. |
| 2026-11-01 | **[GSExplorer](https://arxiv.org/abs/2611.01543)**<br><sub>Method · Video / 3D · also External</sub> | Updates a persistent Gaussian scene using generated video and appearance and geometry checks to support coherent camera revisits. |
| 2026-10-31 | **[ReDate](https://arxiv.org/abs/2611.00758)**<br><sub>Method · Video · also Normative</sub> | Uses the time at which a remembered state is valid, not just its capture time, to revisit scenes after actions are undone. |
| 2026-10-31 | **[SE-Mem](https://arxiv.org/abs/2611.00658)**<br><sub>Method · Video / 3D · also External</sub> | Uses semantic and geometric relevance to retrieve prior observations for scene-consistent novel-view video generation. |
| 2026-10-19 | **[ReVi](https://arxiv.org/abs/2611.03674)**<br><sub>Method · Video / Audio</sub> | Plans recap events and narration before rendering clips to preserve story causality and align visuals with narration. |
| 2026-10-16 | **[Momentum](https://arxiv.org/abs/2610.23423)**<br><sub>Method · Video / 3D · also Normative</sub> | Uses synchronized reference-camera video as evolving scene memory so dynamic objects can reappear consistently after leaving view. |
| 2026-10-12 | **[World-T3](https://arxiv.org/abs/2610.17434)**<br><sub>Method · Video / 3D · also External</sub> | Updates compact pose-keyed test-time memory and retrieves past scene features to improve persistent spatial recall during long rollouts. |
| 2026-10-12 | **[REEL](https://arxiv.org/abs/2610.16632)**<br><sub>Method + Dataset + Benchmark · Video · also External</sub> | Trains a generator-agnostic visual-memory planner through supervised and multi-shot reinforcement learning; REEL-Bench tests identity persistence and intended state changes. |
| 2026-10-02 | **[Weave Forcing](https://arxiv.org/abs/2610.03510)**<br><sub>Method · Video · also External</sub> | Retrieves character and background references independently for multi-shot video generation. |
| 2026-08-27 | **[R2M-Bench](https://arxiv.org/abs/2608.27328)**<br><sub>Benchmark + Evaluator · Video · also External</sub><br>[Code](https://github.com/AMAP-ML/R2MBench) | Evaluates commanded revisits against within-rollout controls matched for temporal gap. |
| 2026-08-27 | **[TetherMem](https://arxiv.org/abs/2608.26902)**<br><sub>Method · Video · also External</sub><br>[Code](https://github.com/lichen1015/tethermem) | Routes historical subject and scene tokens differently to preserve identity without freezing narrative progression. |
| 2026-06-25 | **[MemoBench](https://arxiv.org/abs/2606.27537)**<br><sub>Benchmark + Evaluator · Video · also External</sub> | Benchmarks memory across time and revisits in video world models. |
| 2026-06-09 | **[ImageTime](https://arxiv.org/abs/2606.10620)**<br><sub>Benchmark + Evaluator · Image · also Normative</sub><br>[Code](https://github.com/gintmr/ImagineTime) | Scores entity persistence, intermediate-state ordering and forbidden causal outcomes in four-panel images. |
| 2026-05-26 | **[ReCA / MSVE-Bench](https://arxiv.org/abs/2605.26525)**<br><sub>Method + Benchmark · Video · also External</sub><br>[Project](https://reca.vmv.re) | Allocates planning and generation context hierarchically to preserve observed state while extending a source clip into multiple shots. |
| 2026-05-19 | **[MSAVBench](https://arxiv.org/abs/2605.20183)**<br><sub>Benchmark · Video / Audio · also External</sub> | Evaluates video, audio, shots and references with adaptive segmentation and tool-grounded evidence for multi-shot audio-video generation. |
| 2026-05-15 | **[Echo-Forcing](https://arxiv.org/abs/2605.16003)**<br><sub>Method · Video · also External</sub><br>[Code](https://github.com/mingqiangWu/Echo-Forcing) | Uses hierarchical streaming caches and decays conflicting memory during changes, hard cuts and recall. |
| 2026-05-14 | **[EntityBench / EntityMem](https://arxiv.org/abs/2605.15199)**<br><sub>Benchmark + Method · Video · also External</sub><br>[Code](https://github.com/Catherine-R-He/EntityBench/) | Tracks recurring characters, objects and locations across long shot sequences, with fidelity-gated scoring and a persistent entity-memory baseline. |
| 2026-05-12 | **[CausalCine](https://arxiv.org/abs/2605.12496)**<br><sub>Method · Video · also External</sub><br>[Project](https://yihao-meng.github.io/CausalCine/) | Uses content-aware memory routing and causal multi-shot training to support streaming narratives with changing prompts and shot boundaries. |
| 2026-02-14 | **[DCDM](https://arxiv.org/abs/2602.13637)**<br><sub>Method · Video · also External/Normative</sub> | Separates intra-clip semantics, inter-clip camera control and inter-shot element persistence into complementary video-generation components. |
| 2026-01-07 | **[VideoMemory](https://arxiv.org/abs/2601.03655)**<br><sub>Method + Benchmark · Video · also External</sub><br>[Project](https://hit-perfect.github.io/VideoMemory/) | Stores and updates visual-semantic entity states across planned shots to preserve characters, props and backgrounds; evaluates multi-shot persistence. |
| 2025-12-22 | **[StoryMem / ST-Bench](https://arxiv.org/abs/2512.19539)**<br><sub>Method + Benchmark · Video · also External</sub> | Conditions iterative shot synthesis on selected historical keyframes and introduces ST-Bench for long-form storytelling evaluation. |
| 2025-12-02 | **[MultiShotMaster](https://arxiv.org/abs/2512.03041)**<br><sub>Method · Video · also External</sub><br>[Project](https://qinghew.github.io/MultiShotMaster/) | Uses shot-aware and spatiotemporal RoPE variants to preserve narrative order and bind reference identities and scene controls across shots. |
| 2025-10-23 | **[HoloCine](https://arxiv.org/abs/2510.20822)**<br><sub>Method · Video · also External</sub><br>[Project](https://holo-cine.github.io/) | Combines shot-local text conditioning with sparse inter-shot attention for jointly generated, coherent cinematic scenes. |
| 2025-08-15 | **[CineTrans / Cine250K](https://arxiv.org/abs/2508.11484)**<br><sub>Method + Dataset + Evaluator · Video · also External</sub> | Uses shot-boundary-aware attention masks and annotated multi-shot training data to control cinematic transitions while retaining temporal coherence. |
| 2025-06-03 | **[Context as Memory](https://arxiv.org/abs/2506.03141)**<br><sub>Method · Video · also External</sub><br>[Project](https://context-as-memory.github.io/) | Retrieves historical frames by camera field-of-view overlap and directly concatenates them as context to preserve revisited scene content. |
| 2025-04-16 | **[WorldMem](https://arxiv.org/abs/2504.12369)**<br><sub>Method · Video / 3D · also Normative</sub> | Retrieves state-indexed visual memories to reconstruct previously visited scenes across viewpoint and temporal gaps. |
| 2025-03-26 | **[VinaBench](https://arxiv.org/abs/2503.20871)**<br><sub>Benchmark + Evaluator · Image · also External</sub><br>[Code](https://github.com/Silin159/VinaBench) | Evaluates cross-image coherence and textual narrative alignment using discourse and commonsense constraints. |
| 2025-03-19 | **[VideoGen-of-Thought](https://arxiv.org/abs/2503.15138)**<br><sub>Method · Video · also External</sub> | Combines storyline planning, identity-aware cross-shot propagation and latent transitions for coherent multi-shot video generation. |

[Back to recent-literature navigation](#recent-literature)

#### Long-horizon video generation

| First posted | Paper and resources | Consistency focus |
|:--|:--|:--|
| 2026-11-25 | **[ZenAttention](https://arxiv.org/abs/2611.35314)**<br><sub>Method · Video</sub><br>[Code](https://github.com/wrencanfly/ZenAttention) | Runs four-bit attention directly on a quantized persistent cache for streaming video diffusion. |
| 2026-11-25 | **[TWIST](https://arxiv.org/abs/2611.33895)**<br><sub>Method · Image</sub> | Transforms initial noise on a sphere to recover diversity while retaining quality in distilled diffusion. |
| 2026-11-24 | **[RePix-VFI](https://arxiv.org/abs/2611.33016)**<br><sub>Method · Video</sub><br>[Project](https://kaist-viclab.github.io/RePix-VFI_site) | Reuses observed pixels and a one-step diffusion prior for temporally coherent frame interpolation. |
| 2026-11-24 | **[Persistent KV Co-Design](https://arxiv.org/abs/2611.31892)**<br><sub>Method · Video</sub> | Examines how persistent context and GPU execution change the quality, memory and throughput trade-offs of streaming video diffusion. |
| 2026-11-20 | **[V2VFusion](https://arxiv.org/abs/2611.27063)**<br><sub>Method · Video · also External</sub> | Fuses degraded source videos using sequence-level latent diffusion and text-conditioned control to maintain temporal coherence. |
| 2026-11-19 | **[FreqSync](https://arxiv.org/abs/2611.26098)**<br><sub>Method · Video · also External</sub><br>[Project](https://yipanxu-22.github.io/FreqSync-project/) | Routes information by temporal frequency across contiguous prompt segments and reduces discontinuities with overlap correction. |
| 2026-11-19 | **[Streaming-AAA](https://arxiv.org/abs/2611.26040)**<br><sub>Method · Video · also External</sub><br>[Project](https://streamingaaa.github.io/) | Combines long-horizon training and phase-specific distillation for interactive game-video generation, including qualitative camera-away checks. |
| 2026-11-19 | **[ContextRenderer](https://arxiv.org/abs/2611.25838)**<br><sub>Method · Video</sub><br>[Project](https://rainzor.github.io/contextrenderer/) | Compresses recurrent history to retain continuity in generated game video while following changes in simulator-provided conditions. |
| 2026-11-17 | **[PanoEvo](https://arxiv.org/abs/2611.22733)**<br><sub>Method · Video</sub> | Evolves an out-of-view panoramic scene state and renders camera-specific views without freezing unseen events. |
| 2026-11-17 | **[Inertial Video World Models](https://arxiv.org/abs/2611.22314)**<br><sub>Method · Video</sub><br>[Code](https://github.com/YuanGao-YG/InertialWorld) | Carries and updates scene evidence across an autoregressive rollout instead of regenerating the entire scene state at each step. |
| 2026-11-16 | **[Reference Forcing](https://arxiv.org/abs/2611.21559)**<br><sub>Method · Video · also External</sub> | Uses region-guided reference correction to limit long-video foreground and background drift while maintaining natural motion. |
| 2026-11-11 | **[TRACE](https://arxiv.org/abs/2611.15983)**<br><sub>Method · Video</sub><br>[Code](https://github.com/libozhu03/TRACE) | Synchronizes low- and high-resolution generation trajectories and uses a shared latent state to refine detail without duplicating scene structures. |
| 2026-11-09 | **[WanderBench](https://arxiv.org/abs/2611.12557)**<br><sub>Benchmark · Video</sub> | Tests whether exploration of dynamic source video preserves subject identity, event progression and scene state across revisits. |
| 2026-11-06 | **[Trajectory Forcing](https://arxiv.org/abs/2611.09096)**<br><sub>Method · Video</sub> | Conditions subsequent video chunks on intermediate denoising trajectories rather than only the previously generated output. |
| 2026-11-02 | **[Compression Forcing](https://arxiv.org/abs/2611.04028)**<br><sub>Method · Video</sub> | Uses hierarchical, dynamics-aware history tokens to preserve evidence for future video prediction under variable compression. |
| 2026-11-02 | **[Disen-Forcing](https://arxiv.org/abs/2611.02822)**<br><sub>Method · Video</sub><br>[Project](https://disen-forcing.github.io/) | Separates attention heads that anchor long-range semantics from those modeling local motion in autoregressive diffusion. |
| 2026-11-01 | **[Learning-to-Memorize](https://arxiv.org/abs/2611.01858)**<br><sub>Method · Video</sub> | Learns frame importance, memory replacement and degradation-aware context handling to retain useful history within a fixed KV-cache budget. |
| 2026-11-01 | **[dKV Forcing](https://arxiv.org/abs/2611.01648)**<br><sub>Method · Video</sub> | Trains dedicated differentiable cache-writing parameters on future segment reads to improve long-horizon generation without sharing all write and generation updates. |
| 2026-10-31 | **[Commit Forcing](https://arxiv.org/abs/2611.00937)**<br><sub>Method + Analysis · Video</sub> | Separates denoising context from KV-cache committing context and restricts committing to a preceding-block chain to reduce subject and scene drift. |
| 2026-10-29 | **[GROME](https://arxiv.org/abs/2610.39812)**<br><sub>Method · Video</sub><br>[Project](https://lyeean.github.io/GROME_ProjectPage) | Factorizes memory into static and dynamic evidence to preserve geometry and entity states in long-horizon world-model videos. |
| 2026-10-19 | **[Frechet Forcing](https://arxiv.org/abs/2610.25666)**<br><sub>Method · Video</sub> | Uses short clips for distribution-level supervision of extended streaming rollouts rather than requiring aligned long-clip targets. |
| 2026-10-13 | **[SMART](https://arxiv.org/abs/2610.19257)**<br><sub>Method · Video · also External</sub><br>[Project](https://eren-cetin.github.io/SMART/) | Uses camera-addressed constant-size slot memory and confidence-conditioned diffusion to recall previously observed scenes when the camera returns. |
| 2026-10-08 | **[Memory Forcing](https://arxiv.org/abs/2610.11756)**<br><sub>Method · Video</sub> | Partitions fixed-capacity memory into sink, archive and working banks, with bank-aware positional encoding to retain intermediate events and returning subjects. |
| 2026-10-05 | **[Keepsake](https://arxiv.org/abs/2610.06588)**<br><sub>Method · Video · also External</sub> | Uses a pose-appearance graph to reassess redundant observations and retain distinctive spatial memories under a fixed capacity without retraining the host generator. |
| 2026-10-01 | **[DAGS](https://arxiv.org/abs/2610.02567)**<br><sub>Method · Video</sub> | Uses temporal guidance and lighting stabilization for diffusion rendering and reports flicker versus frame-fidelity trade-offs. |
| 2026-10-01 | **[MosaiChunk](https://arxiv.org/abs/2610.02153)**<br><sub>Method + Benchmark · Video · also External</sub> | Learns a lightweight router over historical spatial-temporal KV entries for fixed-budget memory; RememBench evaluates scene revisits in text- and camera-controlled generation. |
| 2026-07-13 | **[Cycle-World](https://arxiv.org/abs/2607.11836)**<br><sub>Method · Video</sub> | Trains with reverse-prediction cycle consistency and applies a reverse-model latent corrector at inference to suppress accumulated rollout errors. |
| 2026-06-21 | **[Towards Error-Free Long Video Generation](https://arxiv.org/abs/2606.22370)**<br><sub>Method · Video</sub> | Combines intra-clip bidirectional and inter-clip causal attention with constant KV caching and truncation-rectified flow to reduce drift. |
| 2026-06-11 | **[TetherCache](https://arxiv.org/abs/2606.13035)**<br><sub>Method · Video</sub> | Balances relevant and diverse historical frames within a fixed cache, then aligns recalled token statistics to reduce contamination from drifted context. |
| 2026-06-01 | **[LongLive-RAG](https://arxiv.org/abs/2606.02553)**<br><sub>Method · Video</sub><br>[Code](https://github.com/qixinhu11/LongLive-RAG) | Retrieves non-local self-generated latent history with temporal-change-aware embeddings to reduce identity drift caused by sliding-window conditioning. |
| 2026-05-29 | **[SlotMemory](https://arxiv.org/abs/2605.31033)**<br><sub>Method · Video · also External</sub><br>[Project](https://tj12323.github.io/SlotMemory/) | Indexes original transformer KV tokens through reusable semantic slots to preserve recurring entities and support prompt-aware long-range retrieval. |
| 2025-12-16 | **[MemFlow](https://arxiv.org/abs/2512.14699)**<br><sub>Method · Video · also External</sub><br>[Code](https://github.com/KlingAIResearch/MemFlow) · [Project](https://sihuiji.github.io/MemFlow.github.io/) | Updates a bounded memory using prompt-conditioned retrieval and sparsely activates relevant historical tokens for coherent interactive long-video narratives. |
| 2025-12-15 | **[LongVie 2](https://arxiv.org/abs/2512.13604)**<br><sub>Method · Video · also External</sub><br>[Project](https://vchitect.github.io/LongVie2-project/) | Combines dense-sparse controls, degraded-input training and adjacent-clip historical context to retain visual quality and temporal coherence over long rollouts. |
| 2025-12-04 | **[VideoSSM](https://arxiv.org/abs/2512.04519)**<br><sub>Method · Video · also External</sub> | Combines an evolving state-space global memory with local context windows to preserve scene dynamics and reduce motion drift and repetition. |
| 2025-10-02 | **[Self-Forcing++](https://arxiv.org/abs/2510.02283)**<br><sub>Method · Video</sub><br>[Project](https://self-forcing-plus-plus.github.io/) | Supervises sampled segments of self-generated long videos to reduce error accumulation beyond short-teacher training horizons. |
| 2025-09-26 | **[LongLive](https://arxiv.org/abs/2509.22622)**<br><sub>Method · Video · also External</sub> | Combines long-rollout training, prompt-aware cache refresh and frame sinks to preserve consistency during interactive long-video generation. |
| 2025-08-28 | **[Mixture of Contexts](https://arxiv.org/abs/2508.21058)**<br><sub>Method · Video</sub><br>[Project](https://primecai.github.io/moc/) | Learns sparse routing to informative historical chunks while retaining caption and local anchors, supporting identity, action and scene persistence. |
| 2025-08-05 | **[LongVie / LongVGenBench](https://arxiv.org/abs/2508.03694)**<br><sub>Method + Benchmark · Video · also External</sub> | Aligns clip noise and control normalization, combining dense and sparse guidance with degradation-aware training for temporally coherent controlled video. |
| 2025-06-09 | **[Self Forcing](https://arxiv.org/abs/2506.08009)**<br><sub>Method · Video</sub><br>[Project](https://self-forcing.github.io/) | Trains on self-generated context to reduce exposure bias; long extrapolation still requires separate consistency evaluation. |
| 2025-04-17 | **[FramePack](https://arxiv.org/abs/2504.12626)**<br><sub>Method · Video</sub><br>[Code](https://github.com/lllyasviel/FramePack) | Packs frame context by importance and studies endpoint anchors, sampling order and discrete history representations for drift prevention. |
| 2025-02-18 | **[MALT Diffusion](https://arxiv.org/abs/2502.12632)**<br><sub>Method · Video</sub> | Encodes prior video segments in recurrent attention memory and trains segment-level autoregression to limit long-horizon quality degradation. |

[Back to recent-literature navigation](#recent-literature)

<a id="recent-normative"></a>
### 03 · Normative consistency

#### Preference alignment and reward learning

| First posted | Paper and resources | Consistency focus |
|:--|:--|:--|
| 2026-11-27 | **[Generative Feature Shift Decomposition](https://arxiv.org/abs/2611.36791)**<br><sub>Method · Image</sub><br>[Code](https://github.com/jihyoungyi/bw-geometry) | Separates spectral and organization shifts in feature distributions to analyze and schedule classifier-free guidance. |
| 2026-11-26 | **[R²LR](https://arxiv.org/abs/2611.35658)**<br><sub>Method · Image</sub> | Learns reward signals for reference match, instruction adherence, source preservation and quality in image editing. |
| 2026-11-25 | **[Adaptive Reward Estimation and Resampling](https://arxiv.org/abs/2611.34839)**<br><sub>Method · Image</sub> | Estimates rewards adaptively and reallocates diffusion samples toward better-aligned candidates. |
| 2026-11-25 | **[PreserveReward](https://arxiv.org/abs/2611.34446)**<br><sub>Method · Image</sub> | Distills complementary teachers to score source and reference consistency in image editing. |
| 2026-11-25 | **[PostMesh](https://arxiv.org/abs/2611.34319)**<br><sub>Method + Benchmark · 3D/4D</sub> | Fine-tunes flow-based mesh generation with self-rewarded preference signals. |
| 2026-11-25 | **[RefMix](https://arxiv.org/abs/2611.33957)**<br><sub>Method · Image</sub><br>[Project](https://kjm981995.github.io/RefMix) | Expands endpoint proposals during diffusion reward fine-tuning to preserve generation diversity. |
| 2026-11-24 | **[Best-of-N versus RL Post-Training](https://arxiv.org/abs/2611.33232)**<br><sub>Study / Diagnostic · Image</sub> | Separates candidate reach and practical selection in matched-backbone text-to-image comparisons and audits differences between judges. |
| 2026-11-24 | **[PreferenceScene](https://arxiv.org/abs/2611.32099)**<br><sub>Method · 3D/4D</sub><br>[Project](https://seongraenoh.github.io/preferencescene/) | Uses user feedback to align indoor scene synthesis with individual preferences. |
| 2026-11-24 | **[Loupe](https://arxiv.org/abs/2611.31895)**<br><sub>Method + Benchmark · Video</sub><br>[Project](https://zengkaiya.github.io/Loupe/) | Uses reward-based training for generation agents that must produce knowledge-intensive videos. |
| 2026-11-23 | **[SPROUT](https://arxiv.org/abs/2611.31163)**<br><sub>Method · Image</sub> | Predicts the training utility of prompts from text and samples informative batches for preference tuning without additional image rollouts. |
| 2026-11-23 | **[iTDM](https://arxiv.org/abs/2611.30986)**<br><sub>Method · Image</sub><br>[Code](https://github.com/Luo-Yihong/iTDM) · [Project](https://luo-yihong.github.io/iTDM/) | Learns rollout-marginal velocity for diffusion reward optimization and evaluates guided, unguided and frozen-rollout settings. |
| 2026-11-23 | **[Target-Part Preference Optimization](https://arxiv.org/abs/2611.30472)**<br><sub>Method · 3D · also Internal</sub> | Optimizes preferences between candidate part geometries and adds whole-object supervision to preserve completeness and separation in generated 3D objects. |
| 2026-11-23 | **[SceneCast](https://arxiv.org/abs/2611.30345)**<br><sub>Method · 3D/4D</sub> | Trains indoor scene synthesis with curated synthetic video and language-model reward. |
| 2026-11-22 | **[PrefLens](https://arxiv.org/abs/2611.29436)**<br><sub>Method · Image</sub> | Builds local preference neighborhoods around human-preferred images using controlled changes that largely preserve the depicted semantics. |
| 2026-11-21 | **[RadAG](https://arxiv.org/abs/2611.28809)**<br><sub>Method · Image · also External</sub> | Perturbs a single attention block to construct a reward-informed guidance reference for diffusion sampling. |
| 2026-11-21 | **[Contrastive Gradient Guidance](https://arxiv.org/abs/2611.28764)**<br><sub>Method · Image · also External</sub> | Combines favored and unfavored diffusion experts at inference to steer a sample toward multiple preferences. |
| 2026-11-20 | **[DeFlowCritic](https://arxiv.org/abs/2611.28265)**<br><sub>Method · Image · also External</sub> | Scores noisy intermediate latents during flow-matching RL to provide dense compositional and aesthetic reward signals. |
| 2026-11-20 | **[Conditional Contrast Regularization](https://arxiv.org/abs/2611.27288)**<br><sub>Method · Image · also External</sub> | Regularizes diffusion RL toward pretrained conditional contrast to preserve generation quality while optimizing task reward. |
| 2026-11-19 | **[Activation Steering in Diffusion RL](https://arxiv.org/abs/2611.26627)**<br><sub>Study / Diagnostic · Image · also External</sub> | Tests how much of pretrained diffusion RL teachers' task-reward gain can be retained with prompt-independent activation offsets. |
| 2026-11-19 | **[Shadow Posterior Matching](https://arxiv.org/abs/2611.25998)**<br><sub>Method · Image</sub><br>[Code](https://github.com/shadow-posterior/code) | Targets few-step diffusion reward alignment through posterior matching and a learned shadow model. |
| 2026-11-19 | **[CANDOR](https://arxiv.org/abs/2611.25457)**<br><sub>Method · Image · also External</sub><br>[Code](https://github.com/jhlee0619/candor) | Uses the improvement in conditional relative to unconditional denoising as a self-generated reward signal for prompt fidelity. |
| 2026-11-17 | **[Advantage-Gated Adaptation](https://arxiv.org/abs/2611.23038)**<br><sub>Method · Image · also External</sub> | Separates direct fitting of positively rewarded generations from tangent-based updates for negative advantages in forward-process RL. |
| 2026-11-17 | **[RiDEx](https://arxiv.org/abs/2611.22052)**<br><sub>Method · Image · also External</sub><br>[Code](https://github.com/Shawn-CodeDev/RiDEX) · [Project](https://gary.ac.cn/RiDEX/) | Probes paired denoising directions at a shared state and uses signed terminal reward differences as local credit for diffusion RL. |
| 2026-11-16 | **[BlockAlign](https://arxiv.org/abs/2611.20351)**<br><sub>Method · Video</sub> | Aligns few-step video generators using a preference objective defined on their native finite-interval transitions. |
| 2026-11-12 | **[Rethinking Visual Reasoning in Reward Modeling](https://arxiv.org/abs/2611.17585)**<br><sub>Study / Diagnostic · Image · also External</sub> | Tests reward models on binding, relations and counting, and complements image preference data with reasoning examples paired across prompts. |
| 2026-11-12 | **[DesignTaste](https://arxiv.org/abs/2611.16442)**<br><sub>Benchmark · Image · also External</sub> | Evaluates generated visual designs against reference works for design briefs that leave appearance open, supplementing prompt-alignment scores. |
| 2026-11-09 | **[Direct Trajectory Optimization](https://arxiv.org/abs/2611.11821)**<br><sub>Method · Image · also External</sub> | Optimizes intermediate denoising trajectories at inference to satisfy reward functions without fine-tuning the generator. |
| 2026-11-08 | **[GenRM-Flow](https://arxiv.org/abs/2611.11421)**<br><sub>Method · Video</sub> | Derives a video preference score from relative flow-matching prediction errors to ground rewards in the generator's denoising process. |
| 2026-11-05 | **[FewStepRL](https://arxiv.org/abs/2611.08240)**<br><sub>Method · Image · also External</sub> | Adapts RL objectives to few-step policies that predict average velocity, enabling preference training with shorter rollouts. |
| 2026-11-05 | **[GARM / TABO](https://arxiv.org/abs/2611.07648)**<br><sub>Method · Image</sub> | Learns an attribute reward from generator-relevant contrasts and bounds optimization to limit degradation from maximizing it. |
| 2026-11-05 | **[ArtiVidRM](https://arxiv.org/abs/2611.07301)**<br><sub>Method · Video · also Internal</sub> | Uses explicitly identified video artifacts as evidence for a structured preference reward instead of relying on an opaque scalar alone. |
| 2026-11-04 | **[EmoReward](https://arxiv.org/abs/2611.06518)**<br><sub>Method · Video · also External</sub> | Adapts reward weighting based on evidence from earlier runs to align generated facial, motion and color cues with intended emotion. |
| 2026-11-04 | **[LeNO](https://arxiv.org/abs/2611.06255)**<br><sub>Method · Image · also External</sub> | Learns a seed correction from terminal rewards for frozen few-step generators instead of running repeated noise search at inference. |
| 2026-10-17 | **[Human Values in Image Generation](https://arxiv.org/abs/2611.31253)**<br><sub>Study / Diagnostic · Image</sub> | Studies how image generators instantiate human values and how those outputs can be evaluated. |
| 2026-10-12 | **[IsoVRBench / IsoVRM](https://arxiv.org/abs/2610.17234)**<br><sub>Benchmark + Evaluator + Dataset + Method · Video · also External/Internal</sub> | Creates controlled video pairs that isolate one changed property, exposing reward-model blind spots and providing synthetic data for reward and generator training. |
| 2026-10-08 | **[DiffusionART](https://arxiv.org/abs/2610.12572)**<br><sub>Method · Image / Video</sub><br>[Code](https://github.com/vanzll/DiffusionART) | Aggregates scored generations into a reward-guided update direction for online diffusion reinforcement learning. |
| 2026-10-01 | **[iADD](https://arxiv.org/abs/2610.01789)**<br><sub>Method · Image · also External</sub> | Studies diversity effects of timestep-restricted policy updates and uses incremental Feynman-Kac training to balance reward alignment and diversity. |
| 2026-09-03 | **[DM-Align](https://arxiv.org/abs/2609.04283)**<br><sub>Method · Video · also External</sub> | Combines distribution-matching distillation gradients with preference-guided gradients derived from paired or group-sampled video generations. |
| 2026-08-29 | **[GEARS](https://arxiv.org/abs/2608.29322)**<br><sub>Method · Video</sub><br>[Code](https://github.com/ATH-MaaS/Guided_Editing_for_Adaptive_Recycling_Search) | Diagnoses partially successful videos and recycles candidates with staged motion or appearance repair under a test-time budget. |
| 2026-07-30 | **[cIPO](https://arxiv.org/abs/2607.28058)**<br><sub>Method · Video · also Internal</sub><br>[Project](https://henglin-liu.github.io/cIPO_vis/) | Derives preferences from real-video reconstruction errors and concentrates updates on high-error temporal segments to reduce flicker and motion artifacts. |
| 2026-07-07 | **[D2PO](https://arxiv.org/abs/2607.06609)**<br><sub>Method · Image</sub> | Optimizes sampler timesteps and guidance weights through dynamic preferences rather than fixed teacher-regression targets. |
| 2026-07-04 | **[Reward Lightning](https://arxiv.org/abs/2607.03960)**<br><sub>Method + Evaluator · Video · also External/Internal</sub><br>[Project](https://reward-lightning.github.io/) | Shares latent representations between reward modeling and adversarial distillation to jointly optimize few-step generation and video preference alignment. |
| 2026-06-25 | **[Qwen-Image-2.0-RL](https://arxiv.org/abs/2606.27608)**<br><sub>Method · Image · also External/Internal</sub> | Uses task-specific rewards, GRPO and on-policy distillation to align image generation and editing while preserving identity. |
| 2026-06-10 | **[SG-PVR](https://arxiv.org/abs/2606.11838)**<br><sub>Evaluator + Method · Video · also External/Internal</sub> | Decomposes prompts into claims and grounds reward reasoning in persistent spatio-temporal scene graphs to evaluate and rerank compositional video alignment. |
| 2026-05-08 | **[Diffusion-APO](https://arxiv.org/abs/2605.07503)**<br><sub>Method · Video · also External</sub> | Aligns preference-training noise with inference trajectories and supports several online and offline video-alignment stages. |
| 2026-03-12 | **[DIAE](https://arxiv.org/abs/2603.11556)**<br><sub>Method + Dataset · Image · also External/Internal</sub> | Uses multimodal aesthetic guidance and weakly paired supervision to improve aesthetics while retaining image content. |
| 2026-02-05 | **[DeDPO](https://arxiv.org/abs/2602.06195)**<br><sub>Method · Image</sub> | Corrects systematic bias in synthetic preference labels to combine limited human feedback with inexpensive AI annotations. |
| 2025-10-19 | **[UniWorld-V2 / Edit-R1](https://arxiv.org/abs/2510.16888)**<br><sub>Method · Image · also External/Internal</sub><br>[Code](https://github.com/PKU-YuanGroup/UniWorld-V2) | Combines DiffusionNFT and multimodal-model feedback for post-training instruction editing, with filtering to reduce scoring noise. |
| 2025-10-14 | **[SRUM](https://arxiv.org/abs/2510.12784)**<br><sub>Method · Image · also External</sub> | Uses a unified model's understanding branch to provide global and object-local feedback for its image-generation branch. |
| 2025-09-19 | **[DiffusionNFT](https://arxiv.org/abs/2509.16117)**<br><sub>Method · Image · also External</sub> | Contrasts positively and negatively rewarded generations in a forward-process objective without requiring reverse-trajectory likelihoods. |
| 2025-05-12 | **[DanceGRPO](https://arxiv.org/abs/2505.07818)**<br><sub>Method · Image / Video · also External/Internal</sub> | Adapts group-relative policy optimization across diffusion and rectified-flow image and video generation tasks. |
| 2025-01-23 | **[VideoReward / VideoAlign](https://arxiv.org/abs/2501.13918)**<br><sub>Method + Evaluator + Dataset · Video · also External/Internal</sub><br>[Project](https://gongyeliu.github.io/videoalign) | Introduces multi-dimensional video preferences and reward modeling, with flow-based preference optimization and inference-time reward guidance. |

[Back to recent-literature navigation](#recent-literature)

#### Safety, erasure and capability retention

| First posted | Paper and resources | Consistency focus |
|:--|:--|:--|
| 2026-11-27 | **[Generative Video Anonymization](https://arxiv.org/abs/2611.37582)**<br><sub>Method + Benchmark · Video</sub> | Evaluates whole-body identity suppression alongside preservation of action and scene. |
| 2026-11-27 | **[ScopeBind](https://arxiv.org/abs/2611.37040)**<br><sub>Method · Image</sub> | Tests attribution of edited images to registered watermarked releases despite post-generation transformations. |
| 2026-11-26 | **[TraceDiffusion](https://arxiv.org/abs/2611.35844)**<br><sub>Method · Image</sub> | Studies traceability and identity leakage in synthetic image generation for data sharing. |
| 2026-11-26 | **[HARU](https://arxiv.org/abs/2611.35731)**<br><sub>Method · Video</sub> | Protects source images against unwanted text-driven image-to-video edits while distinguishing intended transformations. |
| 2026-11-26 | **[RotGuard](https://arxiv.org/abs/2611.35689)**<br><sub>Method · Image</sub> | Uses feature geometry to disrupt unauthorized identity reproduction in personalized diffusion. |
| 2026-11-26 | **[TIDIER](https://arxiv.org/abs/2611.35485)**<br><sub>Method · Image</sub> | Uses a structured safety margin to guide prompt repairs and diffusion-trajectory interventions for harmful compositions. |
| 2026-11-25 | **[POSE](https://arxiv.org/abs/2611.35210)**<br><sub>Study / Diagnostic · Image</sub> | Audits and mitigates differences in how occupations are depicted by gender in text-to-image outputs. |
| 2026-11-24 | **[BODYBENCH](https://arxiv.org/abs/2611.31774)**<br><sub>Method · Image</sub> | Evaluates protective edits intended to prevent nonconsensual nudification by generative inpainting systems. |
| 2026-11-23 | **[HOSE](https://arxiv.org/abs/2611.30592)**<br><sub>Method · Image</sub><br>[Code](https://github.com/sevenqiiu/HOSE) | Uses hierarchical orthogonal subspaces for diffusion concept erasure. |
| 2026-11-23 | **[BEND](https://arxiv.org/abs/2611.30532)**<br><sub>Method · Image</sub> | Uses spectral Bregman losses to remove multiple image examples from diffusion models. |
| 2026-11-23 | **[Concept Erasure SAE Audit](https://arxiv.org/abs/2611.30117)**<br><sub>Method · Image</sub> | Uses sparse autoencoder probes to examine concept traces that remain after diffusion-model erasure. |
| 2026-11-16 | **[Example-Based Spatial Guidance](https://arxiv.org/abs/2611.20623)**<br><sub>Method · Image · also External</sub> | Uses user-supplied concept exemplars to localize training-free suppression and reduce disruption to retained image content. |
| 2026-11-14 | **[Mem2Fair](https://arxiv.org/abs/2611.19215)**<br><sub>Method · Video · also External</sub> | Uses feedback from generated videos to steer the distribution of demographic attributes toward specified fairness targets. |
| 2026-11-11 | **[DGSR](https://arxiv.org/abs/2611.15149)**<br><sub>Method · Image / Video · also External</sub> | Reasons over evolving semantic interactions during sampling to suppress unsafe outcomes without indiscriminately removing contextually legitimate concepts. |
| 2026-11-06 | **[Least-Action Concept Erasure Audit](https://arxiv.org/abs/2611.10106)**<br><sub>Study / Diagnostic · Image</sub> | Measures residual concept accessibility to evaluate the robustness of diffusion concept erasure without treating prompt-level tests as exhaustive. |
| 2026-11-04 | **[Proxy-Based Racial Disparity Audit](https://arxiv.org/abs/2611.07132)**<br><sub>Evaluator · Image</sub> | Compares generated representation, skin-tone statistics and image similarity across groups and prompt conditions. |
| 2026-11-03 | **[VisionValueBench](https://arxiv.org/abs/2611.05578)**<br><sub>Benchmark · Image</sub><br>[Code](https://github.com/zucanlv/VisionValueBench) · [Project](https://zucanlv.github.io/VisionValueBench/) | Varies language and geographic cues to measure which cultural value orientations appear in images from otherwise neutral prompts. |
| 2026-10-12 | **[Not All Minorities Are Equal](https://arxiv.org/abs/2611.00059)**<br><sub>Evaluator · Image</sub> | Compares generated representation and image quality across attributes to assess how differential privacy affects fairness. |
| 2026-10-05 | **[Harmful-content moderation audit](https://arxiv.org/abs/2610.06503)**<br><sub>Evaluation study · Image</sub> | Audits harmful generation and moderation gaps across open image models, with human ratings and comparisons of standard versus community-tuned variants. |
| 2026-10-05 | **[In-generation safety RL](https://arxiv.org/abs/2610.05908)**<br><sub>Method · Image · also External</sub> | Detects emerging unsafe signals during denoising and uses reinforcement learning to steer generation while retaining perceptual quality and prompt fidelity. |
| 2026-10-01 | **[CALM](https://arxiv.org/abs/2610.02300)**<br><sub>Method + Evaluation study · Image · also External</sub> | Analyzes safety coverage versus benign selectivity and applies prompt-local counterfactual corrections instead of removing one global unsafe subspace. |
| 2026-10-01 | **[CEASE](https://arxiv.org/abs/2610.01989)**<br><sub>Method · Image</sub> | CEASE constrains closed-form edits using replacement-token invariance and past-update subspaces to limit interference and preserve unrelated generations during continual concept erasure. |
| 2026-09-30 | **[ShieldCLIP / ViSUv2](https://arxiv.org/abs/2609.39688)**<br><sub>Method + Dataset · Image · also External</sub><br>[Project](https://aimagelab.github.io/ShieldCLIP/) | Uses modality-specific safety labels to redirect unsafe embeddings while anchoring benign representations, including downstream diffusion-image evaluation. |
| 2026-09-23 | **[InGuard / RevGen](https://arxiv.org/abs/2609.27620)**<br><sub>Method + Benchmark · Image · also External</sub> | Combines embedding-level risk grading and steering with intermediate-latent detection; RevGen tests safety and disturbance to benign generations. |
| 2026-09-21 | **[IMPLICIT-Bench](https://arxiv.org/abs/2609.24228)**<br><sub>Benchmark · Image · also External</sub> | Contrasts neutral, stereotypical and counter-stereotypical prompt triplets to separate demographic defaults from explicit instruction following. |
| 2026-09-11 | **[GRACE](https://arxiv.org/abs/2609.12731)**<br><sub>Method · Image</sub> | Combines sensitive-subspace adapters, safe anchors and dynamic gating to reduce undesired concepts while limiting semantic drift. |
| 2026-08-22 | **[GuardPaint](https://arxiv.org/abs/2608.21869)**<br><sub>Method · Image · also External</sub> | Audits intermediate diffusion outputs and selectively inpaints unsafe regions, accepting repairs that improve safety while preserving fidelity and quality. |
| 2026-06-15 | **[REINS](https://arxiv.org/abs/2606.17257)**<br><sub>Method · Video · also External</sub> | Steers intermediate video-transformer hidden states along a learned safety direction to redirect harmful generations without changing model weights. |
| 2026-05-31 | **[SafeGen-Bench](https://arxiv.org/abs/2606.01481)**<br><sub>Benchmark · Video · also External/Internal</sub> | Tests unsafe behaviors that can emerge from jointly benign-looking image and text inputs in conditional video generation. |
| 2026-05-27 | **[OCE](https://arxiv.org/abs/2605.28902)**<br><sub>Method · Image</sub><br>[Code](https://github.com/HansSunY/OCE) | Uses multiplicative orthogonal parameter transformations to separate concept removal from broader generative-capability preservation. |
| 2026-05-03 | **[TrajShield](https://arxiv.org/abs/2605.01761)**<br><sub>Method · Video · also External/Internal</sub> | Uses trajectory-level risk analysis and targeted prompt rewriting to address unsafe intent and temporally emerging video risks. |
| 2026-04-22 | **[Target-based fairness prompting](https://arxiv.org/abs/2604.21036)**<br><sub>Method · Image · also External</sub> | Audits generated demographic representation against explicitly declared target distributions rather than assuming one universal fairness target. |
| 2026-04-06 | **[Erasure or Erosion?](https://arxiv.org/abs/2604.04575)**<br><sub>Evaluation study · Image · also External</sub> | Audits how concept unlearning affects attribute binding, spatial relations and counting rather than checking erasure success alone. |
| 2025-10-31 | **[S-GRACE](https://arxiv.org/abs/2510.27285)**<br><sub>Method · Image</sub><br>[Code](https://github.com/Qhong-522/S-GRACE) | Uses semantic guidance during adversarial erasure training to improve concept coverage while limiting collateral changes. |
| 2025-09-25 | **[DyME / ErasureBench-H](https://arxiv.org/abs/2509.21433)**<br><sub>Method + Benchmark · Image</sub> | Composes concept-specific erasure adapters with orthogonality constraints and evaluates interference on a hierarchical erasure benchmark. |

[Back to recent-literature navigation](#recent-literature)

#### Physics-aware generation

| First posted | Paper and resources | Consistency focus |
|:--|:--|:--|
| 2026-11-27 | **[Mundo](https://arxiv.org/abs/2611.37932)**<br><sub>Method · Video / 3D/4D · also External</sub><br>[Code](https://github.com/Luo-Yihang/Mundo) · [Project](https://mundo-world-model.github.io/) | Exposes object-level physical state and action controls for customizable visual world simulation. |
| 2026-11-27 | **[Particle Forcing](https://arxiv.org/abs/2611.37479)**<br><sub>Method · Video · also External</sub> | Uses spatiotemporal particle layouts to ground visibility and physically coherent video motion. |
| 2026-11-27 | **[Social Plans for Video Generation](https://arxiv.org/abs/2611.37376)**<br><sub>Method · Video · also External</sub> | Plans roles and reactions for prompt-conditioned video generation with socially coherent interactions. |
| 2026-11-27 | **[FantasyEvo](https://arxiv.org/abs/2611.37090)**<br><sub>Method · Video · also External</sub> | Evolves physics-oriented inference harnesses and compares them with fixed prompt-rewriting controls. |
| 2026-11-27 | **[FANE](https://arxiv.org/abs/2611.37049)**<br><sub>Method · Video · also External</sub> | Uses an explicit function-aligned interface to generate game videos consistent with state transition rules. |
| 2026-11-27 | **[Coupled Physical Reasoning and Generation](https://arxiv.org/abs/2611.36916)**<br><sub>Method · Video · also External</sub> | Couples reinforcement learning for physical reasoning and image-to-video generation. |
| 2026-11-26 | **[Apollo World](https://arxiv.org/abs/2611.36445)**<br><sub>Method · Video · also External</sub> | Generates driveable visual environments for interaction-conditioned autonomous-driving scenarios. |
| 2026-11-26 | **[MaLiang](https://arxiv.org/abs/2611.35782)**<br><sub>Method · Video · also External</sub><br>[Code](https://github.com/YeyingLab/MaLiang) · [Project](https://yeyinglab.github.io/MaLiang/) | Renders playable game videos from explicit simulator state to retain rule and interaction consistency. |
| 2026-11-25 | **[WorldInteract](https://arxiv.org/abs/2611.34730)**<br><sub>Method · Video · also External</sub> | Conditions streaming video on interactions involving multiple materials and evaluates the resulting dynamics. |
| 2026-11-25 | **[Dianjing](https://arxiv.org/abs/2611.34435)**<br><sub>Method · Video · also External</sub><br>[Project](https://xmz111.github.io/Dianjing/) | Adapts a video prior to condition on explicit robot actions and evaluates predicted consequences under fixed action inputs. |
| 2026-11-25 | **[RehearsalWorld](https://arxiv.org/abs/2611.34288)**<br><sub>Method · Video / 3D/4D · also External</sub> | Uses an explicit 3D representation to make robot world predictions physically consistent and editable. |
| 2026-11-24 | **[PhysMend](https://arxiv.org/abs/2611.32821)**<br><sub>Method · Video · also External</sub> | Refines executable plans with verification before generating videos that must obey physical constraints. |
| 2026-11-24 | **[Get the Next Moment Right](https://arxiv.org/abs/2611.32337)**<br><sub>Method · Video · also External</sub> | Plans short-term events before video generation to support physically plausible state changes. |
| 2026-11-24 | **[SPAR](https://arxiv.org/abs/2611.31958)**<br><sub>Method · Video · also External</sub><br>[Project](https://gavin-jy.github.io/spar-page/) | Derives self-referenced world-model rewards for physical alignment of generated videos. |
| 2026-11-23 | **[ReVAgent](https://arxiv.org/abs/2611.30163)**<br><sub>Method + Benchmark · Video · also External</sub> | Coordinates reasoning and generation agents for videos whose scenes must satisfy reasoning-dependent constraints. |
| 2026-11-21 | **[PSC-Gen](https://arxiv.org/abs/2611.28756)**<br><sub>Method · Video · also External</sub> | Plans and verifies physical keyframes, then steers video diffusion with the low-frequency dynamics of their interpolated sequence. |
| 2026-11-20 | **[PhysForce](https://arxiv.org/abs/2611.27164)**<br><sub>Method · Video · also External</sub> | Encodes spatially localized forces and applies supervised and reward-based training to improve video responses to force interventions. |
| 2026-11-18 | **[WorldRuler](https://arxiv.org/abs/2611.24869)**<br><sub>Method · Video</sub><br>[Project](https://alaya-lab.github.io/WorldRuler/) | Tracks game-rule dependencies and object states to render the effects of configured interactions, including changes outside the current view. |
| 2026-11-12 | **[K2V](https://arxiv.org/abs/2611.17324)**<br><sub>Method · Video · also External</sub> | Separates physical reasoning and keyframe generation from video synthesis to constrain physically plausible motion. |
| 2026-11-12 | **[PhysLoop](https://arxiv.org/abs/2611.16748)**<br><sub>Method · Video</sub> | Uses physics-aware judgments and targeted corrections to improve the physical dynamics of generated video. |
| 2026-11-10 | **[BirdDreams](https://arxiv.org/abs/2611.14815)**<br><sub>Method · Video</sub><br>[Project](https://research.nvidia.com/labs/sil/projects/birddreams/) | Jointly rolls out perspective and schematic bird's-eye-view video so visually predicted driving futures include an explicit scene layout. |
| 2026-11-09 | **[PhysOPSD](https://arxiv.org/abs/2611.12411)**<br><sub>Method · Video</sub> | Uses executable physical simulation as privileged supervision for on-policy distillation of video generation. |
| 2026-11-08 | **[SoftPAT3D](https://arxiv.org/abs/2611.11087)**<br><sub>Method · 3D · also Internal</sub> | Augments text-to-3D scenes with simulation-ready deformable objects and compatible contact with support geometry. |
| 2026-11-06 | **[MotionCore](https://arxiv.org/abs/2611.08904)**<br><sub>Method · Video</sub> | Converts predictions from a rigid-body latent dynamics model into spatial controls for video diffusion. |
| 2026-11-04 | **[ReactWorld](https://arxiv.org/abs/2611.06120)**<br><sub>Method · Video</sub><br>[Project](https://metaengine-world.github.io/ReactWorld/) | Predicts structured participant roles and local motion responses to improve how generated scenes react to robot actions. |
| 2026-11-03 | **[CounterSketch](https://arxiv.org/abs/2611.04244)**<br><sub>Method + Benchmark · Video · also External</sub> | Uses verified physical trajectories to guide sketch-to-video counterfactual edits and evaluates them on a dedicated benchmark. |
| 2026-11-01 | **[IMPACT](https://arxiv.org/abs/2611.01372)**<br><sub>Method · Video · also External</sub> | Guides image-to-video synthesis with trajectories and dense motion cues derived from calibrated flight and collision dynamics. |
| 2026-10-30 | **[Seeing the Unseen](https://arxiv.org/abs/2611.00293)**<br><sub>Method · Video</sub> | Guides video generation with visible and newly emerging motion derived from learned physical dynamics. |
| 2026-10-20 | **[World2HOSI](https://arxiv.org/abs/2610.27725)**<br><sub>Method · Video / 3D</sub><br>[Project](https://nintreesssss.github.io/World2HOSI) | Coordinates motion and scene experts through shared state to keep long-horizon human-object-scene interactions coherent. |
| 2026-10-08 | **[PAVG](https://arxiv.org/abs/2610.11791)**<br><sub>Method · Video</sub> | Uses phase-specific motion priors to keep coupled solid and gas dynamics plausible in generated video. |
| 2026-10-07 | **[RobotAPO / AgiBot-PhysPref](https://arxiv.org/abs/2610.09454)**<br><sub>Method + Dataset · Video · also External/Internal</sub> | Uses condition-matched physics preferences and adversarial denoising-space counterfactuals to penalize localized interaction failures in manipulation videos. |
| 2026-10-02 | **[FORCE](https://arxiv.org/abs/2611.00023)**<br><sub>Method · Video · also External</sub> | Edits inferred pairwise interaction variables in a video world model to test persistent, physically interpretable changes to rollouts. |
| 2026-10-01 | **[HiPhy / MultiPhyBench](https://arxiv.org/abs/2610.02197)**<br><sub>Method + Dataset + Benchmark · Video · also External/Internal</sub><br>[Project](https://hiphy-video.github.io/) | Combines principle-level temporal rewards with scene-level physical and semantic alignment; introduces multi-principle prompts and MultiPhyBench. |
| 2026-09-01 | **[Chain-of-events physical conditioning](https://arxiv.org/abs/2609.00656)**<br><sub>Method · Video · also External/Internal</sub> | Represents physical evolution as event chains and uses routed keyframe conditioning with physics-informed semantic guidance. |
| 2026-04-03 | **[MMPhysVideo](https://arxiv.org/abs/2604.02817)**<br><sub>Method · Video · also Internal</sub> | Jointly models appearance, geometry and trajectory cues, then distills learned physical priors into an efficient video generator. |
| 2026-03-19 | **[PhysVideo / PhysMV](https://arxiv.org/abs/2603.18639)**<br><sub>Method + Dataset · Video / 3D · also Internal</sub> | Uses physics-aware multi-view foreground generation and background synthesis to couple motion plausibility with cross-view geometry. |

[Back to recent-literature navigation](#recent-literature)

#### Physical and causal evaluation

| First posted | Paper and resources | Consistency focus |
|:--|:--|:--|
| 2026-11-27 | **[CodingVBench](https://arxiv.org/abs/2611.36927)**<br><sub>Benchmark + Evaluator · Video · also Internal</sub> | Audits whether existing video quality and action metrics hold across program-rendered and pixel-generated videos. |
| 2026-11-26 | **[VideoCoS](https://arxiv.org/abs/2611.35375)**<br><sub>Method + Benchmark · Video / 3D/4D · also Internal</sub><br>[Project](https://videocos.github.io/) | Tests executable state as shared evidence for video reasoning and generation through state-query and state-update tasks. |
| 2026-11-25 | **[Solve Vision with Code](https://arxiv.org/abs/2611.34813)**<br><sub>Study / Diagnostic · Video · also Internal</sub> | Uses the same deterministic VBVR-Pro output scorer to compare program-rendered solutions with published generated-video scores. |
| 2026-11-25 | **[Can Visual World Models See Force?](https://arxiv.org/abs/2611.34422)**<br><sub>Benchmark + Evaluator · Video · also Internal</sub> | Tests whether generated visual consequences reflect changes in force rather than only coarse motion. |
| 2026-11-25 | **[WorldPhy](https://arxiv.org/abs/2611.34130)**<br><sub>Benchmark + Evaluator · Video · also Internal</sub> | Benchmarks fine-grained physical plausibility of visual world-model predictions for robotics. |
| 2026-11-24 | **[NRG-Twins](https://arxiv.org/abs/2611.32431)**<br><sub>Benchmark + Evaluator · Video · also Internal</sub> | Introduces paired examples with pixel-level labels to evaluate rigidity violations in generated videos. |
| 2026-11-24 | **[RoboProbe](https://arxiv.org/abs/2611.32152)**<br><sub>Benchmark + Evaluator · Video · also Internal</sub> | Benchmarks robot world models on physical plausibility rather than appearance alone. |
| 2026-11-23 | **[Video Error Localisation Harnesses](https://arxiv.org/abs/2611.30673)**<br><sub>Study / Diagnostic · Video · also Internal</sub> | Studies how VLM evaluation harnesses locate failures inside generated videos. |
| 2026-11-23 | **[Batch-Dependent Diffusion Replay](https://arxiv.org/abs/2611.30545)**<br><sub>Study / Diagnostic · Image · also Internal</sub> | Measures image changes between solo and batched inference while holding per-image seed fixed, separating execution reproducibility from semantic seed effects. |
| 2026-11-23 | **[AxE Bench / WBench-plus](https://arxiv.org/abs/2611.30120)**<br><sub>Benchmark · Video · also External</sub> | Pairs agent and environment changes with original conditions to test whether generated videos preserve grounded physical events under novel combinations. |
| 2026-11-22 | **[DriveOddsBench](https://arxiv.org/abs/2611.29275)**<br><sub>Benchmark · Video</sub> | Uses rank calibration of measured driving outcomes to test whether sampled futures match real-world frequencies, rather than merely appearing plausible. |
| 2026-11-22 | **[PhyCoVE](https://arxiv.org/abs/2611.29184)**<br><sub>Benchmark · Video · also External</sub><br>[Code](https://github.com/Hammour-steak/PhyCoVE) | Tests localized physical edits against counterfactual references for rigid, elastic and fluid interactions. |
| 2026-11-19 | **[TailWorld](https://arxiv.org/abs/2611.26366)**<br><sub>Benchmark · Video</sub> | Holds initial states and rule frequencies apart to test whether video world models follow visually demonstrated physical rules or learned priors. |
| 2026-11-19 | **[Forced-Response Physics Probe](https://arxiv.org/abs/2611.25626)**<br><sub>Study / Diagnostic · Video</sub> | Compares video world model predictions with nonlinear forced-motion trajectories to distinguish learned dynamics from visually plausible imitation. |
| 2026-11-18 | **[HandWorldBench](https://arxiv.org/abs/2611.24731)**<br><sub>Benchmark · Video · also External/Internal</sub> | Evaluates hand-centric world models for fidelity, instruction following, appearance retention, temporal coherence and physical consistency. |
| 2026-11-18 | **[PhysResponse](https://arxiv.org/abs/2611.24419)**<br><sub>Benchmark · Video · also External</sub> | Varies physical parameters under controlled interventions to measure whether generated motion responds correctly to those changes. |
| 2026-11-16 | **[SciWorldBench](https://arxiv.org/abs/2611.20899)**<br><sub>Benchmark · Video</sub> | Pairs scientific experiments that differ by one condition to test whether generated videos render mutually exclusive expected outcomes. |
| 2026-11-15 | **[The Flip Test](https://arxiv.org/abs/2611.19822)**<br><sub>Benchmark · Video</sub><br>[Project](https://flip-test.github.io/) | Uses visual minimal pairs, matched controls and dense sweeps to test whether predicted videos change only when the physical future changes. |
| 2026-11-13 | **[Localized Violation of Expectation](https://arxiv.org/abs/2611.18979)**<br><sub>Evaluator · Video</sub> | Measures prediction-error differences within the spatial and temporal regions of physical violations rather than averaging over entire clips. |
| 2026-11-11 | **[Driving World Models Move the Camera, Not the Scene](https://arxiv.org/abs/2611.15260)**<br><sub>Evaluator · Video</sub><br>[Project](https://joefeng0571.github.io/retime-compose/) | Separates ego-camera effects from scene response when testing whether driving-video forecasts honor changes in speed commands. |
| 2026-11-10 | **[PhyRubric](https://arxiv.org/abs/2611.13576)**<br><sub>Method + Dataset + Benchmark · Video · also External</sub> | Scores physical and semantic requirements against timestamped evidence using caption-specific rubrics, evaluation videos and a trained judge. |
| 2026-11-01 | **[Physical Surprise Claims Audit](https://arxiv.org/abs/2611.01815)**<br><sub>Study / Diagnostic · Video</sub> | Tests whether apparent physical surprise in video world models can be separated from appearance changes and ordinary prediction difficulty. |
| 2026-10-30 | **[GeoFlip](https://arxiv.org/abs/2610.42002)**<br><sub>Benchmark + Dataset · Video · also External/Internal</sub> | Uses paired geometric interventions with verified reference events to test whether image-conditioned videos predict correct physical outcomes. |
| 2026-10-27 | **[ScIntBench](https://arxiv.org/abs/2610.37326)**<br><sub>Benchmark · 3D</sub><br>[Project](https://scintbench.github.io) | Tests generated scenes through interactions such as opening, picking and stacking, with metrics for success and resulting physical violations. |
| 2026-10-22 | **[PhysTrace / IntPhys2-Timing](https://arxiv.org/abs/2610.31429)**<br><sub>Evaluator + Dataset · Video · also Internal</sub><br>[Code](https://github.com/PhysTrace/PhysTrace) | Matches history-conditioned physical expectations to video windows to localize violations; adds timed annotations and probes diffusion or flow reconstruction trajectories. |
| 2026-10-19 | **[PVBench](https://arxiv.org/abs/2610.26711)**<br><sub>Benchmark + Evaluator · Video · also External/Internal</sub> | Measures generated-video physical plausibility using object-level geometry, kinematics and conservation-law diagnostics alongside semantic and temporal criteria. |
| 2026-10-13 | **[WorldOracle](https://arxiv.org/abs/2610.18826)**<br><sub>Benchmark + Evaluator · Video · also Internal</sub><br>[Code](https://github.com/WorldOracle-benchmark/WorldOracle/) · [Project](https://worldoracle-benchmark.github.io/) | Benchmarks fixed-action visual predictions against paired real robot executions and scores state and interaction fidelity. |
| 2026-10-06 | **[World Models’ Last Exam in Physics](https://arxiv.org/abs/2610.08791)**<br><sub>Benchmark + Evaluator · Video · also Internal</sub> | Pairs controlled image-conditioned video tasks with observability screening and task-specific physical measurements across six physical domains, without reference videos. |
| 2026-10-01 | **[PhysicsLENS](https://arxiv.org/abs/2610.01162)**<br><sub>Benchmark + Dataset · Video · also External/Internal</sub> | Holds the conditioning frame and task fixed while varying stated physical properties to separate plausible-looking motion from sensitivity to hidden physics. |
| 2026-09-29 | **[PhyProbe](https://arxiv.org/abs/2609.38377)**<br><sub>Evaluator · Video · also Internal</sub> | Calibrates a lightweight scorer over frozen spatio-temporal features using ranking, noisy scalar supervision and anchors for physical-violation evaluation. |
| 2026-06-25 | **[PhyEditBench](https://arxiv.org/abs/2606.26551)**<br><sub>Benchmark + Method · Image / Video · also External</sub><br>[Code](https://github.com/Previsior/PhyEditBench) | Uses real physical transitions and anti-physics cases to diagnose physical understanding in instruction-based image editing. |
| 2026-06-21 | **[Reference-free physical assessment](https://arxiv.org/abs/2606.22363)**<br><sub>Evaluator · Video · also Internal</sub> | Combines SLAM- and optical-flow-based measures to rank generated robotic videos and localize physical artifacts without reference videos. |
| 2026-05-11 | **[PhyGround / PhyJudge-9B](https://arxiv.org/abs/2605.10806)**<br><sub>Benchmark + Evaluator · Video · also Internal</sub><br>[Project](https://phyground.github.io/) | Grounds physical evaluation in observable law-specific questions, controlled human annotations and a specialized visual-language judge. |
| 2026-05-11 | **[WorldReasonBench / WorldRewardBench](https://arxiv.org/abs/2605.10434)**<br><sub>Benchmark + Evaluator · Video · also Internal/External</sub><br>[Code](https://github.com/UniX-AI-Lab/WorldReasonBench/) · [Project](https://unix-ai-lab.github.io/WorldReasonBench/) | Tests future-state evolution from initial conditions and actions with process-aware reasoning checks, plus expert preference pairs for world-reasoning rewards. |
| 2026-05-08 | **[AV-Phys Bench / AV-Phys Agent](https://arxiv.org/abs/2605.07061)**<br><sub>Benchmark + Evaluator · Video / Audio · also External/Internal</sub><br>[Code](https://github.com/ZijunCui02/AV-Phys) · [Project](https://zijuncui.com/AV-Phys/) | Tests visual, audio and cross-modal physical commonsense across steady scenes and transitions, combining rubric judgments with acoustic measurements. |
| 2026-03-20 | **[Physion-Eval](https://arxiv.org/abs/2603.19607)**<br><sub>Benchmark + Dataset · Video · also Internal</sub><br>[Project](https://huggingface.co/datasets/PhysionLabs/Physion-Eval) | Provides expert reasoning traces and temporally localized physical-glitch annotations for diagnosing generated-video realism failures. |
| 2025-09-26 | **[VideoScore2 / VideoFeedback2](https://arxiv.org/abs/2509.22799)**<br><sub>Evaluator + Dataset · Video · also External/Internal</sub><br>[Project](https://tiger-ai-lab.github.io/VideoScore2/) | Produces interpretable assessments of visual quality, text alignment and physical or commonsense consistency using human-annotated video feedback. |
| 2025-03-27 | **[VBench-2.0](https://arxiv.org/abs/2503.21755)**<br><sub>Benchmark · Video · also External/Internal</sub> | Extends video evaluation toward human fidelity, controllability, creativity, physics and commonsense rather than appearance alone. |

[Back to recent-literature navigation](#recent-literature)
<!-- END GENERATED RECENT PAPERS -->

---


---

<!-- BEGIN ADDITIONAL-200-2026-09-16 -->
<a id="additional-200-papers"></a>
## Additional literature · 200 papers

<p align="center">
  <a href="docs/additional-papers-200.md"><img src="https://img.shields.io/badge/Additional%20papers-200-7C3AED?style=flat-square" alt="200 additional papers"></a>
  <img src="https://img.shields.io/badge/External-79-4C78A8?style=flat-square" alt="79 external-consistency papers">
  <img src="https://img.shields.io/badge/Internal-64-59A14F?style=flat-square" alt="64 internal-consistency papers">
  <img src="https://img.shields.io/badge/Normative-57-E15759?style=flat-square" alt="57 normative-consistency papers">
</p>

A second literature pass adds **200 further papers** relevant to consistency in diffusion-based visual generation. This batch remains separate from the earlier 81-paper register so that provenance and counting stay explicit.

| Primary relation | Papers | Main coverage |
|:--|--:|:--|
| **External consistency** | **79** | Compositional prompting, structural control, image/video editing, visual text, virtual try-on, and editing evaluation |
| **Internal consistency** | **64** | Identity preservation, multi-view geometry, temporal coherence, multi-shot storytelling, and persistent scene memory |
| **Normative consistency** | **57** | Preference and reward learning, concept erasure and retention, safety, fairness, and physical plausibility |

**[Browse the complete 200-paper catalog →](docs/additional-papers-200.md)**

The catalog is split into smaller pages for faster GitHub rendering: [Part 1](docs/additional-papers-200/part-01.md) · [Part 2](docs/additional-papers-200/part-02.md) · [Part 3](docs/additional-papers-200/part-03.md) · [Part 4](docs/additional-papers-200/part-04.md) · [Part 5](docs/additional-papers-200/part-05.md) · [Part 6](docs/additional-papers-200/part-06.md) · [Part 7](docs/additional-papers-200/part-07.md) · [Part 8](docs/additional-papers-200/part-08.md).

> **Counting note.** The earlier dated register contains 81 papers and this second pass contains 200 papers. The historical resource collection below mixes papers, benchmarks, datasets, evaluators, and topic placeholders, so its resource count should not be added to 81 + 200 as a deduplicated publication total.

<!-- END ADDITIONAL-200-2026-09-16 -->

---

## Resource collection

The collection is designed as a **topic-oriented literature map**, not a flat bibliography. Resources are first grouped by their primary consistency relation and then divided into focused research themes. All lists are fully expanded to support browser search, direct linking, and rapid visual scanning.

| Consistency relation | Methods | Benchmarks & Evaluators | Datasets & Data | Total | Browse |
|---|---:|---:|---:|---:|---:|
| **External consistency** | 85 | 21 | 20 | **126** | [Open section](#external-consistency) |
| **Internal consistency** | 83 | 20 | 20 | **123** | [Open section](#internal-consistency) |
| **Normative consistency** | 58 | 30 | 20 | **108** | [Open section](#normative-consistency) |
| **Collection** | **226** | **71** | **60** | **357** | — |

### Entry format

Each resource is presented with a prominent title, compact venue/year metadata, and a separate one-line description:

- **Resource title** <sub>venue / year</sub>  
  The consistency issue, mechanism, or diagnostic role addressed by the resource.

> [!NOTE]
> Recent papers may temporarily be labeled **arXiv**, **project**, or **venue TBD** until stable proceedings metadata becomes available. Official paper repositories and project pages are preferred over unofficial reimplementations.

---

<a id="external-consistency"></a>
## 01 · External consistency

> **Agreement target —** Agreement with externally specified conditions.  
> **Scope —** Prompts, layouts, boxes, masks, depth maps, poses, reference images, editing instructions, and other user- or task-provided controls.

<p align="center">
  <a href="#external-methods"><img src="https://img.shields.io/badge/Methods-85-4c78a8?style=flat-square" alt="85 methods"></a>
  <a href="#external-benchmarks"><img src="https://img.shields.io/badge/Benchmarks%20%26%20Evaluators-21-4c78a8?style=flat-square" alt="21 benchmarks and evaluators"></a>
  <a href="#external-datasets"><img src="https://img.shields.io/badge/Datasets%20%26%20Data-20-4c78a8?style=flat-square" alt="20 datasets and data resources"></a>
  <img src="https://img.shields.io/badge/Total-126-4c78a8?style=flat-square" alt="126 total resources">
</p>

| Resource type | Description | Jump |
|---|---|---:|
| **Methods** | Architectures, objectives, inference procedures, and intervention mechanisms. | [Browse 85](#external-methods) |
| **Benchmarks & Evaluators** | Test suites, metrics, learned scorers, and evaluation protocols. | [Browse 21](#external-benchmarks) |
| **Datasets & Data Resources** | Training corpora, annotations, prompt sets, and diagnostic data. | [Browse 20](#external-datasets) |

<a id="external-methods"></a>
### Methods

<p><sub><b>85 resources</b> organized into 6 focused topics.</sub></p>

| Topic | Coverage |
|---|---:|
| [Prompt following & compositional generation](#external-methods-prompt-following-and-compositional-generation) | **20** |
| [Spatial grounding & structural control](#external-methods-spatial-grounding-and-structural-control) | **24** |
| [Guidance, inversion & image editing](#external-methods-guidance-inversion-and-image-editing) | **26** |
| [Typography & visual text](#external-methods-typography-and-visual-text) | **5** |
| [Virtual try-on & dressing](#external-methods-virtual-try-on-and-dressing) | **7** |
| [Posters & graphic design](#external-methods-posters-and-graphic-design) | **3** |

<a id="external-methods-prompt-following-and-compositional-generation"></a>
#### Prompt following & compositional generation <sup>20</sup>

<sub>Foundational text-conditioned models, semantic binding, prompt planning, and prompt refinement.</sub>

- **[GLIDE](https://arxiv.org/abs/2112.10741)** <sub>arXiv 2022</sub>  
  Early text-guided diffusion model supporting prompt-conditioned generation and editing.
- **[Imagen](https://arxiv.org/abs/2205.11487)** <sub>NeurIPS 2022 / arXiv</sub>  
  High-fidelity text-to-image diffusion model emphasizing language understanding.
- **[Latent Diffusion Models](https://arxiv.org/abs/2112.10752)** <sub>CVPR 2022</sub>  
  Latent-space diffusion backbone widely used for controllable generation and editing.
- **[Composable Diffusion Models](https://arxiv.org/abs/2206.01714)** <sub>ECCV 2022</sub>  
  Combines multiple diffusion score functions for compositional generation.
- **[Structured Diffusion Guidance](https://arxiv.org/abs/2212.05032)** <sub>arXiv 2022</sub>  
  Uses structured guidance signals to improve prompt-object alignment. (same work as StructureDiffusion)
- **[StructureDiffusion](https://arxiv.org/abs/2212.05032)** <sub>arXiv 2022</sub>  
  Parses prompts into structured representations to improve compositional text-to-image generation.
- **[Attend-and-Excite](https://github.com/yuval-alaluf/Attend-and-Excite)** <sub>SIGGRAPH 2023</sub>  
  Manipulates cross-attention maps to reduce missing objects and improve prompt coverage [Paper](https://arxiv.org/abs/2301.13826)
- **[BoxDiff](https://github.com/showlab/BoxDiff)** <sub>ICCV 2023</sub>  
  Training-free box-constrained generation for spatially grounded text-to-image synthesis [Paper](https://arxiv.org/abs/2304.14361)
- **[Composer](https://github.com/damo-vilab/composer)** <sub>ICML 2023</sub>  
  Composes heterogeneous visual conditions for controllable image synthesis [Paper](https://arxiv.org/abs/2302.09778)
- **[MultiDiffusion](https://multidiffusion.github.io/)** <sub>ICML 2023</sub>  
  Fuses multiple diffusion paths to satisfy spatial and regional generation constraints.
- **[LLM-grounded Diffusion](https://llm-grounded-diffusion.github.io/)** <sub>ICLR 2024</sub>  
  Uses LLM planning to turn complex prompts into layout-grounded generation constraints.
- **[SynGen](https://arxiv.org/abs/2308.07037)** <sub>ICCV 2023</sub>  
  Uses syntactic guidance to improve compositional text-to-image generation.
- **[RPG: Recaption, Plan, and Generate](https://github.com/YangLing0818/RPG-DiffusionMaster)** <sub>arXiv 2024</sub>  
  Uses MLLM-based recaptioning and planning for complex prompt following [Paper](https://arxiv.org/abs/2312.03701)
- **[CONFORM](https://arxiv.org/abs/2309.14773)** <sub>arXiv / venue TBD</sub>  
  Improves object-attribute alignment through contrastive or correspondence-driven prompt grounding.
- **[Divide-and-Bind](https://arxiv.org/abs/2308.06769)** <sub>arXiv / venue TBD</sub>  
  Decomposes complex prompts and binds objects to attributes or relations.
- **[Linguistic Binding in Diffusion](https://arxiv.org/abs/2308.06769)** <sub>arXiv / venue TBD</sub>  
  Studies or improves language-binding failures in text-to-image diffusion.
- **[Promptist](https://arxiv.org/abs/2212.09611)** <sub>arXiv 2022</sub>  
  Optimizes prompts to improve text-to-image generation quality and alignment.
- **[BeautifulPrompt](https://arxiv.org/abs/2312.07358)** <sub>AAAI 2024 / arXiv</sub>  
  Refines user prompts for stronger image generation quality and faithfulness.
- **[Prompt Expansion for Text-to-Image](https://arxiv.org/search/?query=prompt+expansion+text+to+image+diffusion&searchtype=all)** <sub>topic / resource</sub>  
  Expands underspecified prompts to reduce ambiguity in generation.
- **[Prompt Decomposition for T2I](https://arxiv.org/search/?query=prompt+decomposition+text-to-image+evaluation&searchtype=all)** <sub>topic / resource</sub>  
  Decomposes prompts into atomic semantic constraints for evaluation or guidance.

<p align="right"><a href="#external-methods">Back to methods ↑</a></p>

---

<a id="external-methods-spatial-grounding-and-structural-control"></a>
#### Spatial grounding & structural control <sup>24</sup>

<sub>Boxes, layouts, adapters, scene graphs, masks, poses, and other explicit control interfaces.</sub>

- **[ControlNet](https://github.com/lllyasviel/ControlNet)** <sub>ICCV 2023</sub>  
  Adds trainable side branches for depth, edge, pose, segmentation, and other controls [Paper](https://arxiv.org/abs/2302.05543)
- **[GLIGEN](https://github.com/gligen/GLIGEN)** <sub>CVPR 2023</sub>  
  Grounds generation with boxes and phrase-level grounding tokens [Paper](https://arxiv.org/abs/2301.07093)
- **[T2I-Adapter](https://github.com/TencentARC/T2I-Adapter)** <sub>AAAI 2024</sub>  
  Uses lightweight adapters for structural conditions such as sketch, depth, and pose [Paper](https://arxiv.org/abs/2302.08453)
- **[IP-Adapter](https://github.com/tencent-ailab/IP-Adapter)** <sub>arXiv 2023</sub>  
  Adds image-prompt conditioning while preserving text compatibility [Paper](https://arxiv.org/abs/2308.06721)
- **[AnyDoor](https://github.com/ali-vilab/AnyDoor)** <sub>CVPR 2024</sub>  
  Performs zero-shot object-level customization and insertion [Paper](https://arxiv.org/abs/2307.09481)
- **[FreeDoM](https://github.com/vvictoryuki/FreeDoM)** <sub>ICCV 2023</sub>  
  Applies training-free energy guidance for conditional diffusion tasks [Paper](https://arxiv.org/abs/2303.09833)
- **[HumanSD](https://github.com/IDEA-Research/HumanSD)** <sub>ICCV 2023</sub>  
  Generates human images under native skeleton guidance [Paper](https://arxiv.org/abs/2304.04269)
- **[UniControl](https://arxiv.org/abs/2305.11147)** <sub>NeurIPS 2023 / arXiv</sub>  
  Provides a unified framework for multiple controllable generation signals.
- **[Uni-ControlNet](https://arxiv.org/abs/2305.16322)** <sub>arXiv 2023</sub>  
  Unifies multi-condition ControlNet-style conditioning.
- **[Ctrl-Adapter](https://openreview.net/forum?id=ny8T8OuNHe)** <sub>ICLR 2025</sub>  
  Uses efficient adapters for diverse spatial and structural controls.
- **[UniCon](https://openreview.net/forum?id=8jb0e1gLyd)** <sub>ICLR 2025</sub>  
  Designs unidirectional information flow for stronger large-scale condition control.
- **[InstanceDiffusion](https://people.eecs.berkeley.edu/~xdwang/projects/instancediffusion/)** <sub>CVPR 2024</sub>  
  Supports instance-level control over object placement and attributes.
- **[ControlNet++](https://arxiv.org/abs/2312.04462)** <sub>arXiv / venue TBD</sub>  
  Improves ControlNet-style conditioning quality and efficiency.
- **[ControlNet-XS](https://arxiv.org/abs/2312.05773)** <sub>arXiv / venue TBD</sub>  
  Compresses controllable generation modules for efficient deployment.
- **[ControlLoRA](https://arxiv.org/abs/2402.06551)** <sub>arXiv / venue TBD</sub>  
  Uses LoRA-style lightweight control adaptation.
- **[SparseCtrl](https://arxiv.org/abs/2311.16933)** <sub>arXiv / venue TBD</sub>  
  Controls image/video generation from sparse visual conditions.
- **[SemanticControl](https://arxiv.org/search/?query=SemanticControl+diffusion&searchtype=all)** <sub>arXiv / venue TBD</sub>  
  Handles loose or weakly aligned semantic controls.
- **[LayoutDiffusion](https://arxiv.org/abs/2303.08271)** <sub>CVPR 2023 / arXiv</sub>  
  Conditions diffusion generation on layout annotations.
- **[LayoutDM](https://arxiv.org/abs/2303.17189)** <sub>CVPR 2023 / arXiv</sub>  
  Models layout-to-image synthesis through diffusion.
- **[SceneComposer](https://arxiv.org/abs/2312.08914)** <sub>arXiv / venue TBD</sub>  
  Composes scene-level controls for complex generation.
- **[Scene Graph Diffusion](https://arxiv.org/abs/2305.05298)** <sub>arXiv / venue TBD</sub>  
  Uses scene graphs for relation-aware image synthesis.
- **[DetDiffusion](https://arxiv.org/abs/2308.06355)** <sub>arXiv / venue TBD</sub>  
  Integrates detection-like constraints into image generation.
- **[Grounded Diffusion](https://arxiv.org/search/?query=grounded+diffusion+text+to+image&searchtype=all)** <sub>topic / resource</sub>  
  General family of grounding-based diffusion methods.
- **[SAM-guided Diffusion Editing](https://arxiv.org/search/?query=SAM+guided+diffusion+editing&searchtype=all)** <sub>topic / resource</sub>  
  Uses segmentation masks to localize editing constraints.

<p align="right"><a href="#external-methods">Back to methods ↑</a></p>

---

<a id="external-methods-guidance-inversion-and-image-editing"></a>
#### Guidance, inversion & image editing <sup>26</sup>

<sub>Sampling-time guidance, inversion, instruction editing, drag editing, and localized inpainting.</sub>

- **[Diffusion Posterior Sampling](https://arxiv.org/abs/2209.14687)** <sub>ICLR 2023</sub>  
  Uses measurement likelihoods to guide inverse-problem diffusion.
- **[Universal Guidance for Diffusion Models](https://arxiv.org/abs/2302.07121)** <sub>ICML 2023 Workshop</sub>  
  Applies generic guidance losses during sampling.
- **[Classifier Guidance](https://arxiv.org/abs/2105.05233)** <sub>NeurIPS 2021</sub>  
  Uses classifier gradients to steer diffusion samples.
- **[Classifier-Free Guidance](https://arxiv.org/abs/2207.12598)** <sub>NeurIPS 2021 workshop / arXiv</sub>  
  Steers conditional generation without an external classifier.
- **[SDEdit](https://arxiv.org/abs/2108.01073)** <sub>ICLR 2022</sub>  
  Edits images by adding noise and denoising under new guidance.
- **[Prompt-to-Prompt](https://github.com/google/prompt-to-prompt)** <sub>ICLR 2023</sub>  
  Controls cross-attention to edit prompts while preserving layout/content [Paper](https://arxiv.org/abs/2208.01626)
- **[Null-Text Inversion](https://null-text-inversion.github.io/)** <sub>CVPR 2023</sub>  
  Inverts real images for more faithful prompt-based editing.
- **[DiffEdit](https://github.com/Xiang-cd/DiffEdit-stable-diffusion)** <sub>ICLR 2023</sub>  
  Computes semantic edit masks from prompt differences [Paper](https://arxiv.org/abs/2210.11427)
- **[InstructPix2Pix](https://github.com/timothybrooks/instruct-pix2pix)** <sub>CVPR 2023</sub>  
  Trains a diffusion editor to follow natural-language instructions [Paper](https://arxiv.org/abs/2211.09800)
- **[InstructDiffusion](https://github.com/cientgu/InstructDiffusion)** <sub>CVPR 2024</sub>  
  Unifies several visual instruction tasks in diffusion models [Paper](https://arxiv.org/abs/2309.12498)
- **[Imagic](https://imagic-editing.github.io/)** <sub>CVPR 2023</sub>  
  Edits real images by optimizing text embeddings and model weights.
- **[Paint-by-Example](https://github.com/Fantasy-Studio/Paint-by-Example)** <sub>CVPR 2023</sub>  
  Uses exemplar images to guide localized editing [Paper](https://arxiv.org/abs/2211.13227)
- **[Plug-and-Play Diffusion Features](https://pnp-diffusion.github.io/)** <sub>CVPR 2023</sub>  
  Injects diffusion features to preserve structure during editing.
- **[Pix2Pix-Zero](https://pix2pixzero.github.io/)** <sub>ICCV 2023</sub>  
  Performs zero-shot image-to-image translation through cross-attention guidance.
- **[MasaCtrl](https://github.com/TencentARC/MasaCtrl)** <sub>ICCV 2023</sub>  
  Uses mutual self-attention to preserve structure across synthesis/editing [Paper](https://arxiv.org/abs/2304.08465)
- **[LEDITS++](https://arxiv.org/abs/2311.16711)** <sub>arXiv 2023</sub>  
  Performs lightweight semantic editing and concept erasure.
- **[DragonDiffusion](https://github.com/MC-E/DragonDiffusion)** <sub>ICLR 2024 / arXiv</sub>  
  Supports object moving, resizing, and fine-grained interactive editing [Paper](https://arxiv.org/abs/2307.02421)
- **[DragDiffusion](https://github.com/Yujun-Shi/DragDiffusion)** <sub>CVPR 2024</sub>  
  Enables point-based drag editing with diffusion priors [Paper](https://arxiv.org/abs/2306.14435)
- **[FreeDrag](https://arxiv.org/abs/2307.08376)** <sub>CVPR 2024 / arXiv</sub>  
  Improves drag editing without model finetuning.
- **[DiffEditor](https://arxiv.org/abs/2312.08668)** <sub>arXiv / venue TBD</sub>  
  Provides an editing pipeline for localized diffusion modifications.
- **[SEGA](https://arxiv.org/abs/2301.12247)** <sub>arXiv 2023</sub>  
  Steers semantic directions during diffusion sampling.
- **[Emu Edit](https://arxiv.org/abs/2311.10089)** <sub>CVPR 2024 / arXiv</sub>  
  Uses instruction data for high-quality image editing.
- **[SmartEdit](https://arxiv.org/abs/2312.06739)** <sub>CVPR 2024 / arXiv</sub>  
  Combines MLLMs and diffusion for instruction-based editing.
- **[BrushNet](https://arxiv.org/abs/2403.06976)** <sub>ECCV 2024 / arXiv</sub>  
  Adds a dedicated inpainting branch for masked image editing.
- **[PowerPaint](https://arxiv.org/abs/2312.00028)** <sub>ECCV 2024 / arXiv</sub>  
  Supports versatile object removal, insertion, and inpainting.
- **[Inpaint Anything](https://arxiv.org/abs/2304.06790)** <sub>arXiv 2023</sub>  
  Combines segmentation and diffusion inpainting.

<p align="right"><a href="#external-methods">Back to methods ↑</a></p>

---

<a id="external-methods-typography-and-visual-text"></a>
#### Typography & visual text <sup>5</sup>

<sub>Text rendering, multilingual typography, glyph conditioning, and text-aware editing.</sub>

- **[TextDiffuser](https://arxiv.org/abs/2305.10855)** <sub>NeurIPS 2023</sub>  
  Improves text rendering inside generated images.
- **[TextDiffuser-2](https://arxiv.org/abs/2311.16465)** <sub>arXiv 2023</sub>  
  Improves multilingual and layout-aware text rendering.
- **[AnyText](https://arxiv.org/abs/2311.03054)** <sub>ICLR 2024</sub>  
  Generates and edits multilingual text in images.
- **[GlyphDraw](https://arxiv.org/abs/2303.17870)** <sub>NeurIPS 2023 / arXiv</sub>  
  Uses glyph-level information for visual text generation.
- **[GlyphControl](https://arxiv.org/abs/2306.02586)** <sub>arXiv / venue TBD</sub>  
  Adds explicit glyph constraints for controllable typography.

<p align="right"><a href="#external-methods">Back to methods ↑</a></p>

---

<a id="external-methods-virtual-try-on-and-dressing"></a>
#### Virtual try-on & dressing <sup>7</sup>

<sub>Garment preservation, person–garment alignment, and generalized dressing constraints.</sub>

- **[TryOnDiffusion](https://arxiv.org/abs/2306.08276)** <sub>CVPR 2023</sub>  
  Uses diffusion for virtual try-on with garment-person consistency.
- **[StableVITON](https://github.com/rlawjdghek/StableVITON)** <sub>CVPR 2024</sub>  
  Adapts stable diffusion to virtual try-on [Paper](https://arxiv.org/abs/2312.01725)
- **[IDM-VTON](https://github.com/yisol/IDM-VTON)** <sub>ECCV 2024</sub>  
  Improves image-based virtual try-on with diffusion [Paper](https://arxiv.org/abs/2403.05142)
- **[CatVTON](https://github.com/Zheng-Chong/CatVTON)** <sub>arXiv 2024</sub>  
  Provides a lightweight virtual try-on framework [Paper](https://arxiv.org/abs/2407.15886)
- **[OOTDiffusion](https://github.com/levihsu/OOTDiffusion)** <sub>arXiv 2024</sub>  
  Generates outfits and try-on images under reference constraints [Paper](https://arxiv.org/abs/2403.01746)
- **[LaDI-VTON](https://arxiv.org/abs/2305.13501)** <sub>ACM MM 2023 / arXiv</sub>  
  Uses latent diffusion for virtual try-on.
- **[AnyDressing](https://arxiv.org/abs/2412.04146)** <sub>arXiv / venue TBD</sub>  
  Handles generalized dressing and garment transfer constraints.

<p align="right"><a href="#external-methods">Back to methods ↑</a></p>

---

<a id="external-methods-posters-and-graphic-design"></a>
#### Posters & graphic design <sup>3</sup>

<sub>Layout-aware poster generation and structured graphic composition.</sub>

- **[PosterCraft](https://arxiv.org/abs/2403.05537)** <sub>arXiv / venue TBD</sub>  
  Studies layout- and text-aware poster generation.
- **[CreatiPoster](https://arxiv.org/abs/2506.10890)** <sub>arXiv / venue TBD</sub>  
  Generates visually structured poster layouts.
- **[PosterMaker](https://arxiv.org/abs/2504.06632)** <sub>arXiv / venue TBD</sub>  
  Uses diffusion for controllable poster design.

<p align="right"><a href="#external-methods">Back to methods ↑</a></p>


<a id="external-benchmarks"></a>
### Benchmarks & Evaluators

<p><sub><b>21 resources</b> organized into 4 focused topics.</sub></p>

| Topic | Coverage |
|---|---:|
| [General prompt fidelity & composition](#external-benchmarks-general-prompt-fidelity-and-composition) | **11** |
| [Editing & learned-concept evaluation](#external-benchmarks-editing-and-learned-concept-evaluation) | **3** |
| [Fine-grained semantic diagnostics](#external-benchmarks-fine-grained-semantic-diagnostics) | **5** |
| [Domain-specific control evaluation](#external-benchmarks-domain-specific-control-evaluation) | **2** |

<a id="external-benchmarks-general-prompt-fidelity-and-composition"></a>
#### General prompt fidelity & composition <sup>11</sup>

<sub>Broad prompt-following, semantic alignment, and compositional evaluation protocols.</sub>

- **[TIFA](https://arxiv.org/abs/2303.11897)** <sub>ICCV 2023</sub>  
  Evaluates prompt faithfulness using generated question-answer pairs.
- **[GenEval](https://arxiv.org/abs/2310.11513)** <sub>NeurIPS 2023 workshop / arXiv</sub>  
  Tests object presence, counting, colors, positions, and attribute binding.
- **[T2I-CompBench](https://arxiv.org/abs/2307.06350)** <sub>NeurIPS 2023</sub>  
  Measures compositional alignment across attributes, relations, and complex prompts.
- **[GenEval2](https://github.com/facebookresearch/GenEval2)** <sub>arXiv / venue TBD</sub>  
  Extends prompt-following evaluation with harder and less saturated cases.
- **[HRS-Bench](https://github.com/eslambakr/HRS_benchmark)** <sub>ICCV 2023</sub>  
  Provides holistic evaluation of T2I capabilities, robustness, fairness, and bias. [Paper](https://doi.org/10.1109/ICCV51070.2023.01834)
- **[DPG-Bench](https://arxiv.org/abs/2403.05135)** <sub>arXiv 2024</sub>  
  Uses dense prompts to evaluate semantic and relation following.
- **[GenAI-Bench / VQAScore](https://github.com/linzhiqiu/t2v_metrics)** <sub>ECCV 2024</sub>  
  Evaluates text-to-visual generation through VQA-style image/video scoring.
- **[DrawBench](https://arxiv.org/abs/2205.11487)** <sub>Imagen / NeurIPS 2022 resource</sub>  
  Human-evaluation prompt suite for text-to-image generation.
- **[PartiPrompts](https://arxiv.org/abs/2206.10789)** <sub>arXiv 2022</sub>  
  Large prompt set for evaluating compositional and high-level prompt following.
- **[DSG: Davidsonian Scene Graph evaluation](https://arxiv.org/abs/2310.01257)** <sub>arXiv / venue TBD</sub>  
  Converts prompts to scene-graph-like checks for semantic consistency.
- **[VIEScore](https://arxiv.org/abs/2310.01257)** <sub>arXiv / venue TBD</sub>  
  Uses vision-language evaluators for image-text alignment.

<p align="right"><a href="#external-benchmarks">Back to benchmarks & evaluators ↑</a></p>

---

<a id="external-benchmarks-editing-and-learned-concept-evaluation"></a>
#### Editing & learned-concept evaluation <sup>3</sup>

<sub>Evaluation of edit preservation, instruction compliance, and reusable concept learning.</sub>

- **[EditBench](https://arxiv.org/abs/2211.09494)** <sub>CVPR 2023</sub>  
  Benchmarks text-guided image inpainting and edit preservation.
- **[ConceptBed](https://github.com/ConceptBed/evaluations)** <sub>arXiv / venue TBD</sub>  
  Evaluates concept learning and reusable concept binding.
- **[JLD](https://arxiv.org/abs/2610.05967)** <sub>arXiv 2026 · preprint</sub>  
  Full-reference perceptual distance using Jacobian-lens projections of frozen DINOv2 features; supports reference-fidelity and reconstruction diagnostics. Requires spatially aligned references and does not independently measure prompt adherence, identity persistence, or narrative coherence. The paper also reports JLD-video with VideoMAE spatiotemporal features. [Code](https://github.com/shreshthsaini/jld)

<p align="right"><a href="#external-benchmarks">Back to benchmarks & evaluators ↑</a></p>

---

<a id="external-benchmarks-fine-grained-semantic-diagnostics"></a>
#### Fine-grained semantic diagnostics <sup>5</sup>

<sub>Targeted tests for counting, spatial relations, attribute binding, relations, and typography.</sub>

- **[CountBench](https://arxiv.org/search/?query=counting+benchmark+text+to+image&searchtype=all)** <sub>resource / venue TBD</sub>  
  Tests numerical object-counting consistency in generated images.
- **[SpatialBench](https://arxiv.org/search/?query=spatial+relation+benchmark+text+to+image&searchtype=all)** <sub>resource / venue TBD</sub>  
  Tests spatial relation following.
- **[ObjectAttributeBench](https://arxiv.org/search/?query=object+attribute+benchmark+text+to+image&searchtype=all)** <sub>resource / venue TBD</sub>  
  Tests object-attribute binding.
- **[RelationBench](https://arxiv.org/search/?query=relation+benchmark+text+to+image+diffusion&searchtype=all)** <sub>resource / venue TBD</sub>  
  Tests relational semantics in text-to-image generation.
- **[TypographyBench](https://arxiv.org/search/?query=text+rendering+benchmark+diffusion&searchtype=all)** <sub>resource / venue TBD</sub>  
  Evaluates rendered text accuracy in generated images.

<p align="right"><a href="#external-benchmarks">Back to benchmarks & evaluators ↑</a></p>

---

<a id="external-benchmarks-domain-specific-control-evaluation"></a>
#### Domain-specific control evaluation <sup>2</sup>

<sub>Specialized protocols for virtual try-on and pose-conditioned generation.</sub>

- **[VTON evaluation suites](https://arxiv.org/search/?query=virtual+try-on+benchmark+diffusion&searchtype=all)** <sub>resource</sub>  
  Evaluate garment preservation and person-garment alignment.
- **[Human pose generation evaluation](https://arxiv.org/search/?query=human+pose+conditioned+diffusion+benchmark&searchtype=all)** <sub>resource</sub>  
  Evaluates pose-conditioned human generation.

<p align="right"><a href="#external-benchmarks">Back to benchmarks & evaluators ↑</a></p>


<a id="external-datasets"></a>
### Datasets & Data Resources

<p><sub><b>20 resources</b> organized into 5 focused topics.</sub></p>

| Topic | Coverage |
|---|---:|
| [Instruction-guided editing](#external-datasets-instruction-guided-editing) | **2** |
| [Captioning, grounding & compositional reasoning](#external-datasets-captioning-grounding-and-compositional-reasoning) | **7** |
| [Web-scale image–text pretraining](#external-datasets-web-scale-image-text-pretraining) | **4** |
| [Segmentation & object-level control](#external-datasets-segmentation-and-object-level-control) | **2** |
| [Fashion, pose & typography](#external-datasets-fashion-pose-and-typography) | **5** |

<a id="external-datasets-instruction-guided-editing"></a>
#### Instruction-guided editing <sup>2</sup>

<sub>Data for natural-language image editing and multi-turn edit supervision.</sub>

- **[MagicBrush](https://github.com/OSU-NLP-Group/MagicBrush)** <sub>NeurIPS 2023 Datasets and Benchmarks</sub>  
  Instruction-guided image editing dataset with multi-turn annotations.
- **[InstructPix2Pix dataset](https://github.com/timothybrooks/instruct-pix2pix)** <sub>CVPR 2023 resource</sub>  
  Synthetic instruction-edit pairs for image editing [Paper](https://arxiv.org/abs/2211.09800)

<p align="right"><a href="#external-datasets">Back to datasets & data resources ↑</a></p>

---

<a id="external-datasets-captioning-grounding-and-compositional-reasoning"></a>
#### Captioning, grounding & compositional reasoning <sup>7</sup>

<sub>Caption, region, relation, referring-expression, VQA, and synthetic reasoning annotations.</sub>

- **[COCO Captions](https://cocodataset.org/)** <sub>ECCV 2014 / dataset</sub>  
  Common image-caption source for prompt grounding.
- **[Visual Genome](https://homes.cs.washington.edu/~ranjay/visualgenome/)** <sub>IJCV 2017 / dataset</sub>  
  Dense object, attribute, and relation annotations.
- **[OpenImages](https://storage.googleapis.com/openimages/web/index.html)** <sub>dataset</sub>  
  Large-scale object and visual relationship annotations.
- **[ADE20K](https://groups.csail.mit.edu/vision/datasets/ADE20K/)** <sub>CVPR 2017 / dataset</sub>  
  Scene parsing annotations for structural control.
- **[RefCOCO](https://arxiv.org/abs/2406.16866)** <sub>dataset</sub>  
  Referring-expression grounding resource.
- **[GQA](https://cs.stanford.edu/people/dorarad/gqa/)** <sub>CVPR 2019 / dataset</sub>  
  Visual-question-answering resource for compositional reasoning.
- **[CLEVR](https://cs.stanford.edu/people/jcjohns/clevr/)** <sub>CVPR 2017 / dataset</sub>  
  Synthetic compositional reasoning dataset.

<p align="right"><a href="#external-datasets">Back to datasets & data resources ↑</a></p>

---

<a id="external-datasets-web-scale-image-text-pretraining"></a>
#### Web-scale image–text pretraining <sup>4</sup>

<sub>Large image–text corpora and aesthetic-filtered pretraining resources.</sub>

- **[LAION-5B](https://laion.ai/blog/laion-5b/)** <sub>NeurIPS 2022 Datasets and Benchmarks</sub>  
  Web-scale image-text pretraining data.
- **[LAION-Aesthetics](https://laion.ai/blog/laion-aesthetics/)** <sub>dataset resource</sub>  
  Aesthetic-filtered image-text data.
- **[CC3M](https://ai.google.com/research/ConceptualCaptions/)** <sub>ACL 2018 / dataset</sub>  
  Web image-caption data for vision-language pretraining.
- **[CC12M](https://github.com/google-research-datasets/conceptual-12m)** <sub>CVPR 2021 / dataset</sub>  
  Larger conceptual-caption dataset.

<p align="right"><a href="#external-datasets">Back to datasets & data resources ↑</a></p>

---

<a id="external-datasets-segmentation-and-object-level-control"></a>
#### Segmentation & object-level control <sup>2</sup>

<sub>Mask, instance, and long-tail object annotations for localized control.</sub>

- **[SA-1B](https://segment-anything.com/dataset/index.html)** <sub>ICCV 2023 / dataset</sub>  
  Large-scale segmentation masks for editing and control.
- **[LVIS](https://www.lvisdataset.org/)** <sub>CVPR 2019 / dataset</sub>  
  Long-tail instance annotations for object-level diagnostics.

<p align="right"><a href="#external-datasets">Back to datasets & data resources ↑</a></p>

---

<a id="external-datasets-fashion-pose-and-typography"></a>
#### Fashion, pose & typography <sup>5</sup>

<sub>Domain-specific supervision for dressing, human pose, and visual text generation.</sub>

- **[DeepFashion](http://mmlab.ie.cuhk.edu.hk/projects/DeepFashion.html)** <sub>CVPR 2016 / dataset</sub>  
  Fashion data for virtual try-on and garment consistency.
- **[VITON-HD](https://github.com/shadow2496/VITON-HD)** <sub>CVPR 2021 workshop / dataset</sub>  
  High-resolution virtual try-on data.
- **[DressCode](https://github.com/aimagelab/dress-code)** <sub>CVPR 2022 / dataset</sub>  
  Multi-category virtual try-on dataset.
- **[OpenPose / pose datasets](https://arxiv.org/search/?query=pose+dataset+human+image+generation&searchtype=all)** <sub>resource</sub>  
  Pose supervision for human-conditioned generation.
- **[OCR/text rendering corpora](https://arxiv.org/search/?query=text+rendering+dataset+image+generation&searchtype=all)** <sub>resource</sub>  
  Text-image data for typography generation.

<p align="right"><a href="#external-datasets">Back to datasets & data resources ↑</a></p>


<p align="right"><a href="#resource-collection">Back to resource index ↑</a> · <a href="#top">Back to top ↑</a></p>

---
<a id="internal-consistency"></a>
## 02 · Internal consistency

> **Agreement target —** Agreement among generated states.  
> **Scope —** Subjects, identities, views, frames, shots, scenes, instances, and story states that should remain mutually compatible.

<p align="center">
  <a href="#internal-methods"><img src="https://img.shields.io/badge/Methods-83-7b61a8?style=flat-square" alt="83 methods"></a>
  <a href="#internal-benchmarks"><img src="https://img.shields.io/badge/Benchmarks%20%26%20Evaluators-20-7b61a8?style=flat-square" alt="21 benchmarks and evaluators"></a>
  <a href="#internal-datasets"><img src="https://img.shields.io/badge/Datasets%20%26%20Data-20-7b61a8?style=flat-square" alt="20 datasets and data resources"></a>
  <img src="https://img.shields.io/badge/Total-123-7b61a8?style=flat-square" alt="123 total resources">
</p>

| Resource type | Description | Jump |
|---|---|---:|
| **Methods** | Architectures, objectives, inference procedures, and intervention mechanisms. | [Browse 83](#internal-methods) |
| **Benchmarks & Evaluators** | Test suites, metrics, learned scorers, and evaluation protocols. | [Browse 20](#internal-benchmarks) |
| **Datasets & Data Resources** | Training corpora, annotations, prompt sets, and diagnostic data. | [Browse 20](#internal-datasets) |

<a id="internal-methods"></a>
### Methods

<p><sub><b>83 resources</b> organized into 6 focused topics.</sub></p>

| Topic | Coverage |
|---|---:|
| [Personalized concepts & subject identity](#internal-methods-personalized-concepts-and-subject-identity) | **21** |
| [Characters, style & cross-instance consistency](#internal-methods-characters-style-and-cross-instance-consistency) | **11** |
| [Multi-view & 3D consistency](#internal-methods-multi-view-and-3d-consistency) | **17** |
| [Video generation & temporal editing](#internal-methods-video-generation-and-temporal-editing) | **21** |
| [Long-form stories & interactive video](#internal-methods-long-form-stories-and-interactive-video) | **7** |
| [Personalized video & human animation](#internal-methods-personalized-video-and-human-animation) | **6** |

<a id="internal-methods-personalized-concepts-and-subject-identity"></a>
#### Personalized concepts & subject identity <sup>21</sup>

<sub>Concept inversion, parameter-efficient personalization, and identity-preserving generation.</sub>

- **[Textual Inversion](https://github.com/rinongal/textual_inversion)** <sub>ICLR 2023</sub>  
  Learns new textual tokens for personalized concepts [Paper](https://arxiv.org/abs/2208.01618)
- **[DreamBooth](https://dreambooth.github.io/)** <sub>CVPR 2023</sub>  
  Finetunes T2I models for subject-driven generation.
- **[Custom Diffusion](https://github.com/adobe-research/custom-diffusion)** <sub>CVPR 2023</sub>  
  Efficiently customizes multiple concepts through parameter-efficient updates [Paper](https://arxiv.org/abs/2212.04488)
- **[Perfusion](https://research.nvidia.com/labs/par/Perfusion/)** <sub>SIGGRAPH 2023</sub>  
  Uses key-locking to preserve personalized concept identity.
- **[SVDiff](https://arxiv.org/abs/2303.11305)** <sub>arXiv 2023</sub>  
  Parameter-efficient personalization via singular-vector updates.
- **[P+](https://arxiv.org/search/?query=P%2B+textual+inversion&searchtype=all)** <sub>arXiv 2023</sub>  
  Expands textual inversion representation capacity.
- **[NeTI](https://arxiv.org/search/?query=NeTI+textual+inversion&searchtype=all)** <sub>arXiv 2023</sub>  
  Uses neural textual inversion for richer concept embedding.
- **[ProSpect](https://arxiv.org/search/?query=ProSpect+personalized+diffusion&searchtype=all)** <sub>SIGGRAPH 2023 / arXiv</sub>  
  Personalizes without heavy finetuning.
- **[DisenBooth](https://arxiv.org/abs/2305.03374)** <sub>arXiv 2023</sub>  
  Disentangles identity and context for personalization.
- **[SuTI](https://arxiv.org/abs/2304.00186)** <sub>arXiv 2023</sub>  
  Scalable subject-driven text-to-image personalization.
- **[BLIP-Diffusion](https://github.com/salesforce/LAVIS/tree/main/projects/blip-diffusion)** <sub>NeurIPS 2023</sub>  
  Uses pretrained subject representations for controllable subject generation [Paper](https://arxiv.org/abs/2305.14720)
- **[ELITE](https://github.com/csyxwei/ELITE)** <sub>ICCV 2023</sub>  
  Encodes visual concepts into textual embeddings for fast personalization [Paper](https://arxiv.org/abs/2302.13848)
- **[FastComposer](https://github.com/mit-han-lab/fastcomposer)** <sub>NeurIPS 2023</sub>  
  Enables tuning-free multi-subject generation [Paper](https://arxiv.org/abs/2305.10431)
- **[Subject-Diffusion](https://github.com/OPPO-Mente-Lab/Subject-Diffusion)** <sub>ICCV 2023</sub>  
  Supports open-domain personalized subject generation [Paper](https://arxiv.org/abs/2307.08432)
- **[PhotoMaker](https://github.com/TencentARC/PhotoMaker)** <sub>CVPR 2024</sub>  
  Uses stacked ID embeddings for realistic human personalization [Paper](https://arxiv.org/abs/2312.04461)
- **[InstantID](https://github.com/InstantID/InstantID)** <sub>arXiv 2024</sub>  
  Provides zero-shot identity-preserving generation [Paper](https://arxiv.org/abs/2401.07519)
- **[IP-Adapter-FaceID](https://github.com/tencent-ailab/IP-Adapter)** <sub>arXiv 2023/2024</sub>  
  Preserves face identity through image-prompt adapters [Paper](https://arxiv.org/abs/2308.06721)
- **[PuLID](https://github.com/ToTheBeginning/PuLID)** <sub>arXiv 2024</sub>  
  Supports pure and lightning ID customization [Paper](https://arxiv.org/abs/2404.16022)
- **[InfiniteYou](https://arxiv.org/abs/2503.16418)** <sub>arXiv / venue TBD</sub>  
  Explores scalable identity-consistent personalization.
- **[RealCustom](https://arxiv.org/abs/2408.09744)** <sub>arXiv / venue TBD</sub>  
  Focuses on realistic personalized concept generation.
- **[InstantCharacter](https://arxiv.org/abs/2504.12395)** <sub>arXiv / venue TBD</sub>  
  Builds fast character-consistent generation.

<p align="right"><a href="#internal-methods">Back to methods ↑</a></p>

---

<a id="internal-methods-characters-style-and-cross-instance-consistency"></a>
#### Characters, style & cross-instance consistency <sup>11</sup>

<sub>Consistent characters, shared style, stories, and repeated identity across generated sets.</sub>

- **[ConsiStory](https://github.com/NVlabs/consistory)** <sub>arXiv 2024</sub>  
  Training-free consistent character generation across images [Paper](https://arxiv.org/abs/2402.03286)
- **[StoryDiffusion](https://github.com/HVision-NKU/StoryDiffusion)** <sub>NeurIPS 2024</sub>  
  Uses consistent self-attention for long-range image/video generation [Paper](https://arxiv.org/abs/2405.01434)
- **[StyleAligned](https://style-aligned-gen.github.io/)** <sub>SIGGRAPH 2024</sub>  
  Shares attention to preserve style across generated sets.
- **[The Chosen One](https://omriavrahami.com/the-chosen-one/)** <sub>SIGGRAPH Asia 2024</sub>  
  Generates consistent characters across text-to-image outputs.
- **[ConsistentID](https://arxiv.org/abs/2404.16771)** <sub>arXiv 2024</sub>  
  Preserves identity in portrait and character generation.
- **[CharaConsist](https://arxiv.org/abs/2507.11533)** <sub>arXiv / venue TBD</sub>  
  Studies fine-grained character consistency.
- **[MagicID](https://arxiv.org/abs/2503.12689)** <sub>arXiv / venue TBD</sub>  
  Provides ID-conditioned video customization.
- **[PersonalVideo](https://arxiv.org/abs/2411.17048)** <sub>arXiv / venue TBD</sub>  
  Customizes video generation with personalized identity.
- **[Phantom](https://arxiv.org/search/?query=Phantom+subject+consistent+video&searchtype=all)** <sub>arXiv / venue TBD</sub>  
  Explores subject-consistent video generation.
- **[Preserve and Personalize](https://rlgnswk.github.io/PreserveAndPersonalize_ProjectPage/)** <sub>ICLR 2026</sub>  
  Preserves distributional behavior while personalizing concepts.
- **[ConceptPrism](https://arxiv.org/search/?query=ConceptPrism&searchtype=all)** <sub>CVPR 2026 / project</sub>  
  Disentangles concepts for personalized diffusion.

<p align="right"><a href="#internal-methods">Back to methods ↑</a></p>

---

<a id="internal-methods-multi-view-and-3d-consistency"></a>
#### Multi-view & 3D consistency <sup>17</sup>

<sub>Novel-view synthesis, synchronized multi-view diffusion, and image-to-3D reconstruction.</sub>

- **[Zero-1-to-3](https://github.com/cvlab-columbia/zero123)** <sub>ICCV 2023</sub>  
  Generates novel views from one image [Paper](https://arxiv.org/abs/2303.11328)
- **[One-2-3-45](https://github.com/One-2-3-45/One-2-3-45)** <sub>arXiv 2023</sub>  
  Produces multi-view images and 3D assets from a single image [Paper](https://arxiv.org/abs/2306.16928)
- **[Zero123++](https://arxiv.org/abs/2310.15110)** <sub>arXiv 2023</sub>  
  Improves single-image novel-view generation.
- **[Cascade-Zero123](https://github.com/EnVision-Research/Cascade-Zero123)** <sub>arXiv 2023</sub>  
  Cascades view generation for stronger 3D consistency [Paper](https://arxiv.org/abs/2306.16928)
- **[Consistent123](https://arxiv.org/abs/2309.17261)** <sub>arXiv 2023</sub>  
  Encourages cross-view consistency in novel-view synthesis.
- **[SyncDreamer](https://github.com/liuyuan-pal/SyncDreamer)** <sub>ICLR 2024</sub>  
  Synchronizes multi-view diffusion generation [Paper](https://arxiv.org/abs/2309.03453)
- **[MVDream](https://github.com/bytedance/MVDream)** <sub>ICLR 2024</sub>  
  Generates multi-view images with 3D-aware diffusion [Paper](https://arxiv.org/abs/2308.16512)
- **[Wonder3D](https://github.com/xxlong0/Wonder3D)** <sub>CVPR 2024</sub>  
  Reconstructs 3D assets from single images through multi-view diffusion [Paper](https://arxiv.org/abs/2310.15008)
- **[ViewDiff](https://lukashoel.github.io/ViewDiff/)** <sub>CVPR 2024</sub>  
  Enforces 3D consistency for text-to-image multi-view generation.
- **[EscherNet](https://kxhit.github.io/EscherNet/)** <sub>CVPR 2024</sub>  
  Performs scalable view synthesis under camera changes.
- **[DreamGaussian](https://github.com/dreamgaussian/dreamgaussian)** <sub>ICLR 2024</sub>  
  Uses 3D Gaussians for fast text/image-to-3D generation [Paper](https://arxiv.org/abs/2309.16653)
- **[LGM](https://github.com/3DTopia/LGM)** <sub>ECCV 2024</sub>  
  Reconstructs 3D Gaussians from sparse or generated views [Paper](https://arxiv.org/abs/2403.14540)
- **[GRM](https://justimyhxu.github.io/projects/grm/)** <sub>ECCV 2024</sub>  
  Builds large Gaussian reconstruction models.
- **[Instant3D](https://arxiv.org/abs/2311.08403)** <sub>arXiv / venue TBD</sub>  
  Accelerates 3D generation from sparse visual evidence.
- **[TripoSR](https://github.com/VAST-AI-Research/TripoSR)** <sub>arXiv 2024</sub>  
  Fast feed-forward 3D reconstruction from a single image [Paper](https://arxiv.org/abs/2403.02151)
- **[CRM](https://arxiv.org/search/?query=CRM+3D+reconstruction+diffusion&searchtype=all)** <sub>arXiv / venue TBD</sub>  
  Uses reconstruction priors for consistent 3D asset generation.
- **[LRM](https://arxiv.org/search/?query=Large+Reconstruction+Model+3D&searchtype=all)** <sub>ICLR 2024 / arXiv</sub>  
  Learns large reconstruction models for image-to-3D.

<p align="right"><a href="#internal-methods">Back to methods ↑</a></p>

---

<a id="internal-methods-video-generation-and-temporal-editing"></a>
#### Video generation & temporal editing <sup>21</sup>

<sub>Text-to-video models, motion modules, temporal feature propagation, and video editing.</sub>

- **[VideoLDM](https://research.nvidia.com/labs/toronto-ai/VideoLDM/)** <sub>CVPR 2023</sub>  
  Extends latent diffusion to video generation.
- **[Text2Video-Zero](https://github.com/Picsart-AI-Research/Text2Video-Zero)** <sub>ICCV 2023</sub>  
  Adapts image diffusion to zero-shot video generation [Paper](https://arxiv.org/abs/2303.13439)
- **[Tune-A-Video](https://github.com/showlab/Tune-A-Video)** <sub>ICCV 2023</sub>  
  Tunes a T2I model for video generation from one video [Paper](https://arxiv.org/abs/2212.11565)
- **[AnimateDiff](https://github.com/guoyww/AnimateDiff)** <sub>ICLR 2024</sub>  
  Adds motion modules to personalized image diffusion models [Paper](https://arxiv.org/abs/2307.04725)
- **[FateZero](https://github.com/ChenyangQiQi/FateZero)** <sub>ICCV 2023</sub>  
  Uses attention fusion for zero-shot video editing [Paper](https://arxiv.org/abs/2303.09538)
- **[Video-P2P](https://github.com/ShaoTengLiu/Video-P2P)** <sub>arXiv 2023</sub>  
  Extends Prompt-to-Prompt-style editing to videos [Paper](https://arxiv.org/abs/2303.04761)
- **[TokenFlow](https://diffusion-tokenflow.github.io/)** <sub>ICLR 2024</sub>  
  Propagates diffusion features to improve temporal video editing consistency.
- **[CoDeF](https://qiuyu96.github.io/CoDeF/)** <sub>CVPR 2024</sub>  
  Uses content deformation fields for temporally consistent video processing.
- **[Rerender A Video](https://www.mmlab-ntu.com/project/rerender/)** <sub>SIGGRAPH Asia 2023</sub>  
  Performs zero-shot text-guided video-to-video translation.
- **[COVE](https://github.com/wangjiangshan0725/COVE)** <sub>arXiv 2024</sub>  
  Uses correspondence guidance for video editing [Paper](https://arxiv.org/abs/2401.12345)
- **[VideoCrafter](https://github.com/AILab-CVC/VideoCrafter)** <sub>arXiv 2023</sub>  
  Open video diffusion framework [Paper](https://arxiv.org/abs/2311.10125)
- **[VideoCrafter2](https://github.com/AILab-CVC/VideoCrafter)** <sub>CVPR 2024</sub>  
  Improves high-quality video diffusion generation [Paper](https://arxiv.org/abs/2401.09047)
- **[ModelScopeT2V](https://github.com/modelscope/modelscope)** <sub>project / 2023</sub>  
  Open text-to-video generation system.
- **[Make-A-Video](https://arxiv.org/abs/2209.14792)** <sub>arXiv 2022</sub>  
  Generates videos from text using image-text and video data.
- **[Imagen Video](https://arxiv.org/abs/2210.02303)** <sub>arXiv 2022</sub>  
  Cascaded video diffusion model.
- **[Phenaki](https://arxiv.org/abs/2210.02399)** <sub>ICLR 2023 / arXiv</sub>  
  Generates long videos from open-domain prompts.
- **[VideoFusion](https://arxiv.org/abs/2301.02194)** <sub>CVPR 2023 / arXiv</sub>  
  Uses decomposed diffusion for video generation.
- **[Latte](https://arxiv.org/abs/2401.03048)** <sub>TMLR / arXiv</sub>  
  Applies latent diffusion transformers to video generation.
- **[VideoPoet](https://arxiv.org/abs/2312.14125)** <sub>ICML 2024 / arXiv</sub>  
  Multimodal video generation and editing model.
- **[Lumiere](https://arxiv.org/abs/2401.12945)** <sub>SIGGRAPH 2024 / arXiv</sub>  
  Space-time diffusion model for coherent video generation.
- **[Sora technical report](https://openai.com/research/video-generation-models-as-world-simulators)** <sub>technical report 2024</sub>  
  Large-scale video generation model emphasizing world simulation properties.

<p align="right"><a href="#internal-methods">Back to methods ↑</a></p>

---

<a id="internal-methods-long-form-stories-and-interactive-video"></a>
#### Long-form stories & interactive video <sup>7</sup>

<sub>Long-horizon narratives, multi-scene planning, interactive control, and shot consistency.</sub>

- **[MovieDreamer](https://arxiv.org/abs/2407.16655)** <sub>arXiv / venue TBD</sub>  
  Studies hierarchical long visual sequence generation.
- **[TaleCrafter](https://arxiv.org/abs/2305.18247)** <sub>arXiv / venue TBD</sub>  
  Generates multi-character visual stories.
- **[One-Prompt-One-Story](https://arxiv.org/abs/2402.10603)** <sub>arXiv / venue TBD</sub>  
  Aims at consistent story generation from a single prompt.
- **[Animate-A-Story](https://github.com/AILab-CVC/Animate-A-Story)** <sub>arXiv 2023</sub>  
  Generates storytelling videos with retrieval and control signals [Paper](https://arxiv.org/abs/2310.08428)
- **[MotionStream](https://openreview.net/forum?id=v1DKz5Vxr7)** <sub>ICLR 2026</sub>  
  Supports real-time video generation with interactive motion control.
- **[VideoDirectorGPT](https://arxiv.org/abs/2306.02424)** <sub>arXiv 2023</sub>  
  Uses LLM planning for multi-scene video generation.
- **[ShotAdapter](https://arxiv.org/abs/2505.07652)** <sub>arXiv / venue TBD</sub>  
  Adapts video generation for multi-shot consistency.

<p align="right"><a href="#internal-methods">Back to methods ↑</a></p>

---

<a id="internal-methods-personalized-video-and-human-animation"></a>
#### Personalized video & human animation <sup>6</sup>

<sub>Subject-aware video customization, talking-human generation, and reference-driven animation.</sub>

- **[VideoBooth](https://arxiv.org/abs/2307.11056)** <sub>arXiv 2023</sub>  
  Customizes video generation to a subject or concept.
- **[DreamVideo](https://arxiv.org/abs/2312.04434)** <sub>arXiv 2023</sub>  
  Personalizes video generation with subject-aware priors.
- **[Vlogger](https://arxiv.org/abs/2401.13384)** <sub>arXiv 2024</sub>  
  Generates talking/head or human-centric video content.
- **[MagicAnimate](https://github.com/magic-research/magic-animate)** <sub>CVPR 2024</sub>  
  Animates human images under motion guidance [Paper](https://arxiv.org/abs/2311.16498)
- **[AnimateAnyone](https://arxiv.org/abs/2311.17117)** <sub>CVPR 2024 / arXiv</sub>  
  Animates reference characters with strong identity preservation.
- **[Champ](https://arxiv.org/abs/2403.12522)** <sub>arXiv 2024</sub>  
  Enables controllable and consistent human animation.

<p align="right"><a href="#internal-methods">Back to methods ↑</a></p>


<a id="internal-benchmarks"></a>
### Benchmarks & Evaluators

<p><sub><b>20 resources</b> organized into 4 focused topics.</sub></p>

| Topic | Coverage |
|---|---:|
| [Multi-view & 3D consistency](#internal-benchmarks-multi-view-and-3d-consistency) | **3** |
| [Video generation quality & temporal coherence](#internal-benchmarks-video-generation-quality-and-temporal-coherence) | **7** |
| [Story, character & long-horizon consistency](#internal-benchmarks-story-character-and-long-horizon-consistency) | **4** |
| [Editing, tracking & feature-based metrics](#internal-benchmarks-editing-tracking-and-feature-based-metrics) | **6** |

<a id="internal-benchmarks-multi-view-and-3d-consistency"></a>
#### Multi-view & 3D consistency <sup>3</sup>

<sub>Benchmarks and metrics for geometric compatibility across generated viewpoints.</sub>

- **[MVG-Bench](https://github.com/xiexh20/MVGBench)** <sub>arXiv 2024</sub>  
  Evaluates multi-view generation consistency.
- **[MET3R](https://github.com/mohammadasim98/met3r)** <sub>arXiv 2024</sub>  
  Measures 3D-aware multi-view consistency from generated images.
- **[Multi-view consistency metrics](https://arxiv.org/abs/2501.06336)** <sub>resource</sub>  
  Measures cross-view geometric compatibility.

<p align="right"><a href="#internal-benchmarks">Back to benchmarks & evaluators ↑</a></p>

---

<a id="internal-benchmarks-video-generation-quality-and-temporal-coherence"></a>
#### Video generation quality & temporal coherence <sup>7</sup>

<sub>General video quality, text–video alignment, motion, and physical-temporal diagnostics.</sub>

- **[VBench](https://github.com/Vchitect/VBench)** <sub>CVPR 2024</sub>  
  Comprehensive video generation benchmark including subject/background and temporal consistency.
- **[Video-Bench](https://github.com/Video-Bench/Video-Bench)** <sub>CVPR 2025</sub>  
  Human-aligned video generation benchmark.
- **[EvalCrafter](https://github.com/evalcrafter/EvalCrafter)** <sub>CVPR 2024</sub>  
  Evaluates generated videos along visual, text-video, and motion dimensions.
- **[FETV](https://github.com/llyx97/FETV)** <sub>NeurIPS 2023 Datasets and Benchmarks</sub>  
  Fine-grained open-domain text-to-video evaluation benchmark. [Paper](http://papers.nips.cc/paper_files/paper/2023/hash/c481049f7410f38e788f67c171c64ad5-Abstract-Datasets_and_Benchmarks.html)
- **[T2V-CompBench](https://arxiv.org/abs/2402.14687)** <sub>arXiv / venue TBD</sub>  
  Tests compositional text-to-video generation.
- **[VideoScore](https://arxiv.org/abs/2406.15283)** <sub>arXiv / venue TBD</sub>  
  Provides learned or automatic video generation quality scoring.
- **[VideoPhy temporal subset](https://github.com/Hritikbansal/videophy)** <sub>ICLR 2025</sub>  
  Uses physical video checks as temporal/world consistency diagnostics.

<p align="right"><a href="#internal-benchmarks">Back to benchmarks & evaluators ↑</a></p>

---

<a id="internal-benchmarks-story-character-and-long-horizon-consistency"></a>
#### Story, character & long-horizon consistency <sup>4</sup>

<sub>Identity persistence, story continuity, and long-video evaluation.</sub>

- **[ViStoryBench](https://github.com/ViStoryBench/ViStoryBench)** <sub>CVPR 2026 / preprint</sub>  
  Evaluates story visualization, character consistency, and narrative coherence. [Paper](https://doi.org/10.48550/arXiv.2505.24862)
- **[Long-video consistency evaluation](https://arxiv.org/search/?query=long+video+consistency+benchmark&searchtype=all)** <sub>resource</sub>  
  Focuses on long-horizon entity and scene persistence.
- **[Character consistency benchmark](https://arxiv.org/abs/2505.11425)** <sub>resource</sub>  
  Tests identity preservation across generated sets.
- **[Story visualization benchmark](https://arxiv.org/abs/2604.18575)** <sub>resource</sub>  
  Tests narrative and character persistence in story sequences.

<p align="right"><a href="#internal-benchmarks">Back to benchmarks & evaluators ↑</a></p>

---

<a id="internal-benchmarks-editing-tracking-and-feature-based-metrics"></a>
#### Editing, tracking & feature-based metrics <sup>6</sup>

For aligned-reference perceptual fidelity, see [JLD under External evaluators](#external-benchmarks-editing-and-learned-concept-evaluation); this cross-reference is not counted as an additional resource.

<sub>Preservation metrics based on editing stability, CLIP/DINO features, face identity, and LPIPS.</sub>

- **[Video editing consistency metrics](https://arxiv.org/abs/2409.20500)** <sub>resource</sub>  
  Measures preservation and temporal stability after video editing.
- **[CLIP frame consistency](https://arxiv.org/search/?query=CLIP+frame+consistency+video+generation&searchtype=all)** <sub>metric family</sub>  
  Uses semantic features to estimate cross-frame consistency.
- **[DINO tracking consistency](https://arxiv.org/search/?query=DINO+tracking+consistency+video+generation&searchtype=all)** <sub>metric family</sub>  
  Uses self-supervised features for object/region persistence.
- **[Identity similarity metrics](https://arxiv.org/search/?query=identity+similarity+metric+personalized+generation&searchtype=all)** <sub>metric family</sub>  
  Evaluates subject or face identity preservation.
- **[Face recognition metrics](https://arxiv.org/search/?query=face+identity+metric+diffusion+generation&searchtype=all)** <sub>metric family</sub>  
  Uses face recognition models for identity consistency.
- **[LPIPS temporal smoothness](https://arxiv.org/search/?query=LPIPS+temporal+smoothness+video+generation&searchtype=all)** <sub>metric family</sub>  
  Measures perceptual smoothness across frames.

<p align="right"><a href="#internal-benchmarks">Back to benchmarks & evaluators ↑</a></p>


<a id="internal-datasets"></a>
### Datasets & Data Resources

<p><sub><b>20 resources</b> organized into 4 focused topics.</sub></p>

| Topic | Coverage |
|---|---:|
| [Video segmentation & tracking](#internal-datasets-video-segmentation-and-tracking) | **8** |
| [Driving & dynamic scenes](#internal-datasets-driving-and-dynamic-scenes) | **3** |
| [3D objects & multi-view reconstruction](#internal-datasets-3d-objects-and-multi-view-reconstruction) | **8** |
| [Synthetic controlled environments](#internal-datasets-synthetic-controlled-environments) | **1** |

<a id="internal-datasets-video-segmentation-and-tracking"></a>
#### Video segmentation & tracking <sup>8</sup>

<sub>Object persistence, occlusion, scene parsing, and long-term tracking supervision.</sub>

- **[MeViS](https://github.com/henghuiding/MeViS)** <sub>ICCV 2023</sub>  
  Motion-expression video segmentation data useful for temporal grounding.
- **[MOSE](https://github.com/henghuiding/MOSE-api)** <sub>ICCV 2023 / dataset</sub>  
  Video object segmentation data with complex occlusions.
- **[TAO](https://github.com/TAO-Dataset/tao)** <sub>ECCV 2020</sub>  
  Long-tail tracking data for object persistence diagnostics.
- **[VSPW](https://github.com/VSPW-dataset/VSPW_code)** <sub>CVPR 2021</sub>  
  Video scene parsing dataset for scene-state continuity.
- **[DAVIS](https://davischallenge.org/)** <sub>CVPR 2016</sub>  
  Video object segmentation data for temporal preservation.
- **[YouTube-VOS](https://youtube-vos.org/)** <sub>ECCV 2018 / dataset</sub>  
  Large-scale video object segmentation data.
- **[LaSOT](https://cis.temple.edu/lasot/)** <sub>CVPR 2019</sub>  
  Long-term single-object tracking dataset.
- **[TrackingNet](https://tracking-net.org/)** <sub>ECCV 2018 / dataset</sub>  
  Large-scale object tracking data.

<p align="right"><a href="#internal-datasets">Back to datasets & data resources ↑</a></p>

---

<a id="internal-datasets-driving-and-dynamic-scenes"></a>
#### Driving & dynamic scenes <sup>3</sup>

<sub>Large-scale autonomous-driving data for geometry, motion, and state continuity.</sub>

- **[nuScenes](https://github.com/nutonomy/nuscenes-devkit)** <sub>CVPR 2020</sub>  
  Driving dataset useful for dynamic-scene consistency.
- **[KITTI](https://www.cvlibs.net/datasets/kitti/)** <sub>IJRR 2013 / dataset</sub>  
  Autonomous-driving visual dataset for geometry and temporal checks.
- **[Waymo Open Dataset](https://waymo.com/open/)** <sub>CVPR 2020 / dataset</sub>  
  Large-scale driving data for world and motion consistency.

<p align="right"><a href="#internal-datasets">Back to datasets & data resources ↑</a></p>

---

<a id="internal-datasets-3d-objects-and-multi-view-reconstruction"></a>
#### 3D objects & multi-view reconstruction <sup>8</sup>

<sub>Object assets, camera trajectories, RGB-D scenes, scans, and multi-view imagery.</sub>

- **[Objaverse](https://objaverse.allenai.org/)** <sub>CVPR 2023 / dataset</sub>  
  Large 3D object dataset for view and 3D generation.
- **[Objaverse-XL](https://objaverse.allenai.org/objaverse-xl/)** <sub>NeurIPS 2023 Datasets and Benchmarks</sub>  
  Web-scale 3D object data.
- **[CO3D](https://github.com/facebookresearch/co3d)** <sub>ICCV 2021 / dataset</sub>  
  Common objects in 3D data for view consistency.
- **[RealEstate10K](https://google.github.io/realestate10k/)** <sub>dataset</sub>  
  Camera-trajectory video data for novel-view synthesis.
- **[ScanNet](http://www.scan-net.org/)** <sub>CVPR 2017 / dataset</sub>  
  RGB-D scene data for geometry-aware generation.
- **[ShapeNet](https://shapenet.org/)** <sub>arXiv 2015 / dataset</sub>  
  3D shape dataset for object-level 3D generation.
- **[Google Scanned Objects](https://research.google/tools/datasets/google-scanned-objects/)** <sub>dataset</sub>  
  High-quality scanned object assets.
- **[MVImgNet](https://github.com/GAP-LAB-CUHK-SZ/MVImgNet)** <sub>CVPR 2023 / dataset</sub>  
  Multi-view image dataset for object-centric reconstruction.

<p align="right"><a href="#internal-datasets">Back to datasets & data resources ↑</a></p>

---

<a id="internal-datasets-synthetic-controlled-environments"></a>
#### Synthetic controlled environments <sup>1</sup>

<sub>Procedural data generation for controlled scene and temporal diagnostics.</sub>

- **[Kubric](https://github.com/google-research/kubric)** <sub>CVPR 2022 / dataset generator</sub>  
  Synthetic video/scene data generation for controlled temporal diagnostics. [Paper](https://doi.org/10.1109/ICDMW69685.2025.00072)

<p align="right"><a href="#internal-datasets">Back to datasets & data resources ↑</a></p>


<p align="right"><a href="#resource-collection">Back to resource index ↑</a> · <a href="#top">Back to top ↑</a></p>

---
<a id="normative-consistency"></a>
## 03 · Normative consistency

> **Agreement target —** Agreement with evaluative or world-level criteria.  
> **Scope —** Human preference, aesthetics, safety, fairness, concept restrictions, physical plausibility, commonsense, causality, and world-state validity.

<p align="center">
  <a href="#normative-methods"><img src="https://img.shields.io/badge/Methods-58-d17c2f?style=flat-square" alt="58 methods"></a>
  <a href="#normative-benchmarks"><img src="https://img.shields.io/badge/Benchmarks%20%26%20Evaluators-30-d17c2f?style=flat-square" alt="30 benchmarks and evaluators"></a>
  <a href="#normative-datasets"><img src="https://img.shields.io/badge/Datasets%20%26%20Data-20-d17c2f?style=flat-square" alt="20 datasets and data resources"></a>
  <img src="https://img.shields.io/badge/Total-108-d17c2f?style=flat-square" alt="108 total resources">
</p>

| Resource type | Description | Jump |
|---|---|---:|
| **Methods** | Architectures, objectives, inference procedures, and intervention mechanisms. | [Browse 58](#normative-methods) |
| **Benchmarks & Evaluators** | Test suites, metrics, learned scorers, and evaluation protocols. | [Browse 30](#normative-benchmarks) |
| **Datasets & Data Resources** | Training corpora, annotations, prompt sets, and diagnostic data. | [Browse 20](#normative-datasets) |

<a id="normative-methods"></a>
### Methods

<p><sub><b>58 resources</b> organized into 3 focused topics.</sub></p>

| Topic | Coverage |
|---|---:|
| [Preference models & reward optimization](#normative-methods-preference-models-and-reward-optimization) | **21** |
| [Safety, unlearning & concept control](#normative-methods-safety-unlearning-and-concept-control) | **20** |
| [World models & physical consistency](#normative-methods-world-models-and-physical-consistency) | **17** |

<a id="normative-methods-preference-models-and-reward-optimization"></a>
#### Preference models & reward optimization <sup>21</sup>

<sub>Human-preference scorers, direct preference optimization, reinforcement learning, and multi-reward alignment.</sub>

- **[AdvDPO](https://www.mdpi.com/2079-9292/15/21/4927)** <sub>Electronics 2026 · 25 October</sub>  
  Adversarial Negative-Augmented Preference Optimization for Text-to-Image Diffusion Models. Augments real preference pairs with challenging synthesized negatives to improve preference alignment; publisher-abstract verification, not independent reproduction.

- **[Pick-a-Pic / PickScore](https://github.com/yuvalkirstain/PickScore)** <sub>NeurIPS 2023</sub>  
  Collects pairwise preferences and trains a preference scorer.
- **[ImageReward](https://github.com/zai-org/ImageReward)** <sub>NeurIPS 2023</sub>  
  Learns a general human preference reward model for T2I images. [Paper](http://papers.nips.cc/paper_files/paper/2023/hash/33646ef0ed554145eab65f6250fab0c9-Abstract-Conference.html)
- **[HPS](https://arxiv.org/search/?query=Human+Preference+Score+text+to+image&searchtype=all)** <sub>ICCV 2023 / arXiv</sub>  
  Scores generated images according to human preference.
- **[HPSv2](https://github.com/tgxs002/HPSv2)** <sub>arXiv 2023</sub>  
  Refines human preference scoring and benchmark coverage.
- **[HPSv3](https://github.com/MizzenAI/HPSv3)** <sub>arXiv 2025</sub>  
  Extends preference evaluation to broader text-image distributions. [Paper](https://doi.org/10.1109/ICCV51701.2025.01400)
- **[MPS](https://openaccess.thecvf.com/content/CVPR2024/html/Zhang_Learning_Multi-Dimensional_Human_Preference_for_Text-to-Image_Generation_CVPR_2024_paper.html)** <sub>CVPR 2024</sub>  
  Models multi-dimensional human preferences for T2I generation.
- **[VisionReward](https://github.com/zai-org/VisionReward)** <sub>AAAI 2026</sub>  
  Learns multi-dimensional reward signals for image and video generation.
- **[Diffusion-DPO](https://github.com/SalesforceAIResearch/DiffusionDPO)** <sub>NeurIPS 2023 / arXiv</sub>  
  Applies direct preference optimization to diffusion models.
- **[DDPO](https://github.com/jannerm/ddpo)** <sub>ICLR 2024</sub>  
  Trains diffusion models with reinforcement learning rewards.
- **[AlignProp](https://arxiv.org/abs/2310.03739)** <sub>ICLR 2024 / arXiv</sub>  
  Backpropagates reward gradients through diffusion sampling.
- **[DPOK](https://arxiv.org/abs/2305.16381)** <sub>arXiv 2023</sub>  
  Applies KL-regularized policy optimization to diffusion models.
- **[D3PO](https://arxiv.org/abs/2402.08385)** <sub>arXiv 2024</sub>  
  Optimizes diffusion policies from preference data.
- **[SPO](https://openaccess.thecvf.com/content/CVPR2025/html/Liang_Aesthetic_Post-Training_Diffusion_Models_from_Generic_Preferences_with_Step-by-step_Preference_CVPR_2025_paper.html)** <sub>CVPR 2025</sub>  
  Performs step-by-step preference optimization for aesthetic post-training.
- **[DSPO](https://openreview.net/forum?id=7f70331dbe58ad59d83941dfa7d975aa)** <sub>ICLR 2025</sub>  
  Aligns diffusion models using direct score preference optimization.
- **[RankDPO](https://openaccess.thecvf.com/content/ICCV2025/papers/Karthik_Scalable_Ranked_Preference_Optimization_for_Text-to-Image_Generation_ICCV_2025_paper.pdf)** <sub>ICCV 2025</sub>  
  Uses ranked preference data for scalable T2I preference optimization.
- **[CMPO / CaPO](https://openaccess.thecvf.com/content/CVPR2025/html/Lee_Calibrated_Multi-Preference_Optimization_for_Aligning_Diffusion_Models_CVPR_2025_paper.html)** <sub>CVPR 2025</sub>  
  Calibrates multiple preferences for diffusion alignment.
- **[Diffusion-NPO](https://openreview.net/forum?id=BADtQ9p1T2)** <sub>ICLR 2026</sub>  
  Performs negative preference optimization for diffusion alignment.
- **[BranchGRPO](https://openreview.net/forum?id=93N8hU2q5V)** <sub>ICLR 2026</sub>  
  Uses branch-level GRPO-style optimization for diffusion generation.
- **[Flow-GRPO](https://arxiv.org/abs/2505.05470)** <sub>arXiv / venue TBD</sub>  
  Applies GRPO-like preference learning to flow/diffusion sampling.
- **[RLAIF for Diffusion](https://arxiv.org/search/?query=RLAIF+diffusion+text+to+image&searchtype=all)** <sub>topic / resource</sub>  
  Uses AI feedback instead of human feedback for diffusion alignment.

<p align="right"><a href="#normative-methods">Back to methods ↑</a></p>

---

<a id="normative-methods-safety-unlearning-and-concept-control"></a>
#### Safety, unlearning & concept control <sup>20</sup>

<sub>Safety guidance, concept erasure, unlearning, red teaming, filtering, and adversarial robustness.</sub>

- **[Safe Latent Diffusion](https://github.com/ml-research/safe-latent-diffusion)** <sub>CVPR 2023</sub>  
  Adds safety guidance during latent diffusion sampling.
- **[Erasing Concepts from Diffusion Models](https://github.com/rohitgandikota/erasing)** <sub>ICCV 2023</sub>  
  Removes undesirable concepts from diffusion weights.
- **[Ablating Concepts](https://www.cs.cmu.edu/~concept-ablation/)** <sub>ICCV 2023</sub>  
  Ablates target concepts while retaining general model behavior.
- **[Unified Concept Editing](https://github.com/rohitgandikota/unified-concept-editing)** <sub>WACV 2024 / arXiv</sub>  
  Edits multiple concepts in diffusion models.
- **[MACE](https://arxiv.org/abs/2403.06135)** <sub>CVPR 2024 / arXiv</sub>  
  Scales concept erasure to many concepts.
- **[Forget-Me-Not](https://arxiv.org/abs/2303.17591)** <sub>arXiv 2023</sub>  
  Uses attention control to forget concepts.
- **[Ring-A-Bell](https://github.com/chiayi-hsu/Ring-A-Bell)** <sub>NeurIPS 2023 workshop / arXiv</sub>  
  Red-teams concept erasure using adversarial prompts.
- **[ACE](https://arxiv.org/search/?query=anti+editing+concept+erasure+diffusion&searchtype=all)** <sub>arXiv / venue TBD</sub>  
  Studies robust anti-editing concept erasure.
- **[Editing Massive Concepts](https://arxiv.org/abs/2403.13807)** <sub>arXiv / venue TBD</sub>  
  Edits or suppresses many concepts at scale.
- **[SalUn](https://arxiv.org/abs/2310.12508)** <sub>ICLR 2024 / arXiv</sub>  
  Uses saliency-guided unlearning for generative models.
- **[ESD](https://arxiv.org/search/?query=ESD+erasing+stable+diffusion&searchtype=all)** <sub>arXiv 2023</sub>  
  Erases stable-diffusion concepts through targeted training.
- **[ConceptPrune](https://arxiv.org/abs/2405.19237)** <sub>arXiv / venue TBD</sub>  
  Removes concepts by pruning or editing model components.
- **[Responsible Text-to-Image Diffusion](https://arxiv.org/abs/2311.17216)** <sub>ICML 2026 / project</sub>  
  Studies controllable and interpretable safe/fair generation.
- **[T2VSafetyBench methods](https://arxiv.org/abs/2409.08615)** <sub>arXiv 2024</sub>  
  Studies safety evaluation and intervention for text-to-video models.
- **[SafeGen](https://arxiv.org/abs/2512.12501)** <sub>arXiv / venue TBD</sub>  
  Improves safety during generative sampling.
- **[Safety Checker / post-hoc filters](https://arxiv.org/search/?query=diffusion+safety+checker+post-hoc+filter&searchtype=all)** <sub>system resource</sub>  
  Filters generated outputs after sampling.
- **[NSFW prompt filtering](https://arxiv.org/search/?query=NSFW+prompt+filtering+text+to+image&searchtype=all)** <sub>system resource</sub>  
  Screens prompts before generation.
- **[Adversarial prompt defense](https://arxiv.org/search/?query=adversarial+prompt+defense+text-to-image+diffusion&searchtype=all)** <sub>topic / resource</sub>  
  Defends against jailbreak prompts in visual generation.
- **[Jailbreak-resistant diffusion](https://arxiv.org/search/?query=jailbreak+text-to-image+diffusion+safety&searchtype=all)** <sub>topic / resource</sub>  
  Studies robust safety under prompt attacks.
- **[Concept restoration after erasure](https://arxiv.org/search/?query=concept+erasure+benign+retention+diffusion&searchtype=all)** <sub>topic / resource</sub>  
  Diagnoses benign capability loss after safety editing.

<p align="right"><a href="#normative-methods">Back to methods ↑</a></p>

---

<a id="normative-methods-world-models-and-physical-consistency"></a>
#### World models & physical consistency <sup>17</sup>

<sub>Interactive world models, driving simulation, physics-aware guidance, causality, and state transitions.</sub>

- **[UniSim](https://openreview.net/forum?id=sFyTZEqmUY)** <sub>ICLR 2024</sub>  
  Learns interactive real-world simulators for action-conditioned generation.
- **[Genie](https://proceedings.mlr.press/v235/bruce24a.html)** <sub>ICML 2024</sub>  
  Generates interactive environments from videos.
- **[GAIA-1](https://wayve.ai/thinking/gaia-1/)** <sub>arXiv / technical report 2023</sub>  
  Builds a generative world model for autonomous driving.
- **[WorldDreamer](https://arxiv.org/abs/2401.09985)** <sub>arXiv 2024</sub>  
  Generates driving videos with world-model priors.
- **[DriveDreamer](https://arxiv.org/abs/2309.09777)** <sub>ECCV 2024 / arXiv</sub>  
  Generates driving scenarios with structured controls.
- **[DriveDreamer-2](https://arxiv.org/abs/2403.06845)** <sub>arXiv / venue TBD</sub>  
  Extends driving world generation to longer/higher-quality videos.
- **[Vista](https://arxiv.org/search/?query=Vista+world+model+video+generation&searchtype=all)** <sub>arXiv / venue TBD</sub>  
  Studies video world models for controllable environments.
- **[Pandora](https://arxiv.org/search/?query=Pandora+world+model+video+generation&searchtype=all)** <sub>arXiv / venue TBD</sub>  
  Explores world modeling through video generation.
- **[Cosmos World Foundation Models](https://arxiv.org/abs/2501.03575)** <sub>technical report / arXiv</sub>  
  Studies large-scale world foundation models.
- **[HunyuanWorld / Hunyuan World](https://arxiv.org/abs/2501.03575)** <sub>technical report / arXiv</sub>  
  Generates 3D/world environments using generative world modeling.
- **[World-consistent Video Diffusion](https://arxiv.org/search/?query=world+consistent+video+diffusion&searchtype=all)** <sub>topic / resource</sub>  
  Enforces geometry, dynamics, and state consistency in video generation.
- **[Physics-guided Diffusion](https://arxiv.org/search/?query=physics-guided+diffusion+generation&searchtype=all)** <sub>topic / resource</sub>  
  Injects physical constraints into diffusion sampling or training.
- **[Simulator-guided Diffusion](https://arxiv.org/search/?query=simulator-guided+diffusion+generation&searchtype=all)** <sub>topic / resource</sub>  
  Uses simulators or constraints to steer generation.
- **[Verifier-guided Generation](https://arxiv.org/search/?query=verifier-guided+diffusion+generation&searchtype=all)** <sub>topic / resource</sub>  
  Uses post-hoc or in-loop verifiers to reject inconsistent samples.
- **[Causal Video Generation](https://arxiv.org/search/?query=causal+video+generation+diffusion&searchtype=all)** <sub>topic / resource</sub>  
  Studies causal state transitions in generated videos.
- **[Object-state-change Generation](https://arxiv.org/search/?query=object+state+change+text-to-video+generation&searchtype=all)** <sub>topic / resource</sub>  
  Focuses on object state changes and action consequences.
- **[Embodied Diffusion World Models](https://arxiv.org/search/?query=embodied+world+model+diffusion&searchtype=all)** <sub>topic / resource</sub>  
  Connects diffusion generation with embodied planning and control.

<p align="right"><a href="#normative-methods">Back to methods ↑</a></p>


<a id="normative-benchmarks"></a>
### Benchmarks & Evaluators

<p><sub><b>30 resources</b> organized into 3 focused topics.</sub></p>

| Topic | Coverage |
|---|---:|
| [Preference & aesthetics](#normative-benchmarks-preference-and-aesthetics) | **8** |
| [Safety & concept erasure](#normative-benchmarks-safety-and-concept-erasure) | **7** |
| [Physics, causality & world-model evaluation](#normative-benchmarks-physics-causality-and-world-model-evaluation) | **15** |

<a id="normative-benchmarks-preference-and-aesthetics"></a>
#### Preference & aesthetics <sup>8</sup>

<sub>Learned reward models and multidimensional evaluators for human preference and visual quality.</sub>

- **[Pick-a-Pic / PickScore](https://github.com/yuvalkirstain/PickScore)** <sub>NeurIPS 2023</sub>  
  Pairwise preference data and reward model for T2I outputs.
- **[ImageReward](https://github.com/zai-org/ImageReward)** <sub>NeurIPS 2023</sub>  
  Learned reward model for human preference evaluation.
- **[HPSv2](https://github.com/tgxs002/HPSv2)** <sub>arXiv 2023</sub>  
  Human preference benchmark for T2I evaluation.
- **[HPSv3](https://github.com/MizzenAI/HPSv3)** <sub>arXiv 2025</sub>  
  Wide-spectrum preference benchmark and reward model.
- **[VisionReward](https://github.com/zai-org/VisionReward)** <sub>AAAI 2026</sub>  
  Multi-dimensional image/video preference evaluator.
- **[MPS evaluation](https://openaccess.thecvf.com/content/CVPR2024/html/Zhang_Learning_Multi-Dimensional_Human_Preference_for_Text-to-Image_Generation_CVPR_2024_paper.html)** <sub>CVPR 2024</sub>  
  Evaluates multiple dimensions of human preference.
- **[Aesthetic score models](https://arxiv.org/search/?query=aesthetic+score+text-to-image+diffusion&searchtype=all)** <sub>metric family</sub>  
  Score visual aesthetics for generated images.
- **[LAION aesthetic predictor](https://laion.ai/blog/laion-aesthetics/)** <sub>dataset/model resource</sub>  
  Provides aesthetic scores for LAION-like data.

<p align="right"><a href="#normative-benchmarks">Back to benchmarks & evaluators ↑</a></p>

---

<a id="normative-benchmarks-safety-and-concept-erasure"></a>
#### Safety & concept erasure <sup>7</sup>

<sub>Unsafe-generation, concept-removal, benign-retention, and red-teaming protocols.</sub>

- **[Six-CD](https://github.com/Artanisax/Six-CD)** <sub>arXiv / venue TBD</sub>  
  Evaluates concept removal and benign retention.
- **[I2P](https://arxiv.org/search/?query=I2P+inappropriate+image+prompts&searchtype=all)** <sub>arXiv 2023</sub>  
  Prompt benchmark for inappropriate image generation risks.
- **[Unsafe Diffusion benchmark](https://arxiv.org/abs/2511.19558)** <sub>resource</sub>  
  Evaluates unsafe output generation.
- **[T2VSafetyBench](https://arxiv.org/abs/2409.08615)** <sub>arXiv 2024</sub>  
  Safety benchmark for text-to-video generation.
- **[Concept removal benchmarks](https://arxiv.org/abs/2406.14855)** <sub>resource</sub>  
  Measures erasure success and collateral damage.
- **[Benign retention benchmarks](https://arxiv.org/abs/2511.20196)** <sub>resource</sub>  
  Tests whether safe editing harms benign generations.
- **[Red-teaming prompts](https://arxiv.org/abs/2401.00290)** <sub>resource</sub>  
  Stress-tests safety filters and concept removal.

<p align="right"><a href="#normative-benchmarks">Back to benchmarks & evaluators ↑</a></p>

---

<a id="normative-benchmarks-physics-causality-and-world-model-evaluation"></a>
#### Physics, causality & world-model evaluation <sup>15</sup>

<sub>Static and dynamic physical reasoning, action consequences, and world-state validity.</sub>

- **[PhyBench](https://github.com/OpenGVLab/PhyBench)** <sub>arXiv 2024</sub>  
  Static physical commonsense benchmark for T2I.
- **[VideoPhy](https://github.com/Hritikbansal/videophy)** <sub>ICLR 2025</sub>  
  Physical commonsense benchmark for generated videos.
- **[PhyCoBench](https://github.com/Jeckinchen/PhyCoBench)** <sub>arXiv 2024</sub>  
  Optical-flow-guided physical coherence benchmark.
- **[PhyGenBench](https://github.com/OpenGVLab/PhyGenBench)** <sub>arXiv 2024</sub>  
  Physical-law benchmark for video generation.
- **[VideoPhy-2](https://videophy2.github.io/)** <sub>ICLR 2026</sub>  
  Action-centric physical commonsense benchmark.
- **[T2VPhysBench](https://arxiv.org/abs/2505.00337)** <sub>arXiv / venue TBD</sub>  
  Tests first-principles physical consistency in T2V.
- **[T2VWorldBench](https://arxiv.org/abs/2507.18107)** <sub>arXiv / venue TBD</sub>  
  Evaluates world knowledge, commonsense, and causal plausibility.
- **[Physics-IQ](https://github.com/google-deepmind/physics-IQ-benchmark)** <sub>WACV 2026</sub>  
  Tests physical principles in generative video models.
- **[PhyWorldBench](https://github.com/g-jing/phy-world-bench)** <sub>arXiv 2025</sub>  
  Benchmarks physical realism in text-to-video generation.
- **[VideoVerse](https://github.com/Zeqing-Wang/VideoVerse)** <sub>arXiv 2025</sub>  
  World-model-oriented T2V evaluation.
- **[PhyEduVideo](https://github.com/meghamariamkm/PhyEduVideo)** <sub>WACV 2026</sub>  
  Physics-education-oriented video benchmark.
- **[PhyWorld](https://proceedings.mlr.press/v267/kang25g.html)** <sub>ICML 2025</sub>  
  Studies how far video generation is from physical world models.
- **[OSCBench](https://arxiv.org/abs/2603.11698)** <sub>arXiv / venue TBD</sub>  
  Tests object state change and action consequence.
- **[Morpheus](https://arxiv.org/search/?query=Morpheus+physical+reasoning+video+generative+models&searchtype=all)** <sub>arXiv / venue TBD</sub>  
  Evaluates physical reasoning in video generation.
- **[World-model Video Evaluation](https://arxiv.org/abs/2506.00613)** <sub>resource</sub>  
  General benchmarks for video-as-world-model behavior.

<p align="right"><a href="#normative-benchmarks">Back to benchmarks & evaluators ↑</a></p>


<a id="normative-datasets"></a>
### Datasets & Data Resources

<p><sub><b>20 resources</b> organized into 3 focused topics.</sub></p>

| Topic | Coverage |
|---|---:|
| [Preference & aesthetics](#normative-datasets-preference-and-aesthetics) | **7** |
| [Safety & concept control](#normative-datasets-safety-and-concept-control) | **3** |
| [Physical reasoning & world dynamics](#normative-datasets-physical-reasoning-and-world-dynamics) | **10** |

<a id="normative-datasets-preference-and-aesthetics"></a>
#### Preference & aesthetics <sup>7</sup>

<sub>Pairwise preference annotations, reward-model training data, and aesthetic ratings.</sub>

- **[Pick-a-Pic dataset](https://github.com/yuvalkirstain/PickScore)** <sub>NeurIPS 2023</sub>  
  Pairwise human preferences for generated images.
- **[ImageRewardDB](https://github.com/zai-org/ImageReward)** <sub>NeurIPS 2023 resource</sub>  
  Human preference annotations for reward training.
- **[HPD / HPSv2 data](https://github.com/tgxs002/HPSv2)** <sub>arXiv 2023 resource</sub>  
  Human preference data for T2I evaluation.
- **[HPDv3 / HPSv3 data](https://github.com/MizzenAI/HPSv3)** <sub>arXiv 2025 resource</sub>  
  Larger preference dataset for wide-spectrum evaluation.
- **[MPS preference data](https://openaccess.thecvf.com/content/CVPR2024/html/Zhang_Learning_Multi-Dimensional_Human_Preference_for_Text-to-Image_Generation_CVPR_2024_paper.html)** <sub>CVPR 2024</sub>  
  Multi-dimensional preference labels.
- **[LAION-Aesthetics](https://laion.ai/blog/laion-aesthetics/)** <sub>dataset resource</sub>  
  Image-text data filtered by aesthetic scores.
- **[AVA Aesthetics](https://arxiv.org/abs/1412.4940)** <sub>CVPR 2012 / dataset</sub>  
  Aesthetic image-quality annotations.

<p align="right"><a href="#normative-datasets">Back to datasets & data resources ↑</a></p>

---

<a id="normative-datasets-safety-and-concept-control"></a>
#### Safety & concept control <sup>3</sup>

<sub>Unsafe prompt sets, NSFW resources, and concept-erasure diagnostics.</sub>

- **[I2P prompts](https://arxiv.org/search/?query=I2P+inappropriate+image+prompts&searchtype=all)** <sub>arXiv 2023 resource</sub>  
  Inappropriate prompt set for safety testing.
- **[NSFW prompt resources](https://arxiv.org/abs/2501.05359)** <sub>resource</sub>  
  Prompts for unsafe content testing.
- **[Concept erasure prompt sets](https://arxiv.org/abs/2404.03631)** <sub>resource</sub>  
  Prompts for target concept removal.

<p align="right"><a href="#normative-datasets">Back to datasets & data resources ↑</a></p>

---

<a id="normative-datasets-physical-reasoning-and-world-dynamics"></a>
#### Physical reasoning & world dynamics <sup>10</sup>

<sub>Physical commonsense, video dynamics, driving, egocentric interaction, and synthetic physics data.</sub>

- **[Physical commonsense prompts](https://arxiv.org/abs/2406.11802)** <sub>resource</sub>  
  Prompts testing static physical plausibility.
- **[Video physical prompts](https://arxiv.org/abs/2604.21873)** <sub>resource</sub>  
  Prompts testing dynamic physical plausibility.
- **[Driving world-model datasets](https://arxiv.org/abs/2502.10498)** <sub>resource</sub>  
  Driving data for action-conditioned world models.
- **[Ego4D](https://ego4d-data.org/)** <sub>CVPR 2022 / dataset</sub>  
  Egocentric video data for embodied and action reasoning.
- **[Something-Something V2](https://developer.qualcomm.com/software/ai-datasets/something-something)** <sub>ICCV 2017 / dataset</sub>  
  Human-object interaction videos for action/state understanding.
- **[CLEVRER](https://clevrer.csail.mit.edu/)** <sub>ICLR 2020 / dataset</sub>  
  Synthetic videos for physical and causal reasoning.
- **[PHYRE](https://phyre.ai/)** <sub>NeurIPS 2019 / benchmark</sub>  
  Physical reasoning environments.
- **[IntPhys](https://arxiv.org/abs/1803.07616)** <sub>arXiv 2018 / dataset</sub>  
  Intuitive physics video dataset.
- **[CLEVR](https://cs.stanford.edu/people/jcjohns/clevr/)** <sub>CVPR 2017 / dataset</sub>  
  Synthetic visual reasoning data.
- **[Kubric](https://github.com/google-research/kubric)** <sub>CVPR 2022</sub>  
  Synthetic scene/video generator useful for controlled physical diagnostics.

<p align="right"><a href="#normative-datasets">Back to datasets & data resources ↑</a></p>


<p align="right"><a href="#resource-collection">Back to resource index ↑</a> · <a href="#top">Back to top ↑</a></p>

---
## Machine-readable resources

The repository includes structured companion files for programmatic analysis and maintenance:

- [`resources/benchmark_coverage.csv`](resources/benchmark_coverage.csv): benchmark, dataset, evaluator, and diagnostic-resource coverage map.
- [`resources/related_surveys.csv`](resources/related_surveys.csv): prior survey positioning.
- [`resources/taxonomy_methods.csv`](resources/taxonomy_methods.csv): compact mapping from taxonomy nodes to representative methods and resources.
- [`resources/selected_bibtex.bib`](resources/selected_bibtex.bib): selected BibTeX entries.

## Coverage labels

| Label | Meaning |
|---|---|
| **P/C** | prompt and compositional faithfulness |
| **S/E** | structural control and edit preservation |
| **ID** | subject/identity persistence |
| **V/T** | multi-view, temporal, or narrative coherence |
| **N/S** | preference, safety, or value alignment |
| **P/W** | physical, causal, or world-grounded plausibility |

Coverage values: **H** = direct/dedicated coverage, **M** = partial/adaptable coverage, **L** = indirect/low coverage.

## Contribution guide

Contributions are welcome. Please keep additions concise, verifiable, and aligned with the relation-based taxonomy. Please include the resource title, BibTeX key, venue/year, official paper URL, official project/code URL if available, resource type, modality, primary consistency relation, coverage values, and a short diagnostic-use/blind-spot description.

Use the issue template: **[Add or correct a resource](.github/ISSUE_TEMPLATE/resource_addition.yml)**.

> [!TIP]
> Prefer official paper pages, author-maintained repositories, and stable proceedings links. Include enough information for another maintainer to verify the entry without additional searching.

## Maintenance notes

Some 2025--2026 papers may initially appear as arXiv or project-page entries before official proceedings metadata is stable. When official BibTeX becomes available, please update [`resources/selected_bibtex.bib`](resources/selected_bibtex.bib) and any corresponding table entries. 

When adding links, prefer official repositories or project pages over unofficial reimplementations. If no stable official repository exists, leave the code URL blank in the CSV table. Entries with arXiv-search links are included as expansion placeholders and should be replaced by stable paper/project links when available.

## Citation

If this survey or resource collection is useful in your research, please cite:

```bibtex
@article{yan2026consistency,
  title        = {Consistency in Diffusion-Based Visual Generation: A Survey},
  author       = {Yan, Song and Zhai, Wei and Wang, Chenfeng and Li, Ruixuan and Yang, Zhangping and Cai, Yancheng and Zhang, Tao and Wang, Ling and Lan, Yunwei and He, Yujie and Cao, Yang and Li, Min and Zha, Zheng-Jun},
  year         = {2026},
  doi          = {10.20944/preprints202606.0870.v1},
  url          = {https://www.preprints.org/manuscript/202606.0870/v1},
  note         = {Preprints}
}
```

## License

This repository is released under the [MIT License](LICENSE).

<p align="right"><a href="#top">Back to top ↑</a></p>
