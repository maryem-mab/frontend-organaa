import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

// Import des composants du dossier entreprise
import { AccueilEntreprise } from './accueil-entreprise/accueil-entreprise';
import { AvisClient } from './avis-client/avis-client';
import { Evenements } from './evenements/evenements';
import { Reservations } from './reservations/reservations';


@NgModule({
  declarations: [
    AccueilEntreprise,
    Evenements,
    Reservations,
    AvisClient,
  ],
  imports: [
    CommonModule,
    FormsModule,   // ✅ pour ngModel / formulaires
    RouterModule 
  ]
})
export class EntrepriseModule { }
