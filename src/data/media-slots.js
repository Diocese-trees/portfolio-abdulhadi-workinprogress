/**
 * MEDIA SLOTS REGISTRY (Human, UX Designer & Antigravity Drop-In Guide)
 * ---------------------------------------------------------------------------
 * How to publish shot, edited, and produced content with zero code refactors:
 * 1. Export media following docs/MEDIA_PIPELINE.md.
 * 2. Place files inside public/assets/media/ at the exact expectedPath below.
 * 3. Set src to the matching /assets/media/... web path and ready: true.
 */

export const PRODUCTION_MEDIA_SLOTS = {
  heroPortrait: {
    id: 'HERO_PORTRAIT_2027',
    section: 'hero',
    type: 'image',
    aspect: '4 / 5',
    recommendedPx: '1200 x 1500 (.webp)',
    expectedPath: 'public/assets/media/hero/hero-portrait-2027.webp',
    src: '',
    ready: false,
  },
  heroShowreel: {
    id: 'HERO_SHOWREEL_2027',
    section: 'hero',
    type: 'video',
    aspect: '16 / 9',
    recommendedPx: '1920 x 1080 (.mp4, muted loop <= 8MB)',
    expectedPath: 'public/assets/media/hero/hero-showreel-2027.mp4',
    posterPath: 'public/assets/media/hero/hero-showreel-poster.webp',
    src: '',
    poster: '',
    ready: false,
  },
  connectAvatar: {
    id: 'CONNECT_AVATAR',
    section: 'connect',
    type: 'image',
    aspect: '1 / 1',
    recommendedPx: '600 x 600 (.jpg)',
    expectedPath: 'public/assets/media/connect/avatar-connect.jpg',
    src: '/assets/media/connect/avatar-connect.jpg',
    ready: true,
  },
  proofReels: [
    {
      id: 'reel-01-hvp-winner',
      title: '1st Place Viral Reel (HWIT 2025)',
      aspect: '9 / 16',
      expectedVideo: 'public/assets/media/reels/reel-01-hvp-winner.mp4',
      expectedPoster: 'public/assets/media/reels/reel-01-hvp-winner.webp',
      videoSrc: '',
      posterSrc: '',
      ready: false,
    },
    {
      id: 'reel-02-content-kitchen',
      title: 'Content Kitchen - 11,000+ Organic Views',
      aspect: '9 / 16',
      expectedVideo: 'public/assets/media/reels/reel-02-content-kitchen.mp4',
      expectedPoster: 'public/assets/media/reels/reel-02-content-kitchen.webp',
      videoSrc: '',
      posterSrc: '',
      ready: false,
    },
    {
      id: 'reel-03-naqsh-founder',
      title: 'Naqsh Media - 20,000+ Founder Views',
      aspect: '9 / 16',
      expectedVideo: 'public/assets/media/reels/reel-03-naqsh-founder.mp4',
      expectedPoster: 'public/assets/media/reels/reel-03-naqsh-founder.webp',
      videoSrc: '',
      posterSrc: '',
      ready: false,
    },
    {
      id: 'reel-04-absolutely-ai',
      title: 'Award-Nominated 60s AI Short Film (Brisbane)',
      aspect: '16 / 9',
      expectedVideo: 'public/assets/media/reels/reel-04-absolutely-ai.mp4',
      expectedPoster: 'public/assets/media/reels/reel-04-absolutely-ai.webp',
      videoSrc: '',
      posterSrc: '',
      ready: false,
    },
  ],
  aboutPhotos: [
    {
      id: 'about-01-stage-speaking',
      caption: 'Stage Speaking & Events',
      aspect: '16 / 9',
      expectedPath: 'public/assets/media/about/about-01-stage-speaking.webp',
      src: '',
      ready: false,
    },
    {
      id: 'about-02-team-ops',
      caption: 'Team & Community Operations',
      aspect: '16 / 9',
      expectedPath: 'public/assets/media/about/about-02-team-ops.webp',
      src: '',
      ready: false,
    },
    {
      id: 'about-03-karachi-desk',
      caption: 'Strategy & Production Desk (Karachi)',
      aspect: '16 / 9',
      expectedPath: 'public/assets/media/about/about-03-karachi-desk.webp',
      src: '',
      ready: false,
    },
  ],
};

// Backwards-compatible legacy slot map so existing components never break
export const MEDIA_SLOTS = {
  codSplashVideo: {
    id: 'COD_SPLASH_VIDEO',
    title: 'Optional Hero Background Loop',
    aspect: '16 / 9',
    recommendedPx: '1920 x 1080 (.mp4 / .webm)',
    expectedPath: 'public/assets/media/hero/hero-showreel-2027.mp4',
    purpose: 'Optional muted hero video loop.',
    src: '',
  },
  hubBanner: {
    id: 'HUB_HERO_BANNER',
    title: 'Home Widescreen Banner',
    aspect: '16 / 9',
    recommendedPx: '1920 x 1080',
    expectedPath: 'public/assets/media/hero/hero-showreel-poster.webp',
    purpose: 'Widescreen hero visual or campaign montage.',
    src: '',
  },
  whoEvent: {
    id: 'WHO_EVENT_PHOTO',
    title: 'Event & Speaking Photo',
    aspect: '16 / 9',
    recommendedPx: '1600 x 900',
    expectedPath: 'public/assets/media/about/about-01-stage-speaking.webp',
    purpose: 'Event, stage speaking, or community leadership photo.',
    src: '',
  },
  whoTeam: {
    id: 'WHO_TEAM_PHOTO',
    title: 'Team & Workshop Photo',
    aspect: '16 / 9',
    recommendedPx: '1600 x 900',
    expectedPath: 'public/assets/media/about/about-02-team-ops.webp',
    purpose: 'Behind-the-scenes team or workspace photo.',
    src: '',
  },
  whereScene: {
    id: 'WHERE_KARACHI_SCENE',
    title: 'Karachi & Workspace Visual',
    aspect: '16 / 9',
    recommendedPx: '1600 x 900',
    expectedPath: 'public/assets/media/about/about-03-karachi-desk.webp',
    purpose: 'Karachi city visual or workspace photo.',
    src: '',
  },
  whenSample1: {
    id: 'WHEN_SAMPLE_VISUAL_1',
    title: 'Featured Campaign Visual',
    aspect: '16 / 9',
    recommendedPx: '1600 x 900',
    expectedPath: 'public/assets/media/work/advegen-cover.webp',
    purpose: 'Featured campaign visual or reel cover.',
    src: '',
  },
  whenSample2: {
    id: 'WHEN_SAMPLE_VISUAL_2',
    title: 'Second Campaign Highlight',
    aspect: '16 / 9',
    recommendedPx: '1600 x 900',
    expectedPath: 'public/assets/media/work/freelancers-baithak-cover.webp',
    purpose: 'Second campaign highlight or event banner.',
    src: '',
  },
  whenVideoReel: {
    id: 'WHEN_VIDEO_REEL',
    title: '1st Place Viral Reel (HWIT 2025)',
    aspect: '9 / 16',
    recommendedPx: '1080 x 1920',
    expectedPath: 'public/assets/media/reels/reel-01-hvp-winner.webp',
    purpose: 'Poster frame for the 1st Place 2025 HVP Viral Reel.',
    src: '',
  },
  whenVideoAiFilm: {
    id: 'WHEN_VIDEO_AIFILM',
    title: 'Award-Nominated 60s AI Short Film (Brisbane)',
    aspect: '16 / 9',
    recommendedPx: '1920 x 1080',
    expectedPath: 'public/assets/media/reels/reel-04-absolutely-ai.webp',
    purpose: 'Poster frame for the 60-second AI short film.',
    src: '',
  },
  howBanner: {
    id: 'HOW_AUDIT_SAMPLE',
    title: 'Sample Audit or Work Preview',
    aspect: '16 / 9',
    recommendedPx: '1600 x 900',
    expectedPath: 'public/assets/media/work/emplowise-cover.webp',
    purpose: 'Example screenshot of a 48-hour social audit or client result.',
    src: '',
  },
};

export function buildProjectPreviewSlot(project) {
  const safeId = (project?.id || 'project').replace(/[^a-z0-9-_]/gi, '-').toLowerCase();
  if (project?.isAchievement) {
    return {
      id: `BADGE_${safeId.toUpperCase()}_ART`,
      title: `${project?.name || 'Achievement'} Badge Artwork`,
      aspect: '1 / 1',
      recommendedPx: '512 x 512 (.png / .svg)',
      expectedPath: project?.expectedAsset || `public/assets/badges/${safeId}.png`,
      purpose: `Achievement badge artwork for ${project?.name || 'this milestone'}.`,
      src: project?.badgeAsset || '',
    };
  }
  return {
    id: `PROJECT_${safeId.toUpperCase()}_PREVIEW`,
    title: `${project?.name || 'Project'} Visual Preview`,
    aspect: '16 / 9',
    recommendedPx: '1600 x 900 (.webp)',
    expectedPath: `public/assets/media/work/${safeId}-cover.webp`,
    purpose: `Campaign screenshot, event poster, or work sample for ${project?.name || 'this project'}.`,
    src: project?.previewImage || '',
  };
}
