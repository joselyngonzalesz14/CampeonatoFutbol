import { InicioComponent } from './Pages/inicio/inicio.component';
import { CampeonatoComponent } from './Pages/campeonato/campeonato.component';
import { EquipoComponent } from './Pages/equipo/equipo.component';

export const routes = [
  { path: '', component: InicioComponent },
  { path: 'inicio', component: InicioComponent },
  { path: 'campeonatos/:id', component: CampeonatoComponent },
  { path: 'equipos/:id', component: EquipoComponent }
];
