import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { activites } from '../../data/activites';

function getPlaces(item: any): number {
  if (typeof item.placesRestantes === 'number') return item.placesRestantes;
  if (typeof item.restantes === 'number') return item.restantes;
  const cap = typeof item.capacite === 'number' ? item.capacite : 0;
  const ins = typeof item.inscrits === 'number' ? item.inscrits : 0;
  return Math.max(0, cap - ins);
}

export default function DetailActiviteScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const targetId = typeof id === 'string' ? id : '';

  const activite: any = activites.find((item: any) => String(item.id) === targetId);

  const handleRetour = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/activites');
    }
  };

  if (!activite) {
    return (
      <View style={styles.container}>
        <Text style={styles.notFound}>Activité introuvable</Text>
        <Pressable style={styles.backBtn} onPress={handleRetour}>
          <Text style={styles.backBtnText}>Retour</Text>
        </Pressable>
      </View>
    );
  }

  const placesRestantes = getPlaces(activite);
  const statut = placesRestantes <= 0 ? 'Complet' : `${placesRestantes} places libres`;

  return (
    <View style={styles.container}>
      <Text style={styles.titre}>{activite.titre ?? activite.nom}</Text>

      <View style={styles.box}>
        <Text style={styles.line}>Catégorie : {activite.categorie ?? activite.type}</Text>
        <Text style={styles.line}>Lieu : {activite.lieu}</Text>
        <Text style={styles.line}>Description : {activite.description}</Text>
        <Text style={styles.line}>Capacité : {activite.capacite}</Text>
        <Text style={styles.line}>Inscrits : {activite.inscrits}</Text>
        <Text style={styles.line}>Places restantes : {placesRestantes}</Text>
        <Text style={styles.line}>Statut : {statut}</Text>
      </View>

      <Pressable style={styles.backBtn} onPress={handleRetour}>
        <Text style={styles.backBtnText}>Retour</Text>
      </Pressable>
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
  titre: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0f172a',
  },
  box: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    gap: 8,
  },
  line: {
    fontSize: 15,
    color: '#1e293b',
  },
  notFound: {
    fontSize: 18,
    fontWeight: '700',
    color: '#b91c1c',
  },
  backBtn: {
    backgroundColor: '#1d4ed8',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  backBtnText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 15,
  },
});