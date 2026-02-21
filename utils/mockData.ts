export type FoodCategory = 'Semua' | 'Berkuah' | 'Gorengan' | 'Pedas' | 'Cepat Saji' | 'Jepang' | 'Nusantara' | 'Terdekat';

export type FoodItemData = {
    id: string;
    name: string;
    category: string[]; // Bisa lebih dari satu kategori
};

export const MOCK_FOOD_DATABASE: FoodItemData[] = [
    { id: '1', name: 'Nasi Goreng Spesial', category: ['Nusantara', 'Gorengan'] },
    { id: '2', name: 'Mie Ayam Bakso', category: ['Nusantara', 'Berkuah'] },
    { id: '3', name: 'Sate Madura', category: ['Nusantara'] },
    { id: '4', name: 'Ramen Pedas', category: ['Jepang', 'Berkuah', 'Pedas'] },
    { id: '5', name: 'Burger & Kentang', category: ['Cepat Saji', 'Gorengan'] },
    { id: '6', name: 'Gado-gado', category: ['Nusantara'] },
    { id: '7', name: 'Sushi Roll', category: ['Jepang'] },
    { id: '8', name: 'Ayam Geprek', category: ['Nusantara', 'Pedas', 'Gorengan'] },
    { id: '9', name: 'Soto Betawi', category: ['Nusantara', 'Berkuah'] },
    { id: '10', name: 'Seblak Jeletot', category: ['Pedas', 'Berkuah'] },
    { id: '11', name: 'Pizza Pepperoni', category: ['Cepat Saji'] },
    { id: '12', name: 'Takoyaki', category: ['Jepang'] },
];

export const MOCK_NEARBY_RESTAURANTS: FoodItemData[] = [
    { id: 'n1', name: 'Pecel Lele Lela (100m)', category: ['Terdekat'] },
    { id: 'n2', name: 'McD Sudirman (400m)', category: ['Terdekat'] },
    { id: 'n3', name: 'Warteg Bahari (150m)', category: ['Terdekat'] },
    { id: 'n4', name: 'Sate Khas Senayan (600m)', category: ['Terdekat'] },
    { id: 'n5', name: 'Kopi Kenangan (50m)', category: ['Terdekat'] },
];

export const getFoodsByCategory = (category: FoodCategory): FoodItemData[] => {
    if (category === 'Semua') {
        return MOCK_FOOD_DATABASE;
    }
    if (category === 'Terdekat') {
        return MOCK_NEARBY_RESTAURANTS;
    }
    return MOCK_FOOD_DATABASE.filter((food) => food.category.includes(category));
};
