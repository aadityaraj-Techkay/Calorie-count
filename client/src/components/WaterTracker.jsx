import { useState, useEffect } from 'react';
import { Droplets, Plus } from 'lucide-react';
import api from '../services/api';

const WaterTracker = ({ date }) => {
    const [amount, setAmount] = useState(0);
    const goal = 3000; // 3 Liters

    const fetchWater = async () => {
        try {
            const { data } = await api.get(`/water/daily?date=${date}`);
            setAmount(data.amount || 0);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchWater();
    }, [date]);

    const addWater = async (ml) => {
        try {
            await api.post('/water/log', { amount: ml, date });
            setAmount(prev => prev + ml);
        } catch (err) {
            console.error(err);
        }
    };

    const percentage = Math.min((amount / goal) * 100, 100);

    return (
        <div className="card">
            <div className="flex-between mb-1">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)' }}>
                    <Droplets size={18} className="text-primary" />
                    <span>Water Intake</span>
                </div>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-dim)' }}>Goal: 3L</span>
            </div>

            <div className="flex-center" style={{ margin: '1rem 0', flexDirection: 'column' }}>
                <div style={{ fontSize: '1.8rem', fontWeight: 800 }}>{(amount / 1000).toFixed(1)}L</div>
                <div className="progress-container" style={{ height: '6px' }}>
                    <div className="progress-fill" style={{ width: `${percentage}%`, background: 'var(--info)' }}></div>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                <button className="secondary" style={{ padding: '0.5rem', fontSize: '0.85rem' }} onClick={() => addWater(250)}>
                    <Plus size={14} /> 250ml
                </button>
                <button className="secondary" style={{ padding: '0.5rem', fontSize: '0.85rem' }} onClick={() => addWater(500)}>
                    <Plus size={14} /> 500ml
                </button>
            </div>
        </div>
    );
};

export default WaterTracker;
