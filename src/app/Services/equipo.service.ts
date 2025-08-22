import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { appsettings } from '../Settings/appsettings';
import { Equipo } from '../Models/Equipos';

@Injectable({
  providedIn: 'root'
})
export class EquipoService {

  private http = inject(HttpClient);
  private apiUrl: string = appsettings.apiUrl + 'equipos';

  constructor() { }

  listaEquipos() {
    return this.http.get<Equipo[]>(this.apiUrl);
  }

  obtenerEquipo(id: number) {
    return this.http.get<Equipo>(`${this.apiUrl}/${id}`);
  }

  crearEquipo(objeto: Equipo) {
    return this.http.post<Equipo>(this.apiUrl, objeto);
  }

  editarEquipo(objeto: Equipo, id: number) {
    return this.http.put<Equipo>(`${this.apiUrl}/${id}`, objeto);
  }

  eliminarEquipo(id: number) {
    return this.http.delete<Equipo>(`${this.apiUrl}/${id}`);
  }
}
