import { Text, View } from 'react-native';
import styles from '../styles/theme';
import Button from './button';

export default function Player({actions, duration, position}:any) {

  return (
    <View>
      <View style={styles.header}>
        <Text style={styles.title}>Página de audio</Text>
      </View>

      <View style={styles.container}>
        <Button title="Escuchar" onPress={() => actions.play()} />
        <Button title="Pausar" onPress={() => actions.pause()} />
        <Button title="Detener" onPress={() => actions.stop()} />

        <Text style={styles.infoText}>Posición: {Math.floor(position as number)} s</Text>
        <Text style={styles.infoText}>Duración: {Math.floor(duration as number)} s</Text>
      </View>
    </View>
  );
}