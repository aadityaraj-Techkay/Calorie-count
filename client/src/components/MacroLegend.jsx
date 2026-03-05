const MacroLegend = ({ protein, carbs, fat }) => {
    const total = protein + carbs + fat || 1;
    const pPct = (protein / total) * 100;
    const cPct = (carbs / total) * 100;
    const fPct = (fat / total) * 100;

    const items = [
        { label: 'Protein', value: Math.round(protein), pct: pPct, color: '#10b981' },
        { label: 'Carbs', value: Math.round(carbs), pct: cPct, color: '#3b82f6' },
        { label: 'Fat', value: Math.round(fat), pct: fPct, color: '#f59e0b' },
    ];

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
            {items.map(item => (
                <div key={item.label}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem', fontSize: '0.9rem' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <div style={{ width: '12px', height: '12px', borderRadius: '2px', background: item.color }} />
                            {item.label}
                        </span>
                        <span>{item.value}g ({Math.round(item.pct)}%)</span>
                    </div>
                    <div style={{ height: '6px', background: 'var(--border)', borderRadius: '3px', overflow: 'hidden' }}>
                        <div style={{ height: '100%', background: item.color, width: `${item.pct}%` }} />
                    </div>
                </div>
            ))}
        </div>
    );
};

export default MacroLegend;
