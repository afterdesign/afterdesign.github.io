# malinowski.dev

Strona główna. [Hugo](https://gohugo.io) z theme'em
[Hugo Blog Awesome](https://github.com/hugo-sid/hugo-blog-awesome) (moduł Hugo, wersja w `go.mod`).

```bash
mise install
mise x -- hugo server
```

- `data/projects.toml`: projekty na stronie głównej
- `static/project/`: wspólny styl i skrypt stron projektów; korzystają z nich inne repozytoria
- `static/privacy/`: informacja o prywatności, wspólna też dla bezrzecznie.pl; popraw ją, gdy dojdzie
  nowa usługa zewnętrzna
- Statystyki odwiedzin (Cloudflare Web Analytics): `layouts/home.html` i `static/project/page.js`
- `social/`: źródła obrazków do podglądu linków; gotowe PNG leżą w repozytoriach projektów,
  a strony głównej w `static/social.png`, np.
  `./social/render.sh ha-rcem ../ha-rcem/docs/social.png`
- `assets/sass/_custom.scss`: pismo i kolory, nakładane na theme
- `layouts/home.html`: kopia z theme'u, z projektami zamiast listy wpisów; po zmianie wersji
  theme'u trzeba ją porównać z oryginałem

Aktualizacja theme'u:

```bash
mise x -- hugo mod get -u
mise x -- hugo mod tidy
```

Każdy push na `main` publikuje stronę przez GitHub Actions.
