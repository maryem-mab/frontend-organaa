import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-inscrire',
  standalone: false,
  templateUrl: './inscrire.html',
  styleUrl: './inscrire.css'
})
export class Inscrire {
router: any;
onSubmit(form: any) {
  if (form.valid) {
    console.log('Formulaire envoyé:', form.value);

    // redirection directe
    this.router.navigate(['/accueil']);
  }
}


}
