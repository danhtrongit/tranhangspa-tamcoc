/** "08:00" -> "8:00" for display. */
export const clock = (time: string) => time.replace(/^0/, "");
