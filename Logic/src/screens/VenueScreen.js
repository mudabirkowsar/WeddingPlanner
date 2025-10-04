// src/screens/VenueScreen.js

import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, Switch } from 'react-native';
import { Colors } from '../constants/Colors';
import { venueList } from '../constants/StaticData';
import VenueCard from '../components/VenueCard';
import { Ionicons } from '@expo/vector-icons';  // ✅ FIXED IMPORT

const VenueScreen = () => {
    const [budgetFilter, setBudgetFilter] = useState('');
    const [capacityFilter, setCapacityFilter] = useState('');
    const [showFilters, setShowFilters] = useState(false);

    const filteredVenues = useMemo(() => {
        let filtered = venueList;

        const maxBudget = parseFloat(budgetFilter);
        if (!isNaN(maxBudget) && maxBudget > 0) {
            filtered = filtered.filter(venue => venue.priceRange <= maxBudget);
        }

        const minCapacity = parseInt(capacityFilter);
        if (!isNaN(minCapacity) && minCapacity > 0) {
            filtered = filtered.filter(venue => venue.capacity >= minCapacity);
        }

        return filtered;
    }, [budgetFilter, capacityFilter]);

    return (
        <View style={styles.container}>
            <Text style={styles.headerTitle}>Find Your Dream Venue</Text>

            <View style={styles.filterToggle}>
                <Text style={styles.filterText}>Show Filters</Text>
                <Switch
                    trackColor={{ false: "#767577", true: Colors.primary }}
                    thumbColor={showFilters ? Colors.background : "#f4f3f4"}
                    ios_backgroundColor="#3e3e3e"
                    onValueChange={() => setShowFilters(prev => !prev)}
                    value={showFilters}
                />
            </View>

            {showFilters && (
                <View style={styles.filterContainer}>
                    <View style={styles.inputGroup}>
                        <Ionicons name="cash-outline" size={20} color={Colors.accent} style={styles.inputIcon} />
                        <TextInput
                            style={styles.input}
                            placeholder="Max Budget ($)"
                            placeholderTextColor="#A0A0A0"
                            keyboardType="numeric"
                            value={budgetFilter}
                            onChangeText={setBudgetFilter}
                        />
                    </View>
                    <View style={styles.inputGroup}>
                        <Ionicons name="people-outline" size={20} color={Colors.accent} style={styles.inputIcon} />
                        <TextInput
                            style={styles.input}
                            placeholder="Min Capacity"
                            placeholderTextColor="#A0A0A0"
                            keyboardType="numeric"
                            value={capacityFilter}
                            onChangeText={setCapacityFilter}
                        />
                    </View>
                </View>
            )}

            <FlatList
                data={filteredVenues}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => <VenueCard venue={item} />}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Ionicons name="sad-outline" size={50} color="#ccc" />
                        <Text style={styles.emptyText}>No venues match your criteria.</Text>
                    </View>
                }
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.secondary },
    headerTitle: {
        fontSize: 24,
        fontWeight: '800',
        color: Colors.accent,
        padding: 15,
        paddingBottom: 0,
        backgroundColor: Colors.background,
    },
    filterToggle: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 15,
        paddingVertical: 10,
        backgroundColor: Colors.background,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    filterText: { fontSize: 16, color: Colors.textDark, fontWeight: '600' },
    filterContainer: {
        padding: 15,
        backgroundColor: Colors.background,
        borderBottomWidth: 1,
        borderBottomColor: '#ddd',
        marginBottom: 10,
    },
    inputGroup: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.secondary,
        borderRadius: 8,
        marginBottom: 10,
        paddingHorizontal: 10,
    },
    inputIcon: { marginRight: 10 },
    input: { flex: 1, paddingVertical: 10, fontSize: 16, color: Colors.textDark },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: 50,
    },
    emptyText: { marginTop: 10, fontSize: 16, color: '#999' },
});

export default VenueScreen;
