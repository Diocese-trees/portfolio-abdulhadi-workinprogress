/**
 * MEDIA SLOTS REGISTRY (Human, UX Designer & LLM Image Guide)
 * ---------------------------------------------------------------------------
 * How to replace any placeholder with a real image:
 * 1. Place the optimized image file inside `public/assets/` at `expectedPath`.
 * 2. Set `src` to the matching relative web path (for example `'./assets/hub-banner.jpg'`).
 * 3. Keep `src` empty (`''`) to display the labeled drop-zone wireframe instead.
 */

export const MEDIA_SLOTS = {
  codSplashVideo: {
    id: 'COD_SPLASH_VIDEO',
    title: 'COD Matrix Game Loading Video',
    aspect: '16 / 9',
    recommendedPx: '1920 × 1080 (.mp4 / .webm)',
    expectedPath: 'public/assets/cod-splash.mp4',
    purpose: 'Optional MP4 or WebM video played inside the COD Matrix loading screen (falls back to coded animation when empty).',
    src: '',
  },
  hubBanner: {
    id: 'HUB_HERO_BANNER',
    title: 'Home Widescreen Banner',
    aspect: '16 / 9',
    recommendedPx: '1920 × 1080',
    expectedPath: 'public/assets/hub-banner.jpg',
    purpose: 'Widescreen hero visual, campaign montage, or abstract Matrix artwork.',
    src: '',
  },
  whoEvent: {
    id: 'WHO_EVENT_PHOTO',
    title: 'Event & Speaking Photo',
    aspect: '4 / 3',
    recommendedPx: '1200 × 900',
    expectedPath: 'public/assets/who-event-photo.jpg',
    purpose: 'Event, stage speaking, or community leadership photo.',
    src: '',
  },
  whoTeam: {
    id: 'WHO_TEAM_PHOTO',
    title: 'Team & Workshop Photo',
    aspect: '4 / 3',
    recommendedPx: '1200 × 900',
    expectedPath: 'public/assets/who-team-photo.jpg',
    purpose: 'Behind-the-scenes team or workspace photo.',
    src: '',
  },
  whereScene: {
    id: 'WHERE_KARACHI_SCENE',
    title: 'Karachi & Workspace Visual',
    aspect: '16 / 9',
    recommendedPx: '1600 × 900',
    expectedPath: 'public/assets/where-karachi-scene.jpg',
    purpose: 'Karachi city visual, workspace photo, or event venue highlight.',
    src: '',
  },
  whenSample1: {
    id: 'WHEN_SAMPLE_VISUAL_1',
    title: 'Featured Campaign Visual',
    aspect: '16 / 9',
    recommendedPx: '1600 × 900',
    expectedPath: 'public/assets/when-sample-1.jpg',
    purpose: 'Featured campaign visual, reel cover, or social post grid.',
    src: '',
  },
  whenSample2: {
    id: 'WHEN_SAMPLE_VISUAL_2',
    title: 'Second Campaign Highlight',
    aspect: '16 / 9',
    recommendedPx: '1600 × 900',
    expectedPath: 'public/assets/when-sample-2.jpg',
    purpose: 'Second campaign highlight, event banner, or ad creative sample.',
    src: '',
  },
  whenVideoReel: {
    id: 'WHEN_VIDEO_REEL',
    title: '1st Place Viral Reel (HWIT 2025)',
    aspect: '16 / 9',
    recommendedPx: '1280 × 720',
    expectedPath: 'public/assets/hvp-viral-reel-cover.jpg',
    purpose: 'Thumbnail or preview frame for the 1st Place 2025 HVP Inter-University Viral Reel.',
    src: '',
  },
  whenVideoAiFilm: {
    id: 'WHEN_VIDEO_AIFILM',
    title: 'Award-Nominated 60s AI Short Film (Brisbane)',
    aspect: '16 / 9',
    recommendedPx: '1280 × 720',
    expectedPath: 'public/assets/absolutely-ai-film-cover.jpg',
    purpose: 'Still frame or poster for the 60-second AI short film made with Absolutely AI.',
    src: '',
  },
  howBanner: {
    id: 'HOW_AUDIT_SAMPLE',
    title: 'Sample Audit or Work Preview',
    aspect: '16 / 9',
    recommendedPx: '1600 × 900',
    expectedPath: 'public/assets/how-audit-sample.jpg',
    purpose: 'Example screenshot of a 48-hour social audit, discovery call deck, or client result.',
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
      recommendedPx: '512 × 512 (.png / .svg)',
      expectedPath: project?.expectedAsset || `public/assets/badges/${safeId}.png`,
      purpose: `Unlocked achievement badge artwork for ${project?.name || 'this milestone'}.`,
      src: project?.badgeAsset || '',
    };
  }
  return {
    id: `PROJECT_${safeId.toUpperCase()}_PREVIEW`,
    title: `${project?.name || 'Project'} Visual Preview`,
    aspect: '16 / 9',
    recommendedPx: '1280 × 720',
    expectedPath: `public/assets/projects/${safeId}-preview.jpg`,
    purpose: `Campaign screenshot, event poster, or work sample for ${project?.name || 'this project'}.`,
    src: project?.previewImage || '',
  };
}
