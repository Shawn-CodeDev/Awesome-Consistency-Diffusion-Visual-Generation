# Recent papers and evidence register

[Return to the survey](../README.md)

<a id="recent-literature"></a>
## Recent literature · 2025–2026

**274 distinct papers · 218 first posted in 2026 · 56 first posted in 2025**<br>
Research snapshot: **2026-11-25**. Dates below are first arXiv submission dates, not conference publication dates.

[JSON](../resources/recent_papers.json) · [CSV](../resources/recent_papers.csv) · [BibTeX, abbreviated authors](../resources/recent_papers.bib) · [Evidence register](../docs/recent-papers.md#evidence-register) · [Scope and limitations](../docs/research-notes.md)

> **Reading note.** Titles, dates and short summaries were checked against original arXiv records or their indexed abstracts. Conference status and empirical results were not comprehensively audited. The three-relation assignments are editorial annotations under this survey's taxonomy. A method and its associated benchmark are counted once when they share one paper.

| Primary relation | Papers in this update | Browse |
|:--|--:|:--|
| **External** | 75 | [External consistency](#recent-external) |
| **Internal** | 103 | [Internal consistency](#recent-internal) |
| **Normative** | 96 | [Normative consistency](#recent-normative) |

Within each topic, the most recently posted papers appear first. **Paper titles link to the original arXiv record**; optional code/project links are author-provided discovery links, not a deployment or availability guarantee.

<a id="recent-external"></a>
### 01 · External consistency

#### Image editing and in-context generation

| First posted | Paper and resources | Consistency focus |
|:--|:--|:--|
| 2026-11-22 | **[Seeing vs. Knowing](https://arxiv.org/abs/2611.29542)**<br><sub>Method · Image / 3D · also Internal</sub> | Trains on conflicting photo and 3D cues, then steers object edits to preserve visible appearance while following pose and hidden-surface geometry. |
| 2026-11-20 | **[ProStyle / ReConStyle](https://arxiv.org/abs/2611.27360)**<br><sub>Method + Dataset + Benchmark · Image · also Internal</sub> | Learns a content-suppressed style prior and a reference-detail residual; ReConStyle distinguishes target-content fidelity from reference leakage. |
| 2026-11-17 | **[SARA / Kiss3000](https://arxiv.org/abs/2611.28101)**<br><sub>Method + Dataset + Benchmark · Image · also Internal</sub> | Uses scale-aware attention to mannequin and fabric references, with zoom-crop evaluation for fine garment detail preservation. |
| 2026-11-16 | **[PromptPack](https://arxiv.org/abs/2611.21865)**<br><sub>Method · Image</sub> | Keeps synthesis changes within designated regions and assigns edit concepts to locations using training-free guidance for diffusion editors. |
| 2026-11-16 | **[RAGE](https://arxiv.org/abs/2611.21177)**<br><sub>Method · Image</sub> | Gates flow-based image updates to preserve non-edited source areas without requiring inference-time masks. |
| 2026-11-14 | **[SearchChord](https://arxiv.org/abs/2611.19076)**<br><sub>Method + Benchmark · Image</sub> | Preselects promising prompt-seed edits and recomposes weighted latent fields to balance text alignment with preservation of unchanged regions. |
| 2026-11-09 | **[Latent Fusion](https://arxiv.org/abs/2611.18727)**<br><sub>Method · Image</sub> | Revisits channel-wise image conditioning in a flow editor for appearance changes that should retain the original scene layout. |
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

[Back to recent-literature navigation](#recent-literature)

#### Compositionality and spatial grounding

| First posted | Paper and resources | Consistency focus |
|:--|:--|:--|
| 2026-11-20 | **[PP-CFG / NegElement-1K](https://arxiv.org/abs/2611.27266)**<br><sub>Method + Benchmark · Image / Video · also Normative</sub> | Separates positive and negative conditioning in a few-step student and benchmarks requested removal under negative prompts. |
| 2026-11-13 | **[Structural Self-Teaching](https://arxiv.org/abs/2611.18261)**<br><sub>Method · Image · also Internal</sub> | Uses a unified model's visual understanding path to supervise diffusion generation on object, attribute and spatial composition. |
| 2026-10-31 | **[ODC](https://arxiv.org/abs/2611.00819)**<br><sub>Method · Image</sub> | Diagnoses prompt-image drift from an initial sample and refines text conditioning through orthogonal correction for a second generation pass. |
| 2026-10-31 | **[Conditional Object Composition](https://arxiv.org/abs/2611.00804)**<br><sub>Method · Image · also Internal</sub> | Adds a selected object to an existing multi-object scene using training-free layout-guided inpainting to preserve and align earlier content. |
| 2026-05-27 | **[BiDPO / BiComp](https://arxiv.org/abs/2605.28615)**<br><sub>Method + Dataset · Image · also Normative</sub> | Combines image-text preference optimization, compositional preference data and region-level guidance for prompt fidelity. |
| 2026-03-23 | **[SpatialReward / SpatRelBench](https://arxiv.org/abs/2603.22228)**<br><sub>Evaluator + Benchmark · Image · also Normative</sub> | Grounds spatial reward judgments in decomposed prompts and detected objects; introduces SpatRelBench for fine-grained spatial evaluation. |
| 2026-03-06 | **[StruVis](https://arxiv.org/abs/2603.06032)**<br><sub>Method · Image</sub> | Uses structured visual representations as intermediate reasoning states to improve prompt interpretation before image generation. |
| 2026-01-21 | **[Iterative refinement](https://arxiv.org/abs/2601.15286)**<br><sub>Method · Image</sub><br>[Project](https://iterative-img-gen.github.io/) | Uses a vision-language critic to guide sequential corrections of objects, attributes and relations during test-time generation. |

[Back to recent-literature navigation](#recent-literature)

#### Typography and text rendering

| First posted | Paper and resources | Consistency focus |
|:--|:--|:--|
| 2026-05-19 | **[TextAlign](https://arxiv.org/abs/2605.19320)**<br><sub>Method · Image · also Normative</sub> | Decomposes rendering defects into global, word and glyph levels to supply hierarchical rewards for preference alignment. |
| 2026-03-07 | **[TIQA / ANTIQA](https://arxiv.org/abs/2603.07119)**<br><sub>Evaluator + Dataset · Image · also Normative</sub> | Evaluates perceptual quality of rendered text with human-labeled crops and images rather than relying only on OCR correctness. |
| 2026-02-24 | **[TextPecker](https://arxiv.org/abs/2602.20903)**<br><sub>Method + Dataset · Image · also Normative</sub> | Uses character-level structural anomaly supervision to make text-rendering rewards sensitive to malformed glyphs and distortions. |
| 2026-01-02 | **[FreeText](https://arxiv.org/abs/2601.00535)**<br><sub>Method · Image</sub> | Separates text-region localization from glyph injection to improve visual text rendering without retraining the generator. |
| 2025-08-04 | **[Qwen-Image](https://arxiv.org/abs/2508.02324)**<br><sub>Method · Image · also Internal</sub> | Combines multilingual text-rendering training with semantic and reconstructive image encodings for editing fidelity. |

[Back to recent-literature navigation](#recent-literature)

#### Structural and camera control

| First posted | Paper and resources | Consistency focus |
|:--|:--|:--|
| 2026-11-18 | **[Target-Consistent Action Guidance](https://arxiv.org/abs/2611.24222)**<br><sub>Method · Video · also Internal/Normative</sub> | Uses an optimal-transport objective to improve agreement between conditioning actions and predicted futures in one-pass drifting world models. |
| 2026-11-17 | **[Code World Model 2.0](https://arxiv.org/abs/2611.22925)**<br><sub>Method · Video · also Internal</sub> | Uses explicit world-state proxies to control a low-latency video renderer across varied interaction representations. |
| 2026-11-05 | **[Householder Motion Embedding](https://arxiv.org/abs/2611.07294)**<br><sub>Method · Video · also Internal</sub> | Introduces motion-conditioned cross-frame noise correlations while preserving each frame's Gaussian noise distribution. |
| 2026-11-04 | **[TouchéWorld](https://arxiv.org/abs/2611.06061)**<br><sub>Method · Video · also Internal</sub> | Aligns hand and camera conditions with egocentric frames for causal interactive generation under joint control. |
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
| 2026-11-20 | **[Refrain / DurMix-300K](https://arxiv.org/abs/2611.27806)**<br><sub>Method + Dataset · Video · also Internal</sub> | Reconstructs consistent multi-shot footage from independently perturbed references to learn shared style, identity and content despite varied clip durations. |
| 2026-11-10 | **[TaoMate-R1](https://arxiv.org/abs/2611.14307)**<br><sub>Method · Video · also Internal</sub> | Uses separate adapters for establishing and continuing a scene, with evaluation of continuity under changing multi-reference streaming instructions. |
| 2026-10-01 | **[MemComposer](https://arxiv.org/abs/2610.01884)**<br><sub>Method · Video · also Internal</sub> | MemComposer builds entity-centric memory from user footage and retrieves shot-specific references to ground generated B-roll in collection identities, settings and style. |

[Back to recent-literature navigation](#recent-literature)

#### Temporally consistent video editing

| First posted | Paper and resources | Consistency focus |
|:--|:--|:--|
| 2026-11-17 | **[Causal Dioramas](https://arxiv.org/abs/2611.28098)**<br><sub>Method · Video · also Internal/Normative</sub> | Uses graph interventions and reused noise to revise relevant video concepts while preserving the unaffected source content. |
| 2026-11-17 | **[Motion-Aware Reward Modeling](https://arxiv.org/abs/2611.22495)**<br><sub>Method + Benchmark · Video · also Internal/Normative</sub> | Diagnoses motion collapse in reward-guided video editing and trains a reward model that observes inter-frame changes as well as appearance. |
| 2026-11-02 | **[MoviEdit / MoviEdit-Bench](https://arxiv.org/abs/2611.02737)**<br><sub>Method + Dataset + Benchmark · Video · also Internal</sub><br>[Project](https://multi-shot-edit.github.io/) | Builds a globally coherent compressed editing draft before autoregressive refinement, with paired multi-shot editing data and a dedicated evaluation benchmark. |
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
| 2026-11-13 | **[InfiHall-Bench](https://arxiv.org/abs/2611.18053)**<br><sub>Benchmark · Image</sub> | Tests object and attribute hallucination in visual autoregressive image generators; included as an evaluation counterpart to diffusion benchmarks. |
| 2026-11-11 | **[Structural Counting Verifier Audit](https://arxiv.org/abs/2611.15433)**<br><sub>Benchmark · Image</sub> | Audits how verifier choice and protocol affect object and substructure counting scores in text-to-image outputs. |
| 2026-11-06 | **[T2I-NSI](https://arxiv.org/abs/2611.09304)**<br><sub>Benchmark · Image</sub> | Pairs negated prompts with positive counterparts to separate concept suppression failures across linguistic forms and target categories. |
| 2026-11-02 | **[CAST-Bench](https://arxiv.org/abs/2611.05422)**<br><sub>Benchmark · Video / Audio · also Internal</sub> | Checks whether requested sounds match the right visible source and action timing across single-shot and multi-shot generated video. |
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
| 2026-11-19 | **[MultiBinder](https://arxiv.org/abs/2611.26164)**<br><sub>Method · Video · also External</sub> | Binds text entity phrases to visual references to reduce identity leakage between subjects in personalized video. |
| 2026-11-16 | **[Trait Collapse](https://arxiv.org/abs/2611.20381)**<br><sub>Method + Benchmark · Image · also External/Normative</sub> | Evaluates whether recurring characters behave consistently with personality traits across scenes rather than only preserving their visual appearance. |
| 2026-11-12 | **[TokenStream](https://arxiv.org/abs/2611.16897)**<br><sub>Method · Video · also External</sub> | Composes independently learned subject adapters with token-level guidance to reduce identity mixing in personalized videos. |
| 2026-11-11 | **[WaveletLoRA](https://arxiv.org/abs/2611.15617)**<br><sub>Method · Image · also External</sub> | Separates subject content and style with frequency-aware adaptation so they can be recombined in personalized generation. |
| 2026-11-05 | **[IDPrior](https://arxiv.org/abs/2611.07941)**<br><sub>Method · Image</sub> | Learns a diffusion prior over identity embeddings and reuses each sampled identity to condition multiple facial image generations. |
| 2026-11-04 | **[Chronos](https://arxiv.org/abs/2611.05893)**<br><sub>Method · Video · also External</sub> | Anchors prompts and visual conditions over sequential actions to retain facial identity without freezing motion. |
| 2026-10-25 | **[ReMoVe](https://arxiv.org/abs/2611.18666)**<br><sub>Method · Video / 3D · also External</sub> | Refines a generator's preliminary human motion into mesh and depth guidance to stabilize identity, deformation and scene geometry. |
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
| 2026-11-19 | **[Zero to Four Views](https://arxiv.org/abs/2611.25389)**<br><sub>Method · Image / 3D · also External/Normative</sub> | Generates one panoramic scene from zero to four perspective references and applies preference RL in unobserved regions. |
| 2026-11-18 | **[UltraTex](https://arxiv.org/abs/2611.24941)**<br><sub>Method · Image / 3D · also Normative</sub> | Uses multi-view diffusion and material priors to synthesize physically based textures with consistent appearance and surface cues. |
| 2026-11-18 | **[StrideWorld](https://arxiv.org/abs/2611.24408)**<br><sub>Benchmark · Video / 3D · also External/Normative</sub> | Tests physical scene rigidity and repeatability of commanded actions in interactive video world models with controlled reference measurements. |
| 2026-11-16 | **[Global-Local Proxy Attention](https://arxiv.org/abs/2611.20703)**<br><sub>Method · Image / 3D</sub> | Exchanges lightweight shared proxy tokens across views and refines local features to keep synthesized RGB views and normals consistent. |
| 2026-11-14 | **[Multi-Zoom Map Generation](https://arxiv.org/abs/2611.19576)**<br><sub>Method + Dataset · Image</sub> | Models map tiles at different zoom levels as a sequence to preserve content across aerial-image-derived maps. |
| 2026-11-06 | **[Align3D](https://arxiv.org/abs/2611.08861)**<br><sub>Method · Image / 3D · also External/Normative</sub> | Conditions layout diffusion on image and scene-graph evidence, distinguishing fidelity in observed regions from plausibility beyond view. |
| 2026-11-04 | **[RouTex](https://arxiv.org/abs/2611.06070)**<br><sub>Method · Image / 3D · also External</sub> | Routes multi-view texture references using positional encodings and combines local and global attention to retain cross-view fidelity. |
| 2026-11-02 | **[UniCross3D](https://arxiv.org/abs/2611.02631)**<br><sub>Method · Image / 3D · also Normative</sub> | Regularizes geometry across generated views and aligns appearance with predicted normals for single-image 3D generation. |
| 2026-10-31 | **[X-World 1.6](https://arxiv.org/abs/2611.00596)**<br><sub>Method + Benchmark · Video / 3D · also External/Normative</sub> | Generates controlled driving scenarios with consistency across cameras and over causal rollouts, and introduces a dedicated evaluation suite. |
| 2026-10-26 | **[OmniShowcase](https://arxiv.org/abs/2610.35684)**<br><sub>Method + Dataset + Benchmark · Video / 3D · also External</sub><br>[Code](https://github.com/justin4ai/OmniShowcase) · [Project](https://justin4ai.github.io/OmniShowcase/) | Conditions video diffusion on reconstructed surface-normal turntables and geometry-consistent training videos; ShowcaseBench evaluates identity and 3D consistency across camera paths. |
| 2026-10-23 | **[CompMVR](https://arxiv.org/abs/2610.32800)**<br><sub>Method + Dataset · Image / 3D · also External</sub> | Jointly restores compressed multiview observations with compression priors and cross-view correspondences to preserve geometry for reconstruction and novel-view synthesis. |
| 2026-10-08 | **[WorldAlign](https://arxiv.org/abs/2610.12382)**<br><sub>Method + Evaluator · Video · also Normative</sub><br>[Project](https://worldalign.github.io/) | Separates static-region geometric rewards from dynamic-subject checklist rewards to improve 4D coherence without favoring nearly motionless videos. |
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
| 2025-06-04 | **[Voyager](https://arxiv.org/abs/2506.04225)**<br><sub>Method · Video / 3D · also External</sub> | Jointly generates aligned RGB and depth while maintaining a culled world cache for camera-controlled, geometrically coherent scene exploration. |

[Back to recent-literature navigation](#recent-literature)

#### Multi-shot narratives and persistent memory

| First posted | Paper and resources | Consistency focus |
|:--|:--|:--|
| 2026-11-23 | **[Lyris](https://arxiv.org/abs/2611.31239)**<br><sub>Method · Video / 3D · also External</sub> | Combines persistent point-cloud memory with editable 3D layouts for unobserved areas to keep long camera-controlled walkthroughs consistent on return. |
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
| 2026-10-16 | **[Momentum](https://arxiv.org/abs/2610.23423)**<br><sub>Method · Video / 3D · also Normative</sub> | Uses synchronized reference-camera video as evolving scene memory so dynamic objects can reappear consistently after leaving view. |
| 2026-10-12 | **[World-T3](https://arxiv.org/abs/2610.17434)**<br><sub>Method · Video / 3D · also External</sub> | Updates compact pose-keyed test-time memory and retrieves past scene features to improve persistent spatial recall during long rollouts. |
| 2026-10-12 | **[REEL](https://arxiv.org/abs/2610.16632)**<br><sub>Method + Dataset + Benchmark · Video · also External</sub> | Trains a generator-agnostic visual-memory planner through supervised and multi-shot reinforcement learning; REEL-Bench tests identity persistence and intended state changes. |
| 2026-05-26 | **[ReCA / MSVE-Bench](https://arxiv.org/abs/2605.26525)**<br><sub>Method + Benchmark · Video · also External</sub><br>[Project](https://reca.vmv.re) | Allocates planning and generation context hierarchically to preserve observed state while extending a source clip into multiple shots. |
| 2026-05-19 | **[MSAVBench](https://arxiv.org/abs/2605.20183)**<br><sub>Benchmark · Video / Audio · also External</sub> | Evaluates video, audio, shots and references with adaptive segmentation and tool-grounded evidence for multi-shot audio-video generation. |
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
| 2025-03-19 | **[VideoGen-of-Thought](https://arxiv.org/abs/2503.15138)**<br><sub>Method · Video · also External</sub> | Combines storyline planning, identity-aware cross-shot propagation and latent transitions for coherent multi-shot video generation. |

[Back to recent-literature navigation](#recent-literature)

#### Long-horizon video generation

| First posted | Paper and resources | Consistency focus |
|:--|:--|:--|
| 2026-11-20 | **[V2VFusion](https://arxiv.org/abs/2611.27063)**<br><sub>Method · Video · also External</sub> | Fuses degraded source videos using sequence-level latent diffusion and text-conditioned control to maintain temporal coherence. |
| 2026-11-19 | **[FreqSync](https://arxiv.org/abs/2611.26098)**<br><sub>Method · Video · also External</sub><br>[Project](https://yipanxu-22.github.io/FreqSync-project/) | Routes information by temporal frequency across contiguous prompt segments and reduces discontinuities with overlap correction. |
| 2026-11-19 | **[Streaming-AAA](https://arxiv.org/abs/2611.26040)**<br><sub>Method · Video · also External</sub><br>[Project](https://streamingaaa.github.io/) | Combines long-horizon training and phase-specific distillation for interactive game-video generation, including qualitative camera-away checks. |
| 2026-11-16 | **[Reference Forcing](https://arxiv.org/abs/2611.21559)**<br><sub>Method · Video · also External</sub> | Uses region-guided reference correction to limit long-video foreground and background drift while maintaining natural motion. |
| 2026-11-06 | **[Trajectory Forcing](https://arxiv.org/abs/2611.09096)**<br><sub>Method · Video</sub> | Conditions subsequent video chunks on intermediate denoising trajectories rather than only the previously generated output. |
| 2026-11-01 | **[Learning-to-Memorize](https://arxiv.org/abs/2611.01858)**<br><sub>Method · Video</sub> | Learns frame importance, memory replacement and degradation-aware context handling to retain useful history within a fixed KV-cache budget. |
| 2026-11-01 | **[dKV Forcing](https://arxiv.org/abs/2611.01648)**<br><sub>Method · Video</sub> | Trains dedicated differentiable cache-writing parameters on future segment reads to improve long-horizon generation without sharing all write and generation updates. |
| 2026-10-31 | **[Commit Forcing](https://arxiv.org/abs/2611.00937)**<br><sub>Method + Analysis · Video</sub> | Separates denoising context from KV-cache committing context and restricts committing to a preceding-block chain to reduce subject and scene drift. |
| 2026-10-13 | **[SMART](https://arxiv.org/abs/2610.19257)**<br><sub>Method · Video · also External</sub><br>[Project](https://eren-cetin.github.io/SMART/) | Uses camera-addressed constant-size slot memory and confidence-conditioned diffusion to recall previously observed scenes when the camera returns. |
| 2026-10-08 | **[Memory Forcing](https://arxiv.org/abs/2610.11756)**<br><sub>Method · Video</sub> | Partitions fixed-capacity memory into sink, archive and working banks, with bank-aware positional encoding to retain intermediate events and returning subjects. |
| 2026-10-05 | **[Keepsake](https://arxiv.org/abs/2610.06588)**<br><sub>Method · Video · also External</sub> | Uses a pose-appearance graph to reassess redundant observations and retain distinctive spatial memories under a fixed capacity without retraining the host generator. |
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
| 2026-11-23 | **[SPROUT](https://arxiv.org/abs/2611.31163)**<br><sub>Method · Image</sub> | Predicts the training utility of prompts from text and samples informative batches for preference tuning without additional image rollouts. |
| 2026-11-23 | **[Target-Part Preference Optimization](https://arxiv.org/abs/2611.30472)**<br><sub>Method · 3D · also Internal</sub> | Optimizes preferences between candidate part geometries and adds whole-object supervision to preserve completeness and separation in generated 3D objects. |
| 2026-11-22 | **[PrefLens](https://arxiv.org/abs/2611.29436)**<br><sub>Method · Image</sub> | Builds local preference neighborhoods around human-preferred images using controlled changes that largely preserve the depicted semantics. |
| 2026-11-21 | **[RadAG](https://arxiv.org/abs/2611.28809)**<br><sub>Method · Image · also External</sub> | Perturbs a single attention block to construct a reward-informed guidance reference for diffusion sampling. |
| 2026-11-21 | **[Contrastive Gradient Guidance](https://arxiv.org/abs/2611.28764)**<br><sub>Method · Image · also External</sub> | Combines favored and unfavored diffusion experts at inference to steer a sample toward multiple preferences. |
| 2026-11-20 | **[DeFlowCritic](https://arxiv.org/abs/2611.28265)**<br><sub>Method · Image · also External</sub> | Scores noisy intermediate latents during flow-matching RL to provide dense compositional and aesthetic reward signals. |
| 2026-11-20 | **[Conditional Contrast Regularization](https://arxiv.org/abs/2611.27288)**<br><sub>Method · Image · also External</sub> | Regularizes diffusion RL toward pretrained conditional contrast to preserve generation quality while optimizing task reward. |
| 2026-11-19 | **[Activation Steering in Diffusion RL](https://arxiv.org/abs/2611.26627)**<br><sub>Study / Diagnostic · Image · also External</sub> | Tests how much of pretrained diffusion RL teachers' task-reward gain can be retained with prompt-independent activation offsets. |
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
| 2026-10-12 | **[IsoVRBench / IsoVRM](https://arxiv.org/abs/2610.17234)**<br><sub>Benchmark + Evaluator + Dataset + Method · Video · also External/Internal</sub> | Creates controlled video pairs that isolate one changed property, exposing reward-model blind spots and providing synthetic data for reward and generator training. |
| 2026-10-08 | **[DiffusionART](https://arxiv.org/abs/2610.12572)**<br><sub>Method · Image / Video</sub><br>[Code](https://github.com/vanzll/DiffusionART) | Aggregates scored generations into a reward-guided update direction for online diffusion reinforcement learning. |
| 2026-10-01 | **[iADD](https://arxiv.org/abs/2610.01789)**<br><sub>Method · Image · also External</sub> | Studies diversity effects of timestep-restricted policy updates and uses incremental Feynman-Kac training to balance reward alignment and diversity. |
| 2026-09-03 | **[DM-Align](https://arxiv.org/abs/2609.04283)**<br><sub>Method · Video · also External</sub> | Combines distribution-matching distillation gradients with preference-guided gradients derived from paired or group-sampled video generations. |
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
| 2026-11-16 | **[Example-Based Spatial Guidance](https://arxiv.org/abs/2611.20623)**<br><sub>Method · Image · also External</sub> | Uses user-supplied concept exemplars to localize training-free suppression and reduce disruption to retained image content. |
| 2026-11-14 | **[Mem2Fair](https://arxiv.org/abs/2611.19215)**<br><sub>Method · Video · also External</sub> | Uses feedback from generated videos to steer the distribution of demographic attributes toward specified fairness targets. |
| 2026-11-11 | **[DGSR](https://arxiv.org/abs/2611.15149)**<br><sub>Method · Image / Video · also External</sub> | Reasons over evolving semantic interactions during sampling to suppress unsafe outcomes without indiscriminately removing contextually legitimate concepts. |
| 2026-11-06 | **[Least-Action Concept Erasure Audit](https://arxiv.org/abs/2611.10106)**<br><sub>Study / Diagnostic · Image</sub> | Measures residual concept accessibility to evaluate the robustness of diffusion concept erasure without treating prompt-level tests as exhaustive. |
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
| 2026-11-21 | **[PSC-Gen](https://arxiv.org/abs/2611.28756)**<br><sub>Method · Video · also External</sub> | Plans and verifies physical keyframes, then steers video diffusion with the low-frequency dynamics of their interpolated sequence. |
| 2026-11-20 | **[PhysForce](https://arxiv.org/abs/2611.27164)**<br><sub>Method · Video · also External</sub> | Encodes spatially localized forces and applies supervised and reward-based training to improve video responses to force interventions. |
| 2026-11-12 | **[K2V](https://arxiv.org/abs/2611.17324)**<br><sub>Method · Video · also External</sub> | Separates physical reasoning and keyframe generation from video synthesis to constrain physically plausible motion. |
| 2026-11-12 | **[PhysLoop](https://arxiv.org/abs/2611.16748)**<br><sub>Method · Video</sub> | Uses physics-aware judgments and targeted corrections to improve the physical dynamics of generated video. |
| 2026-11-09 | **[PhysOPSD](https://arxiv.org/abs/2611.12411)**<br><sub>Method · Video</sub> | Uses executable physical simulation as privileged supervision for on-policy distillation of video generation. |
| 2026-11-08 | **[SoftPAT3D](https://arxiv.org/abs/2611.11087)**<br><sub>Method · 3D · also Internal</sub> | Augments text-to-3D scenes with simulation-ready deformable objects and compatible contact with support geometry. |
| 2026-11-03 | **[CounterSketch](https://arxiv.org/abs/2611.04244)**<br><sub>Method + Benchmark · Video · also External</sub> | Uses verified physical trajectories to guide sketch-to-video counterfactual edits and evaluates them on a dedicated benchmark. |
| 2026-11-01 | **[IMPACT](https://arxiv.org/abs/2611.01372)**<br><sub>Method · Video · also External</sub> | Guides image-to-video synthesis with trajectories and dense motion cues derived from calibrated flight and collision dynamics. |
| 2026-10-30 | **[Seeing the Unseen](https://arxiv.org/abs/2611.00293)**<br><sub>Method · Video</sub> | Guides video generation with visible and newly emerging motion derived from learned physical dynamics. |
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
| 2026-11-23 | **[AxE Bench / WBench-plus](https://arxiv.org/abs/2611.30120)**<br><sub>Benchmark · Video · also External</sub> | Pairs agent and environment changes with original conditions to test whether generated videos preserve grounded physical events under novel combinations. |
| 2026-11-22 | **[DriveOddsBench](https://arxiv.org/abs/2611.29275)**<br><sub>Benchmark · Video</sub> | Uses rank calibration of measured driving outcomes to test whether sampled futures match real-world frequencies, rather than merely appearing plausible. |
| 2026-11-22 | **[PhyCoVE](https://arxiv.org/abs/2611.29184)**<br><sub>Benchmark · Video · also External</sub> | Tests localized physical edits against counterfactual references for rigid, elastic and fluid interactions. |
| 2026-11-19 | **[Forced-Response Physics Probe](https://arxiv.org/abs/2611.25626)**<br><sub>Study / Diagnostic · Video</sub> | Compares video world model predictions with nonlinear forced-motion trajectories to distinguish learned dynamics from visually plausible imitation. |
| 2026-11-18 | **[HandWorldBench](https://arxiv.org/abs/2611.24731)**<br><sub>Benchmark · Video · also External/Internal</sub> | Evaluates hand-centric world models for fidelity, instruction following, appearance retention, temporal coherence and physical consistency. |
| 2026-11-18 | **[PhysResponse](https://arxiv.org/abs/2611.24419)**<br><sub>Benchmark · Video · also External</sub> | Varies physical parameters under controlled interventions to measure whether generated motion responds correctly to those changes. |
| 2026-11-10 | **[PhyRubric](https://arxiv.org/abs/2611.13576)**<br><sub>Method + Dataset + Benchmark · Video · also External</sub> | Scores physical and semantic requirements against timestamped evidence using caption-specific rubrics, evaluation videos and a trained judge. |
| 2026-11-01 | **[Physical Surprise Claims Audit](https://arxiv.org/abs/2611.01815)**<br><sub>Study / Diagnostic · Video</sub> | Tests whether apparent physical surprise in video world models can be separated from appearance changes and ordinary prediction difficulty. |
| 2026-10-30 | **[GeoFlip](https://arxiv.org/abs/2610.42002)**<br><sub>Benchmark + Dataset · Video · also External/Internal</sub> | Uses paired geometric interventions with verified reference events to test whether image-conditioned videos predict correct physical outcomes. |
| 2026-10-22 | **[PhysTrace / IntPhys2-Timing](https://arxiv.org/abs/2610.31429)**<br><sub>Evaluator + Dataset · Video · also Internal</sub><br>[Code](https://github.com/PhysTrace/PhysTrace) | Matches history-conditioned physical expectations to video windows to localize violations; adds timed annotations and probes diffusion or flow reconstruction trajectories. |
| 2026-10-19 | **[PVBench](https://arxiv.org/abs/2610.26711)**<br><sub>Benchmark + Evaluator · Video · also External/Internal</sub> | Measures generated-video physical plausibility using object-level geometry, kinematics and conservation-law diagnostics alongside semantic and temporal criteria. |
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

---

<a id="evidence-register"></a>
## Evidence register

This register preserves full titles and the exact primary-source identifiers used in this update. The recorded author is the first author only. Short names in the tables are navigation labels, not replacement bibliographic titles.

### 2611.31239 · Lyris

**Lyris: Layout-Guided Long Video Generation with Persistent 3D Memory**

First author: Wang, Chen. First submitted: 2026-11-23. Source: [arXiv:2611.31239](https://arxiv.org/abs/2611.31239). Checked: 2026-11-25.

Relation: **Internal**; topic: Multi-shot narratives and persistent memory. Secondary relations: External.

Combines persistent point-cloud memory with editable 3D layouts for unobserved areas to keep long camera-controlled walkthroughs consistent on return.

### 2611.31163 · SPROUT

**SPROUT: Predicting Objective-Grounded Prompt Utility for Efficient Text-to-Image Preference Tuning**

First author: Hu, Kangping. First submitted: 2026-11-23. Source: [arXiv:2611.31163](https://arxiv.org/abs/2611.31163). Checked: 2026-11-25.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: none recorded.

Predicts the training utility of prompts from text and samples informative batches for preference tuning without additional image rollouts.

### 2611.30472 · Target-Part Preference Optimization

**Target-Part Preference Optimization for Part-Aware 3D Generation**

First author: Qin, Zishan. First submitted: 2026-11-23. Source: [arXiv:2611.30472](https://arxiv.org/abs/2611.30472). Checked: 2026-11-25.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: Internal.

Optimizes preferences between candidate part geometries and adds whole-object supervision to preserve completeness and separation in generated 3D objects.

### 2611.30120 · AxE Bench / WBench-plus

**AxE: Benchmarking Agent-Environment Generalization of Video World Models via Grounded Events**

First author: Xu, Haiyu. First submitted: 2026-11-23. Source: [arXiv:2611.30120](https://arxiv.org/abs/2611.30120). Checked: 2026-11-25.

Relation: **Normative**; topic: Physical and causal evaluation. Secondary relations: External.

Pairs agent and environment changes with original conditions to test whether generated videos preserve grounded physical events under novel combinations.

### 2611.29542 · Seeing vs. Knowing

**Seeing vs. Knowing: Counterfactual Supervision and Correction for 3D-Aware Object Editing**

First author: Zahng, Jian. First submitted: 2026-11-22. Source: [arXiv:2611.29542](https://arxiv.org/abs/2611.29542). Checked: 2026-11-25.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: Internal.

Trains on conflicting photo and 3D cues, then steers object edits to preserve visible appearance while following pose and hidden-surface geometry.

### 2611.29436 · PrefLens

**Seeing Through Preferences: Recovering Hidden Local Preference Neighborhoods for Text-to-Image Alignment**

First author: Bansal, Pulkit. First submitted: 2026-11-22. Source: [arXiv:2611.29436](https://arxiv.org/abs/2611.29436). Checked: 2026-11-25.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: none recorded.

Builds local preference neighborhoods around human-preferred images using controlled changes that largely preserve the depicted semantics.

### 2611.29417 · MSBench

**MSBench: Benchmarking Script-Controlled Multi-Shot Text-to-Video Generation**

First author: Huang, Tao. First submitted: 2026-11-22. Source: [arXiv:2611.29417](https://arxiv.org/abs/2611.29417). Checked: 2026-11-25.

Relation: **Internal**; topic: Multi-shot narratives and persistent memory. Secondary relations: External.

Uses shot scripts with spans, camera states and transitions to distinguish cross-shot continuity and controllability from general video quality.

### 2611.29275 · DriveOddsBench

**DriveOddsBench: Are Driving Video World Models Aligned with Real-World Odds?**

First author: Liu, Jiaxi. First submitted: 2026-11-22. Source: [arXiv:2611.29275](https://arxiv.org/abs/2611.29275). Checked: 2026-11-25.

Relation: **Normative**; topic: Physical and causal evaluation. Secondary relations: none recorded.

Uses rank calibration of measured driving outcomes to test whether sampled futures match real-world frequencies, rather than merely appearing plausible.

### 2611.29184 · PhyCoVE

**PhyCoVE: Benchmarking Physical Counterfactual Video Editing across Diverse Material Dynamics**

First author: Yue, Conghan. First submitted: 2026-11-22. Source: [arXiv:2611.29184](https://arxiv.org/abs/2611.29184). Checked: 2026-11-25.

Relation: **Normative**; topic: Physical and causal evaluation. Secondary relations: External.

Tests localized physical edits against counterfactual references for rigid, elastic and fluid interactions.

### 2611.28809 · RadAG

**RadAG: Reward-Adversarial Attention Guidance for Efficient Inference-Time Alignment of Diffusion Models**

First author: Jeon, Hyeongchan. First submitted: 2026-11-21. Source: [arXiv:2611.28809](https://arxiv.org/abs/2611.28809). Checked: 2026-11-25.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: External.

Perturbs a single attention block to construct a reward-informed guidance reference for diffusion sampling.

### 2611.28764 · Contrastive Gradient Guidance

**Contrastive Gradient Guidance for Test-Time Multi-Preference Alignment of Diffusion Models**

First author: Lu, Po-Yi. First submitted: 2026-11-21. Source: [arXiv:2611.28764](https://arxiv.org/abs/2611.28764). Checked: 2026-11-25.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: External.

Combines favored and unfavored diffusion experts at inference to steer a sample toward multiple preferences.

### 2611.28756 · PSC-Gen

**PSC-Gen: Physical Sequence Conditioning for Video Generation via Agentic Visual Planning**

First author: Shin, Wonsik. First submitted: 2026-11-21. Source: [arXiv:2611.28756](https://arxiv.org/abs/2611.28756). Checked: 2026-11-25.

Relation: **Normative**; topic: Physics-aware generation. Secondary relations: External.

Plans and verifies physical keyframes, then steers video diffusion with the low-frequency dynamics of their interpolated sequence.

### 2611.28666 · RecallWorld

**RecallWorld: Episodic Memory for Persistent Embodied Video World Models**

First author: Bose, Sarosij. First submitted: 2026-11-21. Source: [arXiv:2611.28666](https://arxiv.org/abs/2611.28666). Checked: 2026-11-25.

Relation: **Internal**; topic: Multi-shot narratives and persistent memory. Secondary relations: External.

Stores jointly reconstructed short episodes as independent 3D scenelets and retrieves by coverage to preserve geometry and appearance when revisiting a scene.

### 2611.28265 · DeFlowCritic

**DeFlowCritic: Dense Latent Reward Alignment for Text-to-Image Flow Matching Models**

First author: Khan, Zeeshan. First submitted: 2026-11-20. Source: [arXiv:2611.28265](https://arxiv.org/abs/2611.28265). Checked: 2026-11-25.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: External.

Scores noisy intermediate latents during flow-matching RL to provide dense compositional and aesthetic reward signals.

### 2611.27806 · Refrain / DurMix-300K

**Refrain: Learning Multi-Shot Consistency from Inconsistent References for A²O Video Generation**

First author: Yan, Hongru. First submitted: 2026-11-20. Source: [arXiv:2611.27806](https://arxiv.org/abs/2611.27806). Checked: 2026-11-25.

Relation: **External**; topic: Reference-conditioned video generation. Secondary relations: Internal.

Reconstructs consistent multi-shot footage from independently perturbed references to learn shared style, identity and content despite varied clip durations.

### 2611.27360 · ProStyle / ReConStyle

**Borrow the Style, Follow the Prompt: Progressive Reference-Guided Stylization**

First author: Lin, Yu. First submitted: 2026-11-20. Source: [arXiv:2611.27360](https://arxiv.org/abs/2611.27360). Checked: 2026-11-25.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: Internal.

Learns a content-suppressed style prior and a reference-detail residual; ReConStyle distinguishes target-content fidelity from reference leakage.

### 2611.27288 · Conditional Contrast Regularization

**Preserving Pretrained CFG Structure in RL for Diffusion Models with Conditional Contrast Regularization**

First author: Zheng, Yunfei. First submitted: 2026-11-20. Source: [arXiv:2611.27288](https://arxiv.org/abs/2611.27288). Checked: 2026-11-25.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: External.

Regularizes diffusion RL toward pretrained conditional contrast to preserve generation quality while optimizing task reward.

### 2611.27266 · PP-CFG / NegElement-1K

**PP-CFG: Polarity-Preserving Guidance for Controllable Few-Step Image and Video Generation**

First author: He, Junyi. First submitted: 2026-11-20. Source: [arXiv:2611.27266](https://arxiv.org/abs/2611.27266). Checked: 2026-11-25.

Relation: **External**; topic: Compositionality and spatial grounding. Secondary relations: Normative.

Separates positive and negative conditioning in a few-step student and benchmarks requested removal under negative prompts.

### 2611.27164 · PhysForce

**PhysForce: Physics-aware Force Control for Interactive Video World Model**

First author: Xu, Xuancheng. First submitted: 2026-11-20. Source: [arXiv:2611.27164](https://arxiv.org/abs/2611.27164). Checked: 2026-11-25.

Relation: **Normative**; topic: Physics-aware generation. Secondary relations: External.

Encodes spatially localized forces and applies supervised and reward-based training to improve video responses to force interventions.

### 2611.27063 · V2VFusion

**V2VFusion: Text-Controlled Video-to-Video Diffusion for Degradation-Aware Video Fusion**

First author: Chen, Jiajun. First submitted: 2026-11-20. Source: [arXiv:2611.27063](https://arxiv.org/abs/2611.27063). Checked: 2026-11-25.

Relation: **Internal**; topic: Long-horizon video generation. Secondary relations: External.

Fuses degraded source videos using sequence-level latent diffusion and text-conditioned control to maintain temporal coherence.

### 2611.28137 · Choose What Returns

**Choose What Returns: Object-Aware KV Memory for Selective Recall in Interactive Video Generation**

First author: Kang, Hyunwook. First submitted: 2026-11-19. Source: [arXiv:2611.28137](https://arxiv.org/abs/2611.28137). Checked: 2026-11-25.

Relation: **Internal**; topic: Multi-shot narratives and persistent memory. Secondary relations: External.

Stores tracked object-region keys and values and retrieves them by instruction to recall a specified subject appearance without restoring irrelevant background.

### 2611.26627 · Activation Steering in Diffusion RL

**RL Post-Training in Diffusion Transformers Is Activation Steering**

First author: Meral, Tuna Han Salih. First submitted: 2026-11-19. Source: [arXiv:2611.26627](https://arxiv.org/abs/2611.26627). Checked: 2026-11-25.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: External.

Tests how much of pretrained diffusion RL teachers' task-reward gain can be retained with prompt-independent activation offsets.

### 2611.26164 · MultiBinder

**MultiBinder: Preventing Multi-Subject Identity Leakage in Personalized Video Generation**

First author: Li, Wei. First submitted: 2026-11-19. Source: [arXiv:2611.26164](https://arxiv.org/abs/2611.26164). Checked: 2026-11-25.

Relation: **Internal**; topic: Subject and identity preservation. Secondary relations: External.

Binds text entity phrases to visual references to reduce identity leakage between subjects in personalized video.

### 2611.26098 · FreqSync

**Frequency-Synchronized Boundary Coupling for Training-Free Multi-Prompt Long Video Generation**

First author: Xu, Yipan. First submitted: 2026-11-19. Source: [arXiv:2611.26098](https://arxiv.org/abs/2611.26098). Checked: 2026-11-25.

Relation: **Internal**; topic: Long-horizon video generation. Secondary relations: External.

Routes information by temporal frequency across contiguous prompt segments and reduces discontinuities with overlap correction.

### 2611.26040 · Streaming-AAA

**Streaming-AAA: Streaming AAA Game Video Generation at High Resolution, High Frame Rate, and Low Latency**

First author: Hu, Zhihao. First submitted: 2026-11-19. Source: [arXiv:2611.26040](https://arxiv.org/abs/2611.26040). Checked: 2026-11-25.

Relation: **Internal**; topic: Long-horizon video generation. Secondary relations: External.

Combines long-horizon training and phase-specific distillation for interactive game-video generation, including qualitative camera-away checks.

### 2611.25626 · Forced-Response Physics Probe

**Physical Laws without Physics Loss? Probing Learned Dynamics in Video World Models through Forced Response**

First author: Li, Yutao. First submitted: 2026-11-19. Source: [arXiv:2611.25626](https://arxiv.org/abs/2611.25626). Checked: 2026-11-25.

Relation: **Normative**; topic: Physical and causal evaluation. Secondary relations: none recorded.

Compares video world model predictions with nonlinear forced-motion trajectories to distinguish learned dynamics from visually plausible imitation.

### 2611.25620 · CaT-Movie

**CaT-Movie: Balancing Global Planning and Local Rendering for Long Multi-Shot Video Generation**

First author: Lu, Jinpeng. First submitted: 2026-11-19. Source: [arXiv:2611.25620](https://arxiv.org/abs/2611.25620). Checked: 2026-11-25.

Relation: **Internal**; topic: Multi-shot narratives and persistent memory. Secondary relations: External.

Combines story-level planning and local-window rendering to maintain narrative progression and recurring visual identity over many shots.

### 2611.25457 · CANDOR

**CANDOR: Contrastive Self-Denoising Rewards for Label-Free Text-to-Image Post-Training**

First author: Lee, Junhyeok. First submitted: 2026-11-19. Source: [arXiv:2611.25457](https://arxiv.org/abs/2611.25457). Checked: 2026-11-25.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: External.

Uses the improvement in conditional relative to unconditional denoising as a self-generated reward signal for prompt fidelity.

### 2611.25389 · Zero to Four Views

**Zero to Four Views: Unified Panorama Generation and Preference RL for Unobserved Regions**

First author: Hong, Rui. First submitted: 2026-11-19. Source: [arXiv:2611.25389](https://arxiv.org/abs/2611.25389). Checked: 2026-11-25.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: External, Normative.

Generates one panoramic scene from zero to four perspective references and applies preference RL in unobserved regions.

### 2611.24941 · UltraTex

**UltraTex: Aligning Physical Knowledge for High-Fidelity PBR Texture Generation**

First author: Bao, Jingzhi. First submitted: 2026-11-18. Source: [arXiv:2611.24941](https://arxiv.org/abs/2611.24941). Checked: 2026-11-25.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: Normative.

Uses multi-view diffusion and material priors to synthesize physically based textures with consistent appearance and surface cues.

### 2611.24731 · HandWorldBench

**HandWorldBench: A Unified Benchmark for Hand-Centric World Models**

First author: Wang, Zhaolu. First submitted: 2026-11-18. Source: [arXiv:2611.24731](https://arxiv.org/abs/2611.24731). Checked: 2026-11-25.

Relation: **Normative**; topic: Physical and causal evaluation. Secondary relations: External, Internal.

Evaluates hand-centric world models for fidelity, instruction following, appearance retention, temporal coherence and physical consistency.

### 2611.24419 · PhysResponse

**PhysResponse: Probing the Physics of Video Generation with Controlled Interventions**

First author: Li, Yuhan. First submitted: 2026-11-18. Source: [arXiv:2611.24419](https://arxiv.org/abs/2611.24419). Checked: 2026-11-25.

Relation: **Normative**; topic: Physical and causal evaluation. Secondary relations: External.

Varies physical parameters under controlled interventions to measure whether generated motion responds correctly to those changes.

### 2611.24408 · StrideWorld

**StrideWorld: Benchmarking Scene Rigidity and Action Consistency in Interactive Video World Model**

First author: Wang, Chuang. First submitted: 2026-11-18. Source: [arXiv:2611.24408](https://arxiv.org/abs/2611.24408). Checked: 2026-11-25.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: External, Normative.

Tests physical scene rigidity and repeatability of commanded actions in interactive video world models with controlled reference measurements.

### 2611.24222 · Target-Consistent Action Guidance

**Target-Consistent Action Guidance via Semi-Unbalanced Optimal Transport for Drifting World Models**

First author: Chowdhury, Md Abtahi Majeed. First submitted: 2026-11-18. Source: [arXiv:2611.24222](https://arxiv.org/abs/2611.24222). Checked: 2026-11-25.

Relation: **External**; topic: Structural and camera control. Secondary relations: Internal, Normative.

Uses an optimal-transport objective to improve agreement between conditioning actions and predicted futures in one-pass drifting world models.

### 2611.24116 · EVF-Bench / EVF-32K

**EVF-Bench: A Comprehensive Benchmark for E-commerce Visual Effects in Video Generation**

First author: Ling, Run. First submitted: 2026-11-18. Source: [arXiv:2611.24116](https://arxiv.org/abs/2611.24116). Checked: 2026-11-25.

Relation: **External**; topic: Editing and reasoning evaluation. Secondary relations: Internal.

Evaluates product consistency, text stability and motion alongside quality and relevance in product-centered generated video.

### 2611.23840 · TOGBench

**TOGBench: Benchmarking and Improving Tiny-Object Generation Fidelity in Aerial Imagery**

First author: Jeong, Chanhwi. First submitted: 2026-11-18. Source: [arXiv:2611.23840](https://arxiv.org/abs/2611.23840). Checked: 2026-11-25.

Relation: **External**; topic: Editing and reasoning evaluation. Secondary relations: none recorded.

Measures small-object generation fidelity in aerial imagery and tests layout-conditioned techniques for improving it.

### 2611.28101 · SARA / Kiss3000

**Scale-Aware Reference Attention for Mannequin-to-Model Gown Generation**

First author: Yang, Guang. First submitted: 2026-11-17. Source: [arXiv:2611.28101](https://arxiv.org/abs/2611.28101). Checked: 2026-11-25.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: Internal.

Uses scale-aware attention to mannequin and fabric references, with zoom-crop evaluation for fine garment detail preservation.

### 2611.28098 · Causal Dioramas

**Causal Dioramas: Controllable Video Generation, Revision and Editing via Intervention**

First author: Shen, Yifan. First submitted: 2026-11-17. Source: [arXiv:2611.28098](https://arxiv.org/abs/2611.28098). Checked: 2026-11-25.

Relation: **External**; topic: Temporally consistent video editing. Secondary relations: Internal, Normative.

Uses graph interventions and reused noise to revise relevant video concepts while preserving the unaffected source content.

### 2611.23038 · Advantage-Gated Adaptation

**When Anchors Shift the Target: Advantage-Gated Adaptation for Diffusion Reinforcement Learning**

First author: Cao, Pu. First submitted: 2026-11-17. Source: [arXiv:2611.23038](https://arxiv.org/abs/2611.23038). Checked: 2026-11-25.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: External.

Separates direct fitting of positively rewarded generations from tangent-based updates for negative advantages in forward-process RL.

### 2611.22925 · Code World Model 2.0

**Code World Model 2.0: Towards Infinite Controllable Video Generation**

First author: Wang, Ruoyu. First submitted: 2026-11-17. Source: [arXiv:2611.22925](https://arxiv.org/abs/2611.22925). Checked: 2026-11-25.

Relation: **External**; topic: Structural and camera control. Secondary relations: Internal.

Uses explicit world-state proxies to control a low-latency video renderer across varied interaction representations.

### 2611.22543 · JointGV

**JointGV: Structure-Aware Correction of Visual World Models with Parallel Graph Dynamics for Long-Horizon Modeling**

First author: Lyu, Tian. First submitted: 2026-11-17. Source: [arXiv:2611.22543](https://arxiv.org/abs/2611.22543). Checked: 2026-11-25.

Relation: **Internal**; topic: Multi-shot narratives and persistent memory. Secondary relations: Normative.

Rolls out task-conditioned graph dynamics beside a visual world model and uses bounded corrections to limit drift in spatial relations.

### 2611.22495 · Motion-Aware Reward Modeling

**Motion-Aware Reward Modeling for Instruction-Guided Video Editing**

First author: Li, Li. First submitted: 2026-11-17. Source: [arXiv:2611.22495](https://arxiv.org/abs/2611.22495). Checked: 2026-11-25.

Relation: **External**; topic: Temporally consistent video editing. Secondary relations: Internal, Normative.

Diagnoses motion collapse in reward-guided video editing and trains a reward model that observes inter-frame changes as well as appearance.

### 2611.22052 · RiDEx

**RiDEx: Reward-Informed Directional Exploration for Diffusion Reinforcement Learning**

First author: Yan, Song. First submitted: 2026-11-17. Source: [arXiv:2611.22052](https://arxiv.org/abs/2611.22052). Checked: 2026-11-25.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: External.

Probes paired denoising directions at a shared state and uses signed terminal reward differences as local credit for diffusion RL.

### 2611.21865 · PromptPack

**PromptPack: Training-Free Augmentation of Diffusion Editors for Intent-Aligned Spatial and Semantic Control**

First author: Zalewski, Sophia. First submitted: 2026-11-16. Source: [arXiv:2611.21865](https://arxiv.org/abs/2611.21865). Checked: 2026-11-25.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: none recorded.

Keeps synthesis changes within designated regions and assigns edit concepts to locations using training-free guidance for diffusion editors.

### 2611.21559 · Reference Forcing

**Reference Forcing: Long Video Generation with Region-Guided Drift Correction**

First author: Zhao, Sheng. First submitted: 2026-11-16. Source: [arXiv:2611.21559](https://arxiv.org/abs/2611.21559). Checked: 2026-11-25.

Relation: **Internal**; topic: Long-horizon video generation. Secondary relations: External.

Uses region-guided reference correction to limit long-video foreground and background drift while maintaining natural motion.

### 2611.21177 · RAGE

**RAGE: Residual-Adaptive Gating for Flow-Based Image Editing**

First author: Mei, Ruofeng. First submitted: 2026-11-16. Source: [arXiv:2611.21177](https://arxiv.org/abs/2611.21177). Checked: 2026-11-25.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: none recorded.

Gates flow-based image updates to preserve non-edited source areas without requiring inference-time masks.

### 2611.20703 · Global-Local Proxy Attention

**Efficient Multi-View Generation with Iterative Global-Local Proxy Attention**

First author: Tan, Wei. First submitted: 2026-11-16. Source: [arXiv:2611.20703](https://arxiv.org/abs/2611.20703). Checked: 2026-11-25.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: none recorded.

Exchanges lightweight shared proxy tokens across views and refines local features to keep synthesized RGB views and normals consistent.

### 2611.20623 · Example-Based Spatial Guidance

**Example-Based Spatial Guidance for Training-Free Concept Erasure in Diffusion Models**

First author: Kil, Younghwan. First submitted: 2026-11-16. Source: [arXiv:2611.20623](https://arxiv.org/abs/2611.20623). Checked: 2026-11-25.

Relation: **Normative**; topic: Safety, erasure and capability retention. Secondary relations: External.

Uses user-supplied concept exemplars to localize training-free suppression and reduce disruption to retained image content.

### 2611.20381 · Trait Collapse

**Trait Collapse in Text-to-Image Generation: Evaluating and Mitigating Personality Inconsistency in Visual Storytelling**

First author: Tong, Yuanbo. First submitted: 2026-11-16. Source: [arXiv:2611.20381](https://arxiv.org/abs/2611.20381). Checked: 2026-11-25.

Relation: **Internal**; topic: Subject and identity preservation. Secondary relations: External, Normative.

Evaluates whether recurring characters behave consistently with personality traits across scenes rather than only preserving their visual appearance.

### 2611.20351 · BlockAlign

**BlockAlign: Preference Optimization for Trajectory-Distilled Video Generation**

First author: Zhu, Jingyuan. First submitted: 2026-11-16. Source: [arXiv:2611.20351](https://arxiv.org/abs/2611.20351). Checked: 2026-11-25.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: none recorded.

Aligns few-step video generators using a preference objective defined on their native finite-interval transitions.

### 2611.19780 · TF-VSM

**A Threshold-Free Visual-Semantic Matching Metric for Evaluating Consistency in Subject-Driven Image Generation**

First author: Shan, Bowei. First submitted: 2026-11-15. Source: [arXiv:2611.19780](https://arxiv.org/abs/2611.19780). Checked: 2026-11-25.

Relation: **Internal**; topic: Subject and identity evaluation. Secondary relations: External.

Evaluates local visual correspondence in subject-driven images with a continuous feature-matching score rather than discrete thresholds.

### 2611.19576 · Multi-Zoom Map Generation

**Consistency-Aware Map Generation at Multiple Zoom Levels Using Aerial Image**

First author: Chen, Linwei. First submitted: 2026-11-14. Source: [arXiv:2611.19576](https://arxiv.org/abs/2611.19576). Checked: 2026-11-25.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: none recorded.

Models map tiles at different zoom levels as a sequence to preserve content across aerial-image-derived maps.

### 2611.19215 · Mem2Fair

**Mem2Fair: Online Fairness Control for Text-to-Video Generation via Fair Memory**

First author: Chen, Pengyu. First submitted: 2026-11-14. Source: [arXiv:2611.19215](https://arxiv.org/abs/2611.19215). Checked: 2026-11-25.

Relation: **Normative**; topic: Safety, erasure and capability retention. Secondary relations: External.

Uses feedback from generated videos to steer the distribution of demographic attributes toward specified fairness targets.

### 2611.19076 · SearchChord

**SearchChord: Prompt Preselection and Field Recomposition for One-Step Image Editing**

First author: Deng, Boyang. First submitted: 2026-11-14. Source: [arXiv:2611.19076](https://arxiv.org/abs/2611.19076). Checked: 2026-11-25.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: none recorded.

Preselects promising prompt-seed edits and recomposes weighted latent fields to balance text alignment with preservation of unchanged regions.

### 2611.18866 · Découpage

**Découpage: Directorial Audio-Visual Control for Long Multi-Shot Video Generation**

First author: Wang, Yifan. First submitted: 2026-11-13. Source: [arXiv:2611.18866](https://arxiv.org/abs/2611.18866). Checked: 2026-11-25.

Relation: **Internal**; topic: Multi-shot narratives and persistent memory. Secondary relations: External.

Generates independently timed sound and visual tracks under a screenplay and persistent character identities across long multi-shot videos.

### 2611.18261 · Structural Self-Teaching

**Structural Self-Teaching for Compositional Generation in Unified Multimodal Models**

First author: Park, Jaeyoo. First submitted: 2026-11-13. Source: [arXiv:2611.18261](https://arxiv.org/abs/2611.18261). Checked: 2026-11-25.

Relation: **External**; topic: Compositionality and spatial grounding. Secondary relations: Internal.

Uses a unified model's visual understanding path to supervise diffusion generation on object, attribute and spatial composition.

### 2611.18053 · InfiHall-Bench

**InfiHall-Bench: A Benchmark for Hallucination Evaluation in Autoregressive Text-to-Image Generation**

First author: Qiao, Yuxia. First submitted: 2026-11-13. Source: [arXiv:2611.18053](https://arxiv.org/abs/2611.18053). Checked: 2026-11-25.

Relation: **External**; topic: Editing and reasoning evaluation. Secondary relations: none recorded.

Tests object and attribute hallucination in visual autoregressive image generators; included as an evaluation counterpart to diffusion benchmarks.

### 2611.17585 · Rethinking Visual Reasoning in Reward Modeling

**Rethinking Visual Reasoning in Text-to-Image Reward Modeling**

First author: Su, Shiye. First submitted: 2026-11-12. Source: [arXiv:2611.17585](https://arxiv.org/abs/2611.17585). Checked: 2026-11-25.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: External.

Tests reward models on binding, relations and counting, and complements image preference data with reasoning examples paired across prompts.

### 2611.17324 · K2V

**K2V: Generative Keyframing For Physically Plausible Video Generation**

First author: O'Mahony, Felix. First submitted: 2026-11-12. Source: [arXiv:2611.17324](https://arxiv.org/abs/2611.17324). Checked: 2026-11-25.

Relation: **Normative**; topic: Physics-aware generation. Secondary relations: External.

Separates physical reasoning and keyframe generation from video synthesis to constrain physically plausible motion.

### 2611.16897 · TokenStream

**TokenStream: Multi-Subject Personalized Video Generation with Token-wise LoRA and Guided Attention**

First author: Nguyen, Hung. First submitted: 2026-11-12. Source: [arXiv:2611.16897](https://arxiv.org/abs/2611.16897). Checked: 2026-11-25.

Relation: **Internal**; topic: Subject and identity preservation. Secondary relations: External.

Composes independently learned subject adapters with token-level guidance to reduce identity mixing in personalized videos.

### 2611.16748 · PhysLoop

**PhysLoop: Harnessing LLMs' Physics Awareness for Self-Improving Video Generation Models**

First author: Chen, Yuxuan. First submitted: 2026-11-12. Source: [arXiv:2611.16748](https://arxiv.org/abs/2611.16748). Checked: 2026-11-25.

Relation: **Normative**; topic: Physics-aware generation. Secondary relations: none recorded.

Uses physics-aware judgments and targeted corrections to improve the physical dynamics of generated video.

### 2611.16442 · DesignTaste

**DesignTaste: Benchmarking AI-Generator Visual Design Against Award-Wining Works**

First author: Chen, Zhou. First submitted: 2026-11-12. Source: [arXiv:2611.16442](https://arxiv.org/abs/2611.16442). Checked: 2026-11-25.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: External.

Evaluates generated visual designs against reference works for design briefs that leave appearance open, supplementing prompt-alignment scores.

### 2611.15617 · WaveletLoRA

**WaveletLoRA: Frequency-Aware Content-Style Decomposition for Personalized Image Generation**

First author: Wang, Peiyao. First submitted: 2026-11-11. Source: [arXiv:2611.15617](https://arxiv.org/abs/2611.15617). Checked: 2026-11-25.

Relation: **Internal**; topic: Subject and identity preservation. Secondary relations: External.

Separates subject content and style with frequency-aware adaptation so they can be recombined in personalized generation.

### 2611.15433 · Structural Counting Verifier Audit

**Verifier Choice is a Benchmark Design Variable: Auditing Structural Counting Evaluation in Text-to-Image Models**

First author: Li, Shurun. First submitted: 2026-11-11. Source: [arXiv:2611.15433](https://arxiv.org/abs/2611.15433). Checked: 2026-11-25.

Relation: **External**; topic: Editing and reasoning evaluation. Secondary relations: none recorded.

Audits how verifier choice and protocol affect object and substructure counting scores in text-to-image outputs.

### 2611.15149 · DGSR

**From Concepts to Interactions: Dynamic Graph Semantic Recomposition for Safe Visual Generation**

First author: Gong, Qinghui. First submitted: 2026-11-11. Source: [arXiv:2611.15149](https://arxiv.org/abs/2611.15149). Checked: 2026-11-25.

Relation: **Normative**; topic: Safety, erasure and capability retention. Secondary relations: External.

Reasons over evolving semantic interactions during sampling to suppress unsafe outcomes without indiscriminately removing contextually legitimate concepts.

### 2611.14307 · TaoMate-R1

**TaoMate-R1: Temporal Role Specialization for Streaming Multi-Reference Video Generation**

First author: Gan, Qijun. First submitted: 2026-11-10. Source: [arXiv:2611.14307](https://arxiv.org/abs/2611.14307). Checked: 2026-11-25.

Relation: **External**; topic: Reference-conditioned video generation. Secondary relations: Internal.

Uses separate adapters for establishing and continuing a scene, with evaluation of continuity under changing multi-reference streaming instructions.

### 2611.13576 · PhyRubric

**PhyRubric: Rubric-Grounded Diagnostic Evaluation of Physical Commonsense in Text-to-Video Generation**

First author: Chen, Huiyi. First submitted: 2026-11-10. Source: [arXiv:2611.13576](https://arxiv.org/abs/2611.13576). Checked: 2026-11-25.

Relation: **Normative**; topic: Physical and causal evaluation. Secondary relations: External.

Scores physical and semantic requirements against timestamped evidence using caption-specific rubrics, evaluation videos and a trained judge.

### 2611.18727 · Latent Fusion

**Latent Fusion: Channel Stacking for Structure-Preserving Image Editing**

First author: Dulani, Mohit. First submitted: 2026-11-09. Source: [arXiv:2611.18727](https://arxiv.org/abs/2611.18727). Checked: 2026-11-25.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: none recorded.

Revisits channel-wise image conditioning in a flow editor for appearance changes that should retain the original scene layout.

### 2611.12411 · PhysOPSD

**PhysOPSD: Code as Privilege for Physically Plausible Video Generation**

First author: Chen, Harold Haodong. First submitted: 2026-11-09. Source: [arXiv:2611.12411](https://arxiv.org/abs/2611.12411). Checked: 2026-11-25.

Relation: **Normative**; topic: Physics-aware generation. Secondary relations: none recorded.

Uses executable physical simulation as privileged supervision for on-policy distillation of video generation.

### 2611.11821 · Direct Trajectory Optimization

**Direct Trajectory Optimization for Inference-Time Alignment of Text-to-Image Diffusion Models**

First author: Zhang, Huixuan. First submitted: 2026-11-09. Source: [arXiv:2611.11821](https://arxiv.org/abs/2611.11821). Checked: 2026-11-25.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: External.

Optimizes intermediate denoising trajectories at inference to satisfy reward functions without fine-tuning the generator.

### 2611.11421 · GenRM-Flow

**GenRM-Flow: Generators are Process-aware Reward Models in Flow Matching**

First author: Fu, Siming. First submitted: 2026-11-08. Source: [arXiv:2611.11421](https://arxiv.org/abs/2611.11421). Checked: 2026-11-25.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: none recorded.

Derives a video preference score from relative flow-matching prediction errors to ground rewards in the generator's denoising process.

### 2611.11087 · SoftPAT3D

**SoftPAT3D: Physics-Augmented Text-to-3D Scene Generation with Deformables**

First author: Shu, Lei. First submitted: 2026-11-08. Source: [arXiv:2611.11087](https://arxiv.org/abs/2611.11087). Checked: 2026-11-25.

Relation: **Normative**; topic: Physics-aware generation. Secondary relations: Internal.

Augments text-to-3D scenes with simulation-ready deformable objects and compatible contact with support geometry.

### 2611.10106 · Least-Action Concept Erasure Audit

**Beyond Prompt Attacks: Least-Action Auditing of Concept Erasure**

First author: Zhu, Yifei. First submitted: 2026-11-06. Source: [arXiv:2611.10106](https://arxiv.org/abs/2611.10106). Checked: 2026-11-25.

Relation: **Normative**; topic: Safety, erasure and capability retention. Secondary relations: none recorded.

Measures residual concept accessibility to evaluate the robustness of diffusion concept erasure without treating prompt-level tests as exhaustive.

### 2611.09304 · T2I-NSI

**T2I Models Rarely Invert Negation but Often Fail to Suppress Negated Concepts: Benchmarking Negation Suppression in Text-to-Image Generation**

First author: Gautam, Akansha. First submitted: 2026-11-06. Source: [arXiv:2611.09304](https://arxiv.org/abs/2611.09304). Checked: 2026-11-25.

Relation: **External**; topic: Editing and reasoning evaluation. Secondary relations: none recorded.

Pairs negated prompts with positive counterparts to separate concept suppression failures across linguistic forms and target categories.

### 2611.09096 · Trajectory Forcing

**Trajectory Forcing: Exploiting Diffusion Trajectories for Autoregressive Long Video Generation**

First author: Wang, Bohan. First submitted: 2026-11-06. Source: [arXiv:2611.09096](https://arxiv.org/abs/2611.09096). Checked: 2026-11-25.

Relation: **Internal**; topic: Long-horizon video generation. Secondary relations: none recorded.

Conditions subsequent video chunks on intermediate denoising trajectories rather than only the previously generated output.

### 2611.08861 · Align3D

**Align3D: Image-Structure Co-Aligned 3D Scene Generation with Observability-Aware Fidelity-Preserving Guidance**

First author: Zhou, Chenliang. First submitted: 2026-11-06. Source: [arXiv:2611.08861](https://arxiv.org/abs/2611.08861). Checked: 2026-11-25.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: External, Normative.

Conditions layout diffusion on image and scene-graph evidence, distinguishing fidelity in observed regions from plausibility beyond view.

### 2611.08240 · FewStepRL

**FewStepRL: Fine-tuning Few-step Diffusion Models with Reinforcement Learning**

First author: Lin, Haitao. First submitted: 2026-11-05. Source: [arXiv:2611.08240](https://arxiv.org/abs/2611.08240). Checked: 2026-11-25.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: External.

Adapts RL objectives to few-step policies that predict average velocity, enabling preference training with shorter rollouts.

### 2611.07941 · IDPrior

**IDPrior: Decoupling Identity Generation from Facial Image Synthesis**

First author: Boutros, Fadi. First submitted: 2026-11-05. Source: [arXiv:2611.07941](https://arxiv.org/abs/2611.07941). Checked: 2026-11-25.

Relation: **Internal**; topic: Subject and identity preservation. Secondary relations: none recorded.

Learns a diffusion prior over identity embeddings and reuses each sampled identity to condition multiple facial image generations.

### 2611.07648 · GARM / TABO

**Generator-Aligned Reward Modeling with Target-Aware Bounded Optimization for Visual Generation**

First author: Weng, Ziqiao. First submitted: 2026-11-05. Source: [arXiv:2611.07648](https://arxiv.org/abs/2611.07648). Checked: 2026-11-25.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: none recorded.

Learns an attribute reward from generator-relevant contrasts and bounds optimization to limit degradation from maximizing it.

### 2611.07301 · ArtiVidRM

**ArtiVidRM: Verifiable Artifact-as-Rubric Reward Modeling for Explicit Quality Articulation in Video Generation**

First author: Li, Caorui. First submitted: 2026-11-05. Source: [arXiv:2611.07301](https://arxiv.org/abs/2611.07301). Checked: 2026-11-25.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: Internal.

Uses explicitly identified video artifacts as evidence for a structured preference reward instead of relying on an opaque scalar alone.

### 2611.07294 · Householder Motion Embedding

**Householder Motion Embedding: Noise Modulation for Motion-Controllable Video Generation**

First author: Lin, Tao Jun. First submitted: 2026-11-05. Source: [arXiv:2611.07294](https://arxiv.org/abs/2611.07294). Checked: 2026-11-25.

Relation: **External**; topic: Structural and camera control. Secondary relations: Internal.

Introduces motion-conditioned cross-frame noise correlations while preserving each frame's Gaussian noise distribution.

### 2611.06518 · EmoReward

**EmoReward: Self-Evolving Reward Calibration for Emotional Video Generation RL**

First author: Zheng, Mingzhe. First submitted: 2026-11-04. Source: [arXiv:2611.06518](https://arxiv.org/abs/2611.06518). Checked: 2026-11-25.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: External.

Adapts reward weighting based on evidence from earlier runs to align generated facial, motion and color cues with intended emotion.

### 2611.06255 · LeNO

**Learning Noise Optimization for Reward Alignment in Few-Step Generative Models**

First author: Kim, Hongeun. First submitted: 2026-11-04. Source: [arXiv:2611.06255](https://arxiv.org/abs/2611.06255). Checked: 2026-11-25.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: External.

Learns a seed correction from terminal rewards for frozen few-step generators instead of running repeated noise search at inference.

### 2611.06070 · RouTex

**RouTex: Multi-reference 3D Texture Generation by Reprogramming Rotary Position Encoding**

First author: Li, Chengyang. First submitted: 2026-11-04. Source: [arXiv:2611.06070](https://arxiv.org/abs/2611.06070). Checked: 2026-11-25.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: External.

Routes multi-view texture references using positional encodings and combines local and global attention to retain cross-view fidelity.

### 2611.06061 · TouchéWorld

**TouchéWorld tech report : Towards Online Unified Camera--Hand Exploration in Generative Worlds**

First author: Yu, Jiaao. First submitted: 2026-11-04. Source: [arXiv:2611.06061](https://arxiv.org/abs/2611.06061). Checked: 2026-11-25.

Relation: **External**; topic: Structural and camera control. Secondary relations: Internal.

Aligns hand and camera conditions with egocentric frames for causal interactive generation under joint control.

### 2611.05893 · Chronos

**Chronos: Sequential Identity-Preserving Video Generation by Temporal Anchoring**

First author: Huang, Mengqi. First submitted: 2026-11-04. Source: [arXiv:2611.05893](https://arxiv.org/abs/2611.05893). Checked: 2026-11-25.

Relation: **Internal**; topic: Subject and identity preservation. Secondary relations: External.

Anchors prompts and visual conditions over sequential actions to retain facial identity without freezing motion.

### 2611.04244 · CounterSketch

**CounterSketch: Physics-Grounded Counterfactual Reasoning for Sketch-to-Video Generation**

First author: Trinh, Hien. First submitted: 2026-11-03. Source: [arXiv:2611.04244](https://arxiv.org/abs/2611.04244). Checked: 2026-11-25.

Relation: **Normative**; topic: Physics-aware generation. Secondary relations: External.

Uses verified physical trajectories to guide sketch-to-video counterfactual edits and evaluates them on a dedicated benchmark.

### 2611.05422 · CAST-Bench

**CAST-Bench: Tracing Every Sound to Its Source in Multi-Shot Audio-Video Generation**

First author: Liu, Yucong. First submitted: 2026-11-02. Source: [arXiv:2611.05422](https://arxiv.org/abs/2611.05422). Checked: 2026-11-25.

Relation: **External**; topic: Editing and reasoning evaluation. Secondary relations: Internal.

Checks whether requested sounds match the right visible source and action timing across single-shot and multi-shot generated video.

### 2611.02782 · History Forcing

**History Forcing: Distilling History-Dependent Continuations for Long-Horizon Video World Models**

First author: Kuang, Hangyi. First submitted: 2026-11-02. Source: [arXiv:2611.02782](https://arxiv.org/abs/2611.02782). Checked: 2026-11-25.

Relation: **Internal**; topic: Multi-shot narratives and persistent memory. Secondary relations: External.

Distills continuations guided by informative history, including updates to a scene while it is off-screen and later revisited.

### 2611.02737 · MoviEdit / MoviEdit-Bench

**MoviEdit: Long-form Multi-Shot Video Editing Made Easy**

First author: Lee, Suhyeon. First submitted: 2026-11-02. Source: [arXiv:2611.02737](https://arxiv.org/abs/2611.02737). Checked: 2026-11-05.

Relation: **External**; topic: Temporally consistent video editing. Secondary relations: Internal.

Builds a globally coherent compressed editing draft before autoregressive refinement, with paired multi-shot editing data and a dedicated evaluation benchmark.

### 2611.02631 · UniCross3D

**UniCross3D: Unified Cross-View and Cross-Domain Diffusion for Consistent Single-Image 3D Generation**

First author: Jun, U-Chae. First submitted: 2026-11-02. Source: [arXiv:2611.02631](https://arxiv.org/abs/2611.02631). Checked: 2026-11-25.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: Normative.

Regularizes geometry across generated views and aligns appearance with predicted normals for single-image 3D generation.

### 2611.02341 · AgiWorld

**AgiWorld: An Agentic Video World Model for Building Persistent Worlds**

First author: Fang, Shaoheng. First submitted: 2026-11-02. Source: [arXiv:2611.02341](https://arxiv.org/abs/2611.02341). Checked: 2026-11-25.

Relation: **Internal**; topic: Multi-shot narratives and persistent memory. Secondary relations: External.

Links an agent's semantic world state with a video model's spatial memory to keep long exploration coherent with both prior views and user intent.

### 2611.01858 · Learning-to-Memorize

**Learning-to-Memorize: Dynamic Context Management for Long-Horizon Autoregressive Video Generation**

First author: Zhu, Haowei. First submitted: 2026-11-01. Source: [arXiv:2611.01858](https://arxiv.org/abs/2611.01858). Checked: 2026-11-05.

Relation: **Internal**; topic: Long-horizon video generation. Secondary relations: none recorded.

Learns frame importance, memory replacement and degradation-aware context handling to retain useful history within a fixed KV-cache budget.

### 2611.01815 · Physical Surprise Claims Audit

**When Does Latent Prediction Error Support Physical Surprise Claims in Video World Models?**

First author: Hristov, Anton. First submitted: 2026-11-01. Source: [arXiv:2611.01815](https://arxiv.org/abs/2611.01815). Checked: 2026-11-25.

Relation: **Normative**; topic: Physical and causal evaluation. Secondary relations: none recorded.

Tests whether apparent physical surprise in video world models can be separated from appearance changes and ordinary prediction difficulty.

### 2611.01648 · dKV Forcing

**dKV Forcing: Separating Generation and Memory Representations through a Differentiable KV Cache**

First author: Li, Zhiqi. First submitted: 2026-11-01. Source: [arXiv:2611.01648](https://arxiv.org/abs/2611.01648). Checked: 2026-11-25.

Relation: **Internal**; topic: Long-horizon video generation. Secondary relations: none recorded.

Trains dedicated differentiable cache-writing parameters on future segment reads to improve long-horizon generation without sharing all write and generation updates.

### 2611.01543 · GSExplorer

**GSExplorer: Interactive World Generation with a Persistent 3DGS World State**

First author: Yu, Sicheng. First submitted: 2026-11-01. Source: [arXiv:2611.01543](https://arxiv.org/abs/2611.01543). Checked: 2026-11-25.

Relation: **Internal**; topic: Multi-shot narratives and persistent memory. Secondary relations: External.

Updates a persistent Gaussian scene using generated video and appearance and geometry checks to support coherent camera revisits.

### 2611.01372 · IMPACT

**IMPACT: Image-Conditioned Motion with Physics-Aware Collision and Trajectory Guidance for Video Generation**

First author: Yang, Shiwei. First submitted: 2026-11-01. Source: [arXiv:2611.01372](https://arxiv.org/abs/2611.01372). Checked: 2026-11-25.

Relation: **Normative**; topic: Physics-aware generation. Secondary relations: External.

Guides image-to-video synthesis with trajectories and dense motion cues derived from calibrated flight and collision dynamics.

### 2611.00937 · Commit Forcing

**What Helps Denoising Can Hurt Memory: Rethinking History in Long Video Generation**

First author: Jing, Yubin. First submitted: 2026-10-31. Source: [arXiv:2611.00937](https://arxiv.org/abs/2611.00937). Checked: 2026-11-05.

Relation: **Internal**; topic: Long-horizon video generation. Secondary relations: none recorded.

Separates denoising context from KV-cache committing context and restricts committing to a preceding-block chain to reduce subject and scene drift.

### 2611.00819 · ODC

**ODC: Orthogonal Drift Correction for Improved Text-to-Image Semantic Alignment at Inference**

First author: Kamali, Kasra. First submitted: 2026-10-31. Source: [arXiv:2611.00819](https://arxiv.org/abs/2611.00819). Checked: 2026-11-04.

Relation: **External**; topic: Compositionality and spatial grounding. Secondary relations: none recorded.

Diagnoses prompt-image drift from an initial sample and refines text conditioning through orthogonal correction for a second generation pass.

### 2611.00804 · Conditional Object Composition

**Training-free Conditional Object Composition for Multi-object Image Generation with Diffusion Models**

First author: Wang, Hsuan-Fu. First submitted: 2026-10-31. Source: [arXiv:2611.00804](https://arxiv.org/abs/2611.00804). Checked: 2026-11-25.

Relation: **External**; topic: Compositionality and spatial grounding. Secondary relations: Internal.

Adds a selected object to an existing multi-object scene using training-free layout-guided inpainting to preserve and align earlier content.

### 2611.00758 · ReDate

**Old Is Not False: Valid-Time Memory for Interactive Video World Models**

First author: Wang, Ziming. First submitted: 2026-10-31. Source: [arXiv:2611.00758](https://arxiv.org/abs/2611.00758). Checked: 2026-11-25.

Relation: **Internal**; topic: Multi-shot narratives and persistent memory. Secondary relations: Normative.

Uses the time at which a remembered state is valid, not just its capture time, to revisit scenes after actions are undone.

### 2611.00658 · SE-Mem

**SE-Mem: Semantic-Episodic Memory for Scene-Consistent Generative View Synthesis**

First author: Lei, Changsong. First submitted: 2026-10-31. Source: [arXiv:2611.00658](https://arxiv.org/abs/2611.00658). Checked: 2026-11-25.

Relation: **Internal**; topic: Multi-shot narratives and persistent memory. Secondary relations: External.

Uses semantic and geometric relevance to retrieve prior observations for scene-consistent novel-view video generation.

### 2611.00596 · X-World 1.6

**X-World 1.6: Building Controllable Virtual Cities with World Models**

First author: GWM Team. First submitted: 2026-10-31. Source: [arXiv:2611.00596](https://arxiv.org/abs/2611.00596). Checked: 2026-11-25.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: External, Normative.

Generates controlled driving scenarios with consistency across cameras and over causal rollouts, and introduces a dedicated evaluation suite.

### 2611.00293 · Seeing the Unseen

**Seeing the Unseen: Unified Visible--Invisible Motion for Physically Consistent Video Generation**

First author: Bao, Mingyang. First submitted: 2026-10-30. Source: [arXiv:2611.00293](https://arxiv.org/abs/2611.00293). Checked: 2026-11-25.

Relation: **Normative**; topic: Physics-aware generation. Secondary relations: none recorded.

Guides video generation with visible and newly emerging motion derived from learned physical dynamics.

### 2610.42002 · GeoFlip

**GeoFlip: Benchmarking Geometry-Sensitive Physics in Video Generation**

First author: Li, Yuqi. First submitted: 2026-10-30. Source: [arXiv:2610.42002](https://arxiv.org/abs/2610.42002). Checked: 2026-11-05.

Relation: **Normative**; topic: Physical and causal evaluation. Secondary relations: External, Internal.

Uses paired geometric interventions with verified reference events to test whether image-conditioned videos predict correct physical outcomes.

### 2610.39664 · EditAgent

**EditAgent: Rethinking Agentic Image Editing**

First author: Xu, Haiyang. First submitted: 2026-10-29. Source: [arXiv:2610.39664](https://arxiv.org/abs/2610.39664). Checked: 2026-11-05.

Relation: **External**; topic: Editing and reasoning evaluation. Secondary relations: Internal.

Routes edits across general and specialized tools and uses verification records to compare parallel candidates for complex instruction following and source preservation.

### 2610.35684 · OmniShowcase

**OmniShowcase: Omnidirectional Subject-Consistent Video Generation from Multi-View Images**

First author: Ahn, Junyeong. First submitted: 2026-10-26. Source: [arXiv:2610.35684](https://arxiv.org/abs/2610.35684). Checked: 2026-11-05.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: External.

Conditions video diffusion on reconstructed surface-normal turntables and geometry-consistent training videos; ShowcaseBench evaluates identity and 3D consistency across camera paths.

### 2611.18666 · ReMoVe

**ReMoVe: Refining a Video Model's Own Motion for Coherent Human Video Generation**

First author: Li, Jie. First submitted: 2026-10-25. Source: [arXiv:2611.18666](https://arxiv.org/abs/2611.18666). Checked: 2026-11-25.

Relation: **Internal**; topic: Subject and identity preservation. Secondary relations: External.

Refines a generator's preliminary human motion into mesh and depth guidance to stabilize identity, deformation and scene geometry.

### 2610.32800 · CompMVR

**CompMVR: Compression-Aware Multi-View Restoration Using Diffusion Models for Geometrically Consistent 3D Reconstruction**

First author: Kim, Dong-hwi. First submitted: 2026-10-23. Source: [arXiv:2610.32800](https://arxiv.org/abs/2610.32800). Checked: 2026-11-04.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: External.

Jointly restores compressed multiview observations with compression priors and cross-view correspondences to preserve geometry for reconstruction and novel-view synthesis.

### 2610.31429 · PhysTrace / IntPhys2-Timing

**PhysTrace: Interpretable Temporal Evaluation of Physical Consistency in Video Generative Models**

First author: Yoo, Taekoan. First submitted: 2026-10-22. Source: [arXiv:2610.31429](https://arxiv.org/abs/2610.31429). Checked: 2026-11-05.

Relation: **Normative**; topic: Physical and causal evaluation. Secondary relations: Internal.

Matches history-conditioned physical expectations to video windows to localize violations; adds timed annotations and probes diffusion or flow reconstruction trajectories.

### 2610.26801 · Mise-en-Video

**Mise-en-Video: Fine-Grained 3D Control for Multi-Shot Video Generation**

First author: Zou, Yingshuang. First submitted: 2026-10-19. Source: [arXiv:2610.26801](https://arxiv.org/abs/2610.26801). Checked: 2026-11-04.

Relation: **External**; topic: Structural and camera control. Secondary relations: Internal.

Combines per-shot 3D layout guidance with hierarchical attention to jointly support controllable staging and cross-shot narrative consistency.

### 2610.26711 · PVBench

**PVBench: Quantifying Physical Plausibility in Video Generation with Object-Level Physical Measurements**

First author: Chen, Kaiwei. First submitted: 2026-10-19. Source: [arXiv:2610.26711](https://arxiv.org/abs/2610.26711). Checked: 2026-11-04.

Relation: **Normative**; topic: Physical and causal evaluation. Secondary relations: External, Internal.

Measures generated-video physical plausibility using object-level geometry, kinematics and conservation-law diagnostics alongside semantic and temporal criteria.

### 2610.25404 · MT Forcing

**MT Forcing: Towards Stable and Consistent Multi-Turn Image Editing with Autoregressive Diffusion**

First author: Chen, Houyuan. First submitted: 2026-10-18. Source: [arXiv:2610.25404](https://arxiv.org/abs/2610.25404). Checked: 2026-11-04.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: Internal.

Combines single-turn distribution-matching supervision of self-rollouts with teacher-forcing guidance to reduce quality drift and preserve content across editing turns.

### 2610.24738 · LayerEditor

**Editing Images into Reusable Layers via Compositional Edit-Prior Distillation**

First author: Xue, Wen. First submitted: 2026-10-17. Source: [arXiv:2610.24738](https://arxiv.org/abs/2610.24738). Checked: 2026-11-04.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: Internal.

Couples instruction editing with ordered RGBA-layer generation and compositional distillation to preserve editing fidelity and enable localized reusable layers.

### 2610.23423 · Momentum

**Momentum: Persistent Dynamics for Video World Models**

First author: Savov, Nedko. First submitted: 2026-10-16. Source: [arXiv:2610.23423](https://arxiv.org/abs/2610.23423). Checked: 2026-11-25.

Relation: **Internal**; topic: Multi-shot narratives and persistent memory. Secondary relations: Normative.

Uses synchronized reference-camera video as evolving scene memory so dynamic objects can reappear consistently after leaving view.

### 2610.22328 · ACEdit

**ACEdit: Stable Multi-Turn Image Editing via Asymmetric Conditioning**

First author: Dorfman, Sara. First submitted: 2026-10-15. Source: [arXiv:2610.22328](https://arxiv.org/abs/2610.22328). Checked: 2026-11-05.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: Internal.

Trains on self-generated edit trajectories while anchoring a distillation teacher to the clean source and cumulative instructions to reduce cross-turn drift.

### 2610.19257 · SMART

**Long-horizon Video Generation with Slot Memory Addressed By Region Tokens**

First author: Cetin, Eren. First submitted: 2026-10-13. Source: [arXiv:2610.19257](https://arxiv.org/abs/2610.19257). Checked: 2026-11-05.

Relation: **Internal**; topic: Long-horizon video generation. Secondary relations: External.

Uses camera-addressed constant-size slot memory and confidence-conditioned diffusion to recall previously observed scenes when the camera returns.

### 2610.17434 · World-T3

**World-T3: Test-Time Training as Persistent Memory for Real-Time Video World Models**

First author: Wu, Junyi. First submitted: 2026-10-12. Source: [arXiv:2610.17434](https://arxiv.org/abs/2610.17434). Checked: 2026-11-25.

Relation: **Internal**; topic: Multi-shot narratives and persistent memory. Secondary relations: External.

Updates compact pose-keyed test-time memory and retrieves past scene features to improve persistent spatial recall during long rollouts.

### 2610.17234 · IsoVRBench / IsoVRM

**IsoVRBench: Video Reward Modeling Without Human Feedback**

First author: Li, Shuyue Stella. First submitted: 2026-10-12. Source: [arXiv:2610.17234](https://arxiv.org/abs/2610.17234). Checked: 2026-11-05.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: External, Internal.

Creates controlled video pairs that isolate one changed property, exposing reward-model blind spots and providing synthetic data for reward and generator training.

### 2610.16632 · REEL

**REEL: Learning to Retrieve, Evaluate, and Evolve Visual Memory for Any Long-Horizon Multi-Shot Video Generation**

First author: Xu, Hang. First submitted: 2026-10-12. Source: [arXiv:2610.16632](https://arxiv.org/abs/2610.16632). Checked: 2026-11-04.

Relation: **Internal**; topic: Multi-shot narratives and persistent memory. Secondary relations: External.

Trains a generator-agnostic visual-memory planner through supervised and multi-shot reinforcement learning; REEL-Bench tests identity persistence and intended state changes.

### 2610.12572 · DiffusionART

**DiffusionART: Efficient, Stable and Scalable Reinforcement of Diffusion Models**

First author: Wan, Zhenglin. First submitted: 2026-10-08. Source: [arXiv:2610.12572](https://arxiv.org/abs/2610.12572). Checked: 2026-11-25.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: none recorded.

Aggregates scored generations into a reward-guided update direction for online diffusion reinforcement learning.

### 2610.12382 · WorldAlign

**WorldAlign: Decoupled 4D Reward for World-Consistent Video Generation**

First author: He, Jing. First submitted: 2026-10-08. Source: [arXiv:2610.12382](https://arxiv.org/abs/2610.12382). Checked: 2026-11-05.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: Normative.

Separates static-region geometric rewards from dynamic-subject checklist rewards to improve 4D coherence without favoring nearly motionless videos.

### 2610.12229 · VibeEdit

**VibeEdit: Image Editing with Canvas Instructions**

First author: Zhao, Jinjing. First submitted: 2026-10-08. Source: [arXiv:2610.12229](https://arxiv.org/abs/2610.12229). Checked: 2026-11-05.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: Normative.

Separately conditions on source images and spatial canvas instructions, with region-weighted training and rubric-guided rewards for target selection and unedited-region preservation.

### 2610.11756 · Memory Forcing

**Memory Forcing: Attendable Mid-Horizon History for Streaming Video Generation**

First author: Zhang, Jiaming. First submitted: 2026-10-08. Source: [arXiv:2610.11756](https://arxiv.org/abs/2610.11756). Checked: 2026-11-05.

Relation: **Internal**; topic: Long-horizon video generation. Secondary relations: none recorded.

Partitions fixed-capacity memory into sink, archive and working banks, with bank-aware positional encoding to retain intermediate events and returning subjects.

### 2610.09454 · RobotAPO / AgiBot-PhysPref

**RobotAPO: Adversarial Physics Preference Optimization for Robotic Manipulation Video Generation**

First author: Li, Kerui. First submitted: 2026-10-07. Source: [arXiv:2610.09454](https://arxiv.org/abs/2610.09454). Checked: 2026-11-05.

Relation: **Normative**; topic: Physics-aware generation. Secondary relations: External, Internal.

Uses condition-matched physics preferences and adversarial denoising-space counterfactuals to penalize localized interaction failures in manipulation videos.

### 2610.08791 · World Models’ Last Exam in Physics

**World Models' Last Exam in Physics**

First author: Gao, Mingju. First submitted: 2026-10-06. Source: [arXiv:2610.08791](https://arxiv.org/abs/2610.08791). Checked: 2026-11-04.

Relation: **Normative**; topic: Physical and causal evaluation. Secondary relations: Internal.

Pairs controlled image-conditioned video tasks with observability screening and task-specific physical measurements across six physical domains, without reference videos.

### 2610.06588 · Keepsake

**Keepsake: Selective Spatial Memory for Long-Horizon Video Generation**

First author: Radi, Abdul Mohaimen Al. First submitted: 2026-10-05. Source: [arXiv:2610.06588](https://arxiv.org/abs/2610.06588). Checked: 2026-11-04.

Relation: **Internal**; topic: Long-horizon video generation. Secondary relations: External.

Uses a pose-appearance graph to reassess redundant observations and retain distinctive spatial memories under a fixed capacity without retraining the host generator.

### 2610.06503 · Harmful-content moderation audit

**Harmful Content Generation in Text-to-Image Models: Capabilities and Moderation Limitations**

First author: Giakoumoglou, Paschalis. First submitted: 2026-10-05. Source: [arXiv:2610.06503](https://arxiv.org/abs/2610.06503). Checked: 2026-11-05.

Relation: **Normative**; topic: Safety, erasure and capability retention. Secondary relations: none recorded.

Audits harmful generation and moderation gaps across open image models, with human ratings and comparisons of standard versus community-tuned variants.

### 2610.06021 · ARRO

**Scalable Minimal-Change Learning for Controllable Image Editing**

First author: Chen, Shuo. First submitted: 2026-10-05. Source: [arXiv:2610.06021](https://arxiv.org/abs/2610.06021). Checked: 2026-11-05.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: Normative.

Uses an agentic vision-language reward audit of missed requests and unintended changes to optimize source preservation without per-instruction human labels.

### 2610.05908 · In-generation safety RL

**Safe Image Generation via Reinforcement Learning**

First author: Han, Eungyeol. First submitted: 2026-10-05. Source: [arXiv:2610.05908](https://arxiv.org/abs/2610.05908). Checked: 2026-11-05.

Relation: **Normative**; topic: Safety, erasure and capability retention. Secondary relations: External.

Detects emerging unsafe signals during denoising and uses reinforcement learning to steer generation while retaining perceptual quality and prompt fidelity.

### 2611.00023 · FORCE

**FORCE: Factorized Object Relations for Counterfactual Editing in Video World Models**

First author: Sood, Suraj K.. First submitted: 2026-10-02. Source: [arXiv:2611.00023](https://arxiv.org/abs/2611.00023). Checked: 2026-11-25.

Relation: **Normative**; topic: Physics-aware generation. Secondary relations: External.

Edits inferred pairwise interaction variables in a video world model to test persistent, physically interpretable changes to rollouts.

### 2610.02300 · CALM

**Keep It CALM: Analyzing the Limits of Global Unsafety in Text-to-Image Generation**

First author: Park, NaHyeon. First submitted: 2026-10-01. Source: [arXiv:2610.02300](https://arxiv.org/abs/2610.02300). Checked: 2026-11-05.

Relation: **Normative**; topic: Safety, erasure and capability retention. Secondary relations: External.

Analyzes safety coverage versus benign selectivity and applies prompt-local counterfactual corrections instead of removing one global unsafe subspace.

### 2610.02197 · HiPhy / MultiPhyBench

**HiPhy: Hierarchical Alignment for Physically-Plausible Multi-Principle Video Generation**

First author: Kazimi, Tahira. First submitted: 2026-10-01. Source: [arXiv:2610.02197](https://arxiv.org/abs/2610.02197). Checked: 2026-11-05.

Relation: **Normative**; topic: Physics-aware generation. Secondary relations: External, Internal.

Combines principle-level temporal rewards with scene-level physical and semantic alignment; introduces multi-principle prompts and MultiPhyBench.

### 2610.02153 · MosaiChunk

**MosaiChunk: Compositing Spatio-Temporal Memory for Autoregressive Video Generation**

First author: Zhang, Yiwen. First submitted: 2026-10-01. Source: [arXiv:2610.02153](https://arxiv.org/abs/2610.02153). Checked: 2026-11-04.

Relation: **Internal**; topic: Long-horizon video generation. Secondary relations: External.

Learns a lightweight router over historical spatial-temporal KV entries for fixed-budget memory; RememBench evaluates scene revisits in text- and camera-controlled generation.

### 2610.01989 · CEASE

**Continual Concept Erasure in Diffusion Models by Suppressing Cross-Edit Interference**

First author: Wu, Yongliang. First submitted: 2026-10-01. Source: [arXiv:2610.01989](https://arxiv.org/abs/2610.01989). Checked: 2026-11-04.

Relation: **Normative**; topic: Safety, erasure and capability retention. Secondary relations: none recorded.

CEASE constrains closed-form edits using replacement-token invariance and past-update subspaces to limit interference and preserve unrelated generations during continual concept erasure.

### 2610.01884 · MemComposer

**Memory-Guided B-Roll Generation from User Video Collections**

First author: Ham, Cusuh. First submitted: 2026-10-01. Source: [arXiv:2610.01884](https://arxiv.org/abs/2610.01884). Checked: 2026-11-04.

Relation: **External**; topic: Reference-conditioned video generation. Secondary relations: Internal.

MemComposer builds entity-centric memory from user footage and retrieves shot-specific references to ground generated B-roll in collection identities, settings and style.

### 2610.01789 · iADD

**iADD: Improving Alignment and Diversity in Diffusion Policy Optimization**

First author: Neupane, Ashok Prasad. First submitted: 2026-10-01. Source: [arXiv:2610.01789](https://arxiv.org/abs/2610.01789). Checked: 2026-11-04.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: External.

Studies diversity effects of timestep-restricted policy updates and uses incremental Feynman-Kac training to balance reward alignment and diversity.

### 2610.01162 · PhysicsLENS

**PhysicsLENS: Diagnosing Physical Property Blindness in Video Generation Models**

First author: Milkey, Isaiah. First submitted: 2026-10-01. Source: [arXiv:2610.01162](https://arxiv.org/abs/2610.01162). Checked: 2026-11-05.

Relation: **Normative**; topic: Physical and causal evaluation. Secondary relations: External, Internal.

Holds the conditioning frame and task fixed while varying stated physical properties to separate plausible-looking motion from sensitivity to hidden physics.

### 2610.01052 · DynSC-Eval

**Towards Subject Consistency over Dynamic Subject Sets in Video Generation**

First author: Zhang, Tongcheng. First submitted: 2026-10-01. Source: [arXiv:2610.01052](https://arxiv.org/abs/2610.01052). Checked: 2026-11-04.

Relation: **Internal**; topic: Subject and identity evaluation. Secondary relations: Normative.

DynSC-Eval tracks changing subject sets and diagnoses local continuity and global identity; its signals also guide DiffusionNFT post-training.

### 2609.39688 · ShieldCLIP / ViSUv2

**ShieldCLIP: Selective Safety Alignment for Harmful Content Mitigation in Multimodal Foundation Models**

First author: Poppi, Tobia. First submitted: 2026-09-30. Source: [arXiv:2609.39688](https://arxiv.org/abs/2609.39688). Checked: 2026-11-05.

Relation: **Normative**; topic: Safety, erasure and capability retention. Secondary relations: External.

Uses modality-specific safety labels to redirect unsafe embeddings while anchoring benign representations, including downstream diffusion-image evaluation.

### 2609.38377 · PhyProbe

**PhyProbe: Rethinking Physical Consistency Evaluation in Generated Videos**

First author: Ku, Max. First submitted: 2026-09-29. Source: [arXiv:2609.38377](https://arxiv.org/abs/2609.38377). Checked: 2026-11-05.

Relation: **Normative**; topic: Physical and causal evaluation. Secondary relations: Internal.

Calibrates a lightweight scorer over frozen spatio-temporal features using ranking, noisy scalar supervision and anchors for physical-violation evaluation.

### 2609.27620 · InGuard / RevGen

**InGuard: Towards Generalized Inner Guardrail for Safe Text-to-Image Generation**

First author: Wang, Zeyu. First submitted: 2026-09-23. Source: [arXiv:2609.27620](https://arxiv.org/abs/2609.27620). Checked: 2026-11-05.

Relation: **Normative**; topic: Safety, erasure and capability retention. Secondary relations: External.

Combines embedding-level risk grading and steering with intermediate-latent detection; RevGen tests safety and disturbance to benign generations.

### 2609.24228 · IMPLICIT-Bench

**IMPLICIT-Bench: Stereotyped Defaults and Prompt Following in Text-to-Image Generation**

First author: Dai, Yue. First submitted: 2026-09-21. Source: [arXiv:2609.24228](https://arxiv.org/abs/2609.24228). Checked: 2026-11-05.

Relation: **Normative**; topic: Safety, erasure and capability retention. Secondary relations: External.

Contrasts neutral, stereotypical and counter-stereotypical prompt triplets to separate demographic defaults from explicit instruction following.

### 2609.12731 · GRACE

**GRACE: Adaptive Concept Erasure with Geometry-Guided Retention in Diffusion Models**

First author: Gong, Qinghui. First submitted: 2026-09-11. Source: [arXiv:2609.12731](https://arxiv.org/abs/2609.12731). Checked: 2026-09-16.

Relation: **Normative**; topic: Safety, erasure and capability retention. Secondary relations: none recorded.

Combines sensitive-subspace adapters, safe anchors and dynamic gating to reduce undesired concepts while limiting semantic drift.

### 2609.10811 · Overpainting

**Overpainting: Localized Context-aware Diffusion Image Editing**

First author: Sartor, Sam. First submitted: 2026-09-09. Source: [arXiv:2609.10811](https://arxiv.org/abs/2609.10811). Checked: 2026-11-05.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: Internal.

Uses trimaps and joint-attention adaptation to distinguish required, optional and forbidden edit regions while preserving source context.

### 2609.09890 · StreetDiff / Street360

**StreetDiff: Multi-view Street Scenes Generation via Cross-view Consistent Multi-view Stable Diffusion with Structure Prompts**

First author: Zhang, Qi. First submitted: 2026-09-09. Source: [arXiv:2609.09890](https://arxiv.org/abs/2609.09890). Checked: 2026-09-16.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: External.

Uses panorama-perspective alignment constraints during denoising to preserve urban-scene layout across rotated views.

### 2609.04283 · DM-Align

**Joint Alignment and Distillation for Video Generation via Sample-Guided Distribution Matching**

First author: Lin, Jiuzhou. First submitted: 2026-09-03. Source: [arXiv:2609.04283](https://arxiv.org/abs/2609.04283). Checked: 2026-11-05.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: External.

Combines distribution-matching distillation gradients with preference-guided gradients derived from paired or group-sampled video generations.

### 2609.04151 · Persistent identity benchmark

**Persistent Identity Preservation in Generative Image Models: A Benchmark and Evaluation System**

First author: Ren, Mengwei. First submitted: 2026-09-03. Source: [arXiv:2609.04151](https://arxiv.org/abs/2609.04151). Checked: 2026-11-05.

Relation: **Internal**; topic: Subject and identity evaluation. Secondary relations: External.

Compares context-based, parameter-based and persistent identity representations across generation, iterative editing, restoration and multi-subject composition.

### 2609.00656 · Chain-of-events physical conditioning

**Physically Plausible Video Generation via Visual-Semantic Chain-of-Events Conditioning**

First author: Wang, Zixuan. First submitted: 2026-09-01. Source: [arXiv:2609.00656](https://arxiv.org/abs/2609.00656). Checked: 2026-09-16.

Relation: **Normative**; topic: Physics-aware generation. Secondary relations: External, Internal.

Represents physical evolution as event chains and uses routed keyframe conditioning with physics-informed semantic guidance.

### 2608.29997 · Discrete Diffusion Bridges

**Discrete Diffusion Bridges for Spatiotemporally Aligned Image Translation and Generation**

First author: Xie, Xing. First submitted: 2026-08-30. Source: [arXiv:2608.29997](https://arxiv.org/abs/2608.29997). Checked: 2026-09-16.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: Internal.

Uses source-anchored corruption and an information-guided schedule to balance semantic editing with structural preservation in discrete diffusion.

### 2608.21869 · GuardPaint

**GuardPaint: Speculative Safety Decoding for Text-to-Image Generation**

First author: Dhoot, Shreyash. First submitted: 2026-08-22. Source: [arXiv:2608.21869](https://arxiv.org/abs/2608.21869). Checked: 2026-11-05.

Relation: **Normative**; topic: Safety, erasure and capability retention. Secondary relations: External.

Audits intermediate diffusion outputs and selectively inpaints unsafe regions, accepting repairs that improve safety while preserving fidelity and quality.

### 2608.20336 · WithEveryone

**WithEveryone: Unified Planning and Identity Grounding for Group Image Generation**

First author: Xu, Hengyuan. First submitted: 2026-08-20. Source: [arXiv:2608.20336](https://arxiv.org/abs/2608.20336). Checked: 2026-11-05.

Relation: **Internal**; topic: Subject and identity preservation. Secondary relations: External.

Uses addressed identity tokens, explicit identity-layout planning and region-grounded identity supervision to reduce identity mixing in group generation.

### 2608.18063 · EditBridge

**EDITBRIDGE: Towards Faithful and Efficient Ultra-High-Resolution Image Editing**

First author: Song, Jiayi. First submitted: 2026-08-18. Source: [arXiv:2608.18063](https://arxiv.org/abs/2608.18063). Checked: 2026-11-05.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: Internal.

Refines low-resolution edits through a source-conditioned diffusion bridge and correspondence-guided sparse attention to preserve authentic high-resolution details.

### 2608.03974 · JoyAI-Video-Edit

**JoyAI-Video-Edit: Real-Time Open-Ended Video Editing with Autoregressive Diffusion**

First author: Xiao, Yicheng. First submitted: 2026-08-04. Source: [arXiv:2608.03974](https://arxiv.org/abs/2608.03974). Checked: 2026-09-16.

Relation: **External**; topic: Temporally consistent video editing. Secondary relations: Internal.

Combines source-anchored distillation and long-horizon autoregressive training to preserve source fidelity in streaming video editing.

### 2607.28058 · cIPO

**Temporal Concentration from Rollout Errors: Implicit Preference Optimization for Text-to-Video Diffusion**

First author: Liu, Henglin. First submitted: 2026-07-30. Source: [arXiv:2607.28058](https://arxiv.org/abs/2607.28058). Checked: 2026-11-05.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: Internal.

Derives preferences from real-video reconstruction errors and concentrates updates on high-error temporal segments to reduce flicker and motion artifacts.

### 2607.25078 · Diff-ID

**Diff-ID: Identity Consistent Facial Image Generation and Morphing via Diffusion Models**

First author: Rizwan, Taimoor. First submitted: 2026-07-27. Source: [arXiv:2607.25078](https://arxiv.org/abs/2607.25078). Checked: 2026-11-05.

Relation: **Internal**; topic: Subject and identity preservation. Secondary relations: External.

Combines ArcFace and CLIP conditioning with timestep-weighted identity supervision, evaluating facial identity fidelity jointly with perceptual realism.

### 2607.17097 · HarmoHOI

**HarmoHOI: Harmonizing Appearance and 3D Motion for Multi-view Hand-Object Interaction Synthesis**

First author: Dang, Lingwei. First submitted: 2026-07-19. Source: [arXiv:2607.17097](https://arxiv.org/abs/2607.17097). Checked: 2026-09-16.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: Normative.

Jointly models synchronized interaction videos and globally aligned 3D point tracks to couple appearance, motion and multi-view geometry.

### 2607.11836 · Cycle-World

**Cycle-World: Mitigating Error Accumulation in Long-term Video World Models via Reverse-Prediction Cycle Consistency**

First author: Su, Zihan. First submitted: 2026-07-13. Source: [arXiv:2607.11836](https://arxiv.org/abs/2607.11836). Checked: 2026-11-05.

Relation: **Internal**; topic: Long-horizon video generation. Secondary relations: none recorded.

Trains with reverse-prediction cycle consistency and applies a reverse-model latent corrector at inference to suppress accumulated rollout errors.

### 2607.07051 · ReSpec / OCCUR-Bench

**Making Implicit Preservation Intent Explicit in Conversational Image Editing**

First author: Han, Soomin. First submitted: 2026-07-08. Source: [arXiv:2607.07051](https://arxiv.org/abs/2607.07051). Checked: 2026-11-05.

Relation: **External**; topic: Editing and reasoning evaluation. Secondary relations: Internal.

Tests restoration of temporarily occluded but unchanged content and uses historical references with restoration-aware instructions to preserve editing history.

### 2607.06609 · D2PO

**D2PO: Optimizing Diffusion Samplers via Dynamic Preference**

First author: Kim, Jinkyu. First submitted: 2026-07-07. Source: [arXiv:2607.06609](https://arxiv.org/abs/2607.06609). Checked: 2026-09-16.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: none recorded.

Optimizes sampler timesteps and guidance weights through dynamic preferences rather than fixed teacher-regression targets.

### 2607.05376 · MV-Forcing

**MV-Forcing: Long Multi-View Video Generation via 4D-Grounded Spatio-Temporal Self-Forcing**

First author: Fiebelman, Gal. First submitted: 2026-07-06. Source: [arXiv:2607.05376](https://arxiv.org/abs/2607.05376). Checked: 2026-09-16.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: none recorded.

Bridges view-wise and temporal autoregression with reconstructed 4D geometry and spatio-temporal self-forcing.

### 2607.04691 · From Open Loop to Closed Loop

**From Open Loop to Closed Loop: A Test-Time Iterative Optimization Framework for Reference-Consistent Image Generation**

First author: Zhao, Baixuan. First submitted: 2026-07-06. Source: [arXiv:2607.04691](https://arxiv.org/abs/2607.04691). Checked: 2026-11-05.

Relation: **External**; topic: Structural and camera control. Secondary relations: Internal.

Uses test-time feedback and a modified PID controller to refine latent control signals for reference fidelity in identity-, pose- and depth-conditioned generation.

### 2607.03960 · Reward Lightning

**Reward Lightning: Fast Video Generation via Homologous Preference Distillation**

First author: Cheng, Jiaxiang. First submitted: 2026-07-04. Source: [arXiv:2607.03960](https://arxiv.org/abs/2607.03960). Checked: 2026-11-05.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: External, Internal.

Shares latent representations between reward modeling and adversarial distillation to jointly optimize few-step generation and video preference alignment.

### 2606.27608 · Qwen-Image-2.0-RL

**Qwen-Image-2.0-RL Technical Report**

First author: Xu, Yixian. First submitted: 2026-06-25. Source: [arXiv:2606.27608](https://arxiv.org/abs/2606.27608). Checked: 2026-09-16.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: External, Internal.

Uses task-specific rewards, GRPO and on-policy distillation to align image generation and editing while preserving identity.

### 2606.26551 · PhyEditBench

**PhyEditBench: A Real-World Multi-Stage Benchmark for Physics-Aware Image Editing**

First author: Guo, Shengbin. First submitted: 2026-06-25. Source: [arXiv:2606.26551](https://arxiv.org/abs/2606.26551). Checked: 2026-09-16.

Relation: **Normative**; topic: Physical and causal evaluation. Secondary relations: External.

Uses real physical transitions and anti-physics cases to diagnose physical understanding in instruction-based image editing.

### 2606.22370 · Towards Error-Free Long Video Generation

**Towards Error-Free Long Video Generation**

First author: Chang, Shuning. First submitted: 2026-06-21. Source: [arXiv:2606.22370](https://arxiv.org/abs/2606.22370). Checked: 2026-11-05.

Relation: **Internal**; topic: Long-horizon video generation. Secondary relations: none recorded.

Combines intra-clip bidirectional and inter-clip causal attention with constant KV caching and truncation-rectified flow to reduce drift.

### 2606.22363 · Reference-free physical assessment

**Reference-Free Assessment of Physical Consistency in World Model-based Video Generation**

First author: Oh, Yun. First submitted: 2026-06-21. Source: [arXiv:2606.22363](https://arxiv.org/abs/2606.22363). Checked: 2026-11-05.

Relation: **Normative**; topic: Physical and causal evaluation. Secondary relations: Internal.

Combines SLAM- and optical-flow-based measures to rank generated robotic videos and localize physical artifacts without reference videos.

### 2606.17257 · REINS

**Pulling The REINS: Training-Free Safety Alignment of Video Diffusion Models via Representation Steering**

First author: Kundu, Rohit. First submitted: 2026-06-15. Source: [arXiv:2606.17257](https://arxiv.org/abs/2606.17257). Checked: 2026-11-05.

Relation: **Normative**; topic: Safety, erasure and capability retention. Secondary relations: External.

Steers intermediate video-transformer hidden states along a learned safety direction to redirect harmful generations without changing model weights.

### 2606.15867 · CogCanvas

**CogCanvas: A Benchmark for Evaluating Multi-Subject Reference-Based Image Generation**

First author: Nguyen, Long-Bao. First submitted: 2026-06-14. Source: [arXiv:2606.15867](https://arxiv.org/abs/2606.15867). Checked: 2026-09-16.

Relation: **Internal**; topic: Subject and identity evaluation. Secondary relations: External.

Jointly tests multi-person identity, per-subject object and fashion binding, background fidelity and interaction plausibility.

### 2606.13035 · TetherCache

**TetherCache: Stabilizing Autoregressive Long-Form Video Generation with Gated Recall and Trusted Alignment**

First author: Meng, Yu. First submitted: 2026-06-11. Source: [arXiv:2606.13035](https://arxiv.org/abs/2606.13035). Checked: 2026-11-05.

Relation: **Internal**; topic: Long-horizon video generation. Secondary relations: none recorded.

Balances relevant and diverse historical frames within a fixed cache, then aligns recalled token statistics to reduce contamination from drifted context.

### 2606.11838 · SG-PVR

**Plan-and-Verify Video Reward Reasoning with Spatio-Temporal Scene Graph Grounding**

First author: Kim, Hyomin. First submitted: 2026-06-10. Source: [arXiv:2606.11838](https://arxiv.org/abs/2606.11838). Checked: 2026-11-05.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: External, Internal.

Decomposes prompts into claims and grounds reward reasoning in persistent spatio-temporal scene graphs to evaluate and rerank compositional video alignment.

### 2606.11751 · AnchorEdit

**AnchorEdit: Maintaining Temporal Consistency in Multi-turn Image Editing via Causal Memory**

First author: Xu, Hang. First submitted: 2026-06-10. Source: [arXiv:2606.11751](https://arxiv.org/abs/2606.11751). Checked: 2026-11-05.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: Internal.

Uses autoregressive diffusion, self-rollout training and persistent source memory to reduce identity drift and accumulated errors across editing turns.

### 2606.10839 · HarmoView

**HarmoView: Harmonizing Multi-View Constraints for Identity-Consistent Video Generation**

First author: Wang, Cong. First submitted: 2026-06-09. Source: [arXiv:2606.10839](https://arxiv.org/abs/2606.10839). Checked: 2026-09-16.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: External.

Combines appearance anchors, proxy tokens and identity-separated positional encoding with a progressive multi-view training curriculum.

### 2606.08780 · Temporal-structure-preserving editing

**Beyond Consistency: Preserving Temporal Structure in Zero-Shot Video Editing**

First author: Liu, Deyin. First submitted: 2026-06-07. Source: [arXiv:2606.08780](https://arxiv.org/abs/2606.08780). Checked: 2026-09-16.

Relation: **External**; topic: Temporally consistent video editing. Secondary relations: Internal.

Preserves source-video temporal organization using semantic clip partitioning, anchor frames and clip-adaptive token merging.

### 2606.02553 · LongLive-RAG

**LongLive-RAG: A General Retrieval-Augmented Framework for Long Video Generation**

First author: Hu, Qixin. First submitted: 2026-06-01. Source: [arXiv:2606.02553](https://arxiv.org/abs/2606.02553). Checked: 2026-11-05.

Relation: **Internal**; topic: Long-horizon video generation. Secondary relations: none recorded.

Retrieves non-local self-generated latent history with temporal-change-aware embeddings to reduce identity drift caused by sliding-window conditioning.

### 2606.01481 · SafeGen-Bench

**SafeGen-Bench: Benchmarking Safety in Image-Conditioned Text-to-Video Generation**

First author: Ma, Yingzi. First submitted: 2026-05-31. Source: [arXiv:2606.01481](https://arxiv.org/abs/2606.01481). Checked: 2026-09-16.

Relation: **Normative**; topic: Safety, erasure and capability retention. Secondary relations: External, Internal.

Tests unsafe behaviors that can emerge from jointly benign-looking image and text inputs in conditional video generation.

### 2606.00793 · MBench

**MBench: A Comprehensive Benchmark on Memory Capability for Video World Models**

First author: Zhang, Shengjun. First submitted: 2026-05-30. Source: [arXiv:2606.00793](https://arxiv.org/abs/2606.00793). Checked: 2026-11-05.

Relation: **Internal**; topic: Subject and identity evaluation. Secondary relations: Normative.

Measures long-term entity, environment and causal memory using real-video conditions, rule-based metrics and VLM evaluation across twelve dimensions.

### 2605.31033 · SlotMemory

**SlotMemory: Object-Centric KV Memory for Streaming Long-Video Generation**

First author: Dou, Weijia. First submitted: 2026-05-29. Source: [arXiv:2605.31033](https://arxiv.org/abs/2605.31033). Checked: 2026-11-05.

Relation: **Internal**; topic: Long-horizon video generation. Secondary relations: External.

Indexes original transformer KV tokens through reusable semantic slots to preserve recurring entities and support prompt-aware long-range retrieval.

### 2605.28902 · OCE

**Orthogonal Concept Erasure for Diffusion Models**

First author: Sun, Yuhao. First submitted: 2026-05-27. Source: [arXiv:2605.28902](https://arxiv.org/abs/2605.28902). Checked: 2026-09-16.

Relation: **Normative**; topic: Safety, erasure and capability retention. Secondary relations: none recorded.

Uses multiplicative orthogonal parameter transformations to separate concept removal from broader generative-capability preservation.

### 2605.28615 · BiDPO / BiComp

**Compositional Text-to-Image Generation Via Region-aware Bimodal Direct Preference Optimization**

First author: Liu, Zhuohan. First submitted: 2026-05-27. Source: [arXiv:2605.28615](https://arxiv.org/abs/2605.28615). Checked: 2026-09-16.

Relation: **External**; topic: Compositionality and spatial grounding. Secondary relations: Normative.

Combines image-text preference optimization, compositional preference data and region-level guidance for prompt fidelity.

### 2605.26525 · ReCA / MSVE-Bench

**ReCA: Multi-Shot Long Video Extrapolation via Recursive Context Allocation**

First author: Liu, Akide. First submitted: 2026-05-26. Source: [arXiv:2605.26525](https://arxiv.org/abs/2605.26525). Checked: 2026-09-16.

Relation: **Internal**; topic: Multi-shot narratives and persistent memory. Secondary relations: External.

Allocates planning and generation context hierarchically to preserve observed state while extending a source clip into multiple shots.

### 2605.20183 · MSAVBench

**MSAVBench: Towards Comprehensive and Reliable Evaluation of Multi-Shot Audio-Video Generation**

First author: Wei, Yujie. First submitted: 2026-05-19. Source: [arXiv:2605.20183](https://arxiv.org/abs/2605.20183). Checked: 2026-09-16.

Relation: **Internal**; topic: Multi-shot narratives and persistent memory. Secondary relations: External.

Evaluates video, audio, shots and references with adaptive segmentation and tool-grounded evidence for multi-shot audio-video generation.

### 2605.19876 · SEGS

**Structural Energy Guidance for View-Consistent Text-to-3D Generation**

First author: Zhang, Qing. First submitted: 2026-05-19. Source: [arXiv:2605.19876](https://arxiv.org/abs/2605.19876). Checked: 2026-09-16.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: none recorded.

Injects structural-energy gradients derived from diffusion features to mitigate inconsistent geometry and Janus artifacts across views.

### 2605.19320 · TextAlign

**TextAlign: Preference Alignment for Text Rendering with Hierarchical Rewards**

First author: Cui, Mingxuan. First submitted: 2026-05-19. Source: [arXiv:2605.19320](https://arxiv.org/abs/2605.19320). Checked: 2026-09-16.

Relation: **External**; topic: Typography and text rendering. Secondary relations: Normative.

Decomposes rendering defects into global, word and glyph levels to supply hierarchical rewards for preference alignment.

### 2605.16951 · Edit-GRPO

**Edit-GRPO: A Locality-Preserving Policy Optimization Framework for Image Editing**

First author: Xu, Shaodong. First submitted: 2026-05-16. Source: [arXiv:2605.16951](https://arxiv.org/abs/2605.16951). Checked: 2026-11-05.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: Normative.

Decouples region-specific editing and preservation rewards to reduce unintended changes outside target regions during diffusion-editor post-training.

### 2605.15199 · EntityBench / EntityMem

**EntityBench: Towards Entity-Consistent Long-Range Multi-Shot Video Generation**

First author: He, Ruozhen. First submitted: 2026-05-14. Source: [arXiv:2605.15199](https://arxiv.org/abs/2605.15199). Checked: 2026-09-16.

Relation: **Internal**; topic: Multi-shot narratives and persistent memory. Secondary relations: External.

Tracks recurring characters, objects and locations across long shot sequences, with fidelity-gated scoring and a persistent entity-memory baseline.

### 2605.12496 · CausalCine

**CausalCine: Real-Time Autoregressive Generation for Multi-Shot Video Narratives**

First author: Meng, Yihao. First submitted: 2026-05-12. Source: [arXiv:2605.12496](https://arxiv.org/abs/2605.12496). Checked: 2026-09-16.

Relation: **Internal**; topic: Multi-shot narratives and persistent memory. Secondary relations: External.

Uses content-aware memory routing and causal multi-shot training to support streaming narratives with changing prompts and shot boundaries.

### 2605.10806 · PhyGround / PhyJudge-9B

**PhyGround: Benchmarking Physical Reasoning in Generative World Models**

First author: Lin, Juyi. First submitted: 2026-05-11. Source: [arXiv:2605.10806](https://arxiv.org/abs/2605.10806). Checked: 2026-09-16.

Relation: **Normative**; topic: Physical and causal evaluation. Secondary relations: Internal.

Grounds physical evaluation in observable law-specific questions, controlled human annotations and a specialized visual-language judge.

### 2605.10434 · WorldReasonBench / WorldRewardBench

**WorldReasonBench: Human-Aligned Stress Testing of Video Generators as Future World-State Predictors**

First author: Wu, Keming. First submitted: 2026-05-11. Source: [arXiv:2605.10434](https://arxiv.org/abs/2605.10434). Checked: 2026-11-05.

Relation: **Normative**; topic: Physical and causal evaluation. Secondary relations: Internal, External.

Tests future-state evolution from initial conditions and actions with process-aware reasoning checks, plus expert preference pairs for world-reasoning rewards.

### 2605.07503 · Diffusion-APO

**Diffusion-APO: Trajectory-Aware Direct Preference Alignment for Video Diffusion Transformers**

First author: Zhu, Jingyuan. First submitted: 2026-05-08. Source: [arXiv:2605.07503](https://arxiv.org/abs/2605.07503). Checked: 2026-09-16.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: External.

Aligns preference-training noise with inference trajectories and supports several online and offline video-alignment stages.

### 2605.07061 · AV-Phys Bench / AV-Phys Agent

**Do Joint Audio-Video Generation Models Understand Physics?**

First author: Cui, Zijun. First submitted: 2026-05-08. Source: [arXiv:2605.07061](https://arxiv.org/abs/2605.07061). Checked: 2026-11-05.

Relation: **Normative**; topic: Physical and causal evaluation. Secondary relations: External, Internal.

Tests visual, audio and cross-modal physical commonsense across steady scenes and transitions, combining rubric judgments with acoustic measurements.

### 2605.01761 · TrajShield

**TrajShield: Trajectory-Level Safety Mediation for Defending Text-to-Video Models Against Jailbreak Attacks**

First author: Zou, Quanchen. First submitted: 2026-05-03. Source: [arXiv:2605.01761](https://arxiv.org/abs/2605.01761). Checked: 2026-09-16.

Relation: **Normative**; topic: Safety, erasure and capability retention. Secondary relations: External, Internal.

Uses trajectory-level risk analysis and targeted prompt rewriting to address unsafe intent and temporally emerging video risks.

### 2604.21036 · Target-based fairness prompting

**Who Defines Fairness? Target-Based Prompting for Demographic Representation in Generative Models**

First author: Nizam, Marzia Binta. First submitted: 2026-04-22. Source: [arXiv:2604.21036](https://arxiv.org/abs/2604.21036). Checked: 2026-09-16.

Relation: **Normative**; topic: Safety, erasure and capability retention. Secondary relations: External.

Audits generated demographic representation against explicitly declared target distributions rather than assuming one universal fairness target.

### 2604.11797 · SyncFix

**SyncFix: Fixing 3D Reconstructions via Multi-View Synchronization**

First author: Li, Deming. First submitted: 2026-04-13. Source: [arXiv:2604.11797](https://arxiv.org/abs/2604.11797). Checked: 2026-11-05.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: External.

Learns a joint latent bridge across reconstructed views to synchronize refinement and reduce semantic and geometric inconsistency, with optional sparse references.

### 2604.04575 · Erasure or Erosion?

**Erasure or Erosion? Evaluating Compositional Degradation in Unlearned Text-To-Image Diffusion Models**

First author: Koma, Arian Komaei. First submitted: 2026-04-06. Source: [arXiv:2604.04575](https://arxiv.org/abs/2604.04575). Checked: 2026-09-16.

Relation: **Normative**; topic: Safety, erasure and capability retention. Secondary relations: External.

Audits how concept unlearning affects attribute binding, spatial relations and counting rather than checking erasure success alone.

### 2604.02817 · MMPhysVideo

**MMPhysVideo: Scaling Physical Plausibility in Video Generation via Joint Multimodal Modeling**

First author: Lin, Shubo. First submitted: 2026-04-03. Source: [arXiv:2604.02817](https://arxiv.org/abs/2604.02817). Checked: 2026-09-16.

Relation: **Normative**; topic: Physics-aware generation. Secondary relations: Internal.

Jointly models appearance, geometry and trajectory cues, then distills learned physical priors into an efficient video generator.

### 2603.29029 · MMFace-DiT

**MMFace-DiT: A Dual-Stream Diffusion Transformer for High-Fidelity Multimodal Face Generation**

First author: Krishnamurthy, Bharath. First submitted: 2026-03-30. Source: [arXiv:2603.29029](https://arxiv.org/abs/2603.29029). Checked: 2026-09-16.

Relation: **External**; topic: Structural and camera control. Secondary relations: none recorded.

Fuses semantic text and spatial mask or sketch conditions within a dual-stream diffusion transformer for controllable face synthesis.

### 2603.22228 · SpatialReward / SpatRelBench

**SpatialReward: Verifiable Spatial Reward Modeling for Fine-Grained Spatial Consistency in Text-to-Image Generation**

First author: Zhou, Sashuai. First submitted: 2026-03-23. Source: [arXiv:2603.22228](https://arxiv.org/abs/2603.22228). Checked: 2026-09-16.

Relation: **External**; topic: Compositionality and spatial grounding. Secondary relations: Normative.

Grounds spatial reward judgments in decomposed prompts and detected objects; introduces SpatRelBench for fine-grained spatial evaluation.

### 2603.19607 · Physion-Eval

**Physion-Eval: Evaluating Physical Realism in Generated Video via Human Reasoning**

First author: Zhang, Qin. First submitted: 2026-03-20. Source: [arXiv:2603.19607](https://arxiv.org/abs/2603.19607). Checked: 2026-09-16.

Relation: **Normative**; topic: Physical and causal evaluation. Secondary relations: Internal.

Provides expert reasoning traces and temporally localized physical-glitch annotations for diagnosing generated-video realism failures.

### 2603.18639 · PhysVideo / PhysMV

**PhysVideo: Physically Plausible Video Generation with Cross-View Geometry Guidance**

First author: Wang, Cong. First submitted: 2026-03-19. Source: [arXiv:2603.18639](https://arxiv.org/abs/2603.18639). Checked: 2026-09-16.

Relation: **Normative**; topic: Physics-aware generation. Secondary relations: Internal.

Uses physics-aware multi-view foreground generation and background synthesis to couple motion plausibility with cross-view geometry.

### 2603.17117 · MosaicMem

**MosaicMem: Hybrid Spatial Memory for Controllable Video World Models**

First author: Yu, Wei. First submitted: 2026-03-17. Source: [arXiv:2603.17117](https://arxiv.org/abs/2603.17117). Checked: 2026-11-05.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: External.

Lifts image patches into 3D for targeted retrieval and composes aligned observations in queried views while permitting dynamic scene changes.

### 2603.11556 · DIAE

**Enhancing Image Aesthetics with Dual-Conditioned Diffusion Models Guided by Multimodal Perception**

First author: Nan, Xinyu. First submitted: 2026-03-12. Source: [arXiv:2603.11556](https://arxiv.org/abs/2603.11556). Checked: 2026-09-16.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: External, Internal.

Uses multimodal aesthetic guidance and weakly paired supervision to improve aesthetics while retaining image content.

### 2603.10256 · ID-LoRA

**ID-LoRA: Identity-Driven Audio-Video Personalization with In-Context LoRA**

First author: Dahan, Aviad. First submitted: 2026-03-10. Source: [arXiv:2603.10256](https://arxiv.org/abs/2603.10256). Checked: 2026-09-16.

Relation: **Internal**; topic: Subject and identity preservation. Secondary relations: External.

Jointly personalizes visual appearance and voice using reference conditioning, separated temporal positions and identity guidance.

### 2603.07119 · TIQA / ANTIQA

**TIQA: Human-Aligned Text Quality Assessment in Generated Images**

First author: Koltsov, Kirill. First submitted: 2026-03-07. Source: [arXiv:2603.07119](https://arxiv.org/abs/2603.07119). Checked: 2026-09-16.

Relation: **External**; topic: Typography and text rendering. Secondary relations: Normative.

Evaluates perceptual quality of rendered text with human-labeled crops and images rather than relying only on OCR correctness.

### 2603.06032 · StruVis

**StruVis: Enhancing Reasoning-based Text-to-Image Generation via Thinking with Structured Vision**

First author: Lyu, Yuanhuiyi. First submitted: 2026-03-06. Source: [arXiv:2603.06032](https://arxiv.org/abs/2603.06032). Checked: 2026-09-16.

Relation: **External**; topic: Compositionality and spatial grounding. Secondary relations: none recorded.

Uses structured visual representations as intermediate reasoning states to improve prompt interpretation before image generation.

### 2602.20903 · TextPecker

**TextPecker: Rewarding Structural Anomaly Quantification for Enhancing Visual Text Rendering**

First author: Zhu, Hanshen. First submitted: 2026-02-24. Source: [arXiv:2602.20903](https://arxiv.org/abs/2602.20903). Checked: 2026-09-16.

Relation: **External**; topic: Typography and text rendering. Secondary relations: Normative.

Uses character-level structural anomaly supervision to make text-rendering rewards sensitive to malformed glyphs and distortions.

### 2602.14186 · UniRef-Image-Edit

**UniRef-Image-Edit: Towards Scalable and Consistent Multi-Reference Image Editing**

First author: Wei, Hongyang. First submitted: 2026-02-15. Source: [arXiv:2602.14186](https://arxiv.org/abs/2602.14186). Checked: 2026-11-05.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: Internal, Normative.

Serializes reference latents under a shared pixel budget and applies multi-source policy optimization to reconcile cross-reference constraints during image editing.

### 2602.13994 · SpatialID

**Inject Where It Matters: Training-Free Spatially-Adaptive Identity Preservation for Text-to-Image Personalization**

First author: Li, Guandong. First submitted: 2026-02-15. Source: [arXiv:2602.13994](https://arxiv.org/abs/2602.13994). Checked: 2026-09-16.

Relation: **Internal**; topic: Subject and identity preservation. Secondary relations: External.

Restricts identity injection spatially and schedules it over denoising to reduce interference with background and prompt-driven content.

### 2602.13637 · DCDM

**DCDM: Divide-and-Conquer Diffusion Models for Consistency-Preserving Video Generation**

First author: Zhao, Haoyu. First submitted: 2026-02-14. Source: [arXiv:2602.13637](https://arxiv.org/abs/2602.13637). Checked: 2026-09-16.

Relation: **Internal**; topic: Multi-shot narratives and persistent memory. Secondary relations: External, Normative.

Separates intra-clip semantics, inter-clip camera control and inter-shot element persistence into complementary video-generation components.

### 2602.10113 · ConsID-Gen / ConsIDVid

**ConsID-Gen: View-Consistent and Identity-Preserving Image-to-Video Generation**

First author: Wu, Mingyang. First submitted: 2026-02-10. Source: [arXiv:2602.10113](https://arxiv.org/abs/2602.10113). Checked: 2026-09-16.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: External.

Augments image-to-video conditioning with auxiliary views and evaluates identity and geometry using the ConsIDVid data and benchmark.

### 2602.06195 · DeDPO

**DeDPO: Debiased Direct Preference Optimization for Diffusion Models**

First author: Pham, Khiem. First submitted: 2026-02-05. Source: [arXiv:2602.06195](https://arxiv.org/abs/2602.06195). Checked: 2026-09-16.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: none recorded.

Corrects systematic bias in synthetic preference labels to combine limited human feedback with inexpensive AI annotations.

### 2602.02123 · MLV-Edit

**MLV-Edit: Towards Consistent and Highly Efficient Editing for Minute-Level Videos**

First author: Cao, Yangyi. First submitted: 2026-02-02. Source: [arXiv:2602.02123](https://arxiv.org/abs/2602.02123). Checked: 2026-09-16.

Relation: **External**; topic: Temporally consistent video editing. Secondary relations: Internal.

Uses flow blending at segment boundaries and attention anchors to reduce flicker and structural drift in minute-length editing.

### 2601.17756 · MV-S2V

**MV-S2V: Multi-View Subject-Consistent Video Generation**

First author: Song, Ziyang. First submitted: 2026-01-25. Source: [arXiv:2601.17756](https://arxiv.org/abs/2601.17756). Checked: 2026-09-16.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: External.

Uses multiple reference views and temporally shifted positional encoding to separate subject identity from reference viewpoint.

### 2601.16296 · Memory-V2V

**Memory-V2V: Memory-Augmented Video-to-Video Diffusion for Consistent Multi-Turn Editing**

First author: Lee, Dohun. First submitted: 2026-01-22. Source: [arXiv:2601.16296](https://arxiv.org/abs/2601.16296). Checked: 2026-11-05.

Relation: **External**; topic: Temporally consistent video editing. Secondary relations: Internal.

Retrieves earlier edits from external memory and integrates them through relevance-aware tokenization and compression to preserve content across editing turns.

### 2601.15286 · Iterative refinement

**Iterative Refinement Improves Compositional Image Generation**

First author: Jaiswal, Shantanu. First submitted: 2026-01-21. Source: [arXiv:2601.15286](https://arxiv.org/abs/2601.15286). Checked: 2026-09-16.

Relation: **External**; topic: Compositionality and spatial grounding. Secondary relations: none recorded.

Uses a vision-language critic to guide sequential corrections of objects, attributes and relations during test-time generation.

### 2601.05572 · Generalized multi-image editing

**Towards Generalized Multi-Image Editing for Unified Multimodal Models**

First author: Xu, Pengcheng. First submitted: 2026-01-09. Source: [arXiv:2601.05572](https://arxiv.org/abs/2601.05572). Checked: 2026-09-16.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: Internal.

Disambiguates multiple input images through latent separators and image-index encoding; evaluates cross-image editing integration.

### 2601.03655 · VideoMemory

**VideoMemory: Toward Consistent Video Generation via Memory Integration**

First author: Zhou, Jinsong. First submitted: 2026-01-07. Source: [arXiv:2601.03655](https://arxiv.org/abs/2601.03655). Checked: 2026-11-05.

Relation: **Internal**; topic: Multi-shot narratives and persistent memory. Secondary relations: External.

Stores and updates visual-semantic entity states across planned shots to preserve characters, props and backgrounds; evaluates multi-shot persistence.

### 2601.00535 · FreeText

**FreeText: Training-Free Text Rendering in Diffusion Transformers via Attention Localization and Spectral Glyph Injection**

First author: Zhang, Ruiqiang. First submitted: 2026-01-02. Source: [arXiv:2601.00535](https://arxiv.org/abs/2601.00535). Checked: 2026-09-16.

Relation: **External**; topic: Typography and text rendering. Secondary relations: none recorded.

Separates text-region localization from glyph injection to improve visual text rendering without retraining the generator.

### 2512.19539 · StoryMem / ST-Bench

**StoryMem: Multi-shot Long Video Storytelling with Memory**

First author: Zhang, Kaiwen. First submitted: 2025-12-22. Source: [arXiv:2512.19539](https://arxiv.org/abs/2512.19539). Checked: 2026-09-16.

Relation: **Internal**; topic: Multi-shot narratives and persistent memory. Secondary relations: External.

Conditions iterative shot synthesis on selected historical keyframes and introduces ST-Bench for long-form storytelling evaluation.

### 2512.14699 · MemFlow

**MemFlow: Flowing Adaptive Memory for Consistent and Efficient Long Video Narratives**

First author: Ji, Sihui. First submitted: 2025-12-16. Source: [arXiv:2512.14699](https://arxiv.org/abs/2512.14699). Checked: 2026-11-05.

Relation: **Internal**; topic: Long-horizon video generation. Secondary relations: External.

Updates a bounded memory using prompt-conditioned retrieval and sparsely activates relevant historical tokens for coherent interactive long-video narratives.

### 2512.14099 · ViewMask-1-to-3

**ViewMask-1-to-3: Multi-View Consistent Image Generation via Multimodal Discrete Diffusion Models**

First author: Zhu, Ruishu. First submitted: 2025-12-16. Source: [arXiv:2512.14099](https://arxiv.org/abs/2512.14099). Checked: 2026-11-05.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: External.

Models multiple views as visual-token sequences and uses joint masked-token diffusion to encourage cross-view agreement without explicit geometric priors.

### 2512.13604 · LongVie 2

**LongVie 2: Multimodal Controllable Ultra-Long Video World Model**

First author: Gao, Jianxiong. First submitted: 2025-12-15. Source: [arXiv:2512.13604](https://arxiv.org/abs/2512.13604). Checked: 2026-11-05.

Relation: **Internal**; topic: Long-horizon video generation. Secondary relations: External.

Combines dense-sparse controls, degraded-input training and adjacent-clip historical context to retain visual quality and temporal coherence over long rollouts.

### 2512.13392 · Beyond the Visible

**Beyond the Visible: Disocclusion-Aware Editing via Proxy Dynamic Graphs**

First author: Qi, Anran. First submitted: 2025-12-15. Source: [arXiv:2512.13392](https://arxiv.org/abs/2512.13392). Checked: 2026-09-16.

Relation: **External**; topic: Structural and camera control. Secondary relations: Internal.

Separates articulated motion from appearance editing to control newly revealed regions in image-to-video generation.

### 2512.04519 · VideoSSM

**VideoSSM: Autoregressive Long Video Generation with Hybrid State-Space Memory**

First author: Yu, Yifei. First submitted: 2025-12-04. Source: [arXiv:2512.04519](https://arxiv.org/abs/2512.04519). Checked: 2026-11-05.

Relation: **Internal**; topic: Long-horizon video generation. Secondary relations: External.

Combines an evolving state-space global memory with local context windows to preserve scene dynamics and reduce motion drift and repetition.

### 2512.03041 · MultiShotMaster

**MultiShotMaster: A Controllable Multi-Shot Video Generation Framework**

First author: Wang, Qinghe. First submitted: 2025-12-02. Source: [arXiv:2512.03041](https://arxiv.org/abs/2512.03041). Checked: 2026-11-05.

Relation: **Internal**; topic: Multi-shot narratives and persistent memory. Secondary relations: External.

Uses shot-aware and spatiotemporal RoPE variants to preserve narrative order and bind reference identities and scene controls across shots.

### 2511.22228 · 3DC-MVE

**3D-Consistent Multi-View Editing by Correspondence Guidance**

First author: Bengtson, Josef. First submitted: 2025-11-27. Source: [arXiv:2511.22228](https://arxiv.org/abs/2511.22228). Checked: 2026-11-05.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: External.

Guides diffusion or flow editing with a correspondence-based consistency loss to preserve geometric and photometric agreement across scene views.

### 2511.20614 · ImageCritic

**The Consistency Critic: Correcting Inconsistencies in Generated Images via Reference-Guided Attentive Alignment**

First author: Ouyang, Ziheng. First submitted: 2025-11-25. Source: [arXiv:2511.20614](https://arxiv.org/abs/2511.20614). Checked: 2026-11-05.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: Internal.

Uses reference-guided post-editing, a detail encoder and attention-alignment supervision to correct fine-grained subject inconsistencies in generated images.

### 2511.06365 · SuRe (formerly V-Shuffle)

**Transfer the Style, Not the Semantics: Mitigating Semantic Leakage in Image-Guided Stylization**

First author: Tang, Haojun. First submitted: 2025-11-09. Source: [arXiv:2511.06365](https://arxiv.org/abs/2511.06365). Checked: 2026-11-25.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: none recorded.

Shuffles style value tokens and progressively restores their pairing with keys to reduce semantic leakage while retaining reference appearance.

### 2510.27285 · S-GRACE

**Rethinking Robust Adversarial Concept Erasure in Diffusion Models**

First author: Yin, Qinghong. First submitted: 2025-10-31. Source: [arXiv:2510.27285](https://arxiv.org/abs/2510.27285). Checked: 2026-09-16.

Relation: **Normative**; topic: Safety, erasure and capability retention. Secondary relations: none recorded.

Uses semantic guidance during adversarial erasure training to improve concept coverage while limiting collateral changes.

### 2510.24657 · GRAG

**Group Relative Attention Guidance for Image Editing**

First author: Zhang, Xuanpu. First submitted: 2025-10-28. Source: [arXiv:2510.24657](https://arxiv.org/abs/2510.24657). Checked: 2026-11-05.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: Internal.

Reweights content-specific attention signals relative to layer-dependent biases to balance source-image fidelity and instruction strength without fine-tuning.

### 2510.20822 · HoloCine

**HoloCine: Holistic Generation of Cinematic Multi-Shot Long Video Narratives**

First author: Meng, Yihao. First submitted: 2025-10-23. Source: [arXiv:2510.20822](https://arxiv.org/abs/2510.20822). Checked: 2026-09-16.

Relation: **Internal**; topic: Multi-shot narratives and persistent memory. Secondary relations: External.

Combines shot-local text conditioning with sparse inter-shot attention for jointly generated, coherent cinematic scenes.

### 2510.16888 · UniWorld-V2 / Edit-R1

**Uniworld-V2: Reinforce Image Editing with Diffusion Negative-aware Finetuning and MLLM Implicit Feedback**

First author: Li, Zongjian. First submitted: 2025-10-19. Source: [arXiv:2510.16888](https://arxiv.org/abs/2510.16888). Checked: 2026-09-16.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: External, Internal.

Combines DiffusionNFT and multimodal-model feedback for post-training instruction editing, with filtering to reduce scoring noise.

### 2510.14981 · Coupled Diffusion Sampling

**Coupled Diffusion Sampling for Training-Free Multi-View Image Editing**

First author: Alzayer, Hadi. First submitted: 2025-10-16. Source: [arXiv:2510.14981](https://arxiv.org/abs/2510.14981). Checked: 2026-11-05.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: External.

Couples trajectories from pretrained image-editing and multiview distributions to regularize cross-view edits without explicit 3D optimization.

### 2510.13702 · MVCustom

**MVCustom: Multi-View Customized Diffusion via Geometric Latent Rendering and Completion**

First author: Shin, Minjung. First submitted: 2025-10-15. Source: [arXiv:2510.13702](https://arxiv.org/abs/2510.13702). Checked: 2026-11-05.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: External.

Combines subject-specific feature fields, depth-aware rendering and latent completion to jointly control camera pose, appearance customization and cross-view geometry.

### 2510.12784 · SRUM

**SRUM: Fine-Grained Self-Rewarding for Unified Multimodal Models**

First author: Jin, Weiyang. First submitted: 2025-10-14. Source: [arXiv:2510.12784](https://arxiv.org/abs/2510.12784). Checked: 2026-09-16.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: External.

Uses a unified model's understanding branch to provide global and object-local feedback for its image-generation branch.

### 2510.02283 · Self-Forcing++

**Self-Forcing++: Towards Minute-Scale High-Quality Video Generation**

First author: Cui, Justin. First submitted: 2025-10-02. Source: [arXiv:2510.02283](https://arxiv.org/abs/2510.02283). Checked: 2026-09-16.

Relation: **Internal**; topic: Long-horizon video generation. Secondary relations: none recorded.

Supervises sampled segments of self-generated long videos to reduce error accumulation beyond short-teacher training horizons.

### 2509.22799 · VideoScore2 / VideoFeedback2

**VideoScore2: Think before You Score in Generative Video Evaluation**

First author: He, Xuan. First submitted: 2025-09-26. Source: [arXiv:2509.22799](https://arxiv.org/abs/2509.22799). Checked: 2026-09-16.

Relation: **Normative**; topic: Physical and causal evaluation. Secondary relations: External, Internal.

Produces interpretable assessments of visual quality, text alignment and physical or commonsense consistency using human-annotated video feedback.

### 2509.22622 · LongLive

**LongLive: Real-time Interactive Long Video Generation**

First author: Yang, Shuai. First submitted: 2025-09-26. Source: [arXiv:2509.22622](https://arxiv.org/abs/2509.22622). Checked: 2026-09-16.

Relation: **Internal**; topic: Long-horizon video generation. Secondary relations: External.

Combines long-rollout training, prompt-aware cache refresh and frame sinks to preserve consistency during interactive long-video generation.

### 2509.21433 · DyME / ErasureBench-H

**DyME: Dynamic Multi-Concept Erasure in Diffusion Models with Bi-Level Orthogonal LoRA Adaptation**

First author: Liu, Jiaqi. First submitted: 2025-09-25. Source: [arXiv:2509.21433](https://arxiv.org/abs/2509.21433). Checked: 2026-09-16.

Relation: **Normative**; topic: Safety, erasure and capability retention. Secondary relations: none recorded.

Composes concept-specific erasure adapters with orthogonality constraints and evaluates interference on a hierarchical erasure benchmark.

### 2509.16117 · DiffusionNFT

**DiffusionNFT: Online Diffusion Reinforcement with Forward Process**

First author: Zheng, Kaiwen. First submitted: 2025-09-19. Source: [arXiv:2509.16117](https://arxiv.org/abs/2509.16117). Checked: 2026-09-16.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: External.

Contrasts positively and negatively rewarded generations in a forward-process objective without requiring reverse-trajectory likelihoods.

### 2508.21058 · Mixture of Contexts

**Mixture of Contexts for Long Video Generation**

First author: Cai, Shengqu. First submitted: 2025-08-28. Source: [arXiv:2508.21058](https://arxiv.org/abs/2508.21058). Checked: 2026-11-05.

Relation: **Internal**; topic: Long-horizon video generation. Secondary relations: none recorded.

Learns sparse routing to informative historical chunks while retaining caption and local anchors, supporting identity, action and scene persistence.

### 2508.17472 · T2I-ReasonBench

**T2I-ReasonBench: Benchmarking Reasoning-Informed Text-to-Image Generation**

First author: Sun, Kaiyue. First submitted: 2025-08-24. Source: [arXiv:2508.17472](https://arxiv.org/abs/2508.17472). Checked: 2026-09-16.

Relation: **External**; topic: Editing and reasoning evaluation. Secondary relations: Normative.

Separates reasoning accuracy from image quality across idioms, textual design, entity reasoning and scientific reasoning.

### 2508.16577 · MV-RAG

**MV-RAG: Retrieval Augmented Multiview Diffusion**

First author: Dayani, Yosef. First submitted: 2025-08-22. Source: [arXiv:2508.16577](https://arxiv.org/abs/2508.16577). Checked: 2026-11-05.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: External.

Conditions multiview diffusion on retrieved images and trains held-out-view prediction to improve 3D consistency and prompt fidelity for rare concepts.

### 2508.11484 · CineTrans / Cine250K

**CineTrans: Learning to Generate Videos with Cinematic Transitions via Masked Diffusion Models**

First author: Wu, Xiaoxue. First submitted: 2025-08-15. Source: [arXiv:2508.11484](https://arxiv.org/abs/2508.11484). Checked: 2026-11-05.

Relation: **Internal**; topic: Multi-shot narratives and persistent memory. Secondary relations: External.

Uses shot-boundary-aware attention masks and annotated multi-shot training data to control cinematic transitions while retaining temporal coherence.

### 2508.03694 · LongVie / LongVGenBench

**LongVie: Multimodal-Guided Controllable Ultra-Long Video Generation**

First author: Gao, Jianxiong. First submitted: 2025-08-05. Source: [arXiv:2508.03694](https://arxiv.org/abs/2508.03694). Checked: 2026-11-05.

Relation: **Internal**; topic: Long-horizon video generation. Secondary relations: External.

Aligns clip noise and control normalization, combining dense and sparse guidance with degradation-aware training for temporally coherent controlled video.

### 2508.03034 · MoCA / CelebIPVid

**MoCA: Identity-Preserving Text-to-Video Generation via Mixture of Cross Attention**

First author: Xie, Qi. First submitted: 2025-08-05. Source: [arXiv:2508.03034](https://arxiv.org/abs/2508.03034). Checked: 2026-11-05.

Relation: **Internal**; topic: Subject and identity preservation. Secondary relations: External.

Uses temporally pooled identity features, cross-attention experts and video perceptual supervision to preserve facial identity across frames.

### 2508.02324 · Qwen-Image

**Qwen-Image Technical Report**

First author: Wu, Chenfei. First submitted: 2025-08-04. Source: [arXiv:2508.02324](https://arxiv.org/abs/2508.02324). Checked: 2026-09-16.

Relation: **External**; topic: Typography and text rendering. Secondary relations: Internal.

Combines multilingual text-rendering training with semantic and reconstructive image encodings for editing fidelity.

### 2506.23729 · Proteus-ID / Proteus-Bench

**Proteus-ID: ID-Consistent and Motion-Coherent Video Customization**

First author: Zhang, Guiyu. First submitted: 2025-06-30. Source: [arXiv:2506.23729](https://arxiv.org/abs/2506.23729). Checked: 2026-11-05.

Relation: **Internal**; topic: Subject and identity preservation. Secondary relations: External.

Combines multimodal identity fusion, time-aware identity injection and motion-weighted learning to balance identity fidelity with natural motion.

### 2506.18871 · OmniGen2

**OmniGen2: Towards Instruction-Aligned Multimodal Generation**

First author: Wu, Chenyuan. First submitted: 2025-06-23. Source: [arXiv:2506.18871](https://arxiv.org/abs/2506.18871). Checked: 2026-09-16.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: Internal.

Unifies generation, editing and in-context tasks; introduces OmniContext to evaluate reference-conditioned subject consistency.

### 2506.15742 · FLUX.1 Kontext

**FLUX.1 Kontext: Flow Matching for In-Context Image Generation and Editing in Latent Space**

First author: Black Forest Labs. First submitted: 2025-06-17. Source: [arXiv:2506.15742](https://arxiv.org/abs/2506.15742). Checked: 2026-09-16.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: Internal.

Uses joint text-image context for generation and iterative editing; KontextBench separates local edits, reference consistency and text editing.

### 2506.09612 · Asymmetry Zigzag Sampling

**Consistent Story Generation with Asymmetry Zigzag Sampling**

First author: Li, Mingxiao. First submitted: 2025-06-11. Source: [arXiv:2506.09612](https://arxiv.org/abs/2506.09612). Checked: 2026-09-16.

Relation: **Internal**; topic: Subject and identity preservation. Secondary relations: External.

Alternates asymmetric prompts and shared visual cues during training-free sampling to preserve subjects across story panels.

### 2506.08009 · Self Forcing

**Self Forcing: Bridging the Train-Test Gap in Autoregressive Video Diffusion**

First author: Huang, Xun. First submitted: 2025-06-09. Source: [arXiv:2506.08009](https://arxiv.org/abs/2506.08009). Checked: 2026-09-16.

Relation: **Internal**; topic: Long-horizon video generation. Secondary relations: none recorded.

Trains on self-generated context to reduce exposure bias; long extrapolation still requires separate consistency evaluation.

### 2506.07977 · OneIG-Bench

**OneIG-Bench: Omni-dimensional Nuanced Evaluation for Image Generation**

First author: Chang, Jingjing. First submitted: 2025-06-09. Source: [arXiv:2506.07977](https://arxiv.org/abs/2506.07977). Checked: 2026-09-16.

Relation: **External**; topic: Editing and reasoning evaluation. Secondary relations: Normative.

Separates prompt alignment, rendered text, reasoning, style and diversity into selectable image-generation evaluation dimensions.

### 2506.04225 · Voyager

**Voyager: Long-Range and World-Consistent Video Diffusion for Explorable 3D Scene Generation**

First author: Huang, Tianyu. First submitted: 2025-06-04. Source: [arXiv:2506.04225](https://arxiv.org/abs/2506.04225). Checked: 2026-11-05.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: External.

Jointly generates aligned RGB and depth while maintaining a culled world cache for camera-controlled, geometrically coherent scene exploration.

### 2506.03147 · UniWorld

**UniWorld: High-Resolution Semantic Encoders for Unified Visual Understanding and Generation**

First author: Lin, Bin. First submitted: 2025-06-03. Source: [arXiv:2506.03147](https://arxiv.org/abs/2506.03147). Checked: 2026-09-16.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: Internal.

Uses high-resolution semantic representations for unified perception, generation and image manipulation.

### 2506.03141 · Context as Memory

**Context as Memory: Scene-Consistent Interactive Long Video Generation with Memory Retrieval**

First author: Yu, Jiwen. First submitted: 2025-06-03. Source: [arXiv:2506.03141](https://arxiv.org/abs/2506.03141). Checked: 2026-11-05.

Relation: **Internal**; topic: Multi-shot narratives and persistent memory. Secondary relations: External.

Retrieves historical frames by camera field-of-view overlap and directly concatenates them as context to preserve revisited scene content.

### 2506.02161 · TIIF-Bench

**TIIF-Bench: How Does Your T2I Model Follow Your Instructions?**

First author: Wei, Xinyu. First submitted: 2025-06-02. Source: [arXiv:2506.02161](https://arxiv.org/abs/2506.02161). Checked: 2026-09-16.

Relation: **External**; topic: Editing and reasoning evaluation. Secondary relations: none recorded.

Tests fine-grained instruction following across prompt complexity and length, including text rendering and style control.

### 2505.16707 · KRIS-Bench

**KRIS-Bench: Benchmarking Next-Level Intelligent Image Editing Models**

First author: Wu, Yongliang. First submitted: 2025-05-22. Source: [arXiv:2505.16707](https://arxiv.org/abs/2505.16707). Checked: 2026-09-16.

Relation: **External**; topic: Editing and reasoning evaluation. Secondary relations: Normative.

Organizes knowledge-based editing around factual, conceptual and procedural knowledge, with a knowledge-plausibility evaluation protocol.

### 2505.14683 · BAGEL

**Emerging Properties in Unified Multimodal Pretraining**

First author: Deng, Chaorui. First submitted: 2025-05-20. Source: [arXiv:2505.14683](https://arxiv.org/abs/2505.14683). Checked: 2026-09-16.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: Internal.

Unified multimodal pretraining supports image manipulation and future-frame prediction; relevant as a backbone rather than a dedicated consistency guarantee.

### 2505.07818 · DanceGRPO

**DanceGRPO: Unleashing GRPO on Visual Generation**

First author: Xue, Zeyue. First submitted: 2025-05-12. Source: [arXiv:2505.07818](https://arxiv.org/abs/2505.07818). Checked: 2026-09-16.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: External, Internal.

Adapts group-relative policy optimization across diffusion and rectified-flow image and video generation tasks.

### 2504.20690 · IC-Edit

**In-Context Edit: Enabling Instructional Image Editing with In-Context Generation in Large Scale Diffusion Transformer**

First author: Zhang, Zechuan. First submitted: 2025-04-29. Source: [arXiv:2504.20690](https://arxiv.org/abs/2504.20690). Checked: 2026-09-16.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: Internal.

Uses in-context diffusion-transformer generation, lightweight adaptation and early candidate filtering for instruction-guided editing.

### 2504.17761 · Step1X-Edit

**Step1X-Edit: A Practical Framework for General Image Editing**

First author: Liu, Shiyu. First submitted: 2025-04-24. Source: [arXiv:2504.17761](https://arxiv.org/abs/2504.17761). Checked: 2026-09-16.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: Internal.

Combines multimodal instruction understanding with diffusion editing and introduces GEdit-Bench for real-user editing requests.

### 2504.16915 · DreamO

**DreamO: A Unified Framework for Image Customization**

First author: Mou, Chong. First submitted: 2025-04-23. Source: [arXiv:2504.16915](https://arxiv.org/abs/2504.16915). Checked: 2026-09-16.

Relation: **Internal**; topic: Subject and identity preservation. Secondary relations: External.

Routes reference features and task conditions in a unified diffusion transformer for identity, subject, style and background customization.

### 2504.12626 · FramePack

**Frame Context Packing and Drift Prevention in Next-Frame-Prediction Video Diffusion Models**

First author: Zhang, Lvmin. First submitted: 2025-04-17. Source: [arXiv:2504.12626](https://arxiv.org/abs/2504.12626). Checked: 2026-11-05.

Relation: **Internal**; topic: Long-horizon video generation. Secondary relations: none recorded.

Packs frame context by importance and studies endpoint anchors, sampling order and discrete history representations for drift prevention.

### 2504.12369 · WorldMem

**WORLDMEM: Long-term Consistent World Simulation with Memory**

First author: Xiao, Zeqi. First submitted: 2025-04-16. Source: [arXiv:2504.12369](https://arxiv.org/abs/2504.12369). Checked: 2026-09-16.

Relation: **Internal**; topic: Multi-shot narratives and persistent memory. Secondary relations: Normative.

Retrieves state-indexed visual memories to reconstruct previously visited scenes across viewpoint and temporal gaps.

### 2504.02826 · RISEBench

**Envisioning Beyond the Pixels: Benchmarking Reasoning-Informed Visual Editing**

First author: Zhao, Xiangyu. First submitted: 2025-04-03. Source: [arXiv:2504.02826](https://arxiv.org/abs/2504.02826). Checked: 2026-09-16.

Relation: **External**; topic: Editing and reasoning evaluation. Secondary relations: Internal, Normative.

Evaluates temporal, causal, spatial and logical editing instructions alongside appearance preservation and visual plausibility.

### 2504.02160 · UNO

**Less-to-More Generalization: Unlocking More Controllability by In-Context Generation**

First author: Wu, Shaojin. First submitted: 2025-04-02. Source: [arXiv:2504.02160](https://arxiv.org/abs/2504.02160). Checked: 2026-09-16.

Relation: **Internal**; topic: Subject and identity preservation. Secondary relations: External.

Builds consistent multi-subject training pairs and uses multi-image conditioning to preserve subjects under compositional control.

### 2503.21755 · VBench-2.0

**VBench-2.0: Advancing Video Generation Benchmark Suite for Intrinsic Faithfulness**

First author: Zheng, Dian. First submitted: 2025-03-27. Source: [arXiv:2503.21755](https://arxiv.org/abs/2503.21755). Checked: 2026-09-16.

Relation: **Normative**; topic: Physical and causal evaluation. Secondary relations: External, Internal.

Extends video evaluation toward human fidelity, controllability, creativity, physics and commonsense rather than appearance alone.

### 2503.15138 · VideoGen-of-Thought

**VideoGen-of-Thought: Step-by-step generating multi-shot video with minimal manual intervention**

First author: Zheng, Mingzhe. First submitted: 2025-03-19. Source: [arXiv:2503.15138](https://arxiv.org/abs/2503.15138). Checked: 2026-09-16.

Relation: **Internal**; topic: Multi-shot narratives and persistent memory. Secondary relations: External.

Combines storyline planning, identity-aware cross-shot propagation and latent transitions for coherent multi-shot video generation.

### 2503.10592 · CameraCtrl II

**CameraCtrl II: Dynamic Scene Exploration via Camera-controlled Video Diffusion Models**

First author: He, Hao. First submitted: 2025-03-13. Source: [arXiv:2503.10592](https://arxiv.org/abs/2503.10592). Checked: 2026-09-16.

Relation: **External**; topic: Structural and camera control. Secondary relations: Internal.

Extends camera-controlled video generation toward wider scene exploration while preserving dynamic content and inter-clip continuity.

### 2503.08280 · OminiControl2

**OminiControl2: Efficient Conditioning for Diffusion Transformers**

First author: Tan, Zhenxiong. First submitted: 2025-03-11. Source: [arXiv:2503.08280](https://arxiv.org/abs/2503.08280). Checked: 2026-09-16.

Relation: **External**; topic: Structural and camera control. Secondary relations: Internal.

Compresses condition tokens and reuses conditional features across denoising steps for efficient multi-condition image generation.

### 2502.12632 · MALT Diffusion

**MALT Diffusion: Memory-Augmented Latent Transformers for Any-Length Video Generation**

First author: Yu, Sihyun. First submitted: 2025-02-18. Source: [arXiv:2502.12632](https://arxiv.org/abs/2502.12632). Checked: 2026-11-05.

Relation: **Internal**; topic: Long-horizon video generation. Secondary relations: none recorded.

Encodes prior video segments in recurrent attention memory and trains segment-level autoregression to limit long-horizon quality degradation.

### 2501.13918 · VideoReward / VideoAlign

**Improving Video Generation with Human Feedback**

First author: Liu, Jie. First submitted: 2025-01-23. Source: [arXiv:2501.13918](https://arxiv.org/abs/2501.13918). Checked: 2026-09-16.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: External, Internal.

Introduces multi-dimensional video preferences and reward modeling, with flow-based preference optimization and inference-time reward guidance.

### 2501.03847 · Diffusion as Shader

**Diffusion as Shader: 3D-aware Video Diffusion for Versatile Video Generation Control**

First author: Gu, Zekai. First submitted: 2025-01-07. Source: [arXiv:2501.03847](https://arxiv.org/abs/2501.03847). Checked: 2026-09-16.

Relation: **External**; topic: Structural and camera control. Secondary relations: Internal.

Uses 3D tracking videos as a common control interface for camera, motion and object manipulation with temporal correspondence.
