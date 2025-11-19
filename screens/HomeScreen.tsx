import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text variant="headlineMedium">Home Screen</Text>
      <Text variant="bodyMedium" style={styles.text}>
        Welcome to the home screen!
      </Text>
      <Text variant="bodyMedium" style={styles.text}>
        Use the arrow in top right to go to Next Screen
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