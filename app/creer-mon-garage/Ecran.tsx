// @ts-nocheck
"use client";
// Écran généré depuis la maquette (maquette/CreerGarage.html) par scripts/convertir-maquette.mjs.
// On peut maintenant le modifier à la main : c'est du React normal.
import { Fragment } from "react";
import { DCLogic, sx, list } from "@/lib/dc";
import { Mots } from "@/components/anime";
import Demarrage from "./Demarrage";


class Component extends DCLogic {
goStep(n) {
this.setState({ step: n });
const up = () => { try { window.scrollTo({ top: 0, behavior: 'smooth' }); document.querySelectorAll('*').forEach(el => { if (!el.closest('nav') && el.scrollTop > 0 && el.scrollHeight > el.clientHeight + 4) el.scrollTo({ top: 0, behavior: 'smooth' }); }); } catch (e) {} };
up(); setTimeout(up, 60);
}
constructor(p) {
super(p);
this.state = { step: 1, ponts: 3, cabines: 1, marbre: 1, places: 8, extra: 0,
br: { Renault: true, Citroën: true, Peugeot: true }, eq: { 'Poste à souder MIG': true, 'Soudure par points': true, 'Sableuse': true, 'Banc de géométrie': true, 'Four de cabine': true, 'Pistolets HVLP': true, 'Banc moteur': true, 'Valise de diagnostic': true, 'Pont élévateur 2 colonnes': true, 'Pont élévateur 4 colonnes': true, 'Machine à pneus': true, 'Équilibreuse': true, 'Chargeur-mainteneur de batteries': true, 'Fontaine de dégraissage': true, 'Presse hydraulique': true, 'Grue d’atelier': true }, eqCustom: [], eqDraft: '' };
}
renderVals() {
const s = this.state;
const T = ['Entreprise', 'Équipe', 'Atelier', 'Sous-traitants', 'Tarifs', 'Démarrage', 'Récapitulatif'];
const TT = ['Votre entreprise', 'Votre équipe et ses compétences', 'Votre atelier et ses équipements', 'Vos sous-traitants', 'Vos tarifs et conditions', 'Votre démarrage', 'Récapitulatif'];
const steps = T.map((t, i) => { const on = s.step === i + 1, done = s.step > i + 1;
return { n: (done ? '✓ ' : '') + '0' + (i + 1), t, on, go: () => this.goStep(i + 1),
style: 'min-height: 52px; display: flex; flex-direction: column; justify-content: center; align-items: flex-start; gap: 2px; padding: 6px 12px; border-radius: 12px; font-size: 14px; font-weight: 600; text-align: left; border: 1.5px solid ' + (on ? 'var(--vert-trait)' : 'var(--trait)') + '; background: ' + (on ? 'var(--vert-doux)' : (done ? 'var(--creux)' : 'var(--carte)')) + '; color: ' + (on ? 'var(--vert)' : 'var(--texte)') }; });
const chip = (on) => 'min-height: 44px; padding: 0 14px; border-radius: 22px; font-size: 14px; font-weight: 600; border: 1.5px solid ' + (on ? 'var(--vert-trait)' : 'var(--trait)') + '; background: ' + (on ? 'var(--vert-doux)' : 'var(--carte)') + '; color: ' + (on ? 'var(--vert)' : 'var(--texte-2)');
const tog = (key, l) => ({ l, on: !!s[key][l], style: chip(!!s[key][l]), t: () => this.setState({ [key]: Object.assign({}, s[key], { [l]: !s[key][l] }) }) });
const brands = ['Renault', 'Citroën', 'Peugeot', 'Volkswagen', 'Mini', 'BMW', 'Porsche', 'Mercedes-Benz', 'Toutes marques'].map(l => tog('br', l));
const EG = [
['Carrosserie et tôlerie', ['Poste à souder MIG', 'Poste à souder TIG', 'Soudure par points', 'Marbre', 'Redresseur (spotter)', 'Plieuse-cisaille', 'Roue anglaise', 'Outils de débosselage sans peinture']],
['Peinture', ['Four de cabine', 'Aire de préparation ventilée', 'Plan aspirant', 'Spectrophotomètre', 'Laboratoire de teintes', 'Séchage infrarouge', 'Pistolets HVLP', 'Lustreuse']],
['Décapage et nettoyage', ['Sableuse', 'Aérogommeuse', 'Cabine de microbillage', 'Bac de décapage chimique', 'Nettoyeur à ultrasons', 'Fontaine de dégraissage']],
['Mécanique et moteur', ['Banc moteur', 'Rectifieuse', 'Presse hydraulique', 'Grue d’atelier', 'Support moteur rotatif', 'Rodeuse de soupapes', 'Tour', 'Perceuse à colonne']],
['Diagnostic et réglages', ['Valise de diagnostic', 'Banc de géométrie', 'Banc de freinage', 'Banc de puissance', 'Analyseur de gaz', 'Lampe stroboscopique', 'Endoscope']],
['Levage et manutention', ['Pont élévateur 4 colonnes', 'Pont élévateur 2 colonnes', 'Pont ciseaux', 'Rôtissoire de caisse', 'Chariots porte-roues', 'Cric rouleur']],
['Roues, électricité et clim', ['Machine à pneus', 'Équilibreuse', 'Dresseur de jantes', 'Station de climatisation', 'Chargeur-mainteneur de batteries', 'Testeur de batterie']],
['Sellerie', ['Machine à coudre industrielle', 'Agrafeuse pneumatique', 'Machine à boutons']]
];
const eqGroups = EG.map(([g, items]) => ({ t: g, items: items.map(l => tog('eq', l)) })).concat(s.eqCustom.length ? [{ t: 'Ajoutés par vous', items: s.eqCustom.map(l => tog('eq', l)) }] : []);
const equip = [];
let staff = [
{ n: 'Antoine R.', p: 'Gérant, chef d’atelier', c: ['Mécanique M2', 'Diagnostic'], r: 'M2 · 66 €', h: 39 },
{ n: 'Karim B.', p: 'Carrossier-tôlier', c: ['Tôlerie T3', 'Soudure', 'Marbre'], r: 'T3 · 70 €', h: 39 },
{ n: 'Léa M.', p: 'Peintre', c: ['Peinture', 'Préparation', 'Teintes d’origine'], r: 'Peinture · 65 €', h: 35 },
{ n: 'Hugo P.', p: 'Apprenti mécanicien', c: ['Mécanique M1'], r: 'M1 · 58 €', h: 35 }
];
for (let i = 0; i < s.extra; i++) staff = staff.concat([{ n: 'Nouvel employé', p: 'À renseigner', c: ['Compétence'], r: '–', h: 35 }]);
const hours = staff.reduce((a, e) => a + e.h, 0);
const cnt = (k, l) => ({ l, v: s[k], minus: () => this.setState({ [k]: Math.max(0, s[k] - 1) }), plus: () => this.setState({ [k]: s[k] + 1 }) });
const counters = [cnt('ponts', 'Ponts élévateurs'), cnt('cabines', 'Cabines de peinture'), cnt('marbre', 'Postes de marbre'), cnt('places', 'Places de stockage')];
const subs = [
{ n: 'Atelier de rectification', w: 'Rectification culasse, rodage soupapes', p: '280 € forfait', d: '8 jours', k: '+ 10 %' },
{ n: 'Chromeur partenaire', w: 'Chromage pare-chocs et enjoliveurs', p: 'sur devis', d: '3 semaines', k: '+ 10 %' },
{ n: 'Sellier partenaire', w: 'Garnissage, cuir', p: '45 € / h', d: '2 semaines', k: '+ 10 %' },
{ n: 'Sableur partenaire', w: 'Sablage caisse et pièces', p: '650 € caisse nue', d: '5 jours', k: '+ 10 %' },
{ n: 'Électricien auto partenaire', w: 'Réfection démarreur, alternateur', p: '90 € forfait', d: '4 jours', k: '+ 10 %' }
];
const nb = Object.keys(s.br).filter(k => s.br[k]).length, ne = Object.keys(s.eq).filter(k => s.eq[k]).length;
const recap = [
{ l: 'Équipe', v: staff.length + ' personnes · ' + hours + ' h / sem.' }, { l: 'Atelier', v: s.ponts + ' ponts · ' + s.cabines + ' cabine(s) · ' + s.marbre + ' marbre' },
{ l: 'Équipements', v: ne + ' déclarés' }, { l: 'Sous-traitants', v: subs.length + ' entreprises' },
{ l: 'Marques', v: nb + ' sélectionnées' }, { l: 'Conditions', v: 'Acompte 30 % · devis 30 jours' }
];
const demo = [
{ t: 'Dépose culasse', how: '3 h × M2 66 € (Antoine)', eur: '198 €' },
{ t: 'Rectification culasse', how: 'Atelier de rectification · 280 € + 10 %', eur: '308 €' },
{ t: 'Soudure plancher AR', how: '6 h × T2 62 € (Karim) + 10 % sécurité', eur: '409 €' },
{ t: 'Peinture zone', how: '1,5 h × 65 € + ingrédients 32 € / h (Léa)', eur: '146 €' },
{ t: 'Pièces', how: 'joints, tôle, cire · 180 € + 15 %', eur: '207 €' }
];
const pct = [30, 45, 60, 75, 88, 95, 100][s.step - 1];
return { steps, stepNo: s.step, stepTitle: TT[s.step - 1], s1: s.step === 1, s2: s.step === 2, s3: s.step === 3, s4: s.step === 4, s5: s.step === 5, s6: s.step === 6, s7: s.step === 7,
last: s.step === 7, notLast: s.step < 7, prev: () => this.goStep(Math.max(1, s.step - 1)), next: () => this.goStep(Math.min(7, s.step + 1)),
brands, equip, eqGroups, neTxt: ne + ' équipements déclarés', eqDraft: s.eqDraft, eqType: (e) => this.setState({ eqDraft: e.target.value }),
eqAdd: () => { const v = (s.eqDraft || '').trim(); if (!v) return; this.setState({ eqCustom: s.eqCustom.concat([v]), eq: Object.assign({}, s.eq, { [v]: true }), eqDraft: '' }); },
staff, hours, addStaff: () => this.setState({ extra: s.extra + 1 }), counters, subs, recap, demo, pct };
}
}

export default class Ecran extends Component {
  render() {
    const v: any = this.renderVals() || {};
    return (
      <>
      <div className="pg" style={{ "fontFamily": "Inter, system-ui, sans-serif", "color": "var(--texte)", "background": "var(--creux)", "minHeight": "100vh" }}>
        {" "}
        <header style={{ "background": "var(--vert-doux)", "color": "var(--texte)" }}>
          {" "}
          <div style={{ "maxWidth": "1240px", "margin": "0 auto", "padding": "18px 32px", "display": "flex", "flexWrap": "wrap", "alignItems": "center", "justifyContent": "space-between", "gap": "16px" }}>
            {" "}
            <a href="/fonctionnalites-et-tarifs" style={{ "display": "flex", "alignItems": "center", "gap": "12px", "color": "var(--texte)", "textDecoration": "none" }}>
              {" "}
              <svg width="40" height="40" viewBox="0 0 40 40" role="img" aria-label="Atelio" style={{ "flex": "none", "display": "block" }}>
                <circle cx="20" cy="20" r="18" fill="none" stroke="var(--laiton)" strokeWidth="2"></circle>
                <path d="M12.5 29 L20 11.5 L27.5 29" fill="none" stroke="var(--laiton)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"></path>
                <path d="M15.6 23.4 Q20 20.6 24.4 23.4" fill="none" stroke="var(--vert)" strokeWidth="2" strokeLinecap="round"></path>
                <circle cx="20" cy="22" r="1.4" fill="var(--vert)"></circle>
              </svg>
              {" "}
              <span style={{ "fontFamily": "Archivo", "fontStretch": "112%", "fontWeight": "700", "fontSize": "18px", "letterSpacing": ".04em", "textTransform": "uppercase" }}>
                {"Atelio"}
              </span>
              {" "}
              <span style={{ "background": "var(--laiton)", "color": "var(--sur-plein)", "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "11px", "padding": "4px 8px", "borderRadius": "20px", "letterSpacing": ".1em" }}>
                {"PRO"}
              </span>
              {" "}
            </a>
            {" "}
            <span style={{ "fontSize": "14px", "color": "var(--texte-3)" }}>
              {"Enregistré automatiquement · modifiable à tout moment"}
            </span>
            {" "}
          </div>
          {" "}
        </header>
        {" "}
        <section className="entete-atelier" style={{ "maxWidth": "1240px", "margin": "0 auto", "padding": "32px 32px 0" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="fond-entete" src="/atelier/plan/apercu.webp" alt="" />
          {" "}
          <p style={{ "margin": "0 0 8px", "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "13px", "letterSpacing": ".14em", "textTransform": "uppercase", "color": "var(--vert)" }}>
            {"Créer mon garage · étape "}{v.stepNo}{" sur 7"}
          </p>
          {" "}
          <h1 style={{ "margin": "0", "fontFamily": "Archivo", "fontStretch": "118%", "fontWeight": "800", "fontSize": "40px" }}>
            <Mots>{v.stepTitle}</Mots>
          </h1>
          {" "}
          <p style={{ "margin": "8px 0 22px", "fontSize": "16px", "color": "var(--texte-2)", "maxWidth": "760px" }}>
            {"Plus votre profil est complet, plus les devis générés sont précis : temps, taux, sous-traitance et disponibilité de l'atelier."}
          </p>
          {" "}
          <nav aria-label="Étapes" style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(min(100%, 150px), 1fr))", "gap": "6px" }}>
            {" "}
            {list(v.steps).map((s: any, __i: number) => (
              <Fragment key={__i}>
              {" "}
              <button type="button" onClick={s?.go} aria-current={s?.on} style={sx(s?.style)}>
                <span style={{ "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "12px", "opacity": ".8" }}>
                  {s?.n}
                </span>
                <span>
                  {s?.t}
                </span>
              </button>
              {" "}
              </Fragment>
            ))}
            {" "}
          </nav>
          {" "}
        </section>
        {" "}
        <main style={{ "maxWidth": "1240px", "margin": "0 auto", "padding": "24px 32px 96px", "display": "flex", "flexWrap": "wrap", "gap": "24px", "alignItems": "flex-start" }}>
          {" "}
          <div style={{ "flex": "999 1 680px", "minWidth": "0", "background": "var(--carte)", "border": "1px solid var(--trait)", "borderRadius": "18px", "padding": "28px", "boxShadow": "0 14px 34px -20px rgba(0,0,0,.14)" }}>
            {" "}
            {v.s1 ? (
              <>
              {" "}
              <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(min(100%, 240px), 1fr))", "gap": "16px" }}>
                {" "}
                <label className="f">
                  {"Nom du garage"}
                  <input type="text" defaultValue="Atelier Rétro Mécanique" />
                </label>
                {" "}
                <label className="f">
                  {"SIRET"}
                  <input type="text" defaultValue="[SIRET]" />
                </label>
                {" "}
                <label className="f">
                  {"Adresse"}
                  <input type="text" defaultValue="12 rue des Ateliers, 69100 Villeurbanne" />
                </label>
                {" "}
                <label className="f">
                  {"Horaires d'atelier"}
                  <input type="text" defaultValue="Lun.–ven. 8 h–12 h, 13 h 30–18 h" />
                </label>
                {" "}
                <label className="f">
                  {"Régime de TVA"}
                  <select>
                    <option>
                      {"TVA 20 %"}
                    </option>
                    <option>
                      {"Franchise en base"}
                    </option>
                  </select>
                </label>
                {" "}
                <label className="f">
                  {"Délai moyen avant prise en charge"}
                  <select>
                    <option>
                      {"1 à 2 semaines"}
                    </option>
                    <option>
                      {"Moins d'une semaine"}
                    </option>
                    <option>
                      {"Plus d'un mois"}
                    </option>
                  </select>
                </label>
                {" "}
              </div>
              {" "}
              <h2 style={{ "margin": "26px 0 10px", "fontSize": "17px", "fontWeight": "600" }}>
                {"Marques et spécialités"}
              </h2>
              {" "}
              <div style={{ "display": "flex", "flexWrap": "wrap", "gap": "8px" }}>
                {" "}
                {list(v.brands).map((b: any, __i: number) => (
                  <Fragment key={__i}>
                  <button type="button" onClick={b?.t} aria-pressed={b?.on} style={sx(b?.style)}>
                    {b?.l}
                  </button>
                  </Fragment>
                ))}
                {" "}
              </div>
              {" "}
              <h2 style={{ "margin": "26px 0 10px", "fontSize": "17px", "fontWeight": "600" }}>
                {"Assurances et certifications"}
              </h2>
              {" "}
              <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(min(100%, 240px), 1fr))", "gap": "16px" }}>
                {" "}
                <label className="f">
                  {"Responsabilité civile pro"}
                  <input type="text" defaultValue="Assureur · n° de contrat" />
                </label>
                {" "}
                <label className="f">
                  {"Garantie des travaux"}
                  <select>
                    <option>
                      {"12 mois pièces et main-d'œuvre"}
                    </option>
                    <option>
                      {"6 mois"}
                    </option>
                    <option>
                      {"24 mois"}
                    </option>
                  </select>
                </label>
                {" "}
                <label className="f">
                  {"Qualifications"}
                  <input type="text" defaultValue="Ex. habilitation électrique, soudure" />
                </label>
                {" "}
                <label className="f">
                  {"Gardiennage des véhicules"}
                  <select>
                    <option>
                      {"Local fermé et assuré"}
                    </option>
                    <option>
                      {"Extérieur"}
                    </option>
                  </select>
                </label>
                {" "}
              </div>
              {" "}
              </>
            ) : null}
            {" "}
            {v.s2 ? (
              <>
              {" "}
              <p style={{ "margin": "0 0 16px", "fontSize": "15px", "color": "var(--texte-2)" }}>
                {"Chaque personne a ses compétences et son taux. Le devis attribue chaque tâche à la bonne compétence et au bon taux."}
              </p>
              {" "}
              <div style={{ "overflowX": "auto" }}>
                {" "}
                <table style={{ "width": "100%", "minWidth": "680px", "borderCollapse": "collapse" }}>
                  <thead>
                    <tr>
                      <th>
                        {"Nom"}
                      </th>
                      <th>
                        {"Poste"}
                      </th>
                      <th>
                        {"Compétences"}
                      </th>
                      <th>
                        {"Taux appliqué"}
                      </th>
                      <th>
                        {"Heures / sem."}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {list(v.staff).map((e: any, __i: number) => (
                      <Fragment key={__i}>
                      <tr>
                        <td style={{ "fontWeight": "600" }}>
                          {e?.n}
                        </td>
                        <td>
                          {e?.p}
                        </td>
                        <td>
                          <div style={{ "display": "flex", "flexWrap": "wrap", "gap": "4px" }}>
                            {list(e?.c).map((c: any, __i: number) => (
                              <Fragment key={__i}>
                              <span style={{ "fontSize": "12px", "background": "var(--creux)", "padding": "3px 8px", "borderRadius": "18px" }}>
                                {c}
                              </span>
                              </Fragment>
                            ))}
                          </div>
                        </td>
                        <td>
                          {e?.r}
                        </td>
                        <td>
                          {e?.h}{" h"}
                        </td>
                      </tr>
                      </Fragment>
                    ))}
                  </tbody>
                </table>
                {" "}
              </div>
              {" "}
              <button type="button" onClick={v.addStaff} style={{ "marginTop": "14px", "minHeight": "46px", "padding": "0 18px", "borderRadius": "10px", "border": "1.5px dashed var(--trait-fort)", "background": "var(--creux)", "fontSize": "15px", "fontWeight": "600", "color": "var(--texte-2)" }}>
                {"+ Ajouter un employé"}
              </button>
              {" "}
              <div style={{ "marginTop": "16px", "fontSize": "14px", "color": "var(--texte-2)" }}>
                {"Capacité de l'équipe : "}
                <strong>
                  {v.hours}{" h par semaine"}
                </strong>
              </div>
              {" "}
              </>
            ) : null}
            {" "}
            {v.s3 ? (
              <>
              {" "}
              <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(min(100%, 220px), 1fr))", "gap": "14px", "marginBottom": "24px" }}>
                {" "}
                {list(v.counters).map((k: any, __i: number) => (
                  <Fragment key={__i}>
                  {" "}
                  <div style={{ "border": "1px solid var(--trait)", "borderRadius": "16px", "padding": "14px 16px" }}>
                    {" "}
                    <div style={{ "fontSize": "14px", "fontWeight": "500", "marginBottom": "8px" }}>
                      {k?.l}
                    </div>
                    {" "}
                    <div style={{ "display": "flex", "alignItems": "center", "gap": "10px" }}>
                      {" "}
                      <button type="button" onClick={k?.minus} aria-label="Moins" style={{ "width": "44px", "height": "44px", "borderRadius": "12px", "border": "1px solid var(--trait-fort)", "background": "var(--carte)", "fontSize": "20px" }}>
                        {"−"}
                      </button>
                      {" "}
                      <span style={{ "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "26px", "minWidth": "32px", "textAlign": "center" }}>
                        {k?.v}
                      </span>
                      {" "}
                      <button type="button" onClick={k?.plus} aria-label="Plus" style={{ "width": "44px", "height": "44px", "borderRadius": "12px", "border": "1px solid var(--trait-fort)", "background": "var(--carte)", "fontSize": "20px" }}>
                        {"+"}
                      </button>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                  </Fragment>
                ))}
                {" "}
              </div>
              {" "}
              <div style={{ "display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "alignItems": "baseline", "gap": "8px", "marginBottom": "6px" }}>
                <h2 style={{ "margin": "0", "fontSize": "17px", "fontWeight": "600" }}>
                  {"Équipements"}
                </h2>
                <span style={{ "fontSize": "13px", "color": "var(--texte-3)" }}>
                  {v.neTxt}
                </span>
              </div>
              {" "}
              <p style={{ "margin": "0 0 14px", "fontSize": "14px", "color": "var(--texte-3)" }}>
                {"Touchez ce que vous avez à l'atelier. Vous pourrez en ajouter à tout moment dans Profil et tarifs."}
              </p>
              {" "}
              {list(v.eqGroups).map((g: any, __i: number) => (
                <Fragment key={__i}>
                {" "}
                <div style={{ "marginBottom": "16px" }}>
                  {" "}
                  <div style={{ "fontSize": "13px", "fontWeight": "600", "color": "var(--vert)", "marginBottom": "8px" }}>
                    {g?.t}
                  </div>
                  {" "}
                  <div style={{ "display": "flex", "flexWrap": "wrap", "gap": "8px" }}>
                    {list(g?.items).map((q: any, __i: number) => (
                      <Fragment key={__i}>
                      <button type="button" onClick={q?.t} aria-pressed={q?.on} style={sx(q?.style)}>
                        {q?.l}
                      </button>
                      </Fragment>
                    ))}
                  </div>
                  {" "}
                </div>
                {" "}
                </Fragment>
              ))}
              {" "}
              <div style={{ "display": "flex", "flexWrap": "wrap", "gap": "8px", "alignItems": "flex-end" }}>
                {" "}
                <label style={{ "flex": "1 1 260px", "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                  {"Un équipement qui n'est pas dans la liste"}
                  <input type="text" value={v.eqDraft} onChange={v.eqType} placeholder="Ex. : cintreuse de tubes de frein" style={{ "minHeight": "44px", "border": "1px solid var(--trait-fort)", "borderRadius": "12px", "padding": "0 12px", "fontSize": "15px", "boxSizing": "border-box" }} />
                </label>
                {" "}
                <button type="button" onClick={v.eqAdd} style={{ "minHeight": "44px", "padding": "0 18px", "borderRadius": "22px", "border": "1.5px solid var(--vert-trait)", "background": "var(--carte)", "color": "var(--vert)", "fontSize": "14px", "fontWeight": "600" }}>
                  {"+ Ajouter"}
                </button>
                {" "}
              </div>
              {" "}
              <p style={{ "margin": "16px 0 0", "fontSize": "14px", "color": "var(--texte-3)" }}>
                {"Sans un équipement, la tâche qui en a besoin passe automatiquement en sous-traitance dans le devis."}
              </p>
              {" "}
              </>
            ) : null}
            {" "}
            {v.s4 ? (
              <>
              {" "}
              <p style={{ "margin": "0 0 16px", "fontSize": "15px", "color": "var(--texte-2)" }}>
                {"Les entreprises auxquelles vous confiez certains travaux. Leur tarif et leur délai sont repris dans le devis, avec votre coefficient."}
              </p>
              {" "}
              <div style={{ "overflowX": "auto" }}>
                {" "}
                <table style={{ "width": "100%", "minWidth": "680px", "borderCollapse": "collapse" }}>
                  <thead>
                    <tr>
                      <th>
                        {"Entreprise"}
                      </th>
                      <th>
                        {"Travaux"}
                      </th>
                      <th>
                        {"Tarif"}
                      </th>
                      <th>
                        {"Délai"}
                      </th>
                      <th>
                        {"Coef. appliqué"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {list(v.subs).map((u: any, __i: number) => (
                      <Fragment key={__i}>
                      <tr>
                        <td style={{ "fontWeight": "600" }}>
                          {u?.n}
                        </td>
                        <td>
                          {u?.w}
                        </td>
                        <td>
                          {u?.p}
                        </td>
                        <td>
                          {u?.d}
                        </td>
                        <td>
                          {u?.k}
                        </td>
                      </tr>
                      </Fragment>
                    ))}
                  </tbody>
                </table>
                {" "}
              </div>
              {" "}
              <button type="button" style={{ "marginTop": "14px", "minHeight": "46px", "padding": "0 18px", "borderRadius": "10px", "border": "1.5px dashed var(--trait-fort)", "background": "var(--creux)", "fontSize": "15px", "fontWeight": "600", "color": "var(--texte-2)" }}>
                {"+ Ajouter un sous-traitant"}
              </button>
              {" "}
              </>
            ) : null}
            {" "}
            {v.s5 ? (
              <>
              {" "}
              <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(min(100%, 220px), 1fr))", "gap": "16px" }}>
                {" "}
                <label className="f">
                  {"T1 · tôlerie simple (€ / h)"}
                  <input type="text" defaultValue="55" />
                </label>
                {" "}
                <label className="f">
                  {"T2 · tôlerie, soudure (€ / h)"}
                  <input type="text" defaultValue="62" />
                </label>
                {" "}
                <label className="f">
                  {"T3 · structure (€ / h)"}
                  <input type="text" defaultValue="70" />
                </label>
                {" "}
                <label className="f">
                  {"Mécanique M1 / M2 (€ / h)"}
                  <input type="text" defaultValue="58 / 66" />
                </label>
                {" "}
                <label className="f">
                  {"Peinture main-d'œuvre (€ / h)"}
                  <input type="text" defaultValue="65" />
                </label>
                {" "}
                <label className="f">
                  {"Ingrédients peinture (€ / h)"}
                  <input type="text" defaultValue="32" />
                </label>
                {" "}
                <label className="f">
                  {"Coefficient sur pièces (%)"}
                  <input type="text" defaultValue="15" />
                </label>
                {" "}
                <label className="f">
                  {"Coefficient sous-traitance (%)"}
                  <input type="text" defaultValue="10" />
                </label>
                {" "}
                <label className="f">
                  {"Acompte demandé (%)"}
                  <input type="text" defaultValue="30" />
                </label>
                {" "}
                <label className="f">
                  {"Validité des devis"}
                  <select>
                    <option>
                      {"30 jours"}
                    </option>
                    <option>
                      {"15 jours"}
                    </option>
                    <option>
                      {"60 jours"}
                    </option>
                  </select>
                </label>
                {" "}
                <label className="f">
                  {"Marge de sécurité sur les temps (%)"}
                  <input type="text" defaultValue="10" />
                </label>
                {" "}
                <label className="f">
                  {"Frais de gardiennage"}
                  <input type="text" defaultValue="Offerts pendant les travaux" />
                </label>
                {" "}
              </div>
              {" "}
              <p style={{ "margin": "18px 0 0", "fontSize": "14px", "color": "var(--texte-3)" }}>
                {"Ces valeurs se retrouvent dans « Mes tarifs » du tableau de bord. Chaque devis reste modifiable ligne par ligne avant envoi."}
              </p>
              {" "}
              </>
            ) : null}
            {" "}
            {v.s6 ? <Demarrage /> : null}
            {v.s7 ? (
              <>
              {" "}
              <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(min(100%, 220px), 1fr))", "gap": "12px", "marginBottom": "22px" }}>
                {" "}
                {list(v.recap).map((r: any, __i: number) => (
                  <Fragment key={__i}>
                  {" "}
                  <div style={{ "background": "var(--creux)", "borderRadius": "16px", "padding": "14px 16px" }}>
                    <div style={{ "fontSize": "13px", "color": "var(--texte-3)" }}>
                      {r?.l}
                    </div>
                    <div style={{ "fontWeight": "600", "fontSize": "16px", "marginTop": "4px" }}>
                      {r?.v}
                    </div>
                  </div>
                  {" "}
                  </Fragment>
                ))}
                {" "}
              </div>
              {" "}
              <h2 style={{ "margin": "0 0 10px", "fontSize": "17px", "fontWeight": "600" }}>
                {"Exemple : comment votre profil chiffre un devis"}
              </h2>
              {" "}
              <div style={{ "border": "1px solid var(--trait)", "borderRadius": "16px", "overflow": "hidden" }}>
                {" "}
                {list(v.demo).map((d: any, __i: number) => (
                  <Fragment key={__i}>
                  {" "}
                  <div style={{ "display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "gap": "10px", "padding": "12px 16px", "borderBottom": "1px solid var(--trait)", "fontSize": "14px" }}>
                    <span>
                      <strong>
                        {d?.t}
                      </strong>
                      {" · "}{d?.how}
                    </span>
                    <span style={{ "fontWeight": "600" }}>
                      {d?.eur}
                    </span>
                  </div>
                  {" "}
                  </Fragment>
                ))}
                {" "}
                <div style={{ "display": "flex", "justifyContent": "space-between", "padding": "14px 16px", "background": "var(--vert-doux)", "color": "var(--texte)", "fontWeight": "700" }}>
                  <span>
                    {"Restauration culasse + soudure plancher · total HT"}
                  </span>
                  <span>
                    {"1 268 €"}
                  </span>
                </div>
                {" "}
              </div>
              {" "}
              <p style={{ "margin": "12px 0 0", "fontSize": "14px", "color": "var(--texte-3)" }}>
                {"Le devis propose aussi une date de début selon le planning des ponts et la disponibilité de l'équipe."}
              </p>
              {" "}
              </>
            ) : null}
            {" "}
            <div style={{ "display": "flex", "justifyContent": "space-between", "gap": "12px", "marginTop": "28px", "borderTop": "1px solid var(--trait)", "paddingTop": "20px" }}>
              {" "}
              <button type="button" onClick={v.prev} style={{ "minHeight": "46px", "padding": "0 20px", "borderRadius": "10px", "border": "1px solid var(--trait-fort)", "background": "var(--carte)", "fontSize": "15px", "fontWeight": "600", "color": "var(--texte-2)" }}>
                {"← Précédent"}
              </button>
              {" "}
              {v.notLast ? (
                <>
                <button type="button" onClick={v.next} style={{ "minHeight": "46px", "padding": "0 22px", "borderRadius": "10px", "border": "0", "background": "var(--relief)", "color": "var(--texte)", "fontSize": "15px", "fontWeight": "600" }}>
                  {"Suivant →"}
                </button>
                </>
              ) : null}
              {" "}
              {v.last ? (
                <>
                <a href="/direction" style={{ "display": "inline-flex", "alignItems": "center", "minHeight": "46px", "padding": "0 22px", "borderRadius": "10px", "background": "var(--laiton)", "color": "var(--sur-plein)", "fontSize": "15px", "fontWeight": "600", "textDecoration": "none" }}>
                  {"Ouvrir mon tableau de bord →"}
                </a>
                </>
              ) : null}
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <aside style={{ "flex": "1 1 300px", "minWidth": "0", "background": "var(--vert-doux)", "color": "var(--texte)", "borderRadius": "18px", "padding": "24px" }}>
            {" "}
            <div style={{ "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "12px", "letterSpacing": ".12em", "textTransform": "uppercase", "color": "var(--laiton)" }}>
              {"Profil complété"}
            </div>
            {" "}
            <div style={{ "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "40px", "margin": "6px 0 10px" }}>
              {v.pct}{" %"}
            </div>
            {" "}
            <div style={{ "height": "6px", "background": "var(--relief)", "borderRadius": "20px", "overflow": "hidden", "marginBottom": "18px" }}>
              <div style={sx(`width: ${v.pct ?? ""}%; height: 100%; background: var(--laiton)`)}></div>
            </div>
            {" "}
            <div style={{ "fontSize": "14px", "fontWeight": "600", "marginBottom": "8px" }}>
              {"Ce que ça sert dans le devis"}
            </div>
            {" "}
            <div style={{ "fontSize": "14px", "lineHeight": "1.7", "color": "var(--texte-3)" }}>
              {"Équipe → bon taux par tâche"}
              <br />
              {"Ponts et cabines → date de début"}
              <br />
              {"Équipements → fait maison ou sous-traité"}
              <br />
              {"Sous-traitants → prix et délais réels"}
              <br />
              {"Tarifs et coefficients → montant final"}
              <br />
              {"Assurances → mention sur le devis"}
            </div>
            {" "}
          </aside>
          {" "}
        </main>
        {" "}
      </div>
      </>
    );
  }
}
