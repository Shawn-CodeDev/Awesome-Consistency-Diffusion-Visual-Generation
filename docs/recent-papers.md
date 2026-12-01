# Recent papers and evidence register

[Return to the survey](../README.md)

<a id="recent-literature"></a>
## Recent literature · 2025–2026

**490 distinct papers · 431 first posted in 2026 · 59 first posted in 2025**<br>
Research snapshot: **2026-12-01**. Dates below are first arXiv submission dates, not conference publication dates.

[JSON](../resources/recent_papers.json) · [CSV](../resources/recent_papers.csv) · [BibTeX, abbreviated authors](../resources/recent_papers.bib) · [Evidence register](../docs/recent-papers.md#evidence-register) · [Scope and limitations](../docs/research-notes.md)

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

---

<a id="evidence-register"></a>
## Evidence register

This register preserves full titles and the exact primary-source identifiers used in this update. The recorded author is the first author only. Short names in the tables are navigation labels, not replacement bibliographic titles.

### 2611.37932 · Mundo

**Mundo: Towards Customizable World Models**

First author: Luo, Yihang. First submitted: 2026-11-27. Source: [arXiv:2611.37932](https://arxiv.org/abs/2611.37932). Checked: 2026-11-30.

Relation: **Normative**; topic: Physics-aware generation. Secondary relations: External.

Exposes object-level physical state and action controls for customizable visual world simulation.

### 2611.37929 · Sat3D-Bench

**Sat3D-Bench: Benchmarking Large-Scale 3D Scene Generation from a Single Satellite Image**

First author: Fan, Congyi. First submitted: 2026-11-27. Source: [arXiv:2611.37929](https://arxiv.org/abs/2611.37929). Checked: 2026-11-30.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: External.

Evaluates generated urban 3D scenes against paired structure beyond visual plausibility.

### 2611.37898 · AnyStitch

**AnyStitch: Generative Large Parallax Image Stitching**

First author: Chen, Zixuan. First submitted: 2026-11-27. Source: [arXiv:2611.37898](https://arxiv.org/abs/2611.37898). Checked: 2026-11-30.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: External.

Uses generative stitching for large-parallax images while preserving correspondence across overlapping observations.

### 2611.37846 · Intrinsic Layers

**Intrinsic Layers: Unifying Amodal Layering and Intrinsic Decomposition for Object Editing and Cross-Scene Reinsertion**

First author: Chen, Rui. First submitted: 2026-11-27. Source: [arXiv:2611.37846](https://arxiv.org/abs/2611.37846). Checked: 2026-11-30.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: none recorded.

Separates editable object layers and intrinsic properties for object editing and reinsertion while preserving scene evidence.

### 2611.37825 · SimShoot

**Edit the Shoot, Not the Shot: Aesthetic Portrait Reshooting with Video Action Simulators**

First author: Ou-Yang, Shen. First submitted: 2026-11-27. Source: [arXiv:2611.37825](https://arxiv.org/abs/2611.37825). Checked: 2026-12-01.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: none recorded.

Simulates incremental portrait reshoots with video diffusion and selects frames that realize the requested camera, pose, expression or lighting change.

### 2611.37798 · Let It Glow

**Let It Glow: Controllable Emissification of Non-Emissive Textured 3D Assets with Video Diffusion Priors**

First author: Zhang, Zhiyuan. First submitted: 2026-11-27. Source: [arXiv:2611.37798](https://arxiv.org/abs/2611.37798). Checked: 2026-11-30.

Relation: **External**; topic: Structural and camera control. Secondary relations: none recorded.

Adds controllable emissive material to an existing 3D asset while preserving geometry and non-emissive textures.

### 2611.37712 · SEGUE (Transition Effects)

**SEGUE: Visual Signal as Exclusive Guidance for One-Shot Transition Effect Generation**

First author: Kisa, Emir. First submitted: 2026-11-27. Source: [arXiv:2611.37712](https://arxiv.org/abs/2611.37712). Checked: 2026-11-30.

Relation: **External**; topic: Temporally consistent video editing. Secondary relations: Internal.

Uses a visual reference as the exclusive effect cue for one-shot video transitions, distinct from the midstream SEGUE system.

### 2611.37711 · SANA-Video 2.5

**SANA-Video 2.5: Scaling Hybrid Linear Attention for Efficient Audio-Video Generation**

First author: Chen, Junsong. First submitted: 2026-11-27. Source: [arXiv:2611.37711](https://arxiv.org/abs/2611.37711). Checked: 2026-11-30.

Relation: **External**; topic: Reference-conditioned video generation. Secondary relations: Internal.

Scales hybrid linear attention for video generation with synchronized sound.

### 2611.37582 · Generative Video Anonymization

**Generative Video Anonymization: Whole-Body Identity Suppression with Scene and Action Preservation**

First author: Chen, Zeyu. First submitted: 2026-11-27. Source: [arXiv:2611.37582](https://arxiv.org/abs/2611.37582). Checked: 2026-11-30.

Relation: **Normative**; topic: Safety, erasure and capability retention. Secondary relations: none recorded.

Evaluates whole-body identity suppression alongside preservation of action and scene.

### 2611.37479 · Particle Forcing

**Particle Forcing: Guiding Spatio-Temporal Layouts, Learning Physics-Aware Generation**

First author: Dong, Liang. First submitted: 2026-11-27. Source: [arXiv:2611.37479](https://arxiv.org/abs/2611.37479). Checked: 2026-11-30.

Relation: **Normative**; topic: Physics-aware generation. Secondary relations: External.

Uses spatiotemporal particle layouts to ground visibility and physically coherent video motion.

### 2611.37387 · TESLA

**TESLA: Native 4D Gaussian Splatting Generation with Temporally Structured Latents**

First author: Zhang, Weiqi. First submitted: 2026-11-27. Source: [arXiv:2611.37387](https://arxiv.org/abs/2611.37387). Checked: 2026-11-30.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: External.

Models temporal structure directly in latents for native 4D Gaussian generation.

### 2611.37376 · Social Plans for Video Generation

**Social Interaction Video Generation Needs a Social Plan**

First author: Tahboub, Hamza. First submitted: 2026-11-27. Source: [arXiv:2611.37376](https://arxiv.org/abs/2611.37376). Checked: 2026-11-30.

Relation: **Normative**; topic: Physics-aware generation. Secondary relations: External.

Plans roles and reactions for prompt-conditioned video generation with socially coherent interactions.

### 2611.37359 · MemoRenderer

**MemoRenderer: Code-Driven Generative World Rendering with Geometry-Aligned Memory**

First author: Lin, Ming. First submitted: 2026-11-27. Source: [arXiv:2611.37359](https://arxiv.org/abs/2611.37359). Checked: 2026-11-30.

Relation: **Internal**; topic: Multi-shot narratives and persistent memory. Secondary relations: External.

Aligns visual memory with engine geometry to preserve rendered appearance beyond the recent context.

### 2611.37349 · Kiln

**Kiln: Asynchronous Flow for Artist Mesh Generation, Editing, and Refinement**

First author: Qiao, Kaichun. First submitted: 2026-11-27. Source: [arXiv:2611.37349](https://arxiv.org/abs/2611.37349). Checked: 2026-11-30.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: External.

Uses asynchronous flow for localized mesh editing and topology-preserving generation.

### 2611.37315 · Hint-AUC

**Hint-AUC: Deterministic Region-based Hint Generation for Line Art Colorization Evaluation**

First author: Madono, Koki. First submitted: 2026-11-27. Source: [arXiv:2611.37315](https://arxiv.org/abs/2611.37315). Checked: 2026-11-30.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: none recorded.

Provides deterministic region-level color hints to evaluate controllable line-art colorization.

### 2611.37258 · FCEdit

**FCEdit: Frequency-Calibrated Endpoint Correction for Source-Consistent Inversion-Free Flow Editing**

First author: Lee, Soyun. First submitted: 2026-11-27. Source: [arXiv:2611.37258](https://arxiv.org/abs/2611.37258). Checked: 2026-11-30.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: none recorded.

Corrects flow endpoints in frequency space to preserve unchanged content during inversion-free image editing.

### 2611.37241 · Scene-Graph Steering

**Scene-Graph Steering for Video Diffusion Models**

First author: Stoppani, Leonardo. First submitted: 2026-11-27. Source: [arXiv:2611.37241](https://arxiv.org/abs/2611.37241). Checked: 2026-11-30.

Relation: **External**; topic: Compositionality and spatial grounding. Secondary relations: none recorded.

Uses scene relations as control signals for multi-object video diffusion without requiring an explicit box layout.

### 2611.37237 · Film Look Transfer

**Film Look Transfer**

First author: Song, Feifan. First submitted: 2026-11-27. Source: [arXiv:2611.37237](https://arxiv.org/abs/2611.37237). Checked: 2026-11-30.

Relation: **External**; topic: Temporally consistent video editing. Secondary relations: Internal.

Uses graded reference frames to transfer a film's palette, tonality and texture to a new still frame.

### 2611.37090 · FantasyEvo

**FantasyEvo: Self-Evolving Harnesses for Physically Faithful Video Generation**

First author: Gao, Mingju. First submitted: 2026-11-27. Source: [arXiv:2611.37090](https://arxiv.org/abs/2611.37090). Checked: 2026-11-30.

Relation: **Normative**; topic: Physics-aware generation. Secondary relations: External.

Evolves physics-oriented inference harnesses and compares them with fixed prompt-rewriting controls.

### 2611.37049 · FANE

**FANE: Function-Aligned Neural Engine for Rule-Consistent Video Game Simulation**

First author: Zhao, Ziyuan. First submitted: 2026-11-27. Source: [arXiv:2611.37049](https://arxiv.org/abs/2611.37049). Checked: 2026-11-30.

Relation: **Normative**; topic: Physics-aware generation. Secondary relations: External.

Uses an explicit function-aligned interface to generate game videos consistent with state transition rules.

### 2611.37040 · ScopeBind

**ScopeBind: Attributing Edited Images to Registered Watermarked Releases**

First author: Wang, Hailong. First submitted: 2026-11-27. Source: [arXiv:2611.37040](https://arxiv.org/abs/2611.37040). Checked: 2026-11-30.

Relation: **Normative**; topic: Safety, erasure and capability retention. Secondary relations: none recorded.

Tests attribution of edited images to registered watermarked releases despite post-generation transformations.

### 2611.37030 · Continuo

**Continuo: Ledger-Based Planning and Request-Space Evaluation for Ultra-Long-Form Video Generation**

First author: Munagala, Ritwik Reddy. First submitted: 2026-11-27. Source: [arXiv:2611.37030](https://arxiv.org/abs/2611.37030). Checked: 2026-11-30.

Relation: **Internal**; topic: Multi-shot narratives and persistent memory. Secondary relations: External.

Maintains narrative state in a ledger and evaluates consistency across distant shots in long-form video.

### 2611.37029 · SAGA

**SAGA: A Surgical Agentic Generation Architecture for Perception-in-the-Loop Controllable Video Generation**

First author: Zhong, Qirui. First submitted: 2026-11-27. Source: [arXiv:2611.37029](https://arxiv.org/abs/2611.37029). Checked: 2026-12-01.

Relation: **External**; topic: Reference-conditioned video generation. Secondary relations: none recorded.

Uses perception and cross-segment feedback to verify and refine whether generated surgical clips follow specified instrument motions.

### 2611.37026 · Revisit with Evidence

**Revisit with Evidence: Agentic Video Generation with Spatial Memory**

First author: Zhong, Qirui. First submitted: 2026-11-27. Source: [arXiv:2611.37026](https://arxiv.org/abs/2611.37026). Checked: 2026-11-30.

Relation: **Internal**; topic: Multi-shot narratives and persistent memory. Secondary relations: External.

Uses a planner to select historical views and geometry tools around a frozen video generator for consistent revisits.

### 2611.37005 · TOPFlow

**TOPFlow: Tree-Structured Occupancy Posterior Flow for Mesh Vertex Generation**

First author: Zhang, Kaiyi. First submitted: 2026-11-27. Source: [arXiv:2611.37005](https://arxiv.org/abs/2611.37005). Checked: 2026-11-30.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: External.

Captures local spatial dependencies with tree-structured flows for coherent mesh vertex generation.

### 2611.37003 · World-R0

**World-R0: A Unified Representation for World Modeling**

First author: Shi, Yifeng. First submitted: 2026-11-27. Source: [arXiv:2611.37003](https://arxiv.org/abs/2611.37003). Checked: 2026-11-30.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: External.

Unifies visual representations across video, scene and action generation to connect different world-model readouts.

### 2611.36998 · InstructMontage

**InstructMontage: Beat-Aware Learning for Instruction-Guided Multi-Track Video Editing**

First author: Zhu, Zhengtong. First submitted: 2026-11-27. Source: [arXiv:2611.36998](https://arxiv.org/abs/2611.36998). Checked: 2026-11-30.

Relation: **External**; topic: Temporally consistent video editing. Secondary relations: Internal.

Learns shared-timeline instruction following and ordering for multi-track video edits.

### 2611.36927 · CodingVBench

**CodingVBench: Rethinking Video Quality Evaluation Beyond Generative Models**

First author: Zhu, Yuxia. First submitted: 2026-11-27. Source: [arXiv:2611.36927](https://arxiv.org/abs/2611.36927). Checked: 2026-11-30.

Relation: **Normative**; topic: Physical and causal evaluation. Secondary relations: Internal.

Audits whether existing video quality and action metrics hold across program-rendered and pixel-generated videos.

### 2611.36916 · Coupled Physical Reasoning and Generation

**Aligning Physical Reasoning and Video Generation via Coupled Reinforcement Learning**

First author: Hu, Yanzhe. First submitted: 2026-11-27. Source: [arXiv:2611.36916](https://arxiv.org/abs/2611.36916). Checked: 2026-11-30.

Relation: **Normative**; topic: Physics-aware generation. Secondary relations: External.

Couples reinforcement learning for physical reasoning and image-to-video generation.

### 2611.36824 · HumanCtrl-Bench

**HumanCtrl-Bench: Evaluating Controllability in Human-Centric Audiovisual Generation and Editing**

First author: Li, Xiyang. First submitted: 2026-11-27. Source: [arXiv:2611.36824](https://arxiv.org/abs/2611.36824). Checked: 2026-11-30.

Relation: **External**; topic: Reference-conditioned video generation. Secondary relations: Internal.

Separately evaluates identity, voice, performance, binding and preservation in human-centered audiovisual generation and editing.

### 2611.36791 · Generative Feature Shift Decomposition

**Geometric Decomposition of Generative Feature Shift with an Application to Classifier-Free Guidance Scheduling**

First author: Yi, Jihyoung. First submitted: 2026-11-27. Source: [arXiv:2611.36791](https://arxiv.org/abs/2611.36791). Checked: 2026-11-30.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: none recorded.

Separates spectral and organization shifts in feature distributions to analyze and schedule classifier-free guidance.

### 2611.36699 · GenAV-1.5M

**GenAV-1.5M: Scaling In-the-Wild Audio-Visual Data for Generation**

First author: Kushwaha, Saksham Singh. First submitted: 2026-11-26. Source: [arXiv:2611.36699](https://arxiv.org/abs/2611.36699). Checked: 2026-11-30.

Relation: **External**; topic: Reference-conditioned video generation. Secondary relations: Internal.

Curates jointly captioned audio-video pairs with audio-visual correspondence for conditional generation.

### 2611.36565 · ReelCodeBench

**ReelCodeBench: Can Frontier LLMs Edit What They Rebuild?**

First author: Kwan, Hohin. First submitted: 2026-11-26. Source: [arXiv:2611.36565](https://arxiv.org/abs/2611.36565). Checked: 2026-11-30.

Relation: **External**; topic: Temporally consistent video editing. Secondary relations: Internal.

Evaluates executable motion-graphics reconstruction and subsequent editing against source content and edit requests.

### 2611.36476 · CamCanvas

**CamCanvas: Absolute Camera Placement in Video World Models**

First author: Chen, Haoyang. First submitted: 2026-11-26. Source: [arXiv:2611.36476](https://arxiv.org/abs/2611.36476). Checked: 2026-11-30.

Relation: **External**; topic: Structural and camera control. Secondary relations: none recorded.

Tests whether streaming world models reach absolute camera targets and preserve previously visited places.

### 2611.36445 · Apollo World

**Apollo World: Building Driveable Worlds at Scale**

First author: Ban, Chao. First submitted: 2026-11-26. Source: [arXiv:2611.36445](https://arxiv.org/abs/2611.36445). Checked: 2026-11-30.

Relation: **Normative**; topic: Physics-aware generation. Secondary relations: External.

Generates driveable visual environments for interaction-conditioned autonomous-driving scenarios.

### 2611.36426 · FoLA

**FoLA: Latent Forethought Guides Unified Image Generation**

First author: Zhai, Fuxiang. First submitted: 2026-11-26. Source: [arXiv:2611.36426](https://arxiv.org/abs/2611.36426). Checked: 2026-11-30.

Relation: **External**; topic: Compositionality and spatial grounding. Secondary relations: none recorded.

Uses latent forethought to pass prompt requirements from a unified model's reasoning component to its image generator.

### 2611.36418 · RoboExpand

**RoboExpand: A Real2Sim2Real Data Engine with Agentic Reconstruction and Multi-View Video Generation**

First author: Luo, Yifan. First submitted: 2026-11-26. Source: [arXiv:2611.36418](https://arxiv.org/abs/2611.36418). Checked: 2026-12-01.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: none recorded.

Combines simulated trajectories and multi-view video translation to maintain geometry, contact and appearance in visual robot demonstrations.

### 2611.36394 · ArtReveal

**ArtReveal: Articulated Object Generation with Progressive Updates to Newly Revealed Structure**

First author: Li, Jim Yun-Jin. First submitted: 2026-11-26. Source: [arXiv:2611.36394](https://arxiv.org/abs/2611.36394). Checked: 2026-11-30.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: External.

Updates generated articulated geometry as new parts are revealed while maintaining prior structure.

### 2611.36334 · BoschDreams-7V

**BoschDreams-7V: Controllable Surround-View Video World Model for Long-Horizon Autonomous Driving**

First author: Jiang, Chaokang. First submitted: 2026-11-26. Source: [arXiv:2611.36334](https://arxiv.org/abs/2611.36334). Checked: 2026-11-30.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: External.

Generates seven synchronized camera streams and evaluates coherence, long-horizon stability and response to maneuvers.

### 2611.36311 · GenDAG

**GenDAG: Rivaling Proprietary Image Generators with Open Models and Agentic Planning**

First author: Bai, Chenxu. First submitted: 2026-11-26. Source: [arXiv:2611.36311](https://arxiv.org/abs/2611.36311). Checked: 2026-11-30.

Relation: **External**; topic: Compositionality and spatial grounding. Secondary relations: none recorded.

Plans and verifies image generation in response to implicit content and explicit multi-constraint prompts.

### 2611.36216 · InfoSceneBench

**InfoSceneBench: Benchmarking Joint Constraint Satisfaction in Information-Rich Image Generation**

First author: Xu, Li-Ang. First submitted: 2026-11-26. Source: [arXiv:2611.36216](https://arxiv.org/abs/2611.36216). Checked: 2026-11-30.

Relation: **External**; topic: Typography and text rendering. Secondary relations: none recorded.

Tests joint typography, layout, attribute binding and logical associations in information-rich generated images.

### 2611.36206 · ReWorldBench

**ReWorldBench: Evaluating Code-Based Reconstruction and Editing of Realistic 3D Scenes**

First author: Wang, Ruibing. First submitted: 2026-11-26. Source: [arXiv:2611.36206](https://arxiv.org/abs/2611.36206). Checked: 2026-11-30.

Relation: **External**; topic: Structural and camera control. Secondary relations: none recorded.

Evaluates executable 3D scene reconstructions and edits for appearance, structural agreement and plausibility.

### 2611.36186 · Edit2MeshGS

**Edit2MeshGS: Bridging 3D Scene Editing and Mesh Reconstruction with 2D Gaussian Splatting**

First author: Fan, Bingzhi. First submitted: 2026-11-26. Source: [arXiv:2611.36186](https://arxiv.org/abs/2611.36186). Checked: 2026-11-30.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: External.

Connects instruction-driven 3D editing with geometry-preserving mesh reconstruction.

### 2611.36088 · LongWM-Bench

**LongWM-Bench: Benchmarking Persistent and Navigable Worlds over Long-Horizon Interaction**

First author: Wang, Jiaming. First submitted: 2026-11-26. Source: [arXiv:2611.36088](https://arxiv.org/abs/2611.36088). Checked: 2026-11-30.

Relation: **Internal**; topic: Multi-shot narratives and persistent memory. Secondary relations: External.

Measures persistent navigability and state consistency over extended interactive world-model rollouts.

### 2611.35956 · IrisMix

**IrisMix: Compositional Makeup Transfer and Editing with Layered Diffusion**

First author: Lee, Chia-Ming. First submitted: 2026-11-26. Source: [arXiv:2611.35956](https://arxiv.org/abs/2611.35956). Checked: 2026-11-30.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: none recorded.

Keeps editable layered makeup representations to preserve identity and accepted regions under reference-based revisions.

### 2611.35934 · EgoMirror

**EgoMirror: Generating Multi-View Robot Demonstrations from Egocentric Data**

First author: Fan, Hongwei. First submitted: 2026-11-26. Source: [arXiv:2611.35934](https://arxiv.org/abs/2611.35934). Checked: 2026-11-30.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: External.

Synthesizes multiple views of robot demonstrations conditioned on egocentric data.

### 2611.35928 · VideoBanana

**VideoBanana: Agentic Multi-Turn Conversational Video Editing**

First author: Zhang, Jiayi. First submitted: 2026-11-26. Source: [arXiv:2611.35928](https://arxiv.org/abs/2611.35928). Checked: 2026-11-30.

Relation: **External**; topic: Temporally consistent video editing. Secondary relations: Internal.

Tracks cumulative requests, revisions and reversals over multiple conversational video edits.

### 2611.35927 · TriDiT

**TriDiT: Accelerating Video Editing via Dynamic Source Token Compression**

First author: Wu, Han. First submitted: 2026-11-26. Source: [arXiv:2611.35927](https://arxiv.org/abs/2611.35927). Checked: 2026-11-30.

Relation: **External**; topic: Temporally consistent video editing. Secondary relations: Internal.

Selects representative source tokens for faster video editing while retaining source conditioning.

### 2611.35844 · TraceDiffusion

**TraceDiffusion: Traceable Image Generation for Auditable Private Data Sharing**

First author: Dombrowski, Mischa. First submitted: 2026-11-26. Source: [arXiv:2611.35844](https://arxiv.org/abs/2611.35844). Checked: 2026-11-30.

Relation: **Normative**; topic: Safety, erasure and capability retention. Secondary relations: none recorded.

Studies traceability and identity leakage in synthetic image generation for data sharing.

### 2611.35782 · MaLiang

**MaLiang: Painting Playable Game Worlds from Numbers**

First author: Deng, Zhiyang. First submitted: 2026-11-26. Source: [arXiv:2611.35782](https://arxiv.org/abs/2611.35782). Checked: 2026-11-30.

Relation: **Normative**; topic: Physics-aware generation. Secondary relations: External.

Renders playable game videos from explicit simulator state to retain rule and interaction consistency.

### 2611.35775 · PartConcepts

**PartConcepts: A Unified Mechanism for Fine-Grained Part Localization and Generation**

First author: Agrawal, Vaibhav. First submitted: 2026-11-26. Source: [arXiv:2611.35775](https://arxiv.org/abs/2611.35775). Checked: 2026-12-01.

Relation: **External**; topic: Compositionality and spatial grounding. Secondary relations: none recorded.

Learns part-specific conditioning tokens to localize and generate fine-grained parts in text-to-image diffusion.

### 2611.35735 · FiatLux

**FiatLux: Video Relighting with Lightgrams and Reciprocal Illumination Learning**

First author: Guo, Zhiyang. First submitted: 2026-11-26. Source: [arXiv:2611.35735](https://arxiv.org/abs/2611.35735). Checked: 2026-11-30.

Relation: **External**; topic: Temporally consistent video editing. Secondary relations: Internal.

Uses lightgrams and reciprocal illumination learning for controlled video relighting.

### 2611.35731 · HARU

**HARU: Selective Image Protection Against Text-Guided Image-to-Video Generation**

First author: Yajima, Haruki. First submitted: 2026-11-26. Source: [arXiv:2611.35731](https://arxiv.org/abs/2611.35731). Checked: 2026-11-30.

Relation: **Normative**; topic: Safety, erasure and capability retention. Secondary relations: none recorded.

Protects source images against unwanted text-driven image-to-video edits while distinguishing intended transformations.

### 2611.35689 · RotGuard

**RotGuard: Identity Protection in Personalized Diffusion Models via Rotation-Guided Geometry Disruption**

First author: Xiong, Lizhi. First submitted: 2026-11-26. Source: [arXiv:2611.35689](https://arxiv.org/abs/2611.35689). Checked: 2026-11-30.

Relation: **Normative**; topic: Safety, erasure and capability retention. Secondary relations: none recorded.

Uses feature geometry to disrupt unauthorized identity reproduction in personalized diffusion.

### 2611.35664 · DeltaStyle

**DeltaStyle: Residual Reuse for Efficient Streaming Video Stylization**

First author: Nishida, Naoto. First submitted: 2026-11-26. Source: [arXiv:2611.35664](https://arxiv.org/abs/2611.35664). Checked: 2026-11-30.

Relation: **External**; topic: Temporally consistent video editing. Secondary relations: Internal.

Warps stylization residuals between keyframes to retain appearance while reducing streaming latency.

### 2611.35658 · R²LR

**$R^2$LR: Reliable Reward Learning for High-Fidelity Reference-Based Image Editing**

First author: Huang, Xijie. First submitted: 2026-11-26. Source: [arXiv:2611.35658](https://arxiv.org/abs/2611.35658). Checked: 2026-11-30.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: none recorded.

Learns reward signals for reference match, instruction adherence, source preservation and quality in image editing.

### 2611.35610 · IndoorMem

**IndoorMem: Floorplan as Spatial Scaffold for Consistent Indoor Video Worlds**

First author: Li, Jia. First submitted: 2026-11-26. Source: [arXiv:2611.35610](https://arxiv.org/abs/2611.35610). Checked: 2026-11-30.

Relation: **Internal**; topic: Multi-shot narratives and persistent memory. Secondary relations: External.

Uses floorplans as reusable spatial scaffolds to preserve room layout during generated exploration and revisits.

### 2611.35527 · Evidence Faithfulness in Cloud Removal

**Interventional Analysis of Evidence Faithfulness in Generative Cloud Removal**

First author: Lu, Yuxi. First submitted: 2026-11-26. Source: [arXiv:2611.35527](https://arxiv.org/abs/2611.35527). Checked: 2026-11-30.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: none recorded.

Uses interventions to test whether generative restoration honors visible source evidence when reconstructing obscured satellite scenes.

### 2611.35512 · Wizmos

**Wizmos: Parameterized Word Gizmos for Multimodal Image Attribute Control**

First author: Zhao, Qingcheng. First submitted: 2026-11-26. Source: [arXiv:2611.35512](https://arxiv.org/abs/2611.35512). Checked: 2026-11-30.

Relation: **External**; topic: Compositionality and spatial grounding. Secondary relations: none recorded.

Exposes parameterized visual attributes that text prompts otherwise leave underspecified in text-to-image models.

### 2611.35509 · DuoEdit

**DuoEdit: A Unified Local Video Editing Model Learning Only Two Primitive Operators**

First author: Wu, Jiayi. First submitted: 2026-11-26. Source: [arXiv:2611.35509](https://arxiv.org/abs/2611.35509). Checked: 2026-11-30.

Relation: **External**; topic: Temporally consistent video editing. Secondary relations: Internal.

Combines two local editing primitives to modify interacting subjects and associated scene effects.

### 2611.35485 · TIDIER

**TIDIER: Text-to-Image Alignment via Knowledge-Guided Hate Detection, InterprEtation, and Repair**

First author: Mana, Renjith Prasad Kaippilly. First submitted: 2026-11-26. Source: [arXiv:2611.35485](https://arxiv.org/abs/2611.35485). Checked: 2026-12-01.

Relation: **Normative**; topic: Safety, erasure and capability retention. Secondary relations: none recorded.

Uses a structured safety margin to guide prompt repairs and diffusion-trajectory interventions for harmful compositions.

### 2611.35430 · TACO-Zero

**TACO-Zero: Zero-Shot Multi-Reference Compositional Video Editing**

First author: Teodoro, Samuel. First submitted: 2026-11-26. Source: [arXiv:2611.35430](https://arxiv.org/abs/2611.35430). Checked: 2026-11-30.

Relation: **External**; topic: Temporally consistent video editing. Secondary relations: Internal.

Composes multiple reference-conditioned edits without training a separate multi-edit video model.

### 2611.35375 · VideoCoS

**VideoCoS: When Do Executable World States Help Video Reasoning and Generation?**

First author: Yu, Shoubin. First submitted: 2026-11-26. Source: [arXiv:2611.35375](https://arxiv.org/abs/2611.35375). Checked: 2026-11-30.

Relation: **Normative**; topic: Physical and causal evaluation. Secondary relations: Internal.

Tests executable state as shared evidence for video reasoning and generation through state-query and state-update tasks.

### 2611.35314 · ZenAttention

**ZenAttention: 4-bit Attention Directly on a Quantized KV Cache for Streaming Video Diffusion**

First author: Song, Yingwei. First submitted: 2026-11-25. Source: [arXiv:2611.35314](https://arxiv.org/abs/2611.35314). Checked: 2026-11-30.

Relation: **Internal**; topic: Long-horizon video generation. Secondary relations: none recorded.

Runs four-bit attention directly on a quantized persistent cache for streaming video diffusion.

### 2611.35268 · Hierarchy in Motion

**Hierarchy in Motion: Continuous Control of Discrete Autoregressive Video**

First author: Wickremasinghe, Tharindu. First submitted: 2026-11-25. Source: [arXiv:2611.35268](https://arxiv.org/abs/2611.35268). Checked: 2026-11-30.

Relation: **External**; topic: Structural and camera control. Secondary relations: none recorded.

Combines coarse autoregressive video tokens with continuous controls for streaming motion and memory.

### 2611.35262 · UltraEdit

**UltraEdit: Text-Guided Editing with Adaptive Coupling**

First author: Jiang, Xinru. First submitted: 2026-11-25. Source: [arXiv:2611.35262](https://arxiv.org/abs/2611.35262). Checked: 2026-11-30.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: none recorded.

Adapts source and target flow paths to balance strong structural edits with identity and background preservation.

### 2611.35210 · POSE

**Strike a POSE: Auditing and Undoing Gender Depiction Bias in Text-to-Image Generation**

First author: Chakraborty, Rajatsubhra. First submitted: 2026-11-25. Source: [arXiv:2611.35210](https://arxiv.org/abs/2611.35210). Checked: 2026-11-30.

Relation: **Normative**; topic: Safety, erasure and capability retention. Secondary relations: none recorded.

Audits and mitigates differences in how occupations are depicted by gender in text-to-image outputs.

### 2611.34944 · AnyCam

**AnyCam: Anything Can Represent Camera for Video Generation**

First author: Lyu, Weijie. First submitted: 2026-11-25. Source: [arXiv:2611.34944](https://arxiv.org/abs/2611.34944). Checked: 2026-11-30.

Relation: **External**; topic: Structural and camera control. Secondary relations: none recorded.

Controls the camera relative to a reconstructed reference object in generated video.

### 2611.34941 · I2VT

**Improving and Expanding Video Editing Capabilities Without Videos**

First author: Xie, Ji. First submitted: 2026-11-25. Source: [arXiv:2611.34941](https://arxiv.org/abs/2611.34941). Checked: 2026-11-30.

Relation: **External**; topic: Temporally consistent video editing. Secondary relations: Internal.

Transfers editing behavior from images to video and evaluates source retention and temporal consistency separately.

### 2611.34907 · Agentic LongLive

**Agentic LongLive: Asynchronous Agentic Memory for Long Video Generation**

First author: Liu, Shaoteng. First submitted: 2026-11-25. Source: [arXiv:2611.34907](https://arxiv.org/abs/2611.34907). Checked: 2026-11-30.

Relation: **Internal**; topic: Multi-shot narratives and persistent memory. Secondary relations: External.

Tracks evolving entities and state outside the video model while evaluating cross-shot coherence and revisits.

### 2611.34839 · Adaptive Reward Estimation and Resampling

**Diffusion Steering via Adaptive Reward Estimation and Resampling**

First author: Gourabathina, Abinitha. First submitted: 2026-11-25. Source: [arXiv:2611.34839](https://arxiv.org/abs/2611.34839). Checked: 2026-11-30.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: none recorded.

Estimates rewards adaptively and reallocates diffusion samples toward better-aligned candidates.

### 2611.34813 · Solve Vision with Code

**Solve Vision with Code: Coding Agents Are Stronger Visual Reasoners Than Video Models**

First author: Luo, Dezhi. First submitted: 2026-11-25. Source: [arXiv:2611.34813](https://arxiv.org/abs/2611.34813). Checked: 2026-11-30.

Relation: **Normative**; topic: Physical and causal evaluation. Secondary relations: Internal.

Uses the same deterministic VBVR-Pro output scorer to compare program-rendered solutions with published generated-video scores.

### 2611.34730 · WorldInteract

**WorldInteract: Controllable Streaming Video Generation for Multi-Material Interactions**

First author: Hatem, Ahmed. First submitted: 2026-11-25. Source: [arXiv:2611.34730](https://arxiv.org/abs/2611.34730). Checked: 2026-11-30.

Relation: **Normative**; topic: Physics-aware generation. Secondary relations: External.

Conditions streaming video on interactions involving multiple materials and evaluates the resulting dynamics.

### 2611.34693 · ShowNow

**ShowNow: Fine-Grained Speculative Streaming for Responsive World Models**

First author: Song, Yiren. First submitted: 2026-11-25. Source: [arXiv:2611.34693](https://arxiv.org/abs/2611.34693). Checked: 2026-11-30.

Relation: **External**; topic: Structural and camera control. Secondary relations: none recorded.

Uses fine-grained speculation for interactive world-model video and distinguishes display delay from action response.

### 2611.34680 · NeurCo

**Neural Rendering Compiler: Generative Video Models as Programmable Renderers**

First author: Zhu, Yuxia. First submitted: 2026-11-25. Source: [arXiv:2611.34680](https://arxiv.org/abs/2611.34680). Checked: 2026-11-30.

Relation: **External**; topic: Structural and camera control. Secondary relations: none recorded.

Uses a programmable rendering interface to control generative video outputs.

### 2611.34461 · SceneDesigner++

**SceneDesigner++: A Unified 9-DoF Pose Control Framework for T2I and T2V Generation**

First author: Shuai, Xincheng. First submitted: 2026-11-25. Source: [arXiv:2611.34461](https://arxiv.org/abs/2611.34461). Checked: 2026-11-30.

Relation: **External**; topic: Structural and camera control. Secondary relations: none recorded.

Uses unified nine-degree-of-freedom pose conditioning for image and video generation.

### 2611.34457 · ProxyGenBench

**ProxyGenBench: Benchmarking Proxy-Guided Video Generation**

First author: Tang, Zhenchen. First submitted: 2026-11-25. Source: [arXiv:2611.34457](https://arxiv.org/abs/2611.34457). Checked: 2026-11-30.

Relation: **External**; topic: Structural and camera control. Secondary relations: none recorded.

Separately evaluates proxy structure fidelity, completion of unspecified details and multimodal binding in video generation.

### 2611.34446 · PreserveReward

**PreserveReward: Reliable Consistency Reward Modeling for Image Editing via Dual-Teacher On-Policy Self-Distillation**

First author: Li, Xueheng. First submitted: 2026-11-25. Source: [arXiv:2611.34446](https://arxiv.org/abs/2611.34446). Checked: 2026-11-30.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: none recorded.

Distills complementary teachers to score source and reference consistency in image editing.

### 2611.34435 · Dianjing

**Most of the Way There: Turning a Strong Video Prior into an Action-Conditioned World Model**

First author: Wang, Zanyi. First submitted: 2026-11-25. Source: [arXiv:2611.34435](https://arxiv.org/abs/2611.34435). Checked: 2026-11-30.

Relation: **Normative**; topic: Physics-aware generation. Secondary relations: External.

Adapts a video prior to condition on explicit robot actions and evaluates predicted consequences under fixed action inputs.

### 2611.34422 · Can Visual World Models See Force?

**Can Visual World Models See Force?**

First author: Tristram, Felix. First submitted: 2026-11-25. Source: [arXiv:2611.34422](https://arxiv.org/abs/2611.34422). Checked: 2026-11-30.

Relation: **Normative**; topic: Physical and causal evaluation. Secondary relations: Internal.

Tests whether generated visual consequences reflect changes in force rather than only coarse motion.

### 2611.34319 · PostMesh

**PostMesh: Self-Rewarded Preference Post-Training for Flow-Based Artist Mesh Generation**

First author: Kwon, Gihyun. First submitted: 2026-11-25. Source: [arXiv:2611.34319](https://arxiv.org/abs/2611.34319). Checked: 2026-11-30.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: none recorded.

Fine-tunes flow-based mesh generation with self-rewarded preference signals.

### 2611.34290 · StateWeaver

**StateWeaver: Multi-Agent Coordination of Story-State Transitions for Long-Horizon Video Generation**

First author: Jin, Modi. First submitted: 2026-11-25. Source: [arXiv:2611.34290](https://arxiv.org/abs/2611.34290). Checked: 2026-11-30.

Relation: **Internal**; topic: Multi-shot narratives and persistent memory. Secondary relations: External.

Coordinates transitions between explicit story states to support coherent long-horizon video.

### 2611.34288 · RehearsalWorld

**Rehearse in 3D, Render in 2D: Physically Consistent and Editable Robot World Models**

First author: Liu, Guangyu. First submitted: 2026-11-25. Source: [arXiv:2611.34288](https://arxiv.org/abs/2611.34288). Checked: 2026-11-30.

Relation: **Normative**; topic: Physics-aware generation. Secondary relations: External.

Uses an explicit 3D representation to make robot world predictions physically consistent and editable.

### 2611.34199 · Loop4D

**Loop4D: Embodied World Modeling with 4D VAEs and Looped Diffusion Transformers**

First author: Li, Gen. First submitted: 2026-11-25. Source: [arXiv:2611.34199](https://arxiv.org/abs/2611.34199). Checked: 2026-11-30.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: External.

Uses a 4D latent representation and looped diffusion transformer for embodied world modeling.

### 2611.34141 · Spe3DUp

**Spe3DUp: Faithful Trajectory Distillation for Fast Image-to-3D Generation**

First author: Xu, Liangchao. First submitted: 2026-11-25. Source: [arXiv:2611.34141](https://arxiv.org/abs/2611.34141). Checked: 2026-11-30.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: External.

Distills image-to-3D generation trajectories with attention to faithfulness under faster sampling.

### 2611.34130 · WorldPhy

**WorldPhy: Benchmarking Fine-Grained Physical Plausibility of World Models in Robotics**

First author: Chu, Ziyuan. First submitted: 2026-11-25. Source: [arXiv:2611.34130](https://arxiv.org/abs/2611.34130). Checked: 2026-11-30.

Relation: **Normative**; topic: Physical and causal evaluation. Secondary relations: Internal.

Benchmarks fine-grained physical plausibility of visual world-model predictions for robotics.

### 2611.34079 · WorldBridge

**WorldBridge: Bridging Scattered Views for Coherent 3D World Generation**

First author: Yan, Weilong. First submitted: 2026-11-25. Source: [arXiv:2611.34079](https://arxiv.org/abs/2611.34079). Checked: 2026-11-30.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: External.

Jointly generates RGB and geometry from scattered views and tests on- and off-trajectory reference conditioning.

### 2611.34064 · SPARC

**SPARC: Geometry-Guided Attention Pruning for Long-Horizon Camera-Controlled Video Generation**

First author: Yang, Zesong. First submitted: 2026-11-25. Source: [arXiv:2611.34064](https://arxiv.org/abs/2611.34064). Checked: 2026-11-30.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: External.

Prunes video-history attention by geometric correspondence while retaining local attention for camera-controlled generation.

### 2611.33957 · RefMix

**RefMix: Expanding Endpoint Proposals for Diversity-Preserving Reward Fine-Tuning**

First author: Kim, Jaemin. First submitted: 2026-11-25. Source: [arXiv:2611.33957](https://arxiv.org/abs/2611.33957). Checked: 2026-11-30.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: none recorded.

Expands endpoint proposals during diffusion reward fine-tuning to preserve generation diversity.

### 2611.33895 · TWIST

**TWIST: Teacher-Weighted Initial-Noise Spherical Transform for Quality-Preserving Diversity in Distilled Diffusion Models**

First author: Baghayi-Nejad, Shayan. First submitted: 2026-11-25. Source: [arXiv:2611.33895](https://arxiv.org/abs/2611.33895). Checked: 2026-11-30.

Relation: **Internal**; topic: Long-horizon video generation. Secondary relations: none recorded.

Transforms initial noise on a sphere to recover diversity while retaining quality in distilled diffusion.

### 2611.33885 · LayoutRecall

**LayoutRecall: Preserving Appearance in Multi-Round 3D Layout-Controlled Image Editing**

First author: Chi, Yankuan. First submitted: 2026-11-25. Source: [arXiv:2611.33885](https://arxiv.org/abs/2611.33885). Checked: 2026-11-30.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: none recorded.

Preserves established appearance across rounds of 3D layout-controlled image editing.

### 2611.33591 · VivaWorld

**VivaWorld: Long-Horizon Video World Model With Compositional 3D Priors**

First author: Jiang, Ying. First submitted: 2026-11-25. Source: [arXiv:2611.33591](https://arxiv.org/abs/2611.33591). Checked: 2026-11-30.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: External.

Uses compositional 3D priors and camera representations to limit long-horizon geometric drift.

### 2611.33371 · MotifFlow

**MotifFlow: Training-Free, Self-Contained Style Transfer from Color to Motif in Rectified Flow Transformers**

First author: Xie, Chun. First submitted: 2026-11-24. Source: [arXiv:2611.33371](https://arxiv.org/abs/2611.33371). Checked: 2026-11-30.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: none recorded.

Transfers reference style from colors to motifs in rectified-flow transformers without training.

### 2611.33323 · StyleID++

**StyleID++: Position-Decoupled and Structure-Coherent Style Retrieval across Diffusion Architectures**

First author: Xie, Chun. First submitted: 2026-11-24. Source: [arXiv:2611.33323](https://arxiv.org/abs/2611.33323). Checked: 2026-11-30.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: none recorded.

Decouples position from style retrieval to retain structure during reference stylization across diffusion architectures.

### 2611.33232 · Best-of-N versus RL Post-Training

**How Many Samples Is RL Worth? Best-of-N versus RL Post-Training for Text-to-Image Models**

First author: Bhatnagar, Salil. First submitted: 2026-11-24. Source: [arXiv:2611.33232](https://arxiv.org/abs/2611.33232). Checked: 2026-11-30.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: none recorded.

Separates candidate reach and practical selection in matched-backbone text-to-image comparisons and audits differences between judges.

### 2611.33147 · One Take, Many Cameras

**One Take, Many Cameras: Audio-Grounded Shot Synthesis for Dialogue Re-Cinematography**

First author: Chen, Anthony. First submitted: 2026-11-24. Source: [arXiv:2611.33147](https://arxiv.org/abs/2611.33147). Checked: 2026-11-30.

Relation: **External**; topic: Structural and camera control. Secondary relations: none recorded.

Uses audio and source performance as anchors for synthesizing alternate dialogue shots.

### 2611.33037 · LiSM

**Linear Probes Can Guide: Training-Free Control of Representation Generators**

First author: Wang, Pengwei. First submitted: 2026-11-24. Source: [arXiv:2611.33037](https://arxiv.org/abs/2611.33037). Checked: 2026-11-30.

Relation: **External**; topic: Compositionality and spatial grounding. Secondary relations: none recorded.

Uses a linear probe and frozen generator to steer generated representations toward requested semantic conditions.

### 2611.33016 · RePix-VFI

**RePix-VFI: Re-rendering Observed Pixels for Video Frame Interpolation with Generative Priors from One-Step Diffusion**

First author: Kim, Dayeon. First submitted: 2026-11-24. Source: [arXiv:2611.33016](https://arxiv.org/abs/2611.33016). Checked: 2026-11-30.

Relation: **Internal**; topic: Long-horizon video generation. Secondary relations: none recorded.

Reuses observed pixels and a one-step diffusion prior for temporally coherent frame interpolation.

### 2611.32821 · PhysMend

**PhysMend: Verification-Guided Program Refinement for Physics-Aware Video Generation**

First author: Xu, Meilong. First submitted: 2026-11-24. Source: [arXiv:2611.32821](https://arxiv.org/abs/2611.32821). Checked: 2026-11-30.

Relation: **Normative**; topic: Physics-aware generation. Secondary relations: External.

Refines executable plans with verification before generating videos that must obey physical constraints.

### 2611.32820 · Residual Guidance

**Residual Guidance for Real-Time Interactive Video Generation**

First author: Park, NaHyeon. First submitted: 2026-11-24. Source: [arXiv:2611.32820](https://arxiv.org/abs/2611.32820). Checked: 2026-11-30.

Relation: **External**; topic: Structural and camera control. Secondary relations: none recorded.

Uses early-step residual guidance to reduce stale prompt influence at interactive video prompt switches.

### 2611.32501 · Déjà-VAE

**Déjà-VAE: Training-Free Consistent Editing with Pseudo-Invertible Encoders and Latent Back-Projection**

First author: Libman, Ron. First submitted: 2026-11-24. Source: [arXiv:2611.32501](https://arxiv.org/abs/2611.32501). Checked: 2026-11-30.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: none recorded.

Uses pseudo-invertible encoding and latent back-projection to reduce source drift during repeated training-free edits.

### 2611.32473 · OmniPersist

**OmniPersist: Persistent Dynamic World Modeling via Coupled Panoramic Evolution**

First author: Zhang, Zhilu. First submitted: 2026-11-24. Source: [arXiv:2611.32473](https://arxiv.org/abs/2611.32473). Checked: 2026-11-30.

Relation: **Internal**; topic: Multi-shot narratives and persistent memory. Secondary relations: External.

Evolves a sparse panoramic state alongside the perspective stream and separately assesses scene re-entry, identity and motion.

### 2611.32462 · MAGPIE

**MAGPIE: Agentic Multi-Reference Image Generation via Executable Scene Construction**

First author: Dai, Yifan. First submitted: 2026-11-24. Source: [arXiv:2611.32462](https://arxiv.org/abs/2611.32462). Checked: 2026-11-30.

Relation: **External**; topic: Compositionality and spatial grounding. Secondary relations: none recorded.

Builds and checks executable scene proxies before multi-reference synthesis to improve spatial and reference agreement.

### 2611.32431 · NRG-Twins

**NRG-Twins: Pixel-Level Ground Truth for Rigidity Violations in Generated Videos**

First author: Fan, Chenrui. First submitted: 2026-11-24. Source: [arXiv:2611.32431](https://arxiv.org/abs/2611.32431). Checked: 2026-11-30.

Relation: **Normative**; topic: Physical and causal evaluation. Secondary relations: Internal.

Introduces paired examples with pixel-level labels to evaluate rigidity violations in generated videos.

### 2611.32407 · TIDE

**Every Edit Its Own Budget: Per-Instruction Token Freezing for Training-Free Acceleration of Multi-Edit Image Editing**

First author: Nath, Jyotirmoy. First submitted: 2026-11-24. Source: [arXiv:2611.32407](https://arxiv.org/abs/2611.32407). Checked: 2026-11-30.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: none recorded.

Allocates a separate token budget per instruction to prevent missed requests in efficient multi-edit image generation.

### 2611.32383 · Identity Memory and Reranking

**Improving Character Identity Consistency in Diffusion-Based Visual Story Generation through Identity Memory and Automatic Reranking**

First author: Grigore, Maria-Emilia. First submitted: 2026-11-24. Source: [arXiv:2611.32383](https://arxiv.org/abs/2611.32383). Checked: 2026-11-30.

Relation: **Internal**; topic: Subject and identity preservation. Secondary relations: External.

Combines identity memory and automatic reranking to preserve characters over generated visual stories.

### 2611.32337 · Get the Next Moment Right

**Get the Next Moment Right: Short-Term Event Planning for Physically Plausible Video Generation**

First author: Liu, Hao. First submitted: 2026-11-24. Source: [arXiv:2611.32337](https://arxiv.org/abs/2611.32337). Checked: 2026-11-30.

Relation: **Normative**; topic: Physics-aware generation. Secondary relations: External.

Plans short-term events before video generation to support physically plausible state changes.

### 2611.32327 · FlowVecFont

**FlowVecFont: Scalable Vector Font Generation via Latent Flow Matching**

First author: Fujioka, Takumu. First submitted: 2026-11-24. Source: [arXiv:2611.32327](https://arxiv.org/abs/2611.32327). Checked: 2026-11-30.

Relation: **External**; topic: Typography and text rendering. Secondary relations: none recorded.

Uses latent flow matching for scalable vector font generation under glyph and style conditions.

### 2611.32152 · RoboProbe

**RoboProbe: Benchmarking Physical Plausibility of Robot World Models**

First author: Yang, Zhuoying. First submitted: 2026-11-24. Source: [arXiv:2611.32152](https://arxiv.org/abs/2611.32152). Checked: 2026-11-30.

Relation: **Normative**; topic: Physical and causal evaluation. Secondary relations: Internal.

Benchmarks robot world models on physical plausibility rather than appearance alone.

### 2611.32134 · EditText

**EditText: Structure-Aware Generation and Selective Visual Transport for Fine-Grained Text Editing**

First author: Chu, Zhaobin. First submitted: 2026-11-24. Source: [arXiv:2611.32134](https://arxiv.org/abs/2611.32134). Checked: 2026-11-30.

Relation: **External**; topic: Typography and text rendering. Secondary relations: none recorded.

Uses structure-aware generation and selective visual transport for targeted editing of text inside images.

### 2611.32116 · Molt Forcing

**The Old Scene Lives in the Cache: Diagnosing and Shedding Stale History in Streaming Video Generation**

First author: Zhou, Hao. First submitted: 2026-11-24. Source: [arXiv:2611.32116](https://arxiv.org/abs/2611.32116). Checked: 2026-11-30.

Relation: **Internal**; topic: Multi-shot narratives and persistent memory. Secondary relations: External.

Rebuilds scene context at hard cuts while retaining subject tokens, measuring stale-object leakage and identity separately.

### 2611.32099 · PreferenceScene

**PreferenceScene: Personalized Indoor Scene Synthesis from Feedback**

First author: Noh, Seongrae. First submitted: 2026-11-24. Source: [arXiv:2611.32099](https://arxiv.org/abs/2611.32099). Checked: 2026-11-30.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: none recorded.

Uses user feedback to align indoor scene synthesis with individual preferences.

### 2611.31958 · SPAR

**SPAR: Self-Referenced World-Model Rewards for Physical Alignment in Video Generation**

First author: Zhang, Junyi. First submitted: 2026-11-24. Source: [arXiv:2611.31958](https://arxiv.org/abs/2611.31958). Checked: 2026-11-30.

Relation: **Normative**; topic: Physics-aware generation. Secondary relations: External.

Derives self-referenced world-model rewards for physical alignment of generated videos.

### 2611.31895 · Loupe

**Loupe: Reinforcing Knowledge-Intensive Video Generation Agents**

First author: Zeng, Kai. First submitted: 2026-11-24. Source: [arXiv:2611.31895](https://arxiv.org/abs/2611.31895). Checked: 2026-11-30.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: none recorded.

Uses reward-based training for generation agents that must produce knowledge-intensive videos.

### 2611.31892 · Persistent KV Co-Design

**Cheap Memory Costs Future Compute: Co-Designing Persistent KV and GPU Execution for Efficient Streaming Video Diffusion**

First author: Yang, Jian. First submitted: 2026-11-24. Source: [arXiv:2611.31892](https://arxiv.org/abs/2611.31892). Checked: 2026-11-30.

Relation: **Internal**; topic: Long-horizon video generation. Secondary relations: none recorded.

Examines how persistent context and GPU execution change the quality, memory and throughput trade-offs of streaming video diffusion.

### 2611.31803 · SceneMemBench

**SceneMemBench: A Benchmark for Scene Memory in Interactive Video World Models**

First author: Si, Yuheng. First submitted: 2026-11-24. Source: [arXiv:2611.31803](https://arxiv.org/abs/2611.31803). Checked: 2026-11-30.

Relation: **Internal**; topic: Multi-shot narratives and persistent memory. Secondary relations: External.

Benchmarks scene memory in interactive video world models.

### 2611.31774 · BODYBENCH

**BODYBENCH: Evaluating Adversarial Image Defenses Against AI Nudification Inpainting**

First author: Qiwei, Li. First submitted: 2026-11-24. Source: [arXiv:2611.31774](https://arxiv.org/abs/2611.31774). Checked: 2026-11-30.

Relation: **Normative**; topic: Safety, erasure and capability retention. Secondary relations: none recorded.

Evaluates protective edits intended to prevent nonconsensual nudification by generative inpainting systems.

### 2611.31689 · GeoMVGen

**GeoMVGen: Joint Appearance-Geometry Modeling for Multi-View Video Generation in Robotic Manipulation**

First author: Jia, Qiaoqiao. First submitted: 2026-11-23. Source: [arXiv:2611.31689](https://arxiv.org/abs/2611.31689). Checked: 2026-11-30.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: External.

Jointly models appearance and geometry for coherent multi-view video of manipulation.

### 2611.31239 · Lyris

**Lyris: Layout-Guided Long Video Generation with Persistent 3D Memory**

First author: Wang, Chen. First submitted: 2026-11-23. Source: [arXiv:2611.31239](https://arxiv.org/abs/2611.31239). Checked: 2026-11-25.

Relation: **Internal**; topic: Multi-shot narratives and persistent memory. Secondary relations: External.

Combines persistent point-cloud memory with editable 3D layouts for unobserved areas to keep long camera-controlled walkthroughs consistent on return.

### 2611.31209 · WorldLatent

**WorldLatent: A Unified 4D Latent Space for World Perception and Generation**

First author: Chen, Jingxi. First submitted: 2026-11-23. Source: [arXiv:2611.31209](https://arxiv.org/abs/2611.31209). Checked: 2026-11-30.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: External.

Proposes a shared 4D latent representation for world perception and generation.

### 2611.31163 · SPROUT

**SPROUT: Predicting Objective-Grounded Prompt Utility for Efficient Text-to-Image Preference Tuning**

First author: Hu, Kangping. First submitted: 2026-11-23. Source: [arXiv:2611.31163](https://arxiv.org/abs/2611.31163). Checked: 2026-11-25.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: none recorded.

Predicts the training utility of prompts from text and samples informative batches for preference tuning without additional image rollouts.

### 2611.31156 · Target-Adaptive Token Routing

**Tokens as Locality-Preserving Anchors: Scalable Novel View Synthesis with Target-Adaptive Token Routing**

First author: Ghosh, Sagnik. First submitted: 2026-11-23. Source: [arXiv:2611.31156](https://arxiv.org/abs/2611.31156). Checked: 2026-11-30.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: External.

Routes locality-preserving tokens for novel-view synthesis conditioned on dense reference views.

### 2611.31143 · Head Anything

**Head Anything: Correspondence-Guided Joint Generation of 3D Heads from Few Images**

First author: Kocasari, Umut. First submitted: 2026-11-23. Source: [arXiv:2611.31143](https://arxiv.org/abs/2611.31143). Checked: 2026-11-30.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: External.

Uses correspondence to maintain coherent 3D head generation from sparse images.

### 2611.30986 · iTDM

**Reinforcing Diffusion Models by Instantaneous Trajectory Distribution Matching**

First author: Luo, Yihong. First submitted: 2026-11-23. Source: [arXiv:2611.30986](https://arxiv.org/abs/2611.30986). Checked: 2026-11-30.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: none recorded.

Learns rollout-marginal velocity for diffusion reward optimization and evaluates guided, unguided and frozen-rollout settings.

### 2611.30964 · Graph2Scene

**Graph2Scene: Relation-Aware Text-to-Image Generation with Graph-Guided Diffusion Model**

First author: Li, Peizheng. First submitted: 2026-11-23. Source: [arXiv:2611.30964](https://arxiv.org/abs/2611.30964). Checked: 2026-11-30.

Relation: **External**; topic: Compositionality and spatial grounding. Secondary relations: none recorded.

Conditions diffusion on a scene graph to improve object-relation agreement in text-to-image generation.

### 2611.30945 · Diffutoon-2

**Diffutoon-2: Toon Shading with Video Diffusion Models**

First author: Sun, Yuze. First submitted: 2026-11-23. Source: [arXiv:2611.30945](https://arxiv.org/abs/2611.30945). Checked: 2026-11-30.

Relation: **External**; topic: Temporally consistent video editing. Secondary relations: Internal.

Uses video diffusion for temporally coherent toon shading conditioned on video input.

### 2611.30673 · Video Error Localisation Harnesses

**Optimising VLM Harnesses to Localise Errors in Generated Videos**

First author: Yadav, Ankit. First submitted: 2026-11-23. Source: [arXiv:2611.30673](https://arxiv.org/abs/2611.30673). Checked: 2026-11-30.

Relation: **Normative**; topic: Physical and causal evaluation. Secondary relations: Internal.

Studies how VLM evaluation harnesses locate failures inside generated videos.

### 2611.30613 · CineAct

**CineAct: Interaction-State Agents for Playable, Branching Film Generation**

First author: Lin, Junyan. First submitted: 2026-11-23. Source: [arXiv:2611.30613](https://arxiv.org/abs/2611.30613). Checked: 2026-11-30.

Relation: **Internal**; topic: Multi-shot narratives and persistent memory. Secondary relations: External.

Uses interaction state to organize consistent branching film generation.

### 2611.30592 · HOSE

**HOSE: Hierarchical Orthogonal Subspace Erasure for Concept Unlearning in Diffusion Models**

First author: Wei, Xiaoqi. First submitted: 2026-11-23. Source: [arXiv:2611.30592](https://arxiv.org/abs/2611.30592). Checked: 2026-11-30.

Relation: **Normative**; topic: Safety, erasure and capability retention. Secondary relations: none recorded.

Uses hierarchical orthogonal subspaces for diffusion concept erasure.

### 2611.30545 · Batch-Dependent Diffusion Replay

**Reproducible by Seed? Not on GPUs: Batch-Dependent Non-Determinism in Text-to-Image Models**

First author: Conde, Javier. First submitted: 2026-11-23. Source: [arXiv:2611.30545](https://arxiv.org/abs/2611.30545). Checked: 2026-11-30.

Relation: **Normative**; topic: Physical and causal evaluation. Secondary relations: Internal.

Measures image changes between solo and batched inference while holding per-image seed fixed, separating execution reproducibility from semantic seed effects.

### 2611.30532 · BEND

**BEND: Spectral Bregman Losses for Multi-Image Unlearning in Diffusion Models**

First author: Leghettas, Mohamed-Hicham. First submitted: 2026-11-23. Source: [arXiv:2611.30532](https://arxiv.org/abs/2611.30532). Checked: 2026-11-30.

Relation: **Normative**; topic: Safety, erasure and capability retention. Secondary relations: none recorded.

Uses spectral Bregman losses to remove multiple image examples from diffusion models.

### 2611.30514 · Spatial Plans for T2I

**When Do Spatial Plans Help Text-to-Image Generation? Causal Control, System Utility, and Text Responsiveness**

First author: Han, Lu. First submitted: 2026-11-23. Source: [arXiv:2611.30514](https://arxiv.org/abs/2611.30514). Checked: 2026-11-30.

Relation: **External**; topic: Compositionality and spatial grounding. Secondary relations: none recorded.

Tests when an external spatial plan causally changes layout adherence and whether text responsiveness is retained.

### 2611.30472 · Target-Part Preference Optimization

**Target-Part Preference Optimization for Part-Aware 3D Generation**

First author: Qin, Zishan. First submitted: 2026-11-23. Source: [arXiv:2611.30472](https://arxiv.org/abs/2611.30472). Checked: 2026-11-25.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: Internal.

Optimizes preferences between candidate part geometries and adds whole-object supervision to preserve completeness and separation in generated 3D objects.

### 2611.30461 · LiveMirror

**LiveMirror: Real-Time Diffusion Virtual Try-On on a Consumer GPU and Its Self-Supervised Adaptation to Indian Ethnic Wear**

First author: Rout, Jigyansha Jeevan. First submitted: 2026-11-23. Source: [arXiv:2611.30461](https://arxiv.org/abs/2611.30461). Checked: 2026-11-30.

Relation: **External**; topic: Reference-conditioned video generation. Secondary relations: Internal.

Adapts diffusion virtual try-on to streaming and assesses garment-conditioned appearance in real time.

### 2611.30345 · SceneCast

**SceneCast: Learning Indoor Scene Synthesis from Curated Synthetic Videos with LLM Reward**

First author: Zong, Ziyang. First submitted: 2026-11-23. Source: [arXiv:2611.30345](https://arxiv.org/abs/2611.30345). Checked: 2026-11-30.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: none recorded.

Trains indoor scene synthesis with curated synthetic video and language-model reward.

### 2611.30224 · EditGRN

**EditGRN: Inversion-Free Image Editing by Source-Target Generative Synchronization**

First author: Wang, Jiahuan. First submitted: 2026-11-23. Source: [arXiv:2611.30224](https://arxiv.org/abs/2611.30224). Checked: 2026-11-30.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: none recorded.

Synchronizes source and target generative refinement trajectories to edit images without inversion while retaining source content.

### 2611.30219 · RoomTokens

**RoomTokens: Masked Diffusion over Structured Tokens for Indoor Scene Synthesis**

First author: Sun, Xiaohao. First submitted: 2026-11-23. Source: [arXiv:2611.30219](https://arxiv.org/abs/2611.30219). Checked: 2026-11-30.

Relation: **External**; topic: Compositionality and spatial grounding. Secondary relations: none recorded.

Uses masked diffusion over structured scene tokens to synthesize indoor layouts.

### 2611.30163 · ReVAgent

**ReVAgent: Multi-Agent Reasoning-Intensive Video Generation**

First author: Yang, Yehui. First submitted: 2026-11-23. Source: [arXiv:2611.30163](https://arxiv.org/abs/2611.30163). Checked: 2026-11-30.

Relation: **Normative**; topic: Physics-aware generation. Secondary relations: External.

Coordinates reasoning and generation agents for videos whose scenes must satisfy reasoning-dependent constraints.

### 2611.30120 · AxE Bench / WBench-plus

**AxE: Benchmarking Agent-Environment Generalization of Video World Models via Grounded Events**

First author: Xu, Haiyu. First submitted: 2026-11-23. Source: [arXiv:2611.30120](https://arxiv.org/abs/2611.30120). Checked: 2026-11-25.

Relation: **Normative**; topic: Physical and causal evaluation. Secondary relations: External.

Pairs agent and environment changes with original conditions to test whether generated videos preserve grounded physical events under novel combinations.

### 2611.30117 · Concept Erasure SAE Audit

**What Remains After Concept Erasure? Sparse Autoencoder Probes for Auditing Diffusion Models**

First author: Shi, Zhuan. First submitted: 2026-11-23. Source: [arXiv:2611.30117](https://arxiv.org/abs/2611.30117). Checked: 2026-11-30.

Relation: **Normative**; topic: Safety, erasure and capability retention. Secondary relations: none recorded.

Uses sparse autoencoder probes to examine concept traces that remain after diffusion-model erasure.

### 2611.30073 · SF-Flow

**SF-Flow: Spectral Flow Matching with High Structural Fidelity for Hallucination-Suppressed Scientific Image Generation**

First author: Wang, Zehua. First submitted: 2026-11-23. Source: [arXiv:2611.30073](https://arxiv.org/abs/2611.30073). Checked: 2026-11-30.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: none recorded.

Uses spectral flow matching to prioritize structural fidelity and limit unsupported detail in scientific image generation.

### 2611.30067 · FolioWeaver

**FolioWeaver: A LayerGraph-Grounded Agent for Layered Image Generation and Editing**

First author: Lu, Wentao. First submitted: 2026-11-23. Source: [arXiv:2611.30067](https://arxiv.org/abs/2611.30067). Checked: 2026-11-30.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: none recorded.

Uses an explicit layer graph to preserve editable structure and relationships across image generation and editing.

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

First author: Yue, Conghan. First submitted: 2026-11-22. Source: [arXiv:2611.29184](https://arxiv.org/abs/2611.29184). Checked: 2026-11-30.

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

### 2611.26366 · TailWorld

**World Models Favor Learned Priors over Visual Evidence**

First author: Xiao, Han. First submitted: 2026-11-19. Source: [arXiv:2611.26366](https://arxiv.org/abs/2611.26366). Checked: 2026-12-01.

Relation: **Normative**; topic: Physical and causal evaluation. Secondary relations: none recorded.

Holds initial states and rule frequencies apart to test whether video world models follow visually demonstrated physical rules or learned priors.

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

### 2611.25998 · Shadow Posterior Matching

**Reinforcing Few-Step Diffusion Models via Shadow Posterior Matching**

First author: Xiu, Jingqiao. First submitted: 2026-11-19. Source: [arXiv:2611.25998](https://arxiv.org/abs/2611.25998). Checked: 2026-11-30.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: none recorded.

Targets few-step diffusion reward alignment through posterior matching and a learned shadow model.

### 2611.25838 · ContextRenderer

**ContextRenderer: Dynamic-Context Video Generation for Interactive Game Worlds**

First author: Wang, Runze. First submitted: 2026-11-19. Source: [arXiv:2611.25838](https://arxiv.org/abs/2611.25838). Checked: 2026-12-01.

Relation: **Internal**; topic: Long-horizon video generation. Secondary relations: none recorded.

Compresses recurrent history to retain continuity in generated game video while following changes in simulator-provided conditions.

### 2611.25811 · Inject Where It Matters

**Inject Where It Matters: Objective-Dependent Feature Control in Rectified-Flow Image Editing**

First author: Goncharova, Nina. First submitted: 2026-11-19. Source: [arXiv:2611.25811](https://arxiv.org/abs/2611.25811). Checked: 2026-12-01.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: none recorded.

Selects rectified-flow feature-injection blocks for each editing objective to trade off prompt adherence against source preservation.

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

### 2611.24869 · WorldRuler

**WorldRuler: Interactive World Modeling under Configurable Rules**

First author: Zhai, Mingliang. First submitted: 2026-11-18. Source: [arXiv:2611.24869](https://arxiv.org/abs/2611.24869). Checked: 2026-12-01.

Relation: **Normative**; topic: Physics-aware generation. Secondary relations: none recorded.

Tracks game-rule dependencies and object states to render the effects of configured interactions, including changes outside the current view.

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

### 2611.23994 · WaveView

**WaveView: The Novel View Is in the Noise**

First author: Wang, Kaiwen. First submitted: 2026-11-18. Source: [arXiv:2611.23994](https://arxiv.org/abs/2611.23994). Checked: 2026-12-01.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: none recorded.

Injects geometry-linked wavelet phase into diffusion noise to constrain novel views while leaving more freedom in disoccluded regions.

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

### 2611.22969 · Rescaling OLS-Merged Adapters

**Rescaling OLS-Merged Adapters To Improve Personalized Image Generation**

First author: Girrbach, Leander. First submitted: 2026-11-17. Source: [arXiv:2611.22969](https://arxiv.org/abs/2611.22969). Checked: 2026-12-01.

Relation: **Internal**; topic: Subject and identity preservation. Secondary relations: none recorded.

Rescales merged personalization adapters to counter update shrinkage and preserve subject fidelity in multi-subject generation.

### 2611.22925 · Code World Model 2.0

**Code World Model 2.0: Towards Infinite Controllable Video Generation**

First author: Wang, Ruoyu. First submitted: 2026-11-17. Source: [arXiv:2611.22925](https://arxiv.org/abs/2611.22925). Checked: 2026-11-25.

Relation: **External**; topic: Structural and camera control. Secondary relations: Internal.

Uses explicit world-state proxies to control a low-latency video renderer across varied interaction representations.

### 2611.22867 · LOCUS

**LOCUS: Causal Support Windows for Attribute Control in Autoregressive Image Generation**

First author: Huang, Zijun. First submitted: 2026-11-17. Source: [arXiv:2611.22867](https://arxiv.org/abs/2611.22867). Checked: 2026-12-01.

Relation: **External**; topic: Compositionality and spatial grounding. Secondary relations: none recorded.

Uses causal support profiles to locate token intervals for controlling structural and visual attributes in autoregressive image generation.

### 2611.22733 · PanoEvo

**Evolve in Panorama, Render in View: Panoramic World State Evolution for Video World Models**

First author: Jiang, Longtao. First submitted: 2026-11-17. Source: [arXiv:2611.22733](https://arxiv.org/abs/2611.22733). Checked: 2026-12-01.

Relation: **Internal**; topic: Long-horizon video generation. Secondary relations: none recorded.

Evolves an out-of-view panoramic scene state and renders camera-specific views without freezing unseen events.

### 2611.22724 · ConserveEdit

**ConserveEdit: Source-Anchored Transactions for Drift-Bounded Iterative Image Editing**

First author: Jiang, Shuyang. First submitted: 2026-11-17. Source: [arXiv:2611.22724](https://arxiv.org/abs/2611.22724). Checked: 2026-12-01.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: none recorded.

Treats edits as transactions against a source reference and rolls back steps that drift beyond tolerance on protected content.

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

### 2611.22314 · Inertial Video World Models

**Inertial Video World Models**

First author: Gao, Yuan. First submitted: 2026-11-17. Source: [arXiv:2611.22314](https://arxiv.org/abs/2611.22314). Checked: 2026-12-01.

Relation: **Internal**; topic: Long-horizon video generation. Secondary relations: none recorded.

Carries and updates scene evidence across an autoregressive rollout instead of regenerating the entire scene state at each step.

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

### 2611.21782 · EyeHeight

**Every Camera Grows Up: Camera-Height Regression in Interactive Video World Models**

First author: Lu, Sheng. First submitted: 2026-11-16. Source: [arXiv:2611.21782](https://arxiv.org/abs/2611.21782). Checked: 2026-12-01.

Relation: **External**; topic: Editing and reasoning evaluation. Secondary relations: none recorded.

Measures whether world-model videos preserve calibrated camera elevation after turning and walking.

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

### 2611.20906 · Can Image Generators Hold a Scene Together?

**Can Image Generators Hold a Scene Together When Space Is Broken Apart?**

First author: Lin, Jhen-Ke. First submitted: 2026-11-16. Source: [arXiv:2611.20906](https://arxiv.org/abs/2611.20906). Checked: 2026-12-01.

Relation: **External**; topic: Editing and reasoning evaluation. Secondary relations: none recorded.

Tests reference and layout adherence separately by asking generators to render spatially separated pieces of the same scene.

### 2611.20899 · SciWorldBench

**SciWorldBench: Do Video World Models Really Understand Scientific Experiments?**

First author: Yang, Xue. First submitted: 2026-11-16. Source: [arXiv:2611.20899](https://arxiv.org/abs/2611.20899). Checked: 2026-12-01.

Relation: **Normative**; topic: Physical and causal evaluation. Secondary relations: none recorded.

Pairs scientific experiments that differ by one condition to test whether generated videos render mutually exclusive expected outcomes.

### 2611.20703 · Global-Local Proxy Attention

**Efficient Multi-View Generation with Iterative Global-Local Proxy Attention**

First author: Tan, Wei. First submitted: 2026-11-16. Source: [arXiv:2611.20703](https://arxiv.org/abs/2611.20703). Checked: 2026-11-25.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: none recorded.

Exchanges lightweight shared proxy tokens across views and refines local features to keep synthesized RGB views and normals consistent.

### 2611.20688 · VIVID

**VIVID: A Visual Harness for Agentic Video Editing**

First author: Yu, Wenhan. First submitted: 2026-11-16. Source: [arXiv:2611.20688](https://arxiv.org/abs/2611.20688). Checked: 2026-12-01.

Relation: **External**; topic: Temporally consistent video editing. Secondary relations: none recorded.

Links audiovisual observations to media versions and temporal coordinates so an editing agent can ground revisions in the relevant footage.

### 2611.20623 · Example-Based Spatial Guidance

**Example-Based Spatial Guidance for Training-Free Concept Erasure in Diffusion Models**

First author: Kil, Younghwan. First submitted: 2026-11-16. Source: [arXiv:2611.20623](https://arxiv.org/abs/2611.20623). Checked: 2026-11-25.

Relation: **Normative**; topic: Safety, erasure and capability retention. Secondary relations: External.

Uses user-supplied concept exemplars to localize training-free suppression and reduce disruption to retained image content.

### 2611.20535 · VAHBench

**VAHBench: A Harness Benchmark for Agentic Long-Video Generation**

First author: Zhang, Hongbo. First submitted: 2026-11-16. Source: [arXiv:2611.20535](https://arxiv.org/abs/2611.20535). Checked: 2026-12-01.

Relation: **External**; topic: Editing and reasoning evaluation. Secondary relations: none recorded.

Evaluates whether editing and generation agents deliver the requested long-video brief, including missing episodes and repeated or static filler.

### 2611.20461 · LiveView

**LiveView: Real-Time Camera-Controlled Re-filming of Streaming Videos**

First author: Xu, Youcan. First submitted: 2026-11-16. Source: [arXiv:2611.20461](https://arxiv.org/abs/2611.20461). Checked: 2026-12-01.

Relation: **External**; topic: Structural and camera control. Secondary relations: none recorded.

Distills streaming video re-filming and injects incoming frames to preserve source motion under camera changes.

### 2611.20446 · LEDGE

**LEDGE: Separating Critic and Editor Failures in Text-to-Image Self-Correction**

First author: Agarwal, Vyom. First submitted: 2026-11-16. Source: [arXiv:2611.20446](https://arxiv.org/abs/2611.20446). Checked: 2026-12-01.

Relation: **External**; topic: Editing and reasoning evaluation. Secondary relations: none recorded.

Uses oracle edit instructions on fixed generations and editors to separate visual diagnosis errors from limits in correction.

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

### 2611.19822 · The Flip Test

**The Flip Test: Video World Models Fail to Learn the World State**

First author: Luo, Mi. First submitted: 2026-11-15. Source: [arXiv:2611.19822](https://arxiv.org/abs/2611.19822). Checked: 2026-12-01.

Relation: **Normative**; topic: Physical and causal evaluation. Secondary relations: none recorded.

Uses visual minimal pairs, matched controls and dense sweeps to test whether predicted videos change only when the physical future changes.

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

### 2611.19475 · StyleJudge

**StyleJudge: A Human-Validated, In-Context-Learning Vision-Language Evaluator for Artistic Style Transfer**

First author: Lokesh. First submitted: 2026-11-14. Source: [arXiv:2611.19475](https://arxiv.org/abs/2611.19475). Checked: 2026-11-30.

Relation: **External**; topic: Editing and reasoning evaluation. Secondary relations: Normative.

Evaluates reference stylization quality with a style-sensitive judge.

### 2611.19215 · Mem2Fair

**Mem2Fair: Online Fairness Control for Text-to-Video Generation via Fair Memory**

First author: Chen, Pengyu. First submitted: 2026-11-14. Source: [arXiv:2611.19215](https://arxiv.org/abs/2611.19215). Checked: 2026-11-25.

Relation: **Normative**; topic: Safety, erasure and capability retention. Secondary relations: External.

Uses feedback from generated videos to steer the distribution of demographic attributes toward specified fairness targets.

### 2611.19121 · DecoEdit

**DecoEdit: Beyond Flat Control for 3D-Aware Unified Image Editing**

First author: Gai, Xiaotang. First submitted: 2026-11-14. Source: [arXiv:2611.19121](https://arxiv.org/abs/2611.19121). Checked: 2026-12-01.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: none recorded.

Unifies text, image-plane, and volumetric conditioning for 3D-aware editing of generated images.

### 2611.19076 · SearchChord

**SearchChord: Prompt Preselection and Field Recomposition for One-Step Image Editing**

First author: Deng, Boyang. First submitted: 2026-11-14. Source: [arXiv:2611.19076](https://arxiv.org/abs/2611.19076). Checked: 2026-11-25.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: none recorded.

Preselects promising prompt-seed edits and recomposes weighted latent fields to balance text alignment with preservation of unchanged regions.

### 2611.18979 · Localized Violation of Expectation

**Probing Where Surprise Happens: Localized Violation-of-Expectation Evaluation of Video World Models**

First author: Xu, Yanbin. First submitted: 2026-11-13. Source: [arXiv:2611.18979](https://arxiv.org/abs/2611.18979). Checked: 2026-12-01.

Relation: **Normative**; topic: Physical and causal evaluation. Secondary relations: none recorded.

Measures prediction-error differences within the spatial and temporal regions of physical violations rather than averaging over entire clips.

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

### 2611.18101 · KnowVis

**KnowVis: Dual-View Evaluation and Diagnosis of World-Knowledge Grounding in Text-to-Image Models**

First author: Yu, Yonghang. First submitted: 2026-11-13. Source: [arXiv:2611.18101](https://arxiv.org/abs/2611.18101). Checked: 2026-12-01.

Relation: **External**; topic: Editing and reasoning evaluation. Secondary relations: none recorded.

Tests and diagnoses world-knowledge grounding in text-to-image outputs using a skill hierarchy and structured visual questions.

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

### 2611.16630 · OverReal

**When Chekhov's Gun Fires Anyway: Over-Realization in Text-to-Image Models**

First author: Huang, Jiahao. First submitted: 2026-11-12. Source: [arXiv:2611.16630](https://arxiv.org/abs/2611.16630). Checked: 2026-12-01.

Relation: **External**; topic: Editing and reasoning evaluation. Secondary relations: none recorded.

Measures when image generators depict mentioned targets literally even though the prompt only implies, quotes or otherwise does not request their appearance.

### 2611.16442 · DesignTaste

**DesignTaste: Benchmarking AI-Generator Visual Design Against Award-Wining Works**

First author: Chen, Zhou. First submitted: 2026-11-12. Source: [arXiv:2611.16442](https://arxiv.org/abs/2611.16442). Checked: 2026-11-25.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: External.

Evaluates generated visual designs against reference works for design briefs that leave appearance open, supplementing prompt-alignment scores.

### 2611.15983 · TRACE

**TRACE: Trajectory Synchronization for Training-Free Resolution Extension in Video Generation**

First author: Zhu, Libo. First submitted: 2026-11-11. Source: [arXiv:2611.15983](https://arxiv.org/abs/2611.15983). Checked: 2026-12-01.

Relation: **Internal**; topic: Long-horizon video generation. Secondary relations: none recorded.

Synchronizes low- and high-resolution generation trajectories and uses a shared latent state to refine detail without duplicating scene structures.

### 2611.15617 · WaveletLoRA

**WaveletLoRA: Frequency-Aware Content-Style Decomposition for Personalized Image Generation**

First author: Wang, Peiyao. First submitted: 2026-11-11. Source: [arXiv:2611.15617](https://arxiv.org/abs/2611.15617). Checked: 2026-11-25.

Relation: **Internal**; topic: Subject and identity preservation. Secondary relations: External.

Separates subject content and style with frequency-aware adaptation so they can be recombined in personalized generation.

### 2611.15602 · CoCode-World

**CoCode-World: Shared 3D Proxy Representation for Multi-Player World Models**

First author: Li, Qirui. First submitted: 2026-11-11. Source: [arXiv:2611.15602](https://arxiv.org/abs/2611.15602). Checked: 2026-12-01.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: none recorded.

Jointly generates player views from shared scene and motion proxies to keep entities and appearance aligned across observers.

### 2611.15433 · Structural Counting Verifier Audit

**Verifier Choice is a Benchmark Design Variable: Auditing Structural Counting Evaluation in Text-to-Image Models**

First author: Li, Shurun. First submitted: 2026-11-11. Source: [arXiv:2611.15433](https://arxiv.org/abs/2611.15433). Checked: 2026-11-25.

Relation: **External**; topic: Editing and reasoning evaluation. Secondary relations: none recorded.

Audits how verifier choice and protocol affect object and substructure counting scores in text-to-image outputs.

### 2611.15260 · Driving World Models Move the Camera, Not the Scene

**Driving World Models Move the Camera, Not the Scene**

First author: Feng, Yuqiao. First submitted: 2026-11-11. Source: [arXiv:2611.15260](https://arxiv.org/abs/2611.15260). Checked: 2026-12-01.

Relation: **Normative**; topic: Physical and causal evaluation. Secondary relations: none recorded.

Separates ego-camera effects from scene response when testing whether driving-video forecasts honor changes in speed commands.

### 2611.15149 · DGSR

**From Concepts to Interactions: Dynamic Graph Semantic Recomposition for Safe Visual Generation**

First author: Gong, Qinghui. First submitted: 2026-11-11. Source: [arXiv:2611.15149](https://arxiv.org/abs/2611.15149). Checked: 2026-11-25.

Relation: **Normative**; topic: Safety, erasure and capability retention. Secondary relations: External.

Reasons over evolving semantic interactions during sampling to suppress unsafe outcomes without indiscriminately removing contextually legitimate concepts.

### 2611.14815 · BirdDreams

**BirdDreams: Joint Perspective and BEV Video Generation for a Plausible, Reactive Driving World Model**

First author: Seo, Junyoung. First submitted: 2026-11-10. Source: [arXiv:2611.14815](https://arxiv.org/abs/2611.14815). Checked: 2026-12-01.

Relation: **Normative**; topic: Physics-aware generation. Secondary relations: none recorded.

Jointly rolls out perspective and schematic bird's-eye-view video so visually predicted driving futures include an explicit scene layout.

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

### 2611.13172 · Continuous Angular Control

**Continuous Angular Control in Text-to-Image Generation via Geometric Token Encoding**

First author: Güzelant, Furkan. First submitted: 2026-11-09. Source: [arXiv:2611.13172](https://arxiv.org/abs/2611.13172). Checked: 2026-12-01.

Relation: **External**; topic: Structural and camera control. Secondary relations: none recorded.

Encodes periodic target angles to condition text-to-image generation on clock-hand positions and orientations.

### 2611.12557 · WanderBench

**WanderBench: Can World Models Explore Dynamic Worlds from Video?**

First author: Chen, Yuhang. First submitted: 2026-11-09. Source: [arXiv:2611.12557](https://arxiv.org/abs/2611.12557). Checked: 2026-12-01.

Relation: **Internal**; topic: Long-horizon video generation. Secondary relations: none recorded.

Tests whether exploration of dynamic source video preserves subject identity, event progression and scene state across revisits.

### 2611.12411 · PhysOPSD

**PhysOPSD: Code as Privilege for Physically Plausible Video Generation**

First author: Chen, Harold Haodong. First submitted: 2026-11-09. Source: [arXiv:2611.12411](https://arxiv.org/abs/2611.12411). Checked: 2026-11-25.

Relation: **Normative**; topic: Physics-aware generation. Secondary relations: none recorded.

Uses executable physical simulation as privileged supervision for on-policy distillation of video generation.

### 2611.12042 · Four-Step Text-Bearing Image Generation

**Four-Step Text-Bearing Image Generation via Distillation with Local Response Regularization and Teacher-Guided Training**

First author: Wen, Kairui. First submitted: 2026-11-09. Source: [arXiv:2611.12042](https://arxiv.org/abs/2611.12042). Checked: 2026-12-01.

Relation: **External**; topic: Typography and text rendering. Secondary relations: none recorded.

Distills a glyph-conditioned generator using local-response regularization and training data designed to preserve rendered character accuracy.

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

### 2611.10717 · Disentangled Stylized Image Generation

**Disentangled Stylized Image Generation via IP-Cross-Attention Rearrangement**

First author: Dong, Beibei. First submitted: 2026-11-07. Source: [arXiv:2611.10717](https://arxiv.org/abs/2611.10717). Checked: 2026-12-01.

Relation: **Internal**; topic: Subject and identity preservation. Secondary relations: none recorded.

Rearranges image-prompt cross-attention to separate style transfer from unwanted content leakage.

### 2611.10106 · Least-Action Concept Erasure Audit

**Beyond Prompt Attacks: Least-Action Auditing of Concept Erasure**

First author: Zhu, Yifei. First submitted: 2026-11-06. Source: [arXiv:2611.10106](https://arxiv.org/abs/2611.10106). Checked: 2026-11-25.

Relation: **Normative**; topic: Safety, erasure and capability retention. Secondary relations: none recorded.

Measures residual concept accessibility to evaluate the robustness of diffusion concept erasure without treating prompt-level tests as exhaustive.

### 2611.10066 · V2C-Edit

**VLM as an Editing Pilot: VLM-Steered Velocity Control for Flow-Based Image Editing**

First author: Chiu, Kuan-Shen. First submitted: 2026-11-06. Source: [arXiv:2611.10066](https://arxiv.org/abs/2611.10066). Checked: 2026-12-01.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: none recorded.

Uses a visual-language model to choose source-coupled editing velocities and masks unrelated regions to preserve source content.

### 2611.09795 · AR-Edit

**AR-Edit: Training-Free Autoregressive Video Editing without Inversion**

First author: Margaryan, Hovhannes. First submitted: 2026-11-06. Source: [arXiv:2611.09795](https://arxiv.org/abs/2611.09795). Checked: 2026-12-01.

Relation: **External**; topic: Temporally consistent video editing. Secondary relations: none recorded.

Caches and reinjects source attention values to preserve identity and tone in streaming video editing without inversion.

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

### 2611.08904 · MotionCore

**MotionCore: A Latent Neural Simulator for Video Generation with Rigid-Body Dynamics**

First author: Wang, Zheng. First submitted: 2026-11-06. Source: [arXiv:2611.08904](https://arxiv.org/abs/2611.08904). Checked: 2026-12-01.

Relation: **Normative**; topic: Physics-aware generation. Secondary relations: none recorded.

Converts predictions from a rigid-body latent dynamics model into spatial controls for video diffusion.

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

### 2611.07132 · Proxy-Based Racial Disparity Audit

**A Proxy-Based Method for Measuring Racial Disparities in Text-to-Image Generators**

First author: Mucher, Nia. First submitted: 2026-11-04. Source: [arXiv:2611.07132](https://arxiv.org/abs/2611.07132). Checked: 2026-12-01.

Relation: **Normative**; topic: Safety, erasure and capability retention. Secondary relations: none recorded.

Compares generated representation, skin-tone statistics and image similarity across groups and prompt conditions.

### 2611.06856 · LongBanana

**LongBanana: An Expert-Verified Benchmark for Long-Context Multi-Reference Image Synthesis**

First author: Cao, Haoxiang. First submitted: 2026-11-04. Source: [arXiv:2611.06856](https://arxiv.org/abs/2611.06856). Checked: 2026-12-01.

Relation: **External**; topic: Editing and reasoning evaluation. Secondary relations: none recorded.

Turns multi-reference entity-relation graphs into expert-verified checks for content fidelity, relational binding and global constraints.

### 2611.06840 · Same Layout, Different Count

**Same Layout, Different Count: What Number Words Do Past Ten in Text-to-Image Models**

First author: Yue, Liang. First submitted: 2026-11-04. Source: [arXiv:2611.06840](https://arxiv.org/abs/2611.06840). Checked: 2026-12-01.

Relation: **External**; topic: Editing and reasoning evaluation. Secondary relations: none recorded.

Holds starting noise or its coarse component fixed to distinguish numerical prompt adherence from layout changes.

### 2611.06741 · TailSteer

**TailSteer: Trajectory-Tail Steering for Drift-Resistant Multi-turn Image Editing**

First author: Li, Ruikang. First submitted: 2026-11-04. Source: [arXiv:2611.06741](https://arxiv.org/abs/2611.06741). Checked: 2026-12-01.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: none recorded.

Concentrates post-training corrections late in denoising to suppress accumulation of drift over multiple edit turns.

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

### 2611.06120 · ReactWorld

**ReactWorld: Structuring Interaction Responses for Embodied Video Generation**

First author: Liu, Hanwei. First submitted: 2026-11-04. Source: [arXiv:2611.06120](https://arxiv.org/abs/2611.06120). Checked: 2026-12-01.

Relation: **Normative**; topic: Physics-aware generation. Secondary relations: none recorded.

Predicts structured participant roles and local motion responses to improve how generated scenes react to robot actions.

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

First author: Huang, Mengqi. First submitted: 2026-11-04. Source: [arXiv:2611.05893](https://arxiv.org/abs/2611.05893). Checked: 2026-11-30.

Relation: **Internal**; topic: Subject and identity preservation. Secondary relations: External.

Anchors prompts and visual conditions over sequential actions to retain facial identity without freezing motion.

### 2611.05825 · DualCast

**DualCast: Dual-Image Conditioned Diffusion Transformers for Digital Human E-Commerce Video Generation**

First author: Jiang, Lifan. First submitted: 2026-11-04. Source: [arXiv:2611.05825](https://arxiv.org/abs/2611.05825). Checked: 2026-12-01.

Relation: **Internal**; topic: Subject and identity preservation. Secondary relations: none recorded.

Separates product and person conditioning into role-specific slots to preserve appearance and human identity in the same video.

### 2611.05578 · VisionValueBench

**Whose Values Are Generated? Measuring Visual Value Leakage in Multilingual Text-to-Image Generation**

First author: Lyu, Zucan. First submitted: 2026-11-03. Source: [arXiv:2611.05578](https://arxiv.org/abs/2611.05578). Checked: 2026-12-01.

Relation: **Normative**; topic: Safety, erasure and capability retention. Secondary relations: none recorded.

Varies language and geographic cues to measure which cultural value orientations appear in images from otherwise neutral prompts.

### 2611.05004 · ScoreDial

**ScoreDial: Precise Control of Visual Attributes in Image Generation via Regressor Guidance from Limited Human Ratings**

First author: Tang, Jianbo. First submitted: 2026-11-03. Source: [arXiv:2611.05004](https://arxiv.org/abs/2611.05004). Checked: 2026-12-01.

Relation: **External**; topic: Compositionality and spatial grounding. Secondary relations: none recorded.

Guides generation toward requested visual attribute scores learned from limited human ratings and checks agreement beyond the guidance regressor.

### 2611.04416 · Sparse Cross-Resolution Denoising

**Efficient and Faithful High-Resolution Image Editing with Sparse Cross-Resolution Denoising**

First author: Zhao, Maosen. First submitted: 2026-11-03. Source: [arXiv:2611.04416](https://arxiv.org/abs/2611.04416). Checked: 2026-12-01.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: none recorded.

Combines a structural low-resolution anchor with local reference attention to preserve detail in high-resolution edits.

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

### 2611.04028 · Compression Forcing

**Compression Forcing: Hierarchical History Tokenization Enables Flexible World Models**

First author: Huang, Siqiao. First submitted: 2026-11-02. Source: [arXiv:2611.04028](https://arxiv.org/abs/2611.04028). Checked: 2026-12-01.

Relation: **Internal**; topic: Long-horizon video generation. Secondary relations: none recorded.

Uses hierarchical, dynamics-aware history tokens to preserve evidence for future video prediction under variable compression.

### 2611.03043 · VideoEditor-MoE

**VideoEditor-MoE: Scaling Complex Video Editing with Mixture of Experts**

First author: Cao, Xiao. First submitted: 2026-11-02. Source: [arXiv:2611.03043](https://arxiv.org/abs/2611.03043). Checked: 2026-12-01.

Relation: **External**; topic: Temporally consistent video editing. Secondary relations: none recorded.

Routes attention through sparse experts while retaining global video-token interactions for edits that must satisfy multiple instructions.

### 2611.02964 · One Image Is Enough

**One Image Is Enough: Self-Generated Supervision for Personalizing Human Video Diffusion at Test Time**

First author: Pinon, Sadman Rakib. First submitted: 2026-11-02. Source: [arXiv:2611.02964](https://arxiv.org/abs/2611.02964). Checked: 2026-12-01.

Relation: **Internal**; topic: Subject and identity preservation. Secondary relations: none recorded.

Selects identity-consistent pseudo-frames from one reference and adapts human video diffusion at test time.

### 2611.02822 · Disen-Forcing

**Disen-Forcing: Disentangling Semantic Anchoring from Motion for Autoregressive Video Diffusion**

First author: Yu, Zhengyang. First submitted: 2026-11-02. Source: [arXiv:2611.02822](https://arxiv.org/abs/2611.02822). Checked: 2026-12-01.

Relation: **Internal**; topic: Long-horizon video generation. Secondary relations: none recorded.

Separates attention heads that anchor long-range semantics from those modeling local motion in autoregressive diffusion.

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

### 2611.00810 · UniCaMo

**UniCaMo: Unified Camera and Motion Control for Video Diffusion Models**

First author: Vu, Long. First submitted: 2026-10-31. Source: [arXiv:2611.00810](https://arxiv.org/abs/2611.00810). Checked: 2026-12-01.

Relation: **External**; topic: Structural and camera control. Secondary relations: none recorded.

Combines camera and object-motion controls in image-to-video diffusion without reconstructing unseen geometry.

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

### 2611.00722 · SAVIER

**SAVIER: Source-Anchored Visual Inspection and Evidence-Guided Repair for Vietnamese Cultural Text-to-Image Generation**

First author: Thai, Gia-Huy. First submitted: 2026-10-31. Source: [arXiv:2611.00722](https://arxiv.org/abs/2611.00722). Checked: 2026-12-01.

Relation: **External**; topic: Editing and reasoning evaluation. Secondary relations: none recorded.

Compares rendered details to source-grounded cultural requirements and repairs identified mismatches with reference-guided regeneration.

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

### 2611.00177 · AuroraWorld

**AuroraWorld: Structured 4D World Modeling for Exo-to-Ego Video Generation in Robot Manipulation**

First author: Xue, Hao. First submitted: 2026-10-30. Source: [arXiv:2611.00177](https://arxiv.org/abs/2611.00177). Checked: 2026-12-01.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: none recorded.

Uses structured four-dimensional scene modeling to generate ego-view robot videos consistent with external views under occlusion.

### 2610.42002 · GeoFlip

**GeoFlip: Benchmarking Geometry-Sensitive Physics in Video Generation**

First author: Li, Yuqi. First submitted: 2026-10-30. Source: [arXiv:2610.42002](https://arxiv.org/abs/2610.42002). Checked: 2026-11-05.

Relation: **Normative**; topic: Physical and causal evaluation. Secondary relations: External, Internal.

Uses paired geometric interventions with verified reference events to test whether image-conditioned videos predict correct physical outcomes.

### 2610.39812 · GROME

**GROME: GROunding Factorized MEmory into Video World Models**

First author: Yu, Fang. First submitted: 2026-10-29. Source: [arXiv:2610.39812](https://arxiv.org/abs/2610.39812). Checked: 2026-12-01.

Relation: **Internal**; topic: Long-horizon video generation. Secondary relations: none recorded.

Factorizes memory into static and dynamic evidence to preserve geometry and entity states in long-horizon world-model videos.

### 2610.39664 · EditAgent

**EditAgent: Rethinking Agentic Image Editing**

First author: Xu, Haiyang. First submitted: 2026-10-29. Source: [arXiv:2610.39664](https://arxiv.org/abs/2610.39664). Checked: 2026-11-05.

Relation: **External**; topic: Editing and reasoning evaluation. Secondary relations: Internal.

Routes edits across general and specialized tools and uses verification records to compare parallel candidates for complex instruction following and source preservation.

### 2610.37326 · ScIntBench

**ScIntBench: Physical Interaction Plausibility in 3D Scene Generation**

First author: Ying, Wendi. First submitted: 2026-10-27. Source: [arXiv:2610.37326](https://arxiv.org/abs/2610.37326). Checked: 2026-12-01.

Relation: **Normative**; topic: Physical and causal evaluation. Secondary relations: none recorded.

Tests generated scenes through interactions such as opening, picking and stacking, with metrics for success and resulting physical violations.

### 2610.36456 · LociArt

**LociArt: A Unified Paradigm for Free-Style Local Video Stylization**

First author: Chen, Yuxuan. First submitted: 2026-10-27. Source: [arXiv:2610.36456](https://arxiv.org/abs/2610.36456). Checked: 2026-11-30.

Relation: **External**; topic: Temporally consistent video editing. Secondary relations: Internal.

Evaluates regional video stylization, separate unedited-region preservation and short-term temporal similarity.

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

### 2610.27725 · World2HOSI

**World2HOSI: A Multi-Expert Harness for Long-Horizon Human-Object-Scene Interaction Generation**

First author: Li, Jiushu. First submitted: 2026-10-20. Source: [arXiv:2610.27725](https://arxiv.org/abs/2610.27725). Checked: 2026-12-01.

Relation: **Normative**; topic: Physics-aware generation. Secondary relations: none recorded.

Coordinates motion and scene experts through shared state to keep long-horizon human-object-scene interactions coherent.

### 2611.03674 · ReVi

**ReVi: Recursive Recap Video Generation**

First author: Wu, Kyrie You. First submitted: 2026-10-19. Source: [arXiv:2611.03674](https://arxiv.org/abs/2611.03674). Checked: 2026-12-01.

Relation: **Internal**; topic: Multi-shot narratives and persistent memory. Secondary relations: none recorded.

Plans recap events and narration before rendering clips to preserve story causality and align visuals with narration.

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

### 2610.26644 · DemoiréEdit

**Dual-Scale Condition-Shift Editing for Robust Real-World Image Demoiréing**

First author: Zhou, Shiyang. First submitted: 2026-10-19. Source: [arXiv:2610.26644](https://arxiv.org/abs/2610.26644). Checked: 2026-11-30.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: none recorded.

Switches conditioning back to the original capture to recover detail and evaluates paired source fidelity separately from residual moiré.

### 2610.25666 · Frechet Forcing

**Frechet Forcing: Training Long-Horizon Streaming World Models from Short Clips**

First author: Hou, Xuehan. First submitted: 2026-10-19. Source: [arXiv:2610.25666](https://arxiv.org/abs/2610.25666). Checked: 2026-12-01.

Relation: **Internal**; topic: Long-horizon video generation. Secondary relations: none recorded.

Uses short clips for distribution-level supervision of extended streaming rollouts rather than requiring aligned long-clip targets.

### 2611.00079 · RefAnchor-Bench

**Faithful Where You Look: Anchor-Based Evaluation Hides Text Fabrication in Image-Conditioned Video Generation**

First author: Wang, Yujia. First submitted: 2026-10-18. Source: [arXiv:2611.00079](https://arxiv.org/abs/2611.00079). Checked: 2026-12-01.

Relation: **External**; topic: Typography and text rendering. Secondary relations: none recorded.

Measures fabricated text outside the annotated sign to reveal image-to-video reference drift missed by anchor-only scores.

### 2610.25404 · MT Forcing

**MT Forcing: Towards Stable and Consistent Multi-Turn Image Editing with Autoregressive Diffusion**

First author: Chen, Houyuan. First submitted: 2026-10-18. Source: [arXiv:2610.25404](https://arxiv.org/abs/2610.25404). Checked: 2026-11-04.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: Internal.

Combines single-turn distribution-matching supervision of self-rollouts with teacher-forcing guidance to reduce quality drift and preserve content across editing turns.

### 2610.25139 · RGDR

**Reflection-Guided Dynamics Rectification for Text-to-Image Generation**

First author: Xu, Shuo. First submitted: 2026-10-18. Source: [arXiv:2610.25139](https://arxiv.org/abs/2610.25139). Checked: 2026-12-01.

Relation: **External**; topic: Compositionality and spatial grounding. Secondary relations: none recorded.

Rectifies selected flow dynamics after initial optimization to correct residual prompt-grounding errors.

### 2611.31253 · Human Values in Image Generation

**Instantiation of Human Values in Image Generation**

First author: Palmini, Maria-Teresa De Rosa. First submitted: 2026-10-17. Source: [arXiv:2611.31253](https://arxiv.org/abs/2611.31253). Checked: 2026-11-30.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: none recorded.

Studies how image generators instantiate human values and how those outputs can be evaluated.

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

### 2610.18826 · WorldOracle

**WorldOracle: Benchmarking Action-Conditioned World Models against Real-World Executions**

First author: Duan, Haoyi. First submitted: 2026-10-13. Source: [arXiv:2610.18826](https://arxiv.org/abs/2610.18826). Checked: 2026-11-30.

Relation: **Normative**; topic: Physical and causal evaluation. Secondary relations: Internal.

Benchmarks fixed-action visual predictions against paired real robot executions and scores state and interaction fidelity.

### 2611.00059 · Not All Minorities Are Equal

**Not All Minorities Are Equal: Fairness Outcomes in Private Image Generation**

First author: Archbold, Cohen. First submitted: 2026-10-12. Source: [arXiv:2611.00059](https://arxiv.org/abs/2611.00059). Checked: 2026-12-01.

Relation: **Normative**; topic: Safety, erasure and capability retention. Secondary relations: none recorded.

Compares generated representation and image quality across attributes to assess how differential privacy affects fairness.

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

### 2610.11791 · PAVG

**Phase-aware video generation for physics-grounded dynamics and interactions**

First author: Ou, Jingfeng. First submitted: 2026-10-08. Source: [arXiv:2610.11791](https://arxiv.org/abs/2610.11791). Checked: 2026-12-01.

Relation: **Normative**; topic: Physics-aware generation. Secondary relations: none recorded.

Uses phase-specific motion priors to keep coupled solid and gas dynamics plausible in generated video.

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

### 2610.03510 · Weave Forcing

**Weave Forcing: Compositional Memory Routing for Interactive Long Video Generation**

First author: Wang, Ziyi. First submitted: 2026-10-02. Source: [arXiv:2610.03510](https://arxiv.org/abs/2610.03510). Checked: 2026-11-30.

Relation: **Internal**; topic: Multi-shot narratives and persistent memory. Secondary relations: External.

Retrieves character and background references independently for multi-shot video generation.

### 2610.02567 · DAGS

**DAGS: Disentangled Appearance-and-Geometry Steering of a Frozen Image DiT for Temporally Stabilized Generative Rendering**

First author: Kumar, Karthik Mohan. First submitted: 2026-10-01. Source: [arXiv:2610.02567](https://arxiv.org/abs/2610.02567). Checked: 2026-11-30.

Relation: **Internal**; topic: Long-horizon video generation. Secondary relations: none recorded.

Uses temporal guidance and lighting stabilization for diffusion rendering and reports flicker versus frame-fidelity trade-offs.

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

### 2609.38691 · SEGUE / OpenTrans-360

**No Corners Cut: State-Grounded Transitions for Mid-Stream Prompt Switches in Video Generation**

First author: Rao, Zejing. First submitted: 2026-09-30. Source: [arXiv:2609.38691](https://arxiv.org/abs/2609.38691). Checked: 2026-11-30.

Relation: **External**; topic: Temporally consistent video editing. Secondary relations: Internal.

Plans state-grounded prompt transitions and benchmarks old-state exit, new-state entry and preservation.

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

### 2609.22641 · ConsistWorld

**ConsistWorld: Evidence Routing for Consistent Multi-Agent World Models**

First author: Xu, Qianxun. First submitted: 2026-09-18. Source: [arXiv:2609.22641](https://arxiv.org/abs/2609.22641). Checked: 2026-12-01.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: none recorded.

Routes pose-matched history and visible peer evidence across agents so their generated views agree over time.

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

### 2608.29322 · GEARS

**Test-Time Scaling for Video Diffusion Models via Diagnosis-Guided Candidate Recycling**

First author: He, Hangzhou. First submitted: 2026-08-29. Source: [arXiv:2608.29322](https://arxiv.org/abs/2608.29322). Checked: 2026-11-30.

Relation: **Normative**; topic: Preference alignment and reward learning. Secondary relations: none recorded.

Diagnoses partially successful videos and recycles candidates with staged motion or appearance repair under a test-time budget.

### 2608.27328 · R2M-Bench

**R2M-Bench: Evaluating Revisit Memory via Relative Consistency in Interactive Video World Models**

First author: Gu, Qiwen. First submitted: 2026-08-27. Source: [arXiv:2608.27328](https://arxiv.org/abs/2608.27328). Checked: 2026-11-30.

Relation: **Internal**; topic: Multi-shot narratives and persistent memory. Secondary relations: External.

Evaluates commanded revisits against within-rollout controls matched for temporal gap.

### 2608.26902 · TetherMem

**Tether the Subject, Release the Scene: Query-Aware Memory Routing for Long-Horizon Autoregressive Video Generation**

First author: Li, Chen. First submitted: 2026-08-27. Source: [arXiv:2608.26902](https://arxiv.org/abs/2608.26902). Checked: 2026-11-30.

Relation: **Internal**; topic: Multi-shot narratives and persistent memory. Secondary relations: External.

Routes historical subject and scene tokens differently to preserve identity without freezing narrative progression.

### 2608.21869 · GuardPaint

**GuardPaint: Speculative Safety Decoding for Text-to-Image Generation**

First author: Dhoot, Shreyash. First submitted: 2026-08-22. Source: [arXiv:2608.21869](https://arxiv.org/abs/2608.21869). Checked: 2026-11-05.

Relation: **Normative**; topic: Safety, erasure and capability retention. Secondary relations: External.

Audits intermediate diffusion outputs and selectively inpaints unsafe regions, accepting repairs that improve safety while preserving fidelity and quality.

### 2608.20749 · AESR

**Identity-Preserving Text-to-Video Generation via Agentic Enhancement and Semantic Repair**

First author: Gao, Jiayi. First submitted: 2026-08-21. Source: [arXiv:2608.20749](https://arxiv.org/abs/2608.20749). Checked: 2026-11-30.

Relation: **Internal**; topic: Subject and identity preservation. Secondary relations: External.

Combines agentic prompt enhancement and segment-level semantic repair for identity-preserving video.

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

### 2606.27537 · MemoBench

**MemoBench: Benchmarking World Modeling in Dynamically Changing Environments**

First author: Chen, Haoyu. First submitted: 2026-06-25. Source: [arXiv:2606.27537](https://arxiv.org/abs/2606.27537). Checked: 2026-11-30.

Relation: **Internal**; topic: Multi-shot narratives and persistent memory. Secondary relations: External.

Benchmarks memory across time and revisits in video world models.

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

### 2606.10620 · ImageTime

**Can Image Models Imagine Time? ImageTime: A Novel Benchmark for Probing Visual World Modeling Through Spatiotemporal Consistency**

First author: Wu, Xinrui. First submitted: 2026-06-09. Source: [arXiv:2606.10620](https://arxiv.org/abs/2606.10620). Checked: 2026-11-30.

Relation: **Internal**; topic: Multi-shot narratives and persistent memory. Secondary relations: Normative.

Scores entity persistence, intermediate-state ordering and forbidden causal outcomes in four-panel images.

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

### 2605.16003 · Echo-Forcing

**Echo-Forcing: A Scene Memory Framework for Interactive Long Video Generation**

First author: Wu, Mingqiang. First submitted: 2026-05-15. Source: [arXiv:2605.16003](https://arxiv.org/abs/2605.16003). Checked: 2026-11-30.

Relation: **Internal**; topic: Multi-shot narratives and persistent memory. Secondary relations: External.

Uses hierarchical streaming caches and decays conflicting memory during changes, hard cuts and recall.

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

### 2506.23513 · ViewPoint

**ViewPoint: Panoramic Video Generation with Pretrained Diffusion Models**

First author: Fang, Zixun. First submitted: 2025-06-30. Source: [arXiv:2506.23513](https://arxiv.org/abs/2506.23513). Checked: 2026-11-30.

Relation: **Internal**; topic: Multi-view and geometric consistency. Secondary relations: External.

Adapts perspective diffusion models to maintain spatial coherence in panoramic video generation.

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

### 2503.20871 · VinaBench

**VinaBench: Benchmark for Faithful and Consistent Visual Narratives**

First author: Gao, Silin. First submitted: 2025-03-26. Source: [arXiv:2503.20871](https://arxiv.org/abs/2503.20871). Checked: 2026-11-30.

Relation: **Internal**; topic: Multi-shot narratives and persistent memory. Secondary relations: External.

Evaluates cross-image coherence and textual narrative alignment using discourse and commonsense constraints.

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

### 2502.06324 · UniDemoiré

**UniDemoiré: Towards Universal Image Demoiréing with Data Generation and Synthesis**

First author: Yang, Zemin. First submitted: 2025-02-10. Source: [arXiv:2502.06324](https://arxiv.org/abs/2502.06324). Checked: 2026-11-30.

Relation: **External**; topic: Image editing and in-context generation. Secondary relations: none recorded.

Synthesizes training pairs from diffusion-sampled moiré patterns and examines clean-reference restoration across datasets.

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
