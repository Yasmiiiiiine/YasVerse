/* YasVerse — mode sombre (option) et langues FR/EN. Défaut : clair + français. Choix mémorisé. */
(function () {
  'use strict';
  var root = document.documentElement;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function load(k, d) { try { return localStorage.getItem(k) || d; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  /* ---------- Dictionnaire FR -> EN (clé = texte français normalisé) ---------- */
  var EN = {
    "YasVerse — l’univers numérique de Yasmine": "YasVerse — Yasmine’s digital universe",
    "Aller au contenu": "Skip to content",
    "L’univers numérique de Yasmine": "Yasmine’s digital universe",
    "Profil": "Profile", "Parcours": "Journey", "Projets": "Projects", "Me contacter": "Contact me",
    "● ÉTUDIANTE EN INFORMATIQUE · BOUIRA, ALGÉRIE": "● COMPUTER SCIENCE STUDENT · BOUIRA, ALGERIA",
    "Le numérique": "Technology", "avec": "with", "curiosité": "curiosity", "et intention.": "and intention.",
    "Bienvenue dans mon univers. Je suis Rabia Yasmine, étudiante en troisième année d’informatique, passionnée par la programmation, la cybersécurité et les idées qui prennent forme.": "Welcome to my universe. I’m Rabia Yasmine, a third-year computer science student passionate about programming, cybersecurity and ideas taking shape.",
    "Découvrir mes projets": "Discover my projects", "Explorer mon profil": "Explore my profile",
    "— Apprendre · construire · partager": "— Learn · build · share",
    "Ajoutez votre photo": "Add your photo",
    "Informatique & technologies": "Computer science & technology",
    "Curieuse par nature": "Curious by nature", "● Ouverte aux opportunités": "● Open to opportunities",
    "↓ DÉFILEZ POUR EXPLORER": "↓ SCROLL TO EXPLORE",
    "01 — QUI SUIS-JE ?": "01 — WHO AM I?", "Un profil": "A profile", "en mouvement.": "in motion.",
    "J’aime comprendre comment les choses fonctionnent — puis imaginer comment les rendre meilleures.": "I love understanding how things work — then imagining how to make them better.",
    "Passionnée par la programmation et les disciplines technologiques, je m’appuie sur une solide base en mathématiques qui nourrit ma logique et ma rigueur. Ambitieuse et orientée vers l’action, j’aime concevoir des projets innovants et relever des défis techniques.": "Passionate about programming and technology, I rely on a solid foundation in mathematics that feeds my logic and rigour. Ambitious and action-oriented, I enjoy designing innovative projects and tackling technical challenges.",
    "MON UNIVERSITÉ": "MY UNIVERSITY", "Bouira, Algérie": "Bouira, Algeria",
    "J’y poursuis mon cursus en informatique dans un environnement qui valorise la rigueur, le travail et la recherche scientifique. Chaque étape renforce mon envie d’apprendre et de contribuer.": "I pursue my computer science studies there, in an environment that values rigour, hard work and scientific research. Each step strengthens my desire to learn and to contribute.",
    "Licence · 3ᵉ année": "Bachelor’s · 3rd year", "Informatique": "Computer science",
    "02 — CE QUE J’APPRENDS": "02 — WHAT I’M LEARNING", "Des expériences qui": "Experiences that", "font grandir.": "help me grow.",
    "Formations, découvertes et expériences de terrain : chaque occasion est une nouvelle façon de progresser.": "Training, discoveries and field experience: every opportunity is a new way to progress.",
    "CYBERSÉCURITÉ": "CYBERSECURITY", "Formation spécialisée": "Specialised training",
    "La sécurité, de la théorie à la pratique": "Security, from theory to practice",
    "Un parcours complet autour de la protection des systèmes, des réseaux et des applications web, avec des exercices en environnement contrôlé.": "A complete path covering the protection of systems, networks and web applications, with exercises in a controlled environment.",
    "Voir les modules étudiés": "See the modules studied",
    "Fondamentaux": "Fundamentals", "Introduction · réseaux · cryptographie · gestion des risques": "Introduction · networks · cryptography · risk management",
    "Tests & applications": "Testing & applications",
    "Hacking éthique · Nmap · Metasploit · OWASP · Burp Suite": "Ethical hacking · Nmap · Metasploit · OWASP · Burp Suite",
    "Détection & réponse": "Detection & response",
    "Technologies & projet": "Technologies & project", "Cloud · Zero Trust · sécurité IoT · audit et rapport final": "Cloud · Zero Trust · IoT security · audit and final report",
    "Également : bases de données, conformité et référentiels ISO 27001 / NIST.": "Also: databases, compliance and ISO 27001 / NIST frameworks.",
    "Formation en ligne": "Online course", "Java intermédiaire": "Intermediate Java",
    "Programmation orientée objet, classes, héritage, interfaces et polymorphisme, puis exceptions, collections, threads et fichiers.": "Object-oriented programming, classes, inheritance, interfaces and polymorphism, then exceptions, collections, threads and files.",
    "POO": "OOP", "Fichiers": "Files",
    "Apprentissage en ligne": "Online learning", "Python : concepts et pratique": "Python: concepts and practice",
    "Collections, gestion des erreurs, programmation fonctionnelle et bases de la programmation orientée objet.": "Collections, error handling, functional programming and the basics of object-oriented programming.",
    "Tuples & dictionnaires": "Tuples & dictionaries", "Décorateurs": "Decorators", "Héritage": "Inheritance",
    "STAGE INFORMATIQUE": "IT INTERNSHIP", "Environnement bancaire": "Banking environment",
    "Découvrir l’informatique en milieu bancaire": "Discovering IT in a banking environment",
    "Observation de l’architecture réseau, des équipements, de la gestion des connexions et incidents, ainsi que des procédures et règles de confidentialité.": "Observing the network architecture, equipment, connection and incident management, as well as confidentiality procedures and rules.",
    "Réseaux": "Networks", "Confidentialité": "Confidentiality",
    "DESIGN GRAPHIQUE": "GRAPHIC DESIGN", "Club universitaire TEKNE": "TEKNE university club", "Créer avec Illustrator": "Creating with Illustrator",
    "Associer imagination, sens esthétique et réflexion pour concevoir des réalisations visuelles originales et partager de nouvelles idées.": "Combining imagination, aesthetic sense and reflection to design original visual work and share new ideas.",
    "Créativité": "Creativity", "Esprit collectif": "Team spirit",
    "03 — CE QUE JE CONSTRUIS": "03 — WHAT I BUILD", "Des idées qui": "Ideas that", "deviennent projets.": "become projects.",
    "J’explore la sécurité, le développement et l’apprentissage par la pratique.": "I explore security, development and learning by doing.",
    "MINI-PROJETS": "MINI-PROJECTS",
    "Deux projets": "Two projects",
    "en pratique.": "in practice.",
    "C++17 · C/PTHREADS": "C++17 · C/PTHREADS",
    "STRUCTURES DE DONNÉES": "DATA STRUCTURES",
    "Application console C++17 fondée sur un arbre B+ pour gérer des dossiers étudiants : insertions, recherches, suppressions, plages d’identifiants, import/export TSV et benchmark comparatif.": "A C++17 console application using a B+ tree to manage student records: insertions, searches, deletions, ID ranges, TSV import/export and comparative benchmarking.",
    "● Auto-test validé · 5 000 ops": "● Self-test passed · 5,000 ops",
    "2 000 plages": "2,000 ranges",
    "plus rapide que hash": "faster than hash",
    "dossiers UCI": "UCI records",
    "Voir les tests & benchmarks": "See tests & benchmarks",
    "PASS — insertions, recherches, plages, mises à jour, suppressions, emprunts/fusions, contraction de racine et 5 000 opérations aléatoires comparées à std::map.": "PASS — inserts, lookups, ranges, updates, deletes, borrow/merge, root shrink and 5,000 randomized operations checked against std::map.",
    "Plage · 2 000 requêtes inclusives": "Range · 2,000 inclusive queries",
    "Linéaire": "Linear",
    "Recherche exacte · 20 000 requêtes": "Exact lookup · 20,000 queries",
    "Construction · 30 index": "Build · 30 indexes",
    "Vecteur trié": "Sorted vector",
    "Plage ↗": "Range ↗",
    "Exacte ↗": "Lookup ↗",
    "Construction ↗": "Build ↗",
    "0,296 ms": "0.296 ms",
    "0,423 ms": "0.423 ms",
    "1,336 ms": "1.336 ms",
    "8,394 ms": "8.394 ms",
    "3,406 ms": "3.406 ms",
    "7,533 ms": "7.533 ms",
    "25,169 ms": "25.169 ms",
    "1 044": "1,044",
    "CONCURRENCE & THREADS": "CONCURRENCY & THREADS",
    "Rapport : Correction des problèmes de concurrence dans un système de réservation de billets": "Report: Fixing concurrency problems in a ticket reservation system",
    "Ce projet consiste à développer un système de réservation de billets de bus en langage C, utilisant les threads POSIX (Pthreads). Deux versions du programme sont étudiées : codefaux.c, version initiale contenant plusieurs problèmes liés à la concurrence, et codevrai.c, version corrigée qui utilise des mécanismes de synchronisation pour assurer le bon fonctionnement du système.": "This project consists of developing a bus ticket reservation system in C using POSIX threads (Pthreads). Two versions of the program are studied: codefaux.c, the initial version with several concurrency problems, and codevrai.c, the corrected version that uses synchronization mechanisms to ensure the system works properly.",
    "Date de réalisation : 27/11/2026": "Date of completion: 27/11/2026",
    "● 0 surréservation · 870 / 870 logs": "● 0 overbooking · 870 / 870 logs",
    "125,23 ms": "125.23 ms",
    "143,34 ms": "143.34 ms",
    "mode rwlock": "rwlock mode",
    "−12,6 %": "−12.6%",
    "vs tourniquet": "vs turnstile",
    "surréservations": "overbookings",
    "Voir les tests & comparatifs": "See tests & comparisons",
    "Temps d’exécution · 870 opérations": "Execution time · 870 operations",
    "Tourniquet": "Turnstile",
    "Surréservations détectées": "Overbookings detected",
    "Avant / Après ↗": "Before / After ↗",
    "Temps ↗": "Timing ↗",
    "Consulter le rapport PDF ↗": "Read the PDF report ↗",
    "PROTECTION NUMÉRIQUE": "DIGITAL PROTECTION", "PROJET WEB": "WEB PROJECT",
    "Une interface d’analyse pour évaluer le niveau de risque d’URL, d’e-mails et de mots de passe. Le projet sépare son interface web de son API Python construite avec FastAPI.": "An analysis interface that assesses the risk level of URLs, emails and passwords. The project separates its web interface from its Python API built with FastAPI.",
    "Cybersécurité": "Cybersecurity", "Visiter le projet ↗": "Visit the project ↗",
    "analyse des services": "service analysis", "environnement contrôlé": "controlled environment", "● laboratoire terminé": "● lab completed",
    "PROJET DE FORMATION": "TRAINING PROJECT",
    "Projet final de formation réalisé dans un laboratoire d’apprentissage : reconnaissance, analyse d’une machine Windows cible et documentation des étapes dans un rapport.": "Final training project carried out in a learning lab: reconnaissance, analysis of a target Windows machine and documentation of the steps in a report.",
    "Lab contrôlé": "Controlled lab",
    "● Salle terminée · 5 / 5 étapes": "● Room completed · 5 / 5 steps",
    "salle validée": "room cleared",
    "Voir les étapes & résultats": "See steps & results",
    "Ports : Microsoft Web, MySQL, 8080 (OSCommerce 2.3.4)": "Ports : Microsoft Web, MySQL, 8080 (OSCommerce 2.3.4)",
    "Shell : RCE Python (Exploit-DB) → RCE_SHELL$": "Shell : Python RCE (Exploit-DB) → RCE_SHELL$",
    "Accès : Administrateur · root.txt.txt récupéré (OK)": "Access : Administrator · root.txt.txt retrieved (OK)",
    "Hashes : SAM / SYSTEM vidés · NTLM cassé (OK)": "Hashes : SAM / SYSTEM dumped · NTLM cracked (OK)",
    "Reconnaissance": "Reconnaissance",
    "Scan ciblé des ports & services (8080, MySQL)": "Targeted port & service scan (8080, MySQL)",
    "Vulnérabilités": "Vulnerabilities",
    "OSCommerce 2.3.4 & répertoires exposés": "OSCommerce 2.3.4 & exposed directories",
    "Exploitation (RCE)": "Exploitation (RCE)",
    "Script Python Exploit-DB → shell web": "Exploit-DB Python script → web shell",
    "Escalade de privilèges": "Privilege escalation",
    "Accès administrateur & flag root.txt": "Administrator access & root.txt flag",
    "Extraction d’identifiants": "Credential extraction",
    "Ruches SAM/SYSTEM & cassage NTLM": "SAM/SYSTEM hives & NTLM cracking",
    "Défenses recommandées": "Recommended defences",
    "Correctifs immédiats": "Immediate patching",
    "Segmentation réseau": "Network segmentation",
    "Surveillance active": "Active monitoring",
    "Consulter le PDF de présentation ↗": "Read the presentation PDF ↗",
    "Votre navigateur ne prend pas en charge la vidéo.": "Your browser does not support video.", "Télécharger la vidéo": "Download the video",
    "PROJET EN COURS": "PROJECT IN PROGRESS",
    "Un pont numérique entre le parcours universitaire et la vie professionnelle. La plateforme aide les étudiants et diplômés à valoriser leurs compétences, à découvrir des offres et à suivre leurs candidatures, tout en permettant aux entreprises de repérer des profils adaptés.": "A digital bridge between university studies and working life. The platform helps students and graduates showcase their skills, discover job offers and track their applications, while allowing companies to spot suitable profiles.",
    "Emploi & stages": "Jobs & internships", "Profils vérifiés": "Verified profiles", "Recrutement": "Recruitment",
    "Voir la démo en ligne ↗": "See the live demo ↗", "Découvrir le projet": "Discover the project",
    "Espace candidat": "Candidate area", "Profil, CV, documents, offres et suivi des candidatures.": "Profile, CV, documents, job offers and application tracking.",
    "Espace entreprise": "Company area", "Publication d’offres et recherche selon des critères explicites.": "Posting job offers and searching by explicit criteria.",
    "Vérification": "Verification", "Validation universitaire et vérification des diplômes par QR code ou lien.": "University validation and degree verification via QR code or link.",
    "Évolution": "Roadmap", "MVP, universités, vérification, matching avancé, puis mobile et montée en charge.": "MVP, universities, verification, advanced matching, then mobile and scaling.",
    "Projet conçu par Rabia Yasmine et Khobizi Ibtessam.": "Project designed by Rabia Yasmine and Khobizi Ibtessam.",
    "STAGE EN ENTREPRISE": "COMPANY INTERNSHIP", "En cours · SPA URBAB — Branche de Bouira": "Ongoing · SPA URBAB — Bouira branch",
    "Automatiser le calcul d’un réseau d’assainissement": "Automating sewerage network calculations",
    "Stage au sein du Centre d’Études et de Réalisations en Urbanisme de Blida (SPA URBAB), branche de Bouira. Conception d’un logiciel hors ligne qui automatise les débits cumulés et le dimensionnement des conduites sur plus de mille tronçons, tout en signalant les écarts par rapport à Excel.": "Internship at the Centre for Urban Planning Studies and Projects of Blida (SPA URBAB), Bouira branch. Design of an offline desktop tool that automates cumulative flow calculations and pipe sizing across more than a thousand segments, while flagging discrepancies against Excel.",
    "Réseau d’assainissement": "Sewerage network",
    "LOGICIEL WINDOWS · HORS LIGNE": "WINDOWS SOFTWARE · OFFLINE",
    "PROJET DE STAGE": "INTERNSHIP PROJECT",
    "Outil Correcteur EU": "Sewerage EU Corrector Tool",
    "Logiciel Windows hors ligne de calcul des réseaux d’assainissement. Son but : obtenir des résultats fiables sans saisir de formules à la main. Il lit le fichier Excel du centre, reconstitue le réseau, calcule les débits cumulés, les diamètres et les vitesses, puis signale chaque écart avec sa cause.": "Offline Windows software for sewerage network calculation. Its goal: reliable results without typing formulas by hand. It reads the centre’s Excel file, rebuilds the network, computes cumulative flows, diameters and velocities, then flags every discrepancy with its cause.",
    "Lecteur DXF": "DXF Reader", "Graphes (BFS)": "Graphs (BFS)",
    "Découvrir le rapport technique": "Read the technical report",
    "Objectif": "Objective",
    "Ce que fait l’outil": "What the tool does",
    "Détection des départs, jonctions et branches, calcul hydraulique, contrôle ligne par ligne contre l’Excel et export des résultats.": "Detects starting points, junctions and branches, runs the hydraulic calculation, checks line by line against Excel and exports results.",
    "Prochaines étapes": "Next steps",
    "Essai sur les postes Windows du centre, confirmation des sens d’écoulement et lecture des plans DXF.": "Testing on the centre’s Windows PCs, confirming flow directions and reading DXF drawings.",
    "Rapport technique rédigé le 28 novembre 2026 — Yasmine Rabia.": "Technical report written on 28 November 2026 — Yasmine Rabia.",
    "Télécharger le logiciel (.zip) ↓": "Download the software (.zip) ↓",
    "Consulter le rapport PDF ↗": "Read the PDF report ↗",
    "Toujours en train d’explorer": "Always exploring",
    "Pratique et veille sur TryHackMe, Hack The Box et en programmation créative.": "Practice and monitoring on TryHackMe, Hack The Box and creative coding.",
    "Workshops · Machine Learning & IA": "Workshops · Machine Learning & AI",
    "Conférences & workshops · Startups & projets": "Conferences & workshops · Startups & projects",
    "ET MAINTENANT ?": "WHAT’S NEXT?", "Une idée, une question,": "An idea, a question,", "une opportunité ?": "an opportunity?",
    "Je serais ravie d’échanger avec vous.": "I’d be delighted to hear from you.", "Écrivez-moi ↗": "Write to me ↗", "Voir mon GitHub ↗": "See my GitHub ↗",
    "Conçu avec curiosité et une touche de rose.": "Made with curiosity and a touch of pink.", "Retour en haut ↑": "Back to top ↑",
    "Date de réalisation : 27/11/2026": "Date of completion: 27/11/2026",
    /* attributs et balises meta */
    "Navigation principale": "Main navigation",
    "Partager mon profil — cliquez pour partager yas-verse.vercel.app": "Share my profile — click to share yas-verse.vercel.app",
    "Cliquez pour partager mon profil": "Click to share my profile",
    "Portrait de Rabia Yasmine": "Portrait of Rabia Yasmine",
    "Démonstration vidéo du projet Compus Travail": "Video demo of the Compus Travail project",
    "Résultats clés de CampusIndex": "Key CampusIndex results",
    "Résultat de l’auto-test CampusIndex": "CampusIndex self-test result",
    "Comparaison des temps médians en millisecondes": "Median time comparison in milliseconds",
    "Graphique de recherche par plage CampusIndex": "CampusIndex range query chart",
    "Graphique de recherche exacte CampusIndex": "CampusIndex exact lookup chart",
    "Graphique de construction CampusIndex": "CampusIndex build time chart",
    "Résultats clés de la version corrigée": "Key results of the fixed version",
    "Sorties comparées de codefaux.c et codevrai.c": "Compared outputs of codefaux.c and codevrai.c",
    "Comparaison des performances et surréservations": "Performance and overbooking comparison",
    "Graphique avant/après surréservations": "Before/after overbooking chart",
    "Graphique comparatif des temps Tourniquet vs rwlock_t": "Turnstile vs rwlock_t timing comparison chart",
    "Résultats clés du Challenge Windows": "Key Windows Challenge results",
    "Synthèse de la chaîne d’exploitation Blueprint": "Blueprint exploitation chain summary",
    "Cinq étapes validées du laboratoire": "Five completed lab steps",
    "Découvrez le portfolio, les formations et les projets de Rabia Yasmine, étudiante en informatique à Bouira.": "Discover the portfolio, training and projects of Rabia Yasmine, a computer science student in Bouira.",
    "YasVerse, le portfolio numérique de Rabia Yasmine, étudiante en informatique à Bouira.": "YasVerse, the digital portfolio of Rabia Yasmine, a computer science student in Bouira."
  };
  function norm(s) { return s.replace(/\s+/g, ' ').trim(); }

  /* ---------- Traduction ---------- */
  var textNodes = null, origText = new WeakMap();
  function collectText() {
    textNodes = [];
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode && n.parentNode.nodeName;
        if (p === 'SCRIPT' || p === 'STYLE' || p === 'NOSCRIPT') return NodeFilter.FILTER_REJECT;
        return n.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    while (w.nextNode()) textNodes.push(w.currentNode);
  }
  var ATTRS = [['nav', 'aria-label'], ['.portrait-frame', 'aria-label'], ['.portrait-frame', 'title'], ['.portrait img', 'alt'], ['video', 'aria-label'],
    ['.mp-proof', 'aria-label'], ['.mp-terminal', 'aria-label'], ['.mp-bars', 'aria-label'], ['.cw-steps', 'aria-label'], ['.mp-charts img', 'alt'],
    ['meta[name="description"]', 'content'], ['meta[property="og:title"]', 'content'], ['meta[property="og:description"]', 'content'], ['meta[name="twitter:title"]', 'content']];
  var origAttr = [], origTitle = document.title;

  function applyLang(lang) {
    if (window.yvRepel) window.yvRepel.unwrap();
    if (!textNodes) collectText();
    textNodes.forEach(function (n) {
      if (!origText.has(n)) origText.set(n, n.nodeValue);
      var o = origText.get(n);
      if (lang === 'en') {
        var t = EN[norm(o)];
        if (t) { var m = o.match(/^(\s*)[\s\S]*?(\s*)$/); n.nodeValue = m[1] + t + m[2]; return; }
      }
      if (n.nodeValue !== o) n.nodeValue = o;
    });
    if (!origAttr.length) {
      ATTRS.forEach(function (a) {
        document.querySelectorAll(a[0]).forEach(function (el) {
          if (el.hasAttribute(a[1])) origAttr.push([el, a[1], el.getAttribute(a[1])]);
        });
      });
    }
    origAttr.forEach(function (x) {
      x[0].setAttribute(x[1], lang === 'en' ? (EN[norm(x[2])] || x[2]) : x[2]);
    });
    document.title = lang === 'en' ? (EN[norm(origTitle)] || origTitle) : origTitle;
    root.lang = lang;
    if (window.yvRepel) window.yvRepel.build();
  }

  /* ---------- Thème ---------- */
  var themeBtn = document.querySelector('[data-theme-toggle]');
  var langBtn = document.querySelector('[data-lang-toggle]');
  var theme = load('yv-theme', 'light') === 'dark' ? 'dark' : 'light';
  var lang = load('yv-lang', 'fr') === 'en' ? 'en' : 'fr';

  var LABELS = {
    fr: { toDark: 'Passer en mode sombre', toLight: 'Passer en mode clair', toLang: 'Switch to English' },
    en: { toDark: 'Switch to dark mode', toLight: 'Switch to light mode', toLang: 'Passer en français' }
  };
  function refreshTools() {
    var L = LABELS[lang];
    if (themeBtn) {
      themeBtn.setAttribute('aria-pressed', String(theme === 'dark'));
      themeBtn.setAttribute('aria-label', theme === 'dark' ? L.toLight : L.toDark);
      themeBtn.title = theme === 'dark' ? L.toLight : L.toDark;
    }
    if (langBtn) {
      langBtn.textContent = lang === 'fr' ? 'EN' : 'FR';
      langBtn.setAttribute('aria-label', L.toLang);
      langBtn.title = L.toLang;
    }
  }
  function applyTheme(t, animate) {
    theme = t;
    if (animate && !reduced) {
      root.classList.add('theme-anim');
      setTimeout(function () { root.classList.remove('theme-anim'); }, 450);
    }
    if (t === 'dark') root.setAttribute('data-theme', 'dark'); else root.removeAttribute('data-theme');
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', t === 'dark' ? '#232030' : '#eef0fa');
    var hero = document.querySelector('.hero-shader');
    if (hero && hero.yvSetPalette) hero.yvSetPalette(t === 'dark' ? 'night' : 'light');
    var contact = document.querySelector('.contact-shader');
    if (contact && contact.yvSetPalette) contact.yvSetPalette(t === 'dark' ? 'dark' : 'contact');
    refreshTools();
  }

  if (themeBtn) themeBtn.addEventListener('click', function () {
    var next = theme === 'dark' ? 'light' : 'dark';
    save('yv-theme', next); applyTheme(next, true);
  });
  if (langBtn) langBtn.addEventListener('click', function () {
    lang = lang === 'fr' ? 'en' : 'fr';
    save('yv-lang', lang); applyLang(lang); refreshTools();
  });

  applyTheme(theme, false);
  if (lang === 'en') applyLang('en');
  else { collectText(); if (window.yvRepel) window.yvRepel.build(); }
  refreshTools();
})();

/* Repli de la photo sans gestionnaire inline (compatible avec la CSP). */
(function(){var i=document.querySelector(".portrait img"),p=document.querySelector(".placeholder");if(!i||!p)return;
function f(){i.remove();p.hidden=false}
if(i.complete&&i.naturalWidth===0)f();else i.addEventListener("error",f,{once:true});})();
