import { useState, useEffect } from 'react';
import api from '../services/api';
import FoodSearch from '../components/FoodSearch';
import FoodLogTable from '../components/FoodLogTable';
import BMRCalculator from '../components/BMRCalculator';
import ProgressCircle from '../components/ProgressCircle';
import MacroLegend from '../components/MacroLegend';
import { useAuth } from '../context/AuthContext';
import WaterTracker from '../components/WaterTracker';
import WeightTracker from '../components/WeightTracker';
import NotificationCenter from '../components/NotificationCenter';
import MealSuggestions from '../components/MealSuggestions';
import { LayoutDashboard, Utensils, PieChart as PieChartIcon, Target } from 'lucide-react';

const Dashboard = () => {
    const { user } = useAuth();
    const [logs, setLogs] = useState([]);
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [goal, setGoal] = useState(parseInt(localStorage.getItem('calorieGoal')) || 2000);

    const fetchLogs = async () => {
        try {
            const { data } = await api.get(`/food/logs?date=${date}`);
            setLogs(data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchLogs();
    }, [date]);

    const totals = logs.reduce((acc, log) => ({
        calories: acc.calories + log.calories,
        protein: acc.protein + log.protein,
        carbs: acc.carbs + log.carbs,
        fat: acc.fat + log.fat,
    }), { calories: 0, protein: 0, carbs: 0, fat: 0 });

    const remaining = goal - totals.calories;

    return (
        <main className="container">
            <div className="flex-between mb-1">
                <h1 style={{ fontSize: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <LayoutDashboard size={32} className="text-primary" />
                    Dashboard
                </h1>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                    {user?.streak > 0 && (
                        <div className="card flex-center gap-1" style={{ padding: '0.5rem 1rem', border: '1px solid var(--warning)' }}>
                            <span style={{ fontSize: '1.2rem' }}>🔥</span>
                            <span style={{ fontWeight: 700, color: 'var(--warning)' }}>{user.streak} Day Streak</span>
                        </div>
                    )}
                    <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        style={{ width: 'auto' }}
                    />
                </div>
            </div>

            <div className="stat-grid">
                <div className="card">
                    <div className="flex-between mb-1">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)' }}>
                            <Target size={18} />
                            <span>Daily Progress</span>
                        </div>
                        <span style={{ fontSize: '0.85rem', color: 'var(--text-dim)' }}>Goal: {goal} kcal</span>
                    </div>

                    <div className="flex-between" style={{ marginBottom: '1rem' }}>
                        <div>
                            <div style={{ fontSize: '2rem', fontWeight: 800 }}>{Math.round(totals.calories)}</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Consumed</div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <div style={{ fontSize: '2rem', fontWeight: 800, color: remaining < 0 ? 'var(--danger)' : 'var(--primary)' }}>
                                {Math.round(remaining)}
                            </div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Remaining</div>
                        </div>
                    </div>

                    <div className="progress-container">
                        <div
                            className="progress-fill"
                            style={{
                                width: `${Math.min((totals.calories / goal) * 100, 100)}%`,
                                background: remaining < 0 ? 'var(--danger)' : 'linear-gradient(90deg, var(--primary), var(--secondary))'
                            }}
                        ></div>
                    </div>
                </div>

                <div className="card">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', color: 'var(--text-muted)' }}>
                        <PieChartIcon size={18} />
                        <span>Macros</span>
                    </div>
                    <MacroLegend protein={totals.protein} carbs={totals.carbs} fat={totals.fat} />
                </div>

                <BMRCalculator onGoalSet={(newGoal) => {
                    setGoal(newGoal);
                    localStorage.setItem('calorieGoal', newGoal);
                }} />
            </div>

            <MealSuggestions remaining={remaining} />

            <div className="dashboard-grid">
                <div className="card" style={{ gridColumn: 'span 8' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', color: 'var(--text-muted)' }}>
                        <Utensils size={18} />
                        <span>Log Meal</span>
                    </div>
                    <FoodSearch onFoodLogged={fetchLogs} selectedDate={date} />
                </div>

                <div style={{ gridColumn: 'span 4', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <WaterTracker date={date} />
                    <WeightTracker date={date} />
                </div>

                <div style={{ gridColumn: 'span 12' }}>
                    <FoodLogTable logs={logs} onDeleted={fetchLogs} />
                </div>
            </div>

            <NotificationCenter logs={logs} goal={goal} />
        </main>
    );
};

export default Dashboard;
