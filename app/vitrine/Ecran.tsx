// @ts-nocheck
"use client";
// Écran généré depuis la maquette (maquette/Vitrine.html) par scripts/convertir-maquette.mjs.
// On peut maintenant le modifier à la main : c'est du React normal.
import { Fragment } from "react";
import { DCLogic, sx, list } from "@/lib/dc";
import { CoeurLiquide, Pastille } from "@/components/anime";
import { notifier } from "@/lib/bulles";


class Component extends DCLogic {
constructor(p) { super(p); this.state = { pos: 55, proj: 0, tab: 'all' }; }
renderVals() {
const s = this.state;
const socials = [
{ n: 'Instagram', h: '@atelier.retro.meca', f: '4 200 abonnés', bg: '#B5487A', ic: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM17.5 6.5h.01' },
{ n: 'TikTok', h: '@retromeca', f: '12 000 abonnés', bg: 'var(--relief)', ic: 'M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.5 2.5 2.5 4.5 5 4.5' },
{ n: 'YouTube', h: 'Rétro Mécanique', f: '3 100 abonnés', bg: 'var(--rouge-plein)', ic: 'M3 8a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3zM10 9l5 3-5 3z' },
{ n: 'Facebook', h: 'Atelier Rétro Mécanique', f: '2 600 abonnés', bg: 'var(--bleu)', ic: 'M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V10H6.5v3.5H9V21h3.5v-7.5H15l.5-3.5h-3V7a1 1 0 0 1 1-1H15z' }];
const facts = [{ v: '20 ans', l: 'd’expérience' }, { v: '340', l: 'voitures restaurées' }, { v: '6', l: 'compagnons passionnés' }, { v: '3 ponts', l: 'et une cabine de peinture' }];
const P = [
{ t: 'Renault 5 Alpine · 1979', d: 'Restauration complète : caisse mise à nu, moteur refait, peinture d’origine.', n: 64, tag: 'Restauration', before: 'caisse rouillée', after: 'jaune Tahiti d’origine' },
{ t: 'Renault 4 GTL · 1985', d: 'Rénovation pour rouler : châssis traité, freins, sellerie.', n: 28, tag: 'Rénovation', before: 'châssis percé', after: 'prête pour l’été' },
{ t: 'Peugeot 205 GTI · 1988', d: 'Moteur 1.9 reconstruit, trains roulants et peinture partielle.', n: 41, tag: 'Mécanique', before: 'moteur fatigué', after: '130 ch retrouvés' },
{ t: 'Citroën DS 21 · 1971', d: 'Hydraulique complet, chromes et intérieur cuir.', n: 52, tag: 'Restauration', before: 'suspension à plat', after: 'retour sur la route' }];
const projects = P.map((p, i) => { const on = s.proj === i; return Object.assign({}, p, { on, bd: on ? '2px solid var(--vert-trait)' : '1px solid var(--trait)', bg: on ? 'var(--vert-doux)' : 'var(--carte)', go: () => this.setState({ proj: i }) }); });
const SRC = { Instagram: '#B5487A', TikTok: 'var(--relief)', YouTube: 'var(--rouge-plein)', Atelier: 'var(--vert-doux)' };
const MED = [
['ba', 'Atelier', 'R5 Alpine : la caisse revient du sablage', '4 / 3', false],
['vid', 'TikTok', 'Premier démarrage du moteur de la 205 GTI', '3 / 4', true],
['at', 'Instagram', 'Pose des chromes sur la DS', '1 / 1', false],
['vid', 'YouTube', 'Restauration R5 Alpine, épisode 3 : la peinture', '4 / 3', true],
['ba', 'Atelier', '4L GTL : châssis avant et après traitement', '1 / 1', false],
['at', 'Atelier', 'Nouvelle cabine de peinture', '4 / 3', false],
['vid', 'Instagram', 'Essai routier de la DS 21', '3 / 4', true],
['at', 'Instagram', 'L’équipe au salon Rétromobile', '1 / 1', false]];
const TABS = [['all', 'Tout'], ['ba', 'Avant / après'], ['vid', 'Vidéos'], ['at', 'L’atelier']];
const tabs = TABS.map(([k, l]) => { const on = s.tab === k; return { l, on, bd: on ? 'var(--vert-trait)' : 'var(--trait-fort)', bg: on ? 'var(--plein)' : 'var(--carte)', fg: on ? 'var(--sur-plein)' : 'var(--texte-2)', go: () => this.setState({ tab: k }) }; });
const media = MED.filter(m => s.tab === 'all' || m[0] === s.tab).map(m => ({ src: m[1], cbg: SRC[m[1]], cfg: /^#|rouge/.test(SRC[m[1]]) ? '#fff' : 'var(--texte)', t: m[2], ar: m[3], vid: m[4] }));
const services = [
{ t: 'Restauration complète', d: 'Retour à l’état d’origine, dans le respect de l’authenticité.', ic: 'M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z' },
{ t: 'Mécanique', d: 'Moteur, boîte, freins, trains roulants, allumage.', ic: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1' },
{ t: 'Carrosserie et soudure', d: 'Traitement de la rouille, tôlerie, passage au marbre.', ic: 'M5 16l1.5-5h11L19 16M4 16h16a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1z' },
{ t: 'Peinture d’époque', d: 'Teintes d’origine retrouvées, cabine chauffée.', ic: 'M19 11H5a2 2 0 0 0-2 2v1h18v-1a2 2 0 0 0-2-2zM12 11V3M8 21h8M12 14v7' },
{ t: 'Sellerie', d: 'Sièges, ciel de toit, moquettes, panneaux de porte.', ic: 'M6 20v-6a6 6 0 0 1 12 0v6M4 20h16M9 8a3 3 0 1 1 6 0' },
{ t: 'Expertise et gardiennage', d: 'Contrôle avant achat, hivernage dans un local sécurisé.', ic: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z' }];
const teamV = [{ n: 'Julien M.', r: 'Fondateur, carrossier' }, { n: 'Sophie R.', r: 'Peintre, teintes d’origine' }, { n: 'Karim B.', r: 'Mécanicien moteur' }, { n: 'Léa P.', r: 'Sellière' }];
const equipV = ['3 ponts élévateurs', 'Cabine de peinture chauffée', 'Marbre de redressage', 'Sableuse', 'Poste à souder MIG', 'Banc de géométrie', 'Valise de diagnostic'];
const reviewsV = [
{ n: 'Patrick L. · 4L GTL', s: 5, st: '★★★★★', t: 'Travail soigné, photos à chaque étape. Ma 4L roule comme au premier jour.', d: 'Novembre 2026 · voiture restituée' },
{ n: 'Claire D. · 205 GTI', s: 5, st: '★★★★★', t: 'Devis clair, aucune surprise. J’ai pu suivre l’avancement depuis mon téléphone.', d: 'Octobre 2026 · voiture restituée' },
{ n: 'Marc T. · DS 21', s: 4, st: '★★★★☆', t: 'Un vrai savoir-faire sur l’hydraulique. Équipe très à l’écoute.', d: 'Septembre 2026 · voiture restituée' }];
const hoursV = [{ d: 'Lundi', h: 'Fermé' }, { d: 'Mardi', h: '8 h à 18 h' }, { d: 'Mercredi', h: '8 h à 18 h' }, { d: 'Jeudi', h: '8 h à 18 h' }, { d: 'Vendredi', h: '8 h à 18 h' }, { d: 'Samedi', h: '9 h à 13 h' }, { d: 'Dimanche', h: 'Fermé' }];
return { socials, facts, projects, proj: P[s.proj], pos: s.pos, clipR: 100 - s.pos, onPos: (e) => this.setState({ pos: Number((e && e.target && e.target.value) || 55) }), tabs, media, services, teamV, equipV, reviewsV, hoursV };
}
}

export default class Ecran extends Component {
  render() {
    const v: any = this.renderVals() || {};
    return (
      <>
      <div className="pg" style={{ "fontFamily": "Inter, system-ui, sans-serif", "color": "var(--texte)", "background": "var(--creux)", "minHeight": "100vh" }}>
        {" "}
        <header style={{ "position": "sticky", "top": "0", "zIndex": "5", "background": "var(--creux)" }}>
          {" "}
          <div style={{ "maxWidth": "1300px", "margin": "0 auto", "padding": "10px 32px 0", "display": "flex", "flexWrap": "wrap", "alignItems": "center", "gap": "8px 16px", "fontSize": "14px" }}>
            {" "}
            <a href="/rendez-vous" style={{ "display": "inline-flex", "alignItems": "center", "gap": "8px", "minHeight": "40px", "padding": "0 14px", "borderRadius": "12px", "border": "1px solid var(--trait-fort)", "background": "var(--carte)", "color": "var(--texte)", "textDecoration": "none", "fontWeight": "600" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M19 12H5M11 18l-6-6 6-6"></path>
              </svg>
              {"Retour à la prise de rendez-vous"}
            </a>
            {" "}
            <a href="/direction" style={{ "color": "var(--texte-3)" }}>
              {"Vous êtes le garage ? Retour à mon espace"}
            </a>
            {" "}
          </div>
          {" "}
          <div style={{ "maxWidth": "1300px", "margin": "0 auto", "padding": "12px 32px", "display": "flex", "flexWrap": "wrap", "alignItems": "center", "justifyContent": "space-between", "gap": "16px" }}>
            {" "}
            <a href="#haut" style={{ "display": "flex", "alignItems": "center", "gap": "12px", "color": "var(--texte)", "textDecoration": "none" }}>
              {" "}
              <span className="on-dark" aria-hidden="true" style={{ "width": "42px", "height": "42px", "borderRadius": "12px", "background": "var(--plein)", "color": "var(--sur-plein)", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontFamily": "Archivo", "fontWeight": "700", "fontSize": "16px" }}>
                {"RM"}
              </span>
              {" "}
              <span style={{ "fontFamily": "Archivo", "fontWeight": "700", "fontSize": "18px" }}>
                {"Atelier Rétro Mécanique"}
              </span>
              {" "}
            </a>
            {" "}
            <nav aria-label="Sections de la page" style={{ "display": "flex", "flexWrap": "wrap", "gap": "4px 20px", "fontSize": "14px" }}>
              <a href="#atelier" style={{ "color": "var(--texte-2)", "textDecoration": "none" }}>
                {"L’atelier"}
              </a>
              <a href="#realisations" style={{ "color": "var(--texte-2)", "textDecoration": "none" }}>
                {"Réalisations"}
              </a>
              <a href="#photos" style={{ "color": "var(--texte-2)", "textDecoration": "none" }}>
                {"Photos et vidéos"}
              </a>
              <a href="#services" style={{ "color": "var(--texte-2)", "textDecoration": "none" }}>
                {"Services"}
              </a>
              <a href="#avis" style={{ "color": "var(--texte-2)", "textDecoration": "none" }}>
                {"Avis"}
              </a>
              <a href="#infos" style={{ "color": "var(--texte-2)", "textDecoration": "none" }}>
                {"Infos pratiques"}
              </a>
            </nav>
            {" "}
            <a className="on-dark" href="/rendez-vous" style={{ "display": "inline-flex", "alignItems": "center", "gap": "8px", "minHeight": "44px", "padding": "0 18px", "borderRadius": "12px", "background": "var(--plein)", "color": "var(--sur-plein)", "textDecoration": "none", "fontWeight": "600", "fontSize": "14px" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 10h18M8 3v4M16 3v4M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"></path>
              </svg>
              {"Prendre rendez-vous"}
            </a>
            {" "}
          </div>
          {" "}
        </header>
        {" "}
        <section id="haut" style={{ "maxWidth": "1300px", "margin": "0 auto", "padding": "18px 32px 0" }}>
          {" "}
          <div style={{ "position": "relative", "borderRadius": "24px", "overflow": "hidden", "minHeight": "420px", "background": "linear-gradient(120deg,var(--panneau) 0%,var(--panneau) 45%,var(--laiton-doux) 140%)" }}>
            {" "}
            <svg viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style={{ "position": "absolute", "inset": "0", "width": "100%", "height": "100%", "opacity": ".22" }}>
              <g fill="none" stroke="var(--texte)" strokeWidth="2">
                <path d="M560 300h520M610 300c10-60 40-90 110-100l70-50c40-24 120-30 180-10l60 40c50 6 80 30 90 70v50"></path>
                <circle cx="700" cy="305" r="42"></circle>
                <circle cx="990" cy="305" r="42"></circle>
                <path d="M60 360h300M120 360V200h180v160M150 230h120M150 270h120"></path>
              </g>
            </svg>
            {" "}
            <div style={{ "position": "relative", "padding": "48px 48px 40px", "color": "var(--texte)", "maxWidth": "720px" }}>
              {" "}
              <div style={{ "display": "flex", "flexWrap": "wrap", "gap": "8px", "marginBottom": "18px" }}>
                <span style={{ "background": "var(--carte)", "borderRadius": "20px", "padding": "5px 12px", "fontSize": "13px", "fontWeight": "600" }}>
                  {"✓ Atelier vérifié Atelio"}
                </span>
                <span style={{ "background": "var(--carte)", "borderRadius": "20px", "padding": "5px 12px", "fontSize": "13px", "fontWeight": "600" }}>
                  {"★ 4,7 · 18 avis vérifiés"}
                </span>
                <span style={{ "background": "var(--carte)", "borderRadius": "20px", "padding": "5px 12px", "fontSize": "13px", "fontWeight": "600" }}>
                  {"Répond en moins de 2 h"}
                </span>
              </div>
              {" "}
              <p style={{ "margin": "0 0 8px", "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "12px", "letterSpacing": ".14em", "textTransform": "uppercase", "color": "var(--laiton)" }}>
                {"Paris 12e · depuis 2004"}
              </p>
              {" "}
              <h1 style={{ "margin": "0", "fontFamily": "Archivo", "fontWeight": "640", "fontSize": "52px", "lineHeight": "1.05", "color": "var(--texte)" }}>
                {"Les voitures françaises d’hier, remises en route avec soin."}
              </h1>
              {" "}
              <p style={{ "margin": "16px 0 0", "fontSize": "17px", "lineHeight": "1.55", "color": "var(--texte)" }}>
                {"Restauration complète, mécanique et peinture d’époque pour Renault, Peugeot et Citroën des années 60 à 90. Chaque étape est photographiée et partagée avec vous."}
              </p>
              {" "}
              <div style={{ "display": "flex", "flexWrap": "wrap", "gap": "10px", "marginTop": "24px" }}>
                <a href="/rendez-vous" style={{ "display": "inline-flex", "alignItems": "center", "minHeight": "50px", "padding": "0 22px", "borderRadius": "14px", "background": "var(--plein)", "color": "var(--sur-plein)", "textDecoration": "none", "fontWeight": "700" }}>
                  {"Prendre rendez-vous"}
                </a>
                <a href="#realisations" style={{ "display": "inline-flex", "alignItems": "center", "minHeight": "50px", "padding": "0 22px", "borderRadius": "14px", "border": "1.5px solid var(--trait-fort)", "color": "var(--texte)", "textDecoration": "none", "fontWeight": "600" }}>
                  {"Voir nos réalisations"}
                </a>
                <CoeurLiquide nom="Garder cet atelier en favori" texte={["Garder en favori", "En favori"]} auClic={(oui) => notifier({ titre: "Atelier Rétro Mécanique", texte: oui ? "L’atelier est dans vos favoris." : "L’atelier n’est plus dans vos favoris." })} />
              </div>
              {" "}
            </div>
            {" "}
            <p style={{ "position": "absolute", "right": "18px", "bottom": "14px", "margin": "0", "fontSize": "12px", "color": "var(--texte-3)" }}>
              {"Photo de couverture choisie par l’atelier"}
            </p>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section aria-label="Réseaux sociaux" style={{ "maxWidth": "1300px", "margin": "0 auto", "padding": "18px 32px 0" }}>
          {" "}
          <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(min(100%, 220px), 1fr))", "gap": "12px" }}>
            {" "}
            {list(v.socials).map((r: any, __i: number) => (
              <Fragment key={__i}>
              <a href="#photos" style={{ "display": "flex", "alignItems": "center", "gap": "12px", "background": "var(--carte)", "border": "1px solid var(--trait)", "borderRadius": "16px", "padding": "14px 16px", "color": "var(--texte)", "textDecoration": "none" }}>
                <span aria-hidden="true" style={sx(`flex: none; width: 42px; height: 42px; border-radius: 12px; background: ${r?.bg ?? ""}; color: var(--texte); display: flex; align-items: center; justify-content: center`)}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d={r?.ic}></path>
                  </svg>
                </span>
                <span style={{ "display": "flex", "flexDirection": "column", "gap": "1px", "minWidth": "0" }}>
                  <strong style={{ "fontSize": "15px", "fontWeight": "600" }}>
                    {r?.n}
                  </strong>
                  <span style={{ "fontSize": "13px", "color": "var(--texte-3)" }}>
                    {r?.h}{" · "}{r?.f}
                  </span>
                </span>
              </a>
              </Fragment>
            ))}
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section id="atelier" style={{ "maxWidth": "1300px", "margin": "0 auto", "padding": "56px 32px 0", "display": "flex", "flexWrap": "wrap", "gap": "32px", "alignItems": "flex-start" }}>
          {" "}
          <div style={{ "flex": "999 1 560px", "minWidth": "0" }}>
            {" "}
            <p style={{ "margin": "0 0 6px", "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "12px", "letterSpacing": ".12em", "textTransform": "uppercase", "color": "var(--vert)" }}>
              {"L’atelier"}
            </p>
            {" "}
            <h2 style={{ "margin": "0 0 14px", "fontFamily": "Archivo", "fontWeight": "640", "fontSize": "34px" }}>
              {"Une passion de famille depuis 20 ans"}
            </h2>
            {" "}
            <p style={{ "margin": "0 0 12px", "fontSize": "16px", "lineHeight": "1.65", "color": "var(--texte-2)" }}>
              {"Julien a ouvert l’atelier en 2004 dans l’ancien garage de son grand-père. Aujourd’hui, six compagnons y restaurent chaque année une vingtaine de voitures, de la 4L du quotidien à la R5 Alpine de collection."}
            </p>
            {" "}
            <p style={{ "margin": "0", "fontSize": "16px", "lineHeight": "1.65", "color": "var(--texte-2)" }}>
              {"Notre règle : on vous montre tout. Photos à chaque étape, devis détaillé avant tout travail, et pièces d’origine ou de qualité équivalente, toujours validées avec vous."}
            </p>
            {" "}
            <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(min(100%, 150px), 1fr))", "gap": "12px", "marginTop": "22px" }}>
              {" "}
              {list(v.facts).map((f: any, __i: number) => (
                <Fragment key={__i}>
                <div style={{ "background": "var(--vert-doux)", "borderRadius": "16px", "padding": "16px" }}>
                  <div style={{ "fontFamily": "Archivo", "fontWeight": "640", "fontSize": "30px", "color": "var(--vert)" }}>
                    {f?.v}
                  </div>
                  <div style={{ "fontSize": "13px", "color": "var(--texte-2)", "marginTop": "2px" }}>
                    {f?.l}
                  </div>
                </div>
                </Fragment>
              ))}
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div style={{ "flex": "1 1 360px", "minWidth": "0", "display": "grid", "gridTemplateColumns": "1fr 1fr", "gap": "10px" }}>
            {" "}
            <div className="ph" style={{ "gridColumn": "span 2", "height": "220px", "borderRadius": "18px", "display": "flex", "alignItems": "flex-end", "padding": "12px", "boxSizing": "border-box" }}>
              <span style={{ "background": "var(--verre)", "borderRadius": "8px", "padding": "4px 8px", "fontSize": "12px" }}>
                {"L’atelier, vue des ponts"}
              </span>
            </div>
            {" "}
            <div className="ph" style={{ "height": "150px", "borderRadius": "18px", "display": "flex", "alignItems": "flex-end", "padding": "12px", "boxSizing": "border-box" }}>
              <span style={{ "background": "var(--verre)", "borderRadius": "8px", "padding": "4px 8px", "fontSize": "12px" }}>
                {"Cabine de peinture"}
              </span>
            </div>
            {" "}
            <div className="ph" style={{ "height": "150px", "borderRadius": "18px", "display": "flex", "alignItems": "flex-end", "padding": "12px", "boxSizing": "border-box" }}>
              <span style={{ "background": "var(--verre)", "borderRadius": "8px", "padding": "4px 8px", "fontSize": "12px" }}>
                {"L’équipe"}
              </span>
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section id="realisations" style={{ "maxWidth": "1300px", "margin": "0 auto", "padding": "64px 32px 0" }}>
          {" "}
          <p style={{ "margin": "0 0 6px", "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "12px", "letterSpacing": ".12em", "textTransform": "uppercase", "color": "var(--vert)" }}>
            {"Réalisations"}
          </p>
          {" "}
          <h2 style={{ "margin": "0 0 18px", "fontFamily": "Archivo", "fontWeight": "640", "fontSize": "34px" }}>
            {"Avant, après : glissez pour comparer"}
          </h2>
          {" "}
          <div style={{ "display": "flex", "flexWrap": "wrap", "gap": "24px", "alignItems": "flex-start" }}>
            {" "}
            <div style={{ "flex": "999 1 620px", "minWidth": "0" }}>
              {" "}
              <div style={{ "position": "relative", "height": "400px", "borderRadius": "20px", "overflow": "hidden", "background": "var(--trait-fort)" }}>
                {" "}
                <div style={{ "position": "absolute", "inset": "0", "background": "repeating-linear-gradient(135deg,var(--trait-fort) 0 10px,var(--trait-fort) 10px 20px)", "display": "flex", "alignItems": "flex-start", "justifyContent": "flex-start", "padding": "14px" }}>
                  <span style={{ "background": "var(--rouge-plein)", "color": "#fff", "borderRadius": "8px", "padding": "4px 10px", "fontSize": "12px", "fontWeight": "700" }}>
                    {"AVANT · "}{v.proj?.before}
                  </span>
                </div>
                {" "}
                <div style={sx(`position: absolute; inset: 0; clip-path: inset(0 ${v.clipR ?? ""}% 0 0); background: linear-gradient(135deg,var(--vert-doux),var(--laiton-doux)); display: flex; align-items: flex-start; justify-content: flex-end; padding: 14px`)}>
                  <span style={{ "background": "var(--plein)", "color": "var(--sur-plein)", "borderRadius": "8px", "padding": "4px 10px", "fontSize": "12px", "fontWeight": "700" }}>
                    {"APRÈS · "}{v.proj?.after}
                  </span>
                </div>
                {" "}
                <div aria-hidden="true" style={sx(`position: absolute; top: 0; bottom: 0; left: ${v.pos ?? ""}%; width: 3px; background: var(--carte); translate: -50% 0; box-shadow: 0 0 0 1px rgba(0,0,0,.08)`)}>
                  <span style={{ "position": "absolute", "top": "50%", "left": "50%", "translate": "-50% -50%", "width": "40px", "height": "40px", "borderRadius": "50%", "background": "var(--carte)", "boxShadow": "0 6px 18px rgba(0,0,0,.18)", "display": "flex", "alignItems": "center", "justifyContent": "center", "color": "var(--vert)", "fontWeight": "700" }}>
                    {"↔"}
                  </span>
                </div>
                {" "}
                <svg viewBox="0 0 600 260" aria-hidden="true" style={{ "position": "absolute", "left": "50%", "bottom": "40px", "translate": "-50% 0", "width": "70%", "opacity": ".35" }}>
                  <g fill="none" stroke="var(--texte)" strokeWidth="3">
                    <path d="M40 200h520M90 200c10-50 40-75 100-85l60-45c35-20 105-25 155-8l55 35c45 5 70 25 80 63v40"></path>
                    <circle cx="160" cy="205" r="34"></circle>
                    <circle cx="440" cy="205" r="34"></circle>
                  </g>
                </svg>
                {" "}
              </div>
              {" "}
              <label style={{ "display": "flex", "alignItems": "center", "gap": "12px", "marginTop": "12px", "fontSize": "13px", "color": "var(--texte-3)" }}>
                {"Comparer"}
                <input type="range" min="0" max="100" value="55" onChange={v.onPos} aria-label="Glisser pour comparer avant et après" style={{ "flex": "1", "accentColor": "var(--vert)" }} />
              </label>
              {" "}
            </div>
            {" "}
            <div style={{ "flex": "1 1 340px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "10px" }}>
              {" "}
              {list(v.projects).map((p: any, __i: number) => (
                <Fragment key={__i}>
                <button type="button" onClick={p?.go} aria-pressed={p?.on} style={sx(`text-align: left; padding: 14px 16px; border-radius: 16px; border: ${p?.bd ?? ""}; background: ${p?.bg ?? ""}; color: var(--texte); display: flex; flex-direction: column; gap: 4px`)}>
                  <strong style={{ "fontSize": "16px", "fontWeight": "600" }}>
                    {p?.t}
                  </strong>
                  <span style={{ "fontSize": "13px", "color": "var(--texte-3)" }}>
                    {p?.d}
                  </span>
                  <span style={{ "fontSize": "12px", "color": "var(--vert)", "fontWeight": "600" }}>
                    {p?.n}{" photos d’étapes · "}{p?.tag}
                  </span>
                </button>
                </Fragment>
              ))}
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section id="photos" style={{ "maxWidth": "1300px", "margin": "0 auto", "padding": "64px 32px 0" }}>
          {" "}
          <div style={{ "display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "alignItems": "flex-end", "gap": "12px", "marginBottom": "16px" }}>
            {" "}
            <div>
              <p style={{ "margin": "0 0 6px", "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "12px", "letterSpacing": ".12em", "textTransform": "uppercase", "color": "var(--vert)" }}>
                {"Photos et vidéos"}
              </p>
              <h2 style={{ "margin": "0", "fontFamily": "Archivo", "fontWeight": "640", "fontSize": "34px" }}>
                {"La vie de l’atelier"}
              </h2>
            </div>
            {" "}
            <div data-onglets role="tablist" aria-label="Filtrer" style={{ "display": "flex", "flexWrap": "wrap", "gap": "6px" }}>
              {list(v.tabs).map((t: any, __i: number) => (
                <Fragment key={__i}>
                <button type="button" role="tab" onClick={t?.go} aria-selected={t?.on} style={sx(`min-height: 38px; padding: 0 14px; border-radius: 20px; border: 1px solid ${t?.bd ?? ""}; background: ${t?.bg ?? ""}; color: ${t?.fg ?? ""}; font-size: 13px; font-weight: 600`)}>
                  {t?.l}
                </button>
                </Fragment>
              ))}<Pastille />
            </div>
            {" "}
          </div>
          {" "}
          <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fill, minmax(min(100%, 200px), 1fr))", "gap": "10px" }}>
            {" "}
            {list(v.media).map((m: any, __i: number) => (
              <Fragment key={__i}>
              <div className="ph" style={sx(`position: relative; aspect-ratio: ${m?.ar ?? ""}; border-radius: 16px; overflow: hidden`)}>
                <span style={sx(`position: absolute; left: 10px; top: 10px; background: ${m?.cbg ?? ""}; color: ${m?.cfg ?? ""}; border-radius: 8px; padding: 3px 8px; font-size: 11px; font-weight: 700`)}>
                  {m?.src}
                </span>
                {m?.vid ? (
                  <>
                  <span aria-hidden="true" style={{ "position": "absolute", "left": "50%", "top": "50%", "translate": "-50% -50%", "width": "48px", "height": "48px", "borderRadius": "50%", "background": "var(--verre)", "display": "flex", "alignItems": "center", "justifyContent": "center", "color": "var(--texte)", "fontSize": "18px" }}>
                    {"▶"}
                  </span>
                  </>
                ) : null}
                <span style={{ "position": "absolute", "left": "10px", "right": "10px", "bottom": "10px", "background": "var(--verre)", "borderRadius": "8px", "padding": "5px 8px", "fontSize": "12px", "lineHeight": "1.35" }}>
                  {m?.t}
                </span>
              </div>
              </Fragment>
            ))}
            {" "}
          </div>
          {" "}
          <p style={{ "margin": "12px 0 0", "fontSize": "13px", "color": "var(--texte-3)" }}>
            {"Les dernières publications Instagram, TikTok et YouTube de l’atelier s’affichent ici automatiquement."}
          </p>
          {" "}
        </section>
        {" "}
        <section id="services" style={{ "maxWidth": "1300px", "margin": "0 auto", "padding": "64px 32px 0" }}>
          {" "}
          <p style={{ "margin": "0 0 6px", "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "12px", "letterSpacing": ".12em", "textTransform": "uppercase", "color": "var(--vert)" }}>
            {"Services"}
          </p>
          {" "}
          <h2 style={{ "margin": "0 0 18px", "fontFamily": "Archivo", "fontWeight": "640", "fontSize": "34px" }}>
            {"Ce que nous faisons"}
          </h2>
          {" "}
          <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", "gap": "14px" }}>
            {" "}
            {list(v.services).map((v: any, __i: number) => (
              <Fragment key={__i}>
              <div style={{ "background": "var(--carte)", "border": "1px solid var(--trait)", "borderRadius": "18px", "padding": "20px" }}>
                <span aria-hidden="true" style={{ "width": "44px", "height": "44px", "borderRadius": "12px", "background": "var(--vert-doux)", "color": "var(--vert)", "display": "flex", "alignItems": "center", "justifyContent": "center", "marginBottom": "12px" }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d={v?.ic}></path>
                  </svg>
                </span>
                <strong style={{ "fontSize": "17px", "fontWeight": "600" }}>
                  {v?.t}
                </strong>
                <p style={{ "margin": "6px 0 0", "fontSize": "14px", "lineHeight": "1.5", "color": "var(--texte-2)" }}>
                  {v?.d}
                </p>
              </div>
              </Fragment>
            ))}
            {" "}
          </div>
          {" "}
          <p style={{ "margin": "14px 0 0", "fontSize": "14px", "color": "var(--texte-2)", "background": "var(--vert-doux)", "borderRadius": "12px", "padding": "12px 14px" }}>
            {"Le prix et le temps des travaux sont donnés dans le devis, après que l’atelier a vu votre voiture."}
          </p>
          {" "}
          <div style={{ "display": "flex", "flexWrap": "wrap", "gap": "24px", "marginTop": "28px" }}>
            {" "}
            <div style={{ "flex": "1 1 420px", "minWidth": "0" }}>
              <h3 style={{ "margin": "0 0 12px", "fontSize": "18px", "fontWeight": "600" }}>
                {"L’équipe"}
              </h3>
              <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(min(100%, 170px), 1fr))", "gap": "10px" }}>
                {list(v.teamV).map((e: any, __i: number) => (
                  <Fragment key={__i}>
                  <div style={{ "background": "var(--carte)", "border": "1px solid var(--trait)", "borderRadius": "16px", "padding": "14px", "display": "flex", "gap": "10px", "alignItems": "center" }}>
                    <span aria-hidden="true" className="ph" style={{ "flex": "none", "width": "44px", "height": "44px", "borderRadius": "50%" }}></span>
                    <span style={{ "display": "flex", "flexDirection": "column" }}>
                      <strong style={{ "fontSize": "14px", "fontWeight": "600" }}>
                        {e?.n}
                      </strong>
                      <span style={{ "fontSize": "12px", "color": "var(--texte-3)" }}>
                        {e?.r}
                      </span>
                    </span>
                  </div>
                  </Fragment>
                ))}
              </div>
            </div>
            {" "}
            <div style={{ "flex": "1 1 360px", "minWidth": "0" }}>
              <h3 style={{ "margin": "0 0 12px", "fontSize": "18px", "fontWeight": "600" }}>
                {"Équipements"}
              </h3>
              <div style={{ "display": "flex", "flexWrap": "wrap", "gap": "8px" }}>
                {list(v.equipV).map((q: any, __i: number) => (
                  <Fragment key={__i}>
                  <span style={{ "background": "var(--carte)", "border": "1px solid var(--trait)", "borderRadius": "20px", "padding": "7px 12px", "fontSize": "13px" }}>
                    {q}
                  </span>
                  </Fragment>
                ))}
              </div>
              <p style={{ "margin": "10px 0 0", "fontSize": "12px", "color": "var(--texte-3)" }}>
                {"Repris automatiquement du profil de l’atelier."}
              </p>
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section id="avis" style={{ "maxWidth": "1300px", "margin": "0 auto", "padding": "64px 32px 0" }}>
          {" "}
          <p style={{ "margin": "0 0 6px", "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "12px", "letterSpacing": ".12em", "textTransform": "uppercase", "color": "var(--vert)" }}>
            {"Avis"}
          </p>
          {" "}
          <h2 style={{ "margin": "0 0 18px", "fontFamily": "Archivo", "fontWeight": "640", "fontSize": "34px" }}>
            {"Ce qu’en disent nos clients"}
          </h2>
          {" "}
          <div style={{ "display": "flex", "flexWrap": "wrap", "gap": "16px", "alignItems": "flex-start" }}>
            {" "}
            <div style={{ "flex": "1 1 260px", "background": "var(--vert-doux)", "borderRadius": "18px", "padding": "22px" }}>
              <div style={{ "fontFamily": "Archivo", "fontWeight": "640", "fontSize": "48px", "color": "var(--vert)" }}>
                {"4,7"}
                <span style={{ "fontSize": "20px", "color": "var(--texte-3)" }}>
                  {" / 5"}
                </span>
              </div>
              <div style={{ "color": "var(--laiton)", "letterSpacing": "2px" }} aria-hidden="true">
                {"★★★★★"}
              </div>
              <p style={{ "margin": "8px 0 0", "fontSize": "14px", "color": "var(--texte-2)" }}>
                {"18 avis · 94 % des clients recommandent l’atelier"}
              </p>
              <p style={{ "margin": "12px 0 0", "fontSize": "12px", "color": "var(--texte-3)", "lineHeight": "1.5" }}>
                {"Avis vérifiés : seuls les clients dont la voiture a été restituée par l’atelier peuvent en laisser un."}
              </p>
            </div>
            {" "}
            <div style={{ "flex": "999 1 560px", "minWidth": "0", "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", "gap": "12px" }}>
              {list(v.reviewsV).map((a: any, __i: number) => (
                <Fragment key={__i}>
                <div style={{ "background": "var(--carte)", "border": "1px solid var(--trait)", "borderRadius": "18px", "padding": "18px" }}>
                  <div style={{ "display": "flex", "justifyContent": "space-between", "gap": "8px" }}>
                    <strong style={{ "fontSize": "14px", "fontWeight": "600" }}>
                      {a?.n}
                    </strong>
                    <span style={{ "color": "var(--laiton)" }} aria-label={`${a?.s ?? ""} étoiles sur 5`}>
                      {a?.st}
                    </span>
                  </div>
                  <p style={{ "margin": "8px 0 0", "fontSize": "14px", "lineHeight": "1.55", "color": "var(--texte-2)" }}>
                    {a?.t}
                  </p>
                  <p style={{ "margin": "8px 0 0", "fontSize": "12px", "color": "var(--texte-4)" }}>
                    {a?.d}
                  </p>
                </div>
                </Fragment>
              ))}
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section id="infos" style={{ "maxWidth": "1300px", "margin": "0 auto", "padding": "64px 32px 72px" }}>
          {" "}
          <div style={{ "display": "flex", "flexWrap": "wrap", "gap": "20px", "alignItems": "stretch" }}>
            {" "}
            <div style={{ "flex": "1 1 340px", "background": "var(--carte)", "border": "1px solid var(--trait)", "borderRadius": "20px", "padding": "24px" }}>
              <h2 style={{ "margin": "0 0 12px", "fontSize": "22px", "fontWeight": "600" }}>
                {"Infos pratiques"}
              </h2>
              <p style={{ "margin": "0 0 4px", "fontSize": "15px" }}>
                {"14 rue de Charenton, 75012 Paris"}
              </p>
              <p style={{ "margin": "0 0 14px", "fontSize": "15px" }}>
                {"01 43 •• •• 12 · contact@retro-mecanique.fr"}
              </p>
              <table style={{ "width": "100%", "borderCollapse": "collapse", "fontSize": "14px" }}>
                <tbody>
                  {list(v.hoursV).map((h: any, __i: number) => (
                    <Fragment key={__i}>
                    <tr>
                      <td style={{ "padding": "5px 0", "color": "var(--texte-3)" }}>
                        {h?.d}
                      </td>
                      <td style={{ "padding": "5px 0", "textAlign": "right", "fontWeight": "500" }}>
                        {h?.h}
                      </td>
                    </tr>
                    </Fragment>
                  ))}
                </tbody>
              </table>
            </div>
            {" "}
            <div className="ph" style={{ "flex": "1 1 340px", "minHeight": "260px", "borderRadius": "20px", "position": "relative" }}>
              <span aria-hidden="true" style={{ "position": "absolute", "left": "50%", "top": "50%", "translate": "-50% -70%", "width": "26px", "height": "26px", "borderRadius": "50% 50% 50% 0", "rotate": "-45deg", "background": "var(--rouge-plein)" }}></span>
              <span style={{ "position": "absolute", "left": "12px", "bottom": "12px", "background": "var(--verre)", "borderRadius": "8px", "padding": "4px 8px", "fontSize": "12px" }}>
                {"Plan d’accès"}
              </span>
            </div>
            {" "}
            <div style={{ "flex": "1 1 300px", "background": "var(--panneau)", "color": "var(--texte)", "borderRadius": "20px", "padding": "26px", "display": "flex", "flexDirection": "column", "justifyContent": "space-between", "gap": "16px" }}>
              <div>
                <h2 style={{ "margin": "0 0 8px", "fontSize": "24px", "fontWeight": "600", "color": "var(--texte)" }}>
                  {"Votre voiture mérite qu’on s’en occupe"}
                </h2>
                <p style={{ "margin": "0", "fontSize": "15px", "lineHeight": "1.5", "color": "var(--texte)" }}>
                  {"Choisissez un créneau libre en ligne : l’atelier vous confirme le rendez-vous."}
                </p>
              </div>
              <a href="/rendez-vous" style={{ "display": "inline-flex", "alignItems": "center", "justifyContent": "center", "minHeight": "50px", "borderRadius": "14px", "background": "var(--plein)", "color": "var(--sur-plein)", "textDecoration": "none", "fontWeight": "700" }}>
                {"Prendre rendez-vous"}
              </a>
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <a href="/rendez-vous" aria-label="Retour à la prise de rendez-vous" style={{ "position": "fixed", "left": "20px", "bottom": "20px", "zIndex": "6", "display": "inline-flex", "alignItems": "center", "gap": "8px", "minHeight": "48px", "padding": "0 18px", "borderRadius": "24px", "background": "var(--plein)", "color": "var(--sur-plein)", "textDecoration": "none", "fontSize": "14px", "fontWeight": "600", "boxShadow": "0 12px 30px -10px rgba(0,0,0,.5)" }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M19 12H5M11 18l-6-6 6-6"></path>
          </svg>
          {"Retour"}
        </a>
        {" "}
        <footer style={{ "borderTop": "1px solid var(--trait)", "padding": "18px 32px", "textAlign": "center", "fontSize": "13px", "color": "var(--texte-4)" }}>
          {"Page créée par l’atelier avec "}
          <a href="/" style={{ "color": "var(--vert)" }}>
            {"Atelio"}
          </a>
          {" · atelio.fr/atelier-retro-mecanique · "}
          <a href="#haut" style={{ "color": "var(--texte-4)" }}>
            {"Signaler un contenu"}
          </a>
        </footer>
        {" "}
      </div>
      </>
    );
  }
}
