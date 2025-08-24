import { Component } from '@angular/core';
interface Entreprise {
  nom: string;
  email: string;
  telephone: string;
  statut: string;
}
@Component({
  selector: 'app-entreprises',
  standalone: false,
  templateUrl: './entreprises.html',
  styleUrl: './entreprises.css'
})
export class Entreprises {
 entreprises: Entreprise[] = [
    { nom: 'Tech Corp', email: 'contact@techcorp.com', telephone: '123456789', statut: 'Active' },
    { nom: 'Business SA', email: 'info@business.com', telephone: '987654321', statut: 'Inactive' }
  ];
  ajouterEntreprise() {
    alert('Formulaire ajout entreprise à implémenter');
  }

  modifierEntreprise(e: Entreprise) {
    alert('Modifier : ' + e.nom);
  }

  supprimerEntreprise(e: Entreprise) {
    this.entreprises = this.entreprises.filter(ent => ent !== e);
  }
}

