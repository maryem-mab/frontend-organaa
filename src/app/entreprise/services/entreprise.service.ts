import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class EntrepriseService {
  private apiUrl = 'http://localhost:8080/api/entreprises';

  constructor(private http: HttpClient) {}

  // Ajouter une entreprise
  ajouterEntreprise(entreprise: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/add`, entreprise);
  }

  // Récupérer toutes les entreprises
  getAllEntreprises(): Observable<any> {
    return this.http.get(`${this.apiUrl}/all`);
  }
}
