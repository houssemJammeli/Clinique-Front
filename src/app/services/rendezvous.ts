import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Rendezvous {
  private baseUrl = 'https://localhost:7012/api/RendezVous';

  constructor(private http: HttpClient) {}

  getAll() {
    return this.http.get<any[]>(this.baseUrl);
  }

  getById(id: number) {
    return this.http.get<any>(`${this.baseUrl}/${id}`);
  }

  create(rdv: any) {
  return this.http.post('https://localhost:7012/api/RendezVous', rdv, {
    headers: { 'Content-Type': 'application/json' }
  });
}

  update(id: number, rdv: any) {
    return this.http.put(`${this.baseUrl}/${id}`, rdv);
  }

  delete(id: number) {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }

  getByPatient(patientId: number) {
    return this.http.get<any[]>(`${this.baseUrl}/patient/${patientId}`);
  }

  getByMedecin(medecinId: number): Observable<any[]> {
  return this.http.get<any[]>(`${this.baseUrl}/medecin/${medecinId}`);
}

updateStatut(id: number, statut: number) {
  return this.http.put(`${this.baseUrl}/${id}/statut`, statut);
}

}
