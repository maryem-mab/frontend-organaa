import { Component } from '@angular/core';

@Component({
  selector: 'app-evenement',
  standalone: false,
  templateUrl: './evenement.html',
  styleUrl: './evenement.css'
})
export class Evenement {
events = [
    { id: 1, name: 'Conférence Tech 2025', place: 'Tunis', description: 'Une conférence sur les nouvelles technologies.', nbPlaces: 50, registered: false },
    { id: 2, name: 'Atelier Design UX', place: 'Sfax', description: 'Atelier pratique pour apprendre le design UX.', nbPlaces: 30, registered: false },
    { id: 3, name: 'Séminaire Marketing', place: 'Sousse', description: 'Techniques avancées en marketing digital.', nbPlaces: 40, registered: false },
    { id: 4, name: 'Hackathon Startups', place: 'Tunis', description: 'Compétition de 48h pour créer des projets innovants.', nbPlaces: 60, registered: false }
  ];




  register(event: any) {
    event.registered = true;
    alert(`✅ Vous êtes inscrit à l'événement : ${event.name}`);
  }
}
