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
  function dite(d, suite, q) { return d.dits.some(function (s) { return s[0] === suite || (q.length === 1 && s[1].length && s[0].indexOf(' ') < 0 && base(s[0]) === base(q[0])) || (q.length > 1 && q.length === s[1].length && q.every(function (m) { return s[1].some(function (y) { return pareil(m, y); }); }) && s[1].every(function (y) { return q.some(function (m) { return pareil(m, y); }); })); }); }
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

  // ---------- la page (V6) : recherche dans les fiches ET les guides, lecture d'un guide chapitre par chapitre
  var d = document;
  var tab = function (q, o) { return Array.prototype.slice.call((o || d).querySelectorAll(q)); };

  // un lien vers un endroit : le bon chapitre s'affiche, la partie repliée s'ouvre, puis la page se place dessus
  var chapitres = tab('.chapitre'), fil = d.getElementById('fil-chapitre'), titre = d.title;
  function cible() { var id; try { id = decodeURIComponent(location.hash.slice(1)); } catch (e) { return null; } return id ? d.getElementById(id) : null; }
  function montrer(premier) {
    var c = cible(), p = c;
    while (p) { if (p.nodeName === 'DETAILS') p.open = true; p = p.parentElement; }
    if (chapitres.length) {
      if (c && c.id === 'contenu') return;
      var ch = (c && c.closest('.chapitre')) || d.querySelector('[data-defaut]') || chapitres[0];
      chapitres.forEach(function (x) { x.classList.toggle('vue', x === ch); });
      tab('.som a,.trio a').forEach(function (a) { var o = a.hash === '#' + ch.id; a.classList.toggle('ici', o); if (o) { a.setAttribute('aria-current', 'true'); var s = a.closest('.cote .dedans'); if (s && s.scrollHeight > s.clientHeight) { var r = a.getBoundingClientRect(), k = s.getBoundingClientRect(); if (r.top < k.top + 50 || r.bottom > k.bottom - 20) s.scrollTop += r.top - k.top - k.height / 2; } } else a.removeAttribute('aria-current'); });
      tab('[data-de]').forEach(function (x) { x.hidden = x.getAttribute('data-de') !== ch.id; });
      if (fil) fil.textContent = ch.getAttribute('data-nom');
      d.title = ch.getAttribute('data-titre') + ' · ' + titre;
      if (c === ch) { if (!premier || location.hash) { var som = d.querySelector('.lecture .cote'), dessous = som && ch.getBoundingClientRect().top >= som.getBoundingClientRect().bottom - 1; (!dessous && d.querySelector('.lecture') || ch).scrollIntoView(); } } else if (c) c.scrollIntoView();
    } else if (c) c.scrollIntoView();
  }
  addEventListener('hashchange', function () { montrer(false); }); montrer(true);
  // le même lien cliqué deux fois : la page y retourne quand même
  d.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a[href]'); if (a && a.hash && a.hash === location.hash && a.pathname === location.pathname) setTimeout(function () { montrer(false); }, 0); });

  // la recherche : un seul fichier, chargé seulement quand on va chercher
  var form = d.querySelector('form.cherche'); if (!form) return;
  var champ = form.querySelector('input'), cadre = form.querySelector('.reponses-cadre'), boite = cadre.querySelector('ul'), etat = cadre.querySelector('p'), pret = null, demande = false, MAX = 10, debut = champ.getAttribute('data-index').replace(/recherche-v6\.js.*$/, ''); // vide, sauf sur la page introuvable : « / »
  function charger() { if (pret || demande) return; demande = true; var s = d.createElement('script'); s.src = champ.getAttribute('data-index'); s.onload = function () { pret = preparer(racine.DEFILADE_INDEX.l); remplir(); }; s.onerror = function () { demande = false; if (champ.value.trim()) { etat.textContent = 'La recherche n’a pas pu se charger. Réessaie.'; boite.replaceChildren(); ouvrir(true); } }; d.head.appendChild(s); }
  function el(n, c, t) { var x = d.createElement(n); if (c) x.className = c; if (t) x.textContent = t; return x; }
  function ouvrir(o) { cadre.hidden = !o; champ.setAttribute('aria-expanded', o ? 'true' : 'false'); }
  function remplir() {
    var v = champ.value.trim(); if (!v) { boite.replaceChildren(); etat.textContent = ''; ouvrir(false); return; }
    if (!pret) { charger(); return; }
    var l = chercher(pret, v), P = racine.DEFILADE_INDEX.p, vus = l.slice(0, MAX); boite.replaceChildren();
    // les guides restent visibles même quand dix fiches répondent mieux
    if (!vus.some(function (r) { return P[r.e[0]][2]; })) { var g = l.filter(function (r) { return P[r.e[0]][2]; }).slice(0, 2); if (g.length) vus = vus.slice(0, MAX - g.length).concat(g); }
    vus.forEach(function (r) {
      var e = r.e, li = el('li'), a = el('a'), m = e[5][r.ou >= 0 ? r.ou : 0]; a.href = debut + P[e[0]][0] + (e[1] ? '#' + e[1] : '');
      a.appendChild(el('b', '', e[2])); a.appendChild(el('small', '', P[e[0]][1] + (e[3] && e[1] ? ' › ' + e[3] : '')));
      if (m) { var t = m[1]; if (t.length > 200 && t.indexOf('Non confirmé') < 0) t = t.slice(0, 200).replace(/\s+\S*$/, '') + ' …'; var s = el('span', 'extrait'), puce = function (ok) { s.appendChild(el('span', ok ? 'ok' : 'nc', ok ? '✓ confirmé' : 'Non confirmé')); };
        t.replace(/✔( c[a-zé]*)? …$/, '…').split(/(✔ confirmé|\(Non confirmé\))/).forEach(function (x, i) { if (i % 2) puce(x.charAt(0) === '✔'); else if (x) s.appendChild(d.createTextNode(x)); }); if (m[0]) { s.appendChild(d.createTextNode(' ')); puce(m[0] === 1); } a.appendChild(s); }
      li.appendChild(a); boite.appendChild(li);
    });
    etat.textContent = !l.length ? 'Rien trouvé. Essaie un seul mot, en français ou en anglais.' : l.length > MAX ? 'Les ' + MAX + ' meilleures réponses sur ' + l.length : l.length === 1 ? '1 réponse' : l.length + ' réponses';
    cadre.scrollTop = 0; ouvrir(true);
  }
  var liens = function () { return tab('a', boite); };
  champ.addEventListener('focus', function () { charger(); if (champ.value.trim() && pret) remplir(); });
  champ.addEventListener('input', remplir);
  form.addEventListener('submit', function (e) { e.preventDefault(); var a = liens()[0]; if (a && !cadre.hidden) a.click(); });
  form.addEventListener('keydown', function (e) {
    var l = liens(), i = l.indexOf(d.activeElement);
    if (e.key === 'Escape') { if (!cadre.hidden) { e.preventDefault(); champ.focus(); ouvrir(false); } }
    else if (e.key === 'ArrowDown' && l.length && !cadre.hidden) { e.preventDefault(); l[Math.min(i + 1, l.length - 1)].focus(); }
    else if (e.key === 'ArrowUp' && i >= 0) { e.preventDefault(); (i ? l[i - 1] : champ).focus(); }
  });
  form.addEventListener('focusout', function (e) { if (e.relatedTarget && !form.contains(e.relatedTarget)) ouvrir(false); });
  d.addEventListener('pointerdown', function (e) { if (!form.contains(e.target)) ouvrir(false); });
  boite.addEventListener('click', function (e) { if (e.target.closest('a') && !e.ctrlKey && !e.shiftKey && !e.metaKey) ouvrir(false); });
  addEventListener('pageshow', function () { ouvrir(false); });
})(typeof window !== 'undefined' ? window : globalThis);
// « Signaler une erreur » : son programme arrive après la page, pour ne pas la ralentir
if (typeof document !== 'undefined') (function (moi) { function va() { var s = document.createElement('script'); s.src = moi.replace(/v6\.js/, 'signaler-v6.js'); document.head.appendChild(s); } if (document.readyState === 'complete') va(); else addEventListener('load', va); })(document.currentScript.src);
// ---------- compteur de visites GoatCounter : sans cookie, rien de gardé dans le navigateur.
// CODE = le nom choisi à la création du compteur (« xxx » dans xxx.goatcounter.com). Vide : rien n'est chargé, rien ne part.
// Il ne compte que sur le vrai site : jamais depuis le PC, une autre adresse, un navigateur automatique ou la page introuvable.
if (typeof document !== 'undefined') (function () {
  var CODE = 'defilade-xperium', SITE = 'guide.defilade.xperium.be', d = document;
  if (!/^[a-z0-9-]+$/.test(CODE) || location.hostname !== SITE || navigator.webdriver || !d.querySelector('link[rel="canonical"]')) return;
  function charger() {
    window.goatcounter = { no_onload: true, no_events: true };
    // version figée, avec son empreinte : si le fichier change, le navigateur le refuse
    var s = d.createElement('script'); s.async = true; s.crossOrigin = 'anonymous'; s.integrity = 'sha384-atnOLvQb9t+jTSipvd75X2yginT4PjVbqDdlJAmxMm+wYElFmeR6EmLP5bYeoRVQ';
    s.setAttribute('data-goatcounter', 'https://' + CODE + '.goatcounter.com/count'); s.onload = pret; s.src = 'https://gc.zgo.at/count.v5.js'; d.head.appendChild(s);
  }
  function pret() {
    var g = window.goatcounter, tout = g && g.get_data; if (!tout || !g.count) return;
    // ce qui suit un « ? » dans une adresse peut désigner quelqu'un : on ne l'envoie pas
    g.get_data = function (v) { var x = tout(v); x.q = ''; x.r = String(x.r || '').split(/[?#]/)[0]; return x; };
    var compter = function () { if (d.visibilityState !== 'visible') return; d.removeEventListener('visibilitychange', compter); try { g.count(); } catch (e) { } };
    d.addEventListener('visibilitychange', compter); compter();
  }
  if (d.readyState === 'complete') charger(); else addEventListener('load', charger);
})();
// ---------- bouton FR / EN : on garde l'endroit de la page (et, dans « Chacun son poste », tout le plan : il est dans le lien)
if (typeof document !== 'undefined') Array.prototype.forEach.call(document.querySelectorAll('.langue a'), function (a) {
  var h = a.getAttribute('href').split('#')[0], pose = function () { a.setAttribute('href', h + (a.hasAttribute('data-page') ? '' : location.hash)); };
  ['pointerdown', 'focus', 'click'].forEach(function (n) { a.addEventListener(n, pose); });
});
