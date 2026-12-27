(async () => {
  const feed = document.querySelector("#feed");
  const recent = document.querySelector("#recent");
  const node = (tag, text, cls) => {
    const n = document.createElement(tag);
    n.textContent = text;
    if (cls) n.className = cls;
    return n;
  };
  function display({
    days,
    updated,
    count,
    recent: repos,
    languages,
    codeforces,
  }) {
    const head = node("div", "", "stats");
    const total = days.reduce((n, d) => n + d[2], 0);
    const top = Object.entries(languages)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([s]) => s)
      .join(" · ");
    head.append(
      node("strong", total + " contributions"),
      node("span", count + " public repositories"),
      node("span", "Top languages · " + top),
    );
    const container = node("div", "", "year");
    const graph = node("div", "", "heatmap");
    graph.setAttribute("role", "img");
    graph.setAttribute("aria-label", total + " contributions in the past year");
    graph.style.gridTemplateColumns =
      "repeat(" +
      Math.ceil((new Date(days[0][0]).getUTCDay() + days.length) / 7) +
      ",1fr)";
    const info = node(
      "small",
      "Last 12 months · Updated " + updated.slice(0, 10),
    );
    days.forEach(([date, level, num], i) => {
      const d = node("span", "", "level" + level);
      if (!i) d.style.gridRowStart = new Date(date).getUTCDay() + 1;
      d.title = date + " · " + num + " contribution" + (num === 1 ? "" : "s");
      d.onpointerenter = () => (info.textContent = d.title);
      graph.append(d);
    });
    graph.onpointerleave = () =>
      (info.textContent = "Last 12 months · Updated " + updated.slice(0, 10));
    container.append(graph);
    const list = repos.map(([name, day]) => {
      const a = node("a", name, "item");
      a.href = "https://github.com/ssdalai/" + encodeURIComponent(name);
      a.append(node("small", day));
      return a;
    });
    feed.replaceChildren(head, container, info);
    recent.replaceChildren(...list);
    if (codeforces)
      document.querySelector("#rating").textContent = "Rating " + codeforces;
  }
  for (const url of [
    "/activity.json",
    "https://raw.githubusercontent.com/ssdalai/ssdalai.in/activity/activity.json",
  ]) {
    try {
      const response = await fetch(url, {
        referrerPolicy: "no-referrer",
        signal: AbortSignal.timeout(7000),
      });
      if (response.ok) display(await response.json());
    } catch {}
  }
  if (!feed.querySelector(".stats"))
    feed.textContent =
      "Activity unavailable. See GitHub for the latest updates.";
})();
