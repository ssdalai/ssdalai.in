(() => {
  const $ = (s) => document.querySelector(s),
    all = (s) => [...document.querySelectorAll(s)];
  const root = document.documentElement;
  const theme = $("#theme");
  const modes = ["system", "light", "dark"];
  const icons = [
    '<rect x="2" y="4" width="20" height="14" rx="2"/><path d="M7 21h10m-5-3v3"/>',
    '<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>',
    theme.firstElementChild.innerHTML,
  ];
  function setMode(i) {
    root.dataset.theme = modes[i];
    theme.firstElementChild.innerHTML = icons[i];
    theme.title = modes[i] + " theme · switch to " + modes[(i + 1) % 3];
    theme.setAttribute("aria-label", theme.title);
  }
  setMode(Math.max(0, modes.indexOf(root.dataset.theme)));
  theme.onclick = () => {
    setMode((modes.indexOf(root.dataset.theme) + 1) % 3);
    try {
      localStorage.setItem("portfolio-theme", root.dataset.theme);
    } catch {}
  };
  const clock = $("time");
  if (clock) {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: clock.dataset.timezone,
      hour: "2-digit",
      minute: "2-digit",
    });
    const tick = () => {
      clock.textContent = fmt.format(new Date()) + " IST";
    };
    tick();
    setInterval(tick, 15000);
  }
  const menu = $("#menu"),
    field = $("#command"),
    log = $("#log"),
    options = $("#options");
  const pages = all("#options a");
  let shell = false,
    selected = 0;
  function search(offset = 0) {
    const matches = pages.filter((a) => {
      a.hidden = !a.textContent
        .toLowerCase()
        .includes(field.value.trim().toLowerCase());
      return !a.hidden;
    });
    selected = offset
      ? (selected + offset + matches.length) % matches.length || 0
      : 0;
    pages.forEach((a) =>
      a.classList.toggle("selected", a === matches[selected]),
    );
    if (matches.length) matches[selected].scrollIntoView({ block: "nearest" });
    else options.dataset.empty = "No matching pages";
    if (matches.length) delete options.dataset.empty;
    return matches[selected];
  }
  function say(text) {
    const row = document.createElement("div");
    row.textContent = text;
    log.append(row);
    log.scrollTop = log.scrollHeight;
  }
  const help =
    "Try about, projects, experience, skills, notes, now, resume, contact, github, theme, clear, exit or help.";
  function openMenu(mode) {
    if (!menu.open) menu.showModal();
    shell = mode === "shell";
    all("[data-mode]").forEach((b) =>
      b.setAttribute("aria-pressed", b.dataset.mode === mode),
    );
    options.hidden = shell;
    log.hidden = !shell;
    field.value = "";
    field.placeholder = shell
      ? "$ Enter command"
      : "Find a project, note or page…";
    if (shell && !log.children.length) say(help);
    if (!shell) search();
    field.focus();
  }
  function run() {
    const cmd = field.value.trim().toLowerCase();
    field.value = "";
    say("$ " + cmd);
    if (cmd === "clear") log.replaceChildren();
    else if (cmd === "theme") {
      theme.click();
      say(root.dataset.theme);
    } else if (cmd === "exit") menu.close();
    else if (cmd === "help") say(help);
    else if (cmd === "sudo" || cmd === "42" || cmd === "knot") {
      if ($("#shuffle"))
        say("Unlocked a fourth drawing. Press Escape to see it.");
      if ($("#shuffle")) {
        window.dispatchEvent(new Event("bonus"));
        menu.addEventListener(
          "close",
          () => document.querySelector("canvas").focus(),
          { once: true },
        );
      } else say("Try knot on the home page.");
    } else {
      const path = Object.entries({
        home: "/",
        about: "/#about",
        skills: "/#skills",
        projects: "/#projects",
        experience: "/#experience",
        notes: "/notes/",
        contact: "/#contact",
        now: "/now/",
        resume: "/resume/",
        github: "https://github.com/ssdalai",
      }).find(([k]) => k === cmd)?.[1];
      if (path) {
        menu.close();
        location.href = path;
      } else say("Unknown command. " + help);
    }
  }
  all("[data-menu]").forEach(
    (b) => (b.onclick = () => openMenu(b.dataset.menu)),
  );
  all("[data-mode]").forEach(
    (b) => (b.onclick = () => openMenu(b.dataset.mode)),
  );
  $("#close").onclick = () => menu.close();
  pages.forEach((a) => (a.onclick = () => menu.close()));
  field.oninput = () => {
    if (!shell) search();
  };
  field.onkeydown = (e) => {
    if (e.key === "Enter") shell ? run() : $("#options .selected")?.click();
    if (!shell && ["ArrowDown", "ArrowUp"].includes(e.key)) {
      e.preventDefault();
      search(e.key === "ArrowDown" ? 1 : -1);
    }
  };
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      menu.open ? menu.close() : openMenu("search");
    }
  });
  if ($("#print")) $("#print").onclick = () => window.print();
  if ($(".reading")) {
    const bar = document.createElement("div");
    bar.id = "progress";
    document.body.append(bar);
    const update = () => {
      bar.style.transform =
        "scaleX(" +
        Math.min(1, scrollY / Math.max(1, root.scrollHeight - innerHeight)) +
        ")";
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
  }
  if (!$(".hero")) return;
  const more = $("#more");
  more.hidden = false;
  function filter(type, expanded) {
    all("[data-filter]").forEach((b) =>
      b.setAttribute("aria-pressed", b.dataset.filter === type),
    );
    all(".card").forEach(
      (card, i) =>
        (card.hidden =
          type === "All"
            ? i >= 4 && !expanded
            : !card.dataset.type.split(" ").includes(type)),
    );
    more.hidden = type !== "All";
    more.setAttribute("aria-expanded", expanded);
    more.textContent = expanded
      ? "Show fewer −"
      : "Show all " + all(".card").length + " projects +";
  }
  all("[data-filter]").forEach(
    (b) => (b.onclick = () => filter(b.dataset.filter, false)),
  );
  more.onclick = () => {
    const expand = more.getAttribute("aria-expanded") === "false";
    filter("All", expand);
    if (!expand) $("#projects").scrollIntoView();
    else all(".card")[4].focus({ preventScroll: true });
  };
  filter("All", false);
  function matchTech(name) {
    $("#matched strong").textContent = name;
    all("[data-stack]").forEach(
      (a) => (a.hidden = !a.dataset.stack.includes("|" + name + "|")),
    );
    all("[data-tech]").forEach((b) =>
      b.setAttribute("aria-pressed", b.dataset.tech === name),
    );
  }
  all("[data-tech]").forEach(
    (b) => (b.onclick = () => matchTech(b.dataset.tech)),
  );
  matchTech("Python");
  $("#guest").onsubmit = (e) => {
    e.preventDefault();
    const form = e.target,
      fields = new FormData(form);
    const message = fields.get("message").trim();
    if (!message) {
      form.elements.message.focus();
      return;
    }
    location.href =
      form.action +
      "?subject=Portfolio%20guestbook&body=" +
      encodeURIComponent(
        "For publication in your guestbook\nDisplay name: " +
          fields.get("author").trim() +
          "\n\n" +
          message,
      );
  };
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver((entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("entered");
          obs.unobserve(e.target);
        }
      }),
    );
    all("section:not(.hero)").forEach((s) => obs.observe(s));
  }
})();
