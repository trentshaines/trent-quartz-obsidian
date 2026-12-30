import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"
import { QuartzComponentProps } from "./quartz/components/types"

const NOTES_PAGE = "Notes/Notes-Page"

const isHome = (page: QuartzComponentProps): boolean => page.fileData.slug === "index"
const isNote = (page: QuartzComponentProps): boolean => {
  const slug = page.fileData.slug ?? ""
  return slug.startsWith("Notes/") && slug !== NOTES_PAGE && !slug.endsWith("/index")
}

// components shared across all pages
export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [
    Component.SiteNav({
      links: [
        { label: "Essays", slug: "Essays/Essays-Page", section: "Essays" },
        { label: "Notes", slug: NOTES_PAGE, section: "Notes" },
        { label: "Work", slug: "Work/Career-Page", section: "Work" },
      ],
    }),
    Component.Search(),
  ],
  afterBody: [
    Component.ConditionalRender({
      component: Component.ShuffleNote({
        label: "⤨ Shuffle: play a random note",
        // skip stubs, so shuffle always lands on something worth reading
        filter: (file) => file.slug!.startsWith("Notes/") && (file.text?.length ?? 0) > 2000,
      }),
      condition: isHome,
    }),
    // every note is listed here, so notes stay reachable without the explorer
    Component.ConditionalRender({
      component: Component.RecentNotes({
        title: "All notes",
        limit: Number.MAX_SAFE_INTEGER,
        filter: (file) => file.slug!.startsWith("Notes/") && file.slug !== NOTES_PAGE,
      }),
      condition: (page) => page.fileData.slug === NOTES_PAGE,
    }),
    Component.ConditionalRender({
      component: Component.Backlinks(),
      condition: isNote,
    }),
  ],
  footer: Component.Footer(),
}

// components for pages that display a single page (e.g. a single note)
export const defaultContentPageLayout: PageLayout = {
  beforeBody: [
    Component.ConditionalRender({
      component: Component.Breadcrumbs(),
      condition: isNote,
    }),
    Component.ConditionalRender({
      component: Component.ArticleTitle(),
      condition: (page) => !isHome(page),
    }),
    Component.ConditionalRender({
      component: Component.ContentMeta(),
      condition: (page) => !isHome(page),
    }),
    Component.TagList(),
  ],
  left: [],
  right: [
    Component.ConditionalRender({
      component: Component.DesktopOnly(Component.TableOfContents()),
      condition: (page) => !isHome(page),
    }),
  ],
}

// components for pages that display lists of pages  (e.g. tags or folders)
export const defaultListPageLayout: PageLayout = {
  beforeBody: [Component.Breadcrumbs(), Component.ArticleTitle(), Component.ContentMeta()],
  left: [],
  right: [],
}
