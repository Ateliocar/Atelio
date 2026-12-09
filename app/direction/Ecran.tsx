// @ts-nocheck
"use client";
// Écran généré depuis la maquette (maquette/Direction.html) par scripts/convertir-maquette.mjs.
// On peut maintenant le modifier à la main : c'est du React normal.
import { Fragment } from "react";
import { DCLogic, sx, list } from "@/lib/dc";
import { css } from "./styles";

class Component extends DCLogic {
goSec(id) {
this.setState({ sec: id });
const up = () => { try { window.scrollTo({ top: 0, behavior: 'smooth' }); document.querySelectorAll('*').forEach(el => { if (!el.closest('nav') && el.scrollTop > 0 && el.scrollHeight > el.clientHeight + 4) el.scrollTo({ top: 0, behavior: 'smooth' }); }); } catch (e) {} };
up(); setTimeout(up, 60);
}
constructor(p) {
super(p);
this.state = { sec: 'dash', plan: 'team', or: 0, adding: false, newCode: null, newFor: '', avis: false, stars: 4, dnps: 8, dcs: 4,
price: { 'Antoine R.': true, 'Karim B.': true }, codes: {},
rec: 'in', inSigned: false, outSigned: false, cli: 0, rel: {}, autoRel: true, part: 0, exported: false, eqDone: {}, stab: 'items', addArt: false, artAdded: false, ordered: {}, invDone: false, invite: {}, allAlerts: false, rdvOn: true, msgOff: {}, lmode: 'api', apiOn: false, fileOn: false, manOn: false, partAdded: false, fecDone: false, paieDone: false, fraisOk: false, rgpdDone: false, site: 0, imp: 1 };
}
renderVals() {
const s = this.state;
const GR = [['Pilotage', [['dash', 'Tableau de bord'], ['kpi', 'Indicateurs clés']]],
['Production', [['plan', 'Planning'], ['recep', 'Réception et restitution', 1], ['or', 'Ordres de réparation', 2], ['time', 'Pointage et temps']]],
['Commercial', [['clients', 'Clients et véhicules'], ['rdv', 'Rendez-vous en ligne', 1], ['vitrine', 'Ma page vitrine'], ['docs', 'Devis et factures'], ['relances', 'Relances', 2], ['autom', 'SMS et e-mails automatiques'], ['reviews', 'Avis clients', 1]]],
['Achats', [['stock', 'Stock et commandes', 3], ['cat', 'Catalogue pièces et barèmes'], ['fourn', 'Fournisseurs'], ['st', 'Sous-traitants', 1]]],
['Finances', [['pay', 'Paiements en ligne'], ['einv', 'Facture électronique et FEC'], ['treso', 'Trésorerie et export'], ['money', 'Rentabilité']]],
['Équipe', [['team', 'Collaborateurs et accès'], ['skills', 'Habilitations et productivité', 1], ['paie', 'Variables de paie'], ['rh', 'Frais, entretiens, documents', 1]]],
['Atelier et conformité', [['equip', 'Entretien des équipements', 1], ['waste', 'Déchets et sécurité'], ['duerp', 'Document unique (DUERP)'], ['rgpd', 'RGPD et données clients', 1], ['gard', 'Gardiennage']]],
['Réglages', [['profile', 'Profil et tarifs'], ['sites', 'Mes ateliers'], ['import', 'Import de données'], ['help', 'Aide et support']]]];
const ICO = {"vitrine": "M3 9l1.5-5h15L21 9M3 9h18v2a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0zM5 13v8h14v-8M10 21v-5h4v5", "dash": "M4 20V10M10 20V4M16 20v-7M22 20H2", "kpi": "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z", "plan": "M3 10h18M8 3v4M16 3v4M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z", "recep": "M5 16l1.5-5h11L19 16M4 16h16a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1z", "or": "M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-.5-.5-2.5z", "time": "M12 7v5l3 2M21 12a9 9 0 1 1-18 0a9 9 0 1 1 18 0", "clients": "M2 20c.8-3.5 3.6-5 7-5s6.2 1.5 7 5M12.5 8a3.5 3.5 0 1 1-7 0a3.5 3.5 0 1 1 7 0M16 4.5a3.5 3.5 0 0 1 0 7M18 15c2 .6 3.4 2.2 4 5", "rdv": "M3 10h18M8 3v4M16 3v4M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z", "docs": "M6 2h9l5 5v15H6zM14 2v6h6", "relances": "M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4", "autom": "M4 5h16v11H8l-4 4z", "reviews": "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z", "stock": "M3 7l9-4 9 4-9 4zM3 7v10l9 4 9-4V7", "cat": "M9 6h11M9 12h11M9 18h11M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2", "fourn": "M5 16l1.5-5h11L19 16M4 16h16a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1z", "st": "M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-.5-.5-2.5z", "pay": "M2 10h20M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z", "einv": "M6 2h9l5 5v15H6zM14 2v6h6", "treso": "M17 6.5a6 6 0 1 0 0 11M4 10h9M4 14h9", "money": "M4 20V10M10 20V4M16 20v-7M22 20H2", "team": "M2 20c.8-3.5 3.6-5 7-5s6.2 1.5 7 5M12.5 8a3.5 3.5 0 1 1-7 0a3.5 3.5 0 1 1 7 0M16 4.5a3.5 3.5 0 0 1 0 7M18 15c2 .6 3.4 2.2 4 5", "skills": "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z", "paie": "M17 6.5a6 6 0 1 0 0 11M4 10h9M4 14h9", "rh": "M4 20l4-1 11-11-3-3L5 16z", "equip": "M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-.5-.5-2.5z", "waste": "M3 7l9-4 9 4-9 4zM3 7v10l9 4 9-4V7", "duerp": "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z", "rgpd": "M8 11V7a4 4 0 0 1 8 0v4M6 11h12v10H6z", "gard": "M5 16l1.5-5h11L19 16M4 16h16a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1z", "profile": "M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7zM15 12a3 3 0 1 1-6 0a3 3 0 1 1 6 0", "sites": "M3 7l9-4 9 4-9 4zM3 7v10l9 4 9-4V7", "import": "M5 12h14M13 6l6 6-6 6", "help": "M4 5h16v11H8l-4 4z"};
const N = []; GR.forEach(g => g[1].forEach(x => N.push(x)));
const nav = []; GR.forEach(([h, items]) => { nav.push({ head: h, item: false });
items.forEach(([id, t, b]) => { const on = s.sec === id;
nav.push({ head: false, item: true, t, on, ic: ICO[id] || '', badge: b || 0, go: () => this.goSec(id),
style: 'width: 100%; min-height: 40px; display: flex; transition: background-color .3s, color .3s, transform .3s cubic-bezier(.2,.8,.2,1); transform: translateX(' + (on ? '4px' : '0') + '); justify-content: space-between; align-items: center; gap: 8px; padding: 0 14px; margin-bottom: 2px; border: 0; border-radius: 16px; font-size: 14px; font-weight: 600; text-align: left; background: ' + (on ? '#E6F0EA' : 'transparent') + '; color: ' + (on ? '#143F2F' : '#3D3A35') }); }); });
const is = {}; N.forEach(([id]) => { is[id] = s.sec === id; });
const go = (id) => () => this.goSec(id);
const kpis = [
{ l: 'Voitures en atelier', v: '7', s: '2 livraisons cette semaine', c: '#5E5A52' },
{ l: 'CA du mois', v: '38 420 €', s: '+12 % sur novembre', c: '#1F4A36' },
{ l: 'Occupation des ponts', v: '82 %', s: 'Pont 3 libre jeudi', c: '#5E5A52' },
{ l: 'Temps pointé / prévu', v: '104 %', s: '2 OR en dépassement', c: '#9B2C2C' }
];
const ALERTS = [
{ k: 'DÉPASSEMENT', t: 'OR-121 · 205 GTI : 11 h pointées pour 8 h prévues', go: go('time') },
{ k: 'SOUS-TRAITANT', t: 'Culasse 205 GTI : retour prévu hier, pas encore reçue', go: go('st') },
{ k: 'STOCK', t: 'Liquide de frein DOT 4 et plaquettes 4L sous le seuil', go: go('stock') },
{ k: 'DEVIS', t: 'Super 5 Baccara : devis plancher en attente de signature', go: go('docs') },
{ k: 'PAIEMENT', t: 'Patrick L. a réglé en ligne le solde de la 4L : 2 500 €', go: go('pay') },
{ k: 'RELANCE', t: 'Golf GTI I : facture F-079 en retard de 9 jours', go: go('relances') },
{ k: 'HABILITATION', t: 'Attestation clim de Samir T. : expire le 14 janv.', go: go('skills') },
{ k: 'CONGÉS', t: 'Léa M. demande les 21 et 22 décembre', go: go('plan') },
{ k: 'SATISFACTION', t: 'Bernard F. a noté 5/10 : à rappeler', go: go('reviews') }
];
const alerts = s.allAlerts ? ALERTS : ALERTS.slice(0, 4);
const teamToday = [
{ ini: 'KB', n: 'Karim B.', on: 'OR-118 · Super 5 · soudure bas de caisse', st: 'Pointé 7 h 58', bg: '#E2EDE6', fg: '#1F4A36' },
{ ini: 'LM', n: 'Léa M.', on: 'OR-112 · 2CV · peinture', st: 'Pointé 8 h 05', bg: '#E2EDE6', fg: '#1F4A36' },
{ ini: 'ST', n: 'Samir T.', on: 'OR-121 · 205 GTI · remontage moteur', st: 'Pointé 8 h 12', bg: '#E2EDE6', fg: '#1F4A36' },
{ ini: 'HP', n: 'Hugo P.', on: 'Alternance', st: 'Au CFA', bg: '#ECE8E0', fg: '#3D3A35' },
{ ini: 'AR', n: 'Antoine R.', on: 'Direction · essais 4L à 16 h', st: 'Présent', bg: '#E2EDE6', fg: '#1F4A36' }
];
const pill = (on) => 'min-height: 40px; padding: 0 16px; border-radius: 20px; border: 0; font-size: 14px; font-weight: 600; background: ' + (on ? '#FFFFFF' : 'transparent') + '; color: ' + (on ? '#143F2F' : '#6B675F') + '; box-shadow: ' + (on ? '0 2px 8px rgba(24,36,30,.10)' : 'none');
const planTabs = [['team', 'Équipe'], ['ponts', 'Ponts et cabine']].map(([id, l]) => ({ l, on: s.plan === id, style: pill(s.plan === id), go: () => this.setState({ plan: id }) }));
const B = (span, t, sub, kind) => { const k = { car: ['#E6EDF2', '#23465C', '0'], mine: ['#0F3B2C', '#F5F0E4', '0'], wait: ['#F1EBDB', '#143F2F', '1.5px dashed #1E5B44'], off: ['repeating-linear-gradient(135deg,#ECE8E0 0 6px,#F0ECE4 6px 12px)', '#3D3A35', '0'], ok: ['#E2EDE6', '#1F4A36', '0'] }[kind];
return { span, t, s: sub, bg: k[0], fg: k[1], bd: k[2] }; };
const planRows = s.plan === 'team' ? [
{ n: 'Karim B.', sub: 'Carrossier · T3', blocks: [B(3, 'Super 5 Baccara', 'Soudure bas de caisse', 'mine'), B(2, 'Super 5 Baccara', 'Plancher AR si signé', 'wait')] },
{ n: 'Léa M.', sub: 'Peintre', blocks: [B(3, '2CV 6 Spécial', 'Apprêt puis peinture', 'car'), B(2, 'Congés posés', 'demande du 21-22 déc. à valider', 'off')] },
{ n: 'Samir T.', sub: 'Mécanicien · M2', blocks: [B(2, '205 GTI', 'Remontage moteur', 'car'), B(3, 'Golf GTI I', 'Moteur : réfection', 'car')] },
{ n: 'Hugo P.', sub: 'Apprenti · M1', blocks: [B(2, 'Au CFA', '', 'off'), B(3, '4L GTL', 'Préparation livraison', 'ok')] },
{ n: 'Antoine R.', sub: 'Direction', blocks: [B(4, 'Rendez-vous clients et devis', '', 'car'), B(1, '4L GTL', 'Livraison 16 h', 'ok')] }
] : [
{ n: 'Pont 1', sub: 'Deux colonnes', blocks: [B(3, 'Super 5 Baccara', 'Karim', 'mine'), B(2, 'Plancher AR', 'si devis signé', 'wait')] },
{ n: 'Pont 2', sub: 'Deux colonnes', blocks: [B(2, '205 GTI', 'Samir', 'car'), B(3, 'Golf GTI I', 'Samir', 'car')] },
{ n: 'Pont 3', sub: 'Quatre colonnes', blocks: [B(3, '4L GTL', 'Hugo', 'ok'), B(2, 'Libre', 'à attribuer', 'off')] },
{ n: 'Cabine', sub: 'Four de cuisson', blocks: [B(4, '2CV 6 Spécial', 'Léa', 'car'), B(1, 'Nettoyage', '', 'off')] }
];
const ST = { run: ['En cours', '#E6EDF2', '#23465C'], wait: ['Attente pièce', '#F1EBDB', '#143F2F'], over: ['Dépassement', '#F6E3E3', '#9B2C2C'], done: ['Terminé', '#E2EDE6', '#1F4A36'] };
const O = [
{ id: 'OR-118', car: 'Super 5 Baccara', cl: 'Marin B.', who: 'Karim B.', time: '6 h / 3 h 10', st: 'run', steps: [['Découpe zone perforée bas de caisse AVG', 'Karim B.', '2 h / 1 h 40', 1], ['Soudure tôle de réparation', 'Karim B.', '3 h / 1 h 30', 0], ['Traitement et cire corps creux', 'Hugo P.', '1 h / –', 0], ['Photos après travaux pour le client', 'Karim B.', '–', 0]] },
{ id: 'OR-121', car: '205 GTI 1.6', cl: 'Julien R.', who: 'Samir T.', time: '8 h / 11 h', st: 'over', steps: [['Dépose culasse', 'Samir T.', '3 h / 4 h 30', 1], ['Envoi rectification', 'Antoine R.', '–', 1], ['Remontage et calage distribution', 'Samir T.', '5 h / 6 h 30', 0]] },
{ id: 'OR-112', car: '2CV 6 Spécial', cl: 'Claire M.', who: 'Léa M.', time: '22 h / 18 h', st: 'run', steps: [['Apprêt', 'Léa M.', '6 h / 6 h', 1], ['Peinture vert Bambou', 'Léa M.', '10 h / 9 h', 0], ['Lustrage', 'Léa M.', '6 h / –', 0]] },
{ id: 'OR-119', car: 'Golf GTI I', cl: 'Hélène D.', who: 'Samir T.', time: '30 h / 14 h', st: 'wait', steps: [['Démontage moteur', 'Samir T.', '8 h / 8 h', 1], ['Réfection bas moteur', 'Samir T.', '22 h / 6 h', 0]] },
{ id: 'OR-109', car: '4L GTL', cl: 'Patrick L.', who: 'Hugo P.', time: '24 h / 23 h', st: 'done', steps: [['Essais routiers', 'Antoine R.', '1 h / 1 h', 1], ['Préparation livraison', 'Hugo P.', '2 h / 1 h 30', 1]] }
];
const ors = O.map((o, i) => ({ ...o, st: ST[o.st][0], bg: ST[o.st][1], fg: ST[o.st][2], rowBg: s.or === i ? '#F4F0E4' : 'transparent', pick: () => this.setState({ or: i }) }));
const sel = O[s.or];
const orSel = { id: sel.id, car: sel.car, steps: sel.steps.map(x => ({ t: x[0], who: x[1], time: x[2], box: x[3] ? '#1E5B44' : '#FFFFFF' })) };
const T = [['Super 5 Baccara', 'Soudure', 6, 3.2], ['205 GTI', 'Moteur', 8, 11], ['2CV 6 Spécial', 'Peinture', 22, 18], ['Golf GTI I', 'Moteur', 30, 14], ['4L GTL', 'Remise en route', 24, 23]];
const times = T.map(t => ({ car: t[0], task: t[1], p: t[2], r: String(t[3]).replace('.', ','), wp: Math.round(t[2] / 30 * 100), wr: Math.round(t[3] / 30 * 100), col: t[3] > t[2] ? '#9B2C2C' : '#1E5B44' }));
const SS = { late: ['En retard', '#F6E3E3', '#9B2C2C'], run: ['Chez le sous-traitant', '#E6EDF2', '#23465C'], back: ['Revenu', '#E2EDE6', '#1F4A36'] };
const subs = [
{ n: 'Atelier de rectification', w: 'Rectification culasse, rodage soupapes', car: '205 GTI', out: '28 nov.', back: '6 déc.', cost: '280 €', bill: '308 €', s: 'late' },
{ n: 'Chromeur partenaire', w: 'Pare-chocs et enjoliveurs', car: '2CV 6 Spécial', out: '20 nov.', back: '11 déc.', cost: '420 €', bill: '462 €', s: 'run' },
{ n: 'Sellier partenaire', w: 'Sièges cuir Baccara', car: 'Super 5 Baccara', out: '3 déc.', back: '17 déc.', cost: '360 €', bill: '396 €', s: 'run' },
{ n: 'Sableur partenaire', w: 'Sablage jantes', car: 'Golf GTI I', out: '25 nov.', back: '2 déc.', cost: '160 €', bill: '176 €', s: 'back' }
].map(u => ({ ...u, st: SS[u.s][0], bg: SS[u.s][1], fg: SS[u.s][2] }));
const margins = [['2CV 6 Spécial', '9 800 €', '5 290 €', 46], ['Golf GTI I', '11 200 €', '6 500 €', 42], ['Super 5 Baccara', '4 027 €', '2 420 €', 40], ['4L GTL', '2 500 €', '1 600 €', 36], ['205 GTI', '2 600 €', '2 010 €', 23]].map(m => ({ car: m[0], ca: m[1], cost: m[2], pct: m[3], col: m[3] < 30 ? '#9B2C2C' : '#1E5B44' }));
const TM = [['Antoine R.', 'Direction', 'Mécanique M2, diagnostic', 'Compte direction'], ['Karim B.', 'Chef d’atelier', 'Tôlerie T3, soudure, marbre', 'AT-2291-TR'], ['Léa M.', 'Collaboratrice', 'Peinture, teintes d’origine', 'AT-7730-LP'], ['Samir T.', 'Collaborateur', 'Mécanique M2, moteurs anciens', 'AT-4827-KQ'], ['Hugo P.', 'Apprenti', 'Mécanique M1', 'AT-1154-HA']];
const mk = () => 'AT-' + (1000 + Math.floor(Math.random() * 8999)) + '-' + 'ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.floor(Math.random() * 24)] + 'ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.floor(Math.random() * 24)];
const teamList = s.added ? TM.concat([['Nadia K.', 'Collaboratrice', 'Sellerie, cuir', s.added]]) : TM;
const team = teamList.map(m => { const pr = !!s.price[m[0]], code = s.codes[m[0]] || m[3];
return { n: m[0], role: m[1], skills: m[2], code, codeBg: s.codes[m[0]] ? '#F1EBDB' : '#F5F0E4', price: pr, swBg: pr ? '#1E5B44' : '#B8B2A6', swX: pr ? '25px' : '3px',
togglePrice: () => this.setState({ price: Object.assign({}, s.price, { [m[0]]: !pr }) }),
regen: () => { const c = mk(); this.setState({ codes: Object.assign({}, s.codes, { [m[0]]: c }), newCode: c, newFor: m[0] }); } }; });
const pal = { ok: ['#E2EDE6', '#1F4A36'], warn: ['#F1EBDB', '#143F2F'], bad: ['#F6E3E3', '#9B2C2C'], info: ['#E6EDF2', '#23465C'], mute: ['#ECE8E0', '#3D3A35'] };
const kpiCards = [
{ l: 'Taux d’occupation', v: '82 %', s: 'ponts et cabine · objectif 85 %', c: '#5E5A52', bg: '#EEF4F0', fg: '#18241E' },
{ l: 'Délai moyen par voiture', v: '23 j', s: 'objectif 20 j · +2 j sur novembre', c: '#9B2C2C', bg: '#FFFFFF', fg: '#18241E' },
{ l: 'Panier moyen HT', v: '4 870 €', s: '+9 % sur novembre', c: '#1F4A36', bg: '#FFFFFF', fg: '#18241E' },
{ l: 'NPS clients', v: '+61', s: 'CSAT 93 % · 22 réponses ce mois', c: '#1F4A36', bg: '#FFFFFF', fg: '#18241E' },
{ l: 'Devis acceptés', v: '68 %', s: '13 sur 19 en novembre', c: '#5E5A52', bg: '#FFFFFF', fg: '#18241E' },
{ l: 'Retours sous garantie', v: '1', s: 'sur 11 voitures livrées', c: '#5E5A52', bg: '#FFFFFF', fg: '#18241E' }
];
const kpiRows = [['Taux d’occupation', '82 %', '79 %', '85 %', 'En hausse', 'ok'], ['Délai moyen par voiture', '23 j', '21 j', '20 j', 'À surveiller', 'bad'], ['Panier moyen HT', '4 870 €', '4 460 €', '4 500 €', 'Atteint', 'ok'], ['NPS clients', '+61', '+57', '+50', 'Atteint', 'ok'], ['CSAT', '93 %', '91 %', '90 %', 'Atteint', 'ok'], ['Heures facturées / pointées', '94 %', '97 %', '95 %', 'Stable', 'warn'], ['Devis acceptés', '68 %', '61 %', '65 %', 'En hausse', 'ok']].map(r => ({ n: r[0], a: r[1], b: r[2], o: r[3], t: r[4], bg: pal[r[5]][0], fg: pal[r[5]][1] }));
const MODE = { devis: 'Réservée au devis signé', or: 'Sortie à la fin de l’OR', direct: 'Consommable : sortie directe' };
const ART = [['Liquide de frein DOT 4 (1 L)', 'Consommable', '9,80 €', 2, 0, 6, 'direct'], ['Plaquettes AV 4L', 'Pièce', '24,00 €', 3, 2, 4, 'devis'], ['Huile 20W50 (5 L)', 'Consommable', '31,00 €', 9, 0, 4, 'direct'], ['Bougies (lot de 4)', 'Pièce', '12,00 €', 14, 4, 6, 'devis'], ['Cire corps creux (aérosol)', 'Consommable', '14,00 €', 5, 0, 3, 'direct'], ['Joints spi assortis', 'Pièce', '2,50 €', 22, 3, 10, 'or'], ['Apprêt garnissant (1 L)', 'Peinture', '38,00 €', 3, 0, 2, 'or'], ['Disques abrasifs P180 (× 50)', 'Consommable', '19,00 €', 1, 0, 2, 'direct']].concat(s.artAdded ? [['Filtre à huile 205 GTI', 'Pièce', '7,40 €', 6, 0, 2, 'devis']] : []);
const arts = ART.map(a => { const dispo = a[3] - a[4], k = dispo < a[5] ? 'bad' : dispo === a[5] ? 'warn' : 'ok';
return { n: a[0], cat: a[1], px: a[2], q: a[3], res: a[4] ? a[4] + ' (devis signés)' : '–', dispo, min: a[5], mode: MODE[a[6]], st: k === 'bad' ? 'À commander' : k === 'warn' ? 'Au seuil' : 'OK', bg: pal[k][0], fg: pal[k][1] }; });
const low = ART.filter(a => a[3] - a[4] < a[5]);
const SUP = { 'Liquide de frein DOT 4 (1 L)': ['Site de pièces', 'livré en 2 j', 6], 'Plaquettes AV 4L': ['Spécialiste Renault', 'livré en 3 j', 4], 'Disques abrasifs P180 (× 50)': ['Fournisseur peinture', 'livré en 1 j', 3] };
const toOrder = low.map(a => { const sp = SUP[a[0]] || ['Site de pièces', 'livré en 2 j', a[5]]; const done = !!s.ordered[a[0]];
return { n: a[0], sup: sp[0], del: sp[1], qty: sp[2], btn: done ? 'Commandé ✓' : 'Commander', bd: done ? '1px solid #ECE7DE' : '0', bbg: done ? '#FFFFFF' : '#0F3B2C', bfg: done ? '#1F4A36' : '#F5F0E4', go: () => this.setState({ ordered: Object.assign({}, s.ordered, { [a[0]]: true }) }) }; });
const nOrder = toOrder.filter(o => o.btn === 'Commander').length;
const stockKpis = [{ l: 'Valeur du stock', v: '2 340 €', c: '#18241E' }, { l: 'Fournitures suivies', v: String(ART.length), c: '#18241E' }, { l: 'À commander', v: String(nOrder), c: nOrder ? '#9B2C2C' : '#1F4A36' }, { l: 'Dernier inventaire', v: '28 nov.', c: '#18241E' }];
const stockTabs = [['items', 'Fournitures'], ['order', 'À commander (' + nOrder + ')'], ['inv', 'Inventaire du mois'], ['moves', 'Mouvements']].map(([id, l]) => ({ l, on: s.stab === id, style: pill(s.stab === id), go: () => this.setState({ stab: id }) }));
const inv = [['Liquide de frein DOT 4 (1 L)', 2, 2], ['Huile 20W50 (5 L)', 9, 8], ['Bougies (lot de 4)', 14, 14], ['Cire corps creux (aérosol)', 5, 4], ['Joints spi assortis', 22, 19], ['Disques abrasifs P180 (× 50)', 1, 1]].map(i => { const e = i[2] - i[1]; return { n: i[0], th: i[1], c: i[2], e: e === 0 ? '0' : String(e), col: e < 0 ? '#9B2C2C' : '#1F4A36' }; });
const topUsed = [['Huile 20W50 (5 L)', 11], ['Disques abrasifs P180', 9], ['Liquide de frein DOT 4', 7], ['Bougies (lot de 4)', 5], ['Cire corps creux', 4]].map(u => ({ n: u[0], q: u[1], w: Math.round(u[1] / 11 * 100) }));
const moves = [['Aujourd’hui 11 h 20', 'Huile 20W50 (5 L)', '− 1', 'Consommable utilisé par Samir T. · OR-121', 0], ['Aujourd’hui 9 h 05', 'Kit roulements bras AR', '+ 1', 'Commande reçue · Spécialiste Renault', 1], ['Hier 17 h 40', 'Plaquettes AV 4L', '2 réservées', 'Devis D-122 signé en ligne par le client', 2], ['Hier 16 h 10', 'Joints spi assortis', '− 3', 'OR-109 terminé · 4L GTL', 0], ['5 déc.', 'Bougies (lot de 4)', '4 réservées', 'Devis D-121 signé · 205 GTI', 2], ['5 déc.', 'Liquide de frein DOT 4 (1 L)', '− 2', 'Consommable utilisé par Karim B. · OR-118', 0], ['4 déc.', 'Disques abrasifs P180 (× 50)', '− 1', 'Consommable utilisé par Léa M. · OR-112', 0]].map(m => ({ d: m[0], n: m[1], q: m[2], o: m[3], c: m[4] === 1 ? '#1F4A36' : m[4] === 2 ? '#23465C' : '#9B2C2C' }));
const recTabs = [['in', 'Réception'], ['out', 'Restitution']].map(([id, l]) => ({ l, on: s.rec === id, style: pill(s.rec === id), go: () => this.setState({ rec: id }) }));
const outChecks = [['Essai routier de 20 km', 'Antoine R.', 1], ['Lavage intérieur et extérieur', 'Hugo P.', 1], ['Objets rendus au client', '3 objets', 1], ['Facture soldée en ligne', '2 500 € · 7 déc.', 1], ['Explication des travaux et photos', 'avec le client', 0], ['Prochain entretien conseillé', 'avril 2027', 0], ['Questionnaire de satisfaction', 'envoyé automatiquement à J+3', 0]].map(c => ({ t: c[0], i: c[1], bg: c[2] ? '#1E5B44' : '#FFFFFF', m: c[2] ? '✓' : '' }));
const CL = [
{ car: 'Super 5 Baccara', cl: 'Marin B.', plate: 'AB-123-CD', tel: '06 •• •• •• 12', km: '142 300 km', since: '2023', ca: '6 150 €', eng: '1.4 essence', hist: [['2 déc. 2026', 'Rénovation : train AR, bas de caisse, plancher', 'en cours'], ['16 nov. 2026', 'Pneumatiques', '420 €'], ['19 oct. 2026', 'Entretien moteur et freins AR', '1 270 €'], ['mars 2023', 'Révision et courroie de distribution', '540 €']] },
{ car: '205 GTI 1.6', cl: 'Julien R.', plate: 'EF-456-GH', tel: '06 •• •• •• 48', km: '187 900 km', since: '2025', ca: '3 900 €', eng: '1.6 XU5J', hist: [['28 nov. 2026', 'Réfection culasse et joint', 'en cours'], ['juin 2025', 'Embrayage', '1 300 €']] },
{ car: '2CV 6 Spécial', cl: 'Claire M.', plate: 'IJ-789-KL', tel: '07 •• •• •• 03', km: '61 200 km', since: '2024', ca: '12 400 €', eng: '602 cm³', hist: [['oct. 2026', 'Peinture complète vert Bambou', 'en cours'], ['mai 2024', 'Châssis galvanisé', '2 600 €']] },
{ car: 'Golf GTI I', cl: 'Hélène D.', plate: 'MN-012-OP', tel: '06 •• •• •• 77', km: '203 400 km', since: '2026', ca: '11 200 €', eng: '1.6 EG', hist: [['nov. 2026', 'Réfection moteur complète', 'attente pièces']] },
{ car: '4L GTL', cl: 'Patrick L.', plate: 'QR-345-ST', tel: '06 •• •• •• 90', km: '84 312 km', since: '2022', ca: '7 800 €', eng: '1.1 Cléon', hist: [['7 déc. 2026', 'Remise en route, livrée aujourd’hui', '2 500 €'], ['2024', 'Freins et amortisseurs', '980 €'], ['2022', 'Achat conseillé par l’atelier', '–']] },
{ car: 'Supercinq GT Turbo', cl: 'Sophie T.', plate: 'UV-678-WX', tel: '07 •• •• •• 25', km: '128 450 km', since: 'déc. 2026', ca: '–', eng: '1.4 Turbo', hist: [['8 déc. 2026', 'Réception prévue, devis initial en brouillon', '4 150 €']] }
];
const cliList = CL.map((c, i) => ({ ...c, n: c.hist.length, bg: s.cli === i ? '#0F3B2C' : 'transparent', fg: s.cli === i ? '#F5F0E4' : '#18241E', pick: () => this.setState({ cli: i }) }));
const c0 = CL[s.cli];
const MAIL = ['marin@exemple.fr', 'julien.r@exemple.fr', 'claire.m@exemple.fr', 'helene.d@exemple.fr', 'patrick.l@exemple.fr', 'sophie.t@exemple.fr'];
const CODE = ['7Q4K-29', 'H3MD-81', 'R8PZ-05', 'K2WT-63', 'B6NC-47', null];
const invCode = s.invite[s.cli] || CODE[s.cli];
const cliSel = { ...c0, hist: c0.hist.map(h => ({ d: h[0], t: h[1], e: h[2] })), mail: MAIL[s.cli], code: invCode, invited: !!invCode, notInvited: !invCode,
invSt: s.invite[s.cli] ? 'Envoyé à l’instant' : 'Compte activé', invite: () => this.setState({ invite: Object.assign({}, s.invite, { [s.cli]: 'S4VX-' + (10 + Math.floor(Math.random() * 89)) }) }) };
const R = (id, doc, cl, eur, st, k, last, money) => { const done = !!s.rel[id];
return { doc, cl, eur, st, bg: pal[k][0], fg: pal[k][1], last: done ? 'Aujourd’hui · e-mail et SMS' : last, btn: done ? 'Relancé ✓' : (money ? 'Relancer + lien de paiement' : 'Relancer'), bd: done ? '1px solid #ECE7DE' : '0', bbg: done ? '#FFFFFF' : '#0F3B2C', bfg: done ? '#1F4A36' : '#F5F0E4', go: () => this.setState({ rel: Object.assign({}, s.rel, { [id]: true }) }) }; };
const relGroups = [
{ t: 'Devis sans réponse', rows: [R('d118', 'D-118 · plancher AR', 'Marin B.', '577 €', 'Envoyé il y a 2 j', 'info', 'Aucune'), R('d115', 'D-115 · sellerie', 'Claire M.', '1 380 €', 'Sans réponse 14 j', 'warn', '30 nov. · auto J+7'), R('d110', 'D-110 · Méhari', 'Patrick L.', '3 900 €', 'Sans réponse 21 j', 'bad', '1er déc. · auto J+14')] },
{ t: 'Factures à encaisser', rows: [R('f090', 'F-090 · pièces train AR', 'Marin B.', '312 €', 'Échéance 15 déc.', 'info', 'Aucune', 1), R('f079', 'F-079 · moteur, situation 1', 'Hélène D.', '1 240 €', 'En retard de 9 j', 'bad', '5 déc. · auto J+7', 1), R('f083', 'F-083 · rectification', 'Julien R.', '1 288 €', 'Échéance 10 déc.', 'warn', 'Aucune', 1)] }
];
const suppliers = [['Spécialiste Renault', 'Pièces Renault anciennes', '15 %', '3 j', '96 %', 'ok', '8 420 €'], ['Site de pièces', 'Pièces toutes marques', '8 %', '2 j', '91 %', 'ok', '11 900 €'], ['Tôlerie en ligne', 'Tôles de réparation', '10 %', '6 j', '74 %', 'bad', '3 150 €'], ['Fournisseur peinture', 'Peintures et ingrédients', '22 %', '1 j', '99 %', 'ok', '9 760 €'], ['Distributeur VW classique', 'Pièces VW anciennes', '12 %', '5 j', '88 %', 'warn', '2 230 €'], ['Sellier Baccara (artisan)', 'Garnitures cuir d’époque', '–', '15 j', '100 %', 'ok', '680 €']].map((f, i) => { const L = [['Fichier tarif', 'info', 'mis à jour le 1er déc.'], ['Automatique', 'ok', 'synchronisé cette nuit'], ['Fichier tarif', 'info', 'à mettre à jour'], ['Automatique', 'ok', 'synchronisé cette nuit'], ['Automatique', 'ok', 'catalogue TecDoc'], ['Manuel', 'mute', '12 pièces saisies']][i]; return { n: f[0], sp: f[1], r: f[2], d: f[3], ok: f[4], bg: pal[f[5]][0], fg: pal[f[5]][1], tot: f[6], l: L[0], lbg: pal[L[1]][0], lfg: pal[L[1]][1], ls: L[2] }; });
const CP = [[['Spécialiste Renault', '89 €', '3 jours', 'En stock'], ['Site de pièces', '96 €', '2 jours', 'En stock'], ['Fournisseur générique', '72 €', '8 jours', 'Sur commande']], [['Site de pièces', '54 €', '1 jour', 'En stock'], ['Spécialiste Peugeot', '61 €', '3 jours', 'En stock'], ['Fournisseur générique', '49 €', '10 jours', 'Sur commande']], [['Site de pièces', '38 €', '2 jours', 'En stock'], ['Spécialiste Renault', '34 €', '3 jours', 'En stock'], ['Fournisseur générique', '29 €', '9 jours', 'Rupture']]];
const bestIdx = [0, 0, 1];
const compare = CP[s.part].map((c, i) => { const b = i === bestIdx[s.part]; return { n: c[0], p: c[1], d: c[2], s: c[3], best: b, bd: b ? '2px solid #C9A45C' : '1px solid #F0ECE4', bg: b ? '#FBF7EC' : '#FFFFFF' }; });
const payments = [['7 déc. 15 h 40', 'Patrick L.', '4L GTL', 'Solde facture F-089', '2 500 €', 'Carte bancaire', 'Payé', 'ok', 1], ['6 déc.', 'Claire M.', '2CV 6 Spécial', 'Situation 2 peinture', '3 200 €', 'Virement instantané', 'Payé', 'ok', 1], ['5 déc.', 'Sophie T.', 'Supercinq GT Turbo', 'Acompte réservation', '300 €', 'Carte bancaire', 'Payé', 'ok', 1], ['2 déc.', 'Marin B.', 'Super 5 Baccara', 'Facture F-087', '1 690 €', '3 fois sans frais', '2 échéances sur 3', 'info', 1], ['1er déc.', 'Julien R.', '205 GTI', 'Acompte devis D-121', '780 €', 'Carte bancaire', 'Payé', 'ok', 1], ['envoyée 6 déc.', 'Marin B.', 'Super 5 Baccara', 'Facture F-090', '312 €', '–', 'En attente', 'warn', 0], ['échue 28 nov.', 'Hélène D.', 'Golf GTI I', 'Facture F-079', '1 240 €', '–', 'En retard', 'bad', 0]].map(p => ({ d: p[0], cl: p[1], car: p[2], o: p[3], eur: p[4], m: p[5], st: p[6], bg: pal[p[7]][0], fg: pal[p[7]][1], rc: !!p[8] }));
const flows = [['8 déc.', 'Prélèvement loyer atelier', '− 2 400 €', 0], ['9 déc.', 'Versement des paiements en ligne', '+ 2 863 €', 1], ['10 déc.', 'Facture F-083 · Julien R.', '+ 1 288 €', 1], ['11 déc.', 'Livraison 2CV · solde', '+ 3 400 €', 1], ['15 déc.', 'Fournisseur peinture', '− 1 860 €', 0], ['18 déc.', 'Livraison Super 5 · solde', '+ 1 916 €', 1], ['31 déc.', 'Salaires et charges', '− 7 100 €', 0]].map(f => ({ d: f[0], t: f[1], e: f[2], c: f[3] ? '#1F4A36' : '#9B2C2C' }));
const habs = [['Samir T.', 'Attestation fluides frigorigènes (clim)', 'janv. 2022', '14 janv. 2027', 'Expire dans 38 j', 'bad'], ['Karim B.', 'Habilitation électrique B1VL', 'mars 2025', 'mars 2028', 'Valide', 'ok'], ['Antoine R.', 'Habilitation électrique BCL', 'févr. 2024', 'févr. 2027', 'Recyclage à prévoir', 'warn'], ['Léa M.', 'Peintures hydrodiluables', 'sept. 2023', '–', 'Valide', 'ok'], ['Hugo P.', 'Habilitation électrique B0L', '–', '–', 'Formation 12 janv.', 'info'], ['Karim B.', 'Sauveteur secouriste du travail', 'juin 2025', 'juin 2027', 'Valide', 'ok']].map(h => ({ n: h[0], h: h[1], a: h[2], e: h[3], st: h[4], bg: pal[h[5]][0], fg: pal[h[5]][1] }));
const prod = [['Karim B.', 88, 104, 128], ['Léa M.', 91, 112, 141], ['Samir T.', 85, 73, 96], ['Hugo P.', 62, 90, 49]].map(p => ({ n: p[0], a: p[1], b: p[2], bw: Math.min(100, p[2] * 100 / 120), h: p[3], col: p[2] < 85 ? '#9B2C2C' : '#1E5B44' }));
const EQ = [['e1', 'Pont 1 · deux colonnes', 'Vérification générale périodique', '12 juin', '12 déc.', 'soon'], ['e2', 'Pont 2 · deux colonnes', 'Vérification générale périodique', '12 juin', '12 déc.', 'soon'], ['e3', 'Pont 3 · quatre colonnes', 'Vérification générale périodique', '3 sept.', '3 mars', 'ok'], ['e4', 'Cabine de peinture', 'Filtres de toit et de sol', '2 nov.', 'en retard (1er déc.)', 'late'], ['e5', 'Compresseur 500 L', 'Contrôle du réservoir', 'janv. 2026', 'janv. 2027', 'ok'], ['e6', 'Extincteurs (6)', 'Vérification annuelle', 'févr. 2026', 'févr. 2027', 'ok'], ['e7', 'Station de climatisation', 'Étalonnage et contrôle d’étanchéité', 'mai 2026', 'mai 2027', 'ok']];
const equip = EQ.map(e => { const d = !!s.eqDone[e[0]], k = d ? 'ok' : (e[5] === 'late' ? 'bad' : e[5] === 'soon' ? 'warn' : 'ok');
return { n: e[1], c: e[2], l: d ? 'aujourd’hui' : e[3], x: d ? 'dans 6 mois' : e[4], st: d ? 'Fait' : (e[5] === 'late' ? 'En retard' : e[5] === 'soon' ? 'Dans 5 jours' : 'À jour'), bg: pal[k][0], fg: pal[k][1], todo: !d && e[5] !== 'ok', done: () => this.setState({ eqDone: Object.assign({}, s.eqDone, { [e[0]]: true }) }) }; });
const wastes = [['Huiles usagées', 72, 'Cuve 600 L · enlèvement demandé le 14 déc.'], ['Solvants et diluants', 45, 'Fût 200 L · collecte trimestrielle'], ['Filtres et chiffons souillés', 30, 'Conteneur dédié'], ['Liquide de frein et refroidissement', 55, 'Bidons 60 L'], ['Pneus usagés', 85, '17 pneus · reprise par le fournisseur']].map(w => ({ n: w[0], p: w[1], s: w[2], c: w[1] >= 80 ? '#9B2C2C' : w[1] >= 60 ? '#C9A45C' : '#1E5B44' }));
const safety = [['Document unique d’évaluation des risques mis à jour', 'sept. 2026', '#1E5B44'], ['Vérification des installations électriques', 'mars 2026', '#1E5B44'], ['Fiches de données de sécurité des produits : 3 à ajouter', 'à faire', '#9B2C2C'], ['Exercice d’évacuation incendie', 'oct. 2026', '#1E5B44'], ['Contrôle des EPI : masques cabine et gants', 'janv. 2027', '#C9A45C']].map(r => ({ t: r[0], d: r[1], c: r[2] }));
const G = [['G1', 'Méhari', 'Patrick L.', 'avr. 2025', '140 € / mois', 'Batterie maintenue, bâche', '1er janv.'], ['G2', 'Alpine A310', 'Bernard F.', 'oct. 2024', '160 € / mois', 'Batterie, démarrage mensuel', '1er janv.'], ['G3', 'DS 21', 'Marc V.', 'nov. 2025', '160 € / mois', 'Batterie, pression pneus', '1er janv.'], ['G4', 'Coccinelle 1303', 'Aline G.', 'juin 2026', '140 € / mois', 'Bâche', '1er janv.'], ['G5', 'R5 Alpine', 'Thomas K.', 'sept. 2026', '140 € / mois', 'Batterie maintenue', '1er janv.'], ['G6', 'Mini 1000', 'Julie P.', 'nov. 2026', '140 € / mois', 'Bâche', '1er janv.'], ['G7', 'Porsche 912', 'Henri D.', 'janv. 2026', '180 € / mois', 'Batterie, démarrage, lavage', '1er janv.'], ['G8', 'Fiat 500 F', 'Lucie R.', 'déc. 2026', '100 € / mois', 'Aucun', '1er janv.']];
const stored = G.map(g => ({ id: g[0], car: g[1], cl: g[2], since: g[3], eur: g[4], inc: g[5], next: g[6] }));
const spots = Array.from({ length: 12 }, (_, i) => { const g = G[i]; return g ? { id: g[0], car: g[1], bg: '#E6F0EA', fg: '#143F2F', bd: '0' } : { id: 'G' + (i + 1), car: 'Libre', bg: '#FFFFFF', fg: '#5E5A52', bd: '1.5px dashed #B9B3A6' }; });

const swS = (on) => ({ bg: on ? '#1E5B44' : '#B8B2A6', x: on ? '23px' : '3px' });
const AM = [['m1', 'Voiture prête', 'SMS + e-mail', 'Dès que l’OR passe à « Terminé »', 'Bonjour Patrick, votre 4L GTL est prête. Vous pouvez la récupérer dès demain 8 h. Solde à régler en ligne : lien.'], ['m2', 'Rappel de rendez-vous', 'SMS', 'La veille à 18 h', 'Rappel : rendez-vous demain 9 h chez Atelier Rétro Mécanique pour votre R5 Alpine.'], ['m3', 'Rappel d’entretien', 'E-mail', '11 mois après la dernière révision', 'Votre Super 5 approche de sa révision annuelle. Réservez un créneau en un clic.'], ['m4', 'Devis à signer', 'E-mail', 'À l’envoi, relance à J+7', 'Votre devis D-118 est prêt. Signez-le en ligne en deux minutes.'], ['m5', 'Nouvelles photos', 'Notification', 'À chaque ajout de photos', '3 nouvelles photos de votre Super 5 sont disponibles.'], ['m6', 'Demande d’avis', 'SMS + e-mail', '3 jours après la restitution', 'Merci pour votre confiance ! Votre avis nous aide beaucoup : lien.']];
const autoMsgs = AM.map(m => { const on = !s.msgOff[m[0]], w = swS(on); return { t: m[1], ch: m[2], when: m[3], ex: m[4], st: on ? 'Actif' : 'Coupé', bg: w.bg, x: w.x, toggle: () => this.setState({ msgOff: Object.assign({}, s.msgOff, { [m[0]]: on }) }) }; });
const linkModes = [['api', 'Niveau 1', 'Connexion automatique', 'Catalogues et grands distributeurs : références, prix et stock à jour chaque nuit.'], ['file', 'Niveau 2', 'Fichier de tarifs', 'Le fournisseur envoie un Excel ou CSV : vous le déposez, Atelio reconnaît les colonnes.'], ['man', 'Niveau 3', 'Saisie manuelle', 'Petits spécialistes de pièces de collection : vous saisissez la pièce une fois.']].map(([id, k, t, sub]) => { const on = s.lmode === id; return { k, t, s: sub, on, bd: on ? '2px solid #1E5B44' : '1px solid #ECE7DE', bg: on ? '#EEF4F0' : '#FFFFFF', go: () => this.setState({ lmode: id }) }; });
const SITES = [['Atelier principal', 'Atelier Rétro Mécanique', 'Paris 12e · 3 ponts, 1 cabine', '7 voitures · 5 collaborateurs'], ['Second atelier', 'Atelier Rétro Sellerie', 'Vincennes · sellerie et garnissage', '3 voitures · 2 collaborateurs']];
const sites = SITES.map((w, i) => ({ k: w[0], n: w[1], a: w[2], s: w[3], on: s.site === i, bd: s.site === i ? '2px solid #1E5B44' : '1px solid #ECE7DE', go: () => this.setState({ site: i }) }));
const IS = [['Choisir la source', 'Ancien logiciel, Excel ou CSV'], ['Associer les colonnes', 'Atelio propose, vous corrigez'], ['Vérifier un aperçu', 'doublons et plaques repérés'], ['Basculer', 'vos données sont dans Atelio']];
const impSteps = IS.map((x, i) => ({ n: i + 1, t: x[0], s: x[1], bg: i < s.imp ? '#E6F0EA' : '#FFFFFF' }));
const rdvW = swS(s.rdvOn);
const npsL = (cur, set) => Array.from({ length: 11 }, (_, v) => { const on = cur === v, col = v <= 6 ? '#9B2C2C' : v <= 8 ? '#8A6A2A' : '#1E5B44'; return { v, on, bd: on ? col : '#ECE7DE', bg: on ? col : '#FFFFFF', fg: on ? '#FFFFFF' : '#18241E', pick: () => set(v) }; });
const csL = (cur, set) => [['1', 'Très déçu'], ['2', 'Déçu'], ['3', 'Moyen'], ['4', 'Satisfait'], ['5', 'Ravi']].map(([v, l]) => { const n = Number(v), on = cur === n; return { v, l, on, bd: on ? '#1E5B44' : '#ECE7DE', bg: on ? '#1E5B44' : '#FFFFFF', fg: on ? '#FFFFFF' : '#3D3A35', pick: () => set(n) }; });
const dNps = npsL(s.dnps, (v) => this.setState({ dnps: v })), dCsat = csL(s.dcs, (v) => this.setState({ dcs: v }));
const stars = [1, 2, 3, 4, 5].map(n => ({ l: n + ' étoiles', bg: n <= s.stars ? '#C9A45C' : '#FFFFFF', fg: n <= s.stars ? '#0F3B2C' : '#B8B2A6', pick: () => this.setState({ stars: n }) }));
return { nav, is, kpis, alerts, teamToday, planTabs, days: ['Lun. 7', 'Mar. 8', 'Mer. 9', 'Jeu. 10', 'Ven. 11'], planRows, ors, orSel, times, subs, margins, team,
adding: s.adding, toggleAdd: () => this.setState({ adding: !s.adding }),
createCode: () => { const c = mk(); this.setState({ added: c, adding: false, newCode: c, newFor: 'Nadia K.' }); },
newCode: s.newCode, newFor: s.newFor,
alertsMore: s.allAlerts ? 'Réduire' : 'Voir les ' + (ALERTS.length - 4) + ' autres', toggleAlerts: () => this.setState({ allAlerts: !s.allAlerts }),
kpiCards, kpiRows, arts, toOrder, stockKpis, stockTabs, inv, topUsed, moves,
st_items: s.stab === 'items', st_order: s.stab === 'order', st_inv: s.stab === 'inv', st_moves: s.stab === 'moves',
addArt: s.addArt, toggleArt: () => this.setState({ addArt: !s.addArt }), addArticle: () => this.setState({ artAdded: true, addArt: false, stab: 'items' }),
invDone: s.invDone, invOpen: !s.invDone, validateInv: () => this.setState({ invDone: true }), recTabs, recIn: s.rec === 'in', recOut: s.rec === 'out', inSigned: s.inSigned, inOpen: !s.inSigned, outSigned: s.outSigned, outOpen: !s.outSigned,
signIn: () => this.setState({ inSigned: true }), signOut: () => this.setState({ outSigned: true }),
angles: ['Avant', 'Arrière', 'Gauche', 'Droite', '3/4 AVG', '3/4 ARD', 'Intérieur', 'Compteur'], outChecks, cliList, cliSel, relGroups,
autoRel: s.autoRel, autoBg: s.autoRel ? '#1E5B44' : '#B8B2A6', autoX: s.autoRel ? '19px' : '3px', toggleAuto: () => this.setState({ autoRel: !s.autoRel }),
suppliers, compare, pickPart: (e) => this.setState({ part: Number(e.target.value) || 0 }), payments, flows,
exported: s.exported, notExported: !s.exported, doExport: () => this.setState({ exported: true }), habs, prod, equip, wastes, safety, stored, spots,
autoMsgs, linkModes, sites, impSteps,
rdvBg: rdvW.bg, rdvX: rdvW.x, rdvTxt: s.rdvOn ? 'Activée' : 'Coupée', toggleRdv: () => this.setState({ rdvOn: !s.rdvOn }),
lm_api: s.lmode === 'api', lm_file: s.lmode === 'file', lm_man: s.lmode === 'man',
apiOn: s.apiOn, apiOff: !s.apiOn, connectApi: () => this.setState({ apiOn: true }),
fileOn: s.fileOn, fileOff: !s.fileOn, importFile: () => this.setState({ fileOn: true }),
manOn: s.manOn, manOff: !s.manOn, saveMan: () => this.setState({ manOn: true }),
addPart: () => this.setState({ partAdded: true }), addPartTxt: s.partAdded ? 'Ajouté au devis ✓' : 'Ajouter au devis',
fecDone: s.fecDone, fecOpen: !s.fecDone, doFec: () => this.setState({ fecDone: true }),
paieDone: s.paieDone, paieOpen: !s.paieDone, doPaie: () => this.setState({ paieDone: true }),
okFrais: () => this.setState({ fraisOk: true }), fraisTxt: s.fraisOk ? 'Validé ✓' : 'Valider',
rgpdDone: s.rgpdDone, rgpdOpen: !s.rgpdDone, doRgpd: () => this.setState({ rgpdDone: true }),
impMore: s.imp < 4, impEnd: s.imp >= 4, impBtn: s.imp < 3 ? 'Étape suivante' : 'Lancer la bascule', impNext: () => this.setState({ imp: s.imp + 1 }),
avis: s.avis, openAvis: () => this.setState({ avis: true }), closeAvis: () => this.setState({ avis: false }), stars, dNps, dCsat };
}
}

export default class Ecran extends Component {
  render() {
    const v: any = this.renderVals() || {};
    return (
      <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className="pg" style={{ "fontFamily": "Inter, system-ui, sans-serif", "color": "#18241E", "background": "#F5F0E4", "minHeight": "100vh" }}>
        {" "}
        <header style={{ "background": "#EEF4F0", "color": "#18241E" }}>
          {" "}
          <div style={{ "padding": "12px 24px", "display": "flex", "flexWrap": "wrap", "alignItems": "center", "justifyContent": "space-between", "gap": "14px" }}>
            {" "}
            <a href="/connexion" style={{ "display": "flex", "alignItems": "center", "gap": "12px", "color": "#18241E", "textDecoration": "none" }}>
              {" "}
              <svg width="38" height="38" viewBox="0 0 40 40" role="img" aria-label="Atelio" style={{ "flex": "none", "display": "block" }}>
                <circle cx="20" cy="20" r="18" fill="none" stroke="#C9A45C" strokeWidth="2"></circle>
                <path d="M12.5 29 L20 11.5 L27.5 29" fill="none" stroke="#C9A45C" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"></path>
                <path d="M15.6 23.4 Q20 20.6 24.4 23.4" fill="none" stroke="#1E5B44" strokeWidth="2" strokeLinecap="round"></path>
                <circle cx="20" cy="22" r="1.4" fill="#1E5B44"></circle>
              </svg>
              {" "}
              <span style={{ "fontFamily": "Archivo", "fontStretch": "112%", "fontWeight": "700", "fontSize": "17px", "letterSpacing": ".04em", "textTransform": "uppercase" }}>
                {"Atelier Rétro Mécanique"}
              </span>
              {" "}
              <span style={{ "background": "#C9A45C", "color": "#0F3B2C", "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "11px", "padding": "3px 7px", "borderRadius": "20px" }}>
                {"DIRECTION"}
              </span>
              {" "}
            </a>
            {" "}
            <div style={{ "display": "flex", "flexWrap": "wrap", "alignItems": "center", "gap": "14px", "fontSize": "14px", "color": "#6B675F" }}>
              {" "}
              <span>
                {"Lundi 7 décembre"}
              </span>
              {" "}
              <button type="button" onClick={v.openAvis} style={{ "minHeight": "40px", "padding": "0 14px", "borderRadius": "20px", "border": "1px solid #DCE8E1", "background": "transparent", "color": "#18241E", "fontSize": "13px", "fontWeight": "600" }}>
                {"Donner mon avis"}
              </button>
              {" "}
              <span style={{ "display": "flex", "alignItems": "center", "gap": "8px" }}>
                <span style={{ "width": "34px", "height": "34px", "borderRadius": "50%", "background": "#DCEBE2", "color": "#18241E", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontWeight": "600" }}>
                  {"AR"}
                </span>
                {"Antoine R."}
              </span>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </header>
        {" "}
        <div style={{ "display": "flex", "flexWrap": "wrap", "alignItems": "flex-start" }}>
          {" "}
          <nav aria-label="Sections" style={{ "flex": "1 1 230px", "maxWidth": "100%", "background": "transparent", "borderRight": "1px solid #ECE7DE", "padding": "16px 12px", "boxSizing": "border-box", "alignSelf": "stretch" }}>
            {" "}
            {list(v.nav).map((n: any, __i: number) => (
              <Fragment key={__i}>
              {" "}
              {n?.head ? (
                <>
                <div style={{ "padding": "14px 14px 6px", "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "11px", "letterSpacing": ".12em", "textTransform": "uppercase", "color": "#8C877C" }}>
                  {n?.head}
                </div>
                </>
              ) : null}
              {" "}
              {n?.item ? (
                <>
                <button type="button" onClick={n?.go} aria-current={n?.on} style={sx(n?.style)}>
                  <span style={{ "display": "flex", "alignItems": "center", "gap": "10px", "minWidth": "0" }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ "flex": "none", "opacity": ".8" }}>
                      <path d={n?.ic}></path>
                    </svg>
                    <span>
                      {n?.t}
                    </span>
                  </span>
                  {n?.badge ? (
                    <>
                    <span style={{ "background": "#9B2C2C", "color": "#FFFFFF", "fontSize": "11px", "fontWeight": "700", "borderRadius": "9px", "padding": "1px 7px" }}>
                      {n?.badge}
                    </span>
                    </>
                  ) : null}
                </button>
                </>
              ) : null}
              {" "}
              </Fragment>
            ))}
            {" "}
          </nav>
          {" "}
          <main style={{ "flex": "999 1 760px", "minWidth": "0", "padding": "28px 28px 80px", "boxSizing": "border-box" }}>
            {" "}
            {v.is?.dash ? (
              <>
              {" "}
              <div className="sec">
                {" "}
                <h1 style={{ "margin": "0 0 18px", "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "34px" }}>
                  {"Bonjour Antoine"}
                </h1>
                {" "}
                <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(190px, 1fr))", "gap": "12px", "marginBottom": "20px" }}>
                  {" "}
                  {list(v.kpis).map((k: any, __i: number) => (
                    <Fragment key={__i}>
                    {" "}
                    <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "16px 18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                      <div style={{ "fontSize": "13px", "color": "#5E5A52" }}>
                        {k?.l}
                      </div>
                      <div style={{ "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "28px", "marginTop": "2px" }}>
                        {k?.v}
                      </div>
                      <div style={sx(`font-size: 12px; color: ${k?.c ?? ""}; margin-top: 2px`)}>
                        {k?.s}
                      </div>
                    </div>
                    {" "}
                    </Fragment>
                  ))}
                  {" "}
                </div>
                {" "}
                <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(340px, 1fr))", "gap": "16px" }}>
                  {" "}
                  <div style={{ "background": "#EEF4F0", "color": "#18241E", "borderRadius": "18px", "padding": "20px" }}>
                    {" "}
                    <h2 style={{ "margin": "0 0 10px", "fontSize": "17px", "fontWeight": "600" }}>
                      {"À traiter"}
                    </h2>
                    {" "}
                    {list(v.alerts).map((a: any, __i: number) => (
                      <Fragment key={__i}>
                      {" "}
                      <button type="button" onClick={a?.go} style={{ "width": "100%", "display": "flex", "gap": "12px", "padding": "11px 0", "border": "0", "borderTop": "1px solid #DCE8E1", "background": "none", "color": "#18241E", "textAlign": "left", "fontSize": "14px", "lineHeight": "1.4", "minHeight": "44px" }}>
                        <span style={{ "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "11px", "color": "#9A7635", "width": "92px", "flex": "none", "paddingTop": "2px" }}>
                          {a?.k}
                        </span>
                        <span>
                          {a?.t}
                        </span>
                      </button>
                      {" "}
                      </Fragment>
                    ))}
                    {" "}
                    <button type="button" onClick={v.toggleAlerts} style={{ "marginTop": "6px", "minHeight": "40px", "padding": "0", "border": "0", "background": "none", "color": "#1E5B44", "fontSize": "13px", "fontWeight": "600" }}>
                      {v.alertsMore}
                    </button>
                    {" "}
                  </div>
                  {" "}
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "20px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                    {" "}
                    <h2 style={{ "margin": "0 0 10px", "fontSize": "17px", "fontWeight": "600" }}>
                      {"Équipe aujourd'hui"}
                    </h2>
                    {" "}
                    {list(v.teamToday).map((p: any, __i: number) => (
                      <Fragment key={__i}>
                      {" "}
                      <div style={{ "display": "flex", "alignItems": "center", "gap": "12px", "padding": "9px 0", "borderTop": "1px solid #F3EFE8", "fontSize": "14px" }}>
                        {" "}
                        <span style={{ "width": "32px", "height": "32px", "borderRadius": "50%", "background": "#F1EBDB", "color": "#143F2F", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontWeight": "600", "fontSize": "12px", "flex": "none" }}>
                          {p?.ini}
                        </span>
                        {" "}
                        <span style={{ "flex": "1" }}>
                          <strong style={{ "fontWeight": "600" }}>
                            {p?.n}
                          </strong>
                          <span style={{ "display": "block", "fontSize": "12px", "color": "#5E5A52" }}>
                            {p?.on}
                          </span>
                        </span>
                        {" "}
                        <span style={sx(`font-size: 12px; font-weight: 600; padding: 4px 9px; border-radius: 20px; background: ${p?.bg ?? ""}; color: ${p?.fg ?? ""}`)}>
                          {p?.st}
                        </span>
                        {" "}
                      </div>
                      {" "}
                      </Fragment>
                    ))}
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              </>
            ) : null}
            {" "}
            {v.is?.plan ? (
              <>
              {" "}
              <div className="sec">
                {" "}
                <div style={{ "display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "alignItems": "center", "gap": "12px", "marginBottom": "16px" }}>
                  {" "}
                  <h1 style={{ "margin": "0", "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "34px" }}>
                    {"Planning · 7 au 11 déc."}
                  </h1>
                  {" "}
                  <div style={{ "display": "inline-flex", "background": "#F1EDE6", "borderRadius": "22px", "padding": "4px" }}>
                    {list(v.planTabs).map((t: any, __i: number) => (
                      <Fragment key={__i}>
                      <button type="button" onClick={t?.go} aria-pressed={t?.on} style={sx(t?.style)}>
                        {t?.l}
                      </button>
                      </Fragment>
                    ))}
                  </div>
                  {" "}
                </div>
                {" "}
                <div style={{ "overflowX": "auto", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                  {" "}
                  <div style={{ "minWidth": "820px", "display": "grid", "gridTemplateColumns": "150px repeat(5, minmax(0, 1fr))", "fontSize": "13px" }}>
                    {" "}
                    <div style={{ "padding": "12px", "borderBottom": "1px solid #F0ECE4" }}></div>
                    {" "}
                    {list(v.days).map((d: any, __i: number) => (
                      <Fragment key={__i}>
                      <div style={{ "padding": "12px", "fontWeight": "600", "borderBottom": "1px solid #F0ECE4" }}>
                        {d}
                      </div>
                      </Fragment>
                    ))}
                    {" "}
                    {list(v.planRows).map((r: any, __i: number) => (
                      <Fragment key={__i}>
                      {" "}
                      <div style={{ "padding": "14px 12px", "fontWeight": "600", "borderTop": "1px solid #F3EFE8" }}>
                        {r?.n}
                        <span style={{ "display": "block", "fontSize": "11px", "color": "#5E5A52", "fontWeight": "400" }}>
                          {r?.sub}
                        </span>
                      </div>
                      {" "}
                      {list(r?.blocks).map((b: any, __i: number) => (
                        <Fragment key={__i}>
                        <div style={sx(`grid-column: span ${b?.span ?? ""}; margin: 6px; padding: 9px 10px; border-radius: 12px; background: ${b?.bg ?? ""}; color: ${b?.fg ?? ""}; border: ${b?.bd ?? ""}`)}>
                          <strong>
                            {b?.t}
                          </strong>
                          <span style={{ "display": "block", "fontSize": "12px", "opacity": ".85" }}>
                            {b?.s}
                          </span>
                        </div>
                        </Fragment>
                      ))}
                      {" "}
                      </Fragment>
                    ))}
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
                <div style={{ "display": "flex", "flexWrap": "wrap", "gap": "16px", "marginTop": "12px", "fontSize": "13px", "color": "#3D3A35" }}>
                  <span>
                    {"Hachuré : congés validés"}
                  </span>
                  <span>
                    {"Pointillés : en attente d'accord client"}
                  </span>
                  <span>
                    {"Glisser un bloc pour le déplacer (maquette)"}
                  </span>
                </div>
                {" "}
              </div>
              {" "}
              </>
            ) : null}
            {" "}
            {v.is?.or ? (
              <>
              {" "}
              <div className="sec">
                {" "}
                <div style={{ "display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "alignItems": "center", "gap": "12px", "marginBottom": "16px" }}>
                  <h1 style={{ "margin": "0", "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "34px" }}>
                    {"Ordres de réparation"}
                  </h1>
                  <button type="button" style={{ "minHeight": "44px", "padding": "0 18px", "borderRadius": "12px", "border": "0", "background": "#0F3B2C", "color": "#F5F0E4", "fontSize": "14px", "fontWeight": "600" }}>
                    {"+ Nouvel OR depuis un devis signé"}
                  </button>
                </div>
                {" "}
                <div style={{ "overflowX": "auto", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                  {" "}
                  <table style={{ "width": "100%", "minWidth": "820px", "borderCollapse": "collapse" }}>
                    <thead>
                      <tr>
                        <th>
                          {"OR"}
                        </th>
                        <th>
                          {"Voiture · client"}
                        </th>
                        <th>
                          {"Assigné à"}
                        </th>
                        <th>
                          {"Temps prévu / réel"}
                        </th>
                        <th>
                          {"Statut"}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {list(v.ors).map((o: any, __i: number) => (
                        <Fragment key={__i}>
                        <tr style={sx(`background: ${o?.rowBg ?? ""}`)}>
                          <td>
                            <button type="button" onClick={o?.pick} style={{ "background": "none", "border": "0", "padding": "6px 0", "minHeight": "40px", "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "13px", "color": "#1E5B44", "fontWeight": "600", "textDecoration": "underline" }}>
                              {o?.id}
                            </button>
                          </td>
                          <td>
                            <strong style={{ "fontWeight": "600" }}>
                              {o?.car}
                            </strong>
                            <span style={{ "display": "block", "fontSize": "12px", "color": "#5E5A52" }}>
                              {o?.cl}
                            </span>
                          </td>
                          <td>
                            {o?.who}
                          </td>
                          <td>
                            {o?.time}
                          </td>
                          <td>
                            <span style={sx(`font-size: 12px; font-weight: 600; padding: 4px 9px; border-radius: 20px; background: ${o?.bg ?? ""}; color: ${o?.fg ?? ""}`)}>
                              {o?.st}
                            </span>
                          </td>
                        </tr>
                        </Fragment>
                      ))}
                    </tbody>
                  </table>
                  {" "}
                </div>
                {" "}
                <div style={{ "marginTop": "16px", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "20px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                  {" "}
                  <div style={{ "display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "gap": "10px", "marginBottom": "10px" }}>
                    <h2 style={{ "margin": "0", "fontSize": "18px", "fontWeight": "600" }}>
                      {v.orSel?.id}{" · "}{v.orSel?.car}
                    </h2>
                    <span style={{ "fontSize": "13px", "color": "#5E5A52" }}>
                      {"Les collaborateurs voient les étapes, jamais les prix"}
                    </span>
                  </div>
                  {" "}
                  {list(v.orSel?.steps).map((s: any, __i: number) => (
                    <Fragment key={__i}>
                    {" "}
                    <div style={{ "display": "flex", "flexWrap": "wrap", "alignItems": "center", "gap": "12px", "padding": "10px 0", "borderTop": "1px solid #F3EFE8", "fontSize": "14px" }}>
                      <span style={sx(`width: 20px; height: 20px; border-radius: 10px; border: 2px solid #1E5B44; background: ${s?.box ?? ""}; flex: none`)}></span>
                      <span style={{ "flex": "1 1 240px" }}>
                        {s?.t}
                      </span>
                      <span style={{ "color": "#5E5A52", "width": "120px" }}>
                        {s?.who}
                      </span>
                      <span style={{ "width": "110px" }}>
                        {s?.time}
                      </span>
                    </div>
                    {" "}
                    </Fragment>
                  ))}
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              </>
            ) : null}
            {" "}
            {v.is?.time ? (
              <>
              {" "}
              <div className="sec">
                {" "}
                <h1 style={{ "margin": "0 0 6px", "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "34px" }}>
                  {"Pointage et temps"}
                </h1>
                {" "}
                <p style={{ "margin": "0 0 16px", "fontSize": "15px", "color": "#3D3A35" }}>
                  {"Temps prévu au devis contre temps pointé par les collaborateurs, par ordre de réparation."}
                </p>
                {" "}
                <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "20px", "marginBottom": "16px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                  {" "}
                  <div style={{ "display": "flex", "gap": "18px", "fontSize": "13px", "marginBottom": "14px" }}>
                    <span style={{ "display": "flex", "alignItems": "center", "gap": "6px" }}>
                      <span style={{ "width": "14px", "height": "8px", "background": "#CFC9BD", "borderRadius": "2px" }}></span>
                      {"Prévu"}
                    </span>
                    <span style={{ "display": "flex", "alignItems": "center", "gap": "6px" }}>
                      <span style={{ "width": "14px", "height": "8px", "background": "#1E5B44", "borderRadius": "2px" }}></span>
                      {"Pointé"}
                    </span>
                    <span style={{ "display": "flex", "alignItems": "center", "gap": "6px" }}>
                      <span style={{ "width": "14px", "height": "8px", "background": "#9B2C2C", "borderRadius": "2px" }}></span>
                      {"Dépassement"}
                    </span>
                  </div>
                  {" "}
                  {list(v.times).map((t: any, __i: number) => (
                    <Fragment key={__i}>
                    {" "}
                    <div style={{ "display": "flex", "flexWrap": "wrap", "alignItems": "center", "gap": "8px 16px", "marginBottom": "14px" }}>
                      {" "}
                      <span style={{ "flex": "0 0 250px", "fontSize": "14px" }}>
                        <strong style={{ "fontWeight": "600" }}>
                          {t?.car}
                        </strong>
                        {" · "}{t?.task}
                      </span>
                      {" "}
                      <div style={{ "flex": "1 1 280px", "display": "flex", "flexDirection": "column", "gap": "4px" }}>
                        <div style={sx(`height: 9px; width: ${t?.wp ?? ""}%; background: #CFC9BD; border-radius: 2px`)}></div>
                        <div style={sx(`height: 9px; width: ${t?.wr ?? ""}%; background: ${t?.col ?? ""}; border-radius: 2px`)}></div>
                      </div>
                      {" "}
                      <span style={{ "flex": "0 0 150px", "fontSize": "13px", "textAlign": "right" }}>
                        {t?.p}{" h → "}
                        <strong style={sx(`color: ${t?.col ?? ""}`)}>
                          {t?.r}{" h"}
                        </strong>
                      </span>
                      {" "}
                    </div>
                    {" "}
                    </Fragment>
                  ))}
                  {" "}
                </div>
                {" "}
                <div style={{ "overflowX": "auto", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                  {" "}
                  <table style={{ "width": "100%", "minWidth": "700px", "borderCollapse": "collapse" }}>
                    <thead>
                      <tr>
                        <th>
                          {"Collaborateur"}
                        </th>
                        <th>
                          {"Arrivée"}
                        </th>
                        <th>
                          {"Pause"}
                        </th>
                        <th>
                          {"Heures pointées sur OR"}
                        </th>
                        <th>
                          {"Semaine"}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          {"Karim B."}
                        </td>
                        <td>
                          {"7 h 58"}
                        </td>
                        <td>
                          {"45 min"}
                        </td>
                        <td>
                          {"3 h 10 · OR-118 soudure"}
                        </td>
                        <td>
                          {"34 h / 39 h"}
                        </td>
                      </tr>
                      <tr>
                        <td>
                          {"Léa M."}
                        </td>
                        <td>
                          {"8 h 05"}
                        </td>
                        <td>
                          {"–"}
                        </td>
                        <td>
                          {"2 h 40 · OR-112 peinture"}
                        </td>
                        <td>
                          {"30 h / 35 h"}
                        </td>
                      </tr>
                      <tr>
                        <td>
                          {"Samir T."}
                        </td>
                        <td>
                          {"8 h 12"}
                        </td>
                        <td>
                          {"–"}
                        </td>
                        <td>
                          {"2 h 25 · OR-121 moteur"}
                        </td>
                        <td>
                          {"36 h / 39 h"}
                        </td>
                      </tr>
                      <tr>
                        <td>
                          {"Hugo P."}
                        </td>
                        <td colSpan="4" style={{ "color": "#5E5A52" }}>
                          {"Au CFA aujourd'hui (alternance)"}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              </>
            ) : null}
            {" "}
            {v.is?.stock ? (
              <>
              {" "}
              <div className="sec">
                {" "}
                <div style={{ "display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "alignItems": "center", "gap": "12px", "marginBottom": "6px" }}>
                  <h1 style={{ "margin": "0", "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "34px" }}>
                    {"Stock et commandes"}
                  </h1>
                  <button type="button" onClick={v.toggleArt} style={{ "minHeight": "44px", "padding": "0 18px", "borderRadius": "12px", "border": "0", "background": "#0F3B2C", "color": "#F5F0E4", "fontSize": "14px", "fontWeight": "600" }}>
                    {"+ Ajouter une fourniture"}
                  </button>
                </div>
                {" "}
                <p style={{ "margin": "0 0 16px", "fontSize": "15px", "color": "#3D3A35" }}>
                  {"Le stock se met à jour tout seul : une pièce est réservée dès que le devis est signé, puis sortie à la fin de l'OR. Les petits consommables sortent directement quand un collaborateur les utilise."}
                </p>
                {" "}
                {v.addArt ? (
                  <>
                  {" "}
                  <div style={{ "background": "#F1EBDB", "borderRadius": "18px", "padding": "18px", "marginBottom": "16px", "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(170px, 1fr))", "gap": "12px", "alignItems": "end" }}>
                    {" "}
                    <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                      {"Désignation"}
                      <input type="text" defaultValue="Filtre à huile 205 GTI" style={{ "minHeight": "44px", "border": "1px solid #CFC8BB", "borderRadius": "12px", "padding": "0 10px", "fontSize": "15px", "boxSizing": "border-box" }} />
                    </label>
                    {" "}
                    <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                      {"Quantité"}
                      <input type="text" defaultValue="6" style={{ "minHeight": "44px", "border": "1px solid #CFC8BB", "borderRadius": "12px", "padding": "0 10px", "fontSize": "15px", "boxSizing": "border-box" }} />
                    </label>
                    {" "}
                    <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                      {"Seuil d'alerte"}
                      <input type="text" defaultValue="2" style={{ "minHeight": "44px", "border": "1px solid #CFC8BB", "borderRadius": "12px", "padding": "0 10px", "fontSize": "15px", "boxSizing": "border-box" }} />
                    </label>
                    {" "}
                    <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                      {"Prix d'achat HT"}
                      <input type="text" defaultValue="7,40 €" style={{ "minHeight": "44px", "border": "1px solid #CFC8BB", "borderRadius": "12px", "padding": "0 10px", "fontSize": "15px", "boxSizing": "border-box" }} />
                    </label>
                    {" "}
                    <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                      {"Sortie du stock"}
                      <select style={{ "minHeight": "44px", "border": "1px solid #CFC8BB", "borderRadius": "12px", "padding": "0 10px", "fontSize": "15px", "background": "#FFFFFF" }}>
                        <option>
                          {"Réservée au devis signé"}
                        </option>
                        <option>
                          {"Sortie à la fin de l'OR"}
                        </option>
                        <option>
                          {"Consommable : sortie directe"}
                        </option>
                      </select>
                    </label>
                    {" "}
                    <button type="button" onClick={v.addArticle} style={{ "minHeight": "44px", "borderRadius": "12px", "border": "0", "background": "#C9A45C", "color": "#0F3B2C", "fontSize": "14px", "fontWeight": "700" }}>
                      {"Ajouter au stock"}
                    </button>
                    {" "}
                  </div>
                  {" "}
                  </>
                ) : null}
                {" "}
                <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(170px, 1fr))", "gap": "12px", "marginBottom": "16px" }}>
                  {" "}
                  {list(v.stockKpis).map((k: any, __i: number) => (
                    <Fragment key={__i}>
                    <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "14px 16px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                      <div style={{ "fontSize": "13px", "color": "#5E5A52" }}>
                        {k?.l}
                      </div>
                      <div style={sx(`font-family: Archivo; font-stretch: 115%; font-weight: 800; font-size: 24px; color: ${k?.c ?? ""}`)}>
                        {k?.v}
                      </div>
                    </div>
                    </Fragment>
                  ))}
                  {" "}
                </div>
                {" "}
                <div style={{ "display": "inline-flex", "flexWrap": "wrap", "background": "#F1EDE6", "borderRadius": "22px", "padding": "4px", "marginBottom": "14px" }}>
                  {list(v.stockTabs).map((t: any, __i: number) => (
                    <Fragment key={__i}>
                    <button type="button" onClick={t?.go} aria-pressed={t?.on} style={sx(t?.style)}>
                      {t?.l}
                    </button>
                    </Fragment>
                  ))}
                </div>
                {" "}
                {v.st_items ? (
                  <>
                  {" "}
                  <div style={{ "overflowX": "auto", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                    {" "}
                    <table style={{ "width": "100%", "minWidth": "860px", "borderCollapse": "collapse" }}>
                      <thead>
                        <tr>
                          <th>
                            {"Fourniture"}
                          </th>
                          <th>
                            {"En stock"}
                          </th>
                          <th>
                            {"Réservé"}
                          </th>
                          <th>
                            {"Disponible"}
                          </th>
                          <th>
                            {"Seuil"}
                          </th>
                          <th>
                            {"Sortie du stock"}
                          </th>
                          <th>
                            {"Statut"}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {list(v.arts).map((a: any, __i: number) => (
                          <Fragment key={__i}>
                          <tr>
                            <td>
                              <strong style={{ "fontWeight": "600" }}>
                                {a?.n}
                              </strong>
                              <span style={{ "display": "block", "fontSize": "12px", "color": "#5E5A52" }}>
                                {a?.cat}{" · "}{a?.px}
                              </span>
                            </td>
                            <td>
                              {a?.q}
                            </td>
                            <td style={{ "color": "#5E5A52" }}>
                              {a?.res}
                            </td>
                            <td>
                              <strong>
                                {a?.dispo}
                              </strong>
                            </td>
                            <td>
                              {a?.min}
                            </td>
                            <td style={{ "fontSize": "13px" }}>
                              {a?.mode}
                            </td>
                            <td>
                              <span style={sx(`font-size: 12px; font-weight: 600; padding: 4px 9px; border-radius: 20px; background: ${a?.bg ?? ""}; color: ${a?.fg ?? ""}`)}>
                                {a?.st}
                              </span>
                            </td>
                          </tr>
                          </Fragment>
                        ))}
                      </tbody>
                    </table>
                    {" "}
                  </div>
                  {" "}
                  </>
                ) : null}
                {" "}
                {v.st_order ? (
                  <>
                  {" "}
                  <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(380px, 1fr))", "gap": "16px" }}>
                    {" "}
                    <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "20px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                      {" "}
                      <h2 style={{ "margin": "0 0 4px", "fontSize": "17px", "fontWeight": "600" }}>
                        {"À commander"}
                      </h2>
                      {" "}
                      <p style={{ "margin": "0 0 10px", "fontSize": "13px", "color": "#5E5A52" }}>
                        {"Proposé automatiquement quand le disponible passe sous le seuil, avec le meilleur fournisseur."}
                      </p>
                      {" "}
                      {list(v.toOrder).map((o: any, __i: number) => (
                        <Fragment key={__i}>
                        {" "}
                        <div style={{ "display": "flex", "flexWrap": "wrap", "alignItems": "center", "gap": "8px 14px", "padding": "11px 0", "borderTop": "1px solid #F3EFE8" }}>
                          {" "}
                          <span style={{ "flex": "1 1 200px", "fontSize": "14px" }}>
                            <strong style={{ "fontWeight": "600" }}>
                              {o?.n}
                            </strong>
                            <span style={{ "display": "block", "fontSize": "12px", "color": "#5E5A52" }}>
                              {o?.sup}{" · "}{o?.del}
                            </span>
                          </span>
                          {" "}
                          <span style={{ "fontSize": "14px" }}>
                            {"× "}{o?.qty}
                          </span>
                          {" "}
                          <button type="button" onClick={o?.go} style={sx(`min-height: 38px; padding: 0 14px; border-radius: 12px; border: ${o?.bd ?? ""}; background: ${o?.bbg ?? ""}; color: ${o?.bfg ?? ""}; font-size: 13px; font-weight: 600; white-space: nowrap`)}>
                            {o?.btn}
                          </button>
                          {" "}
                        </div>
                        {" "}
                        </Fragment>
                      ))}
                      {" "}
                    </div>
                    {" "}
                    <div style={{ "overflowX": "auto", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                      {" "}
                      <table style={{ "width": "100%", "borderCollapse": "collapse" }}>
                        <thead>
                          <tr>
                            <th>
                              {"Commande en cours"}
                            </th>
                            <th>
                              {"Fournisseur"}
                            </th>
                            <th>
                              {"Pour"}
                            </th>
                            <th>
                              {"Livraison"}
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              {"Kit roulements bras AR"}
                            </td>
                            <td>
                              {"Spécialiste Renault"}
                            </td>
                            <td>
                              {"OR-118"}
                            </td>
                            <td>
                              {"Reçue"}
                            </td>
                          </tr>
                          <tr>
                            <td>
                              {"Tôle plancher AR"}
                            </td>
                            <td>
                              {"Tôlerie en ligne"}
                            </td>
                            <td>
                              {"OR-118"}
                            </td>
                            <td>
                              {"9 déc."}
                            </td>
                          </tr>
                          <tr>
                            <td>
                              {"Joint de culasse 205 GTI"}
                            </td>
                            <td>
                              {"Site de pièces"}
                            </td>
                            <td>
                              {"OR-121"}
                            </td>
                            <td>
                              {"8 déc."}
                            </td>
                          </tr>
                          <tr>
                            <td>
                              {"Teinte vert Bambou 2CV"}
                            </td>
                            <td>
                              {"Fournisseur peinture"}
                            </td>
                            <td>
                              {"OR-112"}
                            </td>
                            <td>
                              {"Reçue"}
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                  </>
                ) : null}
                {" "}
                {v.st_inv ? (
                  <>
                  {" "}
                  <div style={{ "display": "flex", "flexWrap": "wrap", "gap": "16px", "alignItems": "flex-start" }}>
                    {" "}
                    <div style={{ "flex": "999 1 520px", "minWidth": "0", "overflowX": "auto", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                      {" "}
                      <div style={{ "padding": "16px 16px 4px", "display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "gap": "8px" }}>
                        <h2 style={{ "margin": "0", "fontSize": "17px", "fontWeight": "600" }}>
                          {"Inventaire de décembre"}
                        </h2>
                        <span style={{ "fontSize": "13px", "color": "#5E5A52" }}>
                          {"Rappel le dernier vendredi du mois"}
                        </span>
                      </div>
                      {" "}
                      <table style={{ "width": "100%", "minWidth": "520px", "borderCollapse": "collapse" }}>
                        <thead>
                          <tr>
                            <th>
                              {"Fourniture"}
                            </th>
                            <th>
                              {"Théorique"}
                            </th>
                            <th>
                              {"Compté"}
                            </th>
                            <th>
                              {"Écart"}
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {list(v.inv).map((i: any, __i: number) => (
                            <Fragment key={__i}>
                            <tr>
                              <td>
                                {i?.n}
                              </td>
                              <td>
                                {i?.th}
                              </td>
                              <td>
                                <input type="text" defaultValue={i?.c} aria-label="Quantité comptée" style={{ "width": "70px", "minHeight": "38px", "border": "1px solid #CFC8BB", "borderRadius": "12px", "padding": "0 8px", "fontSize": "14px", "boxSizing": "border-box" }} />
                              </td>
                              <td style={sx(`font-weight: 600; color: ${i?.col ?? ""}`)}>
                                {i?.e}
                              </td>
                            </tr>
                            </Fragment>
                          ))}
                        </tbody>
                      </table>
                      {" "}
                      <div style={{ "padding": "14px 16px" }}>
                        {" "}
                        {v.invDone ? (
                          <>
                          <div style={{ "background": "#E2EDE6", "color": "#1F4A36", "borderRadius": "12px", "padding": "12px", "fontSize": "14px", "fontWeight": "600" }}>
                            {"✓ Inventaire validé : stock corrigé, écart de 38,20 € enregistré pour la comptabilité."}
                          </div>
                          </>
                        ) : null}
                        {" "}
                        {v.invOpen ? (
                          <>
                          <button type="button" onClick={v.validateInv} style={{ "minHeight": "44px", "padding": "0 18px", "borderRadius": "12px", "border": "0", "background": "#0F3B2C", "color": "#F5F0E4", "fontSize": "14px", "fontWeight": "600" }}>
                            {"Valider l'inventaire"}
                          </button>
                          </>
                        ) : null}
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    <div style={{ "flex": "1 1 280px", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "20px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                      {" "}
                      <h2 style={{ "margin": "0 0 10px", "fontSize": "17px", "fontWeight": "600" }}>
                        {"Les plus utilisées ce mois"}
                      </h2>
                      {" "}
                      {list(v.topUsed).map((u: any, __i: number) => (
                        <Fragment key={__i}>
                        <div style={{ "display": "flex", "alignItems": "center", "gap": "10px", "padding": "8px 0", "borderTop": "1px solid #F3EFE8", "fontSize": "14px" }}>
                          <span style={{ "flex": "1" }}>
                            {u?.n}
                          </span>
                          <div style={{ "width": "80px", "height": "6px", "background": "#F3EFE8", "borderRadius": "20px", "overflow": "hidden" }}>
                            <div style={sx(`width: ${u?.w ?? ""}%; height: 100%; background: #1E5B44`)}></div>
                          </div>
                          <strong style={{ "width": "30px", "textAlign": "right" }}>
                            {u?.q}
                          </strong>
                        </div>
                        </Fragment>
                      ))}
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                  </>
                ) : null}
                {" "}
                {v.st_moves ? (
                  <>
                  {" "}
                  <div style={{ "overflowX": "auto", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                    {" "}
                    <table style={{ "width": "100%", "minWidth": "760px", "borderCollapse": "collapse" }}>
                      <thead>
                        <tr>
                          <th>
                            {"Quand"}
                          </th>
                          <th>
                            {"Fourniture"}
                          </th>
                          <th>
                            {"Mouvement"}
                          </th>
                          <th>
                            {"Origine"}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {list(v.moves).map((m: any, __i: number) => (
                          <Fragment key={__i}>
                          <tr>
                            <td style={{ "fontSize": "13px", "whiteSpace": "nowrap" }}>
                              {m?.d}
                            </td>
                            <td>
                              {m?.n}
                            </td>
                            <td style={sx(`font-weight: 600; color: ${m?.c ?? ""}`)}>
                              {m?.q}
                            </td>
                            <td style={{ "fontSize": "13px" }}>
                              {m?.o}
                            </td>
                          </tr>
                          </Fragment>
                        ))}
                      </tbody>
                    </table>
                    {" "}
                  </div>
                  {" "}
                  </>
                ) : null}
                {" "}
              </div>
              {" "}
              </>
            ) : null}
            {" "}
            {v.is?.st ? (
              <>
              {" "}
              <div className="sec">
                {" "}
                <h1 style={{ "margin": "0 0 16px", "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "34px" }}>
                  {"Sous-traitants"}
                </h1>
                {" "}
                <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fill, minmax(280px, 1fr))", "gap": "14px" }}>
                  {" "}
                  {list(v.subs).map((u: any, __i: number) => (
                    <Fragment key={__i}>
                    {" "}
                    <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                      {" "}
                      <div style={{ "display": "flex", "justifyContent": "space-between", "gap": "8px", "alignItems": "center" }}>
                        <strong style={{ "fontSize": "15px" }}>
                          {u?.n}
                        </strong>
                        <span style={sx(`font-size: 12px; font-weight: 600; padding: 4px 9px; border-radius: 20px; background: ${u?.bg ?? ""}; color: ${u?.fg ?? ""}`)}>
                          {u?.st}
                        </span>
                      </div>
                      {" "}
                      <div style={{ "fontSize": "14px", "margin": "8px 0 4px" }}>
                        {u?.w}
                      </div>
                      {" "}
                      <div style={{ "fontSize": "13px", "color": "#5E5A52" }}>
                        {u?.car}{" · envoyé le "}{u?.out}{" · retour prévu "}{u?.back}
                      </div>
                      {" "}
                      <div style={{ "fontSize": "13px", "marginTop": "8px" }}>
                        {"Coût "}{u?.cost}{" · refacturé "}{u?.bill}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    </Fragment>
                  ))}
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              </>
            ) : null}
            {" "}
            {v.is?.money ? (
              <>
              {" "}
              <div className="sec">
                {" "}
                <h1 style={{ "margin": "0 0 16px", "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "34px" }}>
                  {"Rentabilité · décembre"}
                </h1>
                {" "}
                <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(190px, 1fr))", "gap": "12px", "marginBottom": "18px" }}>
                  {" "}
                  <div style={{ "background": "#EEF4F0", "color": "#18241E", "borderRadius": "18px", "padding": "16px 18px" }}>
                    <div style={{ "fontSize": "13px", "color": "#6B675F" }}>
                      {"Chiffre d'affaires HT"}
                    </div>
                    <div style={{ "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "28px" }}>
                      {"38 420 €"}
                    </div>
                  </div>
                  {" "}
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "16px 18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                    <div style={{ "fontSize": "13px", "color": "#5E5A52" }}>
                      {"Marge brute"}
                    </div>
                    <div style={{ "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "28px" }}>
                      {"41 %"}
                    </div>
                  </div>
                  {" "}
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "16px 18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                    <div style={{ "fontSize": "13px", "color": "#5E5A52" }}>
                      {"Occupation des ponts"}
                    </div>
                    <div style={{ "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "28px" }}>
                      {"82 %"}
                    </div>
                  </div>
                  {" "}
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "16px 18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                    <div style={{ "fontSize": "13px", "color": "#5E5A52" }}>
                      {"Heures facturées / pointées"}
                    </div>
                    <div style={{ "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "28px" }}>
                      {"94 %"}
                    </div>
                  </div>
                  {" "}
                </div>
                {" "}
                <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "20px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                  {" "}
                  <h2 style={{ "margin": "0 0 14px", "fontSize": "17px", "fontWeight": "600" }}>
                    {"Marge par voiture"}
                  </h2>
                  {" "}
                  {list(v.margins).map((m: any, __i: number) => (
                    <Fragment key={__i}>
                    {" "}
                    <div style={{ "display": "flex", "flexWrap": "wrap", "alignItems": "center", "gap": "8px 16px", "padding": "9px 0", "borderTop": "1px solid #F3EFE8" }}>
                      {" "}
                      <span style={{ "flex": "0 0 200px", "fontSize": "14px", "fontWeight": "600" }}>
                        {m?.car}
                      </span>
                      {" "}
                      <span style={{ "flex": "0 0 170px", "fontSize": "13px", "color": "#3D3A35" }}>
                        {"CA "}{m?.ca}{" · coût "}{m?.cost}
                      </span>
                      {" "}
                      <div style={{ "flex": "1 1 200px", "height": "10px", "background": "#F3EFE8", "borderRadius": "5px", "overflow": "hidden" }}>
                        <div style={sx(`width: ${m?.pct ?? ""}%; height: 100%; background: ${m?.col ?? ""}`)}></div>
                      </div>
                      {" "}
                      <strong style={sx(`flex: 0 0 50px; text-align: right; color: ${m?.col ?? ""}`)}>
                        {m?.pct}{" %"}
                      </strong>
                      {" "}
                    </div>
                    {" "}
                    </Fragment>
                  ))}
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              </>
            ) : null}
            {" "}
            {v.is?.docs ? (
              <>
              {" "}
              <div className="sec">
                {" "}
                <h1 style={{ "margin": "0 0 16px", "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "34px" }}>
                  {"Devis et factures"}
                </h1>
                {" "}
                <div style={{ "overflowX": "auto", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                  {" "}
                  <table style={{ "width": "100%", "minWidth": "760px", "borderCollapse": "collapse" }}>
                    <thead>
                      <tr>
                        <th>
                          {"Document"}
                        </th>
                        <th>
                          {"Voiture · client"}
                        </th>
                        <th>
                          {"Montant HT"}
                        </th>
                        <th>
                          {"Signature"}
                        </th>
                        <th>
                          {"Acompte"}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ "fontWeight": "600" }}>
                          {"Devis D-118 · plancher AR"}
                        </td>
                        <td>
                          {"Super 5 Baccara · Marin B."}
                        </td>
                        <td>
                          {"577 €"}
                        </td>
                        <td>
                          <span style={{ "fontSize": "12px", "fontWeight": "600", "padding": "4px 9px", "borderRadius": "20px", "background": "#F1EBDB", "color": "#143F2F" }}>
                            {"En attente"}
                          </span>
                        </td>
                        <td>
                          {"30 % à la signature"}
                        </td>
                      </tr>
                      <tr>
                        <td style={{ "fontWeight": "600" }}>
                          {"Facture F-087"}
                        </td>
                        <td>
                          {"Super 5 Baccara · Marin B."}
                        </td>
                        <td>
                          {"1 690 €"}
                        </td>
                        <td>
                          <span style={{ "fontSize": "12px", "fontWeight": "600", "padding": "4px 9px", "borderRadius": "20px", "background": "#E2EDE6", "color": "#1F4A36" }}>
                            {"Signé le 2 déc."}
                          </span>
                        </td>
                        <td>
                          {"Payé en ligne"}
                        </td>
                      </tr>
                      <tr>
                        <td style={{ "fontWeight": "600" }}>
                          {"Facture F-090 · pièces train AR"}
                        </td>
                        <td>
                          {"Super 5 Baccara · Marin B."}
                        </td>
                        <td>
                          {"260 €"}
                        </td>
                        <td>
                          <span style={{ "fontSize": "12px", "fontWeight": "600", "padding": "4px 9px", "borderRadius": "20px", "background": "#E6EDF2", "color": "#23465C" }}>
                            {"Envoyée le 6 déc."}
                          </span>
                        </td>
                        <td>
                          {"Paiement en ligne attendu"}
                        </td>
                      </tr>
                      <tr>
                        <td style={{ "fontWeight": "600" }}>
                          {"Devis D-121 · moteur"}
                        </td>
                        <td>
                          {"205 GTI · Julien R."}
                        </td>
                        <td>
                          {"2 600 €"}
                        </td>
                        <td>
                          <span style={{ "fontSize": "12px", "fontWeight": "600", "padding": "4px 9px", "borderRadius": "20px", "background": "#E2EDE6", "color": "#1F4A36" }}>
                            {"Signé le 1er déc."}
                          </span>
                        </td>
                        <td>
                          {"Payé en ligne"}
                        </td>
                      </tr>
                      <tr>
                        <td style={{ "fontWeight": "600" }}>
                          {"Devis D-124 · initial"}
                        </td>
                        <td>
                          {"Supercinq GT Turbo · Sophie T."}
                        </td>
                        <td>
                          {"4 150 €"}
                        </td>
                        <td>
                          <span style={{ "fontSize": "12px", "fontWeight": "600", "padding": "4px 9px", "borderRadius": "20px", "background": "#ECE8E0", "color": "#3D3A35" }}>
                            {"Brouillon"}
                          </span>
                        </td>
                        <td>
                          {"–"}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  {" "}
                </div>
                {" "}
                <p style={{ "margin": "12px 0 0", "fontSize": "14px", "color": "#3D3A35" }}>
                  {"Les devis sont chiffrés avec "}
                  <a href="/creer-mon-garage">
                    {"votre profil et vos tarifs"}
                  </a>
                  {", modifiables ligne par ligne."}
                </p>
                {" "}
              </div>
              {" "}
              </>
            ) : null}
            {" "}
            {v.is?.team ? (
              <>
              {" "}
              <div className="sec">
                {" "}
                <div style={{ "display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "alignItems": "center", "gap": "12px", "marginBottom": "6px" }}>
                  <h1 style={{ "margin": "0", "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "34px" }}>
                    {"Collaborateurs et accès"}
                  </h1>
                  <button type="button" onClick={v.toggleAdd} style={{ "minHeight": "44px", "padding": "0 18px", "borderRadius": "12px", "border": "0", "background": "#0F3B2C", "color": "#F5F0E4", "fontSize": "14px", "fontWeight": "600" }}>
                    {"+ Nouveau collaborateur"}
                  </button>
                </div>
                {" "}
                <p style={{ "margin": "0 0 16px", "fontSize": "15px", "color": "#3D3A35" }}>
                  {"Vous créez le compte à l'arrivée de la personne et lui remettez son code. Vous choisissez ce qu'elle voit."}
                </p>
                {" "}
                {v.adding ? (
                  <>
                  {" "}
                  <div style={{ "background": "#F1EBDB", "borderRadius": "18px", "padding": "18px", "marginBottom": "16px", "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(200px, 1fr))", "gap": "12px", "alignItems": "end" }}>
                    {" "}
                    <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                      {"Nom"}
                      <input type="text" defaultValue="Nadia K." style={{ "minHeight": "44px", "border": "1px solid #CFC8BB", "borderRadius": "12px", "padding": "0 10px", "fontSize": "15px", "boxSizing": "border-box" }} />
                    </label>
                    {" "}
                    <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                      {"Poste"}
                      <select style={{ "minHeight": "44px", "border": "1px solid #CFC8BB", "borderRadius": "12px", "padding": "0 10px", "fontSize": "15px", "background": "#FFFFFF" }}>
                        <option>
                          {"Sellière"}
                        </option>
                        <option>
                          {"Mécanicien"}
                        </option>
                        <option>
                          {"Carrossier"}
                        </option>
                        <option>
                          {"Peintre"}
                        </option>
                        <option>
                          {"Chef d'atelier"}
                        </option>
                      </select>
                    </label>
                    {" "}
                    <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                      {"Date d'arrivée"}
                      <input type="text" defaultValue="4 janv. 2027" style={{ "minHeight": "44px", "border": "1px solid #CFC8BB", "borderRadius": "12px", "padding": "0 10px", "fontSize": "15px", "boxSizing": "border-box" }} />
                    </label>
                    {" "}
                    <button type="button" onClick={v.createCode} style={{ "minHeight": "44px", "borderRadius": "12px", "border": "0", "background": "#C9A45C", "color": "#0F3B2C", "fontSize": "14px", "fontWeight": "700" }}>
                      {"Créer et générer le code"}
                    </button>
                    {" "}
                  </div>
                  {" "}
                  </>
                ) : null}
                {" "}
                <div style={{ "overflowX": "auto", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                  {" "}
                  <table style={{ "width": "100%", "minWidth": "860px", "borderCollapse": "collapse" }}>
                    <thead>
                      <tr>
                        <th>
                          {"Collaborateur"}
                        </th>
                        <th>
                          {"Rôle"}
                        </th>
                        <th>
                          {"Compétences"}
                        </th>
                        <th>
                          {"Code d'accès"}
                        </th>
                        <th>
                          {"Voit les prix"}
                        </th>
                        <th></th>
                      </tr>
                    </thead>
                    <tbody>
                      {list(v.team).map((m: any, __i: number) => (
                        <Fragment key={__i}>
                        <tr>
                          <td style={{ "fontWeight": "600" }}>
                            {m?.n}
                          </td>
                          <td>
                            {m?.role}
                          </td>
                          <td style={{ "fontSize": "13px" }}>
                            {m?.skills}
                          </td>
                          <td>
                            <span style={sx(`font-family: 'IBM Plex Mono', monospace; font-size: 13px; background: ${m?.codeBg ?? ""}; padding: 5px 9px; border-radius: 10px`)}>
                              {m?.code}
                            </span>
                          </td>
                          <td>
                            <button type="button" onClick={m?.togglePrice} aria-pressed={m?.price} aria-label="Voit les prix" style={sx(`width: 52px; height: 30px; border-radius: 15px; border: 0; background: ${m?.swBg ?? ""}; position: relative; padding: 0`)}>
                              <span style={sx(`position: absolute; top: 3px; left: ${m?.swX ?? ""}; width: 24px; height: 24px; border-radius: 50%; background: #FFFFFF; transition: left .2s`)}></span>
                            </button>
                          </td>
                          <td style={{ "whiteSpace": "nowrap" }}>
                            <button type="button" onClick={m?.regen} style={{ "background": "none", "border": "0", "color": "#1E5B44", "fontWeight": "600", "fontSize": "13px", "minHeight": "40px" }}>
                              {"Nouveau code"}
                            </button>
                          </td>
                        </tr>
                        </Fragment>
                      ))}
                    </tbody>
                  </table>
                  {" "}
                </div>
                {" "}
                {v.newCode ? (
                  <>
                  {" "}
                  <div style={{ "marginTop": "16px", "background": "#EEF4F0", "color": "#18241E", "borderRadius": "18px", "padding": "20px", "display": "flex", "flexWrap": "wrap", "alignItems": "center", "justifyContent": "space-between", "gap": "14px" }}>
                    {" "}
                    <div>
                      <div style={{ "fontSize": "13px", "color": "#6B675F" }}>
                        {"Code à remettre à "}{v.newFor}
                      </div>
                      <div style={{ "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "30px", "letterSpacing": ".1em", "color": "#9A7635", "marginTop": "4px" }}>
                        {v.newCode}
                      </div>
                    </div>
                    {" "}
                    <div style={{ "display": "flex", "gap": "8px" }}>
                      <button type="button" style={{ "minHeight": "44px", "padding": "0 16px", "borderRadius": "12px", "border": "1px solid #DCE8E1", "background": "transparent", "color": "#18241E", "fontWeight": "600" }}>
                        {"Imprimer"}
                      </button>
                      <button type="button" style={{ "minHeight": "44px", "padding": "0 16px", "borderRadius": "12px", "border": "0", "background": "#C9A45C", "color": "#0F3B2C", "fontWeight": "700" }}>
                        {"Envoyer par SMS"}
                      </button>
                    </div>
                    {" "}
                  </div>
                  {" "}
                  </>
                ) : null}
                {" "}
              </div>
              {" "}
              </>
            ) : null}
            {" "}
            {v.is?.profile ? (
              <>
              {" "}
              <div className="sec">
                {" "}
                <h1 style={{ "margin": "0 0 16px", "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "34px" }}>
                  {"Profil du garage et tarifs"}
                </h1>
                {" "}
                <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(280px, 1fr))", "gap": "14px" }}>
                  {" "}
                  <a href="/creer-mon-garage" style={{ "display": "block", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "22px", "textDecoration": "none", "color": "#18241E", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                    <strong style={{ "fontSize": "17px" }}>
                      {"Profil complet"}
                    </strong>
                    <p style={{ "margin": "8px 0 0", "fontSize": "14px", "color": "#3D3A35", "lineHeight": "1.5" }}>
                      {"Entreprise, équipe, ponts et cabines, équipements, sous-traitants, conditions."}
                    </p>
                    <span style={{ "display": "block", "marginTop": "12px", "color": "#1E5B44", "fontWeight": "600", "fontSize": "14px" }}>
                      {"Modifier →"}
                    </span>
                  </a>
                  {" "}
                  <a href="/creer-mon-garage" style={{ "display": "block", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "22px", "textDecoration": "none", "color": "#18241E", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                    <strong style={{ "fontSize": "17px" }}>
                      {"Grille de tarifs"}
                    </strong>
                    <p style={{ "margin": "8px 0 0", "fontSize": "14px", "color": "#3D3A35", "lineHeight": "1.5" }}>
                      {"T1, T2, T3, mécanique, peinture, ingrédients, coefficients. Aperçu du devis en direct."}
                    </p>
                    <span style={{ "display": "block", "marginTop": "12px", "color": "#1E5B44", "fontWeight": "600", "fontSize": "14px" }}>
                      {"Modifier →"}
                    </span>
                  </a>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              </>
            ) : null}
            {" "}
            {v.is?.kpi ? (
              <>
              {" "}
              <div className="sec">
                {" "}
                <h1 style={{ "margin": "0 0 6px", "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "34px" }}>
                  {"Indicateurs clés · décembre"}
                </h1>
                {" "}
                <p style={{ "margin": "0 0 16px", "fontSize": "15px", "color": "#3D3A35" }}>
                  {"Calculés automatiquement à partir du planning, du pointage, des factures et des avis clients."}
                </p>
                {" "}
                <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(200px, 1fr))", "gap": "12px", "marginBottom": "18px" }}>
                  {" "}
                  {list(v.kpiCards).map((k: any, __i: number) => (
                    <Fragment key={__i}>
                    {" "}
                    <div style={sx(`background: ${k?.bg ?? ""}; color: ${k?.fg ?? ""}; border: 1px solid #ECE7DE; border-radius: 18px; padding: 16px 18px; box-shadow: 0 14px 34px -20px rgba(24,36,30,.14)`)}>
                      <div style={{ "fontSize": "13px", "opacity": ".8" }}>
                        {k?.l}
                      </div>
                      <div style={{ "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "30px", "marginTop": "2px" }}>
                        {k?.v}
                      </div>
                      <div style={sx(`font-size: 12px; margin-top: 4px; color: ${k?.c ?? ""}`)}>
                        {k?.s}
                      </div>
                    </div>
                    {" "}
                    </Fragment>
                  ))}
                  {" "}
                </div>
                {" "}
                <div style={{ "overflowX": "auto", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                  {" "}
                  <table style={{ "width": "100%", "minWidth": "720px", "borderCollapse": "collapse" }}>
                    <thead>
                      <tr>
                        <th>
                          {"Indicateur"}
                        </th>
                        <th>
                          {"Décembre"}
                        </th>
                        <th>
                          {"Novembre"}
                        </th>
                        <th>
                          {"Objectif"}
                        </th>
                        <th>
                          {"Tendance"}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {list(v.kpiRows).map((r: any, __i: number) => (
                        <Fragment key={__i}>
                        <tr>
                          <td style={{ "fontWeight": "600" }}>
                            {r?.n}
                          </td>
                          <td>
                            <strong>
                              {r?.a}
                            </strong>
                          </td>
                          <td>
                            {r?.b}
                          </td>
                          <td>
                            {r?.o}
                          </td>
                          <td>
                            <span style={sx(`font-size: 12px; font-weight: 600; padding: 4px 9px; border-radius: 20px; background: ${r?.bg ?? ""}; color: ${r?.fg ?? ""}`)}>
                              {r?.t}
                            </span>
                          </td>
                        </tr>
                        </Fragment>
                      ))}
                    </tbody>
                  </table>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              </>
            ) : null}
            {" "}
            {v.is?.recep ? (
              <>
              {" "}
              <div className="sec">
                {" "}
                <div style={{ "display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "alignItems": "center", "gap": "12px", "marginBottom": "6px" }}>
                  {" "}
                  <h1 style={{ "margin": "0", "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "34px" }}>
                    {"Réception et restitution"}
                  </h1>
                  {" "}
                  <div style={{ "display": "inline-flex", "background": "#F1EDE6", "borderRadius": "22px", "padding": "4px" }}>
                    {list(v.recTabs).map((t: any, __i: number) => (
                      <Fragment key={__i}>
                      <button type="button" onClick={t?.go} aria-pressed={t?.on} style={sx(t?.style)}>
                        {t?.l}
                      </button>
                      </Fragment>
                    ))}
                  </div>
                  {" "}
                </div>
                {" "}
                <p style={{ "margin": "0 0 16px", "fontSize": "15px", "color": "#3D3A35" }}>
                  {"L'état des lieux est fait sur tablette avec le client, signé sur place, puis rangé dans le fichier du véhicule."}
                </p>
                {" "}
                {v.recIn ? (
                  <>
                  {" "}
                  <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(340px, 1fr))", "gap": "16px" }}>
                    {" "}
                    <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "20px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                      {" "}
                      <div style={{ "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "12px", "color": "#1E5B44", "letterSpacing": ".1em" }}>
                        {"ARRIVÉE · MAR. 8 DÉC. · 9 H"}
                      </div>
                      {" "}
                      <h2 style={{ "margin": "4px 0 14px", "fontSize": "20px", "fontWeight": "600" }}>
                        {"Supercinq GT Turbo · Sophie T."}
                      </h2>
                      {" "}
                      <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(140px, 1fr))", "gap": "10px", "marginBottom": "14px" }}>
                        {" "}
                        <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                          {"Kilométrage"}
                          <input type="text" defaultValue="128 450 km" style={{ "minHeight": "44px", "border": "1px solid #CFC8BB", "borderRadius": "12px", "padding": "0 10px", "fontSize": "15px", "boxSizing": "border-box" }} />
                        </label>
                        {" "}
                        <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                          {"Carburant"}
                          <select style={{ "minHeight": "44px", "border": "1px solid #CFC8BB", "borderRadius": "12px", "padding": "0 10px", "fontSize": "15px", "background": "#FFFFFF" }}>
                            <option>
                              {"1/4"}
                            </option>
                            <option>
                              {"1/2"}
                            </option>
                            <option>
                              {"3/4"}
                            </option>
                            <option>
                              {"Plein"}
                            </option>
                          </select>
                        </label>
                        {" "}
                        <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                          {"Clés remises"}
                          <input type="text" defaultValue="2 + télécommande" style={{ "minHeight": "44px", "border": "1px solid #CFC8BB", "borderRadius": "12px", "padding": "0 10px", "fontSize": "15px", "boxSizing": "border-box" }} />
                        </label>
                        {" "}
                      </div>
                      {" "}
                      <div style={{ "fontSize": "14px", "fontWeight": "600", "marginBottom": "8px" }}>
                        {"Photos des 8 angles"}
                      </div>
                      {" "}
                      <div style={{ "display": "grid", "gridTemplateColumns": "repeat(4, 1fr)", "gap": "6px", "marginBottom": "14px" }}>
                        {" "}
                        {list(v.angles).map((a: any, __i: number) => (
                          <Fragment key={__i}>
                          <div style={{ "aspectRatio": "4 / 3", "borderRadius": "12px", "background": "linear-gradient(135deg,#F0ECE4,#CFC9BD)", "display": "flex", "alignItems": "flex-end", "padding": "5px", "boxSizing": "border-box", "fontSize": "11px", "color": "#3D3A35" }}>
                            {a}
                          </div>
                          </Fragment>
                        ))}
                        {" "}
                      </div>
                      {" "}
                      <div style={{ "fontSize": "14px", "fontWeight": "600", "marginBottom": "6px" }}>
                        {"Dommages constatés"}
                      </div>
                      {" "}
                      <ul style={{ "margin": "0 0 14px", "paddingLeft": "18px", "fontSize": "14px", "lineHeight": "1.7", "color": "#3D3A35" }}>
                        <li>
                          {"Rayure 15 cm sur l'aile avant droite"}
                        </li>
                        <li>
                          {"Éclat au pare-brise, côté passager"}
                        </li>
                        <li>
                          {"Siège conducteur : déchirure du bourrelet"}
                        </li>
                      </ul>
                      {" "}
                      <div style={{ "fontSize": "14px", "fontWeight": "600", "marginBottom": "6px" }}>
                        {"Objets laissés dans la voiture"}
                      </div>
                      {" "}
                      <div style={{ "display": "flex", "flexWrap": "wrap", "gap": "6px" }}>
                        <span style={{ "background": "#F1EBDB", "borderRadius": "14px", "padding": "5px 11px", "fontSize": "13px" }}>
                          {"Façade d'autoradio"}
                        </span>
                        <span style={{ "background": "#F1EBDB", "borderRadius": "14px", "padding": "5px 11px", "fontSize": "13px" }}>
                          {"Carnet d'entretien"}
                        </span>
                        <span style={{ "background": "#F1EBDB", "borderRadius": "14px", "padding": "5px 11px", "fontSize": "13px" }}>
                          {"Triangle et gilet"}
                        </span>
                        <span style={{ "background": "#F1EBDB", "borderRadius": "14px", "padding": "5px 11px", "fontSize": "13px" }}>
                          {"Roue de secours"}
                        </span>
                      </div>
                      {" "}
                    </div>
                    {" "}
                    <div style={{ "background": "#EEF4F0", "color": "#18241E", "borderRadius": "18px", "padding": "20px", "alignSelf": "start" }}>
                      {" "}
                      <h2 style={{ "margin": "0 0 8px", "fontSize": "18px", "fontWeight": "600" }}>
                        {"Signature du client"}
                      </h2>
                      {" "}
                      <p style={{ "margin": "0 0 14px", "fontSize": "14px", "color": "#6B675F", "lineHeight": "1.5" }}>
                        {"Le client relit l'état des lieux et signe. Une copie PDF lui est envoyée et apparaît dans son espace de suivi."}
                      </p>
                      {" "}
                      {v.inSigned ? (
                        <>
                        <div style={{ "background": "#DCEBE2", "borderRadius": "16px", "padding": "14px", "fontSize": "14px" }}>
                          {"✓ Signé par Sophie T. à 9 h 12 · PDF envoyé"}
                        </div>
                        </>
                      ) : null}
                      {" "}
                      {v.inOpen ? (
                        <>
                        <div style={{ "height": "90px", "border": "1.5px dashed #DCE8E1", "borderRadius": "12px", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontSize": "13px", "color": "#6B675F", "marginBottom": "12px" }}>
                          {"Zone de signature"}
                        </div>
                        <button type="button" onClick={v.signIn} style={{ "width": "100%", "minHeight": "46px", "borderRadius": "12px", "border": "0", "background": "#C9A45C", "color": "#0F3B2C", "fontSize": "15px", "fontWeight": "700" }}>
                          {"Faire signer et créer l'OR"}
                        </button>
                        </>
                      ) : null}
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                  </>
                ) : null}
                {" "}
                {v.recOut ? (
                  <>
                  {" "}
                  <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(340px, 1fr))", "gap": "16px" }}>
                    {" "}
                    <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "20px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                      {" "}
                      <div style={{ "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "12px", "color": "#1E5B44", "letterSpacing": ".1em" }}>
                        {"LIVRAISON · LUN. 7 DÉC. · 16 H"}
                      </div>
                      {" "}
                      <h2 style={{ "margin": "4px 0 14px", "fontSize": "20px", "fontWeight": "600" }}>
                        {"4L GTL · Patrick L."}
                      </h2>
                      {" "}
                      {list(v.outChecks).map((c: any, __i: number) => (
                        <Fragment key={__i}>
                        {" "}
                        <div style={{ "display": "flex", "alignItems": "center", "gap": "12px", "padding": "10px 0", "borderTop": "1px solid #F3EFE8", "fontSize": "14px" }}>
                          <span style={sx(`width: 22px; height: 22px; border-radius: 10px; background: ${c?.bg ?? ""}; border: 2px solid #1E5B44; color: #FFFFFF; display: flex; align-items: center; justify-content: center; font-size: 13px; flex: none`)}>
                            {c?.m}
                          </span>
                          <span style={{ "flex": "1" }}>
                            {c?.t}
                          </span>
                          <span style={{ "fontSize": "13px", "color": "#5E5A52" }}>
                            {c?.i}
                          </span>
                        </div>
                        {" "}
                        </Fragment>
                      ))}
                      {" "}
                    </div>
                    {" "}
                    <div style={{ "background": "#EEF4F0", "color": "#18241E", "borderRadius": "18px", "padding": "20px", "alignSelf": "start" }}>
                      {" "}
                      <h2 style={{ "margin": "0 0 8px", "fontSize": "18px", "fontWeight": "600" }}>
                        {"Restitution signée"}
                      </h2>
                      {" "}
                      <p style={{ "margin": "0 0 14px", "fontSize": "14px", "color": "#6B675F", "lineHeight": "1.5" }}>
                        {"Kilométrage de sortie 84 312 km. Le client signe la restitution, la voiture passe en « Livrée » et la garantie démarre."}
                      </p>
                      {" "}
                      {v.outSigned ? (
                        <>
                        <div style={{ "background": "#DCEBE2", "borderRadius": "16px", "padding": "14px", "fontSize": "14px" }}>
                          {"✓ Restituée le 7 déc. à 16 h 20 · garantie 12 mois activée"}
                        </div>
                        </>
                      ) : null}
                      {" "}
                      {v.outOpen ? (
                        <>
                        <button type="button" onClick={v.signOut} style={{ "width": "100%", "minHeight": "46px", "borderRadius": "12px", "border": "0", "background": "#C9A45C", "color": "#0F3B2C", "fontSize": "15px", "fontWeight": "700" }}>
                          {"Faire signer la restitution"}
                        </button>
                        </>
                      ) : null}
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                  </>
                ) : null}
                {" "}
              </div>
              {" "}
              </>
            ) : null}
            {" "}
            {v.is?.clients ? (
              <>
              {" "}
              <div className="sec">
                {" "}
                <div style={{ "display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "alignItems": "center", "gap": "12px", "marginBottom": "16px" }}>
                  <h1 style={{ "margin": "0", "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "34px" }}>
                    {"Clients et véhicules"}
                  </h1>
                  <label style={{ "display": "flex" }}>
                    <span style={{ "position": "absolute", "left": "-9999px" }}>
                      {"Rechercher"}
                    </span>
                    <input type="text" placeholder="Nom, immatriculation, modèle…" style={{ "minHeight": "44px", "width": "300px", "maxWidth": "100%", "border": "1px solid #CFC8BB", "borderRadius": "22px", "padding": "0 16px", "fontSize": "14px", "boxSizing": "border-box", "background": "#FFFFFF" }} />
                  </label>
                </div>
                {" "}
                <div style={{ "display": "flex", "flexWrap": "wrap", "gap": "16px", "alignItems": "flex-start" }}>
                  {" "}
                  <div style={{ "flex": "1 1 280px", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "8px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                    {" "}
                    {list(v.cliList).map((c: any, __i: number) => (
                      <Fragment key={__i}>
                      {" "}
                      <button type="button" onClick={c?.pick} style={sx(`width: 100%; display: flex; justify-content: space-between; align-items: center; gap: 10px; padding: 12px; border: 0; border-radius: 16px; background: ${c?.bg ?? ""}; color: ${c?.fg ?? ""}; text-align: left; min-height: 56px`)}>
                        <span>
                          <strong style={{ "display": "block", "fontSize": "14px" }}>
                            {c?.car}
                          </strong>
                          <span style={{ "fontSize": "12px", "opacity": ".8" }}>
                            {c?.cl}{" · "}{c?.plate}
                          </span>
                        </span>
                        <span style={{ "fontSize": "12px", "opacity": ".8" }}>
                          {c?.n}{" passages"}
                        </span>
                      </button>
                      {" "}
                      </Fragment>
                    ))}
                    {" "}
                  </div>
                  {" "}
                  <div style={{ "flex": "999 1 460px", "minWidth": "0", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "22px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                    {" "}
                    <div style={{ "display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "gap": "10px" }}>
                      <div>
                        <h2 style={{ "margin": "0", "fontSize": "22px", "fontWeight": "600" }}>
                          {v.cliSel?.car}
                        </h2>
                        <div style={{ "fontSize": "14px", "color": "#3D3A35", "marginTop": "4px" }}>
                          {v.cliSel?.cl}{" · "}{v.cliSel?.tel}
                        </div>
                      </div>
                      <span style={{ "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "14px", "background": "#F5F0E4", "border": "1px solid #ECE7DE", "borderRadius": "10px", "padding": "6px 10px", "alignSelf": "start" }}>
                        {v.cliSel?.plate}
                      </span>
                    </div>
                    {" "}
                    <div style={{ "marginTop": "16px", "background": "#F1EBDB", "borderRadius": "16px", "padding": "14px 16px" }}>
                      {" "}
                      <div style={{ "fontSize": "13px", "fontWeight": "600", "marginBottom": "8px" }}>
                        {"Accès du client à son suivi"}
                      </div>
                      {" "}
                      {v.cliSel?.invited ? (
                        <>
                        <div style={{ "display": "flex", "flexWrap": "wrap", "alignItems": "center", "gap": "10px 18px", "fontSize": "14px" }}>
                          <span>
                            {v.cliSel?.mail}
                          </span>
                          <span>
                            {"Code de suivi "}
                            <strong style={{ "fontFamily": "'IBM Plex Mono', monospace", "letterSpacing": ".08em" }}>
                              {v.cliSel?.code}
                            </strong>
                          </span>
                          <span style={{ "fontSize": "12px", "fontWeight": "600", "padding": "4px 9px", "borderRadius": "20px", "background": "#E2EDE6", "color": "#1F4A36" }}>
                            {v.cliSel?.invSt}
                          </span>
                        </div>
                        </>
                      ) : null}
                      {" "}
                      {v.cliSel?.notInvited ? (
                        <>
                        <div style={{ "display": "flex", "flexWrap": "wrap", "gap": "8px", "alignItems": "center" }}>
                          <label style={{ "flex": "1 1 240px", "display": "flex" }}>
                            <span style={{ "position": "absolute", "left": "-9999px" }}>
                              {"E-mail du client"}
                            </span>
                            <input type="text" defaultValue={v.cliSel?.mail} style={{ "flex": "1", "minHeight": "44px", "border": "1px solid #CFC8BB", "borderRadius": "12px", "padding": "0 12px", "fontSize": "15px", "boxSizing": "border-box", "background": "#FFFFFF" }} />
                          </label>
                          <button type="button" onClick={v.cliSel?.invite} style={{ "minHeight": "44px", "padding": "0 16px", "borderRadius": "12px", "border": "0", "background": "#0F3B2C", "color": "#F5F0E4", "fontSize": "14px", "fontWeight": "600" }}>
                            {"Envoyer l'accès"}
                          </button>
                        </div>
                        <div style={{ "fontSize": "12px", "color": "#5E5A52", "marginTop": "6px" }}>
                          {"Le client reçoit un e-mail avec un code de suivi. Il se connecte avec son e-mail et ce code."}
                        </div>
                        </>
                      ) : null}
                      {" "}
                    </div>
                    {" "}
                    <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(130px, 1fr))", "gap": "10px", "margin": "16px 0" }}>
                      {" "}
                      <div style={{ "background": "#F5F0E4", "borderRadius": "12px", "padding": "12px" }}>
                        <div style={{ "fontSize": "12px", "color": "#5E5A52" }}>
                          {"Kilométrage"}
                        </div>
                        <strong>
                          {v.cliSel?.km}
                        </strong>
                      </div>
                      {" "}
                      <div style={{ "background": "#F5F0E4", "borderRadius": "12px", "padding": "12px" }}>
                        <div style={{ "fontSize": "12px", "color": "#5E5A52" }}>
                          {"Client depuis"}
                        </div>
                        <strong>
                          {v.cliSel?.since}
                        </strong>
                      </div>
                      {" "}
                      <div style={{ "background": "#F5F0E4", "borderRadius": "12px", "padding": "12px" }}>
                        <div style={{ "fontSize": "12px", "color": "#5E5A52" }}>
                          {"CA total HT"}
                        </div>
                        <strong>
                          {v.cliSel?.ca}
                        </strong>
                      </div>
                      {" "}
                      <div style={{ "background": "#F5F0E4", "borderRadius": "12px", "padding": "12px" }}>
                        <div style={{ "fontSize": "12px", "color": "#5E5A52" }}>
                          {"Moteur"}
                        </div>
                        <strong>
                          {v.cliSel?.eng}
                        </strong>
                      </div>
                      {" "}
                    </div>
                    {" "}
                    <h3 style={{ "margin": "0 0 8px", "fontSize": "15px", "fontWeight": "600" }}>
                      {"Historique à l'atelier"}
                    </h3>
                    {" "}
                    {list(v.cliSel?.hist).map((h: any, __i: number) => (
                      <Fragment key={__i}>
                      {" "}
                      <div style={{ "display": "flex", "gap": "14px", "padding": "10px 0", "borderTop": "1px solid #F3EFE8", "fontSize": "14px" }}>
                        <span style={{ "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "12px", "color": "#1E5B44", "width": "90px", "flex": "none", "paddingTop": "2px" }}>
                          {h?.d}
                        </span>
                        <span style={{ "flex": "1" }}>
                          {h?.t}
                        </span>
                        <span style={{ "color": "#5E5A52" }}>
                          {h?.e}
                        </span>
                      </div>
                      {" "}
                      </Fragment>
                    ))}
                    {" "}
                    <div style={{ "display": "flex", "flexWrap": "wrap", "gap": "8px", "marginTop": "14px" }}>
                      <span style={{ "background": "#F1EBDB", "borderRadius": "14px", "padding": "6px 12px", "fontSize": "13px" }}>
                        {"Factures et devis"}
                      </span>
                      <span style={{ "background": "#F1EBDB", "borderRadius": "14px", "padding": "6px 12px", "fontSize": "13px" }}>
                        {"États des lieux signés"}
                      </span>
                      <span style={{ "background": "#F1EBDB", "borderRadius": "14px", "padding": "6px 12px", "fontSize": "13px" }}>
                        {"Photos avant / après"}
                      </span>
                      <span style={{ "background": "#F1EBDB", "borderRadius": "14px", "padding": "6px 12px", "fontSize": "13px" }}>
                        {"Carte grise"}
                      </span>
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              </>
            ) : null}
            {" "}
            {v.is?.relances ? (
              <>
              {" "}
              <div className="sec">
                {" "}
                <div style={{ "display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "alignItems": "center", "gap": "12px", "marginBottom": "16px" }}>
                  <h1 style={{ "margin": "0", "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "34px" }}>
                    {"Relances"}
                  </h1>
                  {" "}
                  <button type="button" onClick={v.toggleAuto} aria-pressed={v.autoRel} style={{ "display": "flex", "alignItems": "center", "gap": "10px", "minHeight": "44px", "padding": "0 14px", "borderRadius": "22px", "border": "1px solid #ECE7DE", "background": "#FFFFFF", "fontSize": "14px", "fontWeight": "600", "color": "#18241E" }}>
                    <span style={sx(`width: 40px; height: 24px; border-radius: 20px; background: ${v.autoBg ?? ""}; position: relative; flex: none`)}>
                      <span style={sx(`position: absolute; top: 3px; left: ${v.autoX ?? ""}; width: 18px; height: 18px; border-radius: 50%; background: #FFFFFF; transition: left .2s`)}></span>
                    </span>
                    {"Relance automatique à J+7 et J+14 (e-mail et SMS)"}
                  </button>
                </div>
                {" "}
                {list(v.relGroups).map((g: any, __i: number) => (
                  <Fragment key={__i}>
                  {" "}
                  <h2 style={{ "margin": "0 0 10px", "fontSize": "18px", "fontWeight": "600" }}>
                    {g?.t}
                  </h2>
                  {" "}
                  <div style={{ "overflowX": "auto", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "marginBottom": "20px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                    {" "}
                    <table style={{ "width": "100%", "minWidth": "760px", "borderCollapse": "collapse" }}>
                      <thead>
                        <tr>
                          <th>
                            {"Document"}
                          </th>
                          <th>
                            {"Client"}
                          </th>
                          <th>
                            {"Montant"}
                          </th>
                          <th>
                            {"Situation"}
                          </th>
                          <th>
                            {"Dernière relance"}
                          </th>
                          <th></th>
                        </tr>
                      </thead>
                      <tbody>
                        {list(g?.rows).map((r: any, __i: number) => (
                          <Fragment key={__i}>
                          <tr>
                            <td style={{ "fontWeight": "600" }}>
                              {r?.doc}
                            </td>
                            <td>
                              {r?.cl}
                            </td>
                            <td>
                              {r?.eur}
                            </td>
                            <td>
                              <span style={sx(`font-size: 12px; font-weight: 600; padding: 4px 9px; border-radius: 20px; background: ${r?.bg ?? ""}; color: ${r?.fg ?? ""}`)}>
                                {r?.st}
                              </span>
                            </td>
                            <td style={{ "fontSize": "13px" }}>
                              {r?.last}
                            </td>
                            <td style={{ "textAlign": "right" }}>
                              <button type="button" onClick={r?.go} style={sx(`min-height: 38px; padding: 0 14px; border-radius: 12px; border: ${r?.bd ?? ""}; background: ${r?.bbg ?? ""}; color: ${r?.bfg ?? ""}; font-size: 13px; font-weight: 600; white-space: nowrap`)}>
                                {r?.btn}
                              </button>
                            </td>
                          </tr>
                          </Fragment>
                        ))}
                      </tbody>
                    </table>
                    {" "}
                  </div>
                  {" "}
                  </Fragment>
                ))}
                {" "}
              </div>
              {" "}
              </>
            ) : null}
            {" "}
            {v.is?.fourn ? (
              <>
              {" "}
              <div className="sec">
                {" "}
                <h1 style={{ "margin": "0 0 16px", "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "34px" }}>
                  {"Fournisseurs"}
                </h1>
                {" "}
                <p style={{ "margin": "0 0 18px", "fontSize": "15px", "color": "#3D3A35", "maxWidth": "760px", "lineHeight": "1.5" }}>
                  {"Chaque fournisseur est relié de la façon la plus simple possible : automatiquement quand il propose une connexion, par son fichier de tarifs sinon, et à la main pour les petits spécialistes de pièces de collection."}
                </p>
                {" "}
                <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "20px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)", "marginBottom": "18px" }}>
                  <div style={{ "display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "alignItems": "center", "gap": "10px", "marginBottom": "4px" }}>
                    <h2 style={{ "margin": "0", "fontSize": "18px", "fontWeight": "600" }}>
                      {"Relier un fournisseur"}
                    </h2>
                    <span style={{ "fontSize": "13px", "color": "#5E5A52" }}>
                      {"3 façons, selon ce que propose le fournisseur"}
                    </span>
                  </div>
                  <p style={{ "margin": "0 0 14px", "fontSize": "14px", "color": "#3D3A35" }}>
                    {"Une fois relié, ses références, prix et délais apparaissent dans le catalogue, le comparateur et les devis."}
                  </p>
                  <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(220px, 1fr))", "gap": "10px", "marginBottom": "14px" }}>
                    {list(v.linkModes).map((l: any, __i: number) => (
                      <Fragment key={__i}>
                      <button type="button" onClick={l?.go} aria-pressed={l?.on} style={sx(`text-align: left; padding: 14px 16px; border-radius: 16px; border: ${l?.bd ?? ""}; background: ${l?.bg ?? ""}; color: #18241E; display: flex; flex-direction: column; gap: 4px`)}>
                        <span style={{ "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "11px", "letterSpacing": ".12em", "textTransform": "uppercase", "color": "#1E5B44" }}>
                          {l?.k}
                        </span>
                        <strong style={{ "fontSize": "15px", "fontWeight": "600" }}>
                          {l?.t}
                        </strong>
                        <span style={{ "fontSize": "13px", "color": "#5E5A52", "lineHeight": "1.4" }}>
                          {l?.s}
                        </span>
                      </button>
                      </Fragment>
                    ))}
                  </div>
                  {v.lm_api ? (
                    <>
                    <div style={{ "background": "#FBF9F4", "borderRadius": "16px", "padding": "16px", "display": "flex", "flexDirection": "column", "gap": "10px" }}>
                      <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                        {"Fournisseur ou catalogue"}
                        <select style={{ "minHeight": "44px", "border": "1px solid #CFC8BB", "borderRadius": "12px", "padding": "0 10px", "fontSize": "14px", "background": "#FFFFFF" }}>
                          <option>
                            {"Catalogue TecDoc (références toutes marques)"}
                          </option>
                          <option>
                            {"Grand distributeur de pièces (compte pro)"}
                          </option>
                          <option>
                            {"Fournisseur peinture (compte pro)"}
                          </option>
                        </select>
                      </label>
                      <div style={{ "display": "grid", "gridTemplateColumns": "1fr 1fr", "gap": "10px" }}>
                        <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                          {"Identifiant compte pro"}
                          <input type="text" defaultValue="ARM-75012" style={{ "minHeight": "44px", "border": "1px solid #CFC8BB", "borderRadius": "12px", "padding": "0 10px", "fontSize": "14px", "boxSizing": "border-box" }} />
                        </label>
                        <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                          {"Clé d’accès fournie par le fournisseur"}
                          <input type="text" defaultValue="••••••••••••" style={{ "minHeight": "44px", "border": "1px solid #CFC8BB", "borderRadius": "12px", "padding": "0 10px", "fontSize": "14px", "boxSizing": "border-box" }} />
                        </label>
                      </div>
                      {v.apiOn ? (
                        <>
                        <div style={{ "background": "#E2EDE6", "color": "#1F4A36", "borderRadius": "12px", "padding": "12px", "fontSize": "14px", "fontWeight": "600" }}>
                          {"✓ Connecté : 182 400 références synchronisées. Prix, remises et stock mis à jour chaque nuit. Commande possible depuis le devis."}
                        </div>
                        </>
                      ) : null}
                      {v.apiOff ? (
                        <>
                        <button type="button" onClick={v.connectApi} style={{ "minHeight": "44px", "padding": "0 18px", "borderRadius": "12px", "border": "0", "background": "#0F3B2C", "color": "#F5F0E4", "fontSize": "14px", "fontWeight": "600", "alignSelf": "flex-start" }}>
                          {"Connecter"}
                        </button>
                        </>
                      ) : null}
                    </div>
                    </>
                  ) : null}
                  {v.lm_file ? (
                    <>
                    <div style={{ "background": "#FBF9F4", "borderRadius": "16px", "padding": "16px", "display": "flex", "flexDirection": "column", "gap": "10px" }}>
                      <div style={{ "border": "1.5px dashed #B9B3A6", "borderRadius": "14px", "padding": "18px", "textAlign": "center", "fontSize": "14px", "color": "#3D3A35" }}>
                        {"Déposez le tarif reçu du fournisseur (Excel ou CSV)"}
                        <br />
                        <strong>
                          {"tarif-specialiste-renault-dec-2026.xlsx"}
                        </strong>
                        {" · 3 412 lignes"}
                      </div>
                      <div style={{ "fontSize": "13px", "fontWeight": "600" }}>
                        {"Colonnes reconnues automatiquement"}
                      </div>
                      <div style={{ "display": "flex", "flexWrap": "wrap", "gap": "6px", "fontSize": "13px" }}>
                        <span style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "10px", "padding": "6px 10px" }}>
                          {"Col. A → "}
                          <strong>
                            {"Référence"}
                          </strong>
                        </span>
                        <span style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "10px", "padding": "6px 10px" }}>
                          {"Col. B → "}
                          <strong>
                            {"Désignation"}
                          </strong>
                        </span>
                        <span style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "10px", "padding": "6px 10px" }}>
                          {"Col. D → "}
                          <strong>
                            {"Prix HT"}
                          </strong>
                        </span>
                        <span style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "10px", "padding": "6px 10px" }}>
                          {"Col. E → "}
                          <strong>
                            {"Remise"}
                          </strong>
                        </span>
                        <span style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "10px", "padding": "6px 10px" }}>
                          {"Col. F → "}
                          <strong>
                            {"Modèles compatibles"}
                          </strong>
                        </span>
                      </div>
                      {v.fileOn ? (
                        <>
                        <div style={{ "background": "#E2EDE6", "color": "#1F4A36", "borderRadius": "12px", "padding": "12px", "fontSize": "14px", "fontWeight": "600" }}>
                          {"✓ 3 412 pièces importées : 214 prix modifiés, 38 nouvelles références. Rappel de mise à jour le 1er de chaque mois."}
                        </div>
                        </>
                      ) : null}
                      {v.fileOff ? (
                        <>
                        <button type="button" onClick={v.importFile} style={{ "minHeight": "44px", "padding": "0 18px", "borderRadius": "12px", "border": "0", "background": "#0F3B2C", "color": "#F5F0E4", "fontSize": "14px", "fontWeight": "600", "alignSelf": "flex-start" }}>
                          {"Importer le tarif"}
                        </button>
                        </>
                      ) : null}
                    </div>
                    </>
                  ) : null}
                  {v.lm_man ? (
                    <>
                    <div style={{ "background": "#FBF9F4", "borderRadius": "16px", "padding": "16px", "display": "flex", "flexDirection": "column", "gap": "10px" }}>
                      <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(180px, 1fr))", "gap": "10px" }}>
                        <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                          {"Fournisseur"}
                          <input type="text" defaultValue="Sellier Baccara (artisan)" style={{ "minHeight": "44px", "border": "1px solid #CFC8BB", "borderRadius": "12px", "padding": "0 10px", "fontSize": "14px", "boxSizing": "border-box" }} />
                        </label>
                        <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                          {"Pièce"}
                          <input type="text" defaultValue="Garniture de siège cuir Baccara" style={{ "minHeight": "44px", "border": "1px solid #CFC8BB", "borderRadius": "12px", "padding": "0 10px", "fontSize": "14px", "boxSizing": "border-box" }} />
                        </label>
                        <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                          {"Référence"}
                          <input type="text" defaultValue="SB-GAR-01" style={{ "minHeight": "44px", "border": "1px solid #CFC8BB", "borderRadius": "12px", "padding": "0 10px", "fontSize": "14px", "boxSizing": "border-box" }} />
                        </label>
                        <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                          {"Prix HT"}
                          <input type="text" defaultValue="340 €" style={{ "minHeight": "44px", "border": "1px solid #CFC8BB", "borderRadius": "12px", "padding": "0 10px", "fontSize": "14px", "boxSizing": "border-box" }} />
                        </label>
                        <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                          {"Délai"}
                          <input type="text" defaultValue="15 jours" style={{ "minHeight": "44px", "border": "1px solid #CFC8BB", "borderRadius": "12px", "padding": "0 10px", "fontSize": "14px", "boxSizing": "border-box" }} />
                        </label>
                        <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                          {"Compatible"}
                          <input type="text" defaultValue="Supercinq Baccara" style={{ "minHeight": "44px", "border": "1px solid #CFC8BB", "borderRadius": "12px", "padding": "0 10px", "fontSize": "14px", "boxSizing": "border-box" }} />
                        </label>
                      </div>
                      {v.manOn ? (
                        <>
                        <div style={{ "background": "#E2EDE6", "color": "#1F4A36", "borderRadius": "12px", "padding": "12px", "fontSize": "14px", "fontWeight": "600" }}>
                          {"✓ Pièce enregistrée : elle sera proposée automatiquement dans les prochains devis Supercinq Baccara."}
                        </div>
                        </>
                      ) : null}
                      {v.manOff ? (
                        <>
                        <button type="button" onClick={v.saveMan} style={{ "minHeight": "44px", "padding": "0 18px", "borderRadius": "12px", "border": "0", "background": "#0F3B2C", "color": "#F5F0E4", "fontSize": "14px", "fontWeight": "600", "alignSelf": "flex-start" }}>
                          {"Enregistrer la pièce"}
                        </button>
                        </>
                      ) : null}
                    </div>
                    </>
                  ) : null}
                </div>
                {" "}
                <div style={{ "overflowX": "auto", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "marginBottom": "18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                  {" "}
                  <table style={{ "width": "100%", "minWidth": "900px", "borderCollapse": "collapse" }}>
                    <thead>
                      <tr>
                        <th>
                          {"Fournisseur"}
                        </th>
                        <th>
                          {"Spécialité"}
                        </th>
                        <th>
                          {"Liaison"}
                        </th>
                        <th>
                          {"Remise garage"}
                        </th>
                        <th>
                          {"Délai moyen"}
                        </th>
                        <th>
                          {"Livré à l'heure"}
                        </th>
                        <th>
                          {"Achats 2026"}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {list(v.suppliers).map((f: any, __i: number) => (
                        <Fragment key={__i}>
                        <tr>
                          <td style={{ "fontWeight": "600" }}>
                            {f?.n}
                          </td>
                          <td>
                            {f?.sp}
                          </td>
                          <td>
                            <span style={sx(`font-size: 12px; font-weight: 600; padding: 4px 9px; border-radius: 20px; background: ${f?.lbg ?? ""}; color: ${f?.lfg ?? ""}; white-space: nowrap`)}>
                              {f?.l}
                            </span>
                            <span style={{ "display": "block", "fontSize": "12px", "color": "#5E5A52", "marginTop": "3px" }}>
                              {f?.ls}
                            </span>
                          </td>
                          <td>
                            {f?.r}
                          </td>
                          <td>
                            {f?.d}
                          </td>
                          <td>
                            <span style={sx(`font-size: 12px; font-weight: 600; padding: 4px 9px; border-radius: 20px; background: ${f?.bg ?? ""}; color: ${f?.fg ?? ""}`)}>
                              {f?.ok}
                            </span>
                          </td>
                          <td>
                            {f?.tot}
                          </td>
                        </tr>
                        </Fragment>
                      ))}
                    </tbody>
                  </table>
                  {" "}
                </div>
                {" "}
                <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "20px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                  {" "}
                  <div style={{ "display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "alignItems": "center", "gap": "10px", "marginBottom": "12px" }}>
                    <h2 style={{ "margin": "0", "fontSize": "18px", "fontWeight": "600" }}>
                      {"Comparer avant de commander"}
                    </h2>
                    <label style={{ "display": "flex", "alignItems": "center", "gap": "8px", "fontSize": "13px", "fontWeight": "500" }}>
                      {"Pièce"}
                      <select onChange={v.pickPart} style={{ "minHeight": "42px", "border": "1px solid #CFC8BB", "borderRadius": "12px", "padding": "0 10px", "fontSize": "14px", "background": "#FFFFFF" }}>
                        <option value="0">
                          {"Kit roulements bras AR · Super 5"}
                        </option>
                        <option value="1">
                          {"Joint de culasse · 205 GTI"}
                        </option>
                        <option value="2">
                          {"Plaquettes AV · 4L"}
                        </option>
                      </select>
                    </label>
                  </div>
                  {" "}
                  {list(v.compare).map((c: any, __i: number) => (
                    <Fragment key={__i}>
                    {" "}
                    <div style={sx(`display: flex; flex-wrap: wrap; align-items: center; gap: 10px 18px; padding: 12px; margin-top: 6px; border-radius: 16px; border: ${c?.bd ?? ""}; background: ${c?.bg ?? ""}`)}>
                      {" "}
                      <span style={{ "flex": "1 1 200px", "fontWeight": "600", "fontSize": "14px" }}>
                        {c?.n}
                        {c?.best ? (
                          <>
                          <span style={{ "marginLeft": "8px", "fontSize": "11px", "fontWeight": "700", "background": "#C9A45C", "color": "#0F3B2C", "borderRadius": "20px", "padding": "2px 6px" }}>
                            {"MEILLEUR CHOIX"}
                          </span>
                          </>
                        ) : null}
                      </span>
                      {" "}
                      <span style={{ "flex": "0 0 90px", "fontSize": "15px" }}>
                        <strong>
                          {c?.p}
                        </strong>
                      </span>
                      <span style={{ "flex": "0 0 110px", "fontSize": "13px", "color": "#3D3A35" }}>
                        {c?.d}
                      </span>
                      <span style={{ "flex": "0 0 110px", "fontSize": "13px", "color": "#3D3A35" }}>
                        {c?.s}
                      </span>
                      {" "}
                      <button type="button" style={{ "minHeight": "38px", "padding": "0 14px", "borderRadius": "12px", "border": "0", "background": "#0F3B2C", "color": "#F5F0E4", "fontSize": "13px", "fontWeight": "600" }}>
                        {"Commander"}
                      </button>
                      {" "}
                    </div>
                    {" "}
                    </Fragment>
                  ))}
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              </>
            ) : null}
            {" "}
            {v.is?.pay ? (
              <>
              {" "}
              <div className="sec">
                {" "}
                <div style={{ "display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "alignItems": "center", "gap": "12px", "marginBottom": "6px" }}>
                  <h1 style={{ "margin": "0", "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "34px" }}>
                    {"Paiements en ligne"}
                  </h1>
                  <button type="button" style={{ "minHeight": "44px", "padding": "0 18px", "borderRadius": "12px", "border": "0", "background": "#0F3B2C", "color": "#F5F0E4", "fontSize": "14px", "fontWeight": "600" }}>
                    {"Envoyer un lien de paiement"}
                  </button>
                </div>
                {" "}
                <p style={{ "margin": "0 0 16px", "fontSize": "15px", "color": "#3D3A35" }}>
                  {"Vos clients règlent acomptes, factures et solde depuis leur espace de suivi. Le reçu part automatiquement et la facture passe en « Payée »."}
                </p>
                {" "}
                <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(190px, 1fr))", "gap": "12px", "marginBottom": "18px" }}>
                  {" "}
                  <div style={{ "background": "#EEF4F0", "color": "#18241E", "borderRadius": "18px", "padding": "16px 18px" }}>
                    <div style={{ "fontSize": "13px", "color": "#6B675F" }}>
                      {"Encaissé en ligne · déc."}
                    </div>
                    <div style={{ "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "28px" }}>
                      {"14 380 €"}
                    </div>
                  </div>
                  {" "}
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "16px 18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                    <div style={{ "fontSize": "13px", "color": "#5E5A52" }}>
                      {"En attente de paiement"}
                    </div>
                    <div style={{ "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "28px" }}>
                      {"2 840 €"}
                    </div>
                    <div style={{ "fontSize": "12px", "color": "#5E5A52" }}>
                      {"3 factures"}
                    </div>
                  </div>
                  {" "}
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "16px 18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                    <div style={{ "fontSize": "13px", "color": "#5E5A52" }}>
                      {"Prochain versement"}
                    </div>
                    <div style={{ "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "28px" }}>
                      {"9 déc."}
                    </div>
                    <div style={{ "fontSize": "12px", "color": "#5E5A52" }}>
                      {"2 863 € vers votre compte"}
                    </div>
                  </div>
                  {" "}
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "16px 18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                    <div style={{ "fontSize": "13px", "color": "#5E5A52" }}>
                      {"Payé en ligne"}
                    </div>
                    <div style={{ "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "28px" }}>
                      {"87 %"}
                    </div>
                    <div style={{ "fontSize": "12px", "color": "#5E5A52" }}>
                      {"des factures du mois"}
                    </div>
                  </div>
                  {" "}
                </div>
                {" "}
                <div style={{ "overflowX": "auto", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "marginBottom": "16px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                  {" "}
                  <table style={{ "width": "100%", "minWidth": "820px", "borderCollapse": "collapse" }}>
                    <thead>
                      <tr>
                        <th>
                          {"Date"}
                        </th>
                        <th>
                          {"Client · voiture"}
                        </th>
                        <th>
                          {"Objet"}
                        </th>
                        <th>
                          {"Montant TTC"}
                        </th>
                        <th>
                          {"Moyen"}
                        </th>
                        <th>
                          {"Statut"}
                        </th>
                        <th>
                          {"Reçu"}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {list(v.payments).map((p: any, __i: number) => (
                        <Fragment key={__i}>
                        <tr>
                          <td style={{ "fontSize": "13px" }}>
                            {p?.d}
                          </td>
                          <td>
                            <strong style={{ "fontWeight": "600" }}>
                              {p?.cl}
                            </strong>
                            <span style={{ "display": "block", "fontSize": "12px", "color": "#5E5A52" }}>
                              {p?.car}
                            </span>
                          </td>
                          <td>
                            {p?.o}
                          </td>
                          <td>
                            <strong>
                              {p?.eur}
                            </strong>
                          </td>
                          <td style={{ "fontSize": "13px" }}>
                            {p?.m}
                          </td>
                          <td>
                            <span style={sx(`font-size: 12px; font-weight: 600; padding: 4px 9px; border-radius: 20px; background: ${p?.bg ?? ""}; color: ${p?.fg ?? ""}`)}>
                              {p?.st}
                            </span>
                          </td>
                          <td>
                            {p?.rc ? (
                              <>
                              <button type="button" style={{ "background": "none", "border": "0", "color": "#1E5B44", "fontWeight": "600", "fontSize": "13px", "minHeight": "36px", "textDecoration": "underline" }}>
                                {"PDF"}
                              </button>
                              </>
                            ) : null}
                          </td>
                        </tr>
                        </Fragment>
                      ))}
                    </tbody>
                  </table>
                  {" "}
                </div>
                {" "}
                <div style={{ "background": "#F1EBDB", "borderRadius": "18px", "padding": "18px", "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(220px, 1fr))", "gap": "14px", "fontSize": "14px" }}>
                  {" "}
                  <div>
                    <strong style={{ "display": "block", "marginBottom": "4px" }}>
                      {"Moyens acceptés"}
                    </strong>
                    {"Carte bancaire, virement instantané, paiement en 3 fois sans frais dès 300 €"}
                  </div>
                  {" "}
                  <div>
                    <strong style={{ "display": "block", "marginBottom": "4px" }}>
                      {"Acompte automatique"}
                    </strong>
                    {"30 % demandés à la signature du devis, ajustable par devis"}
                  </div>
                  {" "}
                  <div>
                    <strong style={{ "display": "block", "marginBottom": "4px" }}>
                      {"Solde"}
                    </strong>
                    {"Demandé à la fin des travaux, la restitution est débloquée une fois payé"}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              </>
            ) : null}
            {" "}
            {v.is?.treso ? (
              <>
              {" "}
              <div className="sec">
                {" "}
                <h1 style={{ "margin": "0 0 16px", "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "34px" }}>
                  {"Trésorerie"}
                </h1>
                {" "}
                <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "20px", "marginBottom": "16px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                  {" "}
                  <div style={{ "display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "gap": "10px", "fontSize": "14px", "marginBottom": "10px" }}>
                    <strong style={{ "fontSize": "17px" }}>
                      {"Chiffre d'affaires de décembre"}
                    </strong>
                    <span>
                      <strong>
                        {"38 420 €"}
                      </strong>
                      {" sur un objectif de 45 000 € · 85 %"}
                    </span>
                  </div>
                  {" "}
                  <div style={{ "height": "14px", "background": "#F3EFE8", "borderRadius": "7px", "overflow": "hidden", "position": "relative" }}>
                    <div style={{ "width": "85%", "height": "100%", "background": "linear-gradient(90deg,#1E5B44,#0F3B2C)" }}></div>
                  </div>
                  {" "}
                  <div style={{ "fontSize": "13px", "color": "#5E5A52", "marginTop": "8px" }}>
                    {"Reste 6 580 € à facturer en 14 jours ouvrés. Livraisons prévues : 2CV 6 Spécial (11 déc.), Super 5 Baccara (18 déc.)."}
                  </div>
                  {" "}
                </div>
                {" "}
                <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(190px, 1fr))", "gap": "12px", "marginBottom": "16px" }}>
                  {" "}
                  <div style={{ "background": "#EEF4F0", "color": "#18241E", "borderRadius": "18px", "padding": "16px 18px" }}>
                    <div style={{ "fontSize": "13px", "color": "#6B675F" }}>
                      {"Solde bancaire"}
                    </div>
                    <div style={{ "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "28px" }}>
                      {"21 640 €"}
                    </div>
                  </div>
                  {" "}
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "16px 18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                    <div style={{ "fontSize": "13px", "color": "#5E5A52" }}>
                      {"Encaissements à 30 jours"}
                    </div>
                    <div style={{ "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "28px", "color": "#1E5B44" }}>
                      {"+ 18 950 €"}
                    </div>
                  </div>
                  {" "}
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "16px 18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                    <div style={{ "fontSize": "13px", "color": "#5E5A52" }}>
                      {"Dépenses à 30 jours"}
                    </div>
                    <div style={{ "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "28px", "color": "#9B2C2C" }}>
                      {"− 12 300 €"}
                    </div>
                  </div>
                  {" "}
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "16px 18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                    <div style={{ "fontSize": "13px", "color": "#5E5A52" }}>
                      {"Solde prévu au 6 janv."}
                    </div>
                    <div style={{ "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "28px" }}>
                      {"28 290 €"}
                    </div>
                  </div>
                  {" "}
                </div>
                {" "}
                <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(360px, 1fr))", "gap": "16px" }}>
                  {" "}
                  <div style={{ "overflowX": "auto", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                    {" "}
                    <table style={{ "width": "100%", "borderCollapse": "collapse" }}>
                      <thead>
                        <tr>
                          <th>
                            {"Date"}
                          </th>
                          <th>
                            {"Mouvement à venir"}
                          </th>
                          <th>
                            {"Montant"}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {list(v.flows).map((f: any, __i: number) => (
                          <Fragment key={__i}>
                          <tr>
                            <td style={{ "fontSize": "13px" }}>
                              {f?.d}
                            </td>
                            <td>
                              {f?.t}
                            </td>
                            <td style={sx(`font-weight: 600; color: ${f?.c ?? ""}; white-space: nowrap`)}>
                              {f?.e}
                            </td>
                          </tr>
                          </Fragment>
                        ))}
                      </tbody>
                    </table>
                    {" "}
                  </div>
                  {" "}
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "20px", "alignSelf": "start", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                    {" "}
                    <h2 style={{ "margin": "0 0 6px", "fontSize": "18px", "fontWeight": "600" }}>
                      {"Export comptable"}
                    </h2>
                    {" "}
                    <p style={{ "margin": "0 0 14px", "fontSize": "14px", "color": "#3D3A35", "lineHeight": "1.5" }}>
                      {"Factures, avoirs, paiements reçus et achats du mois, prêts pour votre expert-comptable."}
                    </p>
                    {" "}
                    <div style={{ "display": "grid", "gridTemplateColumns": "1fr 1fr", "gap": "10px", "marginBottom": "12px" }}>
                      {" "}
                      <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                        {"Période"}
                        <select style={{ "minHeight": "44px", "border": "1px solid #CFC8BB", "borderRadius": "12px", "padding": "0 10px", "fontSize": "14px", "background": "#FFFFFF" }}>
                          <option>
                            {"Novembre 2026"}
                          </option>
                          <option>
                            {"Décembre 2026"}
                          </option>
                          <option>
                            {"Année 2026"}
                          </option>
                        </select>
                      </label>
                      {" "}
                      <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                        {"Format"}
                        <select style={{ "minHeight": "44px", "border": "1px solid #CFC8BB", "borderRadius": "12px", "padding": "0 10px", "fontSize": "14px", "background": "#FFFFFF" }}>
                          <option>
                            {"FEC"}
                          </option>
                          <option>
                            {"Excel"}
                          </option>
                          <option>
                            {"CSV"}
                          </option>
                        </select>
                      </label>
                      {" "}
                    </div>
                    {" "}
                    {v.exported ? (
                      <>
                      <div style={{ "background": "#E2EDE6", "color": "#1F4A36", "borderRadius": "12px", "padding": "12px", "fontSize": "14px", "fontWeight": "600" }}>
                        {"✓ Envoyé à votre cabinet comptable avec 142 pièces jointes"}
                      </div>
                      </>
                    ) : null}
                    {" "}
                    {v.notExported ? (
                      <>
                      <button type="button" onClick={v.doExport} style={{ "width": "100%", "minHeight": "46px", "borderRadius": "12px", "border": "0", "background": "#C9A45C", "color": "#0F3B2C", "fontSize": "15px", "fontWeight": "700" }}>
                        {"Exporter et envoyer au comptable"}
                      </button>
                      </>
                    ) : null}
                    {" "}
                    <div style={{ "fontSize": "12px", "color": "#5E5A52", "marginTop": "10px" }}>
                      {"Dernier export : octobre 2026, le 4 nov."}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              </>
            ) : null}
            {" "}
            {v.is?.skills ? (
              <>
              {" "}
              <div className="sec">
                {" "}
                <h1 style={{ "margin": "0 0 16px", "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "34px" }}>
                  {"Habilitations et productivité"}
                </h1>
                {" "}
                <h2 style={{ "margin": "0 0 10px", "fontSize": "18px", "fontWeight": "600" }}>
                  {"Habilitations et formations"}
                </h2>
                {" "}
                <div style={{ "overflowX": "auto", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "marginBottom": "20px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                  {" "}
                  <table style={{ "width": "100%", "minWidth": "760px", "borderCollapse": "collapse" }}>
                    <thead>
                      <tr>
                        <th>
                          {"Collaborateur"}
                        </th>
                        <th>
                          {"Habilitation"}
                        </th>
                        <th>
                          {"Obtenue"}
                        </th>
                        <th>
                          {"Expire"}
                        </th>
                        <th>
                          {"Statut"}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {list(v.habs).map((h: any, __i: number) => (
                        <Fragment key={__i}>
                        <tr>
                          <td style={{ "fontWeight": "600" }}>
                            {h?.n}
                          </td>
                          <td>
                            {h?.h}
                          </td>
                          <td>
                            {h?.a}
                          </td>
                          <td>
                            {h?.e}
                          </td>
                          <td>
                            <span style={sx(`font-size: 12px; font-weight: 600; padding: 4px 9px; border-radius: 20px; background: ${h?.bg ?? ""}; color: ${h?.fg ?? ""}`)}>
                              {h?.st}
                            </span>
                          </td>
                        </tr>
                        </Fragment>
                      ))}
                    </tbody>
                  </table>
                  {" "}
                </div>
                {" "}
                <h2 style={{ "margin": "0 0 4px", "fontSize": "18px", "fontWeight": "600" }}>
                  {"Productivité · novembre"}
                </h2>
                {" "}
                <p style={{ "margin": "0 0 10px", "fontSize": "13px", "color": "#5E5A52" }}>
                  {"Productif = heures pointées sur OR / heures de présence. Efficacité = heures facturées / heures pointées."}
                </p>
                {" "}
                <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "20px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                  {" "}
                  {list(v.prod).map((p: any, __i: number) => (
                    <Fragment key={__i}>
                    {" "}
                    <div style={{ "display": "flex", "flexWrap": "wrap", "alignItems": "center", "gap": "8px 16px", "padding": "10px 0", "borderTop": "1px solid #F3EFE8" }}>
                      {" "}
                      <span style={{ "flex": "0 0 140px", "fontWeight": "600", "fontSize": "14px" }}>
                        {p?.n}
                      </span>
                      {" "}
                      <div style={{ "flex": "1 1 200px" }}>
                        <div style={{ "fontSize": "12px", "color": "#5E5A52", "marginBottom": "4px" }}>
                          {"Productif "}{p?.a}{" %"}
                        </div>
                        <div style={{ "height": "8px", "background": "#F3EFE8", "borderRadius": "10px", "overflow": "hidden" }}>
                          <div style={sx(`width: ${p?.a ?? ""}%; height: 100%; background: #1E5B44`)}></div>
                        </div>
                      </div>
                      {" "}
                      <div style={{ "flex": "1 1 200px" }}>
                        <div style={{ "fontSize": "12px", "color": "#5E5A52", "marginBottom": "4px" }}>
                          {"Efficacité "}{p?.b}{" %"}
                        </div>
                        <div style={{ "height": "8px", "background": "#F3EFE8", "borderRadius": "10px", "overflow": "hidden" }}>
                          <div style={sx(`width: ${p?.bw ?? ""}%; height: 100%; background: ${p?.col ?? ""}`)}></div>
                        </div>
                      </div>
                      {" "}
                      <span style={{ "flex": "0 0 120px", "fontSize": "13px", "textAlign": "right" }}>
                        {p?.h}{" h facturées"}
                      </span>
                      {" "}
                    </div>
                    {" "}
                    </Fragment>
                  ))}
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              </>
            ) : null}
            {" "}
            {v.is?.equip ? (
              <>
              {" "}
              <div className="sec">
                {" "}
                <h1 style={{ "margin": "0 0 6px", "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "34px" }}>
                  {"Entretien des équipements"}
                </h1>
                {" "}
                <p style={{ "margin": "0 0 16px", "fontSize": "15px", "color": "#3D3A35" }}>
                  {"Vérifications obligatoires et entretien courant, avec rappel automatique un mois avant l'échéance."}
                </p>
                {" "}
                <div style={{ "overflowX": "auto", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                  {" "}
                  <table style={{ "width": "100%", "minWidth": "820px", "borderCollapse": "collapse" }}>
                    <thead>
                      <tr>
                        <th>
                          {"Équipement"}
                        </th>
                        <th>
                          {"Contrôle"}
                        </th>
                        <th>
                          {"Dernier"}
                        </th>
                        <th>
                          {"Prochain"}
                        </th>
                        <th>
                          {"Statut"}
                        </th>
                        <th></th>
                      </tr>
                    </thead>
                    <tbody>
                      {list(v.equip).map((e: any, __i: number) => (
                        <Fragment key={__i}>
                        <tr>
                          <td style={{ "fontWeight": "600" }}>
                            {e?.n}
                          </td>
                          <td style={{ "fontSize": "13px" }}>
                            {e?.c}
                          </td>
                          <td>
                            {e?.l}
                          </td>
                          <td>
                            {e?.x}
                          </td>
                          <td>
                            <span style={sx(`font-size: 12px; font-weight: 600; padding: 4px 9px; border-radius: 20px; background: ${e?.bg ?? ""}; color: ${e?.fg ?? ""}`)}>
                              {e?.st}
                            </span>
                          </td>
                          <td style={{ "textAlign": "right" }}>
                            {e?.todo ? (
                              <>
                              <button type="button" onClick={e?.done} style={{ "minHeight": "38px", "padding": "0 12px", "borderRadius": "12px", "border": "1.5px solid #1E5B44", "background": "#FFFFFF", "color": "#1E5B44", "fontSize": "13px", "fontWeight": "600", "whiteSpace": "nowrap" }}>
                                {"Marquer fait"}
                              </button>
                              </>
                            ) : null}
                          </td>
                        </tr>
                        </Fragment>
                      ))}
                    </tbody>
                  </table>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              </>
            ) : null}
            {" "}
            {v.is?.waste ? (
              <>
              {" "}
              <div className="sec">
                {" "}
                <h1 style={{ "margin": "0 0 16px", "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "34px" }}>
                  {"Déchets et sécurité"}
                </h1>
                {" "}
                <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(220px, 1fr))", "gap": "12px", "marginBottom": "18px" }}>
                  {" "}
                  {list(v.wastes).map((w: any, __i: number) => (
                    <Fragment key={__i}>
                    {" "}
                    <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "16px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                      {" "}
                      <div style={{ "display": "flex", "justifyContent": "space-between", "gap": "8px", "fontSize": "14px" }}>
                        <strong>
                          {w?.n}
                        </strong>
                        <span style={sx(`color: ${w?.c ?? ""}; font-weight: 600`)}>
                          {w?.p}{" %"}
                        </span>
                      </div>
                      {" "}
                      <div style={{ "height": "10px", "background": "#F3EFE8", "borderRadius": "5px", "overflow": "hidden", "margin": "10px 0 8px" }}>
                        <div style={sx(`width: ${w?.p ?? ""}%; height: 100%; background: ${w?.c ?? ""}`)}></div>
                      </div>
                      {" "}
                      <div style={{ "fontSize": "12px", "color": "#5E5A52" }}>
                        {w?.s}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    </Fragment>
                  ))}
                  {" "}
                </div>
                {" "}
                <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(360px, 1fr))", "gap": "16px" }}>
                  {" "}
                  <div style={{ "overflowX": "auto", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                    {" "}
                    <table style={{ "width": "100%", "borderCollapse": "collapse" }}>
                      <thead>
                        <tr>
                          <th>
                            {"Enlèvement"}
                          </th>
                          <th>
                            {"Déchet"}
                          </th>
                          <th>
                            {"Bordereau de suivi"}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            {"18 nov."}
                          </td>
                          <td>
                            {"Huiles usagées · 540 L"}
                          </td>
                          <td style={{ "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "12px" }}>
                            {"BSD-2026-1184"}
                          </td>
                        </tr>
                        <tr>
                          <td>
                            {"18 nov."}
                          </td>
                          <td>
                            {"Filtres à huile · 32 kg"}
                          </td>
                          <td style={{ "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "12px" }}>
                            {"BSD-2026-1185"}
                          </td>
                        </tr>
                        <tr>
                          <td>
                            {"2 oct."}
                          </td>
                          <td>
                            {"Solvants et diluants · 120 L"}
                          </td>
                          <td style={{ "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "12px" }}>
                            {"BSD-2026-0951"}
                          </td>
                        </tr>
                        <tr>
                          <td>
                            {"2 oct."}
                          </td>
                          <td>
                            {"Batteries · 6 unités"}
                          </td>
                          <td style={{ "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "12px" }}>
                            {"BSD-2026-0952"}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    {" "}
                  </div>
                  {" "}
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "20px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                    {" "}
                    <h2 style={{ "margin": "0 0 10px", "fontSize": "17px", "fontWeight": "600" }}>
                      {"Registre de sécurité"}
                    </h2>
                    {" "}
                    {list(v.safety).map((r: any, __i: number) => (
                      <Fragment key={__i}>
                      {" "}
                      <div style={{ "display": "flex", "gap": "12px", "padding": "9px 0", "borderTop": "1px solid #F3EFE8", "fontSize": "14px" }}>
                        <span style={sx(`width: 10px; height: 10px; border-radius: 50%; background: ${r?.c ?? ""}; flex: none; margin-top: 5px`)}></span>
                        <span style={{ "flex": "1" }}>
                          {r?.t}
                        </span>
                        <span style={{ "fontSize": "13px", "color": "#5E5A52" }}>
                          {r?.d}
                        </span>
                      </div>
                      {" "}
                      </Fragment>
                    ))}
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              </>
            ) : null}
            {" "}
            {v.is?.gard ? (
              <>
              {" "}
              <div className="sec">
                {" "}
                <div style={{ "display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "alignItems": "center", "gap": "12px", "marginBottom": "16px" }}>
                  <h1 style={{ "margin": "0", "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "34px" }}>
                    {"Gardiennage"}
                  </h1>
                  <span style={{ "fontSize": "15px" }}>
                    <strong>
                      {"8 places sur 12"}
                    </strong>
                    {" occupées · "}
                    <strong>
                      {"1 160 € / mois"}
                    </strong>
                    {" facturés"}
                  </span>
                </div>
                {" "}
                <div style={{ "display": "grid", "gridTemplateColumns": "repeat(6, minmax(0, 1fr))", "gap": "8px", "marginBottom": "18px" }}>
                  {" "}
                  {list(v.spots).map((p: any, __i: number) => (
                    <Fragment key={__i}>
                    <div style={sx(`min-height: 70px; border-radius: 16px; padding: 8px; box-sizing: border-box; background: ${p?.bg ?? ""}; color: ${p?.fg ?? ""}; border: ${p?.bd ?? ""}; font-size: 12px`)}>
                      <div style={{ "fontFamily": "'IBM Plex Mono', monospace", "opacity": ".8" }}>
                        {p?.id}
                      </div>
                      <strong style={{ "display": "block", "marginTop": "4px" }}>
                        {p?.car}
                      </strong>
                    </div>
                    </Fragment>
                  ))}
                  {" "}
                </div>
                {" "}
                <div style={{ "overflowX": "auto", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                  {" "}
                  <table style={{ "width": "100%", "minWidth": "820px", "borderCollapse": "collapse" }}>
                    <thead>
                      <tr>
                        <th>
                          {"Place"}
                        </th>
                        <th>
                          {"Voiture · client"}
                        </th>
                        <th>
                          {"Depuis"}
                        </th>
                        <th>
                          {"Tarif"}
                        </th>
                        <th>
                          {"Entretien inclus"}
                        </th>
                        <th>
                          {"Prochaine facture"}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {list(v.stored).map((g: any, __i: number) => (
                        <Fragment key={__i}>
                        <tr>
                          <td style={{ "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "13px" }}>
                            {g?.id}
                          </td>
                          <td>
                            <strong style={{ "fontWeight": "600" }}>
                              {g?.car}
                            </strong>
                            <span style={{ "display": "block", "fontSize": "12px", "color": "#5E5A52" }}>
                              {g?.cl}
                            </span>
                          </td>
                          <td>
                            {g?.since}
                          </td>
                          <td>
                            {g?.eur}
                          </td>
                          <td style={{ "fontSize": "13px" }}>
                            {g?.inc}
                          </td>
                          <td>
                            {g?.next}
                          </td>
                        </tr>
                        </Fragment>
                      ))}
                    </tbody>
                  </table>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              </>
            ) : null}
            {" "}
            {v.is?.rdv ? (
              <>
              {" "}
              <div className="sec">
                {" "}
                <div style={{ "display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "alignItems": "center", "gap": "12px", "marginBottom": "6px" }}>
                  <h1 style={{ "margin": "0", "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "34px" }}>
                    {"Rendez-vous en ligne"}
                  </h1>
                  <div style={{ "display": "flex", "alignItems": "center", "gap": "10px", "fontSize": "14px", "fontWeight": "600" }}>
                    {"Réservation en ligne "}
                    <button type="button" onClick={v.toggleRdv} aria-label="Activer la réservation en ligne" style={sx(`flex: none; width: 46px; height: 26px; border-radius: 20px; border: 0; background: ${v.rdvBg ?? ""}; position: relative; padding: 0`)}>
                      <span style={sx(`position: absolute; top: 3px; left: ${v.rdvX ?? ""}; width: 20px; height: 20px; border-radius: 50%; background: #FFFFFF; box-shadow: 0 1px 3px rgba(0,0,0,.25)`)}></span>
                    </button>
                    <span>
                      {v.rdvTxt}
                    </span>
                  </div>
                </div>
                <p style={{ "margin": "0 0 18px", "fontSize": "15px", "color": "#3D3A35", "maxWidth": "760px", "lineHeight": "1.5" }}>
                  {"Vos clients réservent eux-mêmes un créneau libre depuis votre page Atelio ou votre site. Le rendez-vous arrive dans le planning, avec la voiture et le motif."}
                </p>
                <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(260px, 1fr))", "gap": "14px", "marginBottom": "18px" }}>
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)", "padding": "16px 18px" }}>
                    <div style={{ "fontSize": "13px", "color": "#5E5A52" }}>
                      {"Demandes cette semaine"}
                    </div>
                    <div style={{ "fontFamily": "Archivo", "fontWeight": "800", "fontSize": "26px", "margin": "2px 0" }}>
                      {"6"}
                    </div>
                    <div style={{ "fontSize": "12px", "color": "#1F4A36" }}>
                      {"4 confirmées automatiquement"}
                    </div>
                  </div>
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)", "padding": "16px 18px" }}>
                    <div style={{ "fontSize": "13px", "color": "#5E5A52" }}>
                      {"Créneaux libres"}
                    </div>
                    <div style={{ "fontFamily": "Archivo", "fontWeight": "800", "fontSize": "26px", "margin": "2px 0" }}>
                      {"9"}
                    </div>
                    <div style={{ "fontSize": "12px", "color": "#5E5A52" }}>
                      {"sur les 10 prochains jours"}
                    </div>
                  </div>
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)", "padding": "16px 18px" }}>
                    <div style={{ "fontSize": "13px", "color": "#5E5A52" }}>
                      {"Rendez-vous manqués"}
                    </div>
                    <div style={{ "fontFamily": "Archivo", "fontWeight": "800", "fontSize": "26px", "margin": "2px 0" }}>
                      {"0"}
                    </div>
                    <div style={{ "fontSize": "12px", "color": "#1F4A36" }}>
                      {"rappel SMS la veille"}
                    </div>
                  </div>
                </div>
                <div style={{ "display": "flex", "flexWrap": "wrap", "alignItems": "center", "justifyContent": "space-between", "gap": "12px", "background": "#EEF4F0", "borderRadius": "18px", "padding": "16px 20px", "marginBottom": "16px" }}>
                  <div>
                    <strong style={{ "display": "block", "fontSize": "15px", "fontWeight": "600" }}>
                      {"Votre lien de réservation"}
                    </strong>
                    <span style={{ "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "14px" }}>
                      {"atelio.fr/rdv/atelier-retro-mecanique"}
                    </span>
                    <span style={{ "display": "block", "fontSize": "13px", "color": "#5E5A52", "marginTop": "2px" }}>
                      {"À mettre sur votre site, votre fiche Google et vos réseaux. Il est aussi sur votre fiche de l’annuaire et dans l’espace de vos clients."}
                    </span>
                  </div>
                  <div style={{ "display": "flex", "flexWrap": "wrap", "gap": "8px" }}>
                    <button type="button" style={{ "minHeight": "40px", "padding": "0 14px", "borderRadius": "12px", "border": "1.5px solid #1E5B44", "background": "#FFFFFF", "color": "#1E5B44", "fontSize": "13px", "fontWeight": "600" }}>
                      {"Copier le lien"}
                    </button>
                    <a href="/rendez-vous" style={{ "display": "inline-flex", "alignItems": "center", "minHeight": "40px", "padding": "0 14px", "borderRadius": "12px", "background": "#0F3B2C", "color": "#F5F0E4", "fontSize": "13px", "fontWeight": "600", "textDecoration": "none" }}>
                      {"Voir la page client"}
                    </a>
                  </div>
                </div>
                {" "}
                <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(340px, 1fr))", "gap": "16px" }}>
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "20px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                    <h2 style={{ "margin": "0 0 10px", "fontSize": "17px", "fontWeight": "600" }}>
                      {"Demandes reçues"}
                    </h2>
                    <div style={{ "display": "flex", "flexWrap": "wrap", "alignItems": "center", "gap": "8px 14px", "padding": "10px 0", "borderTop": "1px solid #F3EFE8", "fontSize": "14px" }}>
                      <span style={{ "flex": "1 1 200px" }}>
                        <strong style={{ "fontWeight": "600" }}>
                          {"Thomas K. · R5 Alpine"}
                        </strong>
                        <span style={{ "display": "block", "fontSize": "12px", "color": "#5E5A52" }}>
                          {"Diagnostic bruit moteur"}
                        </span>
                      </span>
                      <span style={{ "fontSize": "13px" }}>
                        {"Mar. 15 déc. 9 h"}
                      </span>
                      <span style={{ "fontSize": "12px", "fontWeight": "600", "padding": "4px 9px", "borderRadius": "20px", "background": "#E2EDE6", "color": "#1F4A36", "whiteSpace": "nowrap" }}>
                        {"Confirmé"}
                      </span>
                    </div>
                    <div style={{ "display": "flex", "flexWrap": "wrap", "alignItems": "center", "gap": "8px 14px", "padding": "10px 0", "borderTop": "1px solid #F3EFE8", "fontSize": "14px" }}>
                      <span style={{ "flex": "1 1 200px" }}>
                        <strong style={{ "fontWeight": "600" }}>
                          {"Aline G. · Coccinelle 1303"}
                        </strong>
                        <span style={{ "display": "block", "fontSize": "12px", "color": "#5E5A52" }}>
                          {"Devis peinture"}
                        </span>
                      </span>
                      <span style={{ "fontSize": "13px" }}>
                        {"Mer. 16 déc. 14 h"}
                      </span>
                      <span style={{ "fontSize": "12px", "fontWeight": "600", "padding": "4px 9px", "borderRadius": "20px", "background": "#E2EDE6", "color": "#1F4A36", "whiteSpace": "nowrap" }}>
                        {"Confirmé"}
                      </span>
                    </div>
                    <div style={{ "display": "flex", "flexWrap": "wrap", "alignItems": "center", "gap": "8px 14px", "padding": "10px 0", "borderTop": "1px solid #F3EFE8", "fontSize": "14px" }}>
                      <span style={{ "flex": "1 1 200px" }}>
                        <strong style={{ "fontWeight": "600" }}>
                          {"Nouveau client · Peugeot 504"}
                        </strong>
                        <span style={{ "display": "block", "fontSize": "12px", "color": "#5E5A52" }}>
                          {"Expertise avant achat"}
                        </span>
                      </span>
                      <span style={{ "fontSize": "13px" }}>
                        {"Jeu. 17 déc. 10 h"}
                      </span>
                      <span style={{ "fontSize": "12px", "fontWeight": "600", "padding": "4px 9px", "borderRadius": "20px", "background": "#F1EBDB", "color": "#143F2F", "whiteSpace": "nowrap" }}>
                        {"À valider"}
                      </span>
                    </div>
                    <div style={{ "display": "flex", "flexWrap": "wrap", "alignItems": "center", "gap": "8px 14px", "padding": "10px 0", "borderTop": "1px solid #F3EFE8", "fontSize": "14px" }}>
                      <span style={{ "flex": "1 1 200px" }}>
                        <strong style={{ "fontWeight": "600" }}>
                          {"Julie P. · Mini 1000"}
                        </strong>
                        <span style={{ "display": "block", "fontSize": "12px", "color": "#5E5A52" }}>
                          {"Sortie de gardiennage"}
                        </span>
                      </span>
                      <span style={{ "fontSize": "13px" }}>
                        {"Ven. 18 déc. 17 h"}
                      </span>
                      <span style={{ "fontSize": "12px", "fontWeight": "600", "padding": "4px 9px", "borderRadius": "20px", "background": "#E2EDE6", "color": "#1F4A36", "whiteSpace": "nowrap" }}>
                        {"Confirmé"}
                      </span>
                    </div>
                  </div>
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "20px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                    <h2 style={{ "margin": "0 0 10px", "fontSize": "17px", "fontWeight": "600" }}>
                      {"Règles de réservation"}
                    </h2>
                    <div style={{ "display": "flex", "justifyContent": "space-between", "gap": "12px", "padding": "10px 0", "borderTop": "1px solid #F3EFE8", "fontSize": "14px" }}>
                      <span>
                        {"Motifs proposés"}
                      </span>
                      <strong style={{ "fontWeight": "600", "textAlign": "right" }}>
                        {"Diagnostic, devis, entretien, expertise, dépôt gardiennage"}
                      </strong>
                    </div>
                    <div style={{ "display": "flex", "justifyContent": "space-between", "gap": "12px", "padding": "10px 0", "borderTop": "1px solid #F3EFE8", "fontSize": "14px" }}>
                      <span>
                        {"Temps des travaux"}
                      </span>
                      <strong style={{ "fontWeight": "600", "textAlign": "right" }}>
                        {"Jamais affiché : donné dans le devis"}
                      </strong>
                    </div>
                    <div style={{ "display": "flex", "justifyContent": "space-between", "gap": "12px", "padding": "10px 0", "borderTop": "1px solid #F3EFE8", "fontSize": "14px" }}>
                      <span>
                        {"Délai minimum"}
                      </span>
                      <strong style={{ "fontWeight": "600", "textAlign": "right" }}>
                        {"24 h avant"}
                      </strong>
                    </div>
                    <div style={{ "display": "flex", "justifyContent": "space-between", "gap": "12px", "padding": "10px 0", "borderTop": "1px solid #F3EFE8", "fontSize": "14px" }}>
                      <span>
                        {"Confirmation"}
                      </span>
                      <strong style={{ "fontWeight": "600", "textAlign": "right" }}>
                        {"Automatique pour les clients connus"}
                      </strong>
                    </div>
                    <div style={{ "display": "flex", "justifyContent": "space-between", "gap": "12px", "padding": "10px 0", "borderTop": "1px solid #F3EFE8", "fontSize": "14px" }}>
                      <span>
                        {"Acompte demandé"}
                      </span>
                      <strong style={{ "fontWeight": "600", "textAlign": "right" }}>
                        {"Non (option : 30 € déduits de la facture)"}
                      </strong>
                    </div>
                    <div style={{ "display": "flex", "justifyContent": "space-between", "gap": "12px", "padding": "10px 0", "borderTop": "1px solid #F3EFE8", "fontSize": "14px" }}>
                      <span>
                        {"Rappels"}
                      </span>
                      <strong style={{ "fontWeight": "600", "textAlign": "right" }}>
                        {"SMS la veille, e-mail 2 h avant"}
                      </strong>
                    </div>
                    <p style={{ "margin": "12px 0 0", "fontSize": "13px", "color": "#5E5A52" }}>
                      {"Les créneaux tiennent compte des ponts, de la cabine et des congés déjà posés."}
                    </p>
                  </div>
                </div>
                {" "}
              </div>
              {" "}
              </>
            ) : null}
            {" "}
            {v.is?.vitrine ? (
              <>
              {" "}
              <div className="sec">
                {" "}
                <div style={{ "display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "alignItems": "center", "gap": "12px", "marginBottom": "6px" }}>
                  <h1 style={{ "margin": "0", "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "34px" }}>
                    {"Ma page vitrine"}
                  </h1>
                  <div style={{ "display": "flex", "flexWrap": "wrap", "gap": "8px" }}>
                    <span style={{ "display": "inline-flex", "alignItems": "center", "background": "#E2EDE6", "color": "#1F4A36", "borderRadius": "20px", "padding": "6px 12px", "fontSize": "13px", "fontWeight": "600" }}>
                      {"● En ligne"}
                    </span>
                    <a href="/vitrine" style={{ "display": "inline-flex", "alignItems": "center", "gap": "8px", "minHeight": "42px", "padding": "0 16px", "borderRadius": "12px", "background": "#0F3B2C", "color": "#FFFFFF", "textDecoration": "none", "fontSize": "14px", "fontWeight": "600" }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"></path>
                      </svg>
                      {"Voir ma page"}
                    </a>
                  </div>
                </div>
                {" "}
                <p style={{ "margin": "0 0 18px", "fontSize": "15px", "color": "#3D3A35", "maxWidth": "760px", "lineHeight": "1.5" }}>
                  {"Votre page publique, pour qu’un client qui ne vous connaît pas encore découvre l’atelier et vous fasse confiance. Elle s’affiche sur la page de rendez-vous et dans l’annuaire Atelio. Les avis, l’équipe et les équipements sont repris automatiquement."}
                </p>
                {" "}
                <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(170px, 1fr))", "gap": "12px", "marginBottom": "18px" }}>
                  {" "}
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "20px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                    <div style={{ "fontSize": "13px", "color": "#5E5A52" }}>
                      {"Visites ce mois"}
                    </div>
                    <div style={{ "fontFamily": "Archivo", "fontWeight": "640", "fontSize": "28px" }}>
                      {"1 240"}
                    </div>
                  </div>
                  {" "}
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "20px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                    <div style={{ "fontSize": "13px", "color": "#5E5A52" }}>
                      {"Clics « Prendre rendez-vous »"}
                    </div>
                    <div style={{ "fontFamily": "Archivo", "fontWeight": "640", "fontSize": "28px" }}>
                      {"86"}
                    </div>
                  </div>
                  {" "}
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "20px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                    <div style={{ "fontSize": "13px", "color": "#5E5A52" }}>
                      {"Rendez-vous obtenus"}
                    </div>
                    <div style={{ "fontFamily": "Archivo", "fontWeight": "640", "fontSize": "28px" }}>
                      {"31"}
                    </div>
                  </div>
                  {" "}
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "20px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                    <div style={{ "fontSize": "13px", "color": "#5E5A52" }}>
                      {"Venus de vos réseaux"}
                    </div>
                    <div style={{ "fontFamily": "Archivo", "fontWeight": "640", "fontSize": "28px" }}>
                      {"42 %"}
                    </div>
                  </div>
                  {" "}
                </div>
                {" "}
                <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(380px, 1fr))", "gap": "16px" }}>
                  {" "}
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "20px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                    <h2 style={{ "margin": "0 0 12px", "fontSize": "17px", "fontWeight": "600" }}>
                      {"Présentation"}
                    </h2>
                    <div style={{ "display": "flex", "flexDirection": "column", "gap": "10px" }}>
                      <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                        {"Phrase d’accroche"}
                        <input type="text" defaultValue="Les voitures françaises d’hier, remises en route avec soin." style={{ "minHeight": "44px", "border": "1px solid #CFC8BB", "borderRadius": "12px", "padding": "0 12px", "fontSize": "15px", "boxSizing": "border-box", "background": "#FFFFFF" }} />
                      </label>
                      <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                        {"Votre histoire"}
                        <textarea rows="4" style={{ "border": "1px solid #CFC8BB", "borderRadius": "12px", "padding": "10px 12px", "fontSize": "14px", "resize": "vertical", "lineHeight": "1.5" }} defaultValue={"Julien a ouvert l’atelier en 2004 dans l’ancien garage de son grand-père. Aujourd’hui, six compagnons y restaurent chaque année une vingtaine de voitures."} />
                      </label>
                      <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                        {"Spécialités et marques"}
                        <input type="text" defaultValue="Renault, Peugeot, Citroën · années 60 à 90" style={{ "minHeight": "44px", "border": "1px solid #CFC8BB", "borderRadius": "12px", "padding": "0 12px", "fontSize": "15px", "boxSizing": "border-box", "background": "#FFFFFF" }} />
                      </label>
                    </div>
                  </div>
                  {" "}
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "20px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                    <h2 style={{ "margin": "0 0 12px", "fontSize": "17px", "fontWeight": "600" }}>
                      {"Photos et vidéos"}
                    </h2>
                    <div style={{ "border": "2px dashed #CFC8BB", "borderRadius": "14px", "padding": "18px", "textAlign": "center", "fontSize": "14px", "color": "#3D3A35", "marginBottom": "12px" }}>
                      <strong>
                        {"Glissez vos photos et vidéos ici"}
                      </strong>
                      <br />
                      <span style={{ "fontSize": "12px", "color": "#5E5A52" }}>
                        {"ou prenez-les depuis le téléphone. Les photos d’étapes des OR peuvent être ajoutées en un clic (avec l’accord du client)."}
                      </span>
                    </div>
                    <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fill, minmax(78px, 1fr))", "gap": "8px" }}>
                      <div className="ph" style={{ "position": "relative", "aspectRatio": "1 / 1", "borderRadius": "12px" }}>
                        <span style={{ "position": "absolute", "left": "6px", "bottom": "6px", "background": "rgba(255,255,255,.92)", "borderRadius": "6px", "padding": "2px 6px", "fontSize": "11px" }}>
                          {"Couverture"}
                        </span>
                      </div>
                      <div className="ph" style={{ "position": "relative", "aspectRatio": "1 / 1", "borderRadius": "12px" }}>
                        <span style={{ "position": "absolute", "left": "6px", "bottom": "6px", "background": "rgba(255,255,255,.92)", "borderRadius": "6px", "padding": "2px 6px", "fontSize": "11px" }}>
                          {"R5 avant"}
                        </span>
                      </div>
                      <div className="ph" style={{ "position": "relative", "aspectRatio": "1 / 1", "borderRadius": "12px" }}>
                        <span style={{ "position": "absolute", "left": "6px", "bottom": "6px", "background": "rgba(255,255,255,.92)", "borderRadius": "6px", "padding": "2px 6px", "fontSize": "11px" }}>
                          {"R5 après"}
                        </span>
                      </div>
                      <div className="ph" style={{ "position": "relative", "aspectRatio": "1 / 1", "borderRadius": "12px" }}>
                        <span style={{ "position": "absolute", "left": "6px", "bottom": "6px", "background": "rgba(255,255,255,.92)", "borderRadius": "6px", "padding": "2px 6px", "fontSize": "11px" }}>
                          {"Cabine"}
                        </span>
                      </div>
                      <div className="ph" style={{ "position": "relative", "aspectRatio": "1 / 1", "borderRadius": "12px" }}>
                        <span style={{ "position": "absolute", "left": "6px", "bottom": "6px", "background": "rgba(255,255,255,.92)", "borderRadius": "6px", "padding": "2px 6px", "fontSize": "11px" }}>
                          {"Équipe"}
                        </span>
                      </div>
                      <div className="ph" style={{ "position": "relative", "aspectRatio": "1 / 1", "borderRadius": "12px" }}>
                        <span style={{ "position": "absolute", "left": "6px", "bottom": "6px", "background": "rgba(255,255,255,.92)", "borderRadius": "6px", "padding": "2px 6px", "fontSize": "11px" }}>
                          {"4L châssis"}
                        </span>
                      </div>
                      <div className="ph" style={{ "position": "relative", "aspectRatio": "1 / 1", "borderRadius": "12px" }}>
                        <span style={{ "position": "absolute", "left": "6px", "bottom": "6px", "background": "rgba(255,255,255,.92)", "borderRadius": "6px", "padding": "2px 6px", "fontSize": "11px" }}>
                          {"DS chromes"}
                        </span>
                      </div>
                    </div>
                    <p style={{ "margin": "10px 0 0", "fontSize": "12px", "color": "#5E5A52" }}>
                      {"Glissez pour changer l’ordre. La première photo sert de couverture."}
                    </p>
                  </div>
                  {" "}
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "20px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                    <h2 style={{ "margin": "0 0 12px", "fontSize": "17px", "fontWeight": "600" }}>
                      {"Réalisations (avant / après)"}
                    </h2>
                    <div style={{ "display": "flex", "flexDirection": "column", "gap": "8px" }}>
                      {" "}
                      <div style={{ "display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "8px", "padding": "10px 12px", "border": "1px solid #ECE7DE", "borderRadius": "12px", "fontSize": "14px" }}>
                        <span>
                          <strong style={{ "fontWeight": "600" }}>
                            {"Renault 5 Alpine · 1979"}
                          </strong>
                          <br />
                          <span style={{ "fontSize": "12px", "color": "#5E5A52" }}>
                            {"64 photos · restauration"}
                          </span>
                        </span>
                        <span style={{ "fontSize": "12px", "color": "#1F4A36", "background": "#E2EDE6", "borderRadius": "20px", "padding": "3px 10px" }}>
                          {"Publiée"}
                        </span>
                      </div>
                      {" "}
                      <div style={{ "display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "8px", "padding": "10px 12px", "border": "1px solid #ECE7DE", "borderRadius": "12px", "fontSize": "14px" }}>
                        <span>
                          <strong style={{ "fontWeight": "600" }}>
                            {"Peugeot 205 GTI · 1988"}
                          </strong>
                          <br />
                          <span style={{ "fontSize": "12px", "color": "#5E5A52" }}>
                            {"41 photos · mécanique"}
                          </span>
                        </span>
                        <span style={{ "fontSize": "12px", "color": "#1F4A36", "background": "#E2EDE6", "borderRadius": "20px", "padding": "3px 10px" }}>
                          {"Publiée"}
                        </span>
                      </div>
                      {" "}
                      <div style={{ "display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "8px", "padding": "10px 12px", "border": "1px solid #ECE7DE", "borderRadius": "12px", "fontSize": "14px" }}>
                        <span>
                          <strong style={{ "fontWeight": "600" }}>
                            {"Citroën DS 21 · 1971"}
                          </strong>
                          <br />
                          <span style={{ "fontSize": "12px", "color": "#5E5A52" }}>
                            {"52 photos · en attente de l’accord du client"}
                          </span>
                        </span>
                        <span style={{ "fontSize": "12px", "color": "#8A6A2A", "background": "#F6EEDC", "borderRadius": "20px", "padding": "3px 10px" }}>
                          {"Brouillon"}
                        </span>
                      </div>
                      {" "}
                      <button type="button" style={{ "minHeight": "42px", "borderRadius": "12px", "border": "1.5px solid #1E5B44", "background": "#FFFFFF", "color": "#1E5B44", "fontSize": "14px", "fontWeight": "600" }}>
                        {"+ Créer depuis un OR terminé"}
                      </button>
                    </div>
                  </div>
                  {" "}
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "20px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                    <h2 style={{ "margin": "0 0 12px", "fontSize": "17px", "fontWeight": "600" }}>
                      {"Réseaux sociaux"}
                    </h2>
                    <div style={{ "display": "flex", "flexDirection": "column", "gap": "10px" }}>
                      <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                        {"Instagram"}
                        <input type="text" defaultValue="@atelier.retro.meca" style={{ "minHeight": "44px", "border": "1px solid #CFC8BB", "borderRadius": "12px", "padding": "0 12px", "fontSize": "15px", "boxSizing": "border-box", "background": "#FFFFFF" }} />
                      </label>
                      <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                        {"TikTok"}
                        <input type="text" defaultValue="@retromeca" style={{ "minHeight": "44px", "border": "1px solid #CFC8BB", "borderRadius": "12px", "padding": "0 12px", "fontSize": "15px", "boxSizing": "border-box", "background": "#FFFFFF" }} />
                      </label>
                      <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                        {"YouTube"}
                        <input type="text" defaultValue="Rétro Mécanique" style={{ "minHeight": "44px", "border": "1px solid #CFC8BB", "borderRadius": "12px", "padding": "0 12px", "fontSize": "15px", "boxSizing": "border-box", "background": "#FFFFFF" }} />
                      </label>
                      <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                        {"Facebook"}
                        <input type="text" defaultValue="Atelier Rétro Mécanique" style={{ "minHeight": "44px", "border": "1px solid #CFC8BB", "borderRadius": "12px", "padding": "0 12px", "fontSize": "15px", "boxSizing": "border-box", "background": "#FFFFFF" }} />
                      </label>
                      <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                        {"Site internet"}
                        <input type="text" defaultValue="retro-mecanique.fr" style={{ "minHeight": "44px", "border": "1px solid #CFC8BB", "borderRadius": "12px", "padding": "0 12px", "fontSize": "15px", "boxSizing": "border-box", "background": "#FFFFFF" }} />
                      </label>
                    </div>
                    <label style={{ "display": "flex", "gap": "10px", "alignItems": "center", "fontSize": "14px", "padding": "6px 0" }}>
                      <input type="checkbox" defaultChecked style={{ "width": "18px", "height": "18px", "margin": "0", "accentColor": "#1E5B44" }} />
                      {"Afficher automatiquement mes dernières publications"}
                    </label>
                  </div>
                  {" "}
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "20px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                    <h2 style={{ "margin": "0 0 12px", "fontSize": "17px", "fontWeight": "600" }}>
                      {"Blocs affichés sur la page"}
                    </h2>
                    <label style={{ "display": "flex", "gap": "10px", "alignItems": "center", "fontSize": "14px", "padding": "6px 0" }}>
                      <input type="checkbox" defaultChecked style={{ "width": "18px", "height": "18px", "margin": "0", "accentColor": "#1E5B44" }} />
                      {"L’atelier et son histoire"}
                    </label>
                    <label style={{ "display": "flex", "gap": "10px", "alignItems": "center", "fontSize": "14px", "padding": "6px 0" }}>
                      <input type="checkbox" defaultChecked style={{ "width": "18px", "height": "18px", "margin": "0", "accentColor": "#1E5B44" }} />
                      {"Réalisations avant / après"}
                    </label>
                    <label style={{ "display": "flex", "gap": "10px", "alignItems": "center", "fontSize": "14px", "padding": "6px 0" }}>
                      <input type="checkbox" defaultChecked style={{ "width": "18px", "height": "18px", "margin": "0", "accentColor": "#1E5B44" }} />
                      {"Photos et vidéos"}
                    </label>
                    <label style={{ "display": "flex", "gap": "10px", "alignItems": "center", "fontSize": "14px", "padding": "6px 0" }}>
                      <input type="checkbox" defaultChecked style={{ "width": "18px", "height": "18px", "margin": "0", "accentColor": "#1E5B44" }} />
                      {"Services"}
                    </label>
                    <label style={{ "display": "flex", "gap": "10px", "alignItems": "center", "fontSize": "14px", "padding": "6px 0" }}>
                      <input type="checkbox" defaultChecked style={{ "width": "18px", "height": "18px", "margin": "0", "accentColor": "#1E5B44" }} />
                      {"L’équipe (prénoms et métiers)"}
                    </label>
                    <label style={{ "display": "flex", "gap": "10px", "alignItems": "center", "fontSize": "14px", "padding": "6px 0" }}>
                      <input type="checkbox" defaultChecked style={{ "width": "18px", "height": "18px", "margin": "0", "accentColor": "#1E5B44" }} />
                      {"Équipements (repris du profil)"}
                    </label>
                    <label style={{ "display": "flex", "gap": "10px", "alignItems": "center", "fontSize": "14px", "padding": "6px 0" }}>
                      <input type="checkbox" defaultChecked style={{ "width": "18px", "height": "18px", "margin": "0", "accentColor": "#1E5B44" }} />
                      {"Avis clients vérifiés"}
                    </label>
                    <label style={{ "display": "flex", "gap": "10px", "alignItems": "center", "fontSize": "14px", "padding": "6px 0" }}>
                      <input type="checkbox" defaultChecked style={{ "width": "18px", "height": "18px", "margin": "0", "accentColor": "#1E5B44" }} />
                      {"Horaires et plan d’accès"}
                    </label>
                    <p style={{ "margin": "8px 0 0", "fontSize": "12px", "color": "#5E5A52" }}>
                      {"Aucun prix ni durée de travaux n’est affiché : ils sont donnés dans le devis."}
                    </p>
                  </div>
                  {" "}
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "20px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                    <h2 style={{ "margin": "0 0 12px", "fontSize": "17px", "fontWeight": "600" }}>
                      {"Adresse de la page"}
                    </h2>
                    <div style={{ "display": "flex", "gap": "8px", "alignItems": "center", "background": "#F6F3EE", "borderRadius": "12px", "padding": "10px 12px", "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "13px" }}>
                      <span style={{ "flex": "1", "minWidth": "0", "overflowWrap": "anywhere" }}>
                        {"atelio.fr/atelier-retro-mecanique"}
                      </span>
                      <button type="button" style={{ "minHeight": "34px", "padding": "0 12px", "borderRadius": "10px", "border": "0", "background": "#1E5B44", "color": "#FFFFFF", "fontSize": "13px", "fontWeight": "600" }}>
                        {"Copier"}
                      </button>
                    </div>
                    <div style={{ "display": "flex", "gap": "14px", "alignItems": "center", "marginTop": "14px" }}>
                      <div className="ph" aria-hidden="true" style={{ "flex": "none", "width": "92px", "height": "92px", "borderRadius": "10px" }}></div>
                      <p style={{ "margin": "0", "fontSize": "13px", "color": "#3D3A35", "lineHeight": "1.5" }}>
                        {"QR code à imprimer pour l’accueil, les cartes de visite ou la vitrine. À mettre aussi dans la bio Instagram et TikTok."}
                      </p>
                    </div>
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              </>
            ) : null}
            {" "}
            {v.is?.autom ? (
              <>
              {" "}
              <div className="sec">
                {" "}
                <h1 style={{ "margin": "0 0 6px", "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "34px" }}>
                  {"SMS et e-mails automatiques"}
                </h1>
                <p style={{ "margin": "0 0 18px", "fontSize": "15px", "color": "#3D3A35", "maxWidth": "760px", "lineHeight": "1.5" }}>
                  {"Atelio prévient vos clients au bon moment, sans que vous ayez à y penser. Chaque message est modifiable et peut être coupé."}
                </p>
                <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(260px, 1fr))", "gap": "14px", "marginBottom": "18px" }}>
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)", "padding": "16px 18px" }}>
                    <div style={{ "fontSize": "13px", "color": "#5E5A52" }}>
                      {"Envoyés ce mois"}
                    </div>
                    <div style={{ "fontFamily": "Archivo", "fontWeight": "800", "fontSize": "26px", "margin": "2px 0" }}>
                      {"214"}
                    </div>
                    <div style={{ "fontSize": "12px", "color": "#5E5A52" }}>
                      {"168 SMS · 46 e-mails"}
                    </div>
                  </div>
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)", "padding": "16px 18px" }}>
                    <div style={{ "fontSize": "13px", "color": "#5E5A52" }}>
                      {"Crédit SMS restant"}
                    </div>
                    <div style={{ "fontFamily": "Archivo", "fontWeight": "800", "fontSize": "26px", "margin": "2px 0" }}>
                      {"286"}
                    </div>
                    <div style={{ "fontSize": "12px", "color": "#5E5A52" }}>
                      {"recharge automatique à 50"}
                    </div>
                  </div>
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)", "padding": "16px 18px" }}>
                    <div style={{ "fontSize": "13px", "color": "#5E5A52" }}>
                      {"Taux de lecture"}
                    </div>
                    <div style={{ "fontFamily": "Archivo", "fontWeight": "800", "fontSize": "26px", "margin": "2px 0" }}>
                      {"94 %"}
                    </div>
                    <div style={{ "fontSize": "12px", "color": "#1F4A36" }}>
                      {"SMS lus dans l’heure"}
                    </div>
                  </div>
                </div>
                <div style={{ "display": "flex", "flexDirection": "column", "gap": "10px" }}>
                  {list(v.autoMsgs).map((m: any, __i: number) => (
                    <Fragment key={__i}>
                    <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)", "padding": "16px 18px", "display": "flex", "flexWrap": "wrap", "alignItems": "center", "gap": "12px 18px" }}>
                      <div style={{ "flex": "1 1 300px" }}>
                        <div style={{ "display": "flex", "flexWrap": "wrap", "gap": "8px", "alignItems": "center" }}>
                          <strong style={{ "fontSize": "15px", "fontWeight": "600" }}>
                            {m?.t}
                          </strong>
                          <span style={{ "fontSize": "12px", "fontWeight": "600", "padding": "3px 8px", "borderRadius": "20px", "background": "#E6EDF2", "color": "#23465C" }}>
                            {m?.ch}
                          </span>
                        </div>
                        <div style={{ "fontSize": "13px", "color": "#5E5A52", "marginTop": "2px" }}>
                          {m?.when}
                        </div>
                        <div style={{ "marginTop": "8px", "fontSize": "13px", "lineHeight": "1.5", "background": "#FBF9F4", "borderRadius": "12px", "padding": "8px 12px", "color": "#3D3A35" }}>
                          {m?.ex}
                        </div>
                      </div>
                      <div style={{ "display": "flex", "alignItems": "center", "gap": "10px", "fontSize": "13px", "fontWeight": "600" }}>
                        <span>
                          {m?.st}
                        </span>
                        <button type="button" onClick={m?.toggle} aria-label="Activer ce message" style={sx(`flex: none; width: 46px; height: 26px; border-radius: 20px; border: 0; background: ${m?.bg ?? ""}; position: relative; padding: 0`)}>
                          <span style={sx(`position: absolute; top: 3px; left: ${m?.x ?? ""}; width: 20px; height: 20px; border-radius: 50%; background: #FFFFFF; box-shadow: 0 1px 3px rgba(0,0,0,.25)`)}></span>
                        </button>
                      </div>
                    </div>
                    </Fragment>
                  ))}
                </div>
                <p style={{ "margin": "12px 0 0", "fontSize": "13px", "color": "#5E5A52" }}>
                  {"Les SMS partent au nom de votre atelier. Le client peut se désinscrire des rappels d’entretien (consentement enregistré, voir RGPD)."}
                </p>
                {" "}
              </div>
              {" "}
              </>
            ) : null}
            {" "}
            {v.is?.reviews ? (
              <>
              {" "}
              <div className="sec">
                {" "}
                <h1 style={{ "margin": "0 0 6px", "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "34px" }}>
                  {"Avis clients"}
                </h1>
                <p style={{ "margin": "0 0 18px", "fontSize": "15px", "color": "#3D3A35", "maxWidth": "760px", "lineHeight": "1.5" }}>
                  {"Trois jours après chaque restitution, le client reçoit 2 questions (recommandation de 0 à 10 et satisfaction de 1 à 5). Atelio calcule votre NPS et votre CSAT automatiquement. Vous répondez aux avis depuis ici et pouvez publier les meilleurs sur votre fiche de l’annuaire Atelio et sur Google."}
                </p>
                <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(200px, 1fr))", "gap": "14px", "marginBottom": "18px" }}>
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)", "padding": "16px 18px" }}>
                    <div style={{ "fontSize": "13px", "color": "#5E5A52" }}>
                      {"NPS clients"}
                    </div>
                    <div style={{ "fontFamily": "Archivo", "fontWeight": "800", "fontSize": "28px", "margin": "2px 0" }}>
                      {"+61"}
                    </div>
                    <div style={{ "fontSize": "12px", "color": "#1F4A36" }}>
                      {"+4 sur novembre · objectif +50"}
                    </div>
                  </div>
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)", "padding": "16px 18px" }}>
                    <div style={{ "fontSize": "13px", "color": "#5E5A52" }}>
                      {"CSAT"}
                    </div>
                    <div style={{ "fontFamily": "Archivo", "fontWeight": "800", "fontSize": "28px", "margin": "2px 0" }}>
                      {"93 %"}
                    </div>
                    <div style={{ "fontSize": "12px", "color": "#1F4A36" }}>
                      {"clients satisfaits ou ravis (4 ou 5 sur 5)"}
                    </div>
                  </div>
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)", "padding": "16px 18px" }}>
                    <div style={{ "fontSize": "13px", "color": "#5E5A52" }}>
                      {"Note moyenne"}
                    </div>
                    <div style={{ "fontFamily": "Archivo", "fontWeight": "800", "fontSize": "28px", "margin": "2px 0" }}>
                      {"4,7 / 5"}
                    </div>
                    <div style={{ "fontSize": "12px", "color": "#5E5A52" }}>
                      {"avis publiés"}
                    </div>
                  </div>
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)", "padding": "16px 18px" }}>
                    <div style={{ "fontSize": "13px", "color": "#5E5A52" }}>
                      {"Taux de réponse"}
                    </div>
                    <div style={{ "fontFamily": "Archivo", "fontWeight": "800", "fontSize": "28px", "margin": "2px 0" }}>
                      {"62 %"}
                    </div>
                    <div style={{ "fontSize": "12px", "color": "#5E5A52" }}>
                      {"22 réponses sur 35 restitutions"}
                    </div>
                  </div>
                </div>
                {" "}
                <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(340px, 1fr))", "gap": "16px", "marginBottom": "18px" }}>
                  {" "}
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)", "padding": "20px" }}>
                    <h2 style={{ "margin": "0 0 4px", "fontSize": "17px", "fontWeight": "600" }}>
                      {"Réponses à « Recommanderiez-vous l’atelier ? »"}
                    </h2>
                    <p style={{ "margin": "0 0 12px", "fontSize": "13px", "color": "#5E5A52" }}>
                      {"Promoteurs (9-10) : 64 % · Passifs (7-8) : 23 % · Détracteurs (0-6) : 14 %"}
                    </p>
                    <div style={{ "display": "flex", "gap": "4px" }}>
                      <div style={{ "flex": "1", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "4px" }}>
                        <span style={{ "fontSize": "11px", "color": "#5E5A52" }}>
                          {"0"}
                        </span>
                        <div style={{ "width": "100%", "height": "90px", "display": "flex", "alignItems": "flex-end" }}>
                          <div style={{ "width": "100%", "height": "4%", "borderRadius": "6px 6px 0 0", "background": "#9B2C2C" }}></div>
                        </div>
                        <span style={{ "fontSize": "12px", "fontWeight": "600" }}>
                          {"0"}
                        </span>
                      </div>
                      <div style={{ "flex": "1", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "4px" }}>
                        <span style={{ "fontSize": "11px", "color": "#5E5A52" }}>
                          {"0"}
                        </span>
                        <div style={{ "width": "100%", "height": "90px", "display": "flex", "alignItems": "flex-end" }}>
                          <div style={{ "width": "100%", "height": "4%", "borderRadius": "6px 6px 0 0", "background": "#9B2C2C" }}></div>
                        </div>
                        <span style={{ "fontSize": "12px", "fontWeight": "600" }}>
                          {"1"}
                        </span>
                      </div>
                      <div style={{ "flex": "1", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "4px" }}>
                        <span style={{ "fontSize": "11px", "color": "#5E5A52" }}>
                          {"0"}
                        </span>
                        <div style={{ "width": "100%", "height": "90px", "display": "flex", "alignItems": "flex-end" }}>
                          <div style={{ "width": "100%", "height": "4%", "borderRadius": "6px 6px 0 0", "background": "#9B2C2C" }}></div>
                        </div>
                        <span style={{ "fontSize": "12px", "fontWeight": "600" }}>
                          {"2"}
                        </span>
                      </div>
                      <div style={{ "flex": "1", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "4px" }}>
                        <span style={{ "fontSize": "11px", "color": "#5E5A52" }}>
                          {"1"}
                        </span>
                        <div style={{ "width": "100%", "height": "90px", "display": "flex", "alignItems": "flex-end" }}>
                          <div style={{ "width": "100%", "height": "12%", "borderRadius": "6px 6px 0 0", "background": "#9B2C2C" }}></div>
                        </div>
                        <span style={{ "fontSize": "12px", "fontWeight": "600" }}>
                          {"3"}
                        </span>
                      </div>
                      <div style={{ "flex": "1", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "4px" }}>
                        <span style={{ "fontSize": "11px", "color": "#5E5A52" }}>
                          {"0"}
                        </span>
                        <div style={{ "width": "100%", "height": "90px", "display": "flex", "alignItems": "flex-end" }}>
                          <div style={{ "width": "100%", "height": "4%", "borderRadius": "6px 6px 0 0", "background": "#9B2C2C" }}></div>
                        </div>
                        <span style={{ "fontSize": "12px", "fontWeight": "600" }}>
                          {"4"}
                        </span>
                      </div>
                      <div style={{ "flex": "1", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "4px" }}>
                        <span style={{ "fontSize": "11px", "color": "#5E5A52" }}>
                          {"1"}
                        </span>
                        <div style={{ "width": "100%", "height": "90px", "display": "flex", "alignItems": "flex-end" }}>
                          <div style={{ "width": "100%", "height": "12%", "borderRadius": "6px 6px 0 0", "background": "#9B2C2C" }}></div>
                        </div>
                        <span style={{ "fontSize": "12px", "fontWeight": "600" }}>
                          {"5"}
                        </span>
                      </div>
                      <div style={{ "flex": "1", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "4px" }}>
                        <span style={{ "fontSize": "11px", "color": "#5E5A52" }}>
                          {"1"}
                        </span>
                        <div style={{ "width": "100%", "height": "90px", "display": "flex", "alignItems": "flex-end" }}>
                          <div style={{ "width": "100%", "height": "12%", "borderRadius": "6px 6px 0 0", "background": "#9B2C2C" }}></div>
                        </div>
                        <span style={{ "fontSize": "12px", "fontWeight": "600" }}>
                          {"6"}
                        </span>
                      </div>
                      <div style={{ "flex": "1", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "4px" }}>
                        <span style={{ "fontSize": "11px", "color": "#5E5A52" }}>
                          {"2"}
                        </span>
                        <div style={{ "width": "100%", "height": "90px", "display": "flex", "alignItems": "flex-end" }}>
                          <div style={{ "width": "100%", "height": "25%", "borderRadius": "6px 6px 0 0", "background": "#C9A45C" }}></div>
                        </div>
                        <span style={{ "fontSize": "12px", "fontWeight": "600" }}>
                          {"7"}
                        </span>
                      </div>
                      <div style={{ "flex": "1", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "4px" }}>
                        <span style={{ "fontSize": "11px", "color": "#5E5A52" }}>
                          {"3"}
                        </span>
                        <div style={{ "width": "100%", "height": "90px", "display": "flex", "alignItems": "flex-end" }}>
                          <div style={{ "width": "100%", "height": "38%", "borderRadius": "6px 6px 0 0", "background": "#C9A45C" }}></div>
                        </div>
                        <span style={{ "fontSize": "12px", "fontWeight": "600" }}>
                          {"8"}
                        </span>
                      </div>
                      <div style={{ "flex": "1", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "4px" }}>
                        <span style={{ "fontSize": "11px", "color": "#5E5A52" }}>
                          {"6"}
                        </span>
                        <div style={{ "width": "100%", "height": "90px", "display": "flex", "alignItems": "flex-end" }}>
                          <div style={{ "width": "100%", "height": "75%", "borderRadius": "6px 6px 0 0", "background": "#1E5B44" }}></div>
                        </div>
                        <span style={{ "fontSize": "12px", "fontWeight": "600" }}>
                          {"9"}
                        </span>
                      </div>
                      <div style={{ "flex": "1", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "4px" }}>
                        <span style={{ "fontSize": "11px", "color": "#5E5A52" }}>
                          {"8"}
                        </span>
                        <div style={{ "width": "100%", "height": "90px", "display": "flex", "alignItems": "flex-end" }}>
                          <div style={{ "width": "100%", "height": "100%", "borderRadius": "6px 6px 0 0", "background": "#1E5B44" }}></div>
                        </div>
                        <span style={{ "fontSize": "12px", "fontWeight": "600" }}>
                          {"10"}
                        </span>
                      </div>
                    </div>
                    <p style={{ "margin": "12px 0 0", "fontSize": "13px", "color": "#3D3A35", "lineHeight": "1.5" }}>
                      <strong>
                        {"Calcul automatique"}
                      </strong>
                      {" : NPS = % de promoteurs − % de détracteurs. CSAT = part des notes 4 et 5 sur 5. Mis à jour à chaque réponse."}
                    </p>
                  </div>
                  {" "}
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)", "padding": "20px" }}>
                    <h2 style={{ "margin": "0 0 10px", "fontSize": "17px", "fontWeight": "600" }}>
                      {"Évolution"}
                    </h2>
                    <table style={{ "width": "100%", "borderCollapse": "collapse" }}>
                      <thead>
                        <tr>
                          <th>
                            {"Mois"}
                          </th>
                          <th>
                            {"NPS"}
                          </th>
                          <th>
                            {"CSAT"}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            {"Sept."}
                          </td>
                          <td>
                            <strong>
                              {"+48"}
                            </strong>
                          </td>
                          <td>
                            {"88 %"}
                          </td>
                        </tr>
                        <tr>
                          <td>
                            {"Oct."}
                          </td>
                          <td>
                            <strong>
                              {"+52"}
                            </strong>
                          </td>
                          <td>
                            {"90 %"}
                          </td>
                        </tr>
                        <tr>
                          <td>
                            {"Nov."}
                          </td>
                          <td>
                            <strong>
                              {"+57"}
                            </strong>
                          </td>
                          <td>
                            {"91 %"}
                          </td>
                        </tr>
                        <tr>
                          <td>
                            {"Déc."}
                          </td>
                          <td>
                            <strong>
                              {"+61"}
                            </strong>
                          </td>
                          <td>
                            {"93 %"}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <p style={{ "margin": "10px 0 0", "fontSize": "13px", "color": "#5E5A52" }}>
                      {"Un détracteur (0 à 6) déclenche une alerte sur le tableau de bord pour le rappeler."}
                    </p>
                  </div>
                  {" "}
                </div>
                {" "}
                <div style={{ "display": "flex", "flexDirection": "column", "gap": "12px" }}>
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)", "padding": "16px 18px" }}>
                    <div style={{ "display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "gap": "8px" }}>
                      <strong style={{ "fontWeight": "600" }}>
                        {"Patrick L. · 4L GTL"}
                      </strong>
                      <span style={{ "color": "#C9A45C", "letterSpacing": "2px" }} aria-label="5 étoiles sur 5">
                        {"★★★★★"}
                        <span style={{ "color": "#DDD7CC" }}></span>
                      </span>
                    </div>
                    <p style={{ "margin": "6px 0 10px", "fontSize": "14px", "lineHeight": "1.5", "color": "#3D3A35" }}>
                      {"« Suivi parfait, photos à chaque étape, et j’ai payé le solde depuis mon canapé. Je recommande. »"}
                    </p>
                    <div style={{ "display": "flex", "flexWrap": "wrap", "gap": "8px", "alignItems": "center", "fontSize": "13px", "color": "#5E5A52" }}>
                      <span>
                        {"7 déc."}
                      </span>
                      <span style={{ "fontSize": "12px", "fontWeight": "600", "padding": "4px 9px", "borderRadius": "20px", "background": "#E2EDE6", "color": "#1F4A36", "whiteSpace": "nowrap" }}>
                        {"Publié"}
                      </span>
                    </div>
                  </div>
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)", "padding": "16px 18px" }}>
                    <div style={{ "display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "gap": "8px" }}>
                      <strong style={{ "fontWeight": "600" }}>
                        {"Claire M. · 2CV 6 Spécial"}
                      </strong>
                      <span style={{ "color": "#C9A45C", "letterSpacing": "2px" }} aria-label="5 étoiles sur 5">
                        {"★★★★★"}
                        <span style={{ "color": "#DDD7CC" }}></span>
                      </span>
                    </div>
                    <p style={{ "margin": "6px 0 10px", "fontSize": "14px", "lineHeight": "1.5", "color": "#3D3A35" }}>
                      {"« Le vert Bambou est exactement celui d’origine. Délais tenus. »"}
                    </p>
                    <div style={{ "display": "flex", "flexWrap": "wrap", "gap": "8px", "alignItems": "center", "fontSize": "13px", "color": "#5E5A52" }}>
                      <span>
                        {"29 nov."}
                      </span>
                      <span style={{ "fontSize": "12px", "fontWeight": "600", "padding": "4px 9px", "borderRadius": "20px", "background": "#E2EDE6", "color": "#1F4A36", "whiteSpace": "nowrap" }}>
                        {"Publié"}
                      </span>
                    </div>
                  </div>
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)", "padding": "16px 18px" }}>
                    <div style={{ "display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "gap": "8px" }}>
                      <strong style={{ "fontWeight": "600" }}>
                        {"Bernard F. · Alpine A310"}
                      </strong>
                      <span style={{ "color": "#C9A45C", "letterSpacing": "2px" }} aria-label="3 étoiles sur 5">
                        {"★★★"}
                        <span style={{ "color": "#DDD7CC" }}>
                          {"★★"}
                        </span>
                      </span>
                    </div>
                    <p style={{ "margin": "6px 0 10px", "fontSize": "14px", "lineHeight": "1.5", "color": "#3D3A35" }}>
                      {"« Bon travail mais la livraison a pris une semaine de retard. »"}
                    </p>
                    <div style={{ "display": "flex", "flexWrap": "wrap", "gap": "8px", "alignItems": "center", "fontSize": "13px", "color": "#5E5A52" }}>
                      <span>
                        {"21 nov."}
                      </span>
                      <span style={{ "fontSize": "12px", "fontWeight": "600", "padding": "4px 9px", "borderRadius": "20px", "background": "#F6E3E3", "color": "#9B2C2C", "whiteSpace": "nowrap" }}>
                        {"Réponse à écrire"}
                      </span>
                    </div>
                  </div>
                </div>
                {" "}
              </div>
              {" "}
              </>
            ) : null}
            {" "}
            {v.is?.cat ? (
              <>
              {" "}
              <div className="sec">
                {" "}
                <h1 style={{ "margin": "0 0 6px", "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "34px" }}>
                  {"Catalogue pièces et barèmes"}
                </h1>
                <p style={{ "margin": "0 0 18px", "fontSize": "15px", "color": "#3D3A35", "maxWidth": "760px", "lineHeight": "1.5" }}>
                  {"Cherchez une pièce chez tous vos fournisseurs reliés, et chiffrez la main-d’œuvre avec les barèmes de temps. Un clic ajoute la ligne au devis."}
                </p>
                <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "20px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)", "marginBottom": "16px" }}>
                  <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                    {"Rechercher une pièce ou une opération"}
                    <input type="text" defaultValue="Supercinq 1.4 · kit embrayage" style={{ "minHeight": "46px", "border": "1px solid #CFC8BB", "borderRadius": "12px", "padding": "0 12px", "fontSize": "15px", "boxSizing": "border-box" }} />
                  </label>
                </div>
                <h2 style={{ "margin": "0 0 10px", "fontSize": "17px", "fontWeight": "600" }}>
                  {"Pièces trouvées"}
                </h2>
                <div style={{ "overflowX": "auto", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)", "marginBottom": "18px" }}>
                  <table style={{ "width": "100%", "minWidth": "820px", "borderCollapse": "collapse" }}>
                    <thead>
                      <tr>
                        <th>
                          {"Pièce"}
                        </th>
                        <th>
                          {"Fournisseur"}
                        </th>
                        <th>
                          {"Liaison"}
                        </th>
                        <th>
                          {"Prix net HT"}
                        </th>
                        <th>
                          {"Délai"}
                        </th>
                        <th></th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <strong style={{ "fontWeight": "600" }}>
                            {"Kit embrayage 180 mm"}
                          </strong>
                          <span style={{ "display": "block", "fontSize": "12px", "color": "#5E5A52" }}>
                            {"Réf. 826 317 · Supercinq 1.4"}
                          </span>
                        </td>
                        <td>
                          {"Site de pièces"}
                        </td>
                        <td>
                          <span style={{ "fontSize": "12px", "fontWeight": "600", "padding": "4px 9px", "borderRadius": "20px", "background": "#E2EDE6", "color": "#1F4A36", "whiteSpace": "nowrap" }}>
                            {"Automatique"}
                          </span>
                        </td>
                        <td>
                          <strong>
                            {"118 €"}
                          </strong>
                        </td>
                        <td>
                          {"Demain"}
                        </td>
                        <td>
                          <button type="button" onClick={v.addPart} style={{ "minHeight": "40px", "padding": "0 14px", "borderRadius": "12px", "border": "1.5px solid #1E5B44", "background": "#FFFFFF", "color": "#1E5B44", "fontSize": "13px", "fontWeight": "600", "whiteSpace": "nowrap" }}>
                            {v.addPartTxt}
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong style={{ "fontWeight": "600" }}>
                            {"Kit embrayage 180 mm"}
                          </strong>
                          <span style={{ "display": "block", "fontSize": "12px", "color": "#5E5A52" }}>
                            {"Réf. RN-7701 · origine Renault"}
                          </span>
                        </td>
                        <td>
                          {"Spécialiste Renault"}
                        </td>
                        <td>
                          <span style={{ "fontSize": "12px", "fontWeight": "600", "padding": "4px 9px", "borderRadius": "20px", "background": "#E6EDF2", "color": "#23465C", "whiteSpace": "nowrap" }}>
                            {"Fichier tarif"}
                          </span>
                        </td>
                        <td>
                          <strong>
                            {"142 €"}
                          </strong>
                        </td>
                        <td>
                          {"3 jours"}
                        </td>
                        <td>
                          <button type="button" style={{ "minHeight": "40px", "padding": "0 14px", "borderRadius": "12px", "border": "1.5px solid #1E5B44", "background": "#FFFFFF", "color": "#1E5B44", "fontSize": "13px", "fontWeight": "600", "whiteSpace": "nowrap" }}>
                            {"Ajouter au devis"}
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong style={{ "fontWeight": "600" }}>
                            {"Butée d’embrayage"}
                          </strong>
                          <span style={{ "display": "block", "fontSize": "12px", "color": "#5E5A52" }}>
                            {"Réf. 500 0391"}
                          </span>
                        </td>
                        <td>
                          {"Site de pièces"}
                        </td>
                        <td>
                          <span style={{ "fontSize": "12px", "fontWeight": "600", "padding": "4px 9px", "borderRadius": "20px", "background": "#E2EDE6", "color": "#1F4A36", "whiteSpace": "nowrap" }}>
                            {"Automatique"}
                          </span>
                        </td>
                        <td>
                          <strong>
                            {"21 €"}
                          </strong>
                        </td>
                        <td>
                          {"Demain"}
                        </td>
                        <td>
                          <button type="button" style={{ "minHeight": "40px", "padding": "0 14px", "borderRadius": "12px", "border": "1.5px solid #1E5B44", "background": "#FFFFFF", "color": "#1E5B44", "fontSize": "13px", "fontWeight": "600", "whiteSpace": "nowrap" }}>
                            {"Ajouter au devis"}
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong style={{ "fontWeight": "600" }}>
                            {"Câble d’embrayage renforcé"}
                          </strong>
                          <span style={{ "display": "block", "fontSize": "12px", "color": "#5E5A52" }}>
                            {"Réf. perso CB-S5"}
                          </span>
                        </td>
                        <td>
                          {"Artisan R5 (saisi à la main)"}
                        </td>
                        <td>
                          <span style={{ "fontSize": "12px", "fontWeight": "600", "padding": "4px 9px", "borderRadius": "20px", "background": "#ECE8E0", "color": "#3D3A35", "whiteSpace": "nowrap" }}>
                            {"Manuel"}
                          </span>
                        </td>
                        <td>
                          <strong>
                            {"36 €"}
                          </strong>
                        </td>
                        <td>
                          {"10 jours"}
                        </td>
                        <td>
                          <button type="button" style={{ "minHeight": "40px", "padding": "0 14px", "borderRadius": "12px", "border": "1.5px solid #1E5B44", "background": "#FFFFFF", "color": "#1E5B44", "fontSize": "13px", "fontWeight": "600", "whiteSpace": "nowrap" }}>
                            {"Ajouter au devis"}
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <h2 style={{ "margin": "0 0 10px", "fontSize": "17px", "fontWeight": "600" }}>
                  {"Barème de temps · Supercinq 1.4"}
                </h2>
                <div style={{ "overflowX": "auto", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)", "marginBottom": "18px" }}>
                  <table style={{ "width": "100%", "minWidth": "760px", "borderCollapse": "collapse" }}>
                    <thead>
                      <tr>
                        <th>
                          {"Opération"}
                        </th>
                        <th>
                          {"Temps barème"}
                        </th>
                        <th>
                          {"Taux"}
                        </th>
                        <th>
                          {"Main-d’œuvre HT"}
                        </th>
                        <th>
                          {"Votre historique"}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          {"Remplacement embrayage complet"}
                        </td>
                        <td>
                          {"4,2 h"}
                        </td>
                        <td>
                          {"M2"}
                        </td>
                        <td>
                          <strong>
                            {"273 €"}
                          </strong>
                        </td>
                        <td>
                          {"4,5 h en moyenne (3 fois)"}
                        </td>
                      </tr>
                      <tr>
                        <td>
                          {"Remplacement câble d’embrayage"}
                        </td>
                        <td>
                          {"0,8 h"}
                        </td>
                        <td>
                          {"M1"}
                        </td>
                        <td>
                          <strong>
                            {"44 €"}
                          </strong>
                        </td>
                        <td>
                          {"–"}
                        </td>
                      </tr>
                      <tr>
                        <td>
                          {"Rectification volant moteur"}
                        </td>
                        <td>
                          {"sous-traité"}
                        </td>
                        <td>
                          {"–"}
                        </td>
                        <td>
                          <strong>
                            {"65 €"}
                          </strong>
                        </td>
                        <td>
                          {"Atelier de rectification"}
                        </td>
                      </tr>
                      <tr>
                        <td>
                          {"Purge et réglage"}
                        </td>
                        <td>
                          {"0,3 h"}
                        </td>
                        <td>
                          {"M1"}
                        </td>
                        <td>
                          <strong>
                            {"17 €"}
                          </strong>
                        </td>
                        <td>
                          {"0,3 h"}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ "margin": "0", "fontSize": "13px", "color": "#5E5A52" }}>
                  {"Barèmes du constructeur quand ils existent, sinon vos propres temps mesurés au pointage. Vous pouvez corriger chaque temps, Atelio apprend de vos chantiers."}
                </p>
                {" "}
              </div>
              {" "}
              </>
            ) : null}
            {" "}
            {v.is?.einv ? (
              <>
              {" "}
              <div className="sec">
                {" "}
                <h1 style={{ "margin": "0 0 6px", "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "34px" }}>
                  {"Facture électronique et FEC"}
                </h1>
                <p style={{ "margin": "0 0 18px", "fontSize": "15px", "color": "#3D3A35", "maxWidth": "760px", "lineHeight": "1.5" }}>
                  {"Vos factures respectent les obligations françaises : envoi et réception par une plateforme agréée, numérotation continue, aucune suppression possible, export FEC pour le contrôle fiscal."}
                </p>
                <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(260px, 1fr))", "gap": "14px", "marginBottom": "18px" }}>
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)", "padding": "16px 18px" }}>
                    <div style={{ "fontSize": "13px", "color": "#5E5A52" }}>
                      {"Plateforme agréée"}
                    </div>
                    <div style={{ "fontFamily": "Archivo", "fontWeight": "800", "fontSize": "26px", "margin": "2px 0" }}>
                      {"Connectée"}
                    </div>
                    <div style={{ "fontSize": "12px", "color": "#1F4A36" }}>
                      {"réception active depuis sept. 2026"}
                    </div>
                  </div>
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)", "padding": "16px 18px" }}>
                    <div style={{ "fontSize": "13px", "color": "#5E5A52" }}>
                      {"Factures émises 2026"}
                    </div>
                    <div style={{ "fontFamily": "Archivo", "fontWeight": "800", "fontSize": "26px", "margin": "2px 0" }}>
                      {"412"}
                    </div>
                    <div style={{ "fontSize": "12px", "color": "#5E5A52" }}>
                      {"F-001 à F-412, sans trou"}
                    </div>
                  </div>
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)", "padding": "16px 18px" }}>
                    <div style={{ "fontSize": "13px", "color": "#5E5A52" }}>
                      {"Factures reçues"}
                    </div>
                    <div style={{ "fontFamily": "Archivo", "fontWeight": "800", "fontSize": "26px", "margin": "2px 0" }}>
                      {"96"}
                    </div>
                    <div style={{ "fontSize": "12px", "color": "#5E5A52" }}>
                      {"fournisseurs, importées en achats"}
                    </div>
                  </div>
                </div>
                <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(340px, 1fr))", "gap": "16px", "marginBottom": "18px" }}>
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "20px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                    <h2 style={{ "margin": "0 0 10px", "fontSize": "17px", "fontWeight": "600" }}>
                      {"Calendrier de la réforme"}
                    </h2>
                    <div style={{ "display": "flex", "justifyContent": "space-between", "gap": "12px", "padding": "10px 0", "borderTop": "1px solid #F3EFE8", "fontSize": "14px" }}>
                      <span>
                        <strong style={{ "fontWeight": "600" }}>
                          {"Sept. 2026"}
                        </strong>
                        <span style={{ "display": "block", "fontSize": "12px", "color": "#5E5A52" }}>
                          {"Toutes les entreprises reçoivent leurs factures en électronique"}
                        </span>
                      </span>
                      <span style={{ "fontSize": "12px", "fontWeight": "600", "padding": "4px 9px", "borderRadius": "20px", "background": "#E2EDE6", "color": "#1F4A36", "whiteSpace": "nowrap" }}>
                        {"Fait"}
                      </span>
                    </div>
                    <div style={{ "display": "flex", "justifyContent": "space-between", "gap": "12px", "padding": "10px 0", "borderTop": "1px solid #F3EFE8", "fontSize": "14px" }}>
                      <span>
                        <strong style={{ "fontWeight": "600" }}>
                          {"Sept. 2027"}
                        </strong>
                        <span style={{ "display": "block", "fontSize": "12px", "color": "#5E5A52" }}>
                          {"Les PME et TPE émettent en électronique"}
                        </span>
                      </span>
                      <span style={{ "fontSize": "12px", "fontWeight": "600", "padding": "4px 9px", "borderRadius": "20px", "background": "#E6EDF2", "color": "#23465C", "whiteSpace": "nowrap" }}>
                        {"Prêt"}
                      </span>
                    </div>
                    <div style={{ "display": "flex", "justifyContent": "space-between", "gap": "12px", "padding": "10px 0", "borderTop": "1px solid #F3EFE8", "fontSize": "14px" }}>
                      <span>
                        <strong style={{ "fontWeight": "600" }}>
                          {"Toujours"}
                        </strong>
                        <span style={{ "display": "block", "fontSize": "12px", "color": "#5E5A52" }}>
                          {"E-reporting des paiements des particuliers"}
                        </span>
                      </span>
                      <span style={{ "fontSize": "12px", "fontWeight": "600", "padding": "4px 9px", "borderRadius": "20px", "background": "#E2EDE6", "color": "#1F4A36", "whiteSpace": "nowrap" }}>
                        {"Automatique"}
                      </span>
                    </div>
                    <p style={{ "margin": "12px 0 0", "fontSize": "13px", "color": "#5E5A52" }}>
                      {"Atelio transmet vos factures à la plateforme agréée que vous choisissez. Vous n’avez rien à ressaisir."}
                    </p>
                  </div>
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "20px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                    <h2 style={{ "margin": "0 0 10px", "fontSize": "17px", "fontWeight": "600" }}>
                      {"Factures inaltérables"}
                    </h2>
                    <div style={{ "display": "flex", "gap": "10px", "padding": "8px 0", "fontSize": "14px", "lineHeight": "1.45" }}>
                      <span style={{ "color": "#1E5B44", "fontWeight": "700" }} aria-hidden="true">
                        {"✓"}
                      </span>
                      <span>
                        {"Numérotation continue par année, sans trou ni doublon"}
                      </span>
                    </div>
                    <div style={{ "display": "flex", "gap": "10px", "padding": "8px 0", "fontSize": "14px", "lineHeight": "1.45" }}>
                      <span style={{ "color": "#1E5B44", "fontWeight": "700" }} aria-hidden="true">
                        {"✓"}
                      </span>
                      <span>
                        {"Une facture validée ne peut plus être modifiée ni supprimée"}
                      </span>
                    </div>
                    <div style={{ "display": "flex", "gap": "10px", "padding": "8px 0", "fontSize": "14px", "lineHeight": "1.45" }}>
                      <span style={{ "color": "#1E5B44", "fontWeight": "700" }} aria-hidden="true">
                        {"✓"}
                      </span>
                      <span>
                        {"Pour corriger : un avoir lié à la facture d’origine"}
                      </span>
                    </div>
                    <div style={{ "display": "flex", "gap": "10px", "padding": "8px 0", "fontSize": "14px", "lineHeight": "1.45" }}>
                      <span style={{ "color": "#1E5B44", "fontWeight": "700" }} aria-hidden="true">
                        {"✓"}
                      </span>
                      <span>
                        {"Journal des modifications et archivage 10 ans"}
                      </span>
                    </div>
                    <div style={{ "display": "flex", "gap": "10px", "padding": "8px 0", "fontSize": "14px", "lineHeight": "1.45" }}>
                      <span style={{ "color": "#1E5B44", "fontWeight": "700" }} aria-hidden="true">
                        {"✓"}
                      </span>
                      <span>
                        {"Mentions obligatoires vérifiées avant l’envoi"}
                      </span>
                    </div>
                    <div style={{ "marginTop": "10px", "fontSize": "13px", "background": "#FBF9F4", "borderRadius": "12px", "padding": "10px 12px" }}>
                      {"Dernier avoir : "}
                      <strong>
                        {"A-007"}
                      </strong>
                      {" sur F-401 · erreur de quantité · 28 nov."}
                    </div>
                  </div>
                </div>
                <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "20px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                  <div style={{ "display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "alignItems": "center", "gap": "12px" }}>
                    <div style={{ "flex": "1 1 320px" }}>
                      <h2 style={{ "margin": "0 0 4px", "fontSize": "18px", "fontWeight": "600" }}>
                        {"Export FEC"}
                      </h2>
                      <p style={{ "margin": "0", "fontSize": "14px", "color": "#3D3A35" }}>
                        {"Fichier des écritures comptables au format demandé par l’administration fiscale. Exercice 2026, du 1er janv. au 31 déc."}
                      </p>
                    </div>
                    <div style={{ "flex": "0 1 300px" }}>
                      {"{fecDone}" ? (
                        <>
                        <div style={{ "background": "#E2EDE6", "color": "#1F4A36", "borderRadius": "12px", "padding": "12px", "fontSize": "14px", "fontWeight": "600" }}>
                          {"✓ FEC 2026 généré (5 820 écritures) et envoyé au comptable"}
                        </div>
                        </>
                      ) : null}
                      {"{fecOpen}" ? (
                        <>
                        <button type="button" onClick={v.doFec} style={{ "width": "100%", "minHeight": "46px", "borderRadius": "12px", "border": "0", "background": "#C9A45C", "color": "#0F3B2C", "fontSize": "15px", "fontWeight": "700" }}>
                          {"Générer le FEC"}
                        </button>
                        </>
                      ) : null}
                    </div>
                  </div>
                </div>
                {" "}
              </div>
              {" "}
              </>
            ) : null}
            {" "}
            {v.is?.paie ? (
              <>
              {" "}
              <div className="sec">
                {" "}
                <div style={{ "display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "alignItems": "center", "gap": "12px", "marginBottom": "6px" }}>
                  <h1 style={{ "margin": "0", "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "34px" }}>
                    {"Variables de paie"}
                  </h1>
                  <span style={{ "fontSize": "14px", "color": "#3D3A35" }}>
                    {"Période : "}
                    <strong>
                      {"novembre 2026"}
                    </strong>
                  </span>
                </div>
                <p style={{ "margin": "0 0 18px", "fontSize": "15px", "color": "#3D3A35", "maxWidth": "760px", "lineHeight": "1.5" }}>
                  {"Atelio ne fait pas la paie : il prépare chaque mois les éléments que votre comptable ou votre logiciel de paie attend, à partir du pointage et des congés."}
                </p>
                <div style={{ "overflowX": "auto", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)", "marginBottom": "18px" }}>
                  <table style={{ "width": "100%", "minWidth": "820px", "borderCollapse": "collapse" }}>
                    <thead>
                      <tr>
                        <th>
                          {"Collaborateur"}
                        </th>
                        <th>
                          {"Heures pointées"}
                        </th>
                        <th>
                          {"Heures sup."}
                        </th>
                        <th>
                          {"Absences"}
                        </th>
                        <th>
                          {"Primes"}
                        </th>
                        <th>
                          {"Frais à rembourser"}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <strong style={{ "fontWeight": "600" }}>
                            {"Karim B."}
                          </strong>
                        </td>
                        <td>
                          {"158 h"}
                        </td>
                        <td>
                          {"6 h à 25 %"}
                        </td>
                        <td>
                          {"–"}
                        </td>
                        <td>
                          {"Prime de chantier 150 €"}
                        </td>
                        <td>
                          {"42,60 €"}
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong style={{ "fontWeight": "600" }}>
                            {"Léa M."}
                          </strong>
                        </td>
                        <td>
                          {"151,7 h"}
                        </td>
                        <td>
                          {"–"}
                        </td>
                        <td>
                          {"1 j congé payé"}
                        </td>
                        <td>
                          {"–"}
                        </td>
                        <td>
                          {"–"}
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong style={{ "fontWeight": "600" }}>
                            {"Samir T."}
                          </strong>
                        </td>
                        <td>
                          {"160 h"}
                        </td>
                        <td>
                          {"8 h à 25 %"}
                        </td>
                        <td>
                          {"–"}
                        </td>
                        <td>
                          {"–"}
                        </td>
                        <td>
                          {"18,90 €"}
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong style={{ "fontWeight": "600" }}>
                            {"Hugo P."}
                          </strong>
                        </td>
                        <td>
                          {"91 h atelier"}
                        </td>
                        <td>
                          {"–"}
                        </td>
                        <td>
                          {"CFA 8 j"}
                        </td>
                        <td>
                          {"–"}
                        </td>
                        <td>
                          {"–"}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "20px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                  <div style={{ "display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "alignItems": "center", "gap": "12px" }}>
                    <p style={{ "margin": "0", "flex": "1 1 320px", "fontSize": "14px", "color": "#3D3A35" }}>
                      {"Fichier compatible avec les principaux logiciels de paie (CSV ou Excel). Vous vérifiez, puis vous l’envoyez en un clic."}
                    </p>
                    <div style={{ "flex": "0 1 300px" }}>
                      {"{paieDone}" ? (
                        <>
                        <div style={{ "background": "#E2EDE6", "color": "#1F4A36", "borderRadius": "12px", "padding": "12px", "fontSize": "14px", "fontWeight": "600" }}>
                          {"✓ Variables de novembre envoyées au cabinet comptable"}
                        </div>
                        </>
                      ) : null}
                      {"{paieOpen}" ? (
                        <>
                        <button type="button" onClick={v.doPaie} style={{ "width": "100%", "minHeight": "46px", "borderRadius": "12px", "border": "0", "background": "#C9A45C", "color": "#0F3B2C", "fontSize": "15px", "fontWeight": "700" }}>
                          {"Valider et envoyer au comptable"}
                        </button>
                        </>
                      ) : null}
                    </div>
                  </div>
                </div>
                {" "}
              </div>
              {" "}
              </>
            ) : null}
            {" "}
            {v.is?.rh ? (
              <>
              {" "}
              <div className="sec">
                {" "}
                <h1 style={{ "margin": "0 0 6px", "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "34px" }}>
                  {"Notes de frais, entretiens et documents"}
                </h1>
                <p style={{ "margin": "0 0 18px", "fontSize": "15px", "color": "#3D3A35", "maxWidth": "760px", "lineHeight": "1.5" }}>
                  {"Les collaborateurs photographient leurs justificatifs depuis l’appli. Vous validez, et le remboursement part avec les variables de paie."}
                </p>
                <h2 style={{ "margin": "0 0 10px", "fontSize": "17px", "fontWeight": "600" }}>
                  {"Notes de frais à valider"}
                </h2>
                <div style={{ "overflowX": "auto", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)", "marginBottom": "18px" }}>
                  <table style={{ "width": "100%", "minWidth": "760px", "borderCollapse": "collapse" }}>
                    <thead>
                      <tr>
                        <th>
                          {"Date"}
                        </th>
                        <th>
                          {"Collaborateur"}
                        </th>
                        <th>
                          {"Motif"}
                        </th>
                        <th>
                          {"Montant"}
                        </th>
                        <th>
                          {"Justificatif"}
                        </th>
                        <th></th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          {"4 déc."}
                        </td>
                        <td>
                          {"Karim B."}
                        </td>
                        <td>
                          {"Gaz de soudure (dépannage magasin)"}
                        </td>
                        <td>
                          <strong>
                            {"42,60 €"}
                          </strong>
                        </td>
                        <td>
                          <span style={{ "fontSize": "12px", "fontWeight": "600", "padding": "4px 9px", "borderRadius": "20px", "background": "#E2EDE6", "color": "#1F4A36", "whiteSpace": "nowrap" }}>
                            {"Photo jointe"}
                          </span>
                        </td>
                        <td>
                          <button type="button" onClick={v.okFrais} style={{ "minHeight": "40px", "padding": "0 14px", "borderRadius": "12px", "border": "1.5px solid #1E5B44", "background": "#FFFFFF", "color": "#1E5B44", "fontSize": "13px", "fontWeight": "600", "whiteSpace": "nowrap" }}>
                            {v.fraisTxt}
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          {"2 déc."}
                        </td>
                        <td>
                          {"Samir T."}
                        </td>
                        <td>
                          {"Péage, livraison culasse"}
                        </td>
                        <td>
                          <strong>
                            {"18,90 €"}
                          </strong>
                        </td>
                        <td>
                          <span style={{ "fontSize": "12px", "fontWeight": "600", "padding": "4px 9px", "borderRadius": "20px", "background": "#E2EDE6", "color": "#1F4A36", "whiteSpace": "nowrap" }}>
                            {"Photo jointe"}
                          </span>
                        </td>
                        <td>
                          <span style={{ "fontSize": "12px", "fontWeight": "600", "padding": "4px 9px", "borderRadius": "20px", "background": "#E2EDE6", "color": "#1F4A36", "whiteSpace": "nowrap" }}>
                            {"Validé"}
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(340px, 1fr))", "gap": "16px" }}>
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "20px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                    <h2 style={{ "margin": "0 0 10px", "fontSize": "17px", "fontWeight": "600" }}>
                      {"Entretiens annuels et professionnels"}
                    </h2>
                    <div style={{ "display": "flex", "justifyContent": "space-between", "gap": "12px", "padding": "10px 0", "borderTop": "1px solid #F3EFE8", "fontSize": "14px" }}>
                      <span>
                        <strong style={{ "fontWeight": "600" }}>
                          {"Karim B."}
                        </strong>
                        <span style={{ "display": "block", "fontSize": "12px", "color": "#5E5A52" }}>
                          {"Entretien annuel · trame et compte rendu signés"}
                        </span>
                      </span>
                      <span style={{ "fontSize": "12px", "fontWeight": "600", "padding": "4px 9px", "borderRadius": "20px", "background": "#E2EDE6", "color": "#1F4A36", "whiteSpace": "nowrap" }}>
                        {"Fait le 10 nov."}
                      </span>
                    </div>
                    <div style={{ "display": "flex", "justifyContent": "space-between", "gap": "12px", "padding": "10px 0", "borderTop": "1px solid #F3EFE8", "fontSize": "14px" }}>
                      <span>
                        <strong style={{ "fontWeight": "600" }}>
                          {"Léa M."}
                        </strong>
                        <span style={{ "display": "block", "fontSize": "12px", "color": "#5E5A52" }}>
                          {"Entretien professionnel (tous les 2 ans)"}
                        </span>
                      </span>
                      <span style={{ "fontSize": "12px", "fontWeight": "600", "padding": "4px 9px", "borderRadius": "20px", "background": "#F1EBDB", "color": "#143F2F", "whiteSpace": "nowrap" }}>
                        {"À planifier"}
                      </span>
                    </div>
                    <div style={{ "display": "flex", "justifyContent": "space-between", "gap": "12px", "padding": "10px 0", "borderTop": "1px solid #F3EFE8", "fontSize": "14px" }}>
                      <span>
                        <strong style={{ "fontWeight": "600" }}>
                          {"Samir T."}
                        </strong>
                        <span style={{ "display": "block", "fontSize": "12px", "color": "#5E5A52" }}>
                          {"Entretien annuel"}
                        </span>
                      </span>
                      <span style={{ "fontSize": "12px", "fontWeight": "600", "padding": "4px 9px", "borderRadius": "20px", "background": "#E6EDF2", "color": "#23465C", "whiteSpace": "nowrap" }}>
                        {"15 janv."}
                      </span>
                    </div>
                    <div style={{ "display": "flex", "justifyContent": "space-between", "gap": "12px", "padding": "10px 0", "borderTop": "1px solid #F3EFE8", "fontSize": "14px" }}>
                      <span>
                        <strong style={{ "fontWeight": "600" }}>
                          {"Hugo P."}
                        </strong>
                        <span style={{ "display": "block", "fontSize": "12px", "color": "#5E5A52" }}>
                          {"Point mi-parcours alternance"}
                        </span>
                      </span>
                      <span style={{ "fontSize": "12px", "fontWeight": "600", "padding": "4px 9px", "borderRadius": "20px", "background": "#F6E3E3", "color": "#9B2C2C", "whiteSpace": "nowrap" }}>
                        {"En retard"}
                      </span>
                    </div>
                  </div>
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "20px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                    <h2 style={{ "margin": "0 0 10px", "fontSize": "17px", "fontWeight": "600" }}>
                      {"Documents des salariés"}
                    </h2>
                    <div style={{ "display": "flex", "justifyContent": "space-between", "gap": "12px", "padding": "10px 0", "borderTop": "1px solid #F3EFE8", "fontSize": "14px" }}>
                      <span>
                        {"Contrats de travail et avenants"}
                      </span>
                      <span style={{ "color": "#5E5A52", "fontSize": "13px" }}>
                        {"5 salariés"}
                      </span>
                    </div>
                    <div style={{ "display": "flex", "justifyContent": "space-between", "gap": "12px", "padding": "10px 0", "borderTop": "1px solid #F3EFE8", "fontSize": "14px" }}>
                      <span>
                        {"Bulletins de paie (déposés par le comptable)"}
                      </span>
                      <span style={{ "color": "#5E5A52", "fontSize": "13px" }}>
                        {"chaque mois"}
                      </span>
                    </div>
                    <div style={{ "display": "flex", "justifyContent": "space-between", "gap": "12px", "padding": "10px 0", "borderTop": "1px solid #F3EFE8", "fontSize": "14px" }}>
                      <span>
                        {"Visites médicales"}
                      </span>
                      <span style={{ "color": "#5E5A52", "fontSize": "13px" }}>
                        {"prochaine : Léa M., févr."}
                      </span>
                    </div>
                    <div style={{ "display": "flex", "justifyContent": "space-between", "gap": "12px", "padding": "10px 0", "borderTop": "1px solid #F3EFE8", "fontSize": "14px" }}>
                      <span>
                        {"Attestations et habilitations"}
                      </span>
                      <span style={{ "color": "#5E5A52", "fontSize": "13px" }}>
                        {"voir Habilitations"}
                      </span>
                    </div>
                    <div style={{ "display": "flex", "justifyContent": "space-between", "gap": "12px", "padding": "10px 0", "borderTop": "1px solid #F3EFE8", "fontSize": "14px" }}>
                      <span>
                        {"Chaque salarié voit ses propres documents"}
                      </span>
                      <span style={{ "color": "#5E5A52", "fontSize": "13px" }}>
                        {"dans l’appli"}
                      </span>
                    </div>
                  </div>
                </div>
                {" "}
              </div>
              {" "}
              </>
            ) : null}
            {" "}
            {v.is?.duerp ? (
              <>
              {" "}
              <div className="sec">
                {" "}
                <div style={{ "display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "alignItems": "center", "gap": "12px", "marginBottom": "6px" }}>
                  <h1 style={{ "margin": "0", "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "34px" }}>
                    {"Document unique (DUERP)"}
                  </h1>
                  <span style={{ "fontSize": "14px", "color": "#3D3A35" }}>
                    {"Dernière mise à jour : "}
                    <strong>
                      {"sept. 2026"}
                    </strong>
                    {" · prochaine avant sept. 2027"}
                  </span>
                </div>
                <p style={{ "margin": "0 0 18px", "fontSize": "15px", "color": "#3D3A35", "maxWidth": "760px", "lineHeight": "1.5" }}>
                  {"Obligatoire dès le premier salarié. Atelio propose les risques habituels d’un atelier de carrosserie et mécanique ; vous ajustez, puis vous le mettez à jour au moins une fois par an."}
                </p>
                <div style={{ "overflowX": "auto", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)", "marginBottom": "18px" }}>
                  <table style={{ "width": "100%", "minWidth": "860px", "borderCollapse": "collapse" }}>
                    <thead>
                      <tr>
                        <th>
                          {"Unité de travail"}
                        </th>
                        <th>
                          {"Risque"}
                        </th>
                        <th>
                          {"Gravité"}
                        </th>
                        <th>
                          {"Mesures en place"}
                        </th>
                        <th>
                          {"Action prévue"}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          {"Cabine de peinture"}
                        </td>
                        <td>
                          {"Inhalation de solvants"}
                        </td>
                        <td>
                          <span style={{ "fontSize": "12px", "fontWeight": "600", "padding": "4px 9px", "borderRadius": "20px", "background": "#F6E3E3", "color": "#9B2C2C", "whiteSpace": "nowrap" }}>
                            {"Élevée"}
                          </span>
                        </td>
                        <td>
                          {"Masques à cartouche, extraction"}
                        </td>
                        <td>
                          {"Changer filtres (en retard)"}
                        </td>
                      </tr>
                      <tr>
                        <td>
                          {"Ponts élévateurs"}
                        </td>
                        <td>
                          {"Chute de véhicule"}
                        </td>
                        <td>
                          <span style={{ "fontSize": "12px", "fontWeight": "600", "padding": "4px 9px", "borderRadius": "20px", "background": "#F6E3E3", "color": "#9B2C2C", "whiteSpace": "nowrap" }}>
                            {"Élevée"}
                          </span>
                        </td>
                        <td>
                          {"VGP semestrielle, formation"}
                        </td>
                        <td>
                          {"VGP le 12 déc."}
                        </td>
                      </tr>
                      <tr>
                        <td>
                          {"Soudure et meulage"}
                        </td>
                        <td>
                          {"Brûlures, projections, fumées"}
                        </td>
                        <td>
                          <span style={{ "fontSize": "12px", "fontWeight": "600", "padding": "4px 9px", "borderRadius": "20px", "background": "#F1EBDB", "color": "#143F2F", "whiteSpace": "nowrap" }}>
                            {"Moyenne"}
                          </span>
                        </td>
                        <td>
                          {"EPI, aspiration mobile"}
                        </td>
                        <td>
                          {"–"}
                        </td>
                      </tr>
                      <tr>
                        <td>
                          {"Atelier mécanique"}
                        </td>
                        <td>
                          {"Manutention, troubles musculo-squelettiques"}
                        </td>
                        <td>
                          <span style={{ "fontSize": "12px", "fontWeight": "600", "padding": "4px 9px", "borderRadius": "20px", "background": "#F1EBDB", "color": "#143F2F", "whiteSpace": "nowrap" }}>
                            {"Moyenne"}
                          </span>
                        </td>
                        <td>
                          {"Grue d’atelier, chariots"}
                        </td>
                        <td>
                          {"Formation gestes et postures"}
                        </td>
                      </tr>
                      <tr>
                        <td>
                          {"Stockage produits"}
                        </td>
                        <td>
                          {"Incendie, produits chimiques"}
                        </td>
                        <td>
                          <span style={{ "fontSize": "12px", "fontWeight": "600", "padding": "4px 9px", "borderRadius": "20px", "background": "#F1EBDB", "color": "#143F2F", "whiteSpace": "nowrap" }}>
                            {"Moyenne"}
                          </span>
                        </td>
                        <td>
                          {"Armoire ventilée, extincteurs"}
                        </td>
                        <td>
                          {"3 fiches de sécurité à ajouter"}
                        </td>
                      </tr>
                      <tr>
                        <td>
                          {"Accueil client"}
                        </td>
                        <td>
                          {"Circulation dans l’atelier"}
                        </td>
                        <td>
                          <span style={{ "fontSize": "12px", "fontWeight": "600", "padding": "4px 9px", "borderRadius": "20px", "background": "#E2EDE6", "color": "#1F4A36", "whiteSpace": "nowrap" }}>
                            {"Faible"}
                          </span>
                        </td>
                        <td>
                          {"Marquage au sol"}
                        </td>
                        <td>
                          {"–"}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div style={{ "display": "flex", "flexWrap": "wrap", "gap": "10px" }}>
                  <button type="button" style={{ "minHeight": "44px", "padding": "0 18px", "borderRadius": "12px", "border": "0", "background": "#0F3B2C", "color": "#F5F0E4", "fontSize": "14px", "fontWeight": "600" }}>
                    {"Mettre à jour le document"}
                  </button>
                  <button type="button" style={{ "padding": "0 14px", "borderRadius": "12px", "border": "1.5px solid #1E5B44", "background": "#FFFFFF", "color": "#1E5B44", "fontSize": "13px", "fontWeight": "600", "whiteSpace": "nowrap", "minHeight": "44px" }}>
                    {"Télécharger en PDF"}
                  </button>
                </div>
                {" "}
              </div>
              {" "}
              </>
            ) : null}
            {" "}
            {v.is?.rgpd ? (
              <>
              {" "}
              <div className="sec">
                {" "}
                <h1 style={{ "margin": "0 0 6px", "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "34px" }}>
                  {"RGPD et données clients"}
                </h1>
                <p style={{ "margin": "0 0 18px", "fontSize": "15px", "color": "#3D3A35", "maxWidth": "760px", "lineHeight": "1.5" }}>
                  {"Les données de vos clients sont protégées et vous gardez la main : consentements enregistrés, durée de conservation, export et suppression sur demande."}
                </p>
                <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(260px, 1fr))", "gap": "14px", "marginBottom": "18px" }}>
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)", "padding": "16px 18px" }}>
                    <div style={{ "fontSize": "13px", "color": "#5E5A52" }}>
                      {"Clients avec consentement"}
                    </div>
                    <div style={{ "fontFamily": "Archivo", "fontWeight": "800", "fontSize": "26px", "margin": "2px 0" }}>
                      {"142 / 148"}
                    </div>
                    <div style={{ "fontSize": "12px", "color": "#1F4A36" }}>
                      {"pour les SMS et e-mails"}
                    </div>
                  </div>
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)", "padding": "16px 18px" }}>
                    <div style={{ "fontSize": "13px", "color": "#5E5A52" }}>
                      {"Demandes en cours"}
                    </div>
                    <div style={{ "fontFamily": "Archivo", "fontWeight": "800", "fontSize": "26px", "margin": "2px 0" }}>
                      {"1"}
                    </div>
                    <div style={{ "fontSize": "12px", "color": "#9B2C2C" }}>
                      {"à traiter sous 30 jours"}
                    </div>
                  </div>
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)", "padding": "16px 18px" }}>
                    <div style={{ "fontSize": "13px", "color": "#5E5A52" }}>
                      {"Hébergement"}
                    </div>
                    <div style={{ "fontFamily": "Archivo", "fontWeight": "800", "fontSize": "26px", "margin": "2px 0" }}>
                      {"France"}
                    </div>
                    <div style={{ "fontSize": "12px", "color": "#5E5A52" }}>
                      {"données chiffrées"}
                    </div>
                  </div>
                </div>
                <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(340px, 1fr))", "gap": "16px" }}>
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "20px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                    <h2 style={{ "margin": "0 0 10px", "fontSize": "17px", "fontWeight": "600" }}>
                      {"Demande à traiter"}
                    </h2>
                    <p style={{ "margin": "0 0 6px", "fontSize": "14px" }}>
                      <strong style={{ "fontWeight": "600" }}>
                        {"Ancien client · Fiat Panda 30"}
                      </strong>
                    </p>
                    <p style={{ "margin": "0 0 12px", "fontSize": "14px", "color": "#3D3A35" }}>
                      {"Demande la suppression de ses données (reçue le 3 déc., échéance 2 janv.). Les factures doivent être gardées 10 ans : elles sont conservées, le reste est effacé."}
                    </p>
                    {"{rgpdDone}" ? (
                      <>
                      <div style={{ "background": "#E2EDE6", "color": "#1F4A36", "borderRadius": "12px", "padding": "12px", "fontSize": "14px", "fontWeight": "600" }}>
                        {"✓ Données anonymisées, factures conservées. Confirmation envoyée au client."}
                      </div>
                      </>
                    ) : null}
                    {"{rgpdOpen}" ? (
                      <>
                      <div style={{ "display": "flex", "flexWrap": "wrap", "gap": "8px" }}>
                        <button type="button" style={{ "padding": "0 14px", "borderRadius": "12px", "border": "1.5px solid #1E5B44", "background": "#FFFFFF", "color": "#1E5B44", "fontSize": "13px", "fontWeight": "600", "whiteSpace": "nowrap", "minHeight": "44px" }}>
                          {"Exporter ses données"}
                        </button>
                        <button type="button" onClick={v.doRgpd} style={{ "minHeight": "44px", "padding": "0 18px", "borderRadius": "12px", "border": "0", "background": "#0F3B2C", "color": "#F5F0E4", "fontSize": "14px", "fontWeight": "600" }}>
                          {"Anonymiser"}
                        </button>
                      </div>
                      </>
                    ) : null}
                  </div>
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "20px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                    <h2 style={{ "margin": "0 0 10px", "fontSize": "17px", "fontWeight": "600" }}>
                      {"Règles appliquées"}
                    </h2>
                    <div style={{ "display": "flex", "justifyContent": "space-between", "gap": "12px", "padding": "10px 0", "borderTop": "1px solid #F3EFE8", "fontSize": "14px" }}>
                      <span>
                        {"Consentement marketing"}
                      </span>
                      <strong style={{ "fontWeight": "600", "textAlign": "right" }}>
                        {"Case non cochée par défaut"}
                      </strong>
                    </div>
                    <div style={{ "display": "flex", "justifyContent": "space-between", "gap": "12px", "padding": "10px 0", "borderTop": "1px solid #F3EFE8", "fontSize": "14px" }}>
                      <span>
                        {"Clients inactifs"}
                      </span>
                      <strong style={{ "fontWeight": "600", "textAlign": "right" }}>
                        {"Anonymisés après 3 ans"}
                      </strong>
                    </div>
                    <div style={{ "display": "flex", "justifyContent": "space-between", "gap": "12px", "padding": "10px 0", "borderTop": "1px solid #F3EFE8", "fontSize": "14px" }}>
                      <span>
                        {"Factures et devis signés"}
                      </span>
                      <strong style={{ "fontWeight": "600", "textAlign": "right" }}>
                        {"Conservés 10 ans"}
                      </strong>
                    </div>
                    <div style={{ "display": "flex", "justifyContent": "space-between", "gap": "12px", "padding": "10px 0", "borderTop": "1px solid #F3EFE8", "fontSize": "14px" }}>
                      <span>
                        {"Photos des voitures"}
                      </span>
                      <strong style={{ "fontWeight": "600", "textAlign": "right" }}>
                        {"Plaques floutables"}
                      </strong>
                    </div>
                    <div style={{ "display": "flex", "justifyContent": "space-between", "gap": "12px", "padding": "10px 0", "borderTop": "1px solid #F3EFE8", "fontSize": "14px" }}>
                      <span>
                        {"Registre des traitements"}
                      </span>
                      <strong style={{ "fontWeight": "600", "textAlign": "right" }}>
                        {"Généré par Atelio"}
                      </strong>
                    </div>
                    <div style={{ "display": "flex", "justifyContent": "space-between", "gap": "12px", "padding": "10px 0", "borderTop": "1px solid #F3EFE8", "fontSize": "14px" }}>
                      <span>
                        {"Accès des collaborateurs"}
                      </span>
                      <strong style={{ "fontWeight": "600", "textAlign": "right" }}>
                        {"Sans coordonnées clients"}
                      </strong>
                    </div>
                  </div>
                </div>
                {" "}
              </div>
              {" "}
              </>
            ) : null}
            {" "}
            {v.is?.sites ? (
              <>
              {" "}
              <div className="sec">
                {" "}
                <div style={{ "display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "alignItems": "center", "gap": "12px", "marginBottom": "6px" }}>
                  <h1 style={{ "margin": "0", "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "34px" }}>
                    {"Mes ateliers"}
                  </h1>
                  <button type="button" style={{ "minHeight": "44px", "padding": "0 18px", "borderRadius": "12px", "border": "0", "background": "#0F3B2C", "color": "#F5F0E4", "fontSize": "14px", "fontWeight": "600" }}>
                    {"+ Ajouter un atelier"}
                  </button>
                </div>
                <p style={{ "margin": "0 0 18px", "fontSize": "15px", "color": "#3D3A35", "maxWidth": "760px", "lineHeight": "1.5" }}>
                  {"Gérez plusieurs ateliers sous un même compte : chaque atelier a son planning, son équipe et son stock, et la direction voit tout dans un tableau de bord commun."}
                </p>
                <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(300px, 1fr))", "gap": "16px", "marginBottom": "18px" }}>
                  {list(v.sites).map((w: any, __i: number) => (
                    <Fragment key={__i}>
                    <button type="button" onClick={w?.go} aria-pressed={w?.on} style={sx(`text-align: left; padding: 20px; border-radius: 18px; border: ${w?.bd ?? ""}; background: #FFFFFF; color: #18241E; display: flex; flex-direction: column; gap: 6px`)}>
                      <span style={{ "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "11px", "letterSpacing": ".12em", "textTransform": "uppercase", "color": "#1E5B44" }}>
                        {w?.k}
                      </span>
                      <strong style={{ "fontSize": "18px", "fontWeight": "600" }}>
                        {w?.n}
                      </strong>
                      <span style={{ "fontSize": "13px", "color": "#5E5A52" }}>
                        {w?.a}
                      </span>
                      <span style={{ "fontSize": "14px", "marginTop": "6px" }}>
                        {w?.s}
                      </span>
                    </button>
                    </Fragment>
                  ))}
                </div>
                <div style={{ "overflowX": "auto", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)", "marginBottom": "18px" }}>
                  <table style={{ "width": "100%", "minWidth": "720px", "borderCollapse": "collapse" }}>
                    <thead>
                      <tr>
                        <th></th>
                        <th>
                          {"Atelier Rétro Mécanique · Paris 12e"}
                        </th>
                        <th>
                          {"Atelier Rétro Sellerie · Vincennes"}
                        </th>
                        <th>
                          {"Total"}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          {"Voitures en cours"}
                        </td>
                        <td>
                          {"7"}
                        </td>
                        <td>
                          {"3"}
                        </td>
                        <td>
                          <strong>
                            {"10"}
                          </strong>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          {"CA du mois"}
                        </td>
                        <td>
                          {"38 420 €"}
                        </td>
                        <td>
                          {"9 150 €"}
                        </td>
                        <td>
                          <strong>
                            {"47 570 €"}
                          </strong>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          {"Collaborateurs"}
                        </td>
                        <td>
                          {"5"}
                        </td>
                        <td>
                          {"2"}
                        </td>
                        <td>
                          <strong>
                            {"7"}
                          </strong>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          {"Occupation"}
                        </td>
                        <td>
                          {"82 %"}
                        </td>
                        <td>
                          {"64 %"}
                        </td>
                        <td>
                          <strong>
                            {"77 %"}
                          </strong>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ "margin": "0", "fontSize": "13px", "color": "#5E5A52" }}>
                  {"Stock et clients partagés ou séparés, au choix. Un collaborateur peut travailler dans les deux ateliers avec le même code."}
                </p>
                {" "}
              </div>
              {" "}
              </>
            ) : null}
            {" "}
            {v.is?.import ? (
              <>
              {" "}
              <div className="sec">
                {" "}
                <h1 style={{ "margin": "0 0 6px", "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "34px" }}>
                  {"Import de vos données"}
                </h1>
                <p style={{ "margin": "0 0 18px", "fontSize": "15px", "color": "#3D3A35", "maxWidth": "760px", "lineHeight": "1.5" }}>
                  {"Vous venez d’un autre logiciel ou d’un tableur ? Atelio reprend vos clients, véhicules, historique et articles. Votre ancien logiciel peut rester en lecture le temps de la transition."}
                </p>
                <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "20px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)", "marginBottom": "18px" }}>
                  <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(200px, 1fr))", "gap": "10px" }}>
                    {list(v.impSteps).map((i: any, __i: number) => (
                      <Fragment key={__i}>
                      <div style={sx(`padding: 14px; border-radius: 16px; background: ${i?.bg ?? ""}; border: 1px solid #ECE7DE`)}>
                        <div style={{ "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "11px", "letterSpacing": ".12em", "textTransform": "uppercase", "color": "#1E5B44" }}>
                          {"Étape "}{i?.n}
                        </div>
                        <strong style={{ "display": "block", "margin": "4px 0", "fontSize": "15px", "fontWeight": "600" }}>
                          {i?.t}
                        </strong>
                        <span style={{ "fontSize": "13px", "color": "#5E5A52" }}>
                          {i?.s}
                        </span>
                      </div>
                      </Fragment>
                    ))}
                  </div>
                  <div style={{ "marginTop": "14px", "display": "flex", "flexWrap": "wrap", "alignItems": "center", "gap": "12px" }}>
                    {v.impMore ? (
                      <>
                      <button type="button" onClick={v.impNext} style={{ "minHeight": "44px", "padding": "0 18px", "borderRadius": "12px", "border": "0", "background": "#0F3B2C", "color": "#F5F0E4", "fontSize": "14px", "fontWeight": "600" }}>
                        {v.impBtn}
                      </button>
                      </>
                    ) : null}
                    {v.impEnd ? (
                      <>
                      <div style={{ "background": "#E2EDE6", "color": "#1F4A36", "borderRadius": "12px", "padding": "12px", "fontSize": "14px", "fontWeight": "600" }}>
                        {"✓ Import terminé : 148 clients, 171 véhicules, 2 360 factures d’historique, 412 articles."}
                      </div>
                      </>
                    ) : null}
                  </div>
                </div>
                <div style={{ "overflowX": "auto", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)", "marginBottom": "18px" }}>
                  <table style={{ "width": "100%", "minWidth": "720px", "borderCollapse": "collapse" }}>
                    <thead>
                      <tr>
                        <th>
                          {"Donnée"}
                        </th>
                        <th>
                          {"Formats acceptés"}
                        </th>
                        <th>
                          {"Repris"}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          {"Clients et véhicules"}
                        </td>
                        <td>
                          {"Excel, CSV, export de votre ancien logiciel"}
                        </td>
                        <td>
                          {"Coordonnées, plaques, VIN, kilométrage"}
                        </td>
                      </tr>
                      <tr>
                        <td>
                          {"Historique des travaux"}
                        </td>
                        <td>
                          {"Export de l’ancien logiciel, PDF de factures"}
                        </td>
                        <td>
                          {"Consultable dans la fiche véhicule"}
                        </td>
                      </tr>
                      <tr>
                        <td>
                          {"Articles et stock"}
                        </td>
                        <td>
                          {"Excel, CSV"}
                        </td>
                        <td>
                          {"Références, prix, quantités, seuils"}
                        </td>
                      </tr>
                      <tr>
                        <td>
                          {"Fournisseurs et tarifs"}
                        </td>
                        <td>
                          {"Excel, CSV, connexion catalogue"}
                        </td>
                        <td>
                          {"Voir Fournisseurs"}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ "margin": "0", "fontSize": "13px", "color": "#5E5A52" }}>
                  {"Accompagnement inclus : un conseiller vérifie l’import avec vous avant de basculer."}
                </p>
                {" "}
              </div>
              {" "}
              </>
            ) : null}
            {" "}
            {v.is?.help ? (
              <>
              {" "}
              <div className="sec">
                {" "}
                <h1 style={{ "margin": "0 0 6px", "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "34px" }}>
                  {"Aide et support"}
                </h1>
                <p style={{ "margin": "0 0 18px", "fontSize": "15px", "color": "#3D3A35", "maxWidth": "760px", "lineHeight": "1.5" }}>
                  {"Des tutoriels courts pour chaque rubrique, et une vraie personne quand vous êtes bloqué."}
                </p>
                <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "20px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)", "marginBottom": "18px" }}>
                  <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                    {"Votre question"}
                    <input type="text" defaultValue="Comment faire un avoir sur une facture ?" style={{ "minHeight": "46px", "border": "1px solid #CFC8BB", "borderRadius": "12px", "padding": "0 12px", "fontSize": "15px", "boxSizing": "border-box" }} />
                  </label>
                  <div style={{ "marginTop": "10px", "background": "#FBF9F4", "borderRadius": "12px", "padding": "12px", "fontSize": "14px", "lineHeight": "1.5" }}>
                    {"Ouvrez la facture dans "}
                    <strong>
                      {"Devis et factures"}
                    </strong>
                    {", puis « Créer un avoir ». Choisissez les lignes à corriger : l’avoir est numéroté et lié automatiquement. "}
                    <a href="#">
                      {"Voir le tutoriel (1 min 40)"}
                    </a>
                  </div>
                </div>
                <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(220px, 1fr))", "gap": "12px", "marginBottom": "18px" }}>
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)", "padding": "14px" }}>
                    <div style={{ "aspectRatio": "16 / 9", "borderRadius": "12px", "background": "linear-gradient(135deg,#EEF4F0,#DCE8E1)", "display": "flex", "alignItems": "center", "justifyContent": "center", "marginBottom": "10px" }}>
                      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#1E5B44" strokeWidth="2" aria-hidden="true">
                        <circle cx="12" cy="12" r="10"></circle>
                        <path d="M10 8l6 4-6 4z" fill="#1E5B44"></path>
                      </svg>
                    </div>
                    <strong style={{ "fontSize": "14px", "fontWeight": "600" }}>
                      {"Créer et envoyer un devis"}
                    </strong>
                    <div style={{ "fontSize": "12px", "color": "#5E5A52" }}>
                      {"2 min"}
                    </div>
                  </div>
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)", "padding": "14px" }}>
                    <div style={{ "aspectRatio": "16 / 9", "borderRadius": "12px", "background": "linear-gradient(135deg,#EEF4F0,#DCE8E1)", "display": "flex", "alignItems": "center", "justifyContent": "center", "marginBottom": "10px" }}>
                      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#1E5B44" strokeWidth="2" aria-hidden="true">
                        <circle cx="12" cy="12" r="10"></circle>
                        <path d="M10 8l6 4-6 4z" fill="#1E5B44"></path>
                      </svg>
                    </div>
                    <strong style={{ "fontSize": "14px", "fontWeight": "600" }}>
                      {"Relier un fournisseur"}
                    </strong>
                    <div style={{ "fontSize": "12px", "color": "#5E5A52" }}>
                      {"3 min"}
                    </div>
                  </div>
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)", "padding": "14px" }}>
                    <div style={{ "aspectRatio": "16 / 9", "borderRadius": "12px", "background": "linear-gradient(135deg,#EEF4F0,#DCE8E1)", "display": "flex", "alignItems": "center", "justifyContent": "center", "marginBottom": "10px" }}>
                      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#1E5B44" strokeWidth="2" aria-hidden="true">
                        <circle cx="12" cy="12" r="10"></circle>
                        <path d="M10 8l6 4-6 4z" fill="#1E5B44"></path>
                      </svg>
                    </div>
                    <strong style={{ "fontSize": "14px", "fontWeight": "600" }}>
                      {"Faire signer la réception"}
                    </strong>
                    <div style={{ "fontSize": "12px", "color": "#5E5A52" }}>
                      {"1 min 30"}
                    </div>
                  </div>
                  <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)", "padding": "14px" }}>
                    <div style={{ "aspectRatio": "16 / 9", "borderRadius": "12px", "background": "linear-gradient(135deg,#EEF4F0,#DCE8E1)", "display": "flex", "alignItems": "center", "justifyContent": "center", "marginBottom": "10px" }}>
                      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#1E5B44" strokeWidth="2" aria-hidden="true">
                        <circle cx="12" cy="12" r="10"></circle>
                        <path d="M10 8l6 4-6 4z" fill="#1E5B44"></path>
                      </svg>
                    </div>
                    <strong style={{ "fontSize": "14px", "fontWeight": "600" }}>
                      {"Générer le FEC"}
                    </strong>
                    <div style={{ "fontSize": "12px", "color": "#5E5A52" }}>
                      {"1 min"}
                    </div>
                  </div>
                </div>
                <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "20px", "boxShadow": "0 14px 34px -20px rgba(24,36,30,.14)" }}>
                  <div style={{ "display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "alignItems": "center", "gap": "12px" }}>
                    <div>
                      <h2 style={{ "margin": "0 0 4px", "fontSize": "17px", "fontWeight": "600" }}>
                        {"Parler à quelqu’un"}
                      </h2>
                      <span style={{ "fontSize": "14px", "color": "#3D3A35" }}>
                        {"Chat et téléphone du lundi au samedi, 8 h à 19 h · réponse moyenne : 4 min"}
                      </span>
                    </div>
                    <div style={{ "display": "flex", "flexWrap": "wrap", "gap": "8px" }}>
                      <button type="button" style={{ "minHeight": "44px", "padding": "0 18px", "borderRadius": "12px", "border": "0", "background": "#0F3B2C", "color": "#F5F0E4", "fontSize": "14px", "fontWeight": "600" }}>
                        {"Ouvrir le chat"}
                      </button>
                      <button type="button" style={{ "padding": "0 14px", "borderRadius": "12px", "border": "1.5px solid #1E5B44", "background": "#FFFFFF", "color": "#1E5B44", "fontSize": "13px", "fontWeight": "600", "whiteSpace": "nowrap", "minHeight": "44px" }}>
                        {"Être rappelé"}
                      </button>
                    </div>
                  </div>
                </div>
                {" "}
              </div>
              {" "}
              </>
            ) : null}
            {" "}
          </main>
          {" "}
        </div>
        {" "}
        {v.avis ? (
          <>
          {" "}
          <div role="dialog" aria-label="Donner mon avis" style={{ "position": "fixed", "right": "24px", "bottom": "24px", "width": "360px", "maxWidth": "calc(100% - 48px)", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "20px", "boxShadow": "0 24px 60px rgba(15,59,44,.25)", "padding": "20px", "zIndex": "40", "animation": "secIn .3s ease both" }}>
            {" "}
            <div style={{ "display": "flex", "justifyContent": "space-between", "alignItems": "center" }}>
              <strong style={{ "fontSize": "16px" }}>
                {"Votre avis compte"}
              </strong>
              <button type="button" onClick={v.closeAvis} aria-label="Fermer" style={{ "width": "40px", "height": "40px", "border": "0", "background": "none", "fontSize": "18px" }}>
                {"✕"}
              </button>
            </div>
            {" "}
            <p style={{ "margin": "4px 0 12px", "fontSize": "13px", "color": "#3D3A35" }}>
              {"2 questions pour l’équipe Atelio. Vos retours décident des prochaines mises à jour."}
            </p>
            {" "}
            <div style={{ "fontSize": "14px", "fontWeight": "600", "marginBottom": "8px" }}>
              {"Recommanderiez-vous Atelio à un autre garage ?"}
            </div>
            {" "}
            <div style={{ "display": "grid", "gridTemplateColumns": "repeat(11, minmax(0, 1fr))", "gap": "4px" }}>
              {list(v.dNps).map((n: any, __i: number) => (
                <Fragment key={__i}>
                <button type="button" onClick={n?.pick} aria-label={`Note ${n?.v ?? ""} sur 10`} aria-pressed={n?.on} style={sx(`min-height: 40px; padding: 0; border-radius: 10px; border: 1px solid ${n?.bd ?? ""}; background: ${n?.bg ?? ""}; color: ${n?.fg ?? ""}; font-size: 14px; font-weight: 600`)}>
                  {n?.v}
                </button>
                </Fragment>
              ))}
            </div>
            {" "}
            <div style={{ "display": "flex", "justifyContent": "space-between", "fontSize": "11px", "color": "#5E5A52", "margin": "4px 0 14px" }}>
              <span>
                {"Pas du tout probable"}
              </span>
              <span>
                {"Très probable"}
              </span>
            </div>
            {" "}
            <div style={{ "fontSize": "14px", "fontWeight": "600", "marginBottom": "8px" }}>
              {"Êtes-vous satisfait d’Atelio ce mois-ci ?"}
            </div>
            {" "}
            <div style={{ "display": "grid", "gridTemplateColumns": "repeat(5, minmax(0, 1fr))", "gap": "6px", "marginBottom": "12px" }}>
              {list(v.dCsat).map((c: any, __i: number) => (
                <Fragment key={__i}>
                <button type="button" onClick={c?.pick} aria-pressed={c?.on} style={sx(`min-height: 52px; padding: 4px; border-radius: 12px; border: 1px solid ${c?.bd ?? ""}; background: ${c?.bg ?? ""}; color: ${c?.fg ?? ""}; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px`)}>
                  <strong style={{ "fontSize": "16px" }}>
                    {c?.v}
                  </strong>
                  <span style={{ "fontSize": "10px", "lineHeight": "1.1" }}>
                    {c?.l}
                  </span>
                </button>
                </Fragment>
              ))}
            </div>
            {" "}
            <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
              {"Une idée, un problème ?"}
              <textarea rows="3" style={{ "border": "1px solid #CFC8BB", "borderRadius": "12px", "padding": "10px", "fontSize": "14px", "resize": "vertical" }} defaultValue={"Pouvoir dupliquer un devis d'une voiture à l'autre."} />
            </label>
            {" "}
            <button type="button" onClick={v.closeAvis} style={{ "marginTop": "12px", "width": "100%", "minHeight": "44px", "borderRadius": "12px", "border": "0", "background": "#0F3B2C", "color": "#F5F0E4", "fontWeight": "600" }}>
              {"Envoyer"}
            </button>
            {" "}
          </div>
          {" "}
          </>
        ) : null}
        {" "}
      </div>
      </>
    );
  }
}
