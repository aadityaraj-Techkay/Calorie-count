import { useState, useEffect } from 'react';
import { Scale, TrendingDown } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import api from '../services/api';

const WeightTracker = ({ date }) => {
    const [weight, setWeight] = useState('');
    const [history, setHistory] = useState([]);

    const fetchHistory = async () => {
        try {
            const { data } = await api.get('/weight/history');
            setHistory(data.map(d => ({ ...d, date: d.date.split('-').slice(1).join('/') })));
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchHistory();
    }, []);

    const handleLog = async (e) => {
        e.preventDefault();
        try {
            await api.post('/weight/log', { weight: parseFloat(weight), date });
            setWeight('');
            fetchHistory();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="card">
            <div className="flex-between mb-1">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)' }}>
                    <Scale size={18} className="text-secondary" />
                    <span>Weight Tracker</span>
                </div>
            </div>

            <form onSubmit={handleLog} style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
                <input
                    type="number"
                    step="0.1"
                    placeholder="kg"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    style={{ padding: '0.5rem' }}
                />
                <button type="submit" style={{ padding: '0.5rem 1rem' }}>Log</button>
            </form>

            <div style={{ height: '120px', width: '100%' }}>
                {history.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={history}>
                            <XAxis dataKey="date" hide />
                            <YAxis hide domain={['dataMin - 2', 'dataMax + 2']} />
                            <Tooltip
                                contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '8px' }}
                                itemStyle={{ color: 'var(--primary)' }}
                            />
                            <Line type="monotone" dataKey="weight" stroke="var(--secondary)" strokeWidth={2} dot={false} />
                        </LineChart>
                    </ResponsiveContainer>
                ) : (
                    <div className="flex-center" style={{ height: '100%', color: 'var(--text-dim)', fontSize: '0.8rem' }}>
                        No history yet
                    </div>
                )}
            </div>
        </div>
    );
};

export default WeightTracker;
