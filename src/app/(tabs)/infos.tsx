import { StyleSheet, Text, View } from 'react-native';

export default function InfosScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Informations pratiques</Text>

      <View style={styles.card}>
        <Text style={styles.item}>Établissement : Faculté des Sciences Appliquées (FSA) — Ouarzazate</Text>
        <Text style={styles.item}>Module : Développement Mobile — IAIL S5</Text>
        <Text style={styles.item}>
          Données : les informations affichées proviennent uniquement de données locales dans l'application.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f8fafc',
    gap: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0f172a',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    gap: 10,
  },
  item: {
    fontSize: 15,
    color: '#1e293b',
    lineHeight: 22,
  },
});