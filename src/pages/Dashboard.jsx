const EMPTY_ACHIEVEMENTS = [];

import Sidebar from "../components/Sidebar";

import WeeklyProgress from "../components/WeeklyProgress";
import HabitHistory from "../components/HabitHistory";

import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";

import Navbar from "../components/Navbar";
import AddHabit from "../components/AddHabit";

import AchievementSection from "../components/AchievementSection";
import AchievementToast from "../components/AchievementToast";

import { deleteHabit } from "../features/habits/habitSlice";

import { toggleCompletion } from "../features/tracking/trackingSlice";

import { unlockAchievement } from "../features/achievements/achievementSlice";

import { getStreaks } from "../utils/streaks";
import { checkAchievements } from "../utils/checkAchievements";

import {
    Flame,
    CheckCircle,
    Clock,
    Target,
    Plus,
    Pencil,
    Trash2,
    Trophy,
    Sparkles,
} from "lucide-react";


function Dashboard() {

    const dispatch = useDispatch();

    // ==============================
    // REDUX STATE
    // ==============================

    const username = useSelector(
        (state) => state.auth.currentUser
    );

    const habits = useSelector(
        (state) => state.habits.items
    );

    const records = useSelector(
        (state) => state.tracking.records
    );

    // User-specific achievements
    const unlocked = useSelector(
        (state) =>
            state.achievements.byUser?.[username] ??
            EMPTY_ACHIEVEMENTS
    );


    // ==============================
    // LOCAL STATE
    // ==============================

    const [isOpen, setIsOpen] = useState(false);

    const [editData, setEditData] = useState(null);

    const [notification, setNotification] = useState(null);


    // ==============================
    // TODAY'S DATE
    // ==============================

    const now = new Date();

    const today = [
        now.getFullYear(),
        String(now.getMonth() + 1).padStart(2, "0"),
        String(now.getDate()).padStart(2, "0"),
    ].join("-");


    // ==============================
    // USER HABITS
    // ==============================

    const userHabits = habits.filter(
        (habit) => habit.userId === username
    );


    // ==============================
    // CHECK COMPLETION
    // ==============================

    const isCompleted = (habitId) => {

        return records.some(
            (record) =>
                record.habitId === habitId &&
                record.userId === username &&
                record.date === today &&
                record.completed
        );

    };


    // ==============================
    // TOGGLE COMPLETION
    // ==============================

    const handleComplete = (habitId) => {

        dispatch(
            toggleCompletion({
                habitId,
                userId: username,
                date: today,
            })
        );

    };


    // ==============================
    // STATISTICS
    // ==============================

    const completedCount = userHabits.filter(
        (habit) => isCompleted(habit.id)
    ).length;

    const totalHabits = userHabits.length;

    const pendingCount = totalHabits - completedCount;

    const progress = totalHabits
        ? Math.round(
            (completedCount / totalHabits) * 100
        )
        : 0;


    const stats = [
        {
            title: "Total Habits",
            value: totalHabits,
            icon: Target,
            color: "bg-blue-100 text-blue-600",
        },
        {
            title: "Completed Today",
            value: completedCount,
            icon: CheckCircle,
            color: "bg-green-100 text-green-600",
        },
        {
            title: "Pending Habits",
            value: pendingCount,
            icon: Clock,
            color: "bg-orange-100 text-orange-600",
        },
        {
            title: "Completion Rate",
            value: `${progress}%`,
            icon: Flame,
            color: "bg-purple-100 text-purple-600",
        },
    ];


    // ==============================
    // ADD HABIT
    // ==============================

    const handleAdd = () => {

        setEditData(null);

        setIsOpen(true);

    };


    // ==============================
    // EDIT HABIT
    // ==============================

    const handleEdit = (habit) => {

        setEditData(habit);

        setIsOpen(true);

    };


    // ==============================
    // DELETE HABIT
    // ==============================

    const handleDelete = (habit) => {

        const confirmDelete = window.confirm(
            `Are you sure you want to delete "${habit.name}"?`
        );

        if (confirmDelete) {

            dispatch(deleteHabit(habit.id));

        }

    };


    // ==============================
    // ACHIEVEMENT CHECKER
    // ==============================

    useEffect(() => {

        const newAchievements = checkAchievements(
            habits,
            records,
            username,
            unlocked
        );

        if (newAchievements.length > 0) {

            newAchievements.forEach((achievement) => {

                dispatch(
                    unlockAchievement({
                        userId: username,

                        achievement: {
                            ...achievement,
                            unlockedAt: new Date().toISOString(),
                        },

                    })
                );

            });

            // Show first new achievement notification
            setNotification(newAchievements[0]);

        }

    }, [habits, records, username, unlocked, dispatch]);


    // ==============================
    // AUTO CLOSE NOTIFICATION
    // ==============================

    useEffect(() => {

        if (!notification) return;

        const timer = setTimeout(() => {

            setNotification(null);

        }, 4000);

        return () => clearTimeout(timer);

    }, [notification]);


    // ==============================
    // DASHBOARD UI
    // ==============================

    return (

        <div className="min-h-screen bg-slate-50">

            <Navbar />

            <div className="flex flex-col lg:flex-row">

                <Sidebar />

                <main
                    id="dashboard"
                    className="flex-1 min-w-0 w-full max-w-full px-3 sm:px-5 lg:px-8 py-5 lg:py-7"
                >


                    {/* WELCOME SECTION */}

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">

                        <div>

                            <h2 className="text-2xl sm:text-3xl font-bold text-slate-800">
                                Welcome back, {username}! 👋
                            </h2>

                            <p className="text-slate-700 mt-2">
                                Small steps every day create big results.
                            </p>

                        </div>


                        <button
                            onClick={handleAdd}
                            className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-xl font-semibold transition"
                        >

                            <Plus size={20} />

                            Add New Habit

                        </button>

                    </div>



                    {/* STATISTICS CARDS */}

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">

                        {stats.map((stat) => {

                            const Icon = stat.icon;

                            return (

                                <motion.div
                                    key={stat.title}
                                    whileHover={{ y: -4 }}
                                    className="bg-white p-5 rounded-xl shadow-sm border border-slate-100"
                                >

                                    <div className="flex items-center justify-between">

                                        <div>

                                            <p className="text-slate-800 text-sm">
                                                {stat.title}
                                            </p>

                                            <h3 className="text-3xl font-bold mt-2 text-slate-800">
                                                {stat.value}
                                            </h3>

                                        </div>


                                        <div className={`p-3 rounded-xl ${stat.color}`}>

                                            <Icon size={25} />

                                        </div>

                                    </div>

                                </motion.div>

                            );

                        })}

                    </div>



                    {/* DAILY PROGRESS */}

                    <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 mb-8">

                        <div className="flex justify-between items-center mb-4">

                            <div>

                                <h3 className="font-bold text-lg text-slate-800">
                                    Today's Progress
                                </h3>

                                <p className="text-sm text-slate-700 mt-1">
                                    Keep going. You're doing great!
                                </p>

                            </div>


                            <span className="text-2xl font-bold text-indigo-600">
                                {progress}%
                            </span>

                        </div>


                        <div className="h-3 bg-slate-100 rounded-full overflow-hidden">

                            <motion.div
                                className="h-full bg-indigo-600 rounded-full"
                                initial={{ width: 0 }}
                                animate={{ width: `${progress}%` }}
                                transition={{
                                    duration: 0.7,
                                    ease: "easeOut",
                                }}
                            />

                        </div>


                        <p className="text-sm text-slate-800 mt-3">

                            {completedCount} of {totalHabits} habits completed today.

                        </p>

                    </div>



                    {/* HABIT LIST */}

                    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-5 sm:p-6">

                        <div className="mb-6">

                            <div id="habits">

                            <h3 className="text-xl font-bold text-slate-800">
                                My Daily Habits
                            </h3>

                            <p className="text-slate-700 text-sm mt-1">
                                Complete your habits and build your streaks.
                            </p>

                        </div>


                        {userHabits.length === 0 ? (

                            <div className="text-center py-12">

                                <Target
                                    size={45}
                                    className="mx-auto text-slate-300 mb-4"
                                />

                                <h4 className="text-lg font-semibold text-slate-700">
                                    No habits yet
                                </h4>

                                <p className="text-slate-500 mt-2 mb-5">
                                    Start building better habits today.
                                </p>


                                <button
                                    onClick={handleAdd}
                                    className="bg-indigo-600 text-white px-5 py-2.5 rounded-lg"
                                >

                                    Create Your First Habit

                                </button>

                            </div>

                        ) : (

                            <div className="space-y-4">

                                <AnimatePresence>

                                    {userHabits.map((habit) => {

                                        const completed = isCompleted(habit.id);

                                        const {
                                            currentStreak,
                                            longestStreak,
                                        } = getStreaks(
                                            records,
                                            habit.id,
                                            username
                                        );


                                        return (

                                            <motion.div
                                                key={habit.id}
                                                layout
                                                initial={{
                                                    opacity: 0,
                                                    y: 15,
                                                }}
                                                animate={{
                                                    opacity: 1,
                                                    y: 0,
                                                }}
                                                exit={{
                                                    opacity: 0,
                                                    scale: 0.95,
                                                }}
                                                transition={{
                                                    duration: 0.25,
                                                }}
                                                className={`border rounded-xl p-4 transition ${completed
                                                    ? "border-green-200 bg-green-50/40"
                                                    : "border-slate-200 bg-white"
                                                    }`}
                                            >

                                                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">


                                                    {/* HABIT NAME */}

                                                    <div className="flex items-center gap-3">

                                                        <div
                                                            className="w-2 h-12 rounded-full"
                                                            style={{
                                                                backgroundColor: habit.color,
                                                            }}
                                                        />

                                                        <div>

                                                            <h4 className="font-bold text-slate-800">
                                                                {habit.name}
                                                            </h4>

                                                            <p className={`text-xs mt-1 ${completed
                                                                ? "text-green-600"
                                                                : "text-orange-500"
                                                                }`}>

                                                                {completed
                                                                    ? "Completed today ✓"
                                                                    : "Not completed yet"}

                                                            </p>

                                                        </div>

                                                    </div>



                                                    {/* STREAKS */}

                                                    <div className="flex items-center gap-5">

                                                        <div>

                                                            <div className="flex items-center gap-1 text-orange-500">

                                                                <Flame size={19} />

                                                                <span className="font-bold">
                                                                    {currentStreak}
                                                                </span>

                                                            </div>

                                                            <p className="text-xs text-slate-500">
                                                                Current streak
                                                            </p>

                                                        </div>


                                                        <div>

                                                            <div className="flex items-center gap-1 text-purple-600">

                                                                <Trophy size={19} />

                                                                <span className="font-bold">
                                                                    {longestStreak}
                                                                </span>

                                                            </div>

                                                            <p className="text-xs text-slate-500">
                                                                Best streak
                                                            </p>

                                                        </div>

                                                    </div>



                                                    {/* COMPLETE BUTTON */}

                                                    <motion.button
                                                        whileTap={{ scale: 0.92 }}
                                                        onClick={() => handleComplete(habit.id)}
                                                        className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-semibold text-sm transition ${completed
                                                            ? "bg-green-100 text-green-700 hover:bg-green-200"
                                                            : "bg-indigo-600 text-white hover:bg-indigo-700"
                                                            }`}
                                                    >

                                                        <CheckCircle size={18} />

                                                        {completed
                                                            ? "Completed"
                                                            : "Mark Complete"}

                                                    </motion.button>



                                                    {/* EDIT AND DELETE */}

                                                    <div className="flex gap-2">

                                                        <button
                                                            onClick={() => handleEdit(habit)}
                                                            className="p-2 rounded-lg text-blue-600 bg-blue-50 hover:bg-blue-100"
                                                            title="Edit"
                                                        >

                                                            <Pencil size={18} />

                                                        </button>


                                                        <button
                                                            onClick={() => handleDelete(habit)}
                                                            className="p-2 rounded-lg text-red-600 bg-red-50 hover:bg-red-100"
                                                            title="Delete"
                                                        >

                                                            <Trash2 size={18} />

                                                        </button>

                                                    </div>

                                                </div>

                                            </motion.div>

                                        );

                                    })}

                                </AnimatePresence>

                            </div>

                        )}

                        </div>

                    </div>



                    {/* ALL HABITS COMPLETED MESSAGE */}

                    {totalHabits > 0 && completedCount === totalHabits && (

                        <motion.div
                            initial={{
                                opacity: 0,
                                scale: 0.9,
                            }}
                            animate={{
                                opacity: 1,
                                scale: 1,
                            }}
                            className="mt-6 bg-green-100 border border-green-200 p-5 rounded-xl text-center"
                        >

                            <Sparkles
                                className="mx-auto text-green-600 mb-2"
                                size={30}
                            />

                            <h3 className="font-bold text-green-800 text-lg">
                                Amazing! All habits completed!
                            </h3>

                            <p className="text-green-700 text-sm mt-1">
                                You've completed everything for today. Keep it up!
                            </p>

                        </motion.div>

                    )}



                    {/* ACHIEVEMENTS SECTION */}

                    <div id="achievements">

                    <AchievementSection
                        unlocked={unlocked}
                    />
                    </div>

                    {/* WEEKLY PROGRESS */}

                    <div id="weekly-progress">
               
                    <WeeklyProgress
                        habits={userHabits}
                        records={records}
                        userId={username}
                    />
                    </div>

                    {/* HABIT HISTORY */}

                    <div id="history">
                    <HabitHistory
                        habits={userHabits}
                        records={records}
                        userId={username}
                    />
                    </div>


                </main>

            </div>

            <AddHabit
                isOpen={isOpen}
                onClose={() => {
                    setIsOpen(false);
                    setEditData(null);
                }}
                editData={editData}
            />

            <AchievementToast
                achievement={notification}
                onClose={() => setNotification(null)}
            />

        </div>
    );

}

export default Dashboard;
