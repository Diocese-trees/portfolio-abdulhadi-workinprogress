'use client';

import { useState } from 'react';
import IntelPage from '../../views/IntelPage.jsx';
import { UI_COPY } from '../../data/i18n.js';
import { STOIC_QUOTES, rollStoicQuote } from '../../data/portfolio-registry.js';

export default function PdfRoute() {
  const [quote, setQuote] = useState(STOIC_QUOTES[3]);
  return (
    <IntelPage
      t={UI_COPY.en}
      quote={quote}
      onRollQuote={() => setQuote((q) => rollStoicQuote(q?.id))}
    />
  );
}
