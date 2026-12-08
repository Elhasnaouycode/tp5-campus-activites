import { router, useLocalSearchParams } from 'expo-router';
import { useMemo } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import CarteActivite from '../../components/CarteActivite';
import { activites } from '../../data/activites';

function getTitre(item: any): string {
  return String(item.titre ?? item.nom ?? item.label ?? 'Activité');
}

function getCategorie(item: any): string {
  return String(item.categorie ?? item.type ?? '');
}

function getPlaces(item: any): number {
  if (typeof item.placesRestantes === 'number') return item.placesRestantes;
  if (typeof item.restantes === 'number') return item.restantes;
  const cap = typeof item.capacite === 'number' ? item.capacite : 0;
  const ins = typeof item.inscrits === 'number' ? item.inscrits : 0;
  return Math.max(0, cap - ins);
}

export default function ActivitesScreen() {
  const params = useLocalSearchParams<{ categorie?: string; disponibles?: string }>();

  const categorieFiltre =
    typeof params.categorie === 'string' ? params.categorie.trim().toLowerCase() : '';
  const seulementDisponibles = params.disponibles === '1';

  const listeFiltree = useMemo(() => {
    const copie = [...activites];
    return copie.filter((item) => {
      const cat = getCategorie(item).toLowerCase();
      const places = getPlaces(item);

      if (categorieFiltre && cat !== categorieFiltre) {
        return false;
      }
      if (seulementDisponibles && places <= 0) {
        return false;
      }
      return true;
    });
  }, [categorieFiltre, seulementDisponibles]);

  return (
    <View style={styles.container}>
      <Text style={styles.headerInfo}>
        Résultats : {listeFiltree.length}
        {categorieFiltre ? ` • catégorie : ${categorieFiltre}` : ''}
        {seulementDisponibles ? ' • disponibles' : ''}
      </Text>

      <FlatList
        data={listeFiltree}
        keyExtractor={(item: any, index) => String(item.id ?? index)}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }: { item: any }) => {
          const id = String(item.id);
          return (
            <CarteActivite
              id={id}
              titre={getTitre(item)}
              categorie={getCategorie(item)}
              placesRestantes={getPlaces(item)}
              onPress={() => router.push(`/activites/${id}`)}
            />
          );
        }}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>
              Aucune activité ne correspond à ce filtre.
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    padding: 16,
  },
  headerInfo: {
    fontSize: 13,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 10,
  },
  listContent: {
    gap: 10,
    paddingBottom: 20,
  },
  emptyBox: {
    padding: 24,
    backgroundColor: '#ffffff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: '#475569',
    textAlign: 'center',
  },
});