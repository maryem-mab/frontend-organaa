import { Component } from '@angular/core';

@Component({
  selector: 'app-evenements',
  standalone: false,
  templateUrl: './evenements.html',
  styleUrl: './evenements.css'
})
export class Evenements {
events = [
    { nom: 'Événement 1', date: '2025-09-10', lieu: 'Sousse', description: 'Atelier networking', nbPlaces: 50, image: '' },
    { nom: 'Événement 2', date: '2025-10-05', lieu: 'Tunis', description: 'Conférence tech', nbPlaces: 100, image: '' },
    { nom: 'Événement 3', date: '2025-11-01', lieu: 'Monastir', description: 'Workshop entrepreneuriat', nbPlaces: 80, image: '' }
  ];

  reserver(event: any) {
    alert(`Réservation faite pour ${event.nom}`);
  }
}
