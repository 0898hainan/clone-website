# Aegean Jewellery Behaviors

## Observed From Source
- Banner uses a single background image with cover sizing and a configured parallax distance of 0.8.
- Intro title/body modules use entrance animation metadata; clone implements gentle fade-up on load.
- The showcase block is a multi-page full-measure pack with three images. Clone implements a slow auto-fading carousel plus dot indicators.
- Navigation items use hover highlighting and the home item is selected.
- Search has suggested keywords in source: 项链, 吊坠, 耳环, 戒指, 毛衣链. Clone keeps a non-submitting search UI.

## Known Access Limitation
- Browser-side full computed-style extraction timed out while loading the original page scripts. HTML and assets were fetched directly, and visual structure was inferred from source plus downloaded live assets.
