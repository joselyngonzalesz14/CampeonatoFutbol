import { Component, inject, OnInit, Input } from '@angular/core';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatButtonModule} from '@angular/material/button';
import {FormBuilder,FormGroup,ReactiveFormsModule} from '@angular/forms';
import { CampeonatoService } from '../../Services/campeonato.service';
import { Router } from '@angular/router';
import { Campeonato } from '../../Models/Campeonato';

@Component({
  selector: 'app-campeonato',
  standalone: true,
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    ReactiveFormsModule
  ],
  templateUrl: './campeonato.component.html',
  styleUrl: './campeonato.component.css'
})
export class CampeonatoComponent implements OnInit{

  @Input('id') id_campeonato!: number;

  private campeonatoServicio = inject(CampeonatoService);
  public formBuild = inject(FormBuilder);
  public formCampeonato:FormGroup = this.formBuild.group({
    nombre: [''],
    cantidad_equipos: [''],
    fecha_inicio: ['']
  });

  constructor(private router: Router) {

  }

  ngOnInit(): void {
    if (this.id_campeonato != 0) {
      this.campeonatoServicio.obtenerCampeonato(this.id_campeonato).subscribe({
        next: (data) => {
          this.formCampeonato.patchValue({
            nombre: data.nombre,
            cantidad_equipos: data.cantidad_equipos,
            fecha_inicio: data.fecha_inicio
          });
        },
        error: (err) => {
          console.log(err.message);
        }
      });
    }
  }

  guardar(){
    console.log('Guardando...');
    let objeto: Campeonato;
    if(this.id_campeonato == 0){
      // Crear: no enviar id_campeonato
      objeto = {
        nombre: this.formCampeonato.value.nombre,
        cantidad_equipos: this.formCampeonato.value.cantidad_equipos,
        fecha_inicio: this.formCampeonato.value.fecha_inicio
      };
      console.log('Objeto a guardar (crear):', objeto);
      this.campeonatoServicio.crearCampeonato(objeto).subscribe({
        next: (data: any) => {
          console.log('Respuesta crearCampeonato:', data);
          if(data && data.id_campeonato){
            this.router.navigate(['/']);
          }else{
            alert("Error al crear el campeonato");
          }
        },
        error: (err: any) => {
          console.log('Error crearCampeonato:', err.message);
        }
      });
    }else{
      // Editar: sí enviar id_campeonato
      objeto = {
        id_campeonato: this.id_campeonato,
        nombre: this.formCampeonato.value.nombre,
        cantidad_equipos: this.formCampeonato.value.cantidad_equipos,
        fecha_inicio: this.formCampeonato.value.fecha_inicio
      };
      console.log('Objeto a guardar (editar):', objeto);
      this.campeonatoServicio.editarCampeonato(objeto, this.id_campeonato).subscribe({
        next: (data: any) => {
          console.log('Respuesta editarCampeonato:', data);
          if(data && data.id_campeonato){
            this.router.navigate(['/']);
          }else{
            alert("Error al editar el campeonato");
          }
        },
        error: (err: any) => {
          console.log('Error editarCampeonato:', err.message);
        }
      });
    }

  }

  volver(){
    this.router.navigate(['/']);
  }

}
