export type Lang = "en" | "fr";

export const translations = {
  en: {
    header: {
      logoAlt: "Personal monogram",
      socialNavAria: "Social links",
      govAria: "Moroccan government profile",
      linkedinAria: "LinkedIn profile",
      langSwitchAria: "Switch to French",
      langSwitchLabel: "FR",
    },
    heroTerms: [
      "Intelligence",
      "Pentesting",
      "Cybersecurity",
      "Defense",
      "Red Teaming",
      "Exploitation",
      "Threat Hunting",
      "Forensics",
      "Reconnaissance",
      "Hardening",
      "Resilience",
    ],
    certifications: {
      title: "Certifications",
      subtitle: "Adversary-grade intelligence meets full-spectrum defense.",
      description:
        "Validated capability across offensive operations, core enterprise infrastructure, and critical system protection. Designed to pair deep technical exploitation with the strategic foresight needed to dissect complex architectures, outmaneuver persistent threats, and harden high-value environments before they are compromised.",
      regionAria: "Certification badges",
      badgeAlt: (name: string) => `${name} certification badge`,
      viewAria: (name: string) => `View ${name} certificate`,
      previewAlt: (name: string) => `Preview of the ${name} certificate`,
      eyebrow: "Verified certification",
      action: "View certificate",
      closeAria: "Close certificate preview",
      modalAlt: (title: string) => `${title} certificate`,
    },
    academics: {
      title: "Academic Roots",
      subtitle: "Adversary-grade intelligence meets full-spectrum defense.",
      description:
        "Practical tech trends evolve quickly, yet structured academic study builds enduring depth, cultivating rigor, institutional perspective, and genuine respect for academic mentorship.",
      degrees: [
        {
          image: "93d49.png",
          school: "Faculty of Sciences and Techniques",
          degree:
            "Master's Degree, Cybersecurity, Data Center Operations, and Communication Systems Management",
        },
        {
          image: "93d49.png",
          school: "Faculty of Sciences and Techniques",
          degree: "Bachelor's Degree, Telecommunication Networks and Technologies",
        },
      ],
    },
    recognition: {
      title: "Recognition Worldwide",
      subtitle: "Responsible disclosure · Discovered CVEs",
      description:
        "Vulnerabilities found, verified, and reported through coordinated disclosure. Each record traces a finding from first analysis to vendor remediation, documented so defenders can verify, prioritise, and patch with confidence.",
      weakness: "Weakness",
      published: "Published",
      nvdRecord: "NVD record",
      cveOrg: "CVE.org",
      copyId: "Copy ID",
      copied: "Copied",
      severityLabel: {
        Medium: "Medium",
        Reserved: "Reserved",
      },
      disclosures: {
        "CVE-2022-41258": {
          vendor: "SAP SE",
          classification: "Cross-site scripting",
          published: "08 Nov 2022",
          summary:
            "Insufficient input validation in the Web Administration Console lets an authenticated attacker inject script through a common query, exposing or altering application data.",
          advisoryLabel: "SAP security note",
        },
        "CVE-2022-41208": {
          vendor: "SAP SE",
          classification: "Cross-site scripting",
          published: "08 Nov 2022",
          summary:
            "An authenticated user can alter the current user session through insufficient input validation, leading to limited exposure or modification of application data.",
          advisoryLabel: "SAP security note",
        },
        "CVE-2022-41260": {
          vendor: "SAP SE",
          classification: "Cross-site scripting",
          published: "08 Nov 2022",
          summary:
            "User-controlled input is not sufficiently encoded, allowing an unauthenticated attacker to inject a web script via a GET request into the administration interface.",
          advisoryLabel: "SAP security note",
        },
        "CVE-2023-40777": {
          vendor: "Embargoed",
          summary:
            "CVE identifier reserved ahead of coordinated disclosure. Technical detail and advisories publish once the vendor remediation window closes.",
        },
        "CVE-2023-40778": {
          vendor: "Embargoed",
          summary:
            "CVE identifier reserved ahead of coordinated disclosure. Technical detail and advisories publish once the vendor remediation window closes.",
        },
      },
    },
    tools: {
      title: "Skill Tools Peak",
      subtitle:
        "Purpose-built tools for penetration testing, intelligence gathering, and hands-on cybersecurity research.",
      motionPreview: "Motion preview",
      motionPreviewAria: (title: string) => `${title} motion preview`,
      exitPreviewAria: "Exit full-screen preview",
      readStory: "Read the project story",
      readStoryAria: (title: string) => `Read the ${title} project story`,
      gitlabAria: (title: string) => `Open ${title} on GitLab`,
      gitlabPrefix: "Get the Project in ",
      feature: {
        eyebrow: "A field guide · 18 min read",
        titleLine1: "A mission control simulator.",
        titleLine2: "Except the data is real.",
        description:
          "One living globe. Flights, satellites, storms, public cameras, radio, and the questions that connect them. Take a closer look at Neverest and the signals hiding in plain sight.",
        cta: "Explore the story",
        visualAria: "Read the Neverest feature story",
        heroAlt: "Animated Neverest globe with live signal layers",
        flightAlt: "Aircraft and vessels moving across the globe",
        weatherAlt: "Animated weather systems across the globe",
        stamp: "NEVEREST / FIELD NOTES 01",
      },
    },
    comingSoon: {
      title: "Coming Soon",
      subtitle: "Tech evolution never stops, same as work",
    },
    research: {
      eyebrow: "Beyond the toolkit",
      title: "Research with impact beyond the lab.",
      description:
        "Security research is most useful when it gives people a clearer path to act. I investigate vulnerabilities, document what matters, and turn findings into practical improvements.",
      cta: "Explore research",
    },
    contact: {
      eyebrow: "06 / A conversation starts here",
      title: "Have a question worth building around?",
      lede: "For thoughtful conversations about security, research, and the systems people rely on.",
      cta: "Start a conversation",
      channels: {
        linkedin: "LinkedIn",
        email: "Email",
        phone: "Phone",
        gov: "Moroccan Government",
      },
      bottom: "Hamza Lotfi · Independent creator",
      motto: "Security. Systems. Research.",
      backToTop: "Back to top ↑",
    },
    dialog: {
      closeAria: "Close contact form",
      eyebrow: "Start a conversation",
      title: "Have a question worth building around?",
      sideNote: "Write to me directly. Every message is read by a person.",
      govLabel: "Moroccan Government",
      successEyebrow: "Message prepared",
      successTitle: "Thank you.",
      successBody: "Your email app should open with your message ready to send.",
      successBack: "Back to the site",
      nameLabel: "Your name",
      emailLabel: "Email",
      messageLabel: "Message",
      messagePlaceholder: "A few lines about what you have in mind.",
      submit: "Send message",
      footnote: "Straight to my inbox. No newsletter, no lists.",
      mailSubject: (name: string) => `Website message from ${name}`,
      mailBody: (name: string, email: string, message: string) =>
        `Name: ${name}\nEmail: ${email}\n\n${message}`,
    },
  },
  fr: {
    header: {
      logoAlt: "Monogramme personnel",
      socialNavAria: "Liens sociaux et langue",
      govAria: "Profil du gouvernement marocain",
      linkedinAria: "Profil LinkedIn",
      langSwitchAria: "Passer en anglais",
      langSwitchLabel: "EN",
    },
    heroTerms: [
      "Renseignement",
      "Pentesting",
      "Cybersécurité",
      "Défense",
      "Red Teaming",
      "Exploitation",
      "Threat Hunting",
      "Forensique",
      "Reconnaissance",
      "Durcissement",
      "Résilience",
    ],
    certifications: {
      title: "Certifications",
      subtitle: "Le renseignement offensif rencontre la défense globale.",
      description:
        "Des compétences validées en opérations offensives, infrastructures d'entreprise critiques et protection des systèmes essentiels. Une approche qui allie exploitation technique approfondie et vision stratégique pour analyser des architectures complexes, devancer les menaces persistantes et durcir les environnements sensibles avant toute compromission.",
      regionAria: "Badges de certification",
      badgeAlt: (name: string) => `Badge de certification ${name}`,
      viewAria: (name: string) => `Voir le certificat ${name}`,
      previewAlt: (name: string) => `Aperçu du certificat ${name}`,
      eyebrow: "Certification vérifiée",
      action: "Voir le certificat",
      closeAria: "Fermer l'aperçu du certificat",
      modalAlt: (title: string) => `Certificat ${title}`,
    },
    academics: {
      title: "Parcours Académique",
      subtitle: "Le renseignement offensif rencontre la défense globale.",
      description:
        "Les tendances technologiques pratiques évoluent vite, mais un parcours académique structuré forge une profondeur durable, cultivant la rigueur, la perspective institutionnelle et un profond respect pour le mentorat universitaire.",
      degrees: [
        {
          image: "93d49.png",
          school: "Faculté des Sciences et Techniques",
          degree:
            "Master en Cybersécurité, Exploitation des Data Centers et Management des Systèmes de Communication",
        },
        {
          image: "93d49.png",
          school: "Faculté des Sciences et Techniques",
          degree: "Licence en Réseaux et Technologies des Télécommunications",
        },
      ],
    },
    recognition: {
      title: "Reconnaissance Internationale",
      subtitle: "Divulgation responsable · CVE découverts",
      description:
        "Vulnérabilités identifiées, vérifiées et signalées dans le cadre d'une divulgation coordonnée. Chaque entrée retrace une faille de l'analyse initiale jusqu'au correctif de l'éditeur, afin que les équipes de défense puissent vérifier, prioriser et corriger en toute confiance.",
      weakness: "Faille",
      published: "Publié le",
      nvdRecord: "Fiche NVD",
      cveOrg: "CVE.org",
      copyId: "Copier l'ID",
      copied: "Copié",
      severityLabel: {
        Medium: "Moyen",
        Reserved: "Réservé",
      },
      disclosures: {
        "CVE-2022-41258": {
          vendor: "SAP SE",
          classification: "Cross-site scripting (XSS)",
          published: "08 nov. 2022",
          summary:
            "Une validation insuffisante des entrées dans la console d'administration Web permet à un attaquant authentifié d'injecter un script via une requête courante, exposant ou altérant les données de l'application.",
          advisoryLabel: "Note de sécurité SAP",
        },
        "CVE-2022-41208": {
          vendor: "SAP SE",
          classification: "Cross-site scripting (XSS)",
          published: "08 nov. 2022",
          summary:
            "Un utilisateur authentifié peut altérer la session utilisateur courante en raison d'une validation insuffisante des entrées, entraînant une exposition ou modification limitée des données de l'application.",
          advisoryLabel: "Note de sécurité SAP",
        },
        "CVE-2022-41260": {
          vendor: "SAP SE",
          classification: "Cross-site scripting (XSS)",
          published: "08 nov. 2022",
          summary:
            "Les données contrôlées par l'utilisateur ne sont pas suffisamment encodées, permettant à un attaquant non authentifié d'injecter un script Web via une requête GET dans l'interface d'administration.",
          advisoryLabel: "Note de sécurité SAP",
        },
        "CVE-2023-40777": {
          vendor: "Sous embargo",
          summary:
            "Identifiant CVE réservé en amont d'une divulgation coordonnée. Les détails techniques et avis de sécurité seront publiés à l'issue du délai de remédiation de l'éditeur.",
        },
        "CVE-2023-40778": {
          vendor: "Sous embargo",
          summary:
            "Identifiant CVE réservé en amont d'une divulgation coordonnée. Les détails techniques et avis de sécurité seront publiés à l'issue du délai de remédiation de l'éditeur.",
        },
      },
    },
    tools: {
      title: "Outils & Expertise",
      subtitle:
        "Des outils conçus sur mesure pour les tests d'intrusion, la collecte de renseignement et la recherche pratique en cybersécurité.",
      motionPreview: "Aperçu animé",
      motionPreviewAria: (title: string) => `Aperçu animé de ${title}`,
      exitPreviewAria: "Quitter l'aperçu plein écran",
      readStory: "Lire l'histoire du projet",
      readStoryAria: (title: string) => `Lire l'histoire du projet ${title}`,
      gitlabAria: (title: string) => `Ouvrir ${title} sur GitLab`,
      gitlabPrefix: "Voir le projet sur ",
      feature: {
        eyebrow: "Guide de terrain · 18 min de lecture",
        titleLine1: "Un simulateur de contrôle de mission.",
        titleLine2: "Sauf que les données sont réelles.",
        description:
          "Un globe vivant. Vols, satellites, tempêtes, caméras publiques, radio, et les liens qui les unissent. Découvrez Neverest de plus près et les signaux cachés à la vue de tous.",
        cta: "Explorer le récit",
        visualAria: "Lire le récit consacré à Neverest",
        heroAlt: "Globe Neverest animé avec des couches de signaux en direct",
        flightAlt: "Avions et navires se déplaçant autour du globe",
        weatherAlt: "Systèmes météorologiques animés autour du globe",
        stamp: "NEVEREST / NOTES DE TERRAIN 01",
      },
    },
    comingSoon: {
      title: "Bientôt Disponible",
      subtitle: "L'évolution technologique ne s'arrête jamais, le travail non plus",
    },
    research: {
      eyebrow: "Au-delà des outils",
      title: "Une recherche à impact au-delà du laboratoire.",
      description:
        "La recherche en sécurité est surtout utile lorsqu'elle offre une voie claire pour agir. J'analyse les vulnérabilités, je documente l'essentiel et je transforme chaque découverte en amélioration concrète.",
      cta: "Explorer la recherche",
    },
    contact: {
      eyebrow: "06 / Une conversation commence ici",
      title: "Une question qui mérite d'être explorée ?",
      lede: "Pour des échanges réfléchis autour de la sécurité, de la recherche et des systèmes sur lesquels les gens s'appuient.",
      cta: "Engager la conversation",
      channels: {
        linkedin: "LinkedIn",
        email: "E-mail",
        phone: "Téléphone",
        gov: "Gouvernement Marocain",
      },
      bottom: "Hamza Lotfi · Créateur indépendant",
      motto: "Sécurité. Systèmes. Recherche.",
      backToTop: "Haut de page ↑",
    },
    dialog: {
      closeAria: "Fermer le formulaire de contact",
      eyebrow: "Engager la conversation",
      title: "Une question qui mérite d'être explorée ?",
      sideNote: "Écrivez-moi directement. Chaque message est lu par un humain.",
      govLabel: "Gouvernement Marocain",
      successEyebrow: "Message prêt",
      successTitle: "Merci.",
      successBody: "Votre client e-mail devrait s'ouvrir avec votre message prêt à être envoyé.",
      successBack: "Retour au site",
      nameLabel: "Votre nom",
      emailLabel: "E-mail",
      messageLabel: "Message",
      messagePlaceholder: "Quelques lignes sur ce que vous avez en tête.",
      submit: "Envoyer le message",
      footnote: "Directement dans ma boîte de réception. Sans newsletter ni liste.",
      mailSubject: (name: string) => `Message depuis le site de ${name}`,
      mailBody: (name: string, email: string, message: string) =>
        `Nom : ${name}\nE-mail : ${email}\n\n${message}`,
    },
  },
} as const;
