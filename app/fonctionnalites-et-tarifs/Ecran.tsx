// @ts-nocheck
"use client";
// Écran généré depuis la maquette (maquette/OffrePro.html) par scripts/convertir-maquette.mjs.
// On peut maintenant le modifier à la main : c'est du React normal.
import { Fragment } from "react";
import { DCLogic, sx, list } from "@/lib/dc";
import { css } from "./styles";

class Component extends DCLogic {
constructor(p) { super(p); this.state = { period: 'm', cookies: true, muted: true }; this.setVid = (el) => {
if (this.io) { this.io.disconnect(); this.io = null; }
this.vid = el; if (!el) return; el.muted = true;
if (typeof IntersectionObserver !== 'undefined') { this.io = new IntersectionObserver((es) => { es.forEach(e => { this.visible = e.isIntersecting && e.intersectionRatio >= 0.45; if (this.visible) { if (this.touched) this.trySound(); const pr = el.play(); if (pr && pr.catch) pr.catch(() => {}); } else if (!el.paused) el.pause(); }); }, { threshold: [0, 0.45, 0.9] }); this.io.observe(el); }
}; }
trySound() {
const v = this.vid; if (!v || !this.state.muted) return;
v.muted = false;
const pr = v.play();
const back = () => { v.muted = true; const q = v.play(); if (q && q.catch) q.catch(() => {}); };
if (pr && pr.then) pr.then(() => { if (v.paused || v.muted) back(); else this.setState({ muted: false }); }).catch(back);
else if (v.paused) back(); else this.setState({ muted: false });
}
componentWillUnmount() { if (this.io) this.io.disconnect(); }
renderVals() {
const pill = (on) => 'min-height: 44px; padding: 0 22px; border-radius: 26px; border: 0; font-size: 15px; font-weight: 600; background: ' + (on ? '#FFFFFF' : 'transparent') + '; color: ' + (on ? '#143F2F' : '#5E5A52') + '; box-shadow: ' + (on ? '0 2px 10px rgba(24,36,30,.12)' : 'none');
const periods = [{ id: 'm', label: 'Mensuel' }, { id: 'a', label: 'Annuel' }].map(p => ({ ...p, on: this.state.period === p.id, style: pill(this.state.period === p.id), pick: () => this.setState({ period: p.id }) }));
return { vidRef: this.setVid, muted: this.state.muted,
hoverVid: () => this.trySound(),
anyClick: () => { this.touched = true; if (this.state.muted && this.vid && this.visible) this.trySound(); },
unmute: () => { if (this.vid) { this.vid.muted = false; this.vid.currentTime = 0; const pr = this.vid.play(); if (pr && pr.catch) pr.catch(() => {}); } this.setState({ muted: false }); },
periods, per: this.state.period === 'a' ? '/ an' : '/ mois', pE: this.state.period === 'a' ? '290' : '29', pP: this.state.period === 'a' ? '590' : '59', pA: this.state.period === 'a' ? '990' : '99', cookies: this.state.cookies, closeCookies: () => this.setState({ cookies: false }) };
}
}

export default class Ecran extends Component {
  render() {
    const v: any = this.renderVals() || {};
    return (
      <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className="pg" onPointerDown={v.anyClick} style={{ "fontFamily": "Inter, system-ui, sans-serif", "color": "#18241E", "background": "#FAF8F4", "minHeight": "100vh" }}>
        {" "}
        <header style={{ "background": "rgba(250,248,244,.88)" }}>
          {" "}
          <div style={{ "maxWidth": "1240px", "margin": "0 auto", "padding": "14px 32px", "display": "flex", "flexWrap": "wrap", "alignItems": "center", "justifyContent": "space-between", "gap": "16px" }}>
            {" "}
            <a href="/" style={{ "display": "flex", "alignItems": "center", "gap": "12px", "color": "#18241E", "textDecoration": "none" }}>
              <svg width="40" height="40" viewBox="0 0 40 40" role="img" aria-label="Atelio" style={{ "flex": "none", "display": "block" }}>
                <circle cx="20" cy="20" r="18" fill="none" stroke="#C9A45C" strokeWidth="2"></circle>
                <path d="M12.5 29 L20 11.5 L27.5 29" fill="none" stroke="#C9A45C" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"></path>
                <path d="M15.6 23.4 Q20 20.6 24.4 23.4" fill="none" stroke="#1E5B44" strokeWidth="2" strokeLinecap="round"></path>
                <circle cx="20" cy="22" r="1.4" fill="#1E5B44"></circle>
              </svg>
              <span style={{ "fontFamily": "Archivo", "fontStretch": "112%", "fontWeight": "700", "fontSize": "19px", "letterSpacing": ".04em", "textTransform": "uppercase" }}>
                {"Atelio"}
              </span>
            </a>
            {" "}
            <nav aria-label="Principale" style={{ "display": "flex", "flexWrap": "wrap", "gap": "26px", "alignItems": "center", "fontSize": "15px" }}>
              {" "}
              <a href="/" style={{ "color": "#3D3A35", "textDecoration": "none" }}>
                {"Présentation"}
              </a>
              <a href="#produit" style={{ "color": "#3D3A35", "textDecoration": "none" }}>
                {"Produit"}
              </a>
              <a href="#efacture" style={{ "color": "#3D3A35", "textDecoration": "none" }}>
                {"Facture électronique"}
              </a>
              <a href="#ateliers" style={{ "color": "#3D3A35", "textDecoration": "none" }}>
                {"Multi-ateliers"}
              </a>
              <a href="#prix" style={{ "color": "#3D3A35", "textDecoration": "none" }}>
                {"Tarifs"}
              </a>
              {" "}
            </nav>
            {" "}
            <div style={{ "display": "flex", "flexWrap": "wrap", "gap": "10px", "alignItems": "center", "fontSize": "15px" }}>
              {" "}
              <a href="/suivi" style={{ "color": "#3D3A35", "textDecoration": "none", "padding": "0 6px" }}>
                {"Espace client"}
              </a>
              {" "}
              <a href="/connexion" style={{ "color": "#18241E", "textDecoration": "none", "padding": "10px 16px", "border": "1px solid #DDD7CC", "borderRadius": "12px", "fontWeight": "600" }}>
                {"Connexion"}
              </a>
              {" "}
              <a className="on-dark" href="/inscription" style={{ "color": "#F5F0E4", "background": "#0F3B2C", "textDecoration": "none", "padding": "11px 18px", "borderRadius": "12px", "fontWeight": "600" }}>
                {"Essai gratuit"}
              </a>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </header>
        {" "}
        <section style={{ "maxWidth": "1240px", "margin": "0 auto", "padding": "56px 32px 24px", "display": "flex", "flexWrap": "wrap", "alignItems": "center", "gap": "40px" }}>
          {" "}
          <div style={{ "flex": "1 1 520px", "minWidth": "0" }}>
            {" "}
            <span style={{ "display": "inline-flex", "alignItems": "center", "gap": "8px", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "30px", "padding": "6px 14px 6px 6px", "fontSize": "13px", "color": "#3D3A35" }}>
              <span style={{ "background": "#C9A45C", "color": "#0F3B2C", "borderRadius": "20px", "padding": "3px 9px", "fontWeight": "700", "fontSize": "12px" }}>
                {"Nouveau"}
              </span>
              {"Prêt pour la facture électronique 2026-2027"}
            </span>
            {" "}
            <h1 style={{ "margin": "20px 0 0", "fontFamily": "Archivo", "fontWeight": "800", "fontSize": "60px", "lineHeight": "1.02", "letterSpacing": "-.02em" }}>
              {"Tout votre atelier, enfin au même endroit."}
            </h1>
            {" "}
            <p style={{ "margin": "18px 0 0", "fontSize": "19px", "lineHeight": "1.6", "color": "#3D3A35", "maxWidth": "560px" }}>
              {"Planning, ordres de réparation, devis signés en ligne, factures conformes, stock et fournisseurs. Vos clients suivent leur voiture, vous gagnez des heures chaque semaine."}
            </p>
            {" "}
            <div style={{ "display": "flex", "flexWrap": "wrap", "gap": "12px", "marginTop": "28px" }}>
              <a href="/inscription" style={{ "display": "inline-flex", "alignItems": "center", "justifyContent": "center", "gap": "8px", "minHeight": "52px", "padding": "0 26px", "borderRadius": "14px", "background": "#0F3B2C", "color": "#F5F0E4", "textDecoration": "none", "fontWeight": "600", "fontSize": "16px" }}>
                {"Démarrer gratuitement "}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6"></path>
                </svg>
              </a>
              <a href="#video" style={{ "display": "inline-flex", "alignItems": "center", "justifyContent": "center", "minHeight": "52px", "padding": "0 22px", "borderRadius": "14px", "border": "1.5px solid #CFC8BB", "background": "#FFFFFF", "color": "#18241E", "textDecoration": "none", "fontWeight": "600", "fontSize": "16px" }}>
                {"Voir la vidéo (1 min)"}
              </a>
            </div>
            {" "}
            <div style={{ "display": "flex", "flexWrap": "wrap", "gap": "10px 22px", "marginTop": "18px", "fontSize": "14px", "color": "#3D3A35" }}>
              <span style={{ "display": "inline-flex", "alignItems": "center", "gap": "8px" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1E5B44" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12l5 5 9-10"></path>
                </svg>
                {"30 jours d’essai offerts"}
              </span>
              <span style={{ "display": "inline-flex", "alignItems": "center", "gap": "8px" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1E5B44" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12l5 5 9-10"></path>
                </svg>
                {"Sans engagement"}
              </span>
              <span style={{ "display": "inline-flex", "alignItems": "center", "gap": "8px" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1E5B44" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12l5 5 9-10"></path>
                </svg>
                {"Support humain en France"}
              </span>
            </div>
            {" "}
          </div>
          {" "}
          <div style={{ "flex": "1 1 460px", "minWidth": "0", "position": "relative", "height": "470px" }}>
            {" "}
            <div style={{ "position": "absolute", "inset": "30px 30px 30px 50px", "background": "linear-gradient(160deg,#DCEBE2,#F1E6CC)", "borderRadius": "32px" }}></div>
            {" "}
            <div style={{ "position": "absolute", "left": "80px", "right": "60px", "top": "70px", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "20px", "boxShadow": "0 1px 2px rgba(24,36,30,.03), 0 18px 40px -22px rgba(24,36,30,.18)", "padding": "18px" }}>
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
            <div className="notif" style={{ "position": "absolute", "left": "0", "top": "14px", "display": "flex", "alignItems": "center", "gap": "12px", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "16px", "padding": "12px 16px", "boxShadow": "0 20px 40px -18px rgba(15,59,44,.28)", "minWidth": "230px" }}>
              <span style={{ "width": "38px", "height": "38px", "borderRadius": "12px", "background": "#E6F0EA", "color": "#0F3B2C", "display": "flex", "alignItems": "center", "justifyContent": "center", "flex": "none" }}>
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
                  {"Patrick L. · 2 500 € par carte"}
                </span>
              </span>
            </div>
            {" "}
            <div className="notif" style={{ "position": "absolute", "right": "0", "top": "200px", "display": "flex", "alignItems": "center", "gap": "12px", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "16px", "padding": "12px 16px", "boxShadow": "0 20px 40px -18px rgba(15,59,44,.28)", "minWidth": "230px" }}>
              <span style={{ "width": "38px", "height": "38px", "borderRadius": "12px", "background": "#F1EBDB", "color": "#0F3B2C", "display": "flex", "alignItems": "center", "justifyContent": "center", "flex": "none" }}>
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
                  {"4L GTL · SMS envoyé au client"}
                </span>
              </span>
            </div>
            {" "}
            <div className="notif" style={{ "position": "absolute", "left": "20px", "bottom": "60px", "display": "flex", "alignItems": "center", "gap": "12px", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "16px", "padding": "12px 16px", "boxShadow": "0 20px 40px -18px rgba(15,59,44,.28)", "minWidth": "230px" }}>
              <span style={{ "width": "38px", "height": "38px", "borderRadius": "12px", "background": "#E6F0EA", "color": "#0F3B2C", "display": "flex", "alignItems": "center", "justifyContent": "center", "flex": "none" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 20l4-1 11-11-3-3L5 16z"></path>
                </svg>
              </span>
              <span>
                <strong style={{ "display": "block", "fontSize": "14px", "fontWeight": "600" }}>
                  {"Devis signé"}
                </strong>
                <span style={{ "fontSize": "12px", "color": "#5E5A52" }}>
                  {"D-118 · acompte de 173 € reçu"}
                </span>
              </span>
            </div>
            {" "}
            <div className="notif" style={{ "position": "absolute", "right": "20px", "bottom": "0", "display": "flex", "alignItems": "center", "gap": "12px", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "16px", "padding": "12px 16px", "boxShadow": "0 20px 40px -18px rgba(15,59,44,.28)", "minWidth": "230px" }}>
              <span style={{ "width": "38px", "height": "38px", "borderRadius": "12px", "background": "#F1EBDB", "color": "#0F3B2C", "display": "flex", "alignItems": "center", "justifyContent": "center", "flex": "none" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="16" rx="2"></rect>
                  <path d="M3 10h18M8 3v4M16 3v4"></path>
                </svg>
              </span>
              <span>
                <strong style={{ "display": "block", "fontSize": "14px", "fontWeight": "600" }}>
                  {"Nouveau rendez-vous"}
                </strong>
                <span style={{ "fontSize": "12px", "color": "#5E5A52" }}>
                  {"R5 Alpine · mar. 15 déc. 9 h"}
                </span>
              </span>
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section aria-label="Connexions" style={{ "maxWidth": "1240px", "margin": "0 auto", "padding": "16px 32px", "overflow": "hidden" }}>
          <p style={{ "margin": "0 0 12px", "fontSize": "13px", "color": "#5E5A52", "textAlign": "center" }}>
            {"Atelio se connecte aux outils que vous utilisez déjà"}
          </p>
          <div style={{ "overflow": "hidden", "maskImage": "linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)" }}>
            <div className="marq">
              <span style={{ "flex": "none", "border": "1px solid #ECE7DE", "background": "#FFFFFF", "borderRadius": "30px", "padding": "9px 16px", "fontSize": "14px", "color": "#3D3A35" }}>
                {"Plateforme de facturation agréée"}
              </span>
              <span style={{ "flex": "none", "border": "1px solid #ECE7DE", "background": "#FFFFFF", "borderRadius": "30px", "padding": "9px 16px", "fontSize": "14px", "color": "#3D3A35" }}>
                {"Paiement par carte"}
              </span>
              <span style={{ "flex": "none", "border": "1px solid #ECE7DE", "background": "#FFFFFF", "borderRadius": "30px", "padding": "9px 16px", "fontSize": "14px", "color": "#3D3A35" }}>
                {"Virement instantané"}
              </span>
              <span style={{ "flex": "none", "border": "1px solid #ECE7DE", "background": "#FFFFFF", "borderRadius": "30px", "padding": "9px 16px", "fontSize": "14px", "color": "#3D3A35" }}>
                {"SMS"}
              </span>
              <span style={{ "flex": "none", "border": "1px solid #ECE7DE", "background": "#FFFFFF", "borderRadius": "30px", "padding": "9px 16px", "fontSize": "14px", "color": "#3D3A35" }}>
                {"E-mail"}
              </span>
              <span style={{ "flex": "none", "border": "1px solid #ECE7DE", "background": "#FFFFFF", "borderRadius": "30px", "padding": "9px 16px", "fontSize": "14px", "color": "#3D3A35" }}>
                {"Agenda en ligne"}
              </span>
              <span style={{ "flex": "none", "border": "1px solid #ECE7DE", "background": "#FFFFFF", "borderRadius": "30px", "padding": "9px 16px", "fontSize": "14px", "color": "#3D3A35" }}>
                {"Signature électronique"}
              </span>
              <span style={{ "flex": "none", "border": "1px solid #ECE7DE", "background": "#FFFFFF", "borderRadius": "30px", "padding": "9px 16px", "fontSize": "14px", "color": "#3D3A35" }}>
                {"Catalogue de pièces"}
              </span>
              <span style={{ "flex": "none", "border": "1px solid #ECE7DE", "background": "#FFFFFF", "borderRadius": "30px", "padding": "9px 16px", "fontSize": "14px", "color": "#3D3A35" }}>
                {"Export comptable"}
              </span>
              <span style={{ "flex": "none", "border": "1px solid #ECE7DE", "background": "#FFFFFF", "borderRadius": "30px", "padding": "9px 16px", "fontSize": "14px", "color": "#3D3A35" }}>
                {"Logiciel de paie"}
              </span>
              <span style={{ "flex": "none", "border": "1px solid #ECE7DE", "background": "#FFFFFF", "borderRadius": "30px", "padding": "9px 16px", "fontSize": "14px", "color": "#3D3A35" }}>
                {"Plateforme de facturation agréée"}
              </span>
              <span style={{ "flex": "none", "border": "1px solid #ECE7DE", "background": "#FFFFFF", "borderRadius": "30px", "padding": "9px 16px", "fontSize": "14px", "color": "#3D3A35" }}>
                {"Paiement par carte"}
              </span>
              <span style={{ "flex": "none", "border": "1px solid #ECE7DE", "background": "#FFFFFF", "borderRadius": "30px", "padding": "9px 16px", "fontSize": "14px", "color": "#3D3A35" }}>
                {"Virement instantané"}
              </span>
              <span style={{ "flex": "none", "border": "1px solid #ECE7DE", "background": "#FFFFFF", "borderRadius": "30px", "padding": "9px 16px", "fontSize": "14px", "color": "#3D3A35" }}>
                {"SMS"}
              </span>
              <span style={{ "flex": "none", "border": "1px solid #ECE7DE", "background": "#FFFFFF", "borderRadius": "30px", "padding": "9px 16px", "fontSize": "14px", "color": "#3D3A35" }}>
                {"E-mail"}
              </span>
              <span style={{ "flex": "none", "border": "1px solid #ECE7DE", "background": "#FFFFFF", "borderRadius": "30px", "padding": "9px 16px", "fontSize": "14px", "color": "#3D3A35" }}>
                {"Agenda en ligne"}
              </span>
              <span style={{ "flex": "none", "border": "1px solid #ECE7DE", "background": "#FFFFFF", "borderRadius": "30px", "padding": "9px 16px", "fontSize": "14px", "color": "#3D3A35" }}>
                {"Signature électronique"}
              </span>
              <span style={{ "flex": "none", "border": "1px solid #ECE7DE", "background": "#FFFFFF", "borderRadius": "30px", "padding": "9px 16px", "fontSize": "14px", "color": "#3D3A35" }}>
                {"Catalogue de pièces"}
              </span>
              <span style={{ "flex": "none", "border": "1px solid #ECE7DE", "background": "#FFFFFF", "borderRadius": "30px", "padding": "9px 16px", "fontSize": "14px", "color": "#3D3A35" }}>
                {"Export comptable"}
              </span>
              <span style={{ "flex": "none", "border": "1px solid #ECE7DE", "background": "#FFFFFF", "borderRadius": "30px", "padding": "9px 16px", "fontSize": "14px", "color": "#3D3A35" }}>
                {"Logiciel de paie"}
              </span>
            </div>
          </div>
        </section>
        {" "}
        <section style={{ "maxWidth": "1240px", "margin": "0 auto", "padding": "18px 32px 0", "display": "flex", "flexWrap": "wrap", "justifyContent": "center", "gap": "8px" }}>
          <span style={{ "borderRadius": "30px", "padding": "8px 14px", "fontSize": "14px", "fontWeight": "600", "background": "#E6F0EA", "color": "#143F2F" }}>
            {"Restauration"}
          </span>
          <span style={{ "borderRadius": "30px", "padding": "8px 14px", "fontSize": "14px", "fontWeight": "600", "background": "#F1EBDB", "color": "#143F2F" }}>
            {"Carrosserie"}
          </span>
          <span style={{ "borderRadius": "30px", "padding": "8px 14px", "fontSize": "14px", "fontWeight": "600", "background": "#E6F0EA", "color": "#143F2F" }}>
            {"Mécanique"}
          </span>
          <span style={{ "borderRadius": "30px", "padding": "8px 14px", "fontSize": "14px", "fontWeight": "600", "background": "#F1EBDB", "color": "#143F2F" }}>
            {"Peinture"}
          </span>
          <span style={{ "borderRadius": "30px", "padding": "8px 14px", "fontSize": "14px", "fontWeight": "600", "background": "#E6F0EA", "color": "#143F2F" }}>
            {"Sellerie"}
          </span>
          <span style={{ "borderRadius": "30px", "padding": "8px 14px", "fontSize": "14px", "fontWeight": "600", "background": "#F1EBDB", "color": "#143F2F" }}>
            {"Préparation"}
          </span>
          <span style={{ "borderRadius": "30px", "padding": "8px 14px", "fontSize": "14px", "fontWeight": "600", "background": "#E6F0EA", "color": "#143F2F" }}>
            {"Gardiennage"}
          </span>
        </section>
        {" "}
        <section id="video" style={{ "maxWidth": "1240px", "margin": "0 auto", "padding": "72px 32px 0" }}>
          {" "}
          <div style={{ "textAlign": "center", "maxWidth": "720px", "margin": "0 auto 26px" }}>
            <p style={{ "margin": "0 0 10px", "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "12px", "letterSpacing": ".14em", "textTransform": "uppercase", "color": "#1E5B44" }}>
              {"Atelio en une minute"}
            </p>
            <h2 style={{ "margin": "0", "fontFamily": "Archivo", "fontWeight": "800", "fontSize": "44px", "lineHeight": "1.08" }}>
              {"Regardez votre futur atelier."}
            </h2>
          </div>
          {" "}
          <div style={{ "background": "linear-gradient(160deg,#DCEBE2,#F1E6CC)", "borderRadius": "36px", "padding": "28px" }}>
            <div style={{ "position": "relative" }}>
              <video ref={v.vidRef} onMouseEnter={v.hoverVid} controls muted loop playsInline preload="auto" poster="/video/atelio-presentation-poster.jpg" aria-label="Vidéo de présentation d’Atelio" style={{ "display": "block", "width": "100%", "aspectRatio": "16 / 9", "borderRadius": "22px", "background": "#0F3B2C", "boxShadow": "0 30px 70px -30px rgba(15,59,44,.45)" }}>
                <source src="/video/atelio-presentation.mp4" type="video/mp4" />
              </video>
              {" "}
              {v.muted ? (
                <>
                <button type="button" onClick={v.unmute} style={{ "position": "absolute", "top": "18px", "right": "18px", "display": "inline-flex", "alignItems": "center", "gap": "10px", "minHeight": "48px", "padding": "0 20px", "borderRadius": "30px", "border": "0", "background": "#C9A45C", "color": "#0F3B2C", "fontSize": "15px", "fontWeight": "700", "boxShadow": "0 10px 30px -10px rgba(0,0,0,.45)" }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 9v6h4l5 4V5L8 9z"></path>
                    <path d="M16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"></path>
                  </svg>
                  {"Activer le son"}
                </button>
                </>
              ) : null}
              {" "}
            </div>
          </div>
          {" "}
        </section>
        {" "}
        <section id="produit" style={{ "maxWidth": "1240px", "margin": "0 auto", "padding": "80px 32px 20px" }}>
          {" "}
          <div style={{ "textAlign": "center", "maxWidth": "720px", "margin": "0 auto 20px" }}>
            <p style={{ "margin": "0 0 10px", "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "12px", "letterSpacing": ".14em", "textTransform": "uppercase", "color": "#1E5B44" }}>
              {"Le produit"}
            </p>
            <h2 style={{ "margin": "0", "fontFamily": "Archivo", "fontWeight": "800", "fontSize": "44px", "lineHeight": "1.08" }}>
              {"Pensé pour l’atelier, pas pour un bureau."}
            </h2>
          </div>
          {" "}
          <div style={{ "display": "flex", "flexWrap": "wrap", "flexDirection": "row", "alignItems": "center", "gap": "48px", "padding": "36px 0" }}>
            {" "}
            <div style={{ "flex": "1 1 380px", "minWidth": "0" }}>
              <p style={{ "margin": "0 0 10px", "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "12px", "letterSpacing": ".14em", "textTransform": "uppercase", "color": "#1E5B44" }}>
                {"Production"}
              </p>
              <h3 style={{ "margin": "0 0 12px", "fontFamily": "Archivo", "fontWeight": "700", "fontSize": "32px", "lineHeight": "1.12" }}>
                {"Chaque voiture, chaque étape, d’un coup d’œil"}
              </h3>
              <p style={{ "margin": "0 0 16px", "fontSize": "17px", "lineHeight": "1.6", "color": "#3D3A35" }}>
                {"Le tableau de l’atelier montre où en est chaque voiture. Glissez une carte d’une colonne à l’autre : le client est prévenu, le planning se met à jour."}
              </p>
              <ul style={{ "margin": "0", "padding": "0", "listStyle": "none", "display": "flex", "flexDirection": "column", "gap": "10px", "fontSize": "15px" }}>
                <li style={{ "display": "flex", "gap": "10px", "alignItems": "flex-start" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1E5B44" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12l5 5 9-10"></path>
                  </svg>
                  <span>
                    {"Planning des ponts, de la cabine et de l’équipe"}
                  </span>
                </li>
                <li style={{ "display": "flex", "gap": "10px", "alignItems": "flex-start" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1E5B44" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12l5 5 9-10"></path>
                  </svg>
                  <span>
                    {"Ordres de réparation et pointage depuis le téléphone"}
                  </span>
                </li>
                <li style={{ "display": "flex", "gap": "10px", "alignItems": "flex-start" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1E5B44" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12l5 5 9-10"></path>
                  </svg>
                  <span>
                    {"Barèmes de temps pour chiffrer en quelques minutes"}
                  </span>
                </li>
              </ul>
            </div>
            {" "}
            <div style={{ "flex": "1 1 460px", "minWidth": "0", "background": "linear-gradient(160deg,#EEF4F0,#F6EFDF)", "borderRadius": "28px", "padding": "32px" }}>
              <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "20px", "boxShadow": "0 1px 2px rgba(24,36,30,.03), 0 18px 40px -22px rgba(24,36,30,.18)", "padding": "20px" }}>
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
            </div>
            {" "}
          </div>
          {" "}
          <div style={{ "display": "flex", "flexWrap": "wrap", "flexDirection": "row-reverse", "alignItems": "center", "gap": "48px", "padding": "36px 0" }}>
            {" "}
            <div style={{ "flex": "1 1 380px", "minWidth": "0" }}>
              <p style={{ "margin": "0 0 10px", "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "12px", "letterSpacing": ".14em", "textTransform": "uppercase", "color": "#1E5B44" }}>
                {"Facturation"}
              </p>
              <h3 style={{ "margin": "0 0 12px", "fontFamily": "Archivo", "fontWeight": "700", "fontSize": "32px", "lineHeight": "1.12" }}>
                {"Devis, factures et avoirs conformes"}
              </h3>
              <p style={{ "margin": "0 0 16px", "fontSize": "17px", "lineHeight": "1.6", "color": "#3D3A35" }}>
                {"Les devis se chiffrent avec vos tarifs et le catalogue de vos fournisseurs. Les factures sont numérotées sans trou et transmises à la plateforme agréée."}
              </p>
              <ul style={{ "margin": "0", "padding": "0", "listStyle": "none", "display": "flex", "flexDirection": "column", "gap": "10px", "fontSize": "15px" }}>
                <li style={{ "display": "flex", "gap": "10px", "alignItems": "flex-start" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1E5B44" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12l5 5 9-10"></path>
                  </svg>
                  <span>
                    {"Signature électronique et acompte en ligne"}
                  </span>
                </li>
                <li style={{ "display": "flex", "gap": "10px", "alignItems": "flex-start" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1E5B44" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12l5 5 9-10"></path>
                  </svg>
                  <span>
                    {"Factures inaltérables, corrections par avoir"}
                  </span>
                </li>
                <li style={{ "display": "flex", "gap": "10px", "alignItems": "flex-start" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1E5B44" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12l5 5 9-10"></path>
                  </svg>
                  <span>
                    {"Export FEC et envoi au comptable en un clic"}
                  </span>
                </li>
              </ul>
            </div>
            {" "}
            <div style={{ "flex": "1 1 460px", "minWidth": "0", "background": "linear-gradient(160deg,#EEF4F0,#F6EFDF)", "borderRadius": "28px", "padding": "32px" }}>
              <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "20px", "boxShadow": "0 1px 2px rgba(24,36,30,.03), 0 18px 40px -22px rgba(24,36,30,.18)", "padding": "20px" }}>
                <div style={{ "display": "flex", "justifyContent": "space-between", "alignItems": "baseline", "marginBottom": "8px" }}>
                  <strong style={{ "fontSize": "15px" }}>
                    {"Facture F-2026-0413"}
                  </strong>
                  <span style={{ "fontSize": "11px", "fontWeight": "600", "background": "#E2EDE6", "color": "#1F4A36", "borderRadius": "20px", "padding": "3px 8px" }}>
                    {"Transmise · plateforme agréée"}
                  </span>
                </div>
                <div style={{ "display": "flex", "justifyContent": "space-between", "fontSize": "12px", "padding": "7px 0", "borderTop": "1px solid #F0ECE4" }}>
                  <span>
                    {"Soudure plancher AR · 6 h T3"}
                  </span>
                  <strong style={{ "fontWeight": "600" }}>
                    {"348,00 €"}
                  </strong>
                </div>
                <div style={{ "display": "flex", "justifyContent": "space-between", "fontSize": "12px", "padding": "7px 0", "borderTop": "1px solid #F0ECE4" }}>
                  <span>
                    {"Tôle de réparation"}
                  </span>
                  <strong style={{ "fontWeight": "600" }}>
                    {"64,00 €"}
                  </strong>
                </div>
                <div style={{ "display": "flex", "justifyContent": "space-between", "fontSize": "12px", "padding": "7px 0", "borderTop": "1px solid #F0ECE4" }}>
                  <span>
                    {"Peinture · ingrédients"}
                  </span>
                  <strong style={{ "fontWeight": "600" }}>
                    {"92,00 €"}
                  </strong>
                </div>
                <div style={{ "display": "flex", "justifyContent": "space-between", "fontSize": "12px", "padding": "7px 0", "borderTop": "1px solid #F0ECE4" }}>
                  <span>
                    {"Cire corps creux"}
                  </span>
                  <strong style={{ "fontWeight": "600" }}>
                    {"14,00 €"}
                  </strong>
                </div>
                <div style={{ "display": "flex", "justifyContent": "space-between", "marginTop": "8px", "fontSize": "14px" }}>
                  <span>
                    {"Total TTC"}
                  </span>
                  <strong>
                    {"621,60 €"}
                  </strong>
                </div>
              </div>
            </div>
            {" "}
          </div>
          {" "}
          <div id="ateliers">
            <div style={{ "display": "flex", "flexWrap": "wrap", "flexDirection": "row", "alignItems": "center", "gap": "48px", "padding": "36px 0" }}>
              {" "}
              <div style={{ "flex": "1 1 380px", "minWidth": "0" }}>
                <p style={{ "margin": "0 0 10px", "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "12px", "letterSpacing": ".14em", "textTransform": "uppercase", "color": "#1E5B44" }}>
                  {"Pilotage"}
                </p>
                <h3 style={{ "margin": "0 0 12px", "fontFamily": "Archivo", "fontWeight": "700", "fontSize": "32px", "lineHeight": "1.12" }}>
                  {"Un ou plusieurs ateliers, un seul tableau de bord"}
                </h3>
                <p style={{ "margin": "0 0 16px", "fontSize": "17px", "lineHeight": "1.6", "color": "#3D3A35" }}>
                  {"Comparez vos ateliers, suivez la rentabilité par voiture et la trésorerie à venir. Chaque atelier garde son équipe, son stock et son planning."}
                </p>
                <ul style={{ "margin": "0", "padding": "0", "listStyle": "none", "display": "flex", "flexDirection": "column", "gap": "10px", "fontSize": "15px" }}>
                  <li style={{ "display": "flex", "gap": "10px", "alignItems": "flex-start" }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1E5B44" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12l5 5 9-10"></path>
                    </svg>
                    <span>
                      {"Indicateurs clés et marge par voiture"}
                    </span>
                  </li>
                  <li style={{ "display": "flex", "gap": "10px", "alignItems": "flex-start" }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1E5B44" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12l5 5 9-10"></path>
                    </svg>
                    <span>
                      {"Variables de paie prêtes pour le comptable"}
                    </span>
                  </li>
                  <li style={{ "display": "flex", "gap": "10px", "alignItems": "flex-start" }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1E5B44" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12l5 5 9-10"></path>
                    </svg>
                    <span>
                      {"Import de vos données depuis votre ancien logiciel"}
                    </span>
                  </li>
                </ul>
              </div>
              {" "}
              <div style={{ "flex": "1 1 460px", "minWidth": "0", "background": "linear-gradient(160deg,#EEF4F0,#F6EFDF)", "borderRadius": "28px", "padding": "32px" }}>
                <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "20px", "boxShadow": "0 1px 2px rgba(24,36,30,.03), 0 18px 40px -22px rgba(24,36,30,.18)", "padding": "20px" }}>
                  <div style={{ "display": "flex", "justifyContent": "space-between", "fontSize": "12px", "marginBottom": "10px" }}>
                    <strong style={{ "fontSize": "14px" }}>
                      {"Chiffre d’affaires par atelier"}
                    </strong>
                    <span style={{ "color": "#5E5A52" }}>
                      {"juil. → déc."}
                    </span>
                  </div>
                  <div style={{ "display": "flex", "gap": "10px" }}>
                    <div style={{ "flex": "1", "display": "flex", "alignItems": "flex-end", "gap": "3px", "height": "120px" }}>
                      <span style={{ "flex": "1", "height": "62%", "background": "#1E5B44", "borderRadius": "4px 4px 0 0" }}></span>
                      <span style={{ "flex": "1", "height": "40%", "background": "#C9A45C", "borderRadius": "4px 4px 0 0" }}></span>
                    </div>
                    <div style={{ "flex": "1", "display": "flex", "alignItems": "flex-end", "gap": "3px", "height": "120px" }}>
                      <span style={{ "flex": "1", "height": "70%", "background": "#1E5B44", "borderRadius": "4px 4px 0 0" }}></span>
                      <span style={{ "flex": "1", "height": "46%", "background": "#C9A45C", "borderRadius": "4px 4px 0 0" }}></span>
                    </div>
                    <div style={{ "flex": "1", "display": "flex", "alignItems": "flex-end", "gap": "3px", "height": "120px" }}>
                      <span style={{ "flex": "1", "height": "58%", "background": "#1E5B44", "borderRadius": "4px 4px 0 0" }}></span>
                      <span style={{ "flex": "1", "height": "38%", "background": "#C9A45C", "borderRadius": "4px 4px 0 0" }}></span>
                    </div>
                    <div style={{ "flex": "1", "display": "flex", "alignItems": "flex-end", "gap": "3px", "height": "120px" }}>
                      <span style={{ "flex": "1", "height": "82%", "background": "#1E5B44", "borderRadius": "4px 4px 0 0" }}></span>
                      <span style={{ "flex": "1", "height": "52%", "background": "#C9A45C", "borderRadius": "4px 4px 0 0" }}></span>
                    </div>
                    <div style={{ "flex": "1", "display": "flex", "alignItems": "flex-end", "gap": "3px", "height": "120px" }}>
                      <span style={{ "flex": "1", "height": "76%", "background": "#1E5B44", "borderRadius": "4px 4px 0 0" }}></span>
                      <span style={{ "flex": "1", "height": "49%", "background": "#C9A45C", "borderRadius": "4px 4px 0 0" }}></span>
                    </div>
                    <div style={{ "flex": "1", "display": "flex", "alignItems": "flex-end", "gap": "3px", "height": "120px" }}>
                      <span style={{ "flex": "1", "height": "90%", "background": "#1E5B44", "borderRadius": "4px 4px 0 0" }}></span>
                      <span style={{ "flex": "1", "height": "58%", "background": "#C9A45C", "borderRadius": "4px 4px 0 0" }}></span>
                    </div>
                  </div>
                  <div style={{ "display": "flex", "gap": "14px", "marginTop": "10px", "fontSize": "12px", "color": "#3D3A35" }}>
                    <span>
                      <span style={{ "display": "inline-block", "width": "10px", "height": "10px", "borderRadius": "3px", "background": "#1E5B44" }}></span>
                      {" Paris 12e"}
                    </span>
                    <span>
                      <span style={{ "display": "inline-block", "width": "10px", "height": "10px", "borderRadius": "3px", "background": "#C9A45C" }}></span>
                      {" Vincennes"}
                    </span>
                  </div>
                </div>
              </div>
              {" "}
            </div>
          </div>
          {" "}
          <div style={{ "display": "flex", "flexWrap": "wrap", "flexDirection": "row-reverse", "alignItems": "center", "gap": "48px", "padding": "36px 0" }}>
            {" "}
            <div style={{ "flex": "1 1 380px", "minWidth": "0" }}>
              <p style={{ "margin": "0 0 10px", "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "12px", "letterSpacing": ".14em", "textTransform": "uppercase", "color": "#1E5B44" }}>
                {"Relation client"}
              </p>
              <h3 style={{ "margin": "0 0 12px", "fontFamily": "Archivo", "fontWeight": "700", "fontSize": "32px", "lineHeight": "1.12" }}>
                {"Vos clients suivent leur voiture sans vous appeler"}
              </h3>
              <p style={{ "margin": "0 0 16px", "fontSize": "17px", "lineHeight": "1.6", "color": "#3D3A35" }}>
                {"Photos, étapes, devis à signer et paiements : tout est dans l’espace client gratuit. Rendez-vous en ligne et rappels automatiques compris."}
              </p>
              <ul style={{ "margin": "0", "padding": "0", "listStyle": "none", "display": "flex", "flexDirection": "column", "gap": "10px", "fontSize": "15px" }}>
                <li style={{ "display": "flex", "gap": "10px", "alignItems": "flex-start" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1E5B44" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12l5 5 9-10"></path>
                  </svg>
                  <span>
                    {"Prise de rendez-vous sur vos créneaux libres"}
                  </span>
                </li>
                <li style={{ "display": "flex", "gap": "10px", "alignItems": "flex-start" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1E5B44" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12l5 5 9-10"></path>
                  </svg>
                  <span>
                    {"SMS « voiture prête » et rappels d’entretien"}
                  </span>
                </li>
                <li style={{ "display": "flex", "gap": "10px", "alignItems": "flex-start" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1E5B44" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12l5 5 9-10"></path>
                  </svg>
                  <span>
                    {"Avis clients après la restitution"}
                  </span>
                </li>
              </ul>
            </div>
            {" "}
            <div style={{ "flex": "1 1 460px", "minWidth": "0", "background": "linear-gradient(160deg,#EEF4F0,#F6EFDF)", "borderRadius": "28px", "padding": "32px" }}>
              <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "20px", "boxShadow": "0 1px 2px rgba(24,36,30,.03), 0 18px 40px -22px rgba(24,36,30,.18)", "padding": "20px" }}>
                <div style={{ "maxWidth": "250px", "margin": "0 auto", "border": "6px solid #18241E", "borderRadius": "28px", "padding": "16px 14px", "background": "#FAF8F4" }}>
                  <div style={{ "fontSize": "11px", "color": "#5E5A52" }}>
                    {"Suivi de votre voiture"}
                  </div>
                  <strong style={{ "display": "block", "fontSize": "15px", "margin": "2px 0 8px" }}>
                    {"Super 5 Baccara"}
                  </strong>
                  <div style={{ "height": "6px", "background": "#ECE7DE", "borderRadius": "6px", "overflow": "hidden", "marginBottom": "8px" }}>
                    <div style={{ "width": "60%", "height": "100%", "background": "#1E5B44" }}></div>
                  </div>
                  <div style={{ "display": "flex", "alignItems": "center", "gap": "10px", "fontSize": "12px", "padding": "5px 0" }}>
                    <span style={{ "width": "14px", "height": "14px", "borderRadius": "50%", "border": "2px solid #1E5B44", "background": "#1E5B44", "flex": "none" }}></span>
                    {"Réception signée"}
                  </div>
                  <div style={{ "display": "flex", "alignItems": "center", "gap": "10px", "fontSize": "12px", "padding": "5px 0" }}>
                    <span style={{ "width": "14px", "height": "14px", "borderRadius": "50%", "border": "2px solid #1E5B44", "background": "#1E5B44", "flex": "none" }}></span>
                    {"Démontage et photos"}
                  </div>
                  <div style={{ "display": "flex", "alignItems": "center", "gap": "10px", "fontSize": "12px", "padding": "5px 0" }}>
                    <span style={{ "width": "14px", "height": "14px", "borderRadius": "50%", "border": "2px solid #1E5B44", "background": "#1E5B44", "flex": "none" }}></span>
                    {"Soudure bas de caisse"}
                  </div>
                  <div style={{ "display": "flex", "alignItems": "center", "gap": "10px", "fontSize": "12px", "padding": "5px 0" }}>
                    <span style={{ "width": "14px", "height": "14px", "borderRadius": "50%", "border": "2px solid #1E5B44", "background": "#FFFFFF", "flex": "none" }}></span>
                    {"Peinture"}
                  </div>
                  <div style={{ "display": "flex", "alignItems": "center", "gap": "10px", "fontSize": "12px", "padding": "5px 0" }}>
                    <span style={{ "width": "14px", "height": "14px", "borderRadius": "50%", "border": "2px solid #1E5B44", "background": "#FFFFFF", "flex": "none" }}></span>
                    {"Restitution"}
                  </div>
                  <div style={{ "marginTop": "8px", "background": "#C9A45C", "color": "#0F3B2C", "textAlign": "center", "borderRadius": "10px", "padding": "8px", "fontSize": "12px", "fontWeight": "700" }}>
                    {"Signer le devis plancher"}
                  </div>
                </div>
              </div>
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section id="efacture" style={{ "padding": "40px 32px" }}>
          <div style={{ "maxWidth": "1240px", "margin": "0 auto", "background": "#EEF4F0", "borderRadius": "36px", "padding": "56px 48px" }}>
            {" "}
            <div style={{ "display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "alignItems": "flex-end", "gap": "24px", "marginBottom": "32px" }}>
              <div style={{ "flex": "1 1 520px" }}>
                <p style={{ "margin": "0 0 10px", "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "12px", "letterSpacing": ".14em", "textTransform": "uppercase", "color": "#1E5B44" }}>
                  {"Facture électronique"}
                </p>
                <h2 style={{ "margin": "0 0 12px", "fontFamily": "Archivo", "fontWeight": "800", "fontSize": "40px", "lineHeight": "1.1" }}>
                  {"La réforme, sans y penser."}
                </h2>
                <p style={{ "margin": "0", "fontSize": "17px", "lineHeight": "1.6", "color": "#3D3A35", "maxWidth": "620px" }}>
                  {"Toutes les entreprises reçoivent déjà leurs factures en électronique. Les PME devront les émettre en 2027. Atelio s’en occupe."}
                </p>
              </div>
              <div style={{ "display": "flex", "flexWrap": "wrap", "gap": "14px", "alignItems": "center" }}>
                <a href="/inscription" style={{ "display": "inline-flex", "alignItems": "center", "justifyContent": "center", "gap": "8px", "minHeight": "52px", "padding": "0 26px", "borderRadius": "14px", "background": "#0F3B2C", "color": "#F5F0E4", "textDecoration": "none", "fontWeight": "600", "fontSize": "16px" }}>
                  {"Essayer Atelio"}
                </a>
                <a href="/direction" style={{ "color": "#1E5B44", "fontWeight": "600" }}>
                  {"Lire le guide de la réforme"}
                </a>
              </div>
            </div>
            {" "}
            <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(260px, 1fr))", "gap": "16px" }}>
              <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "20px", "boxShadow": "0 1px 2px rgba(24,36,30,.03), 0 18px 40px -22px rgba(24,36,30,.18)", "padding": "26px" }}>
                <span style={{ "width": "46px", "height": "46px", "borderRadius": "14px", "background": "#E6F0EA", "color": "#1E5B44", "display": "flex", "alignItems": "center", "justifyContent": "center", "marginBottom": "14px" }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"></path>
                  </svg>
                </span>
                <h3 style={{ "margin": "0 0 8px", "fontSize": "19px", "fontWeight": "600" }}>
                  {"Conforme dès aujourd’hui"}
                </h3>
                <p style={{ "margin": "0", "fontSize": "15px", "lineHeight": "1.55", "color": "#3D3A35" }}>
                  {"Réception des factures fournisseurs active depuis septembre 2026, émission prête pour 2027."}
                </p>
              </div>
              <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "20px", "boxShadow": "0 1px 2px rgba(24,36,30,.03), 0 18px 40px -22px rgba(24,36,30,.18)", "padding": "26px" }}>
                <span style={{ "width": "46px", "height": "46px", "borderRadius": "14px", "background": "#E6F0EA", "color": "#1E5B44", "display": "flex", "alignItems": "center", "justifyContent": "center", "marginBottom": "14px" }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M6 2h9l5 5v15H6z"></path>
                    <path d="M14 2v6h6"></path>
                  </svg>
                </span>
                <h3 style={{ "margin": "0 0 8px", "fontSize": "19px", "fontWeight": "600" }}>
                  {"Rien à ressaisir"}
                </h3>
                <p style={{ "margin": "0", "fontSize": "15px", "lineHeight": "1.55", "color": "#3D3A35" }}>
                  {"Les factures partent vers la plateforme agréée que vous choisissez, les achats arrivent directement dans Atelio."}
                </p>
              </div>
              <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "20px", "boxShadow": "0 1px 2px rgba(24,36,30,.03), 0 18px 40px -22px rgba(24,36,30,.18)", "padding": "26px" }}>
                <span style={{ "width": "46px", "height": "46px", "borderRadius": "14px", "background": "#E6F0EA", "color": "#1E5B44", "display": "flex", "alignItems": "center", "justifyContent": "center", "marginBottom": "14px" }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3 7l9-4 9 4-9 4z"></path>
                    <path d="M3 7v10l9 4 9-4V7"></path>
                  </svg>
                </span>
                <h3 style={{ "margin": "0 0 8px", "fontSize": "19px", "fontWeight": "600" }}>
                  {"Archivées 10 ans"}
                </h3>
                <p style={{ "margin": "0", "fontSize": "15px", "lineHeight": "1.55", "color": "#3D3A35" }}>
                  {"Numérotation continue, journal des modifications, export FEC pour le contrôle fiscal."}
                </p>
              </div>
            </div>
          </div>
        </section>
        {" "}
        <section id="prix" style={{ "maxWidth": "1240px", "margin": "0 auto", "padding": "70px 32px 30px" }}>
          {" "}
          <div style={{ "textAlign": "center", "marginBottom": "30px" }}>
            <p style={{ "margin": "0 0 10px", "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "12px", "letterSpacing": ".14em", "textTransform": "uppercase", "color": "#1E5B44" }}>
              {"Tarifs"}
            </p>
            <h2 style={{ "margin": "0 0 18px", "fontFamily": "Archivo", "fontWeight": "800", "fontSize": "44px" }}>
              {"Simple, sans surprise."}
            </h2>
            {" "}
            <div style={{ "display": "inline-flex", "background": "#F1EDE6", "borderRadius": "30px", "padding": "5px" }}>
              {list(v.periods).map((p: any, __i: number) => (
                <Fragment key={__i}>
                <button type="button" onClick={p?.pick} aria-pressed={p?.on} style={sx(p?.style)}>
                  {p?.label}
                </button>
                </Fragment>
              ))}
            </div>
            {" "}
            <p style={{ "margin": "10px 0 0", "fontSize": "14px", "color": "#1E5B44", "fontWeight": "600" }}>
              {"2 mois offerts en annuel"}
            </p>
          </div>
          {" "}
          <div style={{ "display": "flex", "flexWrap": "wrap", "alignItems": "center", "justifyContent": "space-between", "gap": "16px", "background": "#0F3B2C", "color": "#F5F0E4", "borderRadius": "24px", "padding": "24px 30px", "marginBottom": "22px" }}>
            <div>
              <span style={{ "display": "inline-block", "background": "#C9A45C", "color": "#0F3B2C", "borderRadius": "20px", "padding": "4px 12px", "fontSize": "12px", "fontWeight": "700", "marginBottom": "8px" }}>
                {"Offre de lancement"}
              </span>
              <strong style={{ "display": "block", "fontSize": "22px", "fontWeight": "600" }}>
                {"19,99 € HT par mois, à vie"}
              </strong>
              <span style={{ "fontSize": "15px", "opacity": ".85" }}>
                {"Pour les 100 premiers garages inscrits · formule Pro complète · prix garanti tant que l’abonnement reste actif"}
              </span>
            </div>
            <a href="/inscription" style={{ "display": "inline-flex", "alignItems": "center", "minHeight": "52px", "padding": "0 24px", "borderRadius": "14px", "background": "#C9A45C", "color": "#0F3B2C", "textDecoration": "none", "fontWeight": "700", "fontSize": "16px" }}>
              {"Réserver ma place"}
            </a>
          </div>
          <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(300px, 1fr))", "gap": "20px", "alignItems": "start" }}>
            <div style={{ "position": "relative", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "24px", "padding": "30px", "display": "flex", "flexDirection": "column", "gap": "14px", "boxShadow": "0 18px 40px -24px rgba(24,36,30,.2)" }}>
              <h3 style={{ "margin": "0", "fontSize": "22px", "fontWeight": "600" }}>
                {"Essentiel"}
              </h3>
              <span style={{ "fontSize": "14px", "color": "#5E5A52" }}>
                {"Pour démarrer simplement"}
              </span>
              <div>
                <span style={{ "fontFamily": "Archivo", "fontWeight": "800", "fontSize": "44px" }}>
                  {v.pE}{" €"}
                </span>
                {" "}
                <span style={{ "fontSize": "15px", "color": "#5E5A52" }}>
                  {"HT "}{v.per}
                </span>
              </div>
              <a href="/inscription" style={{ "display": "inline-flex", "alignItems": "center", "justifyContent": "center", "minHeight": "52px", "padding": "0 22px", "borderRadius": "14px", "border": "1.5px solid #CFC8BB", "background": "#FFFFFF", "color": "#18241E", "textDecoration": "none", "fontWeight": "600", "fontSize": "16px" }}>
                {"Commencer l’essai"}
              </a>
              <ul style={{ "margin": "6px 0 0", "padding": "0", "listStyle": "none", "display": "flex", "flexDirection": "column", "gap": "10px", "fontSize": "15px" }}>
                <li style={{ "display": "flex", "gap": "10px", "alignItems": "flex-start" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1E5B44" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12l5 5 9-10"></path>
                  </svg>
                  <span>
                    {"Planning de l’atelier"}
                  </span>
                </li>
                <li style={{ "display": "flex", "gap": "10px", "alignItems": "flex-start" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1E5B44" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12l5 5 9-10"></path>
                  </svg>
                  <span>
                    {"Devis et factures conformes, facture électronique incluse (plateforme agréée)"}
                  </span>
                </li>
                <li style={{ "display": "flex", "gap": "10px", "alignItems": "flex-start" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1E5B44" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12l5 5 9-10"></path>
                  </svg>
                  <span>
                    {"Espace client gratuit"}
                  </span>
                </li>
                <li style={{ "display": "flex", "gap": "10px", "alignItems": "flex-start" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1E5B44" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12l5 5 9-10"></path>
                  </svg>
                  <span>
                    {"Rendez-vous en ligne"}
                  </span>
                </li>
              </ul>
            </div>
            <div style={{ "position": "relative", "background": "#FFFFFF", "border": "2px solid #1E5B44", "borderRadius": "24px", "padding": "30px", "display": "flex", "flexDirection": "column", "gap": "14px", "boxShadow": "0 18px 40px -24px rgba(24,36,30,.2)" }}>
              <span style={{ "position": "absolute", "top": "-13px", "left": "24px", "background": "#C9A45C", "color": "#0F3B2C", "borderRadius": "20px", "padding": "4px 12px", "fontSize": "12px", "fontWeight": "700" }}>
                {"Le plus choisi"}
              </span>
              <h3 style={{ "margin": "0", "fontSize": "22px", "fontWeight": "600" }}>
                {"Pro"}
              </h3>
              <span style={{ "fontSize": "14px", "color": "#5E5A52" }}>
                {"Tout l’atelier dans Atelio"}
              </span>
              <div>
                <span style={{ "fontFamily": "Archivo", "fontWeight": "800", "fontSize": "44px" }}>
                  {v.pP}{" €"}
                </span>
                {" "}
                <span style={{ "fontSize": "15px", "color": "#5E5A52" }}>
                  {"HT "}{v.per}
                </span>
              </div>
              <a href="/inscription" style={{ "display": "inline-flex", "alignItems": "center", "justifyContent": "center", "gap": "8px", "minHeight": "52px", "padding": "0 26px", "borderRadius": "14px", "background": "#0F3B2C", "color": "#F5F0E4", "textDecoration": "none", "fontWeight": "600", "fontSize": "16px" }}>
                {"Commencer l’essai"}
              </a>
              <ul style={{ "margin": "6px 0 0", "padding": "0", "listStyle": "none", "display": "flex", "flexDirection": "column", "gap": "10px", "fontSize": "15px" }}>
                <li style={{ "display": "flex", "gap": "10px", "alignItems": "flex-start" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1E5B44" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12l5 5 9-10"></path>
                  </svg>
                  <span>
                    {"Tout Essentiel, plus :"}
                  </span>
                </li>
                <li style={{ "display": "flex", "gap": "10px", "alignItems": "flex-start" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1E5B44" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12l5 5 9-10"></path>
                  </svg>
                  <span>
                    {"Stock et commandes"}
                  </span>
                </li>
                <li style={{ "display": "flex", "gap": "10px", "alignItems": "flex-start" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1E5B44" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12l5 5 9-10"></path>
                  </svg>
                  <span>
                    {"Fournisseurs reliés et catalogue de pièces"}
                  </span>
                </li>
                <li style={{ "display": "flex", "gap": "10px", "alignItems": "flex-start" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1E5B44" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12l5 5 9-10"></path>
                  </svg>
                  <span>
                    {"SMS et e-mails automatiques"}
                  </span>
                </li>
                <li style={{ "display": "flex", "gap": "10px", "alignItems": "flex-start" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1E5B44" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12l5 5 9-10"></path>
                  </svg>
                  <span>
                    {"Appli mobile des collaborateurs"}
                  </span>
                </li>
              </ul>
            </div>
            <div style={{ "position": "relative", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "24px", "padding": "30px", "display": "flex", "flexDirection": "column", "gap": "14px", "boxShadow": "0 18px 40px -24px rgba(24,36,30,.2)" }}>
              <h3 style={{ "margin": "0", "fontSize": "22px", "fontWeight": "600" }}>
                {"Atelier+"}
              </h3>
              <span style={{ "fontSize": "14px", "color": "#5E5A52" }}>
                {"Pour les ateliers qui grandissent"}
              </span>
              <div>
                <span style={{ "fontFamily": "Archivo", "fontWeight": "800", "fontSize": "44px" }}>
                  {v.pA}{" €"}
                </span>
                {" "}
                <span style={{ "fontSize": "15px", "color": "#5E5A52" }}>
                  {"HT "}{v.per}
                </span>
              </div>
              <a href="/inscription" style={{ "display": "inline-flex", "alignItems": "center", "justifyContent": "center", "minHeight": "52px", "padding": "0 22px", "borderRadius": "14px", "border": "1.5px solid #CFC8BB", "background": "#FFFFFF", "color": "#18241E", "textDecoration": "none", "fontWeight": "600", "fontSize": "16px" }}>
                {"Commencer l’essai"}
              </a>
              <ul style={{ "margin": "6px 0 0", "padding": "0", "listStyle": "none", "display": "flex", "flexDirection": "column", "gap": "10px", "fontSize": "15px" }}>
                <li style={{ "display": "flex", "gap": "10px", "alignItems": "flex-start" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1E5B44" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12l5 5 9-10"></path>
                  </svg>
                  <span>
                    {"Tout Pro, plus :"}
                  </span>
                </li>
                <li style={{ "display": "flex", "gap": "10px", "alignItems": "flex-start" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1E5B44" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12l5 5 9-10"></path>
                  </svg>
                  <span>
                    {"Plusieurs ateliers sous un compte"}
                  </span>
                </li>
                <li style={{ "display": "flex", "gap": "10px", "alignItems": "flex-start" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1E5B44" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12l5 5 9-10"></path>
                  </svg>
                  <span>
                    {"Variables de paie, frais, entretiens"}
                  </span>
                </li>
                <li style={{ "display": "flex", "gap": "10px", "alignItems": "flex-start" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1E5B44" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12l5 5 9-10"></path>
                  </svg>
                  <span>
                    {"Support prioritaire"}
                  </span>
                </li>
                <li style={{ "display": "flex", "gap": "10px", "alignItems": "flex-start" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1E5B44" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12l5 5 9-10"></path>
                  </svg>
                  <span>
                    {"Import accompagné de vos données"}
                  </span>
                </li>
              </ul>
            </div>
          </div>
          {" "}
          <p style={{ "margin": "16px 0 0", "textAlign": "center", "fontSize": "14px", "color": "#5E5A52" }}>
            {"L’espace client reste gratuit pour vos clients. 30 jours d’essai offerts, sans engagement."}
          </p>
        </section>
        {" "}
        <section style={{ "maxWidth": "1240px", "margin": "0 auto", "padding": "50px 32px" }}>
          <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "20px", "boxShadow": "0 1px 2px rgba(24,36,30,.03), 0 18px 40px -22px rgba(24,36,30,.18)", "padding": "40px", "display": "flex", "flexWrap": "wrap", "alignItems": "center", "gap": "36px" }}>
            {" "}
            <div style={{ "flex": "none", "width": "140px", "height": "140px", "borderRadius": "50%", "background": "linear-gradient(160deg,#DCEBE2,#F1E6CC)", "display": "flex", "alignItems": "center", "justifyContent": "center", "color": "#1E5B44" }}>
              <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="9" cy="8" r="3.5"></circle>
                <path d="M2 20c.8-3.5 3.6-5 7-5s6.2 1.5 7 5"></path>
                <path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 15c2 .6 3.4 2.2 4 5"></path>
              </svg>
            </div>
            {" "}
            <div style={{ "flex": "1 1 420px" }}>
              <h2 style={{ "margin": "0 0 10px", "fontFamily": "Archivo", "fontWeight": "800", "fontSize": "32px" }}>
                {"Créé avec des passionnés d’ateliers."}
              </h2>
              <p style={{ "margin": "0 0 16px", "fontSize": "17px", "lineHeight": "1.6", "color": "#3D3A35" }}>
                {"Atelio est né dans le monde des voitures de collection. Une question, une idée ? On vous répond, et vos retours décident des prochaines mises à jour."}
              </p>
              <div style={{ "display": "flex", "flexWrap": "wrap", "gap": "18px", "fontSize": "15px", "fontWeight": "600" }}>
                <a href="#">
                  {"[TÉLÉPHONE]"}
                </a>
                <a href="#">
                  {"[E-MAIL DE CONTACT]"}
                </a>
              </div>
            </div>
            {" "}
          </div>
        </section>
        {" "}
        <section style={{ "padding": "30px 32px 70px" }}>
          <div style={{ "maxWidth": "1240px", "margin": "0 auto", "textAlign": "center", "background": "linear-gradient(160deg,#EEF4F0,#F6EFDF)", "borderRadius": "36px", "padding": "64px 32px" }}>
            {" "}
            <h2 style={{ "margin": "0 0 14px", "fontFamily": "Archivo", "fontWeight": "800", "fontSize": "44px", "lineHeight": "1.08" }}>
              {"Prêt à gagner du temps dès lundi ?"}
            </h2>
            <p style={{ "margin": "0 0 26px", "fontSize": "18px", "color": "#3D3A35" }}>
              {"30 jours offerts, sans carte bancaire. Import de vos données inclus."}
            </p>
            {" "}
            <div style={{ "display": "flex", "flexWrap": "wrap", "gap": "12px", "justifyContent": "center" }}>
              <a href="/inscription" style={{ "display": "inline-flex", "alignItems": "center", "justifyContent": "center", "gap": "8px", "minHeight": "52px", "padding": "0 26px", "borderRadius": "14px", "background": "#0F3B2C", "color": "#F5F0E4", "textDecoration": "none", "fontWeight": "600", "fontSize": "16px" }}>
                {"Démarrer gratuitement"}
              </a>
              <a href="#prix" style={{ "display": "inline-flex", "alignItems": "center", "justifyContent": "center", "minHeight": "52px", "padding": "0 22px", "borderRadius": "14px", "border": "1.5px solid #CFC8BB", "background": "#FFFFFF", "color": "#18241E", "textDecoration": "none", "fontWeight": "600", "fontSize": "16px" }}>
                {"Voir les tarifs"}
              </a>
              <a href="/direction" style={{ "display": "inline-flex", "alignItems": "center", "justifyContent": "center", "minHeight": "52px", "padding": "0 22px", "borderRadius": "14px", "border": "1.5px solid #CFC8BB", "background": "#FFFFFF", "color": "#18241E", "textDecoration": "none", "fontWeight": "600", "fontSize": "16px" }}>
                {"Parler au support"}
              </a>
            </div>
          </div>
        </section>
        {" "}
        <footer style={{ "borderTop": "1px solid #ECE7DE", "background": "#FAF8F4" }}>
          <div style={{ "maxWidth": "1240px", "margin": "0 auto", "padding": "48px 32px 28px", "display": "flex", "flexWrap": "wrap", "gap": "32px" }}>
            {" "}
            <div style={{ "flex": "1 1 260px" }}>
              <div style={{ "display": "flex", "alignItems": "center", "gap": "10px" }}>
                <svg width="40" height="40" viewBox="0 0 40 40" role="img" aria-label="Atelio" style={{ "flex": "none", "display": "block" }}>
                  <circle cx="20" cy="20" r="18" fill="none" stroke="#C9A45C" strokeWidth="2"></circle>
                  <path d="M12.5 29 L20 11.5 L27.5 29" fill="none" stroke="#C9A45C" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"></path>
                  <path d="M15.6 23.4 Q20 20.6 24.4 23.4" fill="none" stroke="#1E5B44" strokeWidth="2" strokeLinecap="round"></path>
                  <circle cx="20" cy="22" r="1.4" fill="#1E5B44"></circle>
                </svg>
                <strong style={{ "fontFamily": "Archivo", "fontSize": "18px", "letterSpacing": ".04em", "textTransform": "uppercase" }}>
                  {"Atelio"}
                </strong>
              </div>
              <p style={{ "margin": "12px 0 0", "fontSize": "14px", "color": "#5E5A52", "maxWidth": "260px" }}>
                {"Le logiciel de gestion des ateliers de voitures de collection."}
              </p>
            </div>
            <div style={{ "flex": "1 1 160px" }}>
              <strong style={{ "display": "block", "marginBottom": "12px", "fontSize": "14px" }}>
                {"Découvrir"}
              </strong>
              <a href="#" style={{ "display": "block", "color": "#5E5A52", "textDecoration": "none", "fontSize": "14px", "padding": "4px 0" }}>
                {"Produit"}
              </a>
              <a href="#" style={{ "display": "block", "color": "#5E5A52", "textDecoration": "none", "fontSize": "14px", "padding": "4px 0" }}>
                {"Facture électronique"}
              </a>
              <a href="#" style={{ "display": "block", "color": "#5E5A52", "textDecoration": "none", "fontSize": "14px", "padding": "4px 0" }}>
                {"Multi-ateliers"}
              </a>
              <a href="#" style={{ "display": "block", "color": "#5E5A52", "textDecoration": "none", "fontSize": "14px", "padding": "4px 0" }}>
                {"Tarifs"}
              </a>
            </div>
            <div style={{ "flex": "1 1 160px" }}>
              <strong style={{ "display": "block", "marginBottom": "12px", "fontSize": "14px" }}>
                {"Solutions"}
              </strong>
              <a href="#" style={{ "display": "block", "color": "#5E5A52", "textDecoration": "none", "fontSize": "14px", "padding": "4px 0" }}>
                {"Restauration"}
              </a>
              <a href="#" style={{ "display": "block", "color": "#5E5A52", "textDecoration": "none", "fontSize": "14px", "padding": "4px 0" }}>
                {"Carrosserie"}
              </a>
              <a href="#" style={{ "display": "block", "color": "#5E5A52", "textDecoration": "none", "fontSize": "14px", "padding": "4px 0" }}>
                {"Mécanique"}
              </a>
              <a href="#" style={{ "display": "block", "color": "#5E5A52", "textDecoration": "none", "fontSize": "14px", "padding": "4px 0" }}>
                {"Sellerie"}
              </a>
            </div>
            <div style={{ "flex": "1 1 160px" }}>
              <strong style={{ "display": "block", "marginBottom": "12px", "fontSize": "14px" }}>
                {"Ressources"}
              </strong>
              <a href="#" style={{ "display": "block", "color": "#5E5A52", "textDecoration": "none", "fontSize": "14px", "padding": "4px 0" }}>
                {"Aide et tutoriels"}
              </a>
              <a href="#" style={{ "display": "block", "color": "#5E5A52", "textDecoration": "none", "fontSize": "14px", "padding": "4px 0" }}>
                {"Guide de la réforme"}
              </a>
              <a href="#" style={{ "display": "block", "color": "#5E5A52", "textDecoration": "none", "fontSize": "14px", "padding": "4px 0" }}>
                {"Annuaire des garages"}
              </a>
              <a href="#" style={{ "display": "block", "color": "#5E5A52", "textDecoration": "none", "fontSize": "14px", "padding": "4px 0" }}>
                {"Contact"}
              </a>
            </div>
            <div style={{ "flex": "1 1 160px" }}>
              <strong style={{ "display": "block", "marginBottom": "12px", "fontSize": "14px" }}>
                {"Informations légales"}
              </strong>
              <a href="#" style={{ "display": "block", "color": "#5E5A52", "textDecoration": "none", "fontSize": "14px", "padding": "4px 0" }}>
                {"Mentions légales"}
              </a>
              <a href="#" style={{ "display": "block", "color": "#5E5A52", "textDecoration": "none", "fontSize": "14px", "padding": "4px 0" }}>
                {"Conditions générales"}
              </a>
              <a href="#" style={{ "display": "block", "color": "#5E5A52", "textDecoration": "none", "fontSize": "14px", "padding": "4px 0" }}>
                {"Confidentialité"}
              </a>
              <a href="#" style={{ "display": "block", "color": "#5E5A52", "textDecoration": "none", "fontSize": "14px", "padding": "4px 0" }}>
                {"Cookies"}
              </a>
            </div>
          </div>
          {" "}
          <div style={{ "maxWidth": "1240px", "margin": "0 auto", "padding": "18px 32px 30px", "borderTop": "1px solid #ECE7DE", "fontSize": "13px", "color": "#5E5A52" }}>
            {"© 2026 Atelio · [RAISON SOCIALE ET ADRESSE DE L’ÉDITEUR]"}
          </div>
        </footer>
        {" "}
        {v.cookies ? (
          <>
          <div role="dialog" aria-label="Cookies" style={{ "position": "fixed", "left": "24px", "bottom": "24px", "maxWidth": "420px", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "18px", "padding": "18px", "boxShadow": "0 24px 60px rgba(15,59,44,.22)", "zIndex": "40", "animation": "popIn .6s cubic-bezier(.34,1.56,.64,1) 1.2s both" }}>
            <p style={{ "margin": "0 0 12px", "fontSize": "14px", "lineHeight": "1.5" }}>
              {"Nous utilisons des cookies de mesure d’audience. Vous choisissez."}
            </p>
            <div style={{ "display": "flex", "gap": "8px", "justifyContent": "flex-end" }}>
              <button type="button" onClick={v.closeCookies} style={{ "minHeight": "42px", "padding": "0 16px", "borderRadius": "12px", "border": "1px solid #CFC8BB", "background": "#FFFFFF", "fontWeight": "600" }}>
                {"Refuser"}
              </button>
              <button type="button" onClick={v.closeCookies} style={{ "minHeight": "42px", "padding": "0 16px", "borderRadius": "12px", "border": "0", "background": "#0F3B2C", "color": "#F5F0E4", "fontWeight": "600" }}>
                {"Accepter"}
              </button>
            </div>
          </div>
          </>
        ) : null}
        {" "}
      </div>
      </>
    );
  }
}
