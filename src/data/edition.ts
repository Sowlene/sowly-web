export const edition = {
  name: "Noël 2026",
  closingDate: "14 décembre 2026",
  closingTime: "9 h, heure suisse (CET, UTC+1)",
  capacity: 20,
  formUrl: "https://tally.so/r/9NQg5V",
  languages: ["Français", "Anglais", "Espagnol", "Italien", "Japonais"],
};

export type RegistrationStatus = "upcoming" | "open" | "full" | "closed";

// Modifier cet état pour qu’il corresponde au formulaire Tally.
export const registrationStatus: RegistrationStatus = "full";

const closingDeadline = `${edition.closingDate} à ${edition.closingTime}`;

export const registrationMessages = {
  upcoming: {
    label: "Inscriptions bientôt ouvertes",
    title: "Le courrier ouvrira bientôt.",
    description: "Les informations d’ouverture seront annoncées ici.",
    button: "Découvrir les parcours",
  },
  open: {
    label: "Inscriptions ouvertes",
    title: "Votre courrier peut commencer ici.",
    description: "Choisissez votre parcours et complétez le formulaire Tally pour participer à cette édition.",
    button: "Participer via Tally",
  },
  full: {
    label: "Capacité atteinte",
    title: "Les inscriptions à SOWLY Noël 2026 sont complètes.",
    description: "Les 20 places ont trouvé leur destinataire ! Les inscriptions sont closes pour cette édition et aucune liste d’attente ne sera ouverte. Merci d’avoir été au rendez-vous ! J’y aurais jamais cru !",
    button: "Revoir les parcours",
  },
  closed: {
    label: "Inscriptions terminées",
    title: "Cette édition a refermé son courrier.",
    description: "Les inscriptions de Noël 2026 sont clôturées. Merci pour votre intérêt envers cette première édition de SOWLY.",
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
    description: "Parmi les parcours Recevoir, Envoyer ou Échanger.",
  },
  {
    number: "02",
    title: "Envoyez votre inscription",
    description: "Le formulaire Tally est traité dans un délai de 72 heures maximum.",
  },
  {
    number: "03",
    title: "Prenez le temps d’écrire",
    description: "Pour les parcours Envoyer et Échanger, vous disposez de 21 jours calendaires après l’email d’instruction pour poster votre carte.",
  },
  {
    number: "04",
    title: "Laissez le courrier voyager",
    description: "SOWLY prépare chaque carte avec soin et l’envoie depuis la Suisse. Les délais postaux varient et aucune date de livraison ne peut être garantie.",
  },
];

export const faqs = [
  {
    question: "Je n’ai pas reçu le ou les e-mails de SOWLY. Que faire ?",
    answer: "Un ou deux e-mails de SOWLY devaient vous parvenir le 14 décembre 2026, selon votre parcours. Si vous ne les avez pas reçus, pensez à vérifier votre dossier de courriers indésirables (spams).",
  },
  {
    question: "L’adresse d’envoi peut-elle changer ?",
    answer: "Pour les personnes qui ont choisi d’envoyer une carte à Sow_lene via SOWLY ou de participer à un échange, l’adresse postale est communiquée par e-mail. Le contrat de boîte postale étant établi pour trois mois, l’adresse pourra changer lors d’une prochaine édition, s’il y en a une. Pensez à toujours suivre les informations indiquées dans le mail de l’édition concernée.",
  },
  {
    question: "Qui peut participer ?",
    answer: "La participation est gratuite et ouverte aux personnes âgées de 18 ans ou plus, partout dans le monde. Une seule participation est acceptée par personne pour cette édition.",
  },
  {
    question: "Jusqu’à quand puis-je m’inscrire ?",
    answer: `Les inscriptions ferment le ${closingDeadline}, ou plus tôt dès que les ${edition.capacity} places sont attribuées.`,
  },
  {
    question: "Comment sont attribuées les places ?",
    answer: `Les ${edition.capacity} places sont attribuées aux premières inscriptions complètes et conformes reçues via Tally, dans l’ordre d’arrivée.`,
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
    answer: "Les cartes sont envoyées depuis la Suisse. Les délais dépendent des services postaux et du pays de destination. Aucune date de livraison ne peut être garantie.",
  },
];
