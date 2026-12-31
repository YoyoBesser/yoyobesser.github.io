# AGENTS.md

Personal site at `yonatan.besser.dev`: Jekyll + Chirpy theme, built and deployed to GitHub Pages by `.github/workflows/pages-deploy.yml`.

Follows [yoyo-repo-conventions](https://github.com/YoyoBesser/yoyo-repo-conventions)
(skills `repo-layout`, `repo-tooling`, `repo-ci`, `repo-docs`, `repo-prs`). Rules below are
specific to this repo and win on conflict.

## Layout

- `jekyll/`: the site. `_posts/`, `_tabs/`, `_data/`, `_config.yml`.
- `jekyll/_data/projects.yml`: Projects tab cards, one per hosted project. Format in the file's header comment.
- `jekyll/assets/lib/`: git submodule (`chirpy-static-assets`). Clone with `--recurse-submodules`.
- `tools/run.sh`, `tools/test.sh`, `Dockerfile`, `.devcontainer/`: from the Chirpy starter, kept as upstream ships them.
- `.dagger/modules/ci/`: Dagger checks ([docs/ci.md](docs/ci.md)). `docs/changelog/`: one entry per change.

## Run

```sh
cd jekyll && bundle install && bundle exec jekyll s -l
```

## Rules

- Gate: `dagger check` at the repo root, Docker running. It builds the site and runs htmlproofer.
- **Public repo.** No secrets or private info.
- `CNAME` holds the custom domain. Don't remove it.
- New hosted project in another repo: add a card to `jekyll/_data/projects.yml`.
