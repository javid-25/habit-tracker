
export const getStreaks = (records, habitId, userId) => {
  const completedDates = records
    .filter(
      (record) =>
        record.habitId === habitId &&
        record.userId === userId &&
        record.completed
    )
    .map((record) => record.date);

  const uniqueDates = [...new Set(completedDates)].sort();

  if (uniqueDates.length === 0) {
    return {
      currentStreak: 0,
      longestStreak: 0,
    };
  }

  const getDateValue = (dateString) => {
    const [year, month, day] = dateString.split("-").map(Number);
    return Date.UTC(year, month - 1, day);
  };

  let streak = 1;
  let longestStreak = 1;

  for (let i = 1; i < uniqueDates.length; i++) {
    const difference =
      (getDateValue(uniqueDates[i]) -
        getDateValue(uniqueDates[i - 1])) /
      (1000 * 60 * 60 * 24);

    if (difference === 1) {
      streak++;
    } else {
      streak = 1;
    }

    longestStreak = Math.max(longestStreak, streak);
  }

  const today = new Date();
  const todayString = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  const yesterdayString = [
    yesterday.getFullYear(),
    String(yesterday.getMonth() + 1).padStart(2, "0"),
    String(yesterday.getDate()).padStart(2, "0"),
  ].join("-");

  const latestDate = uniqueDates[uniqueDates.length - 1];

  let currentStreak = 0;

  if (latestDate === todayString || latestDate === yesterdayString) {
    currentStreak = streak;
  }

  return {
    currentStreak,
    longestStreak,
  };
};
