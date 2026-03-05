import { useState, useEffect } from 'react';

export const useBMR = () => {
    const calculateBMR = (data) => {
        const { age, gender, height, weight, activity } = data;
        let bmr;
        if (gender === 'male') {
            bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5;
        } else {
            bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161;
        }

        const multipliers = {
            sedentary: 1.2,
            light: 1.375,
            moderate: 1.55,
            active: 1.725,
            veryActive: 1.9
        };

        return Math.round(bmr * (multipliers[activity] || 1.2));
    };

    return { calculateBMR };
};
