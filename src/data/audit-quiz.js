/**
 * Interactive Game-Like Popup Audit Engine Data (/framework)
 * 4 modes: self, social, short-form, founder
 * 5 focused popup questions per mode + instant score + 3 fixes + WhatsApp DM handoff.
 */

export const WHATSAPP_NUMBER = '923200283269';

export function buildAuditWhatsAppUrl({ modeTitle, score, maxScore, band }) {
  const msg = `Hi Abdul Hadi, I just completed the ${modeTitle} on DECIPHER and scored ${score}/${maxScore} (${band}). I would like to fix my top gaps.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}

export const AUDIT_QUIZZES = {
  self: {
    id: 'self',
    command: '/audit self',
    title: 'Self & Personal Brand Audit',
    subtitle: '5 quick questions to test if your positioning actually converts strangers into opportunities.',
    questions: [
      {
        id: 'self-1',
        prompt: 'If a stranger opens your profile for 5 seconds, do they know what you actually do?',
        options: [
          { label: 'Yes, one clear line + proof right at the top', points: 20 },
          { label: 'Mostly, though it mixes 3-4 vague titles', points: 12 },
          { label: 'It has buzzwords or a quote instead of my role', points: 5 },
          { label: 'No, my bio is empty or outdated', points: 0 },
        ],
      },
      {
        id: 'self-2',
        prompt: 'How easy is it to see real proof of your work?',
        options: [
          { label: 'Pinned case studies, links, and verifiable numbers', points: 20 },
          { label: 'A few screenshots buried in old posts', points: 12 },
          { label: 'Only listed as text on a CV', points: 6 },
          { label: 'No public proof yet', points: 0 },
        ],
      },
      {
        id: 'self-3',
        prompt: 'How consistent is your publishing voice across platforms?',
        options: [
          { label: 'Same core message and tone everywhere', points: 20 },
          { label: 'Active on one platform, silent on others', points: 12 },
          { label: 'Mostly reposts or generic AI captions', points: 5 },
          { label: 'I rarely post anything', points: 0 },
        ],
      },
      {
        id: 'self-4',
        prompt: 'How many taps does it take to contact or book you?',
        options: [
          { label: 'One tap (WhatsApp, IG DM, or direct link)', points: 20 },
          { label: 'Two taps through a clean bio link', points: 14 },
          { label: 'They have to hunt for my email', points: 6 },
          { label: 'No clear contact path', points: 0 },
        ],
      },
      {
        id: 'self-5',
        prompt: 'Do you track which posts actually bring DMs, interviews, or clients?',
        options: [
          { label: 'Yes, reviewed weekly with real numbers', points: 20 },
          { label: 'I check likes and views casually', points: 10 },
          { label: 'Only when a post flops', points: 4 },
          { label: 'Never tracked', points: 0 },
        ],
      },
    ],
    bands: [
      { min: 80, label: 'Sharp Signal', fixes: ['Turn top proof into a 60-second pinned reel', 'Systemize weekly outreach around your best case study', 'Add a direct booking/DM trigger to every article'] },
      { min: 50, label: 'Unfocused Potential', fixes: ['Cut vague titles down to one specific outcome statement', 'Pin 3 verified proof cards above the fold', 'Add a 1-tap WhatsApp or DM link to your bio'] },
      { min: 0, label: 'Invisible Profile', fixes: ['Rewrite your bio in plain English (Who + What + Proof)', 'Publish 1 real before/after breakdown this week', 'Build a single /connect hub with working DM links'] },
    ],
  },
  social: {
    id: 'social',
    command: '/audit social',
    title: 'Social Media System Audit',
    subtitle: 'Diagnose why your channels get views without real leads or community traction.',
    questions: [
      {
        id: 'soc-1',
        prompt: 'Does your page have clear content pillars instead of random posting?',
        options: [
          { label: 'Yes, 3-4 defined pillars tied to business goals', points: 20 },
          { label: 'Rough topics, but we mostly post last-minute', points: 10 },
          { label: 'We chase whatever trend is viral that week', points: 5 },
          { label: 'No plan at all', points: 0 },
        ],
      },
      {
        id: 'soc-2',
        prompt: 'How strong is your bio-to-action conversion path?',
        options: [
          { label: 'Clear promise + working link + direct DM CTA', points: 20 },
          { label: 'Link works, but bio is generic', points: 12 },
          { label: 'Linktree with 15 confusing links', points: 6 },
          { label: 'Broken or missing link', points: 0 },
        ],
      },
      {
        id: 'soc-3',
        prompt: 'Are your captions written in a human voice or obvious AI templates?',
        options: [
          { label: 'Direct, human copy written for real buyers', points: 20 },
          { label: 'Lightly edited AI drafts', points: 10 },
          { label: 'Heavy hashtags, emojis, and generic hooks', points: 4 },
          { label: 'One-line filler captions', points: 0 },
        ],
      },
      {
        id: 'soc-4',
        prompt: 'How do you handle comments and DMs?',
        options: [
          { label: 'Fast replies that turn questions into conversations', points: 20 },
          { label: 'Replied to within a day or two', points: 12 },
          { label: 'Mostly ignored unless it is a complaint', points: 4 },
          { label: 'No active community management', points: 0 },
        ],
      },
      {
        id: 'soc-5',
        prompt: 'Are your ads or boosts checked for honest claims and clear targeting?',
        options: [
          { label: 'Yes, audited before launch with real data checks', points: 20 },
          { label: 'We boost posts that already did okay', points: 10 },
          { label: 'We run ads without testing organic hooks first', points: 4 },
          { label: 'No ad or growth testing process', points: 0 },
        ],
      },
    ],
    bands: [
      { min: 80, label: 'Conversion Ready', fixes: ['Double down on top 20% retention formats', 'Pair organic winners with targeted creator collabs', 'Document your SOPs so a team can scale output'] },
      { min: 50, label: 'Leaky Funnel', fixes: ['Lock 3 content pillars and stop random trend-chasing', 'Strip AI clichés from captions and write plain English', 'Fix bio CTA so every post drives one clear next step'] },
      { min: 0, label: 'Ghost Channel', fixes: ['Run a 48-hour profile & bio overhaul before posting again', 'Build a 2-week calendar with 3 repeatable formats', 'Reply to every comment and DM within 2 hours'] },
    ],
  },
  'short-form': {
    id: 'short-form',
    command: '/audit short-form',
    title: 'Short-Form Video & Reels Audit',
    subtitle: 'Check your 3-second hook, pacing, and retention across Reels, TikTok, and Shorts.',
    questions: [
      {
        id: 'sf-1',
        prompt: 'What happens in the first 3 seconds of your typical video?',
        options: [
          { label: 'Immediate visual/verbal tension or payoff hook', points: 20 },
          { label: 'Title card + quick intro', points: 12 },
          { label: '"Hey guys, welcome back..." slow greeting', points: 4 },
          { label: 'Logo animation or dead silence', points: 0 },
        ],
      },
      {
        id: 'sf-2',
        prompt: 'How are your videos scripted before shooting?',
        options: [
          { label: 'Tight hook -> value -> payoff script cut for time', points: 20 },
          { label: 'Bullet points, mostly improvised on camera', points: 12 },
          { label: 'Rambled on camera and cut later', points: 5 },
          { label: 'No structure at all', points: 0 },
        ],
      },
      {
        id: 'sf-3',
        prompt: 'Can someone understand your video with the sound muted?',
        options: [
          { label: 'Yes, clean readable captions + visual changes', points: 20 },
          { label: 'Auto-captions with occasional typos', points: 12 },
          { label: 'Tiny text hidden behind UI buttons', points: 4 },
          { label: 'No captions', points: 0 },
        ],
      },
      {
        id: 'sf-4',
        prompt: 'Do you test multiple hooks for the same core idea?',
        options: [
          { label: 'Yes, we track 3-second hold rate and iterate', points: 20 },
          { label: 'Sometimes, when a clip underperforms', points: 10 },
          { label: 'One upload and move on', points: 4 },
          { label: 'Never check retention graphs', points: 0 },
        ],
      },
      {
        id: 'sf-5',
        prompt: 'Does the ending tell the viewer what to do next?',
        options: [
          { label: 'Natural, earned CTA (comment, DM, or link)', points: 20 },
          { label: 'Generic "like and follow"', points: 8 },
          { label: 'Abrupt cut with no takeaway', points: 4 },
          { label: 'Long outro screen where everyone drops off', points: 0 },
        ],
      },
    ],
    bands: [
      { min: 80, label: 'High Retention Engine', fixes: ['A/B test first 2 seconds across your next 5 scripts', 'Turn top-performing reels into creator collab templates', 'Tie every viral topic back to a lead magnet or DM keyword'] },
      { min: 50, label: 'Mid-Scroll Dropoff', fixes: ['Delete greetings and start mid-action at second 0', 'Keep captions inside the safe middle zone', 'Cut 20% of dead air between sentences'] },
      { min: 0, label: 'Scroll-Past Risk', fixes: ['Script 3-second visual hooks before touching the camera', 'Add clean high-contrast captions for muted viewers', 'Study retention drop-off points after every 3 uploads'] },
    ],
  },
  founder: {
    id: 'founder',
    command: '/audit founder',
    title: "Founder's Brand & Trust Audit",
    subtitle: 'Test whether your founder presence builds real buyer trust or sounds like corporate noise.',
    questions: [
      {
        id: 'fnd-1',
        prompt: 'Do prospects already trust you before getting on a sales call?',
        options: [
          { label: 'Yes, they reference my posts or case studies on calls', points: 20 },
          { label: 'Sometimes, if they searched me first', points: 12 },
          { label: 'Rarely, every call starts from zero trust', points: 5 },
          { label: 'I have no visible founder presence', points: 0 },
        ],
      },
      {
        id: 'fnd-2',
        prompt: 'What does your founder content actually talk about?',
        options: [
          { label: 'Real client problems, behind-the-scenes decisions, and proof', points: 20 },
          { label: 'Company announcements and hiring posts', points: 10 },
          { label: 'Generic motivational quotes and LinkedIn clichés', points: 4 },
          { label: 'Nothing published in the last 30 days', points: 0 },
        ],
      },
      {
        id: 'fnd-3',
        prompt: 'Is your company positioning clear in plain English?',
        options: [
          { label: 'Anyone understands who we help and how in 5 seconds', points: 20 },
          { label: 'Clear to insiders, confusing to new buyers', points: 10 },
          { label: 'Packed with jargon and buzzwords', points: 4 },
          { label: 'Still figuring out our offer', points: 0 },
        ],
      },
      {
        id: 'fnd-4',
        prompt: 'Do you have a repeatable system that takes under 2 hours/week of your time?',
        options: [
          { label: 'Yes, voice-note/interview capture turned into weekly assets', points: 20 },
          { label: 'I write whenever I find free time', points: 10 },
          { label: 'I spend hours staring at a blank page', points: 4 },
          { label: 'No workflow at all', points: 0 },
        ],
      },
      {
        id: 'fnd-5',
        prompt: 'Are your personal profile and company page working together?',
        options: [
          { label: 'Yes, founder story drives traffic directly to the offer', points: 20 },
          { label: 'Both exist but feel disconnected', points: 10 },
          { label: 'Only the company page posts', points: 5 },
          { label: 'Neither is actively maintained', points: 0 },
        ],
      },
    ],
    bands: [
      { min: 80, label: 'Category Authority', fixes: ['Turn top founder threads into short-form talking-head reels', 'Build a dedicated proof archive linked from your bio', 'Use creator/partner interviews to expand reach'] },
      { min: 50, label: 'Under-Leveraged Founder', fixes: ['Replace company press releases with real lessons & teardowns', 'Set up a 30-minute weekly voice-note capture workflow', 'Align your LinkedIn headline with the exact buyer problem'] },
      { min: 0, label: 'Anonymous Operator', fixes: ['Publish 3 honest founder stories about real problems you solved', 'Rewrite your offer in plain English with zero jargon', 'Add a direct DM/WhatsApp button so warm readers can reach you'] },
    ],
  },
};
