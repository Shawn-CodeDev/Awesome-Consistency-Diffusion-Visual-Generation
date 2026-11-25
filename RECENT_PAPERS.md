# Recent papers · 2025–2026

<a id="recent-literature"></a>
## Recent literature · 2025–2026

**274 distinct papers · 218 first posted in 2026 · 56 first posted in 2025**<br>
Research snapshot: **2026-11-25**. Dates below are first arXiv submission dates, not conference publication dates.

[JSON](resources/recent_papers.json) · [CSV](resources/recent_papers.csv) · [BibTeX, abbreviated authors](resources/recent_papers.bib) · [Evidence register](docs/recent-papers.md#evidence-register) · [Scope and limitations](docs/research-notes.md)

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
