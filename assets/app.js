/* Renders every page from window.SITE (assets/content.js).
   You shouldn't need to edit this file to change content. */
{
  const S = window.SITE;
  const main = document.getElementById("main");
  const draft = !!S.showSampleNotice;

  /* ---------- helpers ---------- */
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  // text: escape, then turn [[placeholder]] into a highlighted span
  const t = (s) => esc(s).replace(/\[\[(.+?)\]\]/g, '<span class="ph">$1</span>');
  const plain = (s) => String(s ?? "").replace(/\[\[(.+?)\]\]/g, "$1");
  const hasPh = (s) => /\[\[/.test(String(s ?? ""));
  const usable = (href) => !!href && !hasPh(href);

  // A button for a link or file. Missing links are hidden on the live site,
  // and shown greyed-out while in draft mode so you can see what's left.
  const btn = (label, href, offNote = "Add this link in assets/content.js") => {
    if (!usable(href)) return draft ? `<span class="btn off" title="${esc(offNote)}">${esc(label)}</span>` : "";
    return `<a class="btn" href="${esc(href)}" target="_blank" rel="noopener">${esc(label)} <span class="arr" aria-hidden="true">↗</span></a>`;
  };
  /* a sample of a project's output, laid out like the email it sends */
  const table = (tb) => `<div class="s-scroll"><table class="s-table">
      <thead><tr>${tb.head.map((h) => `<th scope="col">${t(h)}</th>`).join("")}</tr></thead>
      <tbody>${tb.rows.map((r) => `<tr>${r.map((c, i) => i === 0 ? `<th scope="row">${t(c)}</th>` : `<td${c === "Beat" ? ' class="up"' : c === "Miss" ? ' class="down"' : ""}>${t(c)}</td>`).join("")}</tr>`).join("")}</tbody>
    </table></div>`;
  const sample = (x) => `
    <section class="sec">
      <h2>See it work</h2>
      <figure class="sample">
        <div class="s-head">
          <p class="label">${t(x.label || "Sample")}</p>
          <p class="s-title">${t(x.title)}</p>
          <p class="s-meta">${t(x.meta || "")}${(x.links || []).filter(([, h]) => usable(h)).map(([k, h]) => ` · <a href="${esc(h)}" target="_blank" rel="noopener">${t(k)}</a>`).join("")}</p>
          ${x.headline ? `<p class="s-headline">${t(x.headline)}</p>` : ""}
        </div>
        ${(x.blocks || []).map((b) => `
          <div class="s-block">
            <p class="s-h">${t(b.h)}</p>
            ${b.note ? `<p class="s-note">${t(b.note)}</p>` : ""}
            ${b.table ? table(b.table) : ""}
            ${b.p ? `<p>${t(b.p)}</p>` : ""}
            ${b.list ? `<ul>${b.list.map((li) => `<li>${t(li)}</li>`).join("")}</ul>` : ""}
          </div>`).join("")}
        ${x.foot ? `<figcaption class="s-foot">${t(x.foot)}</figcaption>` : ""}
      </figure>
    </section>`;

  const emailText = () => (S.email ? `<span class="email">${t(S.email)}</span>` : "");

  const expById = (id) => S.experience.find((e) => e.id === id);
  const pitchById = (id) => S.pitches.find((p) => p.id === id);
  const projById = (id) => S.projects.find((p) => p.id === id);
  const callClass = (c) => (/^(sell|short|pass|avoid|underweight)$/i.test(c) ? "down" : "up");
  const docLabel = (p) => (p.type === "Stock" ? "Write-up" : "Memo");
  const fileList = (p) => {
    const f = p.files || {};
    return [["Model", f.model], ["Deck", f.deck], [docLabel(p), f.writeup]].filter(([, v]) => usable(v)).map(([k]) => k);
  };

  const sections = (list = []) =>
    list
      .map((s) => {
        const tag = s.ordered === false ? "ul" : "ol";
        return `<section class="sec"><h2>${t(s.h)}</h2>${s.list ? `<${tag}>${s.list.map((li) => `<li>${t(li)}</li>`).join("")}</${tag}>` : ""}${s.p ? `<p>${t(s.p)}</p>` : ""}</section>`;
      })
      .join("");

  const fromLinks = (ids = []) =>
    ids
      .map(expById)
      .filter(Boolean)
      .map((e) => `<a href="#experience">${t(e.org)}</a>`)
      .join("<br>");

  const press = (n) => `
    <figure class="press">
      ${usable(n.image) ? `<a class="press-img" href="${esc(n.url)}" target="_blank" rel="noopener"><img src="${esc(n.image)}" alt="${esc(n.alt || "")}" loading="lazy" width="1000" height="593"></a>` : ""}
      <figcaption>
        <p class="label">In the news · ${t(n.date)}</p>
        <p class="press-title"><a href="${esc(n.url)}" target="_blank" rel="noopener">${t(n.title)}</a></p>
        <p class="press-src">${t(n.source)}</p>
        ${n.quote ? `<blockquote>“${t(n.quote)}”</blockquote>` : ""}
        <div class="chips">
          <a class="chip" href="${esc(n.url)}" target="_blank" rel="noopener">Read the article ↗</a>
          ${usable(n.clip) ? `<a class="chip" href="${esc(n.clip)}" target="_blank" rel="noopener">Watch a broadcast clip ↗</a>` : ""}
        </div>
      </figcaption>
    </figure>`;

  /* ---------- row templates ---------- */
  const pitchRow = (p) => {
    const files = fileList(p);
    return `
    <a class="row" href="#pitch-${esc(p.id)}">
      <div class="r-when">${t(p.date)}<span class="w2">${t(p.type)}</span></div>
      <div>
        <h3 class="r-title">${t(p.name)}<span class="call ${callClass(p.call)}">${esc(p.call)}</span></h3>
        <p class="r-sub">${t(p.oneLiner)}</p>
      </div>
      <div class="r-meta">${files.length ? `<b>${files.join(" · ")}</b>` : "Files soon"}</div>
    </a>`;
  };

  const projRow = (p) => `
    <a class="row" href="#project-${esc(p.id)}">
      <div class="r-when">${t(p.year)}<span class="w2">${t(p.kind)}</span></div>
      <div>
        <h3 class="r-title">${t(p.name)}</h3>
        <p class="r-sub">${t(p.oneLiner)}</p>
      </div>
      <div class="r-meta">${p.stack.map(t).join(" · ")}</div>
    </a>`;

  const mini = (href, title, sub) => `<a class="mini" href="${href}"><h3 class="r-title">${title}</h3><p class="r-sub">${sub}</p></a>`;
  /* ---------- pages ---------- */
  const pages = {
    about() {
      const a = S.about;
      return `
        <div class="split">
          <div class="body">
            <h1 class="hero-name">${esc(S.name)}</h1>
            <div class="intro">${a.intro.map((p) => `<p>${t(p)}</p>`).join("")}</div>
            <div class="btns">
              ${btn("Résumé", S.links.resume, "Save your CV as a PDF in assets/files/ and set links.resume")}
              ${btn("LinkedIn", S.links.linkedin)}
              ${emailText()}
            </div>
          </div>
          <aside class="side" aria-label="At a glance">
            ${a.sidebar.map((g) => `<div class="grp"><p class="label">${esc(g.label)}</p>${g.lines.map((l) => `<p class="val">${t(l)}</p>`).join("")}</div>`).join("")}
          </aside>
        </div>
        <div class="recent">
          <section>
            <p class="label">Latest pitches</p>
            ${S.pitches.slice(0, 3).map((p) => mini(`#pitch-${esc(p.id)}`, `${t(p.name)}<span class="call ${callClass(p.call)}">${esc(p.call)}</span>`, t(p.oneLiner))).join("")}
            <a class="more" href="#pitches">All pitches →</a>
          </section>
          <section>
            <p class="label">Latest projects</p>
            ${S.projects.slice(0, 3).map((p) => mini(`#project-${esc(p.id)}`, t(p.name), t(p.oneLiner))).join("")}
            <a class="more" href="#projects">All projects →</a>
          </section>
        </div>`;
    },

    experience() {
      const groups = [["work", "Work"], ["clubs", "Investing, clubs & leadership"]];
      const bullets = (b = []) => (b.length ? `<ul>${b.map((x) => `<li>${t(x)}</li>`).join("")}</ul>` : "");
      const entry = (e) => {
        const related = [
          ...S.pitches.filter((p) => (p.from || []).includes(e.id)).map((p) => `<a class="chip" href="#pitch-${esc(p.id)}"><i>Pitch</i> ${t(p.name)} →</a>`),
          ...S.projects.filter((p) => (p.from || []).includes(e.id)).map((p) => `<a class="chip" href="#project-${esc(p.id)}"><i>Project</i> ${t(p.name)} →</a>`)
        ];
        const org = usable(e.url) ? `<a href="${esc(e.url)}" target="_blank" rel="noopener">${t(e.org)}</a>` : t(e.org);
        const body = e.roles
          ? e.roles.map((r) => `<div class="subrole"><p class="role">${t(r.role)}<span class="rdates">${t(r.dates)}</span></p>${bullets(r.bullets)}</div>`).join("")
          : `<p class="role">${t(e.role)}</p>${bullets(e.bullets)}`;
        return `
          <article class="row exp" id="exp-${esc(e.id)}">
            <div class="r-when">${t(e.dates)}<span class="w2">${t(e.location)}</span></div>
            <div>
              <h3 class="r-title">${org}</h3>
              ${body}
              ${related.length ? `<div class="chips">${related.join("")}</div>` : ""}
              ${e.press ? press(e.press) : ""}
            </div>
          </article>`;
      };
      const honorRow = (h) => {
        const p = h.pitch && pitchById(h.pitch);
        const link = p
          ? `<a class="chip" href="#pitch-${esc(p.id)}"><i>Pitch</i> ${t(p.name)} →</a>`
          : usable(h.url) ? `<a class="chip" href="${esc(h.url)}" target="_blank" rel="noopener">${esc(h.urlLabel || "Link")} ↗</a>` : "";
        return `<div class="row honor"><div class="r-when">${t(h.date)}</div><div><p class="h-name">${t(h.name)}</p></div><div class="h-link">${link}</div></div>`;
      };
      const honors = (S.honors || []).length
        ? `<section class="group"><p class="label">Honors</p>${S.honors.map(honorRow).join("")}</section>`
        : "";
      return `
        <div class="page-head">
          <div><h1>Experience</h1><p>Jobs, funds, and clubs. Anything I pitched or built along the way is linked under each one.</p></div>
          <div class="btns" style="margin:0">${btn("Full résumé", S.links.resume, "Save your CV as a PDF in assets/files/ and set links.resume")}</div>
        </div>
        ${groups
          .map(([key, label]) => {
            const items = S.experience.filter((e) => e.group === key);
            return items.length ? `<section class="group"><p class="label">${label}</p>${items.map(entry).join("")}</section>` : "";
          })
          .join("")}
        ${honors}`;
    },

    pitches() {
      return `
        <div class="page-head">
          <div><h1>Pitches</h1><p>Stock and venture pitches, each with the model, deck, or memo behind it. Some calls will age well. All of them stay here.</p></div>
          <div class="filters" role="group" aria-label="Filter pitches">
            <button type="button" data-f="all" aria-pressed="true">All</button>
            <button type="button" data-f="Stock" aria-pressed="false">Stocks</button>
            <button type="button" data-f="Venture" aria-pressed="false">Venture</button>
          </div>
        </div>
        <section class="group" id="pitch-list">${S.pitches.map(pitchRow).join("")}</section>`;
    },

    projects() {
      const years = [...new Set(S.projects.map((p) => p.year))];
      return `
        <div class="page-head">
          <div><h1>Projects</h1><p>Mostly code. Usually something I built because I needed it for a pitch, a deal, or my own curiosity.</p></div>
        </div>
        ${years.map((y) => `<section class="group"><p class="label">${esc(plain(y))}</p>${S.projects.filter((p) => p.year === y).map(projRow).join("")}</section>`).join("")}`;
    },

    pitch(p) {
      const f = p.files || {};
      const isStock = p.type === "Stock";
      const modelBtn = isStock || usable(f.model) ? btn("Model", f.model, "Add the .xlsx to assets/files/ and set files.model") : "";
      return `
        <div class="crumb"><a href="#pitches">← Pitches</a></div>
        <div class="split detail">
          <div class="body">
            <h1>${t(p.name)}</h1>
            <p class="lede">${t(p.oneLiner)}</p>
            <div class="btns">
              ${modelBtn}
              ${btn("Deck", f.deck, "Add the PDF to assets/files/ and set files.deck")}
              ${btn(docLabel(p), f.writeup, "Add the PDF to assets/files/ and set files.writeup")}
            </div>
            ${sections(p.sections)}
          </div>
          <aside class="side" aria-label="Pitch facts">
            <div class="grp"><p class="label">Call</p><p class="big" style="color:var(--${callClass(p.call)})">${esc(p.call)}</p></div>
            <div class="grp"><p class="label">${isStock ? "Stock" : "Company"}</p><p class="val">${t(p.name)}${p.ticker ? ` (${t(p.ticker)})` : ""}<br>${t(p.date)}</p></div>
            ${(p.facts || []).map(([k, v]) => `<div class="grp"><p class="label">${t(k)}</p><p class="val">${t(v)}</p></div>`).join("")}
            ${(() => {
              const comps = (S.honors || []).filter((h) => h.pitch === p.id).map((h) => `<a href="#experience">${t(h.name)}</a>`);
              const all = [fromLinks(p.from), ...comps].filter(Boolean);
              return all.length ? `<div class="grp"><p class="label">Pitched at</p><p class="val">${all.join("<br>")}</p></div>` : "";
            })()}
          </aside>
        </div>`;
    },

    project(p) {
      const l = p.links || {};
      return `
        <div class="crumb"><a href="#projects">← Projects</a></div>
        <div class="split detail">
          <div class="body">
            <h1>${t(p.name)}</h1>
            <p class="lede">${t(p.oneLiner)}</p>
            <div class="btns">${btn("Code", l.github)}${btn("Try it", l.live)}</div>
            ${usable(p.image) ? `<figure class="shot"><img src="${esc(p.image)}" alt="${esc(p.imageAlt || "")}" loading="lazy"></figure>` : ""}
            ${sections(p.sections)}
            ${p.sample ? sample(p.sample) : ""}
          </div>
          <aside class="side" aria-label="Project facts">
            <div class="grp"><p class="label">Year</p><p class="val">${t(p.year)}</p></div>
            <div class="grp"><p class="label">Type</p><p class="val">${t(p.kind)}</p></div>
            <div class="grp"><p class="label">Built with</p><div class="tags">${p.stack.map((s) => `<span class="tag">${t(s)}</span>`).join("")}</div></div>
            ${(p.from || []).length ? `<div class="grp"><p class="label">Part of</p><p class="val">${fromLinks(p.from)}</p></div>` : ""}
          </aside>
        </div>`;
    },

    notFound() {
      return `<div class="empty"><h1>Nothing here.</h1><p>That page moved or never existed. <a href="#about">Head home →</a></p></div>`;
    }
  };

  /* ---------- router (hash-based: works on GitHub Pages with zero config) ---------- */
  const titles = { about: S.name, experience: "Experience", pitches: "Pitches", projects: "Projects" };
  let lastHash = null;

  function render() {
    let h = decodeURIComponent(location.hash.slice(1)) || "about";
    if (h === "main") h = lastHash || "about";
    let html, section, title;

    if (h.startsWith("pitch-")) {
      const p = pitchById(h.slice(6));
      html = p ? pages.pitch(p) : pages.notFound();
      section = "pitches";
      title = p ? plain(p.name) : "Not found";
    } else if (h.startsWith("project-")) {
      const p = projById(h.slice(8));
      html = p ? pages.project(p) : pages.notFound();
      section = "projects";
      title = p ? plain(p.name) : "Not found";
    } else if (titles[h]) {
      html = pages[h]();
      section = h;
      title = titles[h];
    } else {
      html = pages.notFound();
      section = "";
      title = "Not found";
    }

    main.innerHTML = html;
    document.title = title === S.name ? S.name : `${title} · ${S.name}`;
    document.querySelectorAll("[data-nav]").forEach((a) => {
      if (a.dataset.nav === section) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    if (lastHash !== null && lastHash !== h) window.scrollTo(0, 0);
    lastHash = h;

    if (h === "pitches") bindFilters();
  }

  function bindFilters() {
    const list = document.getElementById("pitch-list");
    const buttons = document.querySelectorAll(".filters button");
    buttons.forEach((b) =>
      b.addEventListener("click", () => {
        buttons.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        const f = b.dataset.f;
        const items = f === "all" ? S.pitches : S.pitches.filter((p) => p.type === f);
        list.innerHTML = items.map(pitchRow).join("");
      })
    );
  }

  /* ---------- notice + footer ---------- */
  if (draft) {
    const n = document.getElementById("notice");
    n.innerHTML = `Draft: <span class="ph">highlighted</span> bits still need filling in, in <code>assets/content.js</code>.`;
    n.hidden = false;
  }

  const footLinks = [
    usable(S.links.linkedin) ? `<a href="${esc(S.links.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>` : "",
    usable(S.links.resume) ? `<a href="${esc(S.links.resume)}" target="_blank" rel="noopener">Résumé</a>` : ""
  ].filter(Boolean);
  document.getElementById("foot").innerHTML = `
    <span>${esc(S.name)} · ${new Date().getFullYear()}</span>
    <nav aria-label="Contact">${S.email ? `<span>${t(S.email)}</span>` : ""}${footLinks.join("")}</nav>`;

  document.querySelector(".skip").addEventListener("click", (e) => { e.preventDefault(); main.focus(); });
  window.addEventListener("hashchange", render);
  render();
}
