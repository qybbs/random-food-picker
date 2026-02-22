import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import HistoryModal from '../components/HistoryModal';
import ResultModal from '../components/ResultModal';
import RouletteWheel from '../components/RouletteWheel';
import SavedListsModal, { SavedList } from '../components/SavedListsModal';
import { generateId } from '../utils/helpers';

const HISTORY_STORAGE_KEY = '@TerserahApp_History';
const SAVED_LISTS_STORAGE_KEY = '@TerserahApp_SavedLists';

export default function Index() {
    const [options, setOptions] = useState<string[]>(['Nonton Film', 'Main Game', 'Tidur', 'Makan', 'Jalan-jalan']);
    const [inputText, setInputText] = useState('');
    const [history, setHistory] = useState<string[]>([]);
    const [savedLists, setSavedLists] = useState<SavedList[]>([]);

    // Animation & Selection State
    const [selectedOption, setSelectedOption] = useState<string | null>(null);
    const [modalVisible, setModalVisible] = useState(false);
    const [historyModalVisible, setHistoryModalVisible] = useState(false);
    const [savedListsModalVisible, setSavedListsModalVisible] = useState(false);
    const [isSpinning, setIsSpinning] = useState(false);

    const clearHistory = async () => {
        setHistory([]);
        try {
            await AsyncStorage.removeItem(HISTORY_STORAGE_KEY);
        } catch (e) {
            console.error("Failed to clear history", e);
        }
    };

    // Load History & Saved Lists on Mount
    useEffect(() => {
        const loadDsta = async () => {
            try {
                const storedHistory = await AsyncStorage.getItem(HISTORY_STORAGE_KEY);
                if (storedHistory) {
                    const parsed = JSON.parse(storedHistory);
                    if (Array.isArray(parsed) && parsed.length > 0) {
                        if (typeof parsed[0] === 'string') {
                            setHistory(parsed);
                        } else if (parsed[0] && typeof parsed[0] === 'object' && parsed[0].name) {
                            // Backward compatibility check for FoodItemData objects
                            setHistory(parsed.map((item: any) => item.name));
                        }
                    } else {
                        setHistory([]);
                    }
                }

                const storedLists = await AsyncStorage.getItem(SAVED_LISTS_STORAGE_KEY);
                if (storedLists) {
                    setSavedLists(JSON.parse(storedLists));
                }
            } catch (e) {
                console.error("Failed to load data", e);
            }
        };
        loadDsta();
    }, []);

    const saveHistoryAndSetSelection = async (finalChoice: string) => {
        setSelectedOption(finalChoice);
        try {
            const newHistory = [finalChoice, ...history].slice(0, 50); // Keep last 50
            setHistory(newHistory);
            await AsyncStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(newHistory));
        } catch (e) {
            console.error("Failed to save history", e);
        }
    };

    const addOption = () => {
        if (inputText.trim() === '') return;
        setOptions([...options, inputText.trim()]);
        setInputText('');
    };

    const removeOption = (indexToRemove: number) => {
        setOptions(options.filter((_, index) => index !== indexToRemove));
    };

    const handleSaveList = async (name: string) => {
        try {
            const newList: SavedList = {
                id: generateId(),
                name,
                options: [...options]
            };
            const updatedLists = [newList, ...savedLists];
            setSavedLists(updatedLists);
            await AsyncStorage.setItem(SAVED_LISTS_STORAGE_KEY, JSON.stringify(updatedLists));
        } catch (e) {
            console.error("Failed to save lists", e);
        }
    };

    const handleDeleteList = async (id: string) => {
        try {
            const updatedLists = savedLists.filter(list => list.id !== id);
            setSavedLists(updatedLists);
            await AsyncStorage.setItem(SAVED_LISTS_STORAGE_KEY, JSON.stringify(updatedLists));
        } catch (e) {
            console.error("Failed to delete list", e);
        }
    };

    const loadSavedList = (list: SavedList) => {
        setOptions([...list.options]);
    };

    const pickRandomOption = () => {
        if (options.length === 0 || isSpinning) return;

        setIsSpinning(true);
        setModalVisible(false);
        // Spin animation logic is now handled internally by RouletteWheel
        // onSpinComplete callback will be triggered automatically
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Header section */}
            <View style={styles.header}>
                <View style={styles.titleRow}>
                    <Text style={styles.title}>Terserah.</Text>
                    <View style={styles.headerActions}>
                        <TouchableOpacity onPress={() => setSavedListsModalVisible(true)} style={styles.headerBtn}>
                            <Ionicons name="folder-open-outline" size={28} color="#4A90E2" />
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => setHistoryModalVisible(true)} style={styles.headerBtn}>
                            <Ionicons name="time-outline" size={28} color="#FF6363" />
                        </TouchableOpacity>
                    </View>
                </View>
                <Text style={styles.subtitle}>Karena mikir buat milih itu buang waktu.</Text>
            </View>

            {/* Input Section */}
            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    placeholder="Tambahkan pilihan baru..."
                    value={inputText}
                    onChangeText={setInputText}
                    onSubmitEditing={addOption}
                />
                <TouchableOpacity style={styles.addButton} onPress={addOption}>
                    <Ionicons name="add" size={24} color="white" />
                </TouchableOpacity>
            </View>

            {/* Main Content Area */}
            <View style={styles.mainContent}>
                {options.length > 0 ? (
                    <RouletteWheel
                        options={options}
                        isSpinning={isSpinning}
                        onSpinComplete={(index: number) => {
                            const finalChoice = options[index];
                            saveHistoryAndSetSelection(finalChoice);
                            setTimeout(() => {
                                setIsSpinning(false);
                                setModalVisible(true);
                            }, 500);
                        }}
                        size={320}
                    />
                ) : (
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyEmoji}>🤔</Text>
                        <Text style={styles.emptyText}>Belum ada pilihan.</Text>
                    </View>
                )}

                <Text style={styles.optionCountText}>
                    {options.length} Pilihan
                </Text>

                {/* Options List (Removable) */}
                <ScrollView style={styles.optionsList} horizontal showsHorizontalScrollIndicator={false}>
                    {options.map((option, index) => (
                        <View key={index} style={styles.optionChip}>
                            <Text style={styles.optionChipText}>{option}</Text>
                            <TouchableOpacity onPress={() => removeOption(index)}>
                                <Ionicons name="close-circle" size={20} color="#FF6363" />
                            </TouchableOpacity>
                        </View>
                    ))}
                </ScrollView>
            </View>

            {/* Sticky Bottom Action */}
            <View style={styles.footer}>
                <TouchableOpacity
                    style={[styles.spinButton, (options.length < 2 || isSpinning) && styles.spinButtonDisabled]}
                    onPress={pickRandomOption}
                    disabled={options.length < 2 || isSpinning}
                    activeOpacity={0.9}
                >
                    <Text style={styles.spinButtonText}>
                        {isSpinning ? 'Mengacak Nasib...' : 'Tentukan Nasibku!'}
                    </Text>
                </TouchableOpacity>
            </View>

            <ResultModal
                visible={modalVisible}
                resultName={selectedOption || ''}
                onClose={() => setModalVisible(false)}
            />

            <HistoryModal
                visible={historyModalVisible}
                history={history}
                onClose={() => setHistoryModalVisible(false)}
                onClear={clearHistory}
            />

            <SavedListsModal
                visible={savedListsModalVisible}
                savedLists={savedLists}
                onClose={() => setSavedListsModalVisible(false)}
                onLoadList={loadSavedList}
                onDeleteList={handleDeleteList}
                onSaveCurrent={handleSaveList}
                currentOptionsCount={options.length}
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
    titleRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    headerActions: {
        flexDirection: 'row',
        gap: 12,
    },
    headerBtn: {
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
    inputContainer: {
        flexDirection: 'row',
        paddingHorizontal: 24,
        marginBottom: 16,
        gap: 12,
    },
    input: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderRadius: 16,
        paddingHorizontal: 16,
        paddingVertical: 12,
        fontSize: 16,
        color: '#1F2937',
    },
    addButton: {
        backgroundColor: '#10B981',
        borderRadius: 16,
        width: 48,
        justifyContent: 'center',
        alignItems: 'center',
    },
    mainContent: {
        flex: 1,
        paddingBottom: 100, // Make room for footer
    },
    optionsList: {
        paddingHorizontal: 24,
        marginTop: 16,
        maxHeight: 100,
    },
    optionChip: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 20,
        marginRight: 8,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        gap: 8,
    },
    optionChipText: {
        fontSize: 14,
        color: '#4B5563',
    },
    emptyContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        height: 320,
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
    optionCountText: {
        textAlign: 'center',
        color: '#6B7280',
        fontSize: 14,
        marginTop: 16,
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
    }
});
