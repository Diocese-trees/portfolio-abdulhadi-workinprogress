import { NextResponse } from 'next/server';
import { DOSSIER_DOCS, IDENTITY, LIVE_WEBSITES, WHEN_DATA } from '../../../data/portfolio-registry.js';

export async function GET() {
  return NextResponse.json({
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
      websites: LIVE_WEBSITES.length,
      cvs: DOSSIER_DOCS.cvs.length,
      resumes: DOSSIER_DOCS.resumes.length,
    },
    generatedAt: new Date().toISOString(),
  });
}
