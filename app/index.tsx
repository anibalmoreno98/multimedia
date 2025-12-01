import { View, Text } from 'react-native';
import Button from '../components/button';
import styles from '../styles/theme';

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Multimedia App</Text>
      <Button titulo="Audio" destino="/audio" />
      <Button titulo="Video" destino="/video" />
    </View>
  );
}
