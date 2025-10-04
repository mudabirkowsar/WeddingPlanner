// src/storage/StorageService.js

import AsyncStorage from '@react-native-async-storage/async-storage';

const USER_KEY = '@WeddingApp:user';
const CHECKLIST_KEY = '@WeddingApp:checklist';

// --- Auth Functions ---
export const saveUser = async (user) => {
    try {
        const jsonUser = JSON.stringify(user);
        await AsyncStorage.setItem(USER_KEY, jsonUser);
        console.log('User saved successfully.');
    } catch (error) {
        console.error('Error saving user:', error);
    }
};

export const getUser = async () => {
    try {
        const jsonUser = await AsyncStorage.getItem(USER_KEY);
        return jsonUser != null ? JSON.parse(jsonUser) : null;
    } catch (error) {
        console.error('Error fetching user:', error);
        return null;
    }
};

export const clearUser = async () => {
    try {
        await AsyncStorage.removeItem(USER_KEY);
        console.log('User logged out successfully.');
    } catch (error) {
        console.error('Error clearing user:', error);
    }
};

// --- Checklist Functions ---
export const saveChecklist = async (checklist) => {
    try {
        const jsonChecklist = JSON.stringify(checklist);
        await AsyncStorage.setItem(CHECKLIST_KEY, jsonChecklist);
        console.log('Checklist saved successfully.');
    } catch (error) {
        console.error('Error saving checklist:', error);
    }
};

export const getChecklist = async () => {
    try {
        const jsonChecklist = await AsyncStorage.getItem(CHECKLIST_KEY);
        return jsonChecklist != null ? JSON.parse(jsonChecklist) : null;
    } catch (error) {
        console.error('Error fetching checklist:', error);
        return null;
    }
};
