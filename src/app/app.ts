// src/app/app.ts — utiliser le Layout comme composant racine
import { Component } from '@angular/core';
import { Layout } from './shared/layout/layout';

@Component({
  selector: 'app-root',
  standalone: true,
  // On importe uniquement Layout : il contient RouterOutlet
  imports: [Layout],
  // Le template appelle simplement <app-layout>
  template: '<app-layout></app-layout>',
})
export class App {}
