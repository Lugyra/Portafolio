// Calendar estimate from the 2024–2028 study plan, independent of credits.
const start = Date.UTC(2024, 0);
const end = Date.UTC(2029, 0);
const now = new Date();
export const academicYear = Math.max(1, Math.min(5, now.getUTCFullYear() - 2023));
export const elapsed = Math.max(0, Math.min(100, Math.floor(100 * (now.getTime() - start) / (end - start))));
