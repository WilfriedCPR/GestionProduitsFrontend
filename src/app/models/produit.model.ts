export interface Produit {
  id?: number;
  nom: string;
  prix: number;
  detailProduit?: {
    description: string;
  };
  fournisseurId?: number;
  categories?: { id: number; nom: string }[];
}
