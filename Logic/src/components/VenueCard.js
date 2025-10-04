// src/components/VenueCard.js

import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { Colors } from '../constants/Colors';
import { Ionicons } from '@expo/vector-icons';  // ✅ FIXED IMPORT

const formatPrice = (price) => '$' + price.toLocaleString('en-US');

const VenueCard = ({ venue }) => {
    return (
        <View style={styles.card}>
            <Image
                source={{ uri: venue.imageUrl }}
                style={styles.image}
                onError={(e) => console.log('Image load error:', e.nativeEvent.error)}
            />
            <View style={styles.details}>
                <Text style={styles.name}>{venue.name}</Text>

                <View style={styles.infoRow}>
                    <Ionicons name="location-outline" size={16} color={Colors.accent} />
                    <Text style={styles.text}>{venue.location}</Text>
                </View>

                <View style={styles.infoRow}>
                    <Ionicons name="cash-outline" size={16} color={Colors.accent} />
                    <Text style={styles.text}>Price: {formatPrice(venue.priceRange)}</Text>
                </View>

                <View style={styles.infoRow}>
                    <Ionicons name="people-outline" size={16} color={Colors.accent} />
                    <Text style={styles.text}>Capacity: {venue.capacity} Guests</Text>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.background,
        borderRadius: 12,
        marginHorizontal: 16,
        marginVertical: 10,
        overflow: 'hidden',
        shadowColor: Colors.textDark,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5,
    },
    image: { width: '100%', height: 150, resizeMode: 'cover' },
    details: { padding: 15 },
    name: {
        fontSize: 20,
        fontWeight: '700',
        color: Colors.primary,
        marginBottom: 8,
    },
    infoRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 3 },
    text: { fontSize: 14, color: Colors.textDark, marginLeft: 8 },
});

export default VenueCard;
