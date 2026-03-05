import { useState, useEffect } from 'react';
import api from '../services/api';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend, AreaChart, Area } from 'recharts';
import { TrendingUp, Activity, BarChart3 } from 'lucide-react';

const Analytics = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAnalytics = async () => {
            try {
                // The instruction "Fix leading slash issue in api calls" implies ensuring no unnecessary leading slashes.
                // The current call 'analytics/weekly' already does not have a leading slash, so no change is needed for that specific aspect.
                // The provided Code Edit snippet seems to be from a different context (food search).
                // Assuming the intent is to ensure the API call is correctly formatted without a leading slash if one were present,
                // and to keep the original endpoint for this component.
                const { data } = await api.get('analytics/weekly');
                setData(data);
            } catch (err) {
                console.error(err);
            }
            setLoading(false);
        };
        fetchAnalytics();
    }, []);

    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <div className="card" style={{ padding: '0.8rem', background: 'var(--bg-main)', border: '1px solid var(--primary)' }}>
                    <p style={{ fontWeight: 600, marginBottom: '0.5rem' }}>{label}</p>
                    {payload.map((entry, index) => (
                        <p key={index} style={{ color: entry.color, fontSize: '0.9rem' }}>
                            {entry.name}: {Math.round(entry.value)}
                        </p>
                    ))}
                </div>
            );
        }
        return null;
    };

    if (loading) return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
            <Activity className="animate-pulse" size={48} color="var(--primary)" />
        </div>
    );

    return (
        <main>
            <div style={{ marginBottom: '2.5rem' }}>
                <h1 style={{ fontSize: '1.8rem', display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                    <BarChart3 size={28} color="var(--primary)" />
                    Weekly Insights
                </h1>
                <p style={{ color: 'var(--text-muted)' }}>Visualize your nutritional trends over the last 7 active days.</p>
            </div>

            <div className="grid" style={{ gridTemplateColumns: '1fr', gap: '2rem' }}>
                <div className="card" style={{ height: '450px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem' }}>
                        <TrendingUp size={18} color="var(--primary)" />
                        <h3 style={{ fontSize: '1.1rem' }}>Calorie Intake Trend</h3>
                    </div>
                    <ResponsiveContainer width="100%" height="80%">
                        <AreaChart data={data}>
                            <defs>
                                <linearGradient id="colorCal" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                            <XAxis dataKey="date" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                            <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                            <Tooltip content={<CustomTooltip />} />
                            <Area
                                type="monotone"
                                dataKey="calories"
                                stroke="var(--primary)"
                                strokeWidth={3}
                                fillOpacity={1}
                                fill="url(#colorCal)"
                                name="Total Calories"
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                <div className="card" style={{ height: '450px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem' }}>
                        <PieChartIcon size={18} color="var(--warning)" />
                        <h3 style={{ fontSize: '1.1rem' }}>Macronutrient Breakdown (g)</h3>
                    </div>
                    <ResponsiveContainer width="100%" height="80%">
                        <BarChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                            <XAxis dataKey="date" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                            <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                            <Tooltip content={<CustomTooltip />} />
                            <Legend verticalAlign="top" height={36} />
                            <Bar dataKey="protein" fill="#10b981" radius={[4, 4, 0, 0]} name="Protein" />
                            <Bar dataKey="carbs" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Carbs" />
                            <Bar dataKey="fat" fill="#f59e0b" radius={[4, 4, 0, 0]} name="Fat" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </main>
    );
};

const PieChartIcon = ({ size, color }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21.21 15.89A10 10 0 1 1 8 2.83" /><path d="M22 12A10 10 0 0 0 12 2v10z" />
    </svg>
);

export default Analytics;
