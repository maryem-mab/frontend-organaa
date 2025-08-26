import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Employe
import { AccueilEmploye } from './employe/accueil-employe/accueil-employe';
import { SeConnecter } from './employe/se-connecter/se-connecter';
import { MonAvis } from './employe/mon-avis/mon-avis';
import { Evenement as EvenementEmploye } from './employe/evenement/evenement';

// Entreprise
import { AccueilEntreprise } from './entreprise/accueil-entreprise/accueil-entreprise';
import { Evenements as EvenementsEntreprise } from './entreprise/evenements/evenements';
import { Reservations } from './entreprise/reservations/reservations';
import { AvisClient } from './entreprise/avis-client/avis-client';

// Organisateur
import { Accueil } from './organisateur/accueil/accueil';
import { Entreprises } from './organisateur/entreprises/entreprises';
import { Evenements as EvenementsOrganisateur } from './organisateur/evenements/evenements';
import { CreeEntreprises } from './organisateur/cree-entreprises/cree-entreprises';
import { CreeEvenements } from './organisateur/cree-evenements/cree-evenements';
import { Inscrire } from './entreprise/inscrire/inscrire';

const routes: Routes = [
  // Employé
  { path: 'employe/accueil-employe', component: AccueilEmploye },
  { path: 'employe/se-connecter', component: SeConnecter },
  { path: 'employe/mon-avis', component: MonAvis },
  { path: 'employe/evenement', component: EvenementEmploye },

  // Entreprise
  { path: 'entreprise/accueil-entreprise', component: AccueilEntreprise },
  { path: 'entreprise/evenements', component: EvenementsEntreprise },
  { path: 'entreprise/reservations', component: Reservations },
  { path: 'entreprise/avis-client', component: AvisClient },
  { path: 'entreprise/inscrire', component: Inscrire},
  // Organisateur
  { path: 'organisateur/accueil', component: Accueil },
  { path: 'organisateur/entreprises', component: Entreprises },
  { path: 'organisateur/evenements', component: EvenementsOrganisateur },
  { path: 'organisateur/cree-entreprises', component: CreeEntreprises },
  { path: 'organisateur/cree-evenements', component: CreeEvenements },

  // Redirection par défaut
  { path: '', redirectTo: 'organisateur/accueil', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
