{
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const todo = s => esc(s).replace(/^À compléter/, '<span class="todo">À compléter</span>');

  // Chiffres de l'accueil
  const covered = COMPETENCES.map((_, i) => REALISATIONS.filter(r => r.comp.includes(i)).length);
  document.getElementById("nReal").textContent = REALISATIONS.length;
  document.getElementById("nComp").textContent = covered.filter(n => n > 0).length + "/" + COMPETENCES.length;

  // Matrice réalisations × compétences
  document.getElementById("matrix").innerHTML =
    `<thead><tr><th>Réalisation</th>${COMP_COURT.map((c, i) => `<th title="${esc(COMPETENCES[i])}">${esc(c)}</th>`).join("")}</tr></thead>
     <tbody>${REALISATIONS.map(r => `<tr><td><a href="#${esc(r.id)}">${esc(r.titre)}</a></td>${COMPETENCES.map((_, i) =>
       `<td>${r.comp.includes(i) ? '<span class="dot" aria-label="oui"></span>' : ""}</td>`).join("")}</tr>`).join("")}</tbody>
     <tfoot><tr><td>Total</td>${covered.map(n => `<td>${n}</td>`).join("")}</tr></tfoot>`;

  // Parcours
  document.getElementById("timeline").innerHTML = PARCOURS.map(p =>
    `<li><div class="y">${esc(p.annees)}</div><div><b>${esc(p.titre)}</b><div class="l">${esc(p.lieu)}</div></div></li>`).join("");

  // Stage 1 : photos et liens vers les fiches
  document.getElementById("gal1").innerHTML = PHOTOS_STAGE1.map(p =>
    `<figure${p.large ? ' class="large"' : ""}><img src="${esc(p.src)}" alt="${esc(p.legende)}" loading="lazy"><figcaption>${esc(p.legende)}</figcaption></figure>`).join("");
  document.getElementById("s1links").innerHTML = REALISATIONS.filter(r => r.cadre === "Stage 1")
    .map(r => `<li><a href="#${esc(r.id)}">${esc(r.titre)}</a></li>`).join("");

  // Fiches de réalisations
  const list = (a, cls) => a.length ? `<ul${cls ? ` class="${cls}"` : ""}>${a.map(x => `<li>${todo(x)}</li>`).join("")}</ul>` : '<p><span class="todo">À compléter</span></p>';
  const card = r => `<details class="real" id="${esc(r.id)}" data-cadre="${esc(r.cadre)}">
    <summary><h3>${esc(r.titre)}</h3><span class="tag">${esc(r.cadre)}</span>
      <span class="sub">${esc(r.lieu)} · ${esc(r.periode)}</span>${r.todo ? '<span class="todo">À compléter</span>' : "<span></span>"}</summary>
    <div class="body">
      <div><h4>Contexte</h4><p>${todo(r.contexte)}</p><h4>Ce que j'ai fait</h4>${list(r.actions)}</div>
      <div><h4>Outils et technologies</h4>${list(r.technos, "chips")}
        <h4>Compétences E5 mobilisées</h4>${r.comp.length ? `<ul>${r.comp.map(i => `<li>${esc(COMPETENCES[i])}</li>`).join("")}</ul>` : '<p><span class="todo">À préciser</span></p>'}
        <h4>Productions et documents</h4>${r.productions.length ? `<ul>${r.productions.map(p => `<li><a href="${esc(p.lien)}">${esc(p.nom)}</a></li>`).join("")}</ul>` : '<p><span class="todo">À ajouter</span></p>'}</div>
    </div></details>`;
  const reals = document.getElementById("reals");
  reals.innerHTML = REALISATIONS.map(card).join("");

  // Filtres
  const cadres = ["Tout", ...new Set(REALISATIONS.map(r => r.cadre))];
  const filters = document.getElementById("filters");
  filters.innerHTML = cadres.map((c, i) => `<button type="button" aria-pressed="${i === 0}">${esc(c)}</button>`).join("");
  filters.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    filters.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
    reals.querySelectorAll("details").forEach(d => d.hidden = b.textContent !== "Tout" && d.dataset.cadre !== b.textContent);
  });

  // Veille
  if (typeof VEILLE !== "undefined") document.getElementById("veilleList").innerHTML = VEILLE.map(v =>
    `<li><span class="vd">${esc(v.date)} · ${esc(v.source)}</span><a href="${esc(v.lien)}">${esc(v.titre)}</a><p>${esc(v.resume)}</p></li>`).join("");

  // Ouvre la fiche quand on clique sur un lien vers elle
  const openHash = () => {
    const d = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (d && d.tagName === "DETAILS") { d.hidden = false; d.open = true; d.scrollIntoView(); }
  };
  addEventListener("hashchange", openHash); openHash();
}
