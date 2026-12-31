// Wspólny skrypt stron projektów: tryb jasny/ciemny (ten sam wybór co na stronie głównej)
// i przyciski kopiowania. Ładowany w <head>, żeby strona nie mignęła złym kolorem.
const root = document.documentElement;
const text = root.lang === "pl"
  ? { copy: "Kopiuj", copied: "Gotowe", manual: "Wciśnij ⌘C" }
  : { copy: "Copy", copied: "Copied", manual: "Press ⌘C" };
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
