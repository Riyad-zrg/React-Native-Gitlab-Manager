import { Button, StyleSheet, Text, View } from "react-native";
export default function Pagination({
  currentPage,
  numberOfPages,
  onRightButtonPress,
  onLeftButtonPress,
}) {
  return (
    <View style={styles.container}>
      <Button style={styles.button} title="<" onPress={onLeftButtonPress} />
      <Text>{currentPage + 1}</Text>
      <Button style={styles.button} title=">" onPress={onRightButtonPress} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignSelf: "center",
    flexDirection: "row",
    gap: 10,
  },
});
