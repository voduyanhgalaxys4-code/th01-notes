import NoteFormScreen from './src/screens/NoteFormScreen';
import NoteDetailScreen from './src/screens/NoteDetailScreen';
import NoteCard from './src/components/NoteCard';
import { useState } from 'react';
import { View, Text, FlatList, StyleSheet, Button } from 'react-native';

export default function App() {
  const [notes, setNotes] = useState([
    { id: '1', title: 'Học React Native', content: 'Ôn useState và FlatList' },
    { id: '2', title: 'Nộp bài TH01', content: 'Đẩy code lên GitHub' },
  ]);

const [screen, setScreen] = useState('list');
const [selectedId, setSelectedId] = useState(null);

if (screen === 'form') {
  const note = notes.find((n) => n.id === selectedId);
  const onSave = (title, content) => {
    if (note) {
      setNotes(notes.map((n) => (n.id === note.id ? { ...n, title, content } : n)));
    } else {
      setNotes([...notes, { id: Date.now().toString(), title, content }]);
    }
    setScreen('list');
  };
  return <NoteFormScreen note={note} onSave={onSave} onCancel={() => setScreen('list')} />;
}

if (screen === 'detail') {
  const note = notes.find((n) => n.id === selectedId);
  return <NoteDetailScreen note={note} onBack={() => setScreen('list')} onEdit={() => setScreen('form')}/>;
}

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Ghi chú của tôi</Text>
      <Button title="+ Thêm ghi chú" onPress={() => { setSelectedId(null); setScreen('form'); }} />
      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <NoteCard note={item} onPress={() => { setSelectedId(item.id); setScreen('detail'); }} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 50, paddingHorizontal: 16 },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 12 },
  item: { fontSize: 18, padding: 12, borderBottomWidth: 1, borderColor: '#ddd' },
});