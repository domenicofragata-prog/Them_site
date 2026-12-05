// Le serie della pagina Arte: nome, luogo, sottotitolo e testo, in italiano e in inglese.
// Ogni serie ha la sua pagina in /arte/<slug>; Wish Room ha i suoi testi in WishRoomArt.
export interface Serie {
  slug: string;
  series: string; // il valore di `series` nelle opere
  name: string;
  kicker: string;
  sotto_it: string;
  sotto_en: string;
  intro_it: string[];
  intro_en: string[];
}

export const SERIE: Serie[] = [
  {
    slug: 'prompt-poetry',
    series: 'Prompt Poetry',
    sotto_it: 'Ciò che la macchina sogna leggendo una poesia, scritto con le parole che la hanno accesa',
    sotto_en: 'What a machine dreams when it reads a poem, written with the words that set it alight',
    name: 'Prompt Poetry',
    kicker: 'Glitch, Château du Fay, 2026',
    intro_it: [
      `Come legge una poesia una macchina? Prompt Poetry nasce da questa domanda: capire come un algoritmo interpreta visivamente dei versi, e come quelle parole diano vita e forma a un immaginario artificiale. L'idea è dare forma all'intuizione immaginifica che viene prima della forma didascalica.`,
      `Le poesie le scrivo io. La macchina le traduce in immagini, attingendo a frammenti del suo immaginario latente. Poi le parole, che sono a tutti gli effetti il prompt, tornano dentro l'opera e la compongono lettera dopo lettera. Ogni stampa porta l'opera sul fronte e la poesia sul retro. Qui convivono le esistenze e l'immaginazione dell'uomo e dell'algoritmo.`,
      `Le stampe sono state esposte a Glitch, al Château du Fay di Joigny, in Francia, il 7 novembre 2026.`,
    ],
    intro_en: [
      `How does a machine read a poem? Prompt Poetry starts from this question: understanding how an algorithm interprets verses visually, and how those words give life and form to an artificial imaginary. The idea is to give form to the imaginative intuition that comes before the literal form.`,
      `I write the poems. The machine translates them into images, drawing on fragments of its latent imaginary. Then the words, which are in fact the prompt, return inside the work and compose it letter by letter. Each print carries the work on the front and the poem on the back. Here the existences and imaginations of human and algorithm live together.`,
      `The prints were exhibited at Glitch, Château du Fay, Joigny, France, on 7 November 2026.`,
    ],
  },
  {
    slug: 'essence',
    series: 'Essence',
    sotto_it: 'Da lontano il volto di un dio, da vicino il mantra che lo chiama all’esistenza',
    sotto_en: 'From afar the face of a god, up close the mantra that calls it into being',
    name: 'Essence',
    kicker: 'Spiritualism, Torino, 2026',
    intro_it: [
      `Ogni opera della serie è il volto di una divinità del pantheon vedico costruito interamente con le lettere del suo mantra, ripetute e accumulate fino a definire forme, paesaggi e corpi. Quello che a distanza si riconosce come immagine, da vicino si rivela per ciò che è: lettere e suoni che si incarnano nella materia.`,
      `Il linguaggio è il portale attraverso cui l'energia divina si fa forma. Prima della parola c'è soltanto l'indistinto, una potenza cosmica senza contorno né nome. Definire significa porre un confine, tracciare il limite entro cui qualcosa viene alla luce, e il mantra fa esattamente questo, ritaglia dall'energia indifferenziata una figura, le dà un perimetro, la chiama all'esistenza. La tesi è antica quanto il pensiero indiano sul linguaggio. Nella dottrina dello Sphota di Bhartrhari la parola non descrive una realtà già data, la fa scaturire; e prima ancora, nei Veda, Vāc è la dea-parola che nel Rig-Veda dichiara di aver generato le divinità. La forma non è un'entità separata a cui un nome venga apposto come etichetta esterna, è l'emersione stessa del suono reso visibile.`,
      `Il titolo lavora sulla stessa soglia. Essentia, in latino, è ciò che fa essere una cosa quel che è e resta nascosto sotto l'apparenza fino a quando uno sguardo attento non lo porta alla luce, e qui quell'essenza è scritta, in lettere, dentro l'immagine, offerta a chi si avvicina abbastanza da leggerla. Lo spettatore che lo fa compie, senza saperlo, un movimento di natura iniziatica: dall'icona alla parola, dalla forma manifesta al seme sonoro che la genera.`,
      `La serie è stata esposta a Torino nella mostra collettiva Spiritualism di Artàporter, ai Con/Temporary Spaces, dal 17 al 23 settembre 2026.`,
    ],
    intro_en: [
      `Each work in the series is the face of a deity of the Vedic pantheon, built entirely from the letters of its mantra, repeated and layered until they define forms, landscapes and bodies. What from a distance reads as an image, up close reveals itself for what it is: letters and sounds made flesh in matter.`,
      `Language is the portal through which divine energy takes form. Before the word there is only the undifferentiated, a cosmic potency without outline or name. To define is to set a boundary, to trace the limit within which something comes to light, and this is exactly what the mantra does: it carves a figure out of undifferentiated energy, gives it a perimeter, calls it into existence. The thesis is as old as Indian thought on language. In Bhartrhari's doctrine of Sphota the word does not describe a reality already given, it makes it spring forth; and earlier still, in the Vedas, Vāc is the goddess-word who in the Rig-Veda declares that she generated the deities. Form is not a separate entity to which a name is applied as an external label; it is the very emergence of sound made visible.`,
      `The title works on the same threshold. Essentia, in Latin, is what makes a thing what it is, and it remains hidden beneath appearance until an attentive gaze brings it to light. Here that essence is written, in letters, inside the image, offered to whoever draws close enough to read it. The viewer who does so performs, without knowing it, a movement of an initiatic nature: from the icon to the word, from manifest form to the sonic seed that generates it.`,
      `The series was exhibited in Turin in Artàporter's group show Spiritualism, at Con/Temporary Spaces, from 17 to 23 September 2026.`,
    ],
  },
  {
    slug: 'archetipi',
    series: 'Archetipi',
    sotto_it: 'Gli eroi del mito, scritti nelle lingue che li hanno tramandati, fragili e mortali come chi li guarda',
    sotto_en: 'The heroes of myth, written in the languages that handed them down, fragile and mortal as those who look at them',
    name: 'Archetypes',
    kicker: 'Art Dubai Digital, 2025',
    intro_it: [
      `Archetipi investiga l'essenza del simbolismo greco dando forma a figure mitologiche che incarnano le tensioni, le contraddizioni e le fragilità della condizione umana. Questi personaggi, spesso eroi e vittime allo stesso tempo, sono simboli eterni del conflitto tra destino e ribellione, memoria e oblio. Le opere si costruiscono attraverso una trama linguistica stratificata: frammenti di lingue antiche e moderne definiscono l'identità dei soggetti, e il linguaggio traccia il passaggio del mito nel tempo e tra le culture. Stampate su materiali organici come carta cotone o tela naturale, le figure riflettono il legame con il mondo vivente e la loro inevitabile deperibilità: a differenza delle divinità digitali, fredde e univoche, gli archetipi umani emanano un'energia imperfetta, fragile e vitale. Le opere di THEM sono un bug nel sistema algoritmico: una frattura che resiste all'accelerazione e invita alla lentezza, immagini da abitare più che da consumare.`,
      `La serie è stata esposta nel 2025 ad Art Dubai Digital con Holy Club e a Opificio Innova a Cagliari, nella mostra Scatti di Viaggio, e nel 2026 alla Mint Tattoo Gallery di Novara, nella mostra Archetipi e Dei dell'Era Digitale a cura di Marta Ballara, dal 19 marzo al 2 aprile 2026.`,
    ],
    intro_en: [
      `Archetypes explores the deepest essence of humanity by giving form to mythological figures that embody the tensions, contradictions, and fragilities of the human condition. These characters, often both heroes and victims, are timeless symbols of the eternal conflict between fate and rebellion, memory and oblivion. The works are composed through a stratified linguistic texture: fragments of human languages, both ancient and modern, shape each figure's identity, and language becomes a form of collective memory tracing the journey of myth through time and across cultures. Printed on organic materials such as cotton paper or natural canvas, the figures reflect their connection to the living world and their inevitable perishability: unlike the cold perfection of digital deities, THEM's human archetypes carry an imperfect, fragile, and vital energy. THEM's works act as a bug in the algorithmic system: a fracture that resists acceleration and invites slowness, images made to be inhabited rather than consumed.`,
      `The series was exhibited in 2025 at Art Dubai Digital with Holy Club and at Opificio Innova in Cagliari, in the show Scatti di Viaggio, and in 2026 at Mint Tattoo Gallery in Novara, in the show Archetipi e Dei dell'Era Digitale curated by Marta Ballara, from 19 March to 2 April 2026.`,
    ],
  },
  {
    slug: 'gods-of-the-digital-age',
    series: 'Gods of the Digital Age',
    sotto_it: 'Gli antichi dèi rinati nella rete, con il corpo fatto del codice che li ha evocati',
    sotto_en: 'The ancient gods reborn in the network, their bodies made of the code that summoned them',
    name: 'Gods of the Digital Age',
    kicker: 'Art Dubai Digital, 2025',
    intro_it: [
      `Questa serie nasce da un dialogo estetico e simbolico tra l'antichità mitologica e l'orizzonte digitale contemporaneo. Le figure raffigurate, ispirate alle divinità antiche, fondono l'ideale etereo di bellezza di Botticelli con il drammatico chiaroscuro di Caravaggio; ma la sostanza dell'immagine non è pittura, è codice HTML. Ogni volto, ogni piega, ogni sguardo è composto dallo stesso linguaggio con cui l'immagine è stata generata: il codice sorgente della sua esistenza artificiale. Queste divinità non abitano più l'Olimpo, abitano la rete, infinitamente riproducibili attraverso il calcolo, sospese tra il sacro e il simulato, tra archetipo e automazione. Chi sono i nostri dèi, oggi? Forse, senza accorgercene, siamo diventati gli antichi di un'era digitale.`,
      `La serie è nata come mostra personale a Sa Manifattura di Cagliari, nella Sala Contemporanea di Opificio Innova, nel 2024. Nel 2025 è stata esposta ad Art Dubai Digital con Holy Club e alla Miami Art Week, a NFT Miami e a Scope Art Fair; nel 2026 alla Mint Tattoo Gallery di Novara.`,
    ],
    intro_en: [
      `This series emerges from an aesthetic and symbolic dialogue between mythological antiquity and the contemporary digital horizon. The depicted figures, inspired by ancient deities, fuse Botticelli's ethereal ideal of beauty with the dramatic chiaroscuro of Caravaggio; yet the substance of the image is not paint but HTML code. Every face, every fold, every gaze is composed of the very language through which the image was generated: the source code of its artificial existence. These deities no longer dwell on Mount Olympus, they dwell in the network, infinitely reproducible through computation, suspended between the sacred and the simulated, between archetype and automation. Who are our gods today? Perhaps, without realizing it, we have become the ancients of a digital age.`,
      `The series began as a solo show at Sa Manifattura in Cagliari, in the Sala Contemporanea of Opificio Innova, in 2024. In 2025 it was shown at Art Dubai Digital with Holy Club and during Miami Art Week, at NFT Miami and Scope Art Fair; in 2026 at Mint Tattoo Gallery in Novara.`,
    ],
  },
  {
    slug: 'the-codes-of-beauty',
    series: 'The Codes of Beauty',
    sotto_it: 'Volti rinascimentali scritti dagli algoritmi, la bellezza che l’uomo ha creato e che ora lo plasma',
    sotto_en: 'Renaissance faces written by algorithms, the beauty that man created and that now shapes him',
    name: 'The Codes of Beauty',
    kicker: 'Art Dubai, 2024',
    intro_it: [
      `La collezione "The Codes of Beauty" esplora il rapporto tra uomo e tecnologia rappresentando esseri cibernetici nati dalla combinazione di codici, che definiscono gli standard estetici di una bellezza artificiale, spesso in contrasto con i canoni comuni. Le persone diventano dati nella rete, influenzate da intelligenze artificiali che ne orientano le decisioni. Numeri e lettere formano la struttura della realtà, condizionando le nostre scelte. Provocatoriamente, il richiamo all'arte rinascimentale suggerisce che l'"Homo Faber" abbia fallito: invece di creare automi al proprio servizio, dà vita a entità potenti che plasmano il destino umano.`,
    ],
    intro_en: [
      `The collection "The Codes of Beauty" explores the relationship between humans and technology by depicting cybernetic beings created from a combination of codes, which determine the aesthetic standards of artificial beauty, often in contrast to common canons. People become data in the network, influenced by artificial intelligences that guide their decisions. Numbers and letters form the structure of reality, influencing our choices. Provocatively, the reference to Renaissance art suggests that the "Homo Faber" has failed: instead of creating automatons at his service, he is giving life to powerful entities that shape human destiny.`,
    ],
  },
  {
    slug: 'algorithm-monks',
    series: 'Algorithm Monks',
    sotto_it: 'I monaci della nuova fede, raccolti in preghiera davanti ai dati che offriamo alla rete',
    sotto_en: 'The monks of the new faith, gathered in prayer before the data we offer to the network',
    name: 'Algorithm Monks',
    kicker: 'Art Dubai, 2024',
    intro_it: [
      `Algorithm Monks raffigura monaci generati dai codici, entità algoritmiche. Sono le creature più devote al sistema di controllo digitale e i responsabili della creazione di nuovi modelli comportamentali e civici, fondati sui dati statistici raccolti dagli esseri umani nella rete.`,
    ],
    intro_en: [
      `Algorithm Monks depicts monks created by codes that generate algorithmic entities. They are the entities most devoted to the digital control system and are responsible for creating new behavioural and civic models based on the statistical data collected by humans in the network.`,
    ],
  },
];

export const WISH_ROOM = {
  slug: 'wish-room',
  name: 'Wish Room',
  kicker: 'Glitch, Château du Fay, 2026',
  sotto_it: 'Una stanza per sognare che ogni forma di speranza può essere materializzata, dove ogni desiderio prende il volto delle sue parole',
  sotto_en: 'A room to dream that every form of hope can be materialised, where every wish takes on the face of its words',
};

export const slugSerie = (series: string) => SERIE.find((c) => c.series === series)?.slug;
