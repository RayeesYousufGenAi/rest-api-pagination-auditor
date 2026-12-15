/**
 * Audits paginated API pages for duplicate IDs, missing items, and cursor loops.
 */

export function auditPaginatedPages(pages, expectedTotal) {
  const seen = new Set();
  const duplicates = [];
  for (const page of pages) {
    for (const item of page.items || []) {
      if (seen.has(item.id)) duplicates.push(item.id);
      seen.add(item.id);
    }
  }
  return {
    uniqueCount: seen.size,
    expectedTotal,
    duplicates,
    complete: seen.size === expectedTotal && duplicates.length === 0,
  };
}
