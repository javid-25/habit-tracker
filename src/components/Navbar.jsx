
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logoutUser } from "../features/auth/authSlice";
import { Flame, LogOut } from "lucide-react";

function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const username = useSelector((state) => state.auth.currentUser);

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate("/login");
  };

  return (
    <nav className="w-full bg-white border-b border-slate-200 px-3 sm:px-5 lg:px-8 py-3 flex items-center justify-between gap-2">

      <div className="flex items-center gap-2 min-w-0">
        <Flame size={23} className="text-indigo-600 shrink-0" />

        <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900">
          HabitFlow
        </h1>
      </div>

      <div className="flex items-center gap-2 sm:gap-4 min-w-0">

        <span className="hidden sm:block text-xs sm:text-sm text-slate-600 truncate max-w-40 lg:max-w-none">
          Hi, {username}
        </span>

        <button
          onClick={handleLogout}
          className="flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition text-xs sm:text-sm font-medium shrink-0"
        >
          <LogOut size={15} />
          Logout
        </button>

      </div>
    </nav>
  );
}

export default Navbar;
