import { Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';
import { FormularioRescate } from './components/formulario-rescate/formulario-rescate';
import { ListaRescates } from './components/lista-rescates/lista-rescates';

export const routes: Routes = [
  { path: '', component: Dashboard },
  { path: 'dashboard', component: Dashboard },
  { path: 'registrar-rescate', component: FormularioRescate },
  { path: 'lista-rescates', component: ListaRescates },
  { path: '**', redirectTo: '' }
];
