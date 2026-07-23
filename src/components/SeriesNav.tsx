import type {
  FilePath,
  FullSlug,
  QuartzComponent,
  QuartzComponentConstructor,
  QuartzComponentProps,
  QuartzPluginData,
} from "@quartz-community/types"
import { resolveRelative, slugifyFilePath } from "@quartz-community/utils/path"
import { classNames } from "@quartz-community/utils/lang"
import { i18n } from "../i18n"
import style from "./styles/seriesNav.scss"

// フロントマター next: "[[ファイル名]]" / "[[vaultルートからのパス]]" からリンク先を取り出す
function parseNextTarget(next: unknown): string | null {
  if (typeof next !== "string") return null
  const match = next.match(/\[\[([^\]|#]+)/)
  const target = (match?.[1] ?? next).trim()
  return target.length > 0 ? target : null
}

function folderOf(slug: FullSlug): string {
  return slug.split("/").slice(0, -1).join("/")
}

// リンク先の解決: フルパス → そのまま／ファイル名のみ → 同一フォルダ優先、なければ全体から一意なら採用
function resolveTarget(
  fromSlug: FullSlug,
  target: string,
  slugSet: Set<FullSlug>,
  byBasename: Map<string, FullSlug[]>,
): FullSlug | null {
  const targetSlug = slugifyFilePath((target + ".md") as FilePath)
  if (target.includes("/")) {
    return slugSet.has(targetSlug) ? targetSlug : null
  }
  const folder = folderOf(fromSlug)
  const sibling = (folder.length > 0 ? `${folder}/${targetSlug}` : targetSlug) as FullSlug
  if (slugSet.has(sibling)) return sibling
  const candidates = byBasename.get(targetSlug)
  return candidates?.length === 1 ? (candidates[0] ?? null) : null
}

function buildIndex(allFiles: QuartzPluginData[]) {
  const slugSet = new Set<FullSlug>()
  const byBasename = new Map<string, FullSlug[]>()
  for (const f of allFiles) {
    if (!f.slug) continue
    slugSet.add(f.slug)
    const base = f.slug.split("/").at(-1)!
    const list = byBasename.get(base)
    if (list) list.push(f.slug)
    else byBasename.set(base, [f.slug])
  }
  return { slugSet, byBasename }
}

export default (() => {
  const SeriesNav: QuartzComponent = ({
    fileData,
    allFiles,
    displayClass,
    cfg,
  }: QuartzComponentProps) => {
    const t = i18n(cfg?.locale ?? "en-US").components.seriesNav
    const slug = fileData.slug!
    const { slugSet, byBasename } = buildIndex(allFiles)

    // 次の話: 自分の next から。リンク先が非公開（ビルド対象外）なら自動的に非表示
    const frontmatter = fileData.frontmatter as { next?: unknown } | undefined
    const nextTarget = parseNextTarget(frontmatter?.next)
    const nextSlug = nextTarget ? resolveTarget(slug, nextTarget, slugSet, byBasename) : null

    // 前の話: 自分を next に指すファイルの逆引き
    const prevFile = allFiles.find((f) => {
      if (!f.slug) return false
      const fm = f.frontmatter as { next?: unknown } | undefined
      const target = parseNextTarget(fm?.next)
      return target !== null && resolveTarget(f.slug, target, slugSet, byBasename) === slug
    })

    if (!prevFile && !nextSlug) {
      return null
    }

    // 目次へ戻る: 親フォルダに同名配置されたランディングページ
    const tocSlug = folderOf(slug) as FullSlug
    const hasToc = tocSlug.length > 0 && slugSet.has(tocSlug)

    return (
      <nav class={classNames(displayClass, "series-nav")} aria-label={t.ariaLabel}>
        <div class="series-nav-prev">
          {prevFile && <a href={resolveRelative(slug, prevFile.slug!)}>{t.prev}</a>}
        </div>
        <div class="series-nav-toc">{hasToc && <a href={resolveRelative(slug, tocSlug)}>{t.toc}</a>}</div>
        <div class="series-nav-next">
          {nextSlug && <a href={resolveRelative(slug, nextSlug)}>{t.next}</a>}
        </div>
      </nav>
    )
  }
  SeriesNav.css = style

  return SeriesNav
}) satisfies QuartzComponentConstructor
