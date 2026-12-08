/** CSV cell: quoted, and a leading = + - @ is neutralised so Excel never runs it as a formula. */
export function csvCell(value: unknown): string {
  let text = value === null || value === undefined ? '' : String(value);
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
}

/** Full CSV file, with a BOM so Excel opens Hindi names and ₹ correctly. */
export function csvFile(columns: readonly string[], rows: Record<string, unknown>[]): string {
  const lines = [columns.join(','), ...rows.map((row) => columns.map((column) => csvCell(row[column])).join(','))];
  return `﻿${lines.join('\r\n')}\r\n`;
}
