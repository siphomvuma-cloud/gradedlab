import React, { useEffect, useState } from 'react';
import { View, TextInput, Button, FlatList, StyleSheet } from 'react-native';
import { addTask, getTasks, deleteTask } from '../services/taskService';
import TaskItem from '../components/TaskItem';

export default function HomeScreen() {
  const [task, setTask] = useState('');
  const [taskList, setTaskList] = useState([]);

  const fetchTasks = async () => {
    const tasks = await getTasks();
    setTaskList(tasks);
  };

  const handleAddTask = async () => {
    if (task.trim()) {
      await addTask(task);
      setTask('');
      fetchTasks();
    }
  };

  const handleDeleteTask = async (id) => {
    await deleteTask(id);
    fetchTasks();
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Enter task"
        value={task}
        onChangeText={setTask}
      />
      <Button title="Add Task" onPress={handleAddTask} />
      <FlatList
        data={taskList}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskItem task={item} onDelete={handleDeleteTask} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, marginTop: 40 },
  input: {
    borderColor: '#ccc',
    borderWidth: 1,
    marginBottom: 10,
    padding: 10,
  },
});
