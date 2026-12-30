// Wspólny skrypt stron projektów: tryb jasny/ciemny (ten sam wybór co na stronie głównej)
// i przyciski kopiowania. Ładowany w <head>, żeby strona nie mignęła złym kolorem.
const root = document.documentElement;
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

  for (const box of document.querySelectorAll(".command")) {
    const code = box.querySelector("code");
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Copy";
    button.setAttribute("aria-label", `Copy: ${code.textContent}`);
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(code.textContent);
        button.textContent = "Copied";
      } catch {
        getSelection().selectAllChildren(code);
        button.textContent = "Press ⌘C";
      }
      setTimeout(() => (button.textContent = "Copy"), 1600);
    });
    box.append(button);
  }
});
