import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MedecinService {
  private baseUrl = 'https://localhost:7012/api/Medecin';
  constructor(private http: HttpClient) {}
  getAll() {
    return this.http.get<any>(this.baseUrl);
  }
}
