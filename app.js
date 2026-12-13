{
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const todo = s => esc(s).replace(/^À compléter/, '<span class="todo">À compléter</span>');
  const $ = id => document.getElementById(id);

  // Chiffres clés
  const covered = COMPETENCES.map((_, i) => REALISATIONS.filter(r => r.comp.includes(i)).length);
  const github = REALISATIONS.filter(r => r.productions.some(p => p.lien.includes("github.com"))).length;
  $("figures").innerHTML = [
    [REALISATIONS.length, "réalisations"],
    [2, "stages"],
    [covered.filter(n => n > 0).length + "/" + COMPETENCES.length, "compétences E5"],
    [github, "projets sur GitHub"]
  ].map(([n, l]) => `<div><dt>${esc(n)}</dt><dd>${esc(l)}</dd></div>`).join("");

  // Parcours
  $("timeline").innerHTML = PARCOURS.map(p =>
    `<li><div class="y">${esc(p.annees)}</div><div><b>${esc(p.titre)}</b><div class="l">${esc(p.lieu)}</div></div></li>`).join("");

  // Stage 1 : photos et liens
  $("gal1").innerHTML = PHOTOS_STAGE1.map(p =>
    `<figure${p.large ? ' class="large"' : ""}><img src="${esc(p.src)}" alt="${esc(p.legende)}" loading="lazy"><figcaption>${esc(p.legende)}</figcaption></figure>`).join("");
  $("s1links").innerHTML = REALISATIONS.filter(r => r.cadre === "Stage 1")
    .map(r => `<li><a href="#${esc(r.id)}">${esc(r.titre)}</a></li>`).join("");

  // Cartes de réalisations
  const pills = r => r.comp.map(i => `<span class="pill">${esc(COMP_COURT[i])}</span>`).join("");
  const card = r => `<button type="button" class="rc" data-id="${esc(r.id)}" data-cadre="${esc(r.cadre)}">
      <span class="top-l"><span class="tag">${esc(r.cadre)}</span><span>${esc(r.periode)}</span></span>
      <h3>${esc(r.titre)}</h3>
      <p>${todo(r.contexte)}</p>
      <ul class="chips">${r.technos.filter(t => !t.startsWith("À compléter")).slice(0, 5).map(t => `<li>${esc(t)}</li>`).join("")}</ul>
      <span class="pills">${pills(r)}</span>
      <span class="more">Voir le détail →</span>
    </button>`;
  const cards = $("cards");
  cards.innerHTML = REALISATIONS.map(card).join("");

  // Filtres
  const cadres = ["Tout", ...new Set(REALISATIONS.map(r => r.cadre))];
  const filters = $("filters");
  filters.innerHTML = cadres.map((c, i) => `<button type="button" aria-pressed="${i === 0}">${esc(c)}</button>`).join("");
  filters.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    filters.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
    cards.querySelectorAll(".rc").forEach(c => c.hidden = b.textContent !== "Tout" && c.dataset.cadre !== b.textContent);
  });

  // Fenêtre de détail
  const dlg = $("detail");
  const list = a => a.length ? `<ul>${a.map(x => `<li>${todo(x)}</li>`).join("")}</ul>` : '<p><span class="todo">À compléter</span></p>';
  const open = id => {
    const r = REALISATIONS.find(x => x.id === id); if (!r) return;
    $("dMeta").textContent = `${r.cadre} · ${r.lieu} · ${r.periode}`;
    $("dTitle").textContent = r.titre;
    $("dBody").innerHTML = `<h4>Contexte</h4><p>${todo(r.contexte)}</p>
      <h4>Ce que j'ai fait</h4>${list(r.actions)}
      <h4>Outils et technologies</h4><ul class="chips">${r.technos.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
      <h4>Compétences E5 mobilisées</h4>${r.comp.length ? `<ul>${r.comp.map(i => `<li>${esc(COMPETENCES[i])}</li>`).join("")}</ul>` : '<p><span class="todo">À préciser</span></p>'}
      <h4>Productions et preuves</h4>${r.productions.length ? `<ul>${r.productions.map(p => `<li><a href="${esc(p.lien)}">${esc(p.nom)}</a></li>`).join("")}</ul>` : '<p><span class="todo">À ajouter</span></p>'}`;
    if (!dlg.open) dlg.showModal();
  };
  cards.addEventListener("click", e => { const c = e.target.closest(".rc"); if (c) location.hash = c.dataset.id; });
  const close = () => { dlg.close(); history.replaceState(null, "", location.pathname + location.search + "#projets"); };
  $("dClose").addEventListener("click", close);
  dlg.addEventListener("click", e => { if (e.target === dlg) close(); });
  dlg.addEventListener("cancel", e => { e.preventDefault(); close(); });
  dlg.addEventListener("click", e => { const a = e.target.closest('a[href^="#"]'); if (a) dlg.close(); });
  const fromHash = () => { const id = decodeURIComponent(location.hash.slice(1)); if (REALISATIONS.some(r => r.id === id)) open(id); };
  addEventListener("hashchange", fromHash); fromHash();

  // Compétences : barres et matrice
  const max = Math.max(...covered);
  $("bars").innerHTML = COMPETENCES.map((c, i) =>
    `<div class="bar"><span>${esc(c)}</span><span class="track"><span class="fill" style="width:${(covered[i] / max) * 100}%"></span></span><b>${covered[i]}</b></div>`).join("");
  const groups = [...new Set(REALISATIONS.map(r => r.cadre))];
  $("matrix").innerHTML =
    `<thead><tr><th>Réalisation</th>${COMP_COURT.map((c, i) => `<th title="${esc(COMPETENCES[i])}">${esc(c)}</th>`).join("")}</tr></thead>
     <tbody>${groups.map(g => `<tr class="grp"><td colspan="7">${esc(g)}</td></tr>` + REALISATIONS.filter(r => r.cadre === g).map(r =>
       `<tr><td><a href="#${esc(r.id)}">${esc(r.titre)}</a></td>${COMPETENCES.map((_, i) =>
         `<td>${r.comp.includes(i) ? '<span class="dot" role="img" aria-label="oui"></span>' : ""}</td>`).join("")}</tr>`).join("")).join("")}</tbody>`;

  // Veille
  if (typeof VEILLE !== "undefined") $("veilleList").innerHTML = VEILLE.map(v =>
    `<li><span class="vd">${esc(v.date)} · ${esc(v.source)}</span><a href="${esc(v.lien)}">${esc(v.titre)}</a><p>${esc(v.resume)}</p></li>`).join("");
}
