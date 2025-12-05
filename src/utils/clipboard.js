export async function copyToClipboard(text) {
  if (!text) {
    return { success: false, error: 'EMPTY' };
  }

  try {
    await navigator.clipboard.writeText(text);
    return { success: true };
  } catch (err) {
    console.error('Clipboard error', err);
    return { success: false, error: 'CLIPBOARD' };
  }
}
