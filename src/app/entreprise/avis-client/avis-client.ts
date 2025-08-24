import { Component } from '@angular/core';

@Component({
  selector: 'app-avis-client',
  standalone: false,
  templateUrl: './avis-client.html',
  styleUrl: './avis-client.css'
})
export class AvisClient {
avisList = [
    { user: 'Ahmed', commentaire: 'Super organisation !', note: 5 },
    { user: 'Mouna', commentaire: 'Événement intéressant, mais salle trop petite.', note: 3 },
    { user: 'Sami', commentaire: 'Très bonne expérience, je recommande.', note: 4 }
  ];
}
