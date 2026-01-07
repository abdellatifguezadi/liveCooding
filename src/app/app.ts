import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Navbar} from './component/navbar/navbar';
import {VoitureList} from './voiture-list/voiture-list';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, VoitureList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('liveCooding');
}
