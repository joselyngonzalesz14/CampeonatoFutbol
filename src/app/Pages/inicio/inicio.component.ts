import { Component, inject } from '@angular/core';
import {MatCardModule} from '@angular/material/card';
import {MatTableModule} from '@angular/material/table';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import { CampeonatoService } from '../../Services/campeonato.service';
import { Campeonato } from '../../Models/Campeonato';
import { Equipo } from '../../Models/Equipos';
import { EquipoService } from '../../Services/equipo.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [
    MatCardModule,
    MatTableModule,
    MatIconModule,
    MatButtonModule
  ],
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.css'
})
export class InicioComponent {
  nuevoEquipo() {
    this.router.navigate(['/equipos', 0]);
  }

  editarEquipo(objeto: Equipo) {
    this.router.navigate(['/equipos', objeto.id_equipo]);
  }

  eliminarEquipo(objeto: Equipo) {
    if (confirm('Desea eliminar el equipo ' + objeto.nombre + '?')) {
      if (objeto.id_equipo !== undefined) {
        this.equipoServicio.eliminarEquipo(objeto.id_equipo).subscribe({
          next: (_data: any) => {
            this.obtenerEquipos();
          },
          error: (err: any) => {
            console.log(err.message);
          }
        });
      } else {
        alert('No se puede eliminar: id_equipo indefinido');
      }
    }
  }
  private campeonatoServicio = inject(CampeonatoService);
  private equipoServicio = inject(EquipoService);
  public listaCampeonatos: Campeonato[] = [];
  public listaEquipos: Equipo[] = [];
  public displayedColumns: string[] = ['id_campeonato', 'nombre', 'cantidad_equipos', 'fecha_inicio', 'acciones'];
  public displayedColumnsEquipos: string[] = ['id_equipo', 'nombre', 'representante', 'fecha_creacion', 'id_campeonato', 'acciones'];
  obtenerCampeonatos() {
      this.campeonatoServicio.listaCampeonatos().subscribe({
        next: (data) => {
          if (data.length > 0) {
            this.listaCampeonatos = data;
          }
        },
        error: (err) => {
          console.log(err.message);
        }
      });
  }

    obtenerEquipos() {
      this.equipoServicio.listaEquipos().subscribe({
        next: (data) => {
          if (data.length > 0) {
            this.listaEquipos = data;
          }
        },
        error: (err) => {
          console.log(err.message);
        }
      });
    }
  
  constructor(private router: Router) {
    this.obtenerCampeonatos();
    this.obtenerEquipos();
  }

  nuevo(){
    this.router.navigate(['/campeonatos',0]);
  }

  editar(objeto: Campeonato){
    this.router.navigate(['/campeonatos', objeto.id_campeonato]);
  }

  eliminar(objeto: Campeonato){
    if(confirm("Desea eliminar el campeonato " + objeto.nombre + "?")) {
      if (objeto.id_campeonato !== undefined) {
        this.campeonatoServicio.eliminarCampeonato(objeto.id_campeonato).subscribe({
          next: (_data: any) => {
            this.obtenerCampeonatos();
          },
          error: (err: any) => {
            console.log(err.message);
          }
        });
      } else {
        alert('No se puede eliminar: id_campeonato indefinido');
      }
    }
  }
}
