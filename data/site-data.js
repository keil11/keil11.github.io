/**
 * Personal Academic Website — Content Configuration
 * -------------------------------------------------
 * All personal info, bilingual copy (EN / ZH), research experience, projects,
 * publications, honors, news, avatar, and CV paths live in this single file.
 *
 * Maintenance tips:
 * - Default language is English ("en").
 * - Empty sections (publications, honors, news) are automatically hidden from
 *   both the page and the top navigation bar.
 * - To add an avatar: place your photo at `assets/avatar.jpg` and set
 *   `profile.avatar = "assets/avatar.jpg"`.
 * - To enable CV download: place your PDF at `assets/cv.pdf` and set
 *   `profile.cv.file = "assets/cv.pdf"`.
 */

window.SITE_DATA = {
  meta: {
    siteUrl: "https://keil11.github.io/",
    defaultLang: "en",
    lastUpdated: {
      en: "December 2026",
      zh: "2026 年 12 月"
    },
    title: {
      en: "Hongyi Jiang — Shenzhen University of Advanced Technology",
      zh: "蒋弘毅 (Hongyi Jiang) — 深圳理工大学"
    },
    description: {
      en: "Academic homepage of Hongyi Jiang, Undergraduate Student at the Faculty of Computer Science and Artificial Intelligence, Shenzhen University of Advanced Technology (SUAT). Research interests: NLP, LLMs, AI Agents, IR, RAG, Machine Learning, and Embodied AI & Robotics.",
      zh: "蒋弘毅（Hongyi Jiang）个人学术主页，深圳理工大学计算机科学与人工智能学院本科生。研究兴趣涵盖自然语言处理、大语言模型、AI Agents、信息检索、检索增强生成、机器学习及具身智能与机器人。"
    }
  },

  profile: {
    name: {
      en: "Hongyi Jiang",
      zh: "蒋弘毅"
    },
    nativeName: "蒋弘毅",
    englishName: "Hongyi Jiang",
    role: {
      en: "Undergraduate Student",
      zh: "本科生"
    },
    faculty: {
      en: "Faculty of Computer Science and Artificial Intelligence",
      zh: "计算机科学与人工智能学院"
    },
    university: {
      en: "Shenzhen University of Advanced Technology (SUAT)",
      zh: "深圳理工大学（SUAT）"
    },
    location: {
      en: "Shenzhen, China",
      zh: "中国 · 深圳"
    },
    email: "suat24000165@stu.suat-sz.edu.cn",
    github: {
      label: "GitHub",
      handle: "keil11",
      url: "https://github.com/keil11"
    },
    orcid: {
      label: "ORCID",
      id: "0009-0007-7867-5074",
      url: "https://orcid.org/0009-0007-7867-5074"
    },
    /**
     * Leave `avatar` empty ("") to use the typography-first layout.
     * When you have a portrait photo, drop it in `assets/avatar.jpg` and set:
     * avatar: "assets/avatar.jpg"
     */
    avatar: "",
    avatarAlt: {
      en: "Portrait of Hongyi Jiang",
      zh: "蒋弘毅个人照片"
    },
    /**
     * Leave `file` empty ("") until your PDF CV is ready.
     * Once ready, place it at `assets/cv.pdf` and set `file: "assets/cv.pdf"`.
     */
    cv: {
      file: "",
      label: {
        en: "CV",
        zh: "个人简历"
      },
      upcomingLabel: {
        en: "CV (Coming Soon)",
        zh: "个人简历（更新中）"
      },
      downloadLabel: {
        en: "Download CV (PDF)",
        zh: "下载简历 (PDF)"
      }
    },
    /**
     * Optional additional academic links (uncomment or add entries anytime):
     * { label: "Google Scholar", url: "https://scholar.google.com/citations?user=..." }
     */
    extraLinks: []
  },

  about: {
    paragraphs: {
      en: [
        "I am an undergraduate student at the Faculty of Computer Science and Artificial Intelligence, Shenzhen University of Advanced Technology (SUAT), enrolled since September 2024.",
        "My research interests span Natural Language Processing, Large Language Models, AI Agents, Information Retrieval, Retrieval-Augmented Generation, Machine Learning, and Embodied AI & Robotics. Previously, I worked on embodied autonomous wall-climbing robots and UAV systems across flight control, multi-sensor fusion, mechanical design, and flight validation, and I am currently focusing on NLP, LLMs, and agentic systems."
      ],
      zh: [
        "我是深圳理工大学（SUAT）计算机科学与人工智能学院的在读本科生，于 2024 年 9 月入学。",
        "我的研究兴趣涵盖自然语言处理（NLP）、大语言模型（LLMs）、AI Agents、信息检索（IR）、检索增强生成（RAG）、机器学习以及具身智能与机器人。此前，我参与了具身智能自主爬壁机器人与无人机系统研发，涉及飞控研发、多传感器融合、机械结构设计与试飞验证；目前主要围绕 NLP、大语言模型与智能体系统开展研究。"
      ]
    },
    interests: [
      { en: "Natural Language Processing", zh: "自然语言处理 (NLP)" },
      { en: "Large Language Models", zh: "大语言模型 (LLMs)" },
      { en: "AI Agents", zh: "AI Agents" },
      { en: "Information Retrieval", zh: "信息检索 (IR)" },
      { en: "Retrieval-Augmented Generation", zh: "检索增强生成 (RAG)" },
      { en: "Machine Learning", zh: "机器学习" },
      { en: "Embodied AI & Robotics", zh: "具身智能与机器人" }
    ]
  },

  education: [
    {
      period: {
        en: "Sept. 2024 – Present",
        zh: "2024.09 – 至今"
      },
      institution: {
        en: "Shenzhen University of Advanced Technology (SUAT)",
        zh: "深圳理工大学（SUAT）"
      },
      degree: {
        en: "Undergraduate Student",
        zh: "本科在读"
      },
      department: {
        en: "Faculty of Computer Science and Artificial Intelligence",
        zh: "计算机科学与人工智能学院"
      },
      location: {
        en: "Shenzhen, China",
        zh: "广东 · 深圳"
      }
    }
  ],

  researchExperience: [
    {
      period: {
        en: "Ongoing",
        zh: "进行中"
      },
      title: {
        en: "Natural Language Processing & Large Language Models Research",
        zh: "自然语言处理与大语言模型研究"
      },
      role: {
        en: "Undergraduate Researcher",
        zh: "本科生科研"
      },
      institution: {
        en: "Shenzhen University of Advanced Technology",
        zh: "深圳理工大学"
      },
      summary: {
        en: "Conducting research and exploration in Natural Language Processing, Large Language Models, AI Agents, and Retrieval-Augmented Generation.",
        zh: "围绕自然语言处理、大语言模型、AI Agents 与检索增强生成方向开展科研探索与实践。"
      },
      tags: ["NLP", "LLMs", "AI Agents", "RAG"]
    },
    {
      period: {
        en: "Jan. 2025 – Sept. 2026",
        zh: "2025.01 – 2026.09"
      },
      title: {
        en: "Embodied Autonomous Wall-Climbing Robot & UAV Systems",
        zh: "具身智能自主爬壁机器人与无人机飞控研发"
      },
      role: {
        en: "Undergraduate Researcher",
        zh: "本科生科研"
      },
      institution: {
        en: "Shenzhen University of Advanced Technology",
        zh: "深圳理工大学"
      },
      summary: {
        en: "Participated in embodied autonomous wall-climbing robot and unmanned aerial vehicle development, responsible for flight control development, multi-sensor fusion, mechanical structure design, and flight testing and validation.",
        zh: "参与具身智能自主爬壁机器人及无人机研发，主要负责飞控研发、多传感器融合、机械结构设计与试飞验证。"
      },
      tags: ["Embodied AI", "Flight Control", "Multi-Sensor Fusion", "Mechanical Design"]
    }
  ],

  /**
   * Selected Projects
   * -----------------
   * Each project supports optional fields:
   * - summary: { en: "...", zh: "..." }
   * - highlights: { en: ["..."], zh: ["..."] }
   * - period: { en: "...", zh: "..." }
   * - links: [{ label: "GitHub", url: "https://..." }, { label: "Demo", url: "..." }]
   * - media: [
   *     { type: "image", src: "assets/projects/ip-agent.png", alt: "...", caption: { en: "...", zh: "..." } },
   *     { type: "video", src: "assets/projects/ip-agent.mp4", poster: "assets/projects/ip-agent-poster.jpg", caption: { en: "...", zh: "..." } }
   *   ]
   */
  projects: [
    {
      id: "ip-agent",
      title: {
        en: "Intellectual Property Agent",
        zh: "知识产权 Agent"
      },
      status: {
        en: "Research Project",
        zh: "科研项目"
      },
      period: {
        en: "",
        zh: ""
      },
      summary: {
        en: "",
        zh: ""
      },
      tags: ["AI Agents", "LLMs", "Information Retrieval"],
      links: [],
      media: []
    }
  ],

  /**
   * Publications (automatically hidden when empty)
   * ----------------------------------------------
   * Example entry structure for future papers:
   * {
   *   title: "Paper Title Here",
   *   authors: ["Hongyi Jiang", "Co-Author A", "Co-Author B"],
   *   selfName: "Hongyi Jiang",
   *   venue: "ACL 2027",
   *   year: 2027,
   *   status: "Conference Paper",
   *   abstract: "Concise paper abstract...",
   *   links: [
   *     { label: "PDF", url: "https://..." },
   *     { label: "arXiv", url: "https://arxiv.org/abs/..." },
   *     { label: "Code", url: "https://github.com/keil11/..." }
   *   ],
   *   bibtex: "@inproceedings{jiang2027...}"
   * }
   */
  publications: [],

  /**
   * Honors & Awards (automatically hidden when empty)
   * -------------------------------------------------
   * Example entry:
   * {
   *   date: { en: "2026", zh: "2026" },
   *   title: { en: "National Scholarship", zh: "国家奖学金" },
   *   issuer: { en: "Ministry of Education of China", zh: "中华人民共和国教育部" }
   * }
   */
  honors: [],

  /**
   * News (automatically hidden when empty)
   * --------------------------------------
   * Example entry:
   * {
   *   date: "2026.09",
   *   content: {
   *     en: "Joined ...",
   *     zh: "加入……"
   *   }
   * }
   */
  news: [],

  ui: {
    nav: {
      about: { en: "About", zh: "简介" },
      education: { en: "Education", zh: "教育背景" },
      research: { en: "Research", zh: "科研经历" },
      projects: { en: "Projects", zh: "项目" },
      publications: { en: "Publications", zh: "论文" },
      honors: { en: "Honors", zh: "荣誉奖项" },
      news: { en: "News", zh: "动态" },
      contact: { en: "Contact", zh: "联系" }
    },
    sections: {
      about: { en: "About Me", zh: "个人简介" },
      interests: { en: "Research Interests", zh: "研究兴趣" },
      education: { en: "Education", zh: "教育背景" },
      research: { en: "Research Experience", zh: "科研经历" },
      projects: { en: "Selected Projects", zh: "科研与技术项目" },
      publications: { en: "Publications", zh: "学术论文" },
      honors: { en: "Honors & Awards", zh: "荣誉与奖项" },
      news: { en: "News", zh: "最新动态" },
      contact: { en: "Contact", zh: "学术联系" }
    },
    actions: {
      copyEmail: { en: "Copy email", zh: "复制邮箱" },
      copied: { en: "Copied", zh: "已复制" },
      copyBibtex: { en: "Copy BibTeX", zh: "复制 BibTeX" },
      abstract: { en: "Abstract", zh: "摘要" },
      bibtex: { en: "BibTeX", zh: "BibTeX" },
      toggleLang: { en: "中文", zh: "EN" },
      themeLight: { en: "Switch to light mode", zh: "切换到浅色模式" },
      themeDark: { en: "Switch to dark mode", zh: "切换到深色模式" },
      closeModal: { en: "Close preview", zh: "关闭预览" },
      contactNote: {
        en: "The institutional email address above is my primary contact for academic correspondence, OpenReview verification, and research inquiries.",
        zh: "上方学校邮箱为本人主要学术联系邮箱，用于学术交流、OpenReview 身份验证及科研沟通。"
      },
      cvNoteUpcoming: {
        en: "A downloadable PDF curriculum vitae will be published here soon.",
        zh: "个人简历 PDF 下载入口已预留，整理完成后将在此处开放下载。"
      },
      footerBuilt: {
        en: "Last updated",
        zh: "最后更新"
      }
    }
  }
};
