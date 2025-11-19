import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';

export default function SecondScreen() {
  return (
    <View style={styles.container}>
      <Text variant="headlineMedium">Second Screen</Text>
      <Text variant="bodyMedium" style={styles.text}>
        This is the second screen!
      </Text>
      <Text variant="bodyMedium" style={styles.text}>
        Use the back icon in top left to go back to Home
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  text: {
    textAlign: 'center',
    marginTop: 10,
  },
});