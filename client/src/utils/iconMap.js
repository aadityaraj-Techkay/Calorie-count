import {
    Egg,
    Apple,
    Beef,
    Coffee,
    Milk,
    GlassWater,
    Pizza,
    Sandwich,
    Wheat,
    Fish,
    Drumstick,
    Salad,
    Croissant,
    Cookie,
    IceCream,
    Utensils
} from 'lucide-react';

const iconMap = [
    { keywords: ['egg', 'omelette'], icon: Egg },
    { keywords: ['apple', 'fruit', 'banana', 'orange', 'grape', 'strawberry', 'berry'], icon: Apple },
    { keywords: ['beef', 'steak', 'meat', 'lamb', 'pork'], icon: Beef },
    { keywords: ['chicken', 'drumstick', 'poultry', 'turkey'], icon: Drumstick },
    { keywords: ['fish', 'salmon', 'tuna', 'seafood', 'shrimp'], icon: Fish },
    { keywords: ['coffee', 'tea', 'latte', 'espresso'], icon: Coffee },
    { keywords: ['milk', 'dairy', 'yogurt', 'cheese'], icon: Milk },
    { keywords: ['water', 'juice', 'soda', 'drink', 'beverage'], icon: GlassWater },
    { keywords: ['pizza', 'italian'], icon: Pizza },
    { keywords: ['sandwich', 'burger', 'hotdog'], icon: Sandwich },
    { keywords: ['rice', 'wheat', 'grain', 'pasta', 'noodle', 'cereal'], icon: Wheat },
    { keywords: ['bread', 'toast', 'bagel', 'croissant'], icon: Croissant },
    { keywords: ['salad', 'vegetable', 'veg', 'broccoli', 'spinach', 'carrot'], icon: Salad },
    { keywords: ['cookie', 'biscuit', 'cake', 'dessert'], icon: Cookie },
    { keywords: ['ice cream', 'gelato', 'frozen'], icon: IceCream },
];

export const getFoodIcon = (name) => {
    const lowerName = name.toLowerCase();
    const match = iconMap.find(item =>
        item.keywords.some(keyword => lowerName.includes(keyword))
    );
    return match ? match.icon : Utensils;
};
