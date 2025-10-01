import { Routes } from '@angular/router';
// import { HomeComponent } from './home.component';
// Importar componentes de edición y selección
export { TeamEditorComponent } from './components/team-editor/team-editor.component';
export { PlayerEditorComponent } from './components/player-editor/player-editor.component';

export const routes: Routes = [
	{ path: '', loadComponent: () => import('./home.component').then(m => m.HomeComponent) },
	{ path: 'seleccion-equipo', loadComponent: () => import('./components/team-selection/team-selection.component').then(m => m.TeamSelectionComponent) },
	{ path: 'jugar', loadComponent: () => import('./components/game/game.component').then(m => m.GameComponent) },
	{ path: 'editar-equipos', loadComponent: () => import('./components/team-editor/team-editor.component').then(m => m.TeamEditorComponent) },
	{ path: 'editar-jugadores', loadComponent: () => import('./components/player-editor/player-editor.component').then(m => m.PlayerEditorComponent) }
];
