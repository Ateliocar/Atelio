// @ts-nocheck
"use client";
// Écran généré depuis la maquette (maquette/Connexion.html) par scripts/convertir-maquette.mjs.
// On peut maintenant le modifier à la main : c'est du React normal.
import { Fragment } from "react";
import { DCLogic, sx, list } from "@/lib/dc";
import { Mots } from "@/components/anime";


class Component extends DCLogic {
renderVals() {
return { spaces: [
{ tag: 'Direction · chef d’atelier', price: 'Dès 29 € HT / mois', t: 'Piloter l’atelier', d: 'Planning, ordres de réparation, pointage, stock, sous-traitants, rentabilité, devis et factures. Crée les comptes des collaborateurs.', label: 'E-mail', val: 'direction@atelier-retro.fr', font: 'inherit', two: true, label2: 'Mot de passe', val2: '••••••••••', href: '/atelier', cta: 'Se connecter', bg: 'var(--plein)', fg: 'var(--sur-plein)', note: 'Mot de passe + validation en deux étapes' },
{ tag: 'Collaborateur', price: 'Inclus', t: 'Travailler', d: 'Ses tâches du jour, les ordres de réparation à cocher, les photos et le pointage. Sans prix ni données client sensibles.', two: false, label: 'Code d’accès', val: 'AT-4827-KQ', font: '\'IBM Plex Mono\', monospace', href: '/collaborateur', cta: 'Entrer avec mon code', bg: 'var(--laiton)', fg: 'var(--sur-plein)', note: 'Pensé pour le téléphone, à l’atelier' },
{ tag: 'Client', price: 'Gratuit', t: 'Suivre ma voiture', d: 'Avancement, photos, budget, accord sur les devis et les dépenses imprévues, messages avec l’atelier.', label: 'E-mail donné à l’atelier', val: 'marin@exemple.fr', font: 'inherit', two: true, label2: 'Code de suivi', val2: '7Q4K-29', href: '/suivi', cta: 'Voir ma voiture', bg: 'var(--carte)', fg: 'var(--texte)', note: 'L’atelier saisit votre e-mail et vous envoie votre code' }
] };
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
            <a href="/" style={{ "display": "flex", "alignItems": "center", "gap": "12px", "color": "var(--texte)", "textDecoration": "none" }}>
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
            <nav style={{ "display": "flex", "flexWrap": "wrap", "gap": "24px", "alignItems": "center", "fontSize": "15px" }}>
              {" "}
              <a href="/" style={{ "color": "var(--texte-3)", "textDecoration": "none" }}>
                {"Accueil"}
              </a>
              {" "}
              <a href="/fonctionnalites-et-tarifs" style={{ "color": "var(--texte-3)", "textDecoration": "none" }}>
                {"Fonctionnalités et tarifs"}
              </a>
              {" "}
              <a className="on-dark" href="/inscription" style={{ "color": "var(--sur-plein)", "background": "var(--plein)", "textDecoration": "none", "padding": "11px 18px", "borderRadius": "12px", "fontWeight": "600" }}>
                {"Essai gratuit"}
              </a>
              {" "}
            </nav>
            {" "}
          </div>
          {" "}
        </header>
        {" "}
        <section className="heros-connexion">
          {" "}
          <div style={{ "maxWidth": "1240px", "margin": "0 auto", "padding": "56px 32px 72px", "position": "relative" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="image-atelier" src="/atelier/plan/apercu.webp" alt="" style={{ "right": "-60px", "top": "-34px", "width": "min(660px, 56vw)" }} />
            {" "}
            <p style={{ "margin": "0 0 12px", "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "13px", "letterSpacing": ".14em", "textTransform": "uppercase", "color": "var(--laiton)" }}>
              {"Logiciel de gestion d'atelier · collection et entretien courant"}
            </p>
            {" "}
            <h1 style={{ "margin": "0", "fontFamily": "Archivo", "fontStretch": "118%", "fontWeight": "800", "fontSize": "54px", "lineHeight": "1.04", "maxWidth": "860px" }}>
              <Mots>{"Un atelier, trois espaces."}</Mots>
            </h1>
            {" "}
            <p style={{ "margin": "16px 0 0", "fontSize": "18px", "lineHeight": "1.55", "color": "var(--texte-3)", "maxWidth": "660px" }}>
              {"La direction pilote, les collaborateurs travaillent avec leur code d'accès, les clients suivent leur voiture et donnent leur accord."}
            </p>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <main style={{ "maxWidth": "1240px", "margin": "0 auto", "padding": "40px 32px 96px" }}>
          {" "}
          <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(min(100%, 320px), 1fr))", "gap": "20px" }}>
            {" "}
            {list(v.spaces).map((sp: any, __i: number) => (
              <Fragment key={__i}>
              {" "}
              <div style={{ "background": "var(--carte)", "border": "1px solid var(--trait)", "borderRadius": "20px", "padding": "28px", "display": "flex", "flexDirection": "column", "gap": "14px" }}>
                {" "}
                <div style={{ "display": "flex", "justifyContent": "space-between", "alignItems": "center" }}>
                  <span style={{ "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "12px", "letterSpacing": ".12em", "textTransform": "uppercase", "color": "var(--vert)" }}>
                    {sp?.tag}
                  </span>
                  <span style={{ "fontSize": "12px", "background": "var(--creux)", "color": "var(--vert)", "padding": "4px 9px", "borderRadius": "18px", "fontWeight": "600" }}>
                    {sp?.price}
                  </span>
                </div>
                {" "}
                <h2 style={{ "margin": "0", "fontFamily": "Archivo", "fontStretch": "115%", "fontWeight": "800", "fontSize": "28px" }}>
                  {sp?.t}
                </h2>
                {" "}
                <p style={{ "margin": "0", "fontSize": "15px", "lineHeight": "1.55", "color": "var(--texte-2)" }}>
                  {sp?.d}
                </p>
                {" "}
                <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                  {sp?.label}
                  <input type="text" defaultValue={sp?.val} style={sx(`min-height: 46px; border: 1px solid var(--trait-fort); border-radius: 12px; padding: 0 12px; font-size: 15px; box-sizing: border-box; font-family: ${sp?.font ?? ""}`)} />
                </label>
                {" "}
                {sp?.two ? (
                  <>
                  <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                    {sp?.label2}
                    <input type="text" defaultValue={sp?.val2} style={{ "minHeight": "46px", "border": "1px solid var(--trait-fort)", "borderRadius": "12px", "padding": "0 12px", "fontSize": "15px", "boxSizing": "border-box", "fontFamily": "'IBM Plex Mono', monospace", "letterSpacing": ".08em" }} />
                  </label>
                  </>
                ) : null}
                {" "}
                <a href={sp?.href} style={sx(`text-align: center; border: 1.5px solid var(--vert-trait); background: ${sp?.bg ?? ""}; color: ${sp?.fg ?? ""}; padding: 14px 18px; border-radius: 12px; text-decoration: none; font-weight: 600; font-size: 15px`)}>
                  {sp?.cta}
                </a>
                {" "}
                <div style={{ "fontSize": "13px", "color": "var(--texte-3)" }}>
                  {sp?.note}
                </div>
                {" "}
              </div>
              {" "}
              </Fragment>
            ))}
            {" "}
          </div>
          {" "}
          <div style={{ "marginTop": "22px", "display": "flex", "flexWrap": "wrap", "alignItems": "center", "justifyContent": "space-between", "gap": "14px", "background": "var(--carte)", "border": "1px solid var(--trait)", "borderRadius": "20px", "padding": "20px 24px" }}>
            <div>
              <strong style={{ "display": "block", "fontSize": "17px", "fontWeight": "600" }}>
                {"Pas encore client de l’atelier ?"}
              </strong>
              <span style={{ "fontSize": "14px", "color": "var(--texte-2)" }}>
                {"Réservez un créneau libre en ligne, sans compte : l’atelier reçoit votre demande avec votre voiture."}
              </span>
            </div>
            <a href="/rendez-vous" style={{ "color": "var(--sur-plein)", "background": "var(--laiton)", "padding": "13px 20px", "borderRadius": "12px", "textDecoration": "none", "fontWeight": "700" }}>
              {"Prendre rendez-vous"}
            </a>
          </div>
          {" "}
          <p style={{ "margin": "22px 0 0", "fontSize": "14px", "color": "var(--texte-3)" }}>
            {"Le code collaborateur est créé par la direction ou le chef d'atelier à l'arrivée de la personne dans l'entreprise, et désactivé à son départ."}
          </p>
          {" "}
        </main>
        {" "}
      </div>
      </>
    );
  }
}
