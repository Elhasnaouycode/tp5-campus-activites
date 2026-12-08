export type Activite = {
  id: string;
  titre: string;
  categorie: string;
  lieu: string;
  description: string;
  capacite: number;
  inscrits: number;
};

export const activites: Activite[] = [
  { id: 'a1', titre: 'Atelier Expo', categorie: 'atelier', lieu: 'Salle A1', description: 'Découvrir Expo et lancer sa première application mobile.', capacite: 12, inscrits: 9 },
  { id: 'a2', titre: 'Initiation Git', categorie: 'atelier', lieu: 'Salle B2', description: 'Les bases de Git : commit, branche et dépôt distant.', capacite: 18, inscrits: 18 },
  { id: 'a3', titre: 'Conférence IA', categorie: 'conference', lieu: 'Amphi 1', description: "Panorama de l'intelligence artificielle et de ses usages.", capacite: 60, inscrits: 45 },
  { id: 'a4', titre: 'Visite laboratoire', categorie: 'visite', lieu: 'Bloc des laboratoires', description: 'Visite guidée des laboratoires de la faculté.', capacite: 15, inscrits: 12 },
  { id: 'a5', titre: 'UX mobile', categorie: 'atelier', lieu: 'Salle C3', description: "Principes de conception d'interfaces mobiles lisibles.", capacite: 20, inscrits: 11 },
  { id: 'a6', titre: 'Forum stages', categorie: 'forum', lieu: 'Hall principal', description: 'Rencontre avec des entreprises qui proposent des stages.', capacite: 80, inscrits: 70 },
];

export const restantes = (a: Activite) => a.capacite - a.inscrits;