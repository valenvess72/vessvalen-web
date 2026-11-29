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
    title: 'KF Vess Valen — kryptogruvedrift, staking og trading',
    description:
      'KF Vess Valen i Hagan ved Oslo forklarer mining, staking og trading. Selskapet er under etablering og har ikke tillatelse ennå. Ingen lovet gevinst.',
    heroAlt: 'En glasskube med en lysende bitcoin laget av kretskort.',
    eyebrow: 'Hagan, ved Oslo · Norge',
    h1: 'Mining, staking og trading, med risikoen først.',
    lede: 'KF Vess Valen planlegger å arbeide med kunder innen kryptogruvedrift, staking og trading. Selskapet er i en tidlig fase. Nettstedet forklarer forskjellen på de tre, hva som kan gå galt, og hva en seriøs tilbyder bør skrive ned før noen sender mynter.',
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
        title: 'Mining',
        status: 'Planlagt',
        body: 'Maskiner og strøm gjør arbeidet på proof-of-work-nettverk som Bitcoin. Strøm og utstyr kan koste mer enn du mottar. Å eie en maskin er ikke det samme som å kjøpe en cloud mining-kontrakt.',
        slug: 'mining-costs',
      },
      {
        title: 'Staking',
        status: 'Planlagt',
        body: 'På proof-of-stake-nettverk låser eller delegerer du mynter og kan motta flere av samme mynt. Kursen kan falle, midlene kan være låst, en validator kan bli straffet, og plattformen kan svikte.',
        slug: 'staking-and-risk',
      },
      {
        title: 'Trading',
        status: 'Først forklaring',
        body: 'Kjøp og salg kan gi tap, raskere hvis du bruker giring. Sidene her handler om å begynne varsomt. Det finnes ingen handelsdesk på dette nettstedet.',
        slug: 'start-trading-crypto',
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
    featured: ['staking-and-risk', 'crypto-tax-norway', 'crypto-rules-norway'],
  },
  services: {
    title: 'Planlagte tjenester — KF Vess Valen',
    description:
      'Mining, staking og trading som KF Vess Valen planlegger senere. Ingenting er åpent, priset eller garantert.',
    h1: 'Tjenester vi planlegger å tilby',
    lede: 'Dette er aktivitetene KF Vess Valen vil arbeide med for kunder, med Norge som hjemmemarked. De er ikke åpne i dag. Ingenting på siden er en pris, et produkt eller en invitasjon til å sende mynter.',
    blocks: [
      {
        title: 'Staking',
        status: 'Ikke åpen',
        paragraphs: [
          'En staking-tjeneste er en avtale der et selskap gjør det tekniske arbeidet og du stiller med myntene, mot et gebyr. Det første spørsmålet er hvem som holder uttaksnøklene.',
          'Hvis selskapet holder myntene eller nøklene, er du avhengig av selskapet for å få dem tilbake. Belønningen er et anslag i samme mynt, ikke bankrente. Bindingstid, slashing og svikt hos plattformen er reelle risikoer.',
          'KF Vess Valen tilbyr ikke dette ennå. Når en tjeneste finnes, skal siden si om den er med forvaring, hvem som har nøklene, gebyret, uttakstiden, hvem som bærer slashing, og — hvis kunder i EØS er med — tillatelsen, med lenke til registeret hos Finanstilsynet.',
        ],
        slugs: [
          { slug: 'staking-and-risk', label: 'Hva staking er, og hvordan du kan tape' },
          { slug: 'staking-service', label: 'Slik fungerer en staking-tjeneste' },
          { slug: 'stake-bitcoin', label: 'Kan man stake bitcoin?' },
        ],
      },
      {
        title: 'Mining og hosting',
        status: 'Ikke åpen',
        paragraphs: [
          'Mining bruker spesialmaskiner og strøm. Seriøs hosting betyr at du eier en identifiserbar maskin, med modell og serienummer, og betaler for plass og strøm. En cloud mining-kontrakt selger som regel hashrate eller en lovet utbetaling, uten en maskin du kan se eller selge.',
          'Det finnes ikke ett svar på om mining «lønner seg». Det avhenger av maskinen, strømprisen der den står, vanskelighetsgraden og myntkursen. KF Vess Valen skal ikke selge en fast daglig utbetaling.',
          'Det finnes ikke et anlegg eller en strømpris fra dette selskapet ennå. Norge har egne regler for elavgift, registrering av datasentre, støy og plan. Reglene kan endres.',
        ],
        slugs: [
          { slug: 'mining-costs', label: 'Hva mining koster' },
          { slug: 'mining-in-norway', label: 'Hosting av egen maskin, eller cloud mining, i Norge' },
        ],
      },
      {
        title: 'Trading',
        status: 'Først forklaring',
        paragraphs: [
          'Trading er å kjøpe og selge, eller bytte ett kryptoaktivum mot et annet. Du kan tape penger. Giring kan gjøre det raskere. Gebyr og spread trekkes fra hver handel.',
          'I Norge og EØS trenger et selskap som oppbevarer kunders krypto, eller kjøper og selger for dem, som regel CASP-tillatelse. Tillatelsen er ikke et løfte om at kursen stiger, og den er ikke det samme som innskuddsgarantien.',
          'KF Vess Valen driver ikke en markedsplass og tar ikke imot handelskontoer. Guiden handler om forsiktighet, ikke om en metode for å tjene penger.',
        ],
        slugs: [
          { slug: 'start-trading-crypto', label: 'Hvordan starte varsomt' },
          { slug: 'mining-staking-trading', label: 'Forskjellen på mining, staking og trading' },
          { slug: 'crypto-rules-norway', label: 'Hva et tillatt foretak er' },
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
      'KF Vess Valen er selskapet Vess Valen bygger i Hagan, i Osloområdet. Linjen under navnet — Kryptogruvedrift, trading og staking — er det selskapet vil arbeide med.',
      'Planen er tjenester knyttet til de tre aktivitetene, med Norge som hjemmemarked og informasjon til lesere andre steder. Selskapet er under etablering. Det oppbevarer ikke kunders krypto, det har ingen offentlig prisliste, og det har ikke MiCA CASP-tillatelse fra Finanstilsynet.',
      'Nettstedet finnes slik at forklaringene er offentlige før en tjeneste. Guidene beskriver risiko, norske og europeiske regler, og spørsmålene det er verdt å stille en tilbyder. De er ikke et salgsfremstøt og ikke personlig råd.',
      'Sidene er skrevet på engelsk, spansk, norsk bokmål, forenklet kinesisk, vietnamesisk og russisk. De kinesiske sidene er informasjon for lesere utenfor Fastlands-Kina. De tilbyr eller annonserer ikke mining, trading eller staking dit.',
      'Vil du skrive til selskapet, bruk kontaktsiden. Ingen hos KF Vess Valen ber om gjenopprettingsfrasen til en lommebok.',
    ],
  },
  contact: {
    title: 'Kontakt KF Vess Valen',
    description:
      'Send e-post til valenvess@gmail.com. Det finnes ikke et skjema og ingen konto. Ikke send gjenopprettingsfrasen.',
    h1: 'Kontakt',
    lede: 'For et generelt spørsmål, skriv e-post. Det finnes ikke et skjema, fordi nettstedet ikke har en tjener bak seg. Å skrive åpner ikke en konto og reserverer ikke en tjeneste.',
    emailCta: 'Send e-post til valenvess@gmail.com',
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
          'Nettstedet utgis av KF Vess Valen, et selskap under etablering. Ansvarlig person er Vess Valen, i Hagan ved Oslo. E-postadressen er valenvess@gmail.com.',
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
          'Hvis du sender e-post til valenvess@gmail.com, håndteres meldingen av e-postleverandøren din og av selskapets innboks. Ikke ta med gjenopprettingsfrase, private nøkler eller kopier av identitetsdokumenter.',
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
      'Guider om staking, mining, trading, norsk skatt og europeiske regler. Ingen lovet gevinst.',
    h1: 'Guider',
    lede: 'Ti guider, skrevet ut fra spørsmål folk stiller før de låser mynter, kjøper en maskin eller handler. Hvis en guide ikke finnes på dette språket ennå, åpner lenken den engelske versjonen.',
    untranslated: 'Ikke oversatt ennå. Hele guiden er på engelsk.',
    readEnglish: 'Les på engelsk',
    faq: 'Spørsmål og svar',
    sources: 'Kilder',
    related: 'Relaterte guider',
    updated: 'Oppdatert',
    minutes: '{n} min lesing',
  },
  notFound: {
    title: 'Siden finnes ikke',
    lede: 'Den adressen er ikke på nettstedet. Velg et språk for å gå til forsiden.',
  },
};
