// Anak module is read-only for orang tua.
// No mutations available.
// Export dummy for consistency with module structure.

export async function noopMutation(): Promise<{ success: true }> {
  return { success: true };
}
