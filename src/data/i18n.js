import { FOLDER_CONTENT } from "./content.jsx";

export const translations = {
  en: {
    folderLabels: {
      "About Me": "About Me",
      "Projects": "Projects",
      "Skills": "Skills",
      "Experience": "Experience",
      "Education": "Education",
      "Contact": "Contact",
    },
    aboutBody:
      "I like to learn new technologies and apply them to projects that solve real problems or bring interesting ideas to life. Focused on cleaner architecture, stronger backend systems and real-world projects.",
  },
  ar: {
    folderLabels: {
      "About Me": "عني",
      "Projects": "المشاريع",
      "Skills": "المهارات",
      "Experience": "الخبرة",
      "Education": "التعليم",
      "Contact": "تواصل",
    },
    aboutBody:
      "أحب تعلم التقنيات الجديدة وتطبيقها على مشاريع تحل مشاكل حقيقية. أركز على بنية أنظف، أنظمة خلفية أقوى، وتجارب مستخدم مفيدة — من التجارب ثلاثية الأبعاد إلى المشاريع الواقعية.",
  },
  fr: {
    folderLabels: {
      "About Me": "À propos",
      "Projects": "Projets",
      "Skills": "Compétences",
      "Experience": "Expérience",
      "Education": "Formation",
      "Contact": "Contact",
    },
    aboutBody:
      "J'aime apprendre de nouvelles technologies et les appliquer à des projets qui résolvent de vrais problèmes. Axé sur une architecture propre, des systèmes backend robustes et des projets concrets.",
  },
};

export const LANG_CYCLE = ["en", "ar", "fr"];
export const LANG_LABELS = { en: "EN", ar: "العربية", fr: "FR" };

// ponytail: full folder translations per lang, fallback to English for missing fields
const overrides = {
  ar: {
    "About Me": [
      {
        body: "طالب علوم حاسب في جامعة الأنطونية بخبرة عملية في تطوير البرمجيات المتكاملة وبناء تطبيقات شاملة من البداية إلى النهاية. متمكن من React و Next.js و TypeScript و FastAPI و PostgreSQL و Docker و Python، مع خبرة إضافية في الرؤية الحاسوبية وأدوات المطورين وأساسيات المترجمات. أتمتع بمهارات قوية في حل المشكلات والقدرة على تصميم وتطوير ونشر وصيانة حلول برمجية موثوقة.",
      },
      {
        heading: "الملخص المهني",
        body: "أحب تعلم التقنيات الجديدة وتطبيقها على مشاريع تحل مشاكل حقيقية أو تحوّل أفكاراً مميزة إلى واقع. أركز على بنية أنظف وأنظمة خلفية أقوى وتجارب مستخدم مفيدة — من التجارب التفاعلية ثلاثية الأبعاد إلى المشاريع الواقعية.",
      },
    ],
    Projects: [
      {
        heading: "منصة RAG متعددة المستأجرين",
        body: "منصة RAG متعددة المستأجرين تتيح للمستخدمين رفع ملفات PDF والحصول على إجابات مولدة عبر LLM مع استشهادات دقيقة.",
        items: [
          "نفذت بحثاً هجيناً يدمج البحث الشعاعي والكلمات المفتاحية، مع إعادة الترتيب وعتبات الثقة وإعادة الاسترجاع وكشف الأقسام ومعالجة الاستعلامات متعددة الأجزاء.",
          "بنيت معالجة غير متزامنة باستخدام Redis، ومصادقة JWT، وعزل المستأجرين، وتحديد المعدل، والحماية من هجمات حقن التعليمات، والنشر عبر Docker، وربط واجهة React بخلفية FastAPI.",
          "البنية: React ← FastAPI ← pgvector + عمال Redis عبر Docker. الدور: مسؤولية كاملة Full-Stack.",
        ],
      },
      {
        heading: "خدماتي — منصة الخدمات الحكومية الإلكترونية",
        body: "منصة حكومية إلكترونية تربط المواطنين والبلديات والإداريين عبر سير عمل رقمي للخدمات باستخدام Laravel و PHP و Blade و JavaScript.",
        items: [
          "نفذت التحقق عبر OCR للهوية اللبنانية، ومدفوعات Stripe، ودردشة فورية، وحجز المواعيد، وتتبع QR، ولوحات تحكم حسب الأدوار.",
          "صممت سير عمل آمن للطلبات والموافقات والمدفوعات والعمليات الإدارية.",
          "المكدس: Laravel PHP 8.2 و Blade و Vite و Stripe و Google Cloud Vision. التركيز: OCR للهوية اللبنانية + سير عمل آمن.",
        ],
      },
      {
        heading: "LiraTrack — تطبيق الإدارة المالية الشخصية",
        body: "تطبيق لإدارة الشؤون المالية الشخصية مصمم لبيئة لبنان المختلطة بين الليرة والدولار.",
        items: [
          "نفذت مسح الإيصالات بتقنية OCR، ومسودات المعاملات عبر SMS، ودعماً ثنائي اللغة، وتصدير PDF، وتسجيل دخول عبر Google OAuth، ومصادقة JWT، وخيار مصادقة ثنائية عبر TOTP باستخدام TypeScript و Next.js و React.",
          "حاويت الواجهة الأمامية وخلفية FastAPI وقاعدة بيانات PostgreSQL باستخدام Docker وربطتها معاً.",
          "التحدي: محافظ مختلطة بالليرة والدولار في لبنان؛ الحل: ثنائية اللغة + OCR + مسودات SMS.",
        ],
      },
      {
        heading: "مترجم لغة الإشارة ASL في الوقت الحقيقي",
        body: "نظام ترجمة لغة الإشارة الأمريكية في الوقت الحقيقي باستخدام بث كاميرا الويب و WebSockets واستخراج معالم اليد، يدعم التعرف على الإيماءات الديناميكية والثابتة باستخدام MediaPipe و PyTorch و FastAPI.",
        items: [
          "أضفت اقتراحات كلمات مدعومة بـ GPT-2 وتثبيتاً متعدد الإطارات لتحسين ثبات التنبؤ.",
          "خط المعالجة: معالم MediaPipe ← PyTorch ONNX + LSTM ← اقتراحات GPT-2.",
        ],
      },
      {
        heading: "منصة المترجم — Compiler Workbench",
        body: "تطبيق سطح مكتب باستخدام Qt لاستكشاف مفاهيم بناء المترجمات عبر منصة مرئية متكاملة.",
        items: [
          "نفذت تصميم الأوتوماتا والتحليل المعجمي والتحليل النحوي والتحليل الدلالي وجداول الرموز وفحص شجرة AST وتوليد الشيفرة الأساسي باستخدام C++ و Qt للواجهة المرئية.",
          "المفاهيم: الأوتوماتا والتحليل النحوي و AST وتوليد الشيفرة؛ الواجهة عبر Qt6.",
        ],
      },
    ],
    Skills: [
      { heading: "اللغات وأطر العمل" },
      { heading: "الواجهة الأمامية" },
      { heading: "الخلفية والواجهات البرمجية" },
      { heading: "قواعد البيانات" },
      { heading: "الذكاء الاصطناعي / الرؤية الحاسوبية" },
      { heading: "الأدوات و DevOps" },
      { heading: "المهارات الناعمة", tags: ["القيادة", "التواصل", "العمل الجماعي", "المهارات التنظيمية", "إدارة الوقت", "حل المشكلات"] },
      { heading: "اللغات", tags: ["العربية — اللغة الأم", "الإنجليزية — بطلاقة", "الفرنسية — متوسط"] },
    ],
    Experience: [
      {
        heading: "Coderaas — مطور Full Stack (تدريب)",
        meta: "يونيو 2026 – سبتمبر 2026",
        items: [
          "طورت وصنت تطبيقات ويب متكاملة باستخدام React و Express.js و Prisma.",
          "صممت ونفذت ميزات جديدة للمستخدمين مع إصلاح أخطاء حرجة لتحسين استقرار التطبيق وتجربة المستخدم.",
          "حددت وعالجت ثغرات أمنية في الخلفية لضمان حماية قوية للنظام وسلامة البيانات.",
        ],
      },
      {
        heading: "Sync — مطور Full Stack (تدريب)",
        meta: "يونيو 2026 – سبتمبر 2026",
        body: 'تطوير "Jewebni"، منصة Full-Stack مدعومة بالذكاء الاصطناعي لمعالجة الطلبات وإدارة المخزون تلقائياً.',
        items: [
          "هندست بنية ذكاء اصطناعي متعددة المستويات (وكلاء عامون ومخصصون للأعمال ووكلاء داخليون) مدعومة بخرائط معرفية ديناميكية مبنية من ملفات PDF و DOCX وقوائم الويب.",
          "دمجت خدمات تحديد الموقع الجغرافي لحساب رسوم التوصيل الديناميكية وتوجيه المستخدمين إلى مواقع الأعمال القريبة.",
          "نفذت سير عمل شامل للطلبات يتضمن تسعيراً تلقائياً ومعالجة المرتجعات ودمج المساعد الصوتي.",
        ],
      },
      {
        heading: "Jtech — مدرب برمجة",
        meta: "سبتمبر 2025 – مايو 2026",
        items: [
          "درّست الروبوتات وميكانيكا الدوائر والمنطق المكاني عبر مشاريع عملية باستخدام Arduino و Minecraft Education.",
          "وجهت الطلاب لبناء وبرمجة إلكترونيات مادية وبيئات ثلاثية الأبعاد تفاعلية لتطوير مهارات هندسية عملية.",
        ],
      },
      {
        heading: "Istay — مدرب برمجة",
        meta: "سبتمبر 2024 – مايو 2026",
        items: [
          "درّست أساسيات البرمجة والمنطق باستخدام Python Turtle و Micro:bit و Microsoft MakeCode Arcade.",
          "أدرت جلسات برمجة تفاعلية حول تطوير الألعاب ثنائية الأبعاد وتكامل الأجهزة والبرمجيات لبناء التفكير الحاسوبي.",
        ],
      },
    ],
    Education: [
      {
        heading: "جامعة الأنطونية — الحدث، لبنان",
        meta: "بكالوريوس علوم، علوم الحاسب  |  سبتمبر 2023 – يناير 2027",
        body: "طالب علوم حاسب. التخرج المتوقع يناير 2027.",
      },
      {
        heading: "ثانوية سيدة النجاة — الحدث، لبنان",
        meta: "سبتمبر 2009 – يونيو 2023",
        body: "تعليم ثانوي.",
      },
      {
        heading: "اللغات",
        tags: ["العربية — اللغة الأم", "الإنجليزية — بطلاقة", "الفرنسية — متوسط"],
      },
    ],
    Contact: [
      { heading: "البريد الإلكتروني", links: [{ label: "إرسال بريد" }] },
      { heading: "الهاتف", links: [{ label: "اتصال" }] },
      { heading: "الموقع", body: "بتشاي، لبنان" },
      { heading: "الموقع الإلكتروني", links: [{ label: "فتح الموقع" }] },
      { heading: "GitHub", links: [{ label: "فتح GitHub" }] },
      { heading: "أرسل رسالة", body: "تفضل نموذجاً؟ رسالتك تُفتح في بريدك الإلكتروني — بدون إزعاج أو تتبع." },
    ],
  },
  fr: {
    "About Me": [
      {
        body: "Étudiant en informatique à l'Université Antonine avec une expérience pratique en développement logiciel full-stack et en création d'applications de bout en bout. Maîtrise de React, Next.js, TypeScript, FastAPI, PostgreSQL, Docker et Python, avec une expérience complémentaire en vision par ordinateur, outillage développeur et fondamentaux des compilateurs. Solides compétences en résolution de problèmes avec la capacité de concevoir, développer, déployer et maintenir des solutions logicielles fiables.",
      },
      {
        heading: "Résumé professionnel",
        body: "J'aime apprendre de nouvelles technologies et les appliquer à des projets qui résolvent de vrais problèmes ou donnent vie à des idées intéressantes. Axé sur une architecture plus propre, des systèmes backend plus robustes, des expériences utilisateur utiles et des projets concrets — des expériences 3D interactives aux projets de terrain.",
      },
    ],
    Projects: [
      {
        heading: "Plateforme RAG multi-tenant",
        body: "Une plateforme RAG multi-tenant permettant aux utilisateurs de téléverser des PDF et d'obtenir des réponses générées par LLM avec citations.",
        items: [
          "Implémenté une recherche hybride vectorielle et par mots-clés, re-ranking, seuils de confiance, re-retrieval, détection de sections et traitement de requêtes multi-parties.",
          "Construit un traitement asynchrone basé sur Redis, authentification JWT, isolation des tenants, limitation de débit, défenses contre l'injection de prompts et déploiement Dockerisé, avec intégration du frontend React au backend FastAPI.",
          "Architecture : React → FastAPI → pgvector + workers Redis, Docker. Rôle : ownership full-stack.",
        ],
      },
      {
        heading: "Khadamati — Plateforme de services e-gouvernement",
        body: "Une plateforme e-gouvernement connectant citoyens, municipalités et administrateurs via des flux de services numériques avec Laravel PHP, Blade et JavaScript.",
        items: [
          "Implémenté la vérification OCR de la carte d'identité libanaise, paiements Stripe, chat en temps réel, prise de rendez-vous, suivi QR et tableaux de bord basés sur les rôles.",
          "Conçu des flux sécurisés pour les demandes, approbations, paiements et opérations administratives.",
          "Stack : Laravel PHP 8.2, Blade, Vite, Stripe, Google Cloud Vision. Focus : OCR carte libanaise + flux sécurisés.",
        ],
      },
      {
        heading: "LiraTrack — Application de finances personnelles",
        body: "Une application de finances personnelles adaptée à l'environnement mixte LBP/USD du Liban.",
        items: [
          "Implémenté la numérisation de reçus par OCR, brouillons de transactions par SMS, support bilingue, exports PDF, OAuth Google, authentification JWT et 2FA TOTP optionnelle avec TypeScript, Next.js et React.",
          "Conteneurisé et intégré le frontend, le backend FastAPI et la base PostgreSQL avec Docker.",
          "Défi : portefeuilles mixtes LBP/USD au Liban ; solution bilingue + OCR + brouillons SMS.",
        ],
      },
      {
        heading: "Traducteur de langue des signes ASL en temps réel",
        body: "Un système de traduction ASL en temps réel utilisant le streaming webcam, WebSockets et l'extraction de points de repère de la main, prenant en charge la reconnaissance de gestes dynamiques et statiques avec MediaPipe, PyTorch et FastAPI.",
        items: [
          "Ajout de suggestions de mots basées sur GPT-2 et stabilisation multi-trames pour améliorer la cohérence des prédictions.",
          "Pipeline : landmarks MediaPipe → PyTorch ONNX + LSTM → suggestions GPT-2.",
        ],
      },
      {
        heading: "Atelier compilateur — Compiler Workbench",
        body: "Une application de bureau Qt pour explorer les concepts de construction de compilateurs via un atelier visuel intégré.",
        items: [
          "Implémenté la conception d'automates, analyse lexicale, parsing, analyse sémantique, tables de symboles, inspection AST et génération de code de base avec C++ et Qt pour l'interface visuelle.",
          "Concepts : automates, parsing, AST, génération de code ; UI via Qt6.",
        ],
      },
    ],
    Skills: [
      { heading: "Langages et frameworks" },
      { heading: "Frontend" },
      { heading: "Backend et APIs" },
      { heading: "Bases de données" },
      { heading: "IA / Vision par ordinateur" },
      { heading: "Outils et DevOps" },
      { heading: "Soft skills", tags: ["Leadership", "Communication", "Travail d'équipe", "Organisation", "Gestion du temps", "Résolution de problèmes"] },
      { heading: "Langues", tags: ["Arabe — Natif", "Anglais — Courant", "Français — Intermédiaire"] },
    ],
    Experience: [
      {
        heading: "Coderaas — Développeur Full Stack (stage)",
        meta: "Juin 2026 – Septembre 2026",
        items: [
          "Développé et maintenu des applications web full-stack avec React, Express.js et Prisma.",
          "Conçu et implémenté de nouvelles fonctionnalités utilisateur tout en corrigeant des bugs critiques pour améliorer la stabilité et l'expérience utilisateur.",
          "Identifié et corrigé des vulnérabilités backend pour assurer une protection robuste et l'intégrité des données.",
        ],
      },
      {
        heading: "Sync — Développeur Full Stack (stage)",
        meta: "Juin 2026 – Septembre 2026",
        body: 'Développement de "Jewebni", une plateforme full-stack propulsée par l\'IA pour le traitement automatisé des commandes et la gestion des stocks.',
        items: [
          "Conçu une architecture IA multi-niveaux (agents généraux, spécifiques au métier et workers internes) adossée à des graphes de connaissances dynamiques construits à partir de PDF, DOCX et menus web scrapés.",
          "Intégré des services de géolocalisation pour calculer les frais de livraison dynamiques et guider les utilisateurs vers les commerces proches.",
          "Implémenté des flux de commandes complets avec tarification automatisée, traitement des retours et intégration d'assistant vocal.",
        ],
      },
      {
        heading: "Jtech — Formateur en programmation",
        meta: "Septembre 2025 – Mai 2026",
        items: [
          "Enseigné la robotique, la mécanique des circuits et la logique spatiale via des projets pratiques avec Arduino et Minecraft Education.",
          "Guidé les élèves dans la construction et la programmation d'électronique physique et d'environnements 3D interactifs pour développer des compétences d'ingénierie pratiques.",
        ],
      },
      {
        heading: "Istay — Formateur en programmation",
        meta: "Septembre 2024 – Mai 2026",
        items: [
          "Enseigné les bases de la programmation et la logique avec Python Turtle, Micro:bit et Microsoft MakeCode Arcade.",
          "Animé des sessions de codage interactives autour du développement de jeux 2D et de l'intégration matériel-logiciel pour développer la pensée computationnelle.",
        ],
      },
    ],
    Education: [
      {
        heading: "Université Antonine — Hadath, Liban",
        meta: "Licence en informatique  |  Septembre 2023 – Janvier 2027",
        body: "Étudiant en informatique. Diplôme prévu janvier 2027.",
      },
      {
        heading: "Notre Dame de Délivrance — Hadath, Liban",
        meta: "Septembre 2009 – Juin 2023",
        body: "Enseignement secondaire.",
      },
      {
        heading: "Langues",
        tags: ["Arabe — Natif", "Anglais — Courant", "Français — Intermédiaire"],
      },
    ],
    Contact: [
      { heading: "Email", links: [{ label: "Envoyer un email" }] },
      { heading: "Téléphone", links: [{ label: "Appeler" }] },
      { heading: "Localisation" },
      { heading: "Site web", links: [{ label: "Ouvrir le site" }] },
      { heading: "GitHub", links: [{ label: "Ouvrir GitHub" }] },
      { heading: "Envoyer un message", body: "Un formulaire ? Votre message s'ouvre dans votre client email — sans spam, sans suivi." },
    ],
  },
};

export function getLocalizedContent(lang) {
  if (lang === "en" || !overrides[lang]) return FOLDER_CONTENT;
  const over = overrides[lang];
  const out = {};
  for (const key of Object.keys(FOLDER_CONTENT)) {
    const baseArr = FOLDER_CONTENT[key];
    const overArr = over[key];
    if (!overArr) { out[key] = baseArr; continue; }
    out[key] = baseArr.map((entry, i) => {
      const o = overArr[i] || {};
      const merged = { ...entry };
      if (o.heading !== undefined) merged.heading = o.heading;
      if (o.meta !== undefined) merged.meta = o.meta;
      if (o.body !== undefined) merged.body = o.body;
      if (o.items !== undefined) merged.items = o.items;
      if (o.tags !== undefined) merged.tags = o.tags;
      if (o.links !== undefined) {
        const baseLinks = entry.links || [];
        merged.links = o.links.map((l, idx) => ({ ...(baseLinks[idx] || {}), ...l }));
        // if base had more links than override, keep them
        if (baseLinks.length > o.links.length) merged.links.push(...baseLinks.slice(o.links.length));
      }
      return merged;
    });
  }
  return out;
}
