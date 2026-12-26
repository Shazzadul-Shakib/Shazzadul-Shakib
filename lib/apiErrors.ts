/** Helpers for the API's error shape: a string, or a flattened Zod error. */
export type FieldErrors = Record<string, string>;

type Flattened = { formErrors?: string[]; fieldErrors?: Record<string, string[] | undefined> };

export function fieldErrors(error: unknown): FieldErrors {
  if (!error || typeof error !== 'object') return {};
  const source = (error as Flattened).fieldErrors ?? (error as Record<string, string[] | undefined>);
  const result: FieldErrors = {};
  for (const [field, messages] of Object.entries(source)) {
    const first = Array.isArray(messages) && field !== 'formErrors' && messages.find((m) => m?.trim());
    if (first) result[field] = first.trim();
  }
  return result;
}

export function errorMessage(error: unknown, fallback = 'Failed to save. Please try again.'): string {
  if (typeof error === 'string') return error;
  const form = (error as Flattened | undefined)?.formErrors ?? [];
  const lines = [...form, ...Object.entries(fieldErrors(error)).map(([f, m]) => `${f}: ${m}`)];
  return lines.join(' | ') || fallback;
}
