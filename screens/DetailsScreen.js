import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

function DetailsScreen({ route }) {
  const id = route?.params?.id;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Écran de détails</Text>
      {id !== undefined && <Text style={styles.text}>ID reçu : {id}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    marginBottom: 12,
  },
  text: {
    fontSize: 16,
  },
});

export default DetailsScreen;
