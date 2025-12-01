import { View, Text } from 'react-native';
import styles from '../styles/theme';

export default function Audio() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pantalla de Audio</Text>
      <View style={styles.button}>
        <Text style={styles.buttonText}>Audio</Text>
      </View>
    </View>
  );
}
