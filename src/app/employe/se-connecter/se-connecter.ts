import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-se-connecter',
  standalone: false,
  templateUrl: './se-connecter.html',
  styleUrl: './se-connecter.css'
})
export class SeConnecter  {
  nom: string = '';
  email: string = '';
  password: string = '';
  errorMessage: string = '';

  constructor(private router: Router) {}
onSubmit() {
    // Vérification simple avec ton compte
    if ( this.nom === 'maryem mabrouk' && this.email === 'maryemmab48@gmail.com' && this.password === '123456') {
      // Sauvegarde du user (optionnel)
      localStorage.setItem('user', JSON.stringify({ email: this.email }));
      // Redirection vers la page Employe
      this.router.navigate(['/accueil-employe']); // remplacer par ta route exacte
    } else {
      this.errorMessage = 'Email ou mot de passe incorrect';
    }
  }
}
  
