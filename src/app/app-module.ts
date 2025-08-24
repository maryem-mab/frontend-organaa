import { NgModule, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { SeConnecter } from './employe/se-connecter/se-connecter';
import { MonAvis } from './employe/mon-avis/mon-avis';
import { RouterModule } from '@angular/router';
import { Evenement } from './employe/evenement/evenement';
import { AccueilEmploye } from './employe/accueil-employe/accueil-employe';
import { AccueilEntreprise } from './entreprise/accueil-entreprise/accueil-entreprise';
import { Evenements } from './entreprise/evenements/evenements';
import { Reservations } from './entreprise/reservations/reservations';
import { AvisClient } from './entreprise/avis-client/avis-client';
import { Inscrire } from './entreprise/inscrire/inscrire';
import { Accueil } from './organisateur/accueil/accueil';
import { Entreprises } from './organisateur/entreprises/entreprises';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [
    App,
    SeConnecter,
    MonAvis,
    Evenement,
    AccueilEmploye,
    AccueilEntreprise,
    Evenements,
    Reservations,
    AvisClient,
    Accueil,
    Entreprises,
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    Inscrire,
    FormsModule,
     RouterModule.forRoot([
      { path: '', component: SeConnecter },
      { path: 'monavis', component: MonAvis },
      { path: 'inscrire', component: Inscrire },
      { path: '', redirectTo: '/inscrire', pathMatch: 'full' }
    ])
  ],

  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideClientHydration(withEventReplay())
  ],
  bootstrap: [App]
})
export class AppModule { }
