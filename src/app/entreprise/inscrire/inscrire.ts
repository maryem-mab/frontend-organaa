import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
@Component({
  selector: 'app-inscrire',
  templateUrl: './inscrire.html',
  styleUrls: ['./inscrire.css']
})
export class Inscrire {
   router: any;
   onSubmit(form: NgForm) {
    if (form.valid) {
      // Traitement de l'inscription
      console.log('Formulaire valide', form.value);
alert('Inscription réussie! (simulation)');
      this.router.navigate(['/accueil-entreprise']);
    } else {
      // Marquer tous les champs comme touchés pour afficher les erreurs
      Object.keys(form.controls).forEach(key => {
        form.controls[key].markAsTouched();
      });
    }
  }
}
