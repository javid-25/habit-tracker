
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addHabit, editHabit } from "../features/habits/habitSlice";
import { X } from "lucide-react";

function AddHabit({ isOpen, onClose, editData }) {
  const dispatch = useDispatch();

  const username = useSelector(
    (state) => state.auth.currentUser
  );

  const [name, setName] = useState("");
  const [color, setColor] = useState("#6366f1");

  const colors = [
    "#6366f1",
    "#22c55e",
    "#f97316",
    "#ec4899",
    "#eab308",
    "#06b6d4",
    "#8b5cf6",
  ];

  useEffect(() => {
    if (editData) {
      setName(editData.name);
      setColor(editData.color);
    } else {
      setName("");
      setColor("#6366f1");
    }
  }, [editData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim()) return;

    if (editData) {
      dispatch(
        editHabit({
          id: editData.id,
          name: name.trim(),
          color,
        })
      );
    } else {
      dispatch(
        addHabit({
          userId: username,
          name: name.trim(),
          color,
        })
      );
    }

    setName("");
    setColor("#6366f1");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">

      <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow-xl">

        <div className="flex items-center justify-between mb-6">

          <h2 className="text-xl font-bold text-slate-800">
            {editData ? "Edit Habit" : "Create New Habit"}
          </h2>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700"
          >
            <X size={22} />
          </button>

        </div>

        <form onSubmit={handleSubmit}>

          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Habit Name
          </label>

          <input
            type="text"
            placeholder="e.g. Morning Exercise"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={60}
            className="w-full border font-semibold border-slate-700 rounded-lg p-3 mb-5 outline-none focus:ring-2 focus:ring-indigo-500"
            autoFocus
          />

          <label className="block text-sm font-semibold text-slate-700 mb-3">
            Choose Color
          </label>

          <div className="flex gap-3 flex-wrap mb-7">

            {colors.map((item) => (

              <button
                key={item}
                type="button"
                onClick={() => setColor(item)}
                style={{ backgroundColor: item }}
                className={`w-9 h-9 rounded-full ${
                  color === item
                    ? "ring-4 ring-offset-2 ring-slate-400"
                    : ""
                }`}
              />

            ))}

          </div>

          <div className="flex gap-3">

            <button
              type="button"
              onClick={onClose}
              className="flex-1 border border-slate-300 py-3 rounded-lg font-semibold text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={!name.trim()}
              className="flex-1 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white py-3 rounded-lg font-semibold"
            >
              {editData ? "Update Habit" : "Create Habit"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default AddHabit;
