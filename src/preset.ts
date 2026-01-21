export function managerEntries(entry: string[] = []) {
  return [...entry, require.resolve('./manager')];
}

export function previewAnnotations(entry: string[] = []) {
  return [...entry, require.resolve('./preview')];
}
