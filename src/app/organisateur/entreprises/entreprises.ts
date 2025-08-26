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
    { nom: 'Business SA', email: 'info@business.com', telephone: '987654321', statut: 'Inactive' },
    { nom: 'MediCare Plus', email: 'service@medicare.com', telephone: '+216 73 999 888', statut: 'Active' },
    { nom: 'Foodies SARL', email: 'hello@foodies.tn', telephone: '+216 74 777 222', statut: 'Suspendue' },
    { nom: 'EduLearn', email: 'support@edulearn.com', telephone: '+216 75 321 654', statut: 'Active' }
  ];
  ajouterEntreprise() {
    alert('Formulaire ajout entreprise à implémenter');
  }

  AccepterEntreprise(e: Entreprise) {
    alert('Accepter : ' + e.nom);
  }

  supprimerEntreprise(e: Entreprise) {
    this.entreprises = this.entreprises.filter(ent => ent !== e);
  }
}


