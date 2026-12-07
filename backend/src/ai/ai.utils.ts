export const VALID = ['low', 'medium', 'high'] as const;
export type Priority = (typeof VALID)[number];

export function normalizePriority(value: unknown): Priority {
  // 1. jika value bukan string, kembalikan 'medium'
  if (typeof value !== 'string') {
    return 'medium';
  }
  // 2. hapus spasi di awal dan akhir, lalu ubah ke huruf kecil
  const teks = value.trim().toLowerCase();
  // 3. jika hasilnya ada di VALID kembalikan hasil itu, selain itu 'medium'
  if ((VALID as readonly string[]).includes(teks)) {
    return teks as Priority;
  }
  return 'medium';
}