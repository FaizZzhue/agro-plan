export function formatLocaleNumber(
  value: number,
  decimals = 0,
  decimal = ",",
  separator = "."
): string {
  const parts = value.toFixed(decimals).split(".");
  const intPart = parts[0] ?? "0";
  const fracPart = parts[1];
  const grouped = separator ? intPart.replace(/\B(?=(\d{3})+(?!\d))/g, separator) : intPart;
  return fracPart !== undefined ? `${grouped}${decimal}${fracPart}` : grouped;
}

export function formatSignedTon(value: number): string {
  const sign = value >= 0 ? "+" : "";
  return `${sign}${value.toFixed(2).replace(".", ",")} ton`;
}
