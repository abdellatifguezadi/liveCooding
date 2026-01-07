import {Component, Input} from '@angular/core';
import {VoitureModel} from '../model/Voiture';
import {NgClass} from '@angular/common';

@Component({
  selector: 'app-voiture',
  imports: [NgClass],
  templateUrl: './voiture.html',
  styleUrl: './voiture.css',
})
export class Voiture {
  @Input() voiture! : VoitureModel;
}
