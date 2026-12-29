/**
 * Additive Case-Study & Media Manifest (Phase 5)
 * Keyed by existing project IDs from portfolio-registry.js.
 * Does NOT modify protected card artwork, copy, or registry files.
 *
 * Populate each project's `gallery` and `proofLinks` only with real,
 * user-supplied, rights-cleared assets and verified links.
 */

export const MEDIA_MANIFEST = {
  'mamas-nuggets': {
    caseStudyReady: false,
    gallery: [],
    proofLinks: [],
    notes: 'Pending handwritten content doc and activation photos/reels.',
  },
  'naqsh-media': {
    caseStudyReady: false,
    gallery: [],
    proofLinks: [],
    notes: 'Pending Freelancers Baithak 2.0 photos, reel links, and view-count proof.',
  },
  'content-kitchen': {
    caseStudyReady: false,
    gallery: [],
    proofLinks: [],
    notes: 'Pending POV/BTS reel exports, profile audit before/after, and analytics proof.',
  },
  'zeekhay-labs': {
    caseStudyReady: false,
    gallery: [],
    proofLinks: [],
    notes: 'Pending brand ambassadorship deck and SOP training screenshots.',
  },
  'absolutely-ai': {
    caseStudyReady: false,
    gallery: [],
    proofLinks: [],
    notes: 'Pending 12-second generative AI film export, poster frame, and storyboards.',
  },
  'abdul-hadi': {
    caseStudyReady: false,
    gallery: [],
    proofLinks: [],
    notes: 'Pending portrait photography and final personal-brand assets.',
  },
  'alfaaz-commons': {
    caseStudyReady: false,
    gallery: [],
    proofLinks: [],
    notes: 'Pending project visuals and public links.',
  },
};

/**
 * Helper to fetch additive media entries for a given project ID.
 * Returns null if no manifest entry exists yet so UI renders nothing
 * or an honest labeled placeholder.
 */
export function getProjectMediaManifest(projectId) {
  if (!projectId || !Object.prototype.hasOwnProperty.call(MEDIA_MANIFEST, projectId)) {
    return null;
  }
  return MEDIA_MANIFEST[projectId];
}
