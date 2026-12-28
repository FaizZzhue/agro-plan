"use client";

import * as React from "react";
import type { z } from "zod";

export function useZodForm<T extends Record<string, string>>(
  schema: z.ZodType<T>,
  initialValues: T
) {
  const [values, setValues] = React.useState<T>(initialValues);
  const [errors, setErrors] = React.useState<Partial<Record<keyof T, string>>>({});
  const [submitted, setSubmitted] = React.useState<T | null>(null);

  function setField<K extends keyof T>(key: K, value: T[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = schema.safeParse(values);
    if (!parsed.success) {
      const nextErrors: Partial<Record<keyof T, string>> = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof T | undefined;
        if (field && !nextErrors[field]) nextErrors[field] = issue.message;
      }
      setErrors(nextErrors);
      return;
    }
    setSubmitted(parsed.data);
    setErrors({});
  }

  function reset() {
    setSubmitted(null);
    setValues(initialValues);
    setErrors({});
  }

  return { values, errors, submitted, setField, handleSubmit, reset };
}
