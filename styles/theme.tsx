import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f2f2f2',
    alignItems: 'center',
    borderColor: '#0011a8ff',
    borderRadius: 10,
    borderWidth: 2,
    margin: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 40,
    color: '#000000ff',
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    borderRadius: 8,
    marginVertical: 10,
    width: '80%',           // ancho uniforme
    alignSelf: 'center',    // centrado
    alignItems: 'center',   // centra el texto
  },

  buttonText: {
    color: '#fff',
    fontSize: 18,
    textAlign: 'center',
  },

  header: {
    width: '100%',
    padding: 20,
    backgroundColor: '#6eb4ffff',
  },
  infoText: {
    fontSize: 16,
    marginTop: 20,
    color: '#333333ff',
  },
  video: {
   width: 350,
    height: 275,
  }
});

export default styles;
