import { DOSSIER_DOCS, IDENTITY, WHEN_DATA } from '../src/data/portfolio-registry.js';

export default function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  return res.status(200).json({
    ok: true,
    identity: {
      name: IDENTITY.fullName,
      alias: IDENTITY.alias,
      designation: IDENTITY.designation,
      location: IDENTITY.location,
      metrics: IDENTITY.proofMetrics,
    },
    counts: {
      ongoing: WHEN_DATA.currentProjects.length,
      completed: WHEN_DATA.pastProjects.length,
      achievements: WHEN_DATA.achievements.length,
      targets: WHEN_DATA.targetBrands.length,
      cvs: DOSSIER_DOCS.cvs.length,
      resumes: DOSSIER_DOCS.resumes.length,
    },
    generatedAt: new Date().toISOString(),
  });
}
