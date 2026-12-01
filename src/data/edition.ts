export const edition = {
  name: "Noël 2026",
  openingDate: "7 décembre 2026",
  duration: "7 jours maximum",
  capacity: 20,
  formUrl: "https://tally.so/r/9NQg5V",
  languages: ["Français", "Anglais", "Espagnol", "Italien", "Japonais"],
};

export type RegistrationStatus = "upcoming" | "open" | "full" | "closed";

// Modifier cet état avant chaque publication pour qu’il corresponde à Tally.
export const registrationStatus: RegistrationStatus = "upcoming";

export const registrationMessages = {
  upcoming: {
    label: "Ouverture prochaine",
    title: `Les inscriptions ouvrent le ${edition.openingDate}.`,
    description: "Le formulaire Tally sera accessible à partir de cette date. L’inscription dure au maximum sept jours et peut fermer plus tôt si les 20 places sont attribuées.",
    button: "Découvrir les parcours",
  },
  open: {
    label: "Inscriptions ouvertes",
    title: "Votre courrier peut commencer ici.",
    description: `Les inscriptions sont ouvertes pour l’édition Noël 2026. Elles ferment après sept jours au maximum ou plus tôt si les ${edition.capacity} places sont attribuées.`,
    button: "Participer via Tally",
  },
  full: {
    label: "Capacité atteinte",
    title: `Les ${edition.capacity} places sont attribuées.`,
    description: "Le formulaire est fermé. Les inscriptions complètes et conformes déjà reçues au-delà des 20 places forment une liste d’attente chronologique. Aucune nouvelle inscription n’est prise après la fermeture.",
    button: "Revoir les parcours",
  },
  closed: {
    label: "Inscriptions terminées",
    title: "Cette édition a refermé son courrier.",
    description: "Les inscriptions de Noël 2026 sont clôturées. Merci d’avoir pris part à cette première édition de SOWLY.",
    button: "Revoir les parcours",
  },
} satisfies Record<RegistrationStatus, { label: string; title: string; description: string; button: string }>;

export const pathways = [
  {
    letter: "A",
    title: "Recevoir",
    image: "parcours-a.jpg",
    imageAlt: "Boîte aux lettres bordeaux ouverte, avec une enveloppe cachetée à la cire.",
    summary: "Recevoir une carte unique, réalisée à la main par Sow_lene, à travers SOWLY.",
    detail: "Une adresse postale est nécessaire pour que votre carte puisse vous parvenir.",
    note: "Votre adresse reste confidentielle et n’est communiquée à aucun autre participant.",
  },
  {
    letter: "B",
    title: "Envoyer",
    image: "parcours-b.jpg",
    imageAlt: "Enveloppe illustrée à l’aquarelle, affranchie et en mouvement.",
    summary: "Envoyer une carte personnelle à SOWLY, à l’attention de Sow_lene.",
    detail: "L’adresse postale de la destinataire vous sera communiquée après validation de votre inscription.",
    note: "Votre adresse personnelle n’est pas nécessaire pour ce parcours.",
  },
  {
    letter: "C",
    title: "Échanger",
    image: "parcours-c.jpg",
    imageAlt: "Deux enveloppes cachetées reliées par des flèches, évoquant un échange postal.",
    summary: "Envoyer une carte à Sow_lene et recevoir une carte unique créée en retour.",
    detail: "Les deux courriers suivent leur propre chemin : l’envoi de SOWLY ne dépend pas de la réception préalable de votre carte.",
    note: "Une adresse postale est nécessaire pour recevoir votre carte en retour.",
  },
];

export const steps = [
  {
    number: "01",
    title: "Choisissez votre parcours",
    description: "Une participation par personne, parmi les parcours Recevoir, Envoyer ou Échanger.",
  },
  {
    number: "02",
    title: "Envoyez votre inscription",
    description: "Le formulaire Tally est traité dans un délai de 72 heures maximum. Les places suivent l’ordre de réception des inscriptions complètes et conformes.",
  },
  {
    number: "03",
    title: "Prenez le temps d’écrire",
    description: "Pour les parcours Envoyer et Échanger, vous disposez de 21 jours calendaires après l’email d’instruction pour poster votre carte.",
  },
  {
    number: "04",
    title: "Laissez le courrier voyager",
    description: "SOWLY prépare chaque carte avec soin. Les délais postaux varient et aucune date de livraison ne peut être garantie.",
  },
];

export const faqs = [
  {
    question: "Qui peut participer ?",
    answer: "La participation est gratuite et réservée aux personnes âgées de 18 ans ou plus. Une seule participation est acceptée par personne pour cette édition.",
  },
  {
    question: "Quand ouvrent les inscriptions ?",
    answer: `Les inscriptions ouvrent le ${edition.openingDate} pour une durée maximale de ${edition.duration}. Elles fermeront plus tôt si les ${edition.capacity} places sont attribuées.`,
  },
  {
    question: "Comment sont attribuées les places ?",
    answer: "Les places sont attribuées dans l’ordre de réception des inscriptions complètes et conformes. Une liste d’attente est ensuite organisée chronologiquement.",
  },
  {
    question: "Dans quelles langues puis-je écrire ?",
    answer: `Vous pouvez choisir parmi les langues suivantes : ${edition.languages.join(", ")}. La personnalisation reste légère : prénom, pays, langue et petit message.`,
  },
  {
    question: "Faut-il envoyer une carte de même valeur ?",
    answer: "Non. Aucune équivalence de valeur matérielle entre les cartes échangées n’est attendue. L’attention et le plaisir de correspondre sont au cœur du projet.",
  },
  {
    question: "Quand ma carte arrivera-t-elle ?",
    answer: "Les délais dépendent des services postaux et du pays de destination. Aucune date de livraison ne peut être garantie.",
  },
];
