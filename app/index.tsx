import { router } from 'expo-router';
import { Text, View } from 'react-native';
import Button from '../components/button';
import styles from '../styles/theme';

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Multimedia App</Text>
      <Button title="Audio" onPress={() => router.push("/audio")} />
      <Button title="Video" onPress={() => router.push("/video")} />
    </View>
  );
}
