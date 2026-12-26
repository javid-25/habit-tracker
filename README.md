# HabitFlow – Habit Tracker with Streaks

A responsive habit tracking application built with React.js that helps users create daily habits, track their progress, maintain streaks, and unlock achievements.

**Live Demo:** https://habit-tracker-vercel-rouge.vercel.app/

**GitHub Repository:** https://github.com/javid-25/habit-tracker

## Features

### 1. User Authentication
- User registration and login.
- Logout functionality.
- User-specific habit management.
- Separate habit data for each account.

### 2. Habit Management
- Create new habits.
- Edit existing habits.
- Delete habits with confirmation.
- Choose different colors for habits.

### 3. Daily Habit Tracking
- Mark habits as completed.
- Unmark completed habits.
- Track daily completion progress.
- Store habit records using LocalStorage.

### 4. Streak Tracking
- Calculate current streaks.
- Track longest streaks.
- Identify consecutive daily completions.

### 5. Achievement System
Unlock achievements based on your progress:

- First Habit Created!
- 7-Day Streak!
- 50 Total Completions!

### 6. Dashboard & Progress
- Total habits overview.
- Completed and pending habit statistics.
- Daily completion percentage.
- Weekly progress visualization.
- Habit completion history.

### 7. Responsive Design
- Mobile-friendly interface.
- Desktop dashboard layout.
- Responsive navigation.
- Smooth animations and transitions.

## Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript | Application logic |
| Redux Toolkit | State management |
| React Router DOM | Client-side routing |
| Tailwind CSS | Styling and responsive design |
| Framer Motion | Animations |
| Lucide React | Icons |
| LocalStorage | Client-side data persistence |
| Vite | Development and build tool |
| Git & GitHub | Version control |
| Vercel | Deployment |

## Project Structure

```text
habit-tracker/
├── public/
├── src/
│   ├── app/
│   │   └── store.js
│   ├── components/
│   ├── features/
│   │   ├── auth/
│   │   ├── habits/
│   │   ├── tracking/
│   │   └── achievements/
│   ├── pages/
│   ├── utils/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
├── vercel.json
└── README.md
```

## Installation & Setup

Follow these steps to run the project locally.

### 1. Clone the repository

```bash
git clone https://github.com/javid-25/habit-tracker.git
```

### 2. Navigate to the project directory

```bash
cd habit-tracker
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Build for production

```bash
npm run build
```

## Data Storage

This project uses browser LocalStorage to persist:

- User accounts.
- Habits.
- Daily completion records.
- Achievement progress.

Each browser maintains its own application data. No backend or external database is currently used.

**Note:** Authentication is implemented as a frontend demonstration. Passwords are stored in LocalStorage and are not securely protected. This implementation is not intended for production authentication.

## Deployment

The application is deployed using Vercel.

**Live Application:** https://habit-tracker-vercel-rouge.vercel.app/

## Future Improvements

- Backend authentication and secure password handling.
- Cloud database integration.
- Cross-device data synchronization.
- Advanced habit analytics.
- Email and push notifications.

## Author

**Javid Akthar**

GitHub: https://github.com/javid-25

---

*Built with React.js to practice frontend development, state management, and application deployment.*
