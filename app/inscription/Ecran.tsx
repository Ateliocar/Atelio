// @ts-nocheck
"use client";
// Écran généré depuis la maquette (maquette/Inscription.html) par scripts/convertir-maquette.mjs.
// On peut maintenant le modifier à la main : c'est du React normal.
import { Fragment } from "react";
import { DCLogic, sx, list } from "@/lib/dc";
import { css } from "./styles";

class Component extends DCLogic {
constructor(p) { super(p); this.state = { mode: 'up', done: false, tr: { 0: true, 1: true } }; }
renderVals() {
const s = this.state;
const pill = (on) => 'min-height: 42px; padding: 0 20px; border-radius: 24px; border: 0; font-size: 14px; font-weight: 600; background: ' + (on ? '#FFFFFF' : 'transparent') + '; color: ' + (on ? '#143F2F' : '#5E5A52') + '; box-shadow: ' + (on ? '0 2px 10px rgba(24,36,30,.12)' : 'none');
const modes = [['up', 'Créer un compte'], ['in', 'Se connecter']].map(([id, l]) => ({ l, on: s.mode === id, style: pill(s.mode === id), go: () => this.setState({ mode: id }) }));
const trades = ['Restauration', 'Carrosserie', 'Mécanique', 'Peinture', 'Sellerie', 'Gardiennage'].map((l, i) => { const on = !!s.tr[i]; return { l, on, bd: on ? '1.5px solid #1E5B44' : '1px solid #CFC8BB', bg: on ? '#E6F0EA' : '#FFFFFF', fg: on ? '#143F2F' : '#3D3A35', go: () => this.setState({ tr: Object.assign({}, s.tr, { [i]: !on }) }) }; });
const up = s.mode === 'up';
return { modes, trades, form: !s.done, done: s.done, signup: up, login: !up, title: up ? 'Créez votre atelier' : 'Bon retour', sub: up ? '30 jours pour tout essayer, avec vos vraies voitures.' : 'Connectez-vous à votre espace direction.', create: () => this.setState({ done: true }) };
}
}

export default class Ecran extends Component {
  render() {
    const v: any = this.renderVals() || {};
    return (
      <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className="pg" style={{ "fontFamily": "Inter, system-ui, sans-serif", "color": "#18241E", "background": "#FAF8F4", "minHeight": "100vh", "display": "flex", "flexWrap": "wrap" }}>
        {" "}
        <div style={{ "flex": "1 1 560px", "minWidth": "0", "padding": "32px 56px 48px", "boxSizing": "border-box", "display": "flex", "flexDirection": "column" }}>
          {" "}
          <a href="/fonctionnalites-et-tarifs" style={{ "display": "flex", "alignItems": "center", "gap": "12px", "color": "#18241E", "textDecoration": "none", "alignSelf": "flex-start" }}>
            <svg width="40" height="40" viewBox="0 0 40 40" role="img" aria-label="Atelio" style={{ "flex": "none", "display": "block" }}>
              <circle cx="20" cy="20" r="18" fill="none" stroke="#C9A45C" strokeWidth="2"></circle>
              <path d="M12.5 29 L20 11.5 L27.5 29" fill="none" stroke="#C9A45C" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"></path>
              <path d="M15.6 23.4 Q20 20.6 24.4 23.4" fill="none" stroke="#1E5B44" strokeWidth="2" strokeLinecap="round"></path>
              <circle cx="20" cy="22" r="1.4" fill="#1E5B44"></circle>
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
              <div style={{ "display": "inline-flex", "background": "#F1EDE6", "borderRadius": "30px", "padding": "5px", "marginBottom": "26px" }}>
                {list(v.modes).map((m: any, __i: number) => (
                  <Fragment key={__i}>
                  <button type="button" onClick={m?.go} aria-pressed={m?.on} style={sx(m?.style)}>
                    {m?.l}
                  </button>
                  </Fragment>
                ))}
              </div>
              {" "}
              <h1 style={{ "margin": "0 0 8px", "fontFamily": "Archivo", "fontWeight": "800", "fontSize": "38px", "lineHeight": "1.08" }}>
                {v.title}
              </h1>
              {" "}
              <p style={{ "margin": "0 0 24px", "fontSize": "16px", "color": "#3D3A35" }}>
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
                    <input type="text" defaultValue="Atelier Rétro Mécanique" style={{ "minHeight": "50px", "border": "1px solid #CFC8BB", "borderRadius": "14px", "padding": "0 14px", "fontSize": "15px", "boxSizing": "border-box", "background": "#FFFFFF", "width": "100%" }} />
                  </label>
                  {" "}
                  <div style={{ "display": "grid", "gridTemplateColumns": "1fr 1fr", "gap": "12px" }}>
                    <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                      {"Prénom et nom"}
                      <input type="text" defaultValue="Antoine R." style={{ "minHeight": "50px", "border": "1px solid #CFC8BB", "borderRadius": "14px", "padding": "0 14px", "fontSize": "15px", "boxSizing": "border-box", "background": "#FFFFFF", "width": "100%" }} />
                    </label>
                    <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                      {"Téléphone"}
                      <input type="text" defaultValue="06 •• •• •• 54" style={{ "minHeight": "50px", "border": "1px solid #CFC8BB", "borderRadius": "14px", "padding": "0 14px", "fontSize": "15px", "boxSizing": "border-box", "background": "#FFFFFF", "width": "100%" }} />
                    </label>
                  </div>
                  {" "}
                  <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                    {"E-mail professionnel"}
                    <input type="text" defaultValue="direction@atelier-retro.fr" style={{ "minHeight": "50px", "border": "1px solid #CFC8BB", "borderRadius": "14px", "padding": "0 14px", "fontSize": "15px", "boxSizing": "border-box", "background": "#FFFFFF", "width": "100%" }} />
                  </label>
                  {" "}
                  <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                    {"Mot de passe"}
                    <input type="password" defaultValue="••••••••••" style={{ "minHeight": "50px", "border": "1px solid #CFC8BB", "borderRadius": "14px", "padding": "0 14px", "fontSize": "15px", "boxSizing": "border-box", "background": "#FFFFFF", "width": "100%" }} />
                  </label>
                  {" "}
                  <div>
                    <span style={{ "display": "block", "fontSize": "13px", "fontWeight": "500", "marginBottom": "8px" }}>
                      {"Votre métier (plusieurs choix)"}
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
                  <label style={{ "display": "flex", "gap": "10px", "alignItems": "flex-start", "fontSize": "13px", "lineHeight": "1.5", "color": "#3D3A35" }}>
                    <input type="checkbox" defaultChecked style={{ "width": "18px", "height": "18px", "margin": "1px 0 0", "accentColor": "#1E5B44" }} />
                    {"J’accepte les conditions générales et la politique de confidentialité."}
                  </label>
                  {" "}
                  <button type="button" onClick={v.create} style={{ "minHeight": "54px", "borderRadius": "14px", "border": "0", "background": "#0F3B2C", "color": "#F5F0E4", "fontSize": "16px", "fontWeight": "600" }}>
                    {"Démarrer mes 30 jours gratuits"}
                  </button>
                  {" "}
                  <div style={{ "display": "flex", "flexWrap": "wrap", "gap": "8px 18px", "fontSize": "13px", "color": "#3D3A35" }}>
                    <span style={{ "display": "inline-flex", "alignItems": "center", "gap": "6px" }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1E5B44" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12l5 5 9-10"></path>
                      </svg>
                      {"Sans carte bancaire"}
                    </span>
                    <span style={{ "display": "inline-flex", "alignItems": "center", "gap": "6px" }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1E5B44" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12l5 5 9-10"></path>
                      </svg>
                      {"Sans engagement"}
                    </span>
                    <span style={{ "display": "inline-flex", "alignItems": "center", "gap": "6px" }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1E5B44" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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
                    <input type="text" defaultValue="direction@atelier-retro.fr" style={{ "minHeight": "50px", "border": "1px solid #CFC8BB", "borderRadius": "14px", "padding": "0 14px", "fontSize": "15px", "boxSizing": "border-box", "background": "#FFFFFF", "width": "100%" }} />
                  </label>
                  <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                    {"Mot de passe"}
                    <input type="password" defaultValue="••••••••••" style={{ "minHeight": "50px", "border": "1px solid #CFC8BB", "borderRadius": "14px", "padding": "0 14px", "fontSize": "15px", "boxSizing": "border-box", "background": "#FFFFFF", "width": "100%" }} />
                  </label>
                  <a href="/direction" style={{ "display": "flex", "alignItems": "center", "justifyContent": "center", "minHeight": "54px", "borderRadius": "14px", "background": "#0F3B2C", "color": "#F5F0E4", "fontSize": "16px", "fontWeight": "600", "textDecoration": "none" }}>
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
              <div style={{ "width": "64px", "height": "64px", "borderRadius": "50%", "background": "#E2EDE6", "display": "flex", "alignItems": "center", "justifyContent": "center", "marginBottom": "18px" }}>
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#1E5B44" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12l5 5 9-10"></path>
                </svg>
              </div>
              {" "}
              <h1 style={{ "margin": "0 0 8px", "fontFamily": "Archivo", "fontWeight": "800", "fontSize": "36px" }}>
                {"Bienvenue dans Atelio"}
              </h1>
              {" "}
              <p style={{ "margin": "0 0 22px", "fontSize": "16px", "color": "#3D3A35" }}>
                {"Votre essai de 30 jours commence. Trois minutes pour configurer votre atelier."}
              </p>
              {" "}
              <div style={{ "display": "flex", "flexDirection": "column", "gap": "10px", "marginBottom": "22px" }}>
                <div style={{ "display": "flex", "alignItems": "center", "gap": "12px", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "14px", "padding": "12px 14px", "fontSize": "15px" }}>
                  <span style={{ "width": "28px", "height": "28px", "borderRadius": "50%", "background": "#E6F0EA", "color": "#1E5B44", "fontWeight": "700", "fontSize": "13px", "display": "flex", "alignItems": "center", "justifyContent": "center" }}>
                    {"1"}
                  </span>
                  {"Profil, équipements et tarifs de l’atelier"}
                </div>
                <div style={{ "display": "flex", "alignItems": "center", "gap": "12px", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "14px", "padding": "12px 14px", "fontSize": "15px" }}>
                  <span style={{ "width": "28px", "height": "28px", "borderRadius": "50%", "background": "#E6F0EA", "color": "#1E5B44", "fontWeight": "700", "fontSize": "13px", "display": "flex", "alignItems": "center", "justifyContent": "center" }}>
                    {"2"}
                  </span>
                  {"Inviter vos collaborateurs"}
                </div>
                <div style={{ "display": "flex", "alignItems": "center", "gap": "12px", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "14px", "padding": "12px 14px", "fontSize": "15px" }}>
                  <span style={{ "width": "28px", "height": "28px", "borderRadius": "50%", "background": "#E6F0EA", "color": "#1E5B44", "fontWeight": "700", "fontSize": "13px", "display": "flex", "alignItems": "center", "justifyContent": "center" }}>
                    {"3"}
                  </span>
                  {"Importer vos clients ou ajouter une voiture"}
                </div>
              </div>
              {" "}
              <a href="/creer-mon-garage" style={{ "display": "flex", "alignItems": "center", "justifyContent": "center", "minHeight": "54px", "borderRadius": "14px", "background": "#0F3B2C", "color": "#F5F0E4", "fontSize": "16px", "fontWeight": "600", "textDecoration": "none" }}>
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
        <aside style={{ "flex": "1 1 520px", "minWidth": "0", "margin": "16px", "borderRadius": "32px", "background": "linear-gradient(160deg,#DCEBE2 0%,#EEF4F0 45%,#F1E6CC 100%)", "position": "relative", "overflow": "hidden", "minHeight": "860px", "padding": "56px 48px", "boxSizing": "border-box" }}>
          {" "}
          <p style={{ "margin": "0 0 10px", "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "12px", "letterSpacing": ".14em", "textTransform": "uppercase", "color": "#1E5B44" }}>
            {"Ce qui vous attend"}
          </p>
          {" "}
          <h2 style={{ "margin": "0", "fontFamily": "Archivo", "fontWeight": "800", "fontSize": "36px", "lineHeight": "1.1", "maxWidth": "460px" }}>
            {"Moins de téléphone, plus de mécanique."}
          </h2>
          {" "}
          <div style={{ "position": "absolute", "left": "48px", "right": "48px", "top": "230px", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "20px", "boxShadow": "0 1px 2px rgba(24,36,30,.03), 0 18px 40px -22px rgba(24,36,30,.18)", "padding": "18px" }}>
            <div style={{ "display": "flex", "justifyContent": "space-between", "marginBottom": "12px", "fontSize": "13px" }}>
              <strong>
                {"Atelier · cette semaine"}
              </strong>
              <span style={{ "color": "#5E5A52" }}>
                {"7 voitures"}
              </span>
            </div>
            <div style={{ "display": "flex", "gap": "8px" }}>
              <div style={{ "flex": "1 1 0", "minWidth": "0", "background": "#F6F3EE", "borderRadius": "12px", "padding": "8px", "display": "flex", "flexDirection": "column", "gap": "6px" }}>
                <span style={{ "fontSize": "11px", "fontWeight": "600", "color": "#5E5A52" }}>
                  {"À faire"}
                </span>
                <span style={{ "background": "#FFFFFF", "borderRadius": "8px", "padding": "7px 8px", "fontSize": "11px", "boxShadow": "0 1px 3px rgba(0,0,0,.06)" }}>
                  {"Golf GTI I · moteur"}
                </span>
                <span style={{ "background": "#FFFFFF", "borderRadius": "8px", "padding": "7px 8px", "fontSize": "11px", "boxShadow": "0 1px 3px rgba(0,0,0,.06)" }}>
                  {"R5 Alpine · diagnostic"}
                </span>
              </div>
              <div style={{ "flex": "1 1 0", "minWidth": "0", "background": "#F6F3EE", "borderRadius": "12px", "padding": "8px", "display": "flex", "flexDirection": "column", "gap": "6px" }}>
                <span style={{ "fontSize": "11px", "fontWeight": "600", "color": "#5E5A52" }}>
                  {"En cours"}
                </span>
                <span style={{ "background": "#FFFFFF", "borderRadius": "8px", "padding": "7px 8px", "fontSize": "11px", "boxShadow": "0 1px 3px rgba(0,0,0,.06)" }}>
                  {"Super 5 · bas de caisse"}
                </span>
                <span style={{ "background": "#FFFFFF", "borderRadius": "8px", "padding": "7px 8px", "fontSize": "11px", "boxShadow": "0 1px 3px rgba(0,0,0,.06)" }}>
                  {"2CV · peinture"}
                </span>
              </div>
              <div style={{ "flex": "1 1 0", "minWidth": "0", "background": "#F6F3EE", "borderRadius": "12px", "padding": "8px", "display": "flex", "flexDirection": "column", "gap": "6px" }}>
                <span style={{ "fontSize": "11px", "fontWeight": "600", "color": "#5E5A52" }}>
                  {"Attente pièce"}
                </span>
                <span style={{ "background": "#FFFFFF", "borderRadius": "8px", "padding": "7px 8px", "fontSize": "11px", "boxShadow": "0 1px 3px rgba(0,0,0,.06)" }}>
                  {"205 GTI · culasse"}
                </span>
              </div>
              <div style={{ "flex": "1 1 0", "minWidth": "0", "background": "#F6F3EE", "borderRadius": "12px", "padding": "8px", "display": "flex", "flexDirection": "column", "gap": "6px" }}>
                <span style={{ "fontSize": "11px", "fontWeight": "600", "color": "#5E5A52" }}>
                  {"Prête"}
                </span>
                <span style={{ "background": "#FFFFFF", "borderRadius": "8px", "padding": "7px 8px", "fontSize": "11px", "boxShadow": "0 1px 3px rgba(0,0,0,.06)" }}>
                  {"4L GTL · livraison 16 h"}
                </span>
              </div>
            </div>
          </div>
          {" "}
          <div style={{ "position": "absolute", "left": "0", "right": "0", "top": "470px", "height": "330px" }}>
            {" "}
            <div className="notif" style={{ "position": "absolute", "left": "48px", "top": "0", "display": "flex", "alignItems": "center", "gap": "12px", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "16px", "padding": "12px 16px", "boxShadow": "0 20px 40px -18px rgba(15,59,44,.28)", "minWidth": "230px" }}>
              <span style={{ "width": "38px", "height": "38px", "borderRadius": "12px", "background": "#FFFFFF", "color": "#0F3B2C", "display": "flex", "alignItems": "center", "justifyContent": "center", "flex": "none" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 6.5a6 6 0 1 0 0 11"></path>
                  <path d="M4 10h9M4 14h9"></path>
                </svg>
              </span>
              <span>
                <strong style={{ "display": "block", "fontSize": "14px", "fontWeight": "600" }}>
                  {"Facture payée"}
                </strong>
                <span style={{ "fontSize": "12px", "color": "#5E5A52" }}>
                  {"2 500 € par carte · reçu envoyé"}
                </span>
              </span>
            </div>
            {" "}
            <div className="notif" style={{ "position": "absolute", "right": "48px", "top": "70px", "display": "flex", "alignItems": "center", "gap": "12px", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "16px", "padding": "12px 16px", "boxShadow": "0 20px 40px -18px rgba(15,59,44,.28)", "minWidth": "230px" }}>
              <span style={{ "width": "38px", "height": "38px", "borderRadius": "12px", "background": "#FFFFFF", "color": "#0F3B2C", "display": "flex", "alignItems": "center", "justifyContent": "center", "flex": "none" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 16l1.5-5h11L19 16"></path>
                  <rect x="3" y="16" width="18" height="4" rx="1"></rect>
                  <circle cx="7" cy="20" r="1.4"></circle>
                  <circle cx="17" cy="20" r="1.4"></circle>
                </svg>
              </span>
              <span>
                <strong style={{ "display": "block", "fontSize": "14px", "fontWeight": "600" }}>
                  {"Voiture prête"}
                </strong>
                <span style={{ "fontSize": "12px", "color": "#5E5A52" }}>
                  {"SMS envoyé au client"}
                </span>
              </span>
            </div>
            {" "}
            <div className="notif" style={{ "position": "absolute", "left": "80px", "top": "160px", "display": "flex", "alignItems": "center", "gap": "12px", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "16px", "padding": "12px 16px", "boxShadow": "0 20px 40px -18px rgba(15,59,44,.28)", "minWidth": "230px" }}>
              <span style={{ "width": "38px", "height": "38px", "borderRadius": "12px", "background": "#FFFFFF", "color": "#0F3B2C", "display": "flex", "alignItems": "center", "justifyContent": "center", "flex": "none" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 20l4-1 11-11-3-3L5 16z"></path>
                </svg>
              </span>
              <span>
                <strong style={{ "display": "block", "fontSize": "14px", "fontWeight": "600" }}>
                  {"Devis signé"}
                </strong>
                <span style={{ "fontSize": "12px", "color": "#5E5A52" }}>
                  {"acompte reçu en ligne"}
                </span>
              </span>
            </div>
            {" "}
            <div className="notif" style={{ "position": "absolute", "right": "60px", "top": "240px", "display": "flex", "alignItems": "center", "gap": "12px", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "16px", "padding": "12px 16px", "boxShadow": "0 20px 40px -18px rgba(15,59,44,.28)", "minWidth": "230px" }}>
              <span style={{ "width": "38px", "height": "38px", "borderRadius": "12px", "background": "#FFFFFF", "color": "#0F3B2C", "display": "flex", "alignItems": "center", "justifyContent": "center", "flex": "none" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"></path>
                </svg>
              </span>
              <span>
                <strong style={{ "display": "block", "fontSize": "14px", "fontWeight": "600" }}>
                  {"Nouvel avis 5 étoiles"}
                </strong>
                <span style={{ "fontSize": "12px", "color": "#5E5A52" }}>
                  {"« Suivi parfait, photos à chaque étape »"}
                </span>
              </span>
            </div>
            {" "}
          </div>
          {" "}
        </aside>
        {" "}
      </div>
      </>
    );
  }
}
