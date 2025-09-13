import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Fournisseur } from '../models/fournisseur.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class FournisseurService {
  private apiUrl = 'http://localhost:8084/api/fournisseurs';

  constructor(private http: HttpClient) {}

  getFournisseurs(): Observable<Fournisseur[]> {
    return this.http.get<Fournisseur[]>(this.apiUrl);
  }
}