import { Pressable, StyleSheet, Text, View } from 'react-native';

export type CarteActiviteProps = {
  id: string;
  titre: string;
  categorie: string;
  placesRestantes: number;
  onPress?: () => void;
};

export default function CarteActivite({
  titre,
  categorie,
  placesRestantes,
  onPress,
}: CarteActiviteProps) {
  const estComplet = placesRestantes <= 0;
  const statutTexte = estComplet
    ? 'Complet'
    : `${placesRestantes} ${placesRestantes === 1 ? 'place restante' : 'places restantes'}`;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <View style={styles.headerRow}>
        <Text style={styles.titre} numberOfLines={2}>
          {titre}
        </Text>
        <Text style={styles.categorie} numberOfLines={1}>
          {categorie}
        </Text>
      </View>

      <Text style={[styles.statut, estComplet ? styles.complet : styles.disponible]}>
        {statutTexte}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 14,
    borderWidth: 1,
    borderColor: '#d0d7de',
    gap: 8,
  },
  cardPressed: {
    opacity: 0.85,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 8,
  },
  titre: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  categorie: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1e40af',
    backgroundColor: '#eff6ff',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    maxWidth: '45%',
  },
  statut: {
    fontSize: 14,
    fontWeight: '600',
  },
  complet: {
    color: '#b91c1c',
  },
  disponible: {
    color: '#15803d',
  },
});