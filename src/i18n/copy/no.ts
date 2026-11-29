import type { Copy } from '../types';

export const no: Copy = {
  nav: {
    home: 'Hjem',
    services: 'Tjenester',
    learn: 'Guider',
    about: 'Om oss',
    contact: 'Kontakt',
    legal: 'Juridisk',
    menu: 'Meny',
    language: 'Språk',
    skip: 'Hopp til innhold',
  },
  footer: {
    risk: 'Kryptoaktiva svinger. Du kan tape noe eller alt. Belønninger er ikke garantert. Dette nettstedet er generell informasjon, ikke investerings-, skatte- eller juridisk råd.',
    formation:
      'KF Vess Valen er under etablering og har ennå ikke MiCA CASP-tillatelse fra Finanstilsynet.',
  },
  riskBox: {
    title: 'Risiko',
    body: 'Du kan tape noe eller alt av pengene du bruker. Staking-belønning, det du miner, og resultatet av handel er ikke garantert. Krypto er ikke vernet som et bankinnskudd. Siden informerer. Den anbefaler ikke kjøp, salg, staking eller mining.',
  },
  home: {
    title: 'KF Vess Valen — trading, staking og mining',
    description:
      'Kjernen er trading og staking. Mining er et tillegg. KF Vess Valen ved Oslo er under etablering og har ikke tillatelse ennå. Ingen lovet gevinst.',
    heroAlt: 'En glasskube med en lysende bitcoin laget av kretskort.',
    eyebrow: 'Hagan, ved Oslo · Norge',
    h1: 'Trading og staking først. Mining er et tillegg.',
    lede: 'KF Vess Valen planlegger å arbeide med kunder innen trading og staking. Mining er en sekundær linje, ikke hovedtjenesten. Selskapet er i en tidlig fase: ingen handelsdesk og ingen forvaring. Nettstedet forklarer forskjellen på de tre, hva som kan gå galt, og hva en seriøs tilbyder bør skrive ned før noen sender mynter.',
    ctaGuides: 'Les guidene',
    ctaContact: 'Kontakt',
    facts: [
      { label: 'Status', value: 'Under etablering' },
      { label: 'Tillatelse', value: 'Ingen CASP ennå' },
      { label: 'Hjemmemarked', value: 'Norge' },
    ],
    pillarsTitle: 'Tre aktiviteter. Ingen av dem er en sparekonto.',
    pillarsIntro:
      'Ordene selges ofte som om de var det samme produktet. Det er de ikke. Ingen av dem betaler en fast rente, og ingen fjerner muligheten for tap.',
    pillars: [
      {
        title: 'Trading',
        status: 'Kjerne · ikke åpen',
        body: 'Kjøp og salg kan gi tap, raskere hvis du bruker giring. Sidene her handler om å begynne varsomt. Det finnes ingen handelsdesk og ingen kundekonto på dette nettstedet.',
        slug: 'start-trading-crypto',
      },
      {
        title: 'Staking',
        status: 'Kjerne · ikke åpen',
        body: 'På proof-of-stake-nettverk låser eller delegerer du mynter og kan motta flere av samme mynt. Ethereum er hovedeksempelet: det kan ikke mines. Kursen kan falle, og plattformen kan svikte. En publisert sats er variabel og ikke garantert.',
        slug: 'ethereum-staking',
      },
      {
        title: 'Mining',
        status: 'Tillegg · ikke åpen',
        body: 'En sekundær linje, ikke tjenesten selskapet leder med. Maskiner og strøm på proof-of-work-nettverk. Bitcoin er ett av dem, ikke det eneste. En illustrasjon for Oslo-sonen (NO1) 29. november 2026 gikk med tap på strømmen alene.',
        slug: 'mining-costs',
      },
    ],
    comingTitle: 'Det som ikke er åpent',
    coming: [
      'Ingen offentlig prisliste og ingen liste over mynter.',
      'Ingen forvaring av kunders krypto, og ingen cloud mining-tjeneste.',
      'Ingen påstand om å være autorisert, regulert eller dekket av innskuddsgaranti.',
      'Ingen ber deg om gjenopprettingsfrasen til en lommebok.',
    ],
    guidesTitle: 'Start med et spørsmål',
    guidesIntro:
      'Guidene svarer på spørsmål folk faktisk stiller, og de peker til offisielle kilder. De er informasjon, ikke et forslag om å kjøpe, stake eller mine.',
    featured: ['start-trading-crypto', 'staking-and-risk', 'ethereum-staking'],
  },
  services: {
    title: 'Planlagte tjenester — KF Vess Valen',
    description:
      'Trading og staking er kjernen som planlegges. Mining er et tillegg. Ingenting er åpent, priset eller garantert.',
    h1: 'Tjenester vi planlegger å tilby',
    lede: 'Kjernen er trading og staking. Mining er et tillegg. Ingenting er åpent i dag. Ingenting på siden er en pris, et produkt eller en invitasjon til å sende mynter. Norge er hjemmemarkedet.',
    blocks: [
      {
        title: 'Trading',
        status: 'Kjerne · ikke åpen',
        paragraphs: [
          'Trading er å kjøpe og selge, eller bytte ett kryptoaktivum mot et annet. Du kan tape penger. Giring kan gjøre det raskere. Gebyr og spread trekkes fra hver handel.',
          'I Norge og EØS trenger et selskap som oppbevarer kunders krypto, eller kjøper og selger for dem, som regel CASP-tillatelse. Tillatelsen er ikke et løfte om at kursen stiger, og den er ikke det samme som innskuddsgarantien.',
          'KF Vess Valen driver ikke en markedsplass og tar ikke imot handelskontoer. Guiden handler om forsiktighet, ikke om en metode for å tjene penger.',
        ],
        slugs: [
          { slug: 'start-trading-crypto', label: 'Hvordan starte varsomt' },
          { slug: 'mining-staking-trading', label: 'Forskjellen på trading, staking og mining' },
          { slug: 'crypto-rules-norway', label: 'Hva et tillatt foretak er' },
        ],
        extra: [{ path: 'research/simulated-trading', label: 'Forskning på simulert handel' }],
      },
      {
        title: 'Staking',
        status: 'Kjerne · ikke åpen',
        paragraphs: [
          'En staking-tjeneste er en avtale der et selskap gjør det tekniske arbeidet og du stiller med myntene, mot et gebyr. Det første spørsmålet er hvem som holder uttaksnøklene. Ethereum er det folk vanligvis mener: hovednettet kan ikke mines.',
          'Hvis selskapet holder myntene eller nøklene, er du avhengig av selskapet for å få dem tilbake. Belønningen er et anslag i samme mynt, ikke bankrente. Bindingstid, slashing og svikt hos plattformen er reelle risikoer. En sats en børs publiserer, er variabel og ikke garantert.',
          'KF Vess Valen tilbyr ikke dette ennå. Hvis en senere tjeneste oppbevarer kunders krypto, kommer den etter en CASP-tillatelse. Siden skal da si hvem som har nøklene, gebyret, uttakstiden og lenken til registeret.',
        ],
        slugs: [
          { slug: 'ethereum-staking', label: 'Ethereum kan ikke mines: slik fungerer ETH-staking' },
          { slug: 'staking-and-risk', label: 'Hva staking er, og hvordan du kan tape' },
          { slug: 'staking-service', label: 'Slik fungerer en staking-tjeneste' },
        ],
      },
      {
        title: 'Mining og hosting',
        status: 'Tillegg · ikke åpen',
        paragraphs: [
          'Mining er et tillegg, ikke kjernen. Det bruker maskiner og strøm på proof-of-work-nettverk. Bitcoin er ett av dem. Litecoin med Dogecoin, Kaspa og Ethereum Classic er andre. Ethereum mines ikke.',
          'Seriøs hosting betyr at du eier en identifiserbar maskin og betaler for plass og strøm. KF Vess Valen skal ikke selge en fast daglig utbetaling. En illustrasjon for bedriftsstrøm i Oslo-sonen (NO1) 29. november 2026 viste tap på strømmen alene for de tre eksemplene. Det er ikke en pris fra dette selskapet.',
          'Det finnes ikke et anlegg eller en strømpris fra dette selskapet ennå. Norge har egne regler for elavgift, registrering av datasentre, støy og plan. Reglene kan endres.',
        ],
        slugs: [
          { slug: 'mining-costs', label: 'Hva mining koster' },
          { slug: 'mining-in-norway', label: 'Hosting av egen maskin, eller cloud mining, i Norge' },
        ],
      },
    ],
    honestTitle: 'Dette må stå skriftlig før en tjeneste åpner',
    honest: [
      'Selskapets juridiske navn og landet det driver fra.',
      'Om kundemidler oppbevares, og hvem som kontrollerer uttaksnøklene.',
      'Gebyrer, hva de dekker, og om de kan endres.',
      'Hvor lenge midler kan være låst, og hvordan du kommer ut hvis operatøren slutter å svare.',
      'Hvem som bærer slashing, eller en maskin som står stille.',
      'Hvis tjenesten tilbys i EØS og loven krever det: CASP-tillatelsen og en lenke til det offentlige registeret. Før den oppføringen finnes, omtaler ikke selskapet seg som autorisert.',
    ],
  },
  about: {
    title: 'Om KF Vess Valen',
    description:
      'KF Vess Valen er et selskap under etablering i Hagan ved Oslo, ved Vess Valen. Det har ennå ikke tillatelse fra Finanstilsynet.',
    h1: 'Om KF Vess Valen',
    paragraphs: [
      'KF Vess Valen er selskapet Vess Valen bygger i Hagan, i Osloområdet. Linjen under navnet — Kryptogruvedrift, trading og staking — blir stående på logoen. Den nevner mining, trading og staking.',
      'Tjenestene som forberedes som kjerne, er trading og staking. Mining er et sekundært tillegg, ikke linjen selskapet leder med. Norge er hjemmemarkedet. Selskapet er under etablering. Det oppbevarer ikke kunders krypto, det har ingen offentlig prisliste, og det har ikke MiCA CASP-tillatelse fra Finanstilsynet.',
      'Nettstedet finnes slik at forklaringene er offentlige før en tjeneste. Guidene beskriver risiko, norske og europeiske regler, og spørsmålene det er verdt å stille en tilbyder. De er ikke et salgsfremstøt og ikke personlig råd.',
      'Sidene er skrevet på engelsk, spansk, norsk bokmål, forenklet kinesisk, vietnamesisk og russisk. De kinesiske sidene er informasjon for lesere utenfor Fastlands-Kina. De tilbyr eller annonserer ikke mining, trading eller staking dit.',
      'Vil du skrive til selskapet, bruk kontaktsiden. Ingen hos KF Vess Valen ber om gjenopprettingsfrasen til en lommebok.',
    ],
  },
  contact: {
    title: 'Kontakt KF Vess Valen',
    description:
      'Send e-post til contacto@vessvalen.com. Det finnes ikke et skjema og ingen konto. Ikke send gjenopprettingsfrasen.',
    h1: 'Kontakt',
    lede: 'For et generelt spørsmål, skriv e-post. Det finnes ikke et skjema, fordi nettstedet ikke har en tjener bak seg. Å skrive åpner ikke en konto og reserverer ikke en tjeneste.',
    emailCta: 'Send e-post til contacto@vessvalen.com',
    points: [
      'Selskapet holder til i Hagan, ved Oslo.',
      'Skriv hva spørsmålet gjelder: en guide, en fremtidig tjeneste eller en rettelse.',
      'Ikke send krypto til en adresse du ser et annet sted og anta at den tilhører dette selskapet. Nettstedet publiserer ingen innskuddsadresse.',
      'Et svar kan ta tid. E-post er ikke en nødkanal.',
    ],
    seed: 'Send aldri gjenopprettingsfrasen, private nøkler eller skjermbilder av dem. En reell tjeneste trenger dem ikke, og dette selskapet ber ikke om dem.',
  },
  legal: {
    title: 'Juridisk merknad — KF Vess Valen',
    description:
      'KF Vess Valen er under etablering og har ikke CASP-tillatelse fra Finanstilsynet. Nettstedet er informasjon, ikke finansielt råd.',
    h1: 'Juridisk merknad',
    lede: 'Les dette før du støtter deg på resten av nettstedet. Teksten er skrevet 29. november 2026. Lover, registre og satser endres. Sjekk de offisielle sidene, eller snakk med en rådgiver, før du handler.',
    sections: [
      {
        h2: 'Hvem som utgir nettstedet',
        paragraphs: [
          'Nettstedet utgis av KF Vess Valen, et selskap under etablering. Ansvarlig person er Vess Valen, i Hagan ved Oslo. E-postadressen er contacto@vessvalen.com.',
          'Nettstedet er ment å ligge på https://vessvalen.com. Det er et statisk nettsted. Det tar ikke imot ordre og oppbevarer ikke kundemidler.',
        ],
      },
      {
        h2: 'Ingen CASP-tillatelse ennå',
        paragraphs: [
          'Kryptoeiendelsloven har gjeldt siden 1. juli 2025 og gjennomfører den europeiske MiCA-forordningen i norsk rett. Foretak som i EØS yter tjenester som forvaring, veksling eller drift av en handelsplattform, trenger som regel CASP-tillatelse fra Finanstilsynet og fysisk tilstedeværelse i EØS.',
          'KF Vess Valen har ikke den tillatelsen. Selskapet står ikke oppført som autorisert kryptoeiendelstjenesteyter. Det skal ikke omtales som regulert, lisensiert eller under tilsyn. Blir en tillatelse gitt senere, skal denne siden og tjenestesidene lenke til registeroppføringen. Inntil da tilbys ingen tjeneste som krever tillatelse.',
          'Om en fremtidig modell trenger tillatelse, er et spørsmål for en advokat ut fra den reelle avtalen. Denne siden avgjør det ikke.',
        ],
        links: [
          { href: 'https://www.finanstilsynet.no/tema/kryptoeiendeler-mica/', label: 'Finanstilsynet — kryptoeiendeler og MiCA' },
          {
            href: 'https://www.finanstilsynet.no/tema/kryptoeiendeler-mica/kryptoeiendelstjenesteytere-casp',
            label: 'Finanstilsynet — CASP-foretak',
          },
        ],
      },
      {
        h2: 'Informasjon, ikke råd',
        paragraphs: [
          'Artikler, sjekklister og tjenestebeskrivelser er generell informasjon. De er ikke investeringsråd, skatteråd, juridisk råd eller en personlig anbefaling. De tar ikke hensyn til din situasjon.',
          'MiCA artikkel 66 krever at informasjon om kryptoeiendeler er redelig, tydelig og ikke villedende, og at risikoen opplyses. Nettstedet følger den standarden selv om selskapet ennå ikke er et tillatt foretak.',
        ],
        links: [
          {
            href: 'https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mica/article-66-obligation-act-honestly-fairly',
            label: 'ESMA — MiCA artikkel 66',
          },
        ],
      },
      {
        h2: 'Risiko, og ingen garantert resultat',
        paragraphs: [
          'Prisen på kryptoaktiva kan falle kraftig, også til null. Du kan tape noe eller alt av pengene du bruker. Staking-belønning, mining og handelsresultat er ikke garantert. En prosent du ser et annet sted, er ikke et tilbud fra KF Vess Valen.',
          'Krypto dekkes ikke av den norske innskuddsgarantien. At et annet selskap har tillatelse, betyr ikke at du ikke kan tape penger.',
        ],
      },
      {
        h2: 'Fastlands-Kina',
        paragraphs: [
          'Offisielle meldinger fra 2021 i Fastlands-Kina behandler utvinning av virtuell valuta og tjenester for omsetning som aktivitet som skal begrenses eller avvikles. Sidene på forenklet kinesisk er informasjon for lesere utenfor Fastlands-Kina. De tilbyr, annonserer eller inviterer ikke til mining, trading eller staking rettet mot Fastlands-Kina.',
        ],
        links: [
          {
            href: 'https://www.gov.cn/zhengce/zhengceku/2021-09/25/content_5639225.htm',
            label: 'Melding om utvinning av virtuell valuta (gov.cn, 2021)',
          },
          {
            href: 'https://www.gov.cn/zhengce/zhengceku/2021-10/08/content_5641404.htm',
            label: 'Melding om risiko ved omsetning (gov.cn, 2021)',
          },
        ],
      },
      {
        h2: 'Skatt og andre regler',
        paragraphs: [
          'I Norge skattlegges krypto i hovedsak. Belønning og det du miner, er ofte inntekt når du mottar det, og salg eller bytte kan gi gevinst eller tap. Formue kan inngå i formuesskatten. Guidene lenker til Skatteetaten. De regner ikke ut hva du skylder.',
          'Reglene utenfor Norge er annerledes. Nettstedet oppgir ikke en skattesats for andre land.',
        ],
        links: [
          {
            href: 'https://www.skatteetaten.no/person/skatt/hjelp-til-riktig-skatt/aksjer-og-verdipapirer/om/virtuell-valuta/skatteregler---virtuell-valuta/',
            label: 'Skatteetaten — skatteregler for virtuell valuta',
          },
        ],
      },
      {
        h2: 'Personvern',
        paragraphs: [
          'Dette er et statisk nettsted. Det har ingen kontoer og ikke et kontaktskjema. Det setter ikke analyseinformasjonskapsler og selger ikke personopplysninger, fordi nettstedet selv ikke samler dem inn.',
          'Hvis du sender e-post til contacto@vessvalen.com, håndteres meldingen av e-postleverandøren din og av selskapets innboks. Ikke ta med gjenopprettingsfrase, private nøkler eller kopier av identitetsdokumenter.',
          'Nettstedet driftes som et statisk nettsted. Vertstjenesten kan behandle tekniske logger, som IP-adresser, etter egne vilkår. KF Vess Valen bruker ikke loggene til markedsprofiler.',
        ],
      },
      {
        h2: 'Eksterne lenker og endringer',
        paragraphs: [
          'Lenker til Finanstilsynet, Skatteetaten, ethereum.org, bitcoin.org og andre nettsteder forlater denne siden. De organisasjonene anbefaler ikke KF Vess Valen. Nevnes et annet selskap i en guide, er det et datert faktum, ikke en anbefaling.',
          'Sider kan oppdateres når en regel eller et faktum om selskapet endres. Datoen på en guide er datoen for den teksten. Hvis en tjeneste åpnes, erstatter tjenestesiden formuleringen «ikke åpen» med vilkår som kan kontrolleres. Denne merknaden oppdateres samtidig.',
        ],
      },
    ],
  },
  learn: {
    title: 'Guider — KF Vess Valen',
    description:
      'Guider om trading og staking først. Mining er et tillegg. Norsk skatt og europeiske regler. Ingen lovet gevinst.',
    h1: 'Guider',
    lede: 'Fjorten guider. Trading og staking kommer først. Mining står etterpå, som et tillegg. Start med spørsmålet du faktisk har.',
    untranslated: 'Ikke oversatt ennå. Hele guiden er på engelsk.',
    readEnglish: 'Les på engelsk',
    faq: 'Spørsmål og svar',
    sources: 'Kilder',
    related: 'Relaterte guider',
    updated: 'Oppdatert',
    minutes: '{n} min lesing',
    groups: {
      core: 'Trading og staking',
      reference: 'Regler, skatt og valg av tilbyder',
      mining: 'Mining, som et tillegg',
    },
  },
  research: {
    short: 'Simulert handel',
    title: 'Forskning på simulert handel — KF Vess Valen',
    description:
      'Vi tester automatiske strategier for krypto og amerikanske aksjer og ETF bare med simulerte penger. Ingen kundemidler, ingen signaler og ingen roboter til salgs.',
    h1: 'Forskning på automatisert handel, bare i simulering',
    lede: 'KF Vess Valen tester og vurderer automatiske handelsstrategier for krypto og for amerikanske aksjer og ETF-er. Arbeidet bruker bare simulerte penger. Ingen ekte midler brukes, og ingen kundepenger er med. Hvert resultat er simulert.',
    whatTitle: 'Hva vi gjør',
    what: [
      'Et lite lag av KI-assistenter gjør arbeidet. De tester ideer i et simulert miljø, også kalt paper trading. Ingenting der er en ekte ordre, og ingenting sendes til en kunde.',
    ],
    rolesTitle: 'Hvem som gjør arbeidet',
    roles: [
      'En koordinator, som holder orden på arbeidet.',
      'En markedspeider, som ser på offentlig markedsinformasjon.',
      'En analytiker, som leser det speideren kommer tilbake med.',
      'En strateg, som skriver hypotesen som skal testes.',
      'En risikokontrollør, som sjekker grensene før en papirtest kjøres.',
      'En operatør som bare handler på papir, og som legger inn simulerte ordrer og ingenting annet.',
    ],
    whyTitle: 'Hvorfor vi gjør dette',
    why: [
      'Målet er å lære, måle risiko og bygge disiplin før en ekte tjeneste tilbys. En simulering viser hvordan en nedskrevet regel oppfører seg. Den er ikke et varsel om hva som ville skjedd med ekte penger.',
    ],
    notTitle: 'Hva vi ikke gjør',
    not: [
      'Vi handler ikke for kunder.',
      'Vi forvalter ikke penger.',
      'Vi gir ikke handelssignaler eller investeringsråd.',
      'Vi selger ikke handelsroboter.',
      'Simulerte resultater sier ikke noe om ekte resultater.',
    ],
    processTitle: 'Slik går det for seg',
    process: [
      'Skriv en hypotese: hva strategien er ment å gjøre, og hva som ville vise at den feilet.',
      'Kjør en papirtest med bare simulerte penger.',
      'Gå gjennom risikoen: hva som kan gå galt, og hva testen ikke dekket.',
      'Skriv ned resultatet. Notatet beskriver testen. Det er ikke et resultatløfte, og denne siden oppgir ingen tall.',
    ],
    rulesTitle: 'Tillatelse',
    rules: [
      'KF Vess Valen er et selskap under etablering. Det har ikke MiCA CASP-tillatelse fra Finanstilsynet. Denne forskningen er ikke en handelstjeneste.',
      'En senere tjeneste som handlet for kunder, eller oppbevarte deres aktiva, ville trenge tillatelsen loven krever. Den tillatelsen finnes ikke i dag, og denne siden tilbyr ikke tjenesten.',
    ],
    faqTitle: 'Spørsmål og svar',
    faqs: [
      {
        q: 'Kan jeg bruke handelsbotene deres?',
        a: 'Nei. Ikke som en tjeneste. Assistentene arbeider inne i en simulering. Det finnes ingen bot å overlevere, og ingenting på siden er en invitasjon til å sende penger eller åpne en konto.',
      },
      {
        q: 'Handler dere med kundenes penger?',
        a: 'Nei. Testene bruker bare simulerte penger. Ingen ekte midler brukes, og ingen kundepenger er med. KF Vess Valen tar ikke imot handelskontoer.',
      },
      {
        q: 'Sier simulerte resultater hva som ville skjedd med ekte penger?',
        a: 'Nei. En papirtest utelater kostnader, forsinkelser og feil som dukker opp når ekte ordrer sendes. Simulerte resultater sier ikke noe om ekte resultater. Denne siden oppgir ingen resultattall.',
      },
      {
        q: 'Har dere tillatelse til å tilby handel?',
        a: 'Nei. KF Vess Valen er under etablering og har ikke MiCA CASP-tillatelse fra Finanstilsynet. En senere ekte tjeneste ville trenge den nødvendige tillatelsen. Denne siden er informasjon, ikke investeringsråd.',
      },
    ],
  },
  notFound: {
    title: 'Siden finnes ikke',
    lede: 'Den adressen er ikke på nettstedet. Velg et språk for å gå til forsiden.',
  },
};
