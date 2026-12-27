// @ts-nocheck
"use client";
// Écran généré depuis la maquette (maquette/SuiviClient.html) par scripts/convertir-maquette.mjs.
// On peut maintenant le modifier à la main : c'est du React normal.
import { Fragment } from "react";
import { DCLogic, sx, list } from "@/lib/dc";
import { CoeurLiquide, Mots } from "@/components/anime";
import BoutonJustificatif from "@/components/comptoir/BoutonJustificatif";
import { notifier } from "@/lib/bulles";


const NOUVELLES = ["Étape terminée : les roulements arrière sont remplacés.", "3 nouvelles photos de votre voiture.", "La facture F-090 est à régler en ligne.", "Un nouveau devis attend votre signature."];
const rappelerNotifications = () => NOUVELLES.slice(1).forEach((texte, i) => setTimeout(() => notifier({ titre: "Atelier Rétro Mécanique", texte, duree: 9000 }), i * 650));

class Component extends DCLogic {
componentDidMount() { this.arrivee = setTimeout(() => notifier({ titre: "Atelier Rétro Mécanique", texte: NOUVELLES[3], duree: 9000 }), 1800); }
componentWillUnmount() { clearTimeout(this.arrivee); }
constructor(p) {
super(p);
this.state = { dec: {}, paid: {}, payOpen: null, just: null, method: 'cb', draft: '', msgs: [
{ me: false, d: '4 déc.', t: 'Bonjour, en découpant le bas de caisse on a trouvé le plancher arrière droit percé. Photos ajoutées, je vous envoie un devis.' },
{ me: true, d: '4 déc.', t: 'Merci. C’est grave ? On peut attendre le printemps ?' },
{ me: false, d: '5 déc.', t: 'Déconseillé : c’est structurel. Le devis est dans « À valider ». Les cylindres de roue étaient aussi grippés, on les a remplacés.' }
] };
}
renderVals() {
const s = this.state;
const A = [
{ id: 'q', kind: 'Devis complémentaire', date: 'Reçu le 5 déc.', title: 'Soudure du plancher arrière droit', text: 'Découpe de la zone percée, tôle de réparation, traitement et cire de corps creux. 6 h de tôlerie et 1,5 h de peinture incluses.', eur: '577 €', v: 577 },
{ id: 'x', kind: 'Dépense imprévue', date: 'Reçue le 5 déc.', title: 'Cylindres de roue arrière', text: 'Grippés au démontage des freins, remplacés pour la sécurité. Pièces et 30 min de main-d’œuvre.', eur: '64 €', v: 64 }
];
const three = (n) => n >= 300 ? '3 prélèvements de ' + Math.ceil(n / 3).toLocaleString('fr-FR') + ' € : aujourd’hui, dans 30 jours et dans 60 jours, sans frais.' : 'Le paiement en 3 fois est proposé à partir de 300 €.';
const methods = [['cb', 'Carte bancaire'], ['wire', 'Virement instantané'], ['three', '3 fois sans frais']].map(([id, l]) => { const on = s.method === id; return { l, on, bd: on ? 'var(--vert-trait)' : 'var(--trait-fort)', bg: on ? 'var(--plein)' : 'var(--carte)', fg: on ? 'var(--sur-plein)' : 'var(--texte-2)', go: () => this.setState({ method: id }) }; });
const PM = { methods, isCard: s.method === 'cb', isWire: s.method === 'wire', isThree: s.method === 'three', closePay: () => this.setState({ payOpen: null }) };
const asks = A.map(a => { const d = s.dec[a.id];
const quote = a.id === 'q', closed = d === 'ok' || d === 'no';
return { ...a, ...PM, open: !d, signing: d === 'sign', closed, border: closed ? 'var(--trait)' : 'var(--vert-trait)', deposit: Math.round(a.v * 0.3),
sign: () => this.setState({ dec: Object.assign({}, s.dec, { [a.id]: 'pay' }), method: 'cb' }), paying: d === 'pay', threeTxt: three(Math.round(a.v * 0.3)),
payDep: () => { notifier({ titre: 'Atelier Rétro Mécanique', texte: 'Acompte reçu, merci. Nous continuons les travaux.' }); this.setState({ dec: Object.assign({}, s.dec, { [a.id]: 'ok' }), paid: Object.assign({}, s.paid, { dep: true }), just: 'dep' }); },
result: d === 'ok' ? (quote ? 'Signé · acompte payé' : 'Validé aujourd’hui') : 'Refusé : le garage est prévenu', resBg: d === 'ok' ? 'var(--vert-doux)' : 'var(--creux)', resFg: d === 'ok' ? 'var(--vert)' : 'var(--texte-2)',
yes: () => this.setState({ dec: Object.assign({}, s.dec, { [a.id]: quote ? 'sign' : 'ok' }) }), no: () => this.setState({ dec: Object.assign({}, s.dec, { [a.id]: 'no' }) }) };
});
let validated = 3450, waiting = 0;
A.forEach(a => { if (s.dec[a.id] === 'ok') validated += a.v; if (!s.dec[a.id]) waiting += a.v; });
const fmt = (n) => n.toLocaleString('fr-FR');
const depAmt = Math.round(577 * 0.3);
const solde = validated - 1690 - 312 - (s.paid.dep ? depAmt : 0);
const P = [
{ id: 'f087', t: 'Facture F-087', sub: 'Freins, moteur, amortisseurs, pneus, roulements · payée en 3 fois', amt: 1690, st: '2 échéances sur 3 · prochaine le 2 janv.', k: 'info', rc: 1 },
{ id: 'f090', t: 'Facture F-090', sub: 'Pièces du train arrière : kit roulements, flexibles · à régler avant le 15 déc.', amt: 312, payable: 1 }
];
if (s.paid.dep) P.push({ id: 'dep', t: 'Acompte devis plancher', sub: '30 % du devis signé de 577 €', amt: depAmt, st: 'Payé aujourd’hui', k: 'ok', rc: 1 });
P.push({ id: 'solde', t: 'Solde à la livraison', sub: 'Estimé d’après les devis validés, ajusté sur la facture finale', amt: solde, later: 1 });
const pays = P.map(p => { const paid = !!s.paid[p.id] && p.id !== 'dep';
const st = p.payable ? (paid ? 'Payée aujourd’hui' : 'À régler') : p.later ? 'Fin des travaux' : p.st;
const k = p.payable ? (paid ? 'ok' : 'warn') : p.later ? 'mute' : p.k;
const pal = { ok: ['var(--vert-doux)', 'var(--vert)'], warn: ['var(--rouge-doux)', 'var(--rouge)'], info: ['var(--bleu-doux)', 'var(--bleu)'], mute: ['var(--creux)', 'var(--texte-2)'] }[k];
return { ...PM, t: p.t, sub: p.sub, eur: fmt(p.amt), st, bg: pal[0], fg: pal[1], canPay: !!p.payable && !paid && s.payOpen !== p.id, later: !!p.later, laterTxt: 'Payable dès le 18 déc.', rc: !!p.rc || paid,
form: s.payOpen === p.id, threeTxt: three(p.amt), justPaid: s.just === p.id, rcNo: p.id === 'dep' ? 'R-2026-0418' : 'R-2026-0417',
open: () => this.setState({ payOpen: p.id, method: 'cb' }), confirm: () => { this.setState({ paid: Object.assign({}, s.paid, { [p.id]: true }), payOpen: null, just: p.id }); notifier({ titre: 'Atelier Rétro Mécanique', texte: 'Paiement reçu, merci. Votre reçu est disponible.' }); } }; });
const dueNow = s.paid.f090 ? 0 : 312;
const ST = [['Freins arrière, flexibles et purge', 2, 'Terminé · 12 oct.'], ['Entretien moteur', 2, 'Terminé · 19 oct.'], ['Amortisseurs', 2, 'Terminé · 9 nov.'], ['Pneumatiques', 2, 'Terminé · 16 nov.'], ['Roulements des bras arrière', 2, 'Terminé · 3 déc.'], ['Bas de caisse : soudure', 1, 'En cours'], ['Plancher arrière droit', 0, 'Attend votre accord'], ['Passages de roue, électricité, intérieur', 0, 'À venir']];
const steps = ST.map(x => ({ t: x[0], info: x[2], ring: x[1] ? 'var(--vert)' : 'var(--texte)', fill: x[1] === 2 ? 'var(--vert)' : (x[1] === 1 ? 'var(--creux)' : 'var(--carte)'), weight: x[1] === 1 ? 600 : 400 }));
const msgs = s.msgs.map(m => ({ ...m, who: m.me ? 'Vous' : 'Atelier', side: m.me ? 'flex-end' : 'flex-start', bg: m.me ? 'var(--vert-doux)' : 'var(--creux)', fg: m.me ? 'var(--vert)' : 'var(--texte)' }));
return { pays, methods, isCard: s.method === 'cb', isWire: s.method === 'wire', isThree: s.method === 'three', closePay: () => this.setState({ payOpen: null }), dueNow: fmt(dueNow), dueCol: dueNow ? 'var(--rouge)' : 'var(--vert)',
avis: !!s.avis, openAvis: () => this.setState({ avis: true }), closeAvis: () => this.setState({ avis: false }), asks, steps, msgs, pending: A.filter(a => !s.dec[a.id]).length, validated: fmt(validated), waiting: fmt(waiting), draft: s.draft,
type: (e) => this.setState({ draft: e.target.value }),
send: () => { if (!s.draft.trim()) return; this.setState({ msgs: s.msgs.concat([{ me: true, d: 'à l’instant', t: s.draft }]), draft: '' }); },
photos: [{ t: 'Plancher AR droit', d: 'percé · 4 déc.' }, { t: 'Bas de caisse', d: 'après découpe · 4 déc.' }, { t: 'Cylindres', d: 'grippés · 5 déc.' }, { t: 'Train arrière', d: 'remonté · 3 déc.' }, { t: 'Roulements', d: 'usés · 30 nov.' }, { t: 'Arrivée', d: 'à l’atelier · 2 déc.' }] };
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
                {"Mon garage"}
              </span>
              {" "}
            </a>
            {" "}
            <div style={{ "display": "flex", "alignItems": "center", "gap": "18px", "fontSize": "14px", "color": "var(--texte-3)" }}>
              <button type="button" onClick={v.openAvis} style={{ "minHeight": "40px", "padding": "0 14px", "borderRadius": "20px", "border": "1px solid var(--trait)", "background": "transparent", "color": "var(--texte)", "fontSize": "13px", "fontWeight": "600" }}>
                {"Donner mon avis"}
              </button>
              <a className="on-dark" href="/rendez-vous" style={{ "color": "var(--sur-plein)", "background": "var(--plein)", "padding": "10px 16px", "borderRadius": "12px", "textDecoration": "none", "fontWeight": "600" }}>
                {"Prendre rendez-vous"}
              </a>
              <a href="/direction" style={{ "color": "var(--texte-3)" }}>
                {"Voir côté atelier"}
              </a>
              <span style={{ "width": "36px", "height": "36px", "borderRadius": "50%", "background": "var(--vert-doux)", "color": "var(--texte)", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontWeight": "600" }}>
                {"M"}
              </span>
            </div>
            {" "}
          </div>
          {" "}
        </header>
        {" "}
        <section style={{ "maxWidth": "1300px", "margin": "0 auto", "padding": "32px 32px 0", "display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "alignItems": "end", "gap": "20px" }}>
          {" "}
          <div>
            {" "}
            <p style={{ "margin": "0 0 8px", "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "13px", "letterSpacing": ".14em", "textTransform": "uppercase", "color": "var(--vert)" }}>
              {"Suivi client · compte gratuit"}
            </p>
            {" "}
            <h1 style={{ "margin": "0", "fontFamily": "Archivo", "fontStretch": "118%", "fontWeight": "800", "fontSize": "40px" }}>
              <Mots>{"Super 5 Baccara"}</Mots>
            </h1>
            {" "}
            <p style={{ "margin": "6px 0 0", "fontSize": "15px", "color": "var(--texte-2)" }}>
              {"Confiée à "}
              <strong>
                {"Atelier Rétro Mécanique"}
              </strong>
              {" depuis le 2 déc. 2026 · Rénovation · livraison prévue le "}
              <strong>
                {"18 déc."}
              </strong>
            </p>
            {" "}
          </div>
          {" "}
          <button type="button" onClick={rappelerNotifications} style={{ "display": "inline-flex", "alignItems": "center", "gap": "9px", "minHeight": "44px", "padding": "0 16px", "border": "1px solid var(--trait-fort)", "borderRadius": "22px", "background": "var(--creux)", "color": "var(--texte)", "fontSize": "14px", "fontWeight": "600", "float": "right" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4" /></svg>
              {"4 notifications"}
            </button>
          <BoutonJustificatif voiture="Super 5 Baccara" plaque="AB-123-CD" client="Marin B." />
          {" "}
          <span style={{ "display": "inline-flex", "alignItems": "center", "gap": "8px", "border": "1px solid var(--trait-fort)", "borderRadius": "20px", "padding": "8px 14px", "fontSize": "13px", "color": "var(--texte-2)" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"></path>
              <circle cx="12" cy="12" r="3"></circle>
            </svg>
            {"Consultation seule · vous validez, le garage met à jour"}
          </span>
          {" "}
        </section>
        {" "}
        <section style={{ "maxWidth": "1300px", "margin": "0 auto", "padding": "24px 32px 0" }}>
          {" "}
          <h2 style={{ "margin": "0 0 12px", "fontSize": "20px", "fontWeight": "600" }}>
            {"À valider "}
            <span style={{ "fontSize": "14px", "color": "var(--texte-3)", "fontWeight": "400" }}>
              {"· "}{v.pending}{" en attente"}
            </span>
          </h2>
          {" "}
          <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(min(100%, 380px), 1fr))", "gap": "16px" }}>
            {" "}
            {list(v.asks).map((a: any, __i: number) => (
              <Fragment key={__i}>
              {" "}
              <div style={sx(`background: var(--carte); border: 2px solid ${a?.border ?? ""}; border-radius: 18px; padding: 22px`)}>
                {" "}
                <div style={{ "display": "flex", "justifyContent": "space-between", "gap": "10px", "alignItems": "baseline" }}>
                  <span style={{ "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "12px", "letterSpacing": ".1em", "textTransform": "uppercase", "color": "var(--vert)" }}>
                    {a?.kind}
                  </span>
                  <span style={{ "fontSize": "13px", "color": "var(--texte-3)" }}>
                    {a?.date}
                  </span>
                </div>
                {" "}
                <div style={{ "fontSize": "18px", "fontWeight": "600", "margin": "8px 0 6px" }}>
                  {a?.title}
                </div>
                {" "}
                <p style={{ "margin": "0 0 12px", "fontSize": "14px", "lineHeight": "1.5", "color": "var(--texte-2)" }}>
                  {a?.text}
                </p>
                {" "}
                <div style={{ "display": "flex", "flexWrap": "wrap", "alignItems": "center", "justifyContent": "space-between", "gap": "12px" }}>
                  {" "}
                  <span style={{ "fontFamily": "Archivo", "fontStretch": "112%", "fontWeight": "800", "fontSize": "26px" }}>
                    {a?.eur}
                  </span>
                  {" "}
                  {a?.open ? (
                    <>
                    {" "}
                    <div style={{ "display": "flex", "gap": "8px" }}>
                      {" "}
                      <button type="button" onClick={a?.no} style={{ "minHeight": "46px", "padding": "0 18px", "borderRadius": "10px", "border": "1px solid var(--trait-fort)", "background": "var(--carte)", "fontSize": "15px", "fontWeight": "600", "color": "var(--texte-2)" }}>
                        {"Refuser"}
                      </button>
                      {" "}
                      <button type="button" onClick={a?.yes} style={{ "minHeight": "46px", "padding": "0 20px", "borderRadius": "10px", "border": "0", "background": "var(--plein)", "color": "var(--sur-plein)", "fontSize": "15px", "fontWeight": "600" }}>
                        {"Valider"}
                      </button>
                      {" "}
                    </div>
                    {" "}
                    </>
                  ) : null}
                  {" "}
                  {a?.signing ? (
                    <>
                    {" "}
                    <div style={{ "width": "100%", "borderTop": "1px solid var(--trait)", "paddingTop": "14px", "display": "flex", "flexDirection": "column", "gap": "10px" }}>
                      {" "}
                      <div style={{ "fontSize": "14px", "fontWeight": "600" }}>
                        {"Signature électronique"}
                      </div>
                      {" "}
                      <div style={{ "height": "90px", "border": "1.5px dashed var(--trait-fort)", "borderRadius": "12px", "background": "var(--creux)", "display": "flex", "alignItems": "center", "justifyContent": "center", "position": "relative" }}>
                        <svg viewBox="0 0 200 50" style={{ "width": "180px", "height": "46px" }} aria-hidden="true">
                          <path d="M8 34 C 20 10, 30 44, 44 26 S 66 8, 74 30 S 98 40, 110 22 S 140 18, 150 30 L 190 26" fill="none" stroke="var(--texte)" strokeWidth="2.5" strokeLinecap="round"></path>
                        </svg>
                        <span style={{ "position": "absolute", "left": "10px", "bottom": "6px", "fontSize": "11px", "color": "var(--texte-3)" }}>
                          {"Signez avec le doigt ou la souris"}
                        </span>
                      </div>
                      {" "}
                      <div style={{ "fontSize": "13px", "color": "var(--texte-2)" }}>
                        {"Acompte de 30 % à régler en ligne à la signature : "}
                        <strong>
                          {a?.deposit}{" €"}
                        </strong>
                      </div>
                      {" "}
                      <button type="button" onClick={a?.sign} style={{ "minHeight": "46px", "borderRadius": "10px", "border": "0", "background": "var(--laiton)", "color": "var(--sur-plein)", "fontSize": "15px", "fontWeight": "600" }}>
                        {"Signer et passer au paiement"}
                      </button>
                      {" "}
                    </div>
                    {" "}
                    </>
                  ) : null}
                  {" "}
                  {a?.paying ? (
                    <>
                    {" "}
                    <div style={{ "width": "100%", "borderTop": "1px solid var(--trait)", "paddingTop": "14px", "display": "flex", "flexDirection": "column", "gap": "10px" }}>
                      {" "}
                      <div style={{ "display": "flex", "justifyContent": "space-between", "fontSize": "14px" }}>
                        <strong>
                          {"Acompte de 30 %"}
                        </strong>
                        <span>
                          {"Devis signé ✓"}
                        </span>
                      </div>
                      {" "}
                      <div style={{ "display": "flex", "flexDirection": "column", "gap": "10px" }}>
                        {" "}
                        <div style={{ "display": "flex", "flexWrap": "wrap", "gap": "6px" }}>
                          {list(a?.methods).map((m: any, __i: number) => (
                            <Fragment key={__i}>
                            <button type="button" onClick={m?.go} aria-pressed={m?.on} style={sx(`min-height: 40px; padding: 0 12px; border-radius: 20px; border: 1.5px solid ${m?.bd ?? ""}; background: ${m?.bg ?? ""}; color: ${m?.fg ?? ""}; font-size: 13px; font-weight: 600`)}>
                              {m?.l}
                            </button>
                            </Fragment>
                          ))}
                        </div>
                        {" "}
                        {a?.isCard ? (
                          <>
                          <div style={{ "display": "grid", "gridTemplateColumns": "2fr 1fr 1fr", "gap": "8px" }}>
                            <label style={{ "display": "flex", "flexDirection": "column", "gap": "4px", "fontSize": "12px", "fontWeight": "500" }}>
                              {"Numéro de carte"}
                              <input type="text" defaultValue="4970 •••• •••• 2048" style={{ "minHeight": "44px", "border": "1px solid var(--trait-fort)", "borderRadius": "12px", "padding": "0 10px", "fontSize": "14px", "boxSizing": "border-box", "minWidth": "0" }} />
                            </label>
                            <label style={{ "display": "flex", "flexDirection": "column", "gap": "4px", "fontSize": "12px", "fontWeight": "500" }}>
                              {"Expire"}
                              <input type="text" defaultValue="09/29" style={{ "minHeight": "44px", "border": "1px solid var(--trait-fort)", "borderRadius": "12px", "padding": "0 10px", "fontSize": "14px", "boxSizing": "border-box", "minWidth": "0" }} />
                            </label>
                            <label style={{ "display": "flex", "flexDirection": "column", "gap": "4px", "fontSize": "12px", "fontWeight": "500" }}>
                              {"Code"}
                              <input type="text" defaultValue="•••" style={{ "minHeight": "44px", "border": "1px solid var(--trait-fort)", "borderRadius": "12px", "padding": "0 10px", "fontSize": "14px", "boxSizing": "border-box", "minWidth": "0" }} />
                            </label>
                          </div>
                          </>
                        ) : null}
                        {" "}
                        {a?.isWire ? (
                          <>
                          <div style={{ "background": "var(--creux)", "borderRadius": "12px", "padding": "10px 12px", "fontSize": "13px", "lineHeight": "1.5" }}>
                            {"Vous êtes redirigé vers votre banque pour valider le virement instantané. Le garage est prévenu en quelques secondes."}
                          </div>
                          </>
                        ) : null}
                        {" "}
                        {a?.isThree ? (
                          <>
                          <div style={{ "background": "var(--creux)", "borderRadius": "12px", "padding": "10px 12px", "fontSize": "13px", "lineHeight": "1.5" }}>
                            {a?.threeTxt}
                          </div>
                          </>
                        ) : null}
                        {" "}
                        <div style={{ "display": "flex", "alignItems": "center", "gap": "8px", "fontSize": "12px", "color": "var(--texte-3)" }}>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                            <rect x="4" y="11" width="16" height="10" rx="2"></rect>
                            <path d="M8 11V7a4 4 0 0 1 8 0v4"></path>
                          </svg>
                          {"Paiement sécurisé avec validation par votre banque. Reçu envoyé par e-mail."}
                        </div>
                        {" "}
                      </div>
                      {" "}
                      <button type="button" onClick={a?.payDep} style={{ "minHeight": "46px", "borderRadius": "10px", "border": "0", "background": "var(--plein)", "color": "var(--sur-plein)", "fontSize": "15px", "fontWeight": "600" }}>
                        {"Payer "}{a?.deposit}{" €"}
                      </button>
                      {" "}
                    </div>
                    {" "}
                    </>
                  ) : null}
                  {" "}
                  {a?.closed ? (
                    <>
                    {" "}
                    <span style={sx(`font-size: 14px; font-weight: 600; padding: 8px 12px; border-radius: 10px; background: ${a?.resBg ?? ""}; color: ${a?.resFg ?? ""}`)}>
                      {a?.result}
                    </span>
                    {" "}
                    </>
                  ) : null}
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              </Fragment>
            ))}
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <main style={{ "maxWidth": "1300px", "margin": "0 auto", "padding": "28px 32px 96px", "display": "flex", "flexWrap": "wrap", "gap": "24px", "alignItems": "flex-start" }}>
          {" "}
          <div style={{ "flex": "999 1 640px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "24px" }}>
            {" "}
            <section style={{ "background": "var(--carte)", "border": "1px solid var(--trait)", "borderRadius": "16px", "padding": "22px" }}>
              {" "}
              <div style={{ "display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "gap": "10px", "marginBottom": "10px" }}>
                <h2 style={{ "margin": "0", "fontSize": "20px", "fontWeight": "600" }}>
                  {"Avancement"}
                </h2>
                <strong>
                  {"46 %"}
                </strong>
              </div>
              {" "}
              <div style={{ "height": "8px", "background": "var(--creux)", "borderRadius": "10px", "overflow": "hidden", "marginBottom": "18px" }}>
                <div style={{ "width": "46%", "height": "100%", "background": "var(--vert-trait)" }}></div>
              </div>
              {" "}
              <div style={{ "marginBottom": "16px" }}><CoeurLiquide nom="Remercier l’atelier" texte={["Remercier l’atelier", "Merci envoyé"]} auClic={(oui) => { if (oui && !this.state.merci) this.setState({ merci: true, msgs: this.state.msgs.concat([{ me: true, d: "à l’instant", t: "Merci pour votre travail !" }]) }); }} /></div>
              {list(v.steps).map((s: any, __i: number) => (
                <Fragment key={__i}>
                {" "}
                <div style={{ "display": "flex", "alignItems": "center", "gap": "14px", "padding": "10px 0", "borderTop": "1px solid var(--trait)" }}>
                  {" "}
                  <span style={sx(`width: 22px; height: 22px; border-radius: 50%; flex: none; border: 2px solid ${s?.ring ?? ""}; background: ${s?.fill ?? ""}`)}></span>
                  {" "}
                  <span style={sx(`flex: 1; font-size: 15px; font-weight: ${s?.weight ?? ""}`)}>
                    {s?.t}
                  </span>
                  {" "}
                  <span style={{ "fontSize": "13px", "color": "var(--texte-3)" }}>
                    {s?.info}
                  </span>
                  {" "}
                </div>
                {" "}
                </Fragment>
              ))}
              {" "}
            </section>
            {" "}
            <section style={{ "background": "var(--carte)", "border": "1px solid var(--trait)", "borderRadius": "16px", "padding": "22px" }}>
              {" "}
              <h2 style={{ "margin": "0 0 14px", "fontSize": "20px", "fontWeight": "600" }}>
                {"Photos du garage"}
              </h2>
              {" "}
              <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fill, minmax(min(100%, 150px), 1fr))", "gap": "10px" }}>
                {" "}
                {list(v.photos).map((p: any, __i: number) => (
                  <Fragment key={__i}>
                  {" "}
                  <div className="ph" style={{ "aspectRatio": "4 / 3", "borderRadius": "12px", "display": "flex", "flexDirection": "column", "justifyContent": "flex-end", "padding": "8px", "boxSizing": "border-box", "fontSize": "12px", "color": "var(--texte-2)" }}>
                    <strong style={{ "fontWeight": "600" }}>
                      {p?.t}
                    </strong>
                    {p?.d}
                  </div>
                  {" "}
                  </Fragment>
                ))}
                {" "}
              </div>
              {" "}
            </section>
            {" "}
            <section style={{ "background": "var(--carte)", "border": "1px solid var(--trait)", "borderRadius": "16px", "padding": "22px" }}>
              {" "}
              <h2 style={{ "margin": "0 0 14px", "fontSize": "20px", "fontWeight": "600" }}>
                {"Budget"}
              </h2>
              {" "}
              <div style={{ "display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(min(100%, 160px), 1fr))", "gap": "12px" }}>
                {" "}
                <div style={{ "background": "var(--creux)", "borderRadius": "12px", "padding": "14px" }}>
                  <div style={{ "fontSize": "13px", "color": "var(--texte-3)" }}>
                    {"Devis validés"}
                  </div>
                  <div style={{ "fontFamily": "Archivo", "fontStretch": "112%", "fontWeight": "800", "fontSize": "24px" }}>
                    {v.validated}{" €"}
                  </div>
                </div>
                {" "}
                <div style={{ "background": "var(--creux)", "borderRadius": "12px", "padding": "14px" }}>
                  <div style={{ "fontSize": "13px", "color": "var(--texte-3)" }}>
                    {"Facturé à ce jour"}
                  </div>
                  <div style={{ "fontFamily": "Archivo", "fontStretch": "112%", "fontWeight": "800", "fontSize": "24px" }}>
                    {"1 690 €"}
                  </div>
                </div>
                {" "}
                <div style={{ "background": "var(--creux)", "borderRadius": "12px", "padding": "14px" }}>
                  <div style={{ "fontSize": "13px", "color": "var(--texte-3)" }}>
                    {"En attente de votre accord"}
                  </div>
                  <div style={{ "fontFamily": "Archivo", "fontStretch": "112%", "fontWeight": "800", "fontSize": "24px", "color": "var(--vert)" }}>
                    {v.waiting}{" €"}
                  </div>
                </div>
                {" "}
              </div>
              {" "}
            </section>
            {" "}
            <section id="paiements" style={{ "background": "var(--carte)", "border": "1px solid var(--trait)", "borderRadius": "16px", "padding": "22px" }}>
              {" "}
              <div style={{ "display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "alignItems": "baseline", "gap": "10px", "marginBottom": "6px" }}>
                <h2 style={{ "margin": "0", "fontSize": "20px", "fontWeight": "600" }}>
                  {"Paiements"}
                </h2>
                <span style={{ "fontSize": "14px", "color": "var(--texte-2)" }}>
                  {"Reste à régler aujourd'hui : "}
                  <strong style={sx(`color: ${v.dueCol ?? ""}`)}>
                    {v.dueNow}{" €"}
                  </strong>
                </span>
              </div>
              {" "}
              <p style={{ "margin": "0 0 8px", "fontSize": "14px", "color": "var(--texte-2)" }}>
                {"Réglez vos factures, acomptes et le solde directement ici. Chaque paiement vous donne un reçu."}
              </p>
              {" "}
              {list(v.pays).map((p: any, __i: number) => (
                <Fragment key={__i}>
                {" "}
                <div style={{ "borderTop": "1px solid var(--trait)", "padding": "14px 0" }}>
                  {" "}
                  <div style={{ "display": "flex", "flexWrap": "wrap", "alignItems": "center", "gap": "10px 16px" }}>
                    {" "}
                    <span style={{ "flex": "1 1 260px" }}>
                      <strong style={{ "fontSize": "15px", "fontWeight": "600" }}>
                        {p?.t}
                      </strong>
                      <span style={{ "display": "block", "fontSize": "13px", "color": "var(--texte-3)" }}>
                        {p?.sub}
                      </span>
                    </span>
                    {" "}
                    <strong style={{ "fontFamily": "Archivo", "fontStretch": "112%", "fontWeight": "800", "fontSize": "20px" }}>
                      {p?.eur}{" €"}
                    </strong>
                    {" "}
                    <span style={sx(`font-size: 12px; font-weight: 600; padding: 5px 10px; border-radius: 20px; background: ${p?.bg ?? ""}; color: ${p?.fg ?? ""}`)}>
                      {p?.st}
                    </span>
                    {" "}
                    {p?.canPay ? (
                      <>
                      <button type="button" onClick={p?.open} style={{ "minHeight": "44px", "padding": "0 18px", "borderRadius": "10px", "border": "0", "background": "var(--laiton)", "color": "var(--sur-plein)", "fontSize": "14px", "fontWeight": "700" }}>
                        {"Payer"}
                      </button>
                      </>
                    ) : null}
                    {" "}
                    {p?.later ? (
                      <>
                      <button type="button" disabled style={{ "minHeight": "44px", "padding": "0 14px", "borderRadius": "10px", "border": "1.5px dashed var(--trait-fort)", "background": "var(--carte)", "color": "var(--texte-3)", "fontSize": "13px", "fontWeight": "600", "cursor": "default" }}>
                        {p?.laterTxt}
                      </button>
                      </>
                    ) : null}
                    {" "}
                    {p?.rc ? (
                      <>
                      <button type="button" style={{ "minHeight": "40px", "padding": "0 10px", "border": "0", "background": "none", "color": "var(--vert)", "fontSize": "13px", "fontWeight": "600", "textDecoration": "underline" }}>
                        {"Reçu PDF"}
                      </button>
                      </>
                    ) : null}
                    {" "}
                  </div>
                  {" "}
                  {p?.form ? (
                    <>
                    {" "}
                    <div style={{ "marginTop": "12px", "background": "var(--creux)", "border": "1px solid var(--trait)", "borderRadius": "16px", "padding": "16px", "display": "flex", "flexDirection": "column", "gap": "10px" }}>
                      {" "}
                      <div style={{ "display": "flex", "flexDirection": "column", "gap": "10px" }}>
                        {" "}
                        <div style={{ "display": "flex", "flexWrap": "wrap", "gap": "6px" }}>
                          {list(p?.methods).map((m: any, __i: number) => (
                            <Fragment key={__i}>
                            <button type="button" onClick={m?.go} aria-pressed={m?.on} style={sx(`min-height: 40px; padding: 0 12px; border-radius: 20px; border: 1.5px solid ${m?.bd ?? ""}; background: ${m?.bg ?? ""}; color: ${m?.fg ?? ""}; font-size: 13px; font-weight: 600`)}>
                              {m?.l}
                            </button>
                            </Fragment>
                          ))}
                        </div>
                        {" "}
                        {p?.isCard ? (
                          <>
                          <div style={{ "display": "grid", "gridTemplateColumns": "2fr 1fr 1fr", "gap": "8px" }}>
                            <label style={{ "display": "flex", "flexDirection": "column", "gap": "4px", "fontSize": "12px", "fontWeight": "500" }}>
                              {"Numéro de carte"}
                              <input type="text" defaultValue="4970 •••• •••• 2048" style={{ "minHeight": "44px", "border": "1px solid var(--trait-fort)", "borderRadius": "12px", "padding": "0 10px", "fontSize": "14px", "boxSizing": "border-box", "minWidth": "0" }} />
                            </label>
                            <label style={{ "display": "flex", "flexDirection": "column", "gap": "4px", "fontSize": "12px", "fontWeight": "500" }}>
                              {"Expire"}
                              <input type="text" defaultValue="09/29" style={{ "minHeight": "44px", "border": "1px solid var(--trait-fort)", "borderRadius": "12px", "padding": "0 10px", "fontSize": "14px", "boxSizing": "border-box", "minWidth": "0" }} />
                            </label>
                            <label style={{ "display": "flex", "flexDirection": "column", "gap": "4px", "fontSize": "12px", "fontWeight": "500" }}>
                              {"Code"}
                              <input type="text" defaultValue="•••" style={{ "minHeight": "44px", "border": "1px solid var(--trait-fort)", "borderRadius": "12px", "padding": "0 10px", "fontSize": "14px", "boxSizing": "border-box", "minWidth": "0" }} />
                            </label>
                          </div>
                          </>
                        ) : null}
                        {" "}
                        {p?.isWire ? (
                          <>
                          <div style={{ "background": "var(--creux)", "borderRadius": "12px", "padding": "10px 12px", "fontSize": "13px", "lineHeight": "1.5" }}>
                            {"Vous êtes redirigé vers votre banque pour valider le virement instantané. Le garage est prévenu en quelques secondes."}
                          </div>
                          </>
                        ) : null}
                        {" "}
                        {p?.isThree ? (
                          <>
                          <div style={{ "background": "var(--creux)", "borderRadius": "12px", "padding": "10px 12px", "fontSize": "13px", "lineHeight": "1.5" }}>
                            {p?.threeTxt}
                          </div>
                          </>
                        ) : null}
                        {" "}
                        <div style={{ "display": "flex", "alignItems": "center", "gap": "8px", "fontSize": "12px", "color": "var(--texte-3)" }}>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                            <rect x="4" y="11" width="16" height="10" rx="2"></rect>
                            <path d="M8 11V7a4 4 0 0 1 8 0v4"></path>
                          </svg>
                          {"Paiement sécurisé avec validation par votre banque. Reçu envoyé par e-mail."}
                        </div>
                        {" "}
                      </div>
                      {" "}
                      <div style={{ "display": "flex", "gap": "8px", "justifyContent": "flex-end" }}>
                        <button type="button" onClick={p?.closePay} style={{ "minHeight": "44px", "padding": "0 16px", "borderRadius": "10px", "border": "1px solid var(--trait-fort)", "background": "var(--carte)", "fontSize": "14px", "fontWeight": "600", "color": "var(--texte-2)" }}>
                          {"Annuler"}
                        </button>
                        <button type="button" onClick={p?.confirm} style={{ "minHeight": "44px", "padding": "0 20px", "borderRadius": "10px", "border": "0", "background": "var(--plein)", "color": "var(--sur-plein)", "fontSize": "14px", "fontWeight": "600" }}>
                          {"Payer "}{p?.eur}{" €"}
                        </button>
                      </div>
                      {" "}
                    </div>
                    {" "}
                    </>
                  ) : null}
                  {" "}
                  {p?.justPaid ? (
                    <>
                    <div style={{ "marginTop": "10px", "background": "var(--vert-doux)", "color": "var(--vert)", "borderRadius": "12px", "padding": "10px 12px", "fontSize": "14px", "fontWeight": "600" }}>
                      {"✓ Paiement reçu. Reçu "}{p?.rcNo}{" envoyé par e-mail, le garage est prévenu."}
                    </div>
                    </>
                  ) : null}
                  {" "}
                </div>
                {" "}
                </Fragment>
              ))}
              {" "}
            </section>
            {" "}
          </div>
          {" "}
          <aside style={{ "flex": "1 1 360px", "minWidth": "0", "background": "var(--carte)", "border": "1px solid var(--trait)", "borderRadius": "16px", "display": "flex", "flexDirection": "column" }}>
            {" "}
            <div style={{ "padding": "18px 20px", "borderBottom": "1px solid var(--trait)" }}>
              <h2 style={{ "margin": "0", "fontSize": "18px", "fontWeight": "600" }}>
                {"Messages"}
              </h2>
              <div style={{ "fontSize": "13px", "color": "var(--texte-3)", "marginTop": "2px" }}>
                {"Avec Atelier Rétro Mécanique"}
              </div>
            </div>
            {" "}
            <div style={{ "padding": "16px 20px", "display": "flex", "flexDirection": "column", "gap": "12px" }}>
              {" "}
              {list(v.msgs).map((m: any, __i: number) => (
                <Fragment key={__i}>
                {" "}
                <div style={sx(`align-self: ${m?.side ?? ""}; max-width: 85%; background: ${m?.bg ?? ""}; color: ${m?.fg ?? ""}; border-radius: 18px; padding: 10px 14px`)}>
                  {" "}
                  <div style={{ "fontSize": "12px", "opacity": ".75", "marginBottom": "3px" }}>
                    {m?.who}{" · "}{m?.d}
                  </div>
                  {" "}
                  <div style={{ "fontSize": "14px", "lineHeight": "1.45" }}>
                    {m?.t}
                  </div>
                  {" "}
                </div>
                {" "}
                </Fragment>
              ))}
              {" "}
            </div>
            {" "}
            <div style={{ "padding": "14px 20px 20px", "borderTop": "1px solid var(--trait)", "display": "flex", "gap": "8px" }}>
              {" "}
              <label style={{ "flex": "1", "display": "flex" }}>
                <span style={{ "position": "absolute", "left": "-9999px" }}>
                  {"Votre message"}
                </span>
                <input type="text" value={v.draft} onChange={v.type} placeholder="Écrire au garage…" style={{ "flex": "1", "minHeight": "46px", "border": "1px solid var(--trait-fort)", "borderRadius": "12px", "padding": "0 12px", "fontSize": "15px", "boxSizing": "border-box" }} />
              </label>
              {" "}
              <button type="button" onClick={v.send} style={{ "minHeight": "46px", "padding": "0 16px", "borderRadius": "10px", "border": "0", "background": "var(--laiton)", "color": "var(--sur-plein)", "fontSize": "15px", "fontWeight": "600" }}>
                {"Envoyer"}
              </button>
              {" "}
            </div>
            {" "}
          </aside>
          {" "}
        </main>
        {" "}
        {v.avis ? (
          <>
          {" "}
          <div role="dialog" aria-label="Donner mon avis" style={{ "position": "fixed", "right": "24px", "bottom": "24px", "width": "340px", "maxWidth": "calc(100% - 48px)", "background": "var(--carte)", "border": "1px solid var(--trait)", "borderRadius": "20px", "boxShadow": "0 24px 60px rgba(0,0,0,.25)", "padding": "20px", "zIndex": "40" }}>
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
            <textarea rows="3" aria-label="Votre avis" style={{ "width": "100%", "boxSizing": "border-box", "marginTop": "8px", "border": "1px solid var(--trait-fort)", "borderRadius": "16px", "padding": "10px", "fontSize": "14px" }} defaultValue={"Recevoir une notification quand une photo est ajoutée."} />
            {" "}
            <button type="button" onClick={v.closeAvis} style={{ "marginTop": "10px", "width": "100%", "minHeight": "44px", "borderRadius": "12px", "border": "0", "background": "var(--plein)", "color": "var(--sur-plein)", "fontWeight": "600" }}>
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
