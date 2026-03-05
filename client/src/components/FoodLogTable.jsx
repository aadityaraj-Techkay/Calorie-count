import { Trash2, Calendar, Clock } from 'lucide-react';
import api from '../services/api';
import { getFoodIcon } from '../utils/iconMap';

const FoodLogTable = ({ logs, onDeleted }) => {
    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this entry?')) {
            try {
                await api.delete(`/food/logs/${id}`);
                onDeleted();
            } catch (err) {
                alert('Error deleting log');
            }
        }
    };

    const renderIcon = (name) => {
        const Icon = getFoodIcon(name);
        return <Icon size={14} color="var(--primary)" />;
    };

    if (logs.length === 0) return (
        <div className="card" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
            <Calendar size={48} style={{ opacity: 0.2, marginBottom: '1rem' }} />
            <p>No food logged for this day yet.</p>
        </div>
    );

    const mealTypes = ['Breakfast', 'Lunch', 'Dinner', 'Snacks'];

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {mealTypes.map(meal => {
                const mealLogs = logs.filter(l => l.mealType === meal);
                const mealTotal = mealLogs.reduce((acc, l) => acc + l.calories, 0);

                if (mealLogs.length === 0) return null;

                return (
                    <div key={meal} className="card" style={{ padding: 0, overflow: 'hidden' }}>
                        <div style={{
                            padding: '1rem 1.5rem',
                            background: 'rgba(255,255,255,0.03)',
                            borderBottom: '1px solid var(--border)',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center'
                        }}>
                            <h3 style={{ fontSize: '1.1rem', color: 'var(--primary)' }}>{meal}</h3>
                            <span style={{ fontWeight: 600 }}>{Math.round(mealTotal)} kcal</span>
                        </div>
                        <div className="table-wrapper">
                            <table>
                                <tbody>
                                    {mealLogs.map(log => (
                                        <tr key={log._id}>
                                            <td style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                                <div style={{ background: 'var(--primary-glow)', padding: '0.4rem', borderRadius: '50%', display: 'flex' }}>
                                                    {renderIcon(log.foodName)}
                                                </div>
                                                <div>
                                                    <div style={{ fontWeight: 500 }}>{log.foodName}</div>
                                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                                                        <Clock size={12} />
                                                        {new Date(log.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                    </div>
                                                </div>
                                            </td>
                                            <td>
                                                <span style={{ background: 'var(--border)', padding: '0.2rem 0.6rem', borderRadius: '1rem', fontSize: '0.85rem' }}>
                                                    {log.grams}g
                                                </span>
                                            </td>
                                            <td style={{ fontWeight: 600, color: 'var(--primary)' }}>
                                                {Math.round(log.calories)} <span style={{ fontSize: '0.8rem', fontWeight: 400, color: 'var(--text-muted)' }}>kcal</span>
                                            </td>
                                            <td>
                                                <div style={{ display: 'flex', gap: '0.5rem', fontSize: '0.85rem' }}>
                                                    <span style={{ color: '#10b981' }}>{Math.round(log.protein)}g P</span>
                                                    <span style={{ color: '#3b82f6' }}>{Math.round(log.carbs)}g C</span>
                                                    <span style={{ color: '#f59e0b' }}>{Math.round(log.fat)}g F</span>
                                                </div>
                                            </td>
                                            <td style={{ textAlign: 'right' }}>
                                                <button
                                                    onClick={() => handleDelete(log._id)}
                                                    style={{
                                                        background: 'rgba(244, 63, 94, 0.1)',
                                                        color: 'var(--danger)',
                                                        padding: '0.5rem',
                                                        borderRadius: '50%'
                                                    }}
                                                    title="Remove Log"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default FoodLogTable;
