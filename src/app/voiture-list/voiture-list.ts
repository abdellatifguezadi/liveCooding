import {Component, OnInit} from '@angular/core';
import {VoitureModel} from '../model/Voiture';
import {VoitureService} from '../service/voiture-service';
import {Voiture} from '../voiture/voiture';

@Component({
  selector: 'app-voiture-list',
  imports: [
    Voiture
  ],
  templateUrl: './voiture-list.html',
  styleUrl: './voiture-list.css',
})
export class VoitureList implements OnInit{

  voitureList : VoitureModel[] = [];

  constructor(private VoitureService : VoitureService) {
  }
    ngOnInit(): void {
       this.voitureList = this.VoitureService.getAllVoiture();
    }




}
