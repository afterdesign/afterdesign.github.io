// Wspólny skrypt stron projektów: tryb jasny/ciemny (ten sam wybór co na stronie głównej)
// przyciski kopiowania i statystyki odwiedzin. Ładowany w <head>, żeby strona nie mignęła złym kolorem.
const root = document.documentElement;
const text = root.lang === "pl"
  ? { copy: "Kopiuj", copied: "Gotowe", manual: "Wciśnij ⌘C", privacy: "Prywatność" }
  : { copy: "Copy", copied: "Copied", manual: "Press ⌘C", privacy: "Privacy" };
const saved = localStorage.getItem("theme");
if (saved === "light" || saved === "dark") root.classList.add(saved);

document.addEventListener("DOMContentLoaded", () => {
  document.querySelector("#mode")?.addEventListener("click", () => {
    const dark = root.classList.contains("dark") ||
      (!root.classList.contains("light") && matchMedia("(prefers-color-scheme: dark)").matches);
    const next = dark ? "light" : "dark";
    root.classList.remove("light", "dark");
    root.classList.add(next);
    localStorage.setItem("theme", next);
  });

  // Link do informacji o prywatności w stopce każdego projektu.
  if (location.pathname !== "/privacy/") {
    const link = document.createElement("a");
    link.href = root.lang === "pl" ? "/privacy/" : "/privacy/#en";
    link.textContent = text.privacy;
    document.querySelector("footer")?.append(" ", link);
  }

  for (const box of document.querySelectorAll(".command, .snippet")) {
    const code = box.querySelector("code");
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = text.copy;
    button.setAttribute("aria-label", `${text.copy}: ${box.dataset.label ?? code.textContent}`);
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(code.textContent);
        button.textContent = text.copied;
      } catch {
        getSelection().selectAllChildren(code);
        button.textContent = text.manual;
      }
      setTimeout(() => (button.textContent = text.copy), 1600);
    });
    box.append(button);
  }
});

// Cloudflare Web Analytics, bez ciasteczek. Ten sam token co w layouts/home.html.
// spa: false, bo inaczej każda zmiana adresu po # (np. wybór ulicy) liczy się jako odsłona.
const stats = document.createElement("script");
stats.type = "module";
stats.src = "https://static.cloudflareinsights.com/beacon.min.js";
stats.dataset.cfBeacon = JSON.stringify({ token: "9548af27e7364fb99ce20ec376872db2", spa: false });
document.head.append(stats);
