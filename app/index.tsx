import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Location from 'expo-location';
import React, { useEffect, useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import HistoryModal from '../components/HistoryModal';
import ResultModal from '../components/ResultModal';
import RouletteWheel from '../components/RouletteWheel';
import { FoodCategory, FoodItemData, getFoodsByCategory } from '../utils/mockData';

const CATEGORIES: FoodCategory[] = ['Semua', 'Berkuah', 'Gorengan', 'Pedas', 'Cepat Saji', 'Jepang', 'Nusantara', 'Terdekat'];
const HISTORY_STORAGE_KEY = '@TerserahApp_History';

export default function Index() {
    const [selectedCategory, setSelectedCategory] = useState<FoodCategory>('Semua');
    const [foodList, setFoodList] = useState<FoodItemData[]>(getFoodsByCategory('Semua'));
    const [history, setHistory] = useState<FoodItemData[]>([]);

    // Animation & Selection State
    const [selectedFood, setSelectedFood] = useState<FoodItemData | null>(null);
    const [modalVisible, setModalVisible] = useState(false);
    const [historyModalVisible, setHistoryModalVisible] = useState(false);
    const [isSpinning, setIsSpinning] = useState(false);
    const [isLoadingLocation, setIsLoadingLocation] = useState(false);

    const clearHistory = async () => {
        setHistory([]);
        try {
            await AsyncStorage.removeItem(HISTORY_STORAGE_KEY);
        } catch (e) {
            console.error("Failed to clear history", e);
        }
    };

    // Load History on Mount
    useEffect(() => {
        const loadHistory = async () => {
            try {
                const storedHistory = await AsyncStorage.getItem(HISTORY_STORAGE_KEY);
                if (storedHistory) {
                    setHistory(JSON.parse(storedHistory));
                }
            } catch (e) {
                console.error("Failed to load history", e);
            }
        };
        loadHistory();
    }, []);

    const saveHistoryAndSetSelection = async (finalChoice: FoodItemData) => {
        setSelectedFood(finalChoice);
        try {
            const newHistory = [finalChoice, ...history].slice(0, 10); // Keep last 10
            setHistory(newHistory);
            await AsyncStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(newHistory));
        } catch (e) {
            console.error("Failed to save history", e);
        }
    };

    // Update food list whenever category changes
    useEffect(() => {
        if (selectedCategory === 'Terdekat') {
            fetchNearbyRestaurants();
        } else {
            setFoodList(getFoodsByCategory(selectedCategory));
        }
    }, [selectedCategory]);

    const fetchNearbyRestaurants = async () => {
        setIsLoadingLocation(true);
        setFoodList([]); // Clear temporarily while loading
        try {
            let { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                alert('Akses lokasi ditolak! Menggunakan data simulasi tanpa kordinat GPS.');
                setFoodList(getFoodsByCategory('Terdekat'));
                setIsLoadingLocation(false);
                return;
            }

            let location = await Location.getCurrentPositionAsync({});
            console.log("Lokasi asli:", location.coords.latitude, location.coords.longitude);

            // TODO: Integrasi dengan API Maps sungguhan
            alert(`Lokasi aktual ditemukan!\nLat: ${location.coords.latitude.toFixed(4)}\nLng: ${location.coords.longitude.toFixed(4)}\n\n(Menampilkan data simulasi sekitar untuk saat ini)`);

            setFoodList(getFoodsByCategory('Terdekat'));
        } catch (error) {
            console.error("Gagal mendapatkan lokasi:", error);
            alert('Gagal mendapatkan lokasi. Menggunakan data simulasi.');
            setFoodList(getFoodsByCategory('Terdekat'));
        } finally {
            setIsLoadingLocation(false);
        }
    };

    const pickRandomFood = () => {
        if (foodList.length === 0 || isSpinning) return;

        setIsSpinning(true);
        setModalVisible(false);
        // Spin animation logic is now handled internally by RouletteWheel
        // onSpinComplete callback will be triggered automatically
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Header section */}
            <View style={styles.header}>
                <Text style={styles.title}>Terserah.</Text>
                <Text style={styles.subtitle}>Karena mikir mau makan apa itu buang waktu.</Text>
            </View>

            {/* Category Selector Strip */}
            <View style={styles.categoryContainerWrapper}>
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.categoryScrollContent}
                >
                    {CATEGORIES.map((category) => (
                        <TouchableOpacity
                            key={category}
                            style={[
                                styles.categoryChip,
                                selectedCategory === category && styles.categoryChipSelected
                            ]}
                            onPress={() => setSelectedCategory(category)}
                            activeOpacity={0.8}
                        >
                            <Text style={[
                                styles.categoryChipText,
                                selectedCategory === category && styles.categoryChipTextSelected
                            ]}>
                                {category}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>

            {/* Main Content Area */}
            <View style={styles.mainContent}>
                <RouletteWheel
                    options={foodList.map(item => item.name)}
                    isSpinning={isSpinning}
                    onSpinComplete={(index: number) => {
                        const finalChoice = foodList[index];
                        saveHistoryAndSetSelection(finalChoice);
                        setTimeout(() => {
                            setIsSpinning(false);
                            setModalVisible(true);
                        }, 500);
                    }}
                    size={320}
                />

                <Text style={styles.optionCountText}>
                    {foodList.length} Pilihan Makanan
                </Text>
            </View>

            {/* Sticky Bottom Action */}
            <View style={styles.footer}>
                <TouchableOpacity
                    style={[styles.spinButton, (foodList.length === 0 || isSpinning || isLoadingLocation) && styles.spinButtonDisabled]}
                    onPress={pickRandomFood}
                    disabled={foodList.length === 0 || isSpinning || isLoadingLocation}
                    activeOpacity={0.9}
                >
                    <Text style={styles.spinButtonText}>
                        {isLoadingLocation ? 'Mencari Lokasi...' : isSpinning ? 'Mengacak Nasib...' : 'Tentukan Nasibku!'}
                    </Text>
                </TouchableOpacity>
            </View>

            <ResultModal
                visible={modalVisible}
                foodName={selectedFood ? selectedFood.name : ''}
                onClose={() => setModalVisible(false)}
            />

            <HistoryModal
                visible={historyModalVisible}
                history={history}
                onClose={() => setHistoryModalVisible(false)}
                onClear={clearHistory}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F9FAFB', // Off-white/light gray
    },
    header: {
        paddingHorizontal: 24,
        paddingTop: 32,
        paddingBottom: 10,
        backgroundColor: '#F9FAFB',
    },
    headerTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    historyButton: {
        padding: 8,
        backgroundColor: '#F3F4F6',
        borderRadius: 20,
    },
    title: {
        fontSize: 36,
        fontWeight: '900',
        color: '#1F2937',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: '#6B7280',
        lineHeight: 24,
    },
    categoryContainerWrapper: {
        paddingVertical: 10,
        backgroundColor: '#F9FAFB',
    },
    categoryScrollContent: {
        paddingHorizontal: 20,
        paddingRight: 40,
        gap: 8,
    },
    categoryChip: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: '#F3F4F6',
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    categoryChipSelected: {
        backgroundColor: '#FF6B6B',
        borderColor: '#FF6B6B',
    },
    categoryChipText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#4B5563',
    },
    categoryChipTextSelected: {
        color: '#FFFFFF',
    },
    listContainer: {
        paddingHorizontal: 20,
        paddingTop: 10,
        paddingBottom: 130, // Make room for the floating button
    },
    emptyContainer: {
        alignItems: 'center',
        marginTop: 60,
    },
    emptyEmoji: {
        fontSize: 48,
        marginBottom: 16,
    },
    emptyText: {
        textAlign: 'center',
        color: '#9CA3AF',
        fontSize: 16,
    },
    spinningOverlay: {
        position: 'absolute',
        top: '40%',
        left: 20,
        right: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        padding: 30,
        borderRadius: 24,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.1,
        shadowRadius: 20,
        elevation: 5,
        zIndex: 10,
    },
    spinningText: {
        fontSize: 32,
        fontWeight: '900',
        color: '#FF6B6B',
        textAlign: 'center',
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 24,
        backgroundColor: 'transparent',
    },
    spinButton: {
        backgroundColor: '#FF6B6B',
        height: 64,
        borderRadius: 32,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#FF6B6B',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.4,
        shadowRadius: 16,
        elevation: 8,
    },
    spinButtonDisabled: {
        backgroundColor: '#E5E7EB',
        shadowOpacity: 0,
        elevation: 0,
    },
    spinButtonText: {
        color: '#FFFFFF',
        fontSize: 20,
        fontWeight: '900',
        letterSpacing: 0.5,
    },
    mainContent: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 20,
        paddingBottom: 150, // Leave room for spin button
    },
    optionCountText: {
        marginTop: 20,
        fontSize: 16,
        fontWeight: '600',
        color: '#6B7280',
    }
});
