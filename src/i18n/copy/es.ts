import type { Copy } from '../types';

export const es: Copy = {
  nav: {
    home: 'Inicio',
    services: 'Servicios',
    learn: 'Guías',
    about: 'La empresa',
    contact: 'Contacto',
    legal: 'Aviso legal',
    menu: 'Menú',
    language: 'Idioma',
    skip: 'Saltar al contenido',
  },
  footer: {
    risk: 'Los criptoactivos son volátiles. Puedes perder parte o todo tu dinero. Las recompensas no están garantizadas. Esta web es información general, no un consejo de inversión, fiscal ni jurídico.',
    formation:
      'KF Vess Valen está en formación y todavía no tiene una autorización CASP de MiCA de Finanstilsynet.',
  },
  riskBox: {
    title: 'Riesgo',
    body: 'Puedes perder parte o todo el dinero que uses. Las recompensas de staking, lo minado y el resultado de operar no están garantizados. El cripto no está protegido como un depósito bancario. Esta página informa; no recomienda comprar, vender, hacer staking ni minar.',
  },
  home: {
    title: 'KF Vess Valen — trading, staking y minería de cripto',
    description:
      'El núcleo es el trading y el staking. La minería es un complemento. KF Vess Valen, junto a Oslo, está en formación y aún sin autorización.',
    heroAlt: 'Un cubo de cristal con un bitcoin luminoso hecho de circuitos.',
    eyebrow: 'Hagan, junto a Oslo · Noruega',
    h1: 'Primero el trading y el staking. La minería es un complemento.',
    lede: 'KF Vess Valen quiere trabajar con clientes en trading y staking de cripto. La minería es una línea secundaria, no el servicio principal. La empresa es reciente: no hay mesa de operaciones ni custodia. Esta web explica en qué se diferencian las tres actividades, qué puede salir mal y qué debería poner por escrito un proveedor serio antes de que nadie le envíe monedas.',
    ctaGuides: 'Leer las guías',
    ctaContact: 'Contacto',
    facts: [
      { label: 'Estado', value: 'En formación' },
      { label: 'Autorización', value: 'Aún sin CASP' },
      { label: 'Mercado de casa', value: 'Noruega' },
    ],
    pillarsTitle: 'Tres actividades. Ninguna es una cuenta de ahorro.',
    pillarsIntro:
      'A menudo se venden como si fueran el mismo producto. No lo son. Ninguna paga un interés fijo y ninguna quita la posibilidad de perder dinero.',
    pillars: [
      {
        title: 'Trading',
        status: 'Núcleo · no abierto',
        body: 'Comprar y vender puede hacerte perder dinero, y más deprisa si hay apalancamiento. Aquí se explica cómo acercarse con cuidado. En esta web no hay mesa de operaciones ni cuenta de cliente.',
        slug: 'start-trading-crypto',
      },
      {
        title: 'Staking',
        status: 'Núcleo · no abierto',
        body: 'En redes de prueba de participación bloqueas o delegas monedas y puedes recibir más de la misma. Ethereum es el ejemplo principal: no se puede minar. El precio puede bajar y la plataforma puede fallar. Una tasa publicada es variable y no está garantizada.',
        slug: 'ethereum-staking',
      },
      {
        title: 'Minería',
        status: 'Complemento · no abierto',
        body: 'Línea secundaria, no el servicio con el que arranca la empresa. Máquinas y luz en redes de prueba de trabajo: Bitcoin es una, no la única. Una ilustración de la zona de Oslo (NO1) del 29 de noviembre de 2026 salía a pérdida solo con la luz.',
        slug: 'mining-costs',
      },
    ],
    comingTitle: 'Lo que no está abierto',
    coming: [
      'No hay una tabla de comisiones ni una lista de monedas admitidas.',
      'No hay custodia de cripto de clientes ni un producto de cloud mining.',
      'No decimos que la empresa esté autorizada, regulada o cubierta por un fondo de garantía de depósitos.',
      'Nadie pedirá la frase de recuperación de una cartera.',
    ],
    guidesTitle: 'Empieza por una pregunta',
    guidesIntro:
      'Las guías responden a preguntas reales y enlazan fuentes oficiales. Informan. No proponen comprar, hacer staking ni minar.',
    featured: ['start-trading-crypto', 'staking-and-risk', 'ethereum-staking'],
  },
  services: {
    title: 'Servicios previstos — KF Vess Valen',
    description:
      'El núcleo previsto es el trading y el staking. La minería es un complemento. Hoy no están abiertos, no tienen precio y no prometen un resultado.',
    h1: 'Servicios que prevemos ofrecer',
    lede: 'El núcleo es el trading y el staking. La minería es un complemento. Hoy no están abiertos. Nada de esta página es un precio, un producto o una invitación a enviar monedas. Noruega es el mercado de casa.',
    blocks: [
      {
        title: 'Trading',
        status: 'Núcleo · no abierto',
        paragraphs: [
          'Operar es comprar y vender, o cambiar un criptoactivo por otro. Puedes perder dinero. El apalancamiento puede acelerarlo. Las comisiones y el diferencial se quedan en cada operación.',
          'En Noruega y en el EEE, una empresa que guarda cripto de clientes o lo compra y vende por ellos suele necesitar una autorización CASP. La autorización no promete que el precio suba y no equivale a la garantía de los depósitos bancarios.',
          'KF Vess Valen no opera un mercado ni abre cuentas de trading. La guía habla de precauciones, no de un método para ganar dinero.',
        ],
        slugs: [
          { slug: 'start-trading-crypto', label: 'Cómo empezar con cuidado' },
          { slug: 'mining-staking-trading', label: 'En qué se diferencian trading, staking y minería' },
          { slug: 'crypto-rules-norway', label: 'Qué es una empresa autorizada' },
        ],
        extra: [{ path: 'research/simulated-trading', label: 'Investigación de trading simulado' }],
      },
      {
        title: 'Staking',
        status: 'Núcleo · no abierto',
        paragraphs: [
          'Un servicio de staking es un acuerdo en el que una empresa hace el trabajo técnico y tú aportas las monedas, a cambio de una comisión. La primera pregunta es quién guarda las claves de retiro. Ethereum es el caso habitual: su red principal no se mina.',
          'Si la empresa guarda las monedas o las claves, dependes de ella para recuperarlas. Las recompensas son estimaciones en la misma moneda, no un interés bancario. Hay bloqueos, slashing y riesgo de que la plataforma falle. Una tasa publicada por un exchange es variable y no está garantizada.',
          'KF Vess Valen todavía no lo ofrece. Si un servicio futuro custodia cripto de clientes, va después de una autorización CASP. Entonces la página dirá quién tiene las claves, la comisión, el plazo de salida y el enlace al registro.',
        ],
        slugs: [
          { slug: 'ethereum-staking', label: 'Ethereum no se mina: cómo funciona el staking de ETH' },
          { slug: 'staking-and-risk', label: 'Qué es el staking y cómo se puede perder dinero' },
          { slug: 'staking-service', label: 'Cómo funciona un servicio de staking' },
        ],
      },
      {
        title: 'Minería y alojamiento',
        status: 'Complemento · no abierto',
        paragraphs: [
          'La minería es un complemento, no el núcleo. Usa máquinas y electricidad en redes de prueba de trabajo. Bitcoin es una. Litecoin con Dogecoin, Kaspa y Ethereum Classic son otras. Ethereum no se mina.',
          'En un alojamiento serio eres dueño de una máquina identificable y pagas espacio y luz. KF Vess Valen no venderá un ingreso diario fijo. Una ilustración de la luz de empresa en la zona de Oslo (NO1), del 29 de noviembre de 2026, mostraba esos tres ejemplos a pérdida solo con la electricidad. No es una tarifa de esta empresa.',
          'Todavía no hay un centro ni un precio de la luz de esta empresa. Noruega tiene reglas propias de impuesto eléctrico, registro de centros de datos, ruido y urbanismo. Pueden cambiar.',
        ],
        slugs: [
          { slug: 'mining-costs', label: 'Qué cuesta la minería' },
          { slug: 'mining-in-norway', label: 'Alojar tu máquina o cloud mining, en Noruega' },
        ],
      },
    ],
    honestTitle: 'Lo que tiene que estar por escrito antes de abrir un servicio',
    honest: [
      'El nombre legal de la empresa y el país desde el que opera.',
      'Si guarda activos de clientes y quién controla las claves de retiro.',
      'Las comisiones, qué incluyen y si pueden cambiar.',
      'Cuánto tiempo puede quedar bloqueado el dinero y cómo sales si el operador deja de responder.',
      'Quién asume un slashing o una máquina parada.',
      'Si el servicio se ofrece en el EEE y la ley lo exige, la autorización CASP y un enlace al registro público. Mientras esa ficha no exista, esta empresa no se dirá autorizada.',
    ],
  },
  about: {
    title: 'Sobre KF Vess Valen',
    description:
      'KF Vess Valen es una empresa en formación en Hagan, junto a Oslo, de Vess Valen. Todavía no está autorizada por Finanstilsynet.',
    h1: 'Sobre KF Vess Valen',
    paragraphs: [
      'KF Vess Valen es la empresa que Vess Valen está formando en Hagan, en el área de Oslo, Noruega. La línea en noruego bajo el nombre — Kryptogruvedrift, trading og staking — se queda en el logo. Significa minería de cripto, trading y staking.',
      'Los servicios que se preparan como núcleo son el trading y el staking. La minería es un complemento secundario, no la línea con la que la empresa se presenta. Noruega es el mercado de casa. La empresa está en formación. Todavía no guarda cripto de clientes, no publica comisiones y no tiene una autorización CASP de MiCA de Finanstilsynet.',
      'Esta web existe para que las explicaciones sean públicas antes que el servicio. Las guías describen riesgos, normas de Noruega y de Europa, y las preguntas que conviene hacer a un proveedor. No son un anuncio ni un consejo personal.',
      'El sitio está en inglés, español, noruego bokmål, chino simplificado, vietnamita y ruso. Las páginas en chino informan a lectores de fuera de China continental. No ofrecen ni anuncian minería, trading o staking hacia allí.',
      'Si escribes a la empresa, usa la página de contacto. Nadie en KF Vess Valen te pedirá la frase de recuperación de una cartera.',
    ],
  },
  contact: {
    title: 'Contacto — KF Vess Valen',
    description:
      'Escribe a contacto@vessvalen.com. No hay formulario ni cuenta. No envíes la frase de recuperación de una cartera.',
    h1: 'Contacto',
    lede: 'Para una pregunta general, escribe por correo. No hay formulario, porque este sitio no tiene un servidor detrás. Escribir no abre una cuenta y no reserva un servicio.',
    emailCta: 'Escribir a contacto@vessvalen.com',
    points: [
      'La empresa está en Hagan, junto a Oslo, Noruega.',
      'Di de qué va la pregunta: una guía, un servicio futuro o una corrección.',
      'No envíes cripto a una dirección que veas en otro sitio dando por hecho que es de esta empresa. Esta web no publica ninguna dirección de depósito.',
      'La respuesta puede tardar. El correo no es un canal de urgencias.',
    ],
    seed: 'No envíes nunca la frase de recuperación, las claves privadas ni capturas de ellas. Un servicio serio no las necesita, y esta empresa no las pedirá.',
  },
  legal: {
    title: 'Aviso legal — KF Vess Valen',
    description:
      'KF Vess Valen está en formación y no tiene autorización CASP de Finanstilsynet. El sitio informa; no es un consejo financiero.',
    h1: 'Aviso legal',
    lede: 'Léelo antes de apoyarte en el resto del sitio. Está redactado el 29 de noviembre de 2026. Las leyes, los registros y los tipos cambian. Comprueba las páginas oficiales, o habla con un asesor, antes de actuar.',
    sections: [
      {
        h2: 'Quién publica el sitio',
        paragraphs: [
          'Este sitio lo publica KF Vess Valen, una empresa en formación. La persona responsable es Vess Valen, en Hagan, junto a Oslo, Noruega. El correo es contacto@vessvalen.com.',
          'La web está pensada para publicarse en https://vessvalen.com. Es un sitio estático. No toma pedidos y no guarda activos de clientes.',
        ],
      },
      {
        h2: 'Todavía no hay autorización CASP',
        paragraphs: [
          'La ley noruega de criptoactivos (kryptoeiendelsloven) está en vigor desde el 1 de julio de 2025 e incorpora el reglamento europeo MiCA. Quien preste en el EEE servicios como custodia, cambio o una plataforma de negociación, por lo general necesita una autorización CASP de Finanstilsynet y presencia física en el EEE.',
          'KF Vess Valen no tiene esa autorización. No figura como proveedor autorizado de servicios de criptoactivos. No debe describirse como regulada, licenciada o supervisada. Si más adelante se concede, esta página y las de servicios enlazarán la ficha del registro. Hasta entonces no se ofrece ningún servicio que exija autorización.',
          'Si un modelo futuro necesita o no esa autorización lo tiene que ver un abogado con el contrato real. Esta página no lo decide.',
        ],
        links: [
          { href: 'https://www.finanstilsynet.no/tema/kryptoeiendeler-mica/', label: 'Finanstilsynet — criptoactivos y MiCA' },
          {
            href: 'https://www.finanstilsynet.no/tema/kryptoeiendeler-mica/kryptoeiendelstjenesteytere-casp',
            label: 'Finanstilsynet — proveedores CASP',
          },
        ],
      },
      {
        h2: 'Información, no un consejo',
        paragraphs: [
          'Los artículos, las listas y las descripciones de servicios son información general. No son un consejo de inversión, fiscal o jurídico, ni una recomendación personal. No tienen en cuenta tu situación.',
          'El artículo 66 de MiCA exige que la información sobre criptoactivos sea leal, clara y no engañosa, y que se advierta del riesgo. Este sitio sigue ese criterio aunque la empresa aún no sea un proveedor autorizado.',
        ],
        links: [
          {
            href: 'https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-66-obligation-act-honestly-fairly',
            label: 'ESMA — artículo 66 de MiCA',
          },
        ],
      },
      {
        h2: 'Riesgo, y ningún resultado garantizado',
        paragraphs: [
          'El precio de un criptoactivo puede caer mucho, también hasta cero. Puedes perder parte o todo el dinero que uses. Las recompensas de staking, lo minado y el resultado de operar no están garantizados. Un porcentaje que veas en otro sitio no es una oferta de KF Vess Valen.',
          'El cripto no está cubierto por la garantía de depósitos bancarios de Noruega. Que otra empresa tenga autorización no significa que no puedas perder dinero.',
        ],
      },
      {
        h2: 'China continental',
        paragraphs: [
          'Avisos oficiales de 2021 en China continental tratan la minería de moneda virtual y los servicios de compraventa como actividades a restringir o eliminar. Las páginas en chino simplificado informan a lectores de fuera de China continental. No ofrecen, anuncian ni invitan a contratar minería, trading o staking dirigidos a China continental.',
        ],
        links: [
          {
            href: 'https://www.gov.cn/zhengce/zhengceku/2021-09/25/content_5639225.htm',
            label: 'Aviso sobre minería de moneda virtual (gov.cn, 2021)',
          },
          {
            href: 'https://www.gov.cn/zhengce/zhengceku/2021-10/08/content_5641404.htm',
            label: 'Aviso sobre riesgos de la compraventa (gov.cn, 2021)',
          },
        ],
      },
      {
        h2: 'Impuestos y otras normas',
        paragraphs: [
          'En Noruega, el cripto tributa por lo general. Las recompensas y lo minado suelen ser ingreso cuando se reciben, y vender o intercambiar puede generar una ganancia o una pérdida. El patrimonio puede entrar en el impuesto sobre la fortuna. Las guías enlazan a Skatteetaten. No calculan lo que te toca pagar.',
          'Fuera de Noruega las reglas son otras. Este sitio no da una cifra fiscal para otros países.',
        ],
        links: [
          {
            href: 'https://www.skatteetaten.no/en/person/taxes/get-the-taxes-right/shares-and-securities/about-shares-and-securities/digital-currency/tax-regulations-virtual-currency/',
            label: 'Skatteetaten — impuesto de la moneda virtual',
          },
        ],
      },
      {
        h2: 'Privacidad',
        paragraphs: [
          'Este sitio es estático. No hay cuentas ni formulario. No pone cookies de analítica y no vende datos personales, porque el sitio no los recoge.',
          'Si escribes a contacto@vessvalen.com, el mensaje lo gestionan tu proveedor de correo y el buzón de la empresa. No incluyas la frase de recuperación, claves privadas ni copias de documentos de identidad.',
          'El alojamiento es un sitio estático. El proveedor de hosting puede tratar registros técnicos, como direcciones IP, según sus propias condiciones. KF Vess Valen no usa esos registros para perfiles comerciales.',
        ],
      },
      {
        h2: 'Enlaces externos y cambios',
        paragraphs: [
          'Los enlaces a Finanstilsynet, Skatteetaten, ethereum.org, bitcoin.org y otros sitios salen de esta web. Esas organizaciones no respaldan a KF Vess Valen. Si una guía menciona otra empresa, es un hecho fechado, no una recomendación.',
          'Las páginas pueden actualizarse si cambia una norma o un hecho de la empresa. La fecha de una guía es la de ese texto. Si algún día se abre un servicio, la página sustituirá el «no abierto» por condiciones que se puedan comprobar. Este aviso se actualizará a la vez.',
        ],
      },
    ],
  },
  learn: {
    title: 'Guías — KF Vess Valen',
    description:
      'Guías de trading y staking primero; la minería, como complemento. Impuestos y normas de Noruega. Sin ganancias prometidas.',
    h1: 'Guías',
    lede: 'Catorce guías. Primero el trading y el staking. La minería va después, como complemento. Empieza por la pregunta que tienes.',
    untranslated: 'Aún no está traducida. La guía completa está en inglés.',
    readEnglish: 'Leer en inglés',
    faq: 'Preguntas y respuestas',
    sources: 'Fuentes',
    related: 'Guías relacionadas',
    updated: 'Actualizado',
    minutes: '{n} min de lectura',
    groups: {
      core: 'Trading y staking',
      reference: 'Normas, impuestos y cómo elegir',
      mining: 'Minería, como complemento',
    },
  },
  research: {
    short: 'Trading simulado',
    title: 'Investigación de trading simulado — KF Vess Valen',
    description:
      'Probamos estrategias automáticas de cripto y de acciones y ETF de EE. UU. solo con dinero simulado. Sin clientes, sin señales y sin bots a la venta.',
    h1: 'Investigación de trading automático, solo en simulación',
    lede: 'KF Vess Valen prueba y valora estrategias automáticas de trading de cripto y de acciones y ETF de Estados Unidos. El trabajo usa solo dinero simulado. No hay fondos reales y no hay dinero de clientes. Todo resultado es simulado.',
    whatTitle: 'Qué hacemos',
    what: [
      'Un equipo pequeño de asistentes de inteligencia artificial hace el trabajo. Prueban ideas en un entorno simulado, también llamado paper trading. Nada de ese entorno es una orden real, y nada se envía a un cliente.',
    ],
    rolesTitle: 'Quién hace el trabajo',
    roles: [
      'Un coordinador, que mantiene el orden del trabajo.',
      'Un explorador de mercado, que mira información pública.',
      'Un analista, que lee lo que trae el explorador.',
      'Un estratega, que escribe la hipótesis que se va a probar.',
      'Un controlador de riesgo, que revisa los límites antes de la prueba en papel.',
      'Un operador solo de simulación, que coloca órdenes simuladas y nada más.',
    ],
    whyTitle: 'Por qué lo hacemos',
    why: [
      'El objetivo es aprender, medir el riesgo y crear disciplina antes de ofrecer cualquier servicio real. Una simulación muestra cómo se comporta una regla escrita. No es un pronóstico de lo que pasaría con dinero real.',
    ],
    notTitle: 'Qué no hacemos',
    not: [
      'No operamos para clientes.',
      'No gestionamos dinero.',
      'No damos señales ni consejo de inversión.',
      'No vendemos bots de trading.',
      'Los resultados simulados no predicen los resultados reales.',
    ],
    processTitle: 'Nuestro proceso',
    process: [
      'Escribir una hipótesis: qué se supone que hace la estrategia y qué demostraría que ha fallado.',
      'Hacer una prueba en papel, solo con dinero simulado.',
      'Revisar el riesgo: qué puede salir mal y qué no cubrió la prueba.',
      'Dejar el resultado por escrito. La nota registra la prueba. No es una afirmación de resultados, y esta página no da cifras.',
    ],
    rulesTitle: 'Autorización',
    rules: [
      'KF Vess Valen es una empresa en formación. No tiene una autorización CASP de MiCA de Finanstilsynet. Esta investigación no es un servicio de trading.',
      'Cualquier servicio futuro que operara para clientes, o guardara sus activos, necesitaría la autorización que exige la ley. Esa autorización no existe hoy, y esta página no ofrece el servicio.',
    ],
    faqTitle: 'Preguntas y respuestas',
    faqs: [
      {
        q: '¿Puedo usar vuestros bots de trading?',
        a: 'No. No como servicio. Los asistentes trabajan dentro de una simulación. No hay un bot que entregar, y nada de esta página es una invitación a enviar dinero o a abrir una cuenta.',
      },
      {
        q: '¿Operáis con dinero de clientes?',
        a: 'No. Las pruebas usan solo dinero simulado. No hay fondos reales y no interviene dinero de clientes. KF Vess Valen no abre cuentas de trading.',
      },
      {
        q: '¿Los resultados simulados dicen qué pasaría con dinero real?',
        a: 'No. Una prueba en papel deja fuera costes, retrasos y errores que aparecen cuando se envían órdenes reales. Los resultados simulados no predicen los reales. Esta página no da cifras de resultados.',
      },
      {
        q: '¿Estáis autorizados para ofrecer trading?',
        a: 'No. KF Vess Valen está en formación y no tiene una autorización CASP de MiCA de Finanstilsynet. Cualquier servicio real futuro necesitaría la autorización exigida. Esta página es información, no un consejo de inversión.',
      },
    ],
  },
  notFound: {
    title: 'Página no encontrada',
    lede: 'Esa dirección no está en este sitio. Elige un idioma para ir al inicio.',
  },
};
