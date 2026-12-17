/**
 * Bakeli Learning — Logique applicative front-end (JavaScript ES6+)
 * Conforme au Cahier des charges v1.0 :
 * - Barre de recherche fixe et instantanée
 * - Catalogue filtrable et triable
 * - Authentification & rôles (Apprenant, Formateur, Administration)
 * - Lecteur de cours, mode faible débit, quiz et certificats vérifiables
 */

const STORAGE_KEY = 'bakeli_learning_state_v1';

/** @typedef {{ id: string, title: string, duration: string, content: string, summary: string }} Lesson */
/** @typedef {{ question: string, options: string[], correctIndex: number, explanation: string }} QuizQuestion */

const INITIAL_COURSES = [
  {
    id: 'gestion-projet',
    title: 'Introduction aux bases de la gestion de projet',
    category: 'Gestion de projet',
    level: 'Débutant',
    instructor: 'Mady SANKHON',
    duration: '6h 30min',
    price: 0,
    learners: 3110,
    isNew: true,
    popularScore: 98,
    createdAt: '2026-11-12',
    status: 'publiée',
    image: '/src/assets/images/course_project_mgmt_1797507048784.jpg',
    summary:
      'Maîtrisez le cycle de vie d’un projet numérique, la planification des jalons, la répartition des rôles et le suivi Agile au sein d’une équipe.',
    objectives: [
      'Structurer un cahier des charges clair et réaliste',
      'Découper un projet en livrables et jalons mesurables',
      'Animer un tableau Kanban et gérer les risques quotidiens'
    ],
    prerequisites: ['Aucun prérequis technique exigé'],
    lessons: [
      {
        id: 'gp-1',
        title: '1. Cadrage et définition des objectifs',
        duration: '18 min',
        content:
          'Un projet réussi commence par un cadrage précis : identifier le besoin réel, les parties prenantes, les contraintes de délai et les critères de validation mesurables.',
        summary: 'Synthèse : méthode SMART, matrice des parties prenantes et périmètre MVP.'
      },
      {
        id: 'gp-2',
        title: '2. Planification et découpage en sprints',
        duration: '24 min',
        content:
          'Apprenez à décomposer les fonctionnalités en tâches concrètes, estimer la charge et organiser des itérations courtes de 1 à 2 semaines.',
        summary: 'Synthèse : WBS, estimation par complexité et tableau Kanban.'
      },
      {
        id: 'gp-3',
        title: '3. Suivi d’équipe et communication',
        duration: '20 min',
        content:
          'Mettez en place des points quotidiens efficaces, anticipez les blocages et rédigez des comptes rendus orientés décisions.',
        summary: 'Synthèse : stand-up de 15 min, journal des risques et bilan de sprint.'
      }
    ],
    quiz: [
      {
        question: 'Quel est l’objectif principal de la phase de cadrage d’un projet ?',
        options: [
          'Écrire immédiatement tout le code source',
          'Définir les objectifs, le périmètre et les critères de réussite',
          'Choisir uniquement les couleurs du logo'
        ],
        correctIndex: 1,
        explanation: 'Le cadrage aligne toute l’équipe sur le besoin, les délais et les critères de validation.'
      },
      {
        question: 'Dans un tableau Kanban, à quoi sert la colonne « En cours » ?',
        options: [
          'À archiver les tâches terminées',
          'À visualiser les tâches activement traitées et limiter le multitâche',
          'À stocker les factures clients'
        ],
        correctIndex: 1,
        explanation: 'Limiter le travail en cours améliore la fluidité et la qualité des livraisons.'
      },
      {
        question: 'Un objectif SMART doit notamment être :',
        options: ['Mesurable et temporellement défini', 'Secret et modifiable sans trace', 'Uniquement financier'],
        correctIndex: 0,
        explanation: 'SMART signifie Spécifique, Mesurable, Atteignable, Réaliste et Temporellement défini.'
      }
    ]
  },
  {
    id: 'marketing-digital',
    title: 'Comprendre les Fondamentaux du Marketing Digital en Entreprise',
    category: 'Marketing digital',
    level: 'Débutant',
    instructor: 'Jacob DIATTA',
    duration: '5h 15min',
    price: 0,
    learners: 1535,
    isNew: true,
    popularScore: 95,
    createdAt: '2026-11-20',
    status: 'publiée',
    image: '/src/assets/images/course_marketing_digital_1797507775182.jpg',
    svgTheme: { bg1: '#128C4A', bg2: '#FF8C00', tag: 'MARKETING', motif: 'chart' },
    summary:
      'Construisez une présence digitale rentable pour les PME et startups : tunnel d’acquisition, contenus sociaux, WhatsApp Business et mesure du ROI.',
    objectives: [
      'Identifier le client idéal et son parcours d’achat en ligne',
      'Créer une stratégie de contenu adaptée aux réseaux locaux',
      'Mesurer les conversions et le coût d’acquisition client'
    ],
    prerequisites: ['Utilisation courante d’un smartphone ou d’un ordinateur'],
    lessons: [
      {
        id: 'md-1',
        title: '1. Écosystème digital au Sénégal et tunnel de conversion',
        duration: '22 min',
        content:
          'Comprenez comment attirer, engager et convertir des prospects via le web, WhatsApp Business et les réseaux sociaux les plus utilisés en Afrique de l’Ouest.',
        summary: 'Synthèse : étapes AIDA et optimisation du lien WhatsApp.'
      },
      {
        id: 'md-2',
        title: '2. Stratégie de contenu et calendrier éditorial',
        duration: '25 min',
        content:
          'Planifiez vos publications éducatives, preuves sociales et offres commerciales sans épuiser votre audience.',
        summary: 'Synthèse : règle 80/20 et grille éditoriale hebdomadaire.'
      },
      {
        id: 'md-3',
        title: '3. Mesurer ses résultats sans budget complexe',
        duration: '18 min',
        content:
          'Suivez les bons indicateurs : taux de clic, coût par prospect et taux de transformation réel en ventes.',
        summary: 'Synthèse : tableau de bord KPI hebdomadaire.'
      }
    ],
    quiz: [
      {
        question: 'Quel indicateur mesure directement la part de visiteurs qui réalisent l’action attendue ?',
        options: ['Le taux de conversion', 'Le nombre de polices utilisées', 'La taille du logo'],
        correctIndex: 0,
        explanation: 'Le taux de conversion rapporte le nombre d’actions accomplies au nombre total de visiteurs.'
      },
      {
        question: 'Pourquoi segmenter son audience avant de publier une campagne ?',
        options: [
          'Pour adapter le message et le canal au bon public',
          'Pour augmenter artificiellement le coût publicitaire',
          'Pour éviter de mesurer les résultats'
        ],
        correctIndex: 0,
        explanation: 'Un message ciblé augmente la pertinence et réduit le coût d’acquisition.'
      },
      {
        question: 'Quel outil est particulièrement efficace pour conclure une vente de proximité au Sénégal ?',
        options: ['Un tunnel connecté à WhatsApp Business', 'Un fax papier', 'Un fichier ZIP non compressé'],
        correctIndex: 0,
        explanation: 'WhatsApp Business permet un échange direct, rapide et rassurant avec le client.'
      }
    ]
  },
  {
    id: 'ena-ia',
    title: "Réussir l'ENA grâce à l'IA",
    category: 'Intelligence artificielle',
    level: 'Intermédiaire',
    instructor: 'Jacob DIATTA',
    duration: '4h 45min',
    price: 0,
    learners: 1419,
    isNew: true,
    popularScore: 91,
    createdAt: '2026-11-28',
    status: 'publiée',
    image: '/src/assets/images/course_ena_ia_1797507775247.jpg',
    svgTheme: { bg1: '#1F2937', bg2: '#25D366', tag: 'CONCOURS & IA', motif: 'spark' },
    summary:
      'Organisez vos révisions de concours administratifs avec des assistants IA, générez des fiches structurées et entraînez-vous sur des cas pratiques.',
    objectives: [
      'Créer des fiches de synthèse fiables sur le droit public et l’économie',
      'Simuler des épreuves orales et QCM chronométrés',
      'Vérifier systématiquement les sources pour éviter les erreurs'
    ],
    prerequisites: ['Connaissances générales de niveau licence ou préparation concours'],
    lessons: [
      {
        id: 'ena-1',
        title: '1. Structurer un plan de révision intelligent',
        duration: '19 min',
        content:
          'Utilisez des invites précises pour transformer un programme officiel en planning hebdomadaire réaliste.',
        summary: 'Synthèse : découpage thématique et révision espacée.'
      },
      {
        id: 'ena-2',
        title: '2. Méthodologie de note de synthèse assistée',
        duration: '26 min',
        content:
          'Apprenez à extraire les idées directrices d’un dossier administratif tout en conservant votre esprit critique.',
        summary: 'Synthèse : grille d’analyse problématisée.'
      }
    ],
    quiz: [
      {
        question: 'Quelle précaution est indispensable lorsqu’on révise un texte juridique avec une IA ?',
        options: [
          'Toujours vérifier les articles dans les sources officielles',
          'Recopier sans relire',
          'Ignorer les dates de réforme'
        ],
        correctIndex: 0,
        explanation: 'Les assistants IA peuvent commettre des approximations : la vérification officielle reste obligatoire.'
      },
      {
        question: 'La répétition espacée consiste à :',
        options: [
          'Réviser à intervalles progressifs pour ancrer la mémoire',
          'Tout relire la veille pendant 12 heures',
          'Supprimer ses notes après lecture'
        ],
        correctIndex: 0,
        explanation: 'Les rappels espacés optimisent la rétention à long terme.'
      }
    ]
  },
  {
    id: 'ia-mastery',
    title: "IA MASTERY : comprendre l'IA générative et savoir l'utiliser comme un pro",
    category: 'Intelligence artificielle',
    level: 'Débutant',
    instructor: 'Jacob DIATTA',
    duration: '7h 00min',
    price: 0,
    learners: 795,
    isNew: true,
    popularScore: 89,
    createdAt: '2026-12-01',
    status: 'publiée',
    image: '/src/assets/images/course_ai_mastery_1797507049656.jpg',
    summary:
      'Maîtrisez le prompt engineering, l’automatisation de tâches bureautiques, la rédaction professionnelle et l’éthique des données en entreprise.',
    objectives: [
      'Rédiger des prompts structurés (rôle, contexte, format, contraintes)',
      'Automatiser la synthèse de réunions et de documents longs',
      'Protéger les données confidentielles de votre organisation'
    ],
    prerequisites: ['Aucun prérequis'],
    lessons: [
      {
        id: 'iam-1',
        title: '1. Fonctionnement des grands modèles de langage',
        duration: '20 min',
        content:
          'Comprenez comment un modèle prédit le texte, ses forces en structuration et ses limites factuelles.',
        summary: 'Synthèse : contexte, tokens et température.'
      },
      {
        id: 'iam-2',
        title: '2. Architecture d’un prompt professionnel',
        duration: '24 min',
        content:
          'Appliquez la méthode R.C.O.F (Rôle, Contexte, Objectif, Format) pour obtenir des réponses immédiatement exploitables.',
        summary: 'Synthèse : modèles de prompts réutilisables.'
      }
    ],
    quiz: [
      {
        question: 'Que permet de préciser le champ « Format » dans un prompt ?',
        options: [
          'La structure attendue (tableau, liste, résumé en 5 lignes)',
          'La vitesse du processeur',
          'Le mot de passe Wi-Fi'
        ],
        correctIndex: 0,
        explanation: 'Définir le format évite les réponses trop longues ou mal structurées.'
      },
      {
        question: 'Faut-il saisir des données bancaires ou mots de passe clients dans un outil IA public ?',
        options: ['Non, jamais pour des raisons de confidentialité', 'Oui, systématiquement', 'Seulement le week-end'],
        correctIndex: 0,
        explanation: 'Les données sensibles doivent toujours être anonymisées ou protégées.'
      }
    ]
  },
  {
    id: 'html-css-ecommerce',
    title: "Création d'une page web E-commerce en HTML CSS",
    category: 'Programmation & Web',
    level: 'Débutant',
    instructor: 'Daouda Thiam',
    duration: '8h 20min',
    price: 0,
    learners: 598,
    isNew: true,
    popularScore: 86,
    createdAt: '2026-12-03',
    status: 'publiée',
    image: '/src/assets/images/course_web_html_css_1797507049584.jpg',
    summary:
      'Construisez de zéro une boutique en ligne responsive en HTML5 sémantique et CSS3 moderne (Flexbox, Grid, variables CSS et accessibilité).',
    objectives: [
      'Structurer une fiche produit sémantique en HTML5',
      'Créer une grille de produits responsive avec CSS Grid',
      'Optimiser les images et contrastes pour mobile faible débit'
    ],
    prerequisites: ['Ordinateur avec éditeur de code (VS Code)'],
    lessons: [
      {
        id: 'hc-1',
        title: '1. Structure HTML5 d’une vitrine e-commerce',
        duration: '25 min',
        content:
          'Mettez en place header, navigation, section hero et grille de cartes produits avec des balises sémantiques.',
        summary: 'Synthèse : balises header, main, article, figure et accessibilité.'
      },
      {
        id: 'hc-2',
        title: '2. Mise en page CSS Grid et Flexbox responsive',
        duration: '30 min',
        content:
          'Alignez vos cartes produits proprement sur ordinateur, tablette et smartphone sans débordement horizontal.',
        summary: 'Synthèse : repeat(auto-fit), gap et media queries.'
      }
    ],
    quiz: [
      {
        question: 'Quelle propriété CSS permet de créer facilement des colonnes et lignes simultanées ?',
        options: ['display: grid', 'font-weight: bold', 'text-decoration: none'],
        correctIndex: 0,
        explanation: 'CSS Grid gère les dispositions bidimensionnelles (lignes et colonnes).'
      },
      {
        question: 'À quoi sert l’attribut alt sur une balise <img> ?',
        options: [
          'À fournir une description textuelle accessible et SEO',
          'À accélérer la souris',
          'À changer la couleur du header'
        ],
        correctIndex: 0,
        explanation: 'L’attribut alt aide les lecteurs d’écran et s’affiche si l’image ne charge pas.'
      }
    ]
  },
  {
    id: 'tests-psychotechniques',
    title: 'Découvre ton niveau en tests psychotechniques',
    category: 'Bureautique',
    level: 'Intermédiaire',
    instructor: 'Jacob DIATTA',
    duration: '3h 40min',
    price: 0,
    learners: 550,
    isNew: false,
    popularScore: 82,
    createdAt: '2026-10-15',
    status: 'publiée',
    image: '/src/assets/images/course_tests_psycho_1797507776796.jpg',
    svgTheme: { bg1: '#FF8C00', bg2: '#1F2937', tag: 'LOGIQUE & TESTS', motif: 'grid' },
    summary:
      'Entraînez votre rapidité sur les suites logiques, matrices de raisonnement, aptitudes numériques et compréhension verbale pour réussir vos entretiens.',
    objectives: [
      'Repérer rapidement les règles de progression numérique',
      'Gérer efficacement votre temps sous contrainte',
      'Éviter les pièges classiques des QCM de recrutement'
    ],
    prerequisites: ['Aucun prérequis'],
    lessons: [
      {
        id: 'tp-1',
        title: '1. Suites numériques et géométriques',
        duration: '20 min',
        content:
          'Identifiez en moins de 30 secondes les écarts arithmétiques, alternances et multiplications cachées.',
        summary: 'Synthèse : grille de repérage rapide des suites.'
      },
      {
        id: 'tp-2',
        title: '2. Raisonnement verbal et déduction',
        duration: '22 min',
        content:
          'Analysez les syllogismes et analogies verbales sans vous fier aux interprétations hâtives.',
        summary: 'Synthèse : diagrammes d’inclusion logique.'
      }
    ],
    quiz: [
      {
        question: 'Complétez la suite logique : 2, 6, 12, 20, 30, ...',
        options: ['42', '38', '40'],
        correctIndex: 0,
        explanation: 'Les écarts augmentent de +2 à chaque étape : +4, +6, +8, +10, donc +12 = 42.'
      },
      {
        question: 'Si tous les formateurs Bakeli maîtrisent un outil numérique et que Mady est formateur Bakeli, alors :',
        options: [
          'Mady maîtrise un outil numérique',
          'Mady n’utilise jamais d’ordinateur',
          'Aucun formateur ne maîtrise d’outil'
        ],
        correctIndex: 0,
        explanation: 'C’est une déduction syllogistique directe.'
      }
    ]
  },
  {
    id: 'ux-ui-figma',
    title: 'Design UI/UX avec Figma : de la maquette au prototype',
    category: 'Design & UX/UI',
    level: 'Débutant',
    instructor: 'Fatou DIOP',
    duration: '9h 10min',
    price: 0,
    learners: 890,
    isNew: true,
    popularScore: 88,
    createdAt: '2026-12-06',
    status: 'publiée',
    image: '/src/assets/images/course_ux_design_1797507050181.jpg',
    summary:
      'Concevez des interfaces mobiles et web centrées utilisateur : wireframes, systèmes de design, typographie, contrastes et prototypes interactifs.',
    objectives: [
      'Structurer des écrans clairs avec Auto Layout et composants',
      'Appliquer une hiérarchie typographique et des contrastes AA',
      'Tester un prototype interactif avec de vrais utilisateurs'
    ],
    prerequisites: ['Compte Figma gratuit'],
    lessons: [
      {
        id: 'ux-1',
        title: '1. Recherche utilisateur et wireframing rapide',
        duration: '24 min',
        content:
          'Passez du besoin utilisateur à une maquette basse fidélité avant de choisir les couleurs.',
        summary: 'Synthèse : parcours utilisateur et zoning d’écran.'
      },
      {
        id: 'ux-2',
        title: '2. Composants, couleurs et prototype cliquable',
        duration: '28 min',
        content:
          'Créez une bibliothèque de boutons réutilisables et reliez vos écrans pour une présentation client.',
        summary: 'Synthèse : tokens couleur et transitions.'
      }
    ],
    quiz: [
      {
        question: 'Pourquoi réalise-t-on des wireframes avant le design visuel final ?',
        options: [
          'Pour valider l’architecture et les parcours sans perdre de temps sur les détails graphiques',
          'Parce que les écrans n’ont pas besoin de texte',
          'Pour supprimer la phase de test'
        ],
        correctIndex: 0,
        explanation: 'Le wireframe permet d’itérer rapidement sur la structure et l’utilisabilité.'
      }
    ]
  },
  {
    id: 'flutter-mobile',
    title: 'Développement Mobile Flutter & API REST',
    category: 'Développement mobile',
    level: 'Intermédiaire',
    instructor: 'Aminata NDIAYE',
    duration: '12h 00min',
    price: 25000,
    learners: 420,
    isNew: true,
    popularScore: 84,
    createdAt: '2026-12-09',
    status: 'publiée',
    image: '/src/assets/images/course_flutter_mobile_1797507777055.jpg',
    svgTheme: { bg1: '#128C4A', bg2: '#1F2937', tag: 'MOBILE ANDROID / iOS', motif: 'mobile' },
    summary:
      'Créez des applications mobiles fluides pour Android et iOS connectées à une API REST et optimisées pour les connexions mobiles en Afrique de l’Ouest.',
    objectives: [
      'Construire des écrans réactifs avec les widgets Flutter',
      'Consommer une API JSON avec gestion du cache local',
      'Préparer la publication sur Google Play Store'
    ],
    prerequisites: ['Bases en programmation orientée objet ou JavaScript'],
    lessons: [
      {
        id: 'fl-1',
        title: '1. Architecture Flutter et navigation multi-écrans',
        duration: '26 min',
        content:
          'Organisez vos vues, états et thèmes pour offrir une expérience fluide sur smartphones d’entrée de gamme.',
        summary: 'Synthèse : StatefulWidget, Navigator et gestion d’état.'
      },
      {
        id: 'fl-2',
        title: '2. Appels API REST et mode hors-ligne léger',
        duration: '32 min',
        content:
          'Gérez les états de chargement, erreurs réseau et mise en cache des données essentielles.',
        summary: 'Synthèse : requêtes HTTP asynchrones et persistance locale.'
      }
    ],
    quiz: [
      {
        question: 'Quel avantage principal offre Flutter pour les startups locales ?',
        options: [
          'Une base de code unique pour Android et iOS',
          'Il fonctionne uniquement sur serveur Linux',
          'Il ne nécessite aucun écran'
        ],
        correctIndex: 0,
        explanation: 'Flutter compile une même base de code vers Android et iOS nativement.'
      }
    ]
  },
  {
    id: 'cybersecurite-web',
    title: 'Sécurité Web & Protection des Applications',
    category: 'Cybersécurité',
    level: 'Avancé',
    instructor: 'Ousmane FALL',
    duration: '10h 30min',
    price: 30000,
    learners: 312,
    isNew: false,
    popularScore: 79,
    createdAt: '2026-10-28',
    status: 'publiée',
    image: '/src/assets/images/course_cybersecurite_1797507775736.jpg',
    svgTheme: { bg1: '#1F2937', bg2: '#128C4A', tag: 'CYBERSÉCURITÉ', motif: 'shield' },
    summary:
      'Protégez vos applications web contre les vulnérabilités critiques OWASP : injections SQL, XSS, CSRF, contrôle d’accès côté serveur et hachage sécurisé.',
    objectives: [
      'Auditer et corriger les failles XSS et injections SQL',
      'Implémenter le contrôle des rôles côté serveur',
      'Configurer HTTPS, en-têtes de sécurité et gestion de sessions'
    ],
    prerequisites: ['Expérience en développement web front-end et back-end'],
    lessons: [
      {
        id: 'cs-1',
        title: '1. Prévention XSS, CSRF et requêtes paramétrées',
        duration: '28 min',
        content:
          'Comprenez pourquoi la validation côté navigateur ne suffit jamais et sécurisez chaque point d’entrée serveur.',
        summary: 'Synthèse : échappement contextuel, jetons CSRF et requêtes préparées.'
      },
      {
        id: 'cs-2',
        title: '2. Contrôle d’accès par rôles et journalisation',
        duration: '25 min',
        content:
          'Vérifiez les permissions sur chaque action sensible et conservez une traçabilité fiable.',
        summary: 'Synthèse : RBAC serveur et journaux d’audit.'
      }
    ],
    quiz: [
      {
        question: 'Où doit impérativement être vérifié le rôle d’un utilisateur avant une action sensible ?',
        options: [
          'Côté serveur à chaque requête',
          'Uniquement en masquant un bouton en CSS',
          'Dans le titre de la page HTML'
        ],
        correctIndex: 0,
        explanation: 'Masquer un bouton côté client ne protège pas l’API ; le serveur doit toujours vérifier les droits.'
      }
    ]
  }
];

const INITIAL_CERTIFICATES = [
  {
    id: 'BKL-2026-8492',
    recipient: 'Alassane Djigo',
    courseId: 'html-css-ecommerce',
    courseTitle: "Création d'une page web E-commerce en HTML CSS",
    issuedAt: '2026-11-18',
    score: 92,
    status: 'valide'
  },
  {
    id: 'BKL-2026-1024',
    recipient: 'Marième Sow',
    courseId: 'gestion-projet',
    courseTitle: 'Introduction aux bases de la gestion de projet',
    issuedAt: '2026-10-04',
    score: 88,
    status: 'valide'
  }
];

const DEFAULT_STATE = {
  user: {
    firstName: 'Alassane',
    lastName: 'Djigo',
    email: 'alassanedjigo63@gmail.com',
    role: 'apprenant',
    loggedIn: true
  },
  courses: INITIAL_COURSES,
  enrollments: {
    'gestion-projet': {
      completedLessons: ['gp-1'],
      lastLessonId: 'gp-2',
      quizBestScore: null,
      attempts: []
    },
    'html-css-ecommerce': {
      completedLessons: ['hc-1', 'hc-2'],
      lastLessonId: 'hc-2',
      quizBestScore: 92,
      attempts: [{ date: '2026-11-18', score: 92 }]
    }
  },
  certificates: INITIAL_CERTIFICATES,
  transactions: [
    { id: 'TX-SN-4410', learner: 'Khadija Ndiaye', course: 'Développement Mobile Flutter & API REST', method: 'Wave', amount: 25000, status: 'Confirmé', date: '2026-12-14' },
    { id: 'TX-SN-4411', learner: 'Moussa Diallo', course: 'Sécurité Web & Protection des Applications', method: 'Orange Money', amount: 30000, status: 'Confirmé', date: '2026-12-15' }
  ],
  activityLogs: [
    { action: 'Certificat délivré (BKL-2026-8492)', actor: 'Système Bakeli', date: '2026-11-18 14:20' },
    { action: 'Paiement Wave validé (TX-SN-4410)', actor: 'Passerelle Sénégal', date: '2026-12-14 09:42' }
  ],
  lowBandwidth: false,
  filters: {
    query: '',
    category: 'all',
    level: 'all',
    price: 'all',
    sort: 'popular'
  }
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    const defaultImageMap = new Map(INITIAL_COURSES.map((c) => [c.id, c.image]));
    const syncedCourses = Array.isArray(parsed.courses)
      ? parsed.courses.map((c) => ({
          ...c,
          image: c.image || defaultImageMap.get(c.id) || null
        }))
      : structuredClone(INITIAL_COURSES);
    return {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      courses: syncedCourses,
      filters: { ...DEFAULT_STATE.filters, ...(parsed.filters || {}) }
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

let state = loadState();
let activeRoleTab = state.user.loggedIn ? state.user.role : 'apprenant';
let highlightedSearchIdx = -1;

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota issues gracefully
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function normalizeText(str) {
  return String(str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function formatPrice(price) {
  if (!price || price === 0) return '100% Gratuit';
  return `${Number(price).toLocaleString('fr-FR')} FCFA`;
}

function showToast(message) {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => {
    el.remove();
  }, 3600);
}

/* ==========================================================================
   VISUELS SVG POUR CARTES SANS PHOTO
   ========================================================================== */
function buildCourseSvgCover(course) {
  const theme = course.svgTheme || { bg1: '#008B7D', bg2: '#FF8C00', tag: course.category };
  return `
    <svg class="course-thumb-svg" viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHtml(course.title)}">
      <defs>
        <linearGradient id="grad-${escapeHtml(course.id)}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${theme.bg1}" />
          <stop offset="100%" stop-color="${theme.bg2}" />
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill="url(#grad-${escapeHtml(course.id)})" />
      <circle cx="540" cy="70" r="110" fill="rgba(255,255,255,0.09)" />
      <circle cx="90" cy="310" r="95" fill="rgba(255,255,255,0.07)" />
      <text x="44" y="176" fill="#FFFFFF" font-family="Plus Jakarta Sans, sans-serif" font-size="28" font-weight="800">${escapeHtml(course.category)}</text>
      <text x="44" y="214" fill="rgba(255,255,255,0.88)" font-family="DM Sans, sans-serif" font-size="18" font-weight="500">Mode faible débit · ${escapeHtml(course.instructor)}</text>
    </svg>
  `;
}

/* ==========================================================================
   FILTRAGE & BARRE DE RECHERCHE FIXE
   ========================================================================== */
function getFilteredCourses() {
  const q = normalizeText(state.filters.query.trim());
  const published = state.courses.filter((c) => c.status === 'publiée');

  const filtered = published.filter((course) => {
    if (state.filters.category !== 'all' && course.category !== state.filters.category) {
      return false;
    }
    if (state.filters.level !== 'all' && course.level !== state.filters.level) {
      return false;
    }
    if (state.filters.price === 'free' && course.price > 0) {
      return false;
    }
    if (state.filters.price === 'paid' && course.price === 0) {
      return false;
    }
    if (q) {
      const haystack = normalizeText(
        `${course.title} ${course.category} ${course.instructor} ${course.level} ${course.summary}`
      );
      return haystack.includes(q);
    }
    return true;
  });

  if (state.filters.sort === 'popular') {
    filtered.sort((a, b) => b.learners - a.learners);
  } else if (state.filters.sort === 'newest') {
    filtered.sort((a, b) => (b.createdAt > a.createdAt ? 1 : -1));
  } else if (state.filters.sort === 'relevance' && q) {
    filtered.sort((a, b) => {
      const aTitle = normalizeText(a.title).includes(q) ? 1 : 0;
      const bTitle = normalizeText(b.title).includes(q) ? 1 : 0;
      return bTitle - aTitle || b.popularScore - a.popularScore;
    });
  }

  return filtered;
}

function renderSearchDropdown(queryText) {
  const dropdown = document.getElementById('search-dropdown');
  if (!dropdown) return;
  const q = normalizeText(queryText.trim());
  if (!q) {
    dropdown.hidden = true;
    dropdown.innerHTML = '';
    highlightedSearchIdx = -1;
    return;
  }

  const matches = state.courses
    .filter((c) => c.status === 'publiée')
    .filter((c) =>
      normalizeText(`${c.title} ${c.category} ${c.instructor} ${c.level}`).includes(q)
    )
    .slice(0, 6);

  dropdown.hidden = false;

  if (matches.length === 0) {
    dropdown.innerHTML = `
      <div class="search-dropdown-empty">
        Aucune formation trouvée pour « ${escapeHtml(queryText)} ».
      </div>
    `;
    return;
  }

  dropdown.innerHTML = `
    <div class="search-dropdown-header">${matches.length} résultat(s) instantané(s)</div>
    ${matches
      .map(
        (course, idx) => `
      <button
        type="button"
        class="search-result-item ${idx === highlightedSearchIdx ? 'is-highlighted' : ''}"
        data-search-course-id="${escapeHtml(course.id)}"
      >
        <span>
          <span class="search-result-title">${escapeHtml(course.title)}</span>
          <span class="search-result-meta">${escapeHtml(course.category)} · ${escapeHtml(course.level)} · Par ${escapeHtml(course.instructor)}</span>
        </span>
        <span class="search-result-price">${escapeHtml(formatPrice(course.price))}</span>
      </button>
    `
      )
      .join('')}
  `;
}

function getCourseProgress(course) {
  const enrollment = state.enrollments[course.id];
  if (!enrollment) return null;
  const total = course.lessons.length;
  if (!total) return 0;
  return Math.round((enrollment.completedLessons.length / total) * 100);
}

/* ==========================================================================
   RENDU DU CATALOGUE
   ========================================================================== */
function renderCourses() {
  const grid = document.getElementById('courses-grid');
  const emptyState = document.getElementById('courses-empty-state');
  const statusBar = document.getElementById('search-status-bar');
  const statusText = document.getElementById('search-status-text');
  if (!grid || !emptyState || !statusBar || !statusText) return;

  const courses = getFilteredCourses();

  const hasActiveFilters =
    state.filters.query.trim() !== '' ||
    state.filters.category !== 'all' ||
    state.filters.level !== 'all' ||
    state.filters.price !== 'all';

  if (hasActiveFilters) {
    statusBar.hidden = false;
    const queryPart = state.filters.query.trim()
      ? ` pour « ${state.filters.query.trim()} »`
      : '';
    statusText.textContent = `${courses.length} formation(s) trouvée(s)${queryPart}`;
  } else {
    statusBar.hidden = true;
  }

  if (courses.length === 0) {
    grid.innerHTML = '';
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;

  grid.innerHTML = courses
    .map((course, idx) => {
      const progress = getCourseProgress(course);
      const isEnrolled = progress !== null;
      const isFeatured = idx % 3 === 1;
      const thumbHtml =
        course.image && !state.lowBandwidth
          ? `<img src="${escapeHtml(course.image)}" alt="${escapeHtml(course.title)}" loading="lazy" referrerpolicy="no-referrer" />`
          : buildCourseSvgCover(course);

      return `
      <article class="course-card ${isFeatured ? 'is-featured' : ''}">
        <div class="course-thumb">
          ${thumbHtml}
          <div class="course-thumb-scrim">
            <div class="course-thumb-top">
              <span class="course-cat-pill">${escapeHtml(course.category)}</span>
              <span class="course-price-pill ${course.price > 0 ? 'is-paid' : ''}">${escapeHtml(formatPrice(course.price))}</span>
            </div>
            <div class="course-thumb-bottom">
              <span>Formation · ${escapeHtml(course.duration)}</span>
              <span class="course-level-badge">${escapeHtml(course.level)}</span>
            </div>
          </div>
        </div>
        <div class="course-body">
          <h3 class="course-title">${escapeHtml(course.title)}</h3>
          <p class="course-instructor">Par <strong>${escapeHtml(course.instructor)}</strong></p>

          ${
            isEnrolled
              ? `
            <div class="course-progress-wrap">
              <div class="course-progress-head">
                <span>Progression</span>
                <span class="tabular-nums">${progress}%</span>
              </div>
              <div class="progress-track">
                <div class="progress-fill" style="width: ${progress}%"></div>
              </div>
            </div>
          `
              : ''
          }

          <div class="course-footer-meta">
            <span>${course.isNew ? 'Nouveau' : `${course.lessons.length} leçons`}</span>
            <span class="tabular-nums">${course.learners.toLocaleString('fr-FR')} apprenants</span>
          </div>

          <div class="course-card-actions">
            <button
              type="button"
              class="btn ${isFeatured ? 'btn-orange' : isEnrolled ? 'btn-primary' : 'btn-ghost'} course-card-btn"
              data-open-course="${escapeHtml(course.id)}"
            >
              ${isEnrolled ? 'Reprendre le cours' : 'Découvrir le cours'} &rarr;
            </button>
          </div>
        </div>
      </article>
    `;
    })
    .join('');
}

/* ==========================================================================
   RENDU HEADER UTILISATEUR & ESPACE RÔLES
   ========================================================================== */
function renderHeaderAuth() {
  const container = document.getElementById('header-actions');
  if (!container) return;

  const mobileBtnHtml = `
    <button type="button" class="mobile-menu-btn" id="mobile-menu-btn" aria-label="Ouvrir le menu" aria-expanded="false">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
        <line x1="3" y1="6" x2="21" y2="6" />
        <line x1="3" y1="12" x2="21" y2="12" />
        <line x1="3" y1="18" x2="21" y2="18" />
      </svg>
    </button>
  `;

  if (!state.user.loggedIn) {
    container.innerHTML = `
      <button type="button" class="btn-header-primary" data-action="open-auth" data-mode="login">Connexion</button>
      ${mobileBtnHtml}
    `;
    return;
  }

  const initials = `${state.user.firstName[0] || ''}${state.user.lastName[0] || ''}`.toUpperCase();
  const roleLabel =
    state.user.role === 'admin'
      ? 'Administrateur'
      : state.user.role === 'formateur'
        ? 'Formateur'
        : 'Apprenant';

  container.innerHTML = `
    <button type="button" class="user-pill-btn" id="user-menu-toggle" aria-expanded="false" aria-haspopup="true">
      <span class="user-avatar-initials">${escapeHtml(initials)}</span>
      <span class="user-pill-info">
        <span class="user-pill-name">${escapeHtml(state.user.firstName)} ${escapeHtml(state.user.lastName)}</span>
        <span class="user-pill-role">${escapeHtml(roleLabel)}</span>
      </span>
      <span aria-hidden="true">&#9662;</span>
    </button>
    <div class="user-menu-dropdown" id="user-menu-dropdown" hidden>
      <button type="button" class="user-menu-item" data-menu-nav="espace">Mon espace (${escapeHtml(roleLabel)})</button>
      <button type="button" class="user-menu-item" data-menu-nav="profile">Modifier mon profil</button>
      <div class="user-menu-divider"></div>
      <button type="button" class="user-menu-item" data-switch-role="apprenant">Vue Apprenant</button>
      <button type="button" class="user-menu-item" data-switch-role="formateur">Vue Formateur</button>
      <button type="button" class="user-menu-item" data-switch-role="admin">Vue Administration</button>
      <div class="user-menu-divider"></div>
      <button type="button" class="user-menu-item is-danger" id="logout-btn">Déconnexion</button>
    </div>
    ${mobileBtnHtml}
  `;
}

function renderWorkspace() {
  const panel = document.getElementById('workspace-panel');
  if (!panel) return;

  document.querySelectorAll('.role-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.getAttribute('data-role') === activeRoleTab);
  });

  if (activeRoleTab === 'apprenant') {
    const enrolledIds = Object.keys(state.enrollments);
    const enrolledCourses = enrolledIds
      .map((id) => state.courses.find((c) => c.id === id))
      .filter(Boolean);

    const completedCount = enrolledCourses.filter((c) => getCourseProgress(c) === 100).length;
    const myCerts = state.certificates.filter(
      (cert) => normalizeText(cert.recipient) === normalizeText(`${state.user.firstName} ${state.user.lastName}`)
    );

    panel.innerHTML = `
      <div class="workspace-kpi-row">
        <div class="workspace-kpi-box">
          <span class="workspace-kpi-label">Formations suivies</span>
          <span class="workspace-kpi-value tabular-nums">${enrolledCourses.length}</span>
        </div>
        <div class="workspace-kpi-box">
          <span class="workspace-kpi-label">Formations terminées</span>
          <span class="workspace-kpi-value tabular-nums text-green-dark">${completedCount}</span>
        </div>
        <div class="workspace-kpi-box">
          <span class="workspace-kpi-label">Certificats obtenus</span>
          <span class="workspace-kpi-value tabular-nums text-orange">${myCerts.length}</span>
        </div>
        <div class="workspace-kpi-box">
          <span class="workspace-kpi-label">Mode faible débit</span>
          <span class="workspace-kpi-value">${state.lowBandwidth ? 'Activé' : 'Standard'}</span>
        </div>
      </div>

      <div class="workspace-columns">
        <div class="workspace-card">
          <h3>Mes formations</h3>
          ${
            enrolledCourses.length === 0
              ? '<p class="section-desc">Vous n’êtes encore inscrit à aucune formation. Explorez le catalogue pour démarrer.</p>'
              : enrolledCourses
                  .map((course) => {
                    const pct = getCourseProgress(course) || 0;
                    const enr = state.enrollments[course.id];
                    const lastLesson =
                      course.lessons.find((l) => l.id === enr.lastLessonId) || course.lessons[0];
                    return `
                  <div class="enrolled-item">
                    <div class="enrolled-info">
                      <h4>${escapeHtml(course.title)}</h4>
                      <p class="enrolled-sub">Dernière leçon : ${escapeHtml(lastLesson ? lastLesson.title : 'Début')}</p>
                      <div class="progress-track">
                        <div class="progress-fill" style="width: ${pct}%"></div>
                      </div>
                    </div>
                    <button type="button" class="btn btn-primary" data-launch-player="${escapeHtml(course.id)}">
                      Reprendre (${pct}%)
                    </button>
                  </div>
                `;
                  })
                  .join('')
          }
        </div>

        <div class="workspace-card">
          <h3>Mes certificats &amp; notifications</h3>
          ${
            myCerts.length > 0
              ? myCerts
                  .map(
                    (cert) => `
                <div class="enrolled-item">
                  <div class="enrolled-info">
                    <h4>${escapeHtml(cert.courseTitle)}</h4>
                    <p class="enrolled-sub tabular-nums">ID : ${escapeHtml(cert.id)} · Score ${cert.score}% · ${escapeHtml(cert.status)}</p>
                  </div>
                  <button type="button" class="btn btn-ghost" data-view-cert="${escapeHtml(cert.id)}">Voir</button>
                </div>
              `
                  )
                  .join('')
              : '<p class="section-desc">Terminez une formation et réussissez le quiz (&ge; 70%) pour débloquer votre certificat.</p>'
          }
          <ul class="activity-list" style="margin-top: 16px;">
            ${state.activityLogs
              .slice(0, 3)
              .map(
                (log) => `
              <li>
                <strong>${escapeHtml(log.action)}</strong>
                <span class="activity-time">${escapeHtml(log.date)}</span>
              </li>
            `
              )
              .join('')}
          </ul>
        </div>
      </div>
    `;
    return;
  }

  if (activeRoleTab === 'formateur') {
    panel.innerHTML = `
      <div class="workspace-columns">
        <div class="workspace-card">
          <h3>Publier une nouvelle formation</h3>
          <form id="trainer-create-course-form" class="modal-form">
            <div class="form-row">
              <label for="new-course-title">Intitulé de la formation</label>
              <input type="text" id="new-course-title" required placeholder="Ex : Bases de JavaScript moderne" />
            </div>
            <div class="form-row">
              <label for="new-course-cat">Catégorie</label>
              <select id="new-course-cat">
                <option>Programmation &amp; Web</option>
                <option>Développement mobile</option>
                <option>Intelligence artificielle</option>
                <option>Design &amp; UX/UI</option>
                <option>Marketing digital</option>
                <option>Gestion de projet</option>
                <option>Bureautique</option>
                <option>Cybersécurité</option>
              </select>
            </div>
            <div class="form-row">
              <label for="new-course-level">Niveau &amp; Tarif (FCFA, 0 = gratuit)</label>
              <div style="display:flex; gap:10px;">
                <select id="new-course-level" style="flex:1;">
                  <option>Débutant</option>
                  <option>Intermédiaire</option>
                  <option>Avancé</option>
                </select>
                <input type="number" id="new-course-price" min="0" step="500" value="0" style="width:140px;" />
              </div>
            </div>
            <div class="form-row">
              <label for="new-course-summary">Résumé pédagogique</label>
              <textarea id="new-course-summary" rows="2" required placeholder="Objectifs et compétences visées..."></textarea>
            </div>
            <button type="submit" class="btn btn-dark-green">Publier dans le catalogue</button>
          </form>
        </div>

        <div class="workspace-card">
          <h3>Suivi des formations attribuées</h3>
          <div class="data-table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Formation</th>
                  <th>Inscrits</th>
                  <th>Statut</th>
                </tr>
              </thead>
              <tbody>
                ${state.courses
                  .slice(0, 6)
                  .map(
                    (c) => `
                  <tr>
                    <td><strong>${escapeHtml(c.title)}</strong></td>
                    <td class="tabular-nums">${c.learners.toLocaleString('fr-FR')}</td>
                    <td><span class="status-text is-valid">${escapeHtml(c.status)}</span></td>
                  </tr>
                `
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
    return;
  }

  // Vue Administration
  panel.innerHTML = `
    <div class="workspace-kpi-row">
      <div class="workspace-kpi-box">
        <span class="workspace-kpi-label">Catalogue actif</span>
        <span class="workspace-kpi-value tabular-nums">${state.courses.length} cours</span>
      </div>
      <div class="workspace-kpi-box">
        <span class="workspace-kpi-label">Certificats émis</span>
        <span class="workspace-kpi-value tabular-nums text-green-dark">${state.certificates.length}</span>
      </div>
      <div class="workspace-kpi-box">
        <span class="workspace-kpi-label">Transactions locales</span>
        <span class="workspace-kpi-value tabular-nums text-orange">${state.transactions.length}</span>
      </div>
      <div class="workspace-kpi-box">
        <span class="workspace-kpi-label">Sécurité RBAC</span>
        <span class="workspace-kpi-value">4 rôles</span>
      </div>
    </div>

    <div class="workspace-columns">
      <div class="workspace-card">
        <h3>Gestion des certificats &amp; traçabilité</h3>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Identifiant</th>
                <th>Bénéficiaire</th>
                <th>Statut</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              ${state.certificates
                .map(
                  (cert) => `
                <tr>
                  <td class="tabular-nums">${escapeHtml(cert.id)}</td>
                  <td>${escapeHtml(cert.recipient)}</td>
                  <td>
                    <span class="status-text ${cert.status === 'valide' ? 'is-valid' : 'is-revoked'}">
                      ${escapeHtml(cert.status)}
                    </span>
                  </td>
                  <td>
                    <button type="button" class="btn btn-ghost" style="padding:5px 10px; font-size:12px;" data-toggle-cert="${escapeHtml(cert.id)}">
                      ${cert.status === 'valide' ? 'Révoquer' : 'Rétablir'}
                    </button>
                  </td>
                </tr>
              `
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="workspace-card">
        <h3>Paiements Wave &amp; Orange Money</h3>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Réf.</th>
                <th>Moyen</th>
                <th>Montant</th>
                <th>État</th>
              </tr>
            </thead>
            <tbody>
              ${state.transactions
                .map(
                  (tx) => `
                <tr>
                  <td class="tabular-nums">${escapeHtml(tx.id)}</td>
                  <td>${escapeHtml(tx.method)}</td>
                  <td class="tabular-nums">${tx.amount.toLocaleString('fr-FR')} F</td>
                  <td><span class="status-text is-valid">${escapeHtml(tx.status)}</span></td>
                </tr>
              `
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

/* ==========================================================================
   MODALE : DÉTAIL COURS, LECTEUR, QUIZ, AUTH, CERTIFICAT
   ========================================================================== */
function openModal(title, htmlContent, wide = false) {
  const backdrop = document.getElementById('app-modal-backdrop');
  const dialog = document.getElementById('app-modal-dialog');
  const titleEl = document.getElementById('modal-title');
  const bodyEl = document.getElementById('app-modal-body');
  if (!backdrop || !dialog || !titleEl || !bodyEl) return;

  titleEl.textContent = title;
  bodyEl.innerHTML = htmlContent;
  dialog.classList.toggle('is-wide', wide);
  backdrop.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const backdrop = document.getElementById('app-modal-backdrop');
  if (!backdrop) return;
  backdrop.hidden = true;
  document.body.style.overflow = '';
}

function openCourseDetailModal(courseId) {
  const course = state.courses.find((c) => c.id === courseId);
  if (!course) return;
  const isEnrolled = Boolean(state.enrollments[course.id]);

  openModal(
    course.title,
    `
    <div style="display:flex; flex-direction:column; gap:18px;">
      <p class="course-meta-line" style="margin:0;">
        <span>${escapeHtml(course.category)}</span>
        <span class="course-meta-sep">&middot;</span>
        <span>${escapeHtml(course.level)}</span>
        <span class="course-meta-sep">&middot;</span>
        <span>Durée : ${escapeHtml(course.duration)}</span>
        <span class="course-meta-sep">&middot;</span>
        <span>${escapeHtml(formatPrice(course.price))}</span>
      </p>
      <p style="color: var(--gray-body);">${escapeHtml(course.summary)}</p>
      <p style="font-size:14px;">Formateur : <strong>${escapeHtml(course.instructor)}</strong> · <span class="tabular-nums">${course.learners.toLocaleString('fr-FR')}</span> apprenants inscrits</p>

      <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap:16px;">
        <div class="workspace-card">
          <h3>Objectifs pédagogiques</h3>
          <ul style="padding-left:18px; margin:0; font-size:14px; color:var(--gray-body);">
            ${course.objectives.map((o) => `<li style="margin-bottom:6px;">${escapeHtml(o)}</li>`).join('')}
          </ul>
        </div>
        <div class="workspace-card">
          <h3>Programme (${course.lessons.length} leçons + Quiz)</h3>
          <ul style="padding-left:18px; margin:0; font-size:14px; color:var(--gray-body);">
            ${course.lessons.map((l) => `<li style="margin-bottom:6px;">${escapeHtml(l.title)} (${escapeHtml(l.duration)})</li>`).join('')}
          </ul>
        </div>
      </div>

      <div style="display:flex; flex-wrap:wrap; gap:12px; justify-content:flex-end; border-top:1px solid var(--border-hairline); padding-top:16px;">
        <button type="button" class="btn btn-ghost" id="modal-cancel-btn">Fermer</button>
        ${
          isEnrolled
            ? `<button type="button" class="btn btn-primary" data-launch-player="${escapeHtml(course.id)}">Ouvrir le lecteur de cours &rarr;</button>`
            : course.price === 0
              ? `<button type="button" class="btn btn-primary" data-enroll-free="${escapeHtml(course.id)}">S'inscrire gratuitement &rarr;</button>`
              : `<button type="button" class="btn btn-orange" data-open-payment="${escapeHtml(course.id)}">S'inscrire (${escapeHtml(formatPrice(course.price))})</button>`
        }
      </div>
    </div>
    `
  );
}

function openPaymentModal(courseId) {
  const course = state.courses.find((c) => c.id === courseId);
  if (!course) return;
  openModal(
    'Finaliser l’inscription',
    `
    <form id="payment-checkout-form" class="modal-form" data-course-id="${escapeHtml(course.id)}">
      <p>Formation sélectionnée : <strong>${escapeHtml(course.title)}</strong></p>
      <p class="tabular-nums" style="font-size:20px; font-weight:700; color:var(--green-dark);">${escapeHtml(formatPrice(course.price))}</p>
      <div class="form-row">
        <label for="pay-method">Moyen de paiement</label>
        <select id="pay-method">
          <option value="Wave">Wave Sénégal</option>
          <option value="Orange Money">Orange Money</option>
          <option value="Carte bancaire">Carte bancaire (Visa / Mastercard)</option>
        </select>
      </div>
      <div class="form-row">
        <label for="pay-phone">Numéro de téléphone ou référence</label>
        <input type="tel" id="pay-phone" required placeholder="77 000 00 00" />
      </div>
      <button type="submit" class="btn btn-primary btn-full">Confirmer le paiement et accéder au cours</button>
    </form>
    `
  );
}

function openCoursePlayer(courseId, selectedLessonId = null, showQuiz = false) {
  const course = state.courses.find((c) => c.id === courseId);
  if (!course) return;
  if (!state.enrollments[course.id]) {
    enrollInCourse(course.id);
  }
  const enr = state.enrollments[course.id];
  const currentLessonId = selectedLessonId || enr.lastLessonId || course.lessons[0]?.id;
  enr.lastLessonId = currentLessonId;
  saveState();

  const currentLesson = course.lessons.find((l) => l.id === currentLessonId) || course.lessons[0];
  const progress = getCourseProgress(course) || 0;
  const isCompleted = enr.completedLessons.includes(currentLesson.id);
  const allLessonsDone = enr.completedLessons.length >= course.lessons.length;

  const sidebarHtml = `
    <aside class="player-sidebar">
      <p style="font-size:12px; font-weight:700; color:var(--green-dark); margin-bottom:8px;">Progression : <span class="tabular-nums">${progress}%</span></p>
      <div class="progress-track" style="margin-bottom:16px;">
        <div class="progress-fill" style="width:${progress}%"></div>
      </div>
      ${course.lessons
        .map((lesson) => {
          const done = enr.completedLessons.includes(lesson.id);
          const isActive = !showQuiz && lesson.id === currentLesson.id;
          return `
          <button
            type="button"
            class="lesson-btn ${isActive ? 'is-current' : ''}"
            data-player-course="${escapeHtml(course.id)}"
            data-player-lesson="${escapeHtml(lesson.id)}"
          >
            <span>${escapeHtml(lesson.title)}</span>
            <span>${done ? '✓' : escapeHtml(lesson.duration)}</span>
          </button>
        `;
        })
        .join('')}
      <button
        type="button"
        class="lesson-btn ${showQuiz ? 'is-current' : ''}"
        data-player-quiz="${escapeHtml(course.id)}"
        style="margin-top:12px; border-color: var(--orange);"
      >
        <span>Évaluation finale (Quiz)</span>
        <span>${enr.quizBestScore !== null ? `${enr.quizBestScore}%` : 'À passer'}</span>
      </button>
    </aside>
  `;

  let mainStageHtml = '';
  if (showQuiz) {
    mainStageHtml = `
      <div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
          <h3>Quiz de validation — Seuil de réussite : 70%</h3>
          <span class="tabular-nums" style="font-size:13px; color:var(--gray-muted);">Questions : ${course.quiz.length}</span>
        </div>
        <form id="course-quiz-form" data-course-id="${escapeHtml(course.id)}">
          ${course.quiz
            .map(
              (q, qi) => `
            <div class="quiz-question-card">
              <p style="font-weight:700; margin-bottom:6px;">${qi + 1}. ${escapeHtml(q.question)}</p>
              ${q.options
                .map(
                  (opt, oi) => `
                <label class="quiz-option-label">
                  <input type="radio" name="q-${qi}" value="${oi}" required />
                  <span>${escapeHtml(opt)}</span>
                </label>
              `
                )
                .join('')}
            </div>
          `
            )
            .join('')}
          <button type="submit" class="btn btn-primary">Valider mes réponses</button>
        </form>
        <div id="quiz-result-box" style="margin-top:16px;"></div>
      </div>
    `;
  } else {
    mainStageHtml = `
      <div>
        <div class="lesson-stage-box ${state.lowBandwidth ? 'is-low-bw' : ''}">
          <p style="font-size:12px; font-weight:700; color:${state.lowBandwidth ? 'var(--green-dark)' : 'var(--green-primary)'}; margin-bottom:8px;">
            ${state.lowBandwidth ? 'Mode faible débit actif · Synthèse textuelle légère' : 'Lecteur de cours Bakeli · HD adaptative'}
          </p>
          <h3 style="color:${state.lowBandwidth ? 'var(--gray-dark)' : 'var(--white)'}; font-size:20px; margin-bottom:10px;">
            ${escapeHtml(currentLesson.title)}
          </h3>
          <p style="opacity:0.9; line-height:1.65;">${escapeHtml(currentLesson.content)}</p>
        </div>

        <div class="workspace-card" style="margin-bottom:16px;">
          <h3>Support de cours téléchargeable</h3>
          <p style="font-size:14px; color:var(--gray-body); margin-bottom:12px;">${escapeHtml(currentLesson.summary)}</p>
          <button type="button" class="btn btn-ghost" data-download-summary="${escapeHtml(course.id)}|${escapeHtml(currentLesson.id)}">
            Télécharger la fiche récapitulative (.txt)
          </button>
        </div>

        <div style="display:flex; flex-wrap:wrap; justify-content:space-between; gap:12px;">
          <button
            type="button"
            class="btn ${isCompleted ? 'btn-ghost' : 'btn-primary'}"
            data-toggle-lesson="${escapeHtml(course.id)}|${escapeHtml(currentLesson.id)}"
          >
            ${isCompleted ? 'Leçon terminée ✓' : 'Marquer cette leçon comme terminée'}
          </button>
          ${
            allLessonsDone
              ? `<button type="button" class="btn btn-orange" data-player-quiz="${escapeHtml(course.id)}">Passer le quiz final &rarr;</button>`
              : ''
          }
        </div>
      </div>
    `;
  }

  openModal(
    `Cours : ${course.title}`,
    `<div class="player-layout">${sidebarHtml}${mainStageHtml}</div>`,
    true
  );
}

function openAuthModal(mode = 'login') {
  const isRegister = mode === 'register';
  openModal(
    isRegister ? 'Créer un compte Bakeli Learning' : 'Connexion à votre espace',
    `
    <form id="auth-modal-form" class="modal-form" data-mode="${escapeHtml(mode)}">
      ${
        isRegister
          ? `
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
          <div class="form-row">
            <label for="auth-first">Prénom</label>
            <input type="text" id="auth-first" required placeholder="Ex : Fatou" />
          </div>
          <div class="form-row">
            <label for="auth-last">Nom</label>
            <input type="text" id="auth-last" required placeholder="Ex : Diop" />
          </div>
        </div>
      `
          : ''
      }
      <div class="form-row">
        <label for="auth-email">Adresse email</label>
        <input type="email" id="auth-email" required value="${isRegister ? '' : escapeHtml(state.user.email)}" placeholder="vous@exemple.sn" />
      </div>
      <div class="form-row">
        <label for="auth-password">Mot de passe</label>
        <input type="password" id="auth-password" required minlength="6" placeholder="Minimum 6 caractères" />
      </div>
      ${
        isRegister
          ? `
        <label style="display:flex; align-items:center; gap:8px; font-size:13px;">
          <input type="checkbox" required />
          <span>J'accepte les conditions d'utilisation et la politique de confidentialité.</span>
        </label>
      `
          : ''
      }
      <button type="submit" class="btn btn-primary btn-full">
        ${isRegister ? 'Créer mon compte gratuitement' : 'Se connecter'}
      </button>
      <p style="text-align:center; font-size:13px; color:var(--gray-muted);">
        ${
          isRegister
            ? 'Déjà un compte ? <button type="button" class="inline-link-btn" data-action="open-auth" data-mode="login">Se connecter</button>'
            : 'Pas encore inscrit ? <button type="button" class="inline-link-btn" data-action="open-auth" data-mode="register">Créer un compte</button>'
        }
      </p>
    </form>
    `
  );
}

function openCertificateModal(certId) {
  const cert = state.certificates.find((c) => c.id.toUpperCase() === certId.toUpperCase());
  if (!cert) return;

  openModal(
    `Certificat ${cert.id}`,
    `
    <div class="certificate-sheet">
      <div class="certificate-sheet-head">
        <span>BAKELI LEARNING · ORGANISME DE FORMATION</span>
        <span class="tabular-nums">ID : ${escapeHtml(cert.id)}</span>
      </div>
      <p style="font-size:13px; font-weight:700; color:var(--gray-muted);">ATTESTATION DE RÉUSSITE</p>
      <p class="certificate-recipient">${escapeHtml(cert.recipient)}</p>
      <p style="font-size:15px; color:var(--gray-body);">a validé avec succès l'ensemble des modules et l'évaluation finale de la formation :</p>
      <h3 style="font-size:20px; margin-block:14px;">${escapeHtml(cert.courseTitle)}</h3>
      <p class="tabular-nums" style="font-size:13px; color:var(--green-dark); font-weight:700;">
        Note obtenue : ${cert.score}% · Délivré le ${escapeHtml(cert.issuedAt)} · Statut : ${escapeHtml(cert.status.toUpperCase())}
      </p>
      <div class="certificate-footer">
        <div>
          <strong style="display:block; font-size:13px;">Direction Pédagogique Bakeli</strong>
          <span style="font-size:12px; color:var(--gray-muted);">Dakar, Sénégal · Signature autorisée</span>
        </div>
        <svg width="72" height="72" viewBox="0 0 64 64" aria-label="QR code de vérification">
          <rect width="64" height="64" fill="#FFFFFF" stroke="#128C4A" stroke-width="2" />
          <rect x="6" y="6" width="16" height="16" fill="#1F2937" />
          <rect x="10" y="10" width="8" height="8" fill="#FFFFFF" />
          <rect x="42" y="6" width="16" height="16" fill="#1F2937" />
          <rect x="46" y="10" width="8" height="8" fill="#FFFFFF" />
          <rect x="6" y="42" width="16" height="16" fill="#1F2937" />
          <rect x="10" y="46" width="8" height="8" fill="#FFFFFF" />
          <rect x="28" y="28" width="8" height="8" fill="#128C4A" />
          <rect x="40" y="34" width="10" height="6" fill="#1F2937" />
          <rect x="30" y="44" width="14" height="10" fill="#1F2937" />
        </svg>
      </div>
    </div>
    <div style="display:flex; justify-content:flex-end; gap:10px; margin-top:16px;">
      <button type="button" class="btn btn-primary" onclick="window.print()">Imprimer / Enregistrer en PDF</button>
    </div>
    `
  );
}

function enrollInCourse(courseId) {
  if (!state.enrollments[courseId]) {
    const course = state.courses.find((c) => c.id === courseId);
    state.enrollments[courseId] = {
      completedLessons: [],
      lastLessonId: course?.lessons[0]?.id || null,
      quizBestScore: null,
      attempts: []
    };
    if (course) {
      course.learners += 1;
      state.activityLogs.unshift({
        action: `Inscription au cours « ${course.title} »`,
        actor: `${state.user.firstName} ${state.user.lastName}`,
        date: new Date().toISOString().slice(0, 16).replace('T', ' ')
      });
    }
    saveState();
    renderCourses();
    renderWorkspace();
  }
}

/* ==========================================================================
   INITIALISATION ET ÉCOUTEURS D'ÉVÉNEMENTS
   ========================================================================== */
function syncFilterControlsUI() {
  document.querySelectorAll('.cat-tab').forEach((tab) => {
    const active = tab.getAttribute('data-category') === state.filters.category;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
  });
  const levelSel = document.getElementById('filter-level');
  const priceSel = document.getElementById('filter-price');
  const sortSel = document.getElementById('filter-sort');
  const searchInput = document.getElementById('global-search-input');
  const clearBtn = document.getElementById('search-clear-btn');

  if (levelSel) levelSel.value = state.filters.level;
  if (priceSel) priceSel.value = state.filters.price;
  if (sortSel) sortSel.value = state.filters.sort;
  if (searchInput) searchInput.value = state.filters.query;
  if (clearBtn) clearBtn.hidden = !state.filters.query.trim();
}

function resetAllFilters() {
  state.filters = {
    query: '',
    category: 'all',
    level: 'all',
    price: 'all',
    sort: 'popular'
  };
  saveState();
  syncFilterControlsUI();
  renderSearchDropdown('');
  renderCourses();
}

function init() {
  renderHeaderAuth();
  syncFilterControlsUI();
  renderCourses();
  renderWorkspace();

  // Ombre au défilement sur l'en-tête fixe
  const topChrome = document.getElementById('top-chrome-sticky');
  window.addEventListener(
    'scroll',
    () => {
      if (topChrome) {
        topChrome.classList.toggle('is-scrolled', window.scrollY > 12);
      }
    },
    { passive: true }
  );

  // Lien navigation "Les plus suivis"
  document.getElementById('nav-popular-link')?.addEventListener('click', () => {
    state.filters.sort = 'popular';
    state.filters.category = 'all';
    syncFilterControlsUI();
    renderCourses();
  });

  // Barre de recherche fixe : saisie en temps réel + soumission + navigation clavier
  const searchForm = document.getElementById('global-search-form');
  const searchInput = document.getElementById('global-search-input');
  const clearBtn = document.getElementById('search-clear-btn');
  const searchDropdown = document.getElementById('search-dropdown');

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const val = e.target.value;
      state.filters.query = val;
      if (clearBtn) clearBtn.hidden = !val.trim();
      highlightedSearchIdx = -1;
      renderSearchDropdown(val);
      renderCourses();
    });

    searchInput.addEventListener('keydown', (e) => {
      const items = searchDropdown ? Array.from(searchDropdown.querySelectorAll('.search-result-item')) : [];
      if (e.key === 'ArrowDown' && items.length) {
        e.preventDefault();
        highlightedSearchIdx = (highlightedSearchIdx + 1) % items.length;
        renderSearchDropdown(searchInput.value);
      } else if (e.key === 'ArrowUp' && items.length) {
        e.preventDefault();
        highlightedSearchIdx = (highlightedSearchIdx - 1 + items.length) % items.length;
        renderSearchDropdown(searchInput.value);
      } else if (e.key === 'Escape' && searchDropdown) {
        searchDropdown.hidden = true;
      }
    });
  }

  if (clearBtn && searchInput) {
    clearBtn.addEventListener('click', () => {
      searchInput.value = '';
      state.filters.query = '';
      clearBtn.hidden = true;
      renderSearchDropdown('');
      saveState();
      renderCourses();
      searchInput.focus();
    });
  }

  if (searchForm && searchInput) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (highlightedSearchIdx >= 0 && searchDropdown) {
        const items = searchDropdown.querySelectorAll('.search-result-item');
        const picked = items[highlightedSearchIdx];
        if (picked) {
          const cid = picked.getAttribute('data-search-course-id');
          if (cid) {
            searchDropdown.hidden = true;
            openCourseDetailModal(cid);
            return;
          }
        }
      }
      state.filters.query = searchInput.value;
      saveState();
      if (searchDropdown) searchDropdown.hidden = true;
      renderCourses();
      document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // Fermer les menus/dropdowns au clic extérieur
  document.addEventListener('click', (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;

    if (searchDropdown && !target.closest('.header-search-wrap')) {
      searchDropdown.hidden = true;
    }

    const userDropdown = document.getElementById('user-menu-dropdown');
    if (userDropdown && !target.closest('#header-actions')) {
      userDropdown.hidden = true;
    }
  });

  // Filtres catégorie / niveau / prix / tri
  document.getElementById('category-tabs')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.cat-tab');
    if (!btn) return;
    state.filters.category = btn.getAttribute('data-category') || 'all';
    saveState();
    syncFilterControlsUI();
    renderCourses();
  });

  document.getElementById('filter-level')?.addEventListener('change', (e) => {
    state.filters.level = e.target.value;
    saveState();
    renderCourses();
  });

  document.getElementById('filter-price')?.addEventListener('change', (e) => {
    state.filters.price = e.target.value;
    saveState();
    renderCourses();
  });

  document.getElementById('filter-sort')?.addEventListener('change', (e) => {
    state.filters.sort = e.target.value;
    saveState();
    renderCourses();
  });

  document.getElementById('quick-popular-btn')?.addEventListener('click', () => {
    state.filters.sort = 'popular';
    state.filters.category = 'all';
    document.getElementById('quick-popular-btn')?.classList.add('is-active');
    document.getElementById('quick-all-btn')?.classList.remove('is-active');
    syncFilterControlsUI();
    renderCourses();
  });

  document.getElementById('quick-all-btn')?.addEventListener('click', () => {
    document.getElementById('quick-all-btn')?.classList.add('is-active');
    document.getElementById('quick-popular-btn')?.classList.remove('is-active');
    resetAllFilters();
  });

  document.getElementById('reset-all-filters-btn')?.addEventListener('click', resetAllFilters);
  document.getElementById('empty-reset-btn')?.addEventListener('click', resetAllFilters);

  // Mode faible débit
  const lowBwToggle = document.getElementById('low-bandwidth-toggle');
  const lowBwStatus = document.getElementById('low-bandwidth-status');
  if (lowBwToggle && lowBwStatus) {
    lowBwToggle.checked = state.lowBandwidth;
    lowBwStatus.textContent = state.lowBandwidth ? 'Activé' : 'Désactivé';
    lowBwToggle.addEventListener('change', () => {
      state.lowBandwidth = lowBwToggle.checked;
      lowBwStatus.textContent = state.lowBandwidth ? 'Activé' : 'Désactivé';
      saveState();
      renderCourses();
      renderWorkspace();
      showToast(state.lowBandwidth ? 'Mode faible débit activé : contenu allégé.' : 'Mode standard rétabli.');
    });
  }

  // Vérification publique des certificats
  document.getElementById('cert-verify-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('cert-id-input');
    const resultBox = document.getElementById('cert-verify-result');
    if (!input || !resultBox) return;

    const id = input.value.trim().toUpperCase();
    const cert = state.certificates.find((c) => c.id.toUpperCase() === id);
    resultBox.hidden = false;

    if (!cert) {
      resultBox.innerHTML = `<p class="status-text is-revoked">Aucun certificat trouvé pour l'identifiant « ${escapeHtml(id)} ».</p>`;
      return;
    }

    if (cert.status !== 'valide') {
      resultBox.innerHTML = `<p class="status-text is-revoked">Certificat ${escapeHtml(cert.id)} révoqué par l'administration.</p>`;
      return;
    }

    resultBox.innerHTML = `
      <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px;">
        <div>
          <p class="status-text is-valid">Certificat authentique et valide</p>
          <p><strong>${escapeHtml(cert.recipient)}</strong> — ${escapeHtml(cert.courseTitle)} (Délivré le ${escapeHtml(cert.issuedAt)} · Note ${cert.score}%)</p>
        </div>
        <button type="button" class="btn btn-ghost" data-view-cert="${escapeHtml(cert.id)}">Afficher le document</button>
      </div>
    `;
  });

  // FAQ accordéon
  document.getElementById('faq-list')?.addEventListener('click', (e) => {
    const trigger = e.target.closest('.faq-trigger');
    if (!trigger) return;
    const expanded = trigger.getAttribute('aria-expanded') === 'true';
    trigger.setAttribute('aria-expanded', String(!expanded));
    const answer = trigger.nextElementSibling;
    if (answer instanceof HTMLElement) {
      answer.hidden = expanded;
    }
  });

  // Formulaire de contact
  document.getElementById('contact-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const feedback = document.getElementById('contact-feedback');
    if (feedback) {
      feedback.hidden = false;
      feedback.textContent = 'Merci ! Votre message a bien été transmis au support Bakeli Learning.';
    }
    e.target.reset();
    showToast('Demande envoyée au support Bakeli.');
  });

  // Délégation globale de clics (cartes, modale, menu utilisateur, rôles, lecteur, quiz)
  document.addEventListener('click', (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;

    const searchPick = target.closest('[data-search-course-id]');
    if (searchPick) {
      const cid = searchPick.getAttribute('data-search-course-id');
      if (searchDropdown) searchDropdown.hidden = true;
      if (cid) openCourseDetailModal(cid);
      return;
    }

    const openCourseBtn = target.closest('[data-open-course]');
    if (openCourseBtn) {
      openCourseDetailModal(openCourseBtn.getAttribute('data-open-course'));
      return;
    }

    const launchPlayerBtn = target.closest('[data-launch-player]');
    if (launchPlayerBtn) {
      openCoursePlayer(launchPlayerBtn.getAttribute('data-launch-player'));
      return;
    }

    const enrollFreeBtn = target.closest('[data-enroll-free]');
    if (enrollFreeBtn) {
      const cid = enrollFreeBtn.getAttribute('data-enroll-free');
      enrollInCourse(cid);
      showToast('Inscription confirmée ! Bon apprentissage.');
      openCoursePlayer(cid);
      return;
    }

    const openPayBtn = target.closest('[data-open-payment]');
    if (openPayBtn) {
      openPaymentModal(openPayBtn.getAttribute('data-open-payment'));
      return;
    }

    const lessonPick = target.closest('[data-player-course]');
    if (lessonPick) {
      openCoursePlayer(
        lessonPick.getAttribute('data-player-course'),
        lessonPick.getAttribute('data-player-lesson'),
        false
      );
      return;
    }

    const quizPick = target.closest('[data-player-quiz]');
    if (quizPick) {
      openCoursePlayer(quizPick.getAttribute('data-player-quiz'), null, true);
      return;
    }

    const toggleLessonBtn = target.closest('[data-toggle-lesson]');
    if (toggleLessonBtn) {
      const [cid, lid] = (toggleLessonBtn.getAttribute('data-toggle-lesson') || '').split('|');
      const enr = state.enrollments[cid];
      if (enr) {
        if (enr.completedLessons.includes(lid)) {
          enr.completedLessons = enr.completedLessons.filter((x) => x !== lid);
        } else {
          enr.completedLessons.push(lid);
        }
        saveState();
        renderCourses();
        renderWorkspace();
        openCoursePlayer(cid, lid, false);
      }
      return;
    }

    const downloadBtn = target.closest('[data-download-summary]');
    if (downloadBtn) {
      const [cid, lid] = (downloadBtn.getAttribute('data-download-summary') || '').split('|');
      const course = state.courses.find((c) => c.id === cid);
      const lesson = course?.lessons.find((l) => l.id === lid);
      if (course && lesson) {
        const blob = new Blob(
          [`BAKELI LEARNING\nFormation : ${course.title}\nLeçon : ${lesson.title}\n\n${lesson.content}\n\n${lesson.summary}\n`],
          { type: 'text/plain;charset=utf-8' }
        );
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${course.id}-${lesson.id}.txt`;
        a.click();
        URL.revokeObjectURL(url);
        showToast('Fiche récapitulative téléchargée.');
      }
      return;
    }

    const viewCertBtn = target.closest('[data-view-cert]');
    if (viewCertBtn) {
      openCertificateModal(viewCertBtn.getAttribute('data-view-cert'));
      return;
    }

    const toggleCertBtn = target.closest('[data-toggle-cert]');
    if (toggleCertBtn) {
      const cid = toggleCertBtn.getAttribute('data-toggle-cert');
      const cert = state.certificates.find((c) => c.id === cid);
      if (cert) {
        cert.status = cert.status === 'valide' ? 'révoqué' : 'valide';
        state.activityLogs.unshift({
          action: `Certificat ${cert.id} marqué comme ${cert.status}`,
          actor: 'Administration',
          date: new Date().toISOString().slice(0, 16).replace('T', ' ')
        });
        saveState();
        renderWorkspace();
        showToast(`Statut du certificat ${cert.id} mis à jour.`);
      }
      return;
    }

    const authBtn = target.closest('[data-action="open-auth"]');
    if (authBtn) {
      openAuthModal(authBtn.getAttribute('data-mode') || 'login');
      return;
    }

    const roleBtn = target.closest('.role-btn');
    if (roleBtn) {
      activeRoleTab = roleBtn.getAttribute('data-role') || 'apprenant';
      renderWorkspace();
      return;
    }

    if (target.closest('#user-menu-toggle')) {
      const dd = document.getElementById('user-menu-dropdown');
      if (dd) dd.hidden = !dd.hidden;
      return;
    }

    const switchRoleItem = target.closest('[data-switch-role]');
    if (switchRoleItem) {
      const newRole = switchRoleItem.getAttribute('data-switch-role');
      state.user.role = newRole;
      activeRoleTab = newRole;
      saveState();
      renderHeaderAuth();
      renderWorkspace();
      document.getElementById('espace-membre')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    const menuNav = target.closest('[data-menu-nav]');
    if (menuNav) {
      const dest = menuNav.getAttribute('data-menu-nav');
      const dd = document.getElementById('user-menu-dropdown');
      if (dd) dd.hidden = true;
      if (dest === 'espace') {
        document.getElementById('espace-membre')?.scrollIntoView({ behavior: 'smooth' });
      } else if (dest === 'profile') {
        openAuthModal('register');
      }
      return;
    }

    if (target.closest('#logout-btn')) {
      state.user.loggedIn = false;
      saveState();
      renderHeaderAuth();
      showToast('Vous êtes déconnecté.');
      return;
    }

    if (target.closest('#mobile-menu-btn')) {
      const drawer = document.getElementById('mobile-drawer');
      if (drawer) drawer.hidden = !drawer.hidden;
      return;
    }

    const legalBtn = target.closest('[data-legal]');
    if (legalBtn) {
      const type = legalBtn.getAttribute('data-legal');
      const texts = {
        about: {
          title: 'À propos de Bakeli Learning',
          body: 'Bakeli Learning est la plateforme d’apprentissage en ligne et de certification dédiée aux métiers du numérique au Sénégal et en Afrique de l’Ouest.'
        },
        terms: {
          title: 'Conditions d’utilisation',
          body: 'Les formations et supports pédagogiques sont réservés aux apprenants inscrits. Les certificats sont délivrés uniquement après validation des modules et quiz requis.'
        },
        privacy: {
          title: 'Politique de confidentialité',
          body: 'Bakeli Learning collecte uniquement les données nécessaires à votre parcours de formation, à la délivrance de vos certificats et à l’assistance pédagogique.'
        }
      };
      const entry = texts[type];
      if (entry) openModal(entry.title, `<p style="color:var(--gray-body);">${entry.body}</p>`);
      return;
    }

    if (target.closest('#modal-close-btn') || target.closest('#modal-cancel-btn') || target.id === 'app-modal-backdrop') {
      closeModal();
    }
  });

  // Soumissions de formulaires dynamiques dans les modales et l'espace formateur
  document.addEventListener('submit', (e) => {
    const form = e.target;
    if (!(form instanceof HTMLFormElement)) return;

    if (form.id === 'auth-modal-form') {
      e.preventDefault();
      const mode = form.getAttribute('data-mode');
      const email = document.getElementById('auth-email')?.value.trim();
      if (mode === 'register') {
        state.user.firstName = document.getElementById('auth-first')?.value.trim() || 'Apprenant';
        state.user.lastName = document.getElementById('auth-last')?.value.trim() || 'Bakeli';
      }
      if (email) state.user.email = email;
      state.user.loggedIn = true;
      saveState();
      renderHeaderAuth();
      renderWorkspace();
      closeModal();
      showToast(`Bienvenue ${state.user.firstName} !`);
    }

    if (form.id === 'payment-checkout-form') {
      e.preventDefault();
      const cid = form.getAttribute('data-course-id');
      const method = document.getElementById('pay-method')?.value || 'Wave';
      const course = state.courses.find((c) => c.id === cid);
      if (course) {
        state.transactions.unshift({
          id: `TX-SN-${Math.floor(1000 + Math.random() * 9000)}`,
          learner: `${state.user.firstName} ${state.user.lastName}`,
          course: course.title,
          method,
          amount: course.price,
          status: 'Confirmé',
          date: new Date().toISOString().slice(0, 10)
        });
        enrollInCourse(course.id);
        showToast(`Paiement ${method} confirmé ! Accès débloqué.`);
        openCoursePlayer(course.id);
      }
    }

    if (form.id === 'course-quiz-form') {
      e.preventDefault();
      const cid = form.getAttribute('data-course-id');
      const course = state.courses.find((c) => c.id === cid);
      const enr = state.enrollments[cid];
      if (!course || !enr) return;

      let correct = 0;
      const details = course.quiz.map((q, qi) => {
        const chosen = Number(new FormData(form).get(`q-${qi}`));
        const ok = chosen === q.correctIndex;
        if (ok) correct += 1;
        return `<li style="margin-bottom:6px;"><strong>Q${qi + 1} :</strong> ${ok ? 'Correct' : 'Incorrect'} — ${escapeHtml(q.explanation)}</li>`;
      });

      const score = Math.round((correct / course.quiz.length) * 100);
      enr.attempts.push({ date: new Date().toISOString().slice(0, 10), score });
      if (enr.quizBestScore === null || score > enr.quizBestScore) {
        enr.quizBestScore = score;
      }

      const passed = score >= 70;
      let certHtml = '';

      if (passed) {
        const recipient = `${state.user.firstName} ${state.user.lastName}`;
        let existing = state.certificates.find(
          (c) => c.courseId === course.id && normalizeText(c.recipient) === normalizeText(recipient)
        );
        if (!existing) {
          existing = {
            id: `BKL-2026-${Math.floor(1000 + Math.random() * 9000)}`,
            recipient,
            courseId: course.id,
            courseTitle: course.title,
            issuedAt: new Date().toISOString().slice(0, 10),
            score,
            status: 'valide'
          };
          state.certificates.unshift(existing);
          state.activityLogs.unshift({
            action: `Certificat obtenu (${existing.id}) pour ${course.title}`,
            actor: recipient,
            date: new Date().toISOString().slice(0, 16).replace('T', ' ')
          });
        }
        certHtml = `
          <div style="margin-top:12px;">
            <button type="button" class="btn btn-primary" data-view-cert="${escapeHtml(existing.id)}">
              Télécharger mon certificat (${escapeHtml(existing.id)})
            </button>
          </div>
        `;
      }

      saveState();
      renderWorkspace();

      const resBox = document.getElementById('quiz-result-box');
      if (resBox) {
        resBox.innerHTML = `
          <div class="workspace-card" style="border-color: ${passed ? 'var(--green-dark)' : 'var(--orange)'};">
            <h4 style="color:${passed ? 'var(--green-dark)' : '#C96A00'}; margin-bottom:8px;">
              Résultat : ${score}% (${correct}/${course.quiz.length}) — ${passed ? 'Réussi !' : 'Score insuffisant (70% requis)'}
            </h4>
            <ul style="padding-left:18px; margin:0; font-size:13px; color:var(--gray-body);">
              ${details.join('')}
            </ul>
            ${certHtml}
          </div>
        `;
      }
    }

    if (form.id === 'trainer-create-course-form') {
      e.preventDefault();
      const title = document.getElementById('new-course-title')?.value.trim();
      const category = document.getElementById('new-course-cat')?.value;
      const level = document.getElementById('new-course-level')?.value;
      const price = Number(document.getElementById('new-course-price')?.value || 0);
      const summary = document.getElementById('new-course-summary')?.value.trim();

      if (!title || !summary) return;

      const newCourse = {
        id: `custom-${Date.now()}`,
        title,
        category,
        level,
        instructor: `${state.user.firstName} ${state.user.lastName}`,
        duration: '4h 00min',
        price,
        learners: 1,
        isNew: true,
        popularScore: 80,
        createdAt: new Date().toISOString().slice(0, 10),
        status: 'publiée',
        image: null,
        svgTheme: { bg1: '#128C4A', bg2: '#25D366', tag: category.toUpperCase() },
        summary,
        objectives: ['Comprendre les fondamentaux pratiques', 'Réaliser un projet guidé'],
        prerequisites: ['Aucun prérequis'],
        lessons: [
          {
            id: `l-${Date.now()}`,
            title: '1. Introduction et mise en pratique',
            duration: '20 min',
            content: summary,
            summary: 'Synthèse téléchargeable du module introductif.'
          }
        ],
        quiz: [
          {
            question: `Avez-vous assimilé les objectifs de « ${title} » ?`,
            options: ['Oui, je suis prêt pour la suite', 'Je souhaite revoir la leçon'],
            correctIndex: 0,
            explanation: 'Parfait, vous pouvez valider ce module.'
          }
        ]
      };

      state.courses.unshift(newCourse);
      saveState();
      renderCourses();
      renderWorkspace();
      form.reset();
      showToast(`Formation « ${title} » publiée dans le catalogue !`);
    }
  });

  // Fermer la modale avec Échap
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
    }
  });
}

document.addEventListener('DOMContentLoaded', init);
