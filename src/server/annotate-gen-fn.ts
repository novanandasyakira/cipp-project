export async function annotateGenFn({ data }: { data: { cippComponents: any; docUrl: string } }) {
  // Minimal stub for local testing — replace with real implementation
  return {
    success: true,
    annotatedCount: Array.isArray(data.cippComponents) ? data.cippComponents.length : 0,
  }
}
