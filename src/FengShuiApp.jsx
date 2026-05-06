import React, { useState, useMemo, useEffect } from 'react';
import {
  Check, Sparkles, Plus, ArrowLeft, ChevronDown, Trash,
  Sofa, Bed, ChefHat, Bath, Briefcase, DoorOpen,
  Wind, Sun, Leaf, Trash2, Square,
  Palette, Scale, Droplets, Zap, Star, Wrench
} from 'lucide-react';
import VeyaLogo from './VeyaLogo.jsx';

// =====================================================
// TRANSLATIONS
// =====================================================
const TRANSLATIONS = {
  no: {
    appTitle: 'VEYA',
    appTagline: 'HJEMMETS HARMONI',
    chiFlow: 'chi-flyt',
    yourRooms: 'DINE ROM',
    rooms: 'rom',
    tipsCompleted: 'tips fullført',
    addRoom: 'Legg til rom',
    chooseRoomType: 'Velg romtype',
    cancel: 'Avbryt',
    delete: 'Slett',
    deleteRoom: 'Slett rom',
    deleteConfirmTitle: 'Slette',
    deleteConfirmText: 'All fremgang for dette rommet vil bli fjernet. Dette kan ikke angres.',
    dailyWisdom: 'Dagens visdom',
    wisdomQuote: '"Energien følger der oppmerksomheten din hviler."',
    wisdomAttribution: '— Feng Shui prinsipp',
    learnMore: 'Lær mer om feng shui',
    learnMoreIntro: 'Feng shui er den eldgamle kinesiske kunsten å plassere objekter for å skape harmoni mellom mennesker og deres omgivelser. Trykk på en kategori for å lære hva den betyr.',
    back: 'Tilbake',
    roomScore: 'Romets score',
    balance: 'BALANSE',
    checklist: 'Sjekkliste',
    checklistHelp: 'Trykk på sirkelen for å hake av. Trykk på selve tipset for å lære hvorfor det skaper god energi.',
    whyItWorks: 'Hvorfor det fungerer',
    excellentChi: 'Strålende chi-flyt!',
    foundBalance: 'Dette rommet har funnet sin balanse',
    tips: 'TIPS',
    scoreLabels: {
      excellent: 'Strålende',
      good: 'God',
      balanced: 'Balansert',
      sprouting: 'Spirende',
      beginning: 'Begynnelse',
    },
    roomDefaultNames: {
      stue: 'Stuen min',
      soverom: 'Soverommet',
      kjokken: 'Kjøkkenet',
    },
  },
  en: {
    appTitle: 'VEYA',
    appTagline: 'HOME HARMONY',
    chiFlow: 'chi flow',
    yourRooms: 'YOUR ROOMS',
    rooms: 'rooms',
    tipsCompleted: 'tips completed',
    addRoom: 'Add room',
    chooseRoomType: 'Choose room type',
    cancel: 'Cancel',
    delete: 'Delete',
    deleteRoom: 'Delete room',
    deleteConfirmTitle: 'Delete',
    deleteConfirmText: 'All progress for this room will be removed. This cannot be undone.',
    dailyWisdom: 'Daily wisdom',
    wisdomQuote: '"Energy follows where your attention rests."',
    wisdomAttribution: '— Feng Shui principle',
    learnMore: 'Learn more about feng shui',
    learnMoreIntro: 'Feng shui is the ancient Chinese art of placing objects to create harmony between people and their surroundings. Tap a category to learn what it means.',
    back: 'Back',
    roomScore: 'Room score',
    balance: 'BALANCE',
    checklist: 'Checklist',
    checklistHelp: 'Tap the circle to check off. Tap the tip itself to learn why it creates good energy.',
    whyItWorks: 'Why it works',
    excellentChi: 'Excellent chi flow!',
    foundBalance: 'This room has found its balance',
    tips: 'TIPS',
    scoreLabels: {
      excellent: 'Excellent',
      good: 'Good',
      balanced: 'Balanced',
      sprouting: 'Sprouting',
      beginning: 'Beginning',
    },
    roomDefaultNames: {
      stue: 'My living room',
      soverom: 'Bedroom',
      kjokken: 'Kitchen',
    },
  },
};

// =====================================================
// ROOM TYPES (with translations)
// =====================================================
const ROOM_TYPES = {
  stue: {
    label: { no: 'Stue', en: 'Living room' },
    Icon: Sofa,
    tips: [
      { id: 's1', category: 'furniture',
        text: { no: 'Plasser sofaen mot en fast vegg, ikke med ryggen mot døren', en: 'Place the sofa against a solid wall, not with its back to the door' },
        why: { no: 'I feng shui kalles dette "kommandoposisjonen". Når du har en solid vegg bak deg og kan se inngangen, signaliserer kroppen at du er trygg. Det reduserer ubevisst stress og lar deg slappe ordentlig av.', en: 'In feng shui this is called the "command position". When you have a solid wall behind you and can see the entrance, your body signals safety. This reduces unconscious stress and lets you truly relax.' } },
      { id: 's2', category: 'flow',
        text: { no: 'Hold midten av rommet (Tai Chi-området) åpent og fritt', en: 'Keep the center of the room (Tai Chi area) open and free' },
        why: { no: 'Senter av rommet representerer balanse og helhet i bagua-kartet. En åpen midte lar chi-energien sirkulere fritt gjennom hele rommet i stedet for å stagnere.', en: 'The center of a room represents balance and wholeness in the bagua map. An open center allows chi to circulate freely throughout the entire room instead of stagnating.' } },
      { id: 's3', category: 'light',
        text: { no: 'Bruk myk, rund belysning – unngå skarpe spotter rett over sitteplasser', en: 'Use soft, rounded lighting – avoid sharp spotlights directly above seating' },
        why: { no: 'Skarpt lys ovenfra skaper "skarp chi" (sha chi) som kan oppleves som press. Mykt, indirekte lys fremmer yin-energi som er rolig og avslappende – ideelt for et rom hvor du skal hvile.', en: 'Sharp light from above creates "sharp chi" (sha chi) that can feel like pressure. Soft, indirect light promotes yin energy that is calm and relaxing – ideal for a room where you rest.' } },
      { id: 's4', category: 'elements',
        text: { no: 'Inkluder en levende plante for å bringe inn tre-element og livsenergi', en: 'Include a living plant to bring in the wood element and life energy' },
        why: { no: 'Tre-elementet symboliserer vekst, kreativitet og fornyelse. Levende planter renser luften og tilfører frisk chi som motvirker stagnant energi fra elektronikk og innendørs luft.', en: 'The wood element symbolizes growth, creativity, and renewal. Living plants purify the air and add fresh chi that counteracts stagnant energy from electronics and indoor air.' } },
      { id: 's5', category: 'declutter',
        text: { no: 'Fjern ødelagte gjenstander og ting du ikke elsker', en: 'Remove broken items and things you do not love' },
        why: { no: 'Ødelagte ting holder energien fastlåst i fortiden og fortid-problemer. Ved å la dem gå, frigjør du plass – fysisk og energetisk – for nye muligheter og det som virkelig betyr noe for deg.', en: 'Broken things keep energy stuck in the past and old problems. By letting them go, you free up space – physically and energetically – for new opportunities and what truly matters to you.' } },
      { id: 's6', category: 'mirrors',
        text: { no: 'Plasser et speil slik at det reflekterer noe vakkert (ikke døren)', en: 'Place a mirror so it reflects something beautiful (not the door)' },
        why: { no: 'Speil dobler det de reflekterer. Reflekterer de en plante, utsikt eller kunst, dobles den gode energien. Reflekterer de døren, sendes chi rett ut igjen før det får virket.', en: 'Mirrors double what they reflect. If they reflect a plant, view, or art, the good energy is doubled. If they reflect the door, chi is sent right back out before it can work.' } },
      { id: 's7', category: 'colors',
        text: { no: 'Bruk varme jordnære farger som terrakotta, beige eller mykt oransje', en: 'Use warm earthy colors like terracotta, beige, or soft orange' },
        why: { no: 'Jordfarger styrker jord-elementet, som handler om stabilitet, omsorg og forankring. De skaper en følelse av "hjem" og hjelper alle som er i rommet til å føle seg trygge og holdt.', en: 'Earth colors strengthen the earth element, which is about stability, care, and grounding. They create a feeling of "home" and help everyone in the room feel safe and held.' } },
    ],
  },
  soverom: {
    label: { no: 'Soverom', en: 'Bedroom' },
    Icon: Bed,
    tips: [
      { id: 'b1', category: 'furniture',
        text: { no: 'Plasser sengen i kommandoposisjon – du ser døren, men ligger ikke rett foran den', en: 'Place the bed in command position – you can see the door but are not directly in front of it' },
        why: { no: 'Soverommet er der du er mest sårbar. Å se døren mens du sover gir en dyp ro, men å ligge rett i linje med døren plasserer deg i "kistepossisjonen" – chi strømmer for sterkt over deg om natten.', en: 'The bedroom is where you are most vulnerable. Seeing the door while you sleep brings deep calm, but lying directly in line with the door puts you in the "coffin position" – chi flows too strongly over you at night.' } },
      { id: 'b2', category: 'furniture',
        text: { no: 'Ha en solid vegg bak hodegjerdet for å føle deg støttet', en: 'Have a solid wall behind the headboard to feel supported' },
        why: { no: 'En vegg bak hodet symboliserer "fjellet" som beskytter deg. Uten støtte – f.eks. seng under et vindu – kan søvnen bli urolig og du kan føle mangel på støtte i livet generelt.', en: 'A wall behind your head symbolizes the "mountain" that protects you. Without support – e.g. a bed under a window – sleep can become restless and you may feel a lack of support in life generally.' } },
      { id: 'b3', category: 'declutter',
        text: { no: 'Fjern elektronikk, TV og treningsutstyr fra rommet', en: 'Remove electronics, TV, and exercise equipment from the room' },
        why: { no: 'Elektronikk skaper aktiv yang-energi som motvirker den rolige yin-energien soverommet trenger for hvile. Treningsutstyr minner deg om "ting å gjøre" og hindrer dyp avslapning.', en: 'Electronics create active yang energy that counteracts the calm yin energy the bedroom needs for rest. Exercise equipment reminds you of "things to do" and prevents deep relaxation.' } },
      { id: 'b4', category: 'balance',
        text: { no: 'Bruk parvise nattbord på begge sider av sengen', en: 'Use paired nightstands on both sides of the bed' },
        why: { no: 'Symmetri fremmer balansert energi mellom partnere – også hvis du er singel og ønsker å invitere et forhold inn. Én nattbord skaper "ulik" energi der én side dominerer.', en: 'Symmetry promotes balanced energy between partners – also if you are single and wish to invite a relationship in. A single nightstand creates "unequal" energy where one side dominates.' } },
      { id: 'b5', category: 'colors',
        text: { no: 'Velg myke, jordnære farger – unngå sterk rødt og knallhvitt', en: 'Choose soft, earthy colors – avoid strong red and bright white' },
        why: { no: 'Rødt er svært yang og stimulerende, mens knallhvitt kan være sterilt og kaldt. Soverommet trenger yin-energi: dempede toner som lavendel, fersken, jordbeige eller dusty rose roer nervesystemet.', en: 'Red is very yang and stimulating, while bright white can be sterile and cold. The bedroom needs yin energy: muted tones like lavender, peach, earth beige, or dusty rose calm the nervous system.' } },
      { id: 'b6', category: 'flow',
        text: { no: 'Hold under sengen tom for oppbevaring (energien skal flyte fritt)', en: 'Keep under the bed empty of storage (energy should flow freely)' },
        why: { no: 'Chi må kunne sirkulere rundt og under deg mens du sover. Bokser med gamle ting, særlig sentimentale, kan skape stagnant energi som bokstavelig talt ligger under deg om natten.', en: 'Chi needs to circulate around and under you while you sleep. Boxes of old things, especially sentimental ones, can create stagnant energy that literally lies beneath you at night.' } },
      { id: 'b7', category: 'light',
        text: { no: 'Heng gardiner som blokkerer lys helt om natten', en: 'Hang curtains that block light completely at night' },
        why: { no: 'Mørke om natten støtter kroppens naturlige yin-rytme og melatoninproduksjon. Selv litt lys utenfra forstyrrer den dype chi-fornyelsen som skjer mens du sover.', en: 'Darkness at night supports the body\'s natural yin rhythm and melatonin production. Even a little light from outside disturbs the deep chi renewal that happens while you sleep.' } },
      { id: 'b8', category: 'mirrors',
        text: { no: 'Unngå speil som reflekterer sengen', en: 'Avoid mirrors that reflect the bed' },
        why: { no: 'Tradisjonell feng shui sier at sjelen reiser om natten, og et speil som reflekterer deg kan skape urolig søvn eller mareritt. Mange opplever bedre søvn når de dekker eller fjerner slike speil.', en: 'Traditional feng shui says the soul travels at night, and a mirror reflecting you can cause restless sleep or nightmares. Many experience better sleep when they cover or remove such mirrors.' } },
    ],
  },
  kjokken: {
    label: { no: 'Kjøkken', en: 'Kitchen' },
    Icon: ChefHat,
    tips: [
      { id: 'k1', category: 'cleanliness',
        text: { no: 'Hold komfyren ren – den representerer rikdom og helse', en: 'Keep the stove clean – it represents wealth and health' },
        why: { no: 'I feng shui er komfyren et symbol på familiens velstand og næring. En skitten eller ødelagt komfyr antyder at du ikke "tar deg av" velstanden din. Ren komfyr = ren økonomi.', en: 'In feng shui the stove symbolizes the family\'s prosperity and nourishment. A dirty or broken stove suggests you are not "taking care of" your prosperity. Clean stove = clean finances.' } },
      { id: 'k2', category: 'flow',
        text: { no: 'Bruk alle kokeplatene jevnlig for å aktivere overflod', en: 'Use all the burners regularly to activate abundance' },
        why: { no: 'Hver kokeplate symboliserer en strøm av inntekt eller mulighet. Når du varierer hvilken du bruker, aktiverer du flere "kanaler" for overflod. En plate som aldri brukes, blir en sovende mulighet.', en: 'Each burner symbolizes a stream of income or opportunity. When you vary which one you use, you activate more "channels" for abundance. A burner never used becomes a dormant opportunity.' } },
      { id: 'k3', category: 'furniture',
        text: { no: 'Sørg for at du kan se inngangen til kjøkkenet mens du lager mat', en: 'Make sure you can see the kitchen entrance while cooking' },
        why: { no: 'Kommandoposisjonen gjelder også her. Hvis du står med ryggen til døren, øker det ubevisst stress mens du lager mat – og maten bærer denne energien videre til de som spiser den.', en: 'The command position applies here too. If you stand with your back to the door, it increases unconscious stress while cooking – and the food carries this energy on to those who eat it.' } },
      { id: 'k4', category: 'elements',
        text: { no: 'Hold ild (komfyr) og vann (vask) atskilt – ikke rett ved siden av hverandre', en: 'Keep fire (stove) and water (sink) separate – not right next to each other' },
        why: { no: 'Ild og vann er motsatte elementer som "slokker" hverandre. Når de står for nær hverandre, oppstår energetisk konflikt som kan vise seg som krangler i familien eller helseproblemer.', en: 'Fire and water are opposite elements that "extinguish" each other. When they are too close, energetic conflict arises that can manifest as family arguments or health problems.' } },
      { id: 'k5', category: 'sharp',
        text: { no: 'Oppbevar kniver i en skuff, ikke synlig på benken', en: 'Store knives in a drawer, not visible on the counter' },
        why: { no: 'Synlige knivblader sender ut "skarp chi" konstant. Selv ubevisst registrerer hjernen disse pekende objektene som mikro-trusler, noe som kan øke irritabilitet i hjemmet.', en: 'Visible knife blades send out "sharp chi" constantly. Even unconsciously, the brain registers these pointing objects as micro-threats, which can increase irritability at home.' } },
      { id: 'k6', category: 'declutter',
        text: { no: 'Fjern utgåtte krydder og mat fra skapene', en: 'Remove expired spices and food from the cupboards' },
        why: { no: 'Gammel mat = gammel, stagnant energi. Krydder mister sin levende essens etter et år, og bærer da bare "tomhet". Frisk mat og friske krydder bringer levende chi inn i måltidene dine.', en: 'Old food = old, stagnant energy. Spices lose their living essence after a year and then carry only "emptiness". Fresh food and fresh spices bring living chi into your meals.' } },
      { id: 'k7', category: 'symbols',
        text: { no: 'Ha frukt i en skål på benken som symbol på overflod', en: 'Keep fruit in a bowl on the counter as a symbol of abundance' },
        why: { no: 'Runde, friske frukter symboliserer rikdom og fullstendighet (særlig appelsiner og epler i kinesisk tradisjon). De aktiverer overflods-energi og minner deg om at du allerede har "nok".', en: 'Round, fresh fruits symbolize wealth and completeness (especially oranges and apples in Chinese tradition). They activate abundance energy and remind you that you already have "enough".' } },
    ],
  },
  bad: {
    label: { no: 'Bad', en: 'Bathroom' },
    Icon: Bath,
    tips: [
      { id: 'ba1', category: 'flow',
        text: { no: 'Hold toalettlokket lukket når det ikke er i bruk', en: 'Keep the toilet lid closed when not in use' },
        why: { no: 'Toalettet er der vann (= rikdom i feng shui) bokstavelig talt forsvinner. Lukket lokk hindrer at god energi og økonomi "spyles ned" sammen.', en: 'The toilet is where water (= wealth in feng shui) literally disappears. A closed lid prevents good energy and finances from being "flushed down" together.' } },
      { id: 'ba2', category: 'flow',
        text: { no: 'Lukk badedøren for å hindre at energi (og rikdom) renner ut', en: 'Close the bathroom door to prevent energy (and wealth) from leaking out' },
        why: { no: 'Bad er energi-lekkasjer i et hjem. En lukket dør holder den gode chi-en inne i hovedboarealet og hindrer at den "siver ut" gjennom rør og avløp.', en: 'Bathrooms are energy leaks in a home. A closed door keeps the good chi inside the main living area and prevents it from "seeping out" through pipes and drains.' } },
      { id: 'ba3', category: 'maintenance',
        text: { no: 'Reparer alle dryppende kraner – lekkende vann = lekkende energi', en: 'Fix all dripping taps – leaking water = leaking energy' },
        why: { no: 'Hver dråpe som drypper bortkastet er et symbol på penger eller energi som lekker fra livet ditt. Mange opplever en merkbar økonomisk forandring etter å ha reparert lekkasjer.', en: 'Every drop that drips wasted is a symbol of money or energy leaking from your life. Many experience a noticeable financial change after repairing leaks.' } },
      { id: 'ba4', category: 'elements',
        text: { no: 'Bruk levende planter for å absorbere fuktig energi', en: 'Use living plants to absorb damp energy' },
        why: { no: 'Planter omdanner stagnant fuktighet til frisk chi. De tilfører også tre-elementet, som balanserer den dominerende vann-energien på badet og skaper harmoni mellom elementene.', en: 'Plants convert stagnant moisture into fresh chi. They also add the wood element, which balances the dominant water energy in the bathroom and creates harmony between the elements.' } },
      { id: 'ba5', category: 'colors',
        text: { no: 'Heng opp ferske håndklær i jordnære farger', en: 'Hang fresh towels in earthy colors' },
        why: { no: 'Jordfarger (beige, terrakotta, sand) "demmer opp" for vannet og gir balanse. Friske håndklær symboliserer at du verdsetter deg selv – grunnleggende egenomsorg er feng shui i praksis.', en: 'Earth colors (beige, terracotta, sand) "dam up" the water and provide balance. Fresh towels symbolize that you value yourself – basic self-care is feng shui in practice.' } },
      { id: 'ba6', category: 'light',
        text: { no: 'Sørg for god ventilasjon og naturlig lys hvis mulig', en: 'Ensure good ventilation and natural light if possible' },
        why: { no: 'Stillestående luft = stillestående chi. Bevegelse av luft (yang) motvirker den tunge yin-energien fra mye vann og lukkede rom, og skaper et bad som faktisk føles forfriskende.', en: 'Still air = still chi. Air movement (yang) counteracts the heavy yin energy from lots of water and closed rooms, creating a bathroom that actually feels refreshing.' } },
    ],
  },
  kontor: {
    label: { no: 'Hjemmekontor', en: 'Home office' },
    Icon: Briefcase,
    tips: [
      { id: 'o1', category: 'furniture',
        text: { no: 'Plasser pulten i kommandoposisjon – ser døren, ryggen mot vegg', en: 'Place the desk in command position – facing the door, back to the wall' },
        why: { no: 'Når du er trygg fysisk, kan hjernen din bruke energien sin på fokusert arbeid i stedet for ubevisst varsomhet. Studier av kontor-ergonomi støtter det feng shui har sagt i tusen år.', en: 'When you are physically safe, your brain can spend its energy on focused work instead of unconscious vigilance. Office ergonomics studies support what feng shui has said for a thousand years.' } },
      { id: 'o2', category: 'furniture',
        text: { no: 'Ikke sitt med ryggen mot et vindu under arbeid', en: 'Do not sit with your back to a window while working' },
        why: { no: 'Et vindu bak deg gir ingen "støtte" – chi flyr forbi deg ut vinduet, og det samme kan skje med fokuset og karrieremuligheter. Et fjell (vegg) bak deg gir karrierestabilitet.', en: 'A window behind you provides no "support" – chi flies past you out the window, and the same can happen to focus and career opportunities. A mountain (wall) behind you provides career stability.' } },
      { id: 'o3', category: 'declutter',
        text: { no: 'Hold pulten ryddig – kaos ute = kaos inne', en: 'Keep the desk tidy – chaos outside = chaos inside' },
        why: { no: 'En ryddig pult er en ryddig hjerne. Hver bunke med papir er en uavsluttet beslutning, og hver beslutning tar mental energi. Et rent arbeidsfelt = mer kapasitet til faktisk arbeid.', en: 'A tidy desk is a tidy mind. Every pile of paper is an unfinished decision, and every decision takes mental energy. A clean workspace = more capacity for actual work.' } },
      { id: 'o4', category: 'elements',
        text: { no: 'Inkluder noe levende – plante eller blomster for vekst-energi', en: 'Include something living – a plant or flowers for growth energy' },
        why: { no: 'Tre-elementet aktiverer vekst, ekspansjon og nye muligheter – nøyaktig hva karrieren trenger. Velg en plante med oppadgående vekst (som en monstera) for å forsterke effekten.', en: 'The wood element activates growth, expansion, and new opportunities – exactly what your career needs. Choose a plant with upward growth (like a monstera) to amplify the effect.' } },
      { id: 'o5', category: 'light',
        text: { no: 'Bruk god, fokusert belysning – unngå skarpt overhead-lys alene', en: 'Use good, focused lighting – avoid harsh overhead light alone' },
        why: { no: 'Lag-på-lag belysning (skrivebordslampe + ambient lys) skaper dybde og holder yang-energien aktiv uten å være utmattende. For lite lys = sløv chi og dårlig konsentrasjon.', en: 'Layered lighting (desk lamp + ambient light) creates depth and keeps yang energy active without being exhausting. Too little light = sluggish chi and poor concentration.' } },
      { id: 'o6', category: 'symbols',
        text: { no: 'Plasser inspirerende bilder eller vision board i synsfeltet', en: 'Place inspiring images or a vision board in your line of sight' },
        why: { no: 'Det du ser daglig blir programmert inn i underbevisstheten. Bilder av målene dine aktiverer dem energetisk og minner hjernen om hvor du er på vei – feng shui og moderne psykologi enige.', en: 'What you see daily becomes programmed into the subconscious. Images of your goals activate them energetically and remind the brain where you are headed – feng shui and modern psychology agree.' } },
      { id: 'o7', category: 'declutter',
        text: { no: 'Hold kabler og ledninger gjemt og ryddet', en: 'Keep cables and wires hidden and tidy' },
        why: { no: 'Floker av ledninger speiler floker i tankene. Ut av syne, ut av sinn – men ikke i den negative betydningen. Skjulte kabler reduserer visuell støy og frigjør mental kapasitet.', en: 'Tangles of cords mirror tangles in your thoughts. Out of sight, out of mind – but not in the negative sense. Hidden cables reduce visual noise and free up mental capacity.' } },
    ],
  },
  gang: {
    label: { no: 'Inngang/Gang', en: 'Entry/Hallway' },
    Icon: DoorOpen,
    tips: [
      { id: 'g1', category: 'flow',
        text: { no: 'Hold inngangsdøren ren og fri for hindringer – den er "munnen til chi"', en: 'Keep the entrance door clean and free of obstructions – it is the "mouth of chi"' },
        why: { no: 'All energi som kommer inn i hjemmet ditt – inkludert muligheter, gjester og overflod – går gjennom denne døren. En blokkert eller skitten dør betyr blokkerte muligheter i livet ditt.', en: 'All the energy entering your home – including opportunities, guests, and abundance – passes through this door. A blocked or dirty door means blocked opportunities in your life.' } },
      { id: 'g2', category: 'light',
        text: { no: 'Sørg for at lyspæren ved inngangen alltid fungerer', en: 'Make sure the entrance light bulb always works' },
        why: { no: 'Lys ved inngangen "tenner" hjemmet og kaller chi inn. En utbrent lyspære signaliserer "stengt for forretninger" til universet og kan korrespondere med stagnasjon i livet.', en: 'Light at the entrance "ignites" the home and calls chi in. A burned-out bulb signals "closed for business" to the universe and may correspond with stagnation in your life.' } },
      { id: 'g3', category: 'declutter',
        text: { no: 'Unngå å samle sko, post og rot rett innenfor døren', en: 'Avoid collecting shoes, mail, and clutter just inside the door' },
        why: { no: 'Det første hjernen registrerer når du kommer hjem setter tonen for hvordan du føler deg. Rot ved inngangen = mental belastning fra første sekund. Klar inngang = klar pust.', en: 'The first thing your brain registers when you come home sets the tone for how you feel. Clutter at the entrance = mental burden from the first second. Clear entrance = clear breath.' } },
      { id: 'g4', category: 'mirrors',
        text: { no: 'Heng opp et speil – men ikke rett mot døren', en: 'Hang a mirror – but not directly facing the door' },
        why: { no: 'Speil til siden utvider rommet og lar god chi sirkulere. Et speil rett mot døren skyver derimot all innkommende energi (og muligheter) rett ut igjen. Plasseringen er alt.', en: 'A mirror to the side expands the room and lets good chi circulate. A mirror directly facing the door, however, pushes all incoming energy (and opportunities) right back out. Placement is everything.' } },
      { id: 'g5', category: 'symbols',
        text: { no: 'Legg til noe vakkert ved inngangen – plante, kunst eller en vase', en: 'Add something beautiful at the entrance – plant, art, or a vase' },
        why: { no: 'Det første du ser når du kommer hjem bør gi deg glede. Vakker chi i inngangspartiet "ønsker velkommen" og setter tonen for hvordan du opplever resten av hjemmet.', en: 'The first thing you see when you come home should bring you joy. Beautiful chi at the entrance "welcomes" and sets the tone for how you experience the rest of your home.' } },
      { id: 'g6', category: 'maintenance',
        text: { no: 'Sørg for at dørklokken fungerer og lyder klart', en: 'Make sure the doorbell works and sounds clear' },
        why: { no: 'Lyd er energi i bevegelse. En fungerende dørklokke aktiverer chi når noen kommer – en stille klokke kan korrespondere med følelsen av at "ingenting skjer" i livet ditt.', en: 'Sound is energy in motion. A working doorbell activates chi when someone arrives – a silent bell may correspond with the feeling that "nothing is happening" in your life.' } },
    ],
  },
};

// =====================================================
// CATEGORIES
// =====================================================
const CATEGORIES = [
  { id: 'furniture', name: { no: 'Møblering', en: 'Furniture placement' }, Icon: Sofa, color: '#E8956B',
    description: { no: 'Hvordan møbler er plassert avgjør hvordan energi (chi) beveger seg gjennom rommet. Kommandoposisjonen – der du ser inngangen og har solid støtte bak – er kjernen i feng shui og lar nervesystemet falle til ro.', en: 'How furniture is placed determines how energy (chi) moves through a room. The command position – where you see the entrance and have solid support behind you – is the core of feng shui and lets the nervous system settle.' } },
  { id: 'flow', name: { no: 'Energiflyt', en: 'Energy flow' }, Icon: Wind, color: '#F4A261',
    description: { no: 'Chi skal flyte som en mild elv – ikke for raskt (gjennom rette korridorer) eller for sakte (i kroker med mye rot). God flyt betyr at energien beveger seg jevnt og næringsrikt gjennom hjemmet ditt.', en: 'Chi should flow like a gentle river – not too fast (through straight corridors) or too slow (in cluttered corners). Good flow means energy moves evenly and nourishingly through your home.' } },
  { id: 'light', name: { no: 'Lys', en: 'Light' }, Icon: Sun, color: '#F6BD60',
    description: { no: 'Lys er ren yang-energi. Naturlig lys er den sterkeste formen for chi og aktiverer rommet. Forskjellige lyskilder på ulike nivåer skaper dybde og lar deg justere energi etter dagens behov.', en: 'Light is pure yang energy. Natural light is the strongest form of chi and activates the room. Different light sources at varied levels create depth and let you adjust energy to the needs of the day.' } },
  { id: 'elements', name: { no: 'Elementer', en: 'Elements' }, Icon: Leaf, color: '#A8B8D8',
    description: { no: 'De fem elementene – tre, ild, jord, metall og vann – må være i balanse i hjemmet. Hvert element har en oppgave: tre gir vekst, ild gir lidenskap, jord gir stabilitet, metall gir klarhet, vann gir fornyelse.', en: 'The five elements – wood, fire, earth, metal, and water – must be balanced in the home. Each has a role: wood brings growth, fire brings passion, earth brings stability, metal brings clarity, water brings renewal.' } },
  { id: 'declutter', name: { no: 'Rydding', en: 'Decluttering' }, Icon: Trash2, color: '#C8B6A6',
    description: { no: 'Rot er stagnant energi i fysisk form. Hver gjenstand bærer en historie og en vekt. Når du rydder, frigjør du ikke bare plass i hjemmet, men også mental kapasitet og rom for nytt å komme inn.', en: 'Clutter is stagnant energy in physical form. Every object carries a story and a weight. When you declutter, you free up not only space in your home but also mental capacity and room for new things to enter.' } },
  { id: 'mirrors', name: { no: 'Speil', en: 'Mirrors' }, Icon: Square, color: '#B8A4C9',
    description: { no: 'Speil dobler det de reflekterer – både fysisk og energetisk. Plassert riktig utvider de gode kvaliteter som lys, planter og utsikt. Plassert feil kan de sende energi ut, fragmentere chi eller forstyrre søvn.', en: 'Mirrors double what they reflect – both physically and energetically. Placed correctly, they expand good qualities like light, plants, and views. Placed wrong, they can send energy out, fragment chi, or disturb sleep.' } },
  { id: 'colors', name: { no: 'Farger', en: 'Colors' }, Icon: Palette, color: '#E07A5F',
    description: { no: 'Hver farge har en energi og knyttes til ett av de fem elementene. Jordfarger forankrer, blå roer, rødt aktiverer, hvitt rensar. Fargene i hjemmet ditt påvirker stemningen din mer enn du tror.', en: 'Every color has an energy and is linked to one of the five elements. Earth colors ground, blue calms, red activates, white purifies. The colors in your home affect your mood more than you think.' } },
  { id: 'balance', name: { no: 'Balanse', en: 'Balance' }, Icon: Scale, color: '#A0AECD',
    description: { no: 'Yin og yang – ro og aktivitet, mykt og hardt, mørkt og lyst – må begge være til stede. Et hjem som er for yin føles slapt; for yang føles slitsomt. Symmetri i parvise objekter inviterer balanserte forhold.', en: 'Yin and yang – calm and activity, soft and hard, dark and light – must both be present. A home that is too yin feels limp; too yang feels exhausting. Symmetry in paired objects invites balanced relationships.' } },
  { id: 'cleanliness', name: { no: 'Renhold', en: 'Cleanliness' }, Icon: Droplets, color: '#D4A574',
    description: { no: 'Skitt og støv er bokstavelig stagnant energi. Regelmessig renhold er en fysisk handling som "vasker" hjemmets chi. Spesielt komfyren og inngangen bør holdes upåklagelige.', en: 'Dirt and dust are literally stagnant energy. Regular cleaning is a physical act that "washes" the home\'s chi. Especially the stove and entrance should be kept impeccable.' } },
  { id: 'sharp', name: { no: 'Skarpe gjenstander', en: 'Sharp objects' }, Icon: Zap, color: '#9B8AA6',
    description: { no: 'Spisser, hjørner og blader sender ut "sha chi" – aggressiv energi. Skjul kniver, rund av skarpe møbelhjørner, og unngå spisse planter rettet mot sitteplasser. Mykt rundt deg gir mykt inne i deg.', en: 'Points, corners, and blades emit "sha chi" – aggressive energy. Hide knives, soften sharp furniture corners, and avoid spiky plants pointing at seating. Soft around you means soft inside you.' } },
  { id: 'symbols', name: { no: 'Symboler', en: 'Symbols' }, Icon: Star, color: '#E8A87C',
    description: { no: 'Det du omgir deg med, blir til. Bilder, kunst og objekter er ikke bare dekor – de er konstante meldinger til underbevisstheten. Velg symboler som speiler livet du ønsker, ikke det du frykter.', en: 'What you surround yourself with becomes reality. Images, art, and objects are not just decor – they are constant messages to the subconscious. Choose symbols that mirror the life you want, not what you fear.' } },
  { id: 'maintenance', name: { no: 'Vedlikehold', en: 'Maintenance' }, Icon: Wrench, color: '#B5896C',
    description: { no: 'Ødelagte ting holder energi fastlåst i "uavsluttet" tilstand. Hver dryppende kran, hver knirkende dør, hver utbrent lyspære er en liten lekkasje. Reparasjon er feng shui i sin enkleste, mektigste form.', en: 'Broken things keep energy stuck in an "unfinished" state. Every dripping tap, every squeaky door, every burned-out bulb is a small leak. Repair is feng shui in its simplest, most powerful form.' } },
];

const CATEGORY_BY_ID = Object.fromEntries(CATEGORIES.map(c => [c.id, c]));

const STORAGE_KEY = 'fengshui-rooms-v1';
const LANG_KEY = 'fengshui-lang-v1';

const DEFAULT_ROOMS = [
  { id: 'r1', nameKey: 'stue', type: 'stue', completed: {} },
  { id: 'r2', nameKey: 'soverom', type: 'soverom', completed: {} },
  { id: 'r3', nameKey: 'kjokken', type: 'kjokken', completed: {} },
];

export default function FengShuiApp() {
  const [view, setView] = useState('home');
  const [activeRoomId, setActiveRoomId] = useState(null);
  const [rooms, setRooms] = useState(DEFAULT_ROOMS);
  const [showAddRoom, setShowAddRoom] = useState(false);
  const [expandedTip, setExpandedTip] = useState(null);
  const [expandedCategory, setExpandedCategory] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [lang, setLang] = useState('no');

  const t = TRANSLATIONS[lang];

  // Get display name for a room (handles both default and custom-added rooms)
  const getRoomName = (room) => {
    if (room.nameKey) {
      return t.roomDefaultNames[room.nameKey];
    }
    if (room.customName) {
      return room.customName;
    }
    return ROOM_TYPES[room.type].label[lang];
  };

  // Load from storage
  useEffect(() => {
    const load = async () => {
      try {
        if (typeof window !== 'undefined' && window.localStorage) {
          const saved = window.localStorage.getItem(STORAGE_KEY);
          if (saved) {
            const parsed = JSON.parse(saved);
            if (Array.isArray(parsed) && parsed.length > 0) {
              setRooms(parsed);
            }
          }
          const savedLang = window.localStorage.getItem(LANG_KEY);
          if (savedLang === 'no' || savedLang === 'en') {
            setLang(savedLang);
          }
        }
      } catch (e) {
        // No saved data
      }
      setIsLoaded(true);
    };
    load();
  }, []);

  // Save rooms when changed
  useEffect(() => {
    if (!isLoaded) return;
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(rooms));
      }
    } catch (e) {
      console.error('Could not save:', e);
    }
  }, [rooms, isLoaded]);

  // Save lang when changed
  useEffect(() => {
    if (!isLoaded) return;
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(LANG_KEY, lang);
      }
    } catch (e) {
      console.error('Could not save lang:', e);
    }
  }, [lang, isLoaded]);

  const calculateScore = (room) => {
    const tips = ROOM_TYPES[room.type].tips;
    const completed = Object.values(room.completed).filter(Boolean).length;
    return Math.round((completed / tips.length) * 100);
  };

  const overallScore = useMemo(() => {
    if (rooms.length === 0) return 0;
    const total = rooms.reduce((sum, r) => sum + calculateScore(r), 0);
    return Math.round(total / rooms.length);
  }, [rooms]);

  const toggleTip = (roomId, tipId) => {
    setRooms(rooms.map(r =>
      r.id === roomId
        ? { ...r, completed: { ...r.completed, [tipId]: !r.completed[tipId] } }
        : r
    ));
  };

  const addRoom = (type) => {
    setRooms([...rooms, {
      id: `r${Date.now()}`,
      type,
      completed: {},
    }]);
    setShowAddRoom(false);
  };

  const deleteRoom = (roomId) => {
    setRooms(rooms.filter(r => r.id !== roomId));
    setConfirmDelete(null);
    if (activeRoomId === roomId) {
      setView('home');
      setActiveRoomId(null);
    }
  };

  const getScoreLabel = (score) => {
    if (score >= 80) return t.scoreLabels.excellent;
    if (score >= 60) return t.scoreLabels.good;
    if (score >= 40) return t.scoreLabels.balanced;
    if (score >= 20) return t.scoreLabels.sprouting;
    return t.scoreLabels.beginning;
  };

  const activeRoom = rooms.find(r => r.id === activeRoomId);

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(180deg, #B8C5D6 0%, #D4B896 35%, #E8956B 60%, #F4A261 80%, #F6BD60 100%)',
      fontFamily: "'IBM Plex Sans', system-ui, sans-serif",
      padding: '0',
      position: 'relative',
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@300;400;500;600;700&family=IBM+Plex+Mono:wght@300;400;500&display=swap');
        * { box-sizing: border-box; }
        .mono { font-family: 'IBM Plex Mono', monospace; letter-spacing: 0.05em; }
        .heading { font-family: 'IBM Plex Sans', system-ui, sans-serif; font-weight: 500; letter-spacing: -0.005em; }
        .display-num { font-family: 'IBM Plex Sans', system-ui, sans-serif; font-weight: 300; letter-spacing: -0.04em; }
        .body-text { font-family: 'IBM Plex Sans', system-ui, sans-serif; font-weight: 400; }

        .grain {
          position: fixed; inset: 0; pointer-events: none; opacity: 0.08; z-index: 1;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
        }

        .card { background: #F5EFE6; border-radius: 12px; box-shadow: 0 4px 24px rgba(80, 50, 30, 0.15); }
        .tip-card { background: #FAF6EE; border-radius: 8px; border-left: 3px solid; transition: all 0.25s ease; cursor: pointer; overflow: hidden; }
        .tip-card:hover { box-shadow: 0 4px 12px rgba(80, 50, 30, 0.1); }
        .tip-card.done { background: #EFE7D6; opacity: 0.75; }

        .check-circle { width: 22px; height: 22px; border-radius: 50%; border: 1.5px solid #C4A57B; display: flex; align-items: center; justify-content: center; flex-shrink: 0; transition: all 0.25s ease; }
        .check-circle.done { background: #E8956B; border-color: transparent; }

        .room-tile { background: #F5EFE6; border-radius: 12px; padding: 18px; cursor: pointer; transition: all 0.3s ease; border: 1px solid rgba(184, 137, 108, 0.15); }
        .room-tile:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(80, 50, 30, 0.12); }

        .icon-bubble { width: 40px; height: 40px; border-radius: 10px; background: #EFE3D2; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .icon-bubble-large { width: 56px; height: 56px; border-radius: 12px; background: rgba(245, 239, 230, 0.5); backdrop-filter: blur(10px); border: 1px solid rgba(245, 239, 230, 0.7); display: flex; align-items: center; justify-content: center; }

        .progress-bar { height: 6px; background: rgba(180, 140, 100, 0.2); border-radius: 100px; overflow: hidden; position: relative; }
        .progress-fill { height: 100%; background: linear-gradient(90deg, #F6BD60 0%, #F4A261 50%, #E8956B 100%); border-radius: 100px; transition: width 0.6s cubic-bezier(0.4, 0, 0.2, 1); }

        .dot { width: 6px; height: 6px; border-radius: 50%; display: inline-block; margin-right: 4px; }

        .btn { font-family: 'IBM Plex Mono', monospace; font-size: 11px; letter-spacing: 0.15em; text-transform: uppercase; padding: 12px 20px; border: none; border-radius: 8px; cursor: pointer; transition: all 0.2s ease; }
        .btn-ghost { background: transparent; color: #2C2418; border: 1px solid #2C2418; }
        .btn-ghost:hover { background: #2C2418; color: #F5EFE6; }
        .btn-danger { background: #B5546B; color: #F5EFE6; }

        @keyframes fadeUp { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes expandDown { from { opacity: 0; max-height: 0; } to { opacity: 1; max-height: 400px; } }
        .fade-up { animation: fadeUp 0.4s ease forwards; }
        .expand-down { animation: expandDown 0.35s ease forwards; }

        .divider { height: 1px; background: linear-gradient(90deg, transparent, rgba(108, 89, 71, 0.3), transparent); }
        .sun-rays { width: 80px; height: 40px; }
        .sheet-top { border-top-left-radius: 16px; border-top-right-radius: 16px; }

        .why-text { font-family: 'IBM Plex Sans', system-ui, sans-serif; font-weight: 400; font-size: 13px; line-height: 1.6; color: #5C4B38; padding-top: 10px; margin-top: 10px; border-top: 1px solid rgba(108, 89, 71, 0.15); }
        .why-label { font-family: 'IBM Plex Mono', monospace; font-size: 9px; letter-spacing: 0.18em; text-transform: uppercase; color: #8A7558; margin-bottom: 4px; display: block; }

        .category-card { background: #FAF6EE; border-radius: 8px; padding: 14px 16px; cursor: pointer; transition: all 0.25s ease; border-left: 3px solid; }
        .category-card:hover { background: #EFE7D6; }

        .delete-btn-inline {
          background: transparent; border: none; cursor: pointer;
          width: 28px; height: 28px; border-radius: 6px;
          display: flex; align-items: center; justify-content: center;
          color: #B89878; transition: all 0.2s; flex-shrink: 0;
          opacity: 0;
        }
        .room-tile:hover .delete-btn-inline { opacity: 0.7; }
        .delete-btn-inline:hover { background: rgba(181, 84, 107, 0.12); color: #B5546B; opacity: 1 !important; }

        .modal-backdrop {
          position: fixed; inset: 0;
          background: rgba(44, 36, 24, 0.5);
          backdrop-filter: blur(4px);
          display: flex; align-items: center; justify-content: center;
          z-index: 100; padding: 20px;
          animation: fadeUp 0.2s ease forwards;
        }
        .modal {
          background: #F5EFE6; border-radius: 16px;
          padding: 24px; max-width: 360px; width: 100%;
          box-shadow: 0 20px 60px rgba(0,0,0,0.3);
        }

        .lang-toggle {
          display: inline-flex;
          background: rgba(245, 239, 230, 0.4);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(245, 239, 230, 0.6);
          border-radius: 8px;
          padding: 3px;
          gap: 2px;
        }
        .lang-btn {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.1em;
          padding: 5px 10px;
          border: none;
          background: transparent;
          color: #2C2418;
          cursor: pointer;
          border-radius: 5px;
          transition: all 0.2s;
          font-weight: 500;
        }
        .lang-btn.active {
          background: #2C2418;
          color: #F5EFE6;
        }
        .lang-btn:not(.active):hover {
          background: rgba(44, 36, 24, 0.08);
        }

        @media (hover: none) {
          .delete-btn-inline { opacity: 0.6; }
        }
      `}</style>

      <div className="grain"></div>

      <div style={{ maxWidth: '480px', margin: '0 auto', position: 'relative', zIndex: 2 }}>

        {view === 'home' && (
          <div className="fade-up">
            <div style={{ padding: '40px 28px 20px', position: 'relative' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '60px' }}>
                <VeyaLogo size={36} color="#2C2418" />
                <div className="lang-toggle">
                  <button
                    className={`lang-btn ${lang === 'no' ? 'active' : ''}`}
                    onClick={() => setLang('no')}
                  >NO</button>
                  <button
                    className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
                    onClick={() => setLang('en')}
                  >EN</button>
                </div>
              </div>

              <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                <div className="heading" style={{ fontSize: '38px', color: '#2C2418', letterSpacing: '0.18em', fontWeight: 500, marginBottom: '6px' }}>
                  {t.appTitle}
                </div>
                <div className="mono" style={{ fontSize: '10px', color: '#2C2418', letterSpacing: '0.3em', marginBottom: '28px', opacity: 0.7 }}>
                  {t.appTagline}
                </div>
                <div className="display-num" style={{ fontSize: '76px', color: '#2C2418', lineHeight: 1 }}>
                  {overallScore}
                  <span className="mono" style={{ fontSize: '20px', marginLeft: '4px', fontWeight: 400 }}>%</span>
                </div>
                <div className="mono" style={{ fontSize: '12px', color: '#6B5947', letterSpacing: '0.2em', marginTop: '8px', textTransform: 'uppercase' }}>
                  {getScoreLabel(overallScore)} {t.chiFlow}
                </div>
              </div>
            </div>

            <div className="sheet-top" style={{ background: '#F5EFE6', padding: '28px 24px 100px', minHeight: '60vh' }}>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <div>
                  <div className="mono" style={{ fontSize: '10px', color: '#2C2418', letterSpacing: '0.2em' }}>
                    {t.yourRooms}
                    <span style={{ marginLeft: '8px' }}>
                      <span className="dot" style={{ background: '#E8956B' }}></span>
                      <span className="dot" style={{ background: '#F4A261' }}></span>
                    </span>
                  </div>
                  <div className="mono" style={{ fontSize: '9px', color: '#6B5947', letterSpacing: '0.15em', marginTop: '4px' }}>
                    {rooms.length} {t.rooms} · {Object.values(rooms).reduce((s, r) => s + Object.values(r.completed).filter(Boolean).length, 0)} {t.tipsCompleted}
                  </div>
                </div>
                <svg className="sun-rays" viewBox="0 0 80 40">
                  <g stroke="#2C2418" strokeWidth="1.2" fill="none">
                    <path d="M 10 38 Q 40 8, 70 38" />
                    <line x1="40" y1="38" x2="40" y2="22" />
                    <line x1="40" y1="38" x2="28" y2="26" />
                    <line x1="40" y1="38" x2="52" y2="26" />
                    <line x1="40" y1="38" x2="20" y2="32" />
                    <line x1="40" y1="38" x2="60" y2="32" />
                    <line x1="40" y1="38" x2="14" y2="36" />
                    <line x1="40" y1="38" x2="66" y2="36" />
                  </g>
                </svg>
              </div>

              <div className="divider" style={{ marginBottom: '20px' }}></div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {rooms.map((room, idx) => {
                  const score = calculateScore(room);
                  const tips = ROOM_TYPES[room.type].tips;
                  const done = Object.values(room.completed).filter(Boolean).length;
                  const RoomIcon = ROOM_TYPES[room.type].Icon;
                  const roomName = getRoomName(room);
                  return (
                    <div
                      key={room.id}
                      className="room-tile fade-up"
                      style={{ animationDelay: `${idx * 80}ms` }}
                      onClick={() => { setActiveRoomId(room.id); setView('room'); setExpandedTip(null); }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px', gap: '12px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flex: 1, minWidth: 0 }}>
                          <div className="icon-bubble">
                            <RoomIcon size={20} color="#8A6B4A" strokeWidth={1.5} />
                          </div>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                              <div className="heading" style={{ fontSize: '18px', color: '#2C2418', lineHeight: 1.1, fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                {roomName}
                              </div>
                              <button
                                className="delete-btn-inline"
                                onClick={(e) => { e.stopPropagation(); setConfirmDelete(room.id); }}
                                title={t.deleteRoom}
                                aria-label={t.deleteRoom}
                              >
                                <Trash size={13} strokeWidth={1.5} />
                              </button>
                            </div>
                            <div className="mono" style={{ fontSize: '10px', color: '#6B5947', letterSpacing: '0.15em', marginTop: '4px' }}>
                              {done}/{tips.length} {t.tips}
                            </div>
                          </div>
                        </div>
                        <div style={{ textAlign: 'right', flexShrink: 0 }}>
                          <div className="display-num" style={{ fontSize: '28px', color: '#2C2418', lineHeight: 1 }}>
                            {score}<span className="mono" style={{ fontSize: '12px', fontWeight: 400 }}>%</span>
                          </div>
                        </div>
                      </div>
                      <div className="progress-bar">
                        <div className="progress-fill" style={{ width: `${score}%` }}></div>
                      </div>
                    </div>
                  );
                })}

                {!showAddRoom && (
                  <button
                    onClick={() => setShowAddRoom(true)}
                    style={{
                      background: 'transparent', border: '1px dashed #C4A57B', borderRadius: '12px',
                      padding: '18px', cursor: 'pointer', display: 'flex', alignItems: 'center',
                      justifyContent: 'center', gap: '8px', color: '#6B5947', transition: 'all 0.2s',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(196, 165, 123, 0.08)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
                  >
                    <Plus size={16} strokeWidth={1.5} />
                    <span className="mono" style={{ fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
                      {t.addRoom}
                    </span>
                  </button>
                )}

                {showAddRoom && (
                  <div className="card fade-up" style={{ padding: '20px', background: '#FAF6EE' }}>
                    <div className="mono" style={{ fontSize: '10px', letterSpacing: '0.2em', color: '#2C2418', marginBottom: '14px', textTransform: 'uppercase' }}>
                      {t.chooseRoomType}
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                      {Object.entries(ROOM_TYPES).map(([key, val]) => {
                        const ItemIcon = val.Icon;
                        return (
                          <button
                            key={key}
                            onClick={() => addRoom(key)}
                            style={{
                              background: '#F5EFE6', border: '1px solid rgba(184, 137, 108, 0.2)',
                              borderRadius: '8px', padding: '12px', cursor: 'pointer',
                              display: 'flex', alignItems: 'center', gap: '10px',
                              textAlign: 'left', transition: 'all 0.2s',
                            }}
                            onMouseEnter={(e) => { e.currentTarget.style.background = '#EFE7D6'; }}
                            onMouseLeave={(e) => { e.currentTarget.style.background = '#F5EFE6'; }}
                          >
                            <ItemIcon size={18} color="#8A6B4A" strokeWidth={1.5} />
                            <span className="heading" style={{ fontSize: '14px', color: '#2C2418', fontWeight: 500 }}>{val.label[lang]}</span>
                          </button>
                        );
                      })}
                    </div>
                    <button onClick={() => setShowAddRoom(false)} className="btn btn-ghost" style={{ marginTop: '14px', width: '100%' }}>
                      {t.cancel}
                    </button>
                  </div>
                )}
              </div>

              <div style={{ marginTop: '32px' }}>
                <div className="divider" style={{ marginBottom: '20px' }}></div>
                <div className="mono" style={{ fontSize: '10px', letterSpacing: '0.2em', color: '#6B5947', marginBottom: '8px', textTransform: 'uppercase' }}>
                  {t.dailyWisdom}
                </div>
                <div className="heading" style={{ fontSize: '20px', color: '#2C2418', lineHeight: 1.4, fontWeight: 400, fontStyle: 'italic' }}>
                  {t.wisdomQuote}
                </div>
                <div className="mono" style={{ fontSize: '10px', color: '#6B5947', marginTop: '8px', letterSpacing: '0.15em' }}>
                  {t.wisdomAttribution}
                </div>
              </div>

              <div style={{ marginTop: '40px' }}>
                <div className="divider" style={{ marginBottom: '24px' }}></div>
                <div className="mono" style={{ fontSize: '10px', color: '#2C2418', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '8px' }}>
                  {t.learnMore}
                </div>
                <div className="body-text" style={{ fontSize: '13px', color: '#5C4B38', lineHeight: 1.6, marginBottom: '20px' }}>
                  {t.learnMoreIntro}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {CATEGORIES.map((cat, idx) => {
                    const CatIcon = cat.Icon;
                    const isOpen = expandedCategory === cat.id;
                    return (
                      <div
                        key={cat.id}
                        className="category-card fade-up"
                        style={{ borderLeftColor: cat.color, animationDelay: `${idx * 30}ms` }}
                        onClick={() => setExpandedCategory(isOpen ? null : cat.id)}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <div style={{
                            width: '32px', height: '32px', borderRadius: '8px',
                            background: '#F5EFE6', display: 'flex', alignItems: 'center',
                            justifyContent: 'center', flexShrink: 0,
                          }}>
                            <CatIcon size={16} color={cat.color} strokeWidth={1.6} />
                          </div>
                          <div style={{ flex: 1 }}>
                            <div className="heading" style={{ fontSize: '14px', color: '#2C2418', fontWeight: 500 }}>
                              {cat.name[lang]}
                            </div>
                          </div>
                          <ChevronDown
                            size={16} color="#8A7558" strokeWidth={1.5}
                            style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.25s ease' }}
                          />
                        </div>
                        {isOpen && (
                          <div className="expand-down" style={{ paddingTop: '12px', marginTop: '12px', borderTop: '1px solid rgba(108, 89, 71, 0.15)' }}>
                            <div className="body-text" style={{ fontSize: '13px', lineHeight: 1.6, color: '#5C4B38' }}>
                              {cat.description[lang]}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          </div>
        )}

        {view === 'room' && activeRoom && (() => {
          const RoomIcon = ROOM_TYPES[activeRoom.type].Icon;
          const roomName = getRoomName(activeRoom);
          return (
          <div className="fade-up">
            <div style={{ padding: '24px 24px 16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <button
                  onClick={() => setView('home')}
                  style={{ background: 'transparent', border: 'none', color: '#2C2418', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', padding: 0 }}
                >
                  <ArrowLeft size={16} strokeWidth={1.5} />
                  <span className="mono" style={{ fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
                    {t.back}
                  </span>
                </button>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <VeyaLogo size={24} color="#2C2418" />
                  <div className="lang-toggle">
                    <button className={`lang-btn ${lang === 'no' ? 'active' : ''}`} onClick={() => setLang('no')}>NO</button>
                    <button className={`lang-btn ${lang === 'en' ? 'active' : ''}`} onClick={() => setLang('en')}>EN</button>
                  </div>
                </div>
              </div>

              <div style={{ textAlign: 'center', marginTop: '32px', marginBottom: '20px' }}>
                <div className="icon-bubble-large" style={{ margin: '0 auto 16px' }}>
                  <RoomIcon size={28} color="#2C2418" strokeWidth={1.5} />
                </div>
                <div className="heading" style={{ fontSize: '32px', color: '#2C2418', lineHeight: 1, fontWeight: 500 }}>
                  {roomName}
                </div>
                <div className="mono" style={{ fontSize: '11px', color: '#2C2418', letterSpacing: '0.25em', marginTop: '8px', textTransform: 'uppercase' }}>
                  {ROOM_TYPES[activeRoom.type].label[lang]}
                </div>
              </div>
            </div>

            <div className="sheet-top" style={{ background: '#F5EFE6', padding: '28px 24px 80px' }}>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '12px' }}>
                <div>
                  <div className="mono" style={{ fontSize: '10px', color: '#2C2418', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
                    {t.roomScore}
                  </div>
                  <div className="mono" style={{ fontSize: '9px', color: '#6B5947', letterSpacing: '0.15em', marginTop: '2px' }}>
                    {getScoreLabel(calculateScore(activeRoom)).toUpperCase()} {t.balance}
                  </div>
                </div>
                <div className="display-num" style={{ fontSize: '54px', color: '#2C2418', lineHeight: 1 }}>
                  {calculateScore(activeRoom)}
                  <span className="mono" style={{ fontSize: '18px', fontWeight: 400 }}>%</span>
                </div>
              </div>

              <div className="progress-bar" style={{ marginBottom: '28px' }}>
                <div className="progress-fill" style={{ width: `${calculateScore(activeRoom)}%` }}></div>
              </div>

              <div className="divider" style={{ marginBottom: '24px' }}></div>

              <div className="mono" style={{ fontSize: '10px', color: '#2C2418', letterSpacing: '0.2em', marginBottom: '6px', textTransform: 'uppercase' }}>
                {t.checklist}
                <span style={{ marginLeft: '8px', color: '#6B5947' }}>
                  ({Object.values(activeRoom.completed).filter(Boolean).length}/{ROOM_TYPES[activeRoom.type].tips.length})
                </span>
              </div>
              <div className="body-text" style={{ fontSize: '12px', color: '#8A7558', lineHeight: 1.5, marginBottom: '16px' }}>
                {t.checklistHelp}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {ROOM_TYPES[activeRoom.type].tips.map((tip, idx) => {
                  const done = activeRoom.completed[tip.id];
                  const cat = CATEGORY_BY_ID[tip.category];
                  const color = cat ? cat.color : '#E8956B';
                  const isExpanded = expandedTip === tip.id;
                  return (
                    <div
                      key={tip.id}
                      className={`tip-card fade-up ${done ? 'done' : ''}`}
                      style={{ borderLeftColor: color, padding: '14px 16px', animationDelay: `${idx * 50}ms` }}
                    >
                      <div
                        style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}
                        onClick={() => setExpandedTip(isExpanded ? null : tip.id)}
                      >
                        <div
                          className={`check-circle ${done ? 'done' : ''}`}
                          onClick={(e) => { e.stopPropagation(); toggleTip(activeRoom.id, tip.id); }}
                          style={{ marginTop: '2px' }}
                        >
                          {done && <Check size={12} color="white" strokeWidth={2.5} />}
                        </div>
                        <div style={{ flex: 1 }}>
                          <div
                            className="body-text"
                            style={{
                              fontSize: '14px', color: '#2C2418', lineHeight: 1.45, fontWeight: 400,
                              textDecoration: done ? 'line-through' : 'none',
                              textDecorationColor: 'rgba(44, 36, 24, 0.4)',
                            }}
                          >
                            {tip.text[lang]}
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '6px' }}>
                            <div className="mono" style={{ fontSize: '9px', letterSpacing: '0.18em', color: color, textTransform: 'uppercase', fontWeight: 500 }}>
                              {cat ? cat.name[lang] : tip.category}
                            </div>
                            <ChevronDown
                              size={14} color="#8A7558" strokeWidth={1.5}
                              style={{ transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.25s ease' }}
                            />
                          </div>
                        </div>
                      </div>
                      {isExpanded && (
                        <div className="expand-down">
                          <div className="why-text">
                            <span className="why-label">{t.whyItWorks}</span>
                            {tip.why[lang]}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {calculateScore(activeRoom) >= 80 && (
                <div className="card fade-up" style={{ marginTop: '24px', padding: '20px', background: '#F4A261', textAlign: 'center' }}>
                  <Sparkles size={20} color="#2C2418" style={{ marginBottom: '8px' }} />
                  <div className="heading" style={{ fontSize: '20px', color: '#2C2418', fontWeight: 500 }}>
                    {t.excellentChi}
                  </div>
                  <div className="mono" style={{ fontSize: '10px', color: '#2C2418', letterSpacing: '0.15em', marginTop: '6px', textTransform: 'uppercase' }}>
                    {t.foundBalance}
                  </div>
                </div>
              )}
            </div>
          </div>
          );
        })()}

        {confirmDelete && (() => {
          const room = rooms.find(r => r.id === confirmDelete);
          if (!room) return null;
          const roomName = getRoomName(room);
          return (
            <div className="modal-backdrop" onClick={() => setConfirmDelete(null)}>
              <div className="modal" onClick={(e) => e.stopPropagation()}>
                <div className="heading" style={{ fontSize: '20px', color: '#2C2418', marginBottom: '8px', fontWeight: 500 }}>
                  {t.deleteConfirmTitle} {roomName}?
                </div>
                <div className="body-text" style={{ fontSize: '14px', color: '#5C4B38', lineHeight: 1.5, marginBottom: '20px' }}>
                  {t.deleteConfirmText}
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    onClick={() => setConfirmDelete(null)}
                    className="btn btn-ghost"
                    style={{ flex: 1 }}
                  >
                    {t.cancel}
                  </button>
                  <button
                    onClick={() => deleteRoom(confirmDelete)}
                    className="btn btn-danger"
                    style={{ flex: 1 }}
                  >
                    {t.delete}
                  </button>
                </div>
              </div>
            </div>
          );
        })()}
      </div>
    </div>
  );
}
