// ================= HERO & CONTACT BAR DATA =================
const heroData = {
    fr: {
        subtitle: "Étudiant en Master d'Ingénierie Informatique",
        description: "Recherche un stage ou alternance en développement web, IA ou Data science"
    },
    en: {
        subtitle: "Master Student in Computer Engineering",
        description: "Looking for an internship or work-study program in web development, AI, or Data Science"
    }
};

const contactBarData = {
    contactItems: [
        {
            type: "email",
            label: "yessine.walha1@gmail.com",
            icon: "assets/images/icon/mail-icon.svg",
            link: "mailto:yessine.walha1@gmail.com"
        },
        {
            type: "phone",
            label: "+33 6 02 79 59 29",
            icon: "assets/images/icon/call-icon.svg",
            link: "tel:+33602795929"
        },
        {
            type: "linkedin",
            label: "linkedin.com/in/yassine-walha",
            icon: "assets/images/icon/web-icon.svg",
            link: "https://linkedin.com/in/yassine-walha-a1b5b620b"
        }
    ]
};

// ================= ABOUT ME DATA =================
const aboutMeData = {
    fr: {
        title: "À Propos",
        paragraph: "Étudiant en Master d'Ingénierie Informatique à CESI, je me spécialise en développement web full-stack et intelligence artificielle. Je cherche un stage ou une alternance pour mettre mes compétences en pratique et contribuer à des projets concrets.",
        stats: [
            { count: "10+", label: "Projets Académiques" },
            { count: "2", label: "Expériences Professionnelles" },
            { count: "4", label: "Certifications" }
        ],
        languagesTitle: "Langues",
        languages: ["Français (B2-C1)", "Anglais (C1)", "Arabe (Natif)"]
    },
    en: {
        title: "About Me",
        paragraph: "I am a Master's student in Computer Engineering at CESI, specializing in full-stack web development and artificial intelligence. I am looking for an internship or apprenticeship to apply my skills and contribute to real projects.",
        stats: [
            { count: "10+", label: "Academic Projects" },
            { count: "2", label: "Professional Experiences" },
            { count: "4", label: "Certifications" }
        ],
        languagesTitle: "Languages",
        languages: ["French (B2-C1)", "English (C1)", "Arabic (Native)"]
    }
};

// ================= HERO SECTION =================
function setupHeroSection() {
    const subtitleEl = document.getElementById("hero-subtitle");
    const descriptionEl = document.getElementById("hero-description");

    if (!subtitleEl || !descriptionEl) return;

    subtitleEl.dataset.fr = heroData.fr.subtitle;
    subtitleEl.dataset.en = heroData.en.subtitle;

    descriptionEl.dataset.fr = heroData.fr.description;
    descriptionEl.dataset.en = heroData.en.description;
}

function updateHeroLanguage(language) {
    const subtitleEl = document.getElementById("hero-subtitle");
    const descriptionEl = document.getElementById("hero-description");

    if (subtitleEl?.dataset[language]) {
        subtitleEl.textContent = subtitleEl.dataset[language];
    }

    if (descriptionEl?.dataset[language]) {
        descriptionEl.textContent = descriptionEl.dataset[language];
    }
}

// ================= CONTACT BAR =================
function setupContactBar() {
    const contactBarEl = document.getElementById("contact-bar");
    if (!contactBarEl) return;

    contactBarEl.innerHTML = "";

    contactBarData.contactItems.forEach(item => {
        const link = document.createElement("a");
        link.href = item.link;
        link.className = "contact-item";

        if (item.type === "linkedin") {
            link.target = "_blank";
            link.rel = "noopener noreferrer";
        }

        const icon = document.createElement("img");
        icon.src = item.icon;
        icon.alt = item.type;
        icon.width = 24;
        icon.height = 24;

        const label = document.createElement("h6");
        label.textContent = item.label;

        link.appendChild(icon);
        link.appendChild(label);
        contactBarEl.appendChild(link);
    });
}

// ================= ABOUT ME FUNCTIONS =================
function setupAboutMe() {
    // Set up title and paragraph
    const titleEl = document.getElementById("about-title");
    const paragraphEl = document.getElementById("about-paragraph");
    const langTitleEl = document.getElementById("language-title");
    
    if (titleEl) {
        titleEl.dataset.fr = aboutMeData.fr.title;
        titleEl.dataset.en = aboutMeData.en.title;
    }
    
    if (paragraphEl) {
        paragraphEl.dataset.fr = aboutMeData.fr.paragraph;
        paragraphEl.dataset.en = aboutMeData.en.paragraph;
    }
    
    if (langTitleEl) {
        langTitleEl.dataset.fr = aboutMeData.fr.languagesTitle;
        langTitleEl.dataset.en = aboutMeData.en.languagesTitle;
    }
    
    // Create stats
    createStats();
    
    // Create languages
    createLanguages();
}

function createStats() {
    const statsContainer = document.getElementById("about-stats");
    if (!statsContainer) return;
    
    statsContainer.innerHTML = "";
    
    // Create initial stats in French
    aboutMeData.fr.stats.forEach(stat => {
        const statItem = document.createElement("div");
        statItem.className = "stat-item";
        
        const count = document.createElement("div");
        count.className = "stat-count";
        count.textContent = stat.count;
        count.dataset.fr = stat.count;
        count.dataset.en = aboutMeData.en.stats.find(s => s.label === stat.label)?.count || stat.count;
        
        const label = document.createElement("div");
        label.className = "stat-label";
        label.textContent = stat.label;
        label.dataset.fr = stat.label;
        label.dataset.en = aboutMeData.en.stats.find(s => s.count === stat.count)?.label || stat.label;
        
        statItem.appendChild(count);
        statItem.appendChild(label);
        statsContainer.appendChild(statItem);
    });
}

function createLanguages() {
    const tagsContainer = document.getElementById("language-tags");
    if (!tagsContainer) return;
    
    tagsContainer.innerHTML = "";
    
    // Create initial language tags in French
    aboutMeData.fr.languages.forEach((lang, index) => {
        const tag = document.createElement("div");
        tag.className = "language-tag";
        tag.textContent = lang;
        tag.dataset.fr = lang;
        tag.dataset.en = aboutMeData.en.languages[index] || lang;
        tagsContainer.appendChild(tag);
    });
}

function updateAboutMeLanguage(language) {
    // Update title and paragraph
    const titleEl = document.getElementById("about-title");
    const paragraphEl = document.getElementById("about-paragraph");
    const langTitleEl = document.getElementById("language-title");
    
    if (titleEl && titleEl.dataset[language]) {
        titleEl.textContent = titleEl.dataset[language];
    }
    
    if (paragraphEl && paragraphEl.dataset[language]) {
        paragraphEl.textContent = paragraphEl.dataset[language];
    }
    
    if (langTitleEl && langTitleEl.dataset[language]) {
        langTitleEl.textContent = langTitleEl.dataset[language];
    }
    
    // Update stats
    const statsCounts = document.querySelectorAll(".stat-count");
    const statsLabels = document.querySelectorAll(".stat-label");
    
    statsCounts.forEach(el => {
        if (el.dataset[language]) {
            el.textContent = el.dataset[language];
        }
    });
    
    statsLabels.forEach(el => {
        if (el.dataset[language]) {
            el.textContent = el.dataset[language];
        }
    });
    
    // Update languages
    const languageTags = document.querySelectorAll(".language-tag");
    
    languageTags.forEach(el => {
        if (el.dataset[language]) {
            el.textContent = el.dataset[language];
        }
    });
}

// ================= CV DOWNLOAD =================
function setupCVDownload() {
    const cvFilePath = "assets/Yassine_Cv.pdf";
    const cvFileName = "CV_Yassine_Walha.pdf";

    const btn = document.getElementById("download-cv-btn");
    if (!btn) return;

    btn.addEventListener("click", () => {
        const link = document.createElement("a");
        link.href = cvFilePath;
        link.download = cvFileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    });
}
// ================= EDUCATION & SKILLS DATA =================
const educationSkillsData = {
    fr: {
        title: "Éducation & Compétences"
    },
    en: {
        title: "Education & Skills"
    },
    education: [
        {
            titleFR: "Master en Ingénierie Informatique – CESI École d'Ingénieurs",
            titleEN: "Master in Computer Engineering – CESI School of Engineering",
            descriptionFR: "Conception et développement logiciel, systèmes distribués, IA, cybersécurité et résolution de problèmes complexes. (2024 – Présent)",
            descriptionEN: "Software design and development, distributed systems, AI, cybersecurity, and complex problem solving. (2024 – Present)"
        },
        {
            titleFR: "Licence en Informatique – International Institute of Technology",
            titleEN: "Bachelor in Computer Science – International Institute of Technology",
            descriptionFR: "Développement web full-stack, programmation orientée objet, administration de bases de données, intégration de systèmes. (2021 – 2024)",
            descriptionEN: "Full-stack web development, object-oriented programming, database management, systems integration. (2021 – 2024)"
        },
        {
            titleFR: "Baccalauréat Scientifique – Lycée 9 Avril, Sfax (Tunisie)",
            titleEN: "Scientific Baccalaureate – Lycée 9 Avril, Sfax (Tunisia)",
            descriptionFR: "Spécialité Mathématiques et Sciences Physiques, mention Bien. (2017 – 2021)",
            descriptionEN: "Specialized in Mathematics and Physical Sciences, with honors. (2017 – 2021)"
        }
    ],
    skills: [
        { nameFR: "Développement Web", nameEN: "Web Development", icon: "assets/images/icon/web-icon.svg", rating: 4 },
        { nameFR: "Python & IA", nameEN: "Python & AI", icon: "assets/images/icon/python-icon.svg", rating: 4 },
        { nameFR: "Java & Spring", nameEN: "Java & Spring", icon: "assets/images/icon/java-icon.svg", rating: 4 },
        { nameFR: "Angular & TypeScript", nameEN: "Angular & TypeScript", icon: "assets/images/icon/angular-icon.svg", rating: 4 },
        { nameFR: "Systèmes & Linux", nameEN: "Systems & Linux", icon: "assets/images/icon/linux-icon.svg", rating: 3 },
        { nameFR: "Cybersécurité", nameEN: "Cybersecurity", icon: "assets/images/icon/security-icon.svg", rating: 3 }
    ]
};
// ================= PROJECTS DATA =================
const projectsData = {
    fr: {
        title: "Projets",
        view: "Voir les détails"
    },
    en: {
        title: "Projects",
        view: "View Details"
    },
    
    workData: [
        {
    id: "employee-attrition-analysis",
    image: "assets/images/home/latest-work/ai-hr-analysis.jpg",
    titleFR: "Analyse Prédictive du Taux de Rotation des Employés",
    titleEN: "Predictive Employee Attrition Analysis",
    clientFR: "Projet d'Analyse de Données RH",
    clientEN: "HR Data Analytics Project",
    year: "2025",
    typeFR: "Data Science & Analytics",
    typeEN: "Data Science & Analytics",
    descriptionFR: "Analyse approfondie et modélisation prédictive du taux de rotation des employés utilisant des données multi-sources pour identifier les facteurs clés d'attrition et développer des stratégies de rétention.",
    descriptionEN: "Comprehensive analysis and predictive modeling of employee turnover using multi-source data to identify key attrition factors and develop retention strategies.",
    
    // New fields for detailed modal
    durationFR: "3 semaines",
    durationEN: "3 weeks",
    teamSizeFR: "equipe de 3",
    teamSizeEN: "team of 3",
    roleFR: "Data Scientist & Analyst",
    roleEN: "Data Scientist & Analyst",
    categoryFR: "Analytique RH & Machine Learning",
    categoryEN: "HR Analytics & Machine Learning",
    
    technologies: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Seaborn", "Jupyter Notebook", "SQL", "Git"],
    
    featuresFR: [
        "Intégration de données multi-sources (sondages, données RH, tracking)",
        "Analyse exploratoire complète (EDA)",
        "Modélisation prédictive avec plusieurs algorithmes",
        "Visualisations interactives des insights",
        "Recommandations actionnables pour la rétention"
    ],
    featuresEN: [
        "Multi-source data integration (surveys, HR data, tracking)",
        "Comprehensive exploratory analysis (EDA)",
        "Predictive modeling with multiple algorithms",
        "Interactive insights visualizations",
        "Actionable retention recommendations"
    ],
    
    challengesFR: [
        "<strong>Défi:</strong> Données manquantes et variables catégorielles complexes dans 4 datasets différents",
        "<strong>Solution:</strong> Implémentation de stratégies d'imputation avancées et encodage intelligent",
        "<strong>Défi:</strong> Déséquilibre des classes (taux d'attrition ~15%)",
        "<strong>Solution:</strong> Utilisation de SMOTE et pondération des classes dans les modèles"
    ],
    challengesEN: [
        "<strong>Challenge:</strong> Missing data and complex categorical variables across 4 different datasets",
        "<strong>Solution:</strong> Implementation of advanced imputation strategies and smart encoding",
        "<strong>Challenge:</strong> Class imbalance (attrition rate ~15%)",
        "<strong>Solution:</strong> Use of SMOTE and class weighting in models"
    ],
    
    resultsFR: [
        "Prédiction précise à 87% de l'attrition employé",
        "Identification des 5 principaux facteurs de rotation (satisfaction travail, équilibre vie pro/perso, etc.)",
        "Développement d'un dashboard interactif pour les RH",
        "Réduction potentielle de 30% du coût de recrutement via interventions ciblées"
    ],
    resultsEN: [
        "87% accurate prediction of employee attrition",
        "Identification of top 5 turnover factors (job satisfaction, work-life balance, etc.)",
        "Development of interactive dashboard for HR",
        "Potential 30% reduction in recruitment costs through targeted interventions"
    ],
    
    // Additional details for your project
    dataSourcesFR: [
        "Sondage employés (4410 observations)",
        "Données générales RH (démographie, performance)",
        "Sondage managers (évaluation management)",
        "Données de présence (heures entrée/sortie)"
    ],
    dataSourcesEN: [
        "Employee survey data (4410 observations)",
        "General HR data (demographics, performance)",
        "Manager survey data (management evaluation)",
        "Attendance data (in/out times)"
    ],
    
    keyInsightsFR: [
        "Les employés voyageant fréquemment ont 2.5x plus de risque d'attrition",
        "L'équilibre vie professionnelle/personnelle est le facteur #1 de satisfaction",
        "Les employés sans promotion depuis 5+ ans ont 65% plus de risque de départ",
        "La satisfaction environnementale a un impact direct sur la rétention"
    ],
    keyInsightsEN: [
        "Employees traveling frequently have 2.5x higher attrition risk",
        "Work-life balance is the #1 satisfaction factor",
        "Employees without promotion for 5+ years have 65% higher departure risk",
        "Environmental satisfaction has direct impact on retention"
    ],
    
    businessImpactFR: [
        "Création d'un système d'alerte précoce pour les RH",
        "Optimisation des programmes de rétention ciblés",
        "Amélioration de l'expérience employé basée sur les données",
        "Réduction des coûts de recrutement et formation"
    ],
    businessImpactEN: [
        "Creation of early warning system for HR",
        "Optimization of targeted retention programs",
        "Data-driven employee experience improvement",
        "Reduction in recruitment and training costs"
    ]
},
{
    id: "cybersecurity-infrastructure",
    image: "assets/images/home/latest-work/cybersecurity-infra.jpg",
    titleFR: "Sécurisation Complète d'Infrastructure SI pour PME",
    titleEN: "Complete IT Infrastructure Security for SME",
    clientFR: "GreenReso - Projet Cybersécurité Entreprise",
    clientEN: "GreenReso - Enterprise Cybersecurity Project",
    year: "2025",
    typeFR: "Sécurité, Infrastructure & Active Directory",
    typeEN: "Security, Infrastructure & Active Directory",
    descriptionFR: "Conception et implémentation complète d'une infrastructure SI sécurisée avec Active Directory, stratégies GPO avancées, contrôle d'accès granulaire et scripts d'automatisation pour une entreprise IoT en pleine croissance.",
    descriptionEN: "Complete design and implementation of a secure IT infrastructure with Active Directory, advanced GPO strategies, granular access control, and automation scripts for a growing IoT company.",
    
    // New fields for detailed modal
    durationFR: "3 semaines",
    durationEN: "3 weeks",
    teamSizeFR: "Équipe de 3",
    teamSizeEN: "Team of 3",
    roleFR: "Architecte SI & Administrateur Sécurité",
    roleEN: "IT Architect & Security Administrator",
    categoryFR: "Cybersécurité & Infrastructure",
    categoryEN: "Cybersecurity & Infrastructure",
    
    technologies: ["Active Directory", "Group Policy Objects", "Windows Server 2022", "PowerShell", "NTFS Security", "Shared Folders", "DHCP", "DNS", "Hyper-V", "Backup Solutions", "Documentation Tools"],
    
    featuresFR: [
        "Infrastructure Active Directory complète (forêt, domaine, OUs)",
        "50+ stratégies de groupe (GPO) sécurisées",
        "Contrôle d'accès granulaire NTFS pour 40+ utilisateurs",
        "Scripts PowerShell d'automatisation HR",
        "Arborescence de partages sécurisés par département",
        "Politiques de sécurité et mots de passe renforcées",
        "Documentation complète utilisateur & technique",
        "Plan de migration Windows 8 → Windows 11"
    ],
    featuresEN: [
        "Complete Active Directory infrastructure (forest, domain, OUs)",
        "50+ secure Group Policy Objects (GPO)",
        "Granular NTFS access control for 40+ users",
        "HR automation PowerShell scripts",
        "Secure shared folder structure by department",
        "Enhanced security and password policies",
        "Complete user & technical documentation",
        "Windows 8 → Windows 11 migration plan"
    ],
    
    challengesFR: [
        "<strong>Défi:</strong> Migration sécurisée depuis environnement Google non-structuré vers AD",
        "<strong>Solution:</strong> Stratégie progressive avec tests utilisateurs et formation",
        
        "<strong>Défi:</strong> Gestion des droits complexes pour 5 départements avec besoins différents",
        "<strong>Solution:</strong> Architecture OUs hiérarchique + groupes de sécurité imbriqués",
        
        "<strong>Défi:</strong> Équilibre sécurité stricte vs facilité d'utilisation pour équipes non-techniques",
        "<strong>Solution:</strong> Politiques par défaut sécurisées + exceptions contrôlées",
        
        "<strong>Défi:</strong> Sensibilisation cybersécurité pour 40 employés avec profils variés",
        "<strong>Solution:</strong> Documentation adaptée + sessions de formation ciblées"
    ],
    challengesEN: [
        "<strong>Challenge:</strong> Secure migration from unstructured Google environment to AD",
        "<strong>Solution:</strong> Progressive strategy with user testing and training",
        
        "<strong>Challenge:</strong> Complex rights management for 5 departments with different needs",
        "<strong>Solution:</strong> Hierarchical OU architecture + nested security groups",
        
        "<strong>Challenge:</strong> Balancing strict security vs usability for non-technical teams",
        "<strong>Solution:</strong> Secure default policies + controlled exceptions",
        
        "<strong>Challenge:</strong> Cybersecurity awareness for 40 employees with varied profiles",
        "<strong>Solution:</strong> Tailored documentation + targeted training sessions"
    ],
    
    resultsFR: [
        "Élimination de 100% des accès non autorisés aux données sensibles",
        "Réduction de 95% du temps d'intégration des nouveaux employés",
        "Migration sécurisée de 40 comptes utilisateurs sans interruption",
        "Mise en place de 50+ GPOs couvrant toutes les politiques de sécurité",
        "Documentation complète pour maintenabilité future",
        "Plan de sauvegarde automatisé remplaçant les disques externes manuels",
        "Arborescence de partages logique pour 5 départements"
    ],
    resultsEN: [
        "100% elimination of unauthorized access to sensitive data",
        "95% reduction in new employee onboarding time",
        "Secure migration of 40 user accounts without disruption",
        "Implementation of 50+ GPOs covering all security policies",
        "Complete documentation for future maintainability",
        "Automated backup plan replacing manual external drives",
        "Logical shared folder structure for 5 departments"
    ],
    
    // Additional specific details
    infrastructureDetailsFR: [
        "1 forêt Active Directory",
        "1 domaine principal",
        "5 Organizational Units (par département)",
        "20+ groupes de sécurité",
        "40+ comptes utilisateurs",
        "2 serveurs virtuels (AD, Fichiers)"
    ],
    infrastructureDetailsEN: [
        "1 Active Directory forest",
        "1 primary domain",
        "5 Organizational Units (by department)",
        "20+ security groups",
        "40+ user accounts",
        "2 virtual servers (AD, Files)"
    ],
    
    gpoImplementationsFR: [
        "Politiques de mot de passe complexes (12 caractères minimum)",
        "Verrouillage automatique session après 10 minutes",
        "Restrictions d'accès USB contrôlées",
        "Audit des événements de sécurité",
        "Mises à jour Windows automatiques",
        "Pare-feu Windows configuré",
        "Restrictions d'installation logicielle"
    ],
    gpoImplementationsEN: [
        "Complex password policies (minimum 12 characters)",
        "Automatic session lock after 10 minutes",
        "Controlled USB access restrictions",
        "Security event auditing",
        "Automatic Windows updates",
        "Configured Windows firewall",
        "Software installation restrictions"
    ],
    
    scriptsAutomationFR: [
        "Script PowerShell création compte utilisateur complet",
        "Script automatisation arborescence dossiers + permissions NTFS",
        "Script vérification intégrité permissions",
        "Script génération rapports sécurité",
        "Script backup configuration GPO"
    ],
    scriptsAutomationEN: [
        "PowerShell script for complete user account creation",
        "Automated folder structure + NTFS permissions script",
        "Permission integrity verification script",
        "Security report generation script",
        "GPO configuration backup script"
    ],
    
    businessImpactFR: [
        "Conformité RGPD et régulations secteur IoT",
        "Réduction risques fuites données clients",
        "Amélioration productivité via accès centralisé",
        "Économies coûts support technique",
        "Base scalable pour croissance future (25% annuel)",
        "Processus intégration standardisé",
        "Meilleure résilience face aux cybermenaces"
    ],
    businessImpactEN: [
        "GDPR compliance and IoT industry regulations",
        "Reduced risk of customer data leaks",
        "Improved productivity through centralized access",
        "Technical support cost savings",
        "Scalable foundation for future growth (25% annual)",
        "Standardized integration processes",
        "Better resilience against cyber threats"
    ],
    
    documentationCreatedFR: [
        "Guide utilisateur cybersécurité (non-technique)",
        "Manuel d'administration système complet",
        "Diagrammes d'architecture réseau",
        "Matrice des droits d'accès",
        "Procédures opérationnelles standards",
        "Plan de reprise après sinistre",
        "Checklist de sécurité quotidienne"
    ],
    documentationCreatedEN: [
        "Non-technical cybersecurity user guide",
        "Complete system administration manual",
        "Network architecture diagrams",
        "Access rights matrix",
        "Standard operating procedures",
        "Disaster recovery plan",
        "Daily security checklist"
    ]
},
{
    "id": "vehicle-routing-hybrid-ga-tabu",
    "image": "assets/images/home/latest-work/optimisation-delivery.jpg",
    "titleFR": "Optimisation du Routage de Véhicules avec Algorithme Hybride GA + Tabou",
    "titleEN": "Vehicle Routing Optimization with Hybrid GA + Tabu Algorithm",
    "clientFR": "Projet de Recherche en Recherche Opérationnelle",
    "clientEN": "Operations Research Academic Project",
    "year": "2025",
    "typeFR": "Optimisation & Métaheuristiques",
    "typeEN": "Optimization & Metaheuristics",
    "descriptionFR": "Développement d'un système hybride combinant Algorithme Génétique et Recherche Tabou pour résoudre des problèmes complexes de routage de véhicules (CVRP et VRPTW), avec évaluation sur benchmarks standards et analyse statistique des paramètres.",
    "descriptionEN": "Development of a hybrid system combining Genetic Algorithm and Tabu Search to solve complex Vehicle Routing Problems (CVRP and VRPTW), with evaluation on standard benchmarks and statistical parameter analysis.",

    "durationFR": "5 semaines",
    "durationEN": "5 weeks",
    "teamSizeFR": "Équipe de 4",
    "teamSizeEN": "Team of 4",
    "roleFR": "Développeur d'Algorithmes & Analyste de Performance",
    "roleEN": "Algorithm Developer & Performance Analyst",
    "categoryFR": "Recherche Opérationnelle & Optimisation",
    "categoryEN": "Operations Research & Optimization",

    "technologies": ["Python", "PuLP", "NumPy", "Pandas", "Matplotlib", "Jupyter Notebook", "Git", "VRPLIB", "Solomon Benchmarks"],

    "featuresFR": [
        "Modélisation mathématique exacte avec PuLP pour VRP",
        "Implémentation hybride GA + Recherche Tabou",
        "Support pour CVRP (capacité) et VRPTW (fenêtres de temps)",
        "Évaluation sur instances standards VRPLIB et Solomon",
        "Analyse statistique des paramètres algorithmiques",
        "Visualisation des routes et convergence",
        "Calcul des gaps d'optimalité",
        "Tests de scalabilité sur instances larges"
    ],
    "featuresEN": [
        "Exact mathematical modeling with PuLP for VRP",
        "Hybrid GA + Tabu Search implementation",
        "Support for CVRP (capacity) and VRPTW (time windows)",
        "Evaluation on standard VRPLIB and Solomon instances",
        "Statistical analysis of algorithm parameters",
        "Route and convergence visualization",
        "Optimality gap calculation",
        "Scalability tests on large instances"
    ],

    "challengesFR": [
        "<strong>Défi:</strong> Méthodes exactes non scalables pour VRPTW de grande taille",
        "<strong>Solution:</strong> Passage à une approche métaheuristique hybride GA + Tabou",
        "<strong>Défi:</strong> Contraintes de faisabilité complexes avec fenêtres de temps",
        "<strong>Solution:</strong> Simulation des temps d'arrivée et vérification incrémentale",
        "<strong>Défi:</strong> Temps de calcul longs pour instances larges (X-n101-k25)",
        "<strong>Solution:</strong> Optimisation des structures de données et paramétrage adaptatif"
    ],
    "challengesEN": [
        "<strong>Challenge:</strong> Exact methods not scalable for large VRPTW instances",
        "<strong>Solution:</strong> Switch to hybrid metaheuristic approach GA + Tabu",
        "<strong>Challenge:</strong> Complex feasibility constraints with time windows",
        "<strong>Solution:</strong> Arrival time simulation and incremental checking",
        "<strong>Challenge:</strong> Long computation times for large instances (X-n101-k25)",
        "<strong>Solution:</strong> Data structure optimization and adaptive parameter tuning"
    ],

    "resultsFR": [
        "CVRP: Gap optimalité 0.39% à 6.22% selon instance",
        "VRPTW: Gap optimalité 0.42% à 3.27% sur benchmarks Solomon",
        "Convergence en 27-62 générations selon complexité",
        "Validation sur instances petites (A-n32-k5) à grandes (X-n101-k25)",
        "Configuration optimale: Population=36, Taux mutation=0.32",
        "Recherche Tabou: 200 itérations, tenure 10-25",
        "Systère produit des routes faisables avec contraintes respectées",
        "Approche reproductible avec différentes seeds aléatoires"
    ],
    "resultsEN": [
        "CVRP: Optimality gap 0.39% to 6.22% depending on instance",
        "VRPTW: Optimality gap 0.42% to 3.27% on Solomon benchmarks",
        "Convergence in 27-62 generations depending on complexity",
        "Validation on small (A-n32-k5) to large (X-n101-k25) instances",
        "Optimal configuration: Population=36, Mutation rate=0.32",
        "Tabu Search: 200 iterations, tenure 10-25",
        "System produces feasible routes with respected constraints",
        "Reproducible approach with different random seeds"
    ],

    "modelPerformanceFR": [
        "Instance A-n32-k5: Gap 0.39%, Convergence: 27 générations",
        "Instance F-n72-k4: Gap 2.30%, Convergence: 35 générations",
        "Instance X-n101-k25: Gap 6.22%, Convergence: 62 générations",
        "Instance C101 (VRPTW): Gap 3.27%, Convergence: 32 générations",
        "Instance C207 (VRPTW): Gap 0.42%, Convergence: 40 générations"
    ],
    "modelPerformanceEN": [
        "Instance A-n32-k5: Gap 0.39%, Convergence: 27 generations",
        "Instance F-n72-k4: Gap 2.30%, Convergence: 35 generations",
        "Instance X-n101-k25: Gap 6.22%, Convergence: 62 generations",
        "Instance C101 (VRPTW): Gap 3.27%, Convergence: 32 generations",
        "Instance C207 (VRPTW): Gap 0.42%, Convergence: 40 generations"
    ],

    "keyInsightsFR": [
        "Population size: Contrôle diversité vs temps calcul (optimum: 28-36)",
        "Taux mutation: Équilibre exploration/exploitation (optimum: ~0.32)",
        "Itérations Tabou: Améliore qualité mais ralentit runtime (optimum: 200)",
        "Tenure Tabou: Évite cycles sans bloquer trop (optimum: 10-25)",
        "CVRP vs VRPTW: Ajout fenêtres temps augmente complexité 40-60%",
        "Scalabilité: Métaheuristiques nécessaires au-delà 50 clients"
    ],
    "keyInsightsEN": [
        "Population size: Controls diversity vs computation time (optimum: 28-36)",
        "Mutation rate: Balance exploration/exploitation (optimum: ~0.32)",
        "Tabu iterations: Improves quality but slows runtime (optimum: 200)",
        "Tabu tenure: Prevents cycling without over-blocking (optimum: 10-25)",
        "CVRP vs VRPTW: Adding time windows increases complexity 40-60%",
        "Scalability: Metaheuristics needed beyond 50 customers"
    ],

    "businessImpactFR": [
        "Réduction des distances parcourues de 2-6% selon instance",
        "Respect strict des contraintes capacité et temps",
        "Approche applicable à logistique, livraison, services",
        "Méthodologie généralisable à d'autres problèmes d'optimisation",
        "Code modulaire et reproductible",
        "Base pour extensions: VRP multi-dépôts, VRP avec recharge"
    ],
    "businessImpactEN": [
        "Reduction of traveled distance by 2-6% depending on instance",
        "Strict respect of capacity and time constraints",
        "Approach applicable to logistics, delivery, services",
        "Methodology generalizable to other optimization problems",
        "Modular and reproducible code",
        "Foundation for extensions: Multi-depot VRP, VRP with recharging"
    ],

    "dataPipelineFR": [
        "Modélisation: Formulation linéaire avec PuLP",
        "Données: Matrices d'adjacence générées et benchmarks standards",
        "Algorithme: GA pour exploration globale + Tabou pour optimisation locale",
        "Évaluation: Calcul gap vs solutions optimales/references",
        "Analyse: Tests statistiques avec variations paramétriques",
        "Visualisation: Routes, convergence, comparaisons modèles"
    ],
    "dataPipelineEN": [
        "Modeling: Linear formulation with PuLP",
        "Data: Generated adjacency matrices and standard benchmarks",
        "Algorithm: GA for global exploration + Tabu for local optimization",
        "Evaluation: Gap calculation vs optimal/reference solutions",
        "Analysis: Statistical tests with parameter variations",
        "Visualization: Routes, convergence, model comparisons"
    ]
},
{
    "id": "protoluxe-line-robot",
    "image": "assets/images/home/latest-work/car.jpg",
    "titleFR": "Robot Suiveur de Ligne Autonome",
    "titleEN": "Autonomous Line Following Robot",
    "clientFR": "Projet Robotique IoT",
    "clientEN": "IoT Robotics Project",
    "year": "2024",
    "typeFR": "Robotique & IoT",
    "typeEN": "Robotics & IoT",
    "descriptionFR": "Robot autonome qui suit des lignes noires avec capteurs IR et évite les obstacles. Contrôlable via Bluetooth.",
    "descriptionEN": "Autonomous robot that follows black lines with IR sensors and avoids obstacles. Controllable via Bluetooth.",
    
    "durationFR": "4 semaines",
    "durationEN": "4 weeks",
    "teamSizeFR": "Équipe de 3",
    "teamSizeEN": "Team of 3",
    "roleFR": "Programmation Arduino & Électronique",
    "roleEN": "Arduino Programming & Electronics",
    
    "technologies": ["Arduino", "C++", "HC-05 Bluetooth", "L298N Motor Driver", "Ultrasonic Sensors", "IR Sensors"],
    
    "featuresFR": [
        "Suivi de ligne avec 5 capteurs IR",
        "Contrôle Bluetooth (HC-05)",
        "Évitement d'obstacles (ultrason)",
        "Pilotage moteurs (L298N)",
        "Structure imprimée 3D"
    ],
    "featuresEN": [
        "Line following with 5 IR sensors",
        "Bluetooth control (HC-05)",
        "Obstacle avoidance (ultrasonic)",
        "Motor driving (L298N)",
        "3D printed structure"
    ],
    
    "resultsFR": [
        "95% précision suivi de ligne",
        "Détection obstacles à 30cm",
        "Contrôle Bluetooth jusqu'à 10m",
        "2h autonomie batterie"
    ],
    "resultsEN": [
        "95% line tracking accuracy",
        "30cm obstacle detection",
        "Bluetooth control up to 10m",
        "2h battery life"
    ]
},
{
    "id": "git-like-versioning-system",
    "image": "assets/images/home/latest-work/git.jpg",
    "titleFR": "Système de Versioning Style Git",
    "titleEN": "Git-like Versioning System",
    "clientFR": "Projet Systèmes & Algorithmes",
    "clientEN": "Systems & Algorithms Project",
    "year": "2024",
    "typeFR": "Systèmes & Programmation Bas Niveau",
    "typeEN": "Systems & Low-Level Programming",
    "descriptionFR": "Implémentation en C d'un système de versioning inspiré de Git avec fonctionnalités de snapshots, restauration de fichiers, et historique des modifications.",
    "descriptionEN": "C implementation of a Git-inspired versioning system with snapshot functionality, file restoration, and change history tracking.",
    
    "durationFR": "6 semaines",
    "durationEN": "6 weeks",
    "teamSizeFR": "Équipe de 3",
    "teamSizeEN": "Team of 3",
    "roleFR": "Développeur C & Algorithmes",
    "roleEN": "C Developer & Algorithms",
    "categoryFR": "Systems Programming & Linux",
    "categoryEN": "Systems Programming & Linux",
    
    "technologies": ["C", "Linux", "Bash", "File Systems", "Make", "Git", "Debugging Tools"],
    
    "featuresFR": [
        "Création de snapshots de fichiers/dossiers",
        "Restauration de versions précédentes",
        "Journal des modifications (logs)",
        "Gestion des conflits de version",
        "Interface ligne de commande (CLI)",
        "Stockage efficace des différences",
        "Hachage SHA-1 pour l'intégrité",
        "Support Linux natif"
    ],
    "featuresEN": [
        "File/folder snapshot creation",
        "Restoration of previous versions",
        "Change log system",
        "Version conflict management",
        "Command line interface (CLI)",
        "Efficient diff storage",
        "SHA-1 hashing for integrity",
        "Native Linux support"
    ],
    
    "challengesFR": [
        "<strong>Défi:</strong> Gestion efficace des fichiers binaires et texte dans les snapshots",
        "<strong>Solution:</strong> Algorithme de différenciation binaire/textuel et compression",
        
        "<strong>Défi:</strong> Implémentation du hachage SHA-1 en C pour l'intégrité",
        "<strong>Solution:</strong> Bibliothèque cryptographique personnalisée et tests unitaires"
    ],
    "challengesEN": [
        "<strong>Challenge:</strong> Efficient handling of binary vs text files in snapshots",
        "<strong>Solution:</strong> Binary/text diff algorithm with compression",
        
        "<strong>Challenge:</strong> Implementing SHA-1 hashing in C for integrity",
        "<strong>Solution:</strong> Custom cryptographic library and unit testing"
    ],
    
    "resultsFR": [
        "Système fonctionnel avec 10+ commandes Git-like",
        "Snapshots 40% plus légers que copie complète",
        "Restauration en <1 seconde pour 100 fichiers",
        "Journal d'historique complet et lisible",
        "Code C optimisé avec 0 fuites mémoire",
        "Documentation technique et manuel utilisateur",
        "Tests unitaires couvrant 90% du code"
    ],
    "resultsEN": [
        "Functional system with 10+ Git-like commands",
        "Snapshots 40% lighter than full copy",
        "Restoration in <1 second for 100 files",
        "Complete and readable history log",
        "Optimized C code with 0 memory leaks",
        "Technical documentation and user manual",
        "Unit tests covering 90% of code"
    ]
},
{
    "id": "university-timetable-system",
    "image": "assets/images/home/latest-work/timetable-optimization.jpg",
    "titleFR": "Système de Gestion Automatique des Emplois du Temps Universitaire",
    "titleEN": "Automatic University Timetable Management System",
    "clientFR": "Projet de Fin d'Études – Université de Sfax",
    "clientEN": "Final Year Project – University of Sfax",
    "year": "2023",
    "typeFR": "Développement Web Full-Stack",
    "typeEN": "Full-Stack Web Development",
    "descriptionFR": "Application web complète pour générer automatiquement les emplois du temps universitaires en respectant les contraintes de disponibilité des enseignants, types de salles, et activités pédagogiques.",
    "descriptionEN": "Complete web application for automatically generating university timetables while respecting teacher availability, room types, and educational activity constraints.",
    
    "durationFR": "5 mois",
    "durationEN": "5 months",
    "teamSizeFR": "Individuel",
    "teamSizeEN": "Individual",
    "roleFR": "Développeur Full-Stack & Concepteur",
    "roleEN": "Full-Stack Developer & Designer",
    "categoryFR": "Web Development & Optimization",
    "categoryEN": "Web Development & Optimization",
    
    "technologies": ["Angular", "Spring Boot", "TypeScript", "Java", "MySQL", "HTML/CSS", "Git", "Postman", "UML", "Scrum"],
    
    "featuresFR": [
        "3 rôles: Admin, Chef de Département, Enseignant",
        "Gestion des utilisateurs et authentification",
        "Configuration des disponibilités des enseignants",
        "Gestion des salles, départements, promotions",
        "Plan d'études et activités pédagogiques",
        "Génération automatique des emplois du temps",
        "Intégration de l'algorithme FET",
        "Interface responsive et intuitive"
    ],
    "featuresEN": [
        "3 roles: Admin, Department Head, Teacher",
        "User management and authentication",
        "Teacher availability configuration",
        "Room, department, class year management",
        "Study plans and educational activities",
        "Automatic timetable generation",
        "FET algorithm integration",
        "Responsive and intuitive interface"
    ],
    
    "challengesFR": [
        "<strong>Défi:</strong> Intégration complexe de l'algorithme FET externe avec Spring Boot",
        "<strong>Solution:</strong> Création d'un service middleware pour convertir les données et exécuter FET en arrière-plan",
        
        "<strong>Défi:</strong> Gestion des conflits d'emploi du temps avec 50+ contraintes simultanées",
        "<strong>Solution:</strong> Implémentation d'un système de priorité et validation en temps réel"
    ],
    "challengesEN": [
        "<strong>Challenge:</strong> Complex integration of external FET algorithm with Spring Boot",
        "<strong>Solution:</strong> Created middleware service to convert data and run FET in background",
        
        "<strong>Challenge:</strong> Managing timetable conflicts with 50+ simultaneous constraints",
        "<strong>Solution:</strong> Implemented priority system and real-time validation"
    ],
    
    "resultsFR": [
        "Réduction de 80% du temps de création des emplois du temps",
        "Génération automatique en moins de 2 minutes",
        "Interface admin complète avec CRUD pour toutes les entités",
        "Système de disponibilité des enseignants en temps réel",
        "Export PDF des emplois du temps générés",
        "Base de données avec 20+ tables relationnelles",
        "Note finale du projet: 18/20"
    ],
    "resultsEN": [
        "80% reduction in timetable creation time",
        "Automatic generation in under 2 minutes",
        "Complete admin interface with CRUD for all entities",
        "Real-time teacher availability system",
        "PDF export of generated timetables",
        "Database with 20+ relational tables",
        "Final project grade: 18/20"
    ]
},
{
    "id": "sifast-job-platform",
    "image": "assets/images/home/latest-work/job-platform.jpg",
    "titleFR": "Plateforme de Recherche d'Emploi Intelligente",
    "titleEN": "Intelligent Job Search Platform",
    "clientFR": "Stage – Sifast",
    "clientEN": "Internship – Sifast",
    "year": "2022",
    "typeFR": "Développement Web & CMS",
    "typeEN": "Web Development & CMS",
    "descriptionFR": "Plateforme web complète de recherche d'emploi développée avec Drupal, offrant un moteur de recherche avancé, filtres intelligents et système de matching automatique candidat-emploi.",
    "descriptionEN": "Complete job search web platform developed with Drupal, featuring advanced search engine, smart filters, and automatic job-candidate matching system.",
    
    "durationFR": "2 mois",
    "durationEN": "2 months",
    "teamSizeFR": "Individuel",
    "teamSizeEN": "Individual",
    "roleFR": "Développeur Drupal & Intégrateur",
    "roleEN": "Drupal Developer & Integrator",
    "categoryFR": "Web Development & CMS",
    "categoryEN": "Web Development & CMS",
    
    "technologies": ["Drupal", "PHP", "JavaScript", "Docker", "MySQL", "HTML/CSS", "Git", "Agile", "REST API"],
    
    "featuresFR": [
        "Moteur de recherche d'emplois avancé",
        "Filtres par catégorie, localisation, salaire",
        "Formulaires de candidature auto-remplis",
        "Système de matching candidat-emploi",
        "Backoffice admin complet avec Drupal",
        "Conteneurisation avec Docker",
        "Interface responsive et moderne",
        "Gestion des profils candidats"
    ],
    "featuresEN": [
        "Advanced job search engine",
        "Filters by category, location, salary",
        "Auto-filled application forms",
        "Job-candidate matching system",
        "Complete admin backoffice with Drupal",
        "Containerization with Docker",
        "Modern responsive interface",
        "Candidate profile management"
    ],
    
    "challengesFR": [
        "<strong>Défi:</strong> Migration de données existantes vers la nouvelle structure Drupal",
        "<strong>Solution:</strong> Création de scripts PHP de migration et validation étape par étape",
        
        "<strong>Défi:</strong> Performance des filtres avec 1000+ offres d'emploi",
        "<strong>Solution:</strong> Optimisation des requêtes MySQL et mise en cache Drupal"
    ],
    "challengesEN": [
        "<strong>Challenge:</strong> Migrating existing data to new Drupal structure",
        "<strong>Solution:</strong> Created PHP migration scripts with step-by-step validation",
        
        "<strong>Challenge:</strong> Filter performance with 1000+ job listings",
        "<strong>Solution:</strong> Optimized MySQL queries and implemented Drupal caching"
    ],
    
    "resultsFR": [
        "Plateforme déployée et utilisée par 50+ entreprises",
        "Réduction de 70% du temps de dépôt de candidature",
        "Formulaire auto-rempli réutilisant les données profil",
        "Moteur de recherche avec 10+ filtres combinables",
        "Environnement Docker stable pour développement",
        "Formation de l'équipe à l'utilisation de Drupal",
        "Documentation technique complète fournie"
    ],
    "resultsEN": [
        "Platform deployed and used by 50+ companies",
        "70% reduction in application submission time",
        "Auto-filled forms reusing profile data",
        "Search engine with 10+ combinable filters",
        "Stable Docker development environment",
        "Team training on Drupal usage",
        "Complete technical documentation provided"
    ]
},
{
    "id": "zombie-runner-ai",
    "image": "assets/images/home/latest-work/zombie.jpg",
    "titleFR": "Zombie Runner - Jeu d'Action avec IA",
    "titleEN": "Zombie Runner - Action Game with AI",
    "clientFR": "Projet Jeu Vidéo & Graphisme",
    "clientEN": "Video Game & Graphics Project",
    "year": "2022",
    "typeFR": "Développement de Jeu & IA",
    "typeEN": "Game Development & AI",
    "descriptionFR": "Jeu de course/action où le joueur doit survivre à des zombies intelligents, collecter des gemmes, et modéliser ses propres assets 3D avec Blender.",
    "descriptionEN": "Action/runner game where players survive intelligent zombies, collect gems, and model their own 3D assets using Blender.",
    
    "durationFR": "6 semaines",
    "durationEN": "6 weeks",
    "teamSizeFR": "Individuel",
    "teamSizeEN": "Individual",
    "roleFR": "Développeur Gameplay & Modélisateur 3D",
    "roleEN": "Gameplay Developer & 3D Modeler",
    "categoryFR": "Game Development & AI",
    "categoryEN": "Game Development & AI",
    
    "technologies": ["Unity", "C#", "Blender", "AI Navigation", "3D Modeling", "Photoshop", "Git", "Game Design"],
    
    "featuresFR": [
        "Zombies avec IA de poursuite intelligente",
        "Détection de zone de chasse (chase zone)",
        "Évitement d'obstacles et murs",
        "Collecte de gemmes et système de score",
        "Assets 3D modélisés dans Blender",
        "Mouvements fluides et animations",
        "Environnement 3D interactif",
        "Système de niveaux progressifs"
    ],
    "featuresEN": [
        "Zombies with intelligent pursuit AI",
        "Chase zone detection system",
        "Obstacle and wall avoidance",
        "Gem collection and scoring system",
        "3D assets modeled in Blender",
        "Smooth movement and animations",
        "Interactive 3D environment",
        "Progressive level system"
    ],
    
    "challengesFR": [
        "<strong>Défi:</strong> IA zombie qui évite les murs mais poursuit intelligemment",
        "<strong>Solution:</strong> Navigation Mesh (NavMesh) avec zones de détection personnalisées",
        
        "<strong>Défi:</strong> Modélisation et optimisation des assets 3D pour Unity",
        "<strong>Solution:</strong> Pipeline Blender → FBX avec textures et LODs"
    ],
    "challengesEN": [
        "<strong>Challenge:</strong> Zombie AI that avoids walls but pursues intelligently",
        "<strong>Solution:</strong> Navigation Mesh (NavMesh) with custom detection zones",
        
        "<strong>Challenge:</strong> Modeling and optimizing 3D assets for Unity",
        "<strong>Solution:</strong> Blender → FBX pipeline with textures and LODs"
    ],
    
    "resultsFR": [
        "Jeu complet avec 3 niveaux de difficulté",
        "IA zombie avec comportement réaliste",
        "10+ assets 3D modélisés personnalisés",
        "Système de score et classement",
        "Interface utilisateur intuitive",
        "Build Windows et Mac fonctionnelle",
        "Code C# modulaire et commenté",
        "Présentation devant 50+ personnes"
    ],
    "resultsEN": [
        "Complete game with 3 difficulty levels",
        "Zombie AI with realistic behavior",
        "10+ custom modeled 3D assets",
        "Scoring and ranking system",
        "Intuitive user interface",
        "Functional Windows and Mac builds",
        "Modular and commented C# code",
        "Presentation to 50+ people audience"
    ]
}
        // ... other projects with same structure
    ]
};


// ================= EDUCATION & SKILLS =================
function setupEducationSkills() {
    createEducationItems();
    createSkills();
}

function createEducationItems() {
    const container = document.getElementById("education-list");
    if (!container) return;

    container.innerHTML = "";

    educationSkillsData.education.forEach(item => {
        const wrapper = document.createElement("div");
        wrapper.className = "education-item xl:gap-8";

        const bullet = document.createElement("div");
        bullet.className = "education-bullet no-print";

        const bulletInner = document.createElement("div");
        bulletInner.className = "education-bullet-inner";
        bullet.appendChild(bulletInner);

        const text = document.createElement("div");
        text.className = "education-text";

        const title = document.createElement("h5");
        title.dataset.fr = item.titleFR;
        title.dataset.en = item.titleEN;
        title.textContent = item.titleFR;

        const desc = document.createElement("p");
        desc.className = "education-description";
        desc.dataset.fr = item.descriptionFR;
        desc.dataset.en = item.descriptionEN;
        desc.textContent = item.descriptionFR;

        text.appendChild(title);
        text.appendChild(desc);

        wrapper.appendChild(bullet);
        wrapper.appendChild(text);
        container.appendChild(wrapper);
    });
}

function createSkills() {
    const container = document.getElementById("skills-grid");
    if (!container) return;

    container.innerHTML = "";

    educationSkillsData.skills.forEach(skill => {
        const card = document.createElement("div");
        card.className = "skill-card xl:p-6 sm:gap-10";

        const content = document.createElement("div");
        content.className = "skill-card-content";

        const img = document.createElement("img");
        img.src = skill.icon;
        img.alt = "icon";
        img.className = "skill-icon";

        const name = document.createElement("p");
        name.className = "skill-name";
        name.dataset.fr = skill.nameFR;
        name.dataset.en = skill.nameEN;
        name.textContent = skill.nameFR;

        content.appendChild(img);
        content.appendChild(name);

        const dots = document.createElement("div");
        dots.className = "rating-dots";

        for (let i = 0; i < 5; i++) {
            const dot = document.createElement("div");
            dot.className = "rating-dot " + (i < skill.rating ? "filled" : "empty");
            dots.appendChild(dot);
        }

        card.appendChild(content);
        card.appendChild(dots);
        container.appendChild(card);
    });
}

function updateEducationSkillsLanguage(language) {
    document.querySelectorAll("#education-skills [data-fr]").forEach(el => {
        if (el.dataset[language]) {
            el.textContent = el.dataset[language];
        }
    });
}
// ================= PROJECTS =================
let activeProject = null;

function setupProjects() {
    const titleEl = document.getElementById("projects-title");
    const gridEl = document.getElementById("projects-grid");

    if (!titleEl || !gridEl) return;

    titleEl.dataset.fr = projectsData.fr.title;
    titleEl.dataset.en = projectsData.en.title;

    gridEl.innerHTML = "";

    projectsData.workData.forEach(project => {
        const card = document.createElement("div");
        card.className = "project-card";

        card.innerHTML = `
            <div class="project-image">
                <img src="${project.image}" alt="">
                <button class="project-btn">${projectsData.fr.view}</button>
                <span class="project-year">${project.year}</span>
            </div>
            <div class="project-content">
                <h5 data-fr="${project.titleFR}" data-en="${project.titleEN}"></h5>
                <p class="client" data-fr="${project.clientFR}" data-en="${project.clientEN}"></p>
                <p class="desc" data-fr="${project.descriptionFR}" data-en="${project.descriptionEN}"></p>
                <div class="techs">
                    ${project.technologies.map(t => `<span>${t}</span>`).join("")}
                </div>
            </div>
        `;

        card.querySelector(".project-btn").addEventListener("click", () => {
            openProjectModal(project);
        });

        gridEl.appendChild(card);
    });
}

function updateProjectsLanguage(language) {
    document.querySelectorAll("#projects-title, .project-content h5, .project-content p").forEach(el => {
        if (el.dataset?.[language]) {
            el.textContent = el.dataset[language];
        }
    });

    document.querySelectorAll(".project-btn").forEach(btn => {
        btn.textContent = language === "fr"
            ? projectsData.fr.view
            : projectsData.en.view;
    });
}

// ================= PROJECT MODAL =================
function openProjectModal(project) {
    activeProject = project;
    document.body.style.overflow = "hidden";

    const modal = document.getElementById("project-modal");
    modal.classList.add("active");

    // Set basic information
    modal.querySelector(".modal-image").src = project.image;
    modal.querySelector(".modal-title").dataset.fr = project.titleFR;
    modal.querySelector(".modal-title").dataset.en = project.titleEN;
    
    modal.querySelector(".modal-meta").dataset.fr = 
        `${project.year} • ${project.typeFR}`;
    modal.querySelector(".modal-meta").dataset.en = 
        `${project.year} • ${project.typeEN}`;
    
    modal.querySelector(".modal-client").dataset.fr = project.clientFR;
    modal.querySelector(".modal-client").dataset.en = project.clientEN;
    modal.querySelector(".modal-desc").dataset.fr = project.descriptionFR;
    modal.querySelector(".modal-desc").dataset.en = project.descriptionEN;

    // Set detailed information
    modal.querySelector(".duration").dataset.fr = project.durationFR;
    modal.querySelector(".duration").dataset.en = project.durationEN;
    
    modal.querySelector(".team-size").dataset.fr = project.teamSizeFR;
    modal.querySelector(".team-size").dataset.en = project.teamSizeEN;
    
    modal.querySelector(".role").dataset.fr = project.roleFR;
    modal.querySelector(".role").dataset.en = project.roleEN;
    
    modal.querySelector(".category").dataset.fr = project.categoryFR;
    modal.querySelector(".category").dataset.en = project.categoryEN;

    // Set technologies
    const techs = modal.querySelector(".modal-techs");
    techs.innerHTML = project.technologies
        .map(t => `<span class="tech-tag">${t}</span>`)
        .join("");

    // Set features
    const featuresList = modal.querySelector(".features-list");
    const features = languageManager.currentLanguage === "fr" 
        ? project.featuresFR 
        : project.featuresEN;
    featuresList.innerHTML = features
        .map(f => `<li>${f}</li>`)
        .join("");

    // Set challenges
    const challengesContent = modal.querySelector(".challenges-content");
    const challenges = languageManager.currentLanguage === "fr" 
        ? project.challengesFR 
        : project.challengesEN;
    challengesContent.innerHTML = challenges
        .map(c => `<div class="challenge-item">${c}</div>`)
        .join("");

    // Set results
    const resultsList = modal.querySelector(".results-list");
    const results = languageManager.currentLanguage === "fr" 
        ? project.resultsFR 
        : project.resultsEN;
    resultsList.innerHTML = results
        .map(r => `<li><span class="check-icon">✓</span>${r}</li>`)
        .join("");

    // Update all language-specific elements
    updateProjectModalLanguage(languageManager.currentLanguage);
}

function updateProjectModalLanguage(language) {
    // Update all elements with data attributes
    document.querySelectorAll("#project-modal [data-fr]").forEach(el => {
        if (el.dataset[language]) {
            el.textContent = el.dataset[language];
        }
    });
    
    // Update section titles
    document.querySelectorAll(".section-title").forEach(el => {
        if (el.dataset[language]) {
            el.textContent = el.dataset[language];
        }
    });
    
    // Update detail labels
    document.querySelectorAll(".detail-content h5").forEach(el => {
        if (el.dataset[language]) {
            el.textContent = el.dataset[language];
        }
    });
}

// Close modal function remains the same
function closeProjectModal() {
    activeProject = null;
    document.body.style.overflow = "auto";
    document.getElementById("project-modal").classList.remove("active");
}
/* ================= CONTACT FORM ================= */

const form = document.getElementById("contact-form");
const messageBox = document.getElementById("form-message");
const submitBtn = document.getElementById("submit-btn");

let currentLang = "fr";

// ================= CONTACT FORM DATA =================
const contactFormData = {
    fr: {
        title: "CONTACT",
        subtitle: "Envoyez-moi un message",
        name: "Nom",
        email: "Email",
        subject: "Sujet",
        message: "Message",
        placeholders: {
            name: "Votre nom",
            email: "votre.email@example.com",
            subject: "De quoi s'agit-il ?",
            message: "Votre message ici..."
        },
        send: "Envoyer le message",
        sending: "Envoi...",
        success: "Merci ! Votre message a été envoyé avec succès.",
        error: "Une erreur est survenue. Veuillez réessayer."
    },
    en: {
        title: "CONTACT",
        subtitle: "Send me a message",
        name: "Name",
        email: "Email",
        subject: "Subject",
        message: "Message",
        placeholders: {
            name: "Your name",
            email: "your.email@example.com",
            subject: "What is this about?",
            message: "Your message here..."
        },
        send: "Send Message",
        sending: "Sending...",
        success: "Thank you! Your message has been sent successfully.",
        error: "Something went wrong. Please try again."
    }
};

function updateContactLanguage(lang) {
    currentLang = lang;
    const t = contactFormData[lang];

    // Update visible text
    document.getElementById("contact-title").textContent = t.title;
    document.getElementById("contact-subtitle").textContent = t.subtitle;
    document.getElementById("label-name").textContent = t.name;
    document.getElementById("label-email").textContent = t.email;
    document.getElementById("label-subject").textContent = t.subject;
    document.getElementById("label-message").textContent = t.message;
    
    // Update placeholders (the transparent text)
    document.getElementById("name").placeholder = t.placeholders.name;
    document.getElementById("email").placeholder = t.placeholders.email;
    document.getElementById("subject").placeholder = t.placeholders.subject;
    document.getElementById("message").placeholder = t.placeholders.message;
    
    // Update button text
    const submitBtn = document.getElementById("submit-btn");
    submitBtn.textContent = t.send;
    submitBtn.dataset.fr = contactFormData.fr.send;
    submitBtn.dataset.en = contactFormData.en.send;
    
    // Update form message if visible
    const messageBox = document.getElementById("form-message");
    if (messageBox.classList.contains("success")) {
        messageBox.textContent = t.success;
    } else if (messageBox.classList.contains("error")) {
        messageBox.textContent = t.error;
    }
}

/* Form submit */
if (form) {
    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        submitBtn.classList.add("loading");
        submitBtn.textContent = contactFormData[currentLang].sending;
        messageBox.className = "form-message";
        messageBox.textContent = "";

        try {
            const response = await fetch(form.action, {
                method: "POST",
                body: new FormData(form),
                headers: { Accept: "application/json" }
            });

            if (response.ok) {
                form.reset();
                messageBox.textContent = contactFormData[currentLang].success;
                messageBox.classList.add("success");
            } else {
                throw new Error("Form error");
            }
        } catch (error) {
            messageBox.textContent = contactFormData[currentLang].error;
            messageBox.classList.add("error");
        }

        submitBtn.classList.remove("loading");
        submitBtn.textContent = contactFormData[currentLang].send;
    });
}



// ================= LANGUAGE MANAGER =================
class LanguageManager {
    constructor() {
        this.currentLanguage = localStorage.getItem("resume-language") || "fr";
        this.init();
    }

    init() {
        setupHeroSection();
        setupContactBar();
        setupAboutMe();
        setupEducationSkills();
        setupProjects();
        
        // Initialize contact form translations
        updateContactLanguage(this.currentLanguage); // ADD THIS LINE

        this.updateLanguageUI();
        updateHeroLanguage(this.currentLanguage);
        updateAboutMeLanguage(this.currentLanguage);
        updateEducationSkillsLanguage(this.currentLanguage);
        updateProjectsLanguage(this.currentLanguage);

        document
            .getElementById("language-toggle")
            ?.addEventListener("click", () => this.toggleLanguage());
    }

    toggleLanguage() {
        this.currentLanguage = this.currentLanguage === "fr" ? "en" : "fr";
        localStorage.setItem("resume-language", this.currentLanguage);

        this.updateLanguageUI();
        updateHeroLanguage(this.currentLanguage);
        updateAboutMeLanguage(this.currentLanguage);
        updateEducationSkillsLanguage(this.currentLanguage);
        updateProjectsLanguage(this.currentLanguage);
        updateProjectModalLanguage(this.currentLanguage);
        updateContactLanguage(this.currentLanguage); // ADD THIS LINE
        this.translatePage();
    }

    updateLanguageUI() {
        const btn = document.getElementById("language-toggle");
        const text = btn?.querySelector(".language-text");

        if (text) {
            text.textContent = this.currentLanguage === "fr" ? "FR" : "EN";
        }

        const cvText = document.querySelector(".btn-text");
        if (cvText) {
            cvText.textContent =
                this.currentLanguage === "fr"
                    ? "Télécharger mon CV"
                    : "Download my CV";
        }
    }

    translatePage() {
        // Get all elements with data attributes for translation
        document.querySelectorAll("[data-fr], [data-en]").forEach(el => {
            if (this.currentLanguage === "fr" && el.dataset.fr) {
                el.textContent = el.dataset.fr;
            } else if (this.currentLanguage === "en" && el.dataset.en) {
                el.textContent = el.dataset.en;
            }
        });

        // Update page title
        document.title =
            this.currentLanguage === "fr"
                ? "Yassine Walha - CV"
                : "Yassine Walha - Resume";
    }
}

// ================= INIT =================
document.addEventListener("DOMContentLoaded", () => {
    window.languageManager = new LanguageManager();
    setupCVDownload();
});


