import { View, Text } from 'react-native';
import styles from '../styles/theme';

export default function Video() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pantalla de Video</Text>
      <View style={styles.button}>
        <Text style={styles.buttonText}>Video</Text>
      </View>
    </View>
  );
}
