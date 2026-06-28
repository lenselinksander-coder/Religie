import { TimelineEvent, CosmologyAspect, RitualDetail, HolySpace, EcoRegulation } from "./types";

export const timelineEvents: TimelineEvent[] = [
  {
    year: "1357",
    title: "Majapahit Invloed & Larantuka",
    category: "pre-colonial",
    description: "Larantuka wordt veroverd door een Majapahit-vloot. Solor wordt in de Javaanse lofzang Negarakertagama vermeld als een afhankelijkheid van het Majapahit-rijk, wat vroege externe politieke en culturele invloeden introduceert.",
    source: "Negarakertagama / Rapportage"
  },
  {
    year: "1559",
    title: "Vroege Islamitische Aanwezigheid",
    category: "pre-colonial",
    description: "De Jezuïet Baltasar Diaz rapporteert over de aanwezigheid van een moskee op Solor. Dit toont aan dat de islam al stevig geworteld was in de regio nog vóór de algemene bekering van Java tot de islam.",
    source: "Rapportage Baltasar Diaz"
  },
  {
    year: "1561",
    title: "Aankomst van de Portugese Dominicanen",
    category: "missionary",
    description: "Portugese Dominicanen zetten voet aan wal op Solor. Dit markeert het begin van een eeuwenlange, diepgaande katholieke inculturatie. In plaats van een breuk, integreerde de lokale bevolking het katholicisme als een verdere ontvouwing van hun inheemse 'Agama Koda'.",
    source: "Koloniale geschiedschrijving"
  },
  {
    year: "1923",
    title: "Etnografisch Werk van Paul Arndt",
    category: "missionary",
    description: "De Duitse SVD-missionaris en antropoloog Paul Arndt begint zijn werk op Flores. Hij toont aan dat de inheemse religie geen onsamenhangend animisme is, maar een gestructureerd geloof. Beïnvloed door de 'Urmonotheismus'-theorie interpreteert hij Lera Wulan als een Hoogste Wezen.",
    source: "Paul Arndt SVD (Grammatik der Solor-Sprache, 1937)"
  },
  {
    year: "1928-1929",
    title: "Expeditie van Ernst Vatter",
    category: "academic",
    description: "Duitse antropoloog Ernst Vatter en zijn echtgenote Hannah bezoeken het gebied. Vatter introduceert de term 'Ata Kiwan' (mensen van het binnenland) in de literatuur en documenteert nauwgezet de rituele dorpen zoals Lewohala met haar 'korke' (clanhuis) en 'nubanara' (altaarstenen).",
    source: "Ernst Vatter Expeditie"
  },
  {
    year: "1989-1993",
    title: "Ikat-weefkunst & Offerplichten",
    category: "academic",
    description: "Antropologe Ruth Barnes nuanceert eerdere claims en toont aan dat de weefpatronen van traditionele textielen (ikat of mowa) op Adonara en Lembata diepe rituele en sociale betekenissen dragen, die direct verbonden zijn met de offerplichten aan Lera Wulan.",
    source: "Ruth Barnes Studies"
  },
  {
    year: "2012",
    title: "Start van het Jaarlijkse Lamahola-festival",
    category: "modern",
    description: "Het Lamahola-festival op Lembata wordt opgericht. Dit jaarlijkse culturele festival fungeert als een levend platform om de orale tradities, muziek, weefkunst en inheemse rituelen van de Lamaholot-cultuur over te dragen aan jongere generaties.",
    source: "Lembata Toerisme / Adat-archief"
  },
  {
    year: "Nov 2017",
    title: "Historische Erkenning door het Constitutionele Hof",
    category: "modern",
    description: "In een historische uitspraak erkent het Indonesische Constitutionele Hof inheemse geloofsovertuigingen (Penghayat Kepercayaan) officieel. Aanhangers van het Lera Wulan Tanah Ekan-geloof kunnen sindsdien hun eigen geloof registreren op hun nationale identiteitskaart.",
    source: "Indonesisch Constitutioneel Hof Uitspraak"
  },
  {
    year: "2019-2022",
    title: "Onderzoek naar Gemohing-solidariteit",
    category: "modern",
    description: "Veldstudies in Larantuka, Adonara en Solor tonen de kracht van 'Gemohing' (wederkerige arbeid en solidariteit). Er wordt vastgelegd hoe katholieke, protestantse en islamitische Lamaholot-leden elkaar actief helpen bij de bouw van kerken, moskeeën, huwelijken en begrafenissen.",
    source: "Sociologische veldstudies"
  },
  {
    year: "2021",
    title: "Ecologische Crisis & Kosmologische Waarschuwing",
    category: "modern",
    description: "Hevige overstromingen en stormen teisteren Adonara, waarbij 1.105 mensen dakloos worden. De gemeenschap interpreteert deze ramp niet als toeval, maar als een directe reactie van Ina Tana Ekan op het schenden van taboes en het commercialiseren van heilige bergwaterbronnen.",
    source: "Koda Kirin Ecologische Reconstructie"
  },
  {
    year: "2023",
    title: "Agama Koda Orale Systemen Gepubliceerd",
    category: "academic",
    description: "K.H. Tokan publiceert zijn referentiewerk over de 'Agama Koda'. Hiermee wordt het rijke, orale overleveringssysteem van de Koda Kirin voor het eerst systematisch en wetenschappelijk gedocumenteerd, waardoor het beschermd is tegen verlies.",
    source: "K.H. Tokan (Agama Koda, 2023)"
  },
  {
    year: "2026",
    title: "Ecotheologische Analyse van Wijaya & Mufti",
    category: "academic",
    description: "Onderzoekers Wijaya en Mufti analyseren de Koda Kirin-kosmologie als een vorm van ecotheologie (ekoteologi). Ze tonen aan dat Rera Wulan Tana Ekan functioneert als het moreel-ecologische model dat de menselijke omgang met land, bos en waterbronnen strikt reguleert.",
    source: "Wijaya & Mufti (2026)"
  }
];

export const cosmologyAspects: CosmologyAspect[] = [
  {
    name: "Ama Lera Wulan",
    role: "Hemelvader & Kosmische Waker",
    symbol: "Zon (Lera) en Maan (Wulan)",
    gender: "Mannelijk",
    concept: "Het actieve, transcendente hemelse principe dat de morele en kosmische orde bewaakt. Hij kijkt van boven toe en eist gerechtigheid en naleving van de adat-wetten.",
    attributes: [
      "Transcendentaal",
      "Morele orde bewaker",
      "Actief scheppend",
      "Zon- & Maanlicht",
      "Hemelse rechtspraak"
    ]
  },
  {
    name: "Ina Tanah Ekan",
    role: "Aardmoeder & Levensbron",
    symbol: "De Aardbodem (Tana/Tanah)",
    gender: "Vrouwelijk",
    concept: "Het immanente, passieve maar diep levensgevende principe dat de fysieke basis levert voor de mensheid. Zij voedt haar kinderen als een moeder, maar ervaart ook pijn als ze beschadigd of overgeëxploiteerd wordt.",
    attributes: [
      "Immanent",
      "Levensgevend & Voedend",
      "Passieve dragende kracht",
      "Aardbodem & Vruchtbaarheid",
      "Ecologische basis"
    ]
  },
  {
    name: "Ina Lefa (Moeder Oceaan)",
    role: "Maritieme Moedergodin",
    symbol: "De Zee, de Walvis & de Sterren",
    gender: "Vrouwelijk",
    concept: "Een specifieke, maritieme uitbreiding van Ina Tanah Ekan, diep verankerd in de walvisjagers-gemeenschap van Lamalera op Lembata. De zee is een heilige ruimte; walvissen (knato) zijn goddelijke giften of zendingen.",
    attributes: [
      "Maritieme kosmovisie",
      "Heilige oceaanruimte",
      "Walvissen als geschenken (knato)",
      "Gestuurd door Wuno Pito (Zevengesternte)",
      "Gemeenschappelijke visserij-ethiek"
    ]
  }
];

export const rituals: RitualDetail[] = [
  {
    name: "Bau Lolon",
    translation: "Het aanbieden van de drank (Libatie)",
    purpose: "Validatie van adat-ceremonies, herstel en bekrachtiging van de kosmische en sociale orde, en geschillenbeslechting.",
    location: "Lewotana (het dorpsplein of ceremoniële plek)",
    description: "Een uiterst heilig ritueel waarbij palmwijn (tuak) stapsgewijs wordt geofferd en gedronken. Het gesproken sacrale woord (Koda) krijgt hierdoor een bindend, magisch-religieus karakter.",
    stepsOrRoles: [
      "Geleid door de dorpsoudste (tua adat)",
      "1e slok: Aangeboden aan Lera Wulan Tanah Ekan als Opperwezen",
      "2e slok: Aangeboden aan de stichtende voorouders van de clan",
      "3e slok: Aangeboden aan de stichtende voorouders van de lewotana",
      "4e fase: De drank circuleert onder alle aanwezige gemeenschapsleden",
      "Bij landgeschillen wordt de eed Belu Witi Wuling toegevoegd als consensus ontbreekt"
    ]
  },
  {
    name: "Lodong Ana'",
    translation: "De zuivering van de nieuwe generatie",
    purpose: "Opname van een 40-dagen oude baby in de genealogische lijn van de vader en morele zuivering van spirituele geboortehitte.",
    location: "De binnenplaats (nama) van het clanhuis (korke/koke)",
    description: "Een intiem ritueel in de vroege ochtend. Er wordt een smeekbede gericht tot het Opperwezen om de baby te reinigen van morele smetten van de ouders en voorouders. Een jonge rode haan wordt geofferd.",
    stepsOrRoles: [
      "Geleid door de ceremoniële uitvoerder (raja tuang) en grootmoeder (kokak)",
      "Slachten van een jonge, volledig rode haan",
      "Wrijven van bloed op een jonge kokosnoot",
      "Uitvoeren van 'homak': kokoswater over het hoofd van baby en moeder gieten ('afkoelen' van spirituele hitte)",
      "Overhandigen van de traditionele, handgeweven ikat-doek door de grootmoeder"
    ]
  },
  {
    name: "Tuno Manuk",
    translation: "Het branden van de kip",
    purpose: "Jaarlijkse morele reiniging, herstel van spiritueel licht en verdeling van de rituele taken binnen de gemeenschap.",
    location: "Korke (het sacrale rituele centrum) van het bergdorp Demondei (Wulanggitang, op 800m hoogte)",
    description: "Een ritueel met een uiterst strikte sociale organisatie waarbij de taken verdeeld zijn over de vijf stichtende clans. Het sluit af met een gezamenlijke maaltijd voor mannen en een rituele schuldafwassing.",
    stepsOrRoles: [
      "Vastgelegde taken tussen 5 clans: Suku Bubun, Suku Narek, Suku Lagadoni, Suku Kayan, Suku Ariana",
      "Gezamenlijke ceremoniële maaltijd die uitsluitend door mannen wordt geconsumeerd",
      "Overhandigen van witte watten (Blaya Lodo) aan de adat-priester als symbool van afwassen van zonden",
      "Uitspreken van 'Welu mila rake, Pate mila rake': het wegwerpen van de duisternis en omarmen van het zuivere licht"
    ]
  },
  {
    name: "Roba Witi",
    translation: "Het herstel van de sociale gerechtigheid",
    purpose: "Oplossen van zware interpersoonlijke conflicten, diefstallen of grensgeschillen binnen de gemeenschap.",
    location: "Lewotobi-gemeenschap in het dorp Tuakepa (district Titehena)",
    description: "Een inheems rechtssysteem dat morele rechtspraak combineert met een verzoeningsceremonie. Het dwingt de schuldige partij tot volledige schadeherstel zonder toevlucht te nemen tot fysieke vergelding of uitsluiting.",
    stepsOrRoles: [
      "Bijeenkomst van de gehele dorpsgemeenschap en adat-leiders",
      "Analyseren van de morele en materiële schade",
      "Opleggen van herstelbetalingen/compensatie gebaseerd op adat-ethiek",
      "Uitvoeren van verzoeningsritueel om de sociale harmonie te herstellen",
      "Weerspiegelt de inheemse grondslag van de nationale Pancasila-filosofie (sociale rechtvaardigheid en consensus)"
    ]
  }
];

export const holySpaces: HolySpace[] = [
  {
    name: "Nuba Nara",
    meaning: "De Kosmische Navelstreng",
    physicalForm: "Megalithisch altaarcomplex in het hart van het dorp. De 'Nuba' is een langwerpige rechtopstaande menhir-steen, de 'Nara' bestaat uit platte stenen die de Nuba in een cirkel omringen.",
    spiritualRole: "De meest directe ontmoetingsplaats tussen de gemeenschap en Lera Wulan Tanah Ekan. De Nuba representeert het mannelijke aspect (Lagadoni) en de Nara het vrouwelijke aspect (Peni). Gebruikt voor regenaanroepen en oogstrituelen."
  },
  {
    name: "Korke Bale (of Koke Bale)",
    meaning: "Gemeenschapstempel / Clanhuis",
    physicalForm: "Een traditioneel, wandloos en open houten gebouw gesitueerd op het centrale dorpsplein (Namang of Neme).",
    spiritualRole: "Het open karakter symboliseert de onbelemmerde, directe ontmoeting tussen de gemeenschap en het Opperwezen. Het beheer en de constructie staan onder leiding van de Tanah Puang ('Heer van het Land')."
  },
  {
    name: "Ri'e Hikun Liman Wanan",
    meaning: "Het Huiselijke Altaar (Rechterhoek van het Huis)",
    physicalForm: "Een specifiek ingerichte heilige hoek ('rechterhoek van het huis') binnen elke traditionele gezinswoning.",
    spiritualRole: "Dient als het private communicatiemedium van de familie met Rera Wulan Tana Ekan. Hier worden de dagelijkse gebeden uitgesproken en kleine offers gebracht om de harmonie en gezondheid binnen het gezin te waarborgen."
  }
];

export const ecoRegulations: EcoRegulation[] = [
  {
    level: "1. Spirituele Regulatie",
    mechanism: "Rituelen, Taboes (Koda Kirin) & Kosmische Verboden",
    description: "Strikte kosmologische verboden op het destructief exploiteren van de natuur. Schending van deze taboes wordt direct gestraft door de natuur zelf (zoals de stormen op Adonara in 2021). Voor het bewerken van land wordt vergeving gevraagd aan de aarde.",
    example: "De plaatsing van de 'sukutera'-steen in het midden van een akker als rustplek voor Ema Oa (de tuingodheid) en de bede om vergeving alvorens de grond om te spitten."
  },
  {
    level: "2. Sociale Regulatie",
    mechanism: "Uku koda-gahin kirin (Consensusoverleg)",
    description: "Sociale bijeenkomsten en tradities die toezien op een rechtvaardige verdeling van oogstopbrengsten en gemeenschappelijke solidariteit (Gemohing). De atadiken-filosofie ('de goede mens') dient als het ethische kompas.",
    example: "Het 'Lako Wata'-gebruik: bij het rijpen van de mais is het expliciet toegestaan voor armlastige buren om te oogsten van andermans akker, een institutionalisering van solidariteit."
  },
  {
    level: "3. Ecologische Regulatie",
    mechanism: "Traditionele Landbouw & Seizoenssluitingen",
    description: "Praktische, ecologisch duurzame beheertechnieken die diep geïntegreerd zijn in het geloofssysteem om overexploitatie van land, bossen en zee tegen te gaan.",
    example: "Gelaagde polycultuurtelen, seizoensgebonden kustsluitingen om vissen te laten paaien, en tijdelijke bosmoratoria (verbod op houtkap)."
  }
];

export const administrativeStructure = [
  {
    level: "Formele Organisatie",
    keyFigures: "Guna Lera Wulan Dewa Tanah Ekan (Pinisepuh: Diro Kode, Voorzitter: Jago Rede, Secretaris: Mikael Migu, Penningmeester: Benediktus Bola)",
    region: "Sikka-regio: Kajowain, Waitui, Bokang/Hia, Panda/Pauklo, Mudebali, Watutene, Hikong, Natakoli, Buhegaha, etc.",
    role: "Officiële registratie en belangenbehartiging van de geloofsgemeenschap onder het Indonesische Ministerie van Cultuur (als Penghayat Kepercayaan)."
  },
  {
    level: "Communaal Adat-niveau",
    keyFigures: "Tanah Puang (Heer van het Land), Tua Adat (Adat-oudsten), Korke Bale (Gemeenschapstempel)",
    region: "Traditionele Lamaholot-dorpen op Flores, Adonara, Solor en Lembata",
    role: "Collectieve besluitvorming, inheemse rechtspraak, organisatie van grootschalige agrarische feesten en herstelrituelen."
  },
  {
    level: "Huiselijk & Privé-niveau",
    keyFigures: "Beruin (Eerstgeboren gezinshoofd), Ri'e Hikun Liman Wanan (Huisaltaar)",
    region: "Binnen de individuele traditionele gezinswoningen (Manuk Tou)",
    role: "Dagelijkse offergaven, voorouderverering op gezinsniveau en bescherming van de directe bloedlijn."
  }
];

export const soulAndEschatology = {
  souls: [
    {
      name: "Tuber",
      type: "De Mobiele Ziel",
      description: "De ziel die het lichaam tijdelijk kan verlaten tijdens dromen of ziekte. Bij de dood reist de tuber omhoog naar Lera Wulan, tenzij deze onderweg wordt verslonden door nitu (geesten) of menaka (heksen)."
    },
    {
      name: "Manger",
      type: "De Fysiek Gebonden Ziel",
      description: "De ziel die onlosmakelijk verbonden blijft met het fysieke lichaam tijdens het leven. Bij de dood verlaat de manger het lichaam om af te reizen naar het schaduwrijke land van de doden."
    }
  ],
  eschatologyJourney: [
    {
      stage: "1. Fysieke Dood",
      description: "De tuber en manger scheiden zich. Het lichaam (kamak of kakoh) keert terug naar de aarde."
    },
    {
      stage: "2. Rebirth levels",
      description: "Het universum bestaat uit meerdere niveaus. Bij de dood wordt men herboren op het niveau eronder. Na meerdere levenscycli voltooit de ziel deze opeenvolgende fasen."
    },
    {
      stage: "3. Transitie door Suba",
      description: "Op Lembata reizen de zielen van de overledenen eerst naar 'Suba' aan de zuidwestkust van het eiland om zich voor te bereiden."
    },
    {
      stage: "4. Aankomst in Tnepi",
      description: "Zielen bereiken hun definitieve bestemming in 'Tnepi', een atol ten zuidoosten van Lembata. Dit fungeert als het Lamaholot-equivalent van Nirvana voor degenen die geleefd hebben in overeenstemming met de kosmische orde."
    }
  ],
  spiritualBeings: [
    { name: "Nitu", role: "Natuurgeesten die boomtoppen, grote stenen, bronnen en holen bewonen." },
    { name: "Ile Woka", role: "De god van de heilige bergen." },
    { name: "Hari Botan", role: "De god van de zeeën." },
    { name: "Suanggi", role: "Kwaadaardige entiteiten die gemanipuleerd kunnen worden om schade te berokkenen." }
  ]
};

export const spaceOrientation = {
  title: "Het Kosmische Markersysteem van Lembata",
  terms: [
    { term: "Hikun teti", meaning: "Oost (waar de zon opkomt, verbonden met Lera)" },
    { term: "Wanan lali", meaning: "West (waar de zon ondergaat)" },
    { term: "Lein lai", meaning: "Noord" },
    { term: "Weran rae", meaning: "Zuid" },
    { term: "Uak tukan wai matan", meaning: "Het Centrum (de kosmische as, de dorpskern)" }
  ],
  description: "Dit kompasoriëntatiesysteem beschrijft de vijf windstreken en garandeert de fysieke veiligheid en spirituele integriteit van het dorp. Elk van deze hoeken wordt beschermd door spirituele wachters, waardoor de dorpskern (de as van het bestaan) gevrijwaard blijft van dreigingen."
};
