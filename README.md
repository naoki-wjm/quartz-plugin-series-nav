# quartz-plugin-series-nav

Quartz v5 用のコンポーネントプラグイン。連載もの向けの「← 前の話／目次へ戻る／次の話 →」ナビゲーションを表示します。

A Quartz v5 component plugin that renders previous/next episode navigation for serialized content.

## 仕組み / How it works

- **次の話**: 各ページの frontmatter `next: "[[次のファイル名]]"`（またはvaultルートからのフルパス）から解決します。リンク先が非公開（ビルド対象外）なら自動的に非表示になります
- **前の話**: 自分を `next` に指しているページの逆引きで求めます（前用の frontmatter は不要）
- **目次へ戻る**: 親フォルダと同名のランディングページ（フォルダ index）があればリンクします
- ファイル名のみの指定は同一フォルダを優先し、なければ全体から一意な場合のみ採用します

## インストール / Install

```yaml
# quartz.config.yaml
plugins:
  - source: github:naoki-wjm/quartz-plugin-series-nav
    enabled: true
    layout:
      position: afterBody
      priority: 20
```

```yaml
# 各ページの frontmatter
next: "[[第2話]]"
```

## License

MIT
