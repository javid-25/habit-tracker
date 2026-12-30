
import {
  Trophy,
  Flame,
  Target,
  Lock,
  CheckCircle,
} from "lucide-react";

import { achievementsList } from "../utils/achievements";

function AchievementSection({ unlocked }) {

  const icons = {
    target: Target,
    flame: Flame,
    trophy: Trophy,
  };

  return (
    <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6 mt-8">

      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800">
          Achievements 🏆
        </h3>

        <p className="text-sm text-slate-700 mt-1">
          Celebrate your progress and milestones.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

        {achievementsList.map((achievement) => {

          const isUnlocked = unlocked.some(
            (item) => item.id === achievement.id
          );

          const Icon = icons[achievement.icon];

          return (
            <div
              key={achievement.id}
              className={`rounded-xl border p-5 ${
                isUnlocked
                  ? "border-yellow-200 bg-yellow-50"
                  : "border-slate-200 bg-slate-50 opacity-70"
              }`}
            >

              <div className="flex items-center justify-between mb-4">

                <div className={`p-3 rounded-xl ${
                  isUnlocked
                    ? "bg-yellow-200 text-yellow-700"
                    : "bg-slate-200 text-slate-500"
                }`}>
                  {isUnlocked ? (
                    <Icon size={25} />
                  ) : (
                    <Lock size={25} />
                  )}
                </div>

                {isUnlocked && (
                  <CheckCircle
                    size={22}
                    className="text-green-600"
                  />
                )}

              </div>

              <h4 className="font-bold text-slate-800">
                {achievement.title}
              </h4>

              <p className="text-sm text-slate-500 mt-2">
                {achievement.description}
              </p>

              <p className={`text-xs font-semibold mt-4 ${
                isUnlocked
                  ? "text-green-600"
                  : "text-slate-400"
              }`}>
                {isUnlocked ? "UNLOCKED" : "LOCKED"}
              </p>

            </div>
          );
        })}

      </div>

      <p className="text-sm text-slate-800 mt-5">
        {unlocked.length} / {achievementsList.length} achievements unlocked
      </p>

    </div>
  );
}

export default AchievementSection;
