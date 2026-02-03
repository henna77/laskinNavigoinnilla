import { StyleSheet, Text, View, FlatList } from "react-native";

export default function HistoryScreen({ route }) {
  const { history } = route.params;
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        History
      </Text>
      <FlatList
        data={history}
        renderItem={({ item }) => <Text style={styles.item}>{item}</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 50,
    gap: 5
  },
  title: {
    fontSize: 20,
  },
  item: {
    fontSize: 16,
    paddingVertical: 4,
  },
});