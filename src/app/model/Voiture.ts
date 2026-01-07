
export interface VoitureModel{
  id : string;
  marque : string;
  modele : string;
  prix : number;
  disponibilite : boolean;
  carburant : "desiel" | "essence" | "hybride" | "electrique";
  deteDeMiseEnVente : Date;
}

