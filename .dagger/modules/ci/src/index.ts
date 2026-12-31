// Site CI checks for `dagger check`: docs/ci.md
import { dag as core, Workspace, Directory, Container } from "@dagger.io/core"
import { object, func, check } from "@dagger.io/module"

const RUBY_IMAGE = "ruby:3.3-trixie" // = pages-deploy.yml ruby-version. latest: https://hub.docker.com/_/ruby (checked 2026-12-31)

@object()
export class Ci {
  jekyll: Directory

  constructor(ws: Workspace) {
    this.jekyll = ws.directory("/jekyll", { exclude: ["_site", ".jekyll-cache", "vendor", ".bundle"], gitignore: true })
  }

  /** jekyll/ with its gems installed. */
  @func()
  site(): Container {
    return core
      .container()
      .from(RUBY_IMAGE)
      .withMountedCache("/usr/local/bundle", core.cacheVolume("bundle-ruby-3.3"))
      .withDirectory("/src", this.jekyll)
      .withWorkdir("/src")
      .withExec(["bundle", "install"])
  }

  /** Production build, then htmlproofer on it, as pages-deploy.yml does: docs/ci.md#site-test */
  @func()
  @check()
  async siteTest(): Promise<void> {
    await this.site()
      .withEnvVariable("JEKYLL_ENV", "production")
      .withExec(["bundle", "exec", "jekyll", "b", "-d", "_site"])
      .withExec(["bundle", "exec", "htmlproofer", "_site", "--disable-external", "--ignore-urls", "/^http:\\/\\/127.0.0.1/,/^http:\\/\\/0.0.0.0/,/^http:\\/\\/localhost/"])
      .sync()
  }
}
