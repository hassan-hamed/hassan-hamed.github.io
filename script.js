/* ==========================================================================
   HASSAN HAMED — EXECUTIVE PORTFOLIO INTERACTIVE ENGINE
   Features:
   - Dark/Light Theme Engine + System Sync
   - Full EN / AR Bilingual Switcher with RTL Layout Support
   - Interactive Scientific Particle & Orbital Field Canvas (Hero)
   - Role Typing Rotator, Interactive Code Inspector, Live GitHub Count
   - Skill & Project Filtering + Rich Case Study Modal
   - Executive ATS-Friendly Printable CV Exporter
   - Honest Direct Gmail / mailto Composer + One-Click Clipboard Copy
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. INTERNATIONALIZATION DICTIONARY (EN / AR)
     ------------------------------------------------------------------------ */
  const I18N = {
    en: {
      skip: 'Skip to main content',
      'brand.sub': 'Physics & CS · Data Science',
      'nav.home': 'Home',
      'nav.about': 'About',
      'nav.skills': 'Skills',
      'nav.projects': 'Projects',
      'nav.education': 'Education',
      'nav.contact': 'Contact',
      'nav.resume': 'Resume',
      'hero.status': 'Open to Data Science & Python Roles',
      'hero.location': 'Damietta, Egypt',
      'hero.greeting': "Hi, I'm",
      'hero.name': 'Hassan <span class="accent-gradient">Hamed</span>',
      'hero.summary':
        'Physics &amp; Computer Science graduate (<strong>Very Good</strong>, Damietta University) bridging first-principles mathematical rigor with practical Python software engineering, statistical analysis, and relational data design.',
      'hero.ctaProjects': 'Explore Projects',
      'hero.ctaCv': 'Preview & Print CV',
      'hero.ctaContact': 'Contact Me',
      'hero.chip1Title': 'Data Science & Python',
      'hero.chip2Title': 'B.Sc. Physics & CS',
      'hero.chip2Sub': 'Very Good · Damietta Univ.',
      'metrics.degreeLabel': 'Academic Honor',
      'metrics.degreeVal': 'Very Good',
      'metrics.degreeMeta': 'Dual-Major B.Sc. Physics & CS',
      'metrics.reposLabel': 'Open-Source Code',
      'metrics.reposUnit': 'Projects',
      'metrics.reposMeta': 'Python, Graphics, Datasets & Web',
      'metrics.stackLabel': 'Analytical Stack',
      'metrics.focusLabel': 'Current Track',
      'metrics.focusVal': 'Data Science',
      'metrics.focusMeta': 'Analytics · Modeling · ML Foundations',
      'about.tag': 'Background & Philosophy',
      'about.title': 'Bridging <span class="accent-gradient">Scientific Rigor</span> &amp; Code',
      'about.subtitle':
        'Combining theoretical physics discipline, statistical reasoning, and practical software craftsmanship to extract clarity from complex problems.',
      'about.p1':
        'I\'m <strong>Hassan Hamed</strong>, a <strong>Physics &amp; Computer Science graduate</strong> from the Faculty of Science, Damietta University, graduating with a <strong>"Very Good"</strong> grade.',
      'about.p2':
        'My dual-major training shaped how I think about data and systems: approach every challenge from first principles, validate assumptions with mathematical and statistical evidence, and build clean, reproducible software to test ideas in the real world.',
      'about.p3':
        'Today, I\'m focused on <strong>Data Science, Data Analysis, and Python Engineering</strong>—working across exploratory datasets with Pandas &amp; NumPy, building interactive vector-graphics and GUI applications (like <em>Spider-Clock</em> and <em>Qr-Generator</em>), designing normalized relational databases, and strengthening my Machine Learning foundations.',
      'about.pillar1Title': 'First-Principles Analysis',
      'about.pillar1Desc': 'Decomposing complex phenomena into measurable mathematical and computational models.',
      'about.pillar2Title': 'Modular Python Engineering',
      'about.pillar2Desc': 'Writing tested, maintainable desktop tools, procedural graphics, and analytical scripts.',
      'about.pillar3Title': 'Data & Statistical Insight',
      'about.pillar3Desc': 'Turning raw tabular datasets into clean pipelines, clear visualizations, and decisions.',
      'about.pillar4Title': 'Structured Data Architecture',
      'about.pillar4Desc': 'Designing normalized ER diagrams, relational constraints, and expressive SQL queries.',
      'skills.tag': 'Technical Ecosystem',
      'skills.title': 'Skills &amp; <span class="accent-gradient">Capabilities</span>',
      'skills.subtitle':
        'Organized by engineering domain and practical usage—focused on real deliverables rather than arbitrary percentages.',
      'skills.tabAll': 'All Domains',
      'skills.tabDs': 'Data Science & Math',
      'skills.tabEng': 'Python & Software',
      'skills.tabDbWeb': 'Databases & Web',
      'skills.tabTools': 'Scientific & Workflow',
      'tier.core': 'Core Focus',
      'tier.proficient': 'Proficient',
      'tier.growing': 'Actively Advancing',
      'skills.c1Title': 'Data Analysis & Visualization',
      'skills.c1Desc': 'Cleaning structured datasets, exploratory data analysis (EDA), summary statistics, and clear visual storytelling.',
      'skills.c2Title': 'Mathematical & Statistical Modeling',
      'skills.c2Desc': 'Grounded in university physics & mathematics: linear algebra, calculus, probability, differential equations, and hypothesis reasoning.',
      'skills.c3Title': 'Machine Learning Foundations',
      'skills.c3Desc': 'Feature preparation, supervised/unsupervised concepts, model evaluation metrics, and disciplined experimentation.',
      'skills.c4Title': 'Python Engineering & Desktop Apps',
      'skills.c4Desc': 'Modular Python architecture, automated unit testing, vector graphics, procedural audio synthesis, and desktop GUIs.',
      'skills.c5Title': 'Relational Databases & SQL',
      'skills.c5Desc': 'Entity-Relationship modeling (ERD), relational schema normalization, primary/foreign key integrity, and structured SQL queries.',
      'skills.c6Title': 'Front-End Web & HTML5 Canvas',
      'skills.c6Desc': 'Semantic responsive interfaces, modern CSS design systems, interactive JavaScript, and HTML5 Canvas creative graphics.',
      'skills.c7Title': 'Version Control & Dev Workflow',
      'skills.c7Desc': 'Clean Git branching, collaborative GitHub workflows, reproducible repository documentation, and shell utilities.',
      'skills.c8Title': 'Scientific Documentation & Soft Skills',
      'skills.c8Desc': 'Typesetting mathematical papers, writing clear technical READMEs, structured problem solving, and cross-functional collaboration.',
      'projects.tag': 'Selected Engineering Work',
      'projects.title': 'Featured <span class="accent-gradient">Projects</span>',
      'projects.subtitle':
        'Real repositories and applied academic systems spanning Python engineering, Data Science datasets, database architecture, and interactive web graphics.',
      'projects.tabAll': 'All Projects (6)',
      'projects.tabPython': 'Python & Desktop',
      'projects.tabData': 'Data Science',
      'projects.tabDb': 'Database & SQL',
      'projects.tabWeb': 'Web & Canvas',
      'projects.flagship': 'Flagship Project',
      'projects.caseStudy': 'Case Study',
      'projects.viewRepo': 'GitHub Repo',
      'projects.viewProfile': 'GitHub Profile',
      'projects.details': 'Architecture & Details',
      'projects.detailsShort': 'Details',
      'projects.p1Title': 'Spider-Clock — Steampunk Mechanical Desktop Clock',
      'projects.p1Desc':
        'Modular Python desktop application rendering interlocking cubic-Bezier SVG gears at 60 FPS with PyCairo & Pygame, paired with procedural NumPy escapement sound synthesis, damped spider physics, 5 color themes, alarm, timer, and automated unit tests.',
      'projects.p2Title': 'Data Science Practice Hub & Datasets',
      'projects.p2Desc':
        'Curated multi-format dataset collection (CSV, XLSX, TXT, ZIP) structured for hands-on Pandas wrangling, statistical exploration, and reproducible NumPy analytical exercises.',
      'projects.p3Title': 'QR Code Generator Desktop App',
      'projects.p3Desc':
        'Desktop GUI application built with Python & Tkinter for generating and exporting student/ID QR codes as crisp PNG assets, with speech recognition and pyttsx3 voice feedback integration.',
      'projects.p4Title': 'Hotel Management Relational Database',
      'projects.p4Desc':
        'Normalized relational database blueprint with complete Entity-Relationship Diagrams (ERD), referential constraints, booking workflows, billing tables, and analytical SQL queries.',
      'projects.p5Title': 'Strong Password Generator',
      'projects.p5Desc':
        'Security-oriented Python utility for generating high-entropy random passwords with customizable character sets, exclusion rules, strength evaluation, and algorithmic text conversion.',
      'projects.p6Title': 'Creative Canvas & Visual QR Lab',
      'projects.p6Desc':
        'Interactive dark-mode HTML5 Canvas creative coding experiments and visual QR showcase exploring responsive UI architecture, animations, and clean vanilla JavaScript.',
      'edu.tag': 'Academic Credentials',
      'edu.title': 'Education &amp; <span class="accent-gradient">Applied Foundation</span>',
      'edu.subtitle': 'An intensive dual-major degree blending mathematical physics with computer science fundamentals.',
      'edu.univ': 'Damietta University',
      'edu.faculty': 'Faculty of Science · Damietta, Egypt',
      'edu.degree': 'Bachelor of Science (B.Sc.) in Physics & Computer Science',
      'edu.dates': 'Oct 2020 — Jul 2024',
      'edu.grade': 'Grade: Very Good',
      'edu.desc':
        'Completed a rigorous dual-major curriculum integrating theoretical & experimental physics with core computer science. Developed fluency in quantitative analysis, differential equations, statistical reasoning, data structures, relational database design, and software implementation.',
      'edu.courseworkLabel': 'KEY COURSEWORK',
      'edu.cw1': 'Mathematical Modeling',
      'edu.cw2': 'Differential Equations',
      'edu.cw3': 'Probability & Statistics',
      'edu.cw4': 'Data Structures & Algorithms',
      'edu.cw5': 'Database Management Systems',
      'edu.cw6': 'Quantum & Classical Physics',
      'edu.cw7': 'Software Engineering',
      'exp.e1Title': 'Scientific Research Methodology',
      'exp.e1Desc': 'Applied empirical verification, quantitative modeling, and structured hypothesis testing across physics labs and computational assignments.',
      'exp.e2Title': 'Computational Application Building',
      'exp.e2Desc': 'Translated abstract algorithms and mathematical formulas into working Python software, desktop tools, and normalized relational schemas.',
      'exp.e3Title': 'Technical Documentation & Collaboration',
      'exp.e3Desc': 'Managed independent and team deliverables with Git/GitHub version control, LaTeX/Overleaf technical reports, and structured presentations.',
      'why.title': 'Why Teams Choose to Work With Me',
      'why.sub': 'A distinct blend of scientific depth and practical engineering execution.',
      'why.v1Title': 'Analytical Depth',
      'why.v1Desc': 'Trained to question noise, verify assumptions, and spot underlying mathematical patterns.',
      'why.v2Title': 'Clean Execution',
      'why.v2Desc': 'I ship modular, readable, unit-tested Python code—not fragile one-off scripts.',
      'why.v3Title': 'Evidence-Driven',
      'why.v3Desc': 'Every insight is backed by structured queries, clear visualizations, and reproducible logic.',
      'why.v4Title': 'Fast, Curious Learner',
      'why.v4Desc': 'Relentlessly leveling up across ML, analytics engineering, and modern Python tooling.',
      'contact.tag': "Let's Connect",
      'contact.title': 'Start a <span class="accent-gradient">Conversation</span>',
      'contact.subtitle':
        'Open to Data Analyst, Junior Data Scientist, and Python Developer roles—full-time, remote, or collaborative projects.',
      'contact.email': 'Email',
      'contact.phone': 'Phone / WhatsApp',
      'contact.formTitle': 'Direct Email Composer',
      'contact.formNote': 'Compose your message below—clicking send opens a pre-filled Gmail draft directly to Hassan (or copies it to your clipboard).',
      'contact.t1': 'Job Opportunity',
      'contact.t2': 'Python Project',
      'contact.t3': 'Collaboration',
      'contact.nameLabel': 'Your Name',
      'contact.emailLabel': 'Your Email',
      'contact.subjectLabel': 'Subject',
      'contact.msgLabel': 'Message',
      'contact.sendGmail': 'Send via Gmail',
      'contact.sendMailApp': 'Mail App',
      'footer.copy': '© 2026 Hassan Hamed · Crafted with Precision',
      'modal.highlights': 'Key Engineering Highlights',
      'modal.openRepo': 'View Source on GitHub',
      'modal.close': 'Close',
      'cv.modalTitle': 'Curriculum Vitae — Executive Preview',
      'cv.modalSub': 'ATS-clean A4 print layout · Save directly as PDF via browser print dialog',
      'cv.printBtn': 'Print / Save PDF',
    },
    ar: {
      skip: 'تخطي إلى المحتوى الرئيسي',
      'brand.sub': 'فيزياء وعلوم حاسب · علوم البيانات',
      'nav.home': 'الرئيسية',
      'nav.about': 'عني',
      'nav.skills': 'المهارات',
      'nav.projects': 'المشاريع',
      'nav.education': 'التعليم',
      'nav.contact': 'تواصل معي',
      'nav.resume': 'السيرة الذاتية',
      'hero.status': 'متاح لفرص علوم البيانات وتطوير بايثون',
      'hero.location': 'دمياط، مصر',
      'hero.greeting': 'مرحباً، أنا',
      'hero.name': 'حسن <span class="accent-gradient">حامد</span>',
      'hero.summary':
        'خريج <strong>فيزياء وعلوم حاسب</strong> بتقدير <strong>جيد جداً</strong> من جامعة دمياط؛ أجمع بين الصرامة الرياضية والتحليل الفيزيائي وبين هندسة البرمجيات بلغة بايثون، وتحليل البيانات، وتصميم قواعد البيانات العلائقية.',
      'hero.ctaProjects': 'استعرض المشاريع',
      'hero.ctaCv': 'معاينة وطباعة CV',
      'hero.ctaContact': 'تواصل معي',
      'hero.chip1Title': 'علوم البيانات وبايثون',
      'hero.chip2Title': 'بكالوريوس فيزياء وعلوم حاسب',
      'hero.chip2Sub': 'تقدير جيد جداً · جامعة دمياط',
      'metrics.degreeLabel': 'التقدير الأكاديمي',
      'metrics.degreeVal': 'جيد جداً',
      'metrics.degreeMeta': 'بكالوريوس مزدوج فيزياء وعلوم حاسب',
      'metrics.reposLabel': 'مشاريع مفتوحة المصدر',
      'metrics.reposUnit': 'مشاريع',
      'metrics.reposMeta': 'بايثون، رسوميات، بيانات وويب',
      'metrics.stackLabel': 'البيئة التحليلية',
      'metrics.focusLabel': 'المسار الحالي',
      'metrics.focusVal': 'علوم البيانات',
      'metrics.focusMeta': 'تحليل · نمذجة · أساسيات تعلم الآلة',
      'about.tag': 'نبذة وفلسفة العمل',
      'about.title': 'الجمع بين <span class="accent-gradient">الدقة العلمية</span> والبرمجة',
      'about.subtitle':
        'توظيف منهجية الفيزياء النظرية والتفكير الإحصائي وهندسة البرمجيات العملية لتحويل المشكلات المعقدة إلى حلول واضحة.',
      'about.p1':
        'أنا <strong>حسن حامد</strong>، خريج <strong>كلية العلوم — جامعة دمياط</strong> في التخصص المزدوج <strong>الفيزياء وعلوم الحاسب</strong> بتقدير <strong>«جيد جداً»</strong>.',
      'about.p2':
        'صقلَت دراستي المزدوجة طريقتي في التعامل مع البيانات والأنظمة: تحليل كل مشكلة من مبادئها الأولى، والتحقق من الافتراضات بالأدلة الرياضية والإحصائية، وبناء برمجيات نظيفة وقابلة للاختبار لإثبات الأفكار عملياً.',
      'about.p3':
        'أركّز حالياً على <strong>علوم البيانات، وتحليل البيانات، وتطوير تطبيقات بايثون</strong> — بدءاً من استكشاف البيانات باستخدام Pandas و NumPy، مروراً بتطوير تطبيقات سطح مكتب ورسوم متجهة احترافية (مثل <em>Spider-Clock</em> و <em>Qr-Generator</em>)، وتصميم قواعد البيانات العلائقية، وصولاً إلى ترسيخ أساسيات تعلم الآلة.',
      'about.pillar1Title': 'تحليل من المبادئ الأولى',
      'about.pillar1Desc': 'تفكيك المشكلات المركّبة إلى نماذج رياضية وحاسوبية قابلة للقياس والتحقق.',
      'about.pillar2Title': 'هندسة بايثون المعيارية',
      'about.pillar2Desc': 'كتابة تطبيقات سطح مكتب وأدوات ورسوميات منظمة وقابلة للصيانة مع اختبارات وحدات.',
      'about.pillar3Title': 'رؤى بيانات وإحصاء',
      'about.pillar3Desc': 'تحويل مجموعات البيانات الخام إلى مسارات تحليل واضحة ورسوم بيانية تدعم القرار.',
      'about.pillar4Title': 'هندسة قواعد البيانات',
      'about.pillar4Desc': 'تصميم مخططات ER معيارية وقيود تكامل علائقية واستعلامات SQL دقيقة.',
      'skills.tag': 'المنظومة التقنية',
      'skills.title': 'المهارات <span class="accent-gradient">والكفاءات</span>',
      'skills.subtitle':
        'مُصنّفة حسب المجال الهندسي والتطبيق العملي الفعلي، بدلاً من النسب المئوية العشوائية.',
      'skills.tabAll': 'جميع المجالات',
      'skills.tabDs': 'علوم البيانات والرياضيات',
      'skills.tabEng': 'بايثون والبرمجيات',
      'skills.tabDbWeb': 'قواعد البيانات والويب',
      'skills.tabTools': 'الأدوات العلمية وسير العمل',
      'tier.core': 'تركيز أساسي',
      'tier.proficient': 'إتقان عملي',
      'tier.growing': 'تطوير مستمر',
      'skills.c1Title': 'تحليل البيانات وتصويرها',
      'skills.c1Desc': 'تنظيف البيانات المهيكلة، التحليل الاستكشافي (EDA)، الإحصاء الوصفي، وبناء رسوم بيانية واضحة.',
      'skills.c2Title': 'النمذجة الرياضية والإحصائية',
      'skills.c2Desc': 'أساس جامعي متين في الجبر الخطي والتفاضل والاحتمالات والمعادلات التفاضلية والتفكير الإحصائي.',
      'skills.c3Title': 'أساسيات تعلم الآلة',
      'skills.c3Desc': 'تجهيز الخصائص، مفاهيم التعلم الخاضع وغير الخاضع للإشراف، ومقاييس تقييم النماذج.',
      'skills.c4Title': 'هندسة بايثون وتطبيقات سطح المكتب',
      'skills.c4Desc': 'هيكلة حزم بايثون المعيارية، اختبارات الوحدات، الرسوم المتجهة، توليد الصوت برمجياً، والواجهات الرسومية.',
      'skills.c5Title': 'قواعد البيانات العلائقية و SQL',
      'skills.c5Desc': 'نمذجة الكيانات والعلاقات (ERD)، تطبيع الجداول، سلامة المفاتيح، وكتابة استعلامات SQL.',
      'skills.c6Title': 'تطوير الواجهات و HTML5 Canvas',
      'skills.c6Desc': 'واجهات متجاوبة دلالية، أنظمة تصميم CSS حديثة، JavaScript تفاعلية، ورسوم Canvas الإبداعية.',
      'skills.c7Title': 'إدارة الإصدارات وسير العمل',
      'skills.c7Desc': 'إدارة الفروع في Git، العمل التعاوني على GitHub، توثيق المشاريع، وأدوات سطر الأوامر.',
      'skills.c8Title': 'التوثيق العلمي والمهارات المهنية',
      'skills.c8Desc': 'تنسيق الأوراق الرياضية عبر LaTeX، كتابة توثيق تقني احترافي، حل المشكلات، والعمل الجماعي.',
      'projects.tag': 'أعمال ومشاريع مختارة',
      'projects.title': 'أبرز <span class="accent-gradient">المشاريع</span>',
      'projects.subtitle':
        'مستودعات حقيقية على GitHub وأنظمة تطبيقية تغطي هندسة بايثون، بيانات التحليل، قواعد البيانات، والواجهات التفاعلية.',
      'projects.tabAll': 'الكل (6)',
      'projects.tabPython': 'بايثون وسطح المكتب',
      'projects.tabData': 'علوم البيانات',
      'projects.tabDb': 'قواعد البيانات',
      'projects.tabWeb': 'الويب و Canvas',
      'projects.flagship': 'المشروع الأبرز',
      'projects.caseStudy': 'دراسة الحالة',
      'projects.viewRepo': 'كود GitHub',
      'projects.viewProfile': 'حساب GitHub',
      'projects.details': 'الهندسة والتفاصيل',
      'projects.detailsShort': 'التفاصيل',
      'projects.p1Title': 'Spider-Clock — الساعة العنكبوتية الميكانيكية',
      'projects.p1Desc':
        'تطبيق سطح مكتب معياري ببايثون يرسم تروساً متجهة دقيقة بـ PyCairo و Pygame بسرعة 60 إطاراً في الثانية، مع صوت ميكانيكي مولد برمجياً عبر NumPy، وفيزياء عنكبوت تفاعلية، و5 ثيمات لونية، ومنبّه ومؤقّت، واختبارات وحدات آلية.',
      'projects.p2Title': 'مستودع بيانات وممارسات علوم البيانات',
      'projects.p2Desc':
        'مجموعة منتقاة من ملفات البيانات بصيغ متعددة (CSV و XLSX و TXT و ZIP) مصممة للتدريب العملي على تنظيف البيانات والتحليل الاستكشافي باستخدام Pandas و NumPy.',
      'projects.p3Title': 'تطبيق سطح مكتب لتوليد رموز QR',
      'projects.p3Desc':
        'تطبيق بواجهة رسومية مبني بلغة Python و Tkinter لتوليد وحفظ رموز QR لبيانات الطلاب والهويات كصور PNG عالية الدقة، مع دمج الإدخال الصوتي والتأكيد السمعي بـ pyttsx3.',
      'projects.p4Title': 'نظام قاعدة بيانات إدارة الفنادق',
      'projects.p4Desc':
        'تصميم شامل لقاعدة بيانات علائقية مطبّعة (3NF) مع مخططات ER كاملة، وقيود العلاقات، وإدارة الحجوزات والغرف والفواتير، واستعلامات SQL تحليلية.',
      'projects.p5Title': 'مولّد كلمات المرور القوية',
      'projects.p5Desc':
        'أداة بايثون أمنية لتوليد كلمات مرور عشوائية عالية الإنتروبيا مع تخصيص الأحرف والرموز، واستبعاد المحارف المتشابهة، وتقييم قوة كلمة المرور.',
      'projects.p6Title': 'مختبر HTML5 Canvas ورموز QR البصرية',
      'projects.p6Desc':
        'تجارب برمجة إبداعية تفاعلية بالوضع الليلي باستخدام HTML5 Canvas و CSS3 و JavaScript لاستعراض التأثيرات البصرية وتصميم رموز QR التفاعلية.',
      'edu.tag': 'المؤهلات الأكاديمية',
      'edu.title': 'التعليم <span class="accent-gradient">والخبرة الأكاديمية</span>',
      'edu.subtitle': 'برنامج بكالوريوس مزدوج مكثّف يجمع بين الفيزياء الرياضية وأساسيات علوم الحاسب.',
      'edu.univ': 'جامعة دمياط',
      'edu.faculty': 'كلية العلوم · دمياط، مصر',
      'edu.degree': 'بكالوريوس العلوم في الفيزياء وعلوم الحاسب',
      'edu.dates': 'أكتوبر 2020 — يوليو 2024',
      'edu.grade': 'التقدير: جيد جداً',
      'edu.desc':
        'إتمام برنامج مزدوج يجمع بين الفيزياء النظرية والتجريبية وأساسيات علوم الحاسب، مع إتقان التحليل الكمي، والمعادلات التفاضلية، والتفكير الإحصائي، وهياكل البيانات، وتصميم قواعد البيانات، وهندسة البرمجيات.',
      'edu.courseworkLabel': 'أبرز المقررات الدراسية',
      'edu.cw1': 'النمذجة الرياضية',
      'edu.cw2': 'المعادلات التفاضلية',
      'edu.cw3': 'الاحتمالات والإحصاء',
      'edu.cw4': 'هياكل البيانات والخوارزميات',
      'edu.cw5': 'نظم قواعد البيانات',
      'edu.cw6': 'الفيزياء الكمية والكلاسيكية',
      'edu.cw7': 'هندسة البرمجيات',
      'exp.e1Title': 'منهجية البحث العلمي',
      'exp.e1Desc': 'تطبيق التحقق التجريبي والنمذجة الكمية واختبار الفرضيات بدقة في المختبرات والمشاريع الجامعية.',
      'exp.e2Title': 'بناء التطبيقات الحاسوبية',
      'exp.e2Desc': 'تحويل الخوارزميات والمعادلات المجردة إلى تطبيقات بايثون عملية وقواعد بيانات علائقية منظمة.',
      'exp.e3Title': 'التوثيق التقني والعمل التعاوني',
      'exp.e3Desc': 'إدارة المشاريع الفردية والجماعية عبر Git و GitHub وإعداد التقارير العلمية باستخدام LaTeX و Overleaf.',
      'why.title': 'لماذا تختار الفرق العمل معي؟',
      'why.sub': 'مزيج متوازن بين العمق العلمي والتنفيذ البرمجي العملي.',
      'why.v1Title': 'عمق تحليلي',
      'why.v1Desc': 'قدرة على تمييز الضوضاء من الإشارة، واختبار الفرضيات، واكتشاف الأنماط الرياضية في البيانات.',
      'why.v2Title': 'تنفيذ برمجي نظيف',
      'why.v2Desc': 'أكتب كود بايثون معياري مقروء ومختبر بوحدات اختبار، وليس مجرد سكربتات مؤقتة.',
      'why.v3Title': 'قرارات قائمة على الدليل',
      'why.v3Desc': 'كل استنتاج مدعوم باستعلامات دقيقة ورسوم بيانية واضحة ومنطق قابل لإعادة التحقق.',
      'why.v4Title': 'تعلّم سريع ومستمر',
      'why.v4Desc': 'تطوير متواصل في تعلم الآلة وهندسة التحليلات وأحدث أدوات بايثون.',
      'contact.tag': 'تواصل مباشر',
      'contact.title': 'ابدأ <span class="accent-gradient">محادثة</span>',
      'contact.subtitle':
        'متاح لفرص محلل بيانات، عالم بيانات مبتدئ، ومطور بايثون — دوام كامل أو عن بُعد أو مشاريع تعاونية.',
      'contact.email': 'البريد الإلكتروني',
      'contact.phone': 'الهاتف / واتساب',
      'contact.formTitle': 'مُنشئ الرسائل المباشر',
      'contact.formNote': 'اكتب رسالتك أدناه — سيفتح زر الإرسال مسودة Gmail جاهزة وموجّهة مباشرةً إلى حسن (مع إمكانية الإرسال عبر تطبيق البريد الافتراضي).',
      'contact.t1': 'فرصة عمل',
      'contact.t2': 'مشروع بايثون',
      'contact.t3': 'تعاون تقني',
      'contact.nameLabel': 'الاسم',
      'contact.emailLabel': 'بريدك الإلكتروني',
      'contact.subjectLabel': 'الموضوع',
      'contact.msgLabel': 'الرسالة',
      'contact.sendGmail': 'إرسال عبر Gmail',
      'contact.sendMailApp': 'تطبيق البريد',
      'footer.copy': '© 2026 حسن حامد · صُمم بأعلى درجات الدقة',
      'modal.highlights': 'أبرز النقاط الهندسية',
      'modal.openRepo': 'عرض الكود على GitHub',
      'modal.close': 'إغلاق',
      'cv.modalTitle': 'السيرة الذاتية — معاينة تنفيذية',
      'cv.modalSub': 'تنسيق A4 نظيف متوافق مع أنظمة ATS · احفظها PDF مباشرةً عبر الطباعة',
      'cv.printBtn': 'طباعة / حفظ PDF',
    },
  };

  /* ------------------------------------------------------------------------
     2. PROJECT CASE STUDIES (EN & AR)
     ------------------------------------------------------------------------ */
  const PROJECTS = {
    'spider-clock': {
      image: 'assets/spider_clock.jpg',
      repo: 'https://github.com/hassan-hamed/Spider-Clock',
      tech: ['Python 3', 'PyCairo', 'Pygame', 'NumPy Audio DSP', 'SVG Bezier Paths', 'unittest'],
      en: {
        category: 'FLAGSHIP · PYTHON VECTOR GRAPHICS & AUDIO DSP',
        title: 'Spider-Clock v2.0 — Steampunk Mechanical Desktop Clock',
        desc: 'A high-precision steampunk mechanical desktop clock engineered in Python. Refactored into a clean 6-module package with cubic-Bezier SVG vector gears, smart surface caching for locked 60 FPS performance, procedural NumPy escapement sound synthesis (zero external audio files), interactive mouse parallax, and automated unit tests.',
        highlights: [
          'Clean modular package structure (config, svg_paths, animation, audio, renderer, app) covered by unittest.',
          'Smart multi-layer Cairo caching (ambient radial glow, watchmaker calibration ticks, blurred deep gears) for silky 60 FPS.',
          'Procedural NumPy audio synthesis generating alternating tick-tock escapement clicks, hourly chimes, and alarm tones.',
          '5 curated themes (Amber Mechanical, Cyber Blue, Emerald Matrix, Crimson Arachnid, Violet Steampunk) + alarm, countdown timer, and PNG snapshots.',
        ],
      },
      ar: {
        category: 'المشروع الأبرز · بايثون ورسوم متجهة ومعالجة صوت',
        title: 'Spider-Clock v2.0 — الساعة العنكبوتية الميكانيكية',
        desc: 'تطبيق سطح مكتب تفاعلي لساعة ميكانيكية بطراز Steampunk مبني بلغة بايثون. تم تصميمه بهيكلة معيارية نظيفة من 6 وحدات لرسم تروس متجهة دقيقة بـ PyCairo، وتخزين مؤقت ذكي للطبقات للحفاظ على 60 إطاراً في الثانية، مع توليد الصوت الميكانيكي برمجياً بـ NumPy دون أي ملفات صوتية خارجية.',
        highlights: [
          'هيكلة معيارية احترافية (config, svg_paths, animation, audio, renderer, app) مدعومة باختبارات unittest.',
          'تخزين مؤقت ذكي للطبقات الثابتة والخلفية المموهة لتقليل استهلاك المعالج وثبات الأداء عند 60 FPS.',
          'توليد صوت تكة الساعة والجرس والمنبه برمجياً بالكامل باستخدام NumPy.',
          '5 ثيمات لونية احترافية، منبّه تفاعلي، مؤقّت تنازلي، تفاعل فيزيائي بالماوس مع العنكبوت، وحفظ لقطات شاشة PNG.',
        ],
      },
    },
    'data-science': {
      image: 'assets/data_science_hub.jpg',
      repo: 'https://github.com/hassan-hamed/Data-Science',
      tech: ['Python', 'Pandas', 'NumPy', 'CSV / XLSX', 'Exploratory Data Analysis'],
      en: {
        category: 'DATA SCIENCE · DATASETS & EDA WORKFLOWS',
        title: 'Data Science Practice Hub & Curated Datasets',
        desc: 'A structured repository of multi-format datasets (CSV, XLSX, TXT, ZIP) assembled for reproducible data wrangling, exploratory data analysis (EDA), missing-value handling, aggregation pipelines, and statistical visualization practice.',
        highlights: [
          'Covers heterogeneous real-world file formats including CSV spreadsheets, Excel workbooks, and raw text archives.',
          'Supports reproducible Pandas DataFrame transformations, grouping, joins, and outlier diagnostics.',
          'Serves as an open reference library for practicing quantitative data science workflows in Python.',
        ],
      },
      ar: {
        category: 'علوم البيانات · مجموعات بيانات وتحليل استكشافي',
        title: 'مستودع بيانات وممارسات علوم البيانات',
        desc: 'مستودع منظم يضم مجموعات بيانات بصيغ متعددة (CSV و XLSX و TXT و ZIP) مخصصة للتدريب العملي على تنظيف البيانات والتحليل الاستكشافي (EDA) ومعالجة القيم المفقودة وبناء التصورات الإحصائية.',
        highlights: [
          'تنوع في صيغ البيانات الواقعية لتغطية سيناريوهات الاستيراد والتنظيف المختلفة.',
          'مهيأ لتطبيق تحويلات Pandas وعمليات التجميع والتحليل الإحصائي باستخدام NumPy.',
          'مرجع مفتوح ومنظم لممارسة خطوات التحليل الكمي في لغة بايثون.',
        ],
      },
    },
    'qr-app': {
      image: 'assets/qr_code_app.jpg',
      repo: 'https://github.com/hassan-hamed/Qr-Generator',
      tech: ['Python', 'Tkinter GUI', 'qrcode', 'Speech Recognition', 'pyttsx3 Audio'],
      en: {
        category: 'PYTHON DESKTOP APPLICATION',
        title: 'QR Code Generator Studio (Student & ID Records)',
        desc: 'A practical desktop GUI utility engineered with Python and Tkinter to automate QR code generation for student and ID records, save high-clarity PNG images, and integrate speech recognition with pyttsx3 audio confirmation.',
        highlights: [
          'Clean Tkinter interface designed for fast batch or single-record QR creation and PNG export.',
          'Packaged with standalone Windows executable support alongside clean Python source modules.',
          'Voice-input workflow and pyttsx3 spoken feedback for accessible hands-free generation.',
        ],
      },
      ar: {
        category: 'تطبيق سطح مكتب ببايثون',
        title: 'تطبيق توليد رموز QR (لسجلات الطلاب والهويات)',
        desc: 'تطبيق سطح مكتب عملي مبني بلغة Python و Tkinter لأتمتة إنشاء رموز QR لسجلات الطلاب والبطاقات التعريفية وحفظها كصور PNG عالية الوضوح، مع دمج التعرف على الصوت والتأكيد الصوتي عبر pyttsx3.',
        highlights: [
          'واجهة Tkinter بسيطة وسريعة لإنشاء وتصدير رموز QR بدقة عالية.',
          'يدعم التشغيل كملف تنفيذي مستقل على Windows إلى جانب الكود المصدري المنظم.',
          'دعم الإدخال الصوتي والتنبيه السمعي لتحسين تجربة الاستخدام.',
        ],
      },
    },
    'hotel-db': {
      image: 'assets/hotel_database.jpg',
      repo: 'https://github.com/hassan-hamed',
      tech: ['Relational Schema', 'ER Diagram', '3NF Normalization', 'SQL Queries', 'MS-SQL / SQLite'],
      en: {
        category: 'DATABASE ARCHITECTURE & SQL',
        title: 'Hotel Management Relational Database System',
        desc: 'Comprehensive relational database architecture designed for hotel operations—modeling guests, rooms, amenities, staff, reservations, invoices, and payments with strict primary/foreign key constraints and analytical SQL queries.',
        highlights: [
          'Full Entity-Relationship Diagram (ERD) mapping 1:N and M:N relationships cleanly via bridge tables.',
          'Normalized to Third Normal Form (3NF) to prevent update anomalies and eliminate redundancy.',
          'Structured SQL join and aggregation queries for occupancy, booking status, and revenue reporting.',
        ],
      },
      ar: {
        category: 'هندسة قواعد البيانات و SQL',
        title: 'نظام قاعدة بيانات إدارة الفنادق',
        desc: 'تصميم متكامل لقاعدة بيانات علائقية لإدارة عمليات الفنادق، يشمل جداول النزلاء والغرف والمرافق والموظفين والحجوزات والفواتير والمدفوعات مع قيود تكامل مرجعي واستعلامات SQL تحليلية.',
        highlights: [
          'مخطط ER كامل يوضح علاقات 1:N و M:N مع جداول الربط الوسيطة بدقة.',
          'تطبيع الجداول حتى الصيغة المعيارية الثالثة (3NF) لمنع تكرار البيانات وضمان اتساقها.',
          'استعلامات SQL متقدمة لتتبع نسب الإشغال وحالات الحجوزات وتقارير الإيرادات.',
        ],
      },
    },
    'password-gen': {
      image: 'assets/password_generator.jpg',
      repo: 'https://github.com/hassan-hamed',
      tech: ['Python', 'Cryptographic Randomness', 'Entropy Evaluation', 'Algorithmic Logic'],
      en: {
        category: 'PYTHON · SECURITY & ALGORITHMIC LOGIC',
        title: 'Strong Cryptographic Password Generator',
        desc: 'A security-focused Python tool built to generate high-entropy passwords with configurable length, character-pool toggles, ambiguous-character exclusion, real-time strength estimation, and algorithmic text conversion.',
        highlights: [
          'Supports granular character policy customization (uppercase, lowercase, digits, symbols, exclusion lists).',
          'Calculates password strength based on character pool entropy and length thresholds.',
          'Designed with modular Python logic easily usable across both CLI and GUI front-ends.',
        ],
      },
      ar: {
        category: 'بايثون · منطق خوارزمي وأمني',
        title: 'مولّد كلمات المرور القوية',
        desc: 'أداة بايثون أمنية لتوليد كلمات مرور عشوائية عالية الإنتروبيا مع إمكانية التحكم في الطول ومجموعات الأحرف واستبعاد المحارف المتشابهة وتقييم قوة كلمة المرور لحظياً.',
        highlights: [
          'تحكم كامل في سياسات الأحرف (أحرف كبيرة، صغيرة، أرقام، رموز، وقائمة استبعاد).',
          'حساب وتقييم قوة كلمة المرور اعتماداً على الإنتروبيا وطول النص.',
          'منطق بايثون معياري مرن يعمل بسلاسة في واجهة رسومية أو عبر سطر الأوامر.',
        ],
      },
    },
    'h-for-fun': {
      image: 'assets/website_design.jpg',
      repo: 'https://github.com/hassan-hamed/h_for_fun',
      tech: ['HTML5 Canvas', 'CSS3', 'JavaScript ES6+', 'Responsive UI', 'Visual QR Art'],
      en: {
        category: 'CREATIVE CODING · HTML5 CANVAS & WEB',
        title: 'Creative Canvas & Visual QR Lab (h_for_fun)',
        desc: 'An experimental front-end playground exploring dark-mode aesthetics, interactive HTML5 Canvas animations, and artistic QR code layouts built purely with semantic HTML5, modern CSS3, and vanilla JavaScript.',
        highlights: [
          'Zero heavy frameworks—fast, pure HTML5/CSS3/JS visual experiments.',
          'Interactive Canvas rendering combined with stylized visual QR presentation.',
          'Demonstrates strong attention to dark-theme visual hierarchy and clean markup.',
        ],
      },
      ar: {
        category: 'برمجة إبداعية · HTML5 Canvas وويب',
        title: 'مختبر HTML5 Canvas ورموز QR البصرية (h_for_fun)',
        desc: 'مساحة تجارب واجهات أمامية تستعرض جماليات الوضع الليلي، ورسوم HTML5 Canvas التفاعلية، وتصميمات QR البصرية المبنية بالكامل باستخدام HTML5 و CSS3 و JavaScript النقية دون أطر ثقيلة.',
        highlights: [
          'أداء سريع وخفيف باستخدام تقنيات الويب القياسية النقية دون تبعيات ضخمة.',
          'دمج الرسوم التفاعلية عبر Canvas مع عروض بصرية أنيقة لرموز QR.',
          'تطبيق عملي لتنسيق الوضع الليلي وتنظيم بنية الواجهة المتجاوبة.',
        ],
      },
    },
  };

  /* ------------------------------------------------------------------------
     3. GLOBAL STATE & HELPERS
     ------------------------------------------------------------------------ */
  let currentLang = document.documentElement.getAttribute('lang') === 'ar' ? 'ar' : 'en';
  let currentTheme = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  let activeProjectKey = null;
  let toastTimer = null;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function showToast(message, isError = false) {
    const toast = $('#toast-notification');
    const toastMsg = $('#toast-message');
    const toastIcon = $('#toast-icon');
    if (!toast || !toastMsg) return;

    toastMsg.textContent = message;
    toast.classList.toggle('toast-error', isError);
    if (toastIcon) {
      toastIcon.className = isError ? 'fa-solid fa-circle-exclamation' : 'fa-solid fa-circle-check';
      toastIcon.style.color = isError ? 'var(--danger)' : 'var(--emerald)';
    }
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3600);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch {}
      document.body.removeChild(ta);
      return ok;
    }
  }

  /* ------------------------------------------------------------------------
     4. THEME TOGGLE (DARK / LIGHT)
     ------------------------------------------------------------------------ */
  const themeToggleBtn = $('#theme-toggle');

  function applyTheme(theme) {
    currentTheme = theme;
    const metaTheme = $('meta[name="theme-color"]');

    if (theme === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
      if (metaTheme) metaTheme.setAttribute('content', '#F8FAFC');
      if (themeToggleBtn) {
        themeToggleBtn.innerHTML = '<i class="fa-solid fa-sun" style="color: #d97706;"></i>';
        themeToggleBtn.setAttribute('aria-label', 'Switch to Dark Mode');
        themeToggleBtn.setAttribute('title', 'Switch to Dark Mode');
      }
    } else {
      document.documentElement.removeAttribute('data-theme');
      if (metaTheme) metaTheme.setAttribute('content', '#080B11');
      if (themeToggleBtn) {
        themeToggleBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
        themeToggleBtn.setAttribute('aria-label', 'Switch to Light Mode');
        themeToggleBtn.setAttribute('title', 'Switch to Light Mode');
      }
    }
  }

  applyTheme(currentTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const next = currentTheme === 'light' ? 'dark' : 'light';
      applyTheme(next);
      try { localStorage.setItem('portfolio-theme', next); } catch {}
    });
  }

  /* ------------------------------------------------------------------------
     5. BILINGUAL LANGUAGE ENGINE (EN / AR)
     ------------------------------------------------------------------------ */
  const langToggleBtn = $('#lang-toggle');

  function applyLanguage(lang) {
    currentLang = lang === 'ar' ? 'ar' : 'en';
    const isAr = currentLang === 'ar';

    document.documentElement.setAttribute('lang', currentLang);
    document.documentElement.setAttribute('dir', isAr ? 'rtl' : 'ltr');

    const dict = I18N[currentLang];
    $$('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    if (langToggleBtn) {
      langToggleBtn.innerHTML = `<span class="lang-code">${isAr ? 'EN' : 'ع'}</span>`;
      langToggleBtn.setAttribute('aria-label', isAr ? 'Switch language to English' : 'التبديل إلى اللغة العربية');
    }

    // Update form placeholders cleanly
    const nameIn = $('#contact-name');
    const emailIn = $('#contact-email');
    const subjIn = $('#contact-subject');
    const msgIn = $('#contact-message');
    if (nameIn) nameIn.placeholder = isAr ? 'مثال: سارة أحمد' : 'e.g. Sarah Ahmed';
    if (emailIn) emailIn.placeholder = isAr ? 'name@company.com' : 'name@company.com';
    if (subjIn) subjIn.placeholder = isAr ? 'مثال: فرصة عمل محلل بيانات' : 'e.g. Junior Data Analyst Role';
    if (msgIn) msgIn.placeholder = isAr ? 'اكتب تفاصيل الفرصة أو المشروع أو الفكرة...' : 'Tell me about the role, project, or idea...';

    // Refresh open project modal content if currently open
    if (activeProjectKey) {
      populateProjectModal(activeProjectKey);
    }

    // Reset role typing array immediately
    resetTypingForLang();
  }

  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
      const next = currentLang === 'en' ? 'ar' : 'en';
      applyLanguage(next);
      try { localStorage.setItem('portfolio-lang', next); } catch {}
      showToast(next === 'ar' ? 'تم التبديل إلى اللغة العربية' : 'Switched to English');
    });
  }

  /* ------------------------------------------------------------------------
     6. ROLE TYPING ROTATOR
     ------------------------------------------------------------------------ */
  const typingEl = $('#typing-text');
  const ROLE_TITLES = {
    en: [
      'Physics & Computer Science Graduate',
      'Data Science & Analytics Practitioner',
      'Python Software Developer',
      'Mathematical & Scientific Problem Solver',
    ],
    ar: [
      'خريج فيزياء وعلوم حاسب',
      'ممارس علوم وتحليل البيانات',
      'مطوّر برمجيات بلغة بايثون',
      'محلل رياضي وعلمي للمشكلات',
    ],
  };

  let roleIdx = 0;
  let charIdx = 0;
  let deleting = false;
  let typingTimer = null;

  function stepTyping() {
    if (!typingEl) return;
    const list = ROLE_TITLES[currentLang] || ROLE_TITLES.en;
    const target = list[roleIdx % list.length];

    if (deleting) {
      charIdx = Math.max(0, charIdx - 1);
      typingEl.textContent = target.slice(0, charIdx);
    } else {
      charIdx = Math.min(target.length, charIdx + 1);
      typingEl.textContent = target.slice(0, charIdx);
    }

    let delay = deleting ? 36 : 68;
    if (!deleting && charIdx === target.length) {
      deleting = true;
      delay = 2200;
    } else if (deleting && charIdx === 0) {
      deleting = false;
      roleIdx = (roleIdx + 1) % list.length;
      delay = 380;
    }
    typingTimer = setTimeout(stepTyping, delay);
  }

  function resetTypingForLang() {
    clearTimeout(typingTimer);
    roleIdx = 0;
    charIdx = 0;
    deleting = false;
    if (typingEl) {
      typingEl.textContent = '';
      stepTyping();
    }
  }

  /* ------------------------------------------------------------------------
     7. INTERACTIVE SCIENTIFIC CONSTELLATION CANVAS (HERO BACKGROUND)
     ------------------------------------------------------------------------ */
  function initHeroCanvas() {
    const canvas = $('#hero-canvas');
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles = [];
    let rafId = null;
    const pointer = { x: -9999, y: -9999 };

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(58, Math.max(24, Math.floor((width * height) / 24000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.34,
        vy: (Math.random() - 0.5) * 0.34,
        r: Math.random() * 1.8 + 1.1,
        gold: Math.random() < 0.18,
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      const isLight = currentTheme === 'light';
      const nodeBlue = isLight ? 'rgba(2, 132, 199, 0.42)' : 'rgba(56, 189, 248, 0.52)';
      const nodeGold = isLight ? 'rgba(180, 83, 9, 0.45)' : 'rgba(245, 158, 11, 0.55)';
      const lineRGB = isLight ? '29, 78, 216' : '56, 189, 248';

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Gentle pointer attraction
        const dx = pointer.x - p.x;
        const dy = pointer.y - p.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 150 && dist > 1) {
          p.x += (dx / dist) * 0.28;
          p.y += (dy / dist) * 0.28;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.gold ? nodeGold : nodeBlue;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 135) {
            const alpha = (1 - d / 135) * (isLight ? 0.14 : 0.18);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${lineRGB}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(draw);
    }

    canvas.parentElement.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    });
    canvas.parentElement.addEventListener('mouseleave', () => {
      pointer.x = -9999;
      pointer.y = -9999;
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        cancelAnimationFrame(rafId);
      } else {
        rafId = requestAnimationFrame(draw);
      }
    });

    window.addEventListener('resize', resize, { passive: true });
    resize();
    rafId = requestAnimationFrame(draw);
  }

  /* ------------------------------------------------------------------------
     8. SCROLL PROGRESS, STICKY HEADER, ACTIVE NAV & BACK TO TOP
     ------------------------------------------------------------------------ */
  const scrollProgress = $('#scroll-progress');
  const header = $('#site-header');
  const backToTopBtn = $('#back-to-top');
  const navLinks = $$('.nav-link');
  const sections = $$('section[id]');

  function handleScroll() {
    const scrollY = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollProgress && maxScroll > 0) {
      scrollProgress.style.width = `${Math.min(100, (scrollY / maxScroll) * 100)}%`;
    }
    if (header) header.classList.toggle('scrolled', scrollY > 36);
    if (backToTopBtn) backToTopBtn.classList.toggle('visible', scrollY > 420);

    // Active section highlight
    const offsetY = scrollY + 140;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const bottom = top + sec.offsetHeight;
      if (offsetY >= top && offsetY < bottom) {
        const id = sec.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     9. MOBILE NAVIGATION DRAWER
     ------------------------------------------------------------------------ */
  const mobileToggle = $('#mobile-toggle');
  const navMenu = $('#nav-menu');

  function setMobileMenu(open) {
    if (!mobileToggle || !navMenu) return;
    navMenu.classList.toggle('open', open);
    mobileToggle.setAttribute('aria-expanded', String(open));
    const icon = mobileToggle.querySelector('i');
    if (icon) {
      icon.className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
    }
  }

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      setMobileMenu(!navMenu.classList.contains('open'));
    });
    navLinks.forEach((link) => {
      link.addEventListener('click', () => setMobileMenu(false));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('open')) {
        setMobileMenu(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     10. INTERACTIVE CODE INSPECTOR TABS & COPY
     ------------------------------------------------------------------------ */
  const codeTabs = $$('.code-tab');
  const codePanels = $$('.code-panel');
  const copyCodeBtn = $('#copy-code-btn');

  codeTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-code-tab');
      codeTabs.forEach((t) => {
        const isActive = t === tab;
        t.classList.toggle('active', isActive);
        t.setAttribute('aria-selected', String(isActive));
      });
      codePanels.forEach((panel) => {
        panel.classList.toggle('active', panel.id === `code-panel-${target}`);
      });
    });
  });

  if (copyCodeBtn) {
    copyCodeBtn.addEventListener('click', async () => {
      const activePanel = $('.code-panel.active');
      if (!activePanel) return;
      const ok = await copyText(activePanel.textContent.trim());
      if (ok) {
        showToast(currentLang === 'ar' ? 'تم نسخ الكود إلى الحافظة' : 'Code snippet copied to clipboard');
      }
    });
  }

  /* ------------------------------------------------------------------------
     11. SKILLS & PROJECTS FILTERING
     ------------------------------------------------------------------------ */
  function bindFilterGroup(btnSelector, cardSelector) {
    const btns = $$(btnSelector);
    const cards = $$(cardSelector);

    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');
        btns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });

        cards.forEach((card) => {
          const match = filter === 'all' || card.getAttribute('data-category') === filter;
          card.classList.toggle('is-hidden', !match);
        });
      });
    });
  }

  bindFilterGroup('.skill-tab-btn', '.competency-card');
  bindFilterGroup('.project-tab-btn', '.project-card');

  /* ------------------------------------------------------------------------
     12. PROJECT CASE STUDY MODAL
     ------------------------------------------------------------------------ */
  const projectModal = $('#project-modal-backdrop');
  const modalCloseBtn = $('#modal-close-btn');
  const modalCloseSecondary = $('#modal-close-secondary');

  function populateProjectModal(key) {
    const data = PROJECTS[key];
    if (!data) return;
    const loc = data[currentLang] || data.en;

    $('#modal-project-image').src = data.image;
    $('#modal-project-image').alt = loc.title;
    $('#modal-project-category').textContent = loc.category;
    $('#modal-project-title').textContent = loc.title;
    $('#modal-project-desc').textContent = loc.desc;
    $('#modal-project-repo').href = data.repo;

    const techWrap = $('#modal-project-tech');
    techWrap.innerHTML = '';
    data.tech.forEach((t) => {
      const chip = document.createElement('span');
      chip.className = 'tech-chip';
      chip.textContent = t;
      techWrap.appendChild(chip);
    });

    const listEl = $('#modal-project-highlights');
    listEl.innerHTML = '';
    loc.highlights.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      listEl.appendChild(li);
    });
  }

  function openModal(backdrop) {
    if (!backdrop) return;
    backdrop.hidden = false;
    requestAnimationFrame(() => backdrop.classList.add('open'));
    document.body.classList.add('modal-open');
  }

  function closeModal(backdrop) {
    if (!backdrop || backdrop.hidden) return;
    backdrop.classList.remove('open');
    document.body.classList.remove('modal-open');
    setTimeout(() => {
      backdrop.hidden = true;
    }, 240);
  }

  $$('.open-project-modal').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const key = btn.getAttribute('data-project');
      if (!PROJECTS[key]) return;
      activeProjectKey = key;
      populateProjectModal(key);
      openModal(projectModal);
    });
  });

  [modalCloseBtn, modalCloseSecondary].forEach((btn) => {
    if (btn) {
      btn.addEventListener('click', () => {
        activeProjectKey = null;
        closeModal(projectModal);
      });
    }
  });

  if (projectModal) {
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) {
        activeProjectKey = null;
        closeModal(projectModal);
      }
    });
  }

  /* ------------------------------------------------------------------------
     13. EXECUTIVE ATS CV MODAL & PRINT/PDF EXPORT
     ------------------------------------------------------------------------ */
  const cvModal = $('#cv-modal-backdrop');
  const cvCloseBtn = $('#cv-close-btn');
  const downloadCvBtn = $('#download-cv-btn');

  $$('.trigger-cv-modal').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      setMobileMenu(false);
      openModal(cvModal);
    });
  });

  if (cvCloseBtn) {
    cvCloseBtn.addEventListener('click', () => closeModal(cvModal));
  }
  if (cvModal) {
    cvModal.addEventListener('click', (e) => {
      if (e.target === cvModal) closeModal(cvModal);
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (projectModal && !projectModal.hidden) {
        activeProjectKey = null;
        closeModal(projectModal);
      }
      if (cvModal && !cvModal.hidden) {
        closeModal(cvModal);
      }
    }
  });

  if (downloadCvBtn) {
    downloadCvBtn.addEventListener('click', () => {
      const sheet = $('#cv-printable-area');
      if (!sheet) return;
      const win = window.open('', '_blank', 'width=900,height=1050');
      if (!win) {
        showToast(
          currentLang === 'ar'
            ? 'يرجى السماح بالنوافذ المنبثقة لطباعة السيرة الذاتية'
            : 'Please allow pop-ups to open the printable CV',
          true
        );
        return;
      }

      const baseUrl = window.location.href.replace(/[^/]*$/, '');
      win.document.write(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <base href="${baseUrl}">
  <title>Hassan Hamed — Curriculum Vitae</title>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    @page { size: A4; margin: 14mm 16mm; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; color: #0f172a; line-height: 1.52; padding: 12px; }
    .cv-header { display: flex; align-items: center; gap: 16px; padding-bottom: 12px; border-bottom: 2px solid #0f172a; margin-bottom: 14px; }
    .cv-avatar { width: 64px; height: 64px; border-radius: 50%; object-fit: cover; border: 2px solid #1d4ed8; }
    h1 { font-size: 22pt; color: #0f172a; margin-bottom: 2px; }
    .cv-headline { color: #1d4ed8; font-weight: 600; font-size: 10.5pt; margin-bottom: 4px; }
    .cv-contact-line { color: #475569; font-size: 8.8pt; }
    .cv-section { margin-bottom: 12px; }
    h2 { font-size: 10pt; text-transform: uppercase; letter-spacing: 0.06em; color: #1d4ed8; border-bottom: 1px solid #cbd5e1; padding-bottom: 3px; margin-bottom: 6px; }
    p, li { font-size: 9.4pt; color: #1e293b; }
    .cv-row-between { display: flex; justify-content: space-between; font-size: 9.8pt; }
    .cv-subline { font-weight: 500; margin: 2px 0; }
    .cv-note { color: #475569; font-size: 8.8pt; }
    ul { padding-left: 16px; display: flex; flex-direction: column; gap: 4px; }
  </style>
</head>
<body>${sheet.innerHTML}</body>
</html>`);
      win.document.close();
      win.focus();
      setTimeout(() => win.print(), 350);
    });
  }

  /* ------------------------------------------------------------------------
     14. CONTACT CHANNELS COPY & DIRECT COMPOSER (GMAIL + MAILTO)
     ------------------------------------------------------------------------ */
  $$('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy');
      const ok = await copyText(value);
      if (ok) {
        showToast(
          currentLang === 'ar' ? `تم النسخ: ${value}` : `Copied: ${value}`
        );
      }
    });
  });

  const topicChips = $$('.topic-chip');
  const subjectInput = $('#contact-subject');
  topicChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      topicChips.forEach((c) => c.classList.remove('selected'));
      chip.classList.add('selected');
      if (subjectInput) {
        subjectInput.value = chip.getAttribute('data-topic') || chip.textContent;
        subjectInput.focus();
      }
    });
  });

  function collectContactPayload() {
    const name = $('#contact-name')?.value.trim() || '';
    const email = $('#contact-email')?.value.trim() || '';
    const subject = $('#contact-subject')?.value.trim() || '';
    const message = $('#contact-message')?.value.trim() || '';

    if (!name || !email || !subject || !message) {
      showToast(
        currentLang === 'ar' ? 'يرجى تعبئة جميع الحقول المطلوبة.' : 'Please complete all required fields.',
        true
      );
      return null;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showToast(
        currentLang === 'ar' ? 'يرجى إدخال بريد إلكتروني صحيح.' : 'Please enter a valid email address.',
        true
      );
      return null;
    }

    const body = `Hi Hassan,\n\n${message}\n\n---\nFrom: ${name}\nReply Email: ${email}`;
    return { name, email, subject, body };
  }

  const contactForm = $('#contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const payload = collectContactPayload();
      if (!payload) return;

      const gmailUrl =
        `https://mail.google.com/mail/?view=cm&fs=1` +
        `&to=${encodeURIComponent('hassan.hamed.mail@gmail.com')}` +
        `&su=${encodeURIComponent(payload.subject)}` +
        `&body=${encodeURIComponent(payload.body)}`;

      window.open(gmailUrl, '_blank', 'noopener,noreferrer');
      showToast(
        currentLang === 'ar'
          ? 'تم فتح مسودة Gmail الجاهزة برسالتك!'
          : 'Opened a pre-filled Gmail draft ready to send!'
      );
    });
  }

  const mailtoBtn = $('#send-mailto-btn');
  if (mailtoBtn) {
    mailtoBtn.addEventListener('click', () => {
      const payload = collectContactPayload();
      if (!payload) return;

      const mailtoUrl =
        `mailto:hassan.hamed.mail@gmail.com` +
        `?subject=${encodeURIComponent(payload.subject)}` +
        `&body=${encodeURIComponent(payload.body)}`;

      window.location.href = mailtoUrl;
      showToast(
        currentLang === 'ar'
          ? 'جارٍ فتح تطبيق البريد الافتراضي...'
          : 'Opening your default email client...'
      );
    });
  }

  /* ------------------------------------------------------------------------
     15. SCROLL REVEAL & LIVE GITHUB METRIC ENHANCEMENT
     ------------------------------------------------------------------------ */
  const revealEls = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  // Gracefully hydrate live public repository count from GitHub API
  fetch('https://api.github.com/users/hassan-hamed')
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      const repoEl = $('#gh-repo-count');
      if (repoEl && data && typeof data.public_repos === 'number' && data.public_repos > 0) {
        repoEl.textContent = String(data.public_repos);
      }
    })
    .catch(() => {});

  /* ------------------------------------------------------------------------
     16. INITIALIZE ON LOAD
     ------------------------------------------------------------------------ */
  applyLanguage(currentLang);
  initHeroCanvas();
})();
