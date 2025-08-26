import { NgModule, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { SeConnecter } from './employe/se-connecter/se-connecter';
import { RouterModule } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { EmployeModule } from './employe/employe-module';
import { EntrepriseModule } from './entreprise/entreprise-module';
import { OrganisateurModule } from './organisateur/organisateur-module';

@NgModule({
  declarations: [
    App
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    EmployeModule,
    EntrepriseModule,
    OrganisateurModule,
     RouterModule.forRoot([
      { path: '', component: SeConnecter },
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
