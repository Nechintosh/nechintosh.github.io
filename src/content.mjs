// Facts come from the English and Chinese CVs copied into assets/ on 2026-10-25,
// plus public repositories under github.com/Nechintosh (dailypaper, aohp-video, Notes, searchless_chess).
export const content = {
  en: {
    skip: 'Skip to content',
    name: 'Matteo Jiahao Chen',
    chineseName: '陈佳豪',
    themeToggleLabel: 'Toggle color theme',

    navAbout: 'ABOUT',
    navCv: 'CV',
    navProjects: 'PROJECTS',
    navNotes: 'NOTES',

    aboutP1: 'From compiler feedback to visual histories, I’m interested in how intelligent systems use evidence to understand the world and act in it—across language-model reasoning, multimodal interaction, and 3D memory for robots.',
    aboutP2: 'I’m a Computer Science master’s student at Tsinghua University, advised by Prof. Yaqin Zhang and Prof. Yuanchun Li, and a research intern at the Institute for AI Industry Research (AIR). Previously, I studied Computer Engineering at Politecnico di Torino.',
    aboutP3: 'Outside research papers, I build practical agent workflows like <a href="https://github.com/Nechintosh/dailypaper" target="_blank" rel="noopener noreferrer">dailypaper</a> and maintain a public <a href="https://github.com/Nechintosh/Notes" target="_blank" rel="noopener noreferrer">Research Wiki</a>.',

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

    secResearch: 'RESEARCH & PUBLICATIONS',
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
    honor2: 'ITACPC 2022 — 5th place in Italy',
    honor2Year: '2022',
    honor3: 'Tianchi Repeat Buyers Prediction — 7 / 39,037',
    honor3Year: '2024',
    honor4: 'Full Graduate Scholarship, Tsinghua University',
    honor4Year: '2024',
    honor5: 'Full Undergraduate Scholarship, Politecnico di Torino',
    honor5Year: '2020',

    secSkills: 'SKILLS & LANGUAGES',
    skillsLabel: 'Technical:',
    skillsBody: 'Python, C/C++, Linux, PyTorch, Transformers, DeepSpeed, TRL, vERL, vLLM, SGLang, Lean 4, JAX.',
    langsLabel: 'Languages:',
    langsBody: 'Italian (Native), English (IELTS 7.5), Chinese (HSK 5).',

    secProjects: 'SELECTED PROJECTS',
    projDailyTitle: 'dailypaper',
    projDailyTag: 'Python · Agents',
    projDailyDesc: 'Cross-agent skill pack for daily paper screening, structured critical reading, Zotero sync, and Obsidian concept graphs.',

    projChessTitle: 'Chessformer',
    projChessTag: 'JAX · Transformers',
    projChessDesc: 'Search-free chess with Transformers trained on ChessBench data with attention & positional-encoding ablations. Smolgen: 85.30% vs. 80.41% puzzle accuracy; puzzle-estimated Elo 2148 vs. 2018.',

    projAohpTitle: 'AOHP Launch Video',
    projAohpTag: 'TypeScript · Remotion',
    projAohpDesc: 'Programmatic Remotion launch video for AOHP (Android Open Harness Project), an agent-native open fork of Android.',

    projFinanceTitle: 'Financial Information Agent',
    projFinanceTag: 'RAG · SQL · Agents',
    projFinanceDesc: 'DeepSeek-R1-Distill-Qwen-32B agent combining document RAG, schema-aware SQL, validation, and error-driven retries. 95.7% vs. 78.5% for simple RAG on a 350-question internal benchmark.',

    projAdsTitle: 'Advertising in LLMs',
    projAdsTag: 'vLLM · LoRA · DPO',
    projAdsDesc: 'Answer-generation and ad-retrieval system using Flask/vLLM, tuned with LoRA + DPO on 641 human-labeled preferences. TRUE factual consistency: 0.735 after tuning vs. 0.731 before (no-ad baseline 0.739 across 10 datasets).',

    projWikiTitle: 'Research Wiki (Notes)',
    projWikiTag: 'Markdown · Obsidian',
    projWikiDesc: 'Public Obsidian vault organizing paper breakdowns, RL/alignment concept cards, and cross-paper syntheses.',

    secNotes: 'RESEARCH NOTES',
    notesIntro: 'Selected excerpts from my public Research Wiki. Click any title to expand or open the full note on GitHub.',
    openOnGithub: 'Open full note on GitHub',

    note1Title: 'Group Relative Policy Optimization (GRPO)',
    note1Date: 'Concept · Apr 2026',
    note1Body: '<p>GRPO is a PPO-style reinforcement-learning method for language models that drops the separate value model and estimates advantage from normalized relative scores within a group of sampled outputs for the same prompt.</p><ul><li>Avoids a learned critic, cutting memory and compute overhead compared with actor-critic PPO.</li><li>Aligns naturally with comparative supervision, since reward models and verifiers compare multiple candidate responses to the same question.</li><li>In DeepSeekMath, GRPO outperforms online rejection sampling fine-tuning across both in-domain and out-of-domain math benchmarks.</li></ul>',

    note2Title: 'DPO as Implicit Reward Modeling',
    note2Date: 'Synthesis · Apr 2026',
    note2Body: '<p>DPO does not eliminate rewards so much as hide them inside the policy. Rewriting the KL-regularized RLHF optimum turns reward differences into log-probability ratios: <code>r(x, y) = β log(π(y|x) / π_ref(y|x)) + β log Z(x)</code>.</p><ul><li>Under Bradley–Terry pairwise preferences, the prompt-dependent partition term <code>Z(x)</code> cancels, enabling direct logistic policy optimization.</li><li>Open tension: mathematically clean, but tasks requiring explicit reward diagnostics, calibration, or out-of-distribution extrapolation still expose limits of implicit framing.</li></ul>',

    note3Title: 'DeepSeekMath: Data, Code Init, and RL',
    note3Date: 'Paper Note · Apr 2026',
    note3Body: '<p>DeepSeekMath builds a strong open 7B math-reasoning model from three levers: a 120B-token web-mined multilingual math corpus, code-model initialization, and GRPO reinforcement learning.</p><ul><li>Carefully mined Common Crawl math data materially outperformed arXiv-heavy corpora on target math benchmarks.</li><li>The paper’s own analysis suggests RL mainly sharpens output distribution and selection robustness rather than inventing wholly new latent capability.</li></ul>',
  },

  zh: {
    skip: '跳至正文',
    name: 'Matteo Jiahao Chen',
    chineseName: '陈佳豪',
    themeToggleLabel: '切换浅色或深色主题',

    navAbout: '关于',
    navCv: '简历',
    navProjects: '项目',
    navNotes: '笔记',

    aboutP1: '从编译器反馈到视觉历史，我关注智能系统如何利用证据理解世界并与之交互——研究涵盖大模型推理、多模态交互与机器人三维记忆。',
    aboutP2: '我目前是清华大学计算机科学硕士生（导师：张亚勤教授、李元春教授），并在清华大学智能产业研究院（AIR）担任研究实习生。本科毕业于都灵理工大学计算机工程专业。',
    aboutP3: '除科研工作外，我也构建面向科研工作流的开源工具（如 <a href="https://github.com/Nechintosh/dailypaper" target="_blank" rel="noopener noreferrer">dailypaper</a>），并公开维护个人 <a href="https://github.com/Nechintosh/Notes" target="_blank" rel="noopener noreferrer">Research Wiki</a>。',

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

    secResearch: '研究与论文',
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
    honor2: 'ITACPC 2022 — 意大利第 5 名',
    honor2Year: '2022',
    honor3: '天池 Repeat Buyers 预测赛 — 7 / 39,037',
    honor3Year: '2024',
    honor4: '清华大学全额研究生奖学金',
    honor4Year: '2024',
    honor5: '都灵理工大学全额本科奖学金',
    honor5Year: '2020',

    secSkills: '技能与语言',
    skillsLabel: '技术栈：',
    skillsBody: 'Python、C/C++、Linux、PyTorch、Transformers、DeepSpeed、TRL、vERL、vLLM、SGLang、Lean 4、JAX。',
    langsLabel: '语言：',
    langsBody: '意大利语（母语）、英语（IELTS 7.5）、中文（HSK 5）。',

    secProjects: '开源与工程项目',
    projDailyTitle: 'dailypaper',
    projDailyTag: 'Python · 智能体',
    projDailyDesc: '跨平台 AI 编码智能体论文阅读技能包：每日论文筛选、精读分析、Zotero 同步与 Obsidian 概念图谱沉淀。',

    projChessTitle: 'Chessformer',
    projChessTag: 'JAX · Transformers',
    projChessDesc: '基于 ChessBench 训练的无树搜索 Transformer 国际象棋模型与注意力消融。Smolgen 棋题准确率 85.30% 对比 80.41%；估算 Elo 2148 对比 2018。',

    projAohpTitle: 'AOHP 发布视频',
    projAohpTag: 'TypeScript · Remotion',
    projAohpDesc: '使用 Remotion 编写的 AOHP（面向智能体的开源 Android 分支）发布视频。',

    projFinanceTitle: '金融信息检索智能体',
    projFinanceTag: 'RAG · SQL · 智能体',
    projFinanceDesc: '基于 DeepSeek-R1-Distill-Qwen-32B，结合文档 RAG、模式感知 SQL、校验与错误驱动重试。在 350 题内部基准上准确率 95.7%，简单 RAG 为 78.5%。',

    projAdsTitle: '大语言模型广告植入',
    projAdsTag: 'vLLM · LoRA · DPO',
    projAdsDesc: '基于 Flask/vLLM 的回答生成与广告检索系统，在 641 对人工偏好数据上进行 LoRA + DPO 训练。10 个 TRUE 数据集事实一致性：微调后 0.735，微调前 0.731（无广告基线 0.739）。',

    projWikiTitle: '研究笔记 Wiki（Notes）',
    projWikiTag: 'Markdown · Obsidian',
    projWikiDesc: '公开维护的 Obsidian 科研知识库，整理强化学习、偏好对齐概念卡片与论文精读笔记。',

    secNotes: '研究笔记',
    notesIntro: '节选自个人公开 Research Wiki，点击标题可展开摘录，或前往 GitHub 阅读完整笔记。',
    openOnGithub: '在 GitHub 查看完整笔记',

    note1Title: '组相对策略优化（GRPO）',
    note1Date: '概念 · 2026 年 4 月',
    note1Body: '<p>GRPO 是一种面向语言模型的 PPO 风格强化学习方法：省去独立的价值模型，在同一提示词采样的一组回答内对得分做归一化，以组内相对信号估计优势。</p><ul><li>无需训练独立的 Critic，显著降低显存与算力开销。</li><li>组内相对奖励天然匹配比较式监督，与奖励模型和验证器的工作方式契合。</li><li>在 DeepSeekMath 中优于在线拒绝采样微调，并提升域内与部分域外数学基准表现。</li></ul>',

    note2Title: 'DPO 作为隐式奖励建模',
    note2Date: '综述 · 2026 年 4 月',
    note2Body: '<p>DPO 并非消除了奖励，而是将其隐式编码进策略本身。通过改写 KL 正则化 RLHF 最优解，奖励差化为策略对数概率比：<code>r(x, y) = β log(π(y|x) / π_ref(y|x)) + β log Z(x)</code>。</p><ul><li>在 Bradley–Terry 成对偏好模型下，配分项 <code>Z(x)</code> 相互抵消，使逻辑损失可直接优化策略。</li><li>悬而未决的张力：数学形式简洁，但在需要显式奖励诊断、校准或分布外泛化时仍有限制。</li></ul>',

    note3Title: 'DeepSeekMath：数据、代码初始化与 RL',
    note3Date: '论文笔记 · 2026 年 4 月',
    note3Body: '<p>DeepSeekMath 通过三大杠杆构建了强劲的开源 7B 数学推理模型：120B 网页挖掘多语言数学语料、代码模型初始化与 GRPO 强化学习。</p><ul><li>精细筛选的 Common Crawl 数学语料在目标数学基准上明显优于以 arXiv 为主的语料。</li><li>论文分析表明，RL 的收益主要来自锐化输出分布与提升选择稳健性，而非凭空产生全新潜能。</li></ul>',
  },
};
