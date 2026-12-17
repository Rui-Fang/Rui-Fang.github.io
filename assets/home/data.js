window.SITE_DATA = {
  "profile": {
    "name": "Rui Fang",
    "role": "Ph.D. Candidate",
    "department": "Graduate Institute of Communication Engineering",
    "institution": "National Taiwan University",
    "labShort": "NetDB",
    "lab": "NetDB Lab (Network Database Laboratory)",
    "advisor": "Prof. Ming-Syan Chen",
    "location": "Taipei, Taiwan",
    "email": "rfang@arbor.ee.ntu.edu.tw",
    "website": "https://rui-fang.github.io",
    "lastUpdated": "2026-12-18",
    "faviconUrl": "https://rui-fang.github.io/images/fish-favicon-64.png",
    "links": {
      "scholar": "https://scholar.google.com/citations?user=If-6koYAAAAJ",
      "github": "https://github.com/Rui-Fang",
      "orcid": "https://orcid.org/0000-0003-3676-1795",
      "dblp": "https://dblp.org/pid/19/5914-2.html",
      "linkedin": "https://www.linkedin.com/in/rayfang07/",
      "cvPdf": "https://rui-fang.github.io/files/CV.pdf"
    },
    "tagline": "Efficient Transformer inference, low-precision quantization, multi-task model compression, and trustworthy AI systems.",
    "bioParagraphs": [
      "I’m a Ph.D. candidate in the NetDB Lab at National Taiwan University, advised by Prof. Ming-Syan Chen. I earned my B.S. and M.S. degrees at National Taipei University of Technology.",
      "I study efficient inference and model compression for language and vision models. My work on quantization asks how much precision a model needs at each step of inference. I study how activation distributions change as computation proceeds and how errors introduced early can affect later predictions.",
      "I design quantization methods and build CUDA and Triton kernels to measure their impact on throughput and memory use. I also work on KV cache management, multi-task pruning, and machine unlearning."
    ]
  },
  "news": [
    {
      "date": "2026.12",
      "tag": "ICLR 2027",
      "text": "LoopQ: Quantization for Looped Language Models accepted to ICLR 2027."
    },
    {
      "date": "2026.12",
      "tag": "NeurIPS",
      "text": "Amortized-Precision Quantization for Early-Exit Vision Transformers (MAQEE) published at NeurIPS 2026."
    },
    {
      "date": "2026.09",
      "tag": "ECML PKDD",
      "text": "Mask as Memory: Streaming Multi-task Pruning for Vision Transformers published at ECML PKDD 2026."
    },
    {
      "date": "2026.08",
      "tag": "ISSRE",
      "text": "HSMLog accepted to ISSRE 2026 Industry Track for SLM-assisted HSM log anomaly detection."
    },
    {
      "date": "2026.04",
      "tag": "AAAI",
      "text": "LoGIC published in AAAI 2026 (co-first author) on multi-LoRA guided multi-task ViT pruning."
    },
    {
      "date": "2025.12",
      "tag": "EMNLP",
      "text": "KV Admission (WG-KV) accepted to EMNLP 2026 with open-source implementation released."
    }
  ],
  "pillars": [
    {
      "id": "inference",
      "code": "01",
      "shortTitle": "Inference & Quantization",
      "title": "Efficient Transformer Inference & Quantization",
      "summary": "Reducing compute, precision, and KV memory across looped, adaptive-depth, and long-context Transformers via low-bit quantization, early exiting, and learned KV admission.",
      "keywords": [
        "Looped LLM Quantization",
        "Early Exiting",
        "KV Admission",
        "Mixed Precision"
      ]
    },
    {
      "id": "multitask",
      "code": "02",
      "shortTitle": "Multi-Task Pruning & Unlearning",
      "title": "Multi-Task Pruning, Adaptation & Unlearning",
      "summary": "Managing cross-task parameter sharing, structured sparsity, streaming task arrival, distribution shifts, and interference-aware unlearning in shared backbones.",
      "keywords": [
        "Multi-LoRA Pruning",
        "Streaming Sparsity",
        "Unlearning",
        "Distribution Alignment"
      ]
    },
    {
      "id": "systems",
      "code": "03",
      "shortTitle": "Trustworthy & HW Systems",
      "title": "Trustworthy & Hardware-Aware AI Systems",
      "summary": "Bridging algorithms with real deployment constraints across TEE-protected edge LLMs, hardware security module logs, HLS systolic arrays, and interpretable clinical AI.",
      "keywords": [
        "On-Device TEE",
        "HSM Security Logs",
        "Systolic Arrays",
        "Interpretable Medical AI"
      ]
    }
  ],
  "publications": [
    {
      "id": "2026-loopq",
      "title": "LoopQ: Quantization for Looped Language Models",
      "shortName": "LoopQ",
      "authors": "<b>Rui Fang</b>, Hsi-Wen Chen, Chia-Ming Cheng, and Ming-Syan Chen",
      "equalContribution": false,
      "venue": "International Conference on Learning Representations (ICLR 2027)",
      "venueShort": "ICLR 2027 · Accepted",
      "year": 2027,
      "date": "2027-01-01",
      "category": "conferences",
      "status": "accepted",
      "selected": 1,
      "pillar": "inference",
      "tags": [
        "Quantization",
        "Looped LLMs",
        "W4A4"
      ],
      "tldr": "Preserves a shared quantized backbone while resolving cross-loop activation drift, transition spikes, and error accumulation via loop-aware scaling, selective transformation, cross-loop transition adapters, and trajectory-aware calibration.",
      "paperUrl": "https://arxiv.org/abs/2605.16343",
      "codeUrl": "",
      "citation": "Rui Fang, Hsi-Wen Chen, Chia-Ming Cheng, and Ming-Syan Chen. (2027). \"LoopQ: Quantization for Looped Language Models.\" International Conference on Learning Representations (ICLR 2027, accepted).",
      "bibtex": "@inproceedings{fang2027loopq,\n  title={{LoopQ}: Quantization for Looped Language Models},\n  author={Fang, Rui and Chen, Hsi-Wen and Cheng, Chia-Ming and Chen, Ming-Syan},\n  booktitle={International Conference on Learning Representations (ICLR)},\n  year={2027}\n}",
      "figureImg": "./figures/loopq.png",
      "figureCaption": "Figure 1 (LoopQ) — Accuracy–storage comparison and cross-loop relative L2 error (left); loop-aware scaling, selective (≤5%) transformations, cross-loop transition adapters, and trajectory-aware calibration (right).",
      "overview": [
        "Looped language models increase effective depth by repeatedly applying shared Transformer blocks. This reuse saves parameters but makes post-training quantization sensitive to how computation evolves across loops. The same block encounters different hidden-state distributions, quantized states are passed across loop boundaries, and errors introduced early can accumulate during later iterations. LOOPQ studies these three sources of degradation and develops a quantization framework around them.",
        "The method retains a shared quantized backbone. Loop-aware activation scaling accommodates changes in activation magnitude, while a sharing-sensitivity score identifies a small subset of transformation groups (<5%) that benefit from loop-specific treatment. Lightweight cross-loop transition adapters correct hidden states at loop boundaries. Trajectory-aware calibration then coordinates these components by matching full-precision boundary states and final output distributions, addressing error propagation over the complete recurrent computation.",
        "With 4-bit weights and 4-bit activations, LOOPQ achieves a 67.8% average relative improvement in five-task mean accuracy across four backbones compared with the strongest static quantization baseline, while perplexity experiments across eight backbone-dataset pairs further verify language-modeling quality under shared-parameter recurrent inference."
      ]
    },
    {
      "id": "2026-amortized-precision-quantization",
      "title": "Amortized-Precision Quantization for Early-Exit Vision Transformers",
      "shortName": "MAQEE",
      "authors": "<b>Rui Fang</b>, Hsi-Wen Chen, and Ming-Syan Chen",
      "equalContribution": false,
      "venue": "Advances in Neural Information Processing Systems (NeurIPS 2026)",
      "venueShort": "NeurIPS 2026",
      "year": 2026,
      "date": "2026-12-01",
      "category": "conferences",
      "status": "published",
      "selected": 2,
      "pillar": "inference",
      "tags": [
        "Quantization",
        "Early Exiting",
        "ViT"
      ],
      "tldr": "Models coupled quantization-exit risks (PGR, BSR, SQNR⁻¹, QID) and solves Amortized-Precision Quantization via bi-level threshold/bit-width optimization with self-distillation recovery.",
      "paperUrl": "https://arxiv.org/abs/2605.07317",
      "codeUrl": "https://github.com/Rui-Fang/MAQEE",
      "citation": "Rui Fang, Hsi-Wen Chen, and Ming-Syan Chen. (2026). \"Amortized-Precision Quantization for Early-Exit Vision Transformers.\" Advances in Neural Information Processing Systems (NeurIPS 2026).",
      "bibtex": "@inproceedings{fang2026amortized,\n  title={Amortized-Precision Quantization for Early-Exit Vision Transformers},\n  author={Fang, Rui and Chen, Hsi-Wen and Chen, Ming-Syan},\n  booktitle={Advances in Neural Information Processing Systems (NeurIPS)},\n  year={2026}\n}",
      "figureImg": "/assets/home/figures/maqee.png",
      "figureCaption": "Figure 1 (MAQEE) — Quantization-induced exit instability (left), coupled risk modeling (middle), and bi-level optimization for Amortized-Precision Quantization with self-distillation recovery (right).",
      "overview": [
        "Early-exit Vision Transformers save computation by allowing an input to stop before the final layer. Quantization can further reduce arithmetic cost, but the two mechanisms interact: quantization noise perturbs intermediate confidence scores, causing premature or delayed exits, while different layers experience unequal stochastic exposure. A precision assignment optimized for full-depth inference is therefore poorly matched to an early-exit model.",
        "Amortized-Precision Quantization (APQ) models early-exit and quantization risks (PGR, BSR, inverse SQNR, and QID) and accounts for unequal layer utilization through stochastic layer exposure. The MAQEE framework uses bi-level optimization to jointly optimize exit thresholds in the outer loop and layer-wise bit-width allocation in the inner loop, paired with self-distillation recovery to restore intermediate classifier accuracy.",
        "Experiments cover image classification, object detection, and semantic segmentation, reducing bit operations by up to 95% while maintaining task accuracy. These results show why depth and precision should be jointly optimized according to both arithmetic sensitivity and stochastic layer exposure."
      ]
    },
    {
      "id": "2025-kv-admission",
      "title": "KV Admission: Learning What to Write for Efficient Long-Context Inference",
      "shortName": "WG-KV",
      "authors": "Yen-Chieh Huang, Pi-Cheng Hsiu, <b>Rui Fang</b>, and Ming-Syan Chen",
      "equalContribution": false,
      "venue": "EMNLP 2026",
      "venueShort": "EMNLP 2026",
      "year": 2026,
      "date": "2026-11-01",
      "category": "conferences",
      "status": "accepted",
      "selected": 3,
      "pillar": "inference",
      "tags": [
        "KV Cache",
        "Long-Context",
        "LLM Inference"
      ],
      "tldr": "Formalizes pre-write KV Admission alongside Selection and Eviction via Write-Gated KV (WG-KV), combining a Write-Gate MLP, vertical-slash prefill, and paged dual-cache decoding.",
      "paperUrl": "https://arxiv.org/abs/2512.17452",
      "codeUrl": "https://github.com/EMCLab-Sinica/WG-KV",
      "citation": "Yen-Chieh Huang, Pi-Cheng Hsiu, Rui Fang, and Ming-Syan Chen. (2026). \"KV Admission: Learning What to Write for Efficient Long-Context Inference.\" EMNLP 2026 (accepted).",
      "bibtex": "@inproceedings{huang2026kvadmission,\n  title={KV Admission: Learning What to Write for Efficient Long-Context Inference},\n  author={Huang, Yen-Chieh and Hsiu, Pi-Cheng and Fang, Rui and Chen, Ming-Syan},\n  booktitle={Proceedings of the Conference on Empirical Methods in Natural Language Processing (EMNLP)},\n  year={2026}\n}",
      "figureImg": "/assets/home/figures/wgkv.png",
      "figureCaption": "Figure 1 (WG-KV) — Unified causal framework comparing pre-write KV Admission (ours), read-time KV Selection, and post-write KV Eviction.",
      "overview": [
        "Long-context language-model inference is bottlenecked by quadratic attention complexity and linear KV-cache growth. Prior work relies on read-time Selection or post-write Eviction, overlooking indiscriminate token admission. This paper formalizes KV management as three causal primitives—KV Admission (pre-write), Selection (read-time), and Eviction (post-write).",
        "Write-Gated KV (WG-KV) inserts a lightweight Write-Gate MLP operating on normalized pre-RoPE and post-RoPE keys to predict token utility g before cache entry. During prefill, it constructs a vertical-slash sparse attention mask; during decoding, it routes KV states through a sliding Local KV cache and lazily promotes high-utility tokens (g ≥ τ) into a paged Global KV cache.",
        "Evaluated across Llama-3.1-8B and Qwen3-4B on 14 HELMET long-context tasks, WG-KV reduces memory usage by 36–69% and delivers 2.56–4.17× prefill and 1.59–2.63× decode speedups while preserving near-lossless accuracy."
      ]
    },
    {
      "id": "2026-logic",
      "title": "LoGIC: Multi-LoRA Guided Importance Consensus for Multi-Task Pruning in Vision Transformers",
      "shortName": "LoGIC",
      "authors": "Yu-Hong Chou<sup>*</sup>, <b>Rui Fang</b><sup>*</sup>, Hsi-Wen Chen, and Ming-Syan Chen",
      "equalContribution": true,
      "venue": "Proceedings of the AAAI Conference on Artificial Intelligence 40(25), 20588–20596",
      "venueShort": "AAAI 2026",
      "year": 2026,
      "date": "2026-04-01",
      "category": "conferences",
      "status": "published",
      "selected": 4,
      "pillar": "multitask",
      "tags": [
        "Pruning",
        "Multi-Task",
        "LoRA",
        "ViT"
      ],
      "tldr": "Unifies task-consistent Multi-LoRA pruning with task-adaptive gating and cross-task consensus backbone pruning using gradient, routing, and adaptation-magnitude signals.",
      "paperUrl": "https://doi.org/10.1609/aaai.v40i25.39195",
      "codeUrl": "https://github.com/AnderStudio/LoGIC",
      "citation": "Yu-Hong Chou*, Rui Fang*, Hsi-Wen Chen, and Ming-Syan Chen. (2026). \"LoGIC: Multi-LoRA Guided Importance Consensus for Multi-Task Pruning in Vision Transformers.\" Proceedings of the AAAI Conference on Artificial Intelligence, 40(25), 20588-20596.",
      "bibtex": "@inproceedings{chou2026logic,\n  title={LoGIC: Multi-LoRA Guided Importance Consensus for Multi-Task Pruning in Vision Transformers},\n  author={Chou, Yu-Hong and Fang, Rui and Chen, Hsi-Wen and Chen, Ming-Syan},\n  booktitle={Proceedings of the AAAI Conference on Artificial Intelligence},\n  volume={40},\n  number={25},\n  pages={20588--20596},\n  year={2026}\n}",
      "figureImg": "/assets/home/figures/logic.png",
      "figureCaption": "Figure 1 (LoGIC) — Overall two-phase architecture: task-consistent pruning with Multi-LoRA gating (left) and cross-task consensus backbone pruning (right).",
      "overview": [
        "A shared Vision Transformer can support several tasks through low-rank adapters, but pruning the backbone using a single task's importance scores removes weights vital to other tasks due to structural and task dependencies. LoGIC addresses these coupled decisions in a unified two-phase multi-LoRA pruning framework.",
        "In Phase 1, LoGIC applies progressive structured pruning with task-consistent masks across shared and task-specific LoRA branches, guided by a differentiable task-adaptive gate. In Phase 2, it prunes the frozen ViT backbone via a Cross-Task Importance Consensus score combining LoRA-guided gradient sensitivity, routing-based task usage patterns, and LoRA adaptation magnitude.",
        "Across five vision benchmarks on ViT-L and Swin-L, LoGIC achieves up to 50% structured sparsity while maintaining competitive multi-task accuracy, preserving both universal shared features and task-specialized pathways."
      ]
    },
    {
      "id": "2026-mask-as-memory",
      "title": "Mask as Memory: Streaming Multi-task Pruning for Vision Transformers",
      "shortName": "PruneStream",
      "authors": "Ying-Hua Huang, <b>Rui Fang</b>, Hsi-Wen Chen, and Ming-Syan Chen",
      "equalContribution": false,
      "venue": "ECML PKDD 2026, Research Track, 391–409",
      "venueShort": "ECML PKDD 2026",
      "year": 2026,
      "date": "2026-09-06",
      "category": "conferences",
      "status": "published",
      "selected": null,
      "pillar": "multitask",
      "tags": [
        "Streaming Pruning",
        "Multi-Task",
        "ViT"
      ],
      "tldr": "Treats the pruning mask as structural memory via depth-guided LoRA decomposition and stability-plasticity mask refinement across sequential vision tasks.",
      "paperUrl": "https://doi.org/10.1007/978-3-032-37667-1_23",
      "codeUrl": "",
      "citation": "Ying-Hua Huang, Rui Fang, Hsi-Wen Chen, and Ming-Syan Chen. (2026). \"Mask as Memory: Streaming Multi-task Pruning for Vision Transformers.\" ECML PKDD 2026, Research Track, 391–409.",
      "bibtex": "@inproceedings{huang2026mask,\n  title={Mask as Memory: Streaming Multi-task Pruning for Vision Transformers},\n  author={Huang, Ying-Hua and Fang, Rui and Chen, Hsi-Wen and Chen, Ming-Syan},\n  booktitle={ECML PKDD},\n  pages={391--409},\n  year={2026}\n}",
      "figureImg": null,
      "overview": [
        "A pruned Vision Transformer may need to learn new task objectives over time, such as moving from classification to detection or segmentation. A structure chosen for an earlier task can remove pathways needed by a later one, while adapting too freely can damage previously learned capabilities. This paper formulates streaming multi-task pruning and analyzes both catastrophic forgetting and difficulty learning new tasks under static pruning decisions.",
        "PruneStream treats the pruning mask as structural memory. Depth-guided adaptive LoRA decomposition separates shared and task-specific adaptations, and shared-specific importance evaluation uses these adapters to assess backbone parameters. Stability-plasticity mask refinement then combines cross-task importance with task heterogeneity to update the sparse structure while protecting previously retained parameters.",
        "Experiments cover five heterogeneous vision tasks against six baselines, maintaining performance comparable to fully fine-tuned dense models using 50% of the parameters while framing the pruning mask as persistent structural memory."
      ]
    },
    {
      "id": "2026-hsmlog",
      "title": "HSMLog: Small Language Model-Assisted Hardware Security Module Log Anomaly Detection with Behavioral Analysis",
      "shortName": "HSMLog",
      "authors": "Chia-Hsuan Wu, Dar-Hsin Dustin Wu, <b>Rui Fang</b>, Yi-Ting Lee, Chia-Chih Lin, and Ming-Syan Chen",
      "equalContribution": false,
      "venue": "ISSRE 2026, Industry Track",
      "venueShort": "ISSRE 2026",
      "year": 2026,
      "date": "2026-08-30",
      "category": "conferences",
      "status": "accepted",
      "selected": null,
      "pillar": "systems",
      "tags": [
        "SLM",
        "Security Logs",
        "Anomaly Detection"
      ],
      "tldr": "Pairs small language models with retrieval-grounded historical policy review for contextual HSM security log analysis.",
      "paperUrl": "https://arxiv.org/abs/2608.29773",
      "codeUrl": "",
      "citation": "Chia-Hsuan Wu, Dar-Hsin Dustin Wu, Rui Fang, Yi-Ting Lee, Chia-Chih Lin, and Ming-Syan Chen. (2026). \"HSMLog: Small Language Model-Assisted Hardware Security Module Log Anomaly Detection with Behavioral Analysis.\" ISSRE 2026, Industry Track (accepted).",
      "bibtex": "@inproceedings{wu2026hsmlog,\n  title={HSMLog: Small Language Model-Assisted Hardware Security Module Log Anomaly Detection with Behavioral Analysis},\n  author={Wu, Chia-Hsuan and Wu, Dar-Hsin Dustin and Fang, Rui and Lee, Yi-Ting and Lin, Chia-Chih and Chen, Ming-Syan},\n  booktitle={IEEE International Symposium on Software Reliability Engineering (ISSRE)},\n  year={2026}\n}",
      "figureImg": null,
      "overview": [
        "Hardware security module logs record operations whose security meaning depends on their context: key histories, object states, sessions, and timing can distinguish a legitimate sequence from a suspicious one. Detecting anomalies from isolated log entries can miss these relationships. HSMLog uses a small language model to analyze behavior across structured log windows and relate candidate anomalies to operational policies.",
        "The system has two stages. First, a policy-guided analysis of each window proposes suspicious events. A second review stage brings together retrieved policies, related logs, and historical records associated with suspicious keys to assess candidates conservatively and assemble incidents. Historical evidence is restricted to information available before the alert window, so the assessment does not benefit from future records.",
        "Evaluation uses real industrial background logs augmented with anomaly scenarios developed with industry partners. In this setting, HSMLog reports 98.97% precision, 96.00% recall, and a 97.46% F1 score, with 98.66% event coverage."
      ]
    },
    {
      "id": "2026-interference-aware-multi-task-unlearning",
      "title": "Interference-Aware Multi-Task Unlearning",
      "shortName": "IAMU",
      "authors": "Ying-Hua Huang, <b>Rui Fang</b>, Hsi-Wen Chen, and Ming-Syan Chen",
      "equalContribution": false,
      "venue": "arXiv preprint arXiv:2605.19042",
      "venueShort": "arXiv 2026",
      "year": 2026,
      "date": "2026-05-01",
      "category": "preprints",
      "status": "preprint",
      "selected": null,
      "pillar": "multitask",
      "tags": [
        "Unlearning",
        "Multi-Task",
        "Gradient Projection"
      ],
      "tldr": "Combines task-aware gradient projection and instance-level orthogonalization for full- and partial-task unlearning in shared models.",
      "paperUrl": "https://arxiv.org/abs/2605.19042",
      "codeUrl": "",
      "citation": "Ying-Hua Huang, Rui Fang, Hsi-Wen Chen, and Ming-Syan Chen. (2026). \"Interference-Aware Multi-Task Unlearning.\" arXiv preprint arXiv:2605.19042.",
      "bibtex": "@article{huang2026interference,\n  title={Interference-Aware Multi-Task Unlearning},\n  author={Huang, Ying-Hua and Fang, Rui and Chen, Hsi-Wen and Chen, Ming-Syan},\n  journal={arXiv preprint arXiv:2605.19042},\n  year={2026}\n}",
      "figureImg": null,
      "overview": [
        "Unlearning in a multi-task model is complicated by parameter sharing. Removing information associated with one task can also change predictions for other tasks or unrelated training instances. The paper distinguishes full-task unlearning, which removes an instance's influence across all tasks, from partial-task unlearning, which removes selected task supervision while retaining other information associated with that instance.",
        "The proposed framework addresses interference at two levels. Task-aware gradient projection constrains updates to task-specific subspaces, reducing unwanted changes to other task objectives. Instance-level gradient orthogonalization further limits conflicts between the examples being forgotten and those that should be retained.",
        "Experiments span two vision benchmarks and five tasks, reporting 30.3% and 52.9% reductions in Unlearning Impact Score (UIS) relative to the strongest baseline on full-task and partial-task unlearning requests."
      ]
    },
    {
      "id": "2026-dual-alignment",
      "title": "Dual Alignment Framework for Few-shot Learning with Inter-Set and Intra-Set Shifts",
      "shortName": "DUAL",
      "authors": "Siyang Jiang, <b>Rui Fang</b>, Hsi-Wen Chen, Wei Ding, Guoliang Xing, and Ming-Syan Chen",
      "equalContribution": false,
      "venue": "Advances in Neural Information Processing Systems 38, 64804–64830",
      "venueShort": "NeurIPS (Vol. 38)",
      "year": 2026,
      "date": "2026-01-01",
      "category": "conferences",
      "status": "published",
      "selected": null,
      "pillar": "multitask",
      "tags": [
        "Few-Shot Learning",
        "Optimal Transport",
        "Distribution Shift"
      ],
      "tldr": "Pairs adversarial representation repair with two-stage optimal transport to handle simultaneous inter-set and intra-set shifts.",
      "paperUrl": "https://openreview.net/forum?id=qMWD6qYHdk",
      "codeUrl": "https://github.com/siyang-jiang/DUAL",
      "citation": "Siyang Jiang, Rui Fang, Hsi-Wen Chen, Wei Ding, Guoliang Xing, and Ming-Syan Chen. (2026). \"Dual Alignment Framework for Few-shot Learning with Inter-Set and Intra-Set Shifts.\" Advances in Neural Information Processing Systems, 38, 64804-64830.",
      "bibtex": "@inproceedings{jiang2026dual,\n  title={Dual Alignment Framework for Few-shot Learning with Inter-Set and Intra-Set Shifts},\n  author={Jiang, Siyang and Fang, Rui and Chen, Hsi-Wen and Ding, Wei and Xing, Guoliang and Chen, Ming-Syan},\n  booktitle={Advances in Neural Information Processing Systems},\n  volume={38},\n  pages={64804--64830},\n  year={2026}\n}",
      "figureImg": null,
      "overview": [
        "Few-shot learning usually assumes that a small labeled support set provides a reliable reference for classifying query examples. In practice, distribution shifts can occur between the support and query sets and within either set. This paper studies their joint effect through a dual-shift query-support setting.",
        "DUAL first repairs feature embeddings using a network trained with perturbed examples and adversarially constructed hard examples. A two-stage optimal-transport procedure with negative-entropy regularization then aligns support instances to reduce within-class dispersion and aligns the query distribution with support anchors.",
        "The paper provides theoretical analysis of the alignment framework and evaluates it on three image datasets against ten baselines when inter-set and intra-set shifts coexist."
      ]
    },
    {
      "id": "2025-seal",
      "title": "SEAL: Secure and Efficient Adaptive Layering for On-Device Language Models with TEE",
      "shortName": "SEAL",
      "authors": "Wen-Tzu Chang, <b>Rui Fang</b>, and Ming-Syan Chen",
      "equalContribution": false,
      "venue": "IEEE 11th International Conference on Edge Computing and Scalable Cloud (EdgeCom), 138–143",
      "venueShort": "IEEE EdgeCom 2025",
      "year": 2025,
      "date": "2025-07-01",
      "category": "conferences",
      "status": "published",
      "selected": null,
      "pillar": "systems",
      "tags": [
        "On-Device LLM",
        "TEE",
        "Edge Security"
      ],
      "tldr": "Selectively partitions confidentiality-critical language model layers into a Trusted Execution Environment under device budgets.",
      "paperUrl": "https://doi.org/10.1109/EdgeCom66327.2025.00030",
      "codeUrl": "",
      "citation": "Wen-Tzu Chang, Rui Fang, and Ming-Syan Chen. (2025). \"SEAL: Secure and Efficient Adaptive Layering for On-Device Language Models with TEE.\" IEEE EdgeCom 2025, 138-143.",
      "bibtex": "@inproceedings{chang2025seal,\n  title={SEAL: Secure and Efficient Adaptive Layering for On-Device Language Models with TEE},\n  author={Chang, Wen-Tzu and Fang, Rui and Chen, Ming-Syan},\n  booktitle={IEEE International Conference on Edge Computing and Scalable Cloud (EdgeCom)},\n  pages={138--143},\n  year={2025}\n}",
      "figureImg": null,
      "overview": [
        "Deploying a small language model on an edge device raises a practical tension between model protection and inference cost. Running in the rich execution environment leaves model parameters exposed to theft, while placing the entire model inside a trusted execution environment imposes heavy latency and memory overhead.",
        "Confidential Layer Analysis evaluates the confidentiality importance of individual layers. A Layer Importance-Guided Adaptive Partition algorithm selects sensitive layers whose protection fits available device resources, running them inside the TEE while executing remaining computation in the REE.",
        "The evaluation characterizes reconstruction-based model theft alongside latency, memory use, and energy consumption, yielding a quantitative security-efficiency partitioning strategy adaptable to edge budgets."
      ]
    },
    {
      "id": "2024-bilee",
      "title": "BiLEE: Bi-Level Early Exiting for Generative Document Retrieval",
      "shortName": "BiLEE",
      "authors": "<b>Rui Fang</b>, Chin-Yuan Yeh, Hsi-Wen Chen, and Ming-Syan Chen",
      "equalContribution": false,
      "venue": "ECAI 2024: 27th European Conference on Artificial Intelligence, 4035–4042",
      "venueShort": "ECAI 2024",
      "year": 2024,
      "date": "2024-10-01",
      "category": "conferences",
      "status": "published",
      "selected": null,
      "pillar": "inference",
      "tags": [
        "Early Exiting",
        "Generative Retrieval",
        "Beam Search"
      ],
      "tldr": "Unifies Layer-Level Early Exiting (LLEE) via calibrated adaptors and Token-Level Early Exiting (TLEE) to prune low-confidence beam candidates in generative document retrieval.",
      "paperUrl": "https://doi.org/10.3233/FAIA240971",
      "codeUrl": "https://github.com/Rui-Fang/BiLEE",
      "citation": "Rui Fang, Chin-Yuan Yeh, Hsi-Wen Chen, and Ming-Syan Chen. (2024). \"BiLEE: Bi-Level Early Exiting for Generative Document Retrieval.\" ECAI 2024, 4035-4042.",
      "bibtex": "@inproceedings{fang2024bilee,\n  title={BiLEE: Bi-Level Early Exiting for Generative Document Retrieval},\n  author={Fang, Rui and Yeh, Chin-Yuan and Chen, Hsi-Wen and Chen, Ming-Syan},\n  booktitle={ECAI 2024: 27th European Conference on Artificial Intelligence},\n  pages={4035--4042},\n  year={2024}\n}",
      "figureImg": "/assets/home/figures/bilee.png",
      "figureCaption": "Figure 1 (BiLEE) — Comparison of (a) conventional GDR inference, (b) Layer-Level Early Exiting (LLEE), and (c) Token-Level Early Exiting (TLEE).",
      "overview": [
        "Generative document retrieval identifies relevant documents by autoregressively generating hierarchical document identifier (docid) tokens with beam search. Applying a uniform early-exit rule overlooks both position-dependent token difficulty and wasted compute on low-confidence beam hypotheses.",
        "BiLEE introduces bi-level early exiting: Layer-Level Early Exiting (LLEE) uses frozen-backbone adaptors with Learn-Then-Test token-wise calibrated thresholds (λ_l) to exit confident tokens early, while Token-Level Early Exiting (TLEE) terminates low-confidence beam hypotheses (c < λ_t) after final embedding evaluation.",
        "Evaluated on NQ320k and TriviaQA, BiLEE achieves up to 2.53× throughput speedup and 12.59× FLOPs reduction while preserving retrieval recall and MRR."
      ]
    },
    {
      "id": "2022-dual-triangular-qr",
      "title": "Dual-Triangular QR Decomposition with Global Acceleration and Partially Q-Rotation Skipping",
      "shortName": "DT-QR",
      "authors": "<b>Rui Fang</b>, Siyang Jiang, Hsi-Wen Chen, Wei Ding, and Ming-Syan Chen",
      "equalContribution": false,
      "venue": "International Conference on Field-Programmable Technology (ICFPT), 1–4",
      "venueShort": "ICFPT 2022",
      "year": 2022,
      "date": "2022-12-01",
      "category": "conferences",
      "status": "published",
      "selected": null,
      "pillar": "systems",
      "tags": [
        "Hardware Acceleration",
        "Systolic Array",
        "QR Decomposition"
      ],
      "tldr": "Exploits structural sparsity in both Q and R factors to skip redundant rotations on pipelined 1D/2D HLS systolic arrays.",
      "paperUrl": "https://doi.org/10.1109/ICFPT56656.2022.9974402",
      "codeUrl": "https://github.com/Rui-Fang/DTQR-HLS",
      "citation": "Rui Fang, Siyang Jiang, Hsi-Wen Chen, Wei Ding, and Ming-Syan Chen. (2022). \"Dual-Triangular QR Decomposition with Global Acceleration and Partially Q-Rotation Skipping.\" ICFPT 2022, 1-4.",
      "bibtex": "@inproceedings{fang2022dual,\n  title={Dual-Triangular QR Decomposition with Global Acceleration and Partially Q-Rotation Skipping},\n  author={Fang, Rui and Jiang, Siyang and Chen, Hsi-Wen and Ding, Wei and Chen, Ming-Syan},\n  booktitle={International Conference on Field-Programmable Technology (ICFPT)},\n  pages={1--4},\n  year={2022}\n}",
      "figureImg": null,
      "overview": [
        "Tall-and-skinny QR decomposition combines triangular factors through dual-triangular QR decomposition. General routines still perform unnecessary rotations and intermediate updates despite the strong triangular structure.",
        "The framework combines Global Acceleration Schemes (parallel diagonal computation and pipelining) with Partially Q-Rotation Skipping that exploits emerging sparsity in Q alongside R.",
        "Implemented on 1D and 2D systolic arrays via high-level synthesis, the hardware evaluation demonstrates lower latency and resource usage through joint algorithmic-architectural simplification."
      ]
    },
    {
      "id": "2022-3d-ecg",
      "title": "A visually interpretable detection method combines 3-D ECG with a multi-VGG neural network for myocardial infarction identification",
      "shortName": "3D-ECG",
      "authors": "<b>Rui Fang</b>, Chih-Cheng Lu, Cheng-Ta Chuang, and Wen-Han Chang",
      "equalContribution": false,
      "venue": "Computer Methods and Programs in Biomedicine 219, 106762",
      "venueShort": "CMPB 2022",
      "year": 2022,
      "date": "2022-06-01",
      "category": "manuscripts",
      "status": "published",
      "selected": null,
      "pillar": "systems",
      "tags": [
        "Interpretable AI",
        "Medical Imaging",
        "3D ECG"
      ],
      "tldr": "Transforms 12-lead ECG into top-view 3-D heartbeat images analyzed by a multi-VGG network with Grad-CAM++ attribution.",
      "paperUrl": "https://doi.org/10.1016/j.cmpb.2022.106762",
      "codeUrl": "",
      "citation": "Rui Fang, Chih-Cheng Lu, Cheng-Ta Chuang, and Wen-Han Chang. (2022). \"A visually interpretable detection method combines 3-D ECG with a multi-VGG neural network for myocardial infarction identification.\" Computer Methods and Programs in Biomedicine, 219, 106762.",
      "bibtex": "@article{fang2022visually,\n  title={A visually interpretable detection method combines 3-D ECG with a multi-VGG neural network for myocardial infarction identification},\n  author={Fang, Rui and Lu, Chih-Cheng and Chuang, Cheng-Ta and Chang, Wen-Han},\n  journal={Computer Methods and Programs in Biomedicine},\n  volume={219},\n  pages={106762},\n  year={2022}\n}",
      "figureImg": null,
      "overview": [
        "Identifying myocardial infarction from a 12-lead electrocardiogram requires recognizing waveform changes and cross-lead relationships while offering clinicians verifiable visual evidence.",
        "The method converts minimally denoised ECG signals into top-view 3-D ECG representations analyzed by a multi-VGG architecture over the QRS complex, ST region, and complete beat, paired with Grad-CAM++ attribution mapped back to ECG leads.",
        "Experiments report inter-patient classification accuracies of 95.65% on PTB and 97.23% on PTB-XL while aligning highlighted visual regions with clinical ECG indicators."
      ]
    }
  ],
  "cv": {
    "pdfUpdated": "2026-12-17",
    "education": [
      {
        "school": "National Taiwan University",
        "unit": "Graduate Institute of Communication Engineering",
        "detail": "Ph.D. Candidate, NetDB Lab (Network Database Laboratory) · Advisor: Prof. Ming-Syan Chen",
        "period": "2021 – Present"
      },
      {
        "school": "National Taipei University of Technology",
        "unit": "Graduate Institute of Manufacturing Technology",
        "detail": "M.S., Advanced Microsystems and Device Laboratory · Advisor: Prof. Chih-Cheng Lu",
        "period": "2018 – 2021"
      },
      {
        "school": "National Taipei University of Technology",
        "unit": "College of Mechanical and Electrical Engineering",
        "detail": "B.S. in Mechanical Engineering",
        "period": "2014 – 2018"
      }
    ],
    "awards": [
      {
        "year": "2025",
        "title": "National Taiwan University Wen-Tzu Hsiang Memorial Scholarship"
      }
    ],
    "skills": [
      {
        "group": "Deep Learning",
        "items": "Vision Transformers, Large Language Models, Graph Neural Networks, Convolutional Neural Networks"
      },
      {
        "group": "Model Optimization",
        "items": "Network pruning, quantization, early exiting, LoRA, parameter-efficient fine-tuning"
      },
      {
        "group": "Systems & Deployment",
        "items": "On-device inference, trusted execution environments (TEE), CUDA and GPU programming"
      },
      {
        "group": "Programming",
        "items": "Python, C++, CUDA, PyTorch, TensorFlow, JAX"
      }
    ],
    "service": [
      "Conference Reviewer: CVPR, ICML, IJCAI, ECAI, ECCV, ICLR, NeurIPS"
    ]
  }
};
