// Alle Ausflüge auf der Karte. Ein Eintrag pro Reel/Screenshot.
// Felder:
//   name, ort            Text (name muss eindeutig sein)
//   lat, lng             Koordinaten des Ziels (Dezimalgrad)
//   parkplatz            optional [lat, lng], wo man mit dem Auto hinfährt, wenn nicht direkt beim Ziel
//   halt                 optional, ÖV-Haltestelle wie im SBB-Fahrplan (sonst wird die nächste gesucht)
//   kategorie            wandern | see | wasserfall | aussicht | kultur | indoor
//   stunden              Dauer vor Ort in Stunden (ohne Anreise)
//   schwierigkeit        T1 | T2 | T3 | T4 | T5 | T6 | null (keine Wanderung)
//   saison               Liste aus: fruehling, sommer, herbst, winter
//   regen                true = geht auch bei schlechtem Wetter
//   beschreibung         1–2 Sätze
//   link                 Link zum Reel (optional)
//   beispiel             true = Beispiel-Eintrag, wird durch echte Reels ersetzt
//
// Koordinaten: swisstopo-Namenssuche bzw. OpenStreetMap.
// Nach dem Eintragen: node tools/anreise.mjs  (holt die echten Anreisezeiten)

const ALLE = ["fruehling", "sommer", "herbst", "winter"];
const DREI = ["fruehling", "sommer", "herbst"];
const BERG = ["sommer", "herbst"];

window.AKTIVITAETEN = [
  // ---------- Berner Oberland ----------
  {
    name: "Mürren", ort: "Lauterbrunnen BE", lat: 46.5596, lng: 7.8917,
    parkplatz: [46.5554, 7.9020], halt: "Mürren",
    kategorie: "aussicht", stunden: 4, schwierigkeit: "T1",
    saison: ALLE, regen: false,
    beschreibung: "Autofreies Bergdorf über dem Lauterbrunnental mit Blick auf Eiger, Mönch und Jungfrau. Mit der Seilbahn ab Stechelberg oder über Grütschalp."
  },
  {
    name: "Gimmelwald bis Stechelberg mit Tanzbödeli", ort: "Lauterbrunnen BE", lat: 46.5469, lng: 7.8940,
    parkplatz: [46.5554, 7.9020], halt: "Gimmelwald",
    kategorie: "wandern", stunden: 5.5, schwierigkeit: "T2",
    saison: BERG, regen: false,
    beschreibung: "Von Gimmelwald ins hintere Lauterbrunnental zum Aussichtspunkt Tanzbödeli und hinunter nach Stechelberg. Auto in Stechelberg lassen, mit der Seilbahn hoch."
  },
  {
    name: "Kleine Scheidegg", ort: "Lauterbrunnen BE", lat: 46.5852, lng: 7.9613,
    parkplatz: [46.5990, 7.9076], halt: "Kleine Scheidegg",
    kategorie: "aussicht", stunden: 4, schwierigkeit: "T1",
    saison: ALLE, regen: false,
    beschreibung: "Pass direkt unter der Eigernordwand, mit der Bahn ab Lauterbrunnen oder Grindelwald. Viele Wanderwege, z. B. hinunter nach Wengen."
  },
  {
    name: "Eigergletscher", ort: "Grindelwald BE", lat: 46.5751, lng: 7.9729,
    parkplatz: [46.6247, 8.0185], halt: "Eigergletscher",
    kategorie: "aussicht", stunden: 3, schwierigkeit: "T1",
    saison: ALLE, regen: false,
    beschreibung: "Mit dem Eiger Express ab Grindelwald Terminal zur Station Eigergletscher, direkt am Fuss von Eiger und Gletscher. Von hier führt der Eiger Trail unter der Nordwand nach Alpiglen (T2, ca. 2,5 h)."
  },
  {
    name: "Bachalpsee", ort: "Grindelwald BE", lat: 46.6696, lng: 8.0210,
    parkplatz: [46.6243, 8.0367], halt: "Grindelwald",
    kategorie: "see", stunden: 3.5, schwierigkeit: "T1",
    saison: BERG, regen: false,
    beschreibung: "Mit der Gondel auf First, dann knapp eine Stunde zum Bergsee, in dem sich Schreckhorn und Wetterhorn spiegeln."
  },
  {
    name: "Gletscherschlucht Rosenlaui", ort: "Schattenhalb BE", lat: 46.6770, lng: 8.1584,
    halt: "Rosenlaui, Gletscherschlucht",
    kategorie: "wasserfall", stunden: 1.5, schwierigkeit: "T1",
    saison: BERG, regen: false,
    beschreibung: "Enge Schlucht mit tosendem Gletscherwasser, auf Stegen und durch Tunnels begehbar. Im Winter geschlossen."
  },
  {
    name: "Oeschinensee", ort: "Kandersteg BE", lat: 46.4985, lng: 7.7268,
    parkplatz: [46.4976, 7.6757], halt: "Kandersteg",
    kategorie: "see", stunden: 4, schwierigkeit: "T2",
    saison: BERG, regen: false,
    beschreibung: "Mit der Gondel hoch, zum türkisblauen See laufen, Panoramaweg oberhalb für die beste Sicht."
  },
  {
    name: "Blausee", ort: "Kandergrund BE", lat: 46.5324, lng: 7.6649,
    halt: "Blausee-Mitholz",
    kategorie: "see", stunden: 1.5, schwierigkeit: "T1",
    saison: ALLE, regen: false,
    beschreibung: "Kleiner, tiefblauer Waldsee im Kandertal. Eintritt kostet, kurzer Rundweg."
  },
  {
    name: "Gelmerbahn", ort: "Guttannen BE", lat: 46.6137, lng: 8.3099,
    kategorie: "aussicht", stunden: 3, schwierigkeit: "T2",
    saison: BERG, regen: false,
    beschreibung: "Steile Standseilbahn ab Handegg zum Gelmersee, oben Rundweg um den Stausee. Nur im Sommer, Tickets vorher reservieren."
  },

  // ---------- Zentralschweiz ----------
  {
    name: "Lungerersee", ort: "Lungern OW", lat: 46.7982, lng: 8.1594,
    halt: "Lungern",
    kategorie: "see", stunden: 2.5, schwierigkeit: "T1",
    saison: DREI, regen: false,
    beschreibung: "Türkiser Stausee am Brünig, Spazierweg am Ufer und Badeplätze im Sommer."
  },
  {
    name: "Stoos-Gratwanderung", ort: "Morschach SZ", lat: 46.9683, lng: 8.6374,
    parkplatz: [46.9913, 8.6734], halt: "Stoos",
    kategorie: "wandern", stunden: 5, schwierigkeit: "T3",
    saison: BERG, regen: false,
    beschreibung: "Mit der Sesselbahn auf den Klingenstock und über den Grat zum Fronalpstock, mit Blick auf den Vierwaldstättersee. Zum Stoos mit der steilsten Standseilbahn der Welt."
  },
  {
    name: "Rigi", ort: "Arth SZ / Vitznau LU", lat: 47.0558, lng: 8.4841,
    parkplatz: [47.0193, 8.4901], halt: "Rigi Kulm",
    kategorie: "aussicht", stunden: 4, schwierigkeit: "T1",
    saison: ALLE, regen: false,
    beschreibung: "Mit der Zahnradbahn ab Vitznau oder Arth-Goldau auf die Rigi, oben Panoramawege zwischen Kulm und Kaltbad."
  },
  {
    name: "Surenenpass", ort: "Engelberg OW – Attinghausen UR", lat: 46.8365, lng: 8.5457,
    parkplatz: [46.8189, 8.4289], halt: "Engelberg",
    kategorie: "wandern", stunden: 8, schwierigkeit: "T3",
    saison: BERG, regen: false,
    beschreibung: "Lange Passwanderung von Engelberg über den Surenenpass nach Attinghausen. Mit Seilbahnen abkürzbar, Rückreise mit dem ÖV planen."
  },

  // ---------- Glarus und Klausenpass ----------
  {
    name: "Seerenbachfälle", ort: "Amden SG", lat: 47.1387, lng: 9.1655,
    parkplatz: [47.1366, 9.1579], halt: "Weesen",
    kategorie: "wasserfall", stunden: 2.5, schwierigkeit: "T1",
    saison: DREI, regen: false,
    beschreibung: "Dreistufiger Wasserfall am Walensee bei Betlis. Ab Weesen zu Fuss am See entlang oder mit dem Schiff."
  },
  {
    name: "Linthschlucht", ort: "Linthal GL", lat: 46.8727, lng: 8.9826,
    parkplatz: [46.8794, 8.9817],
    kategorie: "wasserfall", stunden: 1.5, schwierigkeit: "T1",
    saison: DREI, regen: false,
    beschreibung: "Wilde Schlucht der Linth beim Tierfehd, mit Hängebrücke. Gut mit dem Schreyenbachfall kombinierbar."
  },
  {
    name: "Schreyenbachfall", ort: "Linthal GL", lat: 46.8865, lng: 8.9814,
    parkplatz: [46.8794, 8.9817],
    kategorie: "wasserfall", stunden: 1.5, schwierigkeit: "T1",
    saison: DREI, regen: false,
    beschreibung: "Hoher Wasserfall im hintersten Linthal, kurzer Weg ab Tierfehd. Gut mit der Linthschlucht kombinierbar."
  },
  {
    name: "Klausenpass: Berglistüber bis Stäubifall", ort: "Linthal GL – Unterschächen UR", lat: 46.8682, lng: 8.8555,
    halt: "Linthal",
    kategorie: "wasserfall", stunden: 6, schwierigkeit: "T2",
    saison: BERG, regen: false,
    beschreibung: "Tour über den Klausenpass: Berglistüber-Wasserfall auf der Glarner Seite, vom Pass rund 1 h zum Griesslisee (Griessseeli, Bergwanderweg) und Stäubifall bei Äsch auf der Urner Seite. Passstrasse nur etwa Juni bis Oktober offen."
  },

  // ---------- Ostschweiz ----------
  {
    name: "Saxer Lücke", ort: "Brülisau AI", lat: 47.2473, lng: 9.4248,
    parkplatz: [47.2958, 9.4527], halt: "Brülisau (Kastenbahn)",
    kategorie: "wandern", stunden: 6, schwierigkeit: "T2",
    saison: BERG, regen: false,
    beschreibung: "Bekannter Pass im Alpstein mit den schräg gestellten Kreuzbergen. Gut kombinierbar mit Sämtisersee und Fälensee."
  },
  {
    name: "Fälensee", ort: "Brülisau AI", lat: 47.2505, lng: 9.4150,
    parkplatz: [47.2958, 9.4527], halt: "Brülisau (Kastenbahn)",
    kategorie: "see", stunden: 5.5, schwierigkeit: "T2",
    saison: BERG, regen: false,
    beschreibung: "Langgezogener Bergsee zwischen steilen Felswänden im Alpstein, Einkehr im Berggasthaus Bollenwees."
  },
  {
    name: "Hoher Kasten", ort: "Brülisau AI", lat: 47.2836, lng: 9.4853,
    parkplatz: [47.2958, 9.4527], halt: "Brülisau (Kastenbahn)",
    kategorie: "aussicht", stunden: 3, schwierigkeit: "T2",
    saison: ALLE, regen: false,
    beschreibung: "Aussichtsberg über dem Rheintal mit Drehrestaurant. Mit der Seilbahn ab Brülisau oder zu Fuss hoch (ca. 2,5 h)."
  },

  // ---------- Graubünden ----------
  {
    name: "Landwasserviadukt", ort: "Filisur GR", lat: 46.6809, lng: 9.6760,
    parkplatz: [46.6730, 9.6865], halt: "Filisur",
    kategorie: "aussicht", stunden: 2, schwierigkeit: "T1",
    saison: ALLE, regen: false,
    beschreibung: "Das berühmte Viadukt der Albulabahn, das direkt in den Tunnel führt. Kurzer Weg ab Filisur zu den Aussichtspunkten."
  },
  {
    name: "Il Spir", ort: "Flims GR", lat: 46.8126, lng: 9.3198,
    parkplatz: [46.8260, 9.2900],
    kategorie: "aussicht", stunden: 2.5, schwierigkeit: "T1",
    saison: DREI, regen: false,
    beschreibung: "Aussichtsplattform bei Conn hoch über der Rheinschlucht Ruinaulta. Schöner Weg ab Flims Waldhaus, gut mit dem Caumasee kombinierbar."
  },
  {
    name: "Muzeum Susch", ort: "Susch GR", lat: 46.7505, lng: 10.0814,
    halt: "Susch",
    kategorie: "indoor", stunden: 2.5, schwierigkeit: null,
    saison: ALLE, regen: true,
    beschreibung: "Kunstmuseum in einer alten Brauerei, teils in den Fels gebaut. Öffnungstage vorher prüfen."
  },

  // ---------- Wallis, Tessin, Jura, Zürich ----------
  {
    name: "Aletschgletscher", ort: "Riederalp VS", lat: 46.4060, lng: 8.0290,
    parkplatz: [46.3557, 8.0453], halt: "Riederalp Mitte",
    kategorie: "aussicht", stunden: 5, schwierigkeit: "T2",
    saison: BERG, regen: false,
    beschreibung: "Höhenweg von der Moosfluh mit Blick auf den längsten Gletscher der Alpen. Eher fürs Wochenende."
  },
  {
    name: "Parco Scherrer", ort: "Morcote TI", lat: 45.9239, lng: 8.9109,
    halt: "Morcote",
    kategorie: "kultur", stunden: 2, schwierigkeit: null,
    saison: DREI, regen: false,
    beschreibung: "Terrassengarten am Luganersee mit Tempeln, Palmen und Bauten aus aller Welt. Im Winter geschlossen."
  },
  {
    name: "Gorges de l'Areuse", ort: "Boudry NE", lat: 46.9502, lng: 6.7483,
    halt: "Champ-du-Moulin",
    kategorie: "wandern", stunden: 3.5, schwierigkeit: "T2",
    saison: DREI, regen: false,
    beschreibung: "Mystische, moosgrüne Schlucht im Jura mit Stegen und Brücken über die Areuse, z. B. von Noiraigue nach Champ-du-Moulin."
  },
  {
    name: "Villa Patumbah", ort: "Zürich", lat: 47.3569, lng: 8.5597,
    kategorie: "kultur", stunden: 1.5, schwierigkeit: null,
    saison: ALLE, regen: true,
    beschreibung: "Prunkvolle Villa mit Park im Seefeld, heute Heimatschutzzentrum mit Ausstellung. Öffnungszeiten vorher prüfen."
  },

  // ---------- Bekannte Städte und Orte ----------
  {
    name: "Zürich Altstadt", ort: "Zürich", lat: 47.3700, lng: 8.5440,
    halt: "Zürich HB",
    kategorie: "kultur", stunden: 3, schwierigkeit: null,
    saison: ALLE, regen: true,
    beschreibung: "Niederdorf, Grossmünster, Fraumünster und Lindenhof, danach am Limmatquai oder am See entlang."
  },
  {
    name: "Luzern Altstadt", ort: "Luzern", lat: 47.0516, lng: 8.3075,
    halt: "Luzern",
    kategorie: "kultur", stunden: 3.5, schwierigkeit: null,
    saison: ALLE, regen: true,
    beschreibung: "Kapellbrücke mit Wasserturm, bemalte Altstadthäuser, Museggmauer mit Türmen und das Löwendenkmal."
  },
  {
    name: "Bern Altstadt", ort: "Bern", lat: 46.9479, lng: 7.4478,
    halt: "Bern",
    kategorie: "kultur", stunden: 4, schwierigkeit: null,
    saison: ALLE, regen: true,
    beschreibung: "UNESCO-Altstadt mit kilometerlangen Lauben, Zytglogge, Münster und Bärenpark. Bei Regen trocken unter den Lauben."
  },
  {
    name: "Basel Altstadt", ort: "Basel", lat: 47.5563, lng: 7.5925,
    halt: "Basel SBB",
    kategorie: "kultur", stunden: 4, schwierigkeit: null,
    saison: ALLE, regen: true,
    beschreibung: "Münster mit Aussicht über den Rhein, rotes Rathaus, Fähren über den Rhein und viele Museen."
  },
  {
    name: "Stiftsbezirk St. Gallen", ort: "St. Gallen", lat: 47.4228, lng: 9.3764,
    halt: "St. Gallen",
    kategorie: "kultur", stunden: 3, schwierigkeit: null,
    saison: ALLE, regen: true,
    beschreibung: "UNESCO-Welterbe mit Kathedrale und barocker Stiftsbibliothek, dazu die Altstadt mit Erkern."
  },
  {
    name: "Schaffhausen und Munot", ort: "Schaffhausen", lat: 47.6969, lng: 8.6402,
    halt: "Schaffhausen",
    kategorie: "kultur", stunden: 3, schwierigkeit: null,
    saison: ALLE, regen: true,
    beschreibung: "Altstadt mit bemalten Erkerhäusern und die runde Festung Munot über dem Rhein. Gut mit dem Rheinfall kombinierbar."
  },
  {
    name: "Stein am Rhein", ort: "Stein am Rhein SH", lat: 47.6596, lng: 8.8591,
    halt: "Stein am Rhein",
    kategorie: "kultur", stunden: 2.5, schwierigkeit: null,
    saison: ALLE, regen: true,
    beschreibung: "Kleines Städtchen mit komplett bemalten Fassaden am Rathausplatz, oben die Burg Hohenklingen."
  },
  {
    name: "Rapperswil", ort: "Rapperswil-Jona SG", lat: 47.2269, lng: 8.8157,
    halt: "Rapperswil",
    kategorie: "kultur", stunden: 2.5, schwierigkeit: null,
    saison: ALLE, regen: true,
    beschreibung: "Rosenstadt am Zürichsee mit Schloss, Altstadt und dem langen Holzsteg nach Hurden."
  },
  {
    name: "Zug Altstadt", ort: "Zug", lat: 47.1661, lng: 8.5151,
    halt: "Zug",
    kategorie: "kultur", stunden: 2.5, schwierigkeit: null,
    saison: ALLE, regen: true,
    beschreibung: "Kleine Altstadt mit Zytturm direkt am Zugersee, bekannt für den Sonnenuntergang an der Seepromenade."
  },
  {
    name: "Kloster Einsiedeln", ort: "Einsiedeln SZ", lat: 47.1268, lng: 8.7523,
    halt: "Einsiedeln",
    kategorie: "kultur", stunden: 2.5, schwierigkeit: null,
    saison: ALLE, regen: true,
    beschreibung: "Barocke Klosteranlage mit Schwarzer Madonna, einer der wichtigsten Wallfahrtsorte der Schweiz."
  },
  {
    name: "Appenzell Dorf", ort: "Appenzell AI", lat: 47.3315, lng: 9.4076,
    halt: "Appenzell",
    kategorie: "kultur", stunden: 2.5, schwierigkeit: null,
    saison: ALLE, regen: true,
    beschreibung: "Farbig bemalte Häuser rund um den Landsgemeindeplatz. Gut kombinierbar mit Ebenalp oder Hoher Kasten."
  },
  {
    name: "Solothurn Altstadt", ort: "Solothurn", lat: 47.2082, lng: 7.5394,
    halt: "Solothurn",
    kategorie: "kultur", stunden: 3, schwierigkeit: null,
    saison: ALLE, regen: true,
    beschreibung: "Barockstadt mit der St.-Ursen-Kathedrale, Brunnen und der Aare-Promenade. Alles dreht sich um die Zahl 11."
  },
  {
    name: "Thun und Schloss Thun", ort: "Thun BE", lat: 46.7599, lng: 7.6297,
    halt: "Thun",
    kategorie: "kultur", stunden: 3, schwierigkeit: null,
    saison: ALLE, regen: true,
    beschreibung: "Altstadt mit Hochtrottoirs an der Aare und das Schloss mit Museum und Aussicht auf Thunersee und Alpen."
  },
  {
    name: "Murten", ort: "Murten FR", lat: 46.9279, lng: 7.1178,
    halt: "Murten/Morat",
    kategorie: "kultur", stunden: 3, schwierigkeit: null,
    saison: ALLE, regen: false,
    beschreibung: "Mittelalterliches Städtchen mit begehbarer Ringmauer und Blick auf den Murtensee."
  },
  {
    name: "Freiburg Altstadt", ort: "Fribourg", lat: 46.8063, lng: 7.1631,
    halt: "Fribourg/Freiburg",
    kategorie: "kultur", stunden: 3, schwierigkeit: null,
    saison: ALLE, regen: true,
    beschreibung: "Zweisprachige Stadt mit Kathedrale St. Nikolaus, Altstadt an der Saane und einer der letzten Wasserballast-Standseilbahnen."
  },
  {
    name: "Gruyères", ort: "Gruyères FR", lat: 46.5845, lng: 7.0827,
    halt: "Gruyères",
    kategorie: "kultur", stunden: 3, schwierigkeit: null,
    saison: ALLE, regen: true,
    beschreibung: "Autofreies Städtchen auf einem Hügel mit Schloss, dazu Schaukäserei und HR-Giger-Museum."
  },
  {
    name: "Lausanne Altstadt", ort: "Lausanne", lat: 46.5228, lng: 6.6355,
    halt: "Lausanne",
    kategorie: "kultur", stunden: 4, schwierigkeit: null,
    saison: ALLE, regen: true,
    beschreibung: "Steile Altstadt mit gotischer Kathedrale und Aussicht über den Genfersee, unten das Seeufer von Ouchy."
  },
  {
    name: "Schloss Chillon", ort: "Veytaux VD", lat: 46.4142, lng: 6.9275,
    halt: "Veytaux-Chillon",
    kategorie: "kultur", stunden: 2.5, schwierigkeit: null,
    saison: ALLE, regen: true,
    beschreibung: "Wasserschloss auf einem Felsen im Genfersee bei Montreux, innen fast komplett begehbar."
  },
  {
    name: "Chur Altstadt", ort: "Chur GR", lat: 46.8481, lng: 9.5328,
    halt: "Chur",
    kategorie: "kultur", stunden: 2.5, schwierigkeit: null,
    saison: ALLE, regen: true,
    beschreibung: "Älteste Stadt der Schweiz mit verwinkelter Altstadt, Kathedrale und Brambrüesch-Bahn direkt ab der Stadt."
  },
  {
    name: "Zermatt", ort: "Zermatt VS", lat: 46.0246, lng: 7.7481,
    parkplatz: [46.0682, 7.7773], halt: "Zermatt",
    kategorie: "aussicht", stunden: 6, schwierigkeit: "T1",
    saison: ALLE, regen: false,
    beschreibung: "Autofreies Bergdorf unter dem Matterhorn. Auto in Täsch lassen, mit dem Zug hoch. Eher fürs Wochenende."
  },
  {
    name: "Bellinzona Burgen", ort: "Bellinzona TI", lat: 46.1929, lng: 9.0217,
    halt: "Bellinzona",
    kategorie: "kultur", stunden: 3, schwierigkeit: null,
    saison: ALLE, regen: false,
    beschreibung: "Drei mittelalterliche Burgen (UNESCO-Welterbe), Castelgrande direkt mit Lift ab der Altstadt."
  },
  {
    name: "Lugano", ort: "Lugano TI", lat: 46.0036, lng: 8.9516,
    halt: "Lugano",
    kategorie: "kultur", stunden: 4, schwierigkeit: null,
    saison: ALLE, regen: false,
    beschreibung: "Piazza della Riforma, Seepromenade und Parco Ciani, mit der Bahn auf den Monte Brè oder San Salvatore."
  },
  {
    name: "Locarno und Ascona", ort: "Locarno TI", lat: 46.1692, lng: 8.7950,
    halt: "Locarno",
    kategorie: "kultur", stunden: 4, schwierigkeit: null,
    saison: ALLE, regen: false,
    beschreibung: "Piazza Grande und Madonna del Sasso über der Stadt, danach an die Seepromenade von Ascona."
  }
];
