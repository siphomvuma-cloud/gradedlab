import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function TaskItem({ task, onDelete }) {
  return (
    <View style={styles.taskContainer}>
      <Text style={styles.taskText}>{task.title}</Text>
      <Button title="Delete" onPress={() => onDelete(task.id)} />
    </View>
  );
}

const styles = StyleSheet.create({
  taskContainer: {
    padding: 10,
    marginBottom: 10,
    backgroundColor: '#f9f9f9',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  taskText: {
    fontSize: 16,
  },
});
