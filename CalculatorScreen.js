import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TextInput, Button, View } from 'react-native';
import { useState } from 'react';

export default function CalculatorScreen({ navigation }) {
  const [yla, setYla] = useState("");
  const [ala, setAla] = useState("");
  const [result, setResult] = useState("");
  const [history, setHistory] = useState([]);

  const add = () => {
    const res = Number(yla) + Number(ala);
    setResult(res);
    setHistory([...history, `${yla} + ${ala} = ${res}`]);
    setYla("");
    setAla("");
  };

  const sub = () => {
    const res = Number(yla) - Number(ala);
    setResult(res);
    setHistory([...history, `${yla} - ${ala} = ${res}`]);
    setYla("");
    setAla("");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Result: {String(result)}
      </Text>

      <TextInput
        style={styles.input}
        value={yla}
        onChangeText={setYla}
        keyboardType="numeric"
      />

      <TextInput
        style={styles.input}
        value={ala}
        onChangeText={setAla}
        keyboardType="numeric"
      />

      <View style={styles.row}>
        <Button title="+" onPress={add} />
        <Button title="-" onPress={sub} />
        <Button title='History' onPress={() => navigation.navigate('History', { history })} />
      </View>

      <StatusBar style="auto" />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 50,
    gap: 5,
  },
  title: {
    fontSize: 18,
  },
  input: {
    width: '80%',
    borderWidth: 1,
    padding: 10,


  },
  row: {
    flexDirection: 'row',
    gap: 10,
    margin: 20,
  },
});
