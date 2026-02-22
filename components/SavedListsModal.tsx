import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Alert, FlatList, Modal, SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export type SavedList = {
    id: string;
    name: string;
    options: string[];
};

type SavedListsModalProps = {
    visible: boolean;
    savedLists: SavedList[];
    onClose: () => void;
    onLoadList: (list: SavedList) => void;
    onDeleteList: (id: string) => void;
    onSaveCurrent: (name: string) => void;
    currentOptionsCount: number;
};

export default function SavedListsModal({
    visible,
    savedLists,
    onClose,
    onLoadList,
    onDeleteList,
    onSaveCurrent,
    currentOptionsCount
}: SavedListsModalProps) {
    const [newListName, setNewListName] = useState('');
    const [isSaving, setIsSaving] = useState(false);

    const handleSave = () => {
        if (newListName.trim() === '') {
            Alert.alert('Nama Kosong', 'Silakan masukkan nama untuk daftar ini.');
            return;
        }
        if (currentOptionsCount < 2) {
            Alert.alert('Opsi Kurang', 'Tambahkan minimal 2 opsi sebelum menyimpan daftar.');
            return;
        }

        onSaveCurrent(newListName.trim());
        setNewListName('');
        setIsSaving(false);
    };

    return (
        <Modal
            transparent={true}
            animationType="slide"
            visible={visible}
            onRequestClose={onClose}
        >
            <SafeAreaView style={styles.overlay}>
                <View style={styles.modalContainer}>
                    <View style={styles.header}>
                        <Text style={styles.title}>Daftar Tersimpan</Text>
                        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                            <Ionicons name="close-circle" size={28} color="#9CA3AF" />
                        </TouchableOpacity>
                    </View>

                    {/* Section to save current list */}
                    <View style={styles.saveSection}>
                        {isSaving ? (
                            <View style={styles.saveInputRow}>
                                <TextInput
                                    style={styles.input}
                                    placeholder="Nama Daftar Baru..."
                                    value={newListName}
                                    onChangeText={setNewListName}
                                    autoFocus
                                />
                                <TouchableOpacity style={styles.saveConfirmBtn} onPress={handleSave}>
                                    <Ionicons name="checkmark" size={20} color="white" />
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.cancelBtn} onPress={() => setIsSaving(false)}>
                                    <Ionicons name="close" size={20} color="#6B7280" />
                                </TouchableOpacity>
                            </View>
                        ) : (
                            <TouchableOpacity
                                style={[styles.saveTriggerBtn, currentOptionsCount < 2 && styles.saveTriggerDisabled]}
                                onPress={() => setIsSaving(true)}
                                disabled={currentOptionsCount < 2}
                            >
                                <Ionicons name="save-outline" size={20} color={currentOptionsCount < 2 ? "#9CA3AF" : "white"} />
                                <Text style={[styles.saveTriggerText, currentOptionsCount < 2 && styles.saveTriggerTextDisabled]}>
                                    Simpan Opsi Saat Ini ({currentOptionsCount})
                                </Text>
                            </TouchableOpacity>
                        )}
                    </View>

                    <View style={styles.divider} />

                    {/* List of saved collections */}
                    {savedLists.length === 0 ? (
                        <View style={styles.emptyContainer}>
                            <Ionicons name="folder-open-outline" size={48} color="#D1D5DB" />
                            <Text style={styles.emptyText}>Belum ada daftar yang tersimpan.</Text>
                        </View>
                    ) : (
                        <FlatList
                            data={savedLists}
                            keyExtractor={(item) => item.id}
                            showsVerticalScrollIndicator={false}
                            renderItem={({ item }) => (
                                <View style={styles.listItem}>
                                    <View style={styles.listInfo}>
                                        <Text style={styles.listName}>{item.name}</Text>
                                        <Text style={styles.itemCount}>{item.options.length} item</Text>
                                    </View>

                                    <View style={styles.listActions}>
                                        <TouchableOpacity
                                            style={styles.actionBtnLoad}
                                            onPress={() => {
                                                onLoadList(item);
                                                onClose();
                                            }}
                                        >
                                            <Ionicons name="download-outline" size={20} color="white" />
                                            <Text style={styles.btnTextLoad}>Muat</Text>
                                        </TouchableOpacity>

                                        <TouchableOpacity
                                            style={styles.actionBtnDelete}
                                            onPress={() => onDeleteList(item.id)}
                                        >
                                            <Ionicons name="trash-outline" size={20} color="#EF4444" />
                                        </TouchableOpacity>
                                    </View>
                                </View>
                            )}
                            contentContainerStyle={styles.listContainer}
                        />
                    )}
                </View>
            </SafeAreaView>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.4)',
        justifyContent: 'flex-end',
    },
    modalContainer: {
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        paddingHorizontal: 20,
        paddingTop: 24,
        paddingBottom: 40,
        height: '80%',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -10 },
        shadowOpacity: 0.1,
        shadowRadius: 15,
        elevation: 10,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    title: {
        fontSize: 24,
        fontWeight: '900',
        color: '#1F2937',
    },
    closeButton: {
        padding: 4,
    },
    saveSection: {
        marginBottom: 16,
    },
    saveTriggerBtn: {
        flexDirection: 'row',
        backgroundColor: '#10B981',
        paddingVertical: 14,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
    },
    saveTriggerDisabled: {
        backgroundColor: '#F3F4F6',
    },
    saveTriggerText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 16,
    },
    saveTriggerTextDisabled: {
        color: '#9CA3AF',
    },
    saveInputRow: {
        flexDirection: 'row',
        gap: 8,
        alignItems: 'center',
    },
    input: {
        flex: 1,
        backgroundColor: '#F9FAFB',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 12,
        fontSize: 16,
    },
    saveConfirmBtn: {
        backgroundColor: '#10B981',
        padding: 12,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    cancelBtn: {
        backgroundColor: '#F3F4F6',
        padding: 12,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    divider: {
        height: 1,
        backgroundColor: '#E5E7EB',
        marginBottom: 16,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 40,
    },
    emptyText: {
        marginTop: 16,
        color: '#9CA3AF',
        fontSize: 16,
    },
    listContainer: {
        paddingBottom: 20,
    },
    listItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#F9FAFB',
        padding: 16,
        borderRadius: 16,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: '#F3F4F6',
    },
    listInfo: {
        flex: 1,
    },
    listName: {
        fontSize: 16,
        fontWeight: '700',
        color: '#1F2937',
        marginBottom: 4,
    },
    itemCount: {
        fontSize: 12,
        color: '#6B7280',
    },
    listActions: {
        flexDirection: 'row',
        gap: 8,
    },
    actionBtnLoad: {
        flexDirection: 'row',
        backgroundColor: '#4A90E2',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8,
        alignItems: 'center',
        gap: 4,
    },
    btnTextLoad: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 14,
    },
    actionBtnDelete: {
        backgroundColor: '#FEF2F2',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
    }
});
