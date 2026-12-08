export const HEADER = new TextEncoder().encode('GDEV1');

export async function importKey(encoded, usages = ['decrypt']) {
  if (!/^[A-Za-z0-9_-]{43}$/.test(encoded)) throw new Error('Invalid key');
  const bytes = Uint8Array.from(atob(encoded.replace(/-/g, '+').replace(/_/g, '/') + '='), c => c.charCodeAt(0));
  if (bytes.length !== 32) throw new Error('Invalid key');
  return crypto.subtle.importKey('raw', bytes, 'AES-GCM', false, usages);
}

export async function decryptBundle(bytes, encodedKey) {
  bytes = new Uint8Array(bytes);
  if (bytes.length < 33 || !HEADER.every((b, i) => b === bytes[i])) throw new Error('Invalid format');
  const plaintext = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: bytes.slice(5, 17), additionalData: HEADER, tagLength: 128 },
    await importKey(encodedKey), bytes.slice(17),
  );
  const bundle = JSON.parse(new TextDecoder().decode(plaintext));
  if (bundle.version !== 1 || !Array.isArray(bundle.games) || !bundle.games.every(game =>
    typeof game.id === 'string' && typeof game.title === 'string' && typeof game.html === 'string')) {
    throw new Error('Invalid bundle');
  }
  return bundle;
}
