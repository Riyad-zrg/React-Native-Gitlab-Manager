import { Button, StyleSheet, Text, View } from "react-native";
export default function Pagination({
  currentPage,
  numberOfPages,
  onRightButtonPress,
  onLeftButtonPress,
}) {
  return (
    <View style={styles.container}>
      <Button style={styles.button} title="<" />
      <Text>{currentPage}</Text>
      <Button style={styles.button} title=">" />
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
