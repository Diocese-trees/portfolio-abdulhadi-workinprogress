'use client';

import OperatorPage from '../../views/OperatorPage.jsx';
import { UI_COPY } from '../../data/i18n.js';
import { STOIC_QUOTES } from '../../data/portfolio-registry.js';
import { useState } from 'react';
import { rollStoicQuote } from '../../data/portfolio-registry.js';

export default function AboutRoute() {
  const [quote, setQuote] = useState(STOIC_QUOTES[1]);
  return (
    <OperatorPage
      t={UI_COPY.en}
      quote={quote}
      onRollQuote={() => setQuote((q) => rollStoicQuote(q?.id))}
    />
  );
}
