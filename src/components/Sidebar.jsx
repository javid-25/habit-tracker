
import {
  LayoutDashboard,
  Target,
  Trophy,
  CalendarDays,
  BarChart3,
} from "lucide-react";

function Sidebar() {
  const menuItems = [
    { name: "Dashboard", path: "#dashboard", icon: LayoutDashboard },
    { name: "My Habits", path: "#habits", icon: Target },
    { name: "Achievements", path: "#achievements", icon: Trophy },
    { name: "Weekly Progress", path: "#weekly-progress", icon: BarChart3 },
    { name: "Habit History", path: "#history", icon: CalendarDays },
  ];

  return (
    <aside className="w-full lg:w-56 lg:min-h-screen bg-white border-b lg:border-b-0 lg:border-r border-slate-200 p-2 sm:p-3 shrink-0">
      <div className="mb-5 hidden lg:block">
        <h2 className="text-lg font-bold text-indigo-600">
          HabitFlow
        </h2>
        <p className="text-xs text-slate-800 mt-1">
          Build better habits
        </p>
      </div>

      <nav className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-1 gap-1 sm:gap-2 w-full">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <a
              key={item.name}
              href={item.path}
              className="flex flex-col sm:flex-row lg:flex-row items-center justify-center lg:justify-start gap-1 sm:gap-2 px-1 sm:px-2 lg:px-3 py-2 rounded-lg text-[11px] sm:text-xs font-medium text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 transition text-center lg:text-left min-w-0"
            >
              <Icon size={16} className="shrink-0" />
              <span className="truncate max-w-full">
                {item.name}
              </span>
            </a>
          );
        })}
      </nav>
    </aside>
  );
}

export default Sidebar;
