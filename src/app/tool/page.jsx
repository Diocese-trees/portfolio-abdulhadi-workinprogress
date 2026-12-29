'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import MissionsPage from '../../views/MissionsPage.jsx';
import { UI_COPY } from '../../data/i18n.js';
import { STOIC_QUOTES, rollStoicQuote } from '../../data/portfolio-registry.js';

export default function ToolRoute() {
  const router = useRouter();
  const [quote, setQuote] = useState(STOIC_QUOTES[2]);
  return (
    <MissionsPage
      t={UI_COPY.en}
      quote={quote}
      onRollQuote={() => setQuote((q) => rollStoicQuote(q?.id))}
      onSendGapsToComms={() => router.push('/contact')}
      onOpenResourceComms={() => router.push('/contact')}
    />
  );
}
