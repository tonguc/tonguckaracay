/** Tek satırlık metindeki markdown bağlantılarını ([yazı](/adres)) parçalar. Bağlantı yoksa tek parça döner. */
export function splitLinks(text: string): { text: string; href?: string }[] {
  const parts: { text: string; href?: string }[] = [];
  let last = 0;
  for (const m of Array.from(text.matchAll(/\[([^\]]+)\]\(([^)\s]+)\)/g))) {
    if (m.index! > last) parts.push({ text: text.slice(last, m.index) });
    parts.push({ text: m[1], href: m[2] });
    last = m.index! + m[0].length;
  }
  if (last < text.length) parts.push({ text: text.slice(last) });
  return parts;
}

/** Şema gibi düz metin isteyen yerler için: bağlantı biçimini atar, yazıyı bırakır. */
export const stripLinks = (text: string) => splitLinks(text).map((p) => p.text).join('');
