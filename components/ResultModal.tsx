import React from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type ResultModalProps = {
    visible: boolean;
    resultName: string;
    onClose: () => void;
};

export default function ResultModal({ visible, resultName, onClose }: ResultModalProps) {
    return (
        <Modal
            transparent={true}
            animationType="fade"
            visible={visible}
            onRequestClose={onClose}
        >
            <View style={styles.overlay}>
                <View style={styles.modalContainer}>
                    <Text style={styles.emoji}>🎉</Text>
                    <Text style={styles.title}>Hasil Putaran:</Text>
                    <Text style={styles.resultName}>{resultName}</Text>

                    <TouchableOpacity style={styles.button} onPress={onClose}>
                        <Text style={styles.buttonText}>Oke!</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContainer: {
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        paddingHorizontal: 30,
        paddingVertical: 40,
        width: '85%',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 20 },
        shadowOpacity: 0.15,
        shadowRadius: 15,
        elevation: 10,
    },
    emoji: {
        fontSize: 48,
        marginBottom: 10,
    },
    title: {
        fontSize: 16,
        color: '#6B7280',
        fontWeight: '500',
        marginBottom: 8,
    },
    resultName: {
        fontSize: 28,
        fontWeight: '900',
        color: '#1F2937',
        textAlign: 'center',
        marginBottom: 32,
    },
    button: {
        backgroundColor: '#FF6B6B',
        paddingHorizontal: 24,
        paddingVertical: 16,
        borderRadius: 30,
        width: '100%',
        alignItems: 'center',
    },
    buttonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: '800',
    },
});
