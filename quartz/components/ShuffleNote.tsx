import { resolveRelative } from "../util/path"
import { classNames } from "../util/lang"
import { QuartzPluginData } from "../plugins/vfile"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
// @ts-ignore
import script from "./scripts/shuffleNote.inline"

interface Options {
  label: string
  filter: (file: QuartzPluginData) => boolean
}

export default ((opts: Options) => {
  const ShuffleNote: QuartzComponent = ({
    allFiles,
    fileData,
    displayClass,
  }: QuartzComponentProps) => {
    const targets = allFiles
      .filter(opts.filter)
      .map((file) => resolveRelative(fileData.slug!, file.slug!))
    if (targets.length === 0) return null

    return (
      <button
        type="button"
        class={classNames(displayClass, "shuffle-note")}
        data-targets={JSON.stringify(targets)}
      >
        {opts.label}
      </button>
    )
  }

  ShuffleNote.afterDOMLoaded = script
  return ShuffleNote
}) satisfies QuartzComponentConstructor<Options>
