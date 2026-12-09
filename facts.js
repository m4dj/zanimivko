// Kategorije in vgrajene SVG ilustracije (če ni internetne povezave)
const CATEGORIES = [
  {
    id: "mesano",
    name: "Mešano",
    emoji: "🎲",
    color: "#ff7a59",
    bg: "rgba(255, 122, 89, 0.14)",
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="20" width="80" height="80" rx="20" fill="#FF7A59"/>
      <circle cx="42" cy="42" r="8" fill="white"/>
      <circle cx="78" cy="42" r="8" fill="white"/>
      <circle cx="60" cy="60" r="8" fill="white"/>
      <circle cx="42" cy="78" r="8" fill="white"/>
      <circle cx="78" cy="78" r="8" fill="white"/>
    </svg>`
  },
  {
    id: "narava",
    name: "Narava in živali",
    emoji: "🐾",
    color: "#10b981",
    bg: "rgba(16, 185, 129, 0.14)",
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="72" r="24" fill="#10B981"/>
      <circle cx="32" cy="48" r="10" fill="#10B981"/>
      <circle cx="50" cy="34" r="10" fill="#10B981"/>
      <circle cx="70" cy="34" r="10" fill="#10B981"/>
      <circle cx="88" cy="48" r="10" fill="#10B981"/>
    </svg>`
  },
  {
    id: "vesolje",
    name: "Vesolje",
    emoji: "🚀",
    color: "#6366f1",
    bg: "rgba(99, 102, 241, 0.14)",
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="60" r="28" fill="#6366F1"/>
      <ellipse cx="60" cy="60" rx="52" ry="14" transform="rotate(-20 60 60)" stroke="#FBBF24" stroke-width="8"/>
      <circle cx="92" cy="28" r="5" fill="#FBBF24"/>
      <circle cx="24" cy="86" r="4" fill="#FBBF24"/>
    </svg>`
  },
  {
    id: "tehnologija",
    name: "Tehnologija",
    emoji: "💻",
    color: "#0ea5e9",
    bg: "rgba(14, 165, 233, 0.14)",
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="24" y="34" width="72" height="58" rx="14" fill="#0EA5E9"/>
      <rect x="55" y="16" width="10" height="18" rx="5" fill="#0284C7"/>
      <circle cx="60" cy="14" r="6" fill="#FBBF24"/>
      <circle cx="44" cy="58" r="8" fill="white"/>
      <circle cx="76" cy="58" r="8" fill="white"/>
      <rect x="44" y="74" width="32" height="6" rx="3" fill="white"/>
    </svg>`
  },
  {
    id: "geografija",
    name: "Geografija in kraji",
    emoji: "🌍",
    color: "#f59e0b",
    bg: "rgba(245, 158, 11, 0.15)",
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="60" r="42" fill="#38BDF8"/>
      <path d="M40 35C52 30 68 38 62 52C56 64 42 58 38 48C36 42 36 37 40 35Z" fill="#22C55E"/>
      <path d="M68 62C78 58 90 66 86 80C82 90 68 92 62 82C58 74 62 65 68 62Z" fill="#22C55E"/>
    </svg>`
  },
  {
    id: "dinozavri",
    name: "Dinozavri in preteklost",
    emoji: "🦕",
    color: "#84cc16",
    bg: "rgba(132, 204, 22, 0.16)",
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M35 88C35 62 48 48 68 48C82 48 92 58 92 72V88H76V74H52V88H35Z" fill="#84CC16"/>
      <path d="M68 50L78 24C80 18 88 18 92 22C96 26 92 34 86 34H78" stroke="#84CC16" stroke-width="14" stroke-linecap="round"/>
      <circle cx="88" cy="25" r="3" fill="#1F2937"/>
    </svg>`
  },
  {
    id: "telo",
    name: "Človeško telo",
    emoji: "🧠",
    color: "#ec4899",
    bg: "rgba(236, 72, 153, 0.14)",
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M60 96C60 96 22 72 22 45C22 31 33 22 45 22C52 22 57 26 60 31C63 26 68 22 75 22C87 22 98 31 98 45C98 72 60 96 60 96Z" fill="#EC4899"/>
    </svg>`
  },
  {
    id: "rekordi",
    name: "Svetovni rekordi",
    emoji: "🏆",
    color: "#a855f7",
    bg: "rgba(168, 85, 247, 0.14)",
    svg: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M38 26H82V52C82 65 72 74 60 74C48 74 38 65 38 52V26Z" fill="#FBBF24"/>
      <rect x="54" y="74" width="12" height="16" fill="#F59E0B"/>
      <rect x="40" y="90" width="40" height="10" rx="5" fill="#A855F7"/>
      <path d="M38 34H26C26 48 32 54 38 54" stroke="#FBBF24" stroke-width="6" stroke-linecap="round"/>
      <path d="M82 34H94C94 48 88 54 82 54" stroke="#FBBF24" stroke-width="6" stroke-linecap="round"/>
    </svg>`
  }
];

// Baza 105 zanimivih dejstev (15 na vsako od 7 tematskih kategorij)
const FACTS = [
  // =========================================================
  // 1. NARAVA IN ŽIVALI (15)
  // =========================================================
  {
    id: "nat-1",
    category: "narava",
    title: "Srce veliko kot majhen avto!",
    text: "Modri kit je največja žival, ki je kdaj živela na Zemlji. Njegovo srce tehta okoli 180 kilogramov in je veliko približno kot manjši avtomobil, njegov jezik pa tehta toliko kot odrasel slon!",
    wikiTopic: "Blue_whale",
    soundType: "whale",
    sourceName: "National Geographic Kids (EN)",
    sourceUrl: "https://kids.nationalgeographic.com/animals/mammals/facts/blue-whale"
  },
  {
    id: "nat-2",
    category: "narava",
    title: "Tri srca in modra kri",
    text: "Hobotnica ima kar tri srca! Dve srci črpata kri do škrg, tretje pa po preostalem telesu. Njena kri ni rdeča, ampak modra, ker za prenos kisika uporablja baker namesto železa.",
    wikiTopic: "Octopus",
    soundType: "bubbles",
    sourceName: "Smithsonian Ocean (EN)",
    sourceUrl: "https://ocean.si.edu/ocean-life/invertebrates/octopus"
  },
  {
    id: "nat-3",
    category: "narava",
    title: "Čebelji ples in hitra krila",
    text: "Medonosna čebela med letom zamahne s krili približno 200-krat v eni sami sekundi! Ko najde polje z veliko cvetlicami, drugim čebelam v panju s posebnim plesom pokaže točno pot.",
    wikiTopic: "Honey_bee",
    soundType: "bee",
    sourceName: "National Geographic (EN)",
    sourceUrl: "https://www.nationalgeographic.com/animals/invertebrates/facts/honeybee"
  },
  {
    id: "nat-4",
    category: "narava",
    title: "Prstni odtisi koal",
    text: "Koale imajo na tačkah prstne odtise, ki so presenetljivo podobni človeškim! So tako edinstveni in podrobni, da bi jih celo strokovnjaki pod mikroskopom le s težavo ločili od naših.",
    wikiTopic: "Koala",
    soundType: "leaves",
    sourceName: "Britannica (EN)",
    sourceUrl: "https://www.britannica.com/animal/koala"
  },
  {
    id: "nat-5",
    category: "narava",
    title: "Zakaj so flamingi rožnati?",
    text: "Mladiči flamingov se izvalijo s sivim ali belim perjem. Značilno rožnato barvo dobijo šele pozneje zaradi svoje hrane – jedo namreč drobne rakce in alge, ki vsebujejo naravno rdeče-oranžno barvilo.",
    wikiTopic: "Flamingo",
    soundType: "bird",
    sourceName: "San Diego Zoo Wildlife Alliance (EN)",
    sourceUrl: "https://animals.sandiegozoo.org/animals/flamingo"
  },
  {
    id: "nat-6",
    category: "narava",
    title: "Morske vidre se držijo za tačke",
    text: "Ko morske vidre spijo na valovih oceana, se pogosto primejo za tačke, da jih morski tok ne bi ločil! Včasih se tudi ovijejo v morske alge, ki delujejo kot pravo sidro.",
    wikiTopic: "Sea_otter",
    soundType: "water",
    sourceName: "National Geographic Kids (EN)",
    sourceUrl: "https://kids.nationalgeographic.com/animals/mammals/facts/sea-otter"
  },
  {
    id: "nat-7",
    category: "narava",
    title: "Vijoličen jezik žirafe",
    text: "Žirafin jezik je dolg kar okoli 45 centimetrov in je temno modro-vijolične barve! Temna barva ga varuje pred sončnimi opeklinami, ko žirafa ves dan smuka listje z vrhov dreves.",
    wikiTopic: "Giraffe",
    soundType: "leaves",
    sourceName: "San Diego Zoo (EN)",
    sourceUrl: "https://animals.sandiegozoo.org/animals/giraffe"
  },
  {
    id: "nat-8",
    category: "narava",
    title: "Žival s kvadratnimi kakci!",
    text: "Avstralski vombat je edina znana žival na svetu, ki kaka v obliki kock! Tako se njegovi kakci ne skotalijo s skal in hlodov, ampak ostanejo na mestu in označijo njegov dom.",
    wikiTopic: "Wombat",
    soundType: "pop",
    sourceName: "National Geographic (EN)",
    sourceUrl: "https://www.nationalgeographic.com/animals/mammals/facts/common-wombat"
  },
  {
    id: "nat-9",
    category: "narava",
    title: "Sokol selec – nebesna raketa",
    text: "Sokol selec je najhitrejša žival na svetu v zraku! Ko se z višine strmo požene proti plenu, lahko doseže hitrost več kot 320 kilometrov na uro.",
    wikiTopic: "Peregrine_falcon",
    soundType: "whoosh",
    sourceName: "Cornell Lab of Ornithology (EN)",
    sourceUrl: "https://www.allaboutbirds.org/guide/Peregrine_Falcon"
  },
  {
    id: "nat-10",
    category: "narava",
    title: "Sova ne more premikati oči",
    text: "Oči sove so oblikovane kot majhni daljnogledi in so trdno pritrjene v lobanji, zato ne more pogledati postrani. Namesto tega lahko glavo obrne skoraj v celoten krog – kar za 270 stopinj!",
    wikiTopic: "Owl",
    soundType: "owl",
    sourceName: "Audubon (EN)",
    sourceUrl: "https://www.audubon.org/news/how-owls-twist-their-heads-almost-360-degrees"
  },
  {
    id: "nat-11",
    category: "narava",
    title: "Živa električna baterija",
    text: "Električna jegulja iz Južne Amerike ima v telesu na tisoče posebnih celic, ki delujejo kot baterija. Zmore ustvariti močan električni sunek več kot 600 voltov – dovolj, da prežene velike plenilce!",
    wikiTopic: "Electric_eel",
    soundType: "zap",
    sourceName: "Smithsonian Magazine (EN)",
    sourceUrl: "https://www.smithsonianmag.com/"
  },
  {
    id: "nat-12",
    category: "narava",
    title: "Metulji okušajo s tačkami",
    text: "Ko metulj pristane na cvetu ali sadju, takoj ve, ali je hrana okusna – senzorji za okus so namreč na njegovih stopalih! Tako z enim dotikom preveri, ali je cvet poln sladkega nektarja.",
    wikiTopic: "Butterfly",
    soundType: "sparkle",
    sourceName: "American Museum of Natural History (EN)",
    sourceUrl: "https://www.amnh.org/"
  },
  {
    id: "nat-13",
    category: "narava",
    title: "Lenivec zadrži dih dlje kot delfin",
    text: "Čeprav je lenivec na drevesih izjemno počasen, je v vodi odličen plavalec. Svoj srčni utrip lahko upočasni za dve tretjini in pod vodo zadrži dih kar do 40 minut – dlje kot delfin!",
    wikiTopic: "Sloth",
    soundType: "bubbles",
    sourceName: "BBC Wildlife / Wikipedia (EN)",
    sourceUrl: "https://en.wikipedia.org/wiki/Sloth"
  },
  {
    id: "nat-14",
    category: "narava",
    title: "Delfini imajo svoja imena",
    text: "Velike pliskavke uporabljajo posebne žvižge, ki so kot prava imena! Vsak delfin ima svoj edinstven žvižg, s katerim se predstavi drugim in s katerim ga pokličejo prijatelji ali mama.",
    wikiTopic: "Bottlenose_dolphin",
    soundType: "dolphin",
    sourceName: "National Geographic (EN)",
    sourceUrl: "https://www.nationalgeographic.com/animals/mammals/facts/bottlenose-dolphin"
  },
  {
    id: "nat-15",
    category: "narava",
    title: "Kamele imajo troje vek",
    text: "Da jih v puščavi ne bi motil leteči pesek, imajo kamele kar tri veke na vsakem očesu! Dve imata dolge trepalnice, tretja pa je prozorna kot očala in jim omogoča, da vidijo tudi v peščeni nevihti.",
    wikiTopic: "Camel",
    soundType: "wind",
    sourceName: "Britannica (EN)",
    sourceUrl: "https://www.britannica.com/animal/camel"
  },

  // =========================================================
  // 2. VESOLJE (15)
  // =========================================================
  {
    id: "ves-1",
    category: "vesolje",
    title: "Planet, ki se vrti v drugo smer",
    text: "Venera se vrti okoli svoje osi v nasprotni smeri kot večina drugih planetov v našem Osončju. Če bi stal na Veneri, bi videl Sonce vziti na zahodu in zaiti na vzhodu!",
    wikiTopic: "Venus",
    nasaQuery: "Venus planet surface",
    soundType: "space",
    sourceName: "NASA Science (EN)",
    sourceUrl: "https://science.nasa.gov/venus/"
  },
  {
    id: "ves-2",
    category: "vesolje",
    title: "Saturn bi lebdel na vodi",
    text: "Saturn je ogromen plinasti planet, a je njegova povprečna gostota manjša od gostote vode! Če bi nekje v vesolju obstajal dovolj velik bazen z vodo, bi Saturn plaval na površini kot velikanska žoga.",
    wikiTopic: "Saturn",
    nasaQuery: "Saturn rings Cassini",
    soundType: "space",
    sourceName: "NASA Solar System (EN)",
    sourceUrl: "https://science.nasa.gov/saturn/"
  },
  {
    id: "ves-3",
    category: "vesolje",
    title: "Koliko Zemelj gre v Sonce?",
    text: "Naše Sonce je tako ogromno, da bi v njegovo notranjost lahko spravili približno 1,3 milijona planetov velikosti Zemlje! Predstavlja kar 99,8 % vse mase našega Osončja.",
    wikiTopic: "Sun",
    nasaQuery: "Sun solar flare SDO",
    soundType: "solar",
    sourceName: "NASA Space Place (EN)",
    sourceUrl: "https://spaceplace.nasa.gov/all-about-the-sun/"
  },
  {
    id: "ves-4",
    category: "vesolje",
    title: "Večni odtisi na Luni",
    text: "Odtisi škornjev astronavtov, ki so hodili po Luni, bodo tam ostali še milijone let! Na Luni namreč ni vetra, dežja ali tekoče vode, ki bi lahko zabrisala njihove sledi.",
    wikiTopic: "Apollo_11",
    nasaQuery: "Apollo 11 bootprint moon",
    soundType: "rocket",
    sourceName: "NASA Apollo Archive (EN)",
    sourceUrl: "https://www.nasa.gov/mission/apollo-11/"
  },
  {
    id: "ves-5",
    category: "vesolje",
    title: "Nevihta, večja od Zemlje",
    text: "Na Jupitru že več kot 300 let divja orjaški rdeči vihar, imenovan Velika rdeča pega. Ta nevihta je tako ogromna, da bi lahko vanjo brez težav pospravili celoten planet Zemljo!",
    wikiTopic: "Great_Red_Spot",
    nasaQuery: "Jupiter Great Red Spot",
    soundType: "storm",
    sourceName: "NASA Jupiter Exploration (EN)",
    sourceUrl: "https://science.nasa.gov/jupiter/"
  },
  {
    id: "ves-6",
    category: "vesolje",
    title: "Dan na Veneri je daljši od njenega leta",
    text: "Venera se okoli svoje osi vrti tako zelo počasi, da za en sam obrat (en dan) potrebuje 243 zemeljskih dni – to je več časa, kot ga potrebuje, da enkrat obkroži Sonce (225 dni)!",
    wikiTopic: "Atmosphere_of_Venus",
    nasaQuery: "Venus clouds Mariner",
    soundType: "space",
    sourceName: "NASA Space Place (EN)",
    sourceUrl: "https://spaceplace.nasa.gov/all-about-venus/"
  },
  {
    id: "ves-7",
    category: "vesolje",
    title: "Najvišja gora v Osončju je na Marsu",
    text: "Vulkan Olympus Mons na Marsu je največja znana gora v našem Osončju. V višino meri skoraj 22 kilometrov – to je približno trikrat več, kot je visok naš najvišji vrh na Zemlji, Mount Everest!",
    wikiTopic: "Olympus_Mons",
    nasaQuery: "Olympus Mons Mars",
    soundType: "rocket",
    sourceName: "NASA Mars Exploration (EN)",
    sourceUrl: "https://science.nasa.gov/mars/"
  },
  {
    id: "ves-8",
    category: "vesolje",
    title: "V vesolju vlada popolna tišina",
    text: "Zvok potrebuje zrak ali vodo, da lahko potuje do naših ušes. Ker je vesolje skoraj prazen prostor brez zraka, se tam ne sliši niti najmočnejša eksplozija – astronavti se v vesolju pogovarjajo prek radia!",
    wikiTopic: "Outer_space",
    nasaQuery: "Deep space stars Hubble",
    soundType: "space",
    sourceName: "NASA Space Place (EN)",
    sourceUrl: "https://spaceplace.nasa.gov/"
  },
  {
    id: "ves-9",
    category: "vesolje",
    title: "Na Neptunu morda dežujejo diamanti",
    text: "Globoko v notranjosti ledenih velikanov Urana in Neptuna sta pritisk in temperatura tako ekstremna, da se ogljik po mnenju znanstvenikov stisne v kristale in pada proti središču kot diamantni dež!",
    wikiTopic: "Neptune",
    nasaQuery: "Neptune planet Voyager",
    soundType: "sparkle",
    sourceName: "NASA Science (EN)",
    sourceUrl: "https://science.nasa.gov/neptune/"
  },
  {
    id: "ves-10",
    category: "vesolje",
    title: "Astronavti v vesolju zrastejo!",
    text: "Ker v breztežnosti na Mednarodni vesoljski postaji ni sile težnosti, ki bi pritiskala na hrbtenico, se ta rahlo raztegne. Astronavti tako v vesolju začasno zrastejo za okoli 3 do 5 centimetrov!",
    wikiTopic: "International_Space_Station",
    nasaQuery: "International Space Station orbit",
    soundType: "rocket",
    sourceName: "NASA Human Spaceflight (EN)",
    sourceUrl: "https://www.nasa.gov/international-space-station/"
  },
  {
    id: "ves-11",
    category: "vesolje",
    title: "Slavni komet, ki se vrača vsakih 76 let",
    text: "Halleyjev komet je kot vesoljski popotnik, ki mimo Zemlje prileti približno vsakih 75 do 76 let. Nazadnje smo ga videli leta 1986, naslednjič pa bo na našem nebu zasijal leta 2061!",
    wikiTopic: "Halley's_Comet",
    nasaQuery: "Halley comet",
    soundType: "whoosh",
    sourceName: "NASA Science (EN)",
    sourceUrl: "https://science.nasa.gov/solar-system/comets/1p-halley/"
  },
  {
    id: "ves-12",
    category: "vesolje",
    title: "Težko kot gora v eni sami žlički",
    text: "Nevtronske zvezde so ostanki ogromnih zvezd, ki so tako zelo stisnjeni, da bi ena sama čajna žlička njihove snovi na Zemlji tehtala več milijard ton – približno toliko kot velika gora!",
    wikiTopic: "Neutron_star",
    nasaQuery: "Crab Nebula neutron star",
    soundType: "boom",
    sourceName: "NASA Imagine the Universe (EN)",
    sourceUrl: "https://imagine.gsfc.nasa.gov/science/objects/neutron_stars1.html"
  },
  {
    id: "ves-13",
    category: "vesolje",
    title: "Zakaj je Mars rdeč?",
    text: "Marsu pravimo Rdeči planet, ker je njegovo površje prekrito s finim prahom iz železovega oksida. To je pravzaprav ista snov, kot je rja na starem železu!",
    wikiTopic: "Mars",
    nasaQuery: "Mars red planet",
    soundType: "wind",
    sourceName: "NASA Mars Exploration (EN)",
    sourceUrl: "https://science.nasa.gov/mars/facts/"
  },
  {
    id: "ves-14",
    category: "vesolje",
    title: "Luna se počasi oddaljuje od Zemlje",
    text: "Z natančnimi laserji so znanstveniki izmerili, da se Luna vsako leto od Zemlje oddalji za približno 3,8 centimetra – to je približno toliko, kot v enem letu zrastejo tvoji nohti!",
    wikiTopic: "Moon",
    nasaQuery: "Full Moon space",
    soundType: "space",
    sourceName: "NASA Moon (EN)",
    sourceUrl: "https://science.nasa.gov/moon/"
  },
  {
    id: "ves-15",
    category: "vesolje",
    title: "8 minut potovanja sončne svetlobe",
    text: "Svetloba potuje najhitreje v vesolju – kar 300.000 kilometrov vsako sekundo! Kljub temu je Sonce tako daleč, da njegov žarek do tvojih oči na Zemlji potuje približno 8 minut in 20 sekund.",
    wikiTopic: "Sunlight",
    nasaQuery: "Sun Earth sunlight",
    soundType: "solar",
    sourceName: "NASA Space Place (EN)",
    sourceUrl: "https://spaceplace.nasa.gov/"
  },

  // =========================================================
  // 3. TEHNOLOGIJA (15)
  // =========================================================
  {
    id: "teh-1",
    category: "tehnologija",
    title: "Prva računalniška miška je bila lesena!",
    text: "Prvo računalniško miško so v 60. letih prejšnjega stoletja izdelali iz majhnega lesenega kvadra. Imela je samo en rdeč gumb in dve kovinski kolesci na spodnji strani.",
    wikiTopic: "Computer_mouse",
    soundType: "click",
    sourceName: "Computer History Museum (EN)",
    sourceUrl: "https://www.computerhistory.org/revolution/input-output/14/350"
  },
  {
    id: "teh-2",
    category: "tehnologija",
    title: "Kamera, ki je gledala lonček za kavo",
    text: "Prvo spletno kamero na svetu so leta 1991 na Univerzi v Cambridgeu postavili samo zato, da so raziskovalci z računalnikov videli, ali je v skupni kuhinji še kaj kave in jim ni bilo treba hoditi po stopinjah zaman.",
    wikiTopic: "Trojan_Room_coffee_pot",
    soundType: "beep",
    sourceName: "University of Cambridge (EN)",
    sourceUrl: "https://www.cl.cam.ac.uk/coffee/qsf/coffee.html"
  },
  {
    id: "teh-3",
    category: "tehnologija",
    title: "Največji izdelovalec pnevmatik so kocke LEGO",
    text: "Podjetje LEGO vsako leto izdela več sto milijonov drobnih gumijastih pnevmatik za svoje avtomobilčke in tovornjake. Po številu izdelanih pnevmatik na leto so tako največji proizvajalec gum na svetu!",
    wikiTopic: "Lego",
    soundType: "pop",
    sourceName: "Guinness World Records (EN)",
    sourceUrl: "https://www.guinnessworldrecords.com/world-records/100991-largest-tyre-manufacturer-by-number-produced"
  },
  {
    id: "teh-4",
    category: "tehnologija",
    title: "Kralj za imenom Bluetooth",
    text: "Brezžična tehnologija Bluetooth je dobila ime po starem danskem kralju Haraldu Modrozobem (Harald Bluetooth), ki je združil sprta plemena – podobno kot danes Bluetooth povezuje telefone, slušalke in zvočnike.",
    wikiTopic: "Bluetooth",
    soundType: "chime",
    sourceName: "Bluetooth SIG (EN)",
    sourceUrl: "https://www.bluetooth.com/about-us/bluetooth-origin/"
  },
  {
    id: "teh-5",
    category: "tehnologija",
    title: "Prva programerka na svetu",
    text: "Prvi računalniški algoritem v zgodovini je že leta 1843 napisala britanska matematičarka Ada Lovelace – več kot sto let preden so zgradili prve moderne elektronske računalnike!",
    wikiTopic: "Ada_Lovelace",
    soundType: "computer",
    sourceName: "Britannica (EN)",
    sourceUrl: "https://www.britannica.com/biography/Ada-Lovelace"
  },
  {
    id: "teh-6",
    category: "tehnologija",
    title: "Trdi disk težek kot hladilnik",
    text: "Prvi trdi disk na svetu, ki je lahko shranil 1 gigabajt (1 GB) podatkov leta 1980, je bil velik kot velikanski hladilnik in težek več kot 250 kilogramov! Danes toliko podatkov brez težav shrani droben spominski čip.",
    wikiTopic: "Hard_disk_drive",
    soundType: "computer",
    sourceName: "Computer History Museum (EN)",
    sourceUrl: "https://www.computerhistory.org/"
  },
  {
    id: "teh-7",
    category: "tehnologija",
    title: "Zakaj računalniški napaki rečemo 'bug' (hrošč)?",
    text: "Leta 1947 so programerji v ogromnem računalniku našli pravega nočnega metuljčka, ki je zlezel v stikalo in povzročil napako! Prilepili so ga v dnevnik in zapisali: 'Prvi pravi primer najdenega hrošča.'",
    wikiTopic: "Software_bug",
    soundType: "bee",
    sourceName: "Smithsonian Institution (EN)",
    sourceUrl: "https://americanhistory.si.edu/collections/object/nmah_334663"
  },
  {
    id: "teh-8",
    category: "tehnologija",
    title: "Tvoj telefon je močnejši od rakete Apollo 11",
    text: "Navaden pametni telefon v žepu ima več milijonkrat več pomnilnika in računske moči, kot jo je imel računalnik v vesoljski ladji Apollo 11, ki je leta 1969 ponesla ljudi na Luno!",
    wikiTopic: "Apollo_Guidance_Computer",
    soundType: "rocket",
    sourceName: "NASA (EN)",
    sourceUrl: "https://www.nasa.gov/"
  },
  {
    id: "teh-9",
    category: "tehnologija",
    title: "QR kodo je navdihnila družabna igra",
    text: "Črno-bele kvadratke QR kode, ki jih skeniramo s telefonom, je leta 1994 na Japonskem izumil Masahiro Hara. Idejo za razporeditev črnih in belih pik je dobil med igranjem starodavne namizne igre Go!",
    wikiTopic: "QR_code",
    soundType: "beep",
    sourceName: "Britannica (EN)",
    sourceUrl: "https://www.britannica.com/technology/QR-code"
  },
  {
    id: "teh-10",
    category: "tehnologija",
    title: "E-pošta je starejša od svetovnega spleta",
    text: "Prvo elektronsko sporočilo je bilo poslano že leta 1971 – skoraj 20 let preden so izumili spletne strani (World Wide Web)! Besedilo prvega e-maila je bilo nekaj naključnih črk za preizkus, kot 'QWERTYUIOP'.",
    wikiTopic: "Email",
    soundType: "chime",
    sourceName: "Britannica (EN)",
    sourceUrl: "https://www.britannica.com/technology/e-mail"
  },
  {
    id: "teh-11",
    category: "tehnologija",
    title: "3D-tiskalniki lahko natisnejo celo hišo!",
    text: "Sodobni 3D-tiskalniki ne tiskajo le plastičnih igračk. Velikanski robotski tiskalniki iz posebnega betona že izdelujejo prave stene celotnih hiš, slaščičarji pa z njimi tiskajo celo čokoladne okraske!",
    wikiTopic: "3D_printing",
    soundType: "robot",
    sourceName: "NASA / Britannica (EN)",
    sourceUrl: "https://www.britannica.com/technology/3D-printing"
  },
  {
    id: "teh-12",
    category: "tehnologija",
    title: "Sateliti GPS potrebujejo Einsteina",
    text: "Ko na zemljevidu v telefonu vidiš modro pikico, kjer stojiš, ti pomagajo sateliti GPS visoko v vesolju. Ker tam čas teče za drobec sekunde hitreje kot na Zemlji, morajo ure upoštevati Einsteinovo teorijo relativnosti!",
    wikiTopic: "Global_Positioning_System",
    soundType: "radar",
    sourceName: "NASA Space Place (EN)",
    sourceUrl: "https://spaceplace.nasa.gov/gps/"
  },
  {
    id: "teh-13",
    category: "tehnologija",
    title: "Sončna svetloba naravnost v elektriko",
    text: "Sončne celice na strehah hiš in na vesoljskih postajah pretvarjajo svetlobo neposredno v elektriko brez premikajočih se delov, hrupa ali dima – ta pojav je pred več kot sto leti razložil Albert Einstein!",
    wikiTopic: "Solar_panel",
    soundType: "sparkle",
    sourceName: "U.S. Department of Energy (EN)",
    sourceUrl: "https://www.energy.gov/eere/solar/how-does-solar-work"
  },
  {
    id: "teh-14",
    category: "tehnologija",
    title: "Robot s helikopterjem na Marsu",
    text: "Nasin robotski raziskovalec Perseverance se po Marsu ne vozi sam – s seboj je prinesel majhen robotski helikopter Ingenuity, ki je leta 2021 kot prvo plovilo s propelerji poletel na drugem planetu!",
    wikiTopic: "Perseverance_(rover)",
    soundType: "robot",
    sourceName: "NASA Mars 2020 (EN)",
    sourceUrl: "https://science.nasa.gov/mission/mars-2020-perseverance/"
  },
  {
    id: "teh-15",
    category: "tehnologija",
    title: "Zakaj je na semaforju rdeča za stop?",
    text: "Prvi semaforji so najprej urejali vlake, rdečo barvo pa so izbrali za ustavljanje, ker jo človeško oko opazi z največje razdalje in se v megli najbolje vidi!",
    wikiTopic: "Traffic_light",
    soundType: "beep",
    sourceName: "Britannica (EN)",
    sourceUrl: "https://www.britannica.com/technology/traffic-light"
  },

  // =========================================================
  // 4. GEOGRAFIJA IN KRAJI (15)
  // =========================================================
  {
    id: "geo-1",
    category: "geografija",
    title: "Eifflov stolp poleti zraste!",
    text: "Železni Eifflov stolp v Parizu je v vročih poletnih dneh lahko do 15 centimetrov višji kot pozimi! Kovina se na soncu rahlo raztegne, pozimi na mrazu pa se spet skrči.",
    wikiTopic: "Eiffel_Tower",
    soundType: "chime",
    sourceName: "Tour Eiffel Official (EN)",
    sourceUrl: "https://www.toureiffel.paris/en/the-monument/key-figures"
  },
  {
    id: "geo-2",
    category: "geografija",
    title: "Morje, v katerem ne moreš potoniti",
    text: "Voda v Mrtvem morju je skoraj desetkrat bolj slana od običajnega morja. Zaradi tolikšne gostote soli v njem brez truda lebdiš na hrbtu kot pluta in lahko med plavanjem celo bereš knjigo!",
    wikiTopic: "Dead_Sea",
    soundType: "bubbles",
    sourceName: "National Geographic (EN)",
    sourceUrl: "https://education.nationalgeographic.org/resource/dead-sea/"
  },
  {
    id: "geo-3",
    category: "geografija",
    title: "Ledena puščava na jugu Zemlje",
    text: "Čeprav je Antarktika pokrita z ogromno ledu, je najbolj suha celina na Zemlji! V nekaterih njenih predelih, imenovanih Suhe doline, ni padel dež ali sneg že milijone let.",
    wikiTopic: "Antarctica",
    soundType: "wind",
    sourceName: "NASA Earth Observatory (EN)",
    sourceUrl: "https://earthobservatory.nasa.gov/"
  },
  {
    id: "geo-4",
    category: "geografija",
    title: "Avstralija je širša od Lune",
    text: "Če bi lahko Luno postavili ob bok Avstraliji, bi bila Avstralija širša! Premer Lune meri okoli 3.474 kilometrov, Avstralija pa od vzhoda do zahoda meri približno 4.000 kilometrov.",
    wikiTopic: "Australia",
    soundType: "leaves",
    sourceName: "Geoscience Australia (EN)",
    sourceUrl: "https://www.ga.gov.au/scientific-topics/national-location-information/dimensions"
  },
  {
    id: "geo-5",
    category: "geografija",
    title: "Najkrajši letalski polet na svetu",
    text: "Na Škotskem med sosednjima otokoma Westray in Papa Westray letalo opravi najkrajši redni let na svetu. Let traja le okoli minuto in pol, ob ugodnem vetru pa celo samo 53 sekund!",
    wikiTopic: "Westray_to_Papa_Westray_flight",
    soundType: "plane",
    sourceName: "Guinness World Records (EN)",
    sourceUrl: "https://www.guinnessworldrecords.com/"
  },
  {
    id: "geo-6",
    category: "geografija",
    title: "Podzemni vlakec in 'zmajevi mladički' v Sloveniji",
    text: "Postojnska jama v Sloveniji je ena najbolj znanih kraških jam na svetu – po njej vozi podzemni vlakec že več kot 150 let, v njenih vodah pa živi skrivnostna človeška ribica, ki so ji nekoč rekli zmajev mladič!",
    wikiTopic: "Postojna_Cave",
    soundType: "water",
    sourceName: "Postojnska jama / Slovenia.info (EN)",
    sourceUrl: "https://www.postojnska-jama.eu/en/"
  },
  {
    id: "geo-7",
    category: "geografija",
    title: "Blejski otok in zvon želja",
    text: "Sredi Blejskega jezera v Sloveniji leži edini naravni otok v državi. Po tradiciji si tisti, ki pozvoni na cerkveni zvon na otoku, lahko zaželi eno lepo željo!",
    wikiTopic: "Lake_Bled",
    soundType: "bell",
    sourceName: "Slovenia.info (EN)",
    sourceUrl: "https://www.slovenia.info/en/places-to-go/attractions/bled"
  },
  {
    id: "geo-8",
    category: "geografija",
    title: "Sahara je bila nekoč zelena!",
    text: "Pred približno 6.000 do 10.000 leti največja vroča puščava na svetu ni bila peščena! V Sahari so bila takrat velika jezera, reke, travniki ter celo žirafe in povodni konji.",
    wikiTopic: "Sahara",
    soundType: "wind",
    sourceName: "National Geographic (EN)",
    sourceUrl: "https://www.nationalgeographic.com/"
  },
  {
    id: "geo-9",
    category: "geografija",
    title: "Država brez enega samega komarja",
    text: "Islandija je ena redkih držav na svetu, kjer v naravi sploh ni komarjev! Razlog je njeno posebno vreme, saj se led in toplejša obdobja pozimi tako hitro izmenjujejo, da ličinke ne morejo preživeti.",
    wikiTopic: "Iceland",
    soundType: "water",
    sourceName: "National Geographic / Britannica (EN)",
    sourceUrl: "https://www.britannica.com/place/Iceland"
  },
  {
    id: "geo-10",
    category: "geografija",
    title: "Prava tovarna dežja v Amazoniji",
    text: "Amazonski pragozd v Južni Ameriki je tako velik in gost, da njegova drevesa vsak dan v zrak sprostijo milijarde ton vodne pare – ustvarijo prave 'leteče reke' na nebu, ki prinašajo dež!",
    wikiTopic: "Amazon_rainforest",
    soundType: "bird",
    sourceName: "NASA Earth Observatory (EN)",
    sourceUrl: "https://earthobservatory.nasa.gov/"
  },
  {
    id: "geo-11",
    category: "geografija",
    title: "Živa zgradba, ki se vidi iz vesolja",
    text: "Veliki koralni greben ob obali Avstralije je dolg več kot 2.300 kilometrov in se vidi celo iz vesolja! Zgradili pa so ga milijoni drobnih morskih živali – koralnih polipov.",
    wikiTopic: "Great_Barrier_Reef",
    soundType: "bubbles",
    sourceName: "National Geographic Kids (EN)",
    sourceUrl: "https://kids.nationalgeographic.com/nature/habitats/article/great-barrier-reef"
  },
  {
    id: "geo-12",
    category: "geografija",
    title: "Gora, ki se skriva pod oceanom",
    text: "Če bi izmerili vulkan Mauna Kea na Havajih od njegovega vznožja na dnu Tihega oceana do vrha, bi bil visok več kot 10 kilometrov – torej višji celo od Mount Everesta!",
    wikiTopic: "Mauna_Kea",
    soundType: "ocean",
    sourceName: "NOAA Ocean Service (EN)",
    sourceUrl: "https://oceanservice.noaa.gov/facts/highestlargest.html"
  },
  {
    id: "geo-13",
    category: "geografija",
    title: "Mesto s 400 mostovi in brez avtomobilov",
    text: "V starem delu Benetk v Italiji ni avtomobilskih cest – namesto ulic tečejo vodni kanali, čez katere vodi več kot 400 mostov! Ljudje se tam prevažajo z ladjicami ali hodijo peš.",
    wikiTopic: "Venice",
    soundType: "water",
    sourceName: "Britannica (EN)",
    sourceUrl: "https://www.britannica.com/place/Venice"
  },
  {
    id: "geo-14",
    category: "geografija",
    title: "Japonska ima več kot 14.000 otokov",
    text: "Dolgo so mislili, da ima Japonska okoli 6.800 otokov. Ko so jih leta 2023 s sodobnimi satelitskimi posnetki natančno prešteli znova, so ugotovili, da je naravnih otokov kar 14.125!",
    wikiTopic: "Japan",
    soundType: "chime",
    sourceName: "Geospatial Information Authority of Japan (EN)",
    sourceUrl: "https://www.nippon.com/en/japan-data/h01615/"
  },
  {
    id: "geo-15",
    category: "geografija",
    title: "Slovenija je ena najbolj gozdnatih dežel",
    text: "Več kot polovica Slovenije – skoraj 60 % vse površine – je prekrite z gozdovi! Zaradi tega je Slovenija ena najbolj zelenih in gozdnatih držav v vsej Evropi.",
    wikiTopic: "Triglav",
    soundType: "bird",
    sourceName: "Slovenia.info (EN)",
    sourceUrl: "https://www.slovenia.info/en"
  },

  // =========================================================
  // 5. DINOZAVRI IN PRETEKLOST (15)
  // =========================================================
  {
    id: "din-1",
    category: "dinozavri",
    title: "Kratke, a močne roke T. reksa",
    text: "Tiranozaver reks je imel ogromno glavo in zobe, velike kot banane, njegove sprednje roke pa so bile dolge le okoli en meter. Kljub majhnosti so bile te roke zelo mišičaste in močne!",
    wikiTopic: "Tyrannosaurus",
    soundType: "dino",
    sourceName: "Natural History Museum London (EN)",
    sourceUrl: "https://www.nhm.ac.uk/discover/dino-directory/tyrannosaurus.html"
  },
  {
    id: "din-2",
    category: "dinozavri",
    title: "Stegozaver in T. reks se nista nikoli srečala",
    text: "Čeprav sta oba dinozavra, sta živela v povsem različnih obdobjih. Med stegozaurjem in tiranozavrom reksom je minilo več časa (okoli 80 milijonov let), kot ga je minilo od T. reksa do nas danes!",
    wikiTopic: "Stegosaurus",
    soundType: "dino",
    sourceName: "Smithsonian Magazine (EN)",
    sourceUrl: "https://www.smithsonianmag.com/"
  },
  {
    id: "din-3",
    category: "dinozavri",
    title: "Morski psi so starejši od dreves",
    text: "Morski psi so plavali po Zemljinih oceanih že pred več kot 400 milijoni let. To pomeni, da so starejši tako od dinozavrov kot celo od prvih dreves na planetu!",
    wikiTopic: "Shark",
    soundType: "ocean",
    sourceName: "Natural History Museum (EN)",
    sourceUrl: "https://www.nhm.ac.uk/discover/shark-evolution-a-450-million-year-timeline.html"
  },
  {
    id: "din-4",
    category: "dinozavri",
    title: "Mamuti so živeli še v času piramid",
    text: "Ko so v starem Egiptu gradili veliko piramido v Gizi (pred okoli 4.500 leti), so na oddaljenem Wranglovem otoku na severu Rusije še vedno živeli zadnji volnati mamuti!",
    wikiTopic: "Woolly_mammoth",
    soundType: "trumpet",
    sourceName: "Britannica (EN)",
    sourceUrl: "https://www.britannica.com/animal/woolly-mammoth"
  },
  {
    id: "din-5",
    category: "dinozavri",
    title: "Ptiči so živi potomci dinozavrov",
    text: "Znanstveniki so odkrili, da je imelo veliko dinozavrov perje. Današnji ptiči – od drobnega vrabca do mogočnega orla – so pravzaprav neposredni potomci majhnih pernatih dinozavrov!",
    wikiTopic: "Feathered_dinosaur",
    soundType: "bird",
    sourceName: "American Museum of Natural History (EN)",
    sourceUrl: "https://www.amnh.org/exhibitions/dinosaurs-ancient-fossils/liaoning-diorama/feathered-dinosaurs"
  },
  {
    id: "din-6",
    category: "dinozavri",
    title: "Velikan, težek kot deset slonov",
    text: "Argentinozaver je bil eden največjih kopenskih dinozavrov vseh časov. Od nosu do konice repa je meril okoli 30 do 35 metrov – približno toliko kot trije šolski avtobusi, postavljeni v vrsto!",
    wikiTopic: "Argentinosaurus",
    soundType: "boom",
    sourceName: "Natural History Museum (EN)",
    sourceUrl: "https://www.nhm.ac.uk/discover/dino-directory/argentinosaurus.html"
  },
  {
    id: "din-7",
    category: "dinozavri",
    title: "Triceratops je imel na stotine zob",
    text: "Slavni rastlinojedi dinozaver s tremi rogovi je imel v čeljustih skupaj kar od 400 do 800 zob! Zloženi so bili v skupinah, zato mu je takoj zrasel nov zob, kadar se mu je stari obrabil.",
    wikiTopic: "Triceratops",
    soundType: "dino",
    sourceName: "Natural History Museum (EN)",
    sourceUrl: "https://www.nhm.ac.uk/discover/dino-directory/triceratops.html"
  },
  {
    id: "din-8",
    category: "dinozavri",
    title: "Pravi velociraptor je bil velik kot puran",
    text: "V filmih je velociraptor pogosto prikazan kot ogromen lovec, v resnici pa je bil visok le okoli pol metra – približno velikosti večjega purana – in po telesu pokrit s perjem!",
    wikiTopic: "Velociraptor",
    soundType: "bird",
    sourceName: "American Museum of Natural History (EN)",
    sourceUrl: "https://www.amnh.org/exhibitions/fighting-dinos/velociraptor"
  },
  {
    id: "din-9",
    category: "dinozavri",
    title: "Časovna kapsula v jantarju",
    text: "Jantar je stara drevesna smola, ki je pred milijoni let otrdela kot drag kamen. Včasih so se v lepljivo smolo ujeli komarji, mravlje ali celo peresa dinozavrov in se ohranili do danes!",
    wikiTopic: "Amber",
    soundType: "sparkle",
    sourceName: "Britannica (EN)",
    sourceUrl: "https://www.britannica.com/science/amber"
  },
  {
    id: "din-10",
    category: "dinozavri",
    title: "Oklepni dinozaver z buzdovanom na repu",
    text: "Ankilozaver je bil kot hodeči tank! Ves hrbet je imel pokrit s trdimi kostnimi ploščami, na koncu repa pa je nosil težko kostno kroglo, s katero se je branil pred napadi T. reksa.",
    wikiTopic: "Ankylosaurus",
    soundType: "boom",
    sourceName: "Natural History Museum (EN)",
    sourceUrl: "https://www.nhm.ac.uk/discover/dino-directory/ankylosaurus.html"
  },
  {
    id: "din-11",
    category: "dinozavri",
    title: "Leteči plazilec z razponom kril kot letalo",
    text: "Kecalkoatlus (Quetzalcoatlus) ni bil dinozaver, ampak leteči plazilec – pterozaver. Razpon njegovih kril je meril kar 10 do 11 metrov, kar je toliko kot pri manjšem športnem letalu!",
    wikiTopic: "Quetzalcoatlus",
    soundType: "whoosh",
    sourceName: "National Geographic (EN)",
    sourceUrl: "https://www.nationalgeographic.com/"
  },
  {
    id: "din-12",
    category: "dinozavri",
    title: "Dinozaver, ki je oboževal vodo",
    text: "Spinozaver je imel na hrbtu ogromno kostno jadro in je bil daljši celo od tiranozavra reksa! Znanstveniki so odkrili, da je bil odličen plavalec in je v rekah lovil velike ribe.",
    wikiTopic: "Spinosaurus",
    soundType: "water",
    sourceName: "National Geographic (EN)",
    sourceUrl: "https://www.nationalgeographic.com/science/article/spinosaurus"
  },
  {
    id: "din-13",
    category: "dinozavri",
    title: "Trilobiti – kralji pradavnih morij",
    text: "Še dolgo preden so se pojavili prvi dinozavri, so po morskem dnu lazili trilobiti – starodavne živali z oklepom in zapletenimi očmi iz kristalov, ki so na Zemlji uspešno živeli skoraj 300 milijonov let!",
    wikiTopic: "Trilobite",
    soundType: "bubbles",
    sourceName: "Smithsonian (EN)",
    sourceUrl: "https://naturalhistory.si.edu/"
  },
  {
    id: "din-14",
    category: "dinozavri",
    title: "Egipčanska pisava s slikami",
    text: "Stari Egipčani so pisali s hieroglifi – več kot 700 različnimi sličicami ptičev, oči, sonc in živali. Nekateri znaki so pomenili cele besede, drugi pa posamezne glasove!",
    wikiTopic: "Egyptian_hieroglyphs",
    soundType: "chime",
    sourceName: "British Museum (EN)",
    sourceUrl: "https://www.britishmuseum.org/"
  },
  {
    id: "din-15",
    category: "dinozavri",
    title: "Pametne ladje Vikingov",
    text: "Vikinške dolge ladje so bile pred tisoč leti pravi čudež tehnike. Bile so tako močne, da so prečkale divji ocean, a hkrati tako plitve, da so lahko priplule po rekah vse do mest!",
    wikiTopic: "Viking_ship",
    soundType: "ocean",
    sourceName: "Viking Ship Museum (EN)",
    sourceUrl: "https://www.vikingeskibsmuseet.dk/en/"
  },

  // =========================================================
  // 6. ČLOVEŠKO TELO (15)
  // =========================================================
  {
    id: "tel-1",
    category: "telo",
    title: "Dojenčki imajo več kosti kot odrasli",
    text: "Dojenček se rodi s približno 270 do 300 mehkimi kostmi. Med odraščanjem se nekatere kosti postopoma zrastejo skupaj, tako da ima odrasel človek na koncu natanko 206 kosti.",
    wikiTopic: "Human_skeleton",
    soundType: "pop",
    sourceName: "Britannica (EN)",
    sourceUrl: "https://www.britannica.com/science/human-skeleton"
  },
  {
    id: "tel-2",
    category: "telo",
    title: "Neutrudna črpalka v prsih",
    text: "Tvoje srce neutrudno bije podnevi in ponoči. V enem samem dnevu utripne približno 100.000-krat in po žilah požene več kot 7.000 litrov krvi!",
    wikiTopic: "Heart",
    soundType: "heartbeat",
    sourceName: "British Heart Foundation (EN)",
    sourceUrl: "https://www.bhf.org.uk/informationsupport/how-a-healthy-heart-works"
  },
  {
    id: "tel-3",
    category: "telo",
    title: "Edinstveni odtis jezika",
    text: "Tako kot ima vsak človek na svetu povsem unikaten prstni odtis, ima vsak izmed nas tudi edinstven odtis svojega jezika – nobena dva človeka nimata enake oblike gubic na jeziku!",
    wikiTopic: "Tongue",
    soundType: "pop",
    sourceName: "National Geographic Kids (EN)",
    sourceUrl: "https://kids.nationalgeographic.com/"
  },
  {
    id: "tel-4",
    category: "telo",
    title: "Koža je največji organ telesa",
    text: "Naša koža ni samo zunanji ovoj, ampak največji organ našega telesa. Če bi kožo odraslega človeka razgrnili na tla, bi pokrila skoraj dva kvadratna metra prostora.",
    wikiTopic: "Human_skin",
    soundType: "sparkle",
    sourceName: "National Geographic (EN)",
    sourceUrl: "https://www.nationalgeographic.com/science/article/skin-1"
  },
  {
    id: "tel-5",
    category: "telo",
    title: "Možgani ustvarjajo elektriko",
    text: "V tvojih možganih se milijarde celic pogovarjajo s pomočjo drobnih električnih signalov. Ko si buden, možgani ustvarijo dovolj elektrike (okoli 12 do 25 vatov), da bi lahko napajali majhno varčno LED žarnico!",
    wikiTopic: "Human_brain",
    soundType: "zap",
    sourceName: "Scientific American (EN)",
    sourceUrl: "https://www.scientificamerican.com/"
  },
  {
    id: "tel-6",
    category: "telo",
    title: "Kolikokrat na dan pomežiknemo?",
    text: "Z očmi pomežiknemo približno 15- do 20-krat v minuti, kar pomeni več kot 14.000-krat na dan! Vsak mežik traja le delček sekunde, a očesu prinese sveže solze, ki ga očistijo in navlažijo.",
    wikiTopic: "Blinking",
    soundType: "pop",
    sourceName: "Smithsonian Magazine (EN)",
    sourceUrl: "https://www.smithsonianmag.com/"
  },
  {
    id: "tel-7",
    category: "telo",
    title: "Želodec si vsakih nekaj dni zgradi novo oblogo",
    text: "Želodčna kislina je tako močna, da pomaga razgraditi skoraj vsako hrano. Da ne bi poškodovala samega želodca, ga varuje debela plast sluzi, njegove celice pa se obnovijo vsakih nekaj dni!",
    wikiTopic: "Stomach",
    soundType: "bubbles",
    sourceName: "National Geographic Kids (EN)",
    sourceUrl: "https://kids.nationalgeographic.com/"
  },
  {
    id: "tel-8",
    category: "telo",
    title: "Zakaj se ne moreš požgečkati sam?",
    text: "Če se poskušaš požgečkati sam, se najbrž ne boš smejal! Tvoji možgani namreč vnaprej vedo, kje se boš dotaknil kože, in ta občutek zadušijo – presenečenje deluje le, če te požgečka nekdo drug.",
    wikiTopic: "Tickling",
    soundType: "boing",
    sourceName: "Scientific American (EN)",
    sourceUrl: "https://www.scientificamerican.com/article/why-cant-we-tickle-oursel/"
  },
  {
    id: "tel-9",
    category: "telo",
    title: "Najtrši del tvojega telesa",
    text: "Zobna sklenina – bela plast na zunanji strani zob – je najtrša snov v človeškem telesu! Je celo močnejša in trša od kosti, zato lahko z zobmi brez težav grizemo hrustljavo korenje in jabolka.",
    wikiTopic: "Tooth_enamel",
    soundType: "sparkle",
    sourceName: "Britannica (EN)",
    sourceUrl: "https://www.britannica.com/science/tooth-anatomy"
  },
  {
    id: "tel-10",
    category: "telo",
    title: "Zjutraj si nekoliko višji kot zvečer",
    text: "Čez dan, ko hodiš, tečeš in sediš, težnost nežno stiska mehke blazinice med vretenci v hrbtenici. Ponoči med spanjem se te spet sprostijo, zato si zjutraj do 1 do 2 centimetra višji!",
    wikiTopic: "Vertebral_column",
    soundType: "boing",
    sourceName: "BBC Science Focus (EN)",
    sourceUrl: "https://www.sciencefocus.com/"
  },
  {
    id: "tel-11",
    category: "telo",
    title: "Rdeča krvnička obkroži telo v eni minuti",
    text: "Tvoja kri potuje po telesu kot hiter vlak! Ena sama rdeča krvnička potrebuje približno 60 sekund, da iz srca prepotuje celotno telo in se spet vrne nazaj v srce.",
    wikiTopic: "Red_blood_cell",
    soundType: "heartbeat",
    sourceName: "American Heart Association (EN)",
    sourceUrl: "https://www.heart.org/"
  },
  {
    id: "tel-12",
    category: "telo",
    title: "Zakaj dobimo kurjo polt?",
    text: "Ko nas zebe ali se nečesa ustrašimo, se drobne mišice ob vsaki dlačici stisnejo in jih postavijo pokonci. Ta odziv smo podedovali od davnih kosmatih prednikov, ki so tako postali videti večji in toplejši!",
    wikiTopic: "Goose_bumps",
    soundType: "wind",
    sourceName: "Britannica (EN)",
    sourceUrl: "https://www.britannica.com/science/goose-bumps"
  },
  {
    id: "tel-13",
    category: "telo",
    title: "Črevesje daljše od šolskega kombija",
    text: "Čeprav je lepo zvito v našem trebuhu, je tanko črevo odraslega človeka dolgo okoli 6 metrov! Skupaj z debelim črevesom meri naša prebavna cev približno 7,5 metra.",
    wikiTopic: "Small_intestine",
    soundType: "bubbles",
    sourceName: "National Geographic (EN)",
    sourceUrl: "https://www.nationalgeographic.com/"
  },
  {
    id: "tel-14",
    category: "telo",
    title: "Tvoja pljuča bi pokrila teniško igrišče",
    text: "V pljučih imamo na stotine milijonov drobnih zračnih mešičkov. Če bi jih vse razprli in položili na tla enega poleg drugega, bi pokrili površino približno polovice teniškega igrišča!",
    wikiTopic: "Lung",
    soundType: "wind",
    sourceName: "American Lung Association (EN)",
    sourceUrl: "https://www.lung.org/"
  },
  {
    id: "tel-15",
    category: "telo",
    title: "Zehanje pomaga ohladiti možgane",
    text: "Ali veš, zakaj pogosto zehamo, ko smo utrujeni ali ko vidimo zehati nekoga drugega? Znanstveniki menijo, da globok vdih hladnega zraka med zehanjem pomaga rahlo ohladiti pregrete možgane!",
    wikiTopic: "Yawn",
    soundType: "wind",
    sourceName: "Smithsonian Magazine (EN)",
    sourceUrl: "https://www.smithsonianmag.com/"
  },

  // =========================================================
  // 7. SVETOVNI REKORDI (15)
  // =========================================================
  {
    id: "rek-1",
    category: "rekordi",
    title: "Hitrejši od športnega avtomobila",
    text: "Gepard je najhitrejša kopenska žival na svetu. Od 0 do 100 km/h lahko pospeši v samo treh sekundah, njegova največja hitrost pa doseže okoli 110 kilometrov na uro!",
    wikiTopic: "Cheetah",
    soundType: "whoosh",
    sourceName: "Guinness World Records (EN)",
    sourceUrl: "https://www.guinnessworldrecords.com/world-records/fastest-land-animal"
  },
  {
    id: "rek-2",
    category: "rekordi",
    title: "Drevo višje od nebotičnika",
    text: "Najvišje znano živo drevo na svetu je obalna sekvoja z imenom Hiperion v Kaliforniji. Visoka je kar 115,9 metra – to je višje kot 35-nadstropna stolpnica!",
    wikiTopic: "Sequoia_sempervirens",
    soundType: "leaves",
    sourceName: "Guinness World Records (EN)",
    sourceUrl: "https://www.guinnessworldrecords.com/world-records/tallest-tree-living"
  },
  {
    id: "rek-3",
    category: "rekordi",
    title: "Najgloblja točka v oceanu",
    text: "Marianski jarek v Tihem oceanu je najgloblji kraj na Zemlji – sega skoraj 11 kilometrov pod gladino morja. Če bi na njegovo dno postavili najvišjo goro Mount Everest, bi bil vrh še vedno več kot 2 kilometra pod vodo!",
    wikiTopic: "Mariana_Trench",
    soundType: "ocean",
    sourceName: "NOAA Ocean Exploration (EN)",
    sourceUrl: "https://oceanexplorer.noaa.gov/facts/mariana-trench.html"
  },
  {
    id: "rek-4",
    category: "rekordi",
    title: "Rekordni polet papirnatega letala",
    text: "Svetovni rekord za najdlje vrženo papirnato letalo znaša neverjetnih 88,3 metra! To je skoraj toliko, kot znaša dolžina celotnega nogometnega igrišča.",
    wikiTopic: "Paper_plane",
    soundType: "whoosh",
    sourceName: "Guinness World Records (EN)",
    sourceUrl: "https://www.guinnessworldrecords.com/world-records/farthest-flight-by-a-paper-aircraft"
  },
  {
    id: "rek-5",
    category: "rekordi",
    title: "Sesalec velik kot čmrlj",
    text: "Čmrljev netopir s Tajske velja za najmanjšega sesalca na svetu po dolžini telesa. Dolg je komaj približno 3 centimetre in tehta manj kot dva grama – manj kot kovanec za en evro!",
    wikiTopic: "Kitti's_hog-nosed_bat",
    soundType: "squeak",
    sourceName: "Guinness World Records (EN)",
    sourceUrl: "https://www.guinnessworldrecords.com/world-records/smallest-mammal"
  },
  {
    id: "rek-6",
    category: "rekordi",
    title: "Največje ptičje jajce na svetu",
    text: "Noj izleže največje jajce od vseh živih živali! Tehta okoli 1,4 kilograma in je veliko približno toliko kot 24 kokošjih jajc skupaj. Njegova lupina je tako trdna, da bi zdržala celo težo človeka!",
    wikiTopic: "Common_ostrich",
    soundType: "fanfare",
    sourceName: "Guinness World Records (EN)",
    sourceUrl: "https://www.guinnessworldrecords.com/world-records/largest-egg"
  },
  {
    id: "rek-7",
    category: "rekordi",
    title: "Najvišja stolpnica na svetu",
    text: "Nebotičnik Burj Khalifa v Dubaju je najvišja zgradba, ki jo je kadarkoli postavil človek! Visok je neverjetnih 828 metrov in ima kar 163 nadstropij – dvigalo do vrha potuje s hitrostjo 10 metrov na sekundo!",
    wikiTopic: "Burj_Khalifa",
    soundType: "fanfare",
    sourceName: "Guinness World Records (EN)",
    sourceUrl: "https://www.guinnessworldrecords.com/world-records/tallest-building"
  },
  {
    id: "rek-8",
    category: "rekordi",
    title: "Najglasnejša majhna žival v morju",
    text: "Droben morski rakec – pištolska kozica – je dolg le nekaj centimetrov, a ko tleskne s svojimi kleščami, ustvari pok, ki doseže čez 200 decibelov! To je glasneje od vzleta pravega reaktivnega letala.",
    wikiTopic: "Alpheidae",
    soundType: "boom",
    sourceName: "National Geographic / NOAA (EN)",
    sourceUrl: "https://oceanservice.noaa.gov/"
  },
  {
    id: "rek-9",
    category: "rekordi",
    title: "Največji cvet na svetu",
    text: "Cvet rastline Rafflesia arnoldii v deževnih gozdovih Indonezije zraste do enega metra v premeru in tehta do 11 kilogramov! Nima pa prijetnega vonja – diši kot pokvarjeno meso, da privabi muhe.",
    wikiTopic: "Rafflesia_arnoldii",
    soundType: "leaves",
    sourceName: "Guinness World Records (EN)",
    sourceUrl: "https://www.guinnessworldrecords.com/world-records/largest-flower"
  },
  {
    id: "rek-10",
    category: "rekordi",
    title: "Vlak, ki lebdi in drvi 600 km/h",
    text: "Japonski magnetni vlak Maglev se sploh ne dotika tirnic – nad njimi lebdi s pomočjo močnih magnetov! Na testni progi je dosegel svetovni rekord neverjetnih 603 kilometre na uro.",
    wikiTopic: "Maglev",
    soundType: "whoosh",
    sourceName: "Guinness World Records (EN)",
    sourceUrl: "https://www.guinnessworldrecords.com/"
  },
  {
    id: "rek-11",
    category: "rekordi",
    title: "Drevo, staro skoraj 5.000 let",
    text: "V gorah Kalifornije raste bor z imenom Metuzalem, ki je star več kot 4.850 let! To pomeni, da je bil že veliko drevo takrat, ko so v Egiptu šele gradili prve piramide.",
    wikiTopic: "Methuselah_(pine_tree)",
    soundType: "leaves",
    sourceName: "Guinness World Records (EN)",
    sourceUrl: "https://www.guinnessworldrecords.com/"
  },
  {
    id: "rek-12",
    category: "rekordi",
    title: "Najbolj suh kraj na našem planetu",
    text: "Puščava Atacama v Čilu je najbolj suh nepolarni kraj na Zemlji. Nekatere vremenske postaje tam niso zabeležile niti ene same kapljice dežja več desetletij zapored!",
    wikiTopic: "Atacama_Desert",
    soundType: "wind",
    sourceName: "NASA / Guinness World Records (EN)",
    sourceUrl: "https://www.guinnessworldrecords.com/"
  },
  {
    id: "rek-13",
    category: "rekordi",
    title: "Najdaljša reka na svetu",
    text: "Reka Nil v Afriki je dolga približno 6.650 kilometrov in teče skozi kar enajst različnih držav! Skupaj z reko Amazonko v Južni Ameriki si deli sloves najdaljših vodnih poti na našem planetu.",
    wikiTopic: "Nile",
    soundType: "water",
    sourceName: "National Geographic (EN)",
    sourceUrl: "https://education.nationalgeographic.org/resource/nile-river/"
  },
  {
    id: "rek-14",
    category: "rekordi",
    title: "Najmanjši ptič leti tudi vzvratno",
    text: "Čebelji kolibri s Kube je najmanjši ptič na svetu – meri le okoli 5 do 6 centimetrov in tehta manj kot dva grama! S krili zamahne okoli 80-krat na sekundo in je edini ptič, ki zmore leteti vzvratno.",
    wikiTopic: "Bee_hummingbird",
    soundType: "bee",
    sourceName: "Guinness World Records (EN)",
    sourceUrl: "https://www.guinnessworldrecords.com/world-records/smallest-bird"
  },
  {
    id: "rek-15",
    category: "rekordi",
    title: "Rubikova kocka v dobrih 3 sekundah!",
    text: "Svetovni rekord za sestavljanje klasične Rubikove kocke znaša le nekaj več kot 3 sekunde! To je hitreje, kot traja, da na glas prešteješ od ena do deset.",
    wikiTopic: "Rubik's_Cube",
    soundType: "fanfare",
    sourceName: "Guinness World Records (EN)",
    sourceUrl: "https://www.guinnessworldrecords.com/world-records/fastest-time-to-solve-a-rubiks-cube"
  }
];
