// 0 → "01", 1 → "02": numbered list labels
export const n = (i: number) => String(i + 1).padStart(2, "0");
