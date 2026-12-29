export const portfolio = {
  person: {
    name: "Pham Van Nhat Truong",
    shortName: "Nhat Truong",
    role: "AI & Machine Learning Engineer",
    tagline:
      "Building production Computer Vision systems, low-latency ONNX/TensorRT & quantized CPU LLM inference, and end-to-end MLOps pipelines.",
    about:
      "Computer Science graduate specializing in applied AI and Machine Learning engineering. Hands-on experience shipping Computer Vision systems (object detection, multi-object tracking, 3D LiDAR perception), optimizing low-latency inference (ONNX, TensorRT, quantized CPU LLMs), and delivering reliable MLOps pipelines with FastAPI, Docker, MLflow, and CI/CD.",
    location: "Hanoi & Da Nang, Vietnam",
    availability: "Open to AI / ML Engineer opportunities",
    phone: "(+84) 0812054128",
    email: "truongphamnhat2004@gmail.com",
    github: "https://github.com/phamvannhattruong",
    linkedin: "https://linkedin.com/in/truongphamnhat",
  },

  nav: [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
  ],

  skills: [
    {
      category: "Languages",
      items: ["Python", "C++", "Java", "SQL", "Shell Scripting"],
    },
    {
      category: "Frameworks & Libraries",
      items: [
        "PyTorch",
        "Hugging Face",
        "YOLO",
        "Scikit-learn",
        "XGBoost",
        "OpenCV",
        "Pandera",
        "Optuna",
      ],
    },
    {
      category: "Applied AI",
      items: [
        "Vision-Language Models",
        "Agentic Systems",
        "Detection & Tracking",
        "3D LiDAR",
        "ONNX / TensorRT Optimization",
      ],
    },
    {
      category: "Tools & MLOps",
      items: [
        "Linux",
        "Git",
        "Docker",
        "MLflow",
        "DVC",
        "FastAPI",
        "Prometheus",
        "GitHub Actions",
        "CVAT",
        "Roboflow",
      ],
    },
  ],

  experience: [
    {
      role: "3D Perception Data Intern (Level 2, Cohort IV)",
      company: "VinUniversity / VinGroup AI Talent Training Program",
      location: "Hanoi, Vietnam",
      period: "Sep. 2026 – Present",
      bullets: [
        "Refined pre-annotated 3D bounding boxes in dense LiDAR point clouds, correcting ground-plane alignment and heading (yaw) according to autonomous driving annotation guidelines.",
        "Adapted Python and Tampermonkey scripts to verify consistent box length, width, and height across sequential frames.",
        "Audited spatial annotations used as ground truth for autonomous vehicle detection and tracking benchmarks.",
      ],
    },
    {
      role: "AI Engineer Intern",
      company: "Rikai Technology",
      location: "Da Nang, Vietnam",
      period: "Feb. 2026 – Aug. 2026",
      metrics: [
        { value: "95%", label: "Detection Accuracy" },
        { value: "+15%", label: "Precision Gain" },
      ],
      bullets: [
        "Trained and benchmarked object detectors for product recognition, achieving 95% accuracy and optimizing inference graphs with ONNX and TensorRT.",
        "Addressed class imbalance with a custom Focal and Cross-Entropy loss and Stratified Group K-Fold validation, improving model precision by 15%.",
        "Automated Mosaic, Cutout, and affine augmentation and used progressive unfreezing and cosine annealing during fine-tuning.",
      ],
    },
  ],

  projects: [
    {
      title: "Visual Vocabulary Agent",
      role: "AI Engineer · Personal Project",
      period: "Jun. 2026 – Present",
      image: "/images/projects/visual-vocab-agent-dashboard.png",
      imageAlt: "VVA Studio web dashboard showing visual vocabulary detection, IPA acoustic lab, and AI tutor",
      imageFit: "cover" as const,
      metrics: [
        { value: "32 ms", label: "p50 CPU Latency (YOLO11n)" },
        { value: "-45%", label: "Warm Decode Latency" },
        { value: "108", label: "Automated Unit Tests" },
      ],
      description:
        "4-agent CPU-first multimodal learning system (Detect, Teacher, Voice, Chat) combining real-time object detection, audio-visual IPA pronunciation assessment, and quantized local LLM inference.",
      bullets: [
        "Hybrid YOLO11n ONNX (32 ms p50 / 42 ms p95 on CPU) + Gemini Flash detector with a Pydantic-validated tool-calling loop (capped at 2 calls / 12 s timeout).",
        "Audio-Visual IPA assessment across 38/44 phonemes fusing MediaPipe (40 lip landmarks, 3D head-pose guard, Procrustes/DTW) with OpenPronounce INT8 ONNX & CMUdict; pooled FaceLandmarker + SHA-256 cache cut warm decode latency by 45% (101 ms → 56 ms).",
        "Deployed quantized Qwen2.5-1.5B Q4_K_M (1.12 GB GGUF) via llama.cpp with Piper TTS fallbacks, orchestrated by a thread-safe ModelManager with lazy loading and LRU eviction.",
        "Implemented SQL-backed long-term learner memory for adaptive lessons and quizzes, verified by 108 automated unit tests.",
      ],
      tags: ["YOLO11n ONNX", "llama.cpp", "Qwen2.5", "MediaPipe", "Gemini Flash", "SQL"],
      github: "https://github.com/phamvannhattruong/Visual-Vocabulary-Agent",
      demo: "",
    },
    {
      title: "Web-Scraped AI Job Attribute Classifier",
      role: "Machine Learning Engineer · Personal Project",
      period: "Sep. 2026 – Nov. 2026",
      image: "/images/projects/ai-job-classifier.png",
      imageAlt: "Tuned XGBoost evaluation confusion matrix from MLflow",
      imageFit: "contain" as const,
      metrics: [
        { value: "+7.5%", label: "Test Macro-F1 (0.681)" },
        { value: "+10.2%", label: "Test Accuracy (73.5%)" },
        { value: "4,610", label: "Live Job Postings Scraped" },
      ],
      description:
        "End-to-end MLOps pipeline scraping, validating, classifying, and monitoring live AI job postings with automated continuous training and drift detection.",
      bullets: [
        "Built a multi-source scraper (Arbeitnow, WeWorkRemotely RSS, Jobicy, Remotive) collecting 4,610 live postings (4,242 cleaned) with Pandera schema validation, DVC versioning, and leak-free label separation.",
        "Benchmarked 4 ML families (XGBoost, HistGradientBoosting, Logistic Regression, LinearSVC) with 5-fold Stratified CV & Optuna in a TF-IDF/LSA pipeline; lifted Test Macro-F1 by +7.5% (0.606 → 0.681) and Accuracy by +10.2% (63.3% → 73.5%), auto-promoting XGBoost v2 (@champion) in MLflow Registry.",
        "Containerized FastAPI, Streamlit, and Prometheus via Docker Compose with ruff, 15 pytest tests, weekly GitHub Actions CT, and Data/NLP Drift monitoring (KS-test, PSI, TVD, OOV).",
      ],
      tags: ["XGBoost", "MLflow", "DVC", "FastAPI", "Docker", "Prometheus", "Optuna"],
      github:
        "https://github.com/phamvannhattruong/Web-Scraped-AI-Job-Product-Attribute-Classifier",
      demo: "",
    },
    {
      title: "Football Player Detection, Tracking & Live Analytics",
      role: "Computer Vision Developer · Personal Project",
      period: "Sep. 2025 – Nov. 2025",
      image: "/images/projects/football-tracking-dashboard.png",
      imageAlt: "Football Player Detection & Tracking BoT-SORT Live web dashboard with real-time stream and player stats",
      imageFit: "cover" as const,
      metrics: [
        { value: "-83%", label: "Player ID Fragmentation" },
        { value: "100%", label: "Ghost Tracks Eliminated" },
        { value: "97%+", label: "Frames Tracking 15+ Players" },
      ],
      description:
        "Real-time multi-object detection, tracking, and match analytics system computing live player distance covered and ball touch counts from broadcast footage.",
      bullets: [
        "Fine-tuned YOLOv8 on custom football footage (player, goalkeeper, referee, ball) with class-agnostic NMS (0.5) and decoupled player/referee trackers to prevent cross-class ID theft.",
        "Reduced player ID fragmentation by 83% (165 → 28 unique IDs) and eliminated 100% of ≤5-frame ghost tracks (54 → 0) on 750-frame 1080p footage—holding 15+ players across 97%+ of frames—via ByteTrack & BoT-SORT with Sparse Optical Flow GMC.",
        "Built a real-time MJPEG streaming web UI (ThreadingHTTPServer, OpenCV) computing live distance covered (m) with camera-motion cancellation and ball touch counts via a foot-proximity cooldown state machine.",
      ],
      tags: ["YOLOv8", "BoT-SORT", "ByteTrack", "OpenCV", "Optical Flow", "Python"],
      github:
        "https://github.com/phamvannhattruong/Detecting-and-tracking-football-player",
      demo: "",
    },
  ],

  education: {
    school: "Duy Tan University",
    degree: "Bachelor of Science in Computer Science (Graduated)",
    location: "Da Nang, Vietnam",
    period: "Sep. 2022 – Jun. 2026",
    honors: [
      "1st Prize – University Scientific Research Award (May 2026) for applied AI research.",
    ],
  },
};
