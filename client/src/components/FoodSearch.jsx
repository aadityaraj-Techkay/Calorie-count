import { useState } from 'react';
import api from '../services/api';
import { Search, Plus, X, Check } from 'lucide-react';
import { getFoodIcon } from '../utils/iconMap';

const FoodSearch = ({ onFoodLogged, selectedDate }) => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selectedFood, setSelectedFood] = useState(null);
    const [grams, setGrams] = useState(100);
    const [mealType, setMealType] = useState('Breakfast');

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!query) return;
        setLoading(true);
        try {
            const { data } = await api.get(`/food/search?q=${query}`);
            setResults(data);
            setSelectedFood(null);
        } catch (err) {
            console.error(err);
        }
        setLoading(false);
    };

    const handleLog = async () => {
        try {
            await api.post('/food/log', {
                fdcId: selectedFood.fdcId,
                grams,
                date: selectedDate,
                mealType
            });
            onFoodLogged();
            setSelectedFood(null);
            setQuery('');
            setResults([]);
        } catch (err) {
            alert('Error logging food');
        }
    };

    const renderIcon = (name, size = 18) => {
        const Icon = getFoodIcon(name);
        return <Icon size={size} color="var(--primary)" />;
    };

    const meals = ['Breakfast', 'Lunch', 'Dinner', 'Snacks'];

    return (
        <div style={{ animation: 'fadeIn 0.3s ease-out' }}>
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
                {meals.map(m => (
                    <button
                        key={m}
                        onClick={() => setMealType(m)}
                        style={{
                            padding: '0.4rem 1rem',
                            fontSize: '0.85rem',
                            background: mealType === m ? 'var(--primary)' : 'var(--border)',
                            color: mealType === m ? 'white' : 'var(--text-muted)',
                            whiteSpace: 'nowrap'
                        }}
                    >
                        {m}
                    </button>
                ))}
            </div>
            <form onSubmit={handleSearch} style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
                <div style={{ position: 'relative', flex: 1 }}>
                    <Search
                        size={18}
                        style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}
                    />
                    <input
                        type="text"
                        placeholder="Search 1.1M+ foods..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        style={{ width: '100%', paddingLeft: '2.5rem' }}
                    />
                </div>
                <button type="submit" disabled={loading}>
                    {loading ? '...' : 'Search'}
                </button>
            </form>

            <div style={{ position: 'relative' }}>
                {!selectedFood && results.length > 0 && (
                    <div className="table-wrapper" style={{ maxHeight: '300px', border: '1px solid var(--border)' }}>
                        <table style={{ margin: 0 }}>
                            <tbody>
                                {results.map(food => (
                                    <tr
                                        key={food.fdcId}
                                        onClick={() => setSelectedFood(food)}
                                        style={{ cursor: 'pointer' }}
                                        className="search-row"
                                    >
                                        <td style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                            <div style={{ background: 'var(--primary-glow)', padding: '0.5rem', borderRadius: '50%', display: 'flex' }}>
                                                {renderIcon(food.description, 14)}
                                            </div>
                                            <div>
                                                <div style={{ fontWeight: 500 }}>{food.description}</div>
                                                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{food.brandOwner || 'Generic Food'}</div>
                                            </div>
                                        </td>
                                        <td style={{ textAlign: 'right' }}>
                                            <Plus size={18} color="var(--primary)" />
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {selectedFood && (
                    <div className="card" style={{ background: 'rgba(99, 102, 241, 0.05)', borderStyle: 'dashed' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                <div style={{ background: 'var(--primary-glow)', padding: '0.8rem', borderRadius: '1rem' }}>
                                    {renderIcon(selectedFood.description, 24)}
                                </div>
                                <div>
                                    <h4 style={{ color: 'var(--primary)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Ready to Log</h4>
                                    <p style={{ fontSize: '1.1rem', fontWeight: 600 }}>{selectedFood.description}</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setSelectedFood(null)}
                                style={{ background: 'transparent', padding: '0.25rem', color: 'var(--text-muted)' }}
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                            <div style={{ flex: 1 }}>
                                <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.4rem' }}>
                                    Amount (Grams)
                                </label>
                                <input
                                    type="number"
                                    min="1"
                                    value={grams}
                                    onChange={(e) => setGrams(e.target.value)}
                                    style={{ width: '100%' }}
                                />
                            </div>
                            <button onClick={handleLog} style={{ marginTop: '1.4rem', flex: 1 }}>
                                <Check size={18} /> Confirm
                            </button>
                        </div>
                    </div>
                )}
            </div>

            <style>{`
                .search-row:hover { background: rgba(255,255,255,0.03); }
            `}</style>
        </div>
    );
};

export default FoodSearch;
