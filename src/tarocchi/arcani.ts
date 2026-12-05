// Tarocchi cabalistici: le schede degli arcani esposti, in italiano e in inglese.
// Ogni scheda descrive la carta stampata (file definitivi di dicembre 2026), segno per segno.
// Le immagini stanno in public/tarocchi/<slug>/: carta.jpg, carta-hd.jpg, carta-sm.jpg e un dettaglio per segno.
// Nei testi niente trattini lunghi per gli incisi, niente grassetto.

export type Lingua = 'it' | 'en';
type Bi = { it: string; en: string };
type BiP = { it: string[]; en: string[] };

export interface Testo {
  originale: string;
  lingua: 'he' | 'arc' | 'la';
  fonte: Bi;
  traduzione: Bi;
}

export interface Segno {
  id: string; // nome del dettaglio: public/tarocchi/<slug>/<id>.jpg
  titolo: Bi;
  testi?: Testo[];
  senso: BiP;
}

export interface Arcano {
  slug: string;
  numero: string; // numerale romano della carta
  n: number;
  nomeCarta: string; // il nome stampato sulla carta, in francese
  titolo: Bi;
  lettere: string; // le lettere ebraiche che governano la carta
  lettera: Bi;
  motto: Bi;
  intro: BiP;
  segni: Segno[];
}

export const SEZIONE = {
  it: {
    titolo: 'Secret Languages',
    sottotitolo: 'Linguaggi sacri come emanazioni del divino',
    descrizione: 'Secret Languages, i tarocchi cabalistici di Domenico Fragata, THEM: arcani maggiori composti in micrografia con testi reali in ebraico, aramaico e latino, dal Sefer Yetzirah allo Zohar alla Vulgata.',
    intro: [
      'La Bibbia ebraica vieta di farsi immagini, e per secoli l’arte ebraica ha custodito il sacro senza raffigurarlo. Restava la scrittura. Per la Cabala le lettere sono emanazioni dirette di Dio, i canali per cui la sua luce scende e prende forma nel mondo, e Nachmanide scrive che la Torah intera è fatta di nomi di Dio. Nei codici ebraici del Medioevo gli scribi della Masora tracciavano così animali, fiori e architetture con righe di scrittura minutissima: la figura vietata tornava sulla pagina, fatta della materia stessa del sacro. Questo mazzo riprende quel gesto e lo porta sugli arcani maggiori. Ogni lettera ebraica, ogni glifo alchemico, ogni segno del cielo è disegnato da una frase che ne percorre il corpo, in ebraico, in aramaico o in latino, e la frase è scelta perché racconta ciò che la figura compie.',
      'Il Sefer Yetzirah racconta che Dio creò il mondo incidendo le ventidue lettere. Su quelle incisioni le tradizioni hanno depositato in sei secoli i loro strati: lo Zohar e la Bibbia ebraica, la Vulgata, l’alchimia, l’Egitto sognato dagli occultisti, la Cabala cristiana di Pico della Mirandola. Le carte li lasciano affiorare insieme, senza ridurli a una dottrina. Le figure discendono dai tarocchi di Marsiglia, dal mazzo di Oswald Wirth e da quello dei Visconti. Le lettere seguono il Sefer Yetzirah nella recensione del Gaon di Vilna: tre madri, sette doppie, dodici semplici.',
      'I tarocchi raccolgono una sapienza che passa dall’Egitto antico agli Ebrei, ai Greci e ai Latini, attraversa il Rinascimento e arriva ai giorni nostri. Per questo nelle carte una lettera ebraica può essere scritta in latino, e un dio egizio può sedere dentro una lettera dell’alfabeto. Ogni arcano resta un’opera a sé.',
      'La Cabala è uno dei fili di questa trasmissione, e ha camminato lungo il Mediterraneo. È nata in Provenza ed è cresciuta in Catalogna e in Castiglia. Abraham Abulafia l’ha insegnata in Grecia e in Sicilia, e sull’isola di Comino, a Malta, ha scritto il Libro del segno. Dopo la cacciata dalla Spagna è fiorita a Safed, a Salonicco, a Costantinopoli, al Cairo e in Marocco. In Italia è stata stampata per la prima volta, a Mantova e a Cremona, e a Firenze ha parlato latino accanto all’ebraico.',
      'La micrografia è composta con strumenti software costruiti dall’artista. L’intelligenza artificiale serve a fabbricare i pennelli, l’opera resta scrittura. Il mazzo è in costruzione. Le otto carte qui presentate sono le prime realizzate, esposte allo Spazio Supersonico di Annone Brianza. Ogni scheda descrive i segni uno per uno, con il testo originale e la traduzione.',
    ],
    arcano: 'Arcano',
    segni: 'I segni della carta',
    fonte: 'Fonte',
    traduzione: 'Traduzione',
    ingrandisci: 'Apri la carta ad alta risoluzione',
    indice: 'Tutti gli arcani',
    arte: 'Arte',
    precedente: 'Arcano precedente',
    seguente: 'Arcano seguente',
    tecnica: 'Micrografia su carta, stampa',
    serie: 'Secret Languages, THEM',
  },
  en: {
    titolo: 'Secret Languages',
    sottotitolo: 'Sacred languages as emanations of the divine',
    descrizione: 'Secret Languages, the Kabbalistic tarot of Domenico Fragata, THEM: major arcana composed in micrography with real texts in Hebrew, Aramaic and Latin, from the Sefer Yetzirah to the Zohar to the Vulgate.',
    intro: [
      'The Hebrew Bible forbids the making of images, and for centuries Jewish art guarded the sacred without depicting it. Writing remained. For the Kabbalah the letters are direct emanations of God, the channels through which his light descends and takes form in the world, and Nahmanides writes that the whole Torah is made of names of God. In the Hebrew codices of the Middle Ages the scribes of the Masorah thus drew animals, flowers and buildings with lines of minute writing: the forbidden figure returned to the page, made of the very matter of the sacred. This deck takes up that gesture and carries it onto the major arcana. Every Hebrew letter, every alchemical glyph, every sign of the sky is drawn by a sentence running through its body, in Hebrew, Aramaic or Latin, and the sentence is chosen because it tells what the figure does.',
      'The Sefer Yetzirah tells that God created the world by carving the twenty-two letters. Over six centuries the traditions have laid their strata on those carvings: the Zohar and the Hebrew Bible, the Vulgate, alchemy, the Egypt dreamed by the occultists, the Christian Kabbalah of Pico della Mirandola. The cards let them surface together, without reducing them to a doctrine. The figures descend from the Tarot of Marseille, the deck of Oswald Wirth and that of the Visconti. The letters follow the Sefer Yetzirah in the recension of the Gaon of Vilna: three mothers, seven doubles, twelve simples.',
      'The tarot gathers a wisdom that passes from ancient Egypt to the Hebrews, the Greeks and the Latins, crosses the Renaissance and reaches our own day. This is why on the cards a Hebrew letter can be written in Latin, and an Egyptian god can sit inside a letter of the alphabet. Each arcanum remains a work in its own right.',
      'Kabbalah is one of the threads of this transmission, and it travelled along the Mediterranean. It was born in Provence and grew in Catalonia and Castile. Abraham Abulafia taught it in Greece and Sicily, and on the island of Comino, in Malta, he wrote the Book of the Sign. After the expulsion from Spain it flourished in Safed, Salonica, Constantinople, Cairo and Morocco. In Italy it was printed for the first time, in Mantua and Cremona, and in Florence it spoke Latin beside Hebrew.',
      'The micrography is composed with software tools built by the artist. Artificial intelligence is used to make the brushes, the work remains writing. The deck is under construction. The eight cards presented here are the first to be made, exhibited at Spazio Supersonico in Annone Brianza. Each sheet describes the signs one by one, with the original text and its translation.',
    ],
    arcano: 'Arcanum',
    segni: 'The signs of the card',
    fonte: 'Source',
    traduzione: 'Translation',
    ingrandisci: 'Open the card in high resolution',
    indice: 'All the arcana',
    arte: 'Art',
    precedente: 'Previous arcanum',
    seguente: 'Next arcanum',
    tecnica: 'Micrography on paper, print',
    serie: 'Secret Languages, THEM',
  },
};

const SY_GRA = { it: 'Sefer Yetzirah, recensione del Gaon di Vilna', en: 'Sefer Yetzirah, Vilna Gaon recension' };

export const ARCANI: Arcano[] = [
  // ───────────────────────── I
  {
    slug: 'il-bagatto', numero: 'I', n: 1, nomeCarta: 'Le Bateleur',
    titolo: { it: 'Il Bagatto', en: 'The Magician' },
    lettere: 'א',
    lettera: { it: 'Alef, lettera madre, l’aria', en: 'Alef, mother letter, air' },
    motto: { it: 'L’Alef è la soglia tra il manifesto e l’inconoscibile: tace, e con il suo silenzio feconda tutte le lettere.', en: 'Alef is the threshold between the manifest and the unknowable: it is silent, and with its silence it makes every letter fruitful.' },
    intro: {
      it: [
        'Nella Luce dell’intelletto, l’Or ha-Sekhel, Abraham Abulafia scrive che nessuna lettera si pronuncia senza l’Alef. Ogni vocale porta con sé il suo moto, e la lettera del respiro, a cui sono appesi tutti i respiri, indica l’esistenza di Dio, vita di ogni vivente. Come la lettera senza Alef non esiste, così l’uomo senza respiro non vive. Nel Sefer Yetzirah l’Alef è la madre dell’aria. La carta riduce il Bagatto a tre segni su un asse verticale, il Nome in alto, la lemniscata al centro, la lettera in basso: il tavolo, gli strumenti e il cappello sono scomparsi, e della figura resta il soffio che la anima.',
        'La forma della lettera è il gesto del Mago. Wirth osserva che il Bateleur, con il movimento delle braccia e l’inclinazione del busto, abbozza l’Alef dell’ebraico quadrato, ed Éliphas Lévi vede nella lettera un uomo che alza una mano al cielo e abbassa l’altra verso terra. Due Yod e una Vav compongono l’Alef e valgono ventisei, quanto il Tetragramma: per il Libro di Ermete l’Alef è l’Adam Qadmon, l’uomo fatto a immagine del Nome. Abulafia aggiunge che l’Alef vale uno e vale mille, perché il cerchio dei numeri torna su sé stesso e chi è principio è anche fine.',
      ],
      en: [
        'In the Light of the Intellect, the Or ha-Sekhel, Abraham Abulafia writes that no letter can be pronounced without Alef. Every vowel carries its motion, and the letter of breath, on which all breaths hang, points to the existence of God, the life of every living being. As a letter without Alef does not exist, so a man without breath does not live. In the Sefer Yetzirah Alef is the mother of air. The card reduces the Magician to three signs on a vertical axis, the Name above, the lemniscate in the middle, the letter below: the table, the tools and the hat have gone, and what remains of the figure is the breath that animates it.',
        'The shape of the letter is the Magician’s gesture. Wirth observes that the Bateleur, with the movement of his arms and the tilt of his torso, sketches the Alef of the square Hebrew script, and Éliphas Lévi sees in the letter a man who raises one hand to heaven and lowers the other to the earth. Two Yods and a Vav make up the Alef and are worth twenty-six, the value of the Tetragrammaton: for the Libro di Ermete the Alef is Adam Qadmon, man made in the image of the Name. Abulafia adds that Alef is worth one and a thousand, because the circle of numbers returns upon itself and what is the beginning is also the end.',
      ],
    },
    segni: [
      {
        id: 'nome',
        titolo: { it: 'Il Nome', en: 'The Name' },
        testi: [{ originale: 'יהוה', lingua: 'he', fonte: { it: 'Il Tetragramma', en: 'The Tetragrammaton' }, traduzione: { it: 'YHWH, il Nome di quattro lettere, che la tradizione ebraica non pronuncia.', en: 'YHWH, the four-letter Name, which Jewish tradition does not pronounce.' } }],
        senso: {
          it: [
            'In cima alla carta le quattro lettere del Nome sono campite da una tessitura di blu e d’oro, senza parole dentro: è l’unico punto del Bagatto in cui il segno non è fatto di testo. Il Nome che non si pronuncia non viene scritto con altre parole, si mostra come materia. Il suo valore è ventisei, lo stesso delle due Yod e della Vav che compongono l’Alef in basso. Il Nome in alto e la lettera del Mago in basso dicono lo stesso numero, come Dio e l’uomo fatto a sua somiglianza.',
          ],
          en: [
            'At the top of the card the four letters of the Name are filled with a weave of blue and gold, with no words inside: it is the only point of the Magician where the sign is not made of text. The Name that is not pronounced is not written with other words either, it shows itself as matter. Its value is twenty-six, the same as the two Yods and the Vav that make up the Alef below. The Name above and the Magician’s letter below speak the same number, like God and the man made in his likeness.',
          ],
        },
      },
      {
        id: 'lemniscata',
        titolo: { it: 'La lemniscata', en: 'The lemniscate' },
        testi: [{
          originale: 'עשר ספירות בלימה נעוץ סופן בתחלתן ותחלתן בסופן כשלהבת קשורה בגחלת שאדון יחיד ואין לו שני ולפני אחד מה אתה סופר',
          lingua: 'he', fonte: { it: `${SY_GRA.it}, 1,7`, en: `${SY_GRA.en}, 1:7` },
          traduzione: {
            it: 'Dieci sefirot del nulla: la loro fine è confitta nel loro inizio e il loro inizio nella loro fine, come la fiamma legata al carbone. Perché il Signore è unico e non ha secondo, e prima dell’uno che cosa conti?',
            en: 'Ten sefirot of nothingness: their end is fixed in their beginning and their beginning in their end, like a flame bound to a coal. For the Lord is one and has no second, and before one what do you count?',
          },
        }],
        senso: {
          it: [
            'Nel Bagatto la tesa del cappello disegna un otto coricato. Wirth lo chiama un nimbo orizzontale, la sfera vivente delle emanazioni del pensiero: portiamo intorno a noi il nostro cielo mentale. Nel Libro di Ermete il ventisei del Nome, ridotto, dà otto, e l’otto disteso è l’unità eterna dei due mondi, fisico e metafisico, due cerchi che si toccano. La carta affida alla lemniscata il passo del Sefer Yetzirah in cui la fine è confitta nell’inizio e l’inizio nella fine, come la fiamma legata al carbone. Il testo racconta ciò che la figura compie, una linea che torna su sé stessa senza interrompersi.',
          ],
          en: [
            'In the Magician the brim of the hat draws a figure eight lying on its side. Wirth calls it a horizontal nimbus, the living sphere of the emanations of thought: we carry our mental sky around us. In the Libro di Ermete the twenty-six of the Name, reduced, gives eight, and the eight laid flat is the eternal unity of the two worlds, physical and metaphysical, two circles that touch. The card gives the lemniscate the passage of the Sefer Yetzirah in which the end is fixed in the beginning and the beginning in the end, like the flame bound to the coal. The text tells what the figure does, a line that returns upon itself without a break.',
          ],
        },
      },
      {
        id: 'aleph',
        titolo: { it: 'L’Alef', en: 'The Alef' },
        testi: [{
          originale: 'קיימא את אלף לא עאלת … אמר לה קודשא בריך הוא אלף אלף אף על גב דאת בית בה אברי עלמא אנת תהא ריש לכל אתוון לית בי יחודא אלא בך בך ישרון כל חושבנין וכל עובדין דעלמא וכל יחודא לא הוי אלא באת אלף',
          lingua: 'arc', fonte: { it: 'Zohar, Haqdamah (1:2b-3b), il dialogo delle lettere, estratto', en: 'Zohar, Haqdamah (1:2b-3b), the dialogue of the letters, excerpt' },
          traduzione: {
            it: 'La lettera Alef restava ferma e non entrava. … Il Santo, benedetto Egli sia, le disse: Alef, Alef, anche se con la Bet creerò il mondo, tu sarai la testa di tutte le lettere. Non c’è unità in Me se non per mezzo di te. Su di te poggeranno tutti i conti e tutte le opere del mondo, e ogni unità non è se non nella lettera Alef.',
            en: 'The letter Alef stood still and did not enter. … The Holy One, blessed be He, said to her: Alef, Alef, although I will create the world with Bet, you will be the head of all the letters. There is no unity in Me except through you. On you all the reckonings and all the deeds of the world will rest, and all unity is only in the letter Alef.',
          },
        }],
        senso: {
          it: [
            'Nell’introduzione dello Zohar le ventidue lettere si presentano davanti a Dio dall’ultima alla prima, e ciascuna chiede che il mondo sia creato per mezzo di lei. L’Alef resta in silenzio e non avanza, perché il dono è già stato dato alla Bet. Per questo riceve il primato: sarà la testa di tutte le lettere, l’unità di Dio si dirà soltanto con lei e su di lei poggeranno tutti i conti e le opere del mondo.',
            'Il corpo della lettera è scritto con questo dialogo in aramaico, in rosso e in blu. Il Libro di Ermete lo racconta per intero e ne ricava la parola italiana più vicina all’Alef, ineffabile. Lo stesso dialogo continua nella Papessa con la Bet e nell’Appeso con la Tav: le tre carte si rispondono dentro un solo testo.',
          ],
          en: [
            'In the introduction to the Zohar the twenty-two letters come before God from the last to the first, and each asks that the world be created through her. Alef stays silent and does not come forward, because the gift has already been given to Bet. For this she receives the primacy: she will be the head of all the letters, the unity of God will be spoken only through her, and on her will rest all the reckonings and works of the world.',
            'The body of the letter is written with this dialogue in Aramaic, in red and blue. The Libro di Ermete tells it in full and draws from it the Italian word closest to Alef, ineffabile, unutterable. The same dialogue continues in the High Priestess with Bet and in the Hanged Man with Tav: the three cards answer one another inside a single text.',
          ],
        },
      },
    ],
  },

  // ───────────────────────── II
  {
    slug: 'la-papessa', numero: 'II', n: 2, nomeCarta: 'La Papesse',
    titolo: { it: 'La Papessa', en: 'The High Priestess' },
    lettere: 'ב',
    lettera: { it: 'Bet, lettera doppia, la casa', en: 'Bet, double letter, the house' },
    motto: { it: 'La lettera della casa: il Santo è il luogo del mondo, e il mondo non è il suo luogo.', en: 'The letter of the house: the Holy One is the place of the world, and the world is not his place.' },
    intro: {
      it: [
        'La seconda lettera è la prima della Torah: בראשית, In principio, comincia con una Bet, e la parola contiene בית, casa, e ראש, testa. Il Libro di Ermete ne ricava che dalla testa, il Bagatto, si irradia lo spazio della creazione di cui la Bet è il geroglifico. La Bet è casa, santuario e tempio, il primo raddoppiamento dell’Uno. La carta costruisce la Papessa come un edificio: la lettera fa da architettura, i nomi delle due colonne la fiancheggiano in alto, una dea siede al centro, il primo versetto della Scrittura sta in basso come una soglia.',
        'Il riferimento iconografico è doppio. Wirth descrive la Papessa come la sacerdotessa del mistero, Iside, seduta tra le colonne Jakin e Bohaz davanti al velo che nasconde il santuario. Il Libro di Ermete la legge come la Shekhinah, la presenza divina che abita il tempio e lo vela. Dall’Egitto viene la dea in trono, e il nome di Iside si scrive con il geroglifico del trono: la casa, la presenza che la abita e il trono su cui la Madre siede diventano tre nomi della stessa cosa.',
      ],
      en: [
        'The second letter is the first of the Torah: בראשית, In the beginning, opens with a Bet, and the word contains בית, house, and ראש, head. The Libro di Ermete draws from this that from the head, the Magician, radiates the space of creation of which Bet is the hieroglyph. Bet is house, sanctuary and temple, the first doubling of the One. The card builds the High Priestess as a building: the letter is the architecture, the names of the two pillars flank it above, a goddess sits at the centre, the first verse of Scripture lies below like a threshold.',
        'The iconographic reference is twofold. Wirth describes the Papesse as the priestess of mystery, Isis, seated between the pillars Jakin and Bohaz before the veil that hides the sanctuary. The Libro di Ermete reads her as the Shekhinah, the divine presence that dwells in the temple and veils it. From Egypt comes the enthroned goddess, and the name of Isis is written with the hieroglyph of the throne: the house, the presence that dwells in it and the throne on which the Mother sits become three names of the same thing.',
      ],
    },
    segni: [
      {
        id: 'luna',
        titolo: { it: 'La falce di luna', en: 'The crescent moon' },
        testi: [{
          originale: 'המליך אות ב׳ בחכמה וקשר לו כתר וצרפן זה בזה וצר בהם לבנה בעולם יום ראשון בשנה ועין ימין בנפש זכר ונקבה',
          lingua: 'he', fonte: { it: `${SY_GRA.it}, 4,8`, en: `${SY_GRA.en}, 4:8` },
          traduzione: {
            it: 'Fece regnare la lettera Bet sulla sapienza, le legò una corona, le combinò l’una con l’altra e formò con esse la luna nel mondo, il primo giorno nell’anno e l’occhio destro nell’anima, maschio e femmina.',
            en: 'He made the letter Bet king over wisdom, bound a crown to it, combined them one with another and formed with them the moon in the world, the first day in the year and the right eye in the soul, male and female.',
          },
        }],
        senso: {
          it: [
            'Le recensioni del Sefer Yetzirah non concordano sui pianeti delle sette lettere doppie: in quella del Gaon di Vilna, che il mazzo segue, la Bet forma la luna, nelle altre Saturno. La falce in alto porta il passo che la nomina. Wirth scrive che l’insegnamento della Papessa si fonda sull’immaginazione, come mostra la falce sulla sua tiara, e il Libro di Ermete la intende come la perfetta capacità intuitiva. È la luna della sacerdotessa, distinta da quella che l’Imperatrice tiene sotto i piedi.',
          ],
          en: [
            'The recensions of the Sefer Yetzirah disagree on the planets of the seven double letters: in that of the Vilna Gaon, which the deck follows, Bet forms the moon, in the others Saturn. The crescent above carries the passage that names it. Wirth writes that the teaching of the Papesse rests on imagination, as the crescent on her tiara shows, and the Libro di Ermete understands it as perfect intuitive power. It is the priestess’s moon, distinct from the one the Empress holds beneath her feet.',
          ],
        },
      },
      {
        id: 'colonne',
        titolo: { it: 'Le colonne', en: 'The pillars' },
        testi: [{
          originale: 'יכין · בעז', lingua: 'he', fonte: { it: '1 Re 7,21', en: '1 Kings 7:21' },
          traduzione: { it: 'Yakhin, egli stabilirà. Boaz, in lui è la forza.', en: 'Yakhin, he will establish. Boaz, in him is strength.' },
        }],
        senso: {
          it: [
            'Sono i nomi delle due colonne di bronzo che Hiram fuse per il Tempio di Salomone, Yakhin a destra e Boaz a sinistra. Yakhin vuol dire egli stabilirà, Boaz in lui la forza. Il Libro di Ermete vi legge il rigore e la misericordia, la linea sottile che divide il sacro dal profano e i due pilastri laterali dell’Albero della vita. Wirth le dipinge una rossa e una blu, il fuoco e l’aria, la dualità da cui discende tutta la creazione. Qui restano due parole ai lati della luna, nella stessa posizione.',
          ],
          en: [
            'They are the names of the two bronze pillars that Hiram cast for Solomon’s Temple, Yakhin on the right and Boaz on the left. Yakhin means he will establish, Boaz in him is strength. The Libro di Ermete reads in them rigour and mercy, the thin line that divides the sacred from the profane, and the two side pillars of the Tree of Life. Wirth paints one red and one blue, fire and air, the duality from which all creation descends. Here they remain two words beside the moon, in the same position.',
          ],
        },
      },
      {
        id: 'bet',
        titolo: { it: 'La Bet', en: 'The Bet' },
        testi: [{
          originale: 'עאלת את ב אמרה ליה, רבון עלמא, ניחא קמך למברי בי עלמא, דבי מברכאן לך לעילא ותתא. אמר לה קודשא בריך הוא, הא ודאי בך אברי עלמא ואת תהא שירותא למברי עלמא.',
          lingua: 'arc', fonte: { it: 'Zohar, Haqdamah (1:2b-3b), il dialogo delle lettere', en: 'Zohar, Haqdamah (1:2b-3b), the dialogue of the letters' },
          traduzione: {
            it: 'Entrò la lettera Bet e Gli disse: Signore del mondo, ti piaccia creare il mondo per mezzo di me, perché con me Ti si benedice in alto e in basso. Il Santo, benedetto Egli sia, le disse: certo, con te creerò il mondo, e tu sarai il principio della creazione del mondo.',
            en: 'The letter Bet entered and said to Him: Master of the world, may it please You to create the world through me, for through me You are blessed above and below. The Holy One, blessed be He, said to her: surely with you I will create the world, and you will be the beginning of the creation of the world.',
          },
        }],
        senso: {
          it: [
            'È lo stesso dialogo dello Zohar che riempie l’Alef del Bagatto, letto alla lettera successiva. La Bet chiede e ottiene, perché per mezzo di lei Dio è benedetto in alto e in basso, e il mondo comincia con lei. Le prime due carte si rispondono dentro un solo testo: l’Alef tace e riceve l’unità, la Bet parla e riceve l’inizio. Lo Zohar citato nel Libro di Ermete lo dice anche così: la Bet partorì, l’Alef fecondò le lettere.',
            'Il Sefer ha-Bahir chiede perché la Bet sia chiusa da ogni lato e aperta davanti, e risponde che è la casa del mondo: il Santo, benedetto, è il luogo del mondo, e il mondo non è il suo luogo. Il Libro di Ermete aggiunge che la Bet è l’archetipo di ogni recipiente, senza il quale il principio creativo dell’Alef non potrebbe manifestarsi. Dentro questa casa aperta siede la figura.',
          ],
          en: [
            'It is the same dialogue of the Zohar that fills the Magician’s Alef, read at the next letter. Bet asks and is granted, because through her God is blessed above and below, and the world begins with her. The first two cards answer each other inside a single text: Alef is silent and receives unity, Bet speaks and receives the beginning. The Zohar quoted in the Libro di Ermete also puts it this way: Bet gave birth, Alef made the letters fruitful.',
            'The Sefer ha-Bahir asks why Bet is closed on every side and open in front, and answers that she is the house of the world: the Holy One, blessed be He, is the place of the world, and the world is not his place. The Libro di Ermete adds that Bet is the archetype of every vessel, without which the creative principle of Alef could not be made manifest. Inside this open house the figure sits.',
          ],
        },
      },
      {
        id: 'iside',
        titolo: { it: 'La dea in trono', en: 'The enthroned goddess' },
        senso: {
          it: [
            'La sacerdotessa è una dea egizia seduta, con le corna e il disco sul capo, lo scettro in mano, il trono e la veste coperti di geroglifici. Le corna con il disco sono di Hathor, e dal Nuovo Regno Iside le prende da lei. Wirth chiama la Papessa Iside, la dea della notte profonda in cui lo spirito umano non saprebbe penetrare senza il suo aiuto. È una figura disegnata e non scritta: il mazzo non chiede che ogni segno sia testo.',
            'Per il Libro di Ermete la Papessa è la Shekhinah, la dimora, parola che viene dal verbo שכן, abitare. Il nome di Iside si scrive con il segno del trono, la Bet è una casa, e la Shekhinah è la presenza che abita la casa: la dea seduta dentro la lettera chiude questo cerchio. Il disco tra le corna risponde alla falce di luna in alto.',
          ],
          en: [
            'The priestess is a seated Egyptian goddess, with horns and disc on her head, a sceptre in her hand, throne and robe covered with hieroglyphs. The horns with the disc belong to Hathor, and from the New Kingdom Isis takes them from her. Wirth calls the Papesse Isis, the goddess of the deep night into which the human spirit could not penetrate without her help. It is a figure drawn, not written: the deck does not ask that every sign be text.',
            'For the Libro di Ermete the High Priestess is the Shekhinah, the dwelling, a word that comes from the verb שכן, to dwell. The name of Isis is written with the sign of the throne, Bet is a house, and the Shekhinah is the presence that dwells in the house: the goddess seated inside the letter closes this circle. The disc between the horns answers the crescent moon above.',
          ],
        },
      },
      {
        id: 'bereshit',
        titolo: { it: 'Il principio', en: 'The beginning' },
        testi: [{
          originale: 'בראשית ברא אלהים את', lingua: 'he', fonte: { it: 'Genesi 1,1, troncato', en: 'Genesis 1:1, truncated' },
          traduzione: { it: 'In principio Dio creò …', en: 'In the beginning God created …' },
        }],
        senso: {
          it: [
            'Il primo versetto della Torah si interrompe sulla particella את, che in ebraico introduce il complemento oggetto e non si traduce. Le sue due lettere sono la prima e l’ultima dell’alfabeto, Alef e Tav. Il versetto dice che Dio creò e si ferma prima di dire che cosa: resta l’alfabeto intero, da un capo all’altro. Lo Zohar citato nel Libro di Ermete pone qui le due lettere maestre, la Bet in Bereshit bara e l’Alef in Elohim et. È il libro della Papessa aperto sulla soglia e taciuto nel suo contenuto.',
          ],
          en: [
            'The first verse of the Torah breaks off on the particle את, which in Hebrew introduces the direct object and is not translated. Its two letters are the first and the last of the alphabet, Alef and Tav. The verse says that God created and stops before saying what: the whole alphabet remains, from one end to the other. The Zohar quoted in the Libro di Ermete sets the two master letters here, Bet in Bereshit bara and Alef in Elohim et. It is the High Priestess’s book, open on the threshold and silent about its content.',
          ],
        },
      },
    ],
  },

  // ───────────────────────── III
  {
    slug: 'l-imperatrice', numero: 'III', n: 3, nomeCarta: 'L’Imperatrice',
    titolo: { it: 'L’Imperatrice', en: 'The Empress' },
    lettere: 'ג',
    lettera: { it: 'Ghimel, lettera doppia, il compimento', en: 'Gimel, double letter, fulfilment' },
    motto: { it: 'La donna vestita di sole: il mercurio dei saggi giunto a perfezione, la forma che non muta più.', en: 'The woman clothed with the sun: the mercury of the sages brought to perfection, the form that no longer changes.' },
    intro: {
      it: [
        'Il Libro di Ermete scopre nell’Imperatrice di Wirth un simbolo nascosto. La croce in cima allo scettro, il verde della veste che è il colore di Venere e la falce di luna con le punte in basso sotto il piede compongono un glifo di Mercurio rovesciato. Il mercurio è la sostanza che muta sotto ogni influsso, rovesciato è un’essenza compiuta che non varia più. La carta tiene soltanto questo glifo, con la Ghimel chiusa nel cerchio e dodici stelle a cinque punte, sei sopra e sei sotto. Tutto è scritto con il Sefer Yetzirah, il Libro della Formazione.',
        'Wirth vede nell’Imperatrice l’Intelligenza creatrice, madre delle forme e delle idee, la regina del cielo che posa il piede sulla luna e domina il mondo sublunare, dove tutto muta. Il Libro di Ermete la accosta alla donna dell’Apocalisse, vestita di sole, con la luna sotto i piedi e una corona di dodici stelle, e alla Binah dell’Albero, la Grande Madre il cui simbolo è il calice.',
      ],
      en: [
        'The Libro di Ermete uncovers a hidden symbol in Wirth’s Empress. The cross at the top of the sceptre, the green of the robe, which is the colour of Venus, and the crescent moon with its points downward beneath her foot compose an inverted glyph of Mercury. Mercury is the substance that changes under every influence; inverted, it is an accomplished essence that no longer varies. The card keeps only this glyph, with the Ghimel enclosed in the circle and twelve five-pointed stars, six above and six below. Everything is written with the Sefer Yetzirah, the Book of Formation.',
        'Wirth sees in the Empress the creative Intelligence, mother of forms and ideas, the queen of heaven who sets her foot on the moon and rules the sublunar world, where everything changes. The Libro di Ermete draws her close to the woman of the Apocalypse, clothed with the sun, with the moon under her feet and a crown of twelve stars, and to Binah on the Tree, the Great Mother whose symbol is the chalice.',
      ],
    },
    segni: [
      {
        id: 'mercurio',
        titolo: { it: 'Il mercurio capovolto', en: 'Mercury upside down' },
        testi: [{
          originale: 'בשלשים ושתים נתיבות פליאות חכמה חקק יה יהוה צבאות אלהי ישראל אלהים חיים ומלך עולם אל שדי רחום וחנון רם ונשא שוכן עד מרום וקדוש שמו וברא את עולמו בשלשה ספרים בספר וספר וספור',
          lingua: 'he', fonte: { it: 'Sefer Yetzirah, edizione di Varsavia 1884, 1,1, seguito da 2,1, 3,3 e 2,2 sulle ventidue lettere e sulle tre madri', en: 'Sefer Yetzirah, Warsaw edition 1884, 1:1, followed by 2:1, 3:3 and 2:2 on the twenty-two letters and the three mothers' },
          traduzione: {
            it: 'Con trentadue vie meravigliose di sapienza incise Yah, YHWH degli eserciti, Dio d’Israele, Dio vivente e Re del mondo, Dio onnipotente, misericordioso e clemente, alto ed eccelso, che abita l’eternità, eccelso e santo è il suo nome. Creò il suo mondo con tre libri: con la scrittura, con il numero e con la parola.',
            en: 'With thirty-two wondrous paths of wisdom Yah engraved, YHWH of hosts, God of Israel, living God and King of the world, God almighty, merciful and gracious, high and exalted, dwelling in eternity, exalted and holy is His name. And He created His world with three books: with writing, with number and with speech.',
          },
        }],
        senso: {
          it: [
            'Il segno di Mercurio ha la croce sotto, il cerchio al centro e la falce in alto. Capovolto, la croce sale sopra il cerchio e la falce scende a fare da coppa. Il Libro di Ermete lo ricava dall’Imperatrice di Wirth e lo legge come la Grande Opera realizzata: il mercurio, metallo liquido che cambia sotto ogni agente, qui è perfetto e immutabile. Nel Diavolo lo stesso glifo sta dritto sul Baphomet, segno di una trasmutazione ancora da compiere.',
            'Il primo versetto del Sefer Yetzirah racconta la formazione come un’incisione: Dio scolpisce il mondo con trentadue vie, le dieci sefirot e le ventidue lettere. Il testo continua lungo la croce, il cerchio e la coppa con le tre madri, Alef, Mem e Shin: i due piatti della bilancia e la lingua che decide tra loro, l’aria, l’acqua e il fuoco. È il libro giusto per la Madre, perché descrive la creazione come scrittura.',
          ],
          en: [
            'The sign of Mercury has the cross below, the circle in the middle and the crescent above. Upside down, the cross rises over the circle and the crescent descends to become a cup. The Libro di Ermete draws it from Wirth’s Empress and reads it as the Great Work accomplished: mercury, the liquid metal that changes under every agent, is here perfect and unchangeable. In the Devil the same glyph stands upright on the Baphomet, the sign of a transmutation still to be accomplished.',
            'The first verse of the Sefer Yetzirah tells of formation as an engraving: God carves the world with thirty-two paths, the ten sefirot and the twenty-two letters. The text continues along the cross, the circle and the cup with the three mothers, Alef, Mem and Shin: the two pans of the scale and the tongue that decides between them, air, water and fire. It is the right book for the Mother, because it describes creation as writing.',
          ],
        },
      },
      {
        id: 'ghimel',
        titolo: { it: 'La Ghimel', en: 'The Gimel' },
        senso: {
          it: [
            'Al centro del cerchio la lettera sta chiusa come un seme nel grembo, con un contorno nero che la separa dall’oro del glifo. Il Libro di Ermete ne raccoglie i nomi: il cammello che attraversa il deserto con pazienza, gomel, colui che opera il bene, e il ponte, la colonna centrale dell’Albero che unisce i due rami. Graficamente è una Yod ai piedi di una Vav, il movimento che nasce dall’incontro tra il principio creativo dell’Alef e il recipiente della Bet. È scritta con le stesse parole del Sefer Yetzirah che compongono il mercurio: il testo passa dal contenitore al contenuto senza cambiare.',
          ],
          en: [
            'At the centre of the circle the letter lies enclosed like a seed in the womb, with a black outline that sets it apart from the gold of the glyph. The Libro di Ermete gathers its names: the camel that crosses the desert with patience, gomel, the one who does good, and the bridge, the central pillar of the Tree that joins its two branches. In its shape it is a Yod at the foot of a Vav, the movement born from the meeting of Alef’s creative principle and Bet’s vessel. It is written with the same words of the Sefer Yetzirah that compose the mercury: the text passes from the container to the contained without changing.',
          ],
        },
      },
      {
        id: 'stelle',
        titolo: { it: 'Le dodici stelle', en: 'The twelve stars' },
        senso: {
          it: [
            'Wirth conta intorno al capo dell’Imperatrice dodici stelle, di cui nove visibili, e le lega allo zodiaco e ai mesi della gestazione. Il Libro di Ermete le riconduce alla corona della donna dell’Apocalisse e al dodici che dice la totalità: le tribù, i mesi, gli apostoli. Qui sono tutte visibili, sei sopra e sei sotto, e ognuna è scritta con il Libro della Formazione intorno a un pentagono vuoto.',
            'Le stelle hanno cinque punte per una ragione astronomica. Wirth riconosce Venere nella regina del cielo, e il Libro di Ermete ne ritrova il verde nella veste. Il pianeta passa tra la Terra e il Sole cinque volte in otto anni, ogni volta in un punto diverso del cielo, e i cinque punti disegnano un pentagramma: la corona della Madre ripete il tracciato della sua stella.',
          ],
          en: [
            'Wirth counts twelve stars around the Empress’s head, nine of them visible, and links them to the zodiac and to the months of gestation. The Libro di Ermete traces them back to the crown of the woman of the Apocalypse and to the twelve that speaks of totality: the tribes, the months, the apostles. Here all of them are visible, six above and six below, and each is written with the Book of Formation around an empty pentagon.',
            'The stars have five points for an astronomical reason. Wirth recognises Venus in the queen of heaven, and the Libro di Ermete finds her green in the robe. The planet passes between the Earth and the Sun five times in eight years, each time at a different point of the sky, and the five points draw a pentagram: the Mother’s crown repeats the path of her star.',
          ],
        },
      },
    ],
  },

  // ───────────────────────── V
  {
    slug: 'il-papa', numero: 'V', n: 5, nomeCarta: 'Le Pape',
    titolo: { it: 'Il Papa', en: 'The Hierophant' },
    lettere: 'ה',
    lettera: { it: 'He, lettera semplice, il soffio', en: 'He, simple letter, the breath' },
    motto: { it: 'Colui che mostra il sacro, seduto dentro la lettera del soffio.', en: 'The one who shows the sacred, seated inside the letter of breath.' },
    intro: {
      it: [
        'Il Papa è il quinto elemento al centro di un quaternario, le due colonne alle sue spalle e i due devoti ai suoi piedi. Il Libro di Ermete lo chiama pontefice nel senso proprio della parola, colui che fa da ponte verso il divino, e ierofante, colui che mostra il sacro. La carta lo costruisce in tre registri: in alto una barca celeste porta l’Albero della vita, al centro la lettera He fa da tempio e accoglie un sovrano seduto, in basso due adepti ricevono. È l’architettura della Papessa, una lettera che contiene una figura egizia, ed è il suo corrispettivo maschile.',
        'La He è la lettera del soffio vitale, quella per cui i quattro elementi ricevono l’anima. Il Libro di Ermete ne legge i tre tratti come pensiero, parola e azione, le tre vesti dell’anima che il Papa deve tenere coerenti, e trova il suo senso più alto nella parola הנה, ecco. Per essere pronunciata la He ha bisogno dell’Alef, come insegna Abulafia di ogni lettera, e per questo il suo valore nascosto è sei.',
      ],
      en: [
        'The Hierophant is the fifth element at the centre of a quaternary, the two pillars behind him and the two devotees at his feet. The Libro di Ermete calls him pontiff in the proper sense of the word, the one who makes a bridge to the divine, and hierophant, the one who shows the sacred. The card builds him in three registers: above, a celestial boat carries the Tree of Life; in the middle, the letter He serves as a temple and receives a seated sovereign; below, two adepts receive. It is the architecture of the High Priestess, a letter containing an Egyptian figure, and it is her masculine counterpart.',
        'He is the letter of the vital breath, through which the four elements receive a soul. The Libro di Ermete reads its three strokes as thought, word and action, the three garments of the soul that the Hierophant must keep consistent, and finds its highest meaning in the word הנה, behold. To be pronounced, He needs Alef, as Abulafia teaches of every letter, and for this its hidden value is six.',
      ],
    },
    segni: [
      {
        id: 'barca',
        titolo: { it: 'La barca celeste', en: 'The celestial boat' },
        testi: [{ originale: 'אין סוף', lingua: 'he', fonte: { it: 'Il nome cabalistico dell’infinito', en: 'The Kabbalistic name of the infinite' }, traduzione: { it: 'Ein Sof, senza fine.', en: 'Ein Sof, without end.' } }],
        senso: {
          it: [
            'La barca nasce da una visione dell’artista: l’Albero della vita come imbarcazione del cielo, vista di tre quarti. Le tre colonne dell’Albero diventano l’ossatura dello scafo, le laterali sono le murate, quella centrale è la chiglia e si alza in albero maestro. Le dieci sefirot sono i nodi della struttura, i ventidue sentieri le sue travi. Prua e poppa si arricciano come le barche di papiro egizie su cui gli dèi attraversano il cielo. Wirth vedeva nella croce pontificale l’Albero delle sefirot, il Libro di Ermete nel pastorale del Papa: qui l’Albero lascia il bastone e diventa una nave.',
            'In ebraico l’arca di Noè si chiama תבה, teivah, e nell’ebraico dei maestri la stessa parola vuol dire anche parola. Sul fondo dello scafo è scritto אין סוף, l’infinito senza attributi da cui l’Albero emana e su cui naviga.',
          ],
          en: [
            'The boat comes from a vision of the artist: the Tree of Life as a vessel of the sky, seen in three-quarter view. The three pillars of the Tree become the skeleton of the hull, the side pillars are the gunwales, the central one is the keel and rises as the mainmast. The ten sefirot are the nodes of the structure, the twenty-two paths its beams. Bow and stern curl like the Egyptian papyrus boats on which the gods cross the sky. Wirth saw the Tree of the sefirot in the papal cross, the Libro di Ermete in the Hierophant’s crozier: here the Tree leaves the staff and becomes a ship.',
            'In Hebrew Noah’s ark is called תבה, teivah, and in the Hebrew of the masters the same word also means a word. On the bottom of the hull is written אין סוף, the infinite without attributes from which the Tree emanates and on which it sails.',
          ],
        },
      },
      {
        id: 'he',
        titolo: { it: 'La He', en: 'The He' },
        testi: [{
          originale: 'Scribunt non modo celebres Hebraeorum doctores, sed ex nostris quoque Esdras, Hilarius et Origenes, Mosen non legis modo quinque libros, quos posteris exscriptos reliquit, sed secretiorem quoque et veram legis enarrationem in monte divinitus accepisse; praeceptum autem ei a Deo ut legem quidem populo publicaret, legis interpretationem nec traderet libris nec invulgaret, sed ipse Iesu Nave tantum, tum ille aliis deinceps succedentibus sacerdotum primoribus, magna silentii religione, revelaret. Hinc illam Cabalam esse dictam, quod idem est apud Hebraeos atque apud nos receptio; ob id scilicet quod illam doctrinam non per litterarum monumenta, sed ordinariis revelationum successionibus alter ab altero quasi hereditario iure reciperet.',
          lingua: 'la', fonte: { it: 'Giovanni Pico della Mirandola, Oratio de hominis dignitate, 1486, due passi riuniti e adattati', en: 'Giovanni Pico della Mirandola, Oratio de hominis dignitate, 1486, two passages joined and adapted' },
          traduzione: {
            it: 'Scrivono non soltanto celebri dottori degli Ebrei, ma tra i nostri anche Esdra, Ilario e Origene, che Mosè ricevette sul monte per dono divino non solo i cinque libri della Legge, che lasciò scritti ai posteri, ma anche una spiegazione più segreta e vera della Legge. Dio gli comandò di pubblicare al popolo la Legge, e di non affidare ai libri né divulgare la sua interpretazione: doveva rivelarla soltanto a Giosuè, e questi poi agli altri capi dei sacerdoti che gli sarebbero succeduti, sotto un grande vincolo di silenzio. Per questo fu chiamata Cabala, che presso gli Ebrei significa lo stesso che presso di noi ricezione: perché quella dottrina non si riceveva attraverso documenti scritti, ma uno dall’altro, per successione ordinata di rivelazioni, quasi per diritto ereditario.',
            en: 'Not only celebrated doctors of the Hebrews but among our own also Ezra, Hilary and Origen write that Moses received on the mountain, by divine gift, not only the five books of the Law, which he left written for posterity, but also a more secret and true explanation of the Law. God commanded him to publish the Law to the people, and neither to entrust its interpretation to books nor to divulge it: he was to reveal it only to Joshua, and Joshua then to the other chief priests who would succeed him, under a great bond of silence. For this reason it was called Kabbalah, which among the Hebrews means the same as reception among us: because that doctrine was not received through written records, but one from another, by an ordered succession of revelations, as if by hereditary right.',
          },
        }],
        senso: {
          it: [
            'Una lettera ebraica scritta in latino da un umanista cristiano. Pico racconta che Mosè ricevette sul Sinai, accanto alla Legge scritta, un’interpretazione segreta da trasmettere solo a voce, a Giosuè e poi ai capi dei sacerdoti, uno dopo l’altro. Per questo, prosegue il testo, la tradizione fu chiamata Cabala, cioè ricezione. Sulla carta i due passi dell’Oratio sono riuniti in un solo periodo: nell’originale li separa una lunga digressione sul segreto, da Pitagora a Dionigi.',
            'È la successione del Papa ritrovata dentro la tradizione ebraica, e nella stessa frase i dottori ebrei stanno accanto a Esdra, Ilario e Origene. Il Libro di Ermete descrive il Papa come l’armonizzatore delle diverse vie dello spirito, il cui messaggio deve essere comprensibile a tutti: qui la trasmissione orale della Cabala passa per la penna di un umanista cristiano, dall’ebraico al latino.',
          ],
          en: [
            'A Hebrew letter written in Latin by a Christian humanist. Pico tells that on Sinai Moses received, beside the written Law, a secret interpretation to be handed on only by word of mouth, to Joshua and then to the chief priests, one after another. For this reason, the text goes on, the tradition was called Kabbalah, that is, reception. On the card the two passages of the Oratio are joined in a single period: in the original a long digression on secrecy, from Pythagoras to Dionysius, separates them.',
            'It is the succession of the Hierophant found within the Jewish tradition, and in the same sentence the Jewish doctors stand beside Ezra, Hilary and Origen. The Libro di Ermete describes the Hierophant as the harmoniser of the different ways of the spirit, whose message must be understandable to all: here the oral transmission of Kabbalah passes through the pen of a Christian humanist, from Hebrew to Latin.',
          ],
        },
      },
      {
        id: 'osiride',
        titolo: { it: 'Il sovrano in trono', en: 'The enthroned sovereign' },
        senso: {
          it: [
            'La figura è un sovrano egizio seduto in trono con un’alta corona, sul modello del geroglifico A43 della lista di Gardiner, il re con la corona bianca, che la scrittura egizia usa per il re dell’Alto Egitto e per Osiride. Al posto della ferula papale tiene un ankh in cima a un’asta: la croce ansata, il segno della vita, che i cristiani d’Egitto hanno conservato come croce. Il trono è coperto di geroglifici.',
            'Come la dea della Papessa, è un’immagine e non un testo. Wirth, parlando delle due colonne della Papessa, mette Osiride e Iside tra le coppie da cui discende la creazione, e il Libro di Ermete conta Osiride tra i nomi che l’uomo divino del Bagatto assume nella storia. Le due figure egizie si guardano attraverso il mazzo, la Madre seduta dentro la casa e il Padre seduto dentro il soffio.',
          ],
          en: [
            'The figure is an Egyptian sovereign seated on a throne with a tall crown, modelled on hieroglyph A43 of Gardiner’s list, the king wearing the white crown, which Egyptian writing uses for the king of Upper Egypt and for Osiris. In place of the papal ferula he holds an ankh on top of a staff: the crux ansata, the sign of life, which the Christians of Egypt kept as a cross. The throne is covered with hieroglyphs.',
            'Like the goddess of the High Priestess, it is an image and not a text. Wirth, speaking of the Papesse’s two pillars, places Osiris and Isis among the pairs from which creation descends, and the Libro di Ermete counts Osiris among the names that the Magician’s divine man takes on in history. The two Egyptian figures look at each other across the deck, the Mother seated inside the house and the Father seated inside the breath.',
          ],
        },
      },
      {
        id: 'adepti',
        titolo: { it: 'I due adepti', en: 'The two adepts' },
        senso: {
          it: [
            'Nel Papa di Wirth due fedeli stanno inginocchiati davanti al pontefice. Uno stende le braccia e alza la testa, attivo nella fede, e non accetta la dottrina senza averla compresa; l’altro china la fronte sulle mani giunte e accoglie il dogma con umiltà. Il Libro di Ermete vi legge il binomio di fede e ragione che il Papa deve riconciliare. Qui sono due geroglifici egizi tracciati in oro: un uomo seduto con le braccia levate, la lode e l’entusiasmo, e un uomo inginocchiato che porge una ciotola, l’offerta e la sottomissione.',
            'Il Libro di Ermete ricorda che i primi pittogrammi della He ritraevano un uomo in preghiera con le braccia alzate: l’adepto entusiasta ripete in basso la lettera che contiene il maestro. Il progetto legge le due figure come due Ayin, עין, occhio: sono i due che guardano il maestro e ricevono ciò che vedono, ed è attraverso di loro che la trasmissione arriva a chi sta fuori dalla carta.',
          ],
          en: [
            'In Wirth’s Pope two of the faithful kneel before the pontiff. One stretches out his arms and raises his head, active in faith, and does not accept the doctrine without having understood it; the other bows his forehead over his joined hands and receives the dogma with humility. The Libro di Ermete reads in them the pairing of faith and reason that the Hierophant must reconcile. Here they are two Egyptian hieroglyphs drawn in gold: a seated man with raised arms, praise and enthusiasm, and a kneeling man offering a bowl, offering and submission.',
            'The Libro di Ermete recalls that the earliest pictograms of He showed a man in prayer with his arms raised: the enthusiastic adept repeats, below, the letter that contains the master. The project reads the two figures as two Ayins, עין, eye: they are the two who look at the master and receive what they see, and it is through them that the transmission reaches whoever stands outside the card.',
          ],
        },
      },
    ],
  },

  // ───────────────────────── XII
  {
    slug: 'l-appeso', numero: 'XII', n: 12, nomeCarta: 'Le Pendu',
    titolo: { it: 'L’Appeso', en: 'The Hanged Man' },
    lettere: 'ל ת',
    lettera: { it: 'Lamed, lettera semplice, e Tav come patibolo', en: 'Lamed, simple letter, and Tav as the gallows' },
    motto: { it: 'Una croce sopra un triangolo, dentro una Tav: il quattro moltiplicato per il tre e racchiuso nell’Universo.', en: 'A cross above a triangle, inside a Tav: four multiplied by three and enclosed in the Universe.' },
    intro: {
      it: [
        'L’Appeso apre il secondo cammino dei tarocchi. Wirth lo chiama l’iniziazione passiva o mistica, femminile o ionica, e il Libro di Ermete la via umida: dopo che il Mago ha conquistato la Forza viene il rovesciamento del sacrificio. Wirth riconosce nell’appeso il giovane biondo del Bagatto, legato mani e piedi. Con la testa e le braccia legate dietro la schiena disegna un triangolo rovesciato, con la gamba ripiegata una croce sopra di esso: è il segno alchemico del compimento della Grande Opera, il rovesciamento dello zolfo dell’Imperatore. Éliphas Lévi descrive la stessa figura come una croce sopra un triangolo dentro una Tav ebraica, e la carta lo prende alla lettera.',
        'Il Libro di Ermete lega le due lettere della carta. La Lamed è composta da una Kaf e da una Vav e vale ventisei, come le due Yod e la Vav dell’Alef: il cammino del Mago e quello dell’Appeso portano allo stesso Nome, e Alef e Lamed insieme scrivono אל, El. Nel Cinquecento la carta si chiamava anche il Traditore, perché essere appesi per un piede era la pena di chi tradiva. Il Libro di Ermete vi vede Giuda, e nel verbo tradire il doppio senso di consegnare al nemico e di trasmettere.',
      ],
      en: [
        'The Hanged Man opens the second path of the tarot. Wirth calls it passive or mystical initiation, feminine or Ionian, and the Libro di Ermete the wet way: after the Magician has conquered Strength comes the reversal of sacrifice. Wirth recognises in the hanged man the fair-haired youth of the Magician, bound hand and foot. With his head and his arms tied behind his back he draws a downward triangle, with his folded leg a cross above it: it is the alchemical sign of the accomplishment of the Great Work, the reversal of the Emperor’s sulphur. Éliphas Lévi describes the same figure as a cross above a triangle inside a Hebrew Tav, and the card takes him at his word.',
        'The Libro di Ermete binds the two letters of the card together. Lamed is made of a Kaf and a Vav and is worth twenty-six, like the two Yods and the Vav of Alef: the Magician’s path and the Hanged Man’s lead to the same Name, and Alef and Lamed together write אל, El. In the sixteenth century the card was also called the Traitor, because hanging by one foot was the punishment for those who betrayed. The Libro di Ermete sees Judas in it, and in the verb to betray, tradire, the double sense of handing over to the enemy and of handing down.',
      ],
    },
    segni: [
      {
        id: 'lamed',
        titolo: { it: 'Il nome della Lamed', en: 'The name of Lamed' },
        testi: [{ originale: 'לב מבין דעת', lingua: 'he', fonte: { it: 'Alfabeto di Rabbi Akiva, Otiyot de-Rabbi Akiva', en: 'Alphabet of Rabbi Akiva, Otiyot de-Rabbi Akiva' }, traduzione: { it: 'Un cuore che comprende la conoscenza.', en: 'A heart that understands knowledge.' } }],
        senso: {
          it: [
            'Le tre lettere del nome Lamed, ל מ ד, si leggono come le iniziali di לב מבין דעת, un cuore che comprende la conoscenza: per il Libro di Ermete la conoscenza vera nasce dalle nozze tra l’intelletto e il cuore. Lamed è l’unica lettera che squarcia il rigo superiore, e il suo nome viene dalla radice che vuol dire insieme imparare e insegnare. Sta a metà dell’alfabeto, come il suo cuore. Qui sta in alto, sopra il patibolo, come la conoscenza che il capovolgimento ottiene e che chi la riceve deve poi trasmettere.',
          ],
          en: [
            'The three letters of the name Lamed, ל מ ד, can be read as the initials of לב מבין דעת, a heart that understands knowledge: for the Libro di Ermete true knowledge is born from the marriage of intellect and heart. Lamed is the only letter that breaks through the upper line, and its name comes from the root that means both to learn and to teach. It stands halfway through the alphabet, like its heart. Here it stands above the gallows, like the knowledge that the reversal obtains and that whoever receives it must then hand on.',
          ],
        },
      },
      {
        id: 'tav',
        titolo: { it: 'La Tav', en: 'The Tav' },
        testi: [{
          originale: 'שריאת את ת למיעל ברישא, אמרה, רבון עלמין ניחא קמך למברי בי עלמא, דאנא חותמא דגושפנקא דילך אמת, ואת אתקריאת אמת … אמר לה קודשא בריך הוא, יאות אנת וזכאה אנת, אלא לית אנת כדאי למברי בך עלמא, הואיל ואנת זמינא למהוי רשים על מצחין דגוברין מהימנין דקיימו אורייתא מאלף ועד תיו, וברשימו דילך ימותון. ועוד דאנת חותמא דמות.',
          lingua: 'arc', fonte: { it: 'Zohar, Haqdamah (1:2b), il dialogo delle lettere, estratto', en: 'Zohar, Haqdamah (1:2b), the dialogue of the letters, excerpt' },
          traduzione: {
            it: 'La lettera Tav cominciò a entrare per prima e disse: Signore del mondo, ti piaccia creare il mondo per mezzo di me, perché io sono il sigillo del tuo anello, verità, e tu sei chiamato Verità. Il Santo, benedetto Egli sia, le disse: sei degna e sei giusta, ma non sei adatta perché il mondo sia creato con te, poiché sei destinata a essere il segno sulla fronte degli uomini fedeli che hanno osservato la Torah dall’Alef alla Tav, e per il tuo segno moriranno. Inoltre tu sei il sigillo della morte.',
            en: 'The letter Tav began to enter first and said: Master of the world, may it please You to create the world through me, for I am the seal of Your ring, truth, and You are called Truth. The Holy One, blessed be He, said to her: you are worthy and you are righteous, but you are not fit for the world to be created through you, since you are destined to be the mark on the foreheads of the faithful who have kept the Torah from Alef to Tav, and through your mark they will die. And moreover you are the seal of death.',
          },
        }],
        senso: {
          it: [
            'Nel dialogo dello Zohar che riempie l’Alef del Bagatto e la Bet della Papessa, la Tav è la prima lettera a presentarsi e la prima a essere respinta. Chiude la parola אמת, verità, e chiude מות, morte. In Ezechiele è il segno tracciato sulla fronte dei giusti, e Abulafia lo sdoppia: il tav d’inchiostro è quello con cui vivrai, il tav di sangue quello con cui morirai.',
            'Per il Libro di Ermete la Tav, l’ultima lettera, è il segno del compimento posto già all’inizio del nuovo cammino. Il patibolo dell’Appeso è fatto del rifiuto dello Zohar: la lettera della verità che non può fondare il mondo diventa il legno a cui l’adepto è sospeso. Il testo corre in un circuito continuo lungo tutto il corpo della lettera, senza ripetersi.',
          ],
          en: [
            'In the dialogue of the Zohar that fills the Magician’s Alef and the High Priestess’s Bet, Tav is the first letter to come forward and the first to be turned away. It closes the word אמת, truth, and it closes מות, death. In Ezekiel it is the sign traced on the foreheads of the righteous, and Abulafia splits it in two: the tav of ink is the one by which you will live, the tav of blood the one by which you will die.',
            'For the Libro di Ermete Tav, the last letter, is the sign of completion set already at the start of the new path. The Hanged Man’s gallows is made of the Zohar’s refusal: the letter of truth that cannot found the world becomes the wood from which the adept hangs. The text runs in a continuous circuit along the whole body of the letter, without repeating itself.',
          ],
        },
      },
      {
        id: 'zolfo',
        titolo: { it: 'Lo zolfo capovolto', en: 'The inverted sulphur' },
        testi: [{ originale: 'יהודה', lingua: 'he', fonte: { it: 'Un nome ripetuto', en: 'A single name, repeated' }, traduzione: { it: 'Yehudah: Giuda.', en: 'Yehudah: Judah, Judas.' } }],
        senso: {
          it: [
            'Il segno dello zolfo, un triangolo con la croce sotto, è per Wirth la sagoma dell’Imperatore, il fuoco interiore che esalta e fa sovrano l’individuo. L’Appeso lo rovescia: la punta scende, la croce sale, ed è il segno del compimento della Grande Opera, l’acqua sublimata in cui si riflettono le virtù dall’alto. Il Libro di Ermete vi legge la raffinazione alchemica dell’emotività, il sovrano che si spoglia di ogni ricchezza per l’umiltà dell’iniziato.',
            'Il glifo è scritto con un solo nome ripetuto come una trama, יהודה, Yehudah. Il Libro di Ermete ha scoperto che il suo valore è trenta, quanto la Lamed. Il nome contiene le quattro lettere del Tetragramma con una Dalet in più, ed è il nome di Giuda. Nella stessa parola stanno il Nome divino e il discepolo che, per il Libro di Ermete, accettò l’infamia per farsi strumento perfetto del compimento.',
          ],
          en: [
            'The sign of sulphur, a triangle with the cross below, is for Wirth the silhouette of the Emperor, the inner fire that exalts the individual and makes him sovereign. The Hanged Man turns it upside down: the point descends, the cross rises, and it is the sign of the accomplishment of the Great Work, the sublimated water in which the virtues from above are reflected. The Libro di Ermete reads in it the alchemical refining of emotion, the sovereign who strips himself of every wealth for the humility of the initiate.',
            'The glyph is written with a single name repeated like a weave, יהודה, Yehudah. The Libro di Ermete discovered that its value is thirty, the same as Lamed. The name contains the four letters of the Tetragrammaton with one Dalet more, and it is the name of Judas. In the same word stand the divine Name and the disciple who, for the Libro di Ermete, accepted infamy to become a perfect instrument of fulfilment.',
          ],
        },
      },
      {
        id: 'monete',
        titolo: { it: 'Le dieci monete', en: 'The ten coins' },
        senso: {
          it: [
            'Nel Pendu di Wirth le braccia legate reggono due sacchi da cui cadono monete d’oro e d’argento. Sono i tesori spirituali dell’adepto, che non tiene più a nulla: l’oro delle idee giuste e delle conoscenze acquisite, l’argento degli affetti e dei buoni sentimenti. Il Libro di Ermete conta dieci monete, cinque d’oro e cinque d’argento, distribuite in egual misura tra i due pilastri del sacrificio. Qui stanno cinque d’argento a sinistra e cinque d’oro a destra, in equilibrio come i piatti di una bilancia. In ebraico כסף, kesef, vuol dire insieme argento e denaro: è la moneta dei trenta denari di Giuda.',
          ],
          en: [
            'In Wirth’s Pendu the bound arms hold two bags from which gold and silver coins fall. They are the spiritual treasures of the adept, who no longer clings to anything: the gold of right ideas and acquired knowledge, the silver of affections and good feelings. The Libro di Ermete counts ten coins, five of gold and five of silver, shared out equally between the two pillars of the sacrifice. Here five of silver stand on the left and five of gold on the right, balanced like the pans of a scale. In Hebrew כסף, kesef, means both silver and money: it is the coin of Judas’s thirty pieces.',
          ],
        },
      },
    ],
  },

  // ───────────────────────── XIII
  {
    slug: 'la-morte', numero: 'XIII', n: 13, nomeCarta: '',
    titolo: { it: 'L’arcano senza nome', en: 'The arcanum without a name' },
    lettere: 'מ',
    lettera: { it: 'Mem, lettera madre, l’acqua', en: 'Mem, mother letter, water' },
    motto: { it: 'La falce di Saturno rigenera, e l’acqua restituisce ciò che il tempo ha mietuto.', en: 'Saturn’s scythe regenerates, and the water gives back what time has reaped.' },
    intro: {
      it: [
        'Il tredicesimo arcano non ha nome. Wirth scrive che gli imagiers del Medioevo lo lasciarono muto di proposito, come se non avessero creduto né alla morte né al nulla: ciò che è cambia aspetto e non si distrugge mai. Anche qui la carta porta soltanto il numero. Al centro sta la Mem, sopra di lei il segno di Saturno, sotto il segno dell’acqua. Per il Libro di Ermete la morte dei tarocchi è un potente agente di rinnovamento: l’opera al nero, il piombo da cui comincia la trasmutazione dei sette metalli.',
        'Nel Sefer Yetzirah la Mem è una delle tre madri, l’acqua. Si scrive aperta, מ, come una sorgente in superficie, e chiusa, ם, come le acque nascoste sotto terra: il Libro di Ermete vi legge la Torah rivelata e quella nascosta, Mosè e il Messia. Anche la Mem è composta da una Vav e da una Kaf e vale ventisei, come l’Alef e la Lamed: nella Mem il divino prende il volto della morte, che garantisce il rinnovarsi della vita. Il suo numero è quaranta, i giorni del diluvio e del Sinai, la misura d’acqua del bagno rituale in cui si muore e si rinasce.',
      ],
      en: [
        'The thirteenth arcanum has no name. Wirth writes that the image-makers of the Middle Ages left it mute on purpose, as if they believed neither in death nor in nothingness: what is changes its aspect and is never destroyed. Here too the card bears only the number. At the centre stands the Mem, above her the sign of Saturn, below her the sign of water. For the Libro di Ermete the death of the tarot is a powerful agent of renewal: the work in black, the lead from which the transmutation of the seven metals begins.',
        'In the Sefer Yetzirah Mem is one of the three mothers, water. It is written open, מ, like a spring at the surface, and closed, ם, like the waters hidden underground: the Libro di Ermete reads in it the revealed Torah and the hidden one, Moses and the Messiah. Mem too is made of a Vav and a Kaf and is worth twenty-six, like Alef and Lamed: in Mem the divine takes on the face of death, which guarantees the renewal of life. Its number is forty, the days of the flood and of Sinai, the measure of water of the ritual bath in which one dies and is reborn.',
      ],
    },
    segni: [
      {
        id: 'saturno',
        titolo: { it: 'Saturno', en: 'Saturn' },
        testi: [{
          originale: 'Omnia tempus habent, et suis spatiis transeunt universa sub caelo. Tempus nascendi, et tempus moriendi. Tempus plantandi, et tempus evellendi quod plantatum est. … Cuncta fecit bona in tempore suo, et mundum tradidit disputationi eorum, ut non inveniat homo opus, quod operatus est Deus ab initio usque ad finem.',
          lingua: 'la', fonte: { it: 'Qohelet 3,1-11, Vulgata Clementina, estratto', en: 'Ecclesiastes 3:1-11, Clementine Vulgate, excerpt' },
          traduzione: {
            it: 'Tutte le cose hanno il loro tempo, e ogni cosa sotto il cielo passa nei suoi spazi. Tempo di nascere e tempo di morire. Tempo di piantare e tempo di sradicare ciò che è stato piantato. … Fece buona ogni cosa a suo tempo, e consegnò il mondo alla loro indagine, senza che l’uomo possa trovare l’opera che Dio ha compiuto dal principio alla fine.',
            en: 'All things have their season, and everything under heaven passes in its own span. A time to be born and a time to die. A time to plant and a time to uproot what has been planted. … He made everything good in its time, and handed the world over to their inquiry, so that man cannot find out the work that God has done from the beginning to the end.',
          },
        }],
        senso: {
          it: [
            'Saturno è Kronos, il tempo, e il suo segno è una falce sormontata da una croce. Il Libro di Ermete ricorda che la falce appartiene alla Luna e a Saturno, che compiono il loro giro in circa ventinove giorni e in circa ventinove anni: la Luna scandisce le stagioni della terra, Saturno quelle dell’uomo. Lega il suo nome a satur, la pienezza dell’età dell’oro, e scrive che i suoi transiti ci tolgono soltanto ciò a cui siamo inutilmente attaccati. Il testo dice l’azione della falce, tempus evellendi quod plantatum est, e scorre fino al versetto undici, dove ogni cosa è detta buona nel suo tempo.',
          ],
          en: [
            'Saturn is Kronos, time, and his sign is a scythe surmounted by a cross. The Libro di Ermete recalls that the scythe belongs to the Moon and to Saturn, which complete their round in about twenty-nine days and about twenty-nine years: the Moon marks the seasons of the earth, Saturn those of man. It links his name to satur, the fullness of the golden age, and writes that his transits take from us only what we are uselessly attached to. The text speaks the scythe’s action, tempus evellendi quod plantatum est, and runs on to the eleventh verse, where everything is called good in its time.',
          ],
        },
      },
      {
        id: 'mem',
        titolo: { it: 'La Mem', en: 'The Mem' },
        senso: {
          it: [
            'La lettera ebraica è scritta in latino, con lo stesso passo di Qohelet che compone Saturno. È la rottura più evidente del mazzo, ed è voluta: la sapienza che i tarocchi raccolgono è passata dall’ebraico al latino, e una Mem fatta di Vulgata lo mostra senza bisogno di commento.',
            'Il testo passa intero dal glifo alla lettera. Ciò che la falce taglia, l’acqua lo scioglie e lo restituisce. Il Libro di Ermete lega la Mem al battesimo, l’immersione in cui si muore per rinascere, e al diluvio da cui l’umanità rinacque con Noè. La Mem è aperta in basso come un grembo, e il tempo vi entra per diventare altro.',
          ],
          en: [
            'The Hebrew letter is written in Latin, with the same passage of Ecclesiastes that composes Saturn. It is the most visible break in the deck, and it is deliberate: the wisdom the tarot gathers passed from Hebrew into Latin, and a Mem made of the Vulgate shows it without need of comment.',
            'The text passes whole from the glyph to the letter. What the scythe cuts, the water dissolves and gives back. The Libro di Ermete links Mem to baptism, the immersion in which one dies to be reborn, and to the flood from which humanity was reborn with Noah. The Mem is open below like a womb, and time enters it to become something else.',
          ],
        },
      },
      {
        id: 'acqua',
        titolo: { it: 'L’acqua', en: 'The water' },
        testi: [{
          originale: 'כל הנחלים הלכים אל הים והים איננו מלא אל מקום שהנחלים הלכים שם הם שבים ללכת',
          lingua: 'he', fonte: { it: 'Qohelet 1,7', en: 'Ecclesiastes 1:7' },
          traduzione: {
            it: 'Tutti i fiumi vanno al mare, e il mare non è mai pieno: al luogo dove i fiumi vanno, là ritornano per andare ancora.',
            en: 'All the rivers run into the sea, yet the sea is never full: to the place where the rivers go, there they return to go again.',
          },
        }],
        senso: {
          it: [
            'Il segno dell’acqua è fatto di due onde, ma è un solo glifo e porta un solo versetto. Qohelet torna anche qui, nella sua lingua: i fiumi scendono al mare e tornano a scendere. Wirth chiama la morte il grande trasformatore, che dissolve le forme usate per liberare le energie in nuove combinazioni vitali. È il ciclo senza riempimento che fa della tredicesima carta un passaggio.',
          ],
          en: [
            'The sign of water is made of two waves, but it is a single glyph and carries a single verse. Ecclesiastes returns here too, in its own language: the rivers run down to the sea and return to run again. Wirth calls death the great transformer, which dissolves worn-out forms to release their energies into new living combinations. It is the cycle without filling that makes the thirteenth card a passage.',
          ],
        },
      },
    ],
  },

  // ───────────────────────── XVI
  {
    slug: 'la-torre', numero: 'XVI', n: 16, nomeCarta: 'La Maison Dieu',
    titolo: { it: 'La Torre', en: 'The Tower' },
    lettere: 'ע',
    lettera: { it: 'Ayin, lettera semplice, e il Nome come torre', en: 'Ayin, simple letter, and the Name as a tower' },
    motto: { it: 'Il Nome scritto in verticale è la Torre potente, e ha la figura di un uomo.', en: 'The Name written vertically is the strong Tower, and it has the figure of a man.' },
    intro: {
      it: [
        'Il nome francese dell’arcano, La Maison Dieu, la Casa di Dio, traduce בית אל, Beit-El, il luogo dove Giacobbe vide la scala e alzò una pietra come pilastro. Il Libro di Ermete ricorda che nel Rinascimento la stessa carta si chiamò anche Casa del Diavolo, e cerca la ragione dei due nomi opposti. Scrive che il Nome YHWH, posto in verticale, è il Migdal Oz, la Torre potente dei Proverbi, e che le quattro lettere così disposte disegnano una figura umana: la casa di Dio è il corpo. La carta prende alla lettera questa lettura. Yod, He, Vav e He sono impilate e formano l’edificio, con la Vav annidata dentro la prima He. In cima sta una Shin colpita dal fulmine, a sinistra una Ayin rovesciata cade nel vuoto.',
        'Aggiungere la Shin al Tetragramma dà il Pentagrammaton, il Nome di cinque lettere che i cabalisti cristiani del Rinascimento lessero come il nome di Gesù. Ogni lettera della torre porta un testo diverso: le lettere del Nome i passi in cui agisce Dio, la lettera colpita quello in cui parlano gli uomini. Il Libro di Ermete osserva che la Genesi non spiega perché la torre dispiaccia, e vede nelle torri sacre la nobile aspirazione dell’uomo a salire. Abulafia, nell’Or ha-Sekhel, fa della torre la testa, il luogo della parola, e avverte che chi apprende non deve farsi un nome con ciò che apprende.',
      ],
      en: [
        'The French name of the arcanum, La Maison Dieu, the House of God, translates בית אל, Beit-El, the place where Jacob saw the ladder and raised a stone as a pillar. The Libro di Ermete recalls that in the Renaissance the same card was also called the House of the Devil, and looks for the reason behind the two opposite names. It writes that the Name YHWH, set vertically, is the Migdal Oz, the strong Tower of Proverbs, and that the four letters so arranged draw a human figure: the house of God is the body. The card takes this reading literally. Yod, He, Vav and He are stacked and form the building, with the Vav nested inside the first He. At the top stands a Shin struck by lightning, on the left an upturned Ayin falls into the void.',
        'Adding Shin to the Tetragrammaton gives the Pentagrammaton, the five-letter Name that the Christian Kabbalists of the Renaissance read as the name of Jesus. Each letter of the tower carries a different text: the letters of the Name the passages in which God acts, the stricken letter the one in which men speak. The Libro di Ermete observes that Genesis does not explain why the tower displeases, and sees in sacred towers man’s noble aspiration to rise. Abulafia, in the Or ha-Sekhel, makes the tower the head, the seat of speech, and warns that whoever learns must not make a name for himself out of what he learns.',
      ],
    },
    segni: [
      {
        id: 'shin',
        titolo: { it: 'La Shin', en: 'The Shin' },
        testi: [{
          originale: 'ויאמרו הבה נבנה לנו עיר ומגדל וראשו בשמים ונעשה לנו שם פן נפוץ על פני כל הארץ',
          lingua: 'he', fonte: { it: 'Genesi 11,4', en: 'Genesis 11:4' },
          traduzione: { it: 'E dissero: venite, costruiamoci una città e una torre, la cui cima sia nei cieli, e facciamoci un nome, per non disperderci sulla faccia di tutta la terra.', en: 'And they said: come, let us build ourselves a city and a tower whose top is in the heavens, and let us make a name for ourselves, lest we be scattered over the face of the whole earth.' },
        }],
        senso: {
          it: [
            'Gli uomini di Babele dicono: costruiamoci una città e una torre la cui cima sia nei cieli, e facciamoci un nome, שם, shem, parola che comincia con la Shin. La lettera in cima alla torre è il nome fabbricato, la corona dell’edificio. Il Libro di Ermete legge la corona divelta come l’impossibilità di giungere a Keter, la cima dell’Albero, e come la violenza della verità che fa crollare la roccaforte delle certezze dogmatiche. Per Abulafia la caduta viene dal cercare la conoscenza per riceverne un nome.',
          ],
          en: [
            'The people of Babel say: let us build a city and a tower whose top is in the heavens, and let us make a name for ourselves, שם, shem, a word that begins with Shin. The letter at the top of the tower is the manufactured name, the crown of the building. The Libro di Ermete reads the torn-off crown as the impossibility of reaching Keter, the top of the Tree, and as the violence of truth that brings down the stronghold of dogmatic certainties. For Abulafia the fall comes from seeking knowledge in order to win a name by it.',
          ],
        },
      },
      {
        id: 'fulmine',
        titolo: { it: 'Il fulmine', en: 'The lightning' },
        testi: [{ originale: 'קול יהוה חצב להבות אש', lingua: 'he', fonte: { it: 'Salmo 29,7', en: 'Psalm 29:7' }, traduzione: { it: 'La voce di YHWH scolpisce fiamme di fuoco.', en: 'The voice of YHWH hews out flames of fire.' } }],
        senso: {
          it: [
            'Il fulmine porta il versetto del Salmo: la voce del Signore taglia fiamme di fuoco. Il verbo חצב è quello dello scalpellino che taglia la pietra, lo stesso con cui il Sefer Yetzirah descrive Dio che scolpisce le lettere. Nella Maison-Dieu di Wirth il fulmine parte dal Sole e decapita la torre, e il Sole è la Ragione che si oppone alle imprese chimeriche; il Libro di Ermete vi legge il sole nel suo aspetto distruttore. Qui resta la voce, ed è l’unico segno rosso della carta.',
          ],
          en: [
            'The lightning carries the verse of the Psalm: the voice of the Lord hews out flames of fire. The verb חצב is the stonecutter’s who cuts stone, the same with which the Sefer Yetzirah describes God carving the letters. In Wirth’s Maison-Dieu the lightning leaves the Sun and beheads the tower, and the Sun is Reason opposing chimerical undertakings; the Libro di Ermete reads in it the sun in its destructive aspect. Here the voice remains, and it is the only red sign on the card.',
          ],
        },
      },
      {
        id: 'yod',
        titolo: { it: 'La Yod', en: 'The Yod' },
        testi: [{ originale: 'וירד יהוה לראת את העיר ואת המגדל', lingua: 'he', fonte: { it: 'Genesi 11,5, prima parte', en: 'Genesis 11:5, first half' }, traduzione: { it: 'E YHWH discese per vedere la città e la torre.', en: 'And YHWH came down to see the city and the tower.' } }],
        senso: {
          it: [
            'La prima lettera del Nome porta il versetto della discesa: il Signore scese a vedere la città e la torre. Il Libro di Ermete, con Guénon, ricorda che la Yod da sola è un nome divino, il primo di tutti secondo certe tradizioni, e che nei triangoli sacri il suo posto lo prende talvolta l’occhio che vede tutto. La lettera dell’occhio di Dio porta il versetto in cui Dio guarda ciò che gli uomini hanno costruito per salire.',
          ],
          en: [
            'The first letter of the Name carries the verse of the descent: the Lord came down to see the city and the tower. The Libro di Ermete, with Guénon, recalls that Yod on its own is a divine name, the first of all according to some traditions, and that in sacred triangles its place is sometimes taken by the all-seeing eye. The letter of God’s eye carries the verse in which God looks at what men have built in order to rise.',
          ],
        },
      },
      {
        id: 'he1',
        titolo: { it: 'La prima He e la Vav', en: 'The first He and the Vav' },
        testi: [
          {
            originale: 'ויפץ יהוה אתם משם על פני כל הארץ ויחדלו לבנת העיר על כן קרא שמה בבל כי שם בלל יהוה שפת כל הארץ ומשם הפיצם יהוה על פני כל הארץ',
            lingua: 'he', fonte: { it: 'Genesi 11,8-9, nella He', en: 'Genesis 11:8-9, in the He' },
            traduzione: { it: 'E YHWH li disperse di là sulla faccia di tutta la terra, e cessarono di costruire la città. Per questo la si chiamò Babele, perché là YHWH confuse la lingua di tutta la terra, e di là YHWH li disperse sulla faccia di tutta la terra.', en: 'And YHWH scattered them from there over the face of the whole earth, and they stopped building the city. Therefore it was called Babel, because there YHWH confused the language of the whole earth, and from there YHWH scattered them over the face of the whole earth.' },
          },
          {
            originale: 'והנה סלם מצב ארצה וראשו מגיע השמימה',
            lingua: 'he', fonte: { it: 'Genesi 28,12, in parte, nella Vav', en: 'Genesis 28:12, in part, in the Vav' },
            traduzione: { it: 'Ed ecco una scala piantata a terra, e la sua cima toccava il cielo.', en: 'And behold, a ladder set up on the earth, and its top reached to heaven.' },
          },
        ],
        senso: {
          it: [
            'La dispersione temuta nella Shin si compie nella He, con la stessa radice פוץ: gli uomini dicevano פן נפוץ, per non disperderci, e Dio ויפץ, li disperse. Il Libro di Ermete ricorda la Pentecoste, quando gli apostoli tornano comprensibili a popoli di lingue diverse e la frattura di Babele si ricompone.',
            'Dentro questa He, come un asse, sta la Vav con la scala di Giacobbe. La sua cima tocca il cielo come quella di Babele, ראשו, la sua testa, con la stessa parola. La scala però è piantata da Dio e la percorrono gli angeli. Sono due torri, una che si costruisce e una che si riceve, ed è la seconda a dare il nome all’arcano, perché Giacobbe chiamò quel luogo Casa di Dio. Il valore di סלם, scala, è 130, quanto quello di סיני, Sinai, che il Libro di Ermete ritrova nel valore pieno della Ayin.',
          ],
          en: [
            'The scattering feared in the Shin is fulfilled in the He, with the same root פוץ: men said פן נפוץ, lest we be scattered, and God ויפץ, scattered them. The Libro di Ermete recalls Pentecost, when the apostles become understandable again to peoples of different tongues and the rift of Babel is mended.',
            'Inside this He, like an axis, stands the Vav with Jacob’s ladder. Its top reaches heaven like Babel’s, ראשו, its head, with the same word. But the ladder is set up by God and the angels travel on it. They are two towers, one that is built and one that is received, and it is the second that gives the arcanum its name, because Jacob called that place the House of God. The value of סלם, ladder, is 130, the same as סיני, Sinai, which the Libro di Ermete finds in the full value of Ayin.',
          ],
        },
      },
      {
        id: 'he2',
        titolo: { it: 'La seconda He', en: 'The second He' },
        testi: [{
          originale: 'מגדל עז שם יהוה בו ירוץ צדיק ונשגב הון עשיר קרית עזו וכחומה נשגבה במשכיתו לפני שבר יגבה לב איש ולפני כבוד ענוה',
          lingua: 'he', fonte: { it: 'Proverbi 18,10-12, testo masoretico secondo il codice di Leningrado', en: 'Proverbs 18:10-12, Masoretic text after the Leningrad Codex' },
          traduzione: { it: 'Torre potente è il nome di YHWH: in essa corre il giusto ed è al sicuro. Le ricchezze del ricco sono la sua città fortificata, come un muro alto nella sua immaginazione. Prima della rovina il cuore dell’uomo si innalza, e prima della gloria viene l’umiltà.', en: 'The name of YHWH is a strong tower: the righteous runs into it and is safe. The rich man’s wealth is his strong city, and like a high wall in his own imagination. Before destruction the heart of man is haughty, and before honour comes humility.' },
        }],
        senso: {
          it: [
            'La base della torre porta il versetto che il Libro di Ermete mette in testa al suo simbolismo della torre: torre potente è il nome del Signore, il giusto vi corre ed è al sicuro. Accanto sta l’altra torre, quella del ricco, alta soltanto nella sua immaginazione, e la sentenza che regge l’arcano: prima della rovina il cuore si innalza. Il Libro di Ermete ricorda che nello Zohar la torre è il Regno, Malkhut, e insieme il grado del Messia, la linea centrale dell’Albero che unisce Malkhut a Keter. מגדל, torre, e עז, potente, valgono entrambi 77.',
          ],
          en: [
            'The base of the tower carries the verse that the Libro di Ermete sets at the head of its symbolism of the tower: the name of the Lord is a strong tower, the righteous runs into it and is safe. Beside it stands the other tower, the rich man’s, high only in his imagination, and the sentence that holds up the arcanum: before ruin the heart is lifted up. The Libro di Ermete recalls that in the Zohar the tower is the Kingdom, Malkhut, and also the degree of the Messiah, the central line of the Tree that joins Malkhut to Keter. מגדל, tower, and עז, strong, are both worth 77.',
          ],
        },
      },
      {
        id: 'ayin',
        titolo: { it: 'La Ayin che cade', en: 'The falling Ayin' },
        senso: {
          it: [
            'Il Libro di Ermete vede nella figura del re che precipita dalla torre il tracciato di una Ayin, e nella lettera l’occhio della saggezza, la conoscenza reale. Qui la Ayin è rovesciata e cade, come le figure delle torri di Marsiglia e di Wirth. La lettera vale settanta, il numero delle nazioni nate dai discendenti di Noè e delle loro lingue, e del sinedrio che sa integrare i diversi punti di vista. È l’unica lettera della carta che non è scritta, soltanto campita di blu e d’oro: l’occhio che cade non ha più parola.',
          ],
          en: [
            'The Libro di Ermete sees in the figure of the king falling from the tower the outline of an Ayin, and in the letter the eye of wisdom, real knowledge. Here the Ayin is upturned and falls, like the figures of the towers of Marseille and of Wirth. The letter is worth seventy, the number of the nations born of Noah’s descendants and of their tongues, and of the Sanhedrin that can weigh different points of view. It is the only letter on the card that is not written, only filled with blue and gold: the falling eye no longer has a word.',
          ],
        },
      },
    ],
  },

  // ───────────────────────── XXI
  {
    slug: 'il-mondo', numero: 'XXI', n: 21, nomeCarta: 'Le Monde',
    titolo: { it: 'Il Mondo', en: 'The World' },
    lettere: 'ש',
    lettera: { it: 'Shin, lettera madre, il fuoco', en: 'Shin, mother letter, fire' },
    motto: { it: 'Non c’è luogo vuoto di Lui: il mondo intero, scritto dentro una mandorla.', en: 'There is no place empty of Him: the whole world, written inside a mandorla.' },
    intro: {
      it: [
        'L’ultimo arcano numerato è scritto con la Shin. Lévi e Wirth gli avevano dato la Tav, l’ultima lettera, e la Shin al Matto. Il Libro di Ermete propone un’altra via: il Mondo è la Shin a quattro braccia, Ha-Ot, il Segno, che la tradizione chiama la lettera del mondo a venire. Così il Mondo e il Bagatto formano una coppia: Alef e Shin sono due delle tre madri del Sefer Yetzirah, l’aria e il fuoco, e insieme scrivono אש, fuoco. L’uomo che apre la serie e il mondo che la chiude sono le due lettere di una sola parola.',
        'La composizione di Marsiglia e di Wirth resta intera, tradotta in segni. La figura nella mandorla, che il Libro di Ermete legge come l’Anima del mondo e la Shekhinah, diventa una Shin a quattro braccia dentro un ovale fatto di testo. I quattro viventi agli angoli diventano i quattro segni fissi dello zodiaco. Gli strumenti posati sul tavolo del Bagatto sono diventati le creature viventi della visione di Ezechiele: ciò che all’inizio era in potenza qui è in atto.',
      ],
      en: [
        'The last numbered arcanum is written with Shin. Lévi and Wirth had given it Tav, the last letter, and Shin to the Fool. The Libro di Ermete proposes another way: the World is the four-armed Shin, Ha-Ot, the Sign, which tradition calls the letter of the world to come. So the World and the Magician form a pair: Alef and Shin are two of the three mothers of the Sefer Yetzirah, air and fire, and together they write אש, fire. The man who opens the series and the world that closes it are the two letters of a single word.',
        'The composition of Marseille and of Wirth remains whole, translated into signs. The figure in the mandorla, which the Libro di Ermete reads as the Soul of the world and the Shekhinah, becomes a four-armed Shin inside an oval made of text. The four living creatures at the corners become the four fixed signs of the zodiac. The tools laid on the Magician’s table have become the living creatures of Ezekiel’s vision: what at the beginning was in potency is here in act.',
      ],
    },
    segni: [
      {
        id: 'mandorla',
        titolo: { it: 'La mandorla', en: 'The mandorla' },
        testi: [{
          originale: 'Et vidi caelum novum et terram novam. Primum enim caelum, et prima terra abiit, et mare iam non est. Et ego Ioannes vidi sanctam civitatem Ierusalem novam descendentem de caelo a Deo, paratam sicut sponsam ornatam viro suo. …',
          lingua: 'la', fonte: { it: 'Apocalisse 21,1-27, Vulgata Clementina (inizio del capitolo, inciso per intero sulla mandorla)', en: 'Revelation 21:1-27, Clementine Vulgate (opening of the chapter, inscribed in full on the mandorla)' },
          traduzione: {
            it: 'E vidi un cielo nuovo e una terra nuova. Il primo cielo infatti e la prima terra erano passati, e il mare non c’era più. Io, Giovanni, vidi la città santa, la nuova Gerusalemme, scendere dal cielo, da Dio, pronta come una sposa adorna per il suo sposo. …',
            en: 'And I saw a new heaven and a new earth. For the first heaven and the first earth had passed away, and the sea was no more. And I, John, saw the holy city, the new Jerusalem, coming down out of heaven from God, prepared as a bride adorned for her husband. …',
          },
        }],
        senso: {
          it: [
            'L’intero capitolo ventuno dell’Apocalisse corre lungo i due anelli dell’ovale, in verde e in oro. È il capitolo della Gerusalemme celeste che scende come una sposa, la dimora di Dio con gli uomini, e il Libro di Ermete la riconosce nel Mondo dei Visconti, dove la città celeste sta dentro un tondo. Il numero del capitolo è il numero della carta, e אהיה, Io sarò, il nome che indica la potenza futura del mondo a venire, vale anch’esso ventuno.',
            'La forma è quella della mandorla che nell’arte cristiana circonda la Vergine in gloria e il Pantocratore: per il Libro di Ermete è l’interiorità nascosta dall’esteriorità, la natura divina celata nella scorza del corpo. In ebraico la mandorla si dice שקד, shaqed, dalla stessa radice di vegliare: in Geremia Dio mostra al profeta un ramo di mandorlo e gli dice che veglia sulla sua parola.',
          ],
          en: [
            'The whole of chapter twenty-one of the Apocalypse runs along the two rings of the oval, in green and in gold. It is the chapter of the heavenly Jerusalem coming down as a bride, the dwelling of God with men, and the Libro di Ermete recognises it in the Visconti World, where the heavenly city stands inside a roundel. The number of the chapter is the number of the card, and אהיה, I will be, the name that speaks of the future potency of the world to come, is also worth twenty-one.',
            'The shape is that of the mandorla which in Christian art surrounds the Virgin in glory and the Pantocrator: for the Libro di Ermete it is the inwardness hidden by the outward, the divine nature concealed in the husk of the body. In Hebrew the almond is called שקד, shaqed, from the same root as to keep watch: in Jeremiah God shows the prophet an almond branch and tells him that He watches over his word.',
          ],
        },
      },
      {
        id: 'shin',
        titolo: { it: 'La Shin a quattro braccia', en: 'The four-armed Shin' },
        testi: [{ originale: 'לית אתר פנוי מניה', lingua: 'arc', fonte: { it: 'Tiqqunei ha-Zohar, tiqqun 57, 91b', en: 'Tiqqunei ha-Zohar, tiqqun 57, 91b' }, traduzione: { it: 'Non c’è luogo vuoto di Lui.', en: 'There is no place empty of Him.' } }],
        senso: {
          it: [
            'Il Libro di Ermete racconta che quando Dio incise la Shin sulle tavole della Legge apparve sopra di essa una Shin a quattro braccia, e che le quattro braccia sono le quattro madri d’Israele. Abulafia la ritrova sui tefillin del capo, che portano una Shin a tre teste e una a quattro: tre per i padri, quattro per le madri, e la seconda indica l’intera esistenza del Nome di quattro lettere. Il Libro di Ermete vi fa corrispondere, nei quattro mondi, gli elementi, i segni fissi, i viventi di Ezechiele e le lettere del Tetragramma.',
            'È scritta con una sola formula aramaica dei Tikkunei Zohar, ripetuta in nero e in rosso: non c’è luogo vuoto di Lui. Al centro del Mondo, al posto della figura, sta l’affermazione che il mondo intero è pieno, la materia attraversata dalla Shekhinah.',
          ],
          en: [
            'The Libro di Ermete tells that when God engraved the Shin on the tablets of the Law, a four-armed Shin appeared above it, and that the four arms are the four mothers of Israel. Abulafia finds it on the head tefillin, which carry a three-headed Shin and a four-headed one: three for the fathers, four for the mothers, and the second points to the whole existence of the four-letter Name. The Libro di Ermete makes correspond to it, in the four worlds, the elements, the fixed signs, Ezekiel’s living creatures and the letters of the Tetragrammaton.',
            'It is written with a single Aramaic formula of the Tikkunei Zohar, repeated in black and in red: there is no place empty of Him. At the centre of the World, in place of the figure, stands the statement that the whole world is full, matter pervaded by the Shekhinah.',
          ],
        },
      },
      {
        id: 'segni',
        titolo: { it: 'I quattro viventi', en: 'The four living creatures' },
        senso: {
          it: [
            'Agli angoli stanno i quattro viventi della visione di Ezechiele e dell’Apocalisse, l’uomo, l’aquila, il bue e il leone, che la tradizione cristiana ha dato agli evangelisti. Sono resi con i quattro segni fissi dello zodiaco: l’Acquario per l’uomo in alto a sinistra, lo Scorpione per l’aquila in alto a destra, il Toro per il bue in basso a sinistra, il Leone in basso a destra, ai posti che occupano nel Mondo di Marsiglia. Wirth chiama l’Acquario l’angelo di san Matteo. Il Libro di Ermete pone i segni fissi nel mondo della Formazione, uno dei quattro livelli in cui si dice la stessa energia. Ognuno porta il suo nome ebraico: דלי, עקרב, שור, אריה.',
          ],
          en: [
            'At the corners stand the four living creatures of the vision of Ezekiel and of the Apocalypse, the man, the eagle, the ox and the lion, which Christian tradition gave to the evangelists. They are rendered with the four fixed signs of the zodiac: Aquarius for the man at top left, Scorpio for the eagle at top right, Taurus for the ox at bottom left, Leo at bottom right, in the places they hold in the Marseille World. Wirth calls Aquarius the angel of Saint Matthew. The Libro di Ermete places the fixed signs in the world of Formation, one of the four levels in which the same energy is spoken. Each carries its Hebrew name: דלי, עקרב, שור, אריה.',
          ],
        },
      },
    ],
  },
];

export const URL_IT = (slug: string) => `/arte/tarocchi-cabalistici/${slug}`;
export const URL_EN = (slug: string) => `/en/arte/tarocchi-cabalistici/${slug}`;
