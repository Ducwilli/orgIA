export type Categorie = "cours" | "travail" | "sport" | "perso";

export type Evenement = {
  id: number;
  titre: string;
  debut: string;
  fin: string;
  categorie: Categorie;
  lieu?: string;
};