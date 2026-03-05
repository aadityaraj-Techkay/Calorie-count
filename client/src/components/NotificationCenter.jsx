import { useState, useEffect } from 'react';
import { Bell, X } from 'lucide-react';

const NotificationCenter = ({ logs, goal }) => {
    const [notifications, setNotifications] = useState([]);
    const consumed = logs.reduce((acc, l) => acc + l.calories, 0);
    const percentage = (consumed / goal) * 100;

    useEffect(() => {
        const checkNotifications = () => {
            const newNotifs = [];
            const hour = new Date().getHours();

            // Progress Notifications
            if (percentage >= 100) {
                newNotifs.push({ id: 'goal', message: "🎉 Goal reached! You've completed your daily target." });
            } else if (percentage >= 90) {
                newNotifs.push({ id: 'near', message: "🚀 You are close to reaching your calorie target!" });
            } else if (percentage >= 50) {
                newNotifs.push({ id: 'half', message: "🔥 You have completed 50% of your daily calorie goal." });
            }

            // Reminders (Mocked logic for demo)
            if (hour >= 7 && hour <= 9 && logs.filter(l => l.mealType === 'Breakfast').length === 0) {
                newNotifs.push({ id: 'bk', message: "🌅 Good morning! Start your day by logging your breakfast." });
            }
            if (hour >= 12 && hour <= 14 && logs.filter(l => l.mealType === 'Lunch').length === 0) {
                newNotifs.push({ id: 'ln', message: "🥙 You haven't logged your lunch yet. Don't forget!" });
            }

            setNotifications(newNotifs.slice(0, 3));
        };

        checkNotifications();
        const interval = setInterval(checkNotifications, 60000);
        return () => clearInterval(interval);
    }, [logs, goal, percentage]);

    if (notifications.length === 0) return null;

    return (
        <div style={{
            position: 'fixed',
            bottom: '2rem',
            right: '2rem',
            zIndex: 1000,
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            maxWidth: '320px'
        }}>
            {notifications.map(n => (
                <div key={n.id} className="card" style={{
                    padding: '1rem',
                    display: 'flex',
                    gap: '1rem',
                    alignItems: 'flex-start',
                    background: 'var(--bg-card)',
                    borderLeft: '4px solid var(--primary)',
                    animation: 'slideUp 0.3s ease-out'
                }}>
                    <Bell size={18} className="text-primary" style={{ marginTop: '0.2rem' }} />
                    <div style={{ flex: 1, fontSize: '0.9rem' }}>{n.message}</div>
                    <button
                        onClick={() => setNotifications(prev => prev.filter(x => x.id !== n.id))}
                        style={{ background: 'none', padding: 0, boxShadow: 'none', color: 'var(--text-dim)' }}
                    >
                        <X size={14} />
                    </button>
                </div>
            ))}
        </div>
    );
};

export default NotificationCenter;
