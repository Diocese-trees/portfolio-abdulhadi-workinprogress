# Ready-to-Post Media Pipeline - Shot, Edited & Produced Content Spec

The website is pre-wired via `src/data/media-slots.js` (`PRODUCTION_MEDIA_SLOTS`) and `src/data/proof-clips.js` (`PROOF_CLIPS`) so you can shoot, edit, and drop in assets with zero layout refactoring.

## Folder Structure (Create inside `public/assets/media/`)
```text
public/assets/media/
├── hero/
│   ├── hero-portrait-2027.webp        # 1200x1500 (4:5)
│   ├── hero-showreel-2027.mp4         # 1920x1080 (16:9), H.264, <= 12MB (Bottom Showreel Stage on /)
│   └── hero-showreel-poster.webp      # 1920x1080 (16:9) poster frame
├── reels/                             # Vertical 9:16 & 16:9 proof clips (/proof)
│   ├── reel-01-hvp-winner.mp4         # 1080x1920 (9:16), <= 15MB
│   ├── reel-01-hvp-winner.webp        # 1080x1920 poster
│   ├── reel-02-content-kitchen.mp4    # 1080x1920 (9:16)
│   ├── reel-02-content-kitchen.webp
│   ├── reel-03-naqsh-founder.mp4      # 1080x1920 (9:16)
│   ├── reel-03-naqsh-founder.webp
│   ├── reel-04-absolutely-ai.mp4      # 1920x1080 (16:9) 60s AI short film
│   └── reel-04-absolutely-ai.webp
├── work/                              # 16:9 case-study covers (/work/[id])
│   ├── brandvegen-cover.webp          # 1600x900
│   ├── emplowise-cover.webp           # 1600x900
│   ├── tcn-cover.webp                 # 1600x900
│   ├── elite-cover.webp               # 1600x900
│   ├── discreet-cover.webp            # 1600x900
│   └── naqsh-media-cover.webp         # 1600x900
├── about/                             # 3 curated 16:9 editorial photos (/about)
│   ├── about-01-stage-speaking.webp   # 1600x900
│   ├── about-02-team-ops.webp         # 1600x900
│   └── about-03-karachi-desk.webp     # 1600x900
└── connect/
    └── avatar-connect.webp            # 600x600 (1:1) for /connect Linktree page
```

## Export Settings Before Dropping Files In
- **Images:** `.webp` (quality `80-85`, target `< 250 KB`).
- **Short-Form Reels (`9:16`):** `1080x1920`, MP4 (H.264 + AAC), `30fps`, `3-5 Mbps`, target `< 15 MB`.
- **Showreel (`16:9`):** `1920x1080`, MP4 (H.264 + AAC), target `< 12 MB`.
- **Poster Frames:** Always export a matching `.webp` thumbnail frame for every `.mp4`.
