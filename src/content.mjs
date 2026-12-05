// Facts come from the English and Chinese CVs copied into assets/ on 2026-10-25,
// plus public repositories under github.com/Nechintosh (dailypaper, aohp-video, Notes, searchless_chess).
export const content = {
  en: {
    skip: 'Skip to content',
    name: 'Matteo Jiahao Chen',
    chineseName: '陈佳豪',
    themeToggleLabel: 'Toggle color theme',
    wechatLabel: 'WeChat',
    copiedLabel: 'Copied',

    navAbout: 'ABOUT',
    navCv: 'CV',
    navProjects: 'PROJECTS',
    navNotes: 'NOTES',

    aboutP1: 'Coding agents are becoming more and more powerful. I want to work on expanding their capabilities to fields that are not using them yet, and build tools and infrastructure to make them fast and verifiable.',
    aboutP2: 'I’m a Computer Science master’s student at Tsinghua University, advised by Prof. Yaqin Zhang and Prof. Yuanchun Li, and a research intern at the Institute for AI Industry Research (AIR). Previously, I studied Computer Engineering at Politecnico di Torino.',
    aboutP3: 'Outside of work, I’m into anime (favorite: Mobile Suit Gundam: Iron-Blooded Orphans), nature, rock climbing, and coffee.',
    aboutJobs: 'I am currently looking for roles in AI research or engineering, and I am open to relocate.',

    downloadEn: 'Download PDF (EN)',
    downloadZh: 'Download PDF (中文)',

    secEducation: 'EDUCATION',
    tsinghuaDegree: 'M.Sc. in Computer Science',
    tsinghuaDates: 'Sep 2024 – Jun 2027 (expected)',
    tsinghuaPlace: 'Tsinghua University, Beijing, China',
    tsinghuaDetail: 'GPA 3.8/4.0 · Full scholarship. Advisors: Prof. Yaqin Zhang & Prof. Yuanchun Li.',

    politoDegree: 'B.Eng. in Computer Engineering',
    politoDates: 'Sep 2020 – Jul 2024',
    politoPlace: 'Politecnico di Torino, Turin, Italy',
    politoDetail: 'Final grade 100/110 · Full scholarship.',

    tongjiDegree: 'Exchange in Information Technology',
    tongjiDates: '2021 – 2022',
    tongjiPlace: 'Tongji University, Shanghai, China',

    secExperience: 'EXPERIENCE',
    airRole: 'Research Intern — Institute for AI Industry Research (AIR)',
    airDates: 'Feb 2026 – present',
    airPlace: 'Tsinghua University, Beijing, China',
    airDetail: 'Working on Sparse Semantic Point Cloud (SSPC), a task-adaptive 3D memory for robotic manipulation linking point coordinates, object descriptions, and temporal histories. Built semantic point generation, task-dependent sampling, and training-data curation pipelines (ongoing; evaluation pending).',

    kegRole: 'Researcher — Knowledge Engineering Group (KEG) × Zhipu',
    kegDates: 'Feb 2025 – Feb 2026',
    kegPlace: 'Tsinghua University, Beijing, China',
    kegDetail: 'Collaborated with Zhipu on mathematical reasoning and test-time scaling, including adaptive Lean 4 proof-data pipelines and post-training with SFT, GRPO, and expert iteration.',

    secResearch: 'RESEARCH & PUBLICATIONS',
    momentTitle: 'Can Real-Time Interaction Models Act at the Right Time?',
    momentVenue: 'Benchmark · Under Review',
    momentMeta: 'Introduces MomentAct, a sample- and frame-aligned benchmark of 7 task families and 316 audio, video, and audio-visual instances evaluating millisecond-level time-aware actions across Perception & Detection (PD) and Response & Interaction (RI). Evaluates 22 real-time interactive models (5-run means) against human baselines, exposing a pronounced gap in action correctness and temporal precision.',

    timeTitle: 'TimeColor: Flexible Reference Colorization via Temporal Concatenation',
    timeVenue: 'ICME 2026',
    timeMeta: 'Fourth author · CogVideoX-5B sketch-video colorization using arbitrary-frame, character, and background references. Team result: first-frame FVD 30.74 vs. AniDoc’s 63.44 on Sakuga-42M (lower is better).',

    proofTitle: 'Learning from Proof Feedback for Formal Theorem Proving',
    proofVenue: 'Under Review',
    proofMeta: 'Tsinghua KEG × Zhipu · Adaptive Lean 4 proof-data pipeline post-training Qwen3-8B with SFT, GRPO, and expert iteration. Separate evaluation on DeepSeek-Prover-V2-7B (Pass@12): MiniF2F-Test 73.77% vs. 69.67%; PutnamBench 42 vs. 33 solved.',

    duplexTitle: 'Duplex: Real-Time Multimodal Speech, Text & Video Interaction',
    duplexVenue: 'Ongoing',
    duplexMeta: 'Benchmarked interactive visual understanding, temporal recall, FPS, latency, and streaming performance on a Qwen3.5-based model, and curated video-QA instruction-tuning data.',

    secHonors: 'HONORS & COMPETITIONS',
    honor1: 'IBEC 2023 — 1st place (1 / 107)',
    honor1Year: '2023',
    honorSwerc: 'ICPC / SWERC — 37 / 120',
    honorSwercYear: '2022–2023',
    honor2: 'ITACPC 2022 — 5th place in Italy',
    honor2Year: '2022',
    honorCyber: 'CyberChallenge 2022 (pwnthem0le) — CTFtime global 23 / 38,050',
    honorCyberYear: '2022',
    honor3: 'Tianchi Repeat Buyers Prediction — 7 / 39,037',
    honor3Year: '2024',
    honor4: 'Full Graduate Scholarship, Tsinghua University',
    honor4Year: '2024',
    honor5: 'Full Undergraduate Scholarship, Politecnico di Torino',
    honor5Year: '2020',
    honorMath: 'Italian Mathematical Team Olympiad — Semifinalist',
    honorMathYear: '2019',

    secSkills: 'SKILLS & LANGUAGES',
    skillsLabel: 'Technical:',
    skillsBody: 'Python, C/C++, Linux, PyTorch, Transformers, DeepSpeed, TRL, vERL, vLLM, SGLang, Lean 4, JAX.',
    langsLabel: 'Languages:',
    langsBody: 'Italian (Native), English (IELTS 7.5), Chinese (HSK 5).',

    secProjects: 'SELECTED PROJECTS',
    projChessTitle: 'Chessformer',
    projChessTag: 'JAX · Transformers',
    projChessDesc: 'Search-free chess with Transformers trained on ChessBench data with attention & positional-encoding ablations. Smolgen: 85.30% vs. 80.41% puzzle accuracy; puzzle-estimated Elo 2148 vs. 2018.',

    projFinanceTitle: 'Financial Information Agent',
    projFinanceTag: 'RAG · SQL · Agents',
    projFinanceDesc: 'DeepSeek-R1-Distill-Qwen-32B agent combining document RAG, schema-aware SQL, validation, and error-driven retries. 95.7% vs. 78.5% for simple RAG on a 350-question internal benchmark.',

    projAdsTitle: 'Advertising in LLMs',
    projAdsTag: 'vLLM · LoRA · DPO',
    projAdsDesc: 'Answer-generation and ad-retrieval system using Flask/vLLM, tuned with LoRA + DPO on 641 human-labeled preferences. TRUE factual consistency: 0.735 after tuning vs. 0.731 before (no-ad baseline 0.739 across 10 datasets).',

    secNotes: 'NOTES',
    notesEmpty: 'Nothing here yet.',
  },

  zh: {
    skip: '跳至正文',
    name: 'Matteo Jiahao Chen',
    chineseName: '陈佳豪',
    themeToggleLabel: '切换浅色或深色主题',
    wechatLabel: '微信',
    copiedLabel: '已复制',

    navAbout: '关于',
    navCv: '简历',
    navProjects: '项目',
    navNotes: '笔记',

    aboutP1: '编程智能体正变得越来越强大。我希望将它们的能力拓展到尚未广泛应用的领域，并构建工具与基础设施，让它们更快、更可验证。',
    aboutP2: '我目前是清华大学计算机科学硕士生（导师：张亚勤教授、李元春教授），并在清华大学智能产业研究院（AIR）担任研究实习生。本科毕业于都灵理工大学计算机工程专业。',
    aboutP3: '工作之外，我喜欢动画（最喜欢《机动战士高达：铁血的奥尔芬斯》）、大自然、攀岩和咖啡。',
    aboutJobs: '目前正在寻找人工智能研究或工程方向的工作机会，接受异地或海外工作（open to relocate）。',

    downloadEn: '下载英文简历 (PDF)',
    downloadZh: '下载中文简历 (PDF)',

    secEducation: '教育经历',
    tsinghuaDegree: '计算机科学硕士',
    tsinghuaDates: '2024 年 9 月 – 2027 年 6 月（预计）',
    tsinghuaPlace: '清华大学 · 北京',
    tsinghuaDetail: 'GPA 3.8/4.0 · 全额奖学金。导师：张亚勤、李元春。',

    politoDegree: '计算机工程学士',
    politoDates: '2020 年 9 月 – 2024 年 7 月',
    politoPlace: '都灵理工大学 · 意大利都灵',
    politoDetail: '毕业成绩 100/110 · 全额奖学金。',

    tongjiDegree: '信息技术交换项目',
    tongjiDates: '2021 – 2022',
    tongjiPlace: '同济大学 · 上海',

    secExperience: '科研经历',
    airRole: '研究实习生 — 清华大学智能产业研究院（AIR）',
    airDates: '2026 年 2 月 – 至今',
    airPlace: '清华大学 · 北京',
    airDetail: '开展稀疏语义点云（SSPC）研究，面向机器人操作构建连接三维坐标、物体语义描述与时序历史的任务自适应三维记忆。实现了语义点生成、任务相关采样与训练数据整理流水线（数据整理进行中，评测尚未完成）。',

    kegRole: '研究成员 — 知识工程实验室（KEG）× 智谱',
    kegDates: '2025 年 2 月 – 2026 年 2 月',
    kegPlace: '清华大学 · 北京',
    kegDetail: '与智谱合作从事数学推理与测试时扩展（test-time scaling）研究，涵盖自适应 Lean 4 证明数据流水线构建及基于 SFT、GRPO 与专家迭代的后训练。',

    secResearch: '研究与论文',
    momentTitle: 'Can Real-Time Interaction Models Act at the Right Time?',
    momentVenue: '基准评测 · 审稿中',
    momentMeta: '提出采样与帧级对齐的实时交互基准 MomentAct，包含 7 类任务家族、316 个音频/视频/视听评测实例，从感知检测（PD）与响应交互（RI）两个维度评估毫秒级时序精准动作。在 22 个实时交互模型（5 次运行均值）与人类基线对比中，揭示了当前模型在动作正确性与毫秒级时间精度上的显著差距。',

    timeTitle: 'TimeColor：基于时序拼接的灵活参考线稿视频上色',
    timeVenue: 'ICME 2026',
    timeMeta: '第四作者 · 基于 CogVideoX-5B，支持任意帧、角色与背景参考图。团队结果：Sakuga-42M 首帧参考 FVD 30.74，AniDoc 为 63.44（越低越好）。',

    proofTitle: '从证明反馈中学习的形式化自动定理证明',
    proofVenue: '审稿中',
    proofMeta: '清华 KEG × 智谱 · 构建自适应 Lean 4 证明数据流水线，对 Qwen3-8B 进行 SFT、GRPO 与专家迭代训练。在 DeepSeek-Prover-V2-7B（Pass@12）独立评测中：MiniF2F-Test 73.77% 对比 69.67%；PutnamBench 42 题对比 33 题。',

    duplexTitle: 'Duplex：实时语音、文本与视频多模态交互',
    duplexVenue: '进行中',
    duplexMeta: '评测基于 Qwen3.5 的交互式视觉理解、时序记忆召回、FPS、延迟与流式性能，并整理视频问答指令微调数据。',

    secHonors: '荣誉与竞赛',
    honor1: 'IBEC 2023 — 第 1 名（1 / 107）',
    honor1Year: '2023',
    honorSwerc: 'ICPC / SWERC — 第 37 / 120 名',
    honorSwercYear: '2022–2023',
    honor2: 'ITACPC 2022 — 意大利第 5 名',
    honor2Year: '2022',
    honorCyber: 'CyberChallenge 2022（pwnthem0le）— CTFtime 全球第 23 / 38,050 名',
    honorCyberYear: '2022',
    honor3: '天池 Repeat Buyers 预测赛 — 7 / 39,037',
    honor3Year: '2024',
    honor4: '清华大学全额研究生奖学金',
    honor4Year: '2024',
    honor5: '都灵理工大学全额本科奖学金',
    honor5Year: '2020',
    honorMath: '意大利数学团体奥林匹克（Italian Mathematical Team Olympiad）— 半决赛选手',
    honorMathYear: '2019',

    secSkills: '技能与语言',
    skillsLabel: '技术栈：',
    skillsBody: 'Python、C/C++、Linux、PyTorch、Transformers、DeepSpeed、TRL、vERL、vLLM、SGLang、Lean 4、JAX。',
    langsLabel: '语言：',
    langsBody: '意大利语（母语）、英语（IELTS 7.5）、中文（HSK 5）。',

    secProjects: '精选项目',
    projChessTitle: 'Chessformer',
    projChessTag: 'JAX · Transformers',
    projChessDesc: '基于 ChessBench 训练的无树搜索 Transformer 国际象棋模型与注意力消融。Smolgen 棋题准确率 85.30% 对比 80.41%；估算 Elo 2148 对比 2018。',

    projFinanceTitle: '金融信息检索智能体',
    projFinanceTag: 'RAG · SQL · 智能体',
    projFinanceDesc: '基于 DeepSeek-R1-Distill-Qwen-32B，结合文档 RAG、模式感知 SQL、校验与错误驱动重试。在 350 题内部基准上准确率 95.7%，简单 RAG 为 78.5%。',

    projAdsTitle: '大语言模型广告植入',
    projAdsTag: 'vLLM · LoRA · DPO',
    projAdsDesc: '基于 Flask/vLLM 的回答生成与广告检索系统，在 641 对人工偏好数据上进行 LoRA + DPO 训练。10 个 TRUE 数据集事实一致性：微调后 0.735，微调前 0.731（无广告基线 0.739）。',

    secNotes: '笔记',
    notesEmpty: '暂未发布内容。',
  },
};
