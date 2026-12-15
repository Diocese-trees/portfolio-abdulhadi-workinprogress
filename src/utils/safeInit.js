// Fault-isolation helpers so non-critical UI modules never break core portfolio rendering

export function safeRun(label, fn, fallback) {
  try {
    return fn();
  } catch (err) {
    if (typeof console !== 'undefined' && typeof console.warn === 'function') {
      console.warn(`[safeInit:${label}]`, err);
    }
    return fallback;
  }
}

export async function safeRunAsync(label, fn, fallback) {
  try {
    return await fn();
  } catch (err) {
    if (typeof console !== 'undefined' && typeof console.warn === 'function') {
      console.warn(`[safeInit:${label}]`, err);
    }
    return fallback;
  }
}
