import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { appsettings } from '../Settings/appsettings';
import { Campeonato } from '../Models/Campeonato';

@Injectable({
  providedIn: 'root'
})
export class CampeonatoService {

  private http = inject(HttpClient);
  private apiUrl:string = appsettings.apiUrl + "campeonatos";

  constructor() { }

  listaCampeonatos() {
    return this.http.get<Campeonato[]>(this.apiUrl);
  }

  obtenerCampeonato(id:number) {
    return this.http.get<Campeonato>(`${this.apiUrl}/${id}`);
  }

  crearCampeonato(objeto:Campeonato){
    return this.http.post<Campeonato>(this.apiUrl, objeto);
  }

  editarCampeonato(objeto:Campeonato, id:number){
    return this.http.put<Campeonato>(`${this.apiUrl}/${id}`, objeto);
  }

  eliminarCampeonato(id:number) {
    return this.http.delete<Campeonato>(`${this.apiUrl}/${id}`);
  }
}

