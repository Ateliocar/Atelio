// @ts-nocheck
"use client";
// Écran généré depuis la maquette (maquette/Presentation.html) par scripts/convertir-maquette.mjs.
// On peut maintenant le modifier à la main : c'est du React normal.
import { Fragment } from "react";
import { DCLogic, sx, list } from "@/lib/dc";
import { Mots, Pastille } from "@/components/anime";

import PlanVitrine from "@/components/PlanVitrine";

class Component extends DCLogic {
constructor(p) { super(p); this.state = { aud: 'dir' }; }
renderVals() {
const s = this.state;
const go = (k) => () => this.setState({ aud: k });
const L = [['dir', '1', 'Responsable', 'Il pilote l’atelier', 'M4 20V10M10 20V4M16 20v-7M22 20H2'], ['col', '2', 'Collaborateurs', 'Ils travaillent avec leur code', 'M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-.5-.5-2.5z'], ['cli', '3', 'Clients', 'Ils suivent et valident', 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6']];
const tabs = L.map(([k, n, l]) => { const on = s.aud === k; return { n, l, on, go: go(k), nbg: on ? 'var(--plein)' : 'var(--trait-fort)', nfg: on ? 'var(--sur-plein)' : 'var(--texte-2)', style: 'display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 16px 0 8px; border-radius: 24px; border: 0; font-size: 15px; font-weight: 600; background: ' + (on ? 'var(--carte)' : 'transparent') + '; color: ' + (on ? 'var(--texte)' : 'var(--texte-3)') + '; box-shadow: ' + (on ? '0 2px 10px rgba(0,0,0,.12)' : 'none') }; });
const trio = L.map(([k, n, l, sub, d]) => { const on = s.aud === k; return { n, l, s: sub, d, on, go: go(k), bd: on ? '2px solid var(--vert-trait)' : '1px solid var(--trait)', bg: on ? 'var(--vert-doux)' : 'var(--carte)' }; });
return { tabs, trio, is_dir: s.aud === 'dir', is_col: s.aud === 'col', is_cli: s.aud === 'cli', go_col: go('col'), go_cli: go('cli') };
}
}

export default class Ecran extends Component {
  render() {
    const v: any = this.renderVals() || {};
    return (
      <>
      <div className="pg" id="top" style={{ "fontFamily": "Inter, system-ui, sans-serif", "color": "var(--texte)", "background": "var(--creux)", "minHeight": "100vh" }}>
        {" "}
        <header style={{ "background": "var(--verre)" }}>
          <div style={{ "maxWidth": "1180px", "margin": "0 auto", "padding": "14px 32px", "display": "flex", "flexWrap": "wrap", "alignItems": "center", "justifyContent": "space-between", "gap": "16px" }}>
            {" "}
            <a href="/" style={{ "display": "flex", "alignItems": "center", "gap": "12px", "color": "var(--texte)", "textDecoration": "none" }}>
              <svg width="40" height="40" viewBox="0 0 40 40" role="img" aria-label="Atelio" style={{ "flex": "none", "display": "block" }}>
                <circle cx="20" cy="20" r="18" fill="none" stroke="var(--laiton)" strokeWidth="2"></circle>
                <path d="M12.5 29 L20 11.5 L27.5 29" fill="none" stroke="var(--laiton)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"></path>
                <path d="M15.6 23.4 Q20 20.6 24.4 23.4" fill="none" stroke="var(--vert)" strokeWidth="2" strokeLinecap="round"></path>
                <circle cx="20" cy="22" r="1.4" fill="var(--vert)"></circle>
              </svg>
              <span style={{ "fontFamily": "Archivo", "fontWeight": "700", "fontSize": "19px", "letterSpacing": ".04em", "textTransform": "uppercase" }}>
                {"Atelio"}
              </span>
              <span style={{ "fontSize": "14px", "color": "var(--texte-3)", "fontWeight": "500" }}>
                {"Accueil"}
              </span>
            </a>
            {" "}
            <nav aria-label="Principale" style={{ "display": "flex", "flexWrap": "wrap", "gap": "24px", "alignItems": "center", "fontSize": "15px" }}>
              <a href="/" aria-current="page" style={{ "color": "var(--vert)", "textDecoration": "none", "fontWeight": "600" }}>
                {"Présentation"}
              </a>
              <a href="/fonctionnalites-et-tarifs" style={{ "color": "var(--texte-2)", "textDecoration": "none" }}>
                {"Fonctionnalités et tarifs"}
              </a>
              <a href="/fonctionnalites-et-tarifs#video" style={{ "color": "var(--texte-2)", "textDecoration": "none" }}>
                {"Vidéo"}
              </a>
              <a href="/rendez-vous" style={{ "color": "var(--texte-2)", "textDecoration": "none" }}>
                {"Prendre rendez-vous"}
              </a>
            </nav>
            {" "}
            <div style={{ "display": "flex", "flexWrap": "wrap", "gap": "10px", "alignItems": "center", "fontSize": "15px" }}>
              <a href="/connexion" style={{ "color": "var(--texte)", "textDecoration": "none", "padding": "10px 18px", "border": "1px solid var(--trait-fort)", "borderRadius": "12px", "fontWeight": "600" }}>
                {"Connexion"}
              </a>
              <a className="on-dark" href="/inscription" style={{ "color": "var(--sur-plein)", "background": "var(--plein)", "textDecoration": "none", "padding": "11px 18px", "borderRadius": "12px", "fontWeight": "600" }}>
                {"Essai gratuit"}
              </a>
            </div>
            {" "}
          </div>
        </header>
        {" "}
        <div style={{ "display": "flex", "justifyContent": "center", "padding": "16px 32px 0" }}>
          <nav data-onglets aria-label="Publics" style={{ "display": "inline-flex", "flexWrap": "wrap", "background": "var(--creux)", "borderRadius": "30px", "padding": "5px" }}>
            {list(v.tabs).map((t: any, __i: number) => (
              <Fragment key={__i}>
              <button type="button" onClick={t?.go} aria-pressed={t?.on} style={sx(t?.style)}>
                <span style={sx(`display: inline-flex; width: 24px; height: 24px; border-radius: 50%; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; background: ${t?.nbg ?? ""}; color: ${t?.nfg ?? ""}`)}>
                  {t?.n}
                </span>
                {t?.l}
              </button>
              </Fragment>
            ))}<Pastille />
          </nav>
        </div>
        {" "}
        <main style={{ "maxWidth": "1180px", "margin": "0 auto", "padding": "0 32px" }}>
          {" "}
          <section style={{ "padding": "30px 0 10px", "textAlign": "center" }}>
            {" "}
            <p style={{ "margin": "0 0 14px", "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "13px", "letterSpacing": ".14em", "textTransform": "uppercase", "color": "var(--vert)" }}>
              {"Atelio, c’est quoi ?"}
            </p>
            {" "}
            <h1 style={{ "margin": "0 auto", "fontFamily": "Archivo", "fontWeight": "800", "fontSize": "58px", "lineHeight": "1.04", "letterSpacing": "-.02em", "maxWidth": "920px" }}>
              <Mots>{"Un seul outil pour faire tourner l’atelier."}</Mots>
            </h1>
            {" "}
            <p style={{ "margin": "18px auto 0", "fontSize": "21px", "lineHeight": "1.55", "color": "var(--texte-2)", "maxWidth": "760px" }}>
              {"Chacun y trouve ce dont il a besoin, et rien de plus : le responsable pilote, les collaborateurs travaillent, les clients suivent leur voiture."}
            </p>
            {" "}
            <PlanVitrine className="scene-accueil" vue={v.is_col ? "atelier" : v.is_cli ? "clients" : null} />
            {" "}
            <div style={{ "display": "flex", "flexWrap": "wrap", "justifyContent": "center", "alignItems": "center", "gap": "14px", "margin": "40px 0 0" }}>
              {" "}
              {list(v.trio).map((r: any, __i: number) => (
                <Fragment key={__i}>
                <button type="button" onClick={r?.go} aria-pressed={r?.on} style={sx(`width: 240px; padding: 24px 18px; border-radius: 24px; border: ${r?.bd ?? ""}; background: ${r?.bg ?? ""}; color: var(--texte); display: flex; flex-direction: column; align-items: center; gap: 10px`)}>
                  <span style={{ "width": "64px", "height": "64px", "borderRadius": "50%", "background": "var(--carte)", "color": "var(--vert)", "display": "flex", "alignItems": "center", "justifyContent": "center", "boxShadow": "0 8px 20px -10px rgba(0,0,0,.3)" }}>
                    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d={r?.d}></path>
                    </svg>
                  </span>
                  <strong style={{ "fontSize": "19px", "fontWeight": "600" }}>
                    {r?.n}{". "}{r?.l}
                  </strong>
                  <span style={{ "fontSize": "15px", "color": "var(--texte-3)" }}>
                    {r?.s}
                  </span>
                </button>
                </Fragment>
              ))}
              {" "}
            </div>
            {" "}
            <p style={{ "margin": "22px 0 0", "fontSize": "15px", "color": "var(--texte-3)" }}>
              {"Ordre conseillé : le responsable découvre et configure, puis présente Atelio à son équipe, puis invite ses clients."}
            </p>
            {" "}
          </section>
          {" "}
          {v.is_dir ? (
            <>
            {" "}
            <div className="sec">
              {" "}
              <section style={{ "padding": "56px 0 28px" }}>
                <p style={{ "margin": "0 0 14px", "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "13px", "letterSpacing": ".14em", "textTransform": "uppercase", "color": "var(--vert)" }}>
                  {"1 · Pour vous, responsable ou chef d’atelier"}
                </p>
                <h2 style={{ "margin": "0", "fontFamily": "Archivo", "fontWeight": "800", "fontSize": "52px", "lineHeight": "1.06", "letterSpacing": "-.015em", "maxWidth": "900px" }}>
                  {"Votre atelier tourne, même quand vous n’êtes pas derrière chaque voiture."}
                </h2>
                <p style={{ "margin": "18px 0 0", "fontSize": "21px", "lineHeight": "1.55", "color": "var(--texte-2)", "maxWidth": "780px" }}>
                  {"Atelio réunit au même endroit ce qui est aujourd’hui éparpillé entre le carnet, le tableau blanc, le tableur et le téléphone."}
                </p>
              </section>
              {" "}
              <section style={{ "padding": "12px 0 28px" }}>
                <h3 style={{ "margin": "0 0 18px", "fontSize": "15px", "fontWeight": "600", "color": "var(--texte-3)", "textTransform": "uppercase", "letterSpacing": ".08em" }}>
                  {"Ce que ça change"}
                </h3>
                <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(min(100%, 250px), 1fr))", "gap": "16px" }}>
                  <div style={{ "background": "var(--carte)", "border": "1px solid var(--trait)", "borderRadius": "22px", "boxShadow": "0 1px 2px rgba(0,0,0,.03), 0 18px 40px -22px rgba(0,0,0,.18)", "padding": "26px" }}>
                    <span style={{ "width": "54px", "height": "54px", "borderRadius": "16px", "background": "var(--vert-doux)", "color": "var(--vert)", "display": "flex", "alignItems": "center", "justifyContent": "center", "marginBottom": "16px" }}>
                      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M4 20V10M10 20V4M16 20v-7M22 20H2"></path>
                      </svg>
                    </span>
                    <h3 style={{ "margin": "0 0 6px", "fontSize": "21px", "fontWeight": "600" }}>
                      {"Tout voir d’un coup d’œil"}
                    </h3>
                    <p style={{ "margin": "0", "fontSize": "17px", "lineHeight": "1.5", "color": "var(--texte-2)" }}>
                      {"Les voitures en cours, les retards, l’argent à encaisser."}
                    </p>
                  </div>
                  <div style={{ "background": "var(--carte)", "border": "1px solid var(--trait)", "borderRadius": "22px", "boxShadow": "0 1px 2px rgba(0,0,0,.03), 0 18px 40px -22px rgba(0,0,0,.18)", "padding": "26px" }}>
                    <span style={{ "width": "54px", "height": "54px", "borderRadius": "16px", "background": "var(--vert-doux)", "color": "var(--vert)", "display": "flex", "alignItems": "center", "justifyContent": "center", "marginBottom": "16px" }}>
                      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect x="3" y="5" width="18" height="16" rx="2"></rect>
                        <path d="M3 10h18M8 3v4M16 3v4"></path>
                      </svg>
                    </span>
                    <h3 style={{ "margin": "0 0 6px", "fontSize": "21px", "fontWeight": "600" }}>
                      {"Un planning qui se tient"}
                    </h3>
                    <p style={{ "margin": "0", "fontSize": "17px", "lineHeight": "1.5", "color": "var(--texte-2)" }}>
                      {"Ponts, cabine et équipe : qui fait quoi, quel jour."}
                    </p>
                  </div>
                  <div style={{ "background": "var(--carte)", "border": "1px solid var(--trait)", "borderRadius": "22px", "boxShadow": "0 1px 2px rgba(0,0,0,.03), 0 18px 40px -22px rgba(0,0,0,.18)", "padding": "26px" }}>
                    <span style={{ "width": "54px", "height": "54px", "borderRadius": "16px", "background": "var(--vert-doux)", "color": "var(--vert)", "display": "flex", "alignItems": "center", "justifyContent": "center", "marginBottom": "16px" }}>
                      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M6 2h9l5 5v15H6z"></path>
                        <path d="M14 2v6h6"></path>
                      </svg>
                    </span>
                    <h3 style={{ "margin": "0 0 6px", "fontSize": "21px", "fontWeight": "600" }}>
                      {"Des papiers en règle"}
                    </h3>
                    <p style={{ "margin": "0", "fontSize": "17px", "lineHeight": "1.5", "color": "var(--texte-2)" }}>
                      {"Devis, factures conformes, facture électronique, DUERP, RGPD."}
                    </p>
                  </div>
                  <div style={{ "background": "var(--carte)", "border": "1px solid var(--trait)", "borderRadius": "22px", "boxShadow": "0 1px 2px rgba(0,0,0,.03), 0 18px 40px -22px rgba(0,0,0,.18)", "padding": "26px" }}>
                    <span style={{ "width": "54px", "height": "54px", "borderRadius": "16px", "background": "var(--vert-doux)", "color": "var(--vert)", "display": "flex", "alignItems": "center", "justifyContent": "center", "marginBottom": "16px" }}>
                      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M17 6.5a6 6 0 1 0 0 11"></path>
                        <path d="M4 10h9M4 14h9"></path>
                      </svg>
                    </span>
                    <h3 style={{ "margin": "0 0 6px", "fontSize": "21px", "fontWeight": "600" }}>
                      {"Être payé plus vite"}
                    </h3>
                    <p style={{ "margin": "0", "fontSize": "17px", "lineHeight": "1.5", "color": "var(--texte-2)" }}>
                      {"Le client signe et paie en ligne, les relances partent seules."}
                    </p>
                  </div>
                </div>
              </section>
              {" "}
              <section style={{ "padding": "20px 0", "display": "flex", "flexWrap": "wrap", "gap": "24px", "alignItems": "flex-start" }}>
                {" "}
                <div style={{ "flex": "1 1 520px", "minWidth": "0", "background": "var(--carte)", "border": "1px solid var(--trait)", "borderRadius": "22px", "boxShadow": "0 1px 2px rgba(0,0,0,.03), 0 18px 40px -22px rgba(0,0,0,.18)", "padding": "30px" }}>
                  <h3 style={{ "margin": "0 0 8px", "fontSize": "24px", "fontWeight": "600" }}>
                    {"Une journée avec Atelio"}
                  </h3>
                  <div style={{ "display": "flex", "gap": "18px", "alignItems": "flex-start", "padding": "16px 0", "borderTop": "1px solid var(--trait)" }}>
                    <span style={{ "flex": "none", "minWidth": "92px", "fontFamily": "Archivo", "fontWeight": "700", "fontSize": "20px", "color": "var(--vert)" }}>
                      {"8 h"}
                    </span>
                    <span style={{ "fontSize": "18px", "lineHeight": "1.5" }}>
                      {"Vous ouvrez le tableau de bord : 3 alertes, tout le reste roule."}
                    </span>
                  </div>
                  <div style={{ "display": "flex", "gap": "18px", "alignItems": "flex-start", "padding": "16px 0", "borderTop": "1px solid var(--trait)" }}>
                    <span style={{ "flex": "none", "minWidth": "92px", "fontFamily": "Archivo", "fontWeight": "700", "fontSize": "20px", "color": "var(--vert)" }}>
                      {"10 h"}
                    </span>
                    <span style={{ "fontSize": "18px", "lineHeight": "1.5" }}>
                      {"Un devis part au client, il le signe depuis son téléphone à 10 h 40."}
                    </span>
                  </div>
                  <div style={{ "display": "flex", "gap": "18px", "alignItems": "flex-start", "padding": "16px 0", "borderTop": "1px solid var(--trait)" }}>
                    <span style={{ "flex": "none", "minWidth": "92px", "fontFamily": "Archivo", "fontWeight": "700", "fontSize": "20px", "color": "var(--vert)" }}>
                      {"15 h"}
                    </span>
                    <span style={{ "fontSize": "18px", "lineHeight": "1.5" }}>
                      {"Une voiture est terminée : le client reçoit « votre voiture est prête »."}
                    </span>
                  </div>
                  <div style={{ "display": "flex", "gap": "18px", "alignItems": "flex-start", "padding": "16px 0", "borderTop": "1px solid var(--trait)" }}>
                    <span style={{ "flex": "none", "minWidth": "92px", "fontFamily": "Archivo", "fontWeight": "700", "fontSize": "20px", "color": "var(--vert)" }}>
                      {"18 h"}
                    </span>
                    <span style={{ "fontSize": "18px", "lineHeight": "1.5" }}>
                      {"Vous savez exactement ce que la journée a rapporté."}
                    </span>
                  </div>
                </div>
                {" "}
                <div style={{ "flex": "1 1 380px", "minWidth": "0", "background": "var(--vert-doux)", "borderRadius": "22px", "padding": "30px" }}>
                  <h3 style={{ "margin": "0 0 18px", "fontSize": "24px", "fontWeight": "600" }}>
                    {"Pour commencer"}
                  </h3>
                  <ol style={{ "margin": "0", "padding": "0", "listStyle": "none", "display": "flex", "flexDirection": "column", "gap": "16px" }}>
                    <li style={{ "display": "flex", "gap": "14px", "alignItems": "flex-start", "fontSize": "18px", "lineHeight": "1.45" }}>
                      <span style={{ "flex": "none", "width": "34px", "height": "34px", "borderRadius": "50%", "background": "var(--plein)", "color": "var(--sur-plein)", "fontWeight": "700", "fontSize": "15px", "display": "flex", "alignItems": "center", "justifyContent": "center" }}>
                        {"1"}
                      </span>
                      <span style={{ "paddingTop": "4px" }}>
                        {"Remplir le profil de l’atelier et vos tarifs (15 minutes)"}
                      </span>
                    </li>
                    <li style={{ "display": "flex", "gap": "14px", "alignItems": "flex-start", "fontSize": "18px", "lineHeight": "1.45" }}>
                      <span style={{ "flex": "none", "width": "34px", "height": "34px", "borderRadius": "50%", "background": "var(--plein)", "color": "var(--sur-plein)", "fontWeight": "700", "fontSize": "15px", "display": "flex", "alignItems": "center", "justifyContent": "center" }}>
                        {"2"}
                      </span>
                      <span style={{ "paddingTop": "4px" }}>
                        {"Importer vos clients ou ajouter vos voitures en cours"}
                      </span>
                    </li>
                    <li style={{ "display": "flex", "gap": "14px", "alignItems": "flex-start", "fontSize": "18px", "lineHeight": "1.45" }}>
                      <span style={{ "flex": "none", "width": "34px", "height": "34px", "borderRadius": "50%", "background": "var(--plein)", "color": "var(--sur-plein)", "fontWeight": "700", "fontSize": "15px", "display": "flex", "alignItems": "center", "justifyContent": "center" }}>
                        {"3"}
                      </span>
                      <span style={{ "paddingTop": "4px" }}>
                        {"Créer un code d’accès pour chaque collaborateur"}
                      </span>
                    </li>
                  </ol>
                </div>
                {" "}
              </section>
              {" "}
              <section style={{ "padding": "20px 0 30px" }}>
                <div style={{ "background": "var(--carte)", "border": "1px solid var(--trait)", "borderRadius": "22px", "boxShadow": "0 1px 2px rgba(0,0,0,.03), 0 18px 40px -22px rgba(0,0,0,.18)", "padding": "30px" }}>
                  <h3 style={{ "margin": "0 0 6px", "fontSize": "24px", "fontWeight": "600" }}>
                    {"Les questions qu’on nous pose"}
                  </h3>
                  <div style={{ "padding": "16px 0", "borderTop": "1px solid var(--trait)" }}>
                    <strong style={{ "display": "block", "fontSize": "18px", "fontWeight": "600", "marginBottom": "4px" }}>
                      {"Est-ce que je dois tout changer d’un coup ?"}
                    </strong>
                    <span style={{ "fontSize": "17px", "lineHeight": "1.5", "color": "var(--texte-2)" }}>
                      {"Non. Commencez par le planning et les devis, ajoutez le reste quand vous voulez."}
                    </span>
                  </div>
                  <div style={{ "padding": "16px 0", "borderTop": "1px solid var(--trait)" }}>
                    <strong style={{ "display": "block", "fontSize": "18px", "fontWeight": "600", "marginBottom": "4px" }}>
                      {"Mes données sont-elles à moi ?"}
                    </strong>
                    <span style={{ "fontSize": "17px", "lineHeight": "1.5", "color": "var(--texte-2)" }}>
                      {"Oui. Vous pouvez tout exporter à tout moment, et elles sont hébergées en France."}
                    </span>
                  </div>
                </div>
              </section>
              {" "}
              <div style={{ "display": "flex", "justifyContent": "flex-end", "padding": "10px 0 70px" }}>
                <a href="#top" onClick={v.go_col} style={{ "display": "inline-flex", "alignItems": "center", "gap": "10px", "minHeight": "56px", "padding": "0 26px", "borderRadius": "16px", "background": "var(--plein)", "color": "var(--sur-plein)", "fontSize": "17px", "fontWeight": "600", "textDecoration": "none" }}>
                  {"Présenter aux collaborateurs "}
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6"></path>
                  </svg>
                </a>
              </div>
              {" "}
            </div>
            {" "}
            </>
          ) : null}
          {" "}
          {v.is_col ? (
            <>
            {" "}
            <div className="sec">
              {" "}
              <section style={{ "padding": "56px 0 28px" }}>
                <p style={{ "margin": "0 0 14px", "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "13px", "letterSpacing": ".14em", "textTransform": "uppercase", "color": "var(--vert)" }}>
                  {"2 · Pour vous, mécaniciens, carrossiers, peintres"}
                </p>
                <h2 style={{ "margin": "0", "fontFamily": "Archivo", "fontWeight": "800", "fontSize": "52px", "lineHeight": "1.06", "letterSpacing": "-.015em", "maxWidth": "900px" }}>
                  {"Votre journée sur votre téléphone, et moins d’allers-retours au bureau."}
                </h2>
                <p style={{ "margin": "18px 0 0", "fontSize": "21px", "lineHeight": "1.55", "color": "var(--texte-2)", "maxWidth": "780px" }}>
                  {"Le responsable vous donne un code d’accès personnel. Vous voyez vos tâches, rien de plus : pas de prix, pas de coordonnées des clients."}
                </p>
              </section>
              {" "}
              <section style={{ "padding": "12px 0 28px" }}>
                <h3 style={{ "margin": "0 0 18px", "fontSize": "15px", "fontWeight": "600", "color": "var(--texte-3)", "textTransform": "uppercase", "letterSpacing": ".08em" }}>
                  {"Ce que ça change"}
                </h3>
                <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(min(100%, 250px), 1fr))", "gap": "16px" }}>
                  <div style={{ "background": "var(--carte)", "border": "1px solid var(--trait)", "borderRadius": "22px", "boxShadow": "0 1px 2px rgba(0,0,0,.03), 0 18px 40px -22px rgba(0,0,0,.18)", "padding": "26px" }}>
                    <span style={{ "width": "54px", "height": "54px", "borderRadius": "16px", "background": "var(--vert-doux)", "color": "var(--vert)", "display": "flex", "alignItems": "center", "justifyContent": "center", "marginBottom": "16px" }}>
                      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M9 6h11M9 12h11M9 18h11"></path>
                        <path d="M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"></path>
                      </svg>
                    </span>
                    <h3 style={{ "margin": "0 0 6px", "fontSize": "21px", "fontWeight": "600" }}>
                      {"Vos tâches du jour"}
                    </h3>
                    <p style={{ "margin": "0", "fontSize": "17px", "lineHeight": "1.5", "color": "var(--texte-2)" }}>
                      {"La voiture, les étapes à faire, dans l’ordre."}
                    </p>
                  </div>
                  <div style={{ "background": "var(--carte)", "border": "1px solid var(--trait)", "borderRadius": "22px", "boxShadow": "0 1px 2px rgba(0,0,0,.03), 0 18px 40px -22px rgba(0,0,0,.18)", "padding": "26px" }}>
                    <span style={{ "width": "54px", "height": "54px", "borderRadius": "16px", "background": "var(--vert-doux)", "color": "var(--vert)", "display": "flex", "alignItems": "center", "justifyContent": "center", "marginBottom": "16px" }}>
                      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="9"></circle>
                        <path d="M12 7v5l3 2"></path>
                      </svg>
                    </span>
                    <h3 style={{ "margin": "0 0 6px", "fontSize": "21px", "fontWeight": "600" }}>
                      {"Pointer en un geste"}
                    </h3>
                    <p style={{ "margin": "0", "fontSize": "17px", "lineHeight": "1.5", "color": "var(--texte-2)" }}>
                      {"Démarrer et arrêter le chrono sur chaque voiture."}
                    </p>
                  </div>
                  <div style={{ "background": "var(--carte)", "border": "1px solid var(--trait)", "borderRadius": "22px", "boxShadow": "0 1px 2px rgba(0,0,0,.03), 0 18px 40px -22px rgba(0,0,0,.18)", "padding": "26px" }}>
                    <span style={{ "width": "54px", "height": "54px", "borderRadius": "16px", "background": "var(--vert-doux)", "color": "var(--vert)", "display": "flex", "alignItems": "center", "justifyContent": "center", "marginBottom": "16px" }}>
                      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M4 8h3l2-3h6l2 3h3v11H4z"></path>
                        <circle cx="12" cy="13" r="3.5"></circle>
                      </svg>
                    </span>
                    <h3 style={{ "margin": "0 0 6px", "fontSize": "21px", "fontWeight": "600" }}>
                      {"Photos depuis le pont"}
                    </h3>
                    <p style={{ "margin": "0", "fontSize": "17px", "lineHeight": "1.5", "color": "var(--texte-2)" }}>
                      {"Elles vont directement dans le dossier de la voiture."}
                    </p>
                  </div>
                  <div style={{ "background": "var(--carte)", "border": "1px solid var(--trait)", "borderRadius": "22px", "boxShadow": "0 1px 2px rgba(0,0,0,.03), 0 18px 40px -22px rgba(0,0,0,.18)", "padding": "26px" }}>
                    <span style={{ "width": "54px", "height": "54px", "borderRadius": "16px", "background": "var(--vert-doux)", "color": "var(--vert)", "display": "flex", "alignItems": "center", "justifyContent": "center", "marginBottom": "16px" }}>
                      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect x="7" y="2" width="10" height="20" rx="2"></rect>
                        <path d="M11 18h2"></path>
                      </svg>
                    </span>
                    <h3 style={{ "margin": "0 0 6px", "fontSize": "21px", "fontWeight": "600" }}>
                      {"Tout sur le téléphone"}
                    </h3>
                    <p style={{ "margin": "0", "fontSize": "17px", "lineHeight": "1.5", "color": "var(--texte-2)" }}>
                      {"Frais, congés et vos documents au même endroit."}
                    </p>
                  </div>
                </div>
              </section>
              {" "}
              <section style={{ "padding": "20px 0", "display": "flex", "flexWrap": "wrap", "gap": "24px", "alignItems": "flex-start" }}>
                {" "}
                <div style={{ "flex": "1 1 520px", "minWidth": "0", "background": "var(--carte)", "border": "1px solid var(--trait)", "borderRadius": "22px", "boxShadow": "0 1px 2px rgba(0,0,0,.03), 0 18px 40px -22px rgba(0,0,0,.18)", "padding": "30px" }}>
                  <h3 style={{ "margin": "0 0 8px", "fontSize": "24px", "fontWeight": "600" }}>
                    {"Une journée avec Atelio"}
                  </h3>
                  <div style={{ "display": "flex", "gap": "18px", "alignItems": "flex-start", "padding": "16px 0", "borderTop": "1px solid var(--trait)" }}>
                    <span style={{ "flex": "none", "minWidth": "92px", "fontFamily": "Archivo", "fontWeight": "700", "fontSize": "20px", "color": "var(--vert)" }}>
                      {"7 h 58"}
                    </span>
                    <span style={{ "fontSize": "18px", "lineHeight": "1.5" }}>
                      {"Vous ouvrez l’appli : Super 5, soudure bas de caisse."}
                    </span>
                  </div>
                  <div style={{ "display": "flex", "gap": "18px", "alignItems": "flex-start", "padding": "16px 0", "borderTop": "1px solid var(--trait)" }}>
                    <span style={{ "flex": "none", "minWidth": "92px", "fontFamily": "Archivo", "fontWeight": "700", "fontSize": "20px", "color": "var(--vert)" }}>
                      {"9 h"}
                    </span>
                    <span style={{ "fontSize": "18px", "lineHeight": "1.5" }}>
                      {"Vous trouvez une pièce percée : 3 photos, le responsable est prévenu."}
                    </span>
                  </div>
                  <div style={{ "display": "flex", "gap": "18px", "alignItems": "flex-start", "padding": "16px 0", "borderTop": "1px solid var(--trait)" }}>
                    <span style={{ "flex": "none", "minWidth": "92px", "fontFamily": "Archivo", "fontWeight": "700", "fontSize": "20px", "color": "var(--vert)" }}>
                      {"12 h"}
                    </span>
                    <span style={{ "fontSize": "18px", "lineHeight": "1.5" }}>
                      {"Vous cochez l’étape terminée, le client voit l’avancement."}
                    </span>
                  </div>
                  <div style={{ "display": "flex", "gap": "18px", "alignItems": "flex-start", "padding": "16px 0", "borderTop": "1px solid var(--trait)" }}>
                    <span style={{ "flex": "none", "minWidth": "92px", "fontFamily": "Archivo", "fontWeight": "700", "fontSize": "20px", "color": "var(--vert)" }}>
                      {"17 h"}
                    </span>
                    <span style={{ "fontSize": "18px", "lineHeight": "1.5" }}>
                      {"Vous arrêtez le pointage, votre semaine est à jour."}
                    </span>
                  </div>
                </div>
                {" "}
                <div style={{ "flex": "1 1 380px", "minWidth": "0", "background": "var(--vert-doux)", "borderRadius": "22px", "padding": "30px" }}>
                  <h3 style={{ "margin": "0 0 18px", "fontSize": "24px", "fontWeight": "600" }}>
                    {"Pour commencer"}
                  </h3>
                  <ol style={{ "margin": "0", "padding": "0", "listStyle": "none", "display": "flex", "flexDirection": "column", "gap": "16px" }}>
                    <li style={{ "display": "flex", "gap": "14px", "alignItems": "flex-start", "fontSize": "18px", "lineHeight": "1.45" }}>
                      <span style={{ "flex": "none", "width": "34px", "height": "34px", "borderRadius": "50%", "background": "var(--plein)", "color": "var(--sur-plein)", "fontWeight": "700", "fontSize": "15px", "display": "flex", "alignItems": "center", "justifyContent": "center" }}>
                        {"1"}
                      </span>
                      <span style={{ "paddingTop": "4px" }}>
                        {"Recevoir votre code d’accès du responsable"}
                      </span>
                    </li>
                    <li style={{ "display": "flex", "gap": "14px", "alignItems": "flex-start", "fontSize": "18px", "lineHeight": "1.45" }}>
                      <span style={{ "flex": "none", "width": "34px", "height": "34px", "borderRadius": "50%", "background": "var(--plein)", "color": "var(--sur-plein)", "fontWeight": "700", "fontSize": "15px", "display": "flex", "alignItems": "center", "justifyContent": "center" }}>
                        {"2"}
                      </span>
                      <span style={{ "paddingTop": "4px" }}>
                        {"Ouvrir Atelio sur votre téléphone et entrer le code"}
                      </span>
                    </li>
                    <li style={{ "display": "flex", "gap": "14px", "alignItems": "flex-start", "fontSize": "18px", "lineHeight": "1.45" }}>
                      <span style={{ "flex": "none", "width": "34px", "height": "34px", "borderRadius": "50%", "background": "var(--plein)", "color": "var(--sur-plein)", "fontWeight": "700", "fontSize": "15px", "display": "flex", "alignItems": "center", "justifyContent": "center" }}>
                        {"3"}
                      </span>
                      <span style={{ "paddingTop": "4px" }}>
                        {"Pointer sur votre première voiture"}
                      </span>
                    </li>
                  </ol>
                </div>
                {" "}
              </section>
              {" "}
              <section style={{ "padding": "20px 0 30px" }}>
                <div style={{ "background": "var(--carte)", "border": "1px solid var(--trait)", "borderRadius": "22px", "boxShadow": "0 1px 2px rgba(0,0,0,.03), 0 18px 40px -22px rgba(0,0,0,.18)", "padding": "30px" }}>
                  <h3 style={{ "margin": "0 0 6px", "fontSize": "24px", "fontWeight": "600" }}>
                    {"Les questions qu’on nous pose"}
                  </h3>
                  <div style={{ "padding": "16px 0", "borderTop": "1px solid var(--trait)" }}>
                    <strong style={{ "display": "block", "fontSize": "18px", "fontWeight": "600", "marginBottom": "4px" }}>
                      {"Est-ce que c’est pour me surveiller ?"}
                    </strong>
                    <span style={{ "fontSize": "17px", "lineHeight": "1.5", "color": "var(--texte-2)" }}>
                      {"Non. Le pointage sert à chiffrer juste et à ne pas sous-facturer votre travail."}
                    </span>
                  </div>
                  <div style={{ "padding": "16px 0", "borderTop": "1px solid var(--trait)" }}>
                    <strong style={{ "display": "block", "fontSize": "18px", "fontWeight": "600", "marginBottom": "4px" }}>
                      {"Et si je n’ai pas de réseau dans l’atelier ?"}
                    </strong>
                    <span style={{ "fontSize": "17px", "lineHeight": "1.5", "color": "var(--texte-2)" }}>
                      {"Les photos et le pointage s’envoient dès que le réseau revient."}
                    </span>
                  </div>
                </div>
              </section>
              {" "}
              <div style={{ "display": "flex", "justifyContent": "flex-end", "padding": "10px 0 70px" }}>
                <a href="#top" onClick={v.go_cli} style={{ "display": "inline-flex", "alignItems": "center", "gap": "10px", "minHeight": "56px", "padding": "0 26px", "borderRadius": "16px", "background": "var(--plein)", "color": "var(--sur-plein)", "fontSize": "17px", "fontWeight": "600", "textDecoration": "none" }}>
                  {"Présenter aux clients "}
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6"></path>
                  </svg>
                </a>
              </div>
              {" "}
            </div>
            {" "}
            </>
          ) : null}
          {" "}
          {v.is_cli ? (
            <>
            {" "}
            <div className="sec">
              {" "}
              <section style={{ "padding": "56px 0 28px" }}>
                <p style={{ "margin": "0 0 14px", "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "13px", "letterSpacing": ".14em", "textTransform": "uppercase", "color": "var(--vert)" }}>
                  {"3 · Pour vous, propriétaire de la voiture"}
                </p>
                <h2 style={{ "margin": "0", "fontFamily": "Archivo", "fontWeight": "800", "fontSize": "52px", "lineHeight": "1.06", "letterSpacing": "-.015em", "maxWidth": "900px" }}>
                  {"Suivez votre voiture à l’atelier, sans avoir à appeler."}
                </h2>
                <p style={{ "margin": "18px 0 0", "fontSize": "21px", "lineHeight": "1.55", "color": "var(--texte-2)", "maxWidth": "780px" }}>
                  {"L’atelier vous envoie un e-mail avec un code de suivi. Votre espace est gratuit, et rien ne se fait sans votre accord."}
                </p>
              </section>
              {" "}
              <section style={{ "padding": "12px 0 28px" }}>
                <h3 style={{ "margin": "0 0 18px", "fontSize": "15px", "fontWeight": "600", "color": "var(--texte-3)", "textTransform": "uppercase", "letterSpacing": ".08em" }}>
                  {"Ce que ça change"}
                </h3>
                <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(min(100%, 250px), 1fr))", "gap": "16px" }}>
                  <div style={{ "background": "var(--carte)", "border": "1px solid var(--trait)", "borderRadius": "22px", "boxShadow": "0 1px 2px rgba(0,0,0,.03), 0 18px 40px -22px rgba(0,0,0,.18)", "padding": "26px" }}>
                    <span style={{ "width": "54px", "height": "54px", "borderRadius": "16px", "background": "var(--vert-doux)", "color": "var(--vert)", "display": "flex", "alignItems": "center", "justifyContent": "center", "marginBottom": "16px" }}>
                      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"></path>
                        <circle cx="12" cy="12" r="3"></circle>
                      </svg>
                    </span>
                    <h3 style={{ "margin": "0 0 6px", "fontSize": "21px", "fontWeight": "600" }}>
                      {"Voir l’avancement"}
                    </h3>
                    <p style={{ "margin": "0", "fontSize": "17px", "lineHeight": "1.5", "color": "var(--texte-2)" }}>
                      {"Les étapes faites, les photos, la date de livraison."}
                    </p>
                  </div>
                  <div style={{ "background": "var(--carte)", "border": "1px solid var(--trait)", "borderRadius": "22px", "boxShadow": "0 1px 2px rgba(0,0,0,.03), 0 18px 40px -22px rgba(0,0,0,.18)", "padding": "26px" }}>
                    <span style={{ "width": "54px", "height": "54px", "borderRadius": "16px", "background": "var(--vert-doux)", "color": "var(--vert)", "display": "flex", "alignItems": "center", "justifyContent": "center", "marginBottom": "16px" }}>
                      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M4 20l4-1 11-11-3-3L5 16z"></path>
                      </svg>
                    </span>
                    <h3 style={{ "margin": "0 0 6px", "fontSize": "21px", "fontWeight": "600" }}>
                      {"Donner votre accord"}
                    </h3>
                    <p style={{ "margin": "0", "fontSize": "17px", "lineHeight": "1.5", "color": "var(--texte-2)" }}>
                      {"Vous validez ou refusez chaque devis et chaque imprévu."}
                    </p>
                  </div>
                  <div style={{ "background": "var(--carte)", "border": "1px solid var(--trait)", "borderRadius": "22px", "boxShadow": "0 1px 2px rgba(0,0,0,.03), 0 18px 40px -22px rgba(0,0,0,.18)", "padding": "26px" }}>
                    <span style={{ "width": "54px", "height": "54px", "borderRadius": "16px", "background": "var(--vert-doux)", "color": "var(--vert)", "display": "flex", "alignItems": "center", "justifyContent": "center", "marginBottom": "16px" }}>
                      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect x="2" y="5" width="20" height="14" rx="2"></rect>
                        <path d="M2 10h20"></path>
                      </svg>
                    </span>
                    <h3 style={{ "margin": "0 0 6px", "fontSize": "21px", "fontWeight": "600" }}>
                      {"Payer en ligne"}
                    </h3>
                    <p style={{ "margin": "0", "fontSize": "17px", "lineHeight": "1.5", "color": "var(--texte-2)" }}>
                      {"Acompte, factures et solde, en carte ou en 3 fois."}
                    </p>
                  </div>
                  <div style={{ "background": "var(--carte)", "border": "1px solid var(--trait)", "borderRadius": "22px", "boxShadow": "0 1px 2px rgba(0,0,0,.03), 0 18px 40px -22px rgba(0,0,0,.18)", "padding": "26px" }}>
                    <span style={{ "width": "54px", "height": "54px", "borderRadius": "16px", "background": "var(--vert-doux)", "color": "var(--vert)", "display": "flex", "alignItems": "center", "justifyContent": "center", "marginBottom": "16px" }}>
                      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"></path>
                        <path d="M10 21h4"></path>
                      </svg>
                    </span>
                    <h3 style={{ "margin": "0 0 6px", "fontSize": "21px", "fontWeight": "600" }}>
                      {"Être prévenu"}
                    </h3>
                    <p style={{ "margin": "0", "fontSize": "17px", "lineHeight": "1.5", "color": "var(--texte-2)" }}>
                      {"Un SMS quand il y a du nouveau ou quand la voiture est prête."}
                    </p>
                  </div>
                </div>
              </section>
              {" "}
              <section style={{ "padding": "20px 0", "display": "flex", "flexWrap": "wrap", "gap": "24px", "alignItems": "flex-start" }}>
                {" "}
                <div style={{ "flex": "1 1 520px", "minWidth": "0", "background": "var(--carte)", "border": "1px solid var(--trait)", "borderRadius": "22px", "boxShadow": "0 1px 2px rgba(0,0,0,.03), 0 18px 40px -22px rgba(0,0,0,.18)", "padding": "30px" }}>
                  <h3 style={{ "margin": "0 0 8px", "fontSize": "24px", "fontWeight": "600" }}>
                    {"Une journée avec Atelio"}
                  </h3>
                  <div style={{ "display": "flex", "gap": "18px", "alignItems": "flex-start", "padding": "16px 0", "borderTop": "1px solid var(--trait)" }}>
                    <span style={{ "flex": "none", "minWidth": "92px", "fontFamily": "Archivo", "fontWeight": "700", "fontSize": "20px", "color": "var(--vert)" }}>
                      {"Lundi"}
                    </span>
                    <span style={{ "fontSize": "18px", "lineHeight": "1.5" }}>
                      {"Vous déposez la voiture : l’état des lieux est signé sur tablette."}
                    </span>
                  </div>
                  <div style={{ "display": "flex", "gap": "18px", "alignItems": "flex-start", "padding": "16px 0", "borderTop": "1px solid var(--trait)" }}>
                    <span style={{ "flex": "none", "minWidth": "92px", "fontFamily": "Archivo", "fontWeight": "700", "fontSize": "20px", "color": "var(--vert)" }}>
                      {"Mercredi"}
                    </span>
                    <span style={{ "fontSize": "18px", "lineHeight": "1.5" }}>
                      {"Photos du bas de caisse et un devis à valider : vous signez en ligne."}
                    </span>
                  </div>
                  <div style={{ "display": "flex", "gap": "18px", "alignItems": "flex-start", "padding": "16px 0", "borderTop": "1px solid var(--trait)" }}>
                    <span style={{ "flex": "none", "minWidth": "92px", "fontFamily": "Archivo", "fontWeight": "700", "fontSize": "20px", "color": "var(--vert)" }}>
                      {"Vendredi"}
                    </span>
                    <span style={{ "fontSize": "18px", "lineHeight": "1.5" }}>
                      {"Les étapes avancent, vous suivez depuis votre canapé."}
                    </span>
                  </div>
                  <div style={{ "display": "flex", "gap": "18px", "alignItems": "flex-start", "padding": "16px 0", "borderTop": "1px solid var(--trait)" }}>
                    <span style={{ "flex": "none", "minWidth": "92px", "fontFamily": "Archivo", "fontWeight": "700", "fontSize": "20px", "color": "var(--vert)" }}>
                      {"Le jour J"}
                    </span>
                    <span style={{ "fontSize": "18px", "lineHeight": "1.5" }}>
                      {"SMS « voiture prête », vous réglez le solde et récupérez la voiture."}
                    </span>
                  </div>
                </div>
                {" "}
                <div style={{ "flex": "1 1 380px", "minWidth": "0", "background": "var(--vert-doux)", "borderRadius": "22px", "padding": "30px" }}>
                  <h3 style={{ "margin": "0 0 18px", "fontSize": "24px", "fontWeight": "600" }}>
                    {"Pour commencer"}
                  </h3>
                  <ol style={{ "margin": "0", "padding": "0", "listStyle": "none", "display": "flex", "flexDirection": "column", "gap": "16px" }}>
                    <li style={{ "display": "flex", "gap": "14px", "alignItems": "flex-start", "fontSize": "18px", "lineHeight": "1.45" }}>
                      <span style={{ "flex": "none", "width": "34px", "height": "34px", "borderRadius": "50%", "background": "var(--plein)", "color": "var(--sur-plein)", "fontWeight": "700", "fontSize": "15px", "display": "flex", "alignItems": "center", "justifyContent": "center" }}>
                        {"1"}
                      </span>
                      <span style={{ "paddingTop": "4px" }}>
                        {"Donner votre e-mail à l’atelier"}
                      </span>
                    </li>
                    <li style={{ "display": "flex", "gap": "14px", "alignItems": "flex-start", "fontSize": "18px", "lineHeight": "1.45" }}>
                      <span style={{ "flex": "none", "width": "34px", "height": "34px", "borderRadius": "50%", "background": "var(--plein)", "color": "var(--sur-plein)", "fontWeight": "700", "fontSize": "15px", "display": "flex", "alignItems": "center", "justifyContent": "center" }}>
                        {"2"}
                      </span>
                      <span style={{ "paddingTop": "4px" }}>
                        {"Ouvrir le lien reçu et entrer votre code de suivi"}
                      </span>
                    </li>
                    <li style={{ "display": "flex", "gap": "14px", "alignItems": "flex-start", "fontSize": "18px", "lineHeight": "1.45" }}>
                      <span style={{ "flex": "none", "width": "34px", "height": "34px", "borderRadius": "50%", "background": "var(--plein)", "color": "var(--sur-plein)", "fontWeight": "700", "fontSize": "15px", "display": "flex", "alignItems": "center", "justifyContent": "center" }}>
                        {"3"}
                      </span>
                      <span style={{ "paddingTop": "4px" }}>
                        {"Pour un nouveau rendez-vous : bouton « Prendre rendez-vous »"}
                      </span>
                    </li>
                  </ol>
                </div>
                {" "}
              </section>
              {" "}
              <section style={{ "padding": "20px 0 30px" }}>
                <div style={{ "background": "var(--carte)", "border": "1px solid var(--trait)", "borderRadius": "22px", "boxShadow": "0 1px 2px rgba(0,0,0,.03), 0 18px 40px -22px rgba(0,0,0,.18)", "padding": "30px" }}>
                  <h3 style={{ "margin": "0 0 6px", "fontSize": "24px", "fontWeight": "600" }}>
                    {"Les questions qu’on nous pose"}
                  </h3>
                  <div style={{ "padding": "16px 0", "borderTop": "1px solid var(--trait)" }}>
                    <strong style={{ "display": "block", "fontSize": "18px", "fontWeight": "600", "marginBottom": "4px" }}>
                      {"Est-ce payant pour moi ?"}
                    </strong>
                    <span style={{ "fontSize": "17px", "lineHeight": "1.5", "color": "var(--texte-2)" }}>
                      {"Non, l’espace client est gratuit."}
                    </span>
                  </div>
                  <div style={{ "padding": "16px 0", "borderTop": "1px solid var(--trait)" }}>
                    <strong style={{ "display": "block", "fontSize": "18px", "fontWeight": "600", "marginBottom": "4px" }}>
                      {"L’atelier peut-il faire des travaux sans me demander ?"}
                    </strong>
                    <span style={{ "fontSize": "17px", "lineHeight": "1.5", "color": "var(--texte-2)" }}>
                      {"Non. Chaque dépense supplémentaire attend votre accord."}
                    </span>
                  </div>
                </div>
              </section>
              {" "}
              <div style={{ "display": "flex", "justifyContent": "flex-end", "padding": "10px 0 70px" }}>
                <a href="/inscription" style={{ "display": "inline-flex", "alignItems": "center", "minHeight": "56px", "padding": "0 26px", "borderRadius": "16px", "background": "var(--laiton)", "color": "var(--sur-plein)", "fontSize": "17px", "fontWeight": "700", "textDecoration": "none" }}>
                  {"Démarrer avec Atelio"}
                </a>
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
      </>
    );
  }
}
