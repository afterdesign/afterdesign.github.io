# malinowski.dev

Strona główna i blog. [Hugo](https://gohugo.io) z theme'em
[Hugo Blog Awesome](https://github.com/hugo-sid/hugo-blog-awesome) (moduł Hugo, wersja w `go.mod`).

```bash
mise install
mise x -- hugo server
```

- `content/posts/`: wpisy
- `data/projects.toml`: projekty na stronie głównej
- `static/project/`: wspólny styl i skrypt stron projektów; korzystają z nich inne repozytoria
- `assets/sass/_custom.scss`: pismo i kolory, nakładane na theme
- `layouts/home.html`, `layouts/single.html`: kopie z theme'u z jedną dodaną linią; po zmianie
  wersji theme'u trzeba je porównać z oryginałem

Aktualizacja theme'u:

```bash
mise x -- hugo mod get -u
mise x -- hugo mod tidy
```

Każdy push na `main` publikuje stronę przez GitHub Actions.
