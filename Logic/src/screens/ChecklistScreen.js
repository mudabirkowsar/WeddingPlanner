// src/screens/ChecklistScreen.js

import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput, Modal } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Colors } from '../constants/Colors';
import { initialChecklist } from '../constants/StaticData';
import { getChecklist, saveChecklist } from '../storage/StorageService';
import ThemeButton from '../components/ThemeButton';
import { Ionicons } from '@expo/vector-icons';  // ✅ FIXED IMPORT

// Custom component for a checklist item
const ChecklistItem = ({ item, onToggle, onEdit, onDelete }) => (
    <View style={styles.taskItem}>
        <TouchableOpacity style={styles.checkboxContainer} onPress={() => onToggle(item.id)}>
            <Ionicons
                name={item.completed ? "checkbox" : "square-outline"}
                size={24}
                color={item.completed ? Colors.success : Colors.primary}
            />
            <Text style={[styles.taskText, item.completed && styles.taskCompleted]}>
                {item.task}
            </Text>
        </TouchableOpacity>
        <View style={styles.taskActions}>
            <TouchableOpacity onPress={() => onEdit(item)}>
                <Ionicons name="create-outline" size={22} color={Colors.primary} style={{ marginRight: 10 }} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => onDelete(item.id)}>
                <Ionicons name="trash-outline" size={22} color={Colors.error} />
            </TouchableOpacity>
        </View>
    </View>
);

const ChecklistScreen = () => {
    const [checklist, setChecklist] = useState([]);
    const [modalVisible, setModalVisible] = useState(false);
    const [currentTask, setCurrentTask] = useState('');
    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState(null);

    // Load data from AsyncStorage on screen focus
    useFocusEffect(
        useCallback(() => {
            const loadChecklist = async () => {
                const storedList = await getChecklist();
                if (storedList) {
                    setChecklist(storedList);
                } else {
                    setChecklist(initialChecklist);
                    saveChecklist(initialChecklist);
                }
            };
            loadChecklist();
        }, [])
    );

    useEffect(() => {
        if (checklist.length > 0) {
            saveChecklist(checklist);
        }
    }, [checklist]);

    const handleToggle = (id) => {
        setChecklist(prevList =>
            prevList.map(task =>
                task.id === id ? { ...task, completed: !task.completed } : task
            )
        );
    };

    const handleDelete = (id) => {
        setChecklist(prevList => prevList.filter(task => task.id !== id));
    };

    const openAddModal = () => {
        setCurrentTask('');
        setIsEditing(false);
        setEditId(null);
        setModalVisible(true);
    };

    const handleEdit = (task) => {
        setCurrentTask(task.task);
        setIsEditing(true);
        setEditId(task.id);
        setModalVisible(true);
    };

    const handleSave = () => {
        if (currentTask.trim() === '') return;

        if (isEditing) {
            setChecklist(prevList =>
                prevList.map(task =>
                    task.id === editId ? { ...task, task: currentTask } : task
                )
            );
        } else {
            const newTask = {
                id: Date.now().toString(),
                task: currentTask,
                completed: false,
                category: 'User Added',
            };
            setChecklist(prevList => [...prevList, newTask]);
        }

        setModalVisible(false);
    };

    const totalTasks = checklist.length;
    const completedTasks = checklist.filter(t => t.completed).length;
    const progress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Wedding Checklist</Text>
                <Text style={styles.progressText}>
                    Progress: {completedTasks}/{totalTasks} tasks ({progress.toFixed(0)}%)
                </Text>
                <View style={styles.progressBarContainer}>
                    <View style={[styles.progressBar, { width: `${progress}%` }]} />
                </View>
            </View>

            <FlatList
                data={checklist.sort((a, b) => a.completed - b.completed)}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <ChecklistItem
                        item={item}
                        onToggle={handleToggle}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                    />
                )}
                contentContainerStyle={styles.listContent}
            />

            <ThemeButton
                title="Add New Task"
                onPress={openAddModal}
                iconName="add-circle-outline"
                style={styles.addButton}
            />

            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.centeredView}>
                    <View style={styles.modalView}>
                        <Text style={styles.modalTitle}>{isEditing ? 'Edit Task' : 'Add New Task'}</Text>
                        <TextInput
                            style={styles.modalInput}
                            placeholder="Enter task description"
                            placeholderTextColor="#A0A0A0"
                            value={currentTask}
                            onChangeText={setCurrentTask}
                        />
                        <View style={styles.modalActions}>
                            <ThemeButton
                                title="Cancel"
                                onPress={() => setModalVisible(false)}
                                style={{ ...styles.modalButton, backgroundColor: Colors.error }}
                            />
                            <ThemeButton
                                title="Save"
                                onPress={handleSave}
                                style={styles.modalButton}
                            />
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.secondary },
    header: {
        padding: 20,
        backgroundColor: Colors.background,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    title: { fontSize: 24, fontWeight: '800', color: Colors.accent, marginBottom: 5 },
    progressText: { fontSize: 14, color: Colors.textDark, marginBottom: 10 },
    progressBarContainer: {
        height: 10,
        backgroundColor: '#E0E0E0',
        borderRadius: 5,
        overflow: 'hidden',
    },
    progressBar: {
        height: '100%',
        backgroundColor: Colors.success,
        borderRadius: 5,
    },
    listContent: { paddingBottom: 100 },
    taskItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: Colors.background,
        padding: 15,
        marginHorizontal: 10,
        marginVertical: 4,
        borderRadius: 8,
        borderLeftWidth: 5,
        borderLeftColor: Colors.primary,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
    },
    checkboxContainer: { flexDirection: 'row', alignItems: 'center', flex: 1 },
    taskText: { marginLeft: 10, fontSize: 16, color: Colors.textDark, flexShrink: 1 },
    taskCompleted: { textDecorationLine: 'line-through', color: '#A0A0A0' },
    taskActions: { flexDirection: 'row', alignItems: 'center' },
    addButton: { position: 'absolute', bottom: 30, left: 20, right: 20 },
    centeredView: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    modalView: {
        width: '85%',
        backgroundColor: Colors.background,
        borderRadius: 15,
        padding: 25,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    modalTitle: { fontSize: 20, fontWeight: '700', color: Colors.primary, marginBottom: 20 },
    modalInput: {
        width: '100%',
        height: 50,
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 15,
        marginBottom: 20,
        fontSize: 16,
        color: Colors.textDark,
    },
    modalActions: { flexDirection: 'row', justifyContent: 'space-between', width: '100%' },
    modalButton: { flex: 1, marginHorizontal: 5, paddingVertical: 12 },
});

export default ChecklistScreen;
