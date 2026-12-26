
import { achievementsList } from "./achievements";

export const checkAchievements = (
  habits,
  records,
  username,
  unlocked
) => {
  const userHabits = habits.filter(
    (habit) => habit.userId === username
  );

  const userRecords = records.filter(
    (record) =>
      record.userId === username &&
      record.completed
  );

  const totalCompletions = userRecords.length;

  const hasSevenDayStreak = userHabits.some((habit) => {
    const dates = [
      ...new Set(
        userRecords
          .filter((record) => record.habitId === habit.id)
          .map((record) => record.date)
      ),
    ].sort();

    let streak = 0;
    let longest = 0;

    for (let i = 0; i < dates.length; i++) {
      if (i === 0) {
        streak = 1;
      } else {
        const previous = new Date(
          dates[i - 1] + "T00:00:00"
        );

        const current = new Date(
          dates[i] + "T00:00:00"
        );

        const difference =
          (current - previous) / (1000 * 60 * 60 * 24);

        streak = difference === 1 ? streak + 1 : 1;
      }

      longest = Math.max(longest, streak);
    }

    return longest >= 7;
  });

  const earned = [];

  if (userHabits.length >= 1) {
    earned.push("first-habit");
  }

  if (hasSevenDayStreak) {
    earned.push("seven-day-streak");
  }

  if (totalCompletions >= 50) {
    earned.push("fifty-completions");
  }

  return achievementsList.filter(
    (achievement) =>
      earned.includes(achievement.id) &&
      !unlocked.some((item) => item.id === achievement.id)
  );
};
