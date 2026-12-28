// « Chacun son poste » : les listes, en codes. AUCUN MOT ICI (les mots sont dans mots-fr.js).
// D'après LISTES-VERIFIEES.txt (Tarkin, relu par Gregor, d88ac8d5) et les lieux de TEXTES-JYN.txt. « NC » = pas proposé.
// RÈGLE, dès la première mise en ligne : un numéro ne change jamais de sens et n'est jamais réutilisé ; on ajoute à la fin. Les anciens liens en dépendent.
(function (racine) {
  var O = 1, E = 2, R = 4, T = 7; // OUEST, EST, REBELLES, tous
  var POSITION = 'hq avancee batiment drapeau village pont route rdv tenir objectif case', TOUS = POSITION + ' danger artillerie obstacle', CIBLE = 'drapeau village pont route objectif danger case', RECUL = 'hq avancee batiment village route rdv tenir case';
  var D = {
    VERSION: [0, 1, 277], COL: 8, LIG: 6, DRAPEAUX: 7, ETAPES: 5, SECOURS: 4, ORDRES_MAX: 2, TITRE_MAX: 24, NOM_MAX: 12, JOUEURS_MAX: 4, VIA_MAX: 7, BASES_MAX: 15, ZONES_MAX: 15,
    MODES: [1, 2, 3], ESCARMOUCHE: 1, // 1 Escarmouche, 2 Lignes de front, 3 Défendre
    CAMPS: [1, 2, 3], REBELLES: 3, // 1 OUEST, 2 EST, 3 REBELLES
    campsDuMode: function (m) { return m === 1 ? [1, 2, 3] : m === 3 ? [1] : [1, 2]; }, // Défendre à plusieurs en ligne : OUEST seulement
    ROLES: [1, 2, 3, 4, 5],
    // n° : [camps, famille, icône du site, modèle sur le terrain (vide = pion rond avec le nom)]
    UNITES: {
      1: [T, 'inf', 'fusiliers', 'ami-debout'], 2: [T, 'inf', 'mitrailleuse-equipe', 'equipe-mitrailleuse'], 3: [T, 'inf', 'antichar', 'ami-antichar'], 4: [T, 'inf', 'reco', 'drone-observation'],
      5: [T, 'inf', 'genie', ''], 6: [T, 'inf', 'manpads', 'equipe-manpads'], 7: [T, 'inf', 'mortiers', 'equipe-mortier'], 8: [T, 'inf', 'snipers', 'ami-couche'], 9: [T, 'inf', 'atgm', 'equipe-atgm'], 10: [T, 'inf', 'appui', ''],
      11: [T, 'sou', 'camion', 'camion'], 12: [T, 'sou', 'camion-munitions', ''], 13: [T, 'sou', 'pelleteuse', 'pelleteuse'], 14: [T, 'sou', 'ambulance', ''],
      15: [O | E, 'inf', 'speciales', ''], 16: [O | E, 'veh', 'utilitaire', 'vehicule-leger'], 17: [O | E, 'veh', 'mrap-ouest', ''],
      18: [O, 'veh', 'm1130', ''], 19: [O, 'veh', 'm2a3', 'blinde-m2a3'], 20: [O, 'veh', '2a7v', 'char'], 21: [O, 'app', 'flakpanzer', 'antiaerien'], 22: [O, 'app', 'm119', 'canon-m119'], 23: [O, 'air', 'apache', 'helico'], 24: [O, 'air', 'uh-60', ''],
      25: [O | E, 'sou', 'char-pont', ''], 26: [E, 'veh', 'btr80', ''], 27: [E, 'veh', 'bmp', ''], 28: [E, 'veh', 't90', 'char'], 29: [E, 'app', 'kub', ''], 30: [E, 'app', 'grad', ''], 31: [E, 'app', 'tos-1a', 'tos1a'], 32: [E, 'air', 'hind', ''], 33: [E, 'air', 'ka-52', ''],
      34: [R, 'veh', 'technical', ''], 35: [R, 'veh', '4x4', ''], 36: [R, 'veh', 't72', 'char'], 37: [R, 'app', 'katyusha', ''], 38: [R, 'app', 'scud', ''], 39: [R, 'app', 'drone-terrestre', '']
    },
    // n° : [famille, icône, lieux acceptés, demande « quoi » ?]
    ACTIONS: {
      1: ['att', 'drapeau-v2', 'drapeau village objectif'], 2: ['def', 'securiser', 'drapeau village pont tenir objectif case'], 3: ['def', 'maison', 'village'], 4: ['def', 'tenir-tranchee', POSITION], 5: ['def', 'observateur', TOUS],
      6: ['con', 'genie', 'case', 'construire'], 7: ['con', 'pelleteuse', 'case', 'creuser'], 8: ['att', 'par-bonds', POSITION], 9: ['bou', 'points-de-passage', POSITION], 10: ['bou', 'contourner', POSITION], 11: ['att', 'fumigene', POSITION],
      12: ['att', 'appui-feu', POSITION + ' danger'], 13: ['bou', 'repli-tactique', RECUL], 14: ['con', 'camion-qui-suit', POSITION + ' joueur'], 15: ['bou', 'drone-reco', TOUS], 16: ['def', 'couverts', POSITION + ' danger'], 17: ['def', 'tendre-embuscade', POSITION + ' danger'],
      18: ['att', 'mortiers', CIBLE + ' artillerie'], 19: ['con', 'genie', 'hq avancee batiment'], 20: ['bou', 'utilitaire', POSITION, 'vehicule'], 21: ['bou', 'debarquer', POSITION], 22: ['bou', 'ambulance', 'tente'], 23: ['con', 'char-pont', 'case'], 24: ['def', 'atgm', POSITION], 25: ['def', 'snipers', POSITION],
      26: ['def', 'stop', ''], 27: ['att', 'drone-terrestre', CIBLE], 28: ['att', 'drone-fpv', CIBLE], 29: ['att', 'tir-direct', 'village case'], 30: ['bou', 'camion', POSITION]
    },
    SUR_PLACE: [5, 12, 15, 18, 26, 28, 29], // le pion ne bouge pas : le lieu est ce qu'il regarde
    APPUI: 12, PRISES: [1, 2], FUMEE: 11, // appui-feu (au plan de secours, il va couvrir le repli) ; actions qui font passer un drapeau à l'orange ; action qui pose un fumigène
    PASSAGE: [8, 9, 10, 11, 13], PASSAGES: ['pont', 'route', 'village', 'case'], // « Par où ? » : pour quelles actions, par quels lieux
    VEHICULES: [16, 17, 18, 19, 24, 26, 27, 32], // ceux qui transportent (« Monter dans », « Faire monter », « Transporter »)
    // phrases spéciales : [action, condition, clé dans les mots, lieux si différents]. La première qui va gagne.
    SPECIALES: [[14, { l: 30 }, 'joueur'], [14, { u: [11] }, 'argent', 'hq avancee'], [12, { secours: 1 }, 'repli', 'hq avancee batiment drapeau village pont route tenir case'], [13, { pas: 'inf' }, 'recule'], [19, { u: [5], ailleurs: 1 }, 'vehicules'], [20, { pas: 'inf' }, 'monter'], [21, { pas: 'inf' }, 'descendre']],
    GENIE: 5, GENIE_REPARE: 'hq avancee batiment drapeau village pont route rdv tenir objectif case',
    // n° : [famille, sorte, case obligatoire ?]. Les autres peuvent dire LAQUELLE par sa case, s'il y en a plusieurs du même nom. 30 = chez un coéquipier ; 32 + n = le bâtiment n
    LIEUX: { 1: ['base', 1], 2: ['drapeau', 0], 3: ['drapeau', 1], 4: ['drapeau', 2], 5: ['drapeau', 3], 6: ['village', 'village'], 7: ['pont', 'pont', 1], 8: ['route', 'route', 1], 9: ['zone', 5], 10: ['zone', 2], 11: ['zone', 4], 12: ['case', 'case', 1], 13: ['base', 2], 15: ['zone', 1], 16: ['drapeau', 4], 17: ['drapeau', 5], 18: ['drapeau', 6], 19: ['zone', 3], 30: ['joueur', 'joueur'] },
    // n° : famille dans la liste ; ESC = seulement en Escarmouche
    MOMENTS: { 1: 'x', 2: 'd', 3: 'd', 4: 'd', 5: 'd', 6: 'c', 7: 'c', 8: 'c', 9: 's', 10: 's', 11: 'e', 12: 'e', 13: 'e', 14: 'p', 15: 'p', 16: 'p', 17: 'c', 18: 'p', 19: 'p', 20: 'p', 21: 'd', 22: 'd', 23: 'd', 24: 'p', 25: 'p', 26: 'p', 27: 'x' },
    MOMENTS_ESC: [7, 17], AVEC_JOUEUR: [9, 10], SIGNAL: 9, ENSUITE: 27, // moments qui nomment un joueur ; le signal ; « Ensuite » (deuxième ordre d'une étape)
    // bâtiments et ouvrages : [sorte d'action, icône, modèle (vide = plaque avec le nom), camps, la pelleteuse aussi ?, sorte de lieu, Escarmouche seulement ?]
    BASES: {
      1: ['depart', 'hq', 'qg', T, 0, 'hq'], 2: ['construire', 'base-avancee', 'base-avancee', T, 1, 'avancee'], 3: ['construire', 'caserne', 'caserne', T, 1, 'batiment', 1], 4: ['construire', 'usine', 'usine', T, 1, 'batiment', 1], 5: ['construire', 'heliport', 'heliport', O | E, 1, 'batiment'],
      6: ['construire', 'tente-medicale', 'tente-medicale', T, 1, 'batiment'], 7: ['construire', 'avant-poste', 'avant-poste', T, 1, 'batiment'], 8: ['construire', 'bunker', 'bunker', T, 1, 'batiment'], 9: ['creuser', 'tranchee', 'tranchee', T, 1, 'batiment'], 10: ['creuser', 'fosse-char', 'fosse-a-char', T, 1, 'batiment'],
      11: ['construire', 'bunker-beton', 'bunker', T, 1, 'batiment'], 12: ['construire', 'barbeles', 'barbeles', T, 0, 'obstacle'], 13: ['construire', 'pieges-antichars', 'pieges-antichars', T, 0, 'obstacle'], 14: ['construire', 'mines', 'champ-de-mines', T, 0, 'obstacle'], 15: ['construire', 'mitrailleuse-trepied', '', T, 0, 'batiment'],
      16: ['construire', 'recherche', '', O | E, 1, 'batiment'], 17: ['construire', 'filet-camouflage', '', T, 0, 'batiment'], 18: ['construire', 'mur-beton', 'muret', T, 1, 'batiment'], 19: ['construire', 'mur-pare-eclats', 'muret', T, 0, 'batiment'], 20: ['creuser', 'tunnel', '', R, 0, 'batiment'],
      21: ['construire', 'caserne-tunnel', '', R, 0, 'batiment'], 22: ['construire', 'poste-secours-tunnel', '', R, 0, 'batiment'], 23: ['construire', 'trappe-tunnel', '', R, 0, 'batiment'], 24: ['construire', 'ied', 'bombe-cachee', R, 0, 'obstacle'], 25: ['construire', 'charge-c4', 'bombe-cachee', R, 0, 'obstacle']
    },
    TENTE: 6, ZONES: [1, 2, 3, 4, 5], // 1 objectif, 2 à tenir, 3 tir d'artillerie, 4 danger, 5 rendez-vous
    ENNEMI: 7 // propriétaire d'une base : 0 à 3 = le joueur, 7 = l'ennemi
  };
  Object.keys(D.BASES).forEach(function (b) { if (b > 2) D.LIEUX[32 + +b] = ['base', +b]; });
  // qui peut faire quoi : [familles entières, unités en plus, sauf]
  var BLINDE = [17, 18, 19, 20, 21, 26, 27, 28, 29, 34, 35, 36], ART = [22, 30, 31, 37, 38], MUN = [12, 16, 17, 18, 19, 26, 27], roule = BLINDE.concat(ART, 16, 12, 14);
  var PEUT = { 1: ['inf'], 2: ['inf'], 3: ['inf'], 4: ['inf air', roule], 5: ['inf air', BLINDE], 6: ['inf', [13]], 7: ['inf', [13]], 8: ['inf'], 9: ['inf veh app air sou', [], [11]], 10: ['inf', BLINDE.concat(39)], 11: ['inf', [16, 18, 19, 20, 26, 27, 28, 36]], 12: ['inf air', BLINDE, [21, 29]], 13: ['inf', roule],
    14: ['', [11].concat(MUN)], 15: ['', [8]], 16: ['inf', [], [7]], 17: ['inf'], 18: ['', [7].concat(ART)], 19: ['inf'], 20: ['inf', D.VEHICULES], 21: ['inf', D.VEHICULES.concat(35)], 22: ['', [14, 16]], 23: ['', [25]], 24: ['', [9]], 25: ['', [8]], 26: ['', [7].concat(ART)], 27: ['', [39]], 28: ['', [4, 15]], 29: ['', [17, 18, 19, 20, 26, 27, 28, 34, 36]], 30: ['', D.VEHICULES] };
  D.bit = function (camp) { return 1 << (camp - 1); };
  D.unites = function (camp) { return Object.keys(D.UNITES).map(Number).filter(function (u) { return D.UNITES[u][0] & D.bit(camp); }); };
  D.peut = function (a, u, camp) {
    var p = PEUT[a], f = D.UNITES[u][1]; if (!(D.UNITES[u][0] & D.bit(camp))) return false; if (a === 17 && camp !== D.REBELLES) return false; if (a === 20 && camp === D.REBELLES) return false;
    if (a === 11 && u === 17) return camp === 2; // fumigène : le MRAP de l'EST, pas celui de l'OUEST
    return ((p[1] || []).indexOf(u) >= 0 || p[0].split(' ').indexOf(f) >= 0) && (p[2] || []).indexOf(u) < 0;
  };
  D.actions = function (u, camp) { return Object.keys(D.ACTIONS).map(Number).filter(function (a) { return D.peut(a, u, camp); }); };
  D.speciale = function (o, e) { return D.SPECIALES.filter(function (x) { var c = x[1]; return x[0] === o.a && (!c.l || c.l === o.l) && (!c.u || c.u.indexOf(o.u) >= 0) && (!c.secours || e === D.SECOURS) && (!c.pas || (D.UNITES[o.u] && D.UNITES[o.u][1] !== c.pas)) && (!c.ailleurs || !o.l || ['hq', 'avancee', 'batiment'].indexOf(D.sorte(o.l)) < 0); })[0]; };
  // la sorte d'un lieu, comme chez Jyn : hq, avancee, batiment, obstacle, drapeau, village, pont, route, rdv, tenir, objectif, danger, artillerie, case, joueur
  D.sorte = function (l) { var x = D.LIEUX[l]; return x[0] === 'base' ? D.BASES[x[1]][5] : x[0] === 'zone' ? { 1: 'objectif', 2: 'tenir', 3: 'artillerie', 4: 'danger', 5: 'rdv' }[x[1]] : x[0]; };
  // les lieux qu'accepte cet ordre (unité, action, étape), pour ce mode et ce camp
  D.lieux = function (o, e, mode, camp) {
    if (!D.ACTIONS[o.a][2]) return []; var s = D.speciale({ a: o.a, u: o.u, l: 0 }, e), ok = (o.a === 19 && o.u === D.GENIE ? D.GENIE_REPARE : s && s[3] || D.ACTIONS[o.a][2]).split(' ');
    return Object.keys(D.LIEUX).map(Number).filter(function (l) { var x = D.LIEUX[l], b = x[0] === 'base' && D.BASES[x[1]]; if (b && (!(b[3] & D.bit(camp)) || (b[6] && mode !== D.ESCARMOUCHE))) return false; return ok.indexOf(D.sorte(l)) >= 0 || (ok[0] === 'tente' && x[0] === 'base' && x[1] === D.TENTE); });
  };
  // ce que cette unité peut construire ou creuser ; ou dans quoi elle peut monter
  D.quoi = function (o, mode, camp) { var s = D.ACTIONS[o.a][3]; if (!s) return []; if (s === 'vehicule') return D.UNITES[o.u][1] === 'inf' ? D.VEHICULES.filter(function (v) { return D.UNITES[v][0] & D.bit(camp); }) : []; return Object.keys(D.BASES).map(Number).filter(function (b) { var x = D.BASES[b]; return x[0] === s && x[3] & D.bit(camp) && (!x[6] || mode === D.ESCARMOUCHE) && (D.UNITES[o.u][1] === 'inf' || x[4]); }); };
  D.moments = function (mode, rang) { return Object.keys(D.MOMENTS).map(Number).filter(function (m) { return (mode === D.ESCARMOUCHE || D.MOMENTS_ESC.indexOf(m) < 0) && (rang > 0 || m !== D.ENSUITE); }); };
  // les images des listes, dans l'ordre de la planche (images.js)
  D.icones = function () { var r = []; [[D.UNITES, 2], [D.ACTIONS, 1], [D.BASES, 1]].forEach(function (x) { Object.keys(x[0]).forEach(function (k) { var n = x[0][k][x[1]]; if (r.indexOf(n) < 0) r.push(n); }); }); return r; };
  D.nomCase = function (c) { return 'ABCDEFGH'.charAt(c % D.COL) + (Math.floor(c / D.COL) + 1); };
  D.numCase = function (s) { return 'ABCDEFGH'.indexOf(s.charAt(0)) + (+s.charAt(1) - 1) * D.COL; };
  racine.POSTE = racine.POSTE || {}; racine.POSTE.D = D; if (typeof module !== 'undefined') module.exports = D;
})(typeof window !== 'undefined' ? window : globalThis);

// Le plan et son lien. Plan = { mode, camp, titre, joueurs:[{nom, role}], routes:[cases], rivieres:[cases], villages:[cases], drapeaux:[case|-1 ×7], bases:[{b, c, j}], zones:[{z, c, d}], etapes:[5 × [joueur × [ordres]]], version:[a,b,c] }
// Ordre = { u, a, q, l, c, k, m, s, pl, pc, dep, via:[cases] } : unité, action, quoi (bâtiment ou véhicule), lieu (0 = aucun), case (-1 = non dite), coéquipier du lieu, moment, joueur du moment,
// passage « Par où ? » (lieu, case ; 0 = aucun), case de départ (-1 = là où elle était), chemin corrigé à la main. Absent = -1 (0 pour u, a, q, l, m, pl) : un plan pas fini se copie quand même.
(function (racine) {
  var P = racine.POSTE || (racine.POSTE = {}), D = P.D || require('./donnees.js'), FORMAT = '1', A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_', N = D.COL * D.LIG;
  function Ecrit() { this.b = []; } Ecrit.prototype.n = function (v, t) { if (!(v >= 0 && v < Math.pow(2, t) && Math.floor(v) === v)) throw new Error('valeur ' + v + ' sur ' + t); for (var i = t - 1; i >= 0; i--) this.b.push(Math.floor(v / Math.pow(2, i)) % 2); };
  function Lit(b) { this.b = b; this.i = 0; } Lit.prototype.n = function (t) { if (this.i + t > this.b.length) throw new Error('court'); var v = 0; while (t--) v = v * 2 + this.b[this.i++]; return v; };
  function octets(s) { return Array.prototype.map.call(unescape(encodeURIComponent(s)), function (c) { return c.charCodeAt(0); }); }
  function texte(o) { return decodeURIComponent(escape(String.fromCharCode.apply(null, o))); }
  // un nom : sans signes invisibles ni retournement de sens, espaces simples, coupé au nombre de lettres (jamais au milieu d'un signe)
  var CACHES = /[\u0000-\u001f\u007f-\u009f\u00ad\u200b-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g;
  P.net = function (s, max) { s = String(s == null ? '' : s).normalize('NFC').replace(CACHES, ' ').replace(/\s+/g, ' ').trim(); return Array.from(s).filter(function (c) { return !/^[\ud800-\udfff]$/.test(c); }).slice(0, max).join('').trim(); };
  function somme(b) { var c = 0xffff; b.forEach(function (x) { var h = (c >> 15) ^ x; c = (c << 1) & 0xffff; if (h) c ^= 0x1021; }); return c; }
  function mot(e, s, max) { var o = octets(P.net(s, max)); e.n(o.length, 7); o.forEach(function (x) { e.n(x, 8); }); }
  function lireMot(l, max) { var k = l.n(7), o = []; while (k--) o.push(l.n(8)); var s = texte(o); if (s !== P.net(s, max)) throw new Error('nom'); return s; }
  // ce qu'une action demande en plus : 0 rien, 1 un bâtiment, 2 un véhicule
  function quoi(a) { var s = a && D.ACTIONS[a][3]; return !s ? 0 : s === 'vehicule' ? 2 : 1; }
  function ecrireLieu(e, l, c) { e.n(l, 6); if (!l) return; if (!D.LIEUX[l][2]) e.n(c >= 0 ? 1 : 0, 1); if (c >= 0 || D.LIEUX[l][2]) e.n(c, 6); }
  P.coder = function (p) {
    var e = new Ecrit(), i; e.n(p.version[0], 4); e.n(p.version[1], 6); e.n(p.version[2], 12); e.n(p.mode, 3); e.n(p.camp, 3); e.n(p.joueurs.length, 3); mot(e, p.titre, D.TITRE_MAX);
    p.joueurs.forEach(function (j) { mot(e, j.nom, D.NOM_MAX); e.n(j.role, 4); });
    ['routes', 'rivieres', 'villages'].forEach(function (k) { e.n(p[k].length ? 1 : 0, 1); if (p[k].length) for (i = 0; i < N; i++) e.n(p[k].indexOf(i) < 0 ? 0 : 1, 1); });
    for (i = 0; i < D.DRAPEAUX; i++) { var c = p.drapeaux[i]; e.n(c >= 0 ? 1 : 0, 1); if (c >= 0) e.n(c, 6); }
    e.n(p.bases.length, 4); p.bases.forEach(function (b) { e.n(b.b, 5); e.n(b.c, 6); e.n(b.j, 3); });
    e.n(p.zones.length, 4); p.zones.forEach(function (z) { e.n(z.z, 4); e.n(z.c, 6); e.n(z.d, 5); });
    for (i = 0; i < D.ETAPES; i++) for (var j = 0; j < p.joueurs.length; j++) { var L = p.etapes[i][j]; e.n(L.length, 2); L.forEach(function (o) {
      e.n(o.u, 7); e.n(o.a, 6); if (quoi(o.a)) e.n(o.q, quoi(o.a) === 2 ? 7 : 5); if (o.a && D.ACTIONS[o.a][2]) { ecrireLieu(e, o.l, o.c); if (o.l && D.LIEUX[o.l][0] === 'joueur') e.n(o.k < 0 ? 7 : o.k, 3); } e.n(o.m, 6); if (D.AVEC_JOUEUR.indexOf(o.m) >= 0) e.n(o.s < 0 ? 7 : o.s, 3);
      if (D.PASSAGE.indexOf(o.a) >= 0) { e.n(o.pl ? 1 : 0, 1); if (o.pl) ecrireLieu(e, o.pl, o.pc); }
      e.n(o.dep >= 0 ? 1 : 0, 1); if (o.dep >= 0) e.n(o.dep, 6); e.n(o.via.length, 3); o.via.forEach(function (c) { e.n(c, 6); }); }); }
    e.n(somme(e.b.slice()), 16); while (e.b.length % 6) e.b.push(0);
    var s = FORMAT; for (i = 0; i < e.b.length; i += 6) s += A.charAt(parseInt(e.b.slice(i, i + 6).join(''), 2)); return s;
  };
  // rend { plan } ou { erreur: 'abime' | 'nouveau' }. Rien n'est deviné : au moindre doute, le lien est dit abîmé.
  P.lire = function (s) {
    s = String(s || '').replace(/^#/, ''); if (!s) return { erreur: 'vide' }; if (!/^[A-Za-z0-9_-]{8,3000}$/.test(s)) return { erreur: 'abime' }; if (s.charAt(0) !== FORMAT) return { erreur: /^[2-9]/.test(s) ? 'nouveau' : 'abime' };
    try {
      var b = [], i, j; for (i = 1; i < s.length; i++) { var v = A.indexOf(s.charAt(i)); for (j = 5; j >= 0; j--) b.push((v >> j) & 1); }
      var l = new Lit(b), p = { version: [l.n(4), l.n(6), l.n(12)], mode: l.n(3), camp: l.n(3), joueurs: [], bases: [], zones: [], drapeaux: [], etapes: [] }, n = l.n(3), exige = function (x) { if (!x) throw new Error('hors liste'); }, ca = function () { var c = l.n(6); exige(c < N); return c; }, qui = function (j) { var x = l.n(3); exige(x === 7 || (x < n && x !== j)); return x === 7 ? -1 : x; }, lieu = function () { var x = l.n(6); if (!x) return [0, -1]; exige(D.LIEUX[x]); return [x, D.LIEUX[x][2] || l.n(1) ? ca() : -1]; };
      exige(D.MODES.indexOf(p.mode) >= 0 && D.campsDuMode(p.mode).indexOf(p.camp) >= 0 && n >= 2 && n <= D.JOUEURS_MAX); p.titre = lireMot(l, D.TITRE_MAX);
      for (i = 0; i < n; i++) { var jo = { nom: lireMot(l, D.NOM_MAX), role: l.n(4) }; exige(D.ROLES.indexOf(jo.role) >= 0); p.joueurs.push(jo); }
      ['routes', 'rivieres', 'villages'].forEach(function (k) { p[k] = []; if (l.n(1)) for (i = 0; i < N; i++) if (l.n(1)) p[k].push(i); });
      for (i = 0; i < D.DRAPEAUX; i++) p.drapeaux.push(l.n(1) ? ca() : -1);
      for (j = l.n(4); j > 0; j--) { var ba = { b: l.n(5), c: ca(), j: l.n(3) }; exige(D.BASES[ba.b] && (ba.j < n || ba.j === D.ENNEMI)); p.bases.push(ba); }
      for (j = l.n(4); j > 0; j--) { var z = { z: l.n(4), c: ca(), d: l.n(5) }; exige(D.ZONES.indexOf(z.z) >= 0); p.zones.push(z); }
      for (i = 0; i < D.ETAPES; i++) { p.etapes.push([]); for (j = 0; j < n; j++) { var L = [], k = l.n(2); exige(k <= D.ORDRES_MAX); while (k--) {
        var o = { u: l.n(7), a: l.n(6), q: 0, l: 0, c: -1, k: -1, s: -1, pl: 0, pc: -1, via: [] }, w, g; exige((!o.u || D.UNITES[o.u]) && (!o.a || D.ACTIONS[o.a])); if (quoi(o.a) === 1) { o.q = l.n(5); exige(!o.q || (D.BASES[o.q] && D.BASES[o.q][0] === D.ACTIONS[o.a][3])); } if (quoi(o.a) === 2) { o.q = l.n(7); exige(!o.q || D.VEHICULES.indexOf(o.q) >= 0); }
        if (o.a && D.ACTIONS[o.a][2]) { w = lieu(); o.l = w[0]; o.c = w[1]; if (o.l && D.LIEUX[o.l][0] === 'joueur') o.k = qui(j); } o.m = l.n(6); exige(!o.m || D.MOMENTS[o.m]); if (D.AVEC_JOUEUR.indexOf(o.m) >= 0) o.s = qui(j);
        if (D.PASSAGE.indexOf(o.a) >= 0 && l.n(1)) { g = lieu(); o.pl = g[0]; o.pc = g[1]; exige(o.pl && D.PASSAGES.indexOf(D.LIEUX[o.pl][0]) >= 0); } o.dep = l.n(1) ? ca() : -1; for (var q = l.n(3); q > 0; q--) o.via.push(ca()); L.push(o); } p.etapes[i].push(L); } }
      var fin = l.i, dit = l.n(16); exige(somme(b.slice(0, fin)) === dit && b.length - l.i < 6 && b.slice(l.i).every(function (x) { return !x; })); return { plan: p };
    } catch (e) { return { erreur: 'abime' }; }
  };
  // où est un lieu sur le terrain ? -1 = pas encore posé (rien n'est deviné)
  P.ponts = function (p) { return p.rivieres.filter(function (c) { return p.routes.indexOf(c) >= 0; }); };
  P.ou = function (p, o, j, etape, deja) {
    if (!o.l) return -1; var l = D.LIEUX[o.l], ici = function (c) { return !(o.c >= 0) || c === o.c; }, t = function (f) { var x = p.bases.filter(function (b) { return f(b) && ici(b.c); })[0]; return x ? x.c : -1; };
    // chez un coéquipier : là où il va à cette étape, sinon là où il est (deux qui se suivent l'un l'autre : on s'arrête)
    if (l[0] === 'joueur') { if (deja || !(o.k >= 0)) return -1; var q = p.etapes[etape][o.k][0]; if (q) { var a = P.fixe(q, etape) ? -1 : P.ou(p, q, o.k, etape, true); return a >= 0 ? a : P.trajet(p, etape, o.k, q, true).de; } var pl = P.places(p, etape), cle = Object.keys(pl).filter(function (x) { return x.split('-')[0] === String(o.k); })[0]; return cle ? pl[cle] : P.ou(p, { l: 1 }, o.k, etape, true); } if (l[2]) return l[1] === 'pont' && P.ponts(p).indexOf(o.c) < 0 ? -1 : l[1] === 'route' && p.routes.indexOf(o.c) < 0 ? -1 : o.c;
    if (l[0] === 'drapeau') return p.drapeaux[l[1]]; if (l[0] === 'village') { var v = p.villages.filter(ici)[0]; return v == null ? -1 : v; }
    if (l[0] === 'zone') { var z = p.zones.filter(function (x) { return x.z === l[1] && ici(x.c); })[0]; return z ? z.c : -1; }
    if (l[1] === 1) return t(function (b) { return b.b === 1 && (o.c >= 0 ? b.j !== D.ENNEMI : b.j === j); });
    var c = t(function (b) { return b.b === l[1] && b.j !== D.ENNEMI; }); if (c < 0) P.chantiers(p, D.SECOURS).forEach(function (x) { if (c < 0 && x.b === l[1] && ici(x.c)) c = x.c; }); return c;
  };
  // cet ordre laisse-t-il le pion à sa place ? L'appui-feu du plan de secours, lui, va couvrir le repli
  P.fixe = function (o, e) { return D.SUR_PLACE.indexOf(o.a) >= 0 && !(o.a === D.APPUI && e === D.SECOURS); };
  // combien de lieux de ce nom sur le terrain : à partir de deux, la phrase dit la case
  P.combien = function (p, l) { var x = D.LIEUX[l]; if (x[0] === 'village') return p.villages.length; if (x[0] === 'zone') return p.zones.filter(function (z) { return z.z === x[1]; }).length; if (x[0] !== 'base') return 1; if (x[1] === 1) return 1; var v = {}; p.bases.forEach(function (b) { if (b.b === x[1] && b.j !== D.ENNEMI) v[b.c] = 1; }); P.chantiers(p, D.SECOURS).forEach(function (b) { if (b.b === x[1]) v[b.c] = 1; }); return Object.keys(v).length; };
  // ce joueur doit-il donner le signal à cette étape ? Oui dès qu'un ordre l'attend : le chef ne peut pas l'oublier
  P.signale = function (p, e, j) { return p.etapes[e].some(function (L) { return L.some(function (o) { return o.m === D.SIGNAL && o.s === j; }); }); };
  // ce que les ordres font construire : [{ b, c, j, e }], e = l'étape du chantier
  P.chantiers = function (p, jusque) { var r = []; for (var e = 0; e <= jusque && e < D.ETAPES; e++) p.etapes[e].forEach(function (L, j) { L.forEach(function (o) { if (quoi(o.a) !== 1 || !o.q || (o.l && D.LIEUX[o.l][0] === 'base' && D.LIEUX[o.l][1] === o.q)) return; var c = o.l && D.LIEUX[o.l][0] === 'case' ? o.c : -1; if (c >= 0) r.push({ b: o.q, c: c, j: j, e: e }); }); }); return r; };
  // les étapes qui comptent avant l'étape e : le plan de secours part de la situation « tenir », avant l'attaque
  P.avant = function (e) { var r = []; for (var i = 0; i < (e === D.SECOURS ? D.SECOURS - 1 : e); i++) r.push(i); return r; };
  // où est chaque unité au début de l'étape e : { 'joueur-unité': case }
  P.places = function (p, e) { var r = {}; P.avant(e).forEach(function (i) { p.etapes[i].forEach(function (L, j) { L.forEach(function (o) { if (!o.u) return; var c = P.fixe(o, i) ? -1 : P.ou(p, o, j, i); if (c >= 0) r[j + '-' + o.u] = c; else if (o.dep >= 0) r[j + '-' + o.u] = o.dep; }); }); }); return r; };
  // de = départ, a = arrivée (-1 si elle reste sur place), vise = ce qu'elle regarde sans y aller
  P.trajet = function (p, e, j, o, deja) { var pl = P.places(p, e), d = o.dep >= 0 ? o.dep : pl[j + '-' + o.u]; if (d == null) d = P.ou(p, { l: 1 }, j, e); var c = deja ? -1 : P.ou(p, o, j, e), fixe = P.fixe(o, e), w = o.pl ? P.ou(p, { l: o.pl, c: o.pc }, j, e) : -1; return { de: d, a: fixe ? -1 : c, vise: fixe ? c : -1, via: fixe ? [] : o.via.length ? o.via : w >= 0 && w !== d && w !== c ? [w] : [] }; };
  P.pris = function (p, e) { var r = p.drapeaux.map(function () { return false; }); P.avant(e).forEach(function (i) { p.etapes[i].forEach(function (L) { L.forEach(function (o) { var l = D.LIEUX[o.l]; if (l && l[0] === 'drapeau' && D.PRISES.indexOf(o.a) >= 0 && p.drapeaux[l[1]] >= 0) r[l[1]] = true; }); }); }); return r; };
  if (typeof module !== 'undefined') module.exports = P;
})(typeof window !== 'undefined' ? window : globalThis);

// « Le pont du village » : l'exemple de Tarkin (EXEMPLE-TARKIN.txt), en codes. Terrain et pseudos inventés.
(function (racine) {
  var P = racine.POSTE || (racine.POSTE = {}), D = P.D || require('./donnees.js'), C = function (s) { return s ? s.split(' ').map(D.numCase) : []; };
  var o = function (u, a, l, c, m, x) { x = x || {}; return { u: u, a: a, q: x.q || 0, l: l, c: c ? D.numCase(c) : -1, k: -1, m: m, s: x.s == null ? -1 : x.s, pl: x.par ? 7 : 0, pc: x.par ? D.numCase(x.par) : -1, dep: x.dep ? D.numCase(x.dep) : -1, via: C(x.via) }; };
  P.EXEMPLE = {
    version: D.VERSION.slice(), mode: 1, camp: 1, titre: 'Le pont du village', joueurs: [{ nom: 'Castor', role: 1 }, { nom: 'Faucon', role: 2 }],
    routes: C('A3 B3 C3 D3 E3 F3 G3 H3 B5 C5 D5 E5 F5'), rivieres: C('E1 E2 E3 E4 E5 E6'), villages: C('D4'), drapeaux: C('C2 D4 F4').concat(-1, -1, -1, -1),
    bases: [{ b: 1, c: D.numCase('A2'), j: 0 }, { b: 1, c: D.numCase('A5'), j: 1 }, { b: 1, c: D.numCase('H3'), j: D.ENNEMI }],
    // d = les étapes où la zone compte (bit 0 = étape 1 ... bit 4 = secours)
    zones: [{ z: 2, c: D.numCase('D4'), d: 14 }, { z: 4, c: D.numCase('F3'), d: 12 }, { z: 5, c: D.numCase('B4'), d: 16 }],
    etapes: [
      [[o(1, 1, 2, '', 1), o(13, 6, 12, 'A1', 1, { q: 3 })], [o(1, 6, 12, 'C4', 1, { q: 2 })]],
      [[o(1, 2, 3, '', 2)], [o(1, 6, 12, 'A6', 6, { q: 4 })]],
      [[o(2, 3, 6, '', 3, { dep: 'A1' })], [o(17, 5, 7, 'E3', 8, { dep: 'A6' })]],
      [[o(1, 11, 4, '', 9, { s: 1, par: 'E3', via: 'D3 E3 F3' })], [o(17, 10, 4, '', 3, { dep: 'D3', par: 'E5', via: 'D5 E5 F5' })]],
      [[o(1, 13, 9, '', 15), o(2, 13, 9, '', 15)], [o(17, 12, 12, 'C3', 15, { dep: 'D3' })]]
    ]
  };
  if (typeof module !== 'undefined') module.exports = P.EXEMPLE;
})(typeof window !== 'undefined' ? window : globalThis);

// TOUS LES MOTS de l'outil, en français. Phrases, lieux et moments : TEXTES-JYN.txt (27/12). Boutons et messages : sa partie 4 (28/12).
// Une autre langue = un autre fichier avec les mêmes clés. Phrases : modèles {le} {au} {vers} {quoi} {par}, dans l'ordre voulu par la langue.
(function (racine) {
  var P = racine.POSTE || (racine.POSTE = {});
  P.MOTS = {
    langue: 'fr', nom: 'Chacun son poste',
    modes: { 1: 'Escarmouche', 2: 'Lignes de front', 3: 'Défendre' }, camps: { 1: 'OUEST', 2: 'EST', 3: 'REBELLES' }, joueurs: function (n) { return n + ' joueurs'; },
    roles: { 1: 'Infanterie et drapeaux', 2: 'Véhicules et ravitaillement', 3: 'Bases et argent', 4: 'Défense', 5: 'Drones, antiaérien, hélicoptères' },
    etapes: ['Ouverture', 'Prendre', 'Tenir', 'Attaquer', 'Plan de secours'], etape: function (n) { return 'Étape ' + n; },
    familles: { inf: 'Infanterie', veh: 'Véhicules', app: 'Artillerie et antiaérien', air: 'Hélicoptères', sou: 'Soutien', att: 'Attaquer', def: 'Défendre', bou: 'Bouger', con: 'Construire et ravitailler', x: 'Tout de suite', d: 'Drapeau pris', c: 'Chantier et argent', s: 'Entre vous', e: 'Ennemi vu', p: 'Quand ça va mal' },
    // [dans la phrase, sous le pion]
    unites: { 1: ['Fusiliers', 'Fusiliers'], 2: ['Mitrailleuse', 'Mitrailleuse'], 3: ['Antichar', 'Antichar'], 4: ['Reco (drones)', 'Reco'], 5: ['Génie', 'Génie'], 6: ['MANPADS', 'MANPADS'], 7: ['Mortiers', 'Mortiers'], 8: ['Sniper', 'Sniper'], 9: ['ATGM', 'ATGM'], 10: ['Appui', 'Appui'], 11: ['Camion de ravitaillement', 'Camion'], 12: ['Camion de munitions', 'Munitions'], 13: ['Pelleteuse', 'Pelleteuse'], 14: ['Ambulance', 'Ambulance'], 15: ['Forces spéciales', 'Spéciales'], 16: ['Véhicule utilitaire', 'Utilitaire'], 17: ['MRAP', 'MRAP'], 18: ['M1130', 'M1130'], 19: ['M2A3', 'M2A3'], 20: ['Char 2A7V', '2A7V'], 21: ['Flakpanzer', 'Flakpanzer'], 22: ['M119', 'M119'], 23: ['Apache', 'Apache'], 24: ['UH-60', 'UH-60'], 25: ['Char-pont', 'Char-pont'], 26: ['BTR-80', 'BTR-80'], 27: ['BMP', 'BMP'], 28: ['Char T-90', 'T-90'], 29: ['Kub', 'Kub'], 30: ['Grad', 'Grad'], 31: ['TOS-1A', 'TOS-1A'], 32: ['Hind', 'Hind'], 33: ['KA-52', 'KA-52'], 34: ['Technical', 'Technical'], 35: ['4x4', '4x4'], 36: ['Char T-72', 'T-72'], 37: ['Katyusha', 'Katyusha'], 38: ['Scud', 'Scud'], 39: ['Drone terrestre', 'Drone'] },
    // [dans la liste, dans la phrase]
    actions: { 1: ['Prendre','prends {le}'], 2: ['Sécuriser','sécurise {le}'], 3: ['Occuper une maison','occupe une maison {au}'], 4: ['Se poster','poste-toi {au}'], 5: ['Surveiller','surveille {le}'], 6: ['Construire','{quoi} {au}'], 7: ['Creuser','{quoi} {au}'], 8: ['Avancer en combattant','avance en combattant {vers}'], 9: ['Aller','va {au}'], 10: ['Contourner','contourne{par} et va {vers}'], 11: ['Fumigène','lance un fumigène, puis avance {vers}'], 12: ['Appui-feu','reste sur place et couvre les autres {vers}'], 13: ['Repli tactique','fais un repli tactique {vers}'], 14: ['Ravitailler','apporte les munitions {au}'], 15: ['Reconnaître au drone','envoie un drone voir {le}'], 16: ['Halte au feu','attends l’ennemi sans tirer {pres}'], 17: ['Embuscade','tends une embuscade {pres}'], 18: ['Bombarder','bombarde {le}'], 19: ['Réparer','répare {le}'], 20: ['Monter dans','monte dans {vehicule} {pres}'], 21: ['Débarquer','débarque {au}'], 22: ['Évacuer les blessés','évacue les blessés {vers}'], 23: ['Poser un pont','pose un pont {au}'], 24: ['Installer le missile','installe le missile {au}'], 25: ['Se cacher','cache-toi {pres}'], 26: ['Cesser le tir','cesse le tir'], 27: ['Faire exploser','fais-le exploser {pres}'], 28: ['Attaquer au drone','attaque {le} au drone'], 29: ['Tirer sur une fenêtre','tire sur une fenêtre {au}'], 30: ['Transporter','transporte les hommes {vers}'] },
    speciales: { joueur: ['Ravitailler','apporte les munitions {au}'], argent: ['Ravitailler','livre l’argent {au}'], repli: ['Appui-feu','couvre le repli {au}'], recule: ['Repli tactique','recule {vers}'], vehicules: ['Réparer','répare les véhicules {pres}'], monter: ['Faire monter','fais monter les hommes {pres}'], descendre: ['Faire descendre','fais descendre les hommes {au}'] },
    // « quoi » et « dans quoi » : le morceau de phrase
    quoi: { 2: 'construis une base avancée', 3: 'construis une caserne', 4: 'construis une usine', 5: 'construis un héliport', 6: 'construis une tente médicale', 7: 'construis un avant-poste', 8: 'construis un bunker', 9: 'creuse une tranchée', 10: 'creuse une fosse à char', 11: 'construis un bunker en béton', 12: 'pose des barbelés', 13: 'pose des pièges antichars', 14: 'pose des mines', 15: 'installe une mitrailleuse sur trépied', 16: 'construis la Recherche', 17: 'pose un filet de camouflage', 18: 'construis un mur de béton', 19: 'construis un mur pare-éclats', 20: 'creuse un tunnel', 21: 'construis une caserne en tunnel', 22: 'construis un poste de secours en tunnel', 23: 'construis une trappe de tunnel', 24: 'pose une bombe cachée (IED)', 25: 'pose une charge C4' },
    vehicules: { 16: 'le véhicule utilitaire', 17: 'le MRAP', 18: 'le M1130', 19: 'le M2A3', 24: 'l’UH-60', 26: 'le BTR-80', 27: 'le BMP', 32: 'le Hind' },
    par: ' par {lieu}', enCase: ' en {c}', signal: ['Donne le signal (touche Y).', 'Ensuite, donne le signal (touche Y).'],
    // [dans la liste, le, au, vers, près de] ; {c} = la case
    lieux: { 1: ['Base principale (HQ)','la base principale (HQ)','à la base principale (HQ)','vers la base principale (HQ)','près de la base principale (HQ)'], 2: ['Drapeau A','le drapeau A','au drapeau A','vers le drapeau A','près du drapeau A'], 3: ['Drapeau B','le drapeau B','au drapeau B','vers le drapeau B','près du drapeau B'], 4: ['Drapeau C','le drapeau C','au drapeau C','vers le drapeau C','près du drapeau C'], 5: ['Drapeau D','le drapeau D','au drapeau D','vers le drapeau D','près du drapeau D'], 6: ['Village','le village','au village','vers le village','près du village'], 7: ['Pont','le pont en {c}','au pont en {c}','vers le pont en {c}','près du pont en {c}'], 8: ['Route','la route en {c}','sur la route en {c}','vers la route en {c}','près de la route en {c}'], 9: ['Point de rendez-vous','le point de rendez-vous','au point de rendez-vous','vers le point de rendez-vous','près du point de rendez-vous'], 10: ['Zone à tenir','la zone à tenir','dans la zone à tenir','vers la zone à tenir','près de la zone à tenir'], 11: ['Zone de danger','la zone de danger','dans la zone de danger','vers la zone de danger','près de la zone de danger'], 12: ['Case','la case {c}','en {c}','vers {c}','en {c}'], 13: ['Base avancée','la base avancée','à la base avancée','vers la base avancée','près de la base avancée'], 15: ['Objectif','l’objectif','à l’objectif','vers l’objectif','près de l’objectif'], 16: ['Drapeau E','le drapeau E','au drapeau E','vers le drapeau E','près du drapeau E'], 17: ['Drapeau F','le drapeau F','au drapeau F','vers le drapeau F','près du drapeau F'], 18: ['Drapeau G','le drapeau G','au drapeau G','vers le drapeau G','près du drapeau G'], 19: ['Zone de tir d’artillerie','la zone de tir d’artillerie','dans la zone de tir d’artillerie','vers la zone de tir d’artillerie','près de la zone de tir d’artillerie'], 30: ['À un coéquipier','{joueur}','à {joueur}','vers {joueur}','près de {joueur}'], 35: ['Caserne','la caserne','à la caserne','vers la caserne','près de la caserne'], 36: ['Usine','l’usine','à l’usine','vers l’usine','près de l’usine'], 37: ['Héliport','l’héliport','à l’héliport','vers l’héliport','près de l’héliport'], 38: ['Tente médicale','la tente médicale','à la tente médicale','vers la tente médicale','près de la tente médicale'], 39: ['Avant-poste','l’avant-poste','à l’avant-poste','vers l’avant-poste','près de l’avant-poste'], 40: ['Bunker','le bunker','au bunker','vers le bunker','près du bunker'], 41: ['Tranchée','la tranchée','dans la tranchée','vers la tranchée','près de la tranchée'], 42: ['Fosse à char','la fosse à char','dans la fosse à char','vers la fosse à char','près de la fosse à char'], 43: ['Bunker en béton','le bunker en béton','au bunker en béton','vers le bunker en béton','près du bunker en béton'], 44: ['Barbelés','les barbelés','aux barbelés','vers les barbelés','près des barbelés'], 45: ['Pièges antichars','les pièges antichars','aux pièges antichars','vers les pièges antichars','près des pièges antichars'], 46: ['Mines','les mines','aux mines','vers les mines','près des mines'], 47: ['Mitrailleuse sur trépied','la mitrailleuse sur trépied','à la mitrailleuse sur trépied','vers la mitrailleuse sur trépied','près de la mitrailleuse sur trépied'], 48: ['Recherche','la Recherche','à la Recherche','vers la Recherche','près de la Recherche'], 49: ['Filet de camouflage','le filet de camouflage','sous le filet de camouflage','vers le filet de camouflage','près du filet de camouflage'], 50: ['Mur de béton','le mur de béton','derrière le mur de béton','vers le mur de béton','près du mur de béton'], 51: ['Mur pare-éclats','le mur pare-éclats','derrière le mur pare-éclats','vers le mur pare-éclats','près du mur pare-éclats'], 52: ['Tunnel','le tunnel','dans le tunnel','vers le tunnel','près du tunnel'], 53: ['Caserne en tunnel','la caserne en tunnel','à la caserne en tunnel','vers la caserne en tunnel','près de la caserne en tunnel'], 54: ['Poste de secours en tunnel','le poste de secours en tunnel','au poste de secours en tunnel','vers le poste de secours en tunnel','près du poste de secours en tunnel'], 55: ['Trappe de tunnel','la trappe de tunnel','à la trappe de tunnel','vers la trappe de tunnel','près de la trappe de tunnel'], 56: ['Bombe cachée (IED)','la bombe cachée (IED)','à la bombe cachée (IED)','vers la bombe cachée (IED)','près de la bombe cachée (IED)'], 57: ['Charge C4','la charge C4','à la charge C4','vers la charge C4','près de la charge C4'] },
    moments: { 1: ['Tout de suite','Tout de suite.'], 2: ['Drapeau A pris','Quand le drapeau A est pris.'], 3: ['Drapeau B pris','Quand le drapeau B est pris.'], 4: ['Drapeau C pris','Quand le drapeau C est pris.'], 5: ['Drapeau D pris','Quand le drapeau D est pris.'], 6: ['Base avancée finie','Quand la base avancée est finie.'], 7: ['Usine finie','Quand l’usine est finie.'], 8: ['Assez d’argent','Quand tu as assez d’argent.'], 9: ['Au signal','Quand {joueur} donne le signal (touche Y).'], 10: ['Coéquipier en place','Quand {joueur} est en place.'], 11: ['Ennemi en vue','Dès que tu vois un ennemi.'], 12: ['Véhicule en vue','Dès que tu vois un véhicule ennemi.'], 13: ['Hélicoptère en vue','Dès que tu vois un hélicoptère ennemi.'], 14: ['Drapeau A perdu','Si le drapeau A est perdu.'], 15: ['Drapeau B perdu','Si le drapeau B est perdu.'], 16: ['Drapeau C perdu','Si le drapeau C est perdu.'], 17: ['Caserne finie','Quand la caserne est finie.'], 18: ['Drapeau D perdu','Si le drapeau D est perdu.'], 19: ['Base attaquée','Si ta base est attaquée.'], 20: ['Munitions épuisées','Quand tu n’as plus de munitions.'], 21: ['Drapeau E pris','Quand le drapeau E est pris.'], 22: ['Drapeau F pris','Quand le drapeau F est pris.'], 23: ['Drapeau G pris','Quand le drapeau G est pris.'], 24: ['Drapeau E perdu','Si le drapeau E est perdu.'], 25: ['Drapeau F perdu','Si le drapeau F est perdu.'], 26: ['Drapeau G perdu','Si le drapeau G est perdu.'], 27: ['Ensuite','Ensuite.'] },
    // [dans la liste, dans la phrase]
    bases: { 1: 'Base principale (HQ)', 2: 'Base avancée', 3: 'Caserne', 4: 'Usine', 5: 'Héliport', 6: 'Tente médicale', 7: 'Avant-poste', 8: 'Bunker', 9: 'Tranchée', 10: 'Fosse à char', 11: 'Bunker en béton', 12: 'Barbelés', 13: 'Pièges antichars', 14: 'Mines', 15: 'Mitrailleuse sur trépied', 16: 'Recherche', 17: 'Filet de camouflage', 18: 'Mur de béton', 19: 'Mur pare-éclats', 20: 'Tunnel', 21: 'Caserne en tunnel', 22: 'Poste de secours en tunnel', 23: 'Trappe de tunnel', 24: 'Bombe cachée (IED)', 25: 'Charge C4' },
    zones: { 1: 'Objectif', 2: 'À tenir', 3: 'Artillerie', 4: 'Danger', 5: 'Rendez-vous' }, pas: { qui: 'qui ?', quoi: 'quoi ?', ou: 'où ?', quand: 'quand ?' },
    // écrans du copain
    qui: 'Qui es-tu ?', quiAide: 'Clique sur ton pseudo pour voir ta mission.', ordre: 'Ordre de mission', chef: 'Je suis le chef', ta: 'Ta mission', changer: 'Changer de joueur', suivante: 'Étape suivante', secours: 'Plan de secours', retour: 'Revenir à l’étape 1', tout: 'Voir tout le plan', moi: 'Voir ma mission', toutTitre: 'Tout le plan',
    rien: 'Pas d’ordre pour toi à cette étape.', rienSecours: 'Le chef n’a pas prévu de plan de secours pour toi.', pasPose: '{lieu} : pas encore posé sur le terrain.', prepare: 'Préparé pour la version {v} du jeu.', prepareVieux: 'Ce plan a été préparé pour la version {v}. Le jeu a peut-être changé depuis.', sans: 'Sans compte. Tout le plan est dans le lien.', terrain: 'Terrain de la mission, étape {e}', toi: 'toi', nonConfirme: 'Un plan pour jouer ensemble, pas une garantie : rien n’a été essayé dans le jeu.',
    role5rebelles: 'Drones et antiaérien',
    // le dossier du chef
    chefs: { ordre: 'Ordre de mission', titre: 'Nom de la mission', pseudo: 'Pseudo', role: 'Rôle', changeMode: 'Changer le mode', changeCamp: 'Changer le camp', changeNombre: 'Changer le nombre de joueurs',
      titres: { qui: 'Qui ?', quoi: 'Fait quoi ?', construire: 'Construire quoi ?', creuser: 'Creuser quoi ?', vehicule: 'Dans quoi ?', ou: 'Où ?', par: 'Par où ?', quand: 'Quand ?', joueur: 'Quel joueur ?' }, sansPassage: 'Pas de passage précis',
      vide: 'Pas d’ordre à cette étape.', ajouter: 'Ajouter un ordre', enlever: 'Enlever cet ordre', changer: 'Changer : {morceau}', exemple: 'Commencer avec l’exemple', agrandir: 'Agrandir le terrain', copier: 'Copier le lien',
      pasPose: 'Ce lieu n’est pas encore sur le terrain. Pose-le pour voir la flèche.', autreCamp: 'Des unités de ton plan n’existent pas dans ce camp. Leurs ordres seront à refaire.', pasCamp: 'Ce camp ne se joue pas dans ce mode. Choisis un autre camp.', quatre: 'Quatre joueurs dans le même camp : non confirmé dans le jeu.', pasOrdre: 'Cet ordre n’est pas possible pour cette unité. Choisis-en un autre.', pasLieu: 'Ce lieu ne va pas avec cet ordre. Choisis-en un autre.', moinsJoueurs: 'Les ordres des joueurs en trop seront effacés.', prendreExemple: 'L’exemple va remplacer ton plan en cours.', remplace: 'Ce plan va remplacer ton plan en cours.', continuer: 'Continuer', garderPlan: 'Garder mon plan',
      copie: 'Lien copié. Envoie-le à tes coéquipiers.', pasFini: 'Ton plan n’est pas fini : il manque un morceau, étape {étape}, {joueur}. Tu peux quand même copier le lien.', refusee: 'Ton navigateur refuse la copie. Sélectionne le lien, puis appuie sur Ctrl + C.', lisible: 'Toute personne qui a le lien peut lire tout le plan.',
      garde: 'Ton plan en cours est gardé dans ce navigateur, sur cet ordinateur.', pasGarde: 'Ton navigateur ne garde pas ton plan. Copie le lien avant de fermer la page.', effacer: 'Effacer mon plan', effacerQuestion: 'Effacer tout ton plan ? Tu ne pourras pas le retrouver.', effacerOui: 'Effacer', ouvrirTerrain: 'Ouvrir le terrain',
      parVide: 'par où ? (facultatif)', ordrePasFini: 'Cet ordre n’est pas fini : tes coéquipiers ne le verront pas.',
      terrain: { outils: { unite: 'Unité', route: 'Route', riviere: 'Rivière', village: 'Village', drapeau: 'Drapeau', base: 'Base', fleche: 'Flèche', zone: 'Zone', gomme: 'Gomme', annuler: 'Annuler' }, zones: { 1: 'Objectif', 2: 'À tenir', 3: 'Tir d’artillerie', 4: 'Danger', 5: 'Rendez-vous' }, secours: 'Secours', ennemi: 'L’ennemi', aQui: 'À qui est cette base ?', quinzeBases: 'Quinze bases au plus. Efface-en une pour en poser une autre.', quinzeZones: 'Quinze zones au plus. Efface-en une pour en poser une autre.', devient: 'L’ordre devient « {phrase} »',
        aide: { rien: 'Choisis un outil, puis clique sur une case.', poser: 'Clique sur la case de ton choix.', fleche: 'Clique sur la case de départ, puis sur la case d’arrivée.', gomme: 'Clique sur ce que tu veux effacer.', clavier: 'Au clavier : les flèches pour changer de case, Entrée pour poser.' }, revoir: 'Revoir le plan', arreter: 'Arrêter', revenir: 'Revenir au dossier', septDrapeaux: 'Sept drapeaux au plus. Efface-en un pour le changer de place.', lieuPerdu: 'Un ordre parle d’un lieu qui n’est plus sur le terrain. Choisis-en un autre.', case: 'Case {case} : {contenu}', caseVide: 'Case {case} : vide' } },
    abime: 'Ce lien est abîmé. Demande à ton chef de le renvoyer.', nouveau: 'Ce lien vient d’une version plus récente de l’outil. Recharge la page.', vide: 'Prépare une mission, envoie le lien, et chacun voit la sienne en grand.', exemple: 'Voir l’exemple', sansTitre: 'Mission sans nom', sansNom: function (n) { return 'Joueur ' + n; }
  };
  if (typeof module !== 'undefined') module.exports = P.MOTS;
})(typeof window !== 'undefined' ? window : globalThis);

// La phrase d'un ordre, faite avec les modèles de la langue. Rend { unite, corps, quand, manque } : du texte simple, jamais du code.
(function (racine) {
  var P = racine.POSTE, D = P.D || (P.D = require('./donnees.js'));
  // le lieu dans la bonne forme : 0 liste, 1 le, 2 au, 3 vers, 4 près de. La case s'ajoute s'il y en a plusieurs du même nom
  P.lieu = function (M, p, l, c, forme, k) { if (!l) return ''; var t = M.lieux[l][forme].replace('{c}', c >= 0 ? D.nomCase(c) : '').replace('{joueur}', function () { return k >= 0 ? P.nom(M, p, k) : ''; }); return c >= 0 && !D.LIEUX[l][2] && P.combien(p, l) > 1 ? t + M.enCase.replace('{c}', D.nomCase(c)) : t; };
  // le modèle de l'action [nom dans la liste, phrase], ou sa phrase spéciale
  P.modele = function (M, p, e, o) {
    var s = o.u && D.speciale(o, e);
    return s ? M.speciales[s[2]] : M.actions[o.a];
  };
  // les morceaux d'un ordre, dans l'ordre de la langue : [{ t: texte, k: 'qui' | 'quoi' | 'ou' | 'par' | 'quand' | 'joueur' | '' , vide }]. Un morceau pas encore choisi se dit « qui ? », « quoi ? », « où ? », « quand ? »
  function remplir(t, v, k0) { var r = []; t.split(/(\{\w+\})/).forEach(function (x) { if (!x) return; var m = /^\{(\w+)\}$/.exec(x); if (m) { if (v[m[1]] && v[m[1]].t) r.push(v[m[1]]); } else r.push({ t: x, k: k0 }); }); return r; }
  P.morceaux = function (M, p, e, j, o) {
    var pas = function (k) { return { t: M.pas[k], k: k, vide: true }; }, f = function (n) { return !o.l || (o.l === 30 && o.k < 0) ? pas('ou') : { t: P.lieu(M, p, o.l, o.c, n, o.k), k: 'ou' }; }, corps;
    if (!o.a) corps = [pas('quoi')]; else {
      var t = P.modele(M, p, e, o)[1], veh = D.ACTIONS[o.a][3] === 'vehicule'; if (t.indexOf('{par}') < 0) t += '{par}';
      corps = remplir(t, { le: f(1), au: f(2), vers: f(3), pres: f(4), quoi: o.q && !veh ? { t: M.quoi[o.q], k: 'quoi' } : pas('quoi'), vehicule: o.q && veh ? { t: M.vehicules[o.q], k: 'vehicule' } : { t: M.pas.quoi, k: 'vehicule', vide: true }, par: { t: o.pl ? M.par.replace('{lieu}', P.lieu(M, p, o.pl, o.pc, 1)) : '', k: 'par' } }, 'quoi');
    }
    var qd = o.m ? remplir(M.moments[o.m][1], { joueur: o.s >= 0 ? { t: P.nom(M, p, o.s), k: 'joueur' } : { t: M.pas.qui, k: 'joueur', vide: true } }, 'quand') : [pas('quand')];
    return { unite: o.u ? { t: M.unites[o.u][0], k: 'qui' } : pas('qui'), corps: corps, quand: qd };
  };
  P.phrase = function (M, p, e, j, o) {
    var m = P.morceaux(M, p, e, j, o), dit = function (l) { return l.map(function (x) { return x.t; }).join(''); }, t = dit(m.corps);
    return { unite: m.unite.t, corps: /\?$/.test(t) ? t : t + '.', quand: dit(m.quand), manque: o.l && P.ou(p, o, j, e) < 0 ? P.lieu(M, p, o.l, o.c, 0, o.k) : '' };
  };
  // « Donne le signal » : ajouté tout seul après les ordres de celui dont on attend le signal ; '' sinon
  P.phraseSignal = function (M, p, e, j) { return P.signale(p, e, j) ? M.signal[p.etapes[e][j].length ? 1 : 0] : ''; };
  // le premier morceau qui manque à un ordre : '' s'il est complet
  P.manque = function (o) { return !o.u ? 'qui' : !o.a ? 'quoi' : D.ACTIONS[o.a][3] && !o.q && (D.ACTIONS[o.a][3] !== 'vehicule' || D.UNITES[o.u][1] === 'inf') ? 'quoi' : D.ACTIONS[o.a][2] && (!o.l || (o.l === 30 && o.k < 0)) ? 'ou' : !o.m || (D.AVEC_JOUEUR.indexOf(o.m) >= 0 && o.s < 0) ? 'quand' : ''; };
  P.nom = function (M, p, j) { return p.joueurs[j].nom || M.sansNom(j + 1); };
  if (typeof module !== 'undefined') module.exports = P;
})(typeof window !== 'undefined' ? window : globalThis);

// Le terrain, dessiné en SVG. P.terrain(M, plan, étape, moi, opts) rend un <svg>. moi = numéro du joueur qui regarde, -1 = tout le monde (le chef).
// Seule l'étape en cours est vive ; les précédentes très pâles ; les suivantes absentes. Les noms passent par textContent.
(function (racine) {
  var P = racine.POSTE, D = P.D, K = 200, M0 = 56, L = D.COL * K, H = D.LIG * K, NS = 'http://www.w3.org/2000/svg', d = racine.document, IMG = 'images/poste-', n0 = 0;
  // modèle : [largeur, rapport hauteur/largeur]
  var MOD = { 'qg': [165, .71], 'caserne': [165, .37], 'usine': [165, .71], 'base-avancee': [165, .773], 'heliport': [160], 'tente-medicale': [150], 'avant-poste': [150], 'bunker': [140], 'tranchee': [150], 'fosse-a-char': [150], 'champ-de-mines': [140], 'muret': [140], 'bombe-cachee': [90], 'barbeles': [140], 'pieges-antichars': [130], 'maison': [100, .875], 'pont': [290, .249], 'drapeau-gris': [118, 1.004], 'drapeau-orange': [118, 1.004], 'drapeau-rouge': [118, 1.004], 'fumigene': [210, .516],
    'ami-debout': [135, .788], 'equipe-mitrailleuse': [150, .527], 'ami-antichar': [135], 'drone-observation': [110], 'equipe-manpads': [140], 'equipe-mortier': [140], 'ami-couche': [135], 'equipe-atgm': [140], 'camion': [120, .6], 'pelleteuse': [120, .577], 'vehicule-leger': [125, .607], 'blinde-m2a3': [130], 'char': [130, .582], 'antiaerien': [130], 'canon-m119': [125], 'helico': [140, .608], 'tos1a': [135] };
  var RAP = {"ami-antichar":0.615,"ami-couche":0.408,"ami-debout":0.785,"antiaerien":0.815,"avant-poste":1.246,"barbeles":0.354,"base-avancee":0.769,"blinde-m2a3":0.592,"bombe-cachee":0.487,"bunker":0.592,"camion":0.6,"canon-m119":0.438,"caserne":0.369,"champ-de-mines":0.438,"char":0.585,"drapeau-gris":1.004,"drapeau-orange":1.004,"drapeau-rouge":1.004,"drone-observation":0.765,"eau":3,"equipe-atgm":0.685,"equipe-manpads":0.631,"equipe-mitrailleuse":0.523,"equipe-mortier":0.654,"fosse-a-char":0.546,"fumigene":0.515,"galets":1,"helico":0.608,"heliport":0.754,"herbe":0.5,"icones":0.6,"maison":0.877,"muret":0.308,"papier":1,"pelleteuse":0.577,"pieges-antichars":0.723,"pont":0.248,"qg":0.708,"sacs-de-sable":0.323,"tente-medicale":0.854,"tos1a":0.638,"tranchee":0.462,"usine":0.708,"vehicule-leger":0.608}; Object.keys(MOD).forEach(function (k) { if (RAP[k]) MOD[k][1] = RAP[k]; }); P.MODELES = MOD;
  function e(n, a, p) { var x = d.createElementNS(NS, n); for (var k in a) x.setAttribute(k, a[k]); if (p) p.appendChild(x); return x; }
  function X(c) { return (c % D.COL + .5) * K; } function Y(c) { return (Math.floor(c / D.COL) + .5) * K; }
  function im(p, m, x, y, w, o) { var r = MOD[m], l = w || r[0], h = l * (r[1] || .75); return e('image', Object.assign({ href: IMG + m + '.webp', x: x - l / 2, y: y - h / 2, width: l, height: h }, o || {}), p); }
  function mot(p, t, x, y, a) { var s = e('text', Object.assign({ x: x, y: y, 'text-anchor': 'middle', 'font-family': 'Bahnschrift,DIN Alternate,Segoe UI,sans-serif' }, a), p); s.textContent = t; return s; }
  // route ou rivière : traits entre cases voisines ; un bout libre va jusqu'au bord de sa case
  function trace(cases) {
    var dans = function (c) { return cases.indexOf(c) >= 0; }, s = '';
    cases.forEach(function (c) { var x = c % D.COL, y = Math.floor(c / D.COL), v = []; if (x < D.COL - 1 && dans(c + 1)) v.push([1, 0]); if (x && dans(c - 1)) v.push([-1, 0]); if (y < D.LIG - 1 && dans(c + D.COL)) v.push([0, 1]); if (y && dans(c - D.COL)) v.push([0, -1]);
      if (v.length === 1) v.push([-v[0][0], -v[0][1]]); if (!v.length) v = [[1, 0], [-1, 0]];
      v.forEach(function (w) { s += 'M' + X(c) + ' ' + Y(c) + 'l' + w[0] * K / 2 + ' ' + w[1] * K / 2; }); }); return s;
  }
  function droite(cases, c) { return (c % D.COL && cases.indexOf(c - 1) >= 0) || (c % D.COL < D.COL - 1 && cases.indexOf(c + 1) >= 0); }
  P.PLACES = [[-46, 58], [48, 58], [48, -34], [-46, -34], [0, 12], [0, 76]];
  P.terrain = function (M, p, etape, moi, opt) {
    // F = la taille des petits textes, pour qu'ils fassent au moins 13 px à l'écran ; opt.large = la largeur affichée, en px
    opt = opt || {}; var F = Math.max(24, Math.min(36, Math.ceil(13.2 * (L + M0) / (opt.large || 760)))), lw = function (t, f) { return Array.from(t).length * f * .6 + 14; }; var id = 'pt' + (++n0), s = e('svg', { viewBox: '0 0 ' + (L + M0) + ' ' + (H + M0), 'class': 'terrain', role: 'img' }), t = e('title', {}, s); t.textContent = M.terrain.replace('{e}', etape === D.SECOURS ? M.secours : (etape + 1) + ', ' + M.etapes[etape]); s.setAttribute('aria-labelledby', id + 't'); t.id = id + 't';
    var defs = e('defs', {}, s), pa = function (n, w, h) { var q = e('pattern', { id: id + n, width: w, height: h, patternUnits: 'userSpaceOnUse' }, defs); e('image', { href: IMG + n + '.webp', width: w, height: h, preserveAspectRatio: 'none' }, q); return 'url(#' + id + n + ')'; };
    if (!opt.papier) e('rect', { width: L + M0, height: H + M0, fill: '#12150e' }, s); var z = e('svg', { x: M0, y: M0, width: L, height: H, viewBox: '0 0 ' + L + ' ' + H }, s); e('rect', { width: L, height: H, fill: pa('herbe', 1600, 800) }, z);
    var ri = trace(p.rivieres), ro = trace(p.routes), ponts = P.ponts(p);
    if (ri) { e('path', { d: ri, fill: 'none', stroke: pa('galets', 200, 200), 'stroke-width': 176, 'stroke-linecap': 'square', 'stroke-linejoin': 'round' }, z); e('path', { d: ri, fill: 'none', stroke: '#2a3330', 'stroke-width': 140, 'stroke-opacity': .55, 'stroke-linejoin': 'round', 'stroke-linecap': 'square' }, z); e('path', { d: ri, fill: 'none', stroke: pa('eau', 200, 400), 'stroke-width': 132, 'stroke-linejoin': 'round', 'stroke-linecap': 'square' }, z); }
    if (ro) { var secs = trace(p.routes.filter(function (c) { return ponts.indexOf(c) < 0; })); e('path', { d: secs, fill: 'none', stroke: '#8f7747', 'stroke-width': 64 }, z); e('path', { d: secs, fill: 'none', stroke: '#b7985f', 'stroke-width': 56 }, z); e('path', { d: secs, fill: 'none', stroke: '#c9ac7c', 'stroke-width': 30, 'stroke-opacity': .55 }, z); }
    ponts.forEach(function (c) { var o = droite(p.routes, c) ? {} : { transform: 'rotate(90 ' + X(c) + ' ' + Y(c) + ')' }; im(z, 'pont', X(c), Y(c), 0, o); });
    var g = 'M'; for (var i = 1; i < D.COL; i++) g += i * K + ' 0V' + H + 'M'; for (i = 1; i < D.LIG; i++) g += '0 ' + i * K + 'H' + L + (i < D.LIG - 1 ? 'M' : ''); e('path', { d: g, stroke: '#fff', 'stroke-opacity': .45, 'stroke-width': 2 }, z);
    // ce que les ordres font bâtir, et ce qui était là au départ ; un chantier de l'étape en cours est à demi transparent
    var avant = P.avant(etape), pris = P.pris(p, etape), etiq = [], bati = p.bases.map(function (b) { return { b: b.b, c: b.c, j: b.j, plein: true }; }), occupe = {};
    P.chantiers(p, etape).forEach(function (c) { if (c.e === etape || avant.indexOf(c.e) >= 0) { if (!bati.some(function (x) { return x.b === c.b && x.c === c.c; })) bati.push({ b: c.b, c: c.c, j: c.j, plein: c.e !== etape }); } });
    p.villages.forEach(function (c) { im(z, 'maison', X(c) - 42, Y(c) - 42); im(z, 'maison', X(c) + 44, Y(c) - 30); occupe[c] = 1; });
    // un ouvrage sans modèle : une plaque avec son nom, sur deux lignes au plus
    function plaque(t, x, y, o) { var g = e('g', o, z), l = [''], w = t.split(' '); w.forEach(function (k) { var i = l.length - 1; if (l[i] && (l[i] + ' ' + k).length > 11 && l.length < 3) l.push(k); else l[i] += (l[i] ? ' ' : '') + k; }); var h = l.length * F * 1.1 + 12; e('rect', { x: x - 94, y: y - h / 2, width: 188, height: h, rx: 5, fill: '#2b2f22', 'fill-opacity': .92, stroke: '#e3e2d6', 'stroke-width': 2 }, g); var n = Math.max.apply(null, l.map(function (k) { return k.length; })); l.forEach(function (k, i) { mot(g, k, x, y - h / 2 + F + 2 + i * F * 1.1, { 'font-size': Math.min(F, 300 / n), 'font-weight': 700, fill: '#f3e6c4' }); }); }
    bati.forEach(function (b) { var m = D.BASES[b.b][2], op = b.plein ? {} : { opacity: .55 }; if (m) im(z, m, X(b.c) - 6, Y(b.c) - (occupe[b.c] ? 0 : 14), 0, op); else plaque(M.bases[b.b], X(b.c), Y(b.c) - (occupe[b.c] ? 0 : 20), op); occupe[b.c] = (occupe[b.c] || 0) + 1; if (b.b === 1) im(z, b.j === D.ENNEMI ? 'drapeau-rouge' : 'drapeau-orange', X(b.c) + 60, Y(b.c) - 52, 96); });
    // zones : seulement celles de l'étape
    p.zones.forEach(function (q) { if (!(q.d >> etape & 1)) return; var c = { 1: '#e8731a', 2: '#e8731a', 3: '#7a1d10', 4: '#a92d17', 5: '#f3e6c4' }[q.z], x = X(q.c) - K / 2 + 6, y = Y(q.c) - K / 2 + 6, f = 'none', w = lw(M.zones[q.z], F);
      if (q.z !== 5 && q.z !== 1) { f = 'url(#' + id + 'h' + q.z + ')'; if (!s.querySelector('#' + id + 'h' + q.z)) { var h = e('pattern', { id: id + 'h' + q.z, width: 28, height: 28, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, defs); e('rect', { width: 10, height: 28, fill: c, 'fill-opacity': .22 }, h); } }
      e('rect', { x: x, y: y, width: K - 12, height: K - 12, fill: f, stroke: c, 'stroke-width': 5, 'stroke-dasharray': '14 8' }, z); etiq.push([p.drapeaux.indexOf(q.c) < 0 ? x + K - 12 - w : x, y, w, c, q.z, q.c]); });
    p.drapeaux.forEach(function (c, k) { if (c < 0) return; var o = !!occupe[c], x = X(c) + (o ? 24 : 6), y = Y(c) - (o ? 56 : 34); im(z, pris[k] ? 'drapeau-orange' : 'drapeau-gris', x, y, o ? 100 : 118); });
    // les trajets : d'abord les étapes passées, très pâles
    var chemin = function (tr) { return [tr.de].concat(tr.via, tr.a).filter(function (c, i, l) { return c >= 0 && (!i || c !== l[i - 1]); }); };
    var fleche = function (cases, dx, dy, col, w, op) { if (cases.length < 2) return; var pts = cases.map(function (c) { return [X(c) + dx, Y(c) + dy]; }), n = pts.length, a = pts[n - 2], b = pts[n - 1], v = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, u = [(b[0] - a[0]) / v, (b[1] - a[1]) / v], r = w * (op > .5 ? 3.4 : 4.2), bout = op > .5 ? 40 : (K / 2 - 4) / Math.max(Math.abs(u[0]), Math.abs(u[1])), f = [b[0] - u[0] * bout, b[1] - u[1] * bout], q = [f[0] - u[0] * r, f[1] - u[1] * r];
      pts[0] = [pts[0][0] + (pts[1][0] - pts[0][0]) * 34 / (Math.hypot(pts[1][0] - pts[0][0], pts[1][1] - pts[0][1]) || 1), pts[0][1] + (pts[1][1] - pts[0][1]) * 34 / (Math.hypot(pts[1][0] - pts[0][0], pts[1][1] - pts[0][1]) || 1)];
      var gr = e('g', { opacity: op }, z), dd = 'M' + pts.slice(0, -1).concat([q]).map(function (k) { return k[0].toFixed(1) + ' ' + k[1].toFixed(1); }).join('L'), po = [[f[0], f[1]], [q[0] - u[1] * r * .62, q[1] + u[0] * r * .62], [q[0] + u[1] * r * .62, q[1] - u[0] * r * .62]].map(function (k) { return k[0].toFixed(1) + ',' + k[1].toFixed(1); }).join(' ');
      if (op > .5) { e('path', { d: dd, fill: 'none', stroke: '#1a1408', 'stroke-width': w + 7, 'stroke-linejoin': 'round' }, gr); e('polygon', { points: po, fill: '#1a1408', stroke: '#1a1408', 'stroke-width': 7, 'stroke-linejoin': 'round' }, gr); } e('path', { d: dd, fill: 'none', stroke: col, 'stroke-width': w, 'stroke-linejoin': 'round' }, gr); e('polygon', { points: po, fill: col }, gr); };
    avant.slice(-1).forEach(function (i) { p.etapes[i].forEach(function (Q, j) { Q.forEach(function (o) { if (o.u) fleche(chemin(P.trajet(p, i, j, o)), 0, 0, '#fff', 9, .5); }); }); });
    // les unités : place au début de l'étape ; l'unité qui bouge a sa flèche
    var pl = P.places(p, etape), un = [], vus = {}; p.joueurs.forEach(function (_, j) { p.etapes[etape][j].forEach(function (o) { if (!o.u) return; var tr = P.trajet(p, etape, j, o); if (vus[j + '-' + o.u]) return; vus[j + '-' + o.u] = 1; if (tr.de < 0 && tr.a < 0 && !(tr.vise >= 0)) return; un.push({ j: j, u: o.u, c: tr.de >= 0 ? tr.de : tr.a >= 0 ? tr.a : tr.vise, tr: tr, o: o }); }); });
    Object.keys(pl).forEach(function (k) { if (vus[k]) return; var q = k.split('-'); un.push({ j: +q[0], u: +q[1], c: pl[k] }); });
    un.sort(function (a, b) { return (a.j === moi) - (b.j === moi); }); var rang = {}, dec = {};
    un.forEach(function (x) { var r = rang[x.c] = (rang[x.c] == null ? -1 : rang[x.c]) + 1; x.p = P.PLACES[r % P.PLACES.length]; });
    // reste sur place : un pointillé fin vers ce qu'elle regarde, sans flèche
    un.forEach(function (x) { if (!x.tr || !(x.tr.vise >= 0) || x.tr.vise === x.c) return; var a = [X(x.c), Y(x.c)], b = [X(x.tr.vise), Y(x.tr.vise)], v = Math.hypot(b[0] - a[0], b[1] - a[1]), k = (v - 46) / v; e('path', { 'class': 'regard', d: 'M' + a.join(' ') + 'L' + (a[0] + (b[0] - a[0]) * k).toFixed(1) + ' ' + (a[1] + (b[1] - a[1]) * k).toFixed(1), fill: 'none', stroke: x.j === moi || moi < 0 ? '#e8731a' : '#e3e2d6', 'stroke-width': 6, 'stroke-dasharray': '6 12', 'stroke-linecap': 'round' }, z); });
    un.forEach(function (x) { if (!x.tr || x.tr.a < 0) return; var cs = chemin(x.tr), k = cs[cs.length - 1], q = dec[k] = (dec[k] || 0) + 1, dy = (q - 1) * 26 - (un.length > 1 ? 13 : 0); fleche(cs, x.j === moi || moi < 0 ? 0 : 14, dy, x.j === moi || moi < 0 ? '#e8731a' : '#e3e2d6', x.j === moi ? 15 : 12, 1); });
    var parCase = {}; un.forEach(function (x) { parCase[x.c] = (parCase[x.c] || 0) + 1; }); var noms = {}; un.forEach(function (x) { var gr = [0, 1.05, .92][parCase[x.c]] || .8, mien = x.j === moi || moi < 0, m = D.UNITES[x.u][3], cx = X(x.c) + x.p[0], cy = Y(x.c) + x.p[1], g = e('g', { 'class': 'pion', 'data-j': x.j, 'data-u': x.u, opacity: x.tr ? 1 : .82 }, z), nom = P.nom(M, p, x.j), h = 0;
      if (m && MOD[m]) { var r = MOD[m]; h = r[0] * gr * (r[1] || .75) / 2; cy = Math.min(cy, Y(x.c) + 88 - h); cx = Math.max(X(x.c) - K / 2 + r[0] * gr / 2, Math.min(X(x.c) + K / 2 - r[0] * gr / 2, cx)); im(g, m, cx, cy, r[0] * gr, mien ? {} : { style: 'filter:grayscale(.75) brightness(1.15)' }); }
      // pas encore de modèle : un pion rond avec le nom court, plus large si le nom est long
      else { var mo = M.unites[x.u][1], lp = Math.max(F * 2.5, lw(mo, F) + 4); h = F * .95; cx = Math.max(X(x.c) - K / 2 + lp / 2, Math.min(X(x.c) + K / 2 - lp / 2, cx)); e('rect', { x: cx - lp / 2, y: cy - h, width: lp, height: 2 * h, rx: h, fill: mien ? '#e8731a' : '#cfcdbf', stroke: '#1a1408', 'stroke-width': 4 }, g); mot(g, mo, cx, cy + F * .33, { 'font-size': F, 'font-weight': 700, fill: '#1a0f02' }); }
      // un seul pseudo par joueur et par case, sous ses pions
      var kn = x.c + '-' + x.j, n = noms[kn] || (noms[kn] = { c: x.c, nom: nom, mien: mien, x: [], bas: 0 }); n.x.push(cx); n.bas = Math.max(n.bas, cy + h); });
    var lignes = {}; Object.keys(noms).forEach(function (k) { var n = noms[k], w = lw(n.nom, F), f = F; if (w > K - 4) { f = F * (K - 18) / (w - 14); f = Math.max(F * .72, f); w = K - 4; } var tx = n.x.reduce(function (a, b) { return a + b; }, 0) / n.x.length; tx = Math.max(w / 2 + 2, Math.min(L - w / 2 - 2, tx)); var l = lignes[n.c] || (lignes[n.c] = []), r = 0; while (l[r] && l[r].some(function (q) { return Math.abs(q[0] - tx) < (q[1] + w) / 2 + 3; })) r++; (l[r] || (l[r] = [])).push([tx, w]); n.l = r; n.w = w; n.f = f; n.tx = tx; });
    Object.keys(noms).forEach(function (k) { var n = noms[k], hh = F * 1.25, bas = Math.max.apply(null, Object.keys(noms).filter(function (q) { return noms[q].c === n.c; }).map(function (q) { return noms[q].bas; })), nb = lignes[n.c].length, y0 = Math.min(H - 2 - nb * (hh + 2), bas - 4), y = y0 + n.l * (hh + 2); n.fin = y + hh; e('rect', { 'class': 'pseudo-pion', x: n.tx - n.w / 2, y: y, width: n.w, height: hh, rx: 4, fill: n.mien ? '#e8731a' : '#12150e', stroke: n.mien ? '#1a0f02' : '#e3e2d6', 'stroke-width': 1.5 }, z); mot(z, n.nom, n.tx, y + F * .97, Object.assign({ 'font-size': n.f, 'font-weight': 700, fill: n.mien ? '#1a0f02' : '#fff' }, Array.from(n.nom).length * n.f * .62 > n.w - 8 ? { textLength: n.w - 10, lengthAdjust: 'spacingAndGlyphs' } : {})); });
    p.etapes[etape].forEach(function (Q) { Q.forEach(function (o) { if (o.a !== D.FUMEE) return; var c = o.via.filter(function (k) { return ponts.indexOf(k) >= 0; })[0]; if (c == null) c = P.ou(p, o, 0, etape); if (c >= 0) im(z, 'fumigene', X(c), Y(c) - 8, 180, { opacity: .8 }); }); });
    // par-dessus tout : les étiquettes des zones et les lettres des drapeaux, dans leur pastille
    etiq.forEach(function (a) { Object.keys(noms).forEach(function (k) { var n = noms[k]; if (n.c === a[5] - D.COL && n.tx + n.w / 2 > a[0]) a[1] = Math.max(a[1], n.fin + 3); }); var cl = a[4] === 2 || a[4] === 1 || a[4] === 5; e('rect', { x: a[0], y: a[1], width: a[2], height: F * 1.35, fill: a[3] }, z); mot(z, M.zones[a[4]], a[0] + a[2] / 2, a[1] + F * 1.03, { 'font-size': F, 'font-weight': 700, fill: cl ? '#1a0f02' : '#fff' }); });
    p.drapeaux.forEach(function (c, k) { if (c < 0) return; var o = !!occupe[c], x = X(c) + (o ? 74 : 72), y = Y(c) - (o ? 34 : 4); e('circle', { cx: x, cy: y, r: F * .78, fill: pris[k] ? '#e8731a' : '#e3e2d6', stroke: '#12150e', 'stroke-width': 4 }, z); mot(z, 'ABCDEFG'.charAt(k), x, y + F * .37, { 'font-size': F * 1.05, 'font-weight': 700, fill: '#12150e' }); });
    if (opt.papier) e('rect', { x: M0, y: M0, width: L, height: H, fill: 'none', stroke: '#5b4a24', 'stroke-width': 4 }, s); var let_ = opt.papier ? { 'font-size': 46, 'font-weight': 700, fill: '#1d1a12' } : { 'font-size': Math.max(38, F), 'font-weight': 700, fill: '#f3e6c4' }; for (i = 0; i < D.COL; i++) mot(s, 'ABCDEFGH'.charAt(i), M0 + (i + .5) * K, 42, let_); for (i = 0; i < D.LIG; i++) mot(s, String(i + 1), 28, M0 + (i + .5) * K + 14, let_);
    return s;
  };
})(typeof window !== 'undefined' ? window : globalThis);

// B1 : le dossier du chef. Chaque morceau souligné d'une phrase ouvre une liste à icônes. Tout s'écrit avec textContent.
// P.chef(ui, plan) l'ouvre. ui = les petits outils de poste.js. Le plan en cours est gardé dans ce navigateur seulement.
(function (racine) {
  var P = racine.POSTE, D = P.D, M = P.MOTS, C = M.chefs, d = document, CLE = 'defilade-poste', ui, el, bouton, plan, joueur = 0, etape = 0, boite, liste = null, garde = true, dernier = '', ligne = null, alerte = null;
  // --- le brouillon ---
  P.brouillon = { lire: function () { try { var s = localStorage.getItem(CLE), r = s && P.lire(s); return r && r.plan ? r.plan : null; } catch (e) { return null; } }, ecrire: function (p) { try { localStorage.setItem(CLE, P.coder(p)); return true; } catch (e) { return false; } }, effacer: function () { try { localStorage.removeItem(CLE); } catch (e) { } } };
  P.vide = function () { var e = []; for (var i = 0; i < D.ETAPES; i++) e.push([[], []]); return { version: D.VERSION.slice(), mode: 1, camp: 1, titre: '', joueurs: [{ nom: '', role: 1 }, { nom: '', role: 2 }], routes: [], rivieres: [], villages: [], drapeaux: Array.apply(null, Array(D.DRAPEAUX)).map(function () { return -1; }), bases: [], zones: [], etapes: e }; };
  P.estVide = function (p) { return P.coder(p) === P.coder(P.vide()); };
  function neuf() { return { u: 0, a: 0, q: 0, l: 0, c: -1, k: -1, m: 0, s: -1, pl: 0, pc: -1, dep: -1, via: [] }; }
  function garder() { if (P.estVide(plan)) { P.brouillon.effacer(); garde = true; } else garde = P.brouillon.ecrire(plan); var x = boite.querySelector('.garde'); if (x) x.textContent = garde ? C.garde : C.pasGarde; }
  // --- une question, par-dessus la page ---
  function demander(texte, oui, non, f) {
    var b = el('dialog', 'question', null, el('p', 'p-fort', texte)), avant = d.activeElement, o = bouton('grand', oui, function () { b.close(); f(); }), n = bouton('lien', non, function () { b.close(); }); b.appendChild(el('p', 'boutons', null, o, n)); boite.appendChild(b);
    b.addEventListener('close', function () { b.remove(); if (avant && avant.isConnected) avant.focus({ preventScroll: true }); }); b.showModal(); n.focus();
  }
  P.demander = function (u, t, oui, non, f) { ui = u; el = u.el; bouton = u.bouton; boite = u.boite; demander(t, oui, non, f); };
  // un message sur un ordre se montre sous sa ligne ; il part au changement suivant
  function alerter(t) { alerte = t && ligne ? { j: joueur, e: ligne[0], r: ligne[1], t: t } : null; }
  function dire(t) { var x = boite.querySelector('.dire'); if (x) { x.textContent = ''; x.textContent = t || ''; } }
  // --- les listes à icônes ---
  function fermer(rend) { if (!liste) return; var l = liste; liste = null; l.b.remove(); if (l.ancre.isConnected) { l.ancre.setAttribute('aria-expanded', 'false'); if (rend !== false) l.ancre.focus({ preventScroll: true }); } }
  function poser(ancre, b) {
    boite.appendChild(b); ancre.setAttribute('aria-expanded', 'true'); liste = { b: b, ancre: ancre }; var r = ancre.getBoundingClientRect(), al = ancre.closest('li') && ancre.closest('li').querySelector('.p-alerte'); if (al) r = { left: r.left, right: r.right, top: r.top, bottom: Math.max(r.bottom, al.getBoundingClientRect().bottom) }; var z = boite.getBoundingClientRect(), H = innerHeight, l = b.offsetWidth, bas = H - r.bottom - 14, haut = r.top - 14, dessous = bas >= Math.min(b.scrollHeight, 340) || bas >= haut;
    b.style.maxHeight = Math.max(200, dessous ? bas : haut) + 'px'; b.style.left = Math.max(6, Math.min(r.left - z.left, z.width - l - 6)) + 'px'; b.style.top = (dessous ? r.bottom - z.top + 6 : r.top - z.top - Math.min(b.scrollHeight + 4, Math.max(200, haut)) - 6) + 'px';
    b.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); return fermer(); } if (e.key === 'Tab') { return fermer(); }
      var t = Array.prototype.slice.call(b.querySelectorAll('button:not(:disabled)')), i = t.indexOf(d.activeElement), col = b.classList.contains('cases') ? 0 : getComputedStyle(b.querySelector('.p-choix')).gridTemplateColumns.split(' ').length, v = null;
      if (b.classList.contains('cases')) { var c = +d.activeElement.getAttribute('data-c'), pas = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: D.COL, ArrowUp: -D.COL }[e.key]; if (pas) { for (var n = c + pas; n >= 0 && n < D.COL * D.LIG; n += pas) { if (Math.abs(pas) === 1 && Math.floor(n / D.COL) !== Math.floor(c / D.COL)) break; var q = b.querySelector('[data-c="' + n + '"]:not(:disabled)'); if (q) { v = q; break; } } if (!v) v = d.activeElement; } }
      else v = { ArrowRight: t[i + 1], ArrowLeft: t[i - 1], ArrowDown: t[Math.min(t.length - 1, i + col)], ArrowUp: t[Math.max(0, i - col)] }[e.key];
      if (e.key === 'Home') v = t[0]; if (e.key === 'End') v = t[t.length - 1]; if (/^(Arrow|Home|End)/.test(e.key)) e.preventDefault(); if (v) v.focus();
    });
    (b.querySelector('[aria-current]') || b.querySelector('button:not(:disabled)') || b).focus({ preventScroll: true });
  }
  function icone(n) { var i = D.icones().indexOf(n); if (i < 0) return null; var x = el('span', 'p-ico'); x.style.backgroundPosition = -(i % 10) * 48 + 'px ' + -Math.floor(i / 10) * 32 + 'px'; return x; }
  // groupes : [{ t: titre ou '', l: [{ v, t, i: icône, pale }] }]
  function ouvrirListe(ancre, titre, groupes, actuel, choix) {
    fermer(false); var b = el('div', 'p-liste', null, el('p', 'liste-titre', titre)); b.setAttribute('role', 'dialog'); b.setAttribute('aria-label', titre);
    groupes.filter(function (g) { return g.l.length; }).forEach(function (g) { if (g.t) b.appendChild(el('p', 'famille', g.t)); var z = el('div', 'p-choix'); g.l.forEach(function (x) { var k = bouton(x.pale ? 'pale' : '', null, function () { fermer(); choix(x.v); }); if (x.i) k.appendChild(icone(x.i) || el('span', 'p-ico rien')); k.appendChild(el('span', '', x.t)); if (x.v === actuel) k.setAttribute('aria-current', 'true'); z.appendChild(k); }); b.appendChild(z); });
    poser(ancre, b);
  }
  P.ouvrirListe = ouvrirListe;
  function ouvrirCases(ancre, titre, permis, actuel, choix) {
    fermer(false); var b = el('div', 'p-liste cases', null, el('p', 'liste-titre', titre)), g = el('div', 'p-grille'); b.setAttribute('role', 'dialog'); b.setAttribute('aria-label', titre);
    for (var c = 0; c < D.COL * D.LIG; c++) (function (c) { var k = bouton('', D.nomCase(c), function () { fermer(); choix(c); }); k.setAttribute('data-c', c); k.disabled = !!permis && permis.indexOf(c) < 0; if (c === actuel) k.setAttribute('aria-current', 'true'); g.appendChild(k); })(c); b.appendChild(g); poser(ancre, b);
  }
  addEventListener('pointerdown', function (e) { if (liste && !liste.b.contains(e.target) && !liste.ancre.contains(e.target)) fermer(false); });
  function familles(L, fam, mots, ico) { var o = [], g = {}; L.forEach(function (v) { var f = fam(v); if (!g[f]) { g[f] = { t: M.familles[f] || '', l: [] }; o.push(g[f]); } g[f].l.push({ v: v, t: mots(v), i: ico && ico(v) }); }); return o; }
  // --- remettre d'accord : ce qui n'est plus possible redevient « à choisir » ; rien n'est deviné ---
  function accorder(o, e, r) {
    var dit = ''; if (o.u && !(D.UNITES[o.u][0] & D.bit(plan.camp))) o.u = 0;
    if (o.a && o.u && !D.peut(o.a, o.u, plan.camp)) { o.a = 0; dit = C.pasOrdre; }
    if (!o.a) { o.q = 0; o.l = 0; o.c = o.k = o.pc = -1; o.pl = 0; } else {
      if (!D.ACTIONS[o.a][3] || (o.q && o.u && D.quoi(o, plan.mode, plan.camp).indexOf(o.q) < 0)) o.q = 0;
      if (o.l && o.u && D.lieux(o, e, plan.mode, plan.camp).indexOf(o.l) < 0) { o.l = 0; o.c = o.k = -1; dit = dit || C.pasLieu; }
      if (D.PASSAGE.indexOf(o.a) < 0) { o.pl = 0; o.pc = -1; }
    }
    if (o.m && D.moments(plan.mode, r).indexOf(o.m) < 0) o.m = 0; if (D.AVEC_JOUEUR.indexOf(o.m) < 0) o.s = -1; if (o.s >= plan.joueurs.length) o.s = -1; if (o.k >= plan.joueurs.length) { o.k = -1; o.l = 0; } return dit;
  }
  function toutAccorder() { plan.etapes.forEach(function (E, e) { E.forEach(function (L) { L.forEach(function (o, r) { accorder(o, e, r); }); }); }); plan.bases = plan.bases.filter(function (b) { return (b.j < plan.joueurs.length || b.j === D.ENNEMI) && (D.BASES[b.b][3] & D.bit(plan.camp) || b.j === D.ENNEMI) && (!D.BASES[b.b][6] || plan.mode === D.ESCARMOUCHE); }); }
  function combien(f) { var n = 0; plan.etapes.forEach(function (E) { E.forEach(function (L, j) { L.forEach(function (o) { if (f(o, j)) n++; }); }); }); return n; }
  // --- changer un morceau ---
  function morceau(k, e, r, ancre) {
    ligne = [e, r]; var o = plan.etapes[e][joueur][r]; if (!o.u && ['quoi', 'chose', 'vehicule', 'ou', 'par'].indexOf(k) >= 0) k = 'qui';
    var fin = function (dit, suite) { var x = accorder(o, e, r) || dit || ''; alerter(x); rendre(); var b = boite.querySelector('[data-m="' + e + '-' + r + '-' + (suite || k) + '"]') || boite.querySelector('[data-m^="' + e + '-' + r + '-"]'); if (b) b.focus({ preventScroll: true }); return b; };
    // un ordre qui n'est pas fini : la liste suivante s'ouvre toute seule
    var enchaine = function (dit) { accorder(o, e, r); var m = P.manque(o), b = fin(dit, m === 'quoi' && o.a ? (D.ACTIONS[o.a][3] === 'vehicule' ? 'vehicule' : 'quoi') : m || k); if (m && b) morceau(m === 'quoi' && o.a ? 'chose' : m === 'quand' && o.m ? 'joueur' : m, e, r, b); };
    if (k === 'qui') return ouvrirListe(ancre, C.titres.qui, familles(D.unites(plan.camp), function (u) { return D.UNITES[u][1]; }, function (u) { return M.unites[u][0]; }, function (u) { return D.UNITES[u][2]; }), o.u, function (v) { var a = o.a; o.u = v; var dit = a && !D.peut(a, v, plan.camp) ? C.pasOrdre : ''; enchaine(dit); });
    if (k === 'quoi') { var L = D.actions(o.u, plan.camp); return ouvrirListe(ancre, C.titres.quoi, familles(L, function (a) { return D.ACTIONS[a][0]; }, function (a) { return P.modele(M, plan, e, { u: o.u, a: a, l: 0 })[0]; }, function (a) { return D.ACTIONS[a][1]; }), o.a, function (v) { var l = o.l; if (v !== o.a) o.q = 0; o.a = v; if (v === 20 && D.UNITES[o.u][1] !== 'inf') o.q = 0; var dit = l && D.lieux(o, e, plan.mode, plan.camp).indexOf(l) < 0 ? C.pasLieu : ''; if (D.ACTIONS[v][3] && !o.q && D.quoi(o, plan.mode, plan.camp).length) { accorder(o, e, r); var b = fin(dit, D.ACTIONS[v][3] === 'vehicule' ? 'vehicule' : 'quoi'); return morceau('chose', e, r, b); } enchaine(dit); }); }
    if (k === 'vehicule') k = 'chose';
    if (k === 'chose') { var s = D.ACTIONS[o.a][3]; return ouvrirListe(ancre, C.titres[s], [{ t: '', l: D.quoi(o, plan.mode, plan.camp).map(function (q) { return { v: q, t: s === 'vehicule' ? M.unites[q][0] : M.bases[q], i: s === 'vehicule' ? D.UNITES[q][2] : D.BASES[q][1] }; }) }], o.q, function (v) { o.q = v; k = s === 'vehicule' ? 'vehicule' : 'quoi'; enchaine(); }); }
    if (k === 'ou') return lieu(ancre, C.titres.ou, D.lieux(o, e, plan.mode, plan.camp), o.l, o.c, function (l, c) { o.l = l; o.c = c; o.k = -1; if (l === 30) { var A = autres(); if (A.length === 1) o.k = A[0]; else { var b = fin('', 'ou'); return joueurs(b, o.k, function (v) { o.k = v; enchaine(); }); } } enchaine(); });
    if (k === 'par') return lieu(ancre, C.titres.par, [0].concat(Object.keys(D.LIEUX).map(Number).filter(function (l) { return D.PASSAGES.indexOf(D.LIEUX[l][0]) >= 0; })), o.pl, o.pc, function (l, c) { o.pl = l; o.pc = c; o.via = []; fin(); });
    if (k === 'quand') return ouvrirListe(ancre, C.titres.quand, familles(D.moments(plan.mode, r), function (m) { return D.MOMENTS[m]; }, function (m) { return M.moments[m][0]; }), o.m, function (v) { o.m = v; o.s = -1; if (D.AVEC_JOUEUR.indexOf(v) >= 0) { var A = autres(); if (A.length === 1) o.s = A[0]; } enchaine(); });
    if (k === 'joueur') return joueurs(ancre, o.s, function (v) { o.s = v; fin(); });
  }
  function autres() { return plan.joueurs.map(function (_, i) { return i; }).filter(function (i) { return i !== joueur; }); }
  function joueurs(ancre, actuel, f) { ouvrirListe(ancre, C.titres.joueur, [{ t: '', l: autres().map(function (i) { return { v: i, t: P.nom(M, plan, i) }; }) }], actuel, f); }
  // un lieu, puis laquelle s'il y en a plusieurs ; pâle = pas encore posé sur le terrain
  function lieu(ancre, titre, L, l, c, f) {
    var fam = function (x) { return !x ? 'z' : { drapeau: 'ldra', base: 'lbat', joueur: 'lautre', case: 'lautre' }[D.LIEUX[x][0]] || 'lter'; }, la = function (x) { return !x || x === 30 || D.LIEUX[x][0] === 'case' || (x === 7 ? P.ponts(plan).length : x === 8 ? plan.routes.length : P.ou(plan, { l: x, c: -1 }, joueur, D.SECOURS) >= 0); };
    var gr = familles(L, fam, function (x) { return x ? M.lieux[x][0] : C.sansPassage; }), ordre = { z: 0, lautre: 1, ldra: 2, lter: 3, lbat: 4 }; gr.forEach(function (g) { g.l.forEach(function (x) { x.pale = !la(x.v); }); g.n = ordre[fam(g.l[0].v)]; }); gr.sort(function (a, b) { return a.n - b.n; });
    var pris = function (v) {
      if (!v || v === 30) return f(v, -1); var x = D.LIEUX[v], ou = x[0] === 'case' ? null : x[0] === 'pont' ? P.ponts(plan) : x[0] === 'route' ? plan.routes : P.combien(plan, v) > 1 ? places(v) : []; if (ou && !ou.length) { if (x[2]) { alerter(C.pasPose); rendre(); var b = boite.querySelector('[data-m="' + ligne.join('-') + '-ou"]'); if (b) b.focus({ preventScroll: true }); return; } return f(v, -1); } if (ou && ou.length === 1) return f(v, x[2] ? ou[0] : -1);
      ouvrirCases(ancre, L.length === 1 ? titre : M.lieux[v][0], ou, v === l ? c : -1, function (k) { f(v, k); });
    };
    // un seul lieu possible, une case : la grille tout de suite
    if (L.length === 1 && D.LIEUX[L[0]] && D.LIEUX[L[0]][0] === 'case') pris(L[0]); else ouvrirListe(ancre, titre, gr, l, pris);
  }
  function places(l) { var x = D.LIEUX[l], r = []; if (x[0] === 'village') return plan.villages; if (x[0] === 'zone') plan.zones.forEach(function (z) { if (z.z === x[1]) r.push(z.c); }); else { plan.bases.forEach(function (b) { if (b.b === x[1] && b.j !== D.ENNEMI) r.push(b.c); }); P.chantiers(plan, D.SECOURS).forEach(function (b) { if (b.b === x[1]) r.push(b.c); }); } return r; }
  // --- les tampons ---
  function changerCamp(v) { var f = function () { plan.camp = v; toutAccorder(); rendre('camp'); }; if (combien(function (o) { return o.u && !(D.UNITES[o.u][0] & D.bit(v)); })) demander(C.autreCamp, C.continuer, C.garderPlan, f); else f(); }
  function changerMode(v) { plan.mode = v; if (D.campsDuMode(v).indexOf(plan.camp) < 0) { var f = function () { plan.camp = 1; toutAccorder(); rendre('camp'); dire(C.pasCamp); }; f(); } else { toutAccorder(); rendre('mode'); } }
  function changerNombre(n) {
    var k = plan.joueurs.length, f = function () { while (plan.joueurs.length < n) { plan.joueurs.push({ nom: '', role: D.ROLES[plan.joueurs.length % D.ROLES.length] }); plan.etapes.forEach(function (E) { E.push([]); }); } plan.joueurs.length = n; plan.etapes.forEach(function (E) { E.length = n; }); if (joueur >= n) joueur = n - 1; toutAccorder(); rendre('nombre'); };
    if (n < k && combien(function (o, j) { return j >= n; })) demander(C.moinsJoueurs, C.continuer, C.garderPlan, f); else f();
  }
  function tampon(k, t, aide, f) { var b = bouton('tampon', t, function () { f(b); }); b.title = aide; b.setAttribute('aria-label', t + '. ' + aide); b.setAttribute('aria-haspopup', 'dialog'); b.setAttribute('data-m', k); return b; }
  P.role = function (p, r) { return r === 5 && p.camp === D.REBELLES ? M.role5rebelles : M.roles[r]; };
  // --- le lien ---
  function adresse() { return location.href.split('#')[0] + '#' + P.coder(plan); }
  function pasFini() { for (var e = 0; e < D.ETAPES; e++) for (var j = 0; j < plan.joueurs.length; j++) for (var r = 0; r < plan.etapes[e][j].length; r++) if (P.manque(plan.etapes[e][j][r])) return C.pasFini.replace('{étape}', e === D.SECOURS ? M.secours.toLowerCase() : e + 1).replace('étape plan', 'plan').replace('{joueur}', function () { return P.nom(M, plan, j); }); return ''; }
  function copier() {
    var a = adresse(), dit = function (t) { var x = boite.querySelector('.copie'); x.replaceChildren(); [t, pasFini()].filter(Boolean).forEach(function (k, i) { x.appendChild(el('span', i ? 'manque' : 'p-fort', k)); }); return x; }, rate = function () { var x = dit(C.refusee), i = el('input', 'adresse'); i.value = a; i.readOnly = true; i.setAttribute('aria-label', C.copier); x.appendChild(i); i.focus(); i.select(); };
    dernier = a; try { navigator.clipboard.writeText(a).then(function () { dit(C.copie); }, rate); } catch (e) { rate(); }
  }
  // --- dessiner la page ---
  function phrase(e, r) {
    var o = plan.etapes[e][joueur][r], m = P.morceaux(M, plan, e, joueur, o), p = el('p', 'p-phrase'), met = function (x) { var b = bouton('mor' + (x.vide ? ' vide' : ''), x.t, function () { etape = e; morceau(x.k === 'quoi' && x.vide && o.a ? 'chose' : x.k, e, r, b); }); b.setAttribute('data-m', e + '-' + r + '-' + x.k); b.setAttribute('aria-haspopup', 'dialog'); b.setAttribute('aria-label', C.changer.replace('{morceau}', x.t.trim())); p.appendChild(b); }, t = function (s) { p.appendChild(d.createTextNode(s)); };
    met(m.unite); t('\u00a0: '); m.corps.forEach(function (x) { var s = x.t; if (/^ /.test(s)) { t(' '); s = s.slice(1); } var fin = / $/.test(s); if (s.trim()) met({ t: s.trim(), k: x.k, vide: x.vide }); if (fin) t(' '); });
    if (D.PASSAGE.indexOf(o.a) >= 0 && !o.pl) { t(' '); var pb = bouton('mor plus', C.parVide, function () { etape = e; morceau('par', e, r, pb); }); pb.setAttribute('data-m', e + '-' + r + '-par'); pb.setAttribute('aria-haspopup', 'dialog'); p.appendChild(pb); }
    t(m.corps[m.corps.length - 1].vide || pb ? ' ' : '. '); m.quand.forEach(function (x) { var s = x.t; if (/^ /.test(s)) { t(' '); s = s.slice(1); } var fin = / $/.test(s); if (s.trim()) met({ t: s.trim(), k: x.k, vide: x.vide }); if (fin) t(' '); });
    var x = bouton('retirer', '×', function () { plan.etapes[e][joueur].splice(r, 1); plan.etapes[e][joueur].forEach(function (o, i) { accorder(o, e, i); }); etape = e; rendre('plus' + e); }); x.title = C.enlever; x.setAttribute('aria-label', C.enlever); var li = el('div', 'ordre', null, p, x);
    if (alerte && alerte.j === joueur && alerte.e === e && alerte.r === r) { var al = el('p', 'manque p-alerte', alerte.t); al.setAttribute('role', 'alert'); li.appendChild(al); } else if (P.manque(o)) li.appendChild(el('p', 'manque', C.ordrePasFini));
    if (o.l && o.l !== 30 && P.ou(plan, o, joueur, e) < 0) li.appendChild(el('p', 'manque', null, el('span', '', C.pasPose + ' '), bouton('lien petit-lien', C.ouvrirTerrain, function () { etape = e; agrandir(); }))); return li;
  }
  function uneEtape(e) {
    var L = plan.etapes[e][joueur], s = el('li', 'p-pas' + (e === etape ? ' p-ici' : '') + (e === D.SECOURS ? ' secours' : '')), h = bouton('titre-etape', (e === D.SECOURS ? M.secours : M.etape(e + 1) + '. ' + M.etapes[e]), function () { etape = e; rendre('etape' + e); }); h.setAttribute('data-m', 'etape' + e); if (e === etape) h.setAttribute('aria-current', 'step'); s.appendChild(el('h2', '', null, h));
    L.forEach(function (o, r) { s.appendChild(phrase(e, r)); }); var sg = P.phraseSignal(M, plan, e, joueur); if (sg) s.appendChild(el('p', 'p-phrase signal', sg)); if (!L.length && !sg) s.appendChild(el('p', 'p-phrase rien', C.vide));
    if (L.length < D.ORDRES_MAX) { var b = bouton('ajouter', C.ajouter, function () { var o = neuf(); if (L.length) o.m = D.ENSUITE; L.push(o); etape = e; rendre(); var a = boite.querySelector('[data-m="' + e + '-' + (L.length - 1) + '-qui"]'); a.focus({ preventScroll: true }); morceau('qui', e, L.length - 1, a); }); b.setAttribute('data-m', 'plus' + e); s.appendChild(b); } return s;
  }
  function onglets() { var z = el('div', 'joueurs'); z.setAttribute('role', 'group'); plan.joueurs.forEach(function (j, i) { var b = bouton(i === joueur ? 'p-ici' : '', null, function () { joueur = i; rendre('joueur' + i); }); b.appendChild(el('b', '', P.nom(M, plan, i))); b.appendChild(el('span', '', P.role(plan, j.role))); b.setAttribute('data-m', 'joueur' + i); b.setAttribute('aria-pressed', i === joueur ? 'true' : 'false'); z.appendChild(b); }); return z; }
  function champ(nom, v, max, f, c) { var i = el('input', c), l = el('label', 'champ', null, el('span', '', nom), i); i.value = v; i.autocomplete = 'off'; i.spellcheck = false; i.addEventListener('input', function () { f(P.net(i.value, max)); garder(); }); i.addEventListener('change', function () { i.value = P.net(i.value, max); }); return l; }
  function exemple(c) { return bouton(c, C.exemple, function () { var f = function () { plan = JSON.parse(JSON.stringify(P.EXEMPLE)); joueur = etape = 0; rendre('joueur0'); }; if (P.estVide(plan)) f(); else demander(C.prendreExemple, C.continuer, C.garderPlan, f); }); }
  function agrandir() { P.agrandir(ui, plan, { joueur: joueur, etape: etape, garder: garder, retour: function (e) { etape = e; rendre('agrandir'); } }); }
  function dessin() { var w = Math.min(boite.clientWidth, 1504); return P.terrain(M, plan, etape, joueur, { large: w > 860 ? Math.min(w * .46, Math.max(480, (innerHeight - 208) * 1.318)) : w * .9 }); }
  function rendre(ou) {
    if (alerte && ou) alerte = null;
    var y = scrollY, n = plan.joueurs.length, J = plan.joueurs[joueur]; fermer(false);
    var titre = champ(C.titre, plan.titre, D.TITRE_MAX, function (v) { plan.titre = v; }, 'nom-mission'), pseudo = champ(C.pseudo, J.nom, D.NOM_MAX, function (v) { J.nom = v; boite.querySelector('.joueurs').replaceWith(onglets()); boite.querySelector('.terrain').replaceWith(dessin()); }, 'pseudo'); titre.querySelector('input').placeholder = M.sansTitre; pseudo.querySelector('input').placeholder = M.sansNom(joueur + 1);
    var role = bouton('p-choisir', P.role(plan, J.role), function () { ouvrirListe(role, C.role, [{ t: '', l: D.ROLES.map(function (r) { return { v: r, t: P.role(plan, r) }; }) }], J.role, function (v) { J.role = v; rendre('role'); }); }); role.setAttribute('data-m', 'role'); role.setAttribute('aria-haspopup', 'dialog'); role.setAttribute('aria-label', C.role + '\u00a0: ' + P.role(plan, J.role));
    var simple = function (L, mots) { return [{ t: '', l: L.map(function (v) { return { v: v, t: mots(v) }; }) }]; }, ol = el('ol', 'pas-a-pas'); for (var e = 0; e < D.ETAPES; e++) ol.appendChild(uneEtape(e));
    var gauche = el('div', 'volet gauche', null, el('h2', '', C.ordre), titre, el('p', 'tampons', null,
      tampon('mode', M.modes[plan.mode], C.changeMode, function (b) { ouvrirListe(b, C.changeMode, simple(D.MODES, function (v) { return M.modes[v]; }), plan.mode, changerMode); }),
      tampon('camp', M.camps[plan.camp], C.changeCamp, function (b) { ouvrirListe(b, C.changeCamp, simple(D.campsDuMode(plan.mode), function (v) { return M.camps[v]; }), plan.camp, changerCamp); }),
      tampon('nombre', M.joueurs(n), C.changeNombre, function (b) { ouvrirListe(b, C.changeNombre, simple([2, 3, 4], M.joueurs), n, changerNombre); })), n === 4 && el('p', 'p-petit centre', C.quatre), el('div', 'qui-est', null, pseudo, el('div', 'champ', null, el('span', '', C.role), role)), ol);
    var copie_ = ui.ruban(C.copier, copier, 'cachet'); copie_.disabled = !combien(function (o) { return o.u || o.a; }); var agr = bouton('lien bout', C.agrandir, agrandir); agr.setAttribute('data-m', 'agrandir'); var dit = el('p', 'dire'); dit.setAttribute('role', 'status'); var copie = el('p', 'copie'); copie.setAttribute('role', 'status');
    var droite = el('div', 'volet droite', null, el('div', 'feuille', null, dessin()), P.agrandir && el('p', 'boutons', null, agr), dit, P.estVide(plan) && el('p', 'boutons', null, exemple('grand')), copie_, copie, el('p', 'p-petit centre', C.lisible), el('p', 'boutons', null, !P.estVide(plan) && exemple('lien'), !P.estVide(plan) && bouton('lien', C.effacer, function () { demander(C.effacerQuestion, C.effacerOui, C.garderPlan, function () { plan = P.vide(); joueur = etape = 0; rendre('joueur0'); }); })), el('p', 'p-petit garde centre', C.garde), ui.version(plan));
    ui.pose(el('section', 'dossier', null, el('p', 'accroche', M.vide + ' ' + M.sans), onglets(), el('div', 'volets p-papier', null, gauche, droite))); garder(); scrollTo(0, y); if (ou) { var x = boite.querySelector('[data-m="' + ou + '"]'); if (x) x.focus({ preventScroll: true }); }
  }
  P.chef = function (u, p) { ui = u; el = u.el; bouton = u.bouton; boite = u.boite; plan = p || P.brouillon.lire() || P.vide(); joueur = etape = 0; rendre(); };
  P.etatChef = function () { return { plan: plan, joueur: joueur, etape: etape, lien: dernier, liste: !!liste }; };
})(window);

// B2 : le terrain agrandi. On choisit un outil, puis on clique la case (au clavier : flèches et Entrée).
// P.agrandir(ui, plan, { joueur, etape, garder, retour, lieu }) : le même plan que le dossier du chef, changé sur place.
(function (racine) {
  var P = racine.POSTE, D = P.D, M = P.MOTS, C = M.chefs, T = C.terrain, d = document, N = D.COL * D.LIG, DRA = [2, 3, 4, 5, 16, 17, 18], ui, el, bouton, plan, opt, etape, outil, choix, depart, passe, tab, film = null;
  var ICO = { unite: 'M12 3a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM7 11h10l1 6h-3v5h-2.500v-4h-1v4H9v-5H6z', route: 'M8 3h3v4h2V3h3l5 18h-8v-4h-2v4H3zM11 9v5h2V9z', riviere: 'M2 6q3-3 5 0t5 0 5 0 5 0v3q-3 3-5 0t-5 0-5 0-5 0zM2 14q3-3 5 0t5 0 5 0 5 0v3q-3 3-5 0t-5 0-5 0-5 0z', village: 'M1 12l6-5 6 5v8H1zM12 9l5-4 6 4.500V20h-8v-8.500z', drapeau: 'M5 2h2v1l13 5-13 5v9H5z', base: 'M2 9l10-6 10 6v2H2zM3 12h18v9h-6v-5H9v5H3z', fleche: 'M2 10h12V5l8 7-8 7v-5H2z', zone: 'M2 4h20v16H2zm2 2v4l4-4zm7 0-7 7v4L15 6zm7 0L6 18h4L20 8V6zm2 5-7 7h4l3-3z', gomme: 'M14 3l7 7-9 9H7l-4-4zM10 9l-5 6 3 2h3l3-3zM3 20h18v2H3z', annuler: 'M9 3v5h4a7 7 0 0 1 0 14H6v-3h7a4 4 0 0 0 0-8H9v5L2 9.500z' };
  function icone(n) { var s = d.createElementNS('http://www.w3.org/2000/svg', 'svg'), p = d.createElementNS(s.namespaceURI, 'path'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); p.setAttribute('d', ICO[n]); p.setAttribute('fill-rule', 'evenodd'); s.appendChild(p); return s; }
  // --- ce qu'il y a sur une case, et ce qu'un ordre peut en dire ---
  P.lieuxEn = function (p, c, j) {
    var r = []; p.drapeaux.forEach(function (x, i) { if (x === c) r.push(DRA[i]); }); var bat = function (b, k) { if (k === D.ENNEMI || (b === 1 && k !== j)) return; r.push(b === 1 ? 1 : b === 2 ? 13 : 32 + b); }; p.bases.forEach(function (b) { if (b.c === c) bat(b.b, b.j); }); P.chantiers(p, D.SECOURS).forEach(function (b) { if (b.c === c) bat(b.b, b.j); });
    if (p.villages.indexOf(c) >= 0) r.push(6); if (P.ponts(p).indexOf(c) >= 0) r.push(7); p.zones.forEach(function (z) { if (z.c === c) r.push({ 1: 15, 2: 10, 3: 19, 4: 11, 5: 9 }[z.z]); }); if (p.routes.indexOf(c) >= 0) r.push(8); r.push(12); return r.filter(function (x, i) { return r.indexOf(x) === i; });
  };
  function contenu(c) { var L = P.lieuxEn(plan, c, -1).filter(function (l) { return l !== 12; }).map(function (l) { return M.lieux[l][0]; }); plan.bases.forEach(function (b) { if (b.b === 1 && b.c === c) L.push(M.bases[1] + ', ' + (b.j === D.ENNEMI ? T.ennemi : P.nom(M, plan, b.j))); }); if (plan.rivieres.indexOf(c) >= 0 && plan.routes.indexOf(c) < 0) L.push(T.outils.riviere); return (L.length ? T.case : T.caseVide).replace('{case}', D.nomCase(c)).replace('{contenu}', function () { return L.join(', '); }); }
  // les ordres dont le lieu n'est pas sur le terrain
  function perdus() { var n = 0; plan.etapes.forEach(function (E, e) { E.forEach(function (L, j) { L.forEach(function (o) { if (o.u && o.a && o.l && (o.l !== 30) && P.ou(plan, o, j, e) < 0) n++; if (o.pl && P.ou(plan, { l: o.pl, c: o.pc }, j, e) < 0) n++; }); }); }); return n; }
  // un refus en rouge ; ce que l'ordre devient, avec « Annuler » à côté
  function dire(t) { var x = ui.boite.querySelector('.dire'); if (!x) return; var ok = t && t.devient; x.classList.toggle('bien', !!ok); x.textContent = ok || t || ''; if (ok) x.appendChild(bouton('lien petit-lien', T.outils.annuler, annuler)); }
  function aide() { return !outil ? T.aide.rien : outil === 'fleche' ? T.aide.fleche : outil === 'gomme' ? T.aide.gomme : T.aide.poser; }
  // un changement : gardé pour « Annuler », seulement s'il change vraiment quelque chose
  function change(f, c) { var avant = P.coder(plan), p0 = perdus(), dit = f() || '', apres = P.coder(plan); if (apres !== avant) { passe.push(avant); if (passe.length > 60) passe.shift(); opt.garder(); if (perdus() > p0) dit = T.lieuPerdu; } rendre(); if (c >= 0) case_(c).focus({ preventScroll: true }); dire(dit); }
  function annuler() { var x = passe.pop(); if (!x) return; var r = P.lire(x).plan; if (r) Object.keys(plan).forEach(function (k) { plan[k] = r[k]; }); depart = -1; opt.garder(); rendre(); vise('[data-o="annuler"]'); }
  function vise(q) { var x = ui.boite.querySelector(q); if (x) x.focus({ preventScroll: true }); }
  function case_(c) { return ui.boite.querySelector('.cible[data-c="' + c + '"]'); }
  function bascule(k, c) { var i = plan[k].indexOf(c); if (i < 0) plan[k].push(c); else plan[k].splice(i, 1); plan[k].sort(function (a, b) { return a - b; }); }
  function ordre() { return choix && plan.etapes[etape][choix.j] && plan.etapes[etape][choix.j][choix.r]; }
  // --- cliquer une case ---
  function poser(c) {
    tab = c; if (film) arreter(); if (!outil) return;
    if (outil === 'route') return change(function () { bascule('routes', c); }, c); if (outil === 'riviere') return change(function () { bascule('rivieres', c); }, c); if (outil === 'village') return change(function () { bascule('villages', c); }, c);
    if (outil === 'drapeau') return change(function () { if (plan.drapeaux.indexOf(c) >= 0) return; var i = plan.drapeaux.indexOf(-1); if (i < 0) return T.septDrapeaux; plan.drapeaux[i] = c; }, c);
    if (outil === 'base' && choix) return change(function () { if (choix.b === 1) plan.bases = plan.bases.filter(function (b) { return !(b.b === 1 && b.j === choix.j); }); else if (plan.bases.some(function (b) { return b.b === choix.b && b.c === c && b.j !== D.ENNEMI; })) return; if (plan.bases.length >= 15) return T.quinzeBases; plan.bases.push({ b: choix.b, c: c, j: choix.j }); }, c);
    if (outil === 'zone' && choix) return change(function () { var z = plan.zones.filter(function (x) { return x.z === choix.z && x.c === c; })[0]; if (!z) { if (plan.zones.length >= 15) return T.quinzeZones; plan.zones.push({ z: choix.z, c: c, d: suite() }); } else if (z.d >> etape & 1) retirer(z); else z.d |= suite(); }, c);
    var o = ordre(); if (outil === 'unite' && o) return change(function () { o.dep = c; o.via = []; }, c);
    if (outil === 'fleche' && o) { if (depart < 0) { depart = c; rendre(); return case_(c).focus({ preventScroll: true }); } var de = depart; depart = -1; if (de === c) { rendre(); return case_(c).focus({ preventScroll: true }); } return change(function () { return tracer(o, de, c); }, c); }
    if (outil === 'gomme') return change(function () { effacer(c); }, c);
  }
  // la flèche écrit aussi la phrase : son bout devient le lieu de l'ordre, si l'ordre accepte ce lieu
  function tracer(o, de, c) { var ok = o.a ? D.lieux(o, etape, plan.mode, plan.camp) : [], l = P.lieuxEn(plan, c, choix.j).filter(function (x) { return ok.indexOf(x) >= 0; })[0]; if (!l) return C.pasLieu; if (o.l !== l || P.ou(plan, o, choix.j, etape) !== c) { o.l = l; o.k = -1; o.c = D.LIEUX[l][2] || P.combien(plan, l) > 1 ? c : -1; } o.dep = de; o.via = []; var f = P.phrase(M, plan, etape, choix.j, o); return { devient: T.devient.replace('{phrase}', function () { return f.unite + '\u00a0: ' + f.corps; }) }; }
  // une zone compte à partir de son étape ; l'enlever, c'est à partir de l'étape où on est
  function suite() { return 31 & ~((1 << etape) - 1); }
  function retirer(z) { z.d &= (1 << etape) - 1; if (!z.d) plan.zones.splice(plan.zones.indexOf(z), 1); }
  // la gomme enlève une chose à la fois, celle du dessus d'abord
  function effacer(c) {
    var vire = function (L, f) { for (var i = L.length - 1; i >= 0; i--) if (f(L[i])) { L.splice(i, 1); return true; } return false; }, i = plan.drapeaux.indexOf(c); if (i >= 0) { plan.drapeaux[i] = -1; return; }
    if (vire(plan.bases, function (b) { return b.c === c; })) return; var z = plan.zones.filter(function (x) { return x.c === c && x.d >> etape & 1; })[0]; if (z) return retirer(z);
    var fait = false; plan.etapes[etape].forEach(function (L) { L.forEach(function (o) { if (!fait && o.dep === c) { o.dep = -1; o.via = []; fait = true; } }); }); if (fait) return; if (plan.villages.indexOf(c) >= 0) return bascule('villages', c); if (plan.routes.indexOf(c) >= 0) return bascule('routes', c); if (plan.rivieres.indexOf(c) >= 0) return bascule('rivieres', c);
  }
  // --- choisir un outil ---
  function prendre(k, b) {
    if (film) arreter(); if (k === 'annuler') return annuler(); depart = -1; var va = function (x) { outil = k; choix = x || null; rendre(); vise('[data-o="' + k + '"]'); dire(''); };
    if (k === 'unite' || k === 'fleche') { var G = plan.joueurs.map(function (_, j) { return { t: P.nom(M, plan, j), l: plan.etapes[etape][j].map(function (o, r) { return { v: j + '-' + r, t: o.u ? M.unites[o.u][0] : M.pas.qui, i: o.u && D.UNITES[o.u][2], u: o.u, a: o.a }; }).filter(function (x) { return x.u && (k === 'unite' || x.a); }) }; }); if (!G.some(function (g) { return g.l.length; })) return dire(C.vide); return P.ouvrirListe(b, C.titres.qui, G, choix && choix.j + '-' + choix.r, function (v) { v = v.split('-'); va({ j: +v[0], r: +v[1] }); }); }
    if (k === 'base') { var B = Object.keys(D.BASES).map(Number).filter(function (x) { return D.BASES[x][3] & D.bit(plan.camp) && (!D.BASES[x][6] || plan.mode === D.ESCARMOUCHE); }); return P.ouvrirListe(b, T.outils.base, [{ t: '', l: B.map(function (x) { return { v: x, t: M.bases[x], i: D.BASES[x][1] }; }) }], choix && choix.b, function (x) { if (x !== 1) return va({ b: x, j: opt.joueur }); P.ouvrirListe(b, T.aQui, [{ t: '', l: plan.joueurs.map(function (_, j) { return { v: j, t: P.nom(M, plan, j) }; }).concat({ v: D.ENNEMI, t: T.ennemi }) }], null, function (j) { va({ b: 1, j: j }); }); }); }
    if (k === 'zone') return P.ouvrirListe(b, T.outils.zone, [{ t: '', l: D.ZONES.map(function (z) { return { v: z, t: T.zones[z] }; }) }], choix && choix.z, function (z) { va({ z: z }); });
    va();
  }
  function precise() { if (!choix) return ''; if (choix.b) return M.bases[choix.b]; if (choix.z) return T.zones[choix.z]; var o = ordre(); return o && o.u ? M.unites[o.u][1] : ''; }
  // --- revoir le plan : les étapes une à une ---
  function arreter(f) { clearInterval(film); film = null; if (f !== false) rendre(); }
  function revoir() { if (film) { arreter(); return vise('.revoir'); } outil = null; choix = null; depart = -1; etape = 0; film = setInterval(function () { if (!ui.boite.querySelector('.grand-terrain')) return arreter(false); if (etape >= D.ETAPES - 1) { arreter(); return vise('.revoir'); } etape++; rendre(); vise('.revoir'); }, P.TEMPS || 3200); rendre(); vise('.revoir'); }
  function aller(e) { if (film) arreter(false); etape = e; depart = -1; if (outil === 'unite' || outil === 'fleche') { outil = null; choix = null; } rendre(); vise('.p-marques [aria-pressed=true]'); }
  function clavier(e) { var c = +e.target.getAttribute('data-c'), v = { ArrowRight: c % D.COL < D.COL - 1 ? c + 1 : c, ArrowLeft: c % D.COL ? c - 1 : c, ArrowDown: c + D.COL < N ? c + D.COL : c, ArrowUp: c >= D.COL ? c - D.COL : c, Home: c - c % D.COL, End: c - c % D.COL + D.COL - 1 }[e.key]; if (v == null) return; e.preventDefault(); case_(c).tabIndex = -1; tab = v; var x = case_(v); x.tabIndex = 0; x.focus({ preventScroll: true }); }
  // --- dessiner ---
  function rendre() {
    var y = scrollY, large = Math.min(ui.boite.clientWidth - (innerWidth >= 1250 ? 350 : 170), (innerHeight - 190) * 1.318), pl = el('div', 'plateau', null, P.terrain(M, plan, etape, film ? -1 : opt.joueur, { large: large, papier: true })), g = el('div', 'cibles'); pl.querySelector('svg').style.width = '100%';
    for (var c = 0; c < N; c++) (function (c) { var b = bouton('cible' + (c === depart ? ' depart' : ''), null, function () { poser(c); }); b.setAttribute('data-c', c); b.setAttribute('aria-label', contenu(c)); b.tabIndex = c === tab ? 0 : -1; g.appendChild(b); })(c); g.addEventListener('keydown', clavier); if (outil) g.classList.add('actif'); pl.appendChild(g);
    var m = el('div', 'p-marques'); m.setAttribute('role', 'group'); for (var e = 0; e < D.ETAPES; e++) (function (e) { var b = bouton(e === etape ? 'p-ici' : '', null, function () { aller(e); }); if (e < D.SECOURS) b.appendChild(el('b', '', String(e + 1))); b.appendChild(el('span', '', e === D.SECOURS ? T.secours : M.etapes[e])); b.setAttribute('aria-pressed', e === etape ? 'true' : 'false'); m.appendChild(b); })(e);
    var o = el('div', 'outils'); o.setAttribute('role', 'group'); Object.keys(T.outils).forEach(function (k) { var b = bouton('outil', null, function () { prendre(k, b); }); b.setAttribute('data-o', k); b.appendChild(icone(k)); b.appendChild(el('span', '', T.outils[k])); if (k === outil && precise()) b.appendChild(el('small', '', precise())); if (k === 'annuler') b.disabled = !passe.length; else b.setAttribute('aria-pressed', k === outil ? 'true' : 'false'); if (/unite|fleche|base|zone/.test(k)) b.setAttribute('aria-haspopup', 'dialog'); o.appendChild(b); });
    var dit = el('p', 'dire'); dit.setAttribute('role', 'status'); var fin = function () { if (film) arreter(false); opt.retour(etape); };
    ui.pose(el('section', 'p-papier grand-terrain', null, el('header', '', null, el('h2', 'titre-terrain', plan.titre || M.sansTitre), bouton('lien', T.revenir, fin)), el('div', 'table', null, pl, m), el('div', 'aides', null, el('p', 'aide-outil', aide()), el('p', 'p-petit', T.aide.clavier)), dit, el('div', 'p-bas', null, o, ui.ruban(film ? T.arreter : T.revoir, revoir, 'revoir')))); scrollTo(0, y);
  }
  P.agrandir = function (u, p, o) { ui = u; el = u.el; bouton = u.bouton; plan = p; opt = o; etape = o.etape; outil = null; choix = null; depart = -1; passe = []; tab = 0; if (film) arreter(false); rendre(); var x = ui.boite.querySelector('.grand-terrain'); x.scrollIntoView({ block: 'start' }); vise('[data-o="unite"]'); };
  P.etatCarte = function () { return { etape: etape, outil: outil, choix: choix, depart: depart, film: !!film, passe: passe ? passe.length : 0 }; };
})(window);

// Les écrans. Lot 1 : « Qui es-tu ? » (B0), « Ta mission » (B3), « Tout le plan ». Tout s'écrit avec textContent : un pseudo n'est jamais lu comme du code.
(function (racine) {
  var P = racine.POSTE, D = P.D, M = P.MOTS, d = document, boite = d.getElementById('poste'), plan = null, recu = null, moi = -1, etape = 0, vue = '';
  function el(n, c, t) { var x = d.createElement(n); if (c) x.className = c; if (t != null) x.textContent = t; for (var i = 3; i < arguments.length; i++) if (arguments[i]) x.appendChild(arguments[i]); return x; }
  function bouton(c, t, f) { var b = el('button', c, t); b.type = 'button'; b.addEventListener('click', f); return b; }
  // le titre de l'onglet ne change jamais : le compteur de visites l'envoie, il ne doit porter ni pseudo ni nom de mission
  function pose() { boite.replaceChildren.apply(boite, [el('div', 'entete', null, el('h1', '', M.nom))].concat(Array.prototype.slice.call(arguments).filter(Boolean))); }
  // le cachet de cire : des formes et des ombres, pas une image
  function cire(c) { var ns = 'http://www.w3.org/2000/svg', s = d.createElementNS(ns, 'svg'), f = function (n, a) { var x = d.createElementNS(ns, n); for (var k in a) x.setAttribute(k, a[k]); s.appendChild(x); return x; }; s.setAttribute('viewBox', '0 0 100 100'); s.setAttribute('class', 'cire ' + (c || '')); s.setAttribute('aria-hidden', 'true');
    var b = 'M50 3c9-2 14 4 22 6s15 4 19 12-1 14 2 22 6 15 0 23-12 8-17 15-9 14-18 15-14-4-22-3-16 3-23-3-6-13-9-20-6-13-3-22 5-12 6-20 3-16 11-20 14 0 20-2 6-2 12-3z'; f('path', { d: b, fill: '#9c3f08', transform: 'translate(0 2)' }); f('path', { d: b, fill: '#e06a17' }); f('path', { d: 'M50 7c8-1 13 4 20 6s13 4 17 10', fill: 'none', stroke: '#f9b27a', 'stroke-width': 3, 'stroke-linecap': 'round', opacity: .85 }); f('path', { d: 'M12 66c3 8 4 14 11 19s13 3 21 3', fill: 'none', stroke: '#a8460b', 'stroke-width': 4, 'stroke-linecap': 'round', opacity: .8 });
    f('circle', { cx: 50, cy: 50, r: 30, fill: '#a8460b' }); f('circle', { cx: 50, cy: 51.5, r: 28.500, fill: '#d05e11' }); f('path', { d: 'M24 62a29 29 0 0 0 52 0', fill: 'none', stroke: '#f3a062', 'stroke-width': 2.200, 'stroke-linecap': 'round' }); f('circle', { cx: 50, cy: 50, r: 23, fill: 'none', stroke: '#b34e0c', 'stroke-width': 1.500 }); return s; }
  // un bouton principal en ruban, avec son cachet
  function ruban(t, f, c) { var b = bouton('grand ruban ' + (c || ''), null, f); b.appendChild(cire()); b.appendChild(el('span', '', t)); return b; }
  function vise(q) { var x = boite.querySelector(q); if (x) x.focus({ preventScroll: true }); }
  function tampon(t, c) { return el('span', 'tampon ' + (c || ''), t); }
  function version(q) { var plan = q || moteur(); var v = plan.version.join('.'), w = D.VERSION.join('.'); return el('p', 'p-petit', v === w ? M.prepare.replace('{v}', v) : M.prepareVieux.replace('{v}', v).replace('{w}', w)); }
  function moteur() { return plan; }
  var UI = { cire: cire, ruban: ruban, el: el, bouton: bouton, boite: boite, pose: pose, version: version };
  // B1 : l'adresse perd son lien, pour qu'une page rechargée revienne au dossier (gardé dans ce navigateur)
  function chef(p) { vue = 'chef'; plan = null; if (location.hash) history.replaceState(null, '', location.href.split('#')[0]); P.chef(UI, p); }
  function prendre() { var mien = P.brouillon.lire(), p = recu; if (mien && !P.estVide(mien) && P.coder(mien) !== P.coder(p)) P.demander(UI, M.chefs.remplace, M.chefs.continuer, M.chefs.garderPlan, function () { chef(p); }); else chef(p); }
  function tampons() { return el('p', 'tampons', null, tampon(M.modes[plan.mode]), tampon(M.camps[plan.camp]), tampon(M.joueurs(plan.joueurs.length))); }
  // un message seul : lien abîmé, format plus récent, page ouverte sans lien
  function message(t, exemple) { vue = 'message'; pose(el('section', 'p-papier message', null, el('p', 'p-fort', t), el('p', 'boutons', null, exemple && bouton('grand', M.nom, function () { chef(); })), el('p', 'p-petit', M.sans))); }
  // B0 : l'enveloppe
  function qui(garder) {
    vue = 'qui'; moi = -1; var l = el('ul', 'noms n' + plan.joueurs.length);
    plan.joueurs.forEach(function (j, i) { var b = bouton('p-nom', null, function () { moi = i; etape = 0; mission(true); haut(); }); b.appendChild(el('b', '', P.nom(M, plan, i))); b.appendChild(el('span', '', P.role(plan, j.role))); l.appendChild(el('li', '', null, b)); });
    pose(el('section', 'enveloppe', null, el('div', 'rabat'), cire('sceau'), el('p', '', null, tampon(M.ordre, 'gros')), el('h2', 'nom-plan', plan.titre || M.sansTitre), tampons(), el('h3', 'question-qui', M.qui), el('p', 'aide', M.quiAide), l, version(), el('p', 'p-petit', M.sans)), el('p', 'boutons sous-enveloppe', null, bouton('chef-lien', M.chef, prendre)));
    if (garder) vise('.p-nom');
  }
  function ordre(o, j, e) { var f = P.phrase(M, plan, e, j, o), p = el('p', 'p-phrase', null, el('b', '', f.unite + '\u00a0: ')); p.appendChild(d.createTextNode(f.corps + ' ')); p.appendChild(el('span', 'p-quand', f.quand)); return p; }
  // la largeur qu'aura le terrain à l'écran, à peu près : les pseudos restent lisibles
  function large() { var w = Math.min(boite.clientWidth, 1504); return Math.min(w > 860 ? w * .54 : w * .9, (innerHeight - 235) * 1.318); }
  // à l'ouverture, la page va sur « Ta mission » : les ordres se voient sans faire défiler
  function haut() { var x = boite.querySelector('.mission,.enveloppe'); if (x) x.scrollIntoView({ block: 'start' }); }
  function numero(e) { return el('span', 'num', e === D.SECOURS ? '!' : String(e + 1)); }
  // grand écran : l'enveloppe ouverte et le petit mot, du décor qui répète B0, muet pour un lecteur d'écran
  function cote() { var x = el('div', 'a-cote', null, el('div', 'pochette', null, tampon(M.ordre), el('b', '', P.nom(M, plan, moi)), el('i', 'brisee')), el('p', 'petit-mot', M.sans)); x.setAttribute('aria-hidden', 'true'); return x; }
  // B3 : la mission d'un joueur
  function mission(garder) {
    vue = 'mission'; var ol = el('ol', 'p-etapes');
    for (var e = 0; e < D.ETAPES; e++) (function (e) { var L = plan.etapes[e][moi], b = bouton('etape' + (e === etape ? ' p-ici' : '') + (e === D.SECOURS ? ' secours' : ''), null, function () { etape = e; mission(true); }); if (e === etape) b.setAttribute('aria-current', 'step');
      b.appendChild(numero(e)); var c = el('span', 'p-corps', null, el('span', 'titre', e === D.SECOURS ? M.secours : M.etape(e + 1) + '. ' + M.etapes[e])); if (L.length) L.forEach(function (o) { var f = P.phrase(M, plan, e, moi, o), s = el('span', 'p-phrase', null, el('b', '', f.unite + '\u00a0: ')); s.appendChild(d.createTextNode(f.corps + ' ' + f.quand)); c.appendChild(s); }); var sg = P.phraseSignal(M, plan, e, moi); if (sg) c.appendChild(el('span', 'p-phrase signal', sg)); if (!L.length && !sg) c.appendChild(el('span', 'p-phrase vide', e === D.SECOURS ? M.rienSecours : M.rien)); b.appendChild(c); ol.appendChild(el('li', '', null, b)); })(e);
    var suite = etape < D.SECOURS - 1 ? M.suivante : etape === D.SECOURS - 1 ? M.secours : M.retour;
    pose(el('section', 'p-papier mission', null,
      el('header', '', null, tampon(M.ta, 'gros'), el('h2', 'etiquette', null, el('b', '', P.nom(M, plan, moi)), el('span', '', P.role(plan, plan.joueurs[moi].role))), el('p', 'titre-mission', plan.titre || M.sansTitre)),
      ol, el('div', 'p-carte', null, el('div', 'feuille', null, P.terrain(M, plan, etape, moi, { large: large() })), el('p', 'boutons', null, ruban(suite, function () { etape = (etape + 1) % D.ETAPES; mission(true); }, 'suivant'), bouton('lien', M.tout, function () { tout(true); }), bouton('lien', M.changer, function () { qui(true); haut(); }))),
      el('footer', '', null, version(), el('p', 'p-petit', M.nonConfirme)), cote()));
    if (garder) vise('.etape.p-ici');
  }
  // tout le plan, étape par étape, pour tout le monde
  function tout(garder) {
    vue = 'tout'; var l = el('div', 'onglets'); l.setAttribute('role', 'group'); for (var e = 0; e < D.ETAPES; e++) (function (e) { var b = bouton(e === etape ? 'p-ici' : '', e === D.SECOURS ? M.secours : (e + 1) + '. ' + M.etapes[e], function () { etape = e; tout(true); }); b.setAttribute('aria-pressed', e === etape ? 'true' : 'false'); l.appendChild(b); })(e);
    var q = el('div', 'tous'); plan.joueurs.forEach(function (j, i) { var s = el('section', '', null, el('h2', '', null, el('b', '', P.nom(M, plan, i)), el('span', '', P.role(plan, j.role)))); plan.etapes[etape][i].forEach(function (o) { s.appendChild(ordre(o, i, etape)); }); var sg = P.phraseSignal(M, plan, etape, i); if (sg) s.appendChild(el('p', 'p-phrase signal', sg)); if (!plan.etapes[etape][i].length && !sg) s.appendChild(el('p', 'p-phrase vide', '–')); q.appendChild(s); });
    pose(el('section', 'p-papier mission general', null, el('header', '', null, el('h2', '', null, el('b', '', plan.titre || M.sansTitre)), tampons()), l, q, el('div', 'p-carte', null, el('div', 'feuille', null, P.terrain(M, plan, etape, moi, { large: large() })), el('p', 'boutons', null, moi >= 0 && bouton('grand', M.moi, function () { mission(true); haut(); }), bouton('lien', M.changer, function () { qui(true); haut(); }))), el('footer', '', null, version())));
    if (garder) vise('.onglets .p-ici');
  }
  // le copain ne voit que les ordres finis ; le chef, lui, reprend le plan entier
  function fini(p) { var q = JSON.parse(JSON.stringify(p)); q.etapes = q.etapes.map(function (E) { return E.map(function (L) { return L.filter(function (o) { return !P.manque(o); }); }); }); return q; }
  function ouvrir() { var r = P.lire(location.hash); if (r.plan) { recu = r.plan; plan = fini(r.plan); moi = -1; etape = 0; qui(); haut(); } else if (r.erreur === 'vide') chef(); else { plan = null; message(r.erreur === 'nouveau' ? M.nouveau : M.abime, true); } }
  addEventListener('hashchange', ouvrir); ouvrir();
  // les images du terrain, demandées une fois pour toutes : elles n'arrivent plus en retard quand on change d'étape
  P.images = Object.keys(P.MODELES).concat('icones').map(function (n) { var i = new Image(); i.src = 'images/poste-' + n + '.webp'; return i; });
  // les papiers des écrans suivants : après la page, pour qu'aucun bouton n'apparaisse sans son fond
  addEventListener('load', function () { P.papiers = 'papier dossier-g dossier-d bande etiquette onglet onglet-o marque marque-o dechire scotch-a scotch-b cire ruban tampon trombone'.split(' ').map(function (n) { var i = new Image(); i.src = 'images/poste-d-' + n + '.webp'; return i; }); });
  P.etat = function () { return { vue: vue, moi: moi, etape: etape }; };
})(window);
