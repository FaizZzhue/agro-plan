import { Prisma } from "@prisma/client";

export type SerializedDecimal<T> = T extends Prisma.Decimal
  ? number
  : T extends Date
    ? string
    : T extends Array<infer U>
      ? Array<SerializedDecimal<U>>
      : T extends object
        ? { [K in keyof T]: SerializedDecimal<T[K]> }
        : T;

export function decimalToNumber(value: Prisma.Decimal | number | string): number {
  if (typeof value === "number") return value;
  if (typeof value === "string") return Number(value);
  return value.toNumber();
}

export function decimalToNullableNumber(
  value: Prisma.Decimal | number | string | null | undefined,
): number | null {
  if (value === null || value === undefined) return null;
  return decimalToNumber(value);
}

/**
 * Recursively converts Prisma.Decimal to number and Date to ISO string so
 * server DTOs can cross the RSC -> Client or JSON -> FastAPI boundary safely.
 */
export function serializeRecord<T>(input: T): SerializedDecimal<T> {
  if (input === null || input === undefined) {
    return input as SerializedDecimal<T>;
  }
  if (input instanceof Prisma.Decimal) {
    return input.toNumber() as SerializedDecimal<T>;
  }
  if (input instanceof Date) {
    return input.toISOString() as SerializedDecimal<T>;
  }
  if (Array.isArray(input)) {
    return input.map((entry) => serializeRecord(entry)) as SerializedDecimal<T>;
  }
  if (typeof input === "object") {
    const result: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(input)) {
      result[key] = serializeRecord(value);
    }
    return result as SerializedDecimal<T>;
  }
  return input as SerializedDecimal<T>;
}
