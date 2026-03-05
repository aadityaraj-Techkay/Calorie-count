import { Lightbulb } from 'lucide-react';

const MealSuggestions = ({ remaining }) => {
    const suggestions = [
        { name: 'Chicken with Rice', cal: 500, type: 'Meal' },
        { name: 'Paneer Salad', cal: 350, type: 'Light' },
        { name: 'Banana Smoothie', cal: 250, type: 'Snack' },
        { name: 'Oatmeal with Nuts', cal: 400, type: 'Meal' },
        { name: 'Greek Yogurt & Berries', cal: 200, type: 'Snack' },
    ];

    const affordable = suggestions.filter(s => s.cal <= remaining);

    if (remaining <= 0) return null;

    return (
        <div className="card" style={{ marginTop: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.2rem' }}>
                <Lightbulb size={20} className="text-warning" />
                <h3 style={{ fontSize: '1.1rem' }}>Smart Suggestions</h3>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                You have <strong>{Math.round(remaining)}</strong> calories left. Try these:
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem' }}>
                {affordable.length > 0 ? affordable.map(s => (
                    <div key={s.name} className="flex-between" style={{
                        padding: '0.75rem',
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid var(--border)',
                        borderRadius: 'var(--radius-md)'
                    }}>
                        <div>
                            <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>{s.name}</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>{s.type}</div>
                        </div>
                        <div style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '0.85rem' }}>{s.cal}</div>
                    </div>
                )) : (
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-dim)', textAlign: 'center', gridColumn: 'span 2' }}>
                        Consider a very light snack or water.
                    </div>
                )}
            </div>
        </div>
    );
};

export default MealSuggestions;
