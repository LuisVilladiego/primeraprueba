import type { BilingualContent } from "@/types";

function hash(text: string): number {
  let value = 2166136261;
  for (let index = 0; index < text.length; index += 1) {
    value ^= text.charCodeAt(index);
    value = Math.imul(value, 16777619);
  }
  return value >>> 0;
}

// Deterministic so the order is stable across renders and launches.
export function shuffleOptions(
  seed: string,
  options: BilingualContent<string[]>,
  correct: number,
): { options: BilingualContent<string[]>; correct: number } {
  const order = options.es.map((_, index) => index);
  let state = hash(seed) || 1;
  for (let index = order.length - 1; index > 0; index -= 1) {
    state = Math.imul(state ^ (state >>> 15), 2246822507) >>> 0;
    const swap = state % (index + 1);
    [order[index], order[swap]] = [order[swap], order[index]];
  }
  return {
    options: {
      es: order.map((index) => options.es[index]),
      en: order.map((index) => options.en[index]),
    },
    correct: order.indexOf(correct),
  };
}
