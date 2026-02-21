import * as d3Shape from 'd3-shape';
import React, { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, Text, View } from 'react-native';
import Svg, { G, Path, Text as SvgText } from 'react-native-svg';

interface RouletteWheelProps {
    options: string[];
    isSpinning: boolean;
    onSpinComplete: (selectedIndex: number) => void;
    size?: number;
}

const COLORS = [
    '#FF6B6B', // Primary Coral
    '#4A90E2', // Secondary Blue
    '#F5A623', // Orange
    '#50E3C2', // Teal
    '#B8E986', // Light Green
    '#9013FE', // Purple
    '#FF9F0A', // Dark Orange
    '#34C759', // Green
];

export default function RouletteWheel({
    options,
    isSpinning,
    onSpinComplete,
    size = 300,
}: RouletteWheelProps) {
    const spinValue = useRef(new Animated.Value(0)).current;
    const currentRotation = useRef(0);

    const radius = size / 2;
    const numberOfSlices = options.length;
    const anglePerSlice = 360 / numberOfSlices;

    useEffect(() => {
        if (isSpinning) {
            // Calculate random extra rotation (between 3 to 6 full spins + random stop)
            const extraSpins = 360 * (3 + Math.floor(Math.random() * 4));
            const randomStopAngle = Math.floor(Math.random() * 360);
            const toValue = currentRotation.current + extraSpins + randomStopAngle;

            Animated.timing(spinValue, {
                toValue,
                duration: 4000,
                easing: Easing.out(Easing.cubic),
                useNativeDriver: true,
            }).start(() => {
                currentRotation.current = toValue;

                // Calculate which slice won
                // 1. Normalize the rotation to 0-360
                const normalizedRotation = toValue % 360;

                // 2. The pointer is at the top (270 degrees in SVG coordinate, but our wheel is rotated via style)
                // Let's calculate the selected index based on the pointer being at 12 o'clock
                const selectedAngle = (360 - normalizedRotation) % 360;
                const selectedIndex = Math.floor(selectedAngle / anglePerSlice);

                onSpinComplete(selectedIndex);
            });
        }
    }, [isSpinning, options.length]);

    const spinInterpolation = spinValue.interpolate({
        inputRange: [0, 360],
        outputRange: ['0deg', '360deg'],
    });

    // Calculate arcs
    const arcs = d3Shape
        .pie<string>()
        .value(1)
        .sort(null)(options);

    const pathGenerator = d3Shape
        .arc<d3Shape.PieArcDatum<string>>()
        .outerRadius(radius)
        .innerRadius(20); // Small inner hole

    if (options.length === 0) {
        return (
            <View style={[styles.emptyContainer, { width: size, height: size, borderRadius: size / 2 }]}>
                <Text style={styles.emptyText}>Tidak ada pilihan</Text>
            </View>
        );
    }

    return (
        <View style={[styles.container, { width: size, height: size }]}>
            {/* Pointer Container (fixed at top) */}
            <View style={styles.pointerContainer}>
                <View style={styles.pointer} />
            </View>

            {/* The rotating wheel */}
            <Animated.View
                style={{
                    transform: [{ rotate: spinInterpolation }],
                    width: size,
                    height: size,
                }}
            >
                <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
                    <G x={radius} y={radius}>
                        {arcs.map((arc, index) => {
                            const prevArc = index === 0 ? arcs[arcs.length - 1] : arcs[index - 1];
                            const pathData = pathGenerator(arc);
                            const color = COLORS[index % COLORS.length];

                            // Calculate angle to place text
                            const angle = (arc.startAngle + arc.endAngle) / 2;
                            const textRadius = radius * 0.7; // Place text at 70% of radius

                            // Correct text rotation so it reads outward
                            let textRotation = (angle * 180) / Math.PI - 90;
                            // If text is on the left side, flip it so it's readable
                            if (textRotation > 90 || textRotation < -90) {
                                textRotation += 180;
                            }

                            return (
                                <G key={`arc-${index}`}>
                                    <Path d={pathData || ''} fill={color} stroke="#FFFFFF" strokeWidth={2} />
                                    <SvgText
                                        x={Math.cos(angle - Math.PI / 2) * textRadius}
                                        y={Math.sin(angle - Math.PI / 2) * textRadius}
                                        fill="white"
                                        fontSize="14"
                                        fontWeight="bold"
                                        textAnchor="middle"
                                        alignmentBaseline="middle"
                                        transform={`translate(${Math.cos(angle - Math.PI / 2) * textRadius}, ${Math.sin(angle - Math.PI / 2) * textRadius}) rotate(${textRotation}) translate(${-Math.cos(angle - Math.PI / 2) * textRadius}, ${-Math.sin(angle - Math.PI / 2) * textRadius})`}
                                    >
                                        {/* Truncate long text */}
                                        {options[index].length > 10 ? options[index].substring(0, 10) + '...' : options[index]}
                                    </SvgText>
                                </G>
                            );
                        })}
                    </G>
                </Svg>
            </Animated.View>

            {/* Center cap */}
            <View style={styles.centerCap}>
                <Text style={styles.centerCapText}>?</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
    },
    emptyContainer: {
        backgroundColor: '#F3F4F6',
        borderWidth: 2,
        borderColor: '#E5E7EB',
        borderStyle: 'dashed',
        alignItems: 'center',
        justifyContent: 'center',
    },
    emptyText: {
        color: '#9CA3AF',
        fontWeight: '600',
    },
    pointerContainer: {
        position: 'absolute',
        top: -15, // Lifted up to point at the wheel
        zIndex: 10,
        alignItems: 'center',
        width: '100%',
    },
    pointer: {
        width: 0,
        height: 0,
        backgroundColor: 'transparent',
        borderStyle: 'solid',
        borderLeftWidth: 15,
        borderRightWidth: 15,
        borderTopWidth: 25,
        borderLeftColor: 'transparent',
        borderRightColor: 'transparent',
        borderTopColor: '#1F2937', // Dark gray pointer
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 3,
    },
    centerCap: {
        position: 'absolute',
        width: 50,
        height: 50,
        backgroundColor: '#FFFFFF',
        borderRadius: 25,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 4,
    },
    centerCapText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#FF6B6B',
    }
});
