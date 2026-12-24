import { Pressable, Text } from 'react-native';

export default function NoteCard({ note, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={{ padding: 12, borderBottomWidth: 1, borderColor: '#ddd' }}
    >
      <Text style={{ fontSize: 18, fontWeight: 'bold' }}>{note.title}</Text>
      <Text numberOfLines={1}>{note.content}</Text>
    </Pressable>
  );
}