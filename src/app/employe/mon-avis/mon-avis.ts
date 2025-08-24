import { Component } from '@angular/core';

@Component({
  selector: 'app-mon-avis',
  standalone: false,
  templateUrl: './mon-avis.html',
  styleUrl: './mon-avis.css'
})
export class MonAvis {
stars = [1, 2, 3, 4, 5];
  selectedStars = 0;
  avisText = '';

  selectStar(star: number) {
    this.selectedStars = star;
  }

  ajouterAvis() {
    if (this.avisText.trim()) {
      alert(`Votre avis : "${this.avisText}" (${this.selectedStars} étoiles)`);
      this.avisText = '';
      this.selectedStars = 0;
    } else {
      alert('Veuillez écrire un avis avant de soumettre.');
    }
  }
}
