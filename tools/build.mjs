import {
  me,
  career,
  awards,
  interests,
  skills,
  work,
} from "../content/profile.mjs";
import { art } from "./art.mjs";
import { marked } from "marked";
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";
const origin = "https://ssdalai.in";
const pdf = "/output/pdf/Sudhansu-Sekhar-Dalai.pdf";
const esc = (s) =>
  s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const posts = readdirSync("content/notes")
  .filter((x) => x.endsWith(".md"))
  .map((file) => {
    const [heading, ...lines] = readFileSync("content/notes/" + file, "utf8")
      .trim()
      .split("\n");
    const text = lines.join("\n").trim();
    return {
      slug: file.slice(0, -3),
      title: heading.replace(/^# /, ""),
      html: marked.parse(text),
      description: text.split("\n")[0],
      minutes: Math.max(1, Math.ceil(text.split(/\s+/).length / 200)),
    };
  })
  .reverse();
const stackText = (p) =>
  p.stack
    .replace("Spring Boot", "Spring_Boot")
    .split(" ")
    .slice(0, 4)
    .join(" · ")
    .replace("Spring_Boot", "Spring Boot");
const pageURLs = [];
const icon = (paths) =>
  `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">${paths}</svg>`;
const moon = icon('<path d="M21 14A9 9 0 0 1 10 3 9.2 9.2 0 1 0 21 14Z"/>');
const terminal = icon('<path d="m4 6 6 6-6 6m9 0h7"/>');
const arrow = icon('<path d="M5 19 19 5M5 5h14v14"/>');
const down = icon('<path d="M12 3v17m-7-7 7 7 7-7"/>');
const shuffle = icon(
  '<path d="M3 6h3c5 0 7 12 12 12h3m-4-4 4 4-4 4M3 18h3q2 0 4-3m4-6q2-3 4-3h3m-4-4 4 4-4 4"/>',
);
const nav = [
  ["Projects", "/#projects"],
  ["Experience", "/#experience"],
  ["Writing", "/notes/"],
  ["About", "/#about"],
  ["Now", "/now/"],
];
const commands = [
  ["Home", "/"],
  ...nav,
  ["Skills", "/#skills"],
  ["GitHub activity", "/#activity"],
  ["Awards", "/#awards"],
  ["Guestbook", "/#guestbook"],
  ["Résumé", "/resume/"],
  ["Contact", "/#contact"],
  ...work.map((p) => [p.name, "/projects/" + p.id + "/"]),
  ...posts.map((n) => [n.title, "/notes/" + n.slug + "/"]),
];
const menu = `<dialog id="menu" aria-label="Command palette"><div class="tools"><button data-mode="search">Navigate</button><button data-mode="shell">${terminal} Terminal</button><button id="close" aria-label="Close">Esc ×</button></div><div id="log" role="log" hidden></div><input id="command" aria-controls="options" type="text" aria-label="Search pages or type a command" autocomplete="off" spellcheck="false" placeholder="Find a project, note or page…"><div id="options">${commands.map(([title, url]) => `<a href="${url}">${title} <small>${url.startsWith("/projects/") ? "Project" : url.startsWith("/notes/") && url != "/notes/" ? "Note" : "↗"}</small></a>`).join("")}</div></dialog>`;
const header = `<a class="skip" href="#main">Skip to content</a><header><a class="logo" href="/" aria-label="Home">SSD<em>.</em></a><nav>${nav.map(([title, url]) => `<a href="${url}">${title}</a>`).join("")}</nav><div class="utilities"><button class="key" data-menu="search" aria-label="Search and navigate" title="Commands (Ctrl or Command K)">⌘ K</button><button id="theme" aria-label="Change theme" title="Change theme">${moon}</button><a class="button contact" href="/#contact">Get in touch ${arrow}</a></div></header>`;
const footer = `<footer><a class="logo" href="/">SSD<em>.</em></a><small>© ${me.name}</small><button data-menu="shell">${terminal} Terminal</button><a href="#top">Back to top ↑</a></footer>`;
function save(path, html) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, html.replace(/ +$/gm, "") + "\n");
}
function page(url, title, description, html, kind = "") {
  const full =
    url === "/" ? me.name + " — Backend Engineer" : title + " — " + me.name;
  const desc = esc(description);
  if (url != "/404.html") pageURLs.push(origin + url);
  save(
    url === "/"
      ? "index.html"
      : url.endsWith("/")
        ? url.slice(1) + "index.html"
        : url.slice(1),
    `<!doctype html>
<html lang="en" id="top">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${desc}">
${url === "/404.html" ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${origin + url}">`}
<link rel="icon" href="/mark.svg"><link rel="preload" as="font" href="/fonts/sans.woff2" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/style.css">
<meta property="og:type" content="${kind === "reading" ? "article" : "website"}"><meta property="og:url" content="${origin + url}">
<meta property="og:title" content="${esc(full)}"><meta property="og:description" content="${desc}">
<meta property="og:image" content="${origin}/share.png"><meta property="og:image:alt" content="Sudhansu Sekhar Dalai, backend engineer"><meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "Person", name: me.name, url: origin, sameAs: [me.github, me.linkedin], jobTitle: me.job, worksFor: { "@type": "Organization", name: me.company }, image: origin + me.headshot })}</script>
<script>try{document.documentElement.dataset.theme=localStorage.getItem('portfolio-theme')||'system'}catch{}</script>
<script src="/site.js" defer></script>
${url === "/" ? '<script src="/knot.js" defer></script><script src="/feed.js" defer></script>' : ""}
${me.analytics ? `<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token":"${me.analytics}"}'></script>` : ""}
</head>
<body class="${kind}">${header}
<main id="main">${html}</main>
${footer}${menu}</body></html>`,
  );
}
const heading = (name, action = "") =>
  `<div class="heading"><h2>${name}<em>.</em></h2>${action}</div>`;
const title = (name) => `<h1>${name}<em>.</em></h1>`;
const link = (url, label) =>
  `<a class="textlink" href="${url}">${label} ${arrow}</a>`;
const paperLink = `<a class="button" href="${pdf}" download>Download PDF ${down}</a>`;
const intro = `<section class="hero">
<div class="intro"><div class="identity"><a href="#about"><img src="${me.headshot}" width="52" height="52" alt="${me.name}"></a><div><strong>${me.role}</strong><div class="muted">${me.job} at ${me.company}</div></div></div>
${title("Sudhansu<br>Sekhar Dalai")}
<p>${me.intro}</p>
<div class="actions"><a class="button fill" href="#projects">View projects ${down}</a><a class="button" href="/resume/">Résumé ${arrow}</a></div>
<div class="meta"><span class="clock">${me.city}, India · <time data-timezone="${me.zone}">IST</time></span>${link(me.github, "GitHub")}${link(me.linkedin, "LinkedIn")}</div></div>
<figure><canvas tabindex="0" aria-label="3D knot. Drag or press the arrow keys to rotate it."></canvas><figcaption><span id="caption" aria-live="polite">Fig. 01 / Trefoil</span><span class="hint">Drag to rotate</span><button id="shuffle" aria-label="Change geometric drawing" title="Change drawing">${shuffle}</button></figcaption></figure></section>`;
const card = (p) =>
  `<a href="/projects/${p.id}/" class="card" data-type="${p.type}">${art(p)}<div class="cardtitle"><h3>${p.name}</h3>${arrow}</div><p>${p.intro}</p><small>${stackText(p)}</small></a>`;
const projects = `<section id="projects">
${heading("Selected projects", link(me.github + "?tab=repositories", "More on GitHub"))}
<div class="filters" role="group" aria-label="Filter projects">${["All", "Backend", "AI/ML", "Full-stack", "Finance", "Tools"].map((f, i) => `<button aria-pressed="${!i}" data-filter="${f}">${f === "Full-stack" ? "Full stack" : f}</button>`).join("")}</div>
<div class="cards">${work.map(card).join("\n")}</div>
<button class="button more" aria-expanded="false" id="more" hidden>Show all ${work.length} projects +</button></section>`;
const experience = `<section id="experience" class="split"><div>${heading("Experience")}${link("/resume/", "View résumé")}</div><div class="timeline">${career.map(([date, job, company, desc], i) => `<details ${i === 0 ? "open" : ""}><summary><small>${date}</small><strong>${job}</strong>${company}</summary><p>${desc}</p></details>`).join("")}</div></section>`;
const skillmap = `<section id="skills">${heading("Technical skills")}<p>Choose a tool to see where I’ve used it.</p><div class="split tools-grid"><div>${Object.entries(
  skills,
)
  .map(
    ([group, items]) =>
      `<div class="skillset"><small>${group}</small><div>${items.map((name) => `<button data-tech="${name}" aria-pressed="${name === "Python"}">${name}</button>`).join("")}</div></div>`,
  )
  .join("")}</div>
<div id="matched" aria-live="polite"><small>Projects using <strong>Python</strong></small>${work.map((p) => `<a data-stack="|${p.stack.replace("Spring Boot", "Spring_Boot").replaceAll(" ", "|").replace("Spring_Boot", "Spring Boot")}|" href="/projects/${p.id}/">${p.name} ${arrow}</a>`).join("")}</div></div></section>`;
const activity = `<section id="activity">${heading("On GitHub", link(me.github, "@ssdalai"))}
<div id="feed"><p>Loading public activity…</p></div>
<div class="columns"><div><small>Recent pushes</small><div id="recent"></div></div>
<div><small>Merged contributions</small><a class="item" href="https://github.com/kestra-io/kestra/pull/18780">Kestra · Time window validation ${arrow}</a><a class="item" href="https://github.com/moelomda/context-atlas/pull/15">Context Atlas · Portable npm commands ${arrow}</a></div></div></section>`;
const noteList = (items) =>
  items
    .map(
      (n) =>
        `<a class="item note" href="/notes/${n.slug}/"><h3>${n.title}</h3><small>${n.minutes} min</small>${arrow}</a>`,
    )
    .join("");
const notes = `<section id="writing">${heading("Engineering notes", link("/notes/", "All notes"))}${noteList(posts.slice(0, 3))}</section>`;
const awardsHTML = `<section id="awards">${heading("Recognition")}<div class="awards">${awards.map(([name, desc], i) => `<article><small>/ 0${i + 1}</small><h3>${name}</h3><p>${desc}</p></article>`).join("")}</div><details><summary>Certificates</summary>${me.certificates.map((c) => link(c.url, c.title)).join("") || "<p>Certificate links coming soon.</p>"}</details>
<div class="links">${link(me.codeforces, "Codeforces")}<span id="rating"></span>${link(me.leetcode, "LeetCode")}</div></section>`;
const about = `<section id="about" class="split"><div>${heading("About me")}<img src="${me.headshot}" width="200" height="200" loading="lazy" alt="${me.name}"></div><div><p class="lead">I studied electrical engineering at IIT Bhubaneswar. A project on ECG signals got me interested in how software makes sense of the physical world.</p>
<p>From there I went on to study images of skin and concrete. Today I’m drawn to backend problems where a small decision about how to store data changes what you can learn from it later.</p>
${link("/now/", "What I’m doing now")}<h3>Beyond code</h3>
${interests.map(([t, d]) => `<details><summary>${t}</summary><p>${d}</p></details>`).join("")}</div></section>`;
const contact = `<section class="split" id="contact"><div>${heading("Let’s talk")}<p>Have a project in mind or a question about a note?</p><div class="links"><a class="button fill" href="mailto:${me.email}">Email me ${arrow}</a>${link(me.linkedin, "LinkedIn")}</div></div>
<div id="guestbook"><h3>Guestbook</h3>${me.guestbook.map((g) => `<blockquote>${esc(g.message)} — ${esc(g.name)}</blockquote>`).join("")}
<p>Leave a public note. Your email app will open a draft. I review each submission before publishing your display name and message here.</p>
<form id="guest" action="mailto:${me.email}"><label>Display name<input required name="author" maxlength="48" pattern=".*\\S.*"></label><label>Message<textarea required name="message" maxlength="400" rows="3"></textarea></label><button class="button">Prepare email ${arrow}</button></form></div></section>`;
page(
  "/",
  "Backend engineer",
  me.intro,
  intro +
    projects +
    experience +
    skillmap +
    activity +
    notes +
    about +
    awardsHTML +
    contact,
  "home",
);

for (const [i, p] of work.entries()) {
  const related = posts.find((n) => n.slug === p.note);
  const next = work[(i + 1) % work.length];
  page(
    "/projects/" + p.id + "/",
    p.name,
    p.intro,
    `<article class="story">
 <a href="/#projects">← All projects</a>${title(p.name)}<p class="lead">${p.intro}</p>${art(p)}
 <small>${p.stack}</small>
 <h2>The problem</h2><p>${p.challenge}</p>
 <h2>How it works</h2><ol class="flow">${p.flow.map((s) => `<li>${s}</li>`).join("")}</ol><p>${p.solution}</p><p>${p.detail}</p>
 ${p.repo ? link(me.github + "/" + p.repo, "View repository") : p.link ? link(p.link, "View pull request") : ""}
 ${related ? noteList([related]) : ""}
 <div class="next">${link("/projects/" + next.id + "/", "Next project · " + next.name)}</div></article>`,
    "reading",
  );
}
page(
  "/notes/",
  "Engineering notes",
  "Short articles on backend engineering, machine learning and personal finance tools.",
  `<section>${title("Engineering notes")}<p class="lead">Things I’ve learned while building software, one problem at a time.</p>${noteList(posts)}</section>`,
);
for (const [i, n] of posts.entries()) {
  const next = posts[(i + 1) % posts.length];
  page(
    "/notes/" + n.slug + "/",
    n.title,
    n.description,
    `<article class="story"><a href="/notes/">← Engineering notes</a>${title(n.title)}<small>Engineering notes · ${n.minutes} min read</small>${n.html}<div class="next">${link("/notes/" + next.slug + "/", "Read next · " + next.title)}</div></article>`,
    "reading",
  );
}
page(
  "/now/",
  "Now",
  "Current work, interests and tools in Bengaluru.",
  `<article class="story"><a href="/#about">← About me</a>${title("Now")}<small>December 2026 · Bengaluru</small>
<h2>Work</h2><p>${me.intro}</p>
<h2>On my desk</h2><p>I’m bringing my projects and engineering notes together on this site. The first case studies look at importing financial statements, reconciling bond payments and sharing rate limits across servers.</p>
${link("/#projects", "Explore the projects")}
<h2>Tools I use</h2><p>Git and GitHub for version control, Codex for development, Jupyter for experiments and Docker for running services locally.</p>
<h2>Off the clock</h2>
${[
  ["Reading", me.reading],
  ["Learning", me.learning],
  ["Travel", me.travel],
]
  .map(
    ([label, val]) =>
      `<div class="item">${label}<small>${val || "Update coming soon"}</small></div>`,
  )
  .join("")}
<h2>Photo journal</h2>${me.photos.map((p) => `<div class="photo"><img src="${p.src}" alt="${esc(p.alt)}"><p>${esc(p.caption)}</p></div>`).join("") || "<p>First photos coming soon.</p>"}</article>`,
);
const resume = `<div class="printbar">${paperLink}<button class="button" id="print">Print</button></div>
<article class="paper">
<h1>${me.name}<em>.</em></h1><p class="lead">${me.role} · ${me.city}, India</p>
<div class="addresses"><a href="${origin}">ssdalai.in</a><a href="mailto:${me.email}">${me.email}</a><a href="${me.github}">GitHub</a><a href="${me.linkedin}">LinkedIn</a></div>
<h2>Experience</h2>
${[career[0], career[2]].map(([t, job, org, d]) => `<h3>${job} · ${org}</h3><small>${t}</small><p>${d}</p>`).join("")}
<h2>Selected projects</h2>
${[work[2], work[0], work[1]].map((p) => `<h3><a href="${origin}/projects/${p.id}/">${p.name} ↗</a></h3><small>${p.stack}</small><p>${p.summary}</p>`).join("")}
<h2>Education</h2><h3>${career[3][1]} · IIT Bhubaneswar</h3><p>${awards[0][1]}</p>
<h2>Open source</h2><p><a href="https://github.com/kestra-io/kestra/pull/18780">Kestra #18780</a> · Time window validation fix<br><a href="${work[5].link}">Context Atlas #15</a> · Cross-shell npm documentation</p>
<h2>Skills</h2><p>${Object.values(skills).flat().join(" · ")}</p></article>`;
page(
  "/resume/",
  "Résumé",
  "Experience, education, projects and engineering skills.",
  resume,
  "resume",
);
page(
  "/404.html",
  "Page missing",
  "Return to the portfolio.",
  `<section><small>Error 404</small>${title("Off the map")}<p>This address doesn’t lead to a page. Try the project index or search the site.</p><div class="links"><a class="button fill" href="/">Go home</a><button class="button" data-menu="search">Search</button></div></section>`,
);
save(
  "sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    pageURLs.map((u) => "<url><loc>" + u + "</loc></url>").join("\n") +
    "</urlset>",
);
save(
  "robots.txt",
  "User-agent: *\nAllow: /\nSitemap: " + origin + "/sitemap.xml",
);
