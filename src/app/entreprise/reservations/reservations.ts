import { Component } from '@angular/core';

@Component({
  selector: 'app-reservations',
  standalone: false,
  templateUrl: './reservations.html',
  styleUrl: './reservations.css'
})
export class Reservations {
reservations = [
    { 
      nom: 'Événement 1', 
      date: '2025-09-10', 
      lieu: 'Tunis', 
      organisateur: 'Entreprise A', 
      nbPlaces: 120, 
      statut: 'Approuvé' 
    },
    { 
      nom: 'Événement 2', 
      date: '2025-10-05', 
      lieu: 'Sousse', 
      organisateur: 'Entreprise B', 
      nbPlaces: 80, 
      statut: 'En attente' 
    },
    { 
      nom: 'Événement 3', 
      date: '2025-11-01', 
      lieu: 'Sfax', 
      organisateur: 'Entreprise C', 
      nbPlaces: 50, 
      statut: 'Refusé' 
    }
  ];

  toggle(res: any) {
    if (res.statut === 'Approuvé') {
      res.statut = 'Refusé';
    } else if (res.statut === 'Refusé') {
      res.statut = 'En attente';
    } else {
      res.statut = 'Approuvé';
    }
  }
}
