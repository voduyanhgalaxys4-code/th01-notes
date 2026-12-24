import { View, Text, Button } from 'react-native';

export default function NoteDetailScreen({ note, onBack , onEdit }) {
  return (
    <View style={{ flex: 1, paddingTop: 50, paddingHorizontal: 16 }}>
      <Button title="Quay lại" onPress={onBack} />
      <Button title="Sửa" onPress={onEdit} />
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginVertical: 12 }}>{note.title}</Text>
      <Text style={{ fontSize: 18 }}>{note.content}</Text>
    </View>
  );
}