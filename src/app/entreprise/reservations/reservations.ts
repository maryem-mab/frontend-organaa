import { Component } from '@angular/core';

@Component({
  selector: 'app-reservations',
  standalone: false,
  templateUrl: './reservations.html',
  styleUrl: './reservations.css'
})
export class Reservations {
reservations = [
    { nom: 'Événement 1', date: '2025-09-10', statut: 'Confirmé' },
    { nom: 'Événement 2', date: '2025-10-05', statut: 'En attente' },
    { nom: 'Événement 3', date: '2025-11-01', statut: 'Annulé' }
  ];

  toggle(res: any) {
    res.statut = res.statut === 'Confirmé' ? 'Annulé' : 'Confirmé';
  }
}
