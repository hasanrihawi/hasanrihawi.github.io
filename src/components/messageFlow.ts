export function setupFlow(root: HTMLElement) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const play = root.querySelector<HTMLButtonElement>(".play")!;
  const packet = root.querySelector<SVGGElement>(".packet")!;
  const buttons = [
    ...root.querySelectorAll<HTMLButtonElement>(".steps button"),
  ];
  const title = root.querySelector(".readout strong")!;
  const message = root.querySelector(".readout p")!;
  const icons = root.querySelectorAll<SVGGElement>(".social");
  const conversations = [
    {
      channel: "WhatsApp",
      name: "Sara",
      question: "Can I pick up my order today?",
      intent: "a pickup request",
      reply: "Yes, Sara. It will be ready at 4.",
    },
    {
      channel: "Instagram",
      name: "Lina",
      question: "Can I book a demo?",
      intent: "a demo request",
      reply: "Of course, Lina. Does Tuesday at 2 work?",
    },
    {
      channel: "Telegram",
      name: "Omar",
      question: "Do you deliver to Mersin?",
      intent: "a delivery question",
      reply: "Yes, Omar. We deliver there every Friday.",
    },
    {
      channel: "Web chat",
      name: "Maya",
      question: "Is the blue jacket in stock?",
      intent: "a stock inquiry",
      reply: "Yes, Maya. We have it in all sizes.",
    },
  ];
  let index = 0;
  // Detached paths provide coordinates only. No stroke is drawn on the diagram.
  function route({ channel }: (typeof conversations)[number]) {
    const port = root.querySelector<SVGGElement>(
      `[data-channel="${channel}"]`,
    )!;
    const x = Number(port.dataset.x),
      y = Number(port.dataset.y);
    return [
      `M${x} ${y} V180 Q${x} 195 340 221`,
      "M340 221 V266 Q340 279 327 285 L243 318",
      `M243 318 L128 281 Q108 275 108 252 V88 Q108 72 124 65 L200 33 Q215 26 230 29 L${x - 12} ${Math.max(32, y - 74)} Q${x} ${Math.max(36, y - 70)} ${x} ${y - 35} V${y}`,
    ].map((d) => {
      const path = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "path",
      );
      path.setAttribute("d", d);
      return { path, length: path.getTotalLength() };
    });
  }
  const routes = conversations.map(route);
  // Each stop holds long enough to read before the next transfer.
  const stops = [0, 2550, 5400, 7450, 10900];
  const end = 13000;
  const gap = 1500;
  let time = 0,
    frame = 0,
    previous = 0,
    current = -1;
  let visible = false,
    playing = !reduced.matches;

  function paint() {
    const stage = stops.filter((t) => time >= t).length - 1;
    if (stage !== current) {
      current = stage;
      const { channel, name, question, intent, reply } = conversations[index];
      icons.forEach((el) =>
        el.classList.toggle("active", el.dataset.channel === channel),
      );
      title.textContent = [
        channel + " · " + name,
        "AI engine",
        "Owner’s inbox",
        "Owner replies",
        "Delivered · " + channel,
      ][stage];
      message.textContent = [
        `“${question}”`,
        `Recognizes ${intent} and routes it to the owner.`,
        `${name}’s question appears in the shared inbox.`,
        `“${reply}”`,
        `${name} receives the reply in the same conversation.`,
      ][stage];
      root.dataset.stage = String(stage);
      root.dataset.layer = String([0, 1, 2, 2, 0][stage]);
      buttons.forEach((button, i) => {
        button.setAttribute("aria-current", String(i === stage));
      });
    }
    const leg = stage === 0 ? 0 : stage === 1 ? 1 : 2;
    const start = [1550, 4300, 8850][leg];
    const finish = [stops[1], stops[2], stops[4]][leg];
    const t = Math.max(0, Math.min(1, (time - start) / (finish - start)));
    const progress = reduced.matches ? Math.floor(t) : t * t * (3 - 2 * t);
    const { path, length } = routes[index][leg];
    const point = path.getPointAtLength(length * progress);
    packet.setAttribute("transform", `translate(${point.x} ${point.y})`);
    if (time >= end) return;
    buttons[stage].style.setProperty(
      "--fill",
      (100 * (time - stops[stage])) /
        ((stops[stage + 1] ?? end) - stops[stage]) +
        "%",
    );
  }
  function tick(now: number) {
    if (previous) time += Math.min(now - previous, 100);
    previous = now;
    if (time >= end + gap) {
      index = (index + 1) % conversations.length;
      time = 0;
    }
    if (time < end) paint();
    else buttons[4].style.setProperty("--fill", "100%");
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    previous = 0;
    root.dataset.mode = playing ? "playing" : "paused";
    play.setAttribute(
      "aria-label",
      (playing ? "Pause" : "Play") + " message flow",
    );
    if (playing && visible && !document.hidden)
      frame = requestAnimationFrame(tick);
  }
  buttons.forEach((button, i) =>
    button.addEventListener("click", () => {
      playing = false;
      time = stops[i];
      paint();
      sync();
    }),
  );
  play.addEventListener("click", () => {
    playing = !playing;
    paint();
    sync();
  });
  reduced.addEventListener("change", () => {
    playing = false;
    paint();
    sync();
  });
  document.addEventListener("visibilitychange", sync);
  root.querySelector("figcaption")!.hidden = false;
  paint();
  sync();
  new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      sync();
    },
    { threshold: 0 },
  ).observe(root.querySelector(".stack")!);
}
