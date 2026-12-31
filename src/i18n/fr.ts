import type { Dictionary } from "./en";

// French. Narrow no-break spaces (U+202F) before : ; ? ! and inside « », no-break space (U+00A0) before %.
export const fr: Dictionary = {
  meta: {
    home: {
      title: "Massage à Tam Coc, head spa et ongles | Tran Hang Spa",
      description:
        "Massage, head spa et ongles à Tam Coc, Ninh Binh. 4,9 étoiles, plus de 2 900 avis Google. Prix clairs, -10 % via WhatsApp. Ouvert 8:00–23:30.",
    },
    services: {
      title: "Massage à Tam Coc : tous les prix | Tran Hang Spa",
      description:
        "Tous les prix en dongs : massage du corps, des pieds, thaï, pierres chaudes, aux herbes, head spa, soin du visage, ongles, cils et épilation à Tam Coc.",
    },
    privacy: {
      title: "Confidentialité et cookies | Tran Hang Spa Tam Coc",
      description: "Quelles informations le Tran Hang Spa recueille sur ce site, pourquoi, et comment les faire supprimer.",
    },
  },

  common: {
    book: "Réserver",
    whatsapp: "WhatsApp",
    zalo: "Zalo",
    directions: "Itinéraire",
    close: "Fermer",
    openNow: "Ouvert, jusqu’à {close}",
    closedNow: "Fermé, ouvre à {open}",
    openDaily: "Ouvert tous les jours {open}–{close}",
    skipToContent: "Aller au contenu",
    whatsappGreeting: "Bonjour ! Je voudrais réserver avec l’offre WhatsApp de 10 %.",
  },

  nav: {
    prices: "Prix",
    reviews: "Avis",
    findUs: "Nous trouver",
    language: "Langue",
    menu: "Menu",
  },

  hero: {
    title: "Jambes fatiguées ? Offrez-vous un massage à Tam Coc",
    subtitle: "Massage, head spa et ongles, avec thé offert et tables chauffantes. Appuyé ou doux, dites-nous ce que vous aimez.",
    ratingLink: "{rating} sur Google, {count} avis",
    book: "Réserver",
    seePrices: "Voir les prix",
    walkIn: "Vous pouvez aussi venir sans réserver, tous les jours.",
    imageAlt: "Bain de pieds aux herbes avant un massage au Tran Hang Spa",
  },

  offer: {
    title: "-10 % sur tout",
    body: "Écrivez-nous sur WhatsApp avant de venir, ou venez à 3 ou plus. Une seule offre par réservation.",
  },

  popular: {
    title: "Soins populaires",
    subtitle: "Touchez les minutes pour réserver. Prix par personne, en dongs vietnamiens.",
    all: "Voir les {count} soins et leurs prix",
  },

  reviews: {
    title: "Ce que nos clients disent sur Google",
    subtitle: "{rating} sur 5 pour {count} avis. Ce sont des captures d’écran de notre page Google Maps.",
    readAll: "Lire tous les avis sur Google",
    write: "Vous connaissez déjà le spa ? Laissez un avis",
    screenshotAlt: "Avis Google, {name}, 5 étoiles : {text}",
    prev: "Avis précédents",
    next: "Plus d’avis",
  },

  visit: {
    title: "Comment ça se passe",
    steps: [
      { title: "D’abord, un thé", body: "Asseyez-vous, prenez un thé offert et choisissez votre soin sur la carte. Rien ne presse." },
      { title: "Dites-nous ce que vous aimez", body: "Appuyé ou doux, et si vous avez des douleurs ou une blessure à signaler." },
      { title: "Détendez-vous", body: "Les tables sont chauffantes. Un autre thé vous attend après le soin." },
    ],
  },

  gallery: {
    title: "Le spa en images",
    items: {
      storefront: "La façade du Tran Hang Spa, reconnaissable à ses murs jaunes",
      lounge: "Des clients choisissent leur soin autour d’un thé",
      footMassage: "Les fauteuils de massage des pieds sous l’enseigne du Tran Hang Spa",
      nailsMint: "Ongles vert menthe avec détails dorés",
      nailsFrench: "French manucure avec des fleurs rouges",
    },
  },

  findUs: {
    title: "Nous trouver",
    intro: "Nous sommes dans le village de Van Lam, à quelques minutes à pied de l’embarcadère de Tam Coc. Repérez les murs jaune vif.",
    address: "Adresse",
    hours: "Horaires",
    phone: "Téléphone et WhatsApp",
    mapTitle: "Carte indiquant le Tran Hang Spa à Tam Coc",
    openMaps: "Ouvrir dans Google Maps",
  },

  faq: {
    title: "Bon à savoir",
    items: [
      { q: "Faut-il réserver ?", a: "Non, vous pouvez venir sans rendez-vous tous les jours entre 8:00 et 23:30. Réservez si vous voulez une heure précise." },
      { q: "Comment obtenir les 10 % de réduction ?", a: "Écrivez-nous sur WhatsApp avant de venir, ou venez à 3 ou plus. L’offre concerne tous les soins, combos et ongles compris. Une seule réduction de 10 % par réservation." },
      { q: "Peut-on venir en couple ou en groupe ?", a: "Oui. Nous pouvons accueillir jusqu’à 30 personnes en même temps. Dites-nous combien vous serez en réservant." },
      { q: "Puis-je choisir la pression du massage ?", a: "Oui. Demandez un massage appuyé, moyen ou doux, et n’hésitez pas à le dire à tout moment si vous voulez changer." },
      { q: "J’ai une blessure ou je suis enceinte. Puis-je venir ?", a: "Prévenez-nous avant de réserver pour que nous vous disions si le soin vous convient. En cas de doute, demandez d’abord à votre médecin." },
    ],
  },

  booking: {
    title: "Réserver votre visite",
    offerNote: "Réservez sur WhatsApp : -10 % sur tout",
    treatment: "Soin",
    helpMeChoose: "Je ne sais pas encore, conseillez-moi",
    duration: "Quelle durée ?",
    day: "Jour",
    today: "Aujourd’hui",
    tomorrow: "Demain",
    otherDay: "Un autre jour",
    time: "Heure",
    timeHint: "Heure locale de Tam Coc",
    noSlots: "Plus d’horaire disponible aujourd’hui. Choisissez un autre jour.",
    guests: "Personnes",
    fewerGuests: "Une personne de moins",
    moreGuests: "Une personne de plus",
    name: "Votre nom",
    contact: "Numéro de téléphone ou e-mail",
    contactHint: "Avec l’indicatif du pays, par exemple +33 6 39 98 01 23",
    notes: "Quelque chose à nous signaler ? (facultatif)",
    notesPlaceholder: "Blessures, soins différents selon les personnes…",
    total: "Total",
    discountLine: "Réduction de {percent} % incluse",
    priceFrom: "Le prix dépend de ce que vous choisissez",
    fromPrice: "à partir de {price}",
    close: "Fermer",
    payAtSpa: "Rien à payer maintenant. Vous réglez au spa.",
    submitWhatsapp: "Continuer sur WhatsApp",
    noWhatsapp: "Je n’utilise pas WhatsApp",
    useWhatsapp: "Réserver plutôt sur WhatsApp",
    submitRequest: "Envoyer la demande",
    sending: "Envoi en cours…",
    privacyNote: "Vos informations servent uniquement à organiser cette visite.",
    privacyLink: "Confidentialité",
    errors: {
      name: "Indiquez votre nom",
      contact: "Indiquez un numéro de téléphone ou un e-mail pour que nous puissions vous répondre",
      time: "Choisissez une heure",
      date: "Choisissez un jour",
      server: "Votre demande n’a pas pu être envoyée. Réessayez ou écrivez-nous sur WhatsApp.",
      rateLimited: "Trop de demandes. Patientez quelques minutes ou écrivez-nous sur WhatsApp.",
    },
    doneWhatsapp: {
      title: "Appuyez maintenant sur Envoyer dans WhatsApp",
      body: "Votre message est prêt. Votre créneau est réservé dès que nous vous répondons pour confirmer.",
      openAgain: "Rouvrir WhatsApp",
    },
    doneRequest: {
      title: "Demande envoyée",
      body: "Nous vous contacterons ({contact}) pour confirmer l’heure.",
    },
    codeLabel: "Code de réservation",
    message: {
      intro: "Bonjour Tran Hang Spa ! Je voudrais réserver :",
      treatment: "Soin",
      when: "Date et heure",
      guests: "Personnes",
      name: "Nom",
      notes: "Remarques",
      total: "Prix sur le site",
      offerOnly: "{percent} % de réduction sur le soin choisi",
      code: "Code",
      undecided: "Aidez-moi à choisir, s’il vous plaît",
    },
  },

  servicesPage: {
    title: "Prix",
    subtitle: "Par personne, en dongs vietnamiens. Touchez une durée ou un prix pour réserver.",
    categories: "Catégories",
    popular: "Très demandé",
    signature: "Notre spécialité",
    offerTag: "-10 % via WhatsApp",
    printedMenu: "Voir la carte imprimée (12 pages)",
    printedMenuPage: "Carte imprimée, page {n} sur 12",
    prevPage: "Page précédente",
    nextPage: "Page suivante",
  },

  consent: {
    title: "Cookies",
    body: "Avec votre accord, nous utilisons des cookies Google pour savoir quelles annonces et quelles pages aident nos clients à nous trouver. Si vous refusez, le site fonctionne de la même façon.",
    accept: "Accepter",
    decline: "Refuser",
    settings: "Choisir",
    save: "Enregistrer mon choix",
    necessary: "Nécessaires",
    necessaryBody: "Pour retenir votre langue et ce choix. Toujours actifs.",
    analytics: "Statistiques",
    analyticsBody: "Google Analytics : quelles pages sont consultées.",
    ads: "Publicité",
    adsBody: "Google Ads : si une visite vient de l’une de nos annonces.",
    privacyLink: "En savoir plus",
    reopen: "Paramètres des cookies",
  },

  footer: {
    contact: "Nous contacter",
    follow: "Nous suivre",
    info: "Informations",
    privacy: "Confidentialité et cookies",
  },

  privacy: {
    title: "Confidentialité et cookies",
    updated: "Mise à jour : {date}",
    sections: [
      { title: "Qui sommes-nous ?", body: ["Tran Hang Spa, Doi 2, Van Lam, Tam Coc, Nam Hoa Lu, Ninh Binh, Vietnam. Pour toute question sur vos données : {email} ou WhatsApp {phone}."] },
      { title: "Quand vous réservez", body: ["Nous enregistrons ce que vous saisissez dans le formulaire de réservation : votre nom, les coordonnées que vous donnez, le soin, la date, l’heure, le nombre de personnes et vos remarques. Nous les utilisons uniquement pour organiser votre visite.", "Si vous mentionnez une blessure ou un problème de santé dans les remarques, nous utilisons cette information uniquement pour que la personne qui s’occupe de vous y fasse attention. N’indiquez que ce qui est nécessaire.", "Seule l’équipe du spa peut voir les réservations. Nous les supprimons automatiquement au bout de 12 mois."] },
      { title: "WhatsApp et Google Maps", body: ["Quand vous touchez WhatsApp ou Itinéraire, vous quittez ce site et les règles de confidentialité de WhatsApp ou de Google s’appliquent.", "La carte de notre page d’accueil est chargée depuis Google. Google reçoit votre adresse IP et peut déposer ses propres cookies, quel que soit votre choix dans les paramètres des cookies."] },
      { title: "Statistiques sans cookies", body: ["Nous comptons les clics sur des boutons comme WhatsApp, Appeler et Itinéraire, avec la page concernée et le site ou la campagne publicitaire d’où vient la visite. Ces données ne comprennent ni votre nom ni votre adresse IP."] },
      { title: "Cookies", body: ["Nécessaires : votre choix concernant les cookies (thspa_consent, 6 mois) et votre langue (NEXT_LOCALE, 1 an).", "Statistiques et publicité : cookies Google Analytics et Google Ads, seulement si vous les acceptez. Si vous acceptez les cookies publicitaires, nous enregistrons aussi l’identifiant de clic Google avec votre réservation et pouvons indiquer à Google que ce clic a mené à une réservation, pour savoir quelle annonce a fonctionné. Nous n’envoyons jamais votre nom ni vos coordonnées à Google.", "Avant votre choix, ou si vous refusez, Google ne reçoit que des signaux limités, sans cookies. Vous pouvez changer d’avis à tout moment dans « Paramètres des cookies », en bas de chaque page."] },
      { title: "Vos droits", body: ["Vous pouvez nous demander à tout moment de consulter, corriger ou supprimer vos données. Envoyez-nous votre nom ou votre code de réservation et nous nous en occupons."] },
    ],
  },

  error: {
    title: "Un problème est survenu",
    body: "Veuillez réessayer. Vous pouvez aussi nous écrire sur WhatsApp.",
    retry: "Réessayer",
  },

  notFound: {
    title: "Cette page n’existe pas",
    body: "Le lien est peut-être ancien. Nos prix et nos coordonnées sont à portée de main.",
    home: "Aller à l’accueil",
  },
};
