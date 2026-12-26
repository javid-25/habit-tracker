
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, X } from "lucide-react";

function AchievementToast({ achievement, onClose }) {

  return (
    <AnimatePresence>
      {achievement && (
        <motion.div
          initial={{ opacity: 0, y: -40, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -30 }}
          className="fixed top-5 right-5 z-[100] w-[calc(100%-40px)] sm:w-96 bg-white border border-yellow-200 shadow-xl rounded-xl p-5"
        >

          <div className="flex items-start gap-3">

            <div className="bg-yellow-100 text-yellow-600 p-3 rounded-xl">
              <Trophy size={25} />
            </div>

            <div className="flex-1">

              <p className="text-xs font-bold text-yellow-600 uppercase">
                Achievement Unlocked!
              </p>

              <h3 className="font-bold text-slate-800 mt-1">
                {achievement.title}
              </h3>

              <p className="text-sm text-slate-500 mt-1">
                {achievement.description}
              </p>

            </div>

            <button
              onClick={onClose}
              className="text-slate-400 hover:text-slate-700"
            >
              <X size={18} />
            </button>

          </div>

        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default AchievementToast;
