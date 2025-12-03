import { Text, TouchableOpacity } from 'react-native';
import styles from '../styles/theme';

export default function Button({ title, onPress }: { title: string; onPress: Function }) {
  return (
    <TouchableOpacity style={styles.button} onPress={() => onPress()}>
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
}

