import type { Locale } from "@/lib/types";

export interface Dictionary {
  meta: {
    siteTitle: string;
    siteDescription: string;
    homeTitle: string;
    homeDescription: string;
  };
  nav: {
    buy: string;
    rent: string;
    sell: string;
    services: string;
    about: string;
    contact: string;
    discoverMenu: string;
    privateDesk: string;
    openMenu: string;
    closeMenu: string;
    skipToContent: string;
  };
  home: {
    heroHeadline: string;
    heroLead: string;
    heroCtaPrimary: string;
    heroCtaSecondary: string;
    heroPlateCaption: string;
    searchPlaceholder: string;
    searchAllTypes: string;
    searchAllLocations: string;
    searchAction: string;
    featuredHeading: string;
    featuredLead: string;
    featuredViewAll: string;
    viewResidence: string;
    costaBravaHeading: string;
    costaBravaLead: string;
    costaBravaExplore: string;
    collectionsHeading: string;
    collectionsLead: string;
    collectionsUnit: string;
    rentalsHeading: string;
    rentalsLead: string;
    rentalsExplore: string;
    heritageHeading: string;
    heritageLead: string;
    heritageCta: string;
    servicesHeading: string;
    servicesLead: string;
    servicesCta: string;
    sellHeading: string;
    sellLead: string;
    sellCta: string;
    contactHeading: string;
    contactLead: string;
    contactCta: string;
  };
  specs: {
    bedrooms: string;
    bathrooms: string;
    built: string;
    plot: string;
    reference: string;
    year: string;
    location: string;
    statusSale: string;
    statusRent: string;
    statusSold: string;
    featuredLabel: string;
  };
  catalogue: {
    pageTitle: string;
    pageSubtitle: string;
    modeAll: string;
    modeSale: string;
    modeRent: string;
    modeSold: string;
    searchInputLabel: string;
    searchInputPlaceholder: string;
    locationLabel: string;
    allLocations: string;
    typeLabel: string;
    allTypes: string;
    maxPriceLabel: string;
    anyPrice: string;
    minBedsLabel: string;
    anyBeds: string;
    minBathsLabel: string;
    anyBaths: string;
    minBuiltLabel: string;
    anyArea: string;
    sortLabel: string;
    sortFeatured: string;
    sortPriceAsc: string;
    sortPriceDesc: string;
    sortAreaDesc: string;
    resetFilters: string;
    filtersButton: string;
    applyFilters: string;
    resultsCount: string;
    loadMore: string;
    emptyTitle: string;
    emptyBody: string;
    activeFiltersLabel: string;
  };
  detail: {
    backToCatalogue: string;
    overviewHeading: string;
    amenitiesHeading: string;
    locationHeading: string;
    locationNote: string;
    enquiryHeading: string;
    enquirySubtitle: string;
    relatedHeading: string;
    galleryLabel: string;
    viewAllPhotos: string;
    closeGallery: string;
    prevPhoto: string;
    nextPhoto: string;
    shareProperty: string;
  };
  rentals: {
    pageTitle: string;
    pageLead: string;
    filterAll: string;
    filterPool: string;
    filterSeaView: string;
    enquiryModelNote: string;
    faqHeading: string;
    faqs: Array<{ q: string; a: string }>;
  };
  services: {
    pageTitle: string;
    pageLead: string;
    requestService: string;
    categories: Array<{
      id: string;
      title: string;
      summary: string;
      items: string[];
    }>;
  };
  about: {
    pageTitle: string;
    pageLead: string;
    storyHeading: string;
    storyParagraphs: string[];
    milestones: Array<{ year: string; title: string; body: string }>;
    teamHeading: string;
    teamBody: string;
    languagesLabel: string;
    languagesList: string[];
    officeHeading: string;
    officeCaption: string;
  };
  sell: {
    pageTitle: string;
    pageLead: string;
    processHeading: string;
    steps: Array<{ num: string; title: string; items: string[] }>;
    privilegesHeading: string;
    privileges: Array<{ title: string; body: string }>;
    soldTrackHeading: string;
    soldTrackLead: string;
    valuationFormHeading: string;
    valuationFormLead: string;
  };
  contact: {
    pageTitle: string;
    pageLead: string;
    directHeading: string;
    hoursHeading: string;
    hoursRows: Array<{ days: string; time: string }>;
    languagesSpoken: string;
    pathwaysHeading: string;
    pathways: Array<{ id: string; label: string }>;
  };
  form: {
    pathwayLabel: string;
    nameLabel: string;
    emailLabel: string;
    phoneLabel: string;
    countryLabel: string;
    propertyTypeLabel: string;
    locationFieldLabel: string;
    messageLabel: string;
    messagePlaceholder: string;
    privacyPrefix: string;
    privacyLinkText: string;
    submitEnquiry: string;
    submitValuation: string;
    sending: string;
    validationName: string;
    validationEmail: string;
    validationMessage: string;
    validationPrivacy: string;
    validationErrorBanner: string;
    integrationTitle: string;
    integrationNotice: string;
    preparedSummaryLabel: string;
    directEmailAction: string;
    whatsappAction: string;
    resetAction: string;
  };
  footer: {
    tagline: string;
    navigationHeading: string;
    areasHeading: string;
    collectionsHeading: string;
    contactHeading: string;
    partnersHeading: string;
    privacyLabel: string;
    copyright: string;
  };
  destinations: Array<{
    key: string;
    name: string;
    subtitle: string;
    description: string;
    image: string;
    filterValue: string;
  }>;
  collections: Array<{
    key: string;
    title: string;
    subtitle: string;
    image: string;
  }>;
}

const ES: Dictionary = {
  meta: {
    siteTitle: "Residencial Mas Nou · Inmobiliaria en Platja d'Aro, Costa Brava",
    siteDescription:
      "Agencia inmobiliaria fundada en 1965 en Platja d'Aro. Villas exclusivas, masías históricas, parcelas y alquiler vacacional en la Costa Brava.",
    homeTitle: "Residencial Mas Nou · Propiedades Exclusivas en la Costa Brava desde 1965",
    homeDescription:
      "Colección privada de villas, masías y fincas en Urbanización Mas Nou, Platja d'Aro, S'Agaró y el Baix Empordà. Asesoramiento multilingüe y servicios integrales.",
  },
  nav: {
    buy: "Comprar",
    rent: "Alquiler vacacional",
    sell: "Vender",
    services: "Servicios",
    about: "Historia",
    contact: "Contacto",
    discoverMenu: "Colección",
    privateDesk: "Atención privada",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    skipToContent: "Saltar al contenido principal",
  },
  home: {
    heroHeadline: "Arquitectura mediterránea en su entorno más sereno.",
    heroLead:
      "Desde 1965 acompañamos a propietarios y compradores internacionales en Urbanización Mas Nou, Platja d'Aro y el corazón de la Costa Brava.",
    heroCtaPrimary: "Explorar propiedades",
    heroCtaSecondary: "Concertar visita privada",
    heroPlateCaption: "Villa Corintia · Urbanización Mas Nou, Platja d'Aro",
    searchPlaceholder: "Referencia o palabra clave",
    searchAllTypes: "Tipo de propiedad",
    searchAllLocations: "Todas las zonas",
    searchAction: "Buscar",
    featuredHeading: "Propiedades seleccionadas",
    featuredLead:
      "Residencias elegidas por su arquitectura, privacidad, vistas panorámicas y ubicación privilegiada entre el mar y Les Gavarres.",
    featuredViewAll: "Ver catálogo completo",
    viewResidence: "Ver propiedad",
    costaBravaHeading: "La Costa Brava",
    costaBravaLead:
      "Entre calas de roca dorada, pinares mediterráneos y campos de golf de primer nivel, seis enclaves definen nuestra cartera diaria.",
    costaBravaExplore: "Ver propiedades en esta zona",
    collectionsHeading: "Colecciones inmobiliarias",
    collectionsLead:
      "Explore nuestra cartera según el carácter arquitectónico y el uso de cada propiedad.",
    collectionsUnit: "propiedades",
    rentalsHeading: "Alquiler vacacional",
    rentalsLead:
      "Estancias privadas en villas con piscina y vistas al mar en la Urbanización Mas Nou y S'Agaró, con atención personalizada durante toda su visita.",
    rentalsExplore: "Ver villas de alquiler",
    heritageHeading: "Más de sesenta años en Mas Nou",
    heritageLead:
      "En 1965 Alfonso Tops fundó la Urbanización Mas Nou sobre 600 hectáreas frente al mar. Hoy, bajo la dirección de Herman Tops, gestionamos dos de cada tres transacciones en la urbanización.",
    heritageCta: "Conocer nuestra historia",
    servicesHeading: "Más allá de la compraventa",
    servicesLead:
      "Un servicio de conserjería privada, administración patrimonial, gestiones legales y cuidado integral de su vivienda durante todo el año.",
    servicesCta: "Explorar servicios privados",
    sellHeading: "Vender con criterio y discreción",
    sellLead:
      "Valoración profesional sin compromiso, fotografía arquitectónica, dron, difusión internacional y acompañamiento completo hasta notaría.",
    sellCta: "Solicitar valoración",
    contactHeading: "Hablemos en Urbanización Mas Nou, 108",
    contactLead:
      "Atendemos en español, catalán, inglés, francés, alemán, neerlandés, portugués, letón y ruso. Concierte una reunión confidencial en nuestro despacho o por videollamada.",
    contactCta: "Contactar con el equipo",
  },
  specs: {
    bedrooms: "Dormitorios",
    bathrooms: "Baños",
    built: "Sup. construida",
    plot: "Parcela",
    reference: "Referencia",
    year: "Año",
    location: "Ubicación",
    statusSale: "En venta",
    statusRent: "Alquiler vacacional",
    statusSold: "Vendida",
    featuredLabel: "Selección",
  },
  catalogue: {
    pageTitle: "Catálogo de propiedades",
    pageSubtitle: "Villas, masías, apartamentos, parcelas y propiedades históricas en la Costa Brava y Girona.",
    modeAll: "Todas",
    modeSale: "En venta",
    modeRent: "Alquiler vacacional",
    modeSold: "Vendidas",
    searchInputLabel: "Buscar",
    searchInputPlaceholder: "Nombre, localidad o referencia...",
    locationLabel: "Localidad o zona",
    allLocations: "Todas las localidades",
    typeLabel: "Tipo de inmueble",
    allTypes: "Todos los tipos",
    maxPriceLabel: "Presupuesto máximo",
    anyPrice: "Sin límite",
    minBedsLabel: "Dormitorios mín.",
    anyBeds: "Cualquiera",
    minBathsLabel: "Baños mín.",
    anyBaths: "Cualquiera",
    minBuiltLabel: "Superficie mín.",
    anyArea: "Cualquiera",
    sortLabel: "Ordenar por",
    sortFeatured: "Selección destacada",
    sortPriceAsc: "Precio: menor a mayor",
    sortPriceDesc: "Precio: mayor a menor",
    sortAreaDesc: "Mayor superficie",
    resetFilters: "Restablecer filtros",
    filtersButton: "Filtros",
    applyFilters: "Aplicar filtros",
    resultsCount: "propiedades encontradas",
    loadMore: "Cargar más propiedades",
    emptyTitle: "Ninguna propiedad coincide con estos criterios",
    emptyBody: "Amplíe el presupuesto, modifique la localidad o restablezca los filtros activos para explorar toda la cartera.",
    activeFiltersLabel: "Filtros activos",
  },
  detail: {
    backToCatalogue: "Volver al catálogo",
    overviewHeading: "Memoria arquitectónica",
    amenitiesHeading: "Equipamiento y entorno",
    locationHeading: "Entorno y ubicación",
    locationNote: "Ubicación aproximada dentro del área. Facilitamos la dirección exacta al concertar una visita privada.",
    enquiryHeading: "Solicitar dossier o visita privada",
    enquirySubtitle: "Nuestro equipo multilingüe le facilitará planos, información técnica y disponibilidad de visita.",
    relatedHeading: "Propiedades afines",
    galleryLabel: "Galería fotográfica",
    viewAllPhotos: "Abrir galería",
    closeGallery: "Cerrar galería",
    prevPhoto: "Fotografía anterior",
    nextPhoto: "Siguiente fotografía",
    shareProperty: "Consultar por WhatsApp",
  },
  rentals: {
    pageTitle: "Alquiler vacacional en la Costa Brava",
    pageLead:
      "Villas privadas cuidadosamente seleccionadas en la Urbanización Mas Nou y S'Agaró. Estancias gestionadas bajo solicitud personalizada con nuestro equipo local.",
    filterAll: "Todas las villas",
    filterPool: "Con piscina privada",
    filterSeaView: "Con vistas al mar",
    enquiryModelNote:
      "La disponibilidad y confirmación de fechas se gestionan de forma directa con nuestro equipo para garantizar la preparación óptima de cada villa.",
    faqHeading: "Preguntas frecuentes",
    faqs: [
      {
        q: "¿Qué tipo de propiedades ofrecen en alquiler en la Costa Brava?",
        a: "Ofrecemos villas de lujo con piscina privada, casas con vistas al mar y residencias familiares en Urbanización Mas Nou, Platja d'Aro y S'Agaró.",
      },
      {
        q: "¿Qué servicios adicionales pueden organizarse durante la estancia?",
        a: "Podemos coordinar chefs a domicilio, traslados al aeropuerto, alquiler de embarcaciones, masajes en la villa, limpieza y actividades deportivas.",
      },
      {
        q: "¿Se requiere depósito de seguridad?",
        a: "Sí, se solicita un depósito de seguridad para garantizar el buen estado de la vivienda durante la estancia, reembolsable íntegramente tras la revisión de salida.",
      },
    ],
  },
  services: {
    pageTitle: "Servicios inmobiliarios y estilo de vida",
    pageLead:
      "Acompañamos a propietarios y residentes internacionales en cada aspecto de su vida en la Costa Brava: mantenimiento, administración, fiscalidad, familia y ocio.",
    requestService: "Consultar este servicio",
    categories: [
      {
        id: "family",
        title: "Cuidamos de su familia",
        summary: "Asistencia cotidiana y organización familiar para que su estancia transcurra sin preocupaciones.",
        items: [
          "Transporte privado y traslados",
          "Admisión en colegios internacionales",
          "Eventos privados y celebraciones",
          "Cuidado de mascotas y personas mayores",
          "Lavandería, recogida y entrega a domicilio",
          "Mudanzas, recados y gestión de paquetería",
        ],
      },
      {
        id: "home",
        title: "Cuidamos de su hogar",
        summary: "Mantenimiento continuo, custodia de llaves, jardinería, piscinas y dirección integral de reformas.",
        items: [
          "Mantenimiento general y custodia de llaves",
          "Jardinería, paisajismo y mantenimiento de piscinas",
          "Gestión de alquileres y personal doméstico",
          "Decoración de interiores y seguridad",
          "Seguimiento de obra, arquitectura y topografía GML",
          "Limpieza y desbroce de parcelas y bosques",
        ],
      },
      {
        id: "admin",
        title: "Gestiones administrativas",
        summary: "Documentación técnica y trámites municipales gestionados con rigor y agilidad.",
        items: [
          "Certificados energéticos y cédulas de habitabilidad",
          "Certificados urbanísticos y referencia catastral",
          "Cálculo estimativo de plusvalía e IBI",
          "Cambio de titularidad de suministros y ayuntamiento",
          "Procedimientos de residencia y NIE",
          "Gestión de seguros de hogar y vehículo",
        ],
      },
      {
        id: "legal",
        title: "Gestión tributaria y legal",
        summary: "Coordinación jurídica, fiscal y notarial adaptada a propietarios nacionales y extranjeros.",
        items: [
          "Asistencia en notaría y servicios legales",
          "Declaración de impuestos de residentes y no residentes",
          "Unificación de pagos de facturas y gastos",
          "Apoyo en cuentas bancarias y pagos",
          "Traducción e interpretación multilingüe",
          "Selección de especialistas acreditados",
        ],
      },
      {
        id: "lifestyle",
        title: "Estilo de vida, salud y deporte",
        summary: "Acceso curado a la vida gastronómica, náutica, cultural y deportiva de la Costa Brava y el Pirineo.",
        items: [
          "Traslados a aeropuertos de Barcelona y Girona",
          "Alquiler de vehículos, embarcaciones y amarres",
          "Reservas en restaurantes, clubes de playa y spas",
          "Campos de golf, tenis, pádel y deportes náuticos",
          "Entrenador personal, masajes y salud a domicilio",
          "Rutas en bicicleta, Pirineo y eventos privados",
        ],
      },
    ],
  },
  about: {
    pageTitle: "Nuestra historia desde 1965",
    pageLead:
      "Pioneros en el desarrollo residencial de la Costa Brava. Más de seis décadas de arraigo, visión arquitectónica y confianza en Platja d'Aro.",
    storyHeading: "El origen de la Urbanización Mas Nou",
    storyParagraphs: [
      "En 1965, el empresario inmobiliario belga Alfonso Tops recorrió España y Portugal en busca de un enclave mediterráneo con clima templado, buena conexión por carretera con el norte de Europa y cercanía a tres aeropuertos internacionales: Barcelona-El Prat, Girona-Costa Brava y Perpignan-Rivesaltes.",
      "Cautivado por las laderas de Platja d'Aro, impulsó la creación de la Urbanización Mas Nou: 600 hectáreas y 30 kilómetros de calles rodeadas de pinares con vistas panorámicas desde Begur hasta Sant Feliu de Guíxols. Su visión incluyó la creación del campo de Golf Mas Nou, distinguido en 1992 como Premier European Golf Course.",
      "Hoy, su hijo Herman Tops dirige la firma tras más de 28 años de trayectoria en el mercado inmobiliario de alto standing. Residencial Mas Nou gestiona dos de cada tres transacciones en la urbanización y extiende su asesoramiento a masías, fincas rústicas, propiedades históricas y hoteles en toda Cataluña.",
    ],
    milestones: [
      {
        year: "1965",
        title: "Fundación en Platja d'Aro",
        body: "Alfonso Tops descubre la Costa Brava e inicia el proyecto pionero de la Urbanización Mas Nou.",
      },
      {
        year: "600 ha",
        title: "30 km de trazado entre pinares",
        body: "Consolidación de parcelas panorámicas orientadas al Mediterráneo y a Les Gavarres.",
      },
      {
        year: "1992",
        title: "Golf Mas Nou premiado en Europa",
        body: "Reconocido como Premier European Golf Course, atrayendo a residentes y deportistas internacionales.",
      },
      {
        year: "Hoy",
        title: "Segunda generación y cartera regional",
        body: "Herman Tops lidera un equipo multilingüe especializado en villas, masías, alquileres y gestión integral.",
      },
    ],
    teamHeading: "Un equipo internacional en su propio idioma",
    teamBody:
      "Somos un grupo internacional de profesionales multilingües comprometidos con el acompañamiento cercano a clientes nacionales y extranjeros que desean comprar, vender o establecerse en Cataluña.",
    languagesLabel: "Idiomas de atención",
    languagesList: [
      "Español",
      "Català",
      "English",
      "Français",
      "Deutsch",
      "Nederlands",
      "Português",
      "Latviešu",
      "Русский",
    ],
    officeHeading: "Nuestro despacho en Mas Nou, 108",
    officeCaption: "Urbanización Mas Nou 108, 17250 Platja d'Aro, Girona",
  },
  sell: {
    pageTitle: "Vender su propiedad con confianza",
    pageLead:
      "Conectamos su villa, masía o apartamento con compradores internacionales cualificados mediante una valoración rigurosa y presentación editorial.",
    processHeading: "Un proceso estructurado en cuatro fases",
    steps: [
      {
        num: "01",
        title: "Captación",
        items: [
          "Valoración de mercado rigurosa",
          "Optimización y puesta a punto de la vivienda",
          "Contrato transparente de comercialización",
        ],
      },
      {
        num: "02",
        title: "Comercialización",
        items: [
          "Fotografía profesional y tomas con dron",
          "Publicación en web, prensa y +50 portales",
          "Citas filtradas y feedback continuo al propietario",
        ],
      },
      {
        num: "03",
        title: "Formalización",
        items: [
          "Preparación de contrato de arras o reserva",
          "Coordinación documental y fiscal previa",
          "Firma de compraventa ante notario",
        ],
      },
      {
        num: "04",
        title: "Posventa",
        items: [
          "Cambio de titularidad de suministros",
          "Gestión administrativa posterior",
          "Asesoramiento en nueva vivienda o inversión",
        ],
      },
    ],
    privilegesHeading: "Presentación a la altura de su vivienda",
    privileges: [
      {
        title: "Fotografía arquitectónica",
        body: "Reportajes realizados por especialistas en residencias de alto standing.",
      },
      {
        title: "Vistas aéreas con dron",
        body: "Encuadres aéreos que muestran la relación de la parcela con el mar y el paisaje.",
      },
      {
        title: "Difusión internacional",
        body: "Exposición en más de 50 portales internacionales, newsletter privada y revistas.",
      },
      {
        title: "Home staging",
        body: "Preparación estética de espacios interiores y terrazas para realzar su luz y proporción.",
      },
      {
        title: "Posicionamiento digital",
        body: "Visibilidad orgánica y campañas segmentadas para compradores europeos.",
      },
      {
        title: "Red de compradores",
        body: "Acceso directo a clientes registrados en busca activa en la Costa Brava.",
      },
    ],
    soldTrackHeading: "Operaciones recientes",
    soldTrackLead: "Muestra de propiedades vendidas recientemente a través de Residencial Mas Nou.",
    valuationFormHeading: "Solicitar valoración gratuita",
    valuationFormLead: "Indíquenos los datos esenciales de su inmueble y concertaremos una visita técnica.",
  },
  contact: {
    pageTitle: "Contacto",
    pageLead:
      "Atendemos cada consulta con cortesía, confidencialidad y conocimiento directo del mercado local.",
    directHeading: "Despacho y canales directos",
    hoursHeading: "Horario de atención",
    hoursRows: [
      { days: "Lunes, Miércoles y Viernes", time: "09:30h – 19:00h" },
      { days: "Martes y Jueves", time: "09:30h – 18:00h" },
      { days: "Sábado", time: "10:00h – 14:00h" },
      { days: "Domingo", time: "Cerrado" },
    ],
    languagesSpoken: "Nos comunicamos en español, catalán, inglés, francés, alemán, neerlandés, portugués, letón y ruso.",
    pathwaysHeading: "Motivo de su consulta",
    pathways: [
      { id: "buy", label: "Comprar una propiedad" },
      { id: "sell", label: "Vender una propiedad" },
      { id: "rental", label: "Alquiler vacacional" },
      { id: "management", label: "Administración de vivienda" },
      { id: "services", label: "Servicios privados y conserjería" },
    ],
  },
  form: {
    pathwayLabel: "Área de consulta",
    nameLabel: "Nombre completo",
    emailLabel: "Correo electrónico",
    phoneLabel: "Teléfono",
    countryLabel: "País de residencia",
    propertyTypeLabel: "Tipo de propiedad",
    locationFieldLabel: "Localidad o urbanización",
    messageLabel: "Detalles de su consulta",
    messagePlaceholder: "Indíquenos referencia, fechas orientativas o cualquier requisito específico...",
    privacyPrefix: "He leído y acepto la",
    privacyLinkText: "política de privacidad",
    submitEnquiry: "Preparar consulta",
    submitValuation: "Solicitar valoración",
    sending: "Validando...",
    validationName: "Introduzca su nombre completo (mínimo 2 caracteres).",
    validationEmail: "Introduzca una dirección de correo electrónico válida.",
    validationMessage: "Escriba un breve mensaje con su consulta (mínimo 10 caracteres).",
    validationPrivacy: "Debe aceptar la política de privacidad para continuar.",
    validationErrorBanner: "Revise los campos señalados antes de continuar.",
    integrationTitle: "Envío directo pendiente de conexión CRM",
    integrationNotice:
      "Este entorno web ha validado todos sus datos, pero no dispone de un servidor CRM conectado para enviar formularios de forma automática. Utilice una de las vías directas a continuación con su consulta ya redactada:",
    preparedSummaryLabel: "Resumen validado de su solicitud",
    directEmailAction: "Enviar por correo electrónico",
    whatsappAction: "Abrir en WhatsApp",
    resetAction: "Editar consulta",
  },
  footer: {
    tagline:
      "Agencia inmobiliaria fundada en 1965 en Platja d'Aro. Compraventa, alquiler vacacional y gestión integral en la Costa Brava.",
    navigationHeading: "Navegación",
    areasHeading: "Zonas principales",
    collectionsHeading: "Colecciones",
    contactHeading: "Despacho",
    partnersHeading: "Colaboradores",
    privacyLabel: "Política de privacidad",
    copyright: "© 1965 – 2026 Residencial Mas Nou. Todos los derechos reservados.",
  },
  destinations: [
    {
      key: "mas-nou",
      name: "Urbanización Mas Nou",
      subtitle: "600 ha sobre Platja d'Aro",
      description:
        "Nuestra urbanización fundacional: parcelas amplias entre pinares, vistas panorámicas al mar y acceso directo al Club de Golf d'Aro Mas Nou.",
      image: "/images/dest-mas-nou.webp",
      filterValue: "Mas Nou",
    },
    {
      key: "platja-daro",
      name: "Platja d'Aro",
      subtitle: "Costa viva todo el año",
      description:
        "Paseo marítimo, calas de aguas claras, puerto deportivo y vida comercial activa durante las cuatro estaciones.",
      image: "/images/dest-platja-daro.webp",
      filterValue: "Platja d'Aro",
    },
    {
      key: "sagaro",
      name: "S'Agaró",
      subtitle: "Elegancia novecentista junto al mar",
      description:
        "La Gavina, el camino de ronda y residencias clásicas frente a la bahía de Sant Pol.",
      image: "/images/dest-sagaro.webp",
      filterValue: "S'Agaró",
    },
    {
      key: "sant-feliu",
      name: "Sant Feliu de Guíxols",
      subtitle: "Tradición marinera y acantilados",
      description:
        "Villas colgadas sobre el mar, puerto histórico y cercanía inmediata a las principales playas del Baix Empordà.",
      image: "/images/dest-sant-feliu.webp",
      filterValue: "Sant Feliu de Guíxols",
    },
    {
      key: "calonge",
      name: "Calonge",
      subtitle: "Entre viñedos y bahía",
      description:
        "Casco medieval interior, laderas residenciales tranquilas y acceso directo a las playas de Sant Antoni de Calonge.",
      image: "/images/dest-calonge.webp",
      filterValue: "Calonge",
    },
    {
      key: "santa-cristina",
      name: "Santa Cristina d'Aro",
      subtitle: "Valle verde y campos de golf",
      description:
        "Entorno boscoso junto a Les Gavarres, urbanizaciones de baja densidad y masías rehabilitadas.",
      image: "/images/dest-santa-cristina.webp",
      filterValue: "Santa Cristina d'Aro",
    },
  ],
  collections: [
    {
      key: "villas",
      title: "Villas de autor y casas",
      subtitle: "Residencias contemporáneas y mediterráneas con piscina y jardín privado",
      image: "/images/col-villas.webp",
    },
    {
      key: "masias",
      title: "Masías catalanas",
      subtitle: "Arquitectura tradicional en piedra rodeada de bosque y campos",
      image: "/images/col-masias.webp",
    },
    {
      key: "apartments",
      title: "Apartamentos frente al mar",
      subtitle: "Viviendas luminosas con terraza junto al paseo marítimo y Port d'Aro",
      image: "/images/col-apartments.webp",
    },
    {
      key: "plots",
      title: "Parcelas edificables",
      subtitle: "Terrenos soleados con vistas abiertas en Mas Nou y la Costa Brava",
      image: "/images/col-plots.webp",
    },
    {
      key: "estates",
      title: "Fincas rurales y castillos",
      subtitle: "Propiedades de gran extensión, explotaciones agrícolas e inmuebles singulares",
      image: "/images/col-estates.webp",
    },
    {
      key: "new-build",
      title: "Obra nueva",
      subtitle: "Proyectos recientes de líneas limpias y eficiencia energética",
      image: "/images/col-new-build.webp",
    },
    {
      key: "investment",
      title: "Oportunidades de inversión",
      subtitle: "Hoteles rurales, suelos estratégicos y viviendas con licencia turística",
      image: "/images/col-historic.webp",
    },
  ],
};

const EN: Dictionary = {
  meta: {
    siteTitle: "Residencial Mas Nou · Costa Brava Luxury Real Estate",
    siteDescription:
      "Established in 1965 in Platja d'Aro. Curated villas, historic masías, coastal plots, and holiday rentals on the Costa Brava.",
    homeTitle: "Residencial Mas Nou · Exceptional Costa Brava Homes Since 1965",
    homeDescription:
      "Private collection of villas, historic farmhouses, and coastal residences in Mas Nou, Platja d'Aro, S'Agaró, and Baix Empordà.",
  },
  nav: {
    buy: "Buy",
    rent: "Holiday Rentals",
    sell: "Sell",
    services: "Services",
    about: "Heritage",
    contact: "Contact",
    discoverMenu: "Collection",
    privateDesk: "Private Desk",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    skipToContent: "Skip to main content",
  },
  home: {
    heroHeadline: "Exceptional homes shaped by the Mediterranean.",
    heroLead:
      "Since 1965 we have advised discerning buyers and homeowners across Urbanización Mas Nou, Platja d'Aro, and the Costa Brava.",
    heroCtaPrimary: "Explore residences",
    heroCtaSecondary: "Arrange private viewing",
    heroPlateCaption: "Villa Corintia · Mas Nou Urbanisation, Platja d'Aro",
    searchPlaceholder: "Reference or keyword",
    searchAllTypes: "Property type",
    searchAllLocations: "All locations",
    searchAction: "Search",
    featuredHeading: "Selected residences",
    featuredLead:
      "Homes chosen for architectural integrity, privacy, sea and mountain panoramas, and enduring location value.",
    featuredViewAll: "View full catalogue",
    viewResidence: "View residence",
    costaBravaHeading: "The Costa Brava",
    costaBravaLead:
      "From sheltered coves to pine-covered hillsides and championship fairways, six coastal and inland enclaves anchor our portfolio.",
    costaBravaExplore: "View properties in this area",
    collectionsHeading: "Property collections",
    collectionsLead:
      "Browse our portfolio by architectural character, estate scale, and investment purpose.",
    collectionsUnit: "properties",
    rentalsHeading: "Holiday rentals",
    rentalsLead:
      "Private Mediterranean villas with heated pools, landscaped gardens, and sweeping sea views in Mas Nou and S'Agaró.",
    rentalsExplore: "Explore holiday villas",
    heritageHeading: "More than sixty years in Mas Nou",
    heritageLead:
      "In 1965 Alfonso Tops founded the 600-hectare Mas Nou urbanisation overlooking Platja d'Aro. Today Herman Tops leads the agency handling two out of every three transactions in the estate.",
    heritageCta: "Read our story",
    servicesHeading: "Beyond real estate",
    servicesLead:
      "Year-round property care, legal and tax coordination, administrative support, and bespoke lifestyle concierge on the Costa Brava.",
    servicesCta: "Explore private services",
    sellHeading: "Selling with discretion and reach",
    sellLead:
      "Complimentary market valuation, architectural photography, drone imagery, international exposure, and end-to-end notary representation.",
    sellCta: "Request valuation",
    contactHeading: "Visit us at Urbanización Mas Nou, 108",
    contactLead:
      "Our multilingual team assists clients in Spanish, Catalan, English, French, German, Dutch, Portuguese, Latvian, and Russian.",
    contactCta: "Speak with the team",
  },
  specs: {
    bedrooms: "Bedrooms",
    bathrooms: "Bathrooms",
    built: "Built area",
    plot: "Plot",
    reference: "Reference",
    year: "Year",
    location: "Location",
    statusSale: "For sale",
    statusRent: "Holiday rental",
    statusSold: "Sold",
    featuredLabel: "Featured",
  },
  catalogue: {
    pageTitle: "Property collection",
    pageSubtitle: "Villas, historic masías, seafront apartments, land plots, and estates across the Costa Brava and Girona.",
    modeAll: "All",
    modeSale: "For sale",
    modeRent: "Holiday rentals",
    modeSold: "Sold archive",
    searchInputLabel: "Search",
    searchInputPlaceholder: "Property name, town or reference...",
    locationLabel: "Location",
    allLocations: "All locations",
    typeLabel: "Property type",
    allTypes: "All types",
    maxPriceLabel: "Maximum budget",
    anyPrice: "No limit",
    minBedsLabel: "Min. bedrooms",
    anyBeds: "Any",
    minBathsLabel: "Min. bathrooms",
    anyBaths: "Any",
    minBuiltLabel: "Min. built area",
    anyArea: "Any",
    sortLabel: "Sort by",
    sortFeatured: "Curated order",
    sortPriceAsc: "Price: low to high",
    sortPriceDesc: "Price: high to low",
    sortAreaDesc: "Largest built area",
    resetFilters: "Reset filters",
    filtersButton: "Filters",
    applyFilters: "Apply filters",
    resultsCount: "properties found",
    loadMore: "Load more properties",
    emptyTitle: "No residences match your current selection",
    emptyBody: "Try widening your budget, choosing another town, or resetting active filters to browse the complete portfolio.",
    activeFiltersLabel: "Active filters",
  },
  detail: {
    backToCatalogue: "Back to catalogue",
    overviewHeading: "Architectural overview",
    amenitiesHeading: "Features & surroundings",
    locationHeading: "Location & setting",
    locationNote: "Approximate area shown for owner privacy. Exact coordinates and address are provided prior to a private viewing.",
    enquiryHeading: "Request dossier or private viewing",
    enquirySubtitle: "Receive floor plans, technical specifications, and viewing availability from our Platja d'Aro office.",
    relatedHeading: "Related residences",
    galleryLabel: "Photo gallery",
    viewAllPhotos: "Open gallery",
    closeGallery: "Close gallery",
    prevPhoto: "Previous photograph",
    nextPhoto: "Next photograph",
    shareProperty: "Enquire via WhatsApp",
  },
  rentals: {
    pageTitle: "Holiday rentals on the Costa Brava",
    pageLead:
      "Hand-picked private villas in the Mas Nou urbanisation and S'Agaró. All stays are arranged personally by enquiry with our local team.",
    filterAll: "All villas",
    filterPool: "With private pool",
    filterSeaView: "With sea views",
    enquiryModelNote:
      "Availability and stay dates are confirmed directly by our local desk to ensure seamless preparation for your arrival.",
    faqHeading: "Frequently asked questions",
    faqs: [
      {
        q: "What types of holiday properties do you offer on the Costa Brava?",
        a: "We offer private luxury villas with swimming pools, sea-view residences, and family homes in Urbanización Mas Nou, Platja d'Aro, and S'Agaró.",
      },
      {
        q: "What additional services can be arranged during our stay?",
        a: "Our concierge desk coordinates private chefs, airport transfers, boat charters, in-villa massages, housekeeping, and sports bookings.",
      },
      {
        q: "Is a security deposit required?",
        a: "Yes, a refundable security deposit is required to guarantee the care of the villa and is returned in full upon departure inspection.",
      },
    ],
  },
  services: {
    pageTitle: "Real estate & private lifestyle services",
    pageLead:
      "Dedicated support for homeowners and international families covering home stewardship, administration, legal coordination, and Mediterranean leisure.",
    requestService: "Enquire about this service",
    categories: [
      {
        id: "family",
        title: "Family & personal assistance",
        summary: "Thoughtful day-to-day arrangements tailored for international families and seasonal residents.",
        items: [
          "Private transport & chauffeur logistics",
          "International school admissions support",
          "Private celebrations & children's events",
          "Pet care & senior assistance",
          "Laundry collection & home delivery",
          "Relocations, errands & office parcel custody",
        ],
      },
      {
        id: "home",
        title: "Home & property management",
        summary: "Discreet year-round stewardship, key holding, pool care, and full renovation supervision.",
        items: [
          "General maintenance & key holding",
          "Landscaping, gardening & pool care",
          "Rental management & domestic staffing",
          "Interior design & home security",
          "Construction oversight, architecture & GML topography",
          "Forest & plot clearing",
        ],
      },
      {
        id: "admin",
        title: "Administrative assistance",
        summary: "Technical certificates, municipal paperwork, and utility transitions handled locally.",
        items: [
          "Energy & habitability certificates",
          "Urban planning certificates & cadastral records",
          "Capital gains (plusvalía) & IBI estimates",
          "Utility, service & town hall transfers",
          "Residency & NIE procedures",
          "Home & vehicle insurance management",
        ],
      },
      {
        id: "legal",
        title: "Tax & legal coordination",
        summary: "Structured fiscal, notarial, and multilingual legal guidance for cross-border owners.",
        items: [
          "Notary attendance & legal representation",
          "Resident & non-resident property tax filings",
          "Consolidated utility & bill payments",
          "Banking & payment setup assistance",
          "Professional translation & interpretation",
          "Vetted local specialist referrals",
        ],
      },
      {
        id: "lifestyle",
        title: "Lifestyle, wellness & sport",
        summary: "Curated access to the Costa Brava's dining, yachting, golf, wellness, and Pyrenean experiences.",
        items: [
          "Barcelona & Girona airport transfers",
          "Vehicle, yacht & mooring charters",
          "Restaurant, beach club & spa reservations",
          "Golf, tennis, padel & watersports",
          "Personal trainers, massage & medical visits",
          "Cycling routes, Pyrenees & private events",
        ],
      },
    ],
  },
  about: {
    pageTitle: "Heritage & local knowledge since 1965",
    pageLead:
      "Pioneers of luxury residential living on the Costa Brava. Over six decades shaping Platja d'Aro and the Mas Nou urbanisation.",
    storyHeading: "The story of Residencial Mas Nou",
    storyParagraphs: [
      "In 1965, Belgian real estate entrepreneur Alfonso Tops travelled across Spain and Portugal searching for a southern European coastal setting blessed with mild climate, road links to northern Europe, and proximity to three international airports: Barcelona-El Prat, Girona-Costa Brava, and Perpignan-Rivesaltes.",
      "Captivated by the hills above Platja d'Aro, he pioneered the Mas Nou urbanisation: 600 hectares and 30 kilometres of tree-lined roads commanding panoramic views from Begur to Sant Feliu de Guíxols. He later created the Mas Nou Golf Course, honoured in 1992 as Premier European Golf Course.",
      "Today his son Herman Tops leads the agency with more than 28 years of experience in luxury sales, rentals, and estate stewardship. Handling two out of every three transactions in Mas Nou, the firm also advises on historic masías, country estates, and boutique hotels across Catalonia.",
    ],
    milestones: [
      {
        year: "1965",
        title: "Founded in Platja d'Aro",
        body: "Alfonso Tops discovers the Costa Brava and launches the Mas Nou residential development.",
      },
      {
        year: "600 ha",
        title: "30 km of Mediterranean avenues",
        body: "Plots sculpted into pine hillsides overlooking the bay from Begur to Sant Feliu de Guíxols.",
      },
      {
        year: "1992",
        title: "Premier European Golf Course",
        body: "Mas Nou Golf wins European acclaim, welcoming international golfers and residents.",
      },
      {
        year: "Today",
        title: "Second-generation stewardship",
        body: "Herman Tops and a multilingual team oversee villas, masías, holiday stays, and owner services.",
      },
    ],
    teamHeading: "An international team speaking your language",
    teamBody:
      "Our multilingual advisors support both domestic and international clients buying, selling, or relocating to Catalonia with clear, long-term guidance.",
    languagesLabel: "Languages spoken",
    languagesList: [
      "Spanish",
      "Catalan",
      "English",
      "French",
      "German",
      "Dutch",
      "Portuguese",
      "Latvian",
      "Russian",
    ],
    officeHeading: "Our office at Mas Nou, 108",
    officeCaption: "Urbanización Mas Nou 108, 17250 Platja d'Aro, Girona",
  },
  sell: {
    pageTitle: "Sell your property in confidence",
    pageLead:
      "We present your villa, masía, or apartment to qualified international buyers through honest valuation and editorial marketing.",
    processHeading: "Our four-stage sales process",
    steps: [
      {
        num: "01",
        title: "Onboarding",
        items: [
          "Evidence-based property valuation",
          "Presentation & preparation guidance",
          "Clear sales or rental mandate",
        ],
      },
      {
        num: "02",
        title: "Marketing",
        items: [
          "Architectural photography & drone footage",
          "Web, print, newsletter & 50+ portals",
          "Qualified viewings & owner feedback",
        ],
      },
      {
        num: "03",
        title: "Completion",
        items: [
          "Reservation & earnest-money contracts",
          "Documentation & tax coordination",
          "Notary completion support",
        ],
      },
      {
        num: "04",
        title: "Aftercare",
        items: [
          "Utility & municipal transfers",
          "Post-sale administrative support",
          "Guidance on your next home or investment",
        ],
      },
    ],
    privilegesHeading: "Privileges for your property",
    privileges: [
      {
        title: "Architectural photography",
        body: "Photographed by specialists in luxury Mediterranean residences.",
      },
      {
        title: "Drone perspectives",
        body: "Aerial sequences showcasing plot orientation, coastline, and surroundings.",
      },
      {
        title: "International reach",
        body: "Featured across 50+ property portals, private newsletters, and print.",
      },
      {
        title: "Home staging",
        body: "Careful styling to accentuate light, flow, and outdoor living.",
      },
      {
        title: "Search visibility",
        body: "Targeted SEO and paid campaigns reaching active European buyers.",
      },
      {
        title: "Registered buyers",
        body: "Direct introduction to vetted clients actively seeking in the area.",
      },
    ],
    soldTrackHeading: "Recently sold properties",
    soldTrackLead: "Selected residences recently placed with new owners by Residencial Mas Nou.",
    valuationFormHeading: "Request a complimentary valuation",
    valuationFormLead: "Share the key details of your property and our specialists will arrange an appraisal.",
  },
  contact: {
    pageTitle: "Contact",
    pageLead:
      "Our team is pleased to assist you with courtesy, discretion, and direct local knowledge.",
    directHeading: "Office & direct channels",
    hoursHeading: "Opening hours",
    hoursRows: [
      { days: "Monday, Wednesday & Friday", time: "09:30h – 19:00h" },
      { days: "Tuesday & Thursday", time: "09:30h – 18:00h" },
      { days: "Saturday", time: "10:00h – 14:00h" },
      { days: "Sunday", time: "Closed" },
    ],
    languagesSpoken: "We communicate in Spanish, Catalan, English, French, German, Dutch, Portuguese, Latvian, and Russian.",
    pathwaysHeading: "How can we assist you?",
    pathways: [
      { id: "buy", label: "Buying a property" },
      { id: "sell", label: "Selling a property" },
      { id: "rental", label: "Holiday rentals" },
      { id: "management", label: "Property management" },
      { id: "services", label: "Private lifestyle services" },
    ],
  },
  form: {
    pathwayLabel: "Enquiry topic",
    nameLabel: "Full name",
    emailLabel: "Email address",
    phoneLabel: "Phone number",
    countryLabel: "Country",
    propertyTypeLabel: "Property type",
    locationFieldLabel: "Town or urbanisation",
    messageLabel: "Message",
    messagePlaceholder: "Please share any property reference, preferred dates, or specific requirements...",
    privacyPrefix: "I have read and accept the",
    privacyLinkText: "privacy policy",
    submitEnquiry: "Prepare enquiry",
    submitValuation: "Request valuation",
    sending: "Validating...",
    validationName: "Please enter your full name (at least 2 characters).",
    validationEmail: "Please enter a valid email address.",
    validationMessage: "Please include a brief message (at least 10 characters).",
    validationPrivacy: "Please accept the privacy policy before continuing.",
    validationErrorBanner: "Please review the highlighted fields below.",
    integrationTitle: "Direct CRM dispatch not connected in this preview",
    integrationNotice:
      "Your details have been validated, and this front-end does not fake a background submission without a live CRM endpoint. Choose a direct channel below to send your prepared enquiry immediately:",
    preparedSummaryLabel: "Validated enquiry summary",
    directEmailAction: "Send via email client",
    whatsappAction: "Send via WhatsApp",
    resetAction: "Edit enquiry",
  },
  footer: {
    tagline:
      "Established in 1965 in Platja d'Aro. Luxury sales, holiday rentals, and bespoke property care on the Costa Brava.",
    navigationHeading: "Navigation",
    areasHeading: "Key destinations",
    collectionsHeading: "Collections",
    contactHeading: "Office",
    partnersHeading: "Partners",
    privacyLabel: "Privacy policy",
    copyright: "© 1965 – 2026 Residencial Mas Nou. All rights reserved.",
  },
  destinations: [
    {
      key: "mas-nou",
      name: "Mas Nou Urbanisation",
      subtitle: "600 ha above Platja d'Aro",
      description:
        "Our founding estate: spacious pine-framed plots, sweeping sea views, and direct proximity to Club de Golf d'Aro Mas Nou.",
      image: "/images/dest-mas-nou.webp",
      filterValue: "Mas Nou",
    },
    {
      key: "platja-daro",
      name: "Platja d'Aro",
      subtitle: "Year-round coastal vitality",
      description:
        "Sandy bays, secluded coves, Port d'Aro marina, and vibrant dining and boutiques throughout all four seasons.",
      image: "/images/dest-platja-daro.webp",
      filterValue: "Platja d'Aro",
    },
    {
      key: "sagaro",
      name: "S'Agaró",
      subtitle: "Noucentista grace by the sea",
      description:
        "Home to the iconic coastal path, La Gavina, and classical residences overlooking Sant Pol bay.",
      image: "/images/dest-sagaro.webp",
      filterValue: "S'Agaró",
    },
    {
      key: "sant-feliu",
      name: "Sant Feliu de Guíxols",
      subtitle: "Maritime heritage and cliffside views",
      description:
        "Historic harbour town framed by rugged headlands and elevated sea-view villas.",
      image: "/images/dest-sant-feliu.webp",
      filterValue: "Sant Feliu de Guíxols",
    },
    {
      key: "calonge",
      name: "Calonge",
      subtitle: "Vineyards meeting the bay",
      description:
        "Medieval hillside village surrounded by quiet residential estates and the beaches of Sant Antoni.",
      image: "/images/dest-calonge.webp",
      filterValue: "Calonge",
    },
    {
      key: "santa-cristina",
      name: "Santa Cristina d'Aro",
      subtitle: "Green valleys and fairways",
      description:
        "Wooded tranquillity bordering Les Gavarres natural park, golf residences, and restored stone masías.",
      image: "/images/dest-santa-cristina.webp",
      filterValue: "Santa Cristina d'Aro",
    },
  ],
  collections: [
    {
      key: "villas",
      title: "Villas & houses",
      subtitle: "Contemporary and Mediterranean residences with pools and landscaped gardens",
      image: "/images/col-villas.webp",
    },
    {
      key: "masias",
      title: "Historic masías",
      subtitle: "Traditional Catalan stone farmhouses set in private countryside",
      image: "/images/col-masias.webp",
    },
    {
      key: "apartments",
      title: "Coastal apartments",
      subtitle: "Sunlit terraces close to the promenade, coves, and Port d'Aro marina",
      image: "/images/col-apartments.webp",
    },
    {
      key: "plots",
      title: "Building plots",
      subtitle: "Elevated parcels with panoramic sea and valley outlooks",
      image: "/images/col-plots.webp",
    },
    {
      key: "estates",
      title: "Estates & castles",
      subtitle: "Expansive rural domains, agricultural land, and heritage architecture",
      image: "/images/col-estates.webp",
    },
    {
      key: "new-build",
      title: "New builds",
      subtitle: "Clean-lined modern architecture engineered for year-round comfort",
      image: "/images/col-new-build.webp",
    },
    {
      key: "investment",
      title: "Investment properties",
      subtitle: "Rural hotels, strategic land, and licensed holiday residences",
      image: "/images/col-historic.webp",
    },
  ],
};

const CA: Dictionary = {
  meta: {
    siteTitle: "Residencial Mas Nou · Immobiliària a Platja d'Aro, Costa Brava",
    siteDescription:
      "Agència immobiliària fundada el 1965 a Platja d'Aro. Viles exclusives, masies històriques, parcel·les i lloguer vacacional a la Costa Brava.",
    homeTitle: "Residencial Mas Nou · Propietats Exclusives a la Costa Brava des de 1965",
    homeDescription:
      "Col·lecció privada de viles, masies i finques a la Urbanització Mas Nou, Platja d'Aro, S'Agaró i el Baix Empordà.",
  },
  nav: {
    buy: "Comprar",
    rent: "Lloguer vacacional",
    sell: "Vendre",
    services: "Serveis",
    about: "Història",
    contact: "Contacte",
    discoverMenu: "Col·lecció",
    privateDesk: "Atenció privada",
    openMenu: "Obrir menú",
    closeMenu: "Tancar menú",
    skipToContent: "Saltar al contingut principal",
  },
  home: {
    heroHeadline: "Arquitectura mediterrània en el seu entorn més serè.",
    heroLead:
      "Des de 1965 acompanyem propietaris i compradors internacionals a la Urbanització Mas Nou, Platja d'Aro i el cor de la Costa Brava.",
    heroCtaPrimary: "Explorar propietats",
    heroCtaSecondary: "Concertar visita privada",
    heroPlateCaption: "Villa Corintia · Urbanització Mas Nou, Platja d'Aro",
    searchPlaceholder: "Referència o paraula clau",
    searchAllTypes: "Tipus d'immoble",
    searchAllLocations: "Totes les zones",
    searchAction: "Cercar",
    featuredHeading: "Propietats seleccionades",
    featuredLead:
      "Residències escollides per la seva arquitectura, privacitat, vistes panoràmiques i ubicació entre el mar i Les Gavarres.",
    featuredViewAll: "Veure catàleg complet",
    viewResidence: "Veure propietat",
    costaBravaHeading: "La Costa Brava",
    costaBravaLead:
      "Entre cales de roca daurada, pinedes mediterrànies i camps de golf, sis enclavaments defineixen la nostra cartera diària.",
    costaBravaExplore: "Veure propietats d'aquesta zona",
    collectionsHeading: "Col·leccions immobiliàries",
    collectionsLead: "Explori la nostra cartera segons el caràcter arquitectònic de cada propietat.",
    collectionsUnit: "propietats",
    rentalsHeading: "Lloguer vacacional",
    rentalsLead:
      "Estades privades en viles amb piscina i vistes al mar a la Urbanització Mas Nou i S'Agaró, amb atenció personalitzada.",
    rentalsExplore: "Veure viles de lloguer",
    heritageHeading: "Més de seixanta anys a Mas Nou",
    heritageLead:
      "El 1965 Alfonso Tops va fundar la Urbanització Mas Nou sobre 600 hectàrees. Avui, sota la direcció de Herman Tops, gestionem dues de cada tres transaccions a la urbanització.",
    heritageCta: "Descobrir la nostra història",
    servicesHeading: "Més enllà de la compravenda",
    servicesLead:
      "Servei privat de consergeria, administració patrimonial, gestions legals i cura integral de la seva llar tot l'any.",
    servicesCta: "Explorar serveis privats",
    sellHeading: "Vendre amb criteri i discreció",
    sellLead:
      "Valoració professional sense compromís, fotografia arquitectònica, dron, difusió internacional i acompanyament fins a notaria.",
    sellCta: "Sol·licitar valoració",
    contactHeading: "Parlem a Urbanització Mas Nou, 108",
    contactLead:
      "Atenem en català, castellà, anglès, francès, alemany, neerlandès, portuguès, letó i rus.",
    contactCta: "Contactar amb l'equip",
  },
  specs: {
    bedrooms: "Dormitoris",
    bathrooms: "Banys",
    built: "Sup. construïda",
    plot: "Parcel·la",
    reference: "Referència",
    year: "Any",
    location: "Ubicació",
    statusSale: "En venda",
    statusRent: "Lloguer vacacional",
    statusSold: "Venuda",
    featuredLabel: "Selecció",
  },
  catalogue: {
    pageTitle: "Catàleg de propietats",
    pageSubtitle: "Viles, masies, apartaments, parcel·les i finques històriques a la Costa Brava i Girona.",
    modeAll: "Totes",
    modeSale: "En venda",
    modeRent: "Lloguer vacacional",
    modeSold: "Venudes",
    searchInputLabel: "Cercar",
    searchInputPlaceholder: "Nom, població o referència...",
    locationLabel: "Localitat o zona",
    allLocations: "Totes les localitats",
    typeLabel: "Tipus d'immoble",
    allTypes: "Tots els tipus",
    maxPriceLabel: "Pressupost màxim",
    anyPrice: "Sense límit",
    minBedsLabel: "Dormitoris mín.",
    anyBeds: "Qualsevol",
    minBathsLabel: "Banys mín.",
    anyBaths: "Qualsevol",
    minBuiltLabel: "Superfície mín.",
    anyArea: "Qualsevol",
    sortLabel: "Ordenar per",
    sortFeatured: "Selecció destacada",
    sortPriceAsc: "Preu: menor a major",
    sortPriceDesc: "Preu: major a menor",
    sortAreaDesc: "Major superfície",
    resetFilters: "Restablir filtres",
    filtersButton: "Filtres",
    applyFilters: "Aplicar filtres",
    resultsCount: "propietats trobades",
    loadMore: "Carregar més propietats",
    emptyTitle: "Cap propietat coincideix amb aquests criteris",
    emptyBody: "Amplieu el pressupost, canvieu de localitat o restabliu els filtres actius.",
    activeFiltersLabel: "Filtres actius",
  },
  detail: {
    backToCatalogue: "Tornar al catàleg",
    overviewHeading: "Memòria arquitectònica",
    amenitiesHeading: "Equipament i entorn",
    locationHeading: "Entorn i ubicació",
    locationNote: "Ubicació aproximada dins la zona. Facilitem l'adreça exacta en concertar una visita privada.",
    enquiryHeading: "Sol·licitar dossier o visita privada",
    enquirySubtitle: "El nostre equip multilingüe us facilitarà plànols, informació tècnica i disponibilitat de visita.",
    relatedHeading: "Propietats afins",
    galleryLabel: "Galeria fotogràfica",
    viewAllPhotos: "Obrir galeria",
    closeGallery: "Tancar galeria",
    prevPhoto: "Fotografia anterior",
    nextPhoto: "Fotografia següent",
    shareProperty: "Consultar per WhatsApp",
  },
  rentals: {
    pageTitle: "Lloguer vacacional a la Costa Brava",
    pageLead:
      "Viles privades seleccionades a la Urbanització Mas Nou i S'Agaró. Estades gestionades sota petició personalitzada.",
    filterAll: "Totes les viles",
    filterPool: "Amb piscina privada",
    filterSeaView: "Amb vistes al mar",
    enquiryModelNote:
      "La disponibilitat i les dates es confirmen directament amb el nostre despatx per garantir una preparació impecable.",
    faqHeading: "Preguntes freqüents",
    faqs: [
      {
        q: "Quin tipus de propietats ofereixen en lloguer a la Costa Brava?",
        a: "Oferim viles de luxe amb piscina privada, cases amb vistes al mar i residències familiars a la Urbanització Mas Nou, Platja d'Aro i S'Agaró.",
      },
      {
        q: "Quins serveis addicionals es poden contractar?",
        a: "Podem organitzar xefs a domicili, trasllats a l'aeroport, lloguer d'embarcacions, massatges a la vila i activitats esportives.",
      },
      {
        q: "Cal dipòsit de seguretat?",
        a: "Sí, es demana un dipòsit de seguretat per garantir el bon estat de la vila, reemborsable íntegrament a la sortida.",
      },
    ],
  },
  services: {
    pageTitle: "Serveis immobiliaris i estil de vida",
    pageLead:
      "Suport complet per a propietaris i residents internacionals: manteniment, administració, fiscalitat, família i lleure.",
    requestService: "Consultar aquest servei",
    categories: [
      {
        id: "family",
        title: "Cuidem la seva família",
        summary: "Assistència quotidiana i organització familiar durant tota l'estada.",
        items: [
          "Transport privat i trasllats",
          "Sol·licituds per a escoles internacionals",
          "Esdeveniments privats i celebracions",
          "Cura de mascotes i gent gran",
          "Bugaderia, recollida i lliurament",
          "Mudances, encàrrecs i gestió de paqueteria",
        ],
      },
      {
        id: "home",
        title: "Cuidem la seva llar",
        summary: "Manteniment continu, custòdia de claus, jardineria, piscines i seguiment d'obres.",
        items: [
          "Manteniment general i custòdia de claus",
          "Jardineria, paisatgisme i piscines",
          "Gestió de lloguers i personal domèstic",
          "Decoració d'interiors i seguretat",
          "Seguiment d'obra, arquitectura i topografia GML",
          "Neteja i desbrossament de parcel·les",
        ],
      },
      {
        id: "admin",
        title: "Gestions administratives",
        summary: "Documentació tècnica i tràmits municipals gestionats amb agilitat.",
        items: [
          "Certificats energètics i cèdules d'habitabilitat",
          "Certificats urbanístics i referència cadastral",
          "Estimació de plusvàlua i IBI",
          "Canvis de titularitat de subministraments",
          "Procediments de residència i NIE",
          "Gestió d'assegurances de llar i vehicle",
        ],
      },
      {
        id: "legal",
        title: "Gestió tributària i legal",
        summary: "Coordinació jurídica, fiscal i notarial per a propietaris nacionals i estrangers.",
        items: [
          "Assistència a notaria i serveis legals",
          "Declaració d'impostos de residents i no residents",
          "Unificació de pagaments i factures",
          "Suport en comptes bancaris",
          "Traducció i interpretació multilingüe",
          "Selecció d'especialistes locals",
        ],
      },
      {
        id: "lifestyle",
        title: "Estil de vida, salut i esport",
        summary: "Accés a la gastronomia, nàutica, golf, benestar i natura de la Costa Brava.",
        items: [
          "Trasllats als aeroports de Barcelona i Girona",
          "Lloguer de vehicles, embarcacions i amarratges",
          "Reserves en restaurants, clubs de platja i spas",
          "Camps de golf, tennis, pàdel i esports nàutics",
          "Entrenador personal, massatges i salut a domicili",
          "Rutes ciclistes, Pirineu i esdeveniments privats",
        ],
      },
    ],
  },
  about: {
    pageTitle: "La nostra història des de 1965",
    pageLead:
      "Pioners en el desenvolupament residencial de la Costa Brava. Més de seixanta anys d'arrelament i confiança a Platja d'Aro.",
    storyHeading: "L'origen de la Urbanització Mas Nou",
    storyParagraphs: [
      "El 1965, l'empresari immobiliari belga Alfonso Tops va recórrer Espanya i Portugal buscant un entorn mediterrani amb clima temperat, bona connexió per carretera i proximitat a tres aeroports internacionals: Barcelona-El Prat, Girona-Costa Brava i Perpignan-Rivesaltes.",
      "Captivat per Platja d'Aro, va impulsar la Urbanització Mas Nou: 600 hectàrees i 30 quilòmetres de carrers envoltats de pinedes amb vistes panoràmiques des de Begur fins a Sant Feliu de Guíxols, així com el camp de Golf Mas Nou, premiat el 1992 com a Premier European Golf Course.",
      "Avui, el seu fill Herman Tops lidera l'empresa amb més de 28 anys d'experiència. Residencial Mas Nou gestiona dues de cada tres operacions a la urbanització i asesora també en masies, finques rústiques i hotels arreu de Catalunya.",
    ],
    milestones: [
      { year: "1965", title: "Fundació a Platja d'Aro", body: "Alfonso Tops inicia el projecte de la Urbanització Mas Nou." },
      { year: "600 ha", title: "30 km entre pinedes", body: "Parcel·les panoràmiques orientades al mar i a Les Gavarres." },
      { year: "1992", title: "Premier European Golf Course", body: "El Golf Mas Nou assoleix reconeixement europeu." },
      { year: "Avui", title: "Segona generació", body: "Herman Tops dirigeix un equip multilingüe d'abast internacional." },
    ],
    teamHeading: "Un equip internacional en el vostre idioma",
    teamBody:
      "Som professionals multilingües compromesos amb l'acompanyament proper tant a clients locals com internacionals.",
    languagesLabel: "Idiomes d'atenció",
    languagesList: ["Català", "Español", "English", "Français", "Deutsch", "Nederlands", "Português", "Latviešu", "Русский"],
    officeHeading: "El nostre despatx a Mas Nou, 108",
    officeCaption: "Urbanització Mas Nou 108, 17250 Platja d'Aro, Girona",
  },
  sell: {
    pageTitle: "Vendre la seva propietat amb confiança",
    pageLead:
      "Presentem la seva vila, masia o apartament a compradors internacionals qualificats amb valoració rigorosa i difusió editorial.",
    processHeading: "Procés de venda en quatre fases",
    steps: [
      { num: "01", title: "Captació", items: ["Valoració professional", "Optimització de l'immoble", "Contracte transparent"] },
      { num: "02", title: "Comercialització", items: ["Fotografia i dron", "+50 portals i mitjans", "Visites filtrades i feedback"] },
      { num: "03", title: "Formalització", items: ["Contracte d'arres o reserva", "Coordinació documental", "Signatura davant notari"] },
      { num: "04", title: "Postvenda", items: ["Canvi de subministraments", "Gestió administrativa", "Recerca de nova llar"] },
    ],
    privilegesHeading: "Privilegis per a la seva propietat",
    privileges: [
      { title: "Fotografia arquitectònica", body: "Reportatges fets per especialistes en residències de luxe." },
      { title: "Vistes amb dron", body: "Preses aèries per posar en valor la parcel·la i l'entorn." },
      { title: "Difusió internacional", body: "Presència en +50 portals, newsletter i revistes." },
      { title: "Home staging", body: "Posada en escena per potenciar llum i proporcions." },
      { title: "Posicionament digital", body: "SEO i campanyes segmentades per a compradors europeus." },
      { title: "Xarxa de compradors", body: "Accés directe a clients actius a la Costa Brava." },
    ],
    soldTrackHeading: "Propietats venudes recentment",
    soldTrackLead: "Selecció d'operacions tancades recentment per Residencial Mas Nou.",
    valuationFormHeading: "Sol·licitar valoració gratuïta",
    valuationFormLead: "Expliqui'ns els detalls del seu immoble i concertarem una visita tècnica.",
  },
  contact: {
    pageTitle: "Contacte",
    pageLead: "El nostre equip l'atendrà amb cortesia, compromís i absoluta confidencialitat.",
    directHeading: "Despatx i vies directes",
    hoursHeading: "Horari d'atenció",
    hoursRows: [
      { days: "Dilluns, Dimecres i Divendres", time: "09:30h – 19:00h" },
      { days: "Dimarts i Dijous", time: "09:30h – 18:00h" },
      { days: "Dissabte", time: "10:00h – 14:00h" },
      { days: "Diumenge", time: "Tancat" },
    ],
    languagesSpoken: "Ens comuniquem en català, castellà, anglès, francès, alemany, neerlandès, portuguès, letó i rus.",
    pathwaysHeading: "Motiu de la consulta",
    pathways: [
      { id: "buy", label: "Comprar una propietat" },
      { id: "sell", label: "Vendre una propietat" },
      { id: "rental", label: "Lloguer vacacional" },
      { id: "management", label: "Administració d'habitatge" },
      { id: "services", label: "Serveis privats" },
    ],
  },
  form: {
    pathwayLabel: "Àrea de consulta",
    nameLabel: "Nom complet",
    emailLabel: "Correu electrònic",
    phoneLabel: "Telèfon",
    countryLabel: "País",
    propertyTypeLabel: "Tipus de propietat",
    locationFieldLabel: "Localitat o urbanització",
    messageLabel: "Missatge",
    messagePlaceholder: "Indiqui referència, dates o qualsevol detall rellevant...",
    privacyPrefix: "He llegit i accepto la",
    privacyLinkText: "política de privacitat",
    submitEnquiry: "Preparar consulta",
    submitValuation: "Sol·licitar valoració",
    sending: "Validant...",
    validationName: "Introdueixi el seu nom complet (mínim 2 caràcters).",
    validationEmail: "Introdueixi un correu electrònic vàlid.",
    validationMessage: "Escrigui un breu missatge (mínim 10 caràcters).",
    validationPrivacy: "Cal acceptar la política de privacitat per continuar.",
    validationErrorBanner: "Revisi els camps assenyalats abans de continuar.",
    integrationTitle: "Enviament directe pendent de connexió CRM",
    integrationNotice:
      "Les seves dades s'han validat correctament, però aquesta vista prèvia no simula enviaments sense un servidor CRM connectat. Utilitzi una via directa per enviar la seva consulta:",
    preparedSummaryLabel: "Resum validat de la sol·licitud",
    directEmailAction: "Enviar per correu electrònic",
    whatsappAction: "Obrir a WhatsApp",
    resetAction: "Editar consulta",
  },
  footer: {
    tagline:
      "Immobiliària fundada el 1965 a Platja d'Aro. Compravenda, lloguer vacacional i gestió integral a la Costa Brava.",
    navigationHeading: "Navegació",
    areasHeading: "Zones principals",
    collectionsHeading: "Col·leccions",
    contactHeading: "Despatx",
    partnersHeading: "Col·laboradors",
    privacyLabel: "Política de privacitat",
    copyright: "© 1965 – 2026 Residencial Mas Nou. Tots els drets reservats.",
  },
  destinations: [
    {
      key: "mas-nou",
      name: "Urbanització Mas Nou",
      subtitle: "600 ha sobre Platja d'Aro",
      description: "La nostra urbanització fundacional: parcel·les àmplies entre pinedes, vistes panoràmiques al mar i accés directe al Club de Golf d'Aro Mas Nou.",
      image: "/images/dest-mas-nou.webp",
      filterValue: "Mas Nou",
    },
    {
      key: "platja-daro",
      name: "Platja d'Aro",
      subtitle: "Costa activa tot l'any",
      description: "Passeig marítim, cales d'aigües clares, port esportiu i vida comercial activa durant les quatre estacions.",
      image: "/images/dest-platja-daro.webp",
      filterValue: "Platja d'Aro",
    },
    {
      key: "sagaro",
      name: "S'Agaró",
      subtitle: "Elegància noucentista al mar",
      description: "La Gavina, el camí de ronda i residències clàssiques davant la badia de Sant Pol.",
      image: "/images/dest-sagaro.webp",
      filterValue: "S'Agaró",
    },
    {
      key: "sant-feliu",
      name: "Sant Feliu de Guíxols",
      subtitle: "Tradició marinera i penya-segats",
      description: "Viles enlairades sobre el mar, port històric i proximitat immediata a les principals platges del Baix Empordà.",
      image: "/images/dest-sant-feliu.webp",
      filterValue: "Sant Feliu de Guíxols",
    },
    {
      key: "calonge",
      name: "Calonge",
      subtitle: "Entre vinyes i badia",
      description: "Nucli medieval interior, vessants residencials tranquils i accés directe a les platges de Sant Antoni de Calonge.",
      image: "/images/dest-calonge.webp",
      filterValue: "Calonge",
    },
    {
      key: "santa-cristina",
      name: "Santa Cristina d'Aro",
      subtitle: "Vall verda i camps de golf",
      description: "Entorn boscós al costat de Les Gavarres, urbanitzacions de baixa densitat i masies rehabilitades.",
      image: "/images/dest-santa-cristina.webp",
      filterValue: "Santa Cristina d'Aro",
    },
  ],
  collections: [
    { key: "villas", title: "Viles i cases", subtitle: "Residències amb piscina privada i jardí mediterrani", image: "/images/col-villas.webp" },
    { key: "masias", title: "Masies catalanes", subtitle: "Arquitectura tradicional en pedra envoltada de natura", image: "/images/col-masias.webp" },
    { key: "apartments", title: "Apartaments al mar", subtitle: "Habitatges lluminosos amb terrassa a Platja d'Aro i S'Agaró", image: "/images/col-apartments.webp" },
    { key: "plots", title: "Parcel·les", subtitle: "Terrenys edificables amb vistes obertes a Mas Nou", image: "/images/col-plots.webp" },
    { key: "estates", title: "Finques i castells", subtitle: "Grans extensions rurals i patrimoni històric", image: "/images/col-estates.webp" },
    { key: "new-build", title: "Obra nova", subtitle: "Arquitectura contemporània d'alta eficiència", image: "/images/col-new-build.webp" },
    { key: "investment", title: "Inversió", subtitle: "Hotels rurals, sòl estratègic i llicència turística", image: "/images/col-historic.webp" },
  ],
};

const FR: Dictionary = {
  meta: {
    siteTitle: "Residencial Mas Nou · Immobilier de prestige sur la Costa Brava",
    siteDescription:
      "Agence immobilière fondée en 1965 à Platja d'Aro. Villas d'exception, masías historiques, terrains et locations saisonnières sur la Costa Brava.",
    homeTitle: "Residencial Mas Nou · Propriétés d'exception sur la Costa Brava depuis 1965",
    homeDescription:
      "Collection privée de villas, masías et propriétés à l'urbanisation Mas Nou, Platja d'Aro, S'Agaró et dans le Baix Empordà.",
  },
  nav: {
    buy: "Acheter",
    rent: "Location saisonnière",
    sell: "Vendre",
    services: "Services",
    about: "Histoire",
    contact: "Contact",
    discoverMenu: "Collection",
    privateDesk: "Bureau privé",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    skipToContent: "Aller au contenu principal",
  },
  home: {
    heroHeadline: "L'architecture méditerranéenne dans son cadre le plus serein.",
    heroLead:
      "Depuis 1965, nous accompagnons acquéreurs et propriétaires internationaux à l'urbanisation Mas Nou, à Platja d'Aro et sur la Costa Brava.",
    heroCtaPrimary: "Explorer les propriétés",
    heroCtaSecondary: "Organiser une visite privée",
    heroPlateCaption: "Villa Corintia · Urbanisation Mas Nou, Platja d'Aro",
    searchPlaceholder: "Référence ou mot-clé",
    searchAllTypes: "Type de bien",
    searchAllLocations: "Toutes les localités",
    searchAction: "Rechercher",
    featuredHeading: "Propriétés sélectionnées",
    featuredLead:
      "Des demeures choisies pour la justesse de leur architecture, leur intimité et leurs panoramas entre mer et collines des Gavarres.",
    featuredViewAll: "Voir tout le catalogue",
    viewResidence: "Découvrir le bien",
    costaBravaHeading: "La Costa Brava",
    costaBravaLead:
      "Entre criques préservées, pinèdes méditerranéennes et parcours de golf, six adresses majeures structurent notre portefeuille.",
    costaBravaExplore: "Voir les biens de ce secteur",
    collectionsHeading: "Collections immobilières",
    collectionsLead: "Parcourez notre sélection selon le style architectural et la vocation de chaque propriété.",
    collectionsUnit: "biens",
    rentalsHeading: "Locations saisonnières",
    rentalsLead:
      "Séjours privés dans des villas avec piscine et vue mer à Mas Nou et S'Agaró, avec conciergerie sur place.",
    rentalsExplore: "Découvrir les villas à louer",
    heritageHeading: "Plus de soixante ans à Mas Nou",
    heritageLead:
      "En 1965, Alfonso Tops fonde l'urbanisation Mas Nou sur 600 hectares face à la mer. Aujourd'hui, Herman Tops dirige l'agence qui réalise deux transactions sur trois au sein du domaine.",
    heritageCta: "Découvrir notre histoire",
    servicesHeading: "Au-delà de la transaction",
    servicesLead:
      "Conciergerie privée, gestion patrimoniale, suivi administratif et entretien complet de votre résidence toute l'année.",
    servicesCta: "Explorer nos services privés",
    sellHeading: "Vendre avec méthode et discrétion",
    sellLead:
      "Estimation rigoureuse offerte, reportage architectural, vues par drone, diffusion internationale et suivi jusqu'à l'acte notarié.",
    sellCta: "Demander une estimation",
    contactHeading: "Rencontrons-nous à Mas Nou, 108",
    contactLead:
      "Notre équipe multilingue vous reçoit en français, espagnol, catalan, anglais, allemand, néerlandais, portugais, letton et russe.",
    contactCta: "Contacter l'équipe",
  },
  specs: {
    bedrooms: "Chambres",
    bathrooms: "Salles de bain",
    built: "Surface bâtie",
    plot: "Terrain",
    reference: "Référence",
    year: "Année",
    location: "Localisation",
    statusSale: "À vendre",
    statusRent: "Location saisonnière",
    statusSold: "Vendu",
    featuredLabel: "Sélection",
  },
  catalogue: {
    pageTitle: "Catalogue des propriétés",
    pageSubtitle: "Villas, masías, appartements vue mer, terrains et demeures historiques sur la Costa Brava et à Gérone.",
    modeAll: "Tous",
    modeSale: "À vendre",
    modeRent: "Locations",
    modeSold: "Biens vendus",
    searchInputLabel: "Rechercher",
    searchInputPlaceholder: "Nom, commune ou référence...",
    locationLabel: "Commune ou secteur",
    allLocations: "Toutes les communes",
    typeLabel: "Type de bien",
    allTypes: "Tous les types",
    maxPriceLabel: "Budget maximum",
    anyPrice: "Sans limite",
    minBedsLabel: "Chambres min.",
    anyBeds: "Indifférent",
    minBathsLabel: "Salles de bain min.",
    anyBaths: "Indifférent",
    minBuiltLabel: "Surface min.",
    anyArea: "Indifférente",
    sortLabel: "Trier par",
    sortFeatured: "Sélection éditoriale",
    sortPriceAsc: "Prix croissant",
    sortPriceDesc: "Prix décroissant",
    sortAreaDesc: "Plus grande surface",
    resetFilters: "Réinitialiser",
    filtersButton: "Filtres",
    applyFilters: "Appliquer",
    resultsCount: "propriétés trouvées",
    loadMore: "Afficher plus de biens",
    emptyTitle: "Aucun bien ne correspond à cette recherche",
    emptyBody: "Élargissez votre budget, modifiez la commune ou réinitialisez les filtres actifs.",
    activeFiltersLabel: "Filtres actifs",
  },
  detail: {
    backToCatalogue: "Retour au catalogue",
    overviewHeading: "Présentation architecturale",
    amenitiesHeading: "Prestations & environnement",
    locationHeading: "Situation",
    locationNote: "Secteur indicatif par souci de discrétion. L'adresse exacte est communiquée lors de la prise de rendez-vous.",
    enquiryHeading: "Demander le dossier ou une visite privée",
    enquirySubtitle: "Notre bureau de Platja d'Aro vous transmettra plans, informations techniques et disponibilités.",
    relatedHeading: "Propriétés similaires",
    galleryLabel: "Galerie photographique",
    viewAllPhotos: "Ouvrir la galerie",
    closeGallery: "Fermer la galerie",
    prevPhoto: "Photo précédente",
    nextPhoto: "Photo suivante",
    shareProperty: "Contacter via WhatsApp",
  },
  rentals: {
    pageTitle: "Locations saisonnières sur la Costa Brava",
    pageLead:
      "Villas privées sélectionnées à l'urbanisation Mas Nou et à S'Agaró. Réservations organisées sur demande personnalisée avec notre équipe.",
    filterAll: "Toutes les villas",
    filterPool: "Avec piscine privée",
    filterSeaView: "Avec vue mer",
    enquiryModelNote:
      "Les disponibilités et dates de séjour sont confirmées directement par notre bureau local afin de préparer chaque villa avec soin.",
    faqHeading: "Questions fréquentes",
    faqs: [
      {
        q: "Quel type de biens proposez-vous à la location sur la Costa Brava ?",
        a: "Nous proposons des villas avec piscine privée, des maisons vue mer et des résidences familiales à Mas Nou, Platja d'Aro et S'Agaró.",
      },
      {
        q: "Quels services peuvent être organisés durant le séjour ?",
        a: "Chef à domicile, transferts aéroport, location de bateaux, soins et massages à la villa ou réservations sportives.",
      },
      {
        q: "Un dépôt de garantie est-il demandé ?",
        a: "Oui, une caution est demandée afin de garantir le parfait état du bien et intégralement restituée après l'état des lieux de départ.",
      },
    ],
  },
  services: {
    pageTitle: "Services immobiliers & art de vivre",
    pageLead:
      "Accompagnement sur mesure pour propriétaires et résidents internationaux : entretien, gestion administrative, fiscalité, famille et loisirs.",
    requestService: "Demander ce service",
    categories: [
      {
        id: "family",
        title: "Pour votre famille",
        summary: "Organisation quotidienne et assistance personnelle tout au long de votre séjour.",
        items: [
          "Transports privés et transferts",
          "Inscriptions dans les écoles internationales",
          "Événements privés et réceptions",
          "Garde d'animaux et accompagnement seniors",
          "Blanchisserie, collecte et livraison",
          "Déménagements et gestion de courrier",
        ],
      },
      {
        id: "home",
        title: "Pour votre propriété",
        summary: "Intendance à l'année, garde des clés, jardins, piscines et suivi complet de travaux.",
        items: [
          "Entretien général et garde des clés",
          "Paysagisme et maintenance de piscines",
          "Gestion locative et personnel de maison",
          "Décoration intérieure et sécurité",
          "Suivi de chantier, architecture et topographie GML",
          "Débroussaillage de parcelles et forêts",
        ],
      },
      {
        id: "admin",
        title: "Démarches administratives",
        summary: "Certificats techniques et formalités municipales traités localement.",
        items: [
          "Certificats énergétiques et d'habitabilité",
          "Certificats d'urbanisme et cadastre",
          "Estimations de plus-value et taxe foncière (IBI)",
          "Transfert des contrats d'eau, énergie et mairie",
          "Procédures de résidence et NIE",
          "Gestion des assurances habitation et auto",
        ],
      },
      {
        id: "legal",
        title: "Gestion fiscale et juridique",
        summary: "Coordination notariale, fiscale et juridique pour acquéreurs nationaux et étrangers.",
        items: [
          "Assistance chez le notaire et conseil juridique",
          "Déclarations fiscales résidents et non-résidents",
          "Centralisation des règlements de factures",
          "Accompagnement bancaire",
          "Traduction et interprétariat multilingue",
          "Mise en relation avec des experts locaux",
        ],
      },
      {
        id: "lifestyle",
        title: "Art de vivre, bien-être & sport",
        summary: "Accès privilégié aux tables, mouillages, golfs et activités de la Costa Brava.",
        items: [
          "Transferts aéroports de Barcelone et Gérone",
          "Location de véhicules, bateaux et anneaux",
          "Tables gastronomiques, beach clubs et spas",
          "Golf, tennis, padel et sports nautiques",
          "Coach personnel, massages et soins à domicile",
          "Circuits vélo, Pyrénées et événements privés",
        ],
      },
    ],
  },
  about: {
    pageTitle: "Notre histoire depuis 1965",
    pageLead:
      "Pionniers de l'immobilier résidentiel sur la Costa Brava. Plus de six décennies d'ancrage et de confiance à Platja d'Aro.",
    storyHeading: "Les origines de l'urbanisation Mas Nou",
    storyParagraphs: [
      "En 1965, l'entrepreneur immobilier belge Alfonso Tops parcourt l'Espagne et le Portugal à la recherche d'un littoral méditerranéen au climat doux, accessible en voiture depuis le nord de l'Europe et proche de trois aéroports internationaux : Barcelone-El Prat, Gérone-Costa Brava et Perpignan-Rivesaltes.",
      "Séduit par les collines de Platja d'Aro, il crée l'urbanisation Mas Nou : 600 hectares et 30 kilomètres de voies arborées offrant des vues panoramiques de Begur à Sant Feliu de Guíxols, complétées par le parcours de Golf Mas Nou, élu Premier European Golf Course en 1992.",
      "Aujourd'hui, son fils Herman Tops dirige l'agence fort de plus de 28 ans d'expérience. Residencial Mas Nou réalise deux transactions sur trois au sein de Mas Nou tout en conseillant sur les masías, domaines ruraux et hôtels de caractère à travers la Catalogne.",
    ],
    milestones: [
      { year: "1965", title: "Fondation à Platja d'Aro", body: "Alfonso Tops lance l'urbanisation Mas Nou sur la Costa Brava." },
      { year: "600 ha", title: "30 km d'avenues arborées", body: "Des parcelles panoramiques entre pinède et Méditerranée." },
      { year: "1992", title: "Premier European Golf Course", body: "Le Golf Mas Nou est distingué au niveau européen." },
      { year: "Aujourd'hui", title: "Seconde génération", body: "Herman Tops dirige une équipe internationale et multilingue." },
    ],
    teamHeading: "Une équipe internationale à votre écoute",
    teamBody:
      "Nos conseillers multilingues accompagnent les clients français, belges, suisses, espagnols et internationaux dans chaque étape de leur projet en Catalogne.",
    languagesLabel: "Langues parlées",
    languagesList: ["Français", "Español", "Català", "English", "Deutsch", "Nederlands", "Português", "Latviešu", "Русский"],
    officeHeading: "Notre agence à Mas Nou, 108",
    officeCaption: "Urbanización Mas Nou 108, 17250 Platja d'Aro, Gérone",
  },
  sell: {
    pageTitle: "Vendre votre propriété en toute confiance",
    pageLead:
      "Nous présentons votre villa, masía ou appartement à des acquéreurs internationaux qualifiés grâce à une estimation précise et une diffusion ciblée.",
    processHeading: "Un accompagnement en quatre étapes",
    steps: [
      { num: "01", title: "Évaluation", items: ["Estimation argumentée", "Mise en valeur du bien", "Mandat clair et transparent"] },
      { num: "02", title: "Commercialisation", items: ["Photographie & drone", "+50 portails et presse", "Visites qualifiées et comptes-rendus"] },
      { num: "03", title: "Signature", items: ["Compromis et réservation", "Coordination documentaire", "Acte authentique chez le notaire"] },
      { num: "04", title: "Suivi", items: ["Transfert des abonnements", "Démarches après-vente", "Recherche d'un nouveau bien"] },
    ],
    privilegesHeading: "Une mise en valeur sur mesure",
    privileges: [
      { title: "Photographie d'architecture", body: "Réalisée par des photographes spécialisés en résidences d'exception." },
      { title: "Vues par drone", body: "Plans aériens soulignant le terrain, la vue mer et l'environnement." },
      { title: "Portée internationale", body: "Diffusion sur plus de 50 portails, newsletter et presse." },
      { title: "Home staging", body: "Mise en scène soignée pour révéler volumes et lumière." },
      { title: "Visibilité digitale", body: "Référencement et campagnes dédiées aux acheteurs européens." },
      { title: "Fichier d'acquéreurs", body: "Mise en relation directe avec des clients en recherche active." },
    ],
    soldTrackHeading: "Biens vendus récemment",
    soldTrackLead: "Sélection de propriétés récemment cédées par l'intermédiaire de Residencial Mas Nou.",
    valuationFormHeading: "Demander une estimation gratuite",
    valuationFormLead: "Renseignez les caractéristiques principales de votre bien afin d'organiser une visite.",
  },
  contact: {
    pageTitle: "Contact",
    pageLead: "Notre équipe vous assiste avec courtoisie, engagement et discrétion.",
    directHeading: "Agence & coordonnées directes",
    hoursHeading: "Horaires d'ouverture",
    hoursRows: [
      { days: "Lundi, Mercredi & Vendredi", time: "09h30 – 19h00" },
      { days: "Mardi & Jeudi", time: "09h30 – 18h00" },
      { days: "Samedi", time: "10h00 – 14h00" },
      { days: "Dimanche", time: "Fermé" },
    ],
    languagesSpoken: "Nous communiquons en français, espagnol, catalan, anglais, allemand, néerlandais, portugais, letton et russe.",
    pathwaysHeading: "Objet de votre demande",
    pathways: [
      { id: "buy", label: "Acquérir un bien" },
      { id: "sell", label: "Vendre un bien" },
      { id: "rental", label: "Location saisonnière" },
      { id: "management", label: "Gestion de propriété" },
      { id: "services", label: "Services privés" },
    ],
  },
  form: {
    pathwayLabel: "Sujet de la demande",
    nameLabel: "Nom complet",
    emailLabel: "Adresse e-mail",
    phoneLabel: "Téléphone",
    countryLabel: "Pays de résidence",
    propertyTypeLabel: "Type de bien",
    locationFieldLabel: "Commune ou secteur",
    messageLabel: "Votre message",
    messagePlaceholder: "Précisez une référence, vos dates souhaitées ou vos critères...",
    privacyPrefix: "J'ai lu et j'accepte la",
    privacyLinkText: "politique de confidentialité",
    submitEnquiry: "Préparer la demande",
    submitValuation: "Demander une estimation",
    sending: "Validation...",
    validationName: "Veuillez saisir votre nom complet (au moins 2 caractères).",
    validationEmail: "Veuillez saisir une adresse e-mail valide.",
    validationMessage: "Veuillez rédiger un bref message (au moins 10 caractères).",
    validationPrivacy: "Veuillez accepter la politique de confidentialité pour continuer.",
    validationErrorBanner: "Veuillez corriger les champs signalés ci-dessous.",
    integrationTitle: "Envoi automatique non raccordé au CRM dans cet aperçu",
    integrationNotice:
      "Vos informations ont bien été validées, mais cette interface ne simule pas d'envoi sans serveur CRM actif. Utilisez l'un des canaux directs ci-dessous avec votre message déjà préparé :",
    preparedSummaryLabel: "Récapitulatif validé de votre demande",
    directEmailAction: "Envoyer par e-mail",
    whatsappAction: "Ouvrir dans WhatsApp",
    resetAction: "Modifier la demande",
  },
  footer: {
    tagline:
      "Agence immobilière fondée en 1965 à Platja d'Aro. Vente, location saisonnière et gestion sur la Costa Brava.",
    navigationHeading: "Navigation",
    areasHeading: "Secteurs clés",
    collectionsHeading: "Collections",
    contactHeading: "Agence",
    partnersHeading: "Partenaires",
    privacyLabel: "Politique de confidentialité",
    copyright: "© 1965 – 2026 Residencial Mas Nou. Tous droits réservés.",
  },
  destinations: [
    {
      key: "mas-nou",
      name: "Urbanisation Mas Nou",
      subtitle: "600 ha sur les hauteurs de Platja d'Aro",
      description: "Notre domaine fondateur : vastes parcelles au milieu des pins, vues panoramiques sur la mer et proximité immédiate du Club de Golf d'Aro Mas Nou.",
      image: "/images/dest-mas-nou.webp",
      filterValue: "Mas Nou",
    },
    {
      key: "platja-daro",
      name: "Platja d'Aro",
      subtitle: "Une station vivante toute l'année",
      description: "Promenade maritime, criques aux eaux limpides, port de plaisance et vie locale animée en toute saison.",
      image: "/images/dest-platja-daro.webp",
      filterValue: "Platja d'Aro",
    },
    {
      key: "sagaro",
      name: "S'Agaró",
      subtitle: "Élégance noucentiste face à la mer",
      description: "Le sentier côtier, La Gavina et des demeures classiques dominant la baie de Sant Pol.",
      image: "/images/dest-sagaro.webp",
      filterValue: "S'Agaró",
    },
    {
      key: "sant-feliu",
      name: "Sant Feliu de Guíxols",
      subtitle: "Port historique et falaises",
      description: "Villas suspendues au-dessus de la Méditerranée, port traditionnel et accès direct aux plages du Baix Empordà.",
      image: "/images/dest-sant-feliu.webp",
      filterValue: "Sant Feliu de Guíxols",
    },
    {
      key: "calonge",
      name: "Calonge",
      subtitle: "Entre vignobles et baie",
      description: "Bourg médiéval en retrait, coteaux résidentiels paisibles et plages de Sant Antoni de Calonge.",
      image: "/images/dest-calonge.webp",
      filterValue: "Calonge",
    },
    {
      key: "santa-cristina",
      name: "Santa Cristina d'Aro",
      subtitle: "Vallée verdoyante et parcours de golf",
      description: "Cadre boisé en bordure du massif des Gavarres, résidences paisibles et masías restaurées.",
      image: "/images/dest-santa-cristina.webp",
      filterValue: "Santa Cristina d'Aro",
    },
  ],
  collections: [
    { key: "villas", title: "Villas & maisons", subtitle: "Résidences contemporaines et méditerranéennes avec piscine", image: "/images/col-villas.webp" },
    { key: "masias", title: "Masías historiques", subtitle: "Demeures catalanes en pierre au cœur de la nature", image: "/images/col-masias.webp" },
    { key: "apartments", title: "Appartements vue mer", subtitle: "Terrasses lumineuses face au littoral et à Port d'Aro", image: "/images/col-apartments.webp" },
    { key: "plots", title: "Terrains constructibles", subtitle: "Parcelles panoramiques à Mas Nou et sur la côte", image: "/images/col-plots.webp" },
    { key: "estates", title: "Domaines & châteaux", subtitle: "Grandes propriétés rurales et patrimoine architectural", image: "/images/col-estates.webp" },
    { key: "new-build", title: "Constructions neuves", subtitle: "Architecture contemporaine aux lignes épurées", image: "/images/col-new-build.webp" },
    { key: "investment", title: "Investissement", subtitle: "Hôtels ruraux, foncier et biens à licence touristique", image: "/images/col-historic.webp" },
  ],
};

const DICTIONARIES: Record<Locale, Dictionary> = { es: ES, en: EN, ca: CA, fr: FR };

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale] ?? ES;
}
