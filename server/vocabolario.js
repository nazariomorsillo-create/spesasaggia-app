// 1.8 (Nazario, 12/12): il vocabolario della spesa, precaricato. Serve alla lista a voce per capire dove finisce una cosa
// e comincia l'altra quando il telefono non scrive la «e» o la virgola («finocchi pomodori», «alici noci cetrioli»).
// Le cose di più parole («radicchio di campo», «carne macinata», «carta igienica») restano una cosa sola.
// Singolare e plurale scritti tutti e due quando non si somigliano (fungo/funghi, uovo/uova).
// Per aggiungere una parola: scriverla nel gruppo giusto, separata da virgola.

const GRUPPI = {
  frutta: `mela, mele, pera, pere, banana, banane, arancia, arance, arance rosse, arance tarocco, limone, limoni, mandarino, mandarini,
    clementina, clementine, clementine con foglia, kiwi, uva, uva bianca, uva nera, uva da tavola, fragola, fragole, pesca, pesche, pesche noci,
    nettarine, albicocca, albicocche, ciliegia, ciliegie, prugna, prugne, susina, susine, caco, cachi, kaki, melone, meloni, anguria, angurie,
    cocomero, ananas, fico, fichi, fichi d'india, nespola, nespole, pompelmo, pompelmi, avocado, mango, papaya, mirtilli, lamponi, more,
    ribes, melagrana, melograno, cocco, lime, cedro, frutti di bosco, frutta, frutta secca, macedonia`,
  verdura: `patata, patate, patate dolci, patata dolce, patate novelle, cipolla, cipolle, cipolle rosse, cipolle bianche, cipolle dorate,
    cipollotto, cipollotti, scalogno, aglio, porro, porri, insalata, insalata mista, lattuga, lattughino, iceberg, rucola, radicchio,
    radicchi, radicchio di campo, radicchio rosso, radicchio trevigiano, radicchio di chioggia, valeriana, songino, indivia, scarola,
    cicoria, catalogna, puntarelle, spinaci, bietola, bietole, biete, erbette, cavolo, cavoli, cavolo nero, cavolo cappuccio, cavolo viola,
    cavolfiore, cavolfiori, cavolini di bruxelles, broccolo, broccoli, cime di rapa, friarielli, verza, verze, pomodoro, pomodori,
    pomodorini, pomodori ciliegini, pomodori datterini, pomodori ramati, pomodori cuore di bue, pomodori san marzano, pomodori da sugo,
    zucchina, zucchine, zucchine tonde, fiori di zucca, zucca, zucche, melanzana, melanzane, peperone, peperoni, peperoncino, peperoncini,
    carota, carote, finocchio, finocchi, sedano, sedano rapa, fagiolini, piselli, fave, fungo, funghi, funghi champignon, funghi porcini,
    funghi chiodini, carciofo, carciofi, carciofini, asparago, asparagi, cetriolo, cetrioli, ravanello, ravanelli, rapa, rape,
    barbabietola, barbabietole, topinambur, mais, pannocchia, pannocchie, germogli, germogli di soia, zenzero, verdura, verdure, minestrone`,
  erbe: `basilico, prezzemolo, rosmarino, salvia, menta, origano, timo, alloro, erba cipollina, aneto, maggiorana, coriandolo`,
  pane: `pane, pane integrale, pane in cassetta, pan carre, pane per tramezzini, panino, panini, focaccia, focacce, pizza, pizze, pizza margherita,
    grissini, crackers, cracker, fette biscottate, piadina, piadine, tramezzini, pangrattato, taralli, friselle, crostini, brioche, cornetti, croissant`,
  latticini: `latte, latte intero, latte parzialmente scremato, latte scremato, latte uht, latte fresco, latte senza lattosio, panna,
    panna da cucina, panna da montare, kefir, yogurt, yogurt greco, burro, mozzarella, mozzarelle, mozzarella di bufala, fior di latte,
    burrata, stracciatella, formaggio, formaggi, formaggio grattugiato, formaggio spalmabile, parmigiano, parmigiano reggiano, grana,
    grana padano, pecorino, pecorino romano, ricotta, stracchino, squacquerone, crescenza, robiola, gorgonzola, scamorza, provola,
    provolone, fontina, asiago, emmental, edamer, mascarpone, feta, philadelphia, sottilette, uovo, uova`,
  salumi: `prosciutto, prosciutto cotto, prosciutto crudo, salame, salami, mortadella, bresaola, speck, wurstel, pancetta, pancetta a cubetti,
    coppa, lardo, porchetta, affettati, salumi`,
  carne: `carne, carne macinata, macinato, carne trita, pollo, petto di pollo, cosce di pollo, fusi di pollo, ali di pollo, sovracosce,
    tacchino, fesa di tacchino, manzo, maiale, vitello, salsiccia, salsicce, hamburger, bistecca, bistecche, fettine, arrosto, spezzatino,
    costine, braciole, cotoletta, cotolette, polpette, agnello, coniglio, lonza, filetto, scaloppine`,
  pesce: `pesce, salmone, salmone affumicato, merluzzo, tonno fresco, gamberi, gamberetti, mazzancolle, cozze, vongole, calamari, seppie,
    polpo, totani, orata, orate, branzino, branzini, spigola, alici, acciughe, sardine, sgombro, baccala, pesce spada, surimi, filetti di merluzzo`,
  dispensa: `pasta, spaghetti, penne, fusilli, rigatoni, farfalle, tagliatelle, lasagne, gnocchi, maccheroni, orecchiette, linguine, pasta all'uovo,
    pasta fresca, ravioli, tortellini, riso, riso basmati, riso integrale, farina, farina 00, zucchero, sale, sale grosso, caffe, caffe macinato,
    caffe in capsule, capsule, biscotti, cereali, legumi, fagioli, ceci, lenticchie, tonno, tonno in scatola, scatolette di tonno, pelati,
    polpa di pomodoro, passata, passata di pomodoro, concentrato di pomodoro, sugo, sughi, pesto, marmellata, confettura, nutella,
    crema di nocciole, miele, cioccolato, cioccolata, muesli, orzo, farro, quinoa, avena, fiocchi d'avena, cous cous, semola, polenta,
    olio, olio di oliva, olio extravergine, olio di semi, aceto, aceto balsamico, dado, brodo, maionese, ketchup, senape, olive, capperi,
    noci, noce, mandorle, nocciole, pistacchi, arachidi, anacardi, pinoli, uvetta, datteri, castagne, lievito, cacao, te, tisane,
    camomilla, spezie, pepe, curry, paprika, cannella, vaniglia, budino, crostata, merendine, snack, patatine, popcorn, caramelle,
    gomme da masticare, cracker integrali, gallette, grissini integrali`,
  surgelati: `surgelati, gelato, gelati, bastoncini di pesce, sofficini, piselli surgelati, spinaci surgelati, minestrone surgelato,
    pizza surgelata, patatine surgelate, verdure surgelate, ghiaccio`,
  bevande: `acqua, acqua frizzante, acqua naturale, acqua minerale, vino, vino rosso, vino bianco, prosecco, spumante, birra, birre, succo,
    succhi, succo di frutta, spremuta, aranciata, coca cola, cola, te freddo, bibite, gassosa, chinotto, acqua tonica, latte di soia,
    latte di mandorla, latte di avena, bevanda vegetale, energy drink`,
  casa: `detersivo, detersivo piatti, detersivo per piatti, detersivo lavatrice, detersivo pavimenti, sapone, sapone per le mani, shampoo,
    balsamo, bagnoschiuma, docciaschiuma, dentifricio, spazzolino, spazzolini, collutorio, carta igienica, scottex, carta da cucina,
    carta forno, tovaglioli, fazzoletti, ammorbidente, candeggina, sgrassatore, anticalcare, ammoniaca, alcol, spugne, spugnette,
    sacchetti, sacchi immondizia, sacchetti spazzatura, pannolini, salviette, assorbenti, rasoi, lamette, deodorante, pastiglie lavastoviglie,
    brillantante, sale per lavastoviglie, pellicola, alluminio, cotton fioc, dischetti struccanti, crema mani, crema viso, lettiera,
    crocchette, cibo per gatti, cibo per cani, pile, lampadine`,
};

export const togli = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/['’]/g, ' ').replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
// la parte che non cambia tra singolare e plurale: «pomodor», «finocch», «pesc» (pesce) e «pesch» (pesche) restano diverse
export const tronco = (w) => (w.length > 3 ? w.replace(/[aeiou]+$/, '') : w);
const PAROLE_VUOTE = new Set(['di', 'del', 'della', 'dello', 'dei', 'degli', 'delle', 'al', 'alla', 'allo', 'ai', 'alle', 'con', 'per', 'da', 'in', 'a', 'le', 'la', 'il', 'lo', 'i', 'gli']);

export const VOCABOLARIO = [...new Set(Object.values(GRUPPI).flatMap((g) => g.split(',').map(togli).filter(Boolean)))];

// tutte le cose, come elenchi di tronchi, raggruppate per la prima parola (le più lunghe prima)
function indice(frasi) {
  const m = new Map();
  for (const f of frasi) {
    const t = togli(f).split(' ').filter(Boolean).map(tronco); if (!t.length) continue;
    if (!m.has(t[0])) m.set(t[0], []);
    const l = m.get(t[0]); if (!l.some((x) => x.join(' ') === t.join(' '))) l.push(t);
  }
  for (const l of m.values()) l.sort((a, b) => b.length - a.length);
  return m;
}
const BASE = indice(VOCABOLARIO);

// quante parole, a partire da i, formano una cosa del vocabolario (0 = nessuna). «di», «al»… dentro il nome contano
export function cosaQui(parole, i, extra = null) {
  const t = parole.map((w) => tronco(togli(w)));
  let meglio = 0;
  for (const m of extra ? [BASE, extra] : [BASE]) {
    for (const f of m.get(t[i]) || []) {
      if (f.length <= meglio || i + f.length > t.length) continue;
      if (f.every((x, k) => x === t[i + k])) meglio = f.length;
    }
  }
  // non comincia con una parola vuota
  return PAROLE_VUOTE.has(togli(parole[i])) ? 0 : meglio;
}
export const indiceDi = indice;

// il gruppo di una cosa (per il reparto e l'unità di una voce nuova): «finocchi» → verdura
const REPARTO_GRUPPO = { frutta: ['ortofrutta', 'kg'], verdura: ['ortofrutta', 'kg'], erbe: ['ortofrutta', 'pz'], pane: ['pane', 'kg'], latticini: ['fresco', 'kg'],
  salumi: ['fresco', 'kg'], carne: ['fresco', 'kg'], pesce: ['fresco', 'kg'], dispensa: ['dispensa', 'kg'], surgelati: ['surgelati', 'kg'], bevande: ['bevande', 'l'], casa: ['casa', 'pz'] };
const PER_GRUPPO = Object.entries(GRUPPI).map(([g, testo]) => [g, indice(testo.split(','))]);
export function repartoDi(nome) {
  const p = togli(nome).split(' ').filter(Boolean); if (!p.length) return null;
  let meglio = null;
  for (const [g, m] of PER_GRUPPO) {
    const t = p.map(tronco);
    for (const f of m.get(t[0]) || []) if ((!meglio || f.length > meglio.n) && f.every((x, k) => x === t[k])) meglio = { g, n: f.length };
  }
  return meglio ? { reparto: REPARTO_GRUPPO[meglio.g][0], unita: REPARTO_GRUPPO[meglio.g][1] } : null;
}
