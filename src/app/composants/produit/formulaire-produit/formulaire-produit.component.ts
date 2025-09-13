import { Component , OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ProduitService } from '../../../services/produit.service';
import { FournisseurService } from '../../../services/fournisseur.service';
import { CategorieService } from '../../../services/categorie.service';
import { Produit } from '../../../models/produit.model';
import { Fournisseur } from '../../../models/fournisseur.model';
import { Categorie } from '../../../models/categorie.model';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-formulaire-produit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './formulaire-produit.component.html',
  styleUrls: ['./formulaire-produit.component.scss']
})
export class FormulaireProduitComponent implements OnInit{
  produitForm: FormGroup;
  fournisseurs: Fournisseur[] = [];
  categories: Categorie[] = [];
  successMessage = '';
  loading = false;
  produitId?: number;

  constructor(
    private fb: FormBuilder,
    private produitService: ProduitService,
    private fournisseurService: FournisseurService,
    private categorieService: CategorieService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.produitForm = this.fb.group({
      nom: ['', Validators.required],
      prix: [null, [Validators.required, Validators.min(1)]],
      description: [''],
      fournisseurId: [null, Validators.required],
      categorieIds: [[]]
    });
  }

ngOnInit(): void {
  console.log('Formulaire initialisé');

  this.fournisseurService.getFournisseurs().subscribe(data => this.fournisseurs = data);
  this.categorieService.getCategories().subscribe(data => this.categories = data);

  this.produitId = Number(this.route.snapshot.paramMap.get('id'));
  if (this.produitId) {
    this.produitService.getProduitById(this.produitId).subscribe(produit => {
      this.produitForm.patchValue({
        nom: produit.nom,
        prix: produit.prix,
        description: produit.detailProduit?.description,
        fournisseurId: produit.fournisseurId,
        categorieIds: produit.categories?.map(c => c.id)
      });
    });
  }
}

  onSubmit(): void {
    if (this.produitForm.invalid) return;

    const produit: Produit = {
      nom: this.produitForm.value.nom,
      prix: this.produitForm.value.prix,
      detailProduit: { description: this.produitForm.value.description },
      fournisseurId: this.produitForm.value.fournisseurId,
      categories: this.produitForm.value.categorieIds.map((id: number) => ({ id, nom: '' }))
    };

    this.loading = true;

    const action = this.produitId
      ? this.produitService.modifierProduit(this.produitId, produit)
      : this.produitService.ajouterProduit(produit);

    action.subscribe({
      next: () => {
        this.successMessage = this.produitId
          ? '✅ Produit modifié avec succès !'
          : '✅ Produit ajouté avec succès !';
        this.produitForm.reset();
        this.loading = false;
        setTimeout(() => this.router.navigate(['/produits']), 1500);
      },
      error: () => {
        this.successMessage = '❌ Erreur lors de l’enregistrement.';
        this.loading = false;
      }
    });
  }
}