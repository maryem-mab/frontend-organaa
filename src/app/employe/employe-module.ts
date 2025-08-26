import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

// Import des composants du dossier employe
import { AccueilEmploye } from './accueil-employe/accueil-employe';
import { Evenement } from './evenement/evenement';
import { MonAvis } from './mon-avis/mon-avis';
import { SeConnecter } from './se-connecter/se-connecter';
import { Inscrire } from '../entreprise/inscrire/inscrire';



@NgModule({
  declarations: [
    AccueilEmploye,
    Evenement,
    MonAvis,
    SeConnecter,
    Inscrire
  ],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule
  ],
  exports: [
    // AccueilEmploye,
    // Evenement,
    // MonAvis,
    // SeConnecter
  ]
})
export class EmployeModule { }
