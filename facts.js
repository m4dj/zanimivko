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

// Baza zanimivih dejstev (vsako dejstvo je pripravljeno tudi za kasnejšo nadgradnjo v kviz!)
const FACTS = [
  // --- NARAVA IN ŽIVALI ---
  {
    id: "nat-1",
    category: "narava",
    title: "Srce veliko kot majhen avto!",
    text: "Modri kit je največja žival, ki je kdaj živela na Zemlji. Njegovo srce tehta okoli 180 kilogramov in je veliko približno kot manjši avtomobil, njegov jezik pa tehta toliko kot odrasel slon!",
    wikiTopic: "Blue_whale",
    sourceName: "National Geographic Kids (EN)",
    sourceUrl: "https://kids.nationalgeographic.com/animals/mammals/facts/blue-whale"
  },
  {
    id: "nat-2",
    category: "narava",
    title: "Tri srca in modra kri",
    text: "Hobotnica ima kar tri srca! Dve srci črpata kri do škrg, tretje pa po preostalem telesu. Njena kri ni rdeča, ampak modra, ker za prenos kisika uporablja baker namesto železa.",
    wikiTopic: "Octopus",
    sourceName: "Smithsonian Ocean (EN)",
    sourceUrl: "https://ocean.si.edu/ocean-life/invertebrates/octopus"
  },
  {
    id: "nat-3",
    category: "narava",
    title: "Čebelji ples in hitra krila",
    text: "Medonosna čebela med letom zamahne s krili približno 200-krat v eni sami sekundi! Ko najde polje z veliko cvetlicami, drugim čebelam v panju s posebnim plesom pokaže točno pot.",
    wikiTopic: "Honey_bee",
    sourceName: "National Geographic (EN)",
    sourceUrl: "https://www.nationalgeographic.com/animals/invertebrates/facts/honeybee"
  },
  {
    id: "nat-4",
    category: "narava",
    title: "Prstni odtisi koal",
    text: "Koale imajo na tačkah prstne odtise, ki so presenetljivo podobni človeškim! So tako edinstveni in podrobni, da bi jih celo strokovnjaki pod mikroskopom le s težavo ločili od naših.",
    wikiTopic: "Koala",
    sourceName: "Britannica (EN)",
    sourceUrl: "https://www.britannica.com/animal/koala"
  },
  {
    id: "nat-5",
    category: "narava",
    title: "Zakaj so flamingi rožnati?",
    text: "Mladiči flamingov se izvalijo s sivim ali belim perjem. Značilno rožnato barvo dobijo šele pozneje zaradi svoje hrane – jedo namreč drobne rakce in alge, ki vsebujejo naravno rdeče-oranžno barvilo.",
    wikiTopic: "Flamingo",
    sourceName: "San Diego Zoo Wildlife Alliance (EN)",
    sourceUrl: "https://animals.sandiegozoo.org/animals/flamingo"
  },

  // --- VESOLJE ---
  {
    id: "ves-1",
    category: "vesolje",
    title: "Planet, ki se vrti v drugo smer",
    text: "Venera se vrti okoli svoje osi v nasprotni smeri kot večina drugih planetov v našem Osončju. Če bi stal na Veneri, bi videl Sonce vziti na zahodu in zaiti na vzhodu!",
    wikiTopic: "Venus",
    nasaQuery: "Venus planet surface",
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
    sourceName: "NASA Jupiter Exploration (EN)",
    sourceUrl: "https://science.nasa.gov/jupiter/"
  },

  // --- TEHNOLOGIJA ---
  {
    id: "teh-1",
    category: "tehnologija",
    title: "Prva računalniška miška je bila lesena!",
    text: "Prvo računalniško miško so v 60. letih prejšnjega stoletja izdelali iz majhnega lesenega kvadra. Imela je samo en rdeč gumb in dve kovinski kolesci na spodnji strani.",
    wikiTopic: "Computer_mouse",
    sourceName: "Computer History Museum (EN)",
    sourceUrl: "https://www.computerhistory.org/revolution/input-output/14/350"
  },
  {
    id: "teh-2",
    category: "tehnologija",
    title: "Kamera, ki je gledala lonček za kavo",
    text: "Prvo spletno kamero na svetu so leta 1991 na Univerzi v Cambridgeu postavili samo zato, da so raziskovalci z računalnikov videli, ali je v skupni kuhinji še kaj kave in jim ni bilo treba hoditi po stopinjah zaman.",
    wikiTopic: "Trojan_Room_coffee_pot",
    sourceName: "University of Cambridge (EN)",
    sourceUrl: "https://www.cl.cam.ac.uk/coffee/qsf/coffee.html"
  },
  {
    id: "teh-3",
    category: "tehnologija",
    title: "Največji izdelovalec pnevmatik so kocke LEGO",
    text: "Podjetje LEGO vsako leto izdela več sto milijonov drobnih gumijastih pnevmatik za svoje avtomobilčke in tovornjake. Po številu izdelanih pnevmatik na leto so tako največji proizvajalec gum na svetu!",
    wikiTopic: "Lego",
    sourceName: "Guinness World Records (EN)",
    sourceUrl: "https://www.guinnessworldrecords.com/world-records/100991-largest-tyre-manufacturer-by-number-produced"
  },
  {
    id: "teh-4",
    category: "tehnologija",
    title: "Kralj za imenom Bluetooth",
    text: "Brezžična tehnologija Bluetooth je dobila ime po starem danskem kralju Haraldu Modrozobem (Harald Bluetooth), ki je združil sprta plemena – podobno kot danes Bluetooth povezuje telefone, slušalke in zvočnike.",
    wikiTopic: "Bluetooth",
    sourceName: "Bluetooth SIG (EN)",
    sourceUrl: "https://www.bluetooth.com/about-us/bluetooth-origin/"
  },
  {
    id: "teh-5",
    category: "tehnologija",
    title: "Prva programerka na svetu",
    text: "Prvi računalniški algoritem v zgodovini je že leta 1843 napisala britanska matematičarka Ada Lovelace – več kot sto let preden so zgradili prve moderne elektronske računalnike!",
    wikiTopic: "Ada_Lovelace",
    sourceName: "Britannica (EN)",
    sourceUrl: "https://www.britannica.com/biography/Ada-Lovelace"
  },

  // --- GEOGRAFIJA IN KRAJI ---
  {
    id: "geo-1",
    category: "geografija",
    title: "Eifflov stolp poleti zraste!",
    text: "Železni Eifflov stolp v Parizu je v vročih poletnih dneh lahko do 15 centimetrov višji kot pozimi! Kovina se na soncu rahlo raztegne, pozimi na mrazu pa se spet skrči.",
    wikiTopic: "Eiffel_Tower",
    sourceName: "Tour Eiffel Official (EN)",
    sourceUrl: "https://www.toureiffel.paris/en/the-monument/key-figures"
  },
  {
    id: "geo-2",
    category: "geografija",
    title: "Morje, v katerem ne moreš potoniti",
    text: "Voda v Mrtvem morju je skoraj desetkrat bolj slana od običajnega morja. Zaradi tolikšne gostote soli v njem brez truda lebdiš na hrbtu kot pluta in lahko med plavanjem celo bereš knjigo!",
    wikiTopic: "Dead_Sea",
    sourceName: "National Geographic (EN)",
    sourceUrl: "https://education.nationalgeographic.org/resource/dead-sea/"
  },
  {
    id: "geo-3",
    category: "geografija",
    title: "Ledena puščava na jugu Zemlje",
    text: "Čeprav je Antarktika pokrita z ogromno ledu, je najbolj suha celina na Zemlji! V nekaterih njenih predelih, imenovanih Suhe doline, ni padel dež ali sneg že milijone let.",
    wikiTopic: "Antarctica",
    sourceName: "NASA Earth Observatory (EN)",
    sourceUrl: "https://earthobservatory.nasa.gov/"
  },
  {
    id: "geo-4",
    category: "geografija",
    title: "Avstralija je širša od Lune",
    text: "Če bi lahko Luno postavili ob bok Avstraliji, bi bila Avstralija širša! Premer Lune meri okoli 3.474 kilometrov, Avstralija pa od vzhoda do zahoda meri približno 4.000 kilometrov.",
    wikiTopic: "Australia",
    sourceName: "Geoscience Australia (EN)",
    sourceUrl: "https://www.ga.gov.au/scientific-topics/national-location-information/dimensions"
  },
  {
    id: "geo-5",
    category: "geografija",
    title: "Najkrajši letalski polet na svetu",
    text: "Na Škotskem med sosednjima otokoma Westray in Papa Westray letalo opravi najkrajši redni let na svetu. Let traja le okoli minuto in pol, ob ugodnem vetru pa celo samo 53 sekund!",
    wikiTopic: "Westray_to_Papa_Westray_flight",
    sourceName: "Guinness World Records (EN)",
    sourceUrl: "https://www.guinnessworldrecords.com/"
  },

  // --- DINOZAVRI IN PRETEKLOST ---
  {
    id: "din-1",
    category: "dinozavri",
    title: "Kratke, a močne roke T. reksa",
    text: "Tiranozaver reks je imel ogromno glavo in zobe, velike kot banane, njegove sprednje roke pa so bile dolge le okoli en meter. Kljub majhnosti so bile te roke zelo mišičaste in močne!",
    wikiTopic: "Tyrannosaurus",
    sourceName: "Natural History Museum London (EN)",
    sourceUrl: "https://www.nhm.ac.uk/discover/dino-directory/tyrannosaurus.html"
  },
  {
    id: "din-2",
    category: "dinozavri",
    title: "Stegozaver in T. reks se nista nikoli srečala",
    text: "Čeprav sta oba dinozavra, sta živela v povsem različnih obdobjih. Med stegozaurjem in tiranozavrom reksom je minilo več časa (okoli 80 milijonov let), kot ga je minilo od T. reksa do nas danes!",
    wikiTopic: "Stegosaurus",
    sourceName: "Smithsonian Magazine (EN)",
    sourceUrl: "https://www.smithsonianmag.com/"
  },
  {
    id: "din-3",
    category: "dinozavri",
    title: "Morski psi so starejši od dreves",
    text: "Morski psi so plavali po Zemljinih oceanih že pred več kot 400 milijoni let. To pomeni, da so starejši tako od dinozavrov kot celo od prvih dreves na planetu!",
    wikiTopic: "Shark",
    sourceName: "Natural History Museum (EN)",
    sourceUrl: "https://www.nhm.ac.uk/discover/shark-evolution-a-450-million-year-timeline.html"
  },
  {
    id: "din-4",
    category: "dinozavri",
    title: "Mamuti so živeli še v času piramid",
    text: "Ko so v starem Egiptu gradili veliko piramido v Gizi (pred okoli 4.500 leti), so na oddaljenem Wranglovem otoku na severu Rusije še vedno živeli zadnji volnati mamuti!",
    wikiTopic: "Woolly_mammoth",
    sourceName: "Britannica (EN)",
    sourceUrl: "https://www.britannica.com/animal/woolly-mammoth"
  },
  {
    id: "din-5",
    category: "dinozavri",
    title: "Ptiči so živi potomci dinozavrov",
    text: "Znanstveniki so odkrili, da je imelo veliko dinozavrov perje. Današnji ptiči – od drobnega vrabca do mogočnega orla – so pravzaprav neposredni potomci majhnih pernatih dinozavrov!",
    wikiTopic: "Feathered_dinosaur",
    sourceName: "American Museum of Natural History (EN)",
    sourceUrl: "https://www.amnh.org/exhibitions/dinosaurs-ancient-fossils/liaoning-diorama/feathered-dinosaurs"
  },

  // --- ČLOVEŠKO TELO ---
  {
    id: "tel-1",
    category: "telo",
    title: "Dojenčki imajo več kosti kot odrasli",
    text: "Dojenček se rodi s približno 270 do 300 mehkimi kostmi. Med odraščanjem se nekatere kosti postopoma zrastejo skupaj, tako da ima odrasel človek na koncu natanko 206 kosti.",
    wikiTopic: "Human_skeleton",
    sourceName: "Britannica (EN)",
    sourceUrl: "https://www.britannica.com/science/human-skeleton"
  },
  {
    id: "tel-2",
    category: "telo",
    title: "Neutrudna črpalka v prsih",
    text: "Tvoje srce neutrudno bije podnevi in ponoči. V enem samem dnevu utripne približno 100.000-krat in po žilah požene več kot 7.000 litrov krvi!",
    wikiTopic: "Heart",
    sourceName: "British Heart Foundation (EN)",
    sourceUrl: "https://www.bhf.org.uk/informationsupport/how-a-healthy-heart-works"
  },
  {
    id: "tel-3",
    category: "telo",
    title: "Edinstveni odtis jezika",
    text: "Tako kot ima vsak človek na svetu povsem unikaten prstni odtis, ima vsak izmed nas tudi edinstven odtis svojega jezika – nobena dva človeka nimata enake oblike gubic na jeziku!",
    wikiTopic: "Tongue",
    sourceName: "National Geographic Kids (EN)",
    sourceUrl: "https://kids.nationalgeographic.com/"
  },
  {
    id: "tel-4",
    category: "telo",
    title: "Koža je največji organ telesa",
    text: "Naša koža ni samo zunanji ovoj, ampak največji organ našega telesa. Če bi kožo odraslega človeka razgrnili na tla, bi pokrila skoraj dva kvadratna metra prostora.",
    wikiTopic: "Human_skin",
    sourceName: "National Geographic (EN)",
    sourceUrl: "https://www.nationalgeographic.com/science/article/skin-1"
  },
  {
    id: "tel-5",
    category: "telo",
    title: "Možgani ustvarjajo elektriko",
    text: "V tvojih možganih se milijarde celic pogovarjajo s pomočjo drobnih električnih signalov. Ko si buden, možgani ustvarijo dovolj elektrike (okoli 12 do 25 vatov), da bi lahko napajali majhno varčno LED žarnico!",
    wikiTopic: "Human_brain",
    sourceName: "Scientific American (EN)",
    sourceUrl: "https://www.scientificamerican.com/"
  },

  // --- SVETOVNI REKORDI ---
  {
    id: "rek-1",
    category: "rekordi",
    title: "Hitrejši od športnega avtomobila",
    text: "Gepard je najhitrejša kopenska žival na svetu. Od 0 do 100 km/h lahko pospeši v samo treh sekundah, njegova največja hitrost pa doseže okoli 110 kilometrov na uro!",
    wikiTopic: "Cheetah",
    sourceName: "Guinness World Records (EN)",
    sourceUrl: "https://www.guinnessworldrecords.com/world-records/fastest-land-animal"
  },
  {
    id: "rek-2",
    category: "rekordi",
    title: "Drevo višje od nebotičnika",
    text: "Najvišje znano živo drevo na svetu je obalna sekvoja z imenom Hiperion v Kaliforniji. Visoka je kar 115,9 metra – to je višje kot 35-nadstropna stolpnica!",
    wikiTopic: "Sequoia_sempervirens",
    sourceName: "Guinness World Records (EN)",
    sourceUrl: "https://www.guinnessworldrecords.com/world-records/tallest-tree-living"
  },
  {
    id: "rek-3",
    category: "rekordi",
    title: "Najgloblja točka v oceanu",
    text: "Marianski jarek v Tihem oceanu je najgloblji kraj na Zemlji – sega skoraj 11 kilometrov pod gladino morja. Če bi na njegovo dno postavili najvišjo goro Mount Everest, bi bil vrh še vedno več kot 2 kilometra pod vodo!",
    wikiTopic: "Mariana_Trench",
    sourceName: "NOAA Ocean Exploration (EN)",
    sourceUrl: "https://oceanexplorer.noaa.gov/facts/mariana-trench.html"
  },
  {
    id: "rek-4",
    category: "rekordi",
    title: "Rekordni polet papirnatega letala",
    text: "Svetovni rekord za najdlje vrženo papirnato letalo znaša neverjetnih 88,3 metra! To je skoraj toliko, kot znaša dolžina celotnega nogometnega igrišča.",
    wikiTopic: "Paper_plane",
    sourceName: "Guinness World Records (EN)",
    sourceUrl: "https://www.guinnessworldrecords.com/world-records/farthest-flight-by-a-paper-aircraft"
  },
  {
    id: "rek-5",
    category: "rekordi",
    title: "Sesalec velik kot čmrlj",
    text: "Čmrljev netopir s Tajske velja za najmanjšega sesalca na svetu po dolžini telesa. Dolg je komaj približno 3 centimetre in tehta manj kot dva grama – manj kot kovanec za en evro!",
    wikiTopic: "Kitti's_hog-nosed_bat",
    sourceName: "Guinness World Records (EN)",
    sourceUrl: "https://www.guinnessworldrecords.com/world-records/smallest-mammal"
  }
];