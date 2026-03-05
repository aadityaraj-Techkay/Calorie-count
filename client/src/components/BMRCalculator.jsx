import { useState } from 'react';
import { useBMR } from '../hooks/useBMR';

const BMRCalculator = ({ onGoalSet }) => {
    const [data, setData] = useState({
        age: 25,
        gender: 'male',
        height: 175,
        weight: 70,
        activity: 'sedentary'
    });
    const { calculateBMR } = useBMR();

    const handleCalculate = (e) => {
        e.preventDefault();
        const bmr = calculateBMR(data);
        onGoalSet(bmr);
    };

    return (
        <div className="card">
            <h3>Goal Calculator (BMR)</h3>
            <form onSubmit={handleCalculate} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginTop: '1rem' }}>
                <label>Age</label>
                <input type="number" value={data.age} onChange={(e) => setData({ ...data, age: e.target.value })} />

                <label>Gender</label>
                <select value={data.gender} onChange={(e) => setData({ ...data, gender: e.target.value })}>
                    <option value="male">Male (+5)</option>
                    <option value="female">Female (-161)</option>
                </select>

                <label>Height (cm)</label>
                <input type="number" value={data.height} onChange={(e) => setData({ ...data, height: e.target.value })} />

                <label>Weight (kg)</label>
                <input type="number" value={data.weight} onChange={(e) => setData({ ...data, weight: e.target.value })} />

                <label>Activity</label>
                <select value={data.activity} onChange={(e) => setData({ ...data, activity: e.target.value })}>
                    <option value="sedentary">Sedentary (1.2x)</option>
                    <option value="light">Light (1.375x)</option>
                    <option value="moderate">Moderate (1.55x)</option>
                    <option value="active">Active (1.725x)</option>
                    <option value="veryActive">Very Active (1.9x)</option>
                </select>

                <button type="submit" style={{ gridColumn: 'span 2', marginTop: '0.5rem' }}>Update Goal</button>
            </form>
        </div>
    );
};

export default BMRCalculator;
