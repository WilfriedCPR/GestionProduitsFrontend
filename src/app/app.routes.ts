import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'produits',
    loadComponent: () =>
      import('./composants/produit/liste-produits/liste-produits.component').then(m => m.ListeProduitsComponent)
  },
  {
    path: 'ajouter-produit',
    loadComponent: () =>
      import('./composants/produit/formulaire-produit/formulaire-produit.component').then(m => m.FormulaireProduitComponent)
  },
  {
    path: 'modifier-produit/:id',
    loadComponent: () =>
      import('./composants/produit/formulaire-produit/formulaire-produit.component').then(m => m.FormulaireProduitComponent)
  },
  { path: '', redirectTo: 'produits', pathMatch: 'full' }
];