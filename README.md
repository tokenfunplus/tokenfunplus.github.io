# TokenFunPlus product websites

Independent English product pages, published through GitHub Pages:

- [Cove](https://tokenfunplus.github.io/cove/) — a local-first AI chat app for Mac, available in public beta.
- [Binance Studio](https://tokenfunplus.github.io/binance-studio/) — a browser extension with public source and installation instructions.

## Develop

The site uses plain HTML, CSS, and JavaScript, with no build step or runtime dependencies. Cove uses a light product layout with actual application screenshots; Binance Studio includes original WebGL artwork. Fonts are self-hosted.

```sh
make check
make preview
```

Open `http://localhost:4178/`. Product content lives in `docs/cove/` and `docs/binance-studio/`; Cove has its own stylesheet and interactions in `docs/cove/`; shared site assets and Binance Studio visuals live in `docs/assets/`.

GitHub Pages publishes `docs/` from `main`. A push to that branch triggers a new deployment. Keep this source setting when updating the site.

## Content and privacy

- All copy is English. Product capabilities must match the relevant project documentation.
- Cove is public and its `0.1.0-beta.16` release is available. Keep the version, requirements, release links, file chat limits, and download link aligned with the published GitHub release. The current UI is English and user content supports Unicode. Screenshot previews on the website do not contact a model provider.
- Cove stores history locally. Installed local chat, selected-document search, and speech run on this Mac; cloud Providers receive the prompt and selected context when chosen. Do not imply every catalog candidate is integrated or every Provider supports confidential inference.
- Binance Studio screenshots come from its public simulation pages. Prices and orders shown are examples, with no account connected.
- Keep credentials, conversation data, personal notes, and local application state out of this repository.
- The site has no analytics, forms, external fonts, or third-party runtime scripts.

## Motion and graphics

`docs/assets/scenes.js` renders Binance Studio's wireframe terrain with native WebGL. Pointer movement changes its perspective, and its palette follows the selected cockpit preview. Cove uses restrained interface transitions and static application captures, with reduced-motion support.

Motion can be paused in the hero. Reduced-motion preferences and data-saving mode start with a still frame. Rendering stops outside the viewport and when the page is hidden. The drawing resolution and frame rate are capped, with lower limits on small screens. Static SVG artwork remains visible when WebGL is unavailable or its context is lost; a restored context recreates the graphics resources.

When editing graphics, check actual shader compilation, pause/resume, context loss/restoration, no-WebGL fallback, and both desktop and mobile layouts. Product content and navigation must remain usable without JavaScript.

## Assets

Binance Studio screenshots and its icon come from [tokenfunplus/binance-theme](https://github.com/tokenfunplus/binance-theme), commit `82804157c44a6cfe70b29edb1d8f2b239cfefe00`. Its Apache 2.0 license is retained at `docs/binance-studio/assets/LICENSE.txt`.

Cove screenshots were captured from its actual Chat Surface at Beta 2 commit `d82c39f`, using an isolated temporary data directory, synthetic conversations, and a local simulated provider. Atlas and Lumen are demo model labels. The screenshots include text chat, model comparisons, saved source citations, four skins, and desktop/mobile views. They contain no user conversation history or real credentials. The Cove icon uses the shared blue and teal wave mark introduced in Beta 2, and its social image uses the actual application capture. Binance Studio's social image uses original procedural artwork. Do not replace screenshots with illustrations that imply unimplemented features.

Manrope and Space Grotesk are self-hosted Latin variable fonts from [Google Fonts](https://github.com/google/fonts). Their SIL Open Font Licenses are retained in `docs/assets/fonts/`.

Cove uses the self-hosted Geist Latin variable font from its application dependency `@fontsource-variable/geist` 5.2.9. Its SIL Open Font License is retained at `docs/cove/assets/geist-OFL.txt`.

Focus and timeline previews for Beta 3 use UI commit `22441b6`, included in release source `23503cd`. They were captured with an isolated Local Service, synthetic prompts, and a simulated provider; bookmarks contain only fixture identifiers. The earlier file-chat and skin captures retain their Beta 2 provenance above.

The Beta 4 site update adds local message search, draft protection, comparison-export state, explicit beta-update discovery, and database-upgrade notes. The search image is the synthetic application capture from Cove source `2c9eaf8`; existing Focus/file/skin captures retain their provenance above. The refreshed social cover uses the existing real Focus capture with updated Beta 4 copy.

The Beta 5 update adds answer tools, richer model selection, response details, collapsible reasoning, local equations, and schema 19 upgrade guidance. Workbench, equation, and model-picker screenshots are unmodified synthetic desktop/mobile captures from Cove commit `79fb542`, with temporary data and a loopback simulated Provider. Existing application captures retain their original provenance above.

The current organization/website cover is rendered at 1200 × 630 from [the shared HTML source](https://github.com/tokenfunplus/.github/blob/main/design/cove/index.html), using the actual synthetic Beta 8 research-reference capture. The landing preview starts with Web research and also includes search settings, Debate, and other existing capabilities. Screenshot content is simulated; citations identify saved evidence rather than verifying factual correctness. Earlier social artwork is retained in Git history.

The Beta 6 update adds continuous Debate, Debate Focus, time/type history filters, state/round labels, and schema 20 upgrade guidance. The new Debate and history captures use the synthetic browser acceptance fixtures from Cove UI source `e9323d1`, with isolated temporary data and a loopback simulated Provider. The mobile Debate capture shows dark mode. Earlier captures and the shared organization cover retain their provenance above.

The Beta 7 update aligns release links and schema 21 guidance with Cove source `4941d918b57f96dd1af3863f0c4c8c62e79dde24`. It describes cited stage summaries, reported usage and optional cost estimates, explicit budget pause, configurable pacing, and compact Focus. The desktop Focus image comes from that source tree; the mobile Focus image was captured by the isolated browser acceptance fixture at UI source `2c153d2c57eb76b374ca80cdb1f0298edcbd5444`, included in this release. Both use synthetic content and loopback simulated Providers. Other images retain their recorded provenance.

The Beta 8 update follows published Cove source `e73ce8e5b7d0796c3d4213cdb027384e7fa122bf`, with opt-in research, saved references, external search data flows, and schema 22 upgrade guidance. `web-research-desktop.png` and `web-research-mobile.png` are unmodified captures from that source's isolated `web-search` browser fixture. The search-settings desktop/mobile captures come from release preparation `6052c1b`, as recorded in Cove's `docs/images/README.md`. All use synthetic model and source data, with no live search credentials or personal workspace. Existing screenshots retain their provenance above.

The Beta 9 update follows Cove release `v0.1.0-beta.9`, including local Qwen chat, BGE document search, five speech bundles, optional answer/Debate reading, Projects, and schema 27 guidance. Feature source includes `720db97086aba4a5c6bf3c5f9932d4a3a4404b43`. All existing screenshots retain the earlier provenance recorded above; this update adds release copy and links without changing other product pages.

The Beta 10 update follows Cove release `v0.1.0-beta.10` at source `22db7fa7f9a71518888fa2100fcf0348cdd45187`. It covers the macOS Quick Panel, resumable downloads, clearer local inference activity, and local search controls. The two Quick Panel screenshots are unmodified AppKit and WebKit captures recorded in Cove commit `2a2642c1c8b41a38d7722a5ce52b609e3cca0ff0`, using a disposable Local Service with a loopback simulated Provider and a synthetic conversation. Existing gallery screenshots retain their provenance above.

The Beta 12 update follows Cove release `v0.1.0-beta.12` at source `473519cfd7be30d8bab59d6f06b66eefac708f87`. It covers Ask Cove in macOS Services, clearer cited excerpts in local document search, and schema 28 upgrade guidance. `local-document-search-beta12.png` is an unmodified Cove UI capture from `476dbf393ed4ef08c12cdf80b9440665e9f14a6f` with synthetic English documents and queries. The Quick Panel and other previews retain their original sources above.

The Beta 13 update follows [Cove v0.1.0-beta.13](https://github.com/tokenfunplus/cove/releases/tag/v0.1.0-beta.13). The interactive reply feature landed in Cove commit `b8186d0bfd55e5e8cc5e6342d1fd2ed816083c67`. The unmodified `interactive-quiz-beta13.png` capture comes from [PR #57](https://github.com/tokenfunplus/cove/pull/57) at `fce2823e803ce43516d7ab9e5a5379b8536b71b0`, using a synthetic quiz and a local demo provider.

The Beta 14 update follows [Cove v0.1.0-beta.14](https://github.com/tokenfunplus/cove/releases/tag/v0.1.0-beta.14), with Provider presets, NearAI production access, three additional managed chat models, and downgrade compatibility guidance. Feature source is Cove commit `f4c5bce00391e223cb05a3dcbd53d0c71f64667a`, merged through PR #59. Existing screenshots retain their recorded synthetic provenance; this update changes release copy and links only.

The Beta 15 update follows [Cove v0.1.0-beta.15](https://github.com/tokenfunplus/cove/releases/tag/v0.1.0-beta.15). It covers personal Mini Apps, manual actions in browser Chat, interactive card rankings, and restoring a pre-upgrade backup for Beta 14. The tagged Cove source is `81624d0adbbcee8ba3b4e7567ae7e7ee892a8322`. Existing screenshots retain the provenance recorded above.

The Beta 16 update follows [Cove v0.1.0-beta.16](https://github.com/tokenfunplus/cove/releases/tag/v0.1.0-beta.16). It covers screen capture in the Quick Panel, Mini Apps beside Chat, and restoring a backup to return to Beta 15.
