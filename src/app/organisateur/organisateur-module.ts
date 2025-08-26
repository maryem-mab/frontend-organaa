import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

// Import des composants de la partie organisateur
import { Accueil } from './accueil/accueil';
import { Entreprises } from './entreprises/entreprises';
import { Evenements } from './evenements/evenements';
import { CreeEvenements } from './cree-evenements/cree-evenements';
import { CreeEntreprises } from './cree-entreprises/cree-entreprises';
import { Statistiques } from './statistiques/statistiques';


@NgModule({
  declarations: [
    Accueil,
    Entreprises,
    Evenements,
    CreeEvenements,
    CreeEntreprises,
    Statistiques
  ],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ReactiveFormsModule
  ]
})
export class OrganisateurModule { }
