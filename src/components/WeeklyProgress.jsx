
import { motion } from "framer-motion";
import { CalendarDays, TrendingUp, CheckCircle } from "lucide-react";

function getDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function WeeklyProgress({ habits, records, userId }) {

  const today = new Date();

  // Generate the last 7 days
  const weekDays = Array.from({ length: 7 }, (_, index) => {

    const date = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate() - (6 - index)
    );

    const dateKey = getDateKey(date);

    const completedCount = habits.filter((habit) =>
      records.some(
        (record) =>
          record.habitId === habit.id &&
          record.userId === userId &&
          record.date === dateKey &&
          record.completed
      )
    ).length;

    const percentage = habits.length
      ? Math.round((completedCount / habits.length) * 100)
      : 0;

    return {
      dateKey,
      day: date.toLocaleDateString("en-US", {
        weekday: "short",
      }),
      date: date.getDate(),
      completedCount,
      percentage,
      isToday: index === 6,
    };

  });

  const weeklyCompleted = weekDays.reduce(
    (total, day) => total + day.completedCount,
    0
  );

  const weeklyPossible = habits.length * 7;

  const weeklyRate = weeklyPossible
    ? Math.round((weeklyCompleted / weeklyPossible) * 100)
    : 0;

  return (

    <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5 sm:p-6 mt-8">

      {/* Heading */}

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">

        <div>
          <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <CalendarDays className="text-indigo-600" size={22} />
            Weekly Progress
          </h3>

          <p className="text-sm text-slate-500 mt-1">
            Your habit completion over the last seven days.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-indigo-50 text-indigo-700 px-4 py-2 rounded-lg">

          <TrendingUp size={18} />

          <span className="font-bold">
            {weeklyRate}%
          </span>

          <span className="text-xs">
            Weekly rate
          </span>

        </div>

      </div>


      {/* Weekly Chart */}

      <div className="grid grid-cols-7 gap-2 sm:gap-4">

        {weekDays.map((day) => (

          <div
            key={day.dateKey}
            className="flex flex-col items-center"
          >

            <span className={`text-xs font-semibold mb-2 ${
              day.isToday
                ? "text-indigo-600"
                : "text-slate-400"
            }`}>
              {day.day}
            </span>

            <div className="w-full h-32 bg-slate-50 rounded-lg flex items-end justify-center p-2">

              <motion.div
                initial={{ height: 0 }}
                animate={{
                  height: `${Math.max(day.percentage, 3)}%`,
                }}
                transition={{
                  duration: 0.7,
                  ease: "easeOut",
                }}
                className={`w-full max-w-8 rounded-md ${
                  day.percentage === 100
                    ? "bg-green-500"
                    : "bg-indigo-500"
                }`}
              />

            </div>

            <span className={`text-sm font-bold mt-2 ${
              day.isToday
                ? "text-indigo-600"
                : "text-slate-700"
            }`}>
              {day.date}
            </span>

            <span className="text-xs text-slate-400 mt-1">
              {day.completedCount}/{habits.length}
            </span>

          </div>

        ))}

      </div>


      {/* Weekly Summary */}

      <div className="mt-6 pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

        <div className="flex items-center gap-2">

          <CheckCircle className="text-green-500" size={20} />

          <span className="text-sm text-slate-600">
            Total habit completions this week
          </span>

        </div>

        <span className="text-xl font-bold text-slate-800">
          {weeklyCompleted}
        </span>

      </div>

    </div>

  );

}

export default WeeklyProgress;
