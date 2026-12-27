/** Les clients du garage et leur voiture : rubrique Clients et véhicules, et recherche par plaque au comptoir. */
/** `hist` : un passage terminé porte son montant, les autres disent où ils en sont. */
export type Client = { car: string; cl: string; plate: string; tel: string; km: string; since: string; ca: string; eng: string; hist: [quand: string, quoi: string, montant: string][] };

export const CLIENTS: Client[] = [
{ car: 'Super 5 Baccara', cl: 'Marin B.', plate: 'AB-123-CD', tel: '06 •• •• •• 12', km: '142 300 km', since: '2023', ca: '6 150 €', eng: '1.4 essence', hist: [['2 déc. 2026', 'Rénovation : train AR, bas de caisse, plancher', 'en cours'], ['16 nov. 2026', 'Pneumatiques', '420 €'], ['19 oct. 2026', 'Entretien moteur et freins AR', '1 270 €'], ['mars 2023', 'Révision et courroie de distribution', '540 €']] },
{ car: '205 GTI 1.6', cl: 'Julien R.', plate: 'EF-456-GH', tel: '06 •• •• •• 48', km: '187 900 km', since: '2025', ca: '3 900 €', eng: '1.6 XU5J', hist: [['28 nov. 2026', 'Réfection culasse et joint', 'en cours'], ['juin 2025', 'Embrayage', '1 300 €']] },
{ car: '2CV 6 Spécial', cl: 'Claire M.', plate: 'IJ-789-KL', tel: '07 •• •• •• 03', km: '61 200 km', since: '2024', ca: '12 400 €', eng: '602 cm³', hist: [['oct. 2026', 'Peinture complète vert Bambou', 'en cours'], ['mai 2024', 'Châssis galvanisé', '2 600 €']] },
{ car: 'Golf GTI I', cl: 'Hélène D.', plate: 'MN-012-OP', tel: '06 •• •• •• 77', km: '203 400 km', since: '2026', ca: '11 200 €', eng: '1.6 EG', hist: [['nov. 2026', 'Réfection moteur complète', 'attente pièces']] },
{ car: '4L GTL', cl: 'Patrick L.', plate: 'QR-345-ST', tel: '06 •• •• •• 90', km: '84 312 km', since: '2022', ca: '7 800 €', eng: '1.1 Cléon', hist: [['7 déc. 2026', 'Remise en route', 'en cours'], ['2024', 'Freins et amortisseurs', '980 €'], ['2022', 'Achat conseillé par l’atelier', '–']] },
{ car: 'Supercinq GT Turbo', cl: 'Sophie T.', plate: 'UV-678-WX', tel: '07 •• •• •• 25', km: '128 450 km', since: 'déc. 2026', ca: '–', eng: '1.4 Turbo', hist: [['8 déc. 2026', 'Réception prévue, devis initial en brouillon', 'à venir']] }
];
