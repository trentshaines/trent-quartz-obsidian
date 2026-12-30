import { FullSlug, joinSegments, pathToRoot } from "../util/path"
import { classNames } from "../util/lang"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"

interface NavLink {
  label: string
  // slug of the page to link to
  slug: string
  // top-level folder this link represents, used to mark the current section
  section: string
}

interface Options {
  links: NavLink[]
}

export default ((opts: Options) => {
  const SiteNav: QuartzComponent = ({ cfg, fileData, displayClass }: QuartzComponentProps) => {
    const slug = fileData.slug!
    // the 404 page is served from arbitrary paths, so relative links would break there
    const baseDir =
      slug === "404"
        ? (new URL(`https://${cfg.baseUrl ?? "example.com"}`).pathname as FullSlug)
        : pathToRoot(slug)

    return (
      <nav class={classNames(displayClass, "site-nav")} aria-label="Main">
        <a class="site-name" href={baseDir}>
          {cfg.pageTitle}
        </a>
        {opts.links.map(({ label, slug: target, section }) => (
          <a
            href={joinSegments(baseDir, target)}
            aria-current={slug.startsWith(`${section}/`) ? "true" : undefined}
          >
            {label}
          </a>
        ))}
      </nav>
    )
  }

  return SiteNav
}) satisfies QuartzComponentConstructor<Options>
