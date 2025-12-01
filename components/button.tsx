import { TouchableOpacity, Text } from 'react-native';
import { router, RelativePathString } from 'expo-router';
import styles from '../styles/theme';

export default function Button({ titulo, destino }: { titulo: string; destino: string }) {
  return (
    <TouchableOpacity style={styles.button} onPress={() => router.push(destino as any)}>
      <Text style={styles.buttonText}>{titulo}</Text>
    </TouchableOpacity>
  );
}

