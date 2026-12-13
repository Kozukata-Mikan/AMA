// Ships in one group have equal precedence regardless of their icon.
const groups = [
  ['CV', 'CVB', 'CVA', 'CVN', 'CVS'], ['CVL'], ['CVE'], ['AV', 'AVP'],
  ['BB', 'SBB', 'BC', 'CC'], ['PB', 'PBB'], ['CB'], ['CA'], ['CL', 'CLAA'],
  ['DD', 'DDE', 'DDG'], ['DE', 'FF', 'FFG', 'PF', 'TB', 'PC', 'PCE'],
  ['SS', 'SSB', 'SSG', 'SSN', 'SSK', 'SM'],
];
const priority = new Map(groups.flatMap((codes, rank) => codes.map(code => [code, rank])));
function rank(unit) {
  return priority.get(String(unit.naval?.type ?? '').trim().toUpperCase()) ?? groups.length;
}
export function compareNavalCatalogEntries(a, b) {
  return rank(a) - rank(b)
    || String(b.naval?.laidDown ?? '').localeCompare(String(a.naval?.laidDown ?? ''))
    || a.name.localeCompare(b.name, 'ja');
}
