
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import TarjetaExperiencia from '../components/TarjetaExperiencia';

export default function Experiencia() {
  return (
    <ScrollView
      style={estilos.contenedor}
      contentContainerStyle={estilos.contenido}
    >
      <View style={estilos.encabezado}>
        <Text style={estilos.titulo}>
          Experiencia Laboral
        </Text>

        <Text style={estilos.subtitulo}>
          proyectos realizados.
        </Text>
      </View>

      <TarjetaExperiencia
        cargo="tecnico en programacion"
        empresa="Proyecto académico - SENA"
        periodo="2025"
        descripcion="Desarrollo de aplicaciones web y móviles, creación de interfaces, programación y manejo de bases de datos como parte de mi formación."
      />

      <TarjetaExperiencia
        cargo="Desarrollador de proyecto académico"
        empresa="Proyecto ECHOSENA"
        periodo="2026"
        descripcion="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
      />
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  contenido: {
    padding: 20,
  },
  encabezado: {
    marginBottom: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: 8,
  },
  subtitulo: {
    fontSize: 15,
    color: '#475569',
  },
});
