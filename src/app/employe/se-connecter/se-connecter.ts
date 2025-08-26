import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-se-connecter',
  standalone: false,
  templateUrl: './se-connecter.html',
  styleUrl: './se-connecter.css'
})
export class SeConnecter {
  nom: string = '';
  email: string = '';
  password: string = '';
  errorMessage: string = '';

  constructor(private router: Router) {}

  onSubmit() {
    const users = [
      { nom: 'maryem', email: 'maryemmabrouk@gmail.com', password: '123456', role: 'employe', route: '/employe/accueil-employe' },
      { nom: 'maryem', email: 'maryem@gmail.com', password: '123456', role: 'entreprise', route: '/entreprise/accueil-entreprise' },
      { nom: 'organa', email: 'organa@gmail.com', password: '123456', role: 'organisateur', route: '/organisateur/accueil' }
    ];

    // Vérifier si utilisateur existe
    const user = users.find(
      u => u.nom === this.nom && u.email === this.email && u.password === this.password
    );

    if (user) {
      localStorage.setItem('user', JSON.stringify({ email: user.email, role: user.role }));
      this.router.navigate([user.route]);
    } else {
      this.errorMessage = 'Nom, email ou mot de passe incorrect';
    }
  }
}  
