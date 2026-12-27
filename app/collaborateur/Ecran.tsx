// @ts-nocheck
"use client";
// Écran généré depuis la maquette (maquette/Collaborateur.html) par scripts/convertir-maquette.mjs.
// On peut maintenant le modifier à la main : c'est du React normal.
import { Fragment } from "react";
import { DCLogic, sx, list } from "@/lib/dc";
import { MaSemaine, MesVoitures, MonTravail, prenom } from "@/components/comptoir/MesTravaux";
import { CODES } from "@/lib/atelier/donnees";
import { lireReglages } from "@/lib/atelier/reglages";


class Component extends DCLogic {
constructor(p) { super(p); this.state = { screen: 'code', tab: 'day', clock: 0, code: CODES.samir, erreur: false, tech: 'samir', dossier: null, garage: '', avis: false }; }
componentDidMount() { this.setState({ garage: lireReglages().garage }); }
renderVals() {
const s = this.state;
const CL = [['Pointer mon arrivée', 'var(--laiton)', 'var(--sur-plein)', 'Non pointé'], ['Partir en pause', 'var(--plein)', 'var(--sur-plein)', 'Arrivé à 8 h 12'], ['Reprendre', 'var(--laiton)', 'var(--sur-plein)', 'En pause depuis 12 h'], ['Pointer mon départ', 'var(--plein)', 'var(--sur-plein)', 'Repris à 13 h 30'], ['Journée terminée', 'var(--creux)', 'var(--texte-2)', 'Départ 17 h 30 · 7 h 48']];
const c = CL[s.clock];
const tabs = [['day', 'Aujourd’hui'], ['or', 'Mes travaux'], ['week', 'Ma semaine']].map(([id, l]) => { const on = s.tab === id; return { l, on, col: on ? 'var(--texte)' : 'var(--texte-3)', line: on ? 'var(--laiton)' : 'transparent', go: () => this.setState({ tab: id }) }; });
return {
isCode: s.screen === 'code', isApp: s.screen === 'app', code: s.code, erreur: s.erreur, garage: s.garage, tech: s.tech, dossier: s.dossier, prenom: prenom(s.tech), typeCode: (e) => this.setState({ code: e.target.value.toUpperCase(), erreur: false }),
login: () => { const t = Object.keys(CODES).find((k) => CODES[k] === s.code.trim()); this.setState(t ? { screen: 'app', tech: t, dossier: null } : { erreur: true }); },
openCar: (id) => this.setState({ tab: 'or', dossier: id }),
tab: { day: s.tab === 'day', or: s.tab === 'or', week: s.tab === 'week' }, tabs, back: () => this.setState({ tab: 'day' }),
clockLabel: c[0], clockBg: c[1], clockFg: c[2], clockInfo: c[3], clockCls: s.clock === 0 ? 'live' : '',
clock: () => this.setState({ clock: Math.min(4, s.clock + 1) }),
avis: s.avis, openAvis: () => this.setState({ avis: true }), closeAvis: () => this.setState({ avis: false })
};
}
}

export default class Ecran extends Component {
  render() {
    const v: any = this.renderVals() || {};
    return (
      <>
      <div className="pg nu" style={{ "width": "100%", "maxWidth": "430px", "height": "100dvh", "margin": "0 auto", "boxShadow": "0 0 60px rgba(0,0,0,.12)", "boxSizing": "border-box", "overflow": "hidden", "fontFamily": "Inter, system-ui, sans-serif", "color": "var(--texte)", "background": "var(--creux)", "display": "flex", "flexDirection": "column", "position": "relative" }}>
        {" "}
        {v.isCode ? (
          <>
          {" "}
          <div className="scr" style={{ "flex": "1", "background": "var(--panneau)", "color": "var(--texte)", "padding": "64px 28px 32px", "display": "flex", "flexDirection": "column", "gap": "22px" }}>
            {" "}
            <svg width="64" height="64" viewBox="0 0 40 40" role="img" aria-label="Atelio" style={{ "flex": "none", "display": "block" }}>
              <circle cx="20" cy="20" r="18" fill="none" stroke="var(--laiton)" strokeWidth="2"></circle>
              <path d="M12.5 29 L20 11.5 L27.5 29" fill="none" stroke="var(--laiton)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"></path>
              <path d="M15.6 23.4 Q20 20.6 24.4 23.4" fill="none" stroke="var(--texte)" strokeWidth="2" strokeLinecap="round"></path>
              <circle cx="20" cy="22" r="1.4" fill="var(--creux)"></circle>
            </svg>
            {" "}
            <div>
              <div style={{ "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "30px", "lineHeight": "1.1" }}>
                {v.garage}
              </div>
              <div style={{ "fontSize": "15px", "color": "var(--texte)", "marginTop": "8px" }}>
                {"Entrez le code remis par votre chef d'atelier."}
              </div>
            </div>
            {" "}
            <label style={{ "display": "flex", "flexDirection": "column", "gap": "8px", "fontSize": "13px", "fontWeight": "500", "color": "var(--texte)" }}>
              {"Code d'accès"}
              <input type="text" value={v.code} onChange={v.typeCode} autoComplete="off" style={{ "minHeight": "58px", "border": "1.5px solid var(--vert-trait)", "borderRadius": "10px", "padding": "0 16px", "fontSize": "22px", "letterSpacing": ".12em", "background": "var(--panneau)", "color": "var(--texte)", "fontFamily": "'IBM Plex Mono', monospace", "boxSizing": "border-box" }} />
              {v.erreur ? <span role="alert" style={{ "color": "var(--rouge)", "fontSize": "14px" }}>{"Ce code n’existe pas. Vérifiez-le avec votre chef d’atelier."}</span> : null}
            </label>
            {" "}
            <button type="button" onClick={v.login} style={{ "minHeight": "56px", "borderRadius": "10px", "border": "0", "background": "var(--laiton)", "color": "var(--sur-plein)", "fontSize": "17px", "fontWeight": "700" }}>
              {"Entrer"}
            </button>
            {" "}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/atelier/plan/poste.webp" alt="" style={{ "width": "100%", "borderRadius": "22px", "display": "block" }} />
            {" "}
            <div style={{ "marginTop": "auto", "fontSize": "13px", "color": "var(--texte)", "lineHeight": "1.5" }}>
              {"Code perdu ? Demandez-en un nouveau à la direction. L'ancien est désactivé aussitôt."}
            </div>
            {" "}
          </div>
          {" "}
          </>
        ) : null}
        {" "}
        {v.isApp ? (
          <>
          {" "}
          <header style={{ "background": "var(--panneau)", "color": "var(--texte)", "padding": "18px 20px 16px", "display": "flex", "justifyContent": "space-between", "alignItems": "center" }}>
            {" "}
            <div>
              <div style={{ "fontSize": "12px", "color": "var(--laiton)", "fontFamily": "'IBM Plex Mono', monospace", "letterSpacing": ".1em" }}>
                {"LUNDI 7 DÉC."}
              </div>
              <div style={{ "fontFamily": "Archivo", "fontStretch": "112%", "fontWeight": "800", "fontSize": "22px" }}>
                {"Bonjour "}{v.prenom}
              </div>
            </div>
            {" "}
            <button type="button" onClick={v.openAvis} aria-label="Donner mon avis" style={{ "minHeight": "40px", "padding": "0 12px", "borderRadius": "20px", "border": "1px solid var(--vert-trait)", "background": "transparent", "color": "var(--texte)", "fontSize": "12px", "fontWeight": "600" }}>
              {"Mon avis"}
            </button>
            {" "}
          </header>
          {" "}
          <div style={{ "flex": "1", "overflowY": "auto" }}>
            {" "}
            {v.tab?.day ? (
              <>
              {" "}
              <div className="scr" style={{ "padding": "18px 18px 24px" }}>
                {" "}
                <div style={{ "background": "var(--carte)", "border": "1px solid var(--trait-fort)", "borderRadius": "14px", "padding": "16px", "marginBottom": "18px" }}>
                  {" "}
                  <div style={{ "display": "flex", "justifyContent": "space-between", "alignItems": "center", "marginBottom": "12px" }}>
                    <strong style={{ "fontSize": "15px" }}>
                      {"Pointage"}
                    </strong>
                    <span style={{ "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "13px", "color": "var(--texte-3)" }}>
                      {v.clockInfo}
                    </span>
                  </div>
                  {" "}
                  <button type="button" onClick={v.clock} className={v.clockCls} style={sx(`width: 100%; min-height: 56px; border-radius: 12px; border: 0; background: ${v.clockBg ?? ""}; color: ${v.clockFg ?? ""}; font-size: 17px; font-weight: 700`)}>
                    {v.clockLabel}
                  </button>
                  {" "}
                </div>
                {" "}
                <MesVoitures tech={v.tech} ouvrir={v.openCar} />
                {" "}
              </div>
              {" "}
              </>
            ) : null}
            {" "}
            {v.tab?.or ? <div className="scr"><MonTravail tech={v.tech} id={v.dossier} retour={v.back} /></div> : null}
            {" "}
            {v.tab?.week ? (
              <>
              {" "}
              <div className="scr" style={{ "padding": "18px" }}>
                {" "}
                <MaSemaine tech={v.tech} />
                {" "}
                <button type="button" style={{ "width": "100%", "minHeight": "50px", "marginTop": "8px", "borderRadius": "12px", "border": "1.5px solid var(--vert-trait)", "background": "transparent", "color": "var(--texte)", "fontSize": "15px", "fontWeight": "600" }}>
                  {"Demander un congé"}
                </button>
                {" "}
              </div>
              {" "}
              </>
            ) : null}
            {" "}
          </div>
          {" "}
          <nav aria-label="Navigation" style={{ "display": "grid", "gridTemplateColumns": "repeat(3, minmax(0, 1fr))", "background": "var(--carte)", "borderTop": "1px solid var(--trait-fort)" }}>
            {" "}
            {list(v.tabs).map((t: any, __i: number) => (
              <Fragment key={__i}>
              <button type="button" onClick={t?.go} aria-current={t?.on} style={sx(`min-height: 60px; border: 0; background: none; font-size: 13px; font-weight: 600; color: ${t?.col ?? ""}; border-top: 3px solid ${t?.line ?? ""}`)}>
                {t?.l}
              </button>
              </Fragment>
            ))}
            {" "}
          </nav>
          {" "}
          </>
        ) : null}
        {" "}
        {v.avis ? (
          <>
          {" "}
          <div role="dialog" aria-label="Donner mon avis" style={{ "position": "absolute", "left": "0", "right": "0", "bottom": "0", "background": "var(--carte)", "borderRadius": "18px 18px 0 0", "boxShadow": "0 -12px 40px rgba(0,0,0,.25)", "padding": "20px", "zIndex": "5" }} className="scr">
            {" "}
            <div style={{ "display": "flex", "justifyContent": "space-between", "alignItems": "center" }}>
              <strong>
                {"Votre avis compte"}
              </strong>
              <button type="button" onClick={v.closeAvis} aria-label="Fermer" style={{ "width": "40px", "height": "40px", "border": "0", "background": "none", "fontSize": "18px" }}>
                {"✕"}
              </button>
            </div>
            {" "}
            <textarea rows="3" aria-label="Votre avis" style={{ "width": "100%", "boxSizing": "border-box", "marginTop": "8px", "border": "1.5px solid var(--trait-fort)", "borderRadius": "8px", "padding": "10px", "fontSize": "14px" }} defaultValue={"Pouvoir dicter la note au lieu de l'écrire."} />
            {" "}
            <button type="button" onClick={v.closeAvis} style={{ "marginTop": "10px", "width": "100%", "minHeight": "48px", "borderRadius": "10px", "border": "0", "background": "var(--plein)", "color": "var(--sur-plein)", "fontWeight": "600" }}>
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
