import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Rescate {
  id?: string;
  titulo: string;
  descripcion: string;
  categoria: string;
  urgencia: string;
  estado: string;
}

@Injectable({
  providedIn: 'root'
})
export class RescateService {
  private http = inject(HttpClient);
  private apiUrl = 'https://rescates-backend.onrender.com/rescates';

  listar(): Observable<Rescate[]> {
    return this.http.get<Rescate[]>(this.apiUrl);
  }

  obtener(id: string): Observable<Rescate> {
    return this.http.get<Rescate>(`${this.apiUrl}/${id}`);
  }

  crear(rescate: Rescate): Observable<Rescate> {
    return this.http.post<Rescate>(this.apiUrl, rescate);
  }

  actualizar(id: string, rescate: Rescate): Observable<Rescate> {
    return this.http.put<Rescate>(`${this.apiUrl}/${id}`, rescate);
  }

  eliminar(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
