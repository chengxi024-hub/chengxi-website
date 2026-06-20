/* ============================================
   程曦 — Personal Homepage JS
   Theme · Nav · Scroll · Modal · Reveal · i18n
   ============================================ */

(function () {
  'use strict';

  // ==========================================
  // 0. I18N — Internationalization
  // ==========================================
  const I18N = {
    zh: {
      // Nav & Lang
      'nav.logo': '程曦',
      'lang.switch': '中文',

      // Header
      'header.name': '程 曦',
      'header.tagline': '武汉理工大学<span>·</span>机电工程学院<span>·</span>机械工程卓越工程师班',

      // Bio
      'bio.intro': '你好！我是<strong>程曦</strong>，武汉理工大学机电工程学院机械工程卓越班本科生。热爱机械设计与智能机器人技术，致力于将创意转化为精密的工程解决方案。',
      'bio.toggle': '详细信息',
      'bio.detail1': '你好！我是<strong>程曦</strong>，武汉理工大学机电工程学院机械工程卓越班本科生。热爱机械设计与智能机器人技术，致力于将创意转化为精密的工程解决方案。',
      'bio.detail2': '对机械结构设计、机器人技术和智能制造有着深厚的热情。在课程学习之外，积极参与机器人竞赛和工程项目，将理论知识应用于解决实际问题。我相信优秀的工程设计来自于对细节的极致追求和对原理的深刻理解。',

      // Social
      'social.email': '邮箱',
      'social.github': 'GitHub',
      'social.bilibili': 'B站',
      'social.wechat': '微信',
      'social.tiktok': '抖音',

      // Section titles (keep English in both modes)
      'section.education': 'Education',
      'section.projects': 'Projects',
      'section.honors': 'Honors & Awards',
      'section.hobbies': 'Life & Hobbies',
      'section.plan': 'Research & Study Plan',
      'section.contact': 'Contact',

      // Education
      'edu.whut.years': '2025.09 — 至今',
      'edu.whut.school': '武汉理工大学 (WHUT)',
      'edu.whut.dept': '机电工程学院',
      'edu.whut.degree': '机械工程卓越工程师班 · 本科',
      'edu.highschool.years': '2022.09 — 2025.06',
      'edu.highschool.school': '湖北省鄂南高级中学',

      // Projects
      'proj.handy.name': 'Handy 家用机器人',
      'proj.handy.meta': '中国高校智能机器人创意大赛 · 省级二等奖 · 2025 · 项目负责人',
      'proj.handy.desc': '设计并制作了一款多功能家用服务机器人。基于 NVIDIA Jetson AGX Xavier + ROS Noetic 平台，集成 SLAM 自主导航、6自由度机械臂抓取与手机 APP 远程控制。底盘采用差速驱动，搭载 EtherCAT 总线伺服电机，支持 1.0m/s 移动速度，具备 SOS 紧急呼叫功能。',
      'proj.smartcampus.name': '智汇校园 — AI驱动的一站式校园活动服务平台',
      'proj.smartcampus.meta': '"华工杯"第二届AI应用创新大赛 · 2026 · 核心负责人',
      'proj.smartcampus.desc': '针对高校活动信息碎片化、报名流程繁琐等痛点，设计并开发的智慧校园活动管理平台。以 Vue 3 + Vite 构建，实现活动信息聚合、多维分类检索、智能推荐与个人中心全生命周期管理。引入 AI 辅助编程（DeepSeek v4 Pro）完成组件化 UI 架构与响应式布局设计。',
      'proj.topology.name': '轮腿机器人结构设计',
      'proj.topology.meta': '全国大学生机械工程创新创意大赛 · 国家一等奖 · 2026 · 第二负责人',
      'proj.topology.desc': '设计了一款集成Mecanum轮式底盘与7自由度机械臂的轮腿复合机器人。底盘采用四麦克纳姆轮布局，实现360°全向移动；搭载7自由度串联机械臂，基于D-H参数法进行运动学建模与分析。主体结构采用铝合金与钛合金材料，关键部件选用CF/PEEK复合材料，兼顾强度与轻量化需求。完成整机结构设计、运动学仿真与关键零部件选型校核。',
      'proj.docs': '项目文档',

      // Honors
      'honor.0.year': '2025',
      'honor.0.title': '校机器人竞赛二等奖',
      'honor.0.detail': '自主导航移动机器人项目 · 武汉理工大学',
      'honor.1.year': '2025',
      'honor.1.title': '优秀院级学生干部',
      'honor.1.detail': '机电工程学院团委',
      'honor.2.year': '2024',
      'honor.2.title': '校级奖学金',
      'honor.2.detail': '武汉理工大学 · 学业优秀奖',
      'honor.3.year': '2024',
      'honor.3.title': '中国高校智能机器人创意大赛',
      'honor.3.detail': '参赛作品：Handy 家用机器人 · 主题一自制实物组',

      // Hobbies
      'hobby.0.name': '摄影',
      'hobby.0.desc': '用镜头记录工程之美与生活瞬间，喜欢拍摄机械结构与自然光影。相机是我的第三只眼睛。',
      'hobby.1.name': '旅行',
      'hobby.1.desc': '背包旅行爱好者，走过山川湖海，在不同的风景中寻找设计的灵感与生活的意义。',
      'hobby.2.name': '阅读',
      'hobby.2.desc': '广泛阅读工程、科幻与人文书籍，相信跨学科的思维碰撞能带来创新的工程解决方案。',
      'hobby.3.name': '运动',
      'hobby.3.desc': '热爱足球与长跑，运动是保持精力充沛的秘诀，也是磨炼意志力的最好方式。',

      // Plan
      'plan.short.label': '短期目标',
      'plan.short.0': '完成机械设计课程设计',
      'plan.short.1': '深入学习 ROS2 与机器人导航',
      'plan.short.2': '准备机器人竞赛实物制作',
      'plan.short.3': '提升英语六级成绩',
      'plan.mid.label': '中期目标',
      'plan.mid.0': '发表一篇机器人方向学术论文',
      'plan.mid.1': '完成企业实习，积累工程经验',
      'plan.mid.2': '掌握深度学习与机器视觉基础',
      'plan.mid.3': '参加全国大学生机械创新大赛',
      'plan.long.label': '长期方向',
      'plan.long.0': '攻读机器人/智能制造方向研究生',
      'plan.long.1': '深入智能机器人系统研究',
      'plan.long.2': '成为优秀的机器人工程师',
      'plan.long.3': '推动中国智能制造技术发展',

      // Contact
      'contact.emailLabel': '邮箱',
      'contact.addressLabel': '地址',
      'contact.addressValue': '武汉理工大学 · 机电工程学院',
      'contact.githubLabel': 'GitHub',

      // Form
      'form.namePlaceholder': '你的名字',
      'form.emailPlaceholder': '邮箱地址',
      'form.messagePlaceholder': '写下你想说的话...',
      'form.submit': '发送消息',
      'form.error.nameRequired': '请输入你的名字',
      'form.error.nameShort': '名字至少需要 2 个字符',
      'form.error.emailRequired': '请输入邮箱地址',
      'form.error.emailInvalid': '请输入有效的邮箱地址',
      'form.error.msgRequired': '请输入你想说的话',
      'form.error.msgShort': '消息至少需要 10 个字符',
      'form.success': '✓ 消息已发送',
      'form.reset': '发送消息',

      // Footer
      'footer.text': '© 2026 程曦  ·  武汉理工大学机电工程学院  ·  机械工程卓越工程师班',

      // Doc modal
      'doc.modal.meta': '项目文档',
      'doc.modal.back': '返回',
      'doc.download': '下载文件',
    },

    en: {
      // Nav & Lang
      'nav.logo': 'Cheng Xi',
      'lang.switch': 'EN',

      // Header
      'header.name': 'Cheng Xi',
      'header.tagline': 'WHUT<span>·</span>School of Mechanical and Electronic Engineering<span>·</span>Excellence Engineer Program',

      // Bio
      'bio.intro': 'Hi! I\'m <strong>Cheng Xi</strong>, an undergraduate student in the Mechanical Engineering Excellence Engineer Program at Wuhan University of Technology. Passionate about mechanical design and intelligent robotics, I strive to turn creative ideas into precise engineering solutions.',
      'bio.toggle': 'Detail Information',
      'bio.detail1': 'Hi! I\'m <strong>Cheng Xi</strong>, an undergraduate in the Mechanical Engineering Excellence Engineer Program at the School of Mechanical and Electronic Engineering, Wuhan University of Technology. I am passionate about mechanical design and intelligent robotics, dedicated to turning creative ideas into precise engineering solutions.',
      'bio.detail2': 'I have a deep passion for mechanical structure design, robotics, and intelligent manufacturing. Beyond coursework, I actively participate in robotics competitions and engineering projects, applying theoretical knowledge to solve real-world problems. I believe excellent engineering design comes from the relentless pursuit of detail and a profound understanding of fundamental principles.',

      // Social
      'social.email': 'Email',
      'social.github': 'GitHub',
      'social.bilibili': 'Bilibili',
      'social.wechat': 'WeChat',
      'social.tiktok': 'TikTok',

      // Section titles
      'section.education': 'Education',
      'section.projects': 'Projects',
      'section.honors': 'Honors & Awards',
      'section.hobbies': 'Life & Hobbies',
      'section.plan': 'Research & Study Plan',
      'section.contact': 'Contact',

      // Education
      'edu.whut.years': '2025.09 — Present',
      'edu.whut.school': 'Wuhan University of Technology (WHUT)',
      'edu.whut.dept': 'School of Mechanical and Electronic Engineering',
      'edu.whut.degree': 'Mechanical Engineering · Excellence Engineer Program · B.Eng.',
      'edu.highschool.years': '2022.09 — 2025.06',
      'edu.highschool.school': 'Hubei E\'nan Senior High School',

      // Projects
      'proj.handy.name': 'Handy — Home Service Robot',
      'proj.handy.meta': 'China University Intelligent Robot Competition · Provincial 2nd Prize · 2025 · Project Lead',
      'proj.handy.desc': 'Designed and built a multi-functional home service robot. Based on the NVIDIA Jetson AGX Xavier + ROS Noetic platform, integrating SLAM autonomous navigation, 6-DOF robotic arm grasping, and smartphone remote control. Differential drive chassis with EtherCAT bus servo motors, supporting 1.0 m/s movement speed and SOS emergency call functionality.',
      'proj.smartcampus.name': 'Smart Campus — AI-Powered Campus Activity Platform',
      'proj.smartcampus.meta': '"Huagong Cup" 2nd AI Application Innovation Competition · 2026 · Core Lead',
      'proj.smartcampus.desc': 'Designed and developed a smart campus activity management platform addressing the fragmentation of campus event information and cumbersome registration processes. Built with Vue 3 + Vite, the platform integrates event aggregation, multi-dimensional category search, intelligent recommendations, and a comprehensive personal center for full lifecycle management. AI-assisted programming (DeepSeek v4 Pro) was employed for component-based UI architecture and responsive layout design.',
      'proj.topology.name': 'Wheel-Legged Robot Structural Design',
      'proj.topology.meta': 'National Mechanical Engineering Innovation Competition · National 1st Prize · 2026 · Co-Lead',
      'proj.topology.desc': 'Designed a wheel-legged hybrid robot integrating a Mecanum wheel chassis with a 7-DOF robotic arm. The chassis employs a four-Mecanum-wheel layout for 360° omnidirectional movement, while the 7-DOF serial manipulator is modeled and analyzed using D-H parameter kinematics. The main structure uses aluminum and titanium alloys, with CF/PEEK composites for critical components, balancing strength and lightweight requirements. Completed full structural design, kinematic simulation, and key component selection and validation.',
      'proj.docs': 'Project Docs',

      // Honors
      'honor.0.year': '2025',
      'honor.0.title': '2nd Prize — University Robotics Competition',
      'honor.0.detail': 'Autonomous Navigation Mobile Robot · WHUT',
      'honor.1.year': '2025',
      'honor.1.title': 'Outstanding Student Leader',
      'honor.1.detail': 'Youth League Committee, School of Mechanical and Electronic Engineering',
      'honor.2.year': '2024',
      'honor.2.title': 'University Scholarship',
      'honor.2.detail': 'Wuhan University of Technology · Academic Excellence Award',
      'honor.3.year': '2024',
      'honor.3.title': 'China University Intelligent Robot Competition',
      'honor.3.detail': 'Entry: Handy Home Service Robot · Theme 1: Physical Prototype',

      // Hobbies
      'hobby.0.name': 'Photography',
      'hobby.0.desc': 'Capturing the beauty of engineering and everyday life through the lens — camera is my third eye for exploring mechanical structures and natural light.',
      'hobby.1.name': 'Travel',
      'hobby.1.desc': 'Backpacking enthusiast. Mountains, rivers, lakes, and seas — finding design inspiration and the meaning of life in diverse landscapes.',
      'hobby.2.name': 'Reading',
      'hobby.2.desc': 'Extensive reading across engineering, science fiction, and humanities. I believe interdisciplinary collisions of ideas lead to innovative engineering solutions.',
      'hobby.3.name': 'Sports',
      'hobby.3.desc': 'Passionate about football and long-distance running. Staying active keeps energy levels high and builds the mental resilience essential for engineering work.',

      // Plan
      'plan.short.label': 'Short-term Goals',
      'plan.short.0': 'Complete Mechanical Design coursework',
      'plan.short.1': 'Deep dive into ROS2 & robot navigation',
      'plan.short.2': 'Prepare physical prototype for robot competition',
      'plan.short.3': 'Improve English proficiency (CET-6)',
      'plan.mid.label': 'Mid-term Goals',
      'plan.mid.0': 'Publish a paper in robotics',
      'plan.mid.1': 'Industry internship for engineering experience',
      'plan.mid.2': 'Master fundamentals of deep learning & computer vision',
      'plan.mid.3': 'Compete in National Mechanical Innovation Competition',
      'plan.long.label': 'Long-term Direction',
      'plan.long.0': 'Pursue graduate studies in robotics / intelligent manufacturing',
      'plan.long.1': 'Deep research in intelligent robotic systems',
      'plan.long.2': 'Become an outstanding robotics engineer',
      'plan.long.3': 'Advance intelligent manufacturing technology in China',

      // Contact
      'contact.emailLabel': 'Email',
      'contact.addressLabel': 'Address',
      'contact.addressValue': 'WHUT · School of Mechanical and Electronic Engineering',
      'contact.githubLabel': 'GitHub',

      // Form
      'form.namePlaceholder': 'Your name',
      'form.emailPlaceholder': 'Email address',
      'form.messagePlaceholder': 'Write your message...',
      'form.submit': 'Send Message',
      'form.error.nameRequired': 'Please enter your name',
      'form.error.nameShort': 'Name must be at least 2 characters',
      'form.error.emailRequired': 'Please enter your email',
      'form.error.emailInvalid': 'Please enter a valid email address',
      'form.error.msgRequired': 'Please enter your message',
      'form.error.msgShort': 'Message must be at least 10 characters',
      'form.success': '✓ Message Sent',
      'form.reset': 'Send Message',

      // Footer
      'footer.text': '© 2026 Cheng Xi  ·  WHUT School of Mechanical and Electronic Engineering  ·  Excellence Engineer Program',

      // Doc modal
      'doc.modal.meta': 'Project Documents',
      'doc.modal.back': 'Back',
      'doc.download': 'Download File',
    }
  };

  // Lang storage key
  const LANG_KEY = 'chengxi-lang';
  let currentLang = 'zh';

  function getInitialLang() {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'zh' || saved === 'en') return saved;
    // Fall back to browser preference
    const browserLang = navigator.language || navigator.userLanguage || '';
    return browserLang.startsWith('zh') ? 'zh' : 'en';
  }

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || key;
  }

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';

    // Update data-i18n (textContent)
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (I18N[lang] && I18N[lang][key]) {
        el.textContent = I18N[lang][key];
      }
    });

    // Update data-i18n-html (innerHTML)
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-html');
      if (I18N[lang] && I18N[lang][key]) {
        el.innerHTML = I18N[lang][key];
      }
    });

    // Update placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      if (I18N[lang] && I18N[lang][key]) {
        el.placeholder = I18N[lang][key];
      }
    });

    // Update page title
    if (lang === 'zh') {
      document.title = '程曦（Cheng Xi）— 武汉理工大学 · 机电工程学院';
    } else {
      document.title = 'Cheng Xi — WHUT · School of Mechanical and Electronic Engineering';
    }

    // If a project modal is open, refresh it
    var projectModal = document.getElementById('project-modal');
    if (projectModal && projectModal.classList.contains('modal-open')) {
      var activeItem = document.querySelector('.oss-item[data-project]');
      // Track last opened project via data attribute on modal overlay
      var lastProject = projectModal.getAttribute('data-active-project');
      if (lastProject) renderProjectModal(lastProject);
    }

    // If doc modal is in selector view, refresh it
    var docModal = document.getElementById('doc-modal');
    if (docModal && docModal.classList.contains('modal-open')) {
      var activeDocProject = docModal.getAttribute('data-active-doc-project');
      var docPreviewView = document.getElementById('doc-preview-view');
      // Only refresh if in selector view (not previewing a document)
      if (activeDocProject && docPreviewView && docPreviewView.style.display === 'none') {
        renderDocSelector(activeDocProject);
      }
    }

    localStorage.setItem(LANG_KEY, lang);
  }

  function toggleLanguage() {
    var next = currentLang === 'zh' ? 'en' : 'zh';
    applyLanguage(next);
  }

  // Init language
  currentLang = getInitialLang();
  applyLanguage(currentLang);

  // Lang toggle button
  var langToggle = document.getElementById('lang-toggle');
  if (langToggle) {
    langToggle.addEventListener('click', toggleLanguage);
  }

  // ==========================================
  // 0b. PRINT — Resume formatting
  // ==========================================
  var printBtn = document.getElementById('print-btn');
  var printContactLine = document.getElementById('print-contact-line');
  var bioDetail = document.querySelector('.bio-detail');

  // Bilingual contact info for print header
  var PRINT_CONTACT = {
    zh: '📧 382365@whut.edu.cn &nbsp;|&nbsp; 🐙 github.com/chengxi024-hub &nbsp;|&nbsp; 📍 武汉理工大学 · 机电工程学院',
    en: '📧 382365@whut.edu.cn &nbsp;|&nbsp; 🐙 github.com/chengxi024-hub &nbsp;|&nbsp; 📍 WHUT · School of Mech. & Electronic Eng.'
  };

  if (printBtn) {
    printBtn.addEventListener('click', function () {
      // Fill print contact header with current language
      if (printContactLine) {
        printContactLine.innerHTML = PRINT_CONTACT[currentLang] || PRINT_CONTACT['zh'];
      }

      // Expand bio details so all content is visible in print
      if (bioDetail) {
        bioDetail.setAttribute('open', '');
      }

      // Also expand if there's a details inside bio-detail
      var detailsEl = document.querySelector('.bio-detail');
      if (detailsEl) {
        detailsEl.setAttribute('open', '');
      }

      window.print();

      // Clean up after print dialog closes
      var cleanup = function () {
        if (bioDetail) {
          bioDetail.removeAttribute('open');
        }
        window.removeEventListener('afterprint', cleanup);
      };
      window.addEventListener('afterprint', cleanup);

      // Fallback: also clean up after a timeout
      // (for browsers that don't support afterprint)
      setTimeout(function () {
        if (bioDetail && bioDetail.hasAttribute('open')) {
          bioDetail.removeAttribute('open');
        }
      }, 2000);
    });
  }

  // ==========================================
  // 1. THEME — Dark Mode
  // ==========================================
  const THEME_KEY = 'chengxi-theme';
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');

  function getSystemTheme() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      if (themeIcon) themeIcon.innerHTML = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>';
    } else {
      document.documentElement.removeAttribute('data-theme');
      if (themeIcon) themeIcon.innerHTML = '<circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>';
    }
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem(THEME_KEY, next);
  }

  // Init theme
  const savedTheme = localStorage.getItem(THEME_KEY);
  applyTheme(savedTheme || getSystemTheme());

  // Listen for system changes (when user hasn't manually set)
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
    if (!localStorage.getItem(THEME_KEY)) {
      applyTheme(e.matches ? 'dark' : 'light');
    }
  });

  // Toggle button
  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }

  // ==========================================
  // 2. HERO STAGGERED ANIMATION
  // ==========================================
  const heroName = document.querySelector('.hero-name');
  const heroTagline = document.querySelector('.site-header .tagline');

  [heroName, heroTagline].forEach(function (el, i) {
    if (!el) return;
    el.style.opacity = '0';
    el.style.transform = 'translateY(14px)';
    el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
    setTimeout(function () {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 100 + i * 140);
  });

  // ==========================================
  // 3. SCROLL REVEAL
  // ==========================================
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -40px 0px', threshold: 0.05 }
  );

  document.querySelectorAll('[data-reveal]').forEach(el => revealObserver.observe(el));

  // ==========================================
  // 4. STAGGERED REVEAL for list items
  // ==========================================
  function staggerList(parentSelector, childSelector, staggerMs) {
    const parents = document.querySelectorAll(parentSelector);
    parents.forEach(parent => {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            const children = parent.querySelectorAll(childSelector);
            children.forEach((child, i) => {
              setTimeout(() => {
                child.style.opacity = '1';
                child.style.transform = 'translateY(0)';
              }, staggerMs * i);
            });
            observer.unobserve(parent);
          }
        },
        { rootMargin: '0px 0px -30px 0px', threshold: 0.03 }
      );
      observer.observe(parent);
    });
  }

  // Set initial state for animated children
  const animatedChildren = document.querySelectorAll(
    '.edu-item, .oss-item, .contact-item, .honor-item, .hobby-card, .plan-card'
  );
  animatedChildren.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(16px)';
    el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
  });

  staggerList('.edu-list', '.edu-item', 100);
  staggerList('.oss-list', '.oss-item', 100);
  staggerList('.contact-items', '.contact-item', 80);
  staggerList('.honors-list', '.honor-item', 100);
  staggerList('.hobbies-grid', '.hobby-card', 80);
  staggerList('.plan-grid', '.plan-card', 100);

  // ==========================================
  // 5. NAVIGATION — scroll hide/show
  // ==========================================
  const siteNav = document.querySelector('.site-nav');
  const scrollProgress = document.querySelector('.scroll-progress');
  let lastScrollY = window.scrollY;
  let navHidden = false;

  function updateNavOnScroll() {
    const scrollY = window.scrollY;
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;

    // Scroll direction & scrolled class
    if (siteNav) {
      if (scrollY > 30) {
        siteNav.classList.add('scrolled');
      } else {
        siteNav.classList.remove('scrolled');
      }

      if (scrollY > 120 && scrollY > lastScrollY && !navHidden) {
        siteNav.classList.add('nav-hidden');
        navHidden = true;
      } else if ((scrollY < lastScrollY || scrollY < 60) && navHidden) {
        siteNav.classList.remove('nav-hidden');
        navHidden = false;
      }
    }

    // Progress bar
    if (scrollProgress) {
      const progress = scrollHeight > 0 ? (scrollY / scrollHeight) * 100 : 0;
      scrollProgress.style.setProperty('--progress', progress + '%');
    }

    // Back to top
    const backToTop = document.querySelector('.back-to-top');
    if (backToTop) {
      if (scrollY > window.innerHeight * 0.6) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    }

    lastScrollY = scrollY;
  }

  window.addEventListener('scroll', updateNavOnScroll, { passive: true });

  // ==========================================
  // 6. BACK TO TOP
  // ==========================================
  const backToTopBtn = document.querySelector('.back-to-top');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ==========================================
  // 7. PROJECT MODAL — bilingual data
  // ==========================================
  const modalOverlay = document.getElementById('project-modal');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.getElementById('modal-close');

  const projectData = {
    'handy': {
      zh: {
        title: 'Handy 家用机器人',
        meta: '中国高校智能机器人创意大赛 · 省级二等奖 · 2025 · 项目负责人',
        image: 'assets/项目1.png',
        desc: '<p>设计并制作了一款多功能家用服务机器人，面向家庭场景提供智能化辅助服务。</p><p>硬件平台基于 <strong>NVIDIA Jetson AGX Xavier</strong> 边缘计算平台，搭载 <strong>ROS Noetic</strong> 机器人操作系统。底盘采用差速驱动方案，配备 <strong>EtherCAT 总线伺服电机</strong>，最高移动速度达 1.0m/s。搭载 6 自由度 <strong>OpenArm 机械臂</strong>，可实现精准抓取操作。</p><p>软件层面集成了 <strong>SLAM 自主导航</strong>、视觉识别定位与路径规划算法，并通过手机 APP 实现远程遥控与状态监控。系统还配备了 <strong>SOS 紧急呼叫</strong> 功能，确保使用安全。</p>',
        tags: []
      },
      en: {
        title: 'Handy — Home Service Robot',
        meta: 'China University Intelligent Robot Competition · Provincial 2nd Prize · 2025 · Project Lead',
        image: 'assets/项目1.png',
        desc: '<p>Designed and built a multi-functional home service robot for intelligent household assistance.</p><p>The hardware platform is based on the <strong>NVIDIA Jetson AGX Xavier</strong> edge computing platform, running <strong>ROS Noetic</strong>. The differential-drive chassis features <strong>EtherCAT bus servo motors</strong> with a top speed of 1.0 m/s. Equipped with a 6-DOF <strong>OpenArm robotic arm</strong> for precise grasping operations.</p><p>Software integration includes <strong>SLAM autonomous navigation</strong>, visual recognition and localization, path planning algorithms, and smartphone-based remote control with status monitoring. An <strong>SOS emergency call</strong> feature ensures operational safety.</p>',
        tags: []
      }
    },
    'smart-campus': {
      zh: {
        title: '智汇校园 — AI驱动的一站式校园活动服务平台',
        meta: '"华工杯"第二届AI应用创新大赛 · 2026 · 核心负责人',
        image: 'assets/项目二.png',
        desc: '<p>针对当前高校<strong>活动信息碎片化、报名流程繁琐、管理低效</strong>等痛点，设计并开发的智慧校园活动管理平台。立足武汉理工大学校园实际需求，依托 Web 端统一入口整合全校各类校园活动资源。</p><p>技术架构采用 <strong>Vue 3 + Vite</strong> 现代化前端技术栈，全程运用组件化开发思想，实现活动信息聚合、多维分类检索、在线报名、智能签到与个人中心全生命周期管理。引入 <strong>DeepSeek v4 Pro</strong> 进行 AI 辅助编程，以"人工主导架构、AI 落地细节"的协作模式完成 UI 组件库集成与工程化配置。</p><p>平台核心功能矩阵包括：<strong>全局活动大厅</strong>（卡片式信息聚合）、<strong>多维分类检索</strong>（按时间/学院/性质交叉过滤）、<strong>智能推荐引擎</strong>（个性化活动分发）、<strong>沉浸式个人中心</strong>（报名/签到/足迹追踪闭环）。</p>',
        tags: []
      },
      en: {
        title: 'Smart Campus — AI-Powered Campus Activity Platform',
        meta: '"Huagong Cup" 2nd AI Application Innovation Competition · 2026 · Core Lead',
        image: 'assets/项目二.png',
        desc: '<p>Designed and developed a smart campus activity management platform addressing the key challenges of <strong>fragmented event information, cumbersome registration, and inefficient management</strong> in universities. Built around the practical needs of WHUT campus, providing a unified web portal consolidating all campus activity resources.</p><p>The tech stack uses <strong>Vue 3 + Vite</strong> with component-driven architecture, enabling event information aggregation, multi-dimensional search and filtering, online registration, smart check-in, and a comprehensive personal center for full lifecycle management. <strong>DeepSeek v4 Pro</strong> was employed for AI-assisted programming in a "human-led architecture, AI-implements-details" collaboration model for UI component integration and build configuration.</p><p>Core feature matrix: <strong>Global Activity Hall</strong> (card-style information aggregation), <strong>Multi-dimensional Search</strong> (cross-filter by time/school/category), <strong>Smart Recommendation Engine</strong> (personalized event distribution), <strong>Immersive Personal Center</strong> (registration/check-in/history tracking loop).</p>',
        tags: []
      }
    },
    'topology': {
      zh: {
        title: '轮腿机器人结构设计',
        meta: '全国大学生机械工程创新创意大赛 · 国家一等奖 · 2026 · 第二负责人',
        image: 'assets/项目三.png',
        desc: '<p>设计了一款集成<strong>Mecanum轮式底盘</strong>与<strong>7自由度机械臂</strong>的轮腿复合机器人，面向复杂地形下的移动操作一体化任务。</p><p>底盘采用<strong>四麦克纳姆轮</strong>布局，具备360°全向移动能力；搭载7自由度串联机械臂，基于<strong>D-H参数法</strong>进行运动学建模与工作空间分析。主体结构选用<strong>铝合金/钛合金</strong>，关键部件采用<strong>CF/PEEK复合材料</strong>，在保证结构强度的同时实现轻量化目标。</p><p>完成整机结构设计、运动学仿真、关键零部件选型校核与工程图纸绘制，为轮腿复合机器人的工程实现提供了完整的设计方案。</p>',
        tags: []
      },
      en: {
        title: 'Wheel-Legged Robot Structural Design',
        meta: 'National Mechanical Engineering Innovation Competition · National 1st Prize · 2026 · Co-Lead',
        image: 'assets/项目三.png',
        desc: '<p>Designed a wheel-legged hybrid robot integrating a <strong>Mecanum wheel chassis</strong> with a <strong>7-DOF robotic arm</strong> for mobile manipulation tasks in complex terrains.</p><p>The chassis employs a <strong>four-Mecanum-wheel</strong> layout for 360° omnidirectional movement, while the 7-DOF serial manipulator is modeled using <strong>D-H parameter</strong> kinematics with workspace analysis. The main structure uses <strong>aluminum/titanium alloys</strong>, with <strong>CF/PEEK composite</strong> materials for critical components, ensuring structural integrity while achieving lightweight design goals.</p><p>Completed full structural design, kinematic simulation, key component selection and validation, and engineering drawing production, delivering a comprehensive design solution for wheel-legged hybrid robot implementation.</p>',
        tags: []
      }
    }
  };

  function renderProjectModal(projectKey) {
    var data = projectData[projectKey];
    if (!data || !modalOverlay || !modalBody) return;

    var d = data[currentLang] || data['zh'];

    var imageHTML = '';
    if (d.image) {
      imageHTML = '<div class="modal-image-wrap"><img src="' + d.image + '" alt="' + d.title + '" class="modal-image" /></div>';
    }

    var tagsHTML = '';
    if (d.tags && d.tags.length) {
      tagsHTML = '<div class="pub-links" style="margin-top:12px">' +
        d.tags.map(function (t) { return '<span class="pub-link">' + t + '</span>'; }).join('') +
        '</div>';
    }

    modalBody.innerHTML =
      imageHTML +
      '<h2 class="modal-title">' + d.title + '</h2>' +
      '<div class="modal-meta">' + d.meta + '</div>' +
      '<div class="modal-desc">' + d.desc + '</div>' +
      tagsHTML;
  }

  function openProjectModal(projectKey) {
    if (!projectData[projectKey] || !modalOverlay) return;
    modalOverlay.setAttribute('data-active-project', projectKey);
    renderProjectModal(projectKey);
    modalOverlay.classList.add('modal-open');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.remove('modal-open');
    document.body.style.overflow = '';
    modalOverlay.removeAttribute('data-active-project');
  }

  // Click project items
  document.querySelectorAll('.oss-item').forEach(function (item) {
    item.style.cursor = 'pointer';
    item.addEventListener('click', function () {
      var key = item.getAttribute('data-project');
      if (key) openProjectModal(key);
    });
  });

  // Close button
  if (modalClose) {
    modalClose.addEventListener('click', closeProjectModal);
  }

  // Click overlay background
  if (modalOverlay) {
    modalOverlay.addEventListener('click', function (e) {
      if (e.target === modalOverlay) closeProjectModal();
    });
  }

  // ESC key — handles both modals
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (modalOverlay && modalOverlay.classList.contains('modal-open')) {
        closeProjectModal();
      }
      var docM = document.getElementById('doc-modal');
      if (docM && docM.classList.contains('modal-open')) {
        closeDocModal();
      }
    }
  });

  // ==========================================
  // 8. FORM VALIDATION & SUBMISSION
  // ==========================================
  const contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    const nameInput = contactForm.querySelector('#form-name');
    const emailInput = contactForm.querySelector('#form-email');
    const messageInput = contactForm.querySelector('#form-message');
    const submitBtn = contactForm.querySelector('.form-submit');
    const submitText = submitBtn ? submitBtn.querySelector('.form-submit-text') : null;
    const submitLoader = submitBtn ? submitBtn.querySelector('.form-submit-loader') : null;

    function showError(input, message) {
      const field = input.closest('.form-field');
      const error = field ? field.querySelector('.form-error') : null;
      input.classList.add('invalid');
      input.classList.remove('valid');
      if (error) {
        error.textContent = message;
        error.classList.add('visible');
      }
    }

    function clearError(input) {
      const field = input.closest('.form-field');
      const error = field ? field.querySelector('.form-error') : null;
      input.classList.remove('invalid');
      input.classList.add('valid');
      if (error) {
        error.classList.remove('visible');
      }
    }

    function validateName() {
      const val = nameInput.value.trim();
      if (!val) { showError(nameInput, t('form.error.nameRequired')); return false; }
      if (val.length < 2) { showError(nameInput, t('form.error.nameShort')); return false; }
      clearError(nameInput);
      return true;
    }

    function validateEmail() {
      const val = emailInput.value.trim();
      if (!val) { showError(emailInput, t('form.error.emailRequired')); return false; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) { showError(emailInput, t('form.error.emailInvalid')); return false; }
      clearError(emailInput);
      return true;
    }

    function validateMessage() {
      const val = messageInput.value.trim();
      if (!val) { showError(messageInput, t('form.error.msgRequired')); return false; }
      if (val.length < 10) { showError(messageInput, t('form.error.msgShort')); return false; }
      clearError(messageInput);
      return true;
    }

    // Live validation on blur
    if (nameInput) nameInput.addEventListener('blur', validateName);
    if (emailInput) emailInput.addEventListener('blur', validateEmail);
    if (messageInput) messageInput.addEventListener('blur', validateMessage);

    // Clear errors on input
    [nameInput, emailInput, messageInput].forEach(function (input) {
      if (!input) return;
      input.addEventListener('input', function () {
        if (input.classList.contains('invalid')) {
          clearError(input);
        }
      });
    });

    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const isNameValid = validateName();
      const isEmailValid = validateEmail();
      const isMsgValid = validateMessage();

      if (!isNameValid || !isEmailValid || !isMsgValid) return;

      // Simulate sending
      if (submitBtn) submitBtn.disabled = true;
      if (submitText) submitText.hidden = true;
      if (submitLoader) submitLoader.hidden = false;

      setTimeout(function () {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.style.background = '#16a34a';
        }
        if (submitText) {
          submitText.hidden = false;
          submitText.textContent = t('form.success');
        }
        if (submitLoader) submitLoader.hidden = true;

        setTimeout(function () {
          if (submitBtn) {
            submitBtn.style.background = '';
          }
          if (submitText) {
            submitText.textContent = t('form.reset');
          }
          contactForm.reset();
          [nameInput, emailInput, messageInput].forEach(function (input) {
            if (input) input.classList.remove('valid', 'invalid');
          });
        }, 3000);
      }, 1200);
    });
  }

  // ==========================================
  // 9. DOCUMENT SELECTOR MODAL — bilingual
  // ==========================================
  var docModal = document.getElementById('doc-modal');
  var docModalCard = document.getElementById('doc-modal-card');
  var docModalClose = document.getElementById('doc-modal-close');
  var docSelectorView = document.getElementById('doc-selector-view');
  var docPreviewView = document.getElementById('doc-preview-view');
  var docPreviewContent = document.getElementById('doc-preview-content');
  var docBackBtn = document.getElementById('doc-back-btn');
  var docModalTitle = document.getElementById('doc-modal-title');
  var docSelectorGrid = document.getElementById('doc-selector-grid');

  var docProjects = {
    'handy': {
      zh: {
        title: 'Handy 家用机器人',
        items: [
          {
            icon: '📄',
            name: '设计书',
            desc: '查看项目设计方案、<br/>技术参数与结构说明',
            url: 'assets/Handy家用机器人.pdf',
            type: 'pdf'
          },
          {
            icon: '📊',
            name: 'PPT',
            desc: '查看项目答辩演示文稿、<br/>成果展示与总结汇报',
            url: 'assets/主题一_自制实物组_车辆2402王佳卓_Handy家用机器人(1).pdf',
            type: 'pdf'
          }
        ]
      },
      en: {
        title: 'Handy — Home Service Robot',
        items: [
          {
            icon: '📄',
            name: 'Design Doc',
            desc: 'View project design specifications,<br/>technical parameters & structure details',
            url: 'assets/Handy家用机器人.pdf',
            type: 'pdf'
          },
          {
            icon: '📊',
            name: 'Slides',
            desc: 'View presentation slides,<br/>results showcase & project summary',
            url: 'assets/主题一_自制实物组_车辆2402王佳卓_Handy家用机器人(1).pdf',
            type: 'pdf'
          }
        ]
      }
    },
    'smart-campus': {
      zh: {
        title: '智汇校园',
        items: [
          {
            icon: '🎬',
            name: '演示视频',
            desc: '查看项目功能演示、<br/>界面操作与流程展示',
            url: 'assets/项目二视频.mp4',
            type: 'video'
          },
          {
            icon: '📄',
            name: '项目文档',
            desc: '查看项目设计文档、<br/>技术方案与实现细节',
            url: 'assets/项目二文档.pdf',
            type: 'pdf'
          }
        ]
      },
      en: {
        title: 'Smart Campus',
        items: [
          {
            icon: '🎬',
            name: 'Demo Video',
            desc: 'View feature demonstration,<br/>UI walkthrough & workflow showcase',
            url: 'assets/项目二视频.mp4',
            type: 'video'
          },
          {
            icon: '📄',
            name: 'Project Docs',
            desc: 'View design documentation,<br/>technical approach & implementation details',
            url: 'assets/项目二文档.pdf',
            type: 'pdf'
          }
        ]
      }
    },
    'topology': {
      zh: {
        title: '轮腿机器人结构设计',
        items: [
          {
            icon: '📄',
            name: '项目文档',
            desc: '查看轮腿机器人设计文档、<br/>技术方案与实现细节',
            url: 'assets/轮腿机器人.pdf',
            type: 'pdf'
          },
          {
            icon: '🎬',
            name: '演示视频',
            desc: '查看项目功能演示、<br/>实验过程与结果展示',
            url: 'assets/6月9日(1).mp4',
            type: 'video'
          }
        ]
      },
      en: {
        title: 'Wheel-Legged Robot Structural Design',
        items: [
          {
            icon: '📄',
            name: 'Project Docs',
            desc: 'View wheel-legged robot design documentation,<br/>technical approach & implementation details',
            url: 'assets/轮腿机器人.pdf',
            type: 'pdf'
          },
          {
            icon: '🎬',
            name: 'Demo Video',
            desc: 'View project demonstration,<br/>experiment process & results showcase',
            url: 'assets/6月9日(1).mp4',
            type: 'video'
          }
        ]
      }
    }
  };

  function renderDocSelector(projectKey) {
    var project = docProjects[projectKey];
    if (!project) return;

    var p = project[currentLang] || project['zh'];

    // Set title
    if (docModalTitle) docModalTitle.textContent = p.title;

    // Build selector items
    if (docSelectorGrid) {
      var html = '';
      p.items.forEach(function (item) {
        html +=
          '<button class="doc-option" data-doc-url="' + item.url + '" data-doc-name="' + item.name + '" data-doc-type="' + item.type + '">' +
            '<div class="doc-option-icon">' + item.icon + '</div>' +
            '<div class="doc-option-title">' + item.name + '</div>' +
            '<div class="doc-option-desc">' + item.desc + '</div>' +
          '</button>';
      });
      docSelectorGrid.innerHTML = html;

      // Bind click events to new buttons
      docSelectorGrid.querySelectorAll('.doc-option').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var url = this.getAttribute('data-doc-url');
          var name = this.getAttribute('data-doc-name');
          var type = this.getAttribute('data-doc-type');
          showDocPreview(url, name, type);
        });
      });
    }
  }

  function openDocModal(projectKey) {
    if (!docModal || !docProjects[projectKey]) return;

    docModal.setAttribute('data-active-doc-project', projectKey);
    renderDocSelector(projectKey);

    // Reset to selector view
    if (docSelectorView) docSelectorView.style.display = '';
    if (docPreviewView) docPreviewView.style.display = 'none';
    if (docPreviewContent) docPreviewContent.innerHTML = '';
    if (docModalCard) docModalCard.classList.remove('doc-previewing');
    docModal.classList.add('modal-open');
    document.body.style.overflow = 'hidden';
  }

  function closeDocModal() {
    if (!docModal) return;
    docModal.classList.remove('modal-open');
    document.body.style.overflow = '';
    docModal.removeAttribute('data-active-doc-project');
  }

  function showDocPreview(url, name, type) {
    if (!docSelectorView || !docPreviewView || !docPreviewContent) return;

    if (docModalCard) docModalCard.classList.add('doc-previewing');
    docSelectorView.style.display = 'none';
    docPreviewView.style.display = 'flex';

    if (type === 'video') {
      docPreviewContent.innerHTML =
        '<video controls style="width:100%;height:100%;display:block;background:#000;">' +
          '<source src="' + url + '" type="video/mp4">' +
        '</video>';
    } else if (type === 'pdf') {
      docPreviewContent.innerHTML = '<iframe src="' + url + '" title="' + name + '"></iframe>';
    } else {
      var ext = url.split('.').pop().toUpperCase();
      var downloadLabel = t('doc.download');
      docPreviewContent.innerHTML =
        '<div class="doc-preview-fallback">' +
          '<div class="doc-option-icon">📁</div>' +
          '<div class="doc-preview-name">' + name + '</div>' +
          '<p class="doc-preview-note">' + ext + ' 文件无法在浏览器中直接预览。<br/>请下载后用本地应用打开。</p>' +
          '<a class="doc-download-btn" href="' + url + '" download>' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>' +
            downloadLabel +
          '</a>' +
        '</div>';
    }
  }

  // Trigger buttons
  document.querySelectorAll('[data-doc-trigger]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var key = this.getAttribute('data-doc-trigger');
      openDocModal(key);
    });
  });

  // Back button
  if (docBackBtn) {
    docBackBtn.addEventListener('click', function () {
      if (docModalCard) docModalCard.classList.remove('doc-previewing');
      if (docSelectorView) docSelectorView.style.display = '';
      if (docPreviewView) docPreviewView.style.display = 'none';
      if (docPreviewContent) docPreviewContent.innerHTML = '';
    });
  }

  // Close button
  if (docModalClose) {
    docModalClose.addEventListener('click', closeDocModal);
  }

  // Click overlay background
  if (docModal) {
    docModal.addEventListener('click', function (e) {
      if (e.target === docModal) closeDocModal();
    });
  }

})();
