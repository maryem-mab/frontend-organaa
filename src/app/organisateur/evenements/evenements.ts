import { Component } from '@angular/core';
interface Evenement {
  nom: string;
  date: string;
  lieu: string;
}
@Component({
  selector: 'app-evenements',
  standalone: false,
  templateUrl: './evenements.html',
  styleUrl: './evenements.css'
})
export class Evenements {
evenements: Evenement[] = [
    { nom: 'Conférence Tech 2025', date: '2025-09-01', lieu: 'Tunis' },
    { nom: 'Atelier Innovation', date: '2025-10-15', lieu: 'Sfax' },
    { nom: 'Atelier d information', date: '2025-8-15', lieu: 'Sousse' },
    { nom: 'Conference Tech 2025', date: '2025-8-27', lieu: 'France' }

  ];

  creerEvenement() {
    alert('Formulaire création événement à implémenter');}
  

  modifierEvenement(e: Evenement) {
    alert('Modifier : ' + e.nom);
  }

  supprimerEvenement(e: Evenement) {
    this.evenements = this.evenements.filter(ev => ev !== e);
  }
}
