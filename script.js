(() => {
  "use strict";
  const doc = document;
  const toggle = doc.querySelector("#theme-toggle");
  function applyTheme(theme, persist = false) {
    doc.documentElement.dataset.theme = theme;
    const dark = theme === "dark";
    if (toggle) {
      toggle.querySelector(".theme-icon").textContent = dark ? "☀" : "☾";
      toggle.querySelector(".theme-label").textContent = dark ? "Light mode" : "Dark mode";
      toggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    }
    const themeMeta = doc.querySelector('meta[name="theme-color"]');
    if (themeMeta) themeMeta.content = dark ? "#151b19" : "#f9f8f4";
    if (persist) { try { localStorage.setItem("uzair-theme", theme); } catch {} }
  }
  applyTheme(doc.documentElement.dataset.theme === "dark" ? "dark" : "light");
  toggle?.addEventListener("click", () => applyTheme(doc.documentElement.dataset.theme === "dark" ? "light" : "dark", true));

  // Lightweight scroll progress and active-section navigation.
  const links = [...doc.querySelectorAll(".nav-link, .case-nav-panel a[href^='#']")];
  const sections = links.map(link => doc.querySelector(link.getAttribute("href"))).filter(Boolean);
  const progress = doc.querySelector(".progress-track span");
  let queued = false;
  function updateScroll() {
    queued = false;
    const total = doc.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = (total > 0 ? Math.max(0, Math.min(100, scrollY / total * 100)) : 0) + "%";
    if (!sections.length) return;
    let index = 0;
    const marker = innerHeight * .25;
    sections.forEach((section, i) => { if (section.getBoundingClientRect().top <= marker) index = i; });
    if (total > 0 && scrollY >= total - 8) index = sections.length - 1;
    links.forEach((link, i) => {
      link.classList.toggle("active", i === index);
      if (i === index) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  function queueUpdate() { if (!queued) { queued = true; requestAnimationFrame(updateScroll); } }
  window.addEventListener("scroll", queueUpdate, { passive: true });
  window.addEventListener("resize", queueUpdate, { passive: true });
  window.addEventListener("load", queueUpdate);
  updateScroll();

  // Soft scroll reveals; no content is hidden if JS or IntersectionObserver is unavailable.
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const reveal = [...doc.querySelectorAll(".reveal")];
  let observer;
  if ("IntersectionObserver" in window && !reduced.matches && reveal.length) {
    doc.documentElement.classList.add("has-motion");
    observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.04 });
    reveal.forEach(item => observer.observe(item));
  }
  reduced.addEventListener?.("change", event => {
    if (event.matches) {
      observer?.disconnect();
      doc.documentElement.classList.remove("has-motion");
      reveal.forEach(item => item.classList.add("is-visible"));
    }
  });

  // Project filters: no network calls or framework.
  const buttons = [...doc.querySelectorAll(".filter")];
  const cards = [...doc.querySelectorAll(".project-card")];
  const count = doc.querySelector("#filter-count");
  buttons.forEach(button => button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    buttons.forEach(item => {
      item.classList.toggle("active", item === button);
      item.setAttribute("aria-pressed", String(item === button));
    });
    let shown = 0;
    cards.forEach(card => {
      const match = filter === "all" || card.dataset.category === filter;
      card.hidden = !match;
      if (match) { shown++; card.classList.add("is-visible"); }
    });
    if (count) count.textContent = shown + (shown === 1 ? " project" : " projects");
    queueUpdate();
  }));

  const copyButton = doc.querySelector("#copy-email");
  const feedback = doc.querySelector("#copy-feedback");
  const email = "uzairshahidkhan2005@gmail.com";
  let timer;
  copyButton?.addEventListener("click", async () => {
    let copied = false;
    try { await navigator.clipboard.writeText(email); copied = true; }
    catch {
      const manual = doc.createElement("textarea");
      manual.value = email; manual.style.position = "fixed"; manual.style.opacity = "0";
      doc.body.append(manual); manual.select();
      try { copied = doc.execCommand("copy"); } catch {}
      manual.remove(); copyButton.focus();
    }
    copyButton.textContent = copied ? "Copied ✓" : "Copy email";
    if (feedback) feedback.textContent = copied ? "Email copied to clipboard." : "Select and copy the email address above.";
    clearTimeout(timer);
    timer = setTimeout(() => { copyButton.textContent = "Copy email"; if (feedback) feedback.textContent = ""; }, 3500);
  });
  // In-page details open via ordinary HTML summaries and anchor navigation.
  // No popup window, Blob URL or external page is required.
  function revealDisclosure(hash) {
    if (!hash || hash.length < 2) return;
    const target = doc.getElementById(hash.slice(1));
    if (!target || target.tagName !== "DETAILS") return;
    target.open = true;
    requestAnimationFrame(() => target.scrollIntoView({block:"start",behavior:reduced.matches ? "auto" : "smooth"}));
  }
  doc.querySelectorAll("a[href^='#']").forEach(link => {
    link.addEventListener("click", event => {
      const href=link.getAttribute("href");
      if (href === "#resume" || href === "#email-options" || href.startsWith("#case-")) revealDisclosure(href);
    });
  });
  window.addEventListener("hashchange", () => revealDisclosure(location.hash));
  if (location.hash) revealDisclosure(location.hash);
  doc.querySelector("#print-resume")?.addEventListener("click", () => window.print());
  const year = doc.querySelector("#year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
