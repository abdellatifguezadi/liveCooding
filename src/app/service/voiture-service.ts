import { Injectable } from '@angular/core';
import {VoitureModel} from '../model/Voiture';

@Injectable({
  providedIn: 'root',
})
export class VoitureService {

   voitures: VoitureModel[] = [
    {
      id: '1',
      marque: 'Toyota',
      modele: 'Corolla',
      prix: 18000,
      disponibilite: true,
      carburant: 'essence',
      deteDeMiseEnVente: new Date('2022-03-15')
    },
    {
      id: '2',
      marque: 'Volkswagen',
      modele: 'Golf',
      prix: 22000,
      disponibilite: true,
      carburant: 'desiel',
      deteDeMiseEnVente: new Date('2021-06-10')
    },
    {
      id: '3',
      marque: 'Tesla',
      modele: 'Model 3',
      prix: 42000,
      disponibilite: false,
      carburant: 'electrique',
      deteDeMiseEnVente: new Date('2023-01-05')
    },
    {
      id: '4',
      marque: 'Toyota',
      modele: 'Prius',
      prix: 30000,
      disponibilite: true,
      carburant: 'hybride',
      deteDeMiseEnVente: new Date('2020-09-20')
    },
    {
      id: '5',
      marque: 'Dacia',
      modele: 'Sandero',
      prix: 14000,
      disponibilite: true,
      carburant: 'essence',
      deteDeMiseEnVente: new Date('2019-11-01')
    }
  ];


   constructor() {
   }

   getAllVoiture() : VoitureModel[]{
     return this.voitures;
  }
}
