import { StyleSheet, TextInput } from "react-native";

export function CustomTextInput({
  value,
  onChangeText,
}: {
  value: string;
  onChangeText: (text: string) => void;
}) {
  return (
    <TextInput
      style={styles.input}
      placeholder="Masukkan Nama"
      value={value}
      onChangeText={onChangeText}
    />
  );
}

export function NIMInput({
  value,
  onChangeText,
}: {
  value: string;
  onChangeText: (text: string) => void;
}) {
  return (
    <TextInput
      style={styles.input}
      placeholder="Masukkan NIM"
      value={value}
      onChangeText={onChangeText}
      keyboardType="numeric"
    />
  );
}

const styles = StyleSheet.create({
  input: {
    width: 250,
    height: 40,
    borderWidth: 1,
    borderRadius: 5,
    marginBottom: 10,
    paddingHorizontal: 10,
  },
});
