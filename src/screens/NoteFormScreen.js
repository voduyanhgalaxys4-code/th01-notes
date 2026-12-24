import { useState } from 'react';
import { View, TextInput, Button, Alert } from 'react-native';

export default function NoteFormScreen({ note, onSave, onCancel }) {
  const [title, setTitle] = useState(note ? note.title : '');
  const [content, setContent] = useState(note ? note.content : '');

  const save = () => {
    if (!title.trim() || !content.trim()) {
      Alert.alert('Thiếu thông tin', 'Nhập cả tiêu đề và nội dung');
      return;
    }
    onSave(title.trim(), content.trim());
  };

  const input = { borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 12, fontSize: 18 };

  return (
    <View style={{ flex: 1, paddingTop: 50, paddingHorizontal: 16 }}>
      <TextInput style={input} placeholder="Tiêu đề" value={title} onChangeText={setTitle} />
      <TextInput style={input} placeholder="Nội dung" value={content} onChangeText={setContent} multiline />
      <Button title="Lưu" onPress={save} />
      <Button title="Hủy" color="gray" onPress={onCancel} />
    </View>
  );
}