import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type FoodItemProps = {
    name: string;
    onRemove: () => void;
};

export default function FoodItem({ name, onRemove }: FoodItemProps) {
    return (
        <View style={styles.container}>
            <View style={styles.leftContent}>
                <Ionicons name="fast-food-outline" size={20} color="#FF6B6B" style={styles.icon} />
                <Text style={styles.nameText}>{name}</Text>
            </View>
            <TouchableOpacity onPress={onRemove} style={styles.deleteButton}>
                <Ionicons name="trash-outline" size={20} color="#EF4444" />
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#FFFFFF',
        paddingVertical: 18,
        paddingHorizontal: 20,
        borderRadius: 24,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 2,
    },
    leftContent: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    icon: {
        marginRight: 12,
    },
    nameText: {
        fontSize: 16,
        color: '#1F2937',
        fontWeight: '600',
    },
    deleteButton: {
        padding: 8,
        backgroundColor: '#FEF2F2',
        borderRadius: 12,
    },
});
