import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { activites } from '../../data/activites';

function getPlaces(item: any): number {
  if (typeof item.placesRestantes === 'number') return item.placesRestantes;
  if (typeof item.restantes === 'number') return item.restantes;
  const cap = typeof item.capacite === 'number' ? item.capacite : 0;
  const ins = typeof item.inscrits === 'number' ? item.inscrits : 0;
  return Math.max(0, cap - ins);
}

export default function AccueilScreen() {
  const totalActivites = activites.length;
  const completes = activites.filter((a) => getPlaces(a) <= 0).length;
  const avecPlaces = activites.filter((a) => getPlaces(a) > 0).length;
  const totalPlacesRestantes = activites.reduce((sum, a) => sum + getPlaces(a), 0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>CampusActivités</Text>
      <Text style={styles.subtitle}>Programme des activités étudiantes — FSA Ouarzazate</Text>

      <View style={styles.statsBox}>
        <Text style={styles.statText}>Activités : {totalActivites}</Text>
        <Text style={styles.statText}>Complètes : {completes}</Text>
        <Text style={styles.statText}>Avec places : {avecPlaces}</Text>
        <Text style={styles.statText}>Places restantes : {totalPlacesRestantes}</Text>
      </View>

      <View style={styles.actions}>
        <Pressable style={styles.primaryBtn} onPress={() => router.push('/activites')}>
          <Text style={styles.primaryBtnText}>Toutes les activités</Text>
        </Pressable>

        <Pressable
          style={styles.secondaryBtn}
          onPress={() => router.push('/activites?categorie=atelier&disponibles=1')}
        >
          <Text style={styles.secondaryBtnText}>Ateliers disponibles</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f8fafc',
    gap: 14,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0f172a',
  },
  subtitle: {
    fontSize: 14,
    color: '#475569',
  },
  statsBox: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    gap: 6,
  },
  statText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1e293b',
  },
  actions: {
    gap: 10,
    marginTop: 6,
  },
  primaryBtn: {
    backgroundColor: '#1d4ed8',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  primaryBtnText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 15,
  },
  secondaryBtn: {
    backgroundColor: '#eff6ff',
    borderWidth: 1,
    borderColor: '#93c5fd',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  secondaryBtnText: {
    color: '#1d4ed8',
    fontWeight: '700',
    fontSize: 15,
  },
});