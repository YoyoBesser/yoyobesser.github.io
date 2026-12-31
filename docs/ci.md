# CI

`dagger check` at the repo root is the gate, locally and in `.github/workflows/ci.yml`. Code: `.dagger/modules/ci/src/index.ts`. Shared checks (layout, doc links, Git LFS, actionlint) come from the `conventions` module in `dagger.toml`: [yoyo-repo-conventions docs](https://github.com/YoyoBesser/yoyo-repo-conventions/blob/main/docs/dagger-module.md).

## Contents

- [Checks](#checks)
- [Site test](#site-test)
- [Images](#images)

## Checks

| Check | What |
|---|---|
| `Ci.siteTest` | `bundle install`, production `jekyll b`, `htmlproofer` with external links off |
| `Conventions.*` | Shared checks |

## Site test

Same build and htmlproofer flags as `.github/workflows/pages-deploy.yml`, on the same Ruby (3.3). `jekyll/assets/lib` is a git submodule: clone with `--recurse-submodules`, and CI checks it out with `submodules: true`. There is no `Gemfile.lock`, so gem versions float: a follow-up. `pages-deploy.yml` still builds and deploys on its own.

## Images

`jekyll/assets/**` images are plain git files, not Git LFS: `lfsExclude` in `dagger.toml`. Pages builds from the checkout, so moving them to LFS needs `lfs: true` on the `pages-deploy.yml` checkout in the same change.
