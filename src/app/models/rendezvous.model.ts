export interface RendezVous {
  id: number;
  dateHeure: string;
  statut: number; // 0 = EnAttente, 1 = Confirmé, 2 = Annulé

  patientId: number;
  patientNom?: string; // si ton API ne renvoie pas le patient, on pourra le remplir manuellement

  receptionnisteId: number;
  receptionnisteNom?: string;

  medecinId?: number;
  medecinNom?: string;
}
