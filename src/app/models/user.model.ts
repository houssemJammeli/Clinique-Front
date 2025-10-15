export interface User {
  id?: number;
  nom: string;
  prenom: string;
  email: string;
  password?: string;
  role: 'Admin' | 'Medecin' | 'Receptionniste' | 'Patient';
  token?: string;
}
