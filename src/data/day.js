/** The working day. Hours are game hours. */
export const DAY = {
  opens: 10,
  closes: 21,
  secondsPerHour: 26,
  /** More people come, form a queue and tip better. */
  rushHours: [[12, 13.5], [18, 19.5]],
  rushQueue: 3,
  rushTips: 1.5,
  rainChance: 0.3,
  /** Festivals come around again after this many days. */
  yearDays: 10,
  festivals: { 5: 'dashain', 10: 'tihar' },
  festivalTips: 1.25,
};
