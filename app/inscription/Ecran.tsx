// @ts-nocheck
"use client";
// Écran généré depuis la maquette (maquette/Inscription.html) par scripts/convertir-maquette.mjs.
// On peut maintenant le modifier à la main : c'est du React normal.
import { Fragment } from "react";
import { DCLogic, sx, list } from "@/lib/dc";
import { Mots, Pastille } from "@/components/anime";


class Component extends DCLogic {
constructor(p) { super(p); this.state = { mode: 'up', done: false, tr: { 0: true, 1: true } }; }
renderVals() {
const s = this.state;
const pill = (on) => 'min-height: 42px; padding: 0 20px; border-radius: 24px; border: 0; font-size: 14px; font-weight: 600; background: ' + (on ? 'var(--carte)' : 'transparent') + '; color: ' + (on ? 'var(--vert)' : 'var(--texte-3)') + '; box-shadow: ' + (on ? '0 2px 10px rgba(0,0,0,.12)' : 'none');
const modes = [['up', 'Créer un compte'], ['in', 'Se connecter']].map(([id, l]) => ({ l, on: s.mode === id, style: pill(s.mode === id), go: () => this.setState({ mode: id }) }));
const trades = ['Restauration', 'Carrosserie', 'Mécanique', 'Peinture', 'Sellerie', 'Gardiennage'].map((l, i) => { const on = !!s.tr[i]; return { l, on, bd: on ? '1.5px solid var(--vert-trait)' : '1px solid var(--trait-fort)', bg: on ? 'var(--vert-doux)' : 'var(--carte)', fg: on ? 'var(--vert)' : 'var(--texte-2)', go: () => this.setState({ tr: Object.assign({}, s.tr, { [i]: !on }) }) }; });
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
          <a href="/fonctionnalites-et-tarifs" style={{ "display": "flex", "alignItems": "center", "gap": "12px", "color": "var(--texte)", "textDecoration": "none", "alignSelf": "flex-start" }}>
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
                <Mots>{v.title}</Mots>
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
                  <label style={{ "display": "flex", "gap": "10px", "alignItems": "flex-start", "fontSize": "13px", "lineHeight": "1.5", "color": "var(--texte-2)" }}>
                    <input type="checkbox" defaultChecked style={{ "width": "18px", "height": "18px", "margin": "1px 0 0", "accentColor": "var(--vert)" }} />
                    {"J’accepte les conditions générales et la politique de confidentialité."}
                  </label>
                  {" "}
                  <button type="button" onClick={v.create} style={{ "minHeight": "54px", "borderRadius": "14px", "border": "0", "background": "var(--plein)", "color": "var(--sur-plein)", "fontSize": "16px", "fontWeight": "600" }}>
                    {"Démarrer mes 30 jours gratuits"}
                  </button>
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
                <Mots>{"Bienvenue dans Atelio"}</Mots>
              </h1>
              {" "}
              <p style={{ "margin": "0 0 22px", "fontSize": "16px", "color": "var(--texte-2)" }}>
                {"Votre essai de 30 jours commence. Trois minutes pour configurer votre atelier."}
              </p>
              {" "}
              <div style={{ "display": "flex", "flexDirection": "column", "gap": "10px", "marginBottom": "22px" }}>
                <div style={{ "display": "flex", "alignItems": "center", "gap": "12px", "background": "var(--carte)", "border": "1px solid var(--trait)", "borderRadius": "14px", "padding": "12px 14px", "fontSize": "15px" }}>
                  <span style={{ "width": "28px", "height": "28px", "borderRadius": "50%", "background": "var(--vert-doux)", "color": "var(--vert)", "fontWeight": "700", "fontSize": "13px", "display": "flex", "alignItems": "center", "justifyContent": "center" }}>
                    {"1"}
                  </span>
                  {"Profil, équipements et tarifs de l’atelier"}
                </div>
                <div style={{ "display": "flex", "alignItems": "center", "gap": "12px", "background": "var(--carte)", "border": "1px solid var(--trait)", "borderRadius": "14px", "padding": "12px 14px", "fontSize": "15px" }}>
                  <span style={{ "width": "28px", "height": "28px", "borderRadius": "50%", "background": "var(--vert-doux)", "color": "var(--vert)", "fontWeight": "700", "fontSize": "13px", "display": "flex", "alignItems": "center", "justifyContent": "center" }}>
                    {"2"}
                  </span>
                  {"Inviter vos collaborateurs"}
                </div>
                <div style={{ "display": "flex", "alignItems": "center", "gap": "12px", "background": "var(--carte)", "border": "1px solid var(--trait)", "borderRadius": "14px", "padding": "12px 14px", "fontSize": "15px" }}>
                  <span style={{ "width": "28px", "height": "28px", "borderRadius": "50%", "background": "var(--vert-doux)", "color": "var(--vert)", "fontWeight": "700", "fontSize": "13px", "display": "flex", "alignItems": "center", "justifyContent": "center" }}>
                    {"3"}
                  </span>
                  {"Importer vos clients ou ajouter une voiture"}
                </div>
              </div>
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
        <aside style={{ "flex": "1 1 520px", "minWidth": "0", "margin": "16px", "borderRadius": "32px", "background": "linear-gradient(160deg,var(--vert-doux) 0%,var(--vert-doux) 45%,var(--laiton-doux) 100%)", "position": "relative", "overflow": "hidden", "minHeight": "860px", "padding": "56px 48px", "boxSizing": "border-box" }}>
          {" "}
          <p style={{ "margin": "0 0 10px", "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "12px", "letterSpacing": ".14em", "textTransform": "uppercase", "color": "var(--vert)" }}>
            {"Ce qui vous attend"}
          </p>
          {" "}
          <h2 style={{ "margin": "0", "fontFamily": "Archivo", "fontWeight": "800", "fontSize": "36px", "lineHeight": "1.1", "maxWidth": "460px" }}>
            {"Moins de téléphone, plus de mécanique."}
          </h2>
          {" "}
          {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="image-atelier" src="/atelier/plan/apercu.webp" alt="" style={{ "left": "-6%", "top": "190px", "width": "118%" }} />
          {" "}
          <div style={{ "position": "absolute", "left": "0", "right": "0", "top": "470px", "height": "330px" }}>
            {" "}
            <div className="notif" style={{ "position": "absolute", "left": "48px", "top": "0", "display": "flex", "alignItems": "center", "gap": "12px", "background": "var(--carte)", "border": "1px solid var(--trait)", "borderRadius": "16px", "padding": "12px 16px", "boxShadow": "0 20px 40px -18px rgba(0,0,0,.28)", "minWidth": "230px" }}>
              <span style={{ "width": "38px", "height": "38px", "borderRadius": "12px", "background": "var(--carte)", "color": "var(--texte)", "display": "flex", "alignItems": "center", "justifyContent": "center", "flex": "none" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 6.5a6 6 0 1 0 0 11"></path>
                  <path d="M4 10h9M4 14h9"></path>
                </svg>
              </span>
              <span>
                <strong style={{ "display": "block", "fontSize": "14px", "fontWeight": "600" }}>
                  {"Facture payée"}
                </strong>
                <span style={{ "fontSize": "12px", "color": "var(--texte-3)" }}>
                  {"2 500 € par carte · reçu envoyé"}
                </span>
              </span>
            </div>
            {" "}
            <div className="notif" style={{ "position": "absolute", "right": "48px", "top": "70px", "display": "flex", "alignItems": "center", "gap": "12px", "background": "var(--carte)", "border": "1px solid var(--trait)", "borderRadius": "16px", "padding": "12px 16px", "boxShadow": "0 20px 40px -18px rgba(0,0,0,.28)", "minWidth": "230px" }}>
              <span style={{ "width": "38px", "height": "38px", "borderRadius": "12px", "background": "var(--carte)", "color": "var(--texte)", "display": "flex", "alignItems": "center", "justifyContent": "center", "flex": "none" }}>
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
                <span style={{ "fontSize": "12px", "color": "var(--texte-3)" }}>
                  {"SMS envoyé au client"}
                </span>
              </span>
            </div>
            {" "}
            <div className="notif" style={{ "position": "absolute", "left": "80px", "top": "160px", "display": "flex", "alignItems": "center", "gap": "12px", "background": "var(--carte)", "border": "1px solid var(--trait)", "borderRadius": "16px", "padding": "12px 16px", "boxShadow": "0 20px 40px -18px rgba(0,0,0,.28)", "minWidth": "230px" }}>
              <span style={{ "width": "38px", "height": "38px", "borderRadius": "12px", "background": "var(--carte)", "color": "var(--texte)", "display": "flex", "alignItems": "center", "justifyContent": "center", "flex": "none" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 20l4-1 11-11-3-3L5 16z"></path>
                </svg>
              </span>
              <span>
                <strong style={{ "display": "block", "fontSize": "14px", "fontWeight": "600" }}>
                  {"Devis signé"}
                </strong>
                <span style={{ "fontSize": "12px", "color": "var(--texte-3)" }}>
                  {"acompte reçu en ligne"}
                </span>
              </span>
            </div>
            {" "}
            <div className="notif" style={{ "position": "absolute", "right": "60px", "top": "240px", "display": "flex", "alignItems": "center", "gap": "12px", "background": "var(--carte)", "border": "1px solid var(--trait)", "borderRadius": "16px", "padding": "12px 16px", "boxShadow": "0 20px 40px -18px rgba(0,0,0,.28)", "minWidth": "230px" }}>
              <span style={{ "width": "38px", "height": "38px", "borderRadius": "12px", "background": "var(--carte)", "color": "var(--texte)", "display": "flex", "alignItems": "center", "justifyContent": "center", "flex": "none" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"></path>
                </svg>
              </span>
              <span>
                <strong style={{ "display": "block", "fontSize": "14px", "fontWeight": "600" }}>
                  {"Nouvel avis 5 étoiles"}
                </strong>
                <span style={{ "fontSize": "12px", "color": "var(--texte-3)" }}>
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
