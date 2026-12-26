/* Site Defilade : recherche et parties repliables. Rien d'extérieur, aucun cookie ; marche aussi en ouvrant les fichiers sur le PC. */
(function (racine) {
  'use strict';
  // ---------- le moteur (sans page : il est essayé aussi par node verifier.js)
  var VIDES = ' a au aux avec ce ces cet cette comment dans de des du elle en est et il ils j je l la le les leur m ma me mes mon n ne nos notre nous vous on ou par pas pour pourquoi qu que quel quelle quelles quels qui quoi s sa se ses son sur t ta te tes ton tu un une vos votre y the of to d c fait fais faire ai as es dois peut peux veux suis sont etre y va ca ';
  // mots de question : ils ne comptent que si la question n'a rien d'autre (« comment utiliser le mortier »)
  var FAIBLES = ' combien utiliser utilise utilises servir sert sers fonctionne fonctionnent fonctionner marche marchent assez besoin faut avoir possible peuvent mieux bien sais veulent veut dire signifie jeu ';
  // ce que les joueurs tapent -> les mots du site
  var AUTRES = {
    qg: ['hq', 'base principale'], tank: ['char'], tanks: ['char'], helico: ['helicoptere'], helicos: ['helicoptere'], helicoptere: ['helico'],
    demolir: ['pull down', 'retirer un batiment'], detruire: ['demolir'],
    multijoueur: ['jouer a plusieurs', 'jouer en ligne'], multi: ['jouer a plusieurs', 'jouer en ligne'], coop: ['jouer a plusieurs', 'jouer en ligne'], cooperation: ['jouer a plusieurs', 'jouer en ligne'], amis: ['jouer a plusieurs', 'jouer en ligne', 'ami'], ami: ['jouer a plusieurs', 'jouer en ligne'], ligne: ['jouer a plusieurs'], online: ['jouer a plusieurs', 'jouer en ligne', 'ligne'], copain: ['jouer a plusieurs', 'jouer en ligne'], copains: ['jouer a plusieurs', 'jouer en ligne'],
    prix: ['argent', 'cout'], coute: ['prix', 'argent'], cout: ['prix', 'argent'],
    vf: ['francais'], fr: ['francais'], traduction: ['francais'], langue: ['francais'], francaise: ['francais'],
    lag: ['rame'], lague: ['rame'], lent: ['rame'], ralentit: ['rame'], ramer: ['rame'], fps: ['rame', 'images par seconde'], saccade: ['rame'],
    crash: ['plantage', 'demarre'], crashe: ['plantage', 'demarre'], plante: ['plantage', 'demarre'], bug: ['defauts', 'plantage'], bugs: ['defauts', 'plantage'],
    lance: ['demarre'], demarrer: ['demarre'], ouvre: ['demarre'], sauver: ['sauvegarde'], sauvegarder: ['sauvegarde'], save: ['sauvegarde'], enregistrer: ['sauvegarde'],
    raccourci: ['touches', 'raccourcis'], raccourcis: ['touches'], clavier: ['touches'], commandes: ['touches', 'ordres'], avion: ['frappe aerienne', 'aviation'], avions: ['frappe aerienne', 'aviation'],
    bombardement: ['artillerie', 'frappe aerienne'], bombarder: ['artillerie', 'frappe aerienne'], bombarde: ['artillerie', 'frappe aerienne'], bombardent: ['artillerie', 'frappe aerienne'], obeissent: ['obeit'], obeir: ['obeit'], obeissant: ['obeit'], obeis: ['obeit'], canon: ['artillerie'], capturer: ['drapeau'], capture: ['drapeau'], conquerir: ['drapeau'], point: ['drapeau'], points: ['drapeau', 'tickets'], selectionner: ['choisir'], retraite: ['repli'], fuir: ['repli'], replier: ['repli'], gars: ['soldat'], mecs: ['soldat'], troupes: ['soldat', 'escouade'], sous: ['argent'], ravitaillement: ['argent'], soigner: ['blesses', 'soins'], soin: ['blesses'], heal: ['blesses'],
    tableau: ['comparer les unites'], comparaison: ['comparer les unites'], comparatif: ['comparer les unites'], leopard: ['2a7v'], fob: ['base avancee'], aa: ['antiaerien'], dca: ['antiaerien'],
    config: ['pc'], configuration: ['pc'], debuter: ['debute', 'commencer', 'soir'], debutant: ['debute', 'commencer', 'soir'], facile: ['difficulte'], difficile: ['difficulte'], ia: ['ordinateur'], bot: ['ordinateur'], bots: ['ordinateur']
  };
  // le guide ne donne pas de date de sortie : mieux vaut « Rien trouvé » qu'une réponse à côté
  var SANS = /\b(date|jour) (de )?(la )?(sortie|sorti)\b|\bsortie (du jeu|de defilade|officielle)\b|\bquand (est ce que )?(sort|sortira|est sorti)( le jeu| defilade)?$|\bquand (est ce que )?(le jeu|defilade|il) (sort|sortira|est sorti)\b|\b(jeu|defilade) (sort|sortira|est sorti) quand\b/;
  function plat(t) { return String(t).toLowerCase().replace(/œ/g, 'oe').replace(/æ/g, 'ae').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/([a-z])[-\u2010\u2011](?=\d)/g, '$1').replace(/[^a-z0-9]+/g, ' ').trim(); }
  function mots(t) { t = plat(t); return t ? t.split(' ') : []; }
  function base(m) { return m.length > 3 ? m.replace(/[sx]$/, '') : m; }
  function proche(a, b) { // une seule faute de frappe : lettre en trop, en moins, changée ou deux lettres inversées
    if (Math.abs(a.length - b.length) > 1) return false; var i = 0, x = a.length, y = b.length;
    while (i < x && a[i] === b[i]) i++; while (x > i && y > i && a[x - 1] === b[y - 1]) { x--; y--; }
    return (x - i <= 1 && y - i <= 1) || (x - i === 2 && y - i === 2 && a[i] === b[i + 1] && a[i + 1] === b[i]);
  }
  function utiles(l) { l = l.filter(function (m) { return VIDES.indexOf(' ' + m + ' ') < 0; }); var f = l.filter(function (m) { return FAIBLES.indexOf(' ' + m + ' ') < 0; }); return f.length ? f : l; }
  // une question toute faite (« on m’attaque ») : la même phrase, ou les mêmes mots dans n'importe quel ordre, à une faute près
  function pareil(m, y) { return base(m) === base(y) || (m.length > 3 && proche(m, y)); }
  function dite(d, suite, q) { return d.dits.some(function (s) { return s[0] === suite || (q.length === 1 && s[0].indexOf(' ') < 0 && base(s[0]) === base(q[0])) || (q.length > 1 && q.length === s[1].length && q.every(function (m) { return s[1].some(function (y) { return pareil(m, y); }); }) && s[1].every(function (y) { return q.some(function (m) { return pareil(m, y); }); })); }); }
  function preparer(index) {
    return index.map(function (e) { var tt = mots(e[2]); return { e: e, t: tt.map(base), tp: ' ' + tt.join(' ') + ' ', utile: tt.filter(function (m) { return VIDES.indexOf(' ' + m + ' ') < 0; }).length || 1,
      c: mots(e[3]).map(base), x: e[5].map(function (m) { return mots(m[1]).map(base); }), xp: e[5].map(function (m) { return ' ' + plat(m[1]) + ' '; }), telles: (e[6] || '').split('|').filter(function (s) { return s[0] === '='; }).map(function (s) { return s.slice(1); }), dits: (e[6] || '').split('|').filter(Boolean).map(function (s) { return s[0] === '=' ? [s.slice(1), []] : [s, utiles(mots(s))]; }) }; });
  }
  function note(liste, m, exact, debut) { var n = 0; for (var i = 0; i < liste.length; i++) { if (liste[i] === m) return exact; if (m.length > 1 && liste[i].indexOf(m) === 0) n = debut; } return n; }
  function noteMot(d, m, flou) {
    var b = base(m), t = note(d.t, b, 12, 8), r = t, k = -1;
    r = Math.max(r, note(d.c, b, 3, 2));
    for (var i = 0; i < d.x.length; i++) { var n = note(d.x[i], b, 4, 2.5); if (n > 0 && k < 0) k = i; r = Math.max(r, n); }
    if (!r && flou && b.length > 2) { if (d.t.some(function (y) { return y.length > 3 && proche(b, y); })) { r = t = d.t.some(function (y) { return y.length > 3 && y[0] === b[0] && proche(b, y); }) ? 5 : 3; } else for (i = 0; i < d.x.length; i++) if (d.x[i].some(function (y) { return y.length > 3 && proche(b, y); })) { r = 1.5; k = i; break; } }
    return { r: r, t: t > 0, k: k };
  }
  function phrase(d, s) { s = ' ' + s; if (d.tp.indexOf(s) >= 0) return { r: 9, t: true, k: -1 }; for (var i = 0; i < d.xp.length; i++) if (d.xp[i].indexOf(s) >= 0) return { r: 3, t: false, k: i }; return { r: 0, t: false, k: -1 }; }
  function chercher(pret, question) {
    var tout = mots(question); if (!tout.length || SANS.test(tout.join(' '))) return [];
    for (var j = tout.length - 1; j > 0; j--) if (/^\d/.test(tout[j]) && /^[a-z]{1,4}$/.test(tout[j - 1]) && pret.some(function (d) { return d.t.indexOf(tout[j - 1] + tout[j]) >= 0; })) tout.splice(j - 1, 2, tout[j - 1] + tout[j]); // « T 90 » = « T-90 »
    var q = utiles(tout); if (!q.length) q = tout; var suite = tout.join(' ');
    function passe(flou) {
      var l = []; pret.forEach(function (d) {
        var total = 0, vus = 0, titre = 0, ou = -1;
        q.forEach(function (m) {
          var n = noteMot(d, m, flou);
          (AUTRES[m] || []).forEach(function (s) { var a = s.indexOf(' ') > 0 ? phrase(d, s) : noteMot(d, s, false); a.r *= .85; if (a.r > n.r) n = a; });
          if (n.r) { vus++; total += n.r; if (n.t) titre++; if (n.k >= 0 && ou < 0 && !n.t) ou = n.k; } // le mot est dans le titre : la réponse montre la première phrase
        });
        var toute = dite(d, suite, q); if (toute) { vus = q.length; total += d.telles.indexOf(suite) >= 0 ? 120 : 60; ou = 0; }
        if (!vus) return;
        if (titre) total += 10 * titre / d.utile;
        if (d.tp.indexOf(' ' + suite + ' ') >= 0) total += tout.length > 1 ? 14 : d.tp === ' ' + suite + ' ' ? 8 : 5; // la question entière est dans le titre
        else if (tout.length > 1) for (var i = 0; i < d.xp.length; i++) if (d.xp[i].indexOf(' ' + suite + ' ') >= 0) { total += 6; if (titre < q.length) ou = i; break; }

        if (!d.e[1] && plat(d.e[3]) === suite) total += 25; // le nom d'une rubrique
        l.push({ e: d.e, n: total + d.e[4], vus: vus, ou: ou });
      });
      return l;
    }
    var l = passe(false), max = l.reduce(function (m, r) { return Math.max(m, r.vus); }, 0);
    if (max < q.length) { l = passe(true); max = l.reduce(function (m, r) { return Math.max(m, r.vus); }, 0); }
    return l.filter(function (r) { return r.vus === max; }).sort(function (a, b) { return b.n - a.n; });
  }
  if (typeof module !== 'undefined' && module.exports) { module.exports = { plat: plat, preparer: preparer, chercher: chercher }; return; }

  // ---------- la page
  var d = document;
  // un lien vers une touche ou un bloc : la partie repliée s'ouvre, puis la page se place dessus
  function montrer() {
    var id; try { id = decodeURIComponent(location.hash.slice(1)); } catch (e) { return; }
    var c = id && d.getElementById(id); if (!c) return;
    var ferme = false, p = c; while (p) { if (p.nodeName === 'DETAILS' && !p.open) { p.open = ferme = true; } p = p.parentElement; }
    if (ferme) c.scrollIntoView();
  }
  addEventListener('hashchange', montrer); montrer();
  d.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a[href]'); if (a && a.hash && a.hash === location.hash && a.pathname === location.pathname) setTimeout(montrer, 0); });

  // pages de fiches : le sommaire suit la lecture (sans ce programme, tous ses liens marchent)
  var rail = d.querySelector('.rail');
  if (rail) (function () {
    var tab = function (q) { return Array.prototype.slice.call(d.querySelectorAll(q)); }, L = tab('.rail li a'), B = tab('.famille'), F = tab('.catalogue .fiche,.cartes>.feuille,.famille tr[id]'), famille = '', attente = 0, avant = null;
    // la fiche demandée, même courte, à côté d'une autre ou tout en bas de la page
    function demandee(e, y) { var r = e.getBoundingClientRect(), fin = innerHeight + scrollY >= d.documentElement.scrollHeight - 2; return r.top >= -5 && (r.top <= y || (fin && r.top < innerHeight)); }
    function suivre() {
      attente = 0; var y = innerHeight * 0.35, f = B.filter(function (b) { return !b.hidden && b.getBoundingClientRect().top <= y; }).pop() || B[0];
      var vue = function (e) { var r = e.getBoundingClientRect(); return r.top <= y && r.bottom > y; }, vise = d.getElementById(location.hash.slice(1)), u = vise && F.indexOf(vise) >= 0 && (vue(vise) || demandee(vise, y)) ? vise : F.filter(vue)[0], ici = null;
      f = (u && u.closest('.famille')) || f;
      if (f.id !== famille) { famille = f.id; tab('.rail details').forEach(function (x) { x.open = x.getAttribute('data-f') === famille; }); }
      if (u === avant) return; avant = u;
      L.forEach(function (a) { var o = !!u && a.hash === '#' + u.id; a.classList.toggle('ici', o); if (o) { a.setAttribute('aria-current', 'true'); ici = a; } else a.removeAttribute('aria-current'); });
      if (ici && rail.scrollHeight > rail.clientHeight) { var h = ici.offsetTop; if (h < rail.scrollTop + 40 || h > rail.scrollTop + rail.clientHeight - 60) rail.scrollTop = h - rail.clientHeight / 2; }
    }
    addEventListener('scroll', function () { attente = attente || requestAnimationFrame(suivre); }, { passive: true }); addEventListener('hashchange', suivre); suivre();
  })();

  // Mots du jeu : la case garde les lignes qui contiennent ce qu'on tape ; si aucune, elle pardonne une faute par mot
  var filtre = d.getElementById('filtre'), rien = d.getElementById('rien');
  if (filtre && rien) (function () {
    var lignes = Array.prototype.map.call(d.querySelectorAll('#mots p'), function (p) { var t = Array.prototype.map.call(p.children, function (x) { return x.textContent; }).join(' '); return { p: p, t: plat(t), m: mots(t).map(base) }; });
    // la base principale n'est pas dans la liste : elle a sa propre réponse, quel que soit le nom qu'on tape
    var BASE = ['qg', 'hq', 'base principale', 'quartier general', 'headquarters'], aucun = rien.textContent;
    filtre.addEventListener('input', function () {
      var q = plat(filtre.value), qg = BASE.some(function (b) { return b === q || (q.length > 2 && b.indexOf(q) === 0); });
      var l = lignes.filter(function (x) { return x.t.indexOf(q) >= 0; });
      if (!l.length && !qg) { var tape = mots(q).map(base); l = lignes.filter(function (x) { return tape.every(function (b) { return x.m.some(function (y) { return y.indexOf(b) === 0 || (b.length > 2 && y.length > 3 && (proche(b, y) || (b.length > 4 && proche(b, y.slice(0, b.length))))); }); }); }); }
      lignes.forEach(function (x) { x.p.hidden = l.indexOf(x) < 0; });
      rien.textContent = qg ? 'Base principale (HQ) : ta base de départ.' : aucun; rien.hidden = !qg && l.length > 0;
    });
  })();

  // menu fin : le menu et la recherche restent en haut quand on descend
  var grand = d.querySelector('header form.cherche'), haut = d.querySelector('header'), menu = haut && haut.querySelector('nav'); if (!grand || !menu) return;
  var fine = d.createElement('div'), copie = menu.cloneNode(true), accueil = d.createElement('a'), petit = grand.cloneNode(true),
    racineLiens = grand.querySelector('input').getAttribute('data-index').replace(/index-recherche\.js.*$/, ''); // vide, sauf sur la page introuvable : « / »
  fine.className = 'lfine'; copie.setAttribute('aria-label', 'Rubriques, menu fin'); accueil.href = racineLiens + 'index.html'; accueil.textContent = 'Accueil'; accueil.className = 'vers-accueil'; copie.insertBefore(accueil, copie.firstChild);
  petit.className = 'cherche petite'; Array.prototype.forEach.call(petit.querySelectorAll('[id]'), function (e) { e.id += '-fine'; });
  petit.querySelector('input').placeholder = 'Chercher…'; petit.querySelector('input').setAttribute('aria-controls', 'reponses-fine');
  fine.appendChild(copie); fine.appendChild(petit); haut.parentNode.insertBefore(fine, haut.nextSibling);
  function voir() { fine.classList.toggle('vue', scrollY > haut.offsetHeight); }
  addEventListener('scroll', voir, { passive: true }); voir();

  var pret = null, MAX = 10; [grand, petit].forEach(brancher);
  function brancher(form) {
  var champ = form.querySelector('input'), cadre = form.querySelector('.reponses-cadre'), boite = cadre.querySelector('ul'), etat = cadre.querySelector('p'), demande = false;
  function charger() { if (pret || demande) return; demande = true; var s = d.createElement('script'); s.src = champ.getAttribute('data-index'); s.onload = function () { pret = pret || preparer(racine.DEFILADE_INDEX.l); remplir(); }; s.onerror = function () { demande = false; if (champ.value.trim()) { etat.textContent = 'La recherche n’a pas pu se charger. Réessaie.'; boite.replaceChildren(); ouvrir(true); } }; d.head.appendChild(s); }
  function el(n, c, t) { var x = d.createElement(n); if (c) x.className = c; if (t) x.textContent = t; return x; }
  function ouvrir(o) { cadre.hidden = !o; champ.setAttribute('aria-expanded', o ? 'true' : 'false'); }
  function remplir() {
    var v = champ.value.trim(); if (!v) { boite.replaceChildren(); etat.textContent = ''; ouvrir(false); return; }
    if (!pret) { charger(); return; }
    var l = chercher(pret, v), P = racine.DEFILADE_INDEX.p; boite.replaceChildren();
    l.slice(0, MAX).forEach(function (r) {
      var e = r.e, li = el('li'), a = el('a'), m = e[5][r.ou >= 0 ? r.ou : 0]; a.href = racineLiens + P[e[0]][0] + (e[1] ? '#' + e[1] : '');
      a.appendChild(el('b', '', e[2])); a.appendChild(el('small', '', P[e[0]][1] + (e[3] && e[1] ? ' › ' + e[3] : '')));
      if (m) { var t = m[1]; if (t.length > 200 && t.indexOf('Non confirmé') < 0) t = t.slice(0, 200).replace(/\s+\S*$/, '') + ' …'; var s = el('span', 'extrait'), puce = function (ok) { s.appendChild(el('span', ok ? 'c ok' : 'c nc', ok ? '✔ confirmé' : 'Non confirmé')); };
        t.replace(/✔( c[a-zé]*)? …$/, '…').split(/(✔ confirmé|\(Non confirmé\))/).forEach(function (x, i) { if (i % 2) puce(x.charAt(0) === '✔'); else if (x) s.appendChild(d.createTextNode(x)); }); if (m[0]) { s.appendChild(d.createTextNode(' ')); puce(m[0] === 1); } a.appendChild(s); }
      li.appendChild(a); boite.appendChild(li);
    });
    etat.textContent = !l.length ? 'Rien trouvé. Essaie un seul mot, en français ou en anglais.' : l.length > MAX ? 'Les ' + MAX + ' meilleures réponses sur ' + l.length : l.length === 1 ? '1 réponse' : l.length + ' réponses';
    cadre.scrollTop = 0; ouvrir(true);
  }
  var liens = function () { return Array.prototype.slice.call(boite.querySelectorAll('a')); };
  champ.addEventListener('focus', function () { charger(); if (champ.value.trim() && pret) remplir(); });
  champ.addEventListener('input', remplir);
  champ.form.addEventListener('submit', function (e) { e.preventDefault(); var a = liens()[0]; if (a && !cadre.hidden) a.click(); });
  champ.form.addEventListener('keydown', function (e) {
    var l = liens(), i = l.indexOf(d.activeElement);
    if (e.key === 'Escape') { if (!cadre.hidden) { e.preventDefault(); champ.focus(); ouvrir(false); } }
    else if (e.key === 'ArrowDown' && l.length && !cadre.hidden) { e.preventDefault(); l[Math.min(i + 1, l.length - 1)].focus(); }
    else if (e.key === 'ArrowUp' && i >= 0) { e.preventDefault(); (i ? l[i - 1] : champ).focus(); }
  });
  champ.form.addEventListener('focusout', function (e) { if (e.relatedTarget && !champ.form.contains(e.relatedTarget)) ouvrir(false); });
  d.addEventListener('pointerdown', function (e) { if (!champ.form.contains(e.target)) ouvrir(false); });
  boite.addEventListener('click', function (e) { if (e.target.closest('a') && !e.ctrlKey && !e.shiftKey && !e.metaKey) ouvrir(false); });
  addEventListener('pageshow', function () { ouvrir(false); });
  }
})(typeof window !== 'undefined' ? window : globalThis);
