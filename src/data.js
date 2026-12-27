// Contenus du portfolio : textes de l'interface, parcours, compétences et projets.
// Une valeur peut être une chaîne (identique dans toutes les langues)
// ou un objet { fr, en, es, de }.
// La couleur d'un projet (« tone ») sert à sa pastille : bleu, rouge, jaune, vert, violet, turquoise.

export const LANGS = ['fr', 'en', 'es', 'de'];

export const contact = {
  email: 'promateoesteban1@gmail.com',
  emailHref: 'https://mail.google.com/mail/?view=cm&to=promateoesteban1@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mat%C3%A9o-esteban-9409942a8/',
  github: 'https://github.com/Mat-Est',
};

export const translations = {
  fr: {
    meta: { title: 'Matéo Esteban — Data Engineer' },
    ui: { menu: 'Menu', close: 'Fermer', theme: 'Changer de thème', language: 'Langue', nav: 'Navigation principale' },
    nav: { projects: 'Projets', experience: 'Parcours', skills: 'Compétences', contact: 'Contact' },
    hero: {
      status: 'En alternance chez Decathlon Electronics',
      role: 'Data Engineer',
      lead: 'Étudiant en Master SIAD (Systèmes d’Information et Aide à la Décision) à l’Université de Lille et alternant data engineer chez Decathlon Electronics. Diplômé d’un BUT Science des Données, je conçois des tableaux de bord, j’analyse des données et j’automatise leur traitement pour faciliter la prise de décision.',
      ctaProjects: 'Voir mes projets',
      ctaContact: 'Me contacter',
      portraitAlt: 'Portrait de Matéo Esteban',
    },
    facts: [
      { icon: 'school', label: 'Formation', value: 'Master SIAD', sub: 'Université de Lille' },
      { icon: 'work', label: 'Poste actuel', value: 'Data Engineer en alternance', sub: 'Decathlon Electronics' },
      { icon: 'place', label: 'Localisation', value: 'Lille', sub: 'Hauts-de-France' },
    ],
    projects: {
      title: 'Projets',
      intro: 'Projets universitaires, personnels et professionnels. Ouvrez un projet pour voir son contexte, la méthode suivie et les résultats.',
      cta: 'Voir le projet',
      featured: 'Nouveau',
      showMore: 'Voir plus de projets',
      showLess: 'Voir moins de projets',
    },
    experience: { title: 'Parcours', intro: 'Mon expérience professionnelle et ma formation.', work: 'Expérience professionnelle', school: 'Formation', viewDetail: 'Voir le détail du stage' },
    skills: { title: 'Compétences', intro: 'Les outils et les méthodes que j’utilise, regroupés par domaine.', showMore: 'Voir plus', showLess: 'Voir moins' },
    detail: {
      back: 'Tous les projets', context: 'Contexte', methodology: 'Méthodologie', results: 'Résultats', tools: 'Outils',
      openApp: 'Ouvrir l’application', openCode: 'Voir le code sur GitHub', prev: 'Projet précédent', next: 'Projet suivant', enlarge: 'Agrandir l’image',
      prevImage: 'Image précédente', nextImage: 'Image suivante',
      imageOf: (i, n) => `Image ${i} sur ${n}`,
    },
    contact: {
      title: 'Contact',
      text: 'Une question, un projet ou une opportunité ? Écrivez-moi par e-mail ou contactez-moi sur LinkedIn.',
      email: 'E-mail',
    },
    footer: 'Master SIAD · Université de Lille',
  },
  en: {
    meta: { title: 'Matéo Esteban — Data Engineer' },
    ui: { menu: 'Menu', close: 'Close', theme: 'Toggle theme', language: 'Language', nav: 'Main navigation' },
    nav: { projects: 'Projects', experience: 'Experience', skills: 'Skills', contact: 'Contact' },
    hero: {
      status: 'Apprentice at Decathlon Electronics',
      role: 'Data Engineer',
      lead: 'Master’s student in Information Systems and Decision Support (SIAD) at the University of Lille and apprentice data engineer at Decathlon Electronics. With a BUT in Data Science, I build dashboards, analyse data and automate its processing to support decision-making.',
      ctaProjects: 'See my projects',
      ctaContact: 'Get in touch',
      portraitAlt: 'Portrait of Matéo Esteban',
    },
    facts: [
      { icon: 'school', label: 'Education', value: 'Master SIAD', sub: 'University of Lille' },
      { icon: 'work', label: 'Current role', value: 'Data Engineer (apprenticeship)', sub: 'Decathlon Electronics' },
      { icon: 'place', label: 'Location', value: 'Lille, France', sub: 'Hauts-de-France' },
    ],
    projects: {
      title: 'Projects',
      intro: 'Academic, personal and professional projects. Open a project to see its context, approach and results.',
      cta: 'View project',
      featured: 'New',
      showMore: 'Show more projects',
      showLess: 'Show fewer projects',
    },
    experience: { title: 'Experience', intro: 'My work experience and education.', work: 'Work experience', school: 'Education', viewDetail: 'View the internship' },
    skills: { title: 'Skills', intro: 'The tools and methods I use, grouped by area.', showMore: 'Show more', showLess: 'Show less' },
    detail: {
      back: 'All projects', context: 'Context', methodology: 'Approach', results: 'Results', tools: 'Tools',
      openApp: 'Open the application', openCode: 'View the code on GitHub', prev: 'Previous project', next: 'Next project', enlarge: 'Enlarge image',
      prevImage: 'Previous image', nextImage: 'Next image',
      imageOf: (i, n) => `Image ${i} of ${n}`,
    },
    contact: {
      title: 'Contact',
      text: 'A question, a project or an opportunity? Email me or reach out on LinkedIn.',
      email: 'Email',
    },
    footer: 'Master SIAD · University of Lille',
  },
  es: {
    meta: { title: 'Matéo Esteban — Data Engineer' },
    ui: { menu: 'Menú', close: 'Cerrar', theme: 'Cambiar tema', language: 'Idioma', nav: 'Navegación principal' },
    nav: { projects: 'Proyectos', experience: 'Trayectoria', skills: 'Competencias', contact: 'Contacto' },
    hero: {
      status: 'En alternancia en Decathlon Electronics',
      role: 'Data Engineer',
      lead: 'Estudiante del Máster SIAD (Sistemas de Información y Ayuda a la Decisión) en la Universidad de Lille y data engineer en alternancia en Decathlon Electronics. Titulado de un BUT en Ciencia de Datos, diseño cuadros de mando, analizo datos y automatizo su tratamiento para facilitar la toma de decisiones.',
      ctaProjects: 'Ver mis proyectos',
      ctaContact: 'Contactar',
      portraitAlt: 'Retrato de Matéo Esteban',
    },
    facts: [
      { icon: 'school', label: 'Formación', value: 'Máster SIAD', sub: 'Universidad de Lille' },
      { icon: 'work', label: 'Puesto actual', value: 'Data Engineer en alternancia', sub: 'Decathlon Electronics' },
      { icon: 'place', label: 'Ubicación', value: 'Lille, Francia', sub: 'Altos de Francia' },
    ],
    projects: {
      title: 'Proyectos',
      intro: 'Proyectos universitarios, personales y profesionales. Abre un proyecto para ver su contexto, la metodología y los resultados.',
      cta: 'Ver proyecto',
      featured: 'Nuevo',
      showMore: 'Ver más proyectos',
      showLess: 'Ver menos proyectos',
    },
    experience: { title: 'Trayectoria', intro: 'Mi experiencia profesional y mi formación.', work: 'Experiencia profesional', school: 'Formación', viewDetail: 'Ver las prácticas' },
    skills: { title: 'Competencias', intro: 'Las herramientas y los métodos que utilizo, agrupados por ámbito.', showMore: 'Ver más', showLess: 'Ver menos' },
    detail: {
      back: 'Todos los proyectos', context: 'Contexto', methodology: 'Metodología', results: 'Resultados', tools: 'Herramientas',
      openApp: 'Abrir la aplicación', openCode: 'Ver el código en GitHub', prev: 'Proyecto anterior', next: 'Proyecto siguiente', enlarge: 'Ampliar imagen',
      prevImage: 'Imagen anterior', nextImage: 'Imagen siguiente',
      imageOf: (i, n) => `Imagen ${i} de ${n}`,
    },
    contact: {
      title: 'Contacto',
      text: '¿Una pregunta, un proyecto o una oportunidad? Escríbeme por correo o contáctame en LinkedIn.',
      email: 'Correo',
    },
    footer: 'Máster SIAD · Universidad de Lille',
  },
  de: {
    meta: { title: 'Matéo Esteban — Data Engineer' },
    ui: { menu: 'Menü', close: 'Schließen', theme: 'Farbschema wechseln', language: 'Sprache', nav: 'Hauptnavigation' },
    nav: { projects: 'Projekte', experience: 'Werdegang', skills: 'Kompetenzen', contact: 'Kontakt' },
    hero: {
      status: 'Duales Studium bei Decathlon Electronics',
      role: 'Data Engineer',
      lead: 'Masterstudent im Studiengang SIAD (Informationssysteme und Entscheidungsunterstützung) an der Universität Lille und Data Engineer im dualen Studium bei Decathlon Electronics. Mit einem BUT in Data Science erstelle ich Dashboards, analysiere Daten und automatisiere ihre Verarbeitung, um Entscheidungen zu erleichtern.',
      ctaProjects: 'Meine Projekte',
      ctaContact: 'Kontakt aufnehmen',
      portraitAlt: 'Porträt von Matéo Esteban',
    },
    facts: [
      { icon: 'school', label: 'Ausbildung', value: 'Master SIAD', sub: 'Universität Lille' },
      { icon: 'work', label: 'Aktuelle Position', value: 'Data Engineer (duales Studium)', sub: 'Decathlon Electronics' },
      { icon: 'place', label: 'Standort', value: 'Lille, Frankreich', sub: 'Hauts-de-France' },
    ],
    projects: {
      title: 'Projekte',
      intro: 'Hochschul-, persönliche und berufliche Projekte. Öffnen Sie ein Projekt, um Kontext, Vorgehen und Ergebnisse zu sehen.',
      cta: 'Projekt ansehen',
      featured: 'Neu',
      showMore: 'Weitere Projekte anzeigen',
      showLess: 'Weniger Projekte anzeigen',
    },
    experience: { title: 'Werdegang', intro: 'Meine Berufserfahrung und Ausbildung.', work: 'Berufserfahrung', school: 'Ausbildung', viewDetail: 'Praktikum ansehen' },
    skills: { title: 'Kompetenzen', intro: 'Die Werkzeuge und Methoden, die ich nutze, nach Bereichen geordnet.', showMore: 'Mehr anzeigen', showLess: 'Weniger anzeigen' },
    detail: {
      back: 'Alle Projekte', context: 'Kontext', methodology: 'Vorgehen', results: 'Ergebnisse', tools: 'Werkzeuge',
      openApp: 'Anwendung öffnen', openCode: 'Code auf GitHub ansehen', prev: 'Vorheriges Projekt', next: 'Nächstes Projekt', enlarge: 'Bild vergrößern',
      prevImage: 'Vorheriges Bild', nextImage: 'Nächstes Bild',
      imageOf: (i, n) => `Bild ${i} von ${n}`,
    },
    contact: {
      title: 'Kontakt',
      text: 'Eine Frage, ein Projekt oder eine Stelle? Schreiben Sie mir eine E-Mail oder kontaktieren Sie mich auf LinkedIn.',
      email: 'E-Mail',
    },
    footer: 'Master SIAD · Universität Lille',
  },
};

// Parcours, du plus récent au plus ancien dans chaque colonne.
export const experiences = {
  work: [
    {
      org: 'Decathlon Electronics',
      current: true,
      role: { fr: 'Data Engineer (alternance)', en: 'Data Engineer (apprenticeship)', es: 'Data Engineer (alternancia)', de: 'Data Engineer (duales Studium)' },
      period: { fr: '2026 — aujourd’hui', en: '2026 — present', es: '2026 — actualidad', de: '2026 — heute' },
      place: 'Lille',
      desc: {
        fr: 'Alternance en data engineering, en parallèle du Master SIAD.',
        en: 'Data engineering apprenticeship alongside the SIAD master’s degree.',
        es: 'Alternancia en ingeniería de datos, en paralelo al Máster SIAD.',
        de: 'Duales Studium im Bereich Data Engineering, parallel zum Master SIAD.',
      },
    },
    {
      org: 'Ministère des Armées',
      role: { fr: 'Data Analyst (alternance)', en: 'Data Analyst (apprenticeship)', es: 'Analista de datos (alternancia)', de: 'Datenanalyst (duales Studium)' },
      period: { fr: 'Sept. 2025 — 2026', en: 'Sept 2025 — 2026', es: 'Sept. 2025 — 2026', de: 'Sept. 2025 — 2026' },
      desc: {
        fr: 'Analyse de données stratégiques, création de tableaux de bord de suivi et automatisation des traitements.',
        en: 'Strategic data analysis, monitoring dashboards and process automation.',
        es: 'Análisis de datos estratégicos, cuadros de mando de seguimiento y automatización de procesos.',
        de: 'Strategische Datenanalyse, Monitoring-Dashboards und Automatisierung von Abläufen.',
      },
    },
    {
      org: 'Crédit Agricole',
      role: { fr: 'Data Analyst (stage)', en: 'Data Analyst (internship)', es: 'Analista de datos (prácticas)', de: 'Datenanalyst (Praktikum)' },
      period: { fr: 'Avr. 2025 — juin 2025', en: 'Apr 2025 — Jun 2025', es: 'Abr. 2025 — jun. 2025', de: 'Apr. 2025 — Juni 2025' },
      desc: {
        fr: 'Contrôles de cohérence, recensement d’anomalies et traitement de données bancaires.',
        en: 'Consistency checks, anomaly tracking and banking data processing.',
        es: 'Controles de coherencia, registro de anomalías y tratamiento de datos bancarios.',
        de: 'Konsistenzprüfungen, Erfassung von Anomalien und Verarbeitung von Bankdaten.',
      },
      project: 'stage-credit-agricole',
    },
  ],
  school: [
    {
      org: 'Université de Lille',
      current: true,
      role: {
        fr: 'Master SIAD — Systèmes d’Information et Aide à la Décision',
        en: 'Master’s in Information Systems and Decision Support (SIAD)',
        es: 'Máster SIAD — Sistemas de Información y Ayuda a la Decisión',
        de: 'Master SIAD — Informationssysteme und Entscheidungsunterstützung',
      },
      period: { fr: 'Depuis 2026 · en cours', en: 'Since 2026 · ongoing', es: 'Desde 2026 · en curso', de: 'Seit 2026 · laufend' },
      desc: {
        fr: 'Formation en alternance avec Decathlon Electronics.',
        en: 'Work-study programme with Decathlon Electronics.',
        es: 'Formación en alternancia con Decathlon Electronics.',
        de: 'Duales Studium mit Decathlon Electronics.',
      },
    },
    {
      org: 'IUT de Vannes',
      role: { fr: 'BUT Science des Données, parcours VCOD', en: 'Bachelor in Data Science (BUT), VCOD track', es: 'BUT en Ciencia de Datos, itinerario VCOD', de: 'BUT Data Science, Schwerpunkt VCOD' },
      period: { fr: 'Diplômé en 2026', en: 'Graduated in 2026', es: 'Titulado en 2026', de: 'Abschluss 2026' },
      desc: {
        fr: 'Statistique, programmation (Python, R, SQL), visualisation de données et informatique décisionnelle.',
        en: 'Statistics, programming (Python, R, SQL), data visualisation and business intelligence.',
        es: 'Estadística, programación (Python, R, SQL), visualización de datos e inteligencia de negocio.',
        de: 'Statistik, Programmierung (Python, R, SQL), Datenvisualisierung und Business Intelligence.',
      },
    },
  ],
};

// Compétences : les « items » sont toujours visibles, les « extra » s'affichent avec « Voir plus ».
// « icon » renvoie aux icônes définies dans App.jsx (SKILL_ICONS).
export const skillCategories = [
  {
    id: 'prog',
    tone: 'bleu',
    title: { fr: 'Programmation', en: 'Programming', es: 'Programación', de: 'Programmierung' },
    items: [
      { name: 'Python (pandas, NumPy)', icon: 'code' },
      { name: 'R & R Shiny', icon: 'r' },
      { name: 'SQL / NoSQL', icon: 'database' },
      { name: { fr: 'VBA (macros Excel)', en: 'VBA (Excel macros)', es: 'VBA (macros de Excel)', de: 'VBA (Excel-Makros)' }, icon: 'terminal' },
    ],
    extra: [
      { name: 'SAS', icon: 'file' },
      { name: 'HTML / CSS', icon: 'layout' },
      { name: 'JavaScript', icon: 'monitor' },
    ],
  },
  {
    id: 'tools',
    tone: 'vert',
    title: { fr: 'Outils & BI', en: 'Tools & BI', es: 'Herramientas y BI', de: 'Werkzeuge & BI' },
    items: [
      { name: 'Power BI', icon: 'powerbi' },
      { name: 'Looker', icon: 'linechart' },
      { name: 'Excel', icon: 'excel' },
      { name: 'SAP BusinessObjects', icon: 'sap' },
    ],
    extra: [
      { name: 'PostgreSQL / MySQL', icon: 'database' },
      { name: 'Git', icon: 'git' },
      { name: 'Talend', icon: 'workflow' },
    ],
  },
  {
    id: 'analytics',
    tone: 'violet',
    title: { fr: 'Analytique', en: 'Analytics', es: 'Analítica', de: 'Analytik' },
    items: [
      { name: { fr: 'Deep learning & IA', en: 'Deep learning & AI', es: 'Deep learning e IA', de: 'Deep Learning & KI' }, icon: 'brain' },
      { name: { fr: 'Statistiques inférentielles', en: 'Inferential statistics', es: 'Estadística inferencial', de: 'Inferenzstatistik' }, icon: 'linechart' },
      { name: { fr: 'Statistiques descriptives', en: 'Descriptive statistics', es: 'Estadística descriptiva', de: 'Deskriptive Statistik' }, icon: 'barchart' },
      { name: { fr: 'Séries temporelles', en: 'Time series', es: 'Series temporales', de: 'Zeitreihenanalyse' }, icon: 'trend' },
    ],
    extra: [
      { name: { fr: 'Tests d’hypothèses', en: 'Hypothesis testing', es: 'Contraste de hipótesis', de: 'Hypothesentests' }, icon: 'flask' },
      { name: { fr: 'Segmentation (ACP, K-means)', en: 'Segmentation (PCA, K-means)', es: 'Segmentación (ACP, K-means)', de: 'Segmentierung (PCA, K-Means)' }, icon: 'search' },
    ],
  },
  {
    id: 'comm',
    tone: 'orange',
    title: { fr: 'Communication', en: 'Communication', es: 'Comunicación', de: 'Kommunikation' },
    items: [
      { name: { fr: 'Anglais', en: 'English', es: 'Inglés', de: 'Englisch' }, icon: 'globe' },
      { name: { fr: 'Espagnol', en: 'Spanish', es: 'Español', de: 'Spanisch' }, icon: 'globe' },
      { name: { fr: 'Vulgarisation des résultats', en: 'Explaining results to non-experts', es: 'Divulgación de resultados', de: 'Verständliche Ergebnisvermittlung' }, icon: 'presentation' },
      { name: { fr: 'Méthodes agiles', en: 'Agile methods', es: 'Metodologías ágiles', de: 'Agile Methoden' }, icon: 'agile' },
    ],
  },
];

const CRIME = 'images/criminalite-usa/';
const SPOTIFY = 'images/spotify/';

export const projects = [
  {
    slug: 'deep-cut',
    tone: 'violet',
    featured: true,
    cat: { fr: 'IA & musique · projet personnel', en: 'AI & music · personal project', es: 'IA y música · proyecto personal', de: 'KI & Musik · persönliches Projekt' },
    title: { fr: 'Deep Cut', en: 'Deep Cut', es: 'Deep Cut', de: 'Deep Cut' },
    desc: {
      fr: 'Assistant IA de découverte musicale intégré à Spotify pour ordinateur : on discute musique avec une IA, et chaque titre recommandé est vérifié dans le catalogue, prêt à être écouté ou ajouté à une playlist.',
      en: 'An AI music-discovery assistant inside the Spotify desktop app: chat about music with an AI, and every recommended track is checked against the catalogue, ready to play or add to a playlist.',
      es: 'Asistente de IA para descubrir música dentro de Spotify para escritorio: conversas sobre música con una IA y cada canción recomendada se verifica en el catálogo, lista para escuchar o añadir a una playlist.',
      de: 'Ein KI-Assistent zur Musikentdeckung in der Spotify-Desktop-App: Man spricht mit einer KI über Musik, und jeder empfohlene Titel wird im Katalog geprüft – bereit zum Abspielen oder für eine Playlist.',
    },
    details: {
      fr: {
        contexte: 'Projet personnel en cours (version 0.9). Deep Cut est une extension Spicetify qui ajoute un assistant IA dans l’application Spotify pour ordinateur. Un clic sur une orbe dans la barre du haut ouvre un panneau latéral où l’on demande des « deep cuts » (titres méconnus d’un artiste), des artistes à découvrir ou l’histoire d’un genre, sans quitter sa musique.',
        methodologie: 'Application en TypeScript et React, construite avec esbuild. L’IA passe par une interface commune avec un adaptateur par fournisseur : Gemini (gratuit, par défaut), Groq en secours automatique et Claude en option. Principe clé : « le code calcule, l’IA interprète ». Les statistiques d’écoute sont calculées en TypeScript, par des fonctions pures testées avec Vitest, puis transmises à l’IA déjà agrégées. Chaque titre proposé par l’IA est vérifié dans le catalogue Spotify (correspondance stricte artiste + titre) et écarté s’il est introuvable. Tout l’accès à Spotify est isolé dans une seule couche, imposée par une règle ESLint, et l’intégration continue vérifie les types, le lint, les tests et le build.',
        resultats: 'Fonctionnalités actuelles : réponses en streaming, bascule automatique entre modèles quand un quota est atteint, lecture et ajout à la file en un clic, création de playlists après aperçu, clic droit « plus comme ça », journal d’écoute local avec statistiques (artistes, titres, temps d’écoute, diversité, découvertes) et interface en français et en anglais.\n\nProchaines étapes : genres et décennies dans les statistiques, graphiques, puis publication sur le Marketplace de Spicetify.',
      },
      en: {
        contexte: 'Ongoing personal project (version 0.9). Deep Cut is a Spicetify extension that adds an AI assistant to the Spotify desktop app. Clicking an orb in the top bar opens a side panel where you can ask for deep cuts (an artist’s lesser-known tracks), new artists to discover or the story of a genre, without leaving your music.',
        methodologie: 'Built in TypeScript and React, bundled with esbuild. The AI sits behind a common interface with one adapter per provider: Gemini (free, default), Groq as an automatic fallback and Claude as an option. Key principle: “code computes, AI interprets”. Listening statistics are computed in TypeScript by pure functions tested with Vitest, then handed to the AI already aggregated. Every track the AI suggests is checked against Spotify’s catalogue (strict artist + title match) and dropped if it cannot be found. All Spotify access is isolated in a single layer, enforced by an ESLint rule, and continuous integration checks types, lint, tests and build.',
        resultats: 'Current features: streamed answers, automatic model failover when a quota is reached, one-click play and queue, playlist creation after a preview, right-click “more like this”, a local listening journal with statistics (artists, tracks, listening time, diversity, discoveries) and a French and English interface.\n\nNext steps: genres and decades in the statistics, charts, then release on the Spicetify Marketplace.',
      },
      es: {
        contexte: 'Proyecto personal en curso (versión 0.9). Deep Cut es una extensión de Spicetify que añade un asistente de IA a la aplicación de Spotify para escritorio. Un clic en un orbe de la barra superior abre un panel lateral donde se piden «deep cuts» (canciones poco conocidas de un artista), artistas por descubrir o la historia de un género, sin salir de la música.',
        methodologie: 'Aplicación en TypeScript y React, compilada con esbuild. La IA pasa por una interfaz común con un adaptador por proveedor: Gemini (gratuito, por defecto), Groq como respaldo automático y Claude como opción. Principio clave: «el código calcula, la IA interpreta». Las estadísticas de escucha se calculan en TypeScript con funciones puras probadas con Vitest y se entregan a la IA ya agregadas. Cada canción propuesta por la IA se verifica en el catálogo de Spotify (coincidencia estricta de artista y título) y se descarta si no se encuentra. Todo el acceso a Spotify está aislado en una sola capa, impuesta por una regla de ESLint, y la integración continua verifica tipos, lint, pruebas y build.',
        resultats: 'Funciones actuales: respuestas en streaming, cambio automático de modelo al agotarse una cuota, reproducción y cola en un clic, creación de playlists tras una vista previa, clic derecho «más como esto», diario de escucha local con estadísticas (artistas, canciones, tiempo de escucha, diversidad, descubrimientos) e interfaz en francés e inglés.\n\nPróximos pasos: géneros y décadas en las estadísticas, gráficos y publicación en el Marketplace de Spicetify.',
      },
      de: {
        contexte: 'Laufendes persönliches Projekt (Version 0.9). Deep Cut ist eine Spicetify-Erweiterung, die der Spotify-Desktop-App einen KI-Assistenten hinzufügt. Ein Klick auf eine Kugel in der oberen Leiste öffnet ein Seitenpanel, in dem man nach Deep Cuts (weniger bekannten Titeln eines Künstlers), neuen Künstlern oder der Geschichte eines Genres fragen kann, ohne die Musik zu verlassen.',
        methodologie: 'Entwickelt in TypeScript und React, gebündelt mit esbuild. Die KI ist über eine gemeinsame Schnittstelle mit einem Adapter pro Anbieter angebunden: Gemini (kostenlos, Standard), Groq als automatische Ausweichlösung und Claude als Option. Grundprinzip: „Der Code rechnet, die KI interpretiert“. Hörstatistiken werden in TypeScript mit reinen, per Vitest getesteten Funktionen berechnet und der KI bereits aggregiert übergeben. Jeder von der KI vorgeschlagene Titel wird im Spotify-Katalog geprüft (exakte Übereinstimmung von Künstler und Titel) und verworfen, wenn er nicht gefunden wird. Der gesamte Spotify-Zugriff ist in einer einzigen Schicht isoliert, durch eine ESLint-Regel erzwungen, und die Continuous Integration prüft Typen, Lint, Tests und Build.',
        resultats: 'Aktuelle Funktionen: gestreamte Antworten, automatischer Modellwechsel bei erreichtem Kontingent, Abspielen und Warteschlange per Klick, Playlist-Erstellung nach einer Vorschau, Rechtsklick „mehr davon“, lokales Hörtagebuch mit Statistiken (Künstler, Titel, Hörzeit, Vielfalt, Entdeckungen) sowie eine Oberfläche auf Französisch und Englisch.\n\nNächste Schritte: Genres und Jahrzehnte in den Statistiken, Diagramme und die Veröffentlichung im Spicetify-Marketplace.',
      },
    },
    tags: ['TypeScript', 'React', 'Spicetify', 'Gemini API', 'Vitest'],
    cover: 'images/deep-cut/couverture.jpg',
    coverStyle: 'deepcut',
    images: [
      'images/deep-cut/couverture.jpg',
      'images/deep-cut/reponse.png',
      'images/deep-cut/chat.png',
      'images/deep-cut/orbe.png',
      'images/deep-cut/spicetify.jpg',
      'images/deep-cut/architecture.jpg',
    ],
    link: 'https://github.com/Mat-Est/Deep-Cut',
    linkType: 'code',
  },
  {
    slug: 'jarvis',
    tone: 'turquoise',
    cat: { fr: 'IA locale · projet personnel', en: 'Local AI · personal project', es: 'IA local · proyecto personal', de: 'Lokale KI · persönliches Projekt' },
    title: { fr: 'Jarvis', en: 'Jarvis', es: 'Jarvis', de: 'Jarvis' },
    desc: {
      fr: 'Assistant IA local : agent à outils en streaming, planification mémoire du modèle, RAG, voix et mode client / serveur, piloté par un orbe au clavier.',
      en: 'Local AI assistant: streaming tool-using agent, model memory planning, RAG, voice and client / server mode, driven by a keyboard-controlled orb.',
      es: 'Asistente de IA local: agente con herramientas en flujo, planificación de memoria del modelo, RAG, voz y modo cliente / servidor, controlado por un orbe.',
      de: 'Lokaler KI-Assistent: streamender Agent mit Werkzeugen, Speicherplanung des Modells, RAG, Sprache und Client-/Server-Modus, gesteuert über eine Kugel.',
    },
    details: {
      fr: {
        contexte: 'Projet personnel : un assistant IA « local-first », dont le raisonnement, la mémoire et la voix restent sur mes machines ; Internet ne sert qu’aux sources choisies (actualité, météo, mails). Un seul code pour deux profils matériels : Low Config (4 cœurs / 8 threads, 16 Go de RAM, sans carte graphique exigée) et High Config (8 cœurs / 16 threads, 64 Go de RAM, 24 Go de VRAM), en client / serveur. L’orbe se pilote au clavier : F8 démarre ou met en veille, F9 éteint (modèle déchargé de la VRAM) ou réveille.',
        methodologie: 'Python en couches reliées par des interfaces abstraites (LLM, voix, embeddings, outils). Un planificateur estime la mémoire d’un modèle (poids quantifiés + cache KV selon couches, têtes KV et contexte + moteur) pour choisir le plus gros modèle qui tient en VRAM, sinon en RAM. L’agent stream sa réponse : texte affiché mot à mot, synthèse vocale phrase par phrase, détection d’activité vocale à plancher de bruit adaptatif. Résilience : nouvel essai à délai exponentiel et repli sur un modèle alternatif. RAG : passages chevauchants, embeddings via Ollama, similarité cosinus, indexation incrémentale par SHA-256. Mode serveur FastAPI avec WebSocket en flux, jeton comparé en temps constant et confirmations relayées jusqu’au PC client. Sécurité : contenu externe traité comme donnée, dossiers autorisés, confirmation humaine pour toute écriture.',
        resultats: '97 tests pytest sans réseau (dont un test d’injection de prompt et un test de bout en bout client / serveur avec un vrai serveur uvicorn), typage mypy, lint ruff, intégration continue GitHub Actions. Observabilité : logs JSON avec la durée de chaque étape et `jarvis bench` (premier mot et temps total, p50 / p95, comparés aux objectifs du profil).\n\nProchaines étapes : boucle micro dans l’orbe (maintenir F8 pour parler) et vision.',
      },
      en: {
        contexte: 'Personal project: a local-first AI assistant whose reasoning, memory and voice stay on my own machines; the internet is only used for chosen sources (news, weather, email). One codebase, two hardware profiles: Low Config (4 cores / 8 threads, 16 GB RAM, no GPU required) and High Config (8 cores / 16 threads, 64 GB RAM, 24 GB VRAM) in client / server mode. The orb is keyboard-controlled: F8 starts or pauses, F9 shuts down (model unloaded from VRAM) or wakes up.',
        methodologie: 'Layered Python connected through abstract interfaces (LLM, voice, embeddings, tools). A planner estimates a model’s memory (quantised weights + KV cache from layers, KV heads and context + engine) to pick the largest model that fits in VRAM, otherwise RAM. The agent streams its answer: text shown word by word, speech synthesised sentence by sentence, voice activity detection with an adaptive noise floor. Resilience: retries with exponential backoff and fallback to an alternative model. RAG: overlapping chunks, Ollama embeddings, cosine similarity, incremental SHA-256 indexing. FastAPI server mode with a streaming WebSocket, constant-time token check and confirmations relayed to the client PC. Security: external content treated as data, allowed folders only, human confirmation for every write.',
        resultats: '97 network-free pytest tests (including a prompt-injection test and an end-to-end client / server test against a real uvicorn server), mypy typing, ruff linting, GitHub Actions CI. Observability: JSON logs with each step’s duration and `jarvis bench` (first token and total time, p50 / p95, compared with the profile’s targets).\n\nNext steps: microphone loop in the orb (hold F8 to talk) and vision.',
      },
      es: {
        contexte: 'Proyecto personal: un asistente de IA «local-first» cuyo razonamiento, memoria y voz se quedan en mis equipos; Internet solo se usa para las fuentes elegidas (actualidad, tiempo, correo). Un solo código para dos perfiles de hardware: Low Config (4 núcleos / 8 hilos, 16 GB de RAM, sin GPU obligatoria) y High Config (8 núcleos / 16 hilos, 64 GB de RAM, 24 GB de VRAM) en cliente / servidor. El orbe se controla con el teclado: F8 inicia o pausa, F9 apaga (modelo descargado de la VRAM) o despierta.',
        methodologie: 'Python en capas conectadas mediante interfaces abstractas (LLM, voz, embeddings, herramientas). Un planificador estima la memoria de un modelo (pesos cuantizados + caché KV según capas, cabezas KV y contexto + motor) para elegir el modelo más grande que cabe en VRAM, si no en RAM. El agente transmite su respuesta en flujo: texto palabra por palabra, síntesis de voz frase a frase y detección de actividad vocal con umbral de ruido adaptativo. Resiliencia: reintentos con espera exponencial y cambio a un modelo alternativo. RAG: fragmentos solapados, embeddings con Ollama, similitud coseno, indexación incremental por SHA-256. Modo servidor FastAPI con WebSocket en flujo, token comparado en tiempo constante y confirmaciones enviadas al PC cliente. Seguridad: contenido externo tratado como dato, carpetas autorizadas y confirmación humana para toda escritura.',
        resultats: '97 pruebas pytest sin red (incluida una de inyección de prompt y una de extremo a extremo cliente / servidor con un servidor uvicorn real), tipado mypy, lint ruff e integración continua con GitHub Actions. Observabilidad: logs JSON con la duración de cada paso y `jarvis bench` (primera palabra y tiempo total, p50 / p95, comparados con los objetivos del perfil).\n\nPróximos pasos: bucle de micrófono en el orbe (mantener F8 para hablar) y visión.',
      },
      de: {
        contexte: 'Persönliches Projekt: ein „local-first“-KI-Assistent, dessen Denken, Gedächtnis und Stimme auf meinen eigenen Rechnern bleiben; das Internet dient nur ausgewählten Quellen (Nachrichten, Wetter, E-Mail). Ein Code für zwei Hardwareprofile: Low Config (4 Kerne / 8 Threads, 16 GB RAM, keine GPU nötig) und High Config (8 Kerne / 16 Threads, 64 GB RAM, 24 GB VRAM) als Client / Server. Die Kugel wird per Tastatur gesteuert: F8 startet oder pausiert, F9 schaltet aus (Modell aus dem VRAM entladen) oder weckt auf.',
        methodologie: 'Python in Schichten, verbunden über abstrakte Schnittstellen (LLM, Sprache, Embeddings, Werkzeuge). Ein Planer schätzt den Speicherbedarf eines Modells (quantisierte Gewichte + KV-Cache aus Schichten, KV-Köpfen und Kontext + Engine) und wählt das größte Modell, das in den VRAM passt, sonst in den RAM. Der Agent streamt seine Antwort: Text Wort für Wort, Sprachausgabe Satz für Satz, Sprachaktivitätserkennung mit adaptivem Rauschpegel. Resilienz: Wiederholungen mit exponentieller Wartezeit und Wechsel auf ein Ersatzmodell. RAG: überlappende Abschnitte, Embeddings über Ollama, Kosinusähnlichkeit, inkrementelle Indizierung per SHA-256. FastAPI-Servermodus mit streamendem WebSocket, Token-Vergleich in konstanter Zeit und an den Client-PC weitergeleiteten Bestätigungen. Sicherheit: externe Inhalte gelten als Daten, nur erlaubte Ordner, menschliche Bestätigung für jede Änderung.',
        resultats: '97 pytest-Tests ohne Netzwerk (darunter ein Prompt-Injection-Test und ein Ende-zu-Ende-Test mit echtem uvicorn-Server), mypy-Typisierung, ruff-Linting, Continuous Integration mit GitHub Actions. Beobachtbarkeit: JSON-Logs mit der Dauer jedes Schritts und `jarvis bench` (erstes Wort und Gesamtzeit, p50 / p95, verglichen mit den Profilzielen).\n\nNächste Schritte: Mikrofonschleife in der Kugel (F8 halten zum Sprechen) und Bilderkennung.',
      },
    },
    tags: ['Python', 'Ollama', 'FastAPI', 'WebSocket', 'RAG', 'SQLite', 'pytest'],
    cover: 'images/jarvis/orbe.jpg',
    coverStyle: 'jarvis',
    images: ['images/jarvis/orbe.jpg', 'images/jarvis/architecture.jpg', 'images/jarvis/memoire.jpg'],
    link: 'https://github.com/Mat-Est/Jarvis',
    linkType: 'code',
  },
  {
    slug: 'criminalite-etats-unis',
    tone: 'rouge',
    cat: { fr: 'Analyse statistique', en: 'Statistical analysis', es: 'Análisis estadístico', de: 'Statistische Analyse' },
    title: {
      fr: 'Analyse multivariée de la criminalité aux États-Unis',
      en: 'Multivariate Analysis of US Crime Data',
      es: 'Análisis multivariante de la criminalidad en EE. UU.',
      de: 'Multivariate Analyse der Kriminalität in den USA',
    },
    desc: {
      fr: 'Application R Shiny d’exploration des données de criminalité américaines de 2019, fondée sur l’ACP.',
      en: 'R Shiny app for exploring 2019 US crime data, built on principal component analysis.',
      es: 'Aplicación R Shiny para explorar los datos de criminalidad de EE. UU. en 2019, basada en el ACP.',
      de: 'R-Shiny-Anwendung zur Untersuchung der US-Kriminalitätsdaten von 2019 auf Basis der Hauptkomponentenanalyse.',
    },
    details: {
      fr: {
        contexte: 'Projet universitaire : conception d’une application interactive pour explorer les données de criminalité aux États-Unis en 2019, à travers une série d’analyses statistiques et de visualisations dynamiques. L’analyse repose principalement sur l’Analyse en Composantes Principales (ACP), afin de dégager les structures sous-jacentes et les tendances globales. Les données proviennent du Département de la Justice américain et du FBI et couvrent la période 1960–2019.',
        methodologie: 'Préparation et nettoyage rigoureux des données, puis mise en œuvre de l’ACP pour réduire la dimensionnalité, complétée par un clustering pour étudier les liens entre variables socio-économiques (revenu, pauvreté, chômage) et taux de criminalité. Développement en R avec Shiny pour l’interactivité.',
        resultats: 'Fonctionnalités de l’application : extraction interactive des données, synthèse des tendances principales, exploration par catégorie (crimes violents, atteintes aux biens) et cartographie par État.\n\nCompétences mobilisées : maîtrise de l’ACP, traitement de données complexes à l’échelle nationale, utilisation de Shiny pour rendre des résultats techniques accessibles, autonomie sur l’ensemble du cycle d’analyse.',
      },
      en: {
        contexte: 'University project: an interactive application for exploring 2019 US crime data through statistical analyses and dynamic visualisations. The analysis relies mainly on Principal Component Analysis (PCA) to reveal underlying structures and overall trends. Data comes from the US Department of Justice and the FBI and covers 1960–2019.',
        methodologie: 'Thorough data preparation and cleaning, then PCA to reduce dimensionality, complemented by clustering to study the links between socio-economic variables (income, poverty, unemployment) and crime rates. Built in R with Shiny for interactivity.',
        resultats: 'App features: interactive data extracts, a summary of the main trends, exploration by category (violent and property crime) and a state-level map.\n\nSkills applied: PCA, processing complex national-scale data, using Shiny to make technical results accessible, and ownership of the full analysis cycle.',
      },
      es: {
        contexte: 'Proyecto universitario: una aplicación interactiva para explorar los datos de criminalidad de EE. UU. en 2019 mediante análisis estadísticos y visualizaciones dinámicas. El análisis se basa principalmente en el Análisis de Componentes Principales (ACP) para identificar estructuras subyacentes y tendencias globales. Los datos proceden del Departamento de Justicia de EE. UU. y del FBI y abarcan el periodo 1960–2019.',
        methodologie: 'Preparación y limpieza rigurosa de los datos; después, ACP para reducir la dimensionalidad y clustering para estudiar la relación entre variables socioeconómicas (ingresos, pobreza, desempleo) y tasas de criminalidad. Desarrollada en R con Shiny.',
        resultats: 'Funcionalidades: extracción interactiva de datos, síntesis de las principales tendencias, exploración por categoría (delitos violentos y contra la propiedad) y mapa por estado.\n\nCompetencias aplicadas: ACP, tratamiento de datos complejos a escala nacional, uso de Shiny para hacer accesibles resultados técnicos y autonomía en todo el ciclo de análisis.',
      },
      de: {
        contexte: 'Hochschulprojekt: eine interaktive Anwendung, mit der sich die US-Kriminalitätsdaten von 2019 über statistische Analysen und dynamische Visualisierungen erkunden lassen. Die Analyse stützt sich vor allem auf die Hauptkomponentenanalyse (PCA), um zugrunde liegende Strukturen und allgemeine Trends sichtbar zu machen. Die Daten stammen vom US-Justizministerium und vom FBI und decken den Zeitraum 1960–2019 ab.',
        methodologie: 'Sorgfältige Aufbereitung und Bereinigung der Daten, anschließend PCA zur Dimensionsreduktion sowie Clustering, um Zusammenhänge zwischen sozioökonomischen Variablen (Einkommen, Armut, Arbeitslosigkeit) und Kriminalitätsraten zu untersuchen. Umgesetzt in R mit Shiny.',
        resultats: 'Funktionen: interaktive Datenauszüge, Überblick über die wichtigsten Trends, Analyse nach Kategorie (Gewalt- und Eigentumsdelikte) und Karte nach Bundesstaat.\n\nEingesetzte Kompetenzen: PCA, Verarbeitung komplexer landesweiter Daten, Shiny zur verständlichen Aufbereitung technischer Ergebnisse und Eigenverantwortung über den gesamten Analysezyklus.',
      },
    },
    tags: ['R', 'R Shiny'],
    cover: CRIME + 'Reporting-5.jpg',
    coverStyle: 'crime',
    images: [CRIME + 'Reporting-1.gif', CRIME + 'Reporting-2.jpg', CRIME + 'Reporting-3.jpg', CRIME + 'Reporting-4.jpg', CRIME + 'Reporting-5.jpg'],
    link: 'https://mateo-esteban.shinyapps.io/Application/',
  },
  {
    slug: 'playlists-spotify',
    tone: 'vert',
    cat: { fr: 'Application data', en: 'Data app', es: 'Aplicación de datos', de: 'Daten-App' },
    title: {
      fr: 'Générateur de playlists Spotify (R Shiny)',
      en: 'Spotify Playlist Generator (R Shiny)',
      es: 'Generador de playlists Spotify (R Shiny)',
      de: 'Spotify-Playlist-Generator (R Shiny)',
    },
    desc: {
      fr: 'Application qui génère des playlists par décennie à partir de données Spotify, grâce à l’ACP et au K-means.',
      en: 'App that builds playlists by decade from Spotify data, using PCA and K-means.',
      es: 'Aplicación que crea playlists por década a partir de datos de Spotify, con ACP y K-means.',
      de: 'Anwendung, die aus Spotify-Daten Playlists nach Jahrzehnten erstellt – mit PCA und K-Means.',
    },
    details: {
      fr: {
        contexte: 'Projet universitaire mené en équipe : une application interactive qui génère automatiquement des playlists organisées par décennie. L’objectif était de restituer l’identité sonore de chaque époque tout en y intégrant des morceaux plus récents ou plus anciens aux caractéristiques musicales proches. Nous sommes partis d’un large jeu de données Spotify (titre, artiste, tempo, énergie, valence, popularité, genre, etc.).',
        methodologie: 'Préparation et nettoyage des données, puis Analyse en Composantes Principales (ACP) pour réduire la dimensionnalité et clustering K-means pour regrouper les morceaux aux caractéristiques sonores proches. Chaque cluster est associé à une décennie dominante et à une ambiance principale (énergique, joyeuse, calme…). L’interface s’inspire de l’ergonomie de Spotify.',
        resultats: 'Compétences mobilisées : méthodes statistiques (ACP, K-means), programmation en Python et en R, travail en équipe et gestion de projet. La conception de l’interface a aussi été l’occasion de travailler le design et l’accessibilité pour présenter des résultats techniques à un public non expert.',
      },
      en: {
        contexte: 'University team project: an interactive application that automatically generates playlists organised by decade. The goal was to capture the sound of each era while blending in newer or older tracks with similar musical characteristics. We started from a large Spotify dataset (title, artist, tempo, energy, valence, popularity, genre, etc.).',
        methodologie: 'Data preparation and cleaning, then Principal Component Analysis (PCA) to reduce dimensionality and K-means clustering to group tracks with similar audio features. Each cluster is linked to a dominant decade and a main mood (energetic, upbeat, calm…). The interface draws on Spotify’s own UX.',
        resultats: 'Skills applied: statistical methods (PCA, K-means), programming in Python and R, teamwork and project management. Designing the interface was also an opportunity to work on design and accessibility to present technical results to a non-expert audience.',
      },
      es: {
        contexte: 'Proyecto universitario en equipo: una aplicación interactiva que genera automáticamente playlists organizadas por década. El objetivo era captar el sonido de cada época e incluir canciones más recientes o más antiguas con características musicales similares. Partimos de un amplio conjunto de datos de Spotify (título, artista, tempo, energía, valencia, popularidad, género, etc.).',
        methodologie: 'Preparación y limpieza de los datos; después, ACP para reducir la dimensionalidad y clustering K-means para agrupar canciones con características sonoras similares. Cada clúster se asocia a una década dominante y a un ambiente principal (enérgico, alegre, tranquilo…). La interfaz se inspira en la de Spotify.',
        resultats: 'Competencias aplicadas: métodos estadísticos (ACP, K-means), programación en Python y R, trabajo en equipo y gestión de proyectos. El diseño de la interfaz permitió trabajar el diseño y la accesibilidad para presentar resultados técnicos a un público no experto.',
      },
      de: {
        contexte: 'Hochschulprojekt im Team: eine interaktive Anwendung, die automatisch nach Jahrzehnten geordnete Playlists erstellt. Ziel war es, den Klang jeder Epoche einzufangen und zugleich neuere oder ältere Titel mit ähnlichen musikalischen Merkmalen einzubeziehen. Grundlage war ein umfangreicher Spotify-Datensatz (Titel, Interpret, Tempo, Energie, Valenz, Popularität, Genre usw.).',
        methodologie: 'Aufbereitung und Bereinigung der Daten, anschließend Hauptkomponentenanalyse (PCA) zur Dimensionsreduktion und K-Means-Clustering, um klanglich ähnliche Titel zu gruppieren. Jeder Cluster ist einem dominanten Jahrzehnt und einer Grundstimmung (energiegeladen, fröhlich, ruhig …) zugeordnet. Die Oberfläche orientiert sich an Spotify.',
        resultats: 'Eingesetzte Kompetenzen: statistische Methoden (PCA, K-Means), Programmierung in Python und R, Teamarbeit und Projektmanagement. Bei der Gestaltung der Oberfläche ging es auch um Design und Barrierefreiheit, um technische Ergebnisse einem Laienpublikum zu vermitteln.',
      },
    },
    tags: ['R', 'R Shiny', 'Python'],
    cover: SPOTIFY + 'spotify-cover.jpg',
    coverStyle: 'clusters',
    images: [SPOTIFY + 'spotify-1.gif', SPOTIFY + 'spotify-2.jpg', SPOTIFY + 'spotify-3.jpg'],
    link: null,
  },
  {
    slug: 'epsm-charcot',
    tone: 'turquoise',
    cat: { fr: 'Santé', en: 'Healthcare', es: 'Salud', de: 'Gesundheit' },
    title: {
      fr: 'Datavisualisation pour l’EPSM Jean-Martin Charcot',
      en: 'Data Visualisation for EPSM Jean-Martin Charcot',
      es: 'Visualización de datos para el EPSM Jean-Martin Charcot',
      de: 'Datenvisualisierung für das EPSM Jean-Martin Charcot',
    },
    desc: {
      fr: 'Application de datavisualisation pour analyser les actes ambulatoires et les hospitalisations d’un établissement de santé mentale.',
      en: 'Data visualisation app for analysing outpatient care and hospital stays at a mental health hospital.',
      es: 'Aplicación de visualización de datos para analizar la actividad ambulatoria y las hospitalizaciones de un hospital de salud mental.',
      de: 'Visualisierungsanwendung zur Analyse ambulanter Leistungen und stationärer Aufenthalte einer psychiatrischen Klinik.',
    },
    details: {
      fr: {
        contexte: 'Projet universitaire réalisé en équipe pour l’EPSM Jean-Martin Charcot de Vannes : concevoir une application de datavisualisation pour faciliter la lecture et l’analyse de données médicales complexes (actes ambulatoires et hospitalisations) et appuyer la prise de décision des professionnels de santé.',
        methodologie: 'Application R Shiny utilisable sur un poste local de l’établissement. Traitement, typage et structuration en R de données issues de fichiers .txt complexes. Graphiques interactifs avec Plotly et système de filtres dynamiques multicritères (sexe, unité médicale, diagnostic, âge).',
        resultats: 'Compétences mobilisées : traitement et structuration de données en R, gestion de projet en équipe (rôles définis, planning de Gantt), soin apporté aux visualisations (infobulles, filtres lisibles) et prise en compte des contraintes réelles du commanditaire : confidentialité, nomenclature CIM-10, mise à jour annuelle.',
      },
      en: {
        contexte: 'University team project for EPSM Jean-Martin Charcot, a public mental health hospital in Vannes: design a data visualisation application that makes complex medical data (outpatient care and hospital stays) easier to read and analyse, to support healthcare professionals’ decisions.',
        methodologie: 'R Shiny application running on a local workstation at the hospital. Processing, typing and structuring of complex .txt files in R. Interactive charts with Plotly and a multi-criteria dynamic filter system (sex, medical unit, diagnosis, age).',
        resultats: 'Skills applied: data processing and structuring in R, team project management (defined roles, Gantt chart), careful visualisation design (tooltips, clear filters) and real client constraints: confidentiality, ICD-10 coding, annual updates.',
      },
      es: {
        contexte: 'Proyecto universitario en equipo para el EPSM Jean-Martin Charcot, hospital público de salud mental de Vannes: diseñar una aplicación de visualización que facilite la lectura y el análisis de datos médicos complejos (actos ambulatorios y hospitalizaciones) para apoyar la toma de decisiones de los profesionales sanitarios.',
        methodologie: 'Aplicación R Shiny utilizable en un puesto local del hospital. Tratamiento, tipado y estructuración en R de datos procedentes de ficheros .txt complejos. Gráficos interactivos con Plotly y filtros dinámicos multicriterio (sexo, unidad médica, diagnóstico, edad).',
        resultats: 'Competencias aplicadas: tratamiento y estructuración de datos en R, gestión de proyecto en equipo (roles definidos, diagrama de Gantt), cuidado de las visualizaciones (tooltips, filtros claros) y respeto de las restricciones reales del cliente: confidencialidad, codificación CIE-10, actualización anual.',
      },
      de: {
        contexte: 'Hochschulprojekt im Team für das EPSM Jean-Martin Charcot, eine öffentliche psychiatrische Klinik in Vannes: Entwicklung einer Visualisierungsanwendung, die komplexe medizinische Daten (ambulante Leistungen und stationäre Aufenthalte) leichter lesbar macht und die Entscheidungen des Fachpersonals unterstützt.',
        methodologie: 'R-Shiny-Anwendung, die lokal auf einem Arbeitsplatz der Klinik läuft. Verarbeitung, Typisierung und Strukturierung komplexer .txt-Dateien in R. Interaktive Diagramme mit Plotly und dynamische Mehrfachfilter (Geschlecht, Station, Diagnose, Alter).',
        resultats: 'Eingesetzte Kompetenzen: Datenverarbeitung und -strukturierung in R, Projektmanagement im Team (feste Rollen, Gantt-Diagramm), sorgfältige Visualisierungen (Tooltips, übersichtliche Filter) und Berücksichtigung realer Vorgaben des Auftraggebers: Vertraulichkeit, ICD-10-Kodierung, jährliche Aktualisierung.',
      },
    },
    tags: ['R', 'R Shiny', 'Plotly'],
    cover: 'images/epsm/image.jpg',
    coverStyle: 'epsm',
    images: ['images/epsm/image.jpg'],
    link: null,
  },
  {
    slug: 'web-scraping-etl',
    tone: 'violet',
    cat: { fr: 'Collecte de données', en: 'Data collection', es: 'Recolección de datos', de: 'Datenerfassung' },
    title: {
      fr: 'Web scraping et pipeline ETL',
      en: 'Web Scraping and ETL Pipeline',
      es: 'Web scraping y pipeline ETL',
      de: 'Web-Scraping und ETL-Pipeline',
    },
    desc: {
      fr: 'Collecte automatisée de données produits sur Boulanger.com et chargement dans une base MySQL.',
      en: 'Automated collection of product data from Boulanger.com, loaded into a MySQL database.',
      es: 'Recolección automatizada de datos de productos de Boulanger.com y carga en una base MySQL.',
      de: 'Automatisierte Erfassung von Produktdaten von Boulanger.com und Speicherung in einer MySQL-Datenbank.',
    },
    details: {
      fr: {
        contexte: 'Objectif : collecter des données à jour sur des produits électroménagers du site Boulanger.com, les transformer selon des critères définis, puis les intégrer dans une base de données relationnelle MySQL à des fins d’analyse et de modélisation.',
        methodologie: 'Conception d’un pipeline ETL complet. Extraction en Python (BeautifulSoup et Selenium) des noms, prix et catégories, avec gestion de la navigation dynamique. Nettoyage et normalisation (suppression des doublons, conversion des prix) avant chargement automatique dans MySQL via pymysql.',
        resultats: 'Compétences mobilisées : web scraping avancé en Python (navigation dynamique, parsing HTML), conception de pipeline ETL, bases de données relationnelles, et prise en compte des contraintes éthiques (robots.txt, fréquence des requêtes).',
      },
      en: {
        contexte: 'Goal: collect up-to-date data on household appliances from Boulanger.com, transform it according to defined criteria, and load it into a MySQL relational database for analysis and modelling.',
        methodologie: 'End-to-end ETL pipeline. Extraction in Python (BeautifulSoup and Selenium) of product names, prices and categories, handling dynamic navigation. Cleaning and normalisation (duplicate removal, price conversion) before automated loading into MySQL with pymysql.',
        resultats: 'Skills applied: advanced web scraping in Python (dynamic navigation, HTML parsing), ETL pipeline design, relational databases, and ethical constraints (robots.txt, request rate).',
      },
      es: {
        contexte: 'Objetivo: recopilar datos actualizados de electrodomésticos del sitio Boulanger.com, transformarlos según criterios definidos e integrarlos en una base de datos relacional MySQL para su análisis y modelización.',
        methodologie: 'Pipeline ETL completo. Extracción en Python (BeautifulSoup y Selenium) de nombres, precios y categorías, gestionando la navegación dinámica. Limpieza y normalización (eliminación de duplicados, conversión de precios) antes de la carga automática en MySQL con pymysql.',
        resultats: 'Competencias aplicadas: web scraping avanzado en Python (navegación dinámica, parsing HTML), diseño de pipelines ETL, bases de datos relacionales y restricciones éticas (robots.txt, frecuencia de peticiones).',
      },
      de: {
        contexte: 'Ziel: aktuelle Daten zu Haushaltsgeräten von Boulanger.com erfassen, nach festgelegten Kriterien umwandeln und für Analyse und Modellierung in eine relationale MySQL-Datenbank laden.',
        methodologie: 'Vollständige ETL-Pipeline. Extraktion von Produktnamen, Preisen und Kategorien mit Python (BeautifulSoup und Selenium) einschließlich dynamischer Navigation. Bereinigung und Normalisierung (Entfernen von Duplikaten, Preisumrechnung) vor dem automatischen Laden in MySQL mit pymysql.',
        resultats: 'Eingesetzte Kompetenzen: fortgeschrittenes Web-Scraping mit Python (dynamische Navigation, HTML-Parsing), Entwurf von ETL-Pipelines, relationale Datenbanken und ethische Vorgaben (robots.txt, Anfragefrequenz).',
      },
    },
    tags: ['Python', 'BeautifulSoup', 'Selenium', 'MySQL'],
    cover: 'images/scraping/image.jpg',
    coverStyle: 'scraping',
    images: ['images/scraping/image.jpg'],
    link: null,
  },
  {
    slug: 'stage-credit-agricole',
    tone: 'bleu',
    cat: { fr: 'Expérience professionnelle', en: 'Work experience', es: 'Experiencia profesional', de: 'Berufserfahrung' },
    title: {
      fr: 'Stage de data analyst — Crédit Agricole',
      en: 'Data Analyst Internship — Crédit Agricole',
      es: 'Prácticas de analista de datos — Crédit Agricole',
      de: 'Praktikum als Datenanalyst — Crédit Agricole',
    },
    desc: {
      fr: 'Contrôles de cohérence, recensement d’anomalies et traitement de données bancaires.',
      en: 'Consistency checks, anomaly tracking and banking data processing.',
      es: 'Controles de coherencia, registro de anomalías y tratamiento de datos bancarios.',
      de: 'Konsistenzprüfungen, Erfassung von Anomalien und Verarbeitung von Bankdaten.',
    },
    details: {
      fr: {
        contexte: 'Stage de data analyst au Crédit Agricole (avril à juin 2025), l’occasion de mettre en pratique mes compétences en science des données dans un environnement bancaire.',
        methodologie: 'Mise en place de contrôles de cohérence, recensement des anomalies et traitement de données bancaires.',
        resultats: 'Optimisation de processus internes et montée en compétences sur l’écosystème des données bancaires.',
      },
      en: {
        contexte: 'Data analyst internship at Crédit Agricole (April to June 2025), putting my data science skills into practice in a banking environment.',
        methodologie: 'Set up consistency checks, logged anomalies and processed banking data.',
        resultats: 'Improved internal processes and built up my knowledge of the banking data ecosystem.',
      },
      es: {
        contexte: 'Prácticas de analista de datos en Crédit Agricole (de abril a junio de 2025), para aplicar mis competencias en ciencia de datos en un entorno bancario.',
        methodologie: 'Implantación de controles de coherencia, registro de anomalías y tratamiento de datos bancarios.',
        resultats: 'Optimización de procesos internos y desarrollo de competencias en el ecosistema de datos bancarios.',
      },
      de: {
        contexte: 'Praktikum als Datenanalyst bei Crédit Agricole (April bis Juni 2025), um meine Data-Science-Kenntnisse im Bankumfeld anzuwenden.',
        methodologie: 'Einrichtung von Konsistenzprüfungen, Erfassung von Anomalien und Verarbeitung von Bankdaten.',
        resultats: 'Optimierung interner Prozesse und Ausbau meiner Kenntnisse im Bereich Bankdaten.',
      },
    },
    tags: [
      { fr: 'Qualité des données', en: 'Data quality', es: 'Calidad de datos', de: 'Datenqualität' },
      { fr: 'Données bancaires', en: 'Banking data', es: 'Datos bancarios', de: 'Bankdaten' },
    ],
    cover: 'images/stage/image.jpg',
    coverStyle: 'quality',
    images: ['images/stage/demarche.jpg', 'images/stage/image.jpg'],
    link: null,
  },
  {
    slug: 'reporting-budgetaire',
    tone: 'jaune',
    cat: { fr: 'BI & finance', en: 'BI & finance', es: 'BI y finanzas', de: 'BI & Finanzen' },
    title: {
      fr: 'Reporting budgétaire mensuel',
      en: 'Monthly Budget Reporting',
      es: 'Informe presupuestario mensual',
      de: 'Monatliches Budget-Reporting',
    },
    desc: {
      fr: 'Suivi budgétaire automatisé : saisie sous Excel, macro VBA et tableau de bord Power BI.',
      en: 'Automated budget tracking: Excel data entry, a VBA macro and a Power BI dashboard.',
      es: 'Seguimiento presupuestario automatizado: registro en Excel, macro VBA y panel de Power BI.',
      de: 'Automatisierte Budgetüberwachung: Erfassung in Excel, VBA-Makro und Power-BI-Dashboard.',
    },
    details: {
      fr: {
        contexte: 'Projet personnel : un outil de reporting budgétaire mensuel qui alimente automatiquement un rapport Power BI à partir d’Excel et de macros VBA. Le besoin : disposer de visualisations plus claires et plus détaillées de ma situation financière que celles des applications bancaires.',
        methodologie: 'Les dépenses sont saisies dans un fichier Excel protégé par des contrôles d’intégrité (prévention des valeurs aberrantes). Une macro VBA transfère ensuite les données vers Power BI pour mettre à jour les tableaux de bord.',
        resultats: 'Le rapport Power BI comporte quatre onglets : dépenses détaillées, revenus, vue d’ensemble (revenus et dépenses mis en regard) et prévisions pour anticiper les flux à venir. L’outil permet un suivi précis et des décisions mieux informées.',
      },
      en: {
        contexte: 'Personal project: a monthly budget reporting tool that automatically feeds a Power BI report from Excel and VBA macros. The need: clearer, more detailed views of my finances than banking apps provide.',
        methodologie: 'Expenses are entered in an Excel file protected by integrity checks (preventing outliers). A VBA macro then transfers the data to Power BI to refresh the dashboards.',
        resultats: 'The Power BI report has four tabs: detailed expenses, income, overview (income versus expenses) and forecasts to anticipate future cash flows. The tool gives a precise view of my finances and supports better-informed decisions.',
      },
      es: {
        contexte: 'Proyecto personal: una herramienta de informes presupuestarios mensuales que alimenta automáticamente un informe de Power BI a partir de Excel y macros VBA. La necesidad: visualizaciones más claras y detalladas de mi situación financiera que las de las aplicaciones bancarias.',
        methodologie: 'Los gastos se registran en un archivo Excel protegido por controles de integridad (prevención de valores atípicos). Una macro VBA transfiere después los datos a Power BI para actualizar los paneles.',
        resultats: 'El informe de Power BI tiene cuatro pestañas: gastos detallados, ingresos, visión general (ingresos frente a gastos) y previsiones para anticipar los flujos futuros. La herramienta ofrece un seguimiento preciso y decisiones mejor informadas.',
      },
      de: {
        contexte: 'Persönliches Projekt: ein monatliches Budget-Reporting, das aus Excel und VBA-Makros automatisch einen Power-BI-Bericht speist. Der Anlass: klarere und detailliertere Auswertungen meiner Finanzen, als Banking-Apps sie bieten.',
        methodologie: 'Die Ausgaben werden in einer Excel-Datei mit Integritätsprüfungen erfasst (Vermeidung von Ausreißern). Ein VBA-Makro überträgt die Daten anschließend an Power BI und aktualisiert die Dashboards.',
        resultats: 'Der Power-BI-Bericht umfasst vier Registerkarten: detaillierte Ausgaben, Einnahmen, Gesamtübersicht (Einnahmen und Ausgaben im Vergleich) und Prognosen zu künftigen Zahlungsströmen. Das Tool ermöglicht eine genaue Verfolgung der Finanzen und fundiertere Entscheidungen.',
      },
    },
    tags: ['Excel', 'VBA', 'Power BI'],
    cover: 'images/budget/image.jpg',
    coverStyle: 'budget',
    hidden: true,
    images: ['images/budget/image.jpg'],
    link: null,
  },
];

// Assistant du portfolio : l'orbe « Jarvis » en bas à droite. Pas d'IA en ligne : les
// questions proposées et leurs réponses sont écrites à l'avance, dans les quatre langues.
export const assistant = {
  ui: {
    fr: { open: 'Ouvrir l’assistant Jarvis', close: 'Fermer l’assistant', subtitle: 'Assistant du portfolio', hello: 'Bonjour ! Je réponds aux questions sur les projets de Matéo. Choisis une question :', suggestions: 'Questions proposées', back: 'Retour aux questions' },
    en: { open: 'Open the Jarvis assistant', close: 'Close the assistant', subtitle: 'Portfolio assistant', hello: 'Hi! I answer questions about Matéo’s projects. Pick a question:', suggestions: 'Suggested questions', back: 'Back to questions' },
    es: { open: 'Abrir el asistente Jarvis', close: 'Cerrar el asistente', subtitle: 'Asistente del portfolio', hello: '¡Hola! Respondo preguntas sobre los proyectos de Matéo. Elige una pregunta:', suggestions: 'Preguntas sugeridas', back: 'Volver a las preguntas' },
    de: { open: 'Jarvis-Assistent öffnen', close: 'Assistent schließen', subtitle: 'Portfolio-Assistent', hello: 'Hallo! Ich beantworte Fragen zu Matéos Projekten. Wähle eine Frage:', suggestions: 'Vorgeschlagene Fragen', back: 'Zurück zu den Fragen' },
  },
  faq: [
    {
      id: 'deep-cut',
      project: 'deep-cut',
      q: {
        fr: 'Qu’est-ce que Deep Cut ?',
        en: 'What is Deep Cut?',
        es: '¿Qué es Deep Cut?',
        de: 'Was ist Deep Cut?',
      },
      a: {
        fr: 'Deep Cut est le projet personnel phare de Matéo : une extension Spicetify qui ajoute un assistant IA directement dans Spotify pour ordinateur. On lui demande des titres méconnus d’un artiste, des artistes à découvrir ou l’histoire d’un genre, et chaque titre proposé est vérifié dans le catalogue Spotify avant d’être affiché, prêt à être écouté ou ajouté à une playlist. C’est codé en TypeScript et React, avec Gemini par défaut et un repli automatique sur Groq.',
        en: 'Deep Cut is Matéo’s flagship personal project: a Spicetify extension that adds an AI assistant right inside Spotify for desktop. You ask it for an artist’s lesser-known tracks, artists to discover or the history of a genre, and every suggested track is checked against the Spotify catalogue before it is shown, ready to play or add to a playlist. It is built in TypeScript and React, with Gemini by default and an automatic fallback to Groq.',
        es: 'Deep Cut es el proyecto personal estrella de Matéo: una extensión de Spicetify que añade un asistente de IA dentro de Spotify para ordenador. Se le piden temas poco conocidos de un artista, artistas por descubrir o la historia de un género, y cada tema propuesto se verifica en el catálogo de Spotify antes de mostrarse, listo para escuchar o añadir a una playlist. Está hecho en TypeScript y React, con Gemini por defecto y respaldo automático en Groq.',
        de: 'Deep Cut ist Matéos wichtigstes privates Projekt: eine Spicetify-Erweiterung, die einen KI-Assistenten direkt in Spotify für den Desktop einbaut. Man fragt nach weniger bekannten Titeln eines Künstlers, neuen Künstlern oder der Geschichte eines Genres, und jeder vorgeschlagene Titel wird im Spotify-Katalog geprüft, bevor er erscheint – bereit zum Abspielen oder für eine Playlist. Umgesetzt in TypeScript und React, standardmäßig mit Gemini und automatischem Ausweichen auf Groq.',
      },
    },
    {
      id: 'jarvis',
      project: 'jarvis',
      q: {
        fr: 'Comment fonctionne Jarvis, l’assistant local ?',
        en: 'How does Jarvis, the local assistant, work?',
        es: '¿Cómo funciona Jarvis, el asistente local?',
        de: 'Wie funktioniert Jarvis, der lokale Assistent?',
      },
      a: {
        fr: 'Jarvis est un assistant IA que Matéo a conçu pour tourner sur son propre PC, via Ollama : le raisonnement, la mémoire et la voix restent en local. C’est un agent Python qui utilise des outils (mails, météo, actualité, fichiers, rappels) et choisit automatiquement le plus gros modèle qui tient dans la mémoire de la machine. Il gère aussi la recherche dans des documents (RAG), la voix et un mode client / serveur, le tout couvert par 97 tests automatisés.',
        en: 'Jarvis is an AI assistant Matéo designed to run on his own PC through Ollama: reasoning, memory and voice stay local. It is a Python agent that uses tools (email, weather, news, files, reminders) and automatically picks the largest model that fits in the machine’s memory. It also handles document search (RAG), voice and a client / server mode, all covered by 97 automated tests.',
        es: 'Jarvis es un asistente de IA que Matéo diseñó para funcionar en su propio PC mediante Ollama: el razonamiento, la memoria y la voz se quedan en local. Es un agente en Python que usa herramientas (correo, tiempo, noticias, archivos, recordatorios) y elige automáticamente el modelo más grande que cabe en la memoria del equipo. También gestiona la búsqueda en documentos (RAG), la voz y un modo cliente / servidor, todo cubierto por 97 pruebas automatizadas.',
        de: 'Jarvis ist ein KI-Assistent, den Matéo für den eigenen PC entwickelt hat und der über Ollama läuft: Denken, Gedächtnis und Stimme bleiben lokal. Es ist ein Python-Agent, der Werkzeuge nutzt (E-Mails, Wetter, Nachrichten, Dateien, Erinnerungen) und automatisch das größte Modell wählt, das in den Speicher des Rechners passt. Dazu kommen Dokumentensuche (RAG), Sprache und ein Client-/Server-Modus, abgesichert durch 97 automatisierte Tests.',
      },
    },
    {
      id: 'criminalite',
      project: 'criminalite-etats-unis',
      q: {
        fr: 'De quoi parle le projet Analyse de la criminalité ?',
        en: 'What is the crime analysis project about?',
        es: '¿De qué trata el proyecto de análisis de la criminalidad?',
        de: 'Worum geht es im Projekt zur Kriminalitätsanalyse?',
      },
      a: {
        fr: 'C’est une application R Shiny que Matéo a conçue pendant son master pour explorer la criminalité aux États-Unis en 2019, à partir des données du FBI et du Département de la Justice. Il a utilisé l’Analyse en Composantes Principales (ACP) pour faire ressortir les grandes tendances, puis un clustering pour relier les taux de criminalité au revenu, à la pauvreté et au chômage. Dans l’application, on explore les données par type de crime et sur une carte par État : les captures sont juste en dessous.',
        en: 'It is an R Shiny app Matéo built during his master’s degree to explore crime in the United States in 2019, using FBI and Department of Justice data. He used Principal Component Analysis (PCA) to bring out the main trends, then clustering to relate crime rates to income, poverty and unemployment. The app lets you explore the data by type of crime and on a state-level map: the screenshots are just below.',
        es: 'Es una aplicación R Shiny que Matéo diseñó durante su máster para explorar la criminalidad en Estados Unidos en 2019, con datos del FBI y del Departamento de Justicia. Utilizó el Análisis de Componentes Principales (ACP) para destacar las grandes tendencias y después un clustering para relacionar las tasas de criminalidad con los ingresos, la pobreza y el desempleo. En la aplicación se exploran los datos por tipo de delito y en un mapa por estado: las capturas están justo debajo.',
        de: 'Es ist eine R-Shiny-Anwendung, die Matéo im Master entwickelt hat, um die Kriminalität in den USA im Jahr 2019 anhand von Daten des FBI und des Justizministeriums zu untersuchen. Mit der Hauptkomponentenanalyse (PCA) hat er die großen Trends herausgearbeitet und anschließend per Clustering die Kriminalitätsraten mit Einkommen, Armut und Arbeitslosigkeit in Beziehung gesetzt. In der Anwendung lassen sich die Daten nach Deliktart und auf einer Karte nach Bundesstaat erkunden: die Screenshots folgen direkt darunter.',
      },
    },
    {
      id: 'playlists',
      project: 'playlists-spotify',
      q: {
        fr: 'Comment sont générées les playlists Spotify ?',
        en: 'How are the Spotify playlists generated?',
        es: '¿Cómo se generan las playlists de Spotify?',
        de: 'Wie entstehen die Spotify-Playlists?',
      },
      a: {
        fr: 'À partir d’un grand jeu de données Spotify (tempo, énergie, valence, popularité…), l’équipe de Matéo a réduit les dimensions avec une ACP, puis regroupé les morceaux proches avec un K-means. Chaque groupe est associé à une décennie dominante et à une ambiance (énergique, joyeuse, calme), ce qui donne des playlists par époque enrichies de titres au son voisin. Le tout est présenté dans une application R Shiny inspirée de l’interface de Spotify.',
        en: 'Starting from a large Spotify dataset (tempo, energy, valence, popularity…), Matéo’s team reduced the dimensions with PCA, then grouped similar tracks with K-means. Each cluster is linked to a dominant decade and a mood (energetic, happy, calm), giving playlists per era enriched with similar-sounding tracks. It is all presented in an R Shiny app inspired by Spotify’s interface.',
        es: 'A partir de un gran conjunto de datos de Spotify (tempo, energía, valencia, popularidad…), el equipo de Matéo redujo las dimensiones con un ACP y agrupó los temas parecidos con K-means. Cada grupo se asocia a una década dominante y a un ambiente (enérgico, alegre, tranquilo), lo que da playlists por época enriquecidas con temas de sonido similar. Todo se presenta en una aplicación R Shiny inspirada en la interfaz de Spotify.',
        de: 'Ausgehend von einem großen Spotify-Datensatz (Tempo, Energie, Valenz, Popularität …) hat Matéos Team die Dimensionen per PCA reduziert und ähnliche Titel mit K-means gruppiert. Jedes Cluster erhält ein vorherrschendes Jahrzehnt und eine Stimmung (energisch, fröhlich, ruhig) – so entstehen Playlists pro Epoche, ergänzt um ähnlich klingende Titel. Präsentiert wird alles in einer R-Shiny-Anwendung im Stil von Spotify.',
      },
    },
    {
      id: 'epsm',
      project: 'epsm-charcot',
      q: {
        fr: 'Qu’a réalisé Matéo pour l’EPSM Jean-Martin Charcot ?',
        en: 'What did Matéo build for the EPSM Jean-Martin Charcot?',
        es: '¿Qué hizo Matéo para el EPSM Jean-Martin Charcot?',
        de: 'Was hat Matéo für das EPSM Jean-Martin Charcot entwickelt?',
      },
      a: {
        fr: 'Avec son équipe, Matéo a conçu une application R Shiny de datavisualisation pour cet établissement de santé mentale de Vannes. Elle rend lisibles des données médicales complexes (actes ambulatoires et hospitalisations) grâce à des graphiques Plotly interactifs et à des filtres par sexe, unité médicale, diagnostic et âge. L’application respecte les contraintes réelles de l’établissement : confidentialité, nomenclature CIM-10 et mise à jour annuelle.',
        en: 'With his team, Matéo designed an R Shiny data visualisation app for this mental health hospital in Vannes. It makes complex medical data (outpatient care and hospital stays) readable with interactive Plotly charts and filters by sex, medical unit, diagnosis and age. The app meets the hospital’s real constraints: confidentiality, ICD-10 coding and yearly updates.',
        es: 'Con su equipo, Matéo diseñó una aplicación R Shiny de visualización de datos para este centro de salud mental de Vannes. Hace legibles datos médicos complejos (actos ambulatorios y hospitalizaciones) con gráficos interactivos de Plotly y filtros por sexo, unidad médica, diagnóstico y edad. La aplicación respeta las restricciones reales del centro: confidencialidad, nomenclatura CIE-10 y actualización anual.',
        de: 'Mit seinem Team hat Matéo eine R-Shiny-Anwendung zur Datenvisualisierung für diese psychiatrische Klinik in Vannes entwickelt. Sie macht komplexe medizinische Daten (ambulante Leistungen und Klinikaufenthalte) mit interaktiven Plotly-Grafiken und Filtern nach Geschlecht, Station, Diagnose und Alter lesbar. Dabei berücksichtigt sie die realen Vorgaben der Klinik: Vertraulichkeit, ICD-10-Klassifikation und jährliche Aktualisierung.',
      },
    },
    {
      id: 'scraping',
      project: 'web-scraping-etl',
      q: {
        fr: 'Comment fonctionne le pipeline de web scraping ?',
        en: 'How does the web scraping pipeline work?',
        es: '¿Cómo funciona el pipeline de web scraping?',
        de: 'Wie funktioniert die Web-Scraping-Pipeline?',
      },
      a: {
        fr: 'C’est un pipeline ETL complet en Python. Il extrait le nom, le prix et la catégorie des produits électroménagers de Boulanger.com avec BeautifulSoup et Selenium (pour les pages dynamiques), nettoie les données (doublons, conversion des prix), puis les charge automatiquement dans une base MySQL. Matéo a aussi tenu compte des règles éthiques du scraping : respect du robots.txt et de la fréquence des requêtes.',
        en: 'It is a complete ETL pipeline in Python. It extracts the name, price and category of home appliances from Boulanger.com with BeautifulSoup and Selenium (for dynamic pages), cleans the data (duplicates, price conversion), then loads it automatically into a MySQL database. Matéo also followed scraping ethics: respecting robots.txt and request rates.',
        es: 'Es un pipeline ETL completo en Python. Extrae el nombre, el precio y la categoría de los electrodomésticos de Boulanger.com con BeautifulSoup y Selenium (para las páginas dinámicas), limpia los datos (duplicados, conversión de precios) y los carga automáticamente en una base MySQL. Matéo también tuvo en cuenta la ética del scraping: respeto del robots.txt y de la frecuencia de peticiones.',
        de: 'Es ist eine vollständige ETL-Pipeline in Python. Sie extrahiert Name, Preis und Kategorie von Haushaltsgeräten auf Boulanger.com mit BeautifulSoup und Selenium (für dynamische Seiten), bereinigt die Daten (Duplikate, Preisumrechnung) und lädt sie automatisch in eine MySQL-Datenbank. Dabei hat Matéo auch die Regeln für ethisches Scraping beachtet: robots.txt und Anfragefrequenz.',
      },
    },
    {
      id: 'credit-agricole',
      project: 'stage-credit-agricole',
      q: {
        fr: 'Qu’a fait Matéo pendant son stage au Crédit Agricole ?',
        en: 'What did Matéo do during his internship at Crédit Agricole?',
        es: '¿Qué hizo Matéo durante sus prácticas en Crédit Agricole?',
        de: 'Was hat Matéo im Praktikum bei Crédit Agricole gemacht?',
      },
      a: {
        fr: 'D’avril à juin 2025, Matéo a été data analyst stagiaire au Crédit Agricole. Il a mis en place des contrôles de cohérence sur des données bancaires, recensé les anomalies et traité les données, avec Excel, VBA et Power BI. Ce travail a contribué à optimiser des processus internes et lui a permis de monter en compétences sur l’écosystème des données bancaires.',
        en: 'From April to June 2025, Matéo was a data analyst intern at Crédit Agricole. He set up consistency checks on banking data, logged anomalies and processed the data with Excel, VBA and Power BI. This work helped streamline internal processes and gave him hands-on experience of the banking data ecosystem.',
        es: 'De abril a junio de 2025, Matéo fue data analyst en prácticas en Crédit Agricole. Implantó controles de coherencia sobre datos bancarios, inventarió las anomalías y trató los datos con Excel, VBA y Power BI. Este trabajo ayudó a optimizar procesos internos y le permitió ganar experiencia en el ecosistema de los datos bancarios.',
        de: 'Von April bis Juni 2025 war Matéo Data-Analyst-Praktikant bei Crédit Agricole. Er hat Konsistenzprüfungen für Bankdaten eingerichtet, Anomalien erfasst und die Daten mit Excel, VBA und Power BI verarbeitet. Die Arbeit trug zur Optimierung interner Prozesse bei und gab ihm praktische Erfahrung mit Bankdaten.',
      },
    },
    {
      id: 'budget',
      project: 'reporting-budgetaire',
      q: {
        fr: 'À quoi sert le reporting budgétaire mensuel ?',
        en: 'What is the monthly budget report for?',
        es: '¿Para qué sirve el reporting presupuestario mensual?',
        de: 'Wofür dient das monatliche Budget-Reporting?',
      },
      a: {
        fr: 'C’est un outil personnel de suivi de budget. Les dépenses sont saisies dans un fichier Excel protégé par des contrôles d’intégrité, puis une macro VBA met à jour un rapport Power BI. Le rapport a quatre onglets : dépenses détaillées, revenus, vue d’ensemble et prévisions, pour suivre sa situation plus finement que dans une application bancaire.',
        en: 'It is a personal budget tracking tool. Expenses are entered in an Excel file protected by integrity checks, then a VBA macro refreshes a Power BI report. The report has four tabs: detailed expenses, income, overview and forecasts, giving a finer view than a banking app.',
        es: 'Es una herramienta personal de seguimiento del presupuesto. Los gastos se introducen en un archivo Excel protegido por controles de integridad y una macro VBA actualiza un informe de Power BI. El informe tiene cuatro pestañas: gastos detallados, ingresos, visión general y previsiones, para seguir la situación con más detalle que en una app bancaria.',
        de: 'Es ist ein privates Tool zur Budgetverfolgung. Die Ausgaben werden in eine Excel-Datei mit Integritätsprüfungen eingetragen, anschließend aktualisiert ein VBA-Makro einen Power-BI-Bericht. Der Bericht hat vier Reiter – detaillierte Ausgaben, Einnahmen, Gesamtübersicht und Prognosen – und ist damit genauer als eine Banking-App.',
      },
    },
  ],
};
