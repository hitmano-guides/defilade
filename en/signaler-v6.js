// ---------- « Signaler une erreur » : un petit formulaire par-dessus la page. Service Web3Forms ; la clé est à part, dans cle-formulaire.js, chargé seulement à l'ouverture.
(function () {
  if (typeof document === 'undefined') return;
  var T = {"titre":"Report a mistake","intro":"A typo, a price that changed, an unclear sentence? Tell us here.","cadre":{"titre":"A mistake on this site?","phrase":"Seen a typo, a price that changed or a tip that doesn’t work? Tell us: we check, then we fix it.","jeu":"For a game bug, write to the studio instead. In game: Esc, then REPORT A PROBLEM."},"page":"Page","rempli":"Filled in automatically, so we can find the spot.","faux":"What is wrong?","obligatoire":"required","exemple":"Example: “The price of the barracks changed since the last update.”","version":"Game version","facultatif":"optional","exempleVersion":"Example: 0.1.277","mail":"Your email address","prive":"Your email address is only used to reply to you. Without it, we can’t reply, but we still read your message: it helps us fix the site. Everything goes through the Web3Forms service.","plus":"Learn more","detail":["<b>What you send:</b> your message, the page and the part you’re on. The game version and your email address, only if you type them. Nothing obliges you to write to us.","<b>Why:</b> to fix the site, and to reply to you if you left your address. Nothing else. No automated decisions, no profiling.","<b>Legal basis:</b> our legitimate interest, which is to read your message, fix the site and reply to you.","<b>How it travels:</b> Web3Forms sends us your message by email, to our mail service. It isn’t stored on this site.","Web3Forms is a company based in India. Its servers are Amazon’s, outside the European Union. It says it applies the European “standard contractual clauses”, rules written to protect data: <a href=\"https://web3forms.com/privacy\" target=\"_blank\" rel=\"noopener\">web3forms.com/privacy (opens in a new tab)</a>","Web3Forms may also record your IP address (the number of your internet connection), your browser, the time and the page you send from, for example to block spam.","<b>How long:</b> at Web3Forms, 7 days. In our mailbox, 1 year at most, then we delete it.","<b>Your rights:</b> you can ask to see, correct, delete or restrict what you sent, or object to us using it.","To do so, write to us with this same form. Leave the email address of your first message. Didn’t give one? Tell us the day and the page, so we can find your message.","You can also lodge a complaint with the Data Protection Authority (the Belgian body in charge of protecting your data): <a href=\"https://www.autoriteprotectiondonnees.be/\" target=\"_blank\" rel=\"noopener\">autoriteprotectiondonnees.be (opens in a new tab)</a>","<b>Data controller:</b> Hitmano (pseudonym of a natural person based in Belgium).","<b>Don’t put private information in your message.</b>"],"envoyer":"Send","fermer":"Close","vide":"First write what is wrong, then press Send.","mauvaisMail":"Your email address looks incomplete. Fix it, or leave the field empty.","cours":"Sending…","merci":"Thanks, it’s on its way! We’ll check.","merciMail":"Thanks, it’s on its way! We’ll check. We have your address to reply to you.","deja":"This message was already sent, thank you. To report something else, change your text.","coupe":"No internet connection: your message wasn’t sent. Your text is still there. Try again when the connection is back.","rate":"Sending failed. Your text is still there: try again in a moment.","ferme":"The form isn’t activated yet: your message wasn’t sent. Come back soon, thank you!","sansjs":"This form needs JavaScript, which is turned off in your browser. Turn it on, then reload the page."}, d = document, ici = (d.currentScript && d.currentScript.src || '').replace(/[^\/]*$/, ''), ENVOI = 'https://api.web3forms.com/submit', GARDE = 'defilade-signaler', PARTI = 'defilade-signale';
  var boite, f, etat, bouton, ouvreur, lieu = {}, enCours = false, titre = d.body.getAttribute('data-nom') || d.title; // data-nom : le nom de la page chez nous ; <title> est écrit pour Google
  function el(n, c, t) { var x = d.createElement(n); if (c) x.className = c; if (t) x.textContent = t; return x; }
  function lire(k) { try { return sessionStorage.getItem(k) || ''; } catch (e) { return ''; } }
  function ecrire(k, v) { try { if (v) sessionStorage.setItem(k, v); else sessionStorage.removeItem(k); } catch (e) { } }
  function dire(t, sorte) { etat.textContent = t; etat.className = 'sig-etat' + (sorte ? ' ' + sorte : ''); }
  // la page et l'endroit : le chapitre ouvert, puis le dernier titre passé au-dessus du milieu de l'écran, si on est descendu
  // un titre sans son étiquette « Non confirmé », seulement quand elle le termine
  function nu(e) { var t = net(e.textContent), l = e.querySelectorAll('.nc'), x = l.length ? net(l[l.length - 1].textContent) : ''; return x && t.length > x.length && t.slice(-x.length) === x ? net(t.slice(0, -x.length)) : t; }
  function net(t) { return (t || '').replace(/\s+/g, ' ').trim(); }
  // la fin de l'adresse ne part que si elle désigne un endroit de la page : dans « Chacun son poste », elle contient tout le plan et les pseudos
  function repere() { var h = ''; try { h = decodeURIComponent(location.hash.slice(1)); } catch (e) { } return h && h.length <= 60 && d.getElementById(h) ? '#' + h : ''; }
  // les titres de l'outil « Chacun son poste » portent des pseudos et le nom de la mission : jamais lus
  function reperer() {
    var ch = d.querySelector('.chapitre.vue'), h = d.querySelector('h1'), t = null, tout = d.querySelectorAll(ch ? '.chapitre.vue h3' : 'main h2,main h3'), l = titre.split(' · '), nom = (l.filter(function (x) { return /^Guide \d/.test(x); })[0] || l[0]).replace(/^(Guide \d+)\s*:\s*/, '$1, ');
    if (scrollY > 200) for (var i = 0; i < tout.length; i++) { var r = tout[i].getBoundingClientRect(); if (r.width && r.top < innerHeight / 2 && !tout[i].closest('.rail,.sig-cadre,#poste')) t = tout[i]; }
    var chap = ch ? [ch.getAttribute('data-nom'), ch.getAttribute('data-titre')].filter(function (x, i, l) { return x && l.indexOf(x) === i; }).join(', ') : '';
    lieu = { page: ch || !h ? net(nom) : h.closest('.scene') ? net((d.querySelector('.menu [aria-current]') || h).textContent) : net(h.textContent), endroit: [chap, t && nu(t)].filter(Boolean).join(' · '), adresse: ((location.protocol === 'file:' ? location.pathname.replace(/^.*\//, '') : location.pathname) + repere()).slice(0, 300) };
  }
  function champ(nom, titre, aide, e) { var l = el('label', 'sig-champ'), s = el('span', '', titre); s.appendChild(el('small', '', ' (' + aide + ')')); e.name = nom; l.appendChild(s); l.appendChild(e); return l; }
  function construire() {
    boite = el('dialog', 'sig'); boite.setAttribute('aria-labelledby', 'sig-titre'); f = el('form', 'sig-form'); f.noValidate = true; f.setAttribute('autocomplete', 'on');
    var h = el('h2', '', T.titre); h.id = 'sig-titre'; f.appendChild(h); f.appendChild(el('p', 'sig-intro', T.intro));
    var li = el('p', 'sig-lieu'); f.appendChild(li);
    var m = el('textarea'); m.rows = 5; m.maxLength = 3000; m.required = true; m.placeholder = T.exemple; f.appendChild(champ('message', T.faux, T.obligatoire, m));
    var deux = el('div', 'sig-deux'), v = el('input'), a = el('input'); v.type = 'text'; v.maxLength = 40; v.placeholder = T.exempleVersion; v.setAttribute('autocomplete', 'off'); a.type = 'email'; a.maxLength = 120; a.setAttribute('autocomplete', 'email');
    deux.appendChild(champ('version', T.version, T.facultatif, v)); deux.appendChild(champ('email', T.mail, T.facultatif, a)); f.appendChild(deux); a.setAttribute('aria-describedby', 'sig-prive');
    // pièges à robots : invisibles, hors du clavier et des lecteurs d'écran
    var piege = el('div', 'sig-piege'), c = el('input'), w = el('input'); piege.setAttribute('aria-hidden', 'true'); c.type = 'checkbox'; c.name = 'botcheck'; w.type = 'text'; w.name = 'site'; [c, w].forEach(function (x) { x.tabIndex = -1; x.setAttribute('autocomplete', 'off'); piege.appendChild(x); }); f.appendChild(piege);
    var pv = el('p', 'sig-prive', T.prive); pv.id = 'sig-prive'; f.appendChild(pv); var plus = el('details', 'sig-plus'); plus.appendChild(el('summary', '', T.plus)); T.detail.forEach(function (x) { var p = el('p'); p.innerHTML = x; plus.appendChild(p); }); f.appendChild(plus);
    etat = el('p', 'sig-etat'); etat.setAttribute('role', 'status'); f.appendChild(etat);
    var b = el('div', 'sig-boutons'), z = el('button', 'sig-fermer', T.fermer); z.type = 'button'; bouton = el('button', 'sig-envoyer', T.envoyer); bouton.type = 'submit'; b.appendChild(z); b.appendChild(bouton); f.appendChild(b);
    boite.appendChild(f); d.body.appendChild(boite);
    z.addEventListener('click', function () { boite.close(); });
    // un clic à côté ferme ; un clic dans la marge du cadre ou sur sa barre de défilement ne ferme pas
    boite.addEventListener('mousedown', function (e) { var r = boite.getBoundingClientRect(); if (e.target === boite && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) boite.close(); });
    boite.addEventListener('close', function () { if (ouvreur) ouvreur.focus({ preventScroll: true }); });
    f.addEventListener('input', function () { ecrire(GARDE, JSON.stringify([m.value, v.value])); if (!enCours) dire(''); });
    f.addEventListener('submit', envoyer);
    try { var g = JSON.parse(lire(GARDE)); m.value = g[0] || ''; v.value = g[1] || ''; } catch (e) { }
  }
  function ouvrir(o) {
    reperer(); if (!boite) construire(); ouvreur = o; if (!enCours) { dire(''); boite.classList.remove('parti'); }
    var li = f.querySelector('.sig-lieu'); li.replaceChildren(el('b', '', T.page + ': '), lieu.page + (lieu.endroit ? ' · ' + lieu.endroit : ''), el('small', '', T.rempli));
    boite.showModal(); f.elements.message.focus(); cle(function () { });
  }
  function cle(suite) {
    var k = function () { return String(window.XP_CLE_FORMULAIRE || '').trim(); }; if (k()) return suite(k()); if (location.protocol === 'file:') return suite(null); // sur le PC, pas de clé
    var s = d.createElement('script'); s.src = ici + '../cle-formulaire.js'; s.onload = function () { suite(k()); }; s.onerror = function () { s.remove(); suite(null); }; d.head.appendChild(s);
  }
  function fin(t, sorte) { enCours = false; bouton.disabled = false; dire(t, sorte); }
  function envoyer(e) {
    e.preventDefault(); if (enCours) return; var x = f.elements, texte = x.message.value.trim(), mail = x.email.value.trim();
    if (x.botcheck.checked || x.site.value) return;
    if (!texte) { dire(T.vide, 'non'); x.message.focus(); return; }
    if (mail && !x.email.checkValidity()) { dire(T.mauvaisMail, 'non'); x.email.focus(); return; }
    var trace = [lieu.adresse, texte, x.version.value.trim(), mail].join('\n'); if (lire(PARTI) === trace) { dire(T.deja, 'oui'); return; }
    enCours = true; bouton.disabled = true; dire(T.cours);
    cle(function (k) {
      if (!k || /^METTRE/.test(k)) return fin(k === null && location.protocol !== 'file:' ? (navigator.onLine === false ? T.coupe : T.rate) : T.ferme, 'non');
      var q = new FormData(), stop = window.AbortController ? new AbortController() : null, h = setTimeout(function () { if (stop) stop.abort(); }, 20000);
      q.append('access_key', k); q.append('subject', 'Site Defilade (anglais) - Erreur signalée : ' + lieu.page); q.append('from_name', 'Site Defilade'); q.append('page', lieu.page); q.append('endroit', lieu.endroit); q.append('adresse', lieu.adresse); if (x.version.value.trim()) q.append('version', x.version.value.trim()); if (mail) q.append('email', mail); q.append('message', texte);
      fetch(ENVOI, { method: 'POST', headers: { Accept: 'application/json' }, body: q, signal: stop ? stop.signal : undefined }).then(function (r) { return r.json(); }).then(function (r) {
        if (!r || r.success !== true) throw new Error('refus'); clearTimeout(h); ecrire(PARTI, trace); ecrire(GARDE, ''); x.message.value = ''; fin(mail ? T.merciMail : T.merci, 'oui'); boite.classList.add('parti'); f.querySelector('.sig-fermer').focus();
      }).catch(function () { clearTimeout(h); fin(navigator.onLine === false ? T.coupe : T.rate, 'non'); });
    });
  }
  if (!window.HTMLDialogElement || !window.fetch) return; d.documentElement.classList.add('sig-js');
  d.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('[data-signaler]'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); ouvrir(a); });
})();
