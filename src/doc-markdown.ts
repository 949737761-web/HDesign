/** Escaped union separators belong in a cell, not in a new table column. */
export function markdownTableCells(line: string): string[] {
  return line.trim().replace(/^\||\|$/g, "").split(/(?<!\\)\|/).map(cell => cell.trim().replace(/\\\|/g, "|"))
}
