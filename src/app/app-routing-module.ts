import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SeConnecter } from './employe/se-connecter/se-connecter';
import { MonAvis } from './employe/mon-avis/mon-avis';
import { Evenement } from './employe/evenement/evenement';
import { AccueilEmploye } from './employe/accueil-employe/accueil-employe';
import { AccueilEntreprise } from './entreprise/accueil-entreprise/accueil-entreprise';
const routes: Routes = [
  { path: 'se-connecter', component: SeConnecter },
  { path: 'evenement', component: Evenement },
  { path: 'mon-avis', component: MonAvis },
  { path: '', redirectTo: '/se-connecter', pathMatch: 'full' }, // page par défaut
  { path: 'accueil-employe', component: AccueilEmploye },
  { path: 'entreprise/accueil-entreprise', component: AccueilEntreprise } // <-- ici

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
