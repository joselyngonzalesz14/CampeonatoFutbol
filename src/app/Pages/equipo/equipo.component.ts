import { Component, inject, OnInit, Input } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { EquipoService } from '../../Services/equipo.service';
import { Router } from '@angular/router';
import { Equipo } from '../../Models/Equipos';
import { CampeonatoService } from '../../Services/campeonato.service';
import { Campeonato } from '../../Models/Campeonato';
import { MatSelectModule } from '@angular/material/select';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-equipo',
  standalone: true,
  imports: [
    CommonModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    ReactiveFormsModule,
    MatSelectModule
  ],
  templateUrl: './equipo.component.html',
  styleUrl: './equipo.component.css'
})
export class EquipoComponent implements OnInit {
  public listaCampeonatos: Campeonato[] = [];
  private campeonatoServicio = inject(CampeonatoService);

  @Input('id') id_equipo!: number;

  private equipoServicio = inject(EquipoService);
  public formBuild = inject(FormBuilder);
  public formEquipo: FormGroup = this.formBuild.group({
    nombre: [''],
    representante: [''],
    fecha_creacion: [''],
    id_campeonato: ['']
  });

  constructor(private router: Router) {}

  ngOnInit(): void {
    if (this.id_equipo != 0) {
      this.equipoServicio.obtenerEquipo(this.id_equipo).subscribe({
        next: (data) => {
          this.formEquipo.patchValue({
            nombre: data.nombre,
            representante: data.representante,
            fecha_creacion: data.fecha_creacion,
            id_campeonato: data.id_campeonato
          });
        },
        error: (err) => {
          console.log(err.message);
        }
      });
    }
    this.campeonatoServicio.listaCampeonatos().subscribe({
      next: (data) => {
        this.listaCampeonatos = data;
      },
      error: (err) => {
        console.log(err.message);
      }
    });
  }

  guardar() {
    console.log('Guardando...');
    let objeto: Equipo;
    if (this.id_equipo == 0) {
      // Crear: no enviar id_equipo
      objeto = {
        nombre: this.formEquipo.value.nombre,
        representante: this.formEquipo.value.representante,
        fecha_creacion: this.formEquipo.value.fecha_creacion,
        id_campeonato: this.formEquipo.value.id_campeonato
      };
      console.log('Objeto a guardar (crear):', objeto);
      this.equipoServicio.crearEquipo(objeto).subscribe({
        next: (data: any) => {
          console.log('Respuesta crearEquipo:', data);
          if (data && data.id_equipo) {
            this.router.navigate(['/']);
          } else {
            alert('Error al crear el equipo');
          }
        },
        error: (err: any) => {
          console.log('Error crearEquipo:', err.message);
        }
      });
    } else {
      // Editar: sí enviar id_equipo
      objeto = {
        id_equipo: this.id_equipo,
        nombre: this.formEquipo.value.nombre,
        representante: this.formEquipo.value.representante,
        fecha_creacion: this.formEquipo.value.fecha_creacion,
        id_campeonato: this.formEquipo.value.id_campeonato
      };
      console.log('Objeto a guardar (editar):', objeto);
      this.equipoServicio.editarEquipo(objeto, this.id_equipo).subscribe({
        next: (data: any) => {
          console.log('Respuesta editarEquipo:', data);
          if (data && data.id_equipo) {
            this.router.navigate(['/']);
          } else {
            alert('Error al editar el equipo');
          }
        },
        error: (err: any) => {
          console.log('Error editarEquipo:', err.message);
        }
      });
    }
  }

  volver() {
    this.router.navigate(['/']);
  }
}
