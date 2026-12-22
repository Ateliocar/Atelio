// @ts-nocheck
"use client";
// Écran généré depuis la maquette (maquette/RendezVous.html) par scripts/convertir-maquette.mjs.
// On peut maintenant le modifier à la main : c'est du React normal.
import { Fragment } from "react";
import { DCLogic, sx, list } from "@/lib/dc";
import { Mots } from "@/components/anime";
import { notifier } from "@/lib/bulles";


class Component extends DCLogic {
constructor(p) { super(p); this.state = { motif: 0, day: 1, slot: 2, mk: false, done: false, nps: 9, cs: 5, avisSent: false, src: 'lien', gid: 0, pick: false, q: '' }; }
renderVals() {
const s = this.state;
const G = [
{ name: 'Atelier Rétro Mécanique', ini: 'RM', col: 'var(--vert)', city: 'Paris 12e', addr: '14 rue de Charenton, 75012 Paris', tel: '01 43 •• •• 12', hours: 'Mar. au sam., 8 h à 18 h', spec: 'Renault, Peugeot, Citroën · carrosserie, mécanique, peinture d’époque', note: '4,7', avis: 18, slug: 'atelier-retro-mecanique' },
{ name: 'Garage des Lilas Classic', ini: 'LC', col: 'var(--laiton)', city: 'Les Lilas (93)', addr: '3 avenue Pasteur, 93260 Les Lilas', tel: '01 48 •• •• 40', hours: 'Lun. au ven., 8 h 30 à 19 h', spec: 'Porsche, Mercedes, BMW · mécanique, moteur', note: '4,8', avis: 32, slug: 'garage-des-lilas-classic' },
{ name: 'Carrosserie Vintage Rhône', ini: 'CV', col: 'var(--rouge)', city: 'Lyon 7e', addr: '52 rue de Gerland, 69007 Lyon', tel: '04 78 •• •• 07', hours: 'Lun. au ven., 8 h à 17 h 30', spec: 'Volkswagen, Citroën, Fiat · carrosserie, sellerie', note: '4,6', avis: 21, slug: 'carrosserie-vintage-rhone' },
{ name: 'Atelier Ouest Ancêtres', ini: 'OA', col: 'var(--bleu)', city: 'Nantes', addr: '9 quai de la Fosse, 44000 Nantes', tel: '02 40 •• •• 55', hours: 'Mar. au sam., 9 h à 18 h', spec: 'Toutes marques · restauration complète', note: '4,9', avis: 12, slug: 'atelier-ouest-ancetres' }];
const hasG = s.src === 'lien' || s.gid >= 0;
const g0 = G[Math.max(0, s.gid)];
const g = Object.assign({}, g0, { url: hasG ? 'atelio.fr/rdv/' + g0.slug : 'atelio.fr/rdv' });
const qq = s.q.trim().toLowerCase();
const garages = G.map((x, i) => ({ x, i })).filter(({ x }) => !qq || (x.name + ' ' + x.city + ' ' + x.spec).toLowerCase().indexOf(qq) >= 0).map(({ x, i }) => { const on = hasG && s.gid === i; return Object.assign({}, x, { on, bd: on ? '2px solid var(--vert-trait)' : '1px solid var(--trait)', bg: on ? 'var(--vert-doux)' : 'var(--carte)', pick: () => this.setState({ gid: i, pick: false, done: false }) }); });
const picking = s.pick || !hasG;
const tabOn = (on) => ({ bg: on ? 'var(--plein)' : 'transparent', fg: on ? 'var(--sur-plein)' : 'var(--texte-2)' });
const tl = tabOn(s.src === 'lien'), ta = tabOn(s.src === 'atelio');
const M = [['Diagnostic', 'un bruit, une fuite, un voyant'], ['Devis travaux', 'carrosserie, moteur, sellerie'], ['Entretien', 'révision, vidange, freins'], ['Expertise avant achat', 'contrôle complet'], ['Dépôt gardiennage', 'mise en hivernage']];
const motifs = M.map((m, i) => { const on = s.motif === i; return { t: m[0], d: m[1], on, bd: on ? '2px solid var(--vert-trait)' : '1px solid var(--trait)', bg: on ? 'var(--vert-doux)' : 'var(--carte)', go: () => this.setState({ motif: i }) }; });
const D = [['Lun.', '14'], ['Mar.', '15'], ['Mer.', '16'], ['Jeu.', '17'], ['Ven.', '18']];
const days = D.map((d, i) => { const on = s.day === i; return { w: d[0], n: d[1], on, bd: on ? '2px solid var(--vert-trait)' : '1px solid var(--trait)', bg: on ? 'var(--plein)' : 'var(--carte)', fg: on ? 'var(--sur-plein)' : 'var(--texte)', go: () => this.setState({ day: i, slot: -1 }) }; });
const H = ['8 h 30', '9 h', '9 h 30', '10 h 30', '11 h', '14 h', '15 h 30', '17 h'];
const busy = [[1, 4], [0, 3, 6], [2, 5], [0, 1, 7], [4]][s.day];
const slots = H.map((h, i) => { const off = busy.indexOf(i) >= 0, on = s.slot === i; return { h, off, on, td: off ? 'line-through' : 'none', bd: on ? '2px solid var(--vert-trait)' : '1px solid ' + (off ? 'var(--trait)' : 'var(--trait-fort)'), bg: on ? 'var(--plein)' : off ? 'var(--creux)' : 'var(--carte)', fg: on ? 'var(--sur-plein)' : off ? 'var(--texte)' : 'var(--texte)', go: () => { if (!off) this.setState({ slot: i }); } }; });
const recap = D[s.day][0] + ' ' + D[s.day][1] + ' déc.' + (s.slot >= 0 ? ' à ' + H[s.slot] : ' · choisissez une heure');
const npsL = (cur, set) => Array.from({ length: 11 }, (_, v) => { const on = cur === v, col = v <= 6 ? 'var(--rouge)' : v <= 8 ? 'var(--laiton)' : 'var(--vert)'; return { v, on, bd: on ? col : 'var(--trait)', bg: on ? col : 'var(--carte)', fg: on ? 'var(--sur-plein)' : 'var(--texte)', pick: () => set(v) }; });
const csL = (cur, set) => [['1', 'Très déçu'], ['2', 'Déçu'], ['3', 'Moyen'], ['4', 'Satisfait'], ['5', 'Ravi']].map(([v, l]) => { const n = Number(v), on = cur === n; return { v, l, on, bd: on ? 'var(--vert-trait)' : 'var(--trait)', bg: on ? 'var(--plein)' : 'var(--carte)', fg: on ? 'var(--sur-plein)' : 'var(--texte-2)', pick: () => set(n) }; });
const nps = npsL(s.nps, (v) => this.setState({ nps: v })), csat = csL(s.cs, (v) => this.setState({ cs: v }));
return { headName: hasG ? g.name : 'Atelio · réservation', g, garages, picking, noRes: picking && garages.length === 0, showCard: hasG && !s.pick,
heroTag: hasG ? g.city + ' · ' + g.spec : 'Réservation en ligne · ateliers Atelio',
heroTitle: hasG ? 'Prendre rendez-vous chez ' + g.name : 'Prendre rendez-vous dans un atelier',
heroSub: hasG ? 'Choisissez un motif et un créneau libre : ' + g.name + ' reçoit votre demande avec votre voiture.' : 'Choisissez d’abord votre atelier, puis un motif et un créneau libre.',
srcLien: s.src === 'lien', srcAtelio: s.src === 'atelio', bgLien: tl.bg, fgLien: tl.fg, bgAtelio: ta.bg, fgAtelio: ta.fg,
viaLien: () => this.setState({ src: 'lien', gid: 0, pick: false, done: false }), viaAtelio: () => this.setState({ src: 'atelio', gid: -1, pick: false, done: false, q: '' }),
openPick: () => this.setState({ pick: true }), onQ: (e) => this.setState({ q: (e && e.target && e.target.value) || '' }),
motifs, days, slots, recap, motifTxt: M[s.motif][0], booking: hasG && !s.pick && !s.done, done: hasG && s.done, mk: s.mk, toggleMk: () => this.setState({ mk: !s.mk }),
confirm: () => { if (s.slot < 0) return; this.setState({ done: true }); notifier({ titre: G[s.gid]?.name ?? 'Atelio', texte: 'Votre rendez-vous est confirmé. Nous vous écrirons la veille.' }); }, restart: () => this.setState({ done: false }),
nps, csat, avisOpen: !s.avisSent, avisSent: s.avisSent, sendAvis: () => { this.setState({ avisSent: true }); notifier({ titre: 'Atelio', texte: 'Merci, votre avis est envoyé à l’atelier.' }); } };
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
          <div style={{ "maxWidth": "1300px", "margin": "0 auto", "padding": "14px 32px", "display": "flex", "flexWrap": "wrap", "alignItems": "center", "justifyContent": "space-between", "gap": "16px" }}>
            {" "}
            <a href="/connexion" style={{ "display": "flex", "alignItems": "center", "gap": "12px", "color": "var(--texte)", "textDecoration": "none" }}>
              {" "}
              <svg width="40" height="40" viewBox="0 0 40 40" role="img" aria-label="Atelio" style={{ "flex": "none", "display": "block" }}>
                <circle cx="20" cy="20" r="18" fill="none" stroke="var(--laiton)" strokeWidth="2"></circle>
                <path d="M12.5 29 L20 11.5 L27.5 29" fill="none" stroke="var(--laiton)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"></path>
                <path d="M15.6 23.4 Q20 20.6 24.4 23.4" fill="none" stroke="var(--vert)" strokeWidth="2" strokeLinecap="round"></path>
                <circle cx="20" cy="22" r="1.4" fill="var(--vert)"></circle>
              </svg>
              {" "}
              <span style={{ "fontFamily": "Archivo", "fontStretch": "112%", "fontWeight": "700", "fontSize": "18px", "letterSpacing": ".04em", "textTransform": "uppercase" }}>
                {v.headName}
              </span>
              {" "}
            </a>
            {" "}
            <div style={{ "display": "flex", "alignItems": "center", "gap": "18px", "fontSize": "14px", "color": "var(--texte-3)" }}>
              <span>
                {"Réservation en ligne avec Atelio"}
              </span>
              <a href="/suivi" style={{ "color": "var(--texte-3)" }}>
                {"Mon suivi"}
              </a>
            </div>
            {" "}
          </div>
          {" "}
        </header>
        {" "}
        <section style={{ "maxWidth": "1300px", "margin": "0 auto", "padding": "36px 32px 0" }}>
          {" "}
          <p style={{ "margin": "0 0 8px", "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "12px", "letterSpacing": ".12em", "textTransform": "uppercase", "color": "var(--vert)" }}>
            {v.heroTag}
          </p>
          {" "}
          <h1 style={{ "margin": "0", "fontFamily": "Archivo", "fontStretch": "118%", "fontWeight": "800", "fontSize": "44px" }}>
            <Mots>{v.heroTitle}</Mots>
          </h1>
          {" "}
          <p style={{ "margin": "8px 0 0", "fontSize": "16px", "color": "var(--texte-2)" }}>
            {v.heroSub}
          </p>
          {" "}
          <div role="group" aria-label="Simulation de l’arrivée sur la page" style={{ "marginTop": "16px", "display": "inline-flex", "flexWrap": "wrap", "gap": "6px", "background": "var(--carte)", "border": "1px dashed var(--trait-fort)", "borderRadius": "14px", "padding": "6px", "fontSize": "13px" }}>
            {" "}
            <span style={{ "alignSelf": "center", "padding": "0 8px", "color": "var(--texte-4)", "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "11px", "letterSpacing": ".08em", "textTransform": "uppercase" }}>
              {"Maquette · le client arrive"}
            </span>
            {" "}
            <button type="button" onClick={v.viaLien} aria-pressed={v.srcLien} style={sx(`min-height: 36px; padding: 0 12px; border-radius: 10px; border: 0; background: ${v.bgLien ?? ""}; color: ${v.fgLien ?? ""}; font-size: 13px; font-weight: 600`)}>
              {"par le lien de l’atelier"}
            </button>
            {" "}
            <button type="button" onClick={v.viaAtelio} aria-pressed={v.srcAtelio} style={sx(`min-height: 36px; padding: 0 12px; border-radius: 10px; border: 0; background: ${v.bgAtelio ?? ""}; color: ${v.fgAtelio ?? ""}; font-size: 13px; font-weight: 600`)}>
              {"depuis atelio.fr (sans atelier choisi)"}
            </button>
            {" "}
          </div>
          {" "}
          <p style={{ "margin": "10px 0 0", "fontSize": "13px", "color": "var(--texte-3)" }}>
            {"Page ouverte depuis le site de l’atelier, sa fiche Google, l’annuaire Atelio, un SMS de rappel ou l’espace client · "}{v.g?.url}
          </p>
          {" "}
        </section>
        {" "}
        <main style={{ "maxWidth": "1300px", "margin": "0 auto", "padding": "24px 32px 80px", "display": "flex", "flexWrap": "wrap", "gap": "24px", "alignItems": "flex-start" }}>
          {" "}
          <div style={{ "flex": "999 1 640px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "18px" }}>
            {" "}
            {v.showCard ? (
              <>
              {" "}
              <section aria-label="Votre atelier" style={{ "background": "var(--carte)", "border": "2px solid var(--vert-trait)", "borderRadius": "18px", "padding": "22px 24px", "boxShadow": "0 14px 34px -20px rgba(0,0,0,.14)" }}>
                {" "}
                <div style={{ "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "12px", "letterSpacing": ".12em", "textTransform": "uppercase", "color": "var(--vert)" }}>
                  {"Votre rendez-vous chez"}
                </div>
                {" "}
                <div style={{ "display": "flex", "flexWrap": "wrap", "gap": "18px", "alignItems": "flex-start", "marginTop": "10px" }}>
                  {" "}
                  <div aria-hidden="true" style={sx(`flex: none; width: 64px; height: 64px; border-radius: 16px; background: ${v.g?.col ?? ""}; color: var(--sur-plein); display: flex; align-items: center; justify-content: center; font-family: Archivo; font-weight: 700; font-size: 22px; letter-spacing: .02em`)}>
                    {v.g?.ini}
                  </div>
                  {" "}
                  <div style={{ "flex": "1 1 260px", "minWidth": "0" }}>
                    {" "}
                    <div style={{ "display": "flex", "flexWrap": "wrap", "alignItems": "center", "gap": "8px" }}>
                      <strong style={{ "fontSize": "22px", "fontWeight": "640" }}>
                        {v.g?.name}
                      </strong>
                      <span style={{ "background": "var(--vert-doux)", "color": "var(--vert)", "borderRadius": "20px", "padding": "3px 10px", "fontSize": "12px", "fontWeight": "600" }}>
                        {"✓ Atelier vérifié Atelio"}
                      </span>
                    </div>
                    {" "}
                    <div style={{ "marginTop": "6px", "fontSize": "14px", "color": "var(--texte-2)", "display": "flex", "flexWrap": "wrap", "gap": "6px 18px" }}>
                      {" "}
                      <span style={{ "display": "inline-flex", "gap": "6px", "alignItems": "center" }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--vert)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"></path>
                          <circle cx="12" cy="9.5" r="2.5"></circle>
                        </svg>
                        {v.g?.addr}
                      </span>
                      {" "}
                      <span style={{ "display": "inline-flex", "gap": "6px", "alignItems": "center" }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--vert)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"></path>
                        </svg>
                        {v.g?.tel}
                      </span>
                      {" "}
                      <span style={{ "display": "inline-flex", "gap": "6px", "alignItems": "center" }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--vert)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <circle cx="12" cy="12" r="9"></circle>
                          <path d="M12 7v5l3 2"></path>
                        </svg>
                        {v.g?.hours}
                      </span>
                      {" "}
                    </div>
                    {" "}
                    <div style={{ "marginTop": "8px", "fontSize": "14px", "color": "var(--texte-3)" }}>
                      {v.g?.spec}{" · "}
                      <span style={{ "color": "var(--laiton)" }} aria-hidden="true">
                        {"★"}
                      </span>
                      {" "}
                      <strong style={{ "color": "var(--texte)" }}>
                        {v.g?.note}
                      </strong>
                      {" ("}{v.g?.avis}{" avis)"}
                    </div>
                    {" "}
                  </div>
                  {" "}
                  <div style={{ "flex": "0 1 200px", "display": "flex", "flexDirection": "column", "gap": "8px" }}>
                    {" "}
                    <div className="ph" aria-hidden="true" style={{ "height": "74px", "borderRadius": "12px", "position": "relative" }}>
                      <span style={{ "position": "absolute", "left": "50%", "top": "50%", "translate": "-50% -60%", "width": "16px", "height": "16px", "borderRadius": "50% 50% 50% 0", "rotate": "-45deg", "background": "var(--rouge-plein)" }}></span>
                    </div>
                    {" "}
                    <a href="/vitrine" style={{ "display": "flex", "alignItems": "center", "justifyContent": "center", "minHeight": "40px", "borderRadius": "12px", "background": "var(--plein)", "color": "var(--sur-plein)", "textDecoration": "none", "fontSize": "14px", "fontWeight": "600" }}>
                      {"Découvrir l’atelier"}
                    </a>
                    {" "}
                    <button type="button" onClick={v.openPick} style={{ "minHeight": "40px", "borderRadius": "12px", "border": "1.5px solid var(--vert-trait)", "background": "var(--carte)", "color": "var(--vert)", "fontSize": "14px", "fontWeight": "600" }}>
                      {"Changer d’atelier"}
                    </button>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
                <p style={{ "margin": "14px 0 0", "fontSize": "13px", "color": "var(--texte-3)", "lineHeight": "1.5" }}>
                  {"Votre demande part directement dans le planning de cet atelier. C’est lui qui vous confirme le rendez-vous et vous établit le devis. Atelio est seulement l’outil de réservation."}
                </p>
                {" "}
              </section>
              {" "}
              </>
            ) : null}
            {" "}
            {v.picking ? (
              <>
              {" "}
              <section aria-label="Choisir un atelier" style={{ "background": "var(--carte)", "border": "1px solid var(--trait)", "borderRadius": "18px", "padding": "24px", "boxShadow": "0 14px 34px -20px rgba(0,0,0,.14)" }}>
                {" "}
                <div style={{ "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "12px", "letterSpacing": ".12em", "textTransform": "uppercase", "color": "var(--vert)" }}>
                  {"Étape 0"}
                </div>
                {" "}
                <h2 style={{ "margin": "4px 0 6px", "fontSize": "20px", "fontWeight": "600" }}>
                  {"Dans quel atelier voulez-vous aller ?"}
                </h2>
                {" "}
                <p style={{ "margin": "0 0 14px", "fontSize": "14px", "color": "var(--texte-3)" }}>
                  {"Cherchez par ville, nom d’atelier ou marque de votre voiture. Seuls les ateliers qui utilisent Atelio et acceptent la réservation en ligne sont affichés."}
                </p>
                {" "}
                <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                  {"Ville, atelier ou marque"}
                  <input type="search" onChange={v.onQ} placeholder="ex. Lyon, Porsche, Rétro…" style={{ "minHeight": "46px", "border": "1px solid var(--trait-fort)", "borderRadius": "12px", "padding": "0 12px", "fontSize": "15px", "boxSizing": "border-box", "background": "var(--carte)" }} />
                </label>
                {" "}
                <div style={{ "marginTop": "12px", "display": "flex", "flexDirection": "column", "gap": "10px" }}>
                  {" "}
                  {list(v.garages).map((x: any, __i: number) => (
                    <Fragment key={__i}>
                    <button type="button" onClick={x?.pick} aria-pressed={x?.on} style={sx(`text-align: left; display: flex; gap: 14px; align-items: center; padding: 12px 14px; border-radius: 16px; border: ${x?.bd ?? ""}; background: ${x?.bg ?? ""}; color: var(--texte)`)}>
                      {" "}
                      <span aria-hidden="true" style={sx(`flex: none; width: 46px; height: 46px; border-radius: 12px; background: ${x?.col ?? ""}; color: var(--texte); display: flex; align-items: center; justify-content: center; font-family: Archivo; font-weight: 700; font-size: 16px`)}>
                        {x?.ini}
                      </span>
                      {" "}
                      <span style={{ "flex": "1", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "2px" }}>
                        <strong style={{ "fontSize": "16px", "fontWeight": "600" }}>
                          {x?.name}
                        </strong>
                        <span style={{ "fontSize": "13px", "color": "var(--texte-3)" }}>
                          {x?.city}{" · "}{x?.spec}
                        </span>
                        <span style={{ "fontSize": "12px", "color": "var(--vert)", "fontWeight": "600" }}>
                          {"Photos, réalisations et avis sur sa page vitrine"}
                        </span>
                      </span>
                      {" "}
                      <span style={{ "flex": "none", "fontSize": "13px", "color": "var(--texte-2)", "textAlign": "right" }}>
                        <span style={{ "color": "var(--laiton)" }} aria-hidden="true">
                          {"★"}
                        </span>
                        {" "}
                        <strong>
                          {x?.note}
                        </strong>
                        <br />
                        <span style={{ "color": "var(--texte-4)" }}>
                          {x?.avis}{" avis"}
                        </span>
                      </span>
                      {" "}
                    </button>
                    </Fragment>
                  ))}
                  {" "}
                  {v.noRes ? (
                    <>
                    <p style={{ "margin": "0", "fontSize": "14px", "color": "var(--texte-3)", "background": "var(--creux)", "borderRadius": "12px", "padding": "12px" }}>
                      {"Aucun atelier trouvé. Essayez une autre ville ou une autre marque."}
                    </p>
                    </>
                  ) : null}
                  {" "}
                </div>
                {" "}
              </section>
              {" "}
              </>
            ) : null}
            {" "}
            {v.booking ? (
              <>
              {" "}
              <section style={{ "background": "var(--carte)", "border": "1px solid var(--trait)", "borderRadius": "18px", "padding": "24px", "boxShadow": "0 14px 34px -20px rgba(0,0,0,.14)" }}>
                {" "}
                <div style={{ "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "12px", "letterSpacing": ".12em", "textTransform": "uppercase", "color": "var(--vert)" }}>
                  {"Étape 1"}
                </div>
                {" "}
                <h2 style={{ "margin": "4px 0 6px", "fontSize": "20px", "fontWeight": "600" }}>
                  {"Pour quoi venez-vous ?"}
                </h2>
                {" "}
                <p style={{ "margin": "0 0 14px", "fontSize": "14px", "color": "var(--texte-3)" }}>
                  {"Le temps et le prix des travaux vous seront donnés dans le devis, après que l’atelier a vu la voiture."}
                </p>
                {" "}
                <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(min(100%, 180px), 1fr))", "gap": "10px" }}>
                  {" "}
                  {list(v.motifs).map((m: any, __i: number) => (
                    <Fragment key={__i}>
                    <button type="button" onClick={m?.go} aria-pressed={m?.on} style={sx(`text-align: left; padding: 14px 16px; border-radius: 16px; border: ${m?.bd ?? ""}; background: ${m?.bg ?? ""}; color: var(--texte); display: flex; flex-direction: column; gap: 3px`)}>
                      <strong style={{ "fontSize": "15px", "fontWeight": "600" }}>
                        {m?.t}
                      </strong>
                      <span style={{ "fontSize": "13px", "color": "var(--texte-3)" }}>
                        {m?.d}
                      </span>
                    </button>
                    </Fragment>
                  ))}
                  {" "}
                </div>
                {" "}
              </section>
              {" "}
              <section style={{ "background": "var(--carte)", "border": "1px solid var(--trait)", "borderRadius": "18px", "padding": "24px", "boxShadow": "0 14px 34px -20px rgba(0,0,0,.14)" }}>
                {" "}
                <div style={{ "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "12px", "letterSpacing": ".12em", "textTransform": "uppercase", "color": "var(--vert)" }}>
                  {"Étape 2"}
                </div>
                {" "}
                <h2 style={{ "margin": "4px 0 14px", "fontSize": "20px", "fontWeight": "600" }}>
                  {"Votre voiture"}
                </h2>
                {" "}
                <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(min(100%, 200px), 1fr))", "gap": "10px" }}>
                  {" "}
                  <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                    {"Marque et modèle"}
                    <input type="text" defaultValue="Renault R5 Alpine" style={{ "minHeight": "46px", "border": "1px solid var(--trait-fort)", "borderRadius": "12px", "padding": "0 12px", "fontSize": "15px", "boxSizing": "border-box", "background": "var(--carte)" }} />
                  </label>
                  {" "}
                  <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                    {"Année"}
                    <input type="text" defaultValue="1979" style={{ "minHeight": "46px", "border": "1px solid var(--trait-fort)", "borderRadius": "12px", "padding": "0 12px", "fontSize": "15px", "boxSizing": "border-box", "background": "var(--carte)" }} />
                  </label>
                  {" "}
                  <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                    {"Immatriculation"}
                    <input type="text" defaultValue="YZ-901-AB" style={{ "minHeight": "46px", "border": "1px solid var(--trait-fort)", "borderRadius": "12px", "padding": "0 12px", "fontSize": "15px", "boxSizing": "border-box", "background": "var(--carte)" }} />
                  </label>
                  {" "}
                </div>
                {" "}
                <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500", "marginTop": "10px" }}>
                  {"Ce que vous avez remarqué"}
                  <textarea rows="2" style={{ "border": "1px solid var(--trait-fort)", "borderRadius": "12px", "padding": "10px 12px", "fontSize": "15px", "resize": "vertical" }} defaultValue={"Bruit de claquement moteur à froid, disparaît après 5 minutes."} />
                </label>
                {" "}
              </section>
              {" "}
              <section style={{ "background": "var(--carte)", "border": "1px solid var(--trait)", "borderRadius": "18px", "padding": "24px", "boxShadow": "0 14px 34px -20px rgba(0,0,0,.14)" }}>
                {" "}
                <div style={{ "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "12px", "letterSpacing": ".12em", "textTransform": "uppercase", "color": "var(--vert)" }}>
                  {"Étape 3"}
                </div>
                {" "}
                <h2 style={{ "margin": "4px 0 14px", "fontSize": "20px", "fontWeight": "600" }}>
                  {"Choisissez un créneau"}
                </h2>
                {" "}
                <div style={{ "display": "flex", "flexWrap": "wrap", "gap": "8px", "marginBottom": "14px" }}>
                  {list(v.days).map((d: any, __i: number) => (
                    <Fragment key={__i}>
                    <button type="button" onClick={d?.go} aria-pressed={d?.on} style={sx(`min-width: 92px; min-height: 64px; padding: 8px 12px; border-radius: 16px; border: ${d?.bd ?? ""}; background: ${d?.bg ?? ""}; color: ${d?.fg ?? ""}; display: flex; flex-direction: column; align-items: center; justify-content: center`)}>
                      <span style={{ "fontSize": "12px" }}>
                        {d?.w}
                      </span>
                      <strong style={{ "fontSize": "18px", "fontWeight": "600" }}>
                        {d?.n}
                      </strong>
                    </button>
                    </Fragment>
                  ))}
                </div>
                {" "}
                <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fill, minmax(96px, 1fr))", "gap": "8px" }}>
                  {list(v.slots).map((t: any, __i: number) => (
                    <Fragment key={__i}>
                    <button type="button" onClick={t?.go} aria-pressed={t?.on} style={sx(`min-height: 46px; border-radius: 12px; border: ${t?.bd ?? ""}; background: ${t?.bg ?? ""}; color: ${t?.fg ?? ""}; font-size: 15px; font-weight: 600; text-decoration: ${t?.td ?? ""}`)}>
                      {t?.h}
                    </button>
                    </Fragment>
                  ))}
                </div>
                {" "}
                <p style={{ "margin": "10px 0 0", "fontSize": "13px", "color": "var(--texte-3)" }}>
                  {"Seuls les créneaux réellement libres sont proposés (ponts, équipe et congés pris en compte)."}
                </p>
                {" "}
              </section>
              {" "}
              <section style={{ "background": "var(--carte)", "border": "1px solid var(--trait)", "borderRadius": "18px", "padding": "24px", "boxShadow": "0 14px 34px -20px rgba(0,0,0,.14)" }}>
                {" "}
                <div style={{ "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "12px", "letterSpacing": ".12em", "textTransform": "uppercase", "color": "var(--vert)" }}>
                  {"Étape 4"}
                </div>
                {" "}
                <h2 style={{ "margin": "4px 0 14px", "fontSize": "20px", "fontWeight": "600" }}>
                  {"Vos coordonnées"}
                </h2>
                {" "}
                <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(min(100%, 200px), 1fr))", "gap": "10px" }}>
                  {" "}
                  <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                    {"Nom"}
                    <input type="text" defaultValue="Thomas K." style={{ "minHeight": "46px", "border": "1px solid var(--trait-fort)", "borderRadius": "12px", "padding": "0 12px", "fontSize": "15px", "boxSizing": "border-box", "background": "var(--carte)" }} />
                  </label>
                  {" "}
                  <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                    {"Téléphone"}
                    <input type="text" defaultValue="06 •• •• •• 31" style={{ "minHeight": "46px", "border": "1px solid var(--trait-fort)", "borderRadius": "12px", "padding": "0 12px", "fontSize": "15px", "boxSizing": "border-box", "background": "var(--carte)" }} />
                  </label>
                  {" "}
                  <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                    {"E-mail"}
                    <input type="text" defaultValue="thomas.k@exemple.fr" style={{ "minHeight": "46px", "border": "1px solid var(--trait-fort)", "borderRadius": "12px", "padding": "0 12px", "fontSize": "15px", "boxSizing": "border-box", "background": "var(--carte)" }} />
                  </label>
                  {" "}
                </div>
                {" "}
                <div style={{ "marginTop": "14px", "display": "flex", "flexDirection": "column", "gap": "10px", "fontSize": "14px" }}>
                  {" "}
                  <label style={{ "display": "flex", "gap": "10px", "alignItems": "flex-start" }}>
                    <input type="checkbox" defaultChecked style={{ "width": "20px", "height": "20px", "margin": "1px 0 0", "accentColor": "var(--vert)" }} />
                    {"Recevoir la confirmation et un rappel par SMS la veille"}
                  </label>
                  {" "}
                  <label style={{ "display": "flex", "gap": "10px", "alignItems": "flex-start" }}>
                    <input type="checkbox" onChange={v.toggleMk} style={{ "width": "20px", "height": "20px", "margin": "1px 0 0", "accentColor": "var(--vert)" }} />
                    {"Recevoir les rappels d’entretien de ma voiture (facultatif, désinscription en un clic)"}
                  </label>
                  {" "}
                  <p style={{ "margin": "0", "fontSize": "13px", "color": "var(--texte-2)", "lineHeight": "1.5", "background": "var(--vert-doux)", "borderRadius": "12px", "padding": "10px 12px" }}>
                    {"Après la restitution, l’atelier vous enverra 2 questions sur votre satisfaction (facultatif). Vos réponses l’aident à s’améliorer."}
                  </p>
                  {" "}
                  <p style={{ "margin": "0", "fontSize": "12px", "color": "var(--texte-3)", "lineHeight": "1.5" }}>
                    {"Vos données servent uniquement à ce rendez-vous et au suivi de votre voiture par l’atelier. Vous pouvez demander à les consulter ou les supprimer à tout moment."}
                  </p>
                  {" "}
                </div>
                {" "}
                <button type="button" onClick={v.confirm} style={{ "marginTop": "16px", "width": "100%", "minHeight": "52px", "borderRadius": "14px", "border": "0", "background": "var(--plein)", "color": "var(--sur-plein)", "fontSize": "16px", "fontWeight": "600" }}>
                  {"Confirmer chez "}{v.g?.name}{" · "}{v.recap}
                </button>
                {" "}
              </section>
              {" "}
              </>
            ) : null}
            {" "}
            {v.done ? (
              <>
              {" "}
              <section style={{ "background": "var(--carte)", "border": "1px solid var(--trait)", "borderRadius": "18px", "boxShadow": "0 14px 34px -20px rgba(0,0,0,.14)", "textAlign": "center", "padding": "40px 24px" }}>
                {" "}
                <div style={{ "width": "64px", "height": "64px", "margin": "0 auto 14px", "borderRadius": "50%", "background": "var(--vert-doux)", "display": "flex", "alignItems": "center", "justifyContent": "center" }}>
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="var(--vert)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12l5 5 9-10"></path>
                  </svg>
                </div>
                {" "}
                <h2 style={{ "margin": "0 0 6px", "fontSize": "26px", "fontWeight": "600" }}>
                  {"Rendez-vous confirmé chez "}{v.g?.name}
                </h2>
                {" "}
                <p style={{ "margin": "0 0 4px", "fontSize": "16px" }}>
                  {v.recap}{" · "}{v.motifTxt}
                </p>
                {" "}
                <p style={{ "margin": "0 0 4px", "fontSize": "14px", "color": "var(--texte-2)" }}>
                  {v.g?.addr}{" · "}{v.g?.tel}
                </p>
                {" "}
                <p style={{ "margin": "0 0 18px", "fontSize": "14px", "color": "var(--texte-3)" }}>
                  {"Confirmation envoyée par SMS et e-mail. Rappel la veille à 18 h. Ajouté à votre agenda."}
                </p>
                {" "}
                <button type="button" onClick={v.restart} style={{ "minHeight": "44px", "padding": "0 18px", "borderRadius": "12px", "border": "1.5px solid var(--vert-trait)", "background": "var(--carte)", "color": "var(--vert)", "fontSize": "14px", "fontWeight": "600" }}>
                  {"Modifier ou annuler"}
                </button>
                {" "}
              </section>
              {" "}
              </>
            ) : null}
            {" "}
          </div>
          {" "}
          <aside style={{ "flex": "1 1 360px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "18px" }}>
            {" "}
            <section style={{ "background": "var(--carte)", "border": "1px solid var(--trait)", "borderRadius": "18px", "padding": "24px", "boxShadow": "0 14px 34px -20px rgba(0,0,0,.14)" }}>
              {" "}
              <div style={{ "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "12px", "letterSpacing": ".12em", "textTransform": "uppercase", "color": "var(--vert)" }}>
                {"Après la restitution"}
              </div>
              {" "}
              <h2 style={{ "margin": "4px 0 6px", "fontSize": "20px", "fontWeight": "600" }}>
                {"Votre avis sur "}{v.g?.name}
              </h2>
              {" "}
              <p style={{ "margin": "0 0 12px", "fontSize": "14px", "color": "var(--texte-2)" }}>
                {"2 questions envoyées 3 jours après que vous avez récupéré votre voiture. Moins d’une minute."}
              </p>
              {" "}
              {v.avisOpen ? (
                <>
                {" "}
                <div style={{ "fontSize": "14px", "fontWeight": "600", "marginBottom": "8px" }}>
                  {"Recommanderiez-vous cet atelier à un proche ?"}
                </div>
                {" "}
                <div style={{ "display": "grid", "gridTemplateColumns": "repeat(11, minmax(0, 1fr))", "gap": "4px" }}>
                  {list(v.nps).map((n: any, __i: number) => (
                    <Fragment key={__i}>
                    <button type="button" onClick={n?.pick} aria-label={`Note ${n?.v ?? ""} sur 10`} aria-pressed={n?.on} style={sx(`min-height: 40px; padding: 0; border-radius: 10px; border: 1px solid ${n?.bd ?? ""}; background: ${n?.bg ?? ""}; color: ${n?.fg ?? ""}; font-size: 14px; font-weight: 600`)}>
                      {n?.v}
                    </button>
                    </Fragment>
                  ))}
                </div>
                {" "}
                <div style={{ "display": "flex", "justifyContent": "space-between", "fontSize": "11px", "color": "var(--texte-3)", "margin": "4px 0 14px" }}>
                  <span>
                    {"Pas du tout probable"}
                  </span>
                  <span>
                    {"Très probable"}
                  </span>
                </div>
                {" "}
                <div style={{ "fontSize": "14px", "fontWeight": "600", "marginBottom": "8px" }}>
                  {"Êtes-vous satisfait des travaux et du suivi ?"}
                </div>
                {" "}
                <div style={{ "display": "grid", "gridTemplateColumns": "repeat(5, minmax(0, 1fr))", "gap": "6px", "marginBottom": "12px" }}>
                  {list(v.csat).map((c: any, __i: number) => (
                    <Fragment key={__i}>
                    <button type="button" onClick={c?.pick} aria-pressed={c?.on} style={sx(`min-height: 52px; padding: 4px; border-radius: 12px; border: 1px solid ${c?.bd ?? ""}; background: ${c?.bg ?? ""}; color: ${c?.fg ?? ""}; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px`)}>
                      <strong style={{ "fontSize": "16px" }}>
                        {c?.v}
                      </strong>
                      <span style={{ "fontSize": "10px", "lineHeight": "1.1" }}>
                        {c?.l}
                      </span>
                    </button>
                    </Fragment>
                  ))}
                </div>
                {" "}
                <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500" }}>
                  {"Votre commentaire"}
                  <textarea rows="3" style={{ "border": "1px solid var(--trait-fort)", "borderRadius": "12px", "padding": "10px 12px", "fontSize": "14px", "resize": "vertical" }} defaultValue={"Travail soigné, photos à chaque étape, et la 4L roule comme neuve."} />
                </label>
                {" "}
                <label style={{ "display": "flex", "gap": "10px", "alignItems": "flex-start", "fontSize": "13px", "marginTop": "10px" }}>
                  <input type="checkbox" defaultChecked style={{ "width": "18px", "height": "18px", "margin": "0", "accentColor": "var(--vert)" }} />
                  {"L’atelier peut publier mon avis avec mon prénom"}
                </label>
                {" "}
                <button type="button" onClick={v.sendAvis} style={{ "marginTop": "12px", "width": "100%", "minHeight": "46px", "borderRadius": "12px", "border": "0", "background": "var(--laiton)", "color": "var(--sur-plein)", "fontSize": "15px", "fontWeight": "700" }}>
                  {"Envoyer mes réponses"}
                </button>
                {" "}
                </>
              ) : null}
              {" "}
              {v.avisSent ? (
                <>
                <div style={{ "background": "var(--vert-doux)", "color": "var(--vert)", "borderRadius": "12px", "padding": "14px", "fontSize": "14px", "fontWeight": "600" }}>
                  {"✓ Merci ! Vos réponses sont transmises à l’atelier."}
                </div>
                </>
              ) : null}
              {" "}
            </section>
            {" "}
            <section style={{ "background": "var(--carte)", "border": "1px solid var(--trait)", "borderRadius": "18px", "padding": "24px", "boxShadow": "0 14px 34px -20px rgba(0,0,0,.14)" }}>
              {" "}
              <h2 style={{ "margin": "0 0 6px", "fontSize": "18px", "fontWeight": "600" }}>
                {"Ce qu’en disent les clients"}
              </h2>
              {" "}
              <div style={{ "padding": "12px 0", "borderTop": "1px solid var(--trait)" }}>
                <div style={{ "display": "flex", "justifyContent": "space-between", "gap": "8px", "fontSize": "14px" }}>
                  <strong style={{ "fontWeight": "600" }}>
                    {"Patrick L. · 4L GTL"}
                  </strong>
                  <span style={{ "color": "var(--laiton)" }} aria-label="5 étoiles sur 5">
                    {"★★★★★"}
                  </span>
                </div>
                <p style={{ "margin": "4px 0 0", "fontSize": "14px", "lineHeight": "1.5", "color": "var(--texte-2)" }}>
                  {"« Suivi parfait, photos à chaque étape, et j’ai payé le solde depuis mon canapé. »"}
                </p>
              </div>
              <div style={{ "padding": "12px 0", "borderTop": "1px solid var(--trait)" }}>
                <div style={{ "display": "flex", "justifyContent": "space-between", "gap": "8px", "fontSize": "14px" }}>
                  <strong style={{ "fontWeight": "600" }}>
                    {"Claire M. · 2CV"}
                  </strong>
                  <span style={{ "color": "var(--laiton)" }} aria-label="5 étoiles sur 5">
                    {"★★★★★"}
                  </span>
                </div>
                <p style={{ "margin": "4px 0 0", "fontSize": "14px", "lineHeight": "1.5", "color": "var(--texte-2)" }}>
                  {"« Le vert Bambou est exactement celui d’origine. Délais tenus. »"}
                </p>
              </div>
              <div style={{ "padding": "12px 0", "borderTop": "1px solid var(--trait)" }}>
                <div style={{ "display": "flex", "justifyContent": "space-between", "gap": "8px", "fontSize": "14px" }}>
                  <strong style={{ "fontWeight": "600" }}>
                    {"Julien R. · 205 GTI"}
                  </strong>
                  <span style={{ "color": "var(--laiton)" }} aria-label="4 étoiles sur 5">
                    {"★★★★"}
                  </span>
                </div>
                <p style={{ "margin": "4px 0 0", "fontSize": "14px", "lineHeight": "1.5", "color": "var(--texte-2)" }}>
                  {"« Très bon travail sur la culasse, un peu d’attente sur la rectification. »"}
                </p>
              </div>
              {" "}
            </section>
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
