// Future-ready localization dictionary.
// To add Urdu ('ur') or Arabic ('ar'), copy `en`, translate the strings, and set `ready: true`.

export const LANGUAGES = [
  { code: 'en', label: 'EN', name: 'English (Simple)', ready: true },
  { code: 'ur', label: 'UR', name: 'Urdu (Coming Soon)', ready: false },
  { code: 'ar', label: 'AR', name: 'Arabic (Coming Soon)', ready: false },
];

export const UI_COPY = {
  en: {
    brandName: 'ABDUL HADI',
    designation: 'Marketer',
    dormantHint: '[ CLICK ANYWHERE TO OPEN MENU ]',
    bootSkip: '[ SKIP ]',
    bootSub: 'LOADING PORTFOLIO',
    bootClick: '[ CLICK ANYWHERE TO CONTINUE ]',
    hubEyebrow: 'PORTFOLIO // MARKETER',
    hubThesis: 'I help brands grow with honest words, smart social media, and real-world events.',
    hubPrimaryCta: 'SEE MY WORK →',
    hubSecondaryCta: 'GET IN TOUCH',
    pillars: [
      { id: 'WHO', label: 'WHO', desc: 'My story, photos & track record', subs: [['who-bio', 'My Story'], ['who-portraits', 'Photos'], ['who-creds', 'My Track Record']] },
      { id: 'WHERE', label: 'WHERE', desc: 'My links & Karachi live map', subs: [['where-links', 'My Links'], ['where-crt', 'Karachi Live Map']] },
      { id: 'WHEN', label: 'WHEN', desc: 'What I am building, past work & brands', subs: [['when-current', "What I'm Building Now (7)"], ['when-past', "Work I've Done"], ['when-target', 'Brands I Want to Work With']] },
      { id: 'HOW', label: 'HOW', desc: 'How I work & send a message', subs: [['how-form', 'Send Me a Message'], ['how-comms', 'Copy Email & Links']] },
    ],
    who: {
      eyebrow: 'WHO I AM',
      title: 'Who',
      bioTag: 'MY STORY',
      credsLabel: 'MY TRACK RECORD',
    },
    where: {
      eyebrow: 'WHERE TO FIND ME',
      title: 'Where',
      subtitle: 'Based in Karachi, Pakistan — working with teams everywhere.',
      linksTag: 'MY LINKS',
      linksTitle: 'Where I Show Up Online',
    },
    when: {
      eyebrow: 'MY WORK & PROJECTS',
      title: 'When',
      subtitle: 'What I am building right now, work I have already finished, and brands I would love to help. Click any card to read more.',
      currentHead: "WHAT I'M BUILDING NOW",
      currentSub: '7 ONGOING PROJECTS',
      pastHead: "WORK I'VE DONE",
      targetHead: 'BRANDS I WANT TO WORK WITH',
    },
    how: {
      eyebrow: 'WORK WITH ME',
      title: 'How',
      subtitle: 'Book a quick chat, ask for a free audit, or send a note about a job or project.',
    },
    diceBtn: '[ OPEN RESUMES & CVs ]',
    diceClose: 'CLOSE [ESC]',
  },
};
