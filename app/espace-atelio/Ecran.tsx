// @ts-nocheck
"use client";
// Écran généré depuis la maquette (maquette/AdminAtelio.html) par scripts/convertir-maquette.mjs.
// On peut maintenant le modifier à la main : c'est du React normal.
import { Fragment } from "react";
import { DCLogic, sx, list } from "@/lib/dc";
import { css } from "./styles";

class Component extends DCLogic {
renderVals() { return {}; }
}

export default class Ecran extends Component {
  render() {
    const v: any = this.renderVals() || {};
    return (
      <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className="pg" style={{ "fontFamily": "Inter, system-ui, sans-serif", "color": "#18241E", "background": "#FAF8F4", "minHeight": "100vh" }}>
        {" "}
        <header style={{ "background": "rgba(250,248,244,.88)" }}>
          <div style={{ "maxWidth": "1240px", "margin": "0 auto", "padding": "14px 32px", "display": "flex", "flexWrap": "wrap", "alignItems": "center", "justifyContent": "space-between", "gap": "16px" }}>
            {" "}
            <a href="/" style={{ "display": "flex", "alignItems": "center", "gap": "12px", "color": "#18241E", "textDecoration": "none" }}>
              <svg width="40" height="40" viewBox="0 0 40 40" role="img" aria-label="Atelio" style={{ "flex": "none", "display": "block" }}>
                <circle cx="20" cy="20" r="18" fill="none" stroke="#C9A45C" strokeWidth="2"></circle>
                <path d="M12.5 29 L20 11.5 L27.5 29" fill="none" stroke="#C9A45C" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"></path>
                <path d="M15.6 23.4 Q20 20.6 24.4 23.4" fill="none" stroke="#1E5B44" strokeWidth="2" strokeLinecap="round"></path>
                <circle cx="20" cy="22" r="1.4" fill="#1E5B44"></circle>
              </svg>
              <span style={{ "fontFamily": "Archivo", "fontWeight": "700", "fontSize": "19px", "letterSpacing": ".04em", "textTransform": "uppercase" }}>
                {"Atelio"}
              </span>
              <span className="on-dark" style={{ "background": "#0F3B2C", "color": "#F5F0E4", "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "11px", "padding": "4px 8px", "borderRadius": "20px", "letterSpacing": ".1em" }}>
                {"ADMINISTRATION"}
              </span>
            </a>
            {" "}
            <span style={{ "fontSize": "14px", "color": "#5E5A52" }}>
              {"Vue réservée à l’équipe Atelio"}
            </span>
            {" "}
          </div>
        </header>
        {" "}
        <main style={{ "maxWidth": "1240px", "margin": "0 auto", "padding": "36px 32px 80px" }}>
          {" "}
          <h1 style={{ "margin": "0 0 6px", "fontFamily": "Archivo", "fontWeight": "800", "fontSize": "38px" }}>
            {"Satisfaction des garages abonnés"}
          </h1>
          {" "}
          <p style={{ "margin": "0 0 22px", "fontSize": "16px", "color": "#3D3A35", "maxWidth": "820px", "lineHeight": "1.55" }}>
            {"Chaque responsable reçoit 2 questions tous les 3 mois et après chaque échange avec le support (bouton « Donner mon avis » toujours disponible). Atelio calcule le NPS et le CSAT automatiquement, et la moyenne du NPS clients de tous les garages."}
          </p>
          {" "}
          <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(210px, 1fr))", "gap": "14px", "marginBottom": "20px" }}>
            <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "20px", "boxShadow": "0 1px 2px rgba(24,36,30,.03), 0 18px 40px -22px rgba(24,36,30,.16)", "padding": "18px 20px" }}>
              <div style={{ "fontSize": "13px", "color": "#5E5A52" }}>
                {"NPS des garages"}
              </div>
              <div style={{ "fontFamily": "Archivo", "fontWeight": "800", "fontSize": "32px", "margin": "2px 0" }}>
                {"+48"}
              </div>
              <div style={{ "fontSize": "12px", "color": "#1F4A36" }}>
                {"+3 sur novembre"}
              </div>
            </div>
            <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "20px", "boxShadow": "0 1px 2px rgba(24,36,30,.03), 0 18px 40px -22px rgba(24,36,30,.16)", "padding": "18px 20px" }}>
              <div style={{ "fontSize": "13px", "color": "#5E5A52" }}>
                {"CSAT des garages"}
              </div>
              <div style={{ "fontFamily": "Archivo", "fontWeight": "800", "fontSize": "32px", "margin": "2px 0" }}>
                {"88 %"}
              </div>
              <div style={{ "fontSize": "12px", "color": "#1F4A36" }}>
                {"satisfaits ou ravis"}
              </div>
            </div>
            <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "20px", "boxShadow": "0 1px 2px rgba(24,36,30,.03), 0 18px 40px -22px rgba(24,36,30,.16)", "padding": "18px 20px" }}>
              <div style={{ "fontSize": "13px", "color": "#5E5A52" }}>
                {"Réponses"}
              </div>
              <div style={{ "fontFamily": "Archivo", "fontWeight": "800", "fontSize": "32px", "margin": "2px 0" }}>
                {"37 / 52"}
              </div>
              <div style={{ "fontSize": "12px", "color": "#5E5A52" }}>
                {"garages abonnés ce trimestre"}
              </div>
            </div>
            <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "20px", "boxShadow": "0 1px 2px rgba(24,36,30,.03), 0 18px 40px -22px rgba(24,36,30,.16)", "padding": "18px 20px" }}>
              <div style={{ "fontSize": "13px", "color": "#5E5A52" }}>
                {"NPS clients moyen"}
              </div>
              <div style={{ "fontFamily": "Archivo", "fontWeight": "800", "fontSize": "32px", "margin": "2px 0" }}>
                {"+56"}
              </div>
              <div style={{ "fontSize": "12px", "color": "#1F4A36" }}>
                {"tous garages confondus"}
              </div>
            </div>
          </div>
          {" "}
          <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(380px, 1fr))", "gap": "16px", "marginBottom": "20px" }}>
            {" "}
            <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "20px", "boxShadow": "0 1px 2px rgba(24,36,30,.03), 0 18px 40px -22px rgba(24,36,30,.16)", "padding": "22px" }}>
              <div style={{ "display": "flex", "justifyContent": "space-between", "alignItems": "baseline", "marginBottom": "14px" }}>
                <h2 style={{ "margin": "0", "fontSize": "18px", "fontWeight": "600" }}>
                  {"Évolution sur 6 mois"}
                </h2>
                <span style={{ "fontSize": "12px", "color": "#3D3A35" }}>
                  <span style={{ "display": "inline-block", "width": "10px", "height": "10px", "borderRadius": "3px", "background": "#1E5B44" }}></span>
                  {" NPS · "}
                  <span style={{ "display": "inline-block", "width": "10px", "height": "10px", "borderRadius": "3px", "background": "#C9A45C" }}></span>
                  {" CSAT"}
                </span>
              </div>
              <div style={{ "display": "flex", "gap": "12px" }}>
                <div style={{ "flex": "1", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "6px" }}>
                  <span style={{ "fontSize": "12px", "fontWeight": "600", "color": "#1E5B44" }}>
                    {"+31"}
                  </span>
                  <div style={{ "width": "100%", "height": "150px", "display": "flex", "alignItems": "flex-end", "gap": "4px" }}>
                    <div style={{ "flex": "1", "height": "62%", "background": "#1E5B44", "borderRadius": "6px 6px 0 0" }}></div>
                    <div style={{ "flex": "1", "height": "82%", "background": "#C9A45C", "borderRadius": "6px 6px 0 0" }}></div>
                  </div>
                  <span style={{ "fontSize": "12px", "color": "#5E5A52" }}>
                    {"Juil."}
                  </span>
                </div>
                <div style={{ "flex": "1", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "6px" }}>
                  <span style={{ "fontSize": "12px", "fontWeight": "600", "color": "#1E5B44" }}>
                    {"+35"}
                  </span>
                  <div style={{ "width": "100%", "height": "150px", "display": "flex", "alignItems": "flex-end", "gap": "4px" }}>
                    <div style={{ "flex": "1", "height": "70%", "background": "#1E5B44", "borderRadius": "6px 6px 0 0" }}></div>
                    <div style={{ "flex": "1", "height": "84%", "background": "#C9A45C", "borderRadius": "6px 6px 0 0" }}></div>
                  </div>
                  <span style={{ "fontSize": "12px", "color": "#5E5A52" }}>
                    {"Août"}
                  </span>
                </div>
                <div style={{ "flex": "1", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "6px" }}>
                  <span style={{ "fontSize": "12px", "fontWeight": "600", "color": "#1E5B44" }}>
                    {"+39"}
                  </span>
                  <div style={{ "width": "100%", "height": "150px", "display": "flex", "alignItems": "flex-end", "gap": "4px" }}>
                    <div style={{ "flex": "1", "height": "78%", "background": "#1E5B44", "borderRadius": "6px 6px 0 0" }}></div>
                    <div style={{ "flex": "1", "height": "85%", "background": "#C9A45C", "borderRadius": "6px 6px 0 0" }}></div>
                  </div>
                  <span style={{ "fontSize": "12px", "color": "#5E5A52" }}>
                    {"Sept."}
                  </span>
                </div>
                <div style={{ "flex": "1", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "6px" }}>
                  <span style={{ "fontSize": "12px", "fontWeight": "600", "color": "#1E5B44" }}>
                    {"+42"}
                  </span>
                  <div style={{ "width": "100%", "height": "150px", "display": "flex", "alignItems": "flex-end", "gap": "4px" }}>
                    <div style={{ "flex": "1", "height": "84%", "background": "#1E5B44", "borderRadius": "6px 6px 0 0" }}></div>
                    <div style={{ "flex": "1", "height": "86%", "background": "#C9A45C", "borderRadius": "6px 6px 0 0" }}></div>
                  </div>
                  <span style={{ "fontSize": "12px", "color": "#5E5A52" }}>
                    {"Oct."}
                  </span>
                </div>
                <div style={{ "flex": "1", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "6px" }}>
                  <span style={{ "fontSize": "12px", "fontWeight": "600", "color": "#1E5B44" }}>
                    {"+45"}
                  </span>
                  <div style={{ "width": "100%", "height": "150px", "display": "flex", "alignItems": "flex-end", "gap": "4px" }}>
                    <div style={{ "flex": "1", "height": "90%", "background": "#1E5B44", "borderRadius": "6px 6px 0 0" }}></div>
                    <div style={{ "flex": "1", "height": "87%", "background": "#C9A45C", "borderRadius": "6px 6px 0 0" }}></div>
                  </div>
                  <span style={{ "fontSize": "12px", "color": "#5E5A52" }}>
                    {"Nov."}
                  </span>
                </div>
                <div style={{ "flex": "1", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "6px" }}>
                  <span style={{ "fontSize": "12px", "fontWeight": "600", "color": "#1E5B44" }}>
                    {"+48"}
                  </span>
                  <div style={{ "width": "100%", "height": "150px", "display": "flex", "alignItems": "flex-end", "gap": "4px" }}>
                    <div style={{ "flex": "1", "height": "96%", "background": "#1E5B44", "borderRadius": "6px 6px 0 0" }}></div>
                    <div style={{ "flex": "1", "height": "88%", "background": "#C9A45C", "borderRadius": "6px 6px 0 0" }}></div>
                  </div>
                  <span style={{ "fontSize": "12px", "color": "#5E5A52" }}>
                    {"Déc."}
                  </span>
                </div>
              </div>
            </div>
            {" "}
            <div style={{ "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "20px", "boxShadow": "0 1px 2px rgba(24,36,30,.03), 0 18px 40px -22px rgba(24,36,30,.16)", "padding": "22px" }}>
              <h2 style={{ "margin": "0 0 4px", "fontSize": "18px", "fontWeight": "600" }}>
                {"Derniers commentaires"}
              </h2>
              <div style={{ "padding": "14px 0", "borderTop": "1px solid #F0ECE4" }}>
                <div style={{ "display": "flex", "justifyContent": "space-between", "gap": "10px", "fontSize": "14px" }}>
                  <strong style={{ "fontWeight": "600" }}>
                    {"Atelier de carrosserie · Lyon"}
                  </strong>
                  <span style={{ "fontWeight": "700", "color": "#1E5B44" }}>
                    {"10/10"}
                  </span>
                </div>
                <p style={{ "margin": "4px 0 0", "fontSize": "14px", "lineHeight": "1.5", "color": "#3D3A35" }}>
                  {"« Les clients adorent le suivi en photos, on a divisé les appels par deux. »"}
                </p>
              </div>
              <div style={{ "padding": "14px 0", "borderTop": "1px solid #F0ECE4" }}>
                <div style={{ "display": "flex", "justifyContent": "space-between", "gap": "10px", "fontSize": "14px" }}>
                  <strong style={{ "fontWeight": "600" }}>
                    {"Garage mécanique · Nantes"}
                  </strong>
                  <span style={{ "fontWeight": "700", "color": "#1E5B44" }}>
                    {"9/10"}
                  </span>
                </div>
                <p style={{ "margin": "4px 0 0", "fontSize": "14px", "lineHeight": "1.5", "color": "#3D3A35" }}>
                  {"« La facture électronique s’est faite sans rien changer. »"}
                </p>
              </div>
              <div style={{ "padding": "14px 0", "borderTop": "1px solid #F0ECE4" }}>
                <div style={{ "display": "flex", "justifyContent": "space-between", "gap": "10px", "fontSize": "14px" }}>
                  <strong style={{ "fontWeight": "600" }}>
                    {"Atelier restauration · Toulouse"}
                  </strong>
                  <span style={{ "fontWeight": "700", "color": "#9B2C2C" }}>
                    {"5/10"}
                  </span>
                </div>
                <p style={{ "margin": "4px 0 0", "fontSize": "14px", "lineHeight": "1.5", "color": "#3D3A35" }}>
                  {"« Pas encore de barèmes pour les modèles d’avant 1970. »"}
                </p>
              </div>
              <div style={{ "padding": "14px 0", "borderTop": "1px solid #F0ECE4" }}>
                <div style={{ "display": "flex", "justifyContent": "space-between", "gap": "10px", "fontSize": "14px" }}>
                  <strong style={{ "fontWeight": "600" }}>
                    {"Sellerie · Bordeaux"}
                  </strong>
                  <span style={{ "fontWeight": "700", "color": "#8A6A2A" }}>
                    {"8/10"}
                  </span>
                </div>
                <p style={{ "margin": "4px 0 0", "fontSize": "14px", "lineHeight": "1.5", "color": "#3D3A35" }}>
                  {"« Pouvoir dupliquer un devis d’une voiture à l’autre. »"}
                </p>
              </div>
            </div>
            {" "}
          </div>
          {" "}
          <h2 style={{ "margin": "0 0 10px", "fontSize": "18px", "fontWeight": "600" }}>
            {"Par formule"}
          </h2>
          {" "}
          <div style={{ "overflowX": "auto", "background": "#FFFFFF", "border": "1px solid #ECE7DE", "borderRadius": "20px", "boxShadow": "0 1px 2px rgba(24,36,30,.03), 0 18px 40px -22px rgba(24,36,30,.16)" }}>
            <table style={{ "width": "100%", "minWidth": "760px", "borderCollapse": "collapse" }}>
              <thead>
                <tr>
                  <th>
                    {"Formule"}
                  </th>
                  <th>
                    {"Garages"}
                  </th>
                  <th>
                    {"NPS"}
                  </th>
                  <th>
                    {"CSAT"}
                  </th>
                  <th>
                    {"Remarque la plus fréquente"}
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ "fontWeight": "600" }}>
                    {"Essentiel"}
                  </td>
                  <td>
                    {"14"}
                  </td>
                  <td>
                    <strong>
                      {"+38"}
                    </strong>
                  </td>
                  <td>
                    {"84 %"}
                  </td>
                  <td style={{ "fontSize": "13px", "color": "#3D3A35" }}>
                    {"Veut le stock sans passer en Pro"}
                  </td>
                </tr>
                <tr>
                  <td style={{ "fontWeight": "600" }}>
                    {"Pro"}
                  </td>
                  <td>
                    {"29"}
                  </td>
                  <td>
                    <strong>
                      {"+55"}
                    </strong>
                  </td>
                  <td>
                    {"91 %"}
                  </td>
                  <td style={{ "fontSize": "13px", "color": "#3D3A35" }}>
                    {"Fournisseurs reliés très appréciés"}
                  </td>
                </tr>
                <tr>
                  <td style={{ "fontWeight": "600" }}>
                    {"Atelier+"}
                  </td>
                  <td>
                    {"6"}
                  </td>
                  <td>
                    <strong>
                      {"+50"}
                    </strong>
                  </td>
                  <td>
                    {"89 %"}
                  </td>
                  <td style={{ "fontSize": "13px", "color": "#3D3A35" }}>
                    {"Demande un export paie plus détaillé"}
                  </td>
                </tr>
                <tr>
                  <td style={{ "fontWeight": "600" }}>
                    {"Offre de lancement"}
                  </td>
                  <td>
                    {"3"}
                  </td>
                  <td>
                    <strong>
                      {"+67"}
                    </strong>
                  </td>
                  <td>
                    {"100 %"}
                  </td>
                  <td style={{ "fontSize": "13px", "color": "#3D3A35" }}>
                    {"—"}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          {" "}
          <p style={{ "margin": "14px 0 0", "fontSize": "13px", "color": "#5E5A52" }}>
            {"Calcul : NPS = % de notes 9-10 − % de notes 0-6 ; CSAT = part des notes 4 et 5 sur 5. Un garage détracteur est signalé à l’équipe pour être rappelé sous 48 h."}
          </p>
          {" "}
        </main>
        {" "}
      </div>
      </>
    );
  }
}
