import type { Dictionary } from "./en";

// Spanish, "tú", neutral wording for Spain and Latin America.
export const es: Dictionary = {
  meta: {
    home: {
      title: "Masaje en Tam Coc, head spa y uñas | Tran Hang Spa",
      description:
        "Masajes, head spa y uñas en Tam Coc, Ninh Binh. 4,9 estrellas en más de 2.900 reseñas de Google. Precios claros, 10 % menos por WhatsApp. 8:00–23:30.",
    },
    services: {
      title: "Masaje en Tam Coc: todos los precios | Tran Hang Spa",
      description:
        "Todos los precios en dongs: masaje corporal, de pies, tailandés, con piedras calientes o hierbas, head spa, faciales, uñas, pestañas y cera en Tam Coc.",
    },
    privacy: {
      title: "Privacidad y cookies | Tran Hang Spa Tam Coc",
      description: "Qué datos recoge Tran Hang Spa en este sitio web, para qué y cómo pedir que se eliminen.",
    },
  },

  common: {
    book: "Reservar",
    whatsapp: "WhatsApp",
    zalo: "Zalo",
    directions: "Cómo ir",
    close: "Cerrar",
    openNow: "Abierto ahora, hasta las {close}",
    closedNow: "Cerrado ahora, abre a las {open}",
    openDaily: "Abierto todos los días {open}–{close}",
    skipToContent: "Ir al contenido",
    whatsappGreeting: "¡Hola! Me gustaría reservar con el 10 % de descuento por WhatsApp.",
  },

  nav: {
    prices: "Precios",
    reviews: "Reseñas",
    findUs: "Dónde estamos",
    language: "Idioma",
    menu: "Menú",
  },

  hero: {
    title: "¿Piernas cansadas? Date un masaje en Tam Coc",
    subtitle: "Masajes, head spa y uñas, con té gratis y camillas térmicas. Fuerte o suave, dinos cómo te gusta.",
    ratingLink: "{rating} en Google, {count} reseñas",
    book: "Reservar hora",
    seePrices: "Ver precios",
    walkIn: "También puedes venir sin reservar, cualquier día.",
    imageAlt: "Baño de pies con hierbas antes de un masaje en Tran Hang Spa",
  },

  offer: {
    title: "10 % de descuento en todo",
    body: "Escríbenos por WhatsApp antes de venir, o ven en grupo de 3 o más. Un solo descuento por reserva.",
  },

  popular: {
    title: "Tratamientos populares",
    subtitle: "Toca los minutos para reservar. Precios por persona, en dongs vietnamitas.",
    all: "Ver los {count} tratamientos y precios",
  },

  reviews: {
    title: "Lo que dicen en Google",
    subtitle: "{rating} de 5 con {count} reseñas. Son capturas de pantalla de nuestra página de Google Maps.",
    readAll: "Leer todas las reseñas en Google",
    write: "¿Ya nos visitaste? Deja una reseña",
    screenshotAlt: "Reseña en Google de {name}, 5 estrellas: {text}",
    prev: "Reseñas anteriores",
    next: "Más reseñas",
  },

  visit: {
    title: "Así será tu visita",
    steps: [
      { title: "Primero, un té", body: "Siéntate, toma un té gratis y elige algo de la lista de precios. Sin prisas." },
      { title: "Dinos cómo te gusta", body: "Fuerte o suave, y si tienes alguna molestia o lesión que debamos conocer." },
      { title: "Relájate", body: "Las camillas son térmicas. Al terminar te espera otro té." },
    ],
  },

  gallery: {
    title: "El spa por dentro",
    items: {
      storefront: "La fachada de Tran Hang Spa, fácil de reconocer por sus paredes amarillas",
      lounge: "Clientes eligiendo un tratamiento mientras toman té",
      footMassage: "Sillones para el masaje de pies bajo el letrero de Tran Hang Spa",
      nailsMint: "Uñas de gel verde menta con detalles dorados",
      nailsFrench: "Uñas francesas con flores rojas",
    },
  },

  findUs: {
    title: "Dónde estamos",
    intro: "Estamos en el pueblo de Van Lam, a un corto paseo del embarcadero de Tam Coc. Busca las paredes de color amarillo vivo.",
    address: "Dirección",
    hours: "Horario",
    phone: "Teléfono y WhatsApp",
    mapTitle: "Mapa con la ubicación de Tran Hang Spa en Tam Coc",
    openMaps: "Abrir en Google Maps",
  },

  faq: {
    title: "Antes de venir",
    items: [
      { q: "¿Tengo que reservar?", a: "No, puedes venir sin cita cualquier día entre las 8:00 y las 23:30. Reserva antes si quieres una hora fija." },
      { q: "¿Cómo consigo el 10 % de descuento?", a: "Escríbenos por WhatsApp antes de venir, o ven en grupo de 3 o más. Se aplica a todos los servicios, también a combos y uñas. Un solo descuento del 10 % por reserva." },
      { q: "¿Podemos ir en pareja o en grupo?", a: "Sí. Podemos atender hasta 30 personas a la vez. Al reservar, indica cuántas personas vienen." },
      { q: "¿Puedo elegir la intensidad del masaje?", a: "Sí. Pídelo fuerte, medio o suave, y si quieres cambiar, dilo en cualquier momento." },
      { q: "Tengo una lesión o estoy embarazada. ¿Puedo ir?", a: "Cuéntanoslo antes de reservar para que podamos decirte si el tratamiento es adecuado. Si tienes dudas, consulta primero con tu médico." },
    ],
  },

  booking: {
    title: "Reserva tu visita",
    offerNote: "Reserva por WhatsApp: 10 % menos en todo",
    treatment: "Tratamiento",
    helpMeChoose: "Aún no lo sé, necesito ayuda",
    duration: "¿Cuánto tiempo?",
    day: "Día",
    today: "Hoy",
    tomorrow: "Mañana",
    otherDay: "Otro día",
    time: "Hora",
    timeHint: "Hora local de Tam Coc",
    noSlots: "Ya no quedan horas para hoy. Elige otro día.",
    guests: "Personas",
    fewerGuests: "Una persona menos",
    moreGuests: "Una persona más",
    name: "Tu nombre",
    contact: "Número de teléfono o email",
    contactHint: "Con el prefijo del país, por ejemplo +34 612 345 678",
    notes: "¿Algo que debamos saber? (opcional)",
    notesPlaceholder: "Lesiones, un tratamiento distinto para cada persona…",
    total: "Precio total",
    discountLine: "{percent} % de descuento incluido",
    priceFrom: "El precio depende de lo que elijas",
    fromPrice: "desde {price}",
    close: "Cerrar",
    payAtSpa: "No pagas nada ahora. Pagas en el spa.",
    submitWhatsapp: "Seguir en WhatsApp",
    noWhatsapp: "No uso WhatsApp",
    useWhatsapp: "Mejor reservar por WhatsApp",
    submitRequest: "Enviar solicitud",
    sending: "Enviando…",
    privacyNote: "Solo usamos tus datos para organizar esta visita.",
    privacyLink: "Privacidad",
    errors: {
      name: "Escribe tu nombre",
      contact: "Escribe un número de teléfono o un email para que podamos responderte",
      time: "Elige una hora",
      date: "Elige un día",
      server: "No pudimos enviar tu solicitud. Inténtalo de nuevo o escríbenos por WhatsApp.",
      rateLimited: "Demasiadas solicitudes. Espera unos minutos o escríbenos por WhatsApp.",
    },
    doneWhatsapp: {
      title: "Ahora pulsa enviar en WhatsApp",
      body: "Tu mensaje está listo. Tu hora queda reservada cuando te respondamos para confirmarla.",
      openAgain: "Abrir WhatsApp otra vez",
    },
    doneRequest: {
      title: "Solicitud enviada",
      body: "Te contactaremos en {contact} para confirmar la hora.",
    },
    codeLabel: "Código de reserva",
    message: {
      intro: "¡Hola, Tran Hang Spa! Me gustaría reservar:",
      treatment: "Tratamiento",
      when: "Fecha y hora",
      guests: "Personas",
      name: "Nombre",
      notes: "Notas",
      total: "Precio en la web",
      offerOnly: "{percent} % de descuento en el tratamiento que elija",
      code: "Código",
      undecided: "Necesito ayuda para elegir",
    },
  },

  servicesPage: {
    title: "Precios",
    subtitle: "Por persona, en dongs vietnamitas. Toca una duración o un precio para reservar.",
    categories: "Categorías",
    popular: "Muy pedido",
    signature: "Nuestra especialidad",
    offerTag: "10 % menos por WhatsApp",
    printedMenu: "Ver la carta impresa (12 páginas)",
    printedMenuPage: "Carta impresa, página {n} de 12",
    prevPage: "Página anterior",
    nextPage: "Página siguiente",
  },

  consent: {
    title: "Uso de cookies",
    body: "Si nos das permiso, usamos cookies de Google para saber qué anuncios y páginas ayudan a encontrarnos. Si dices que no, el sitio funciona igual.",
    accept: "Aceptar",
    decline: "Rechazar",
    settings: "Elegir",
    save: "Guardar selección",
    necessary: "Necesarias",
    necessaryBody: "Recuerdan tu idioma y esta elección. Siempre activas.",
    analytics: "Estadísticas",
    analyticsBody: "Google Analytics: qué páginas se visitan.",
    ads: "Publicidad",
    adsBody: "Google Ads: si una visita llegó desde uno de nuestros anuncios.",
    privacyLink: "Más información",
    reopen: "Configurar cookies",
  },

  footer: {
    contact: "Contacto",
    follow: "Síguenos",
    info: "Información",
    privacy: "Privacidad y cookies",
  },

  privacy: {
    title: "Privacidad y cookies",
    updated: "Actualizado: {date}",
    sections: [
      { title: "Quiénes somos", body: ["Tran Hang Spa, Doi 2, Van Lam, Tam Coc, Nam Hoa Lu, Ninh Binh, Vietnam. Si tienes preguntas sobre tus datos: {email} o WhatsApp {phone}."] },
      { title: "Cuando reservas", body: ["Guardamos lo que escribes en el formulario de reserva: tu nombre, los datos de contacto que nos das, el tratamiento, la fecha, la hora, el número de personas y las notas. Lo usamos únicamente para organizar tu visita.", "Si mencionas una lesión o un problema de salud en las notas, lo usamos únicamente para que quien te atienda lo tenga en cuenta. Comparte solo lo necesario.", "Solo el equipo del spa puede ver las reservas. Las eliminamos automáticamente después de 12 meses."] },
      { title: "WhatsApp y Google Maps", body: ["Cuando tocas WhatsApp o Cómo ir, sales de este sitio web y se aplican las condiciones de privacidad de WhatsApp o de Google.", "El mapa de nuestra página de inicio se carga desde Google. Google recibe tu dirección IP y puede instalar sus propias cookies, elijas lo que elijas en la configuración de cookies."] },
      { title: "Estadísticas sin cookies", body: ["Contamos los toques en botones como WhatsApp, Llamar y Cómo ir, junto con la página y el sitio web o la campaña publicitaria de donde viene la visita. Esto no incluye tu nombre ni tu dirección IP."] },
      { title: "Cookies", body: ["Necesarias: tu elección sobre las cookies (thspa_consent, 6 meses) y tu idioma (NEXT_LOCALE, 1 año).", "Estadísticas y publicidad: cookies de Google Analytics y Google Ads, solo si las aceptas. Si aceptas las cookies publicitarias, también guardamos con tu reserva el identificador de clic de Google y podemos indicar a Google que ese clic terminó en una reserva, para saber qué anuncio funcionó. Nunca enviamos a Google tu nombre ni tus datos de contacto.", "Antes de que elijas, o si dices que no, Google solo recibe señales limitadas sin cookies. Puedes cambiar tu elección en cualquier momento en “Configurar cookies”, al final de cada página."] },
      { title: "Tus derechos", body: ["Puedes pedirnos en cualquier momento que te mostremos, corrijamos o eliminemos tus datos. Envíanos tu nombre o tu código de reserva y nos ocuparemos de ello."] },
    ],
  },

  error: {
    title: "Algo salió mal",
    body: "Inténtalo de nuevo. También puedes escribirnos por WhatsApp.",
    retry: "Reintentar",
  },

  notFound: {
    title: "Esta página no existe",
    body: "Puede que el enlace sea antiguo. Nuestros precios y datos de contacto están a un toque.",
    home: "Ir a la página de inicio",
  },
};
