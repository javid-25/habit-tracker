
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
    <aside className="w-full lg:w-52 lg:min-h-screen lg:shrink-0 bg-white border-b lg:border-b-0 lg:border-r border-slate-200 px-2 py-2 lg:p-3">

      <div className="hidden lg:block mb-6 px-3">
        <h2 className="text-lg font-bold text-indigo-600">
          HabitFlow
        </h2>
        <p className="text-[11px] text-slate-400 mt-1">
          Build better habits
        </p>
      </div>

      <nav className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible">

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <a
              key={item.name}
              href={item.path}
              className="flex shrink-0 lg:w-full items-center gap-2 px-3 py-2.5 rounded-lg text-xs font-medium text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 transition whitespace-nowrap"
            >
              <Icon size={16} strokeWidth={1.8} />
              {item.name}
            </a>
          );
        })}

      </nav>
    </aside>
  );
}

export default Sidebar;
