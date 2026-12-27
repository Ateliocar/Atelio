// @ts-nocheck
"use client";
// Écran généré depuis la maquette (maquette/Inscription.html) par scripts/convertir-maquette.mjs.
// On peut maintenant le modifier à la main : c'est du React normal.
import { Fragment } from "react";
import { DCLogic, sx, list } from "@/lib/dc";
import { Pastille } from "@/components/anime";
import AppelDemarrage from "@/components/AppelDemarrage";
import ChoixActivite from "@/components/ChoixActivite";


class Component extends DCLogic {
constructor(p) { super(p); this.state = { mode: 'up', done: false, tr: { 0: true, 1: true } }; }
renderVals() {
const s = this.state;
const pill = (on) => 'min-height: 42px; padding: 0 20px; border-radius: 24px; border: 0; font-size: 14px; font-weight: 600; background: ' + (on ? 'var(--carte)' : 'transparent') + '; color: ' + (on ? 'var(--vert)' : 'var(--texte-3)') + '; box-shadow: ' + (on ? '0 2px 10px rgba(0,0,0,.12)' : 'none');
const modes = [['up', 'Créer un compte'], ['in', 'Se connecter']].map(([id, l]) => ({ l, on: s.mode === id, style: pill(s.mode === id), go: () => this.setState({ mode: id }) }));
const trades = ['Mécanique', 'Carrosserie', 'Restauration', 'Peinture', 'Sellerie', 'Gardiennage'].map((l, i) => { const on = !!s.tr[i]; return { l, on, bd: on ? '1.5px solid var(--vert-trait)' : '1px solid var(--trait-fort)', bg: on ? 'var(--vert-doux)' : 'var(--carte)', fg: on ? 'var(--vert)' : 'var(--texte-2)', go: () => this.setState({ tr: Object.assign({}, s.tr, { [i]: !on }) }) }; });
const up = s.mode === 'up';
return { modes, trades, form: !s.done, done: s.done, signup: up, login: !up, title: up ? 'Créez votre atelier' : 'Bon retour', sub: up ? '30 jours pour tout essayer, avec vos vraies voitures.' : 'Connectez-vous à votre espace direction.', create: () => this.setState({ done: true }) };
}
}

export default class Ecran extends Component {
  render() {
    const v: any = this.renderVals() || {};
    return (
      <>
      <div className="pg" style={{ "fontFamily": "Inter, system-ui, sans-serif", "color": "var(--texte)", "background": "var(--creux)", "minHeight": "100vh", "display": "flex", "flexWrap": "wrap" }}>
        {" "}
        <div style={{ "flex": "1 1 560px", "minWidth": "0", "padding": "32px 56px 48px", "boxSizing": "border-box", "display": "flex", "flexDirection": "column" }}>
          {" "}
          <a href="/" style={{ "display": "flex", "alignItems": "center", "gap": "12px", "color": "var(--texte)", "textDecoration": "none", "alignSelf": "flex-start" }}>
            <svg width="40" height="40" viewBox="0 0 40 40" role="img" aria-label="Atelio" style={{ "flex": "none", "display": "block" }}>
              <circle cx="20" cy="20" r="18" fill="none" stroke="var(--laiton)" strokeWidth="2"></circle>
              <path d="M12.5 29 L20 11.5 L27.5 29" fill="none" stroke="var(--laiton)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"></path>
              <path d="M15.6 23.4 Q20 20.6 24.4 23.4" fill="none" stroke="var(--vert)" strokeWidth="2" strokeLinecap="round"></path>
              <circle cx="20" cy="22" r="1.4" fill="var(--vert)"></circle>
            </svg>
            <span style={{ "fontFamily": "Archivo", "fontWeight": "700", "fontSize": "19px", "letterSpacing": ".04em", "textTransform": "uppercase" }}>
              {"Atelio"}
            </span>
          </a>
          {" "}
          <div style={{ "maxWidth": "460px", "width": "100%", "margin": "48px auto 0" }}>
            {" "}
            {v.form ? (
              <>
              {" "}
              <div data-onglets style={{ "display": "inline-flex", "background": "var(--creux)", "borderRadius": "30px", "padding": "5px", "marginBottom": "26px" }}>
                {list(v.modes).map((m: any, __i: number) => (
                  <Fragment key={__i}>
                  <button type="button" onClick={m?.go} aria-pressed={m?.on} style={sx(m?.style)}>
                    {m?.l}
                  </button>
                  </Fragment>
                ))}<Pastille />
              </div>
              {" "}
              <h1 style={{ "margin": "0 0 8px", "fontFamily": "Archivo", "fontWeight": "800", "fontSize": "38px", "lineHeight": "1.08" }}>
                {v.title}
              </h1>
              {" "}
              <p style={{ "margin": "0 0 24px", "fontSize": "16px", "color": "var(--texte-2)" }}>
                {v.sub}
              </p>
              {" "}
              {v.signup ? (
                <>
                {" "}
                <div style={{ "display": "flex", "flexDirection": "column", "gap": "14px" }}>
                  {" "}
                  <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                    {"Nom de l’atelier"}
                    <input type="text" defaultValue="Atelier Rétro Mécanique" style={{ "minHeight": "50px", "border": "1px solid var(--trait-fort)", "borderRadius": "14px", "padding": "0 14px", "fontSize": "15px", "boxSizing": "border-box", "background": "var(--carte)", "width": "100%" }} />
                  </label>
                  {" "}
                  <div style={{ "display": "grid", "gridTemplateColumns": "1fr 1fr", "gap": "12px" }}>
                    <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                      {"Prénom et nom"}
                      <input type="text" defaultValue="Antoine R." style={{ "minHeight": "50px", "border": "1px solid var(--trait-fort)", "borderRadius": "14px", "padding": "0 14px", "fontSize": "15px", "boxSizing": "border-box", "background": "var(--carte)", "width": "100%" }} />
                    </label>
                    <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                      {"Téléphone"}
                      <input type="text" defaultValue="06 •• •• •• 54" style={{ "minHeight": "50px", "border": "1px solid var(--trait-fort)", "borderRadius": "14px", "padding": "0 14px", "fontSize": "15px", "boxSizing": "border-box", "background": "var(--carte)", "width": "100%" }} />
                    </label>
                  </div>
                  {" "}
                  <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                    {"E-mail professionnel"}
                    <input type="text" defaultValue="direction@atelier-retro.fr" style={{ "minHeight": "50px", "border": "1px solid var(--trait-fort)", "borderRadius": "14px", "padding": "0 14px", "fontSize": "15px", "boxSizing": "border-box", "background": "var(--carte)", "width": "100%" }} />
                  </label>
                  {" "}
                  <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                    {"Mot de passe"}
                    <input type="password" defaultValue="••••••••••" style={{ "minHeight": "50px", "border": "1px solid var(--trait-fort)", "borderRadius": "14px", "padding": "0 14px", "fontSize": "15px", "boxSizing": "border-box", "background": "var(--carte)", "width": "100%" }} />
                  </label>
                  {" "}
                  <div>
                    <span style={{ "display": "block", "fontSize": "13px", "fontWeight": "500", "marginBottom": "8px" }}>
                      {"Votre activité"}
                    </span>
                    <ChoixActivite />
                  </div>
                  {" "}
                  <div>
                    <span style={{ "display": "block", "fontSize": "13px", "fontWeight": "500", "marginBottom": "8px" }}>
                      {"Vos métiers (plusieurs choix)"}
                    </span>
                    <div style={{ "display": "flex", "flexWrap": "wrap", "gap": "8px" }}>
                      {list(v.trades).map((t: any, __i: number) => (
                        <Fragment key={__i}>
                        <button type="button" onClick={t?.go} aria-pressed={t?.on} style={sx(`min-height: 40px; padding: 0 14px; border-radius: 20px; border: ${t?.bd ?? ""}; background: ${t?.bg ?? ""}; color: ${t?.fg ?? ""}; font-size: 14px; font-weight: 600`)}>
                          {t?.l}
                        </button>
                        </Fragment>
                      ))}
                    </div>
                  </div>
                  {" "}
                  <label style={{ "display": "flex", "gap": "10px", "alignItems": "flex-start", "fontSize": "13px", "lineHeight": "1.5", "color": "var(--texte-2)" }}>
                    <input type="checkbox" defaultChecked style={{ "width": "18px", "height": "18px", "margin": "1px 0 0", "accentColor": "var(--vert)" }} />
                    {"J’accepte les conditions générales et la politique de confidentialité."}
                  </label>
                  {" "}
                  <button type="button" onClick={v.create} style={{ "minHeight": "54px", "borderRadius": "14px", "border": "0", "background": "var(--plein)", "color": "var(--sur-plein)", "fontSize": "16px", "fontWeight": "600" }}>
                    {"Démarrer mes 30 jours gratuits"}
                  </button>
                  {" "}
                  <p style={{ "margin": "0", "fontSize": "14px", "lineHeight": "1.5", "color": "var(--texte-2)" }}>
                    {"Après la création du compte, un appel d’environ une heure avec le fondateur d’Atelio permet d’installer le logiciel ensemble."}
                  </p>
                  {" "}
                  <div style={{ "display": "flex", "flexWrap": "wrap", "gap": "8px 18px", "fontSize": "13px", "color": "var(--texte-2)" }}>
                    <span style={{ "display": "inline-flex", "alignItems": "center", "gap": "6px" }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--vert)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12l5 5 9-10"></path>
                      </svg>
                      {"Sans carte bancaire"}
                    </span>
                    <span style={{ "display": "inline-flex", "alignItems": "center", "gap": "6px" }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--vert)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12l5 5 9-10"></path>
                      </svg>
                      {"Sans engagement"}
                    </span>
                    <span style={{ "display": "inline-flex", "alignItems": "center", "gap": "6px" }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--vert)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12l5 5 9-10"></path>
                      </svg>
                      {"Import de vos données offert"}
                    </span>
                  </div>
                  {" "}
                </div>
                {" "}
                </>
              ) : null}
              {" "}
              {v.login ? (
                <>
                {" "}
                <div style={{ "display": "flex", "flexDirection": "column", "gap": "14px" }}>
                  <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                    {"E-mail"}
                    <input type="text" defaultValue="direction@atelier-retro.fr" style={{ "minHeight": "50px", "border": "1px solid var(--trait-fort)", "borderRadius": "14px", "padding": "0 14px", "fontSize": "15px", "boxSizing": "border-box", "background": "var(--carte)", "width": "100%" }} />
                  </label>
                  <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                    {"Mot de passe"}
                    <input type="password" defaultValue="••••••••••" style={{ "minHeight": "50px", "border": "1px solid var(--trait-fort)", "borderRadius": "14px", "padding": "0 14px", "fontSize": "15px", "boxSizing": "border-box", "background": "var(--carte)", "width": "100%" }} />
                  </label>
                  <a href="/direction" style={{ "display": "flex", "alignItems": "center", "justifyContent": "center", "minHeight": "54px", "borderRadius": "14px", "background": "var(--plein)", "color": "var(--sur-plein)", "fontSize": "16px", "fontWeight": "600", "textDecoration": "none" }}>
                    {"Se connecter"}
                  </a>
                  <a href="/connexion" style={{ "fontSize": "14px", "textAlign": "center" }}>
                    {"Collaborateur ou client ? Choisir mon espace"}
                  </a>
                </div>
                {" "}
                </>
              ) : null}
              {" "}
              </>
            ) : null}
            {" "}
            {v.done ? (
              <>
              {" "}
              <div style={{ "width": "64px", "height": "64px", "borderRadius": "50%", "background": "var(--vert-doux)", "display": "flex", "alignItems": "center", "justifyContent": "center", "marginBottom": "18px" }}>
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="var(--vert)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12l5 5 9-10"></path>
                </svg>
              </div>
              {" "}
              <h1 style={{ "margin": "0 0 8px", "fontFamily": "Archivo", "fontWeight": "800", "fontSize": "36px" }}>
                {"Bienvenue dans Atelio"}
              </h1>
              {" "}
              <p style={{ "margin": "0 0 22px", "fontSize": "16px", "color": "var(--texte-2)" }}>
                {"Votre essai de 30 jours commence."}
              </p>
              {" "}
              <div style={{ "marginBottom": "26px" }}><AppelDemarrage /></div>
              {" "}
              <a href="/creer-mon-garage" style={{ "display": "flex", "alignItems": "center", "justifyContent": "center", "minHeight": "54px", "borderRadius": "14px", "background": "var(--plein)", "color": "var(--sur-plein)", "fontSize": "16px", "fontWeight": "600", "textDecoration": "none" }}>
                {"Configurer mon atelier"}
              </a>
              {" "}
              </>
            ) : null}
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        {" "}
      </div>
      </>
    );
  }
}
