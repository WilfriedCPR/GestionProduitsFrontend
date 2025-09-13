import { Component } from '@angular/core';
import { ProduitService } from '../../../services/produit.service';
import { Produit } from '../../../models/produit.model';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-liste-produits',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './liste-produits.component.html',
  styleUrls: ['./liste-produits.component.scss']
})
export class ListeProduitsComponent {
  produits: Produit[] = [];

  constructor(private produitService: ProduitService, private router: Router) {}

  ngOnInit(): void {
    this.produitService.getProduits().subscribe(data => this.produits = data);
  }

  supprimer(id: number): void {
    this.produitService.supprimerProduit(id).subscribe(() => {
      this.produits = this.produits.filter(p => p.id !== id);
    });
  }

  modifier(id: number): void {
    this.router.navigate(['/modifier-produit', id]);
  }
}