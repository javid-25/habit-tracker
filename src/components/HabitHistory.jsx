
import { CalendarCheck, Check, Minus } from "lucide-react";

function getDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function HabitHistory({ habits, records, userId }) {

  const today = new Date();

  const weekDays = Array.from({ length: 7 }, (_, index) => {

    const date = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate() - (6 - index)
    );

    return {
      dateKey: getDateKey(date),
      day: date.toLocaleDateString("en-US", {
        weekday: "short",
      }),
      date: date.getDate(),
      isToday: index === 6,
    };

  });

  const isCompleted = (habitId, dateKey) => {

    return records.some(
      (record) =>
        record.habitId === habitId &&
        record.userId === userId &&
        record.date === dateKey &&
        record.completed
    );

  };

  return (

    <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5 sm:p-6 mt-8">

      {/* Heading */}

      <div className="mb-6">

        <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <CalendarCheck className="text-indigo-600" size={22} />
          Habit History
        </h3>

        <p className="text-sm text-slate-700 mt-1">
          Your daily habit completion history for the last seven days.
        </p>

      </div>


      {habits.length === 0 ? (

        <p className="text-center text-slate-500 py-8">
          Create a habit to start tracking your history.
        </p>

      ) : (

        <div className="overflow-x-auto">

          <div className="min-w-[520px]">

            {/* Calendar Header */}

            <div className="grid grid-cols-[minmax(130px,1fr)_repeat(7,minmax(40px,1fr))] gap-2 mb-4">

              <div className="text-sm font-semibold text-slate-500 flex items-center">
                Habit
              </div>

              {weekDays.map((day) => (

                <div
                  key={day.dateKey}
                  className={`text-center ${
                    day.isToday
                      ? "text-indigo-600"
                      : "text-slate-500"
                  }`}
                >

                  <p className="text-xs font-semibold">
                    {day.day}
                  </p>

                  <p className="text-sm font-bold mt-1">
                    {day.date}
                  </p>

                </div>

              ))}

            </div>


            {/* Habit Rows */}

            <div className="space-y-3">

              {habits.map((habit) => (

                <div
                  key={habit.id}
                  className="grid grid-cols-[minmax(130px,1fr)_repeat(7,minmax(40px,1fr))] gap-2 items-center"
                >

                  {/* Habit Name */}

                  <div className="flex items-center gap-2 min-w-0">

                    <div
                      className="w-2 h-8 rounded-full shrink-0"
                      style={{
                        backgroundColor: habit.color,
                      }}
                    />

                    <span className="text-sm font-semibold text-slate-700 truncate">
                      {habit.name}
                    </span>

                  </div>


                  {/* Daily Status */}

                  {weekDays.map((day) => {

                    const completed = isCompleted(
                      habit.id,
                      day.dateKey
                    );

                    return (

                      <div
                        key={day.dateKey}
                        className="flex justify-center"
                      >

                        <div
                          title={`${habit.name} - ${day.dateKey}: ${
                            completed ? "Completed" : "Not completed"
                          }`}
                          className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                            completed
                              ? "bg-green-100 text-green-600"
                              : "bg-slate-100 text-slate-400"
                          }`}
                        >

                          {completed ? (
                            <Check size={17} strokeWidth={3} />
                          ) : (
                            <Minus size={16} />
                          )}

                        </div>

                      </div>

                    );

                  })}

                </div>

              ))}

            </div>

          </div>

        </div>

      )}


      {/* Legend */}

      <div className="flex items-center gap-5 mt-6 pt-5 border-t border-slate-100">

        <div className="flex items-center gap-2 text-xs text-slate-500">

          <span className="w-5 h-5 bg-green-100 text-green-600 rounded flex items-center justify-center">
            <Check size={13} />
          </span>

          Completed

        </div>


        <div className="flex items-center gap-2 text-xs text-slate-500">

          <span className="w-5 h-5 bg-slate-100 text-slate-400 rounded flex items-center justify-center">
            <Minus size={13} />
          </span>

          Not completed

        </div>

      </div>

    </div>

  );

}

export default HabitHistory;
