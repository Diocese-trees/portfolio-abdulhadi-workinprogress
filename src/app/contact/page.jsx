'use client';

import { useState } from 'react';
import CommsPage from '../../views/CommsPage.jsx';
import { UI_COPY } from '../../data/i18n.js';
import { STOIC_QUOTES, rollStoicQuote } from '../../data/portfolio-registry.js';

export default function ContactRoute() {
  const [quote, setQuote] = useState(STOIC_QUOTES[4]);
  return (
    <CommsPage
      t={UI_COPY.en}
      quote={quote}
      onRollQuote={() => setQuote((q) => rollStoicQuote(q?.id))}
      preselectedSubject={UI_COPY.en.comms.subjects[0]}
      prefilledMessage=""
    />
  );
}
