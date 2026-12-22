// @ts-nocheck
"use client";
// Écran généré depuis la maquette (maquette/Collaborateur.html) par scripts/convertir-maquette.mjs.
// On peut maintenant le modifier à la main : c'est du React normal.
import { Fragment } from "react";
import { DCLogic, sx, list } from "@/lib/dc";
import { Mots } from "@/components/anime";


class Component extends DCLogic {
constructor(p) { super(p); this.state = { screen: 'code', tab: 'day', clock: 0, running: false, sec: 4920, done: { 0: true, 1: true }, avis: false }; }
componentWillUnmount() { clearInterval(this.iv); }
renderVals() {
const s = this.state;
const fmt = (n) => { const h = Math.floor(n / 3600), m = Math.floor(n / 60) % 60, x = n % 60; return h + ' h ' + String(m).padStart(2, '0') + ' ' + String(x).padStart(2, '0'); };
const CL = [['Pointer mon arrivée', 'var(--laiton)', 'var(--sur-plein)', 'Non pointé'], ['Partir en pause', 'var(--plein)', 'var(--sur-plein)', 'Arrivé à 8 h 12'], ['Reprendre', 'var(--laiton)', 'var(--sur-plein)', 'En pause depuis 12 h'], ['Pointer mon départ', 'var(--plein)', 'var(--sur-plein)', 'Repris à 13 h 30'], ['Journée terminée', 'var(--creux)', 'var(--texte-2)', 'Départ 17 h 30 · 7 h 48']];
const c = CL[s.clock];
const tasks = [
{ or: 'OR-121', pont: 'Pont 2', car: '205 GTI 1.6', task: 'Remontage moteur', time: '5 h', bar: 'var(--rouge)' },
{ or: 'OR-119', pont: 'Pont 2', car: 'Golf GTI I', task: 'Réfection bas moteur', time: '3 h', bar: 'var(--vert)' },
{ or: 'OR-109', pont: 'Pont 3', car: '4L GTL', task: 'Contrôle avant livraison', time: '30 min', bar: 'var(--laiton)' }
].map(t => ({ ...t, open: () => this.setState({ tab: 'or' }) }));
const ST = ['Nettoyer plan de joint et bloc', 'Poser joint de culasse neuf', 'Reposer la culasse rectifiée, serrage au couple', 'Caler la distribution, courroie neuve', 'Remettre les fluides et faire tourner'];
const steps = ST.map((t, i) => { const on = !!s.done[i];
return { t, on, box: on ? 'var(--vert)' : 'var(--carte)', mark: on ? '✓' : '', deco: on ? 'line-through' : 'none', col: on ? 'var(--texte-3)' : 'var(--texte)', toggle: () => this.setState({ done: Object.assign({}, s.done, { [i]: !on }) }) }; });
const tabs = [['day', 'Aujourd’hui'], ['or', 'Ordre en cours'], ['week', 'Ma semaine']].map(([id, l]) => { const on = s.tab === id; return { l, on, col: on ? 'var(--texte)' : 'var(--texte-3)', line: on ? 'var(--laiton)' : 'transparent', go: () => this.setState({ tab: id }) }; });
return {
isCode: s.screen === 'code', isApp: s.screen === 'app', login: () => this.setState({ screen: 'app' }),
tab: { day: s.tab === 'day', or: s.tab === 'or', week: s.tab === 'week' }, tabs, back: () => this.setState({ tab: 'day' }),
clockLabel: c[0], clockBg: c[1], clockFg: c[2], clockInfo: c[3], clockCls: s.clock === 0 ? 'live' : '',
clock: () => this.setState({ clock: Math.min(4, s.clock + 1) }),
tasks, steps, doneCount: steps.filter(x => x.on).length, stepCount: steps.length,
taskTime: fmt(s.sec), taskLabel: s.running ? 'Pause' : 'Démarrer', taskCls: s.running ? 'live' : '',
toggleTask: () => { if (s.running) { clearInterval(this.iv); this.setState({ running: false }); } else { this.iv = setInterval(() => this.setState({ sec: this.state.sec + 1 }), 1000); this.setState({ running: true }); } },
week: [{ d: 'Lundi 7', t: '205 GTI, Golf GTI I', h: 'en cours' }, { d: 'Mardi 8', t: '205 GTI', h: '7 h 30' }, { d: 'Mercredi 9', t: 'Golf GTI I', h: '7 h 30' }, { d: 'Jeudi 10', t: 'Golf GTI I', h: '7 h 30' }, { d: 'Vendredi 11', t: 'Golf GTI I', h: '7 h' }],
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
                {"Atelier Rétro Mécanique"}
              </div>
              <div style={{ "fontSize": "15px", "color": "var(--texte)", "marginTop": "8px" }}>
                {"Entrez le code remis par votre chef d'atelier."}
              </div>
            </div>
            {" "}
            <label style={{ "display": "flex", "flexDirection": "column", "gap": "8px", "fontSize": "13px", "fontWeight": "500", "color": "var(--texte)" }}>
              {"Code d'accès"}
              <input type="text" defaultValue="AT-4827-KQ" style={{ "minHeight": "58px", "border": "1.5px solid var(--vert-trait)", "borderRadius": "10px", "padding": "0 16px", "fontSize": "22px", "letterSpacing": ".12em", "background": "var(--panneau)", "color": "var(--texte)", "fontFamily": "'IBM Plex Mono', monospace", "boxSizing": "border-box" }} />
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
                {"Bonjour Samir"}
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
                <h2 style={{ "margin": "0 0 10px", "fontSize": "16px", "fontWeight": "600" }}>
                  {"Mes tâches du jour"}
                </h2>
                {" "}
                {list(v.tasks).map((t: any, __i: number) => (
                  <Fragment key={__i}>
                  {" "}
                  <button type="button" onClick={t?.open} style={{ "width": "100%", "textAlign": "left", "background": "var(--carte)", "border": "1px solid var(--trait-fort)", "borderRadius": "14px", "padding": "14px 16px", "marginBottom": "10px", "color": "var(--texte)", "display": "flex", "gap": "12px", "alignItems": "center" }}>
                    {" "}
                    <span style={sx(`width: 6px; align-self: stretch; border-radius: 3px; background: ${t?.bar ?? ""}`)}></span>
                    {" "}
                    <span style={{ "flex": "1" }}>
                      <span style={{ "display": "block", "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "11px", "color": "var(--vert)" }}>
                        {t?.or}{" · "}{t?.pont}
                      </span>
                      <strong style={{ "display": "block", "fontSize": "16px", "margin": "2px 0" }}>
                        {t?.car}
                      </strong>
                      <span style={{ "fontSize": "13px", "color": "var(--texte-2)" }}>
                        {t?.task}{" · "}{t?.time}
                      </span>
                    </span>
                    {" "}
                    <span style={{ "fontSize": "20px", "color": "var(--texte-4)" }} aria-hidden="true">
                      {"›"}
                    </span>
                    {" "}
                  </button>
                  {" "}
                  </Fragment>
                ))}
                {" "}
              </div>
              {" "}
              </>
            ) : null}
            {" "}
            {v.tab?.or ? (
              <>
              {" "}
              <div className="scr" style={{ "padding": "18px 18px 24px" }}>
                {" "}
                <button type="button" onClick={v.back} style={{ "background": "none", "border": "0", "padding": "0", "minHeight": "40px", "color": "var(--vert)", "fontWeight": "600", "fontSize": "14px" }}>
                  {"‹ Mes tâches"}
                </button>
                {" "}
                <div style={{ "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "12px", "color": "var(--vert)", "marginTop": "4px" }}>
                  {"OR-121 · Pont 2"}
                </div>
                {" "}
                <h1 style={{ "margin": "2px 0 4px", "fontFamily": "Archivo", "fontStretch": "112%", "fontWeight": "800", "fontSize": "26px" }}>
                  <Mots>{"205 GTI 1.6"}</Mots>
                </h1>
                {" "}
                <div style={{ "fontSize": "13px", "color": "var(--texte-2)", "marginBottom": "14px" }}>
                  {"Remontage moteur · prévu 5 h"}
                </div>
                {" "}
                <div style={{ "background": "var(--panneau)", "color": "var(--texte)", "borderRadius": "14px", "padding": "14px 16px", "display": "flex", "alignItems": "center", "justifyContent": "space-between", "marginBottom": "16px" }}>
                  {" "}
                  <div>
                    <div style={{ "fontSize": "12px", "color": "var(--texte)" }}>
                      {"Temps sur cette tâche"}
                    </div>
                    <div style={{ "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "24px", "color": "var(--laiton)" }}>
                      {v.taskTime}
                    </div>
                  </div>
                  {" "}
                  <button type="button" onClick={v.toggleTask} className={v.taskCls} style={{ "minHeight": "48px", "padding": "0 18px", "borderRadius": "24px", "border": "0", "background": "var(--laiton)", "color": "var(--sur-plein)", "fontWeight": "700", "fontSize": "15px" }}>
                    {v.taskLabel}
                  </button>
                  {" "}
                </div>
                {" "}
                <h2 style={{ "margin": "0 0 8px", "fontSize": "15px", "fontWeight": "600" }}>
                  {"Étapes · "}{v.doneCount}{"/"}{v.stepCount}
                </h2>
                {" "}
                {list(v.steps).map((s: any, __i: number) => (
                  <Fragment key={__i}>
                  {" "}
                  <button type="button" onClick={s?.toggle} aria-pressed={s?.on} style={{ "width": "100%", "minHeight": "52px", "display": "flex", "alignItems": "center", "gap": "12px", "padding": "10px 12px", "marginBottom": "6px", "borderRadius": "10px", "border": "1px solid var(--trait-fort)", "background": "var(--carte)", "textAlign": "left", "color": "var(--texte)", "fontSize": "14px" }}>
                    {" "}
                    <span style={sx(`width: 24px; height: 24px; border-radius: 6px; border: 2px solid var(--vert-trait); background: ${s?.box ?? ""}; color: var(--texte); display: flex; align-items: center; justify-content: center; font-size: 14px; flex: none`)}>
                      {s?.mark}
                    </span>
                    {" "}
                    <span style={sx(`text-decoration: ${s?.deco ?? ""}; color: ${s?.col ?? ""}`)}>
                      {s?.t}
                    </span>
                    {" "}
                  </button>
                  {" "}
                  </Fragment>
                ))}
                {" "}
                <h2 style={{ "margin": "16px 0 8px", "fontSize": "15px", "fontWeight": "600" }}>
                  {"Photos"}
                </h2>
                {" "}
                <div style={{ "display": "grid", "gridTemplateColumns": "repeat(3, minmax(0, 1fr))", "gap": "8px" }}>
                  {" "}
                  <div className="ph" style={{ "aspectRatio": "1", "borderRadius": "8px", "fontSize": "10px", "display": "flex", "alignItems": "flex-end", "padding": "5px", "boxSizing": "border-box" }}>
                    {"Bloc nettoyé"}
                  </div>
                  {" "}
                  <div className="ph" style={{ "aspectRatio": "1", "borderRadius": "8px", "fontSize": "10px", "display": "flex", "alignItems": "flex-end", "padding": "5px", "boxSizing": "border-box" }}>
                    {"Repères calage"}
                  </div>
                  {" "}
                  <button type="button" style={{ "aspectRatio": "1", "borderRadius": "8px", "border": "1.5px dashed var(--trait-fort)", "background": "var(--creux)", "fontSize": "12px", "color": "var(--texte-2)" }}>
                    {"+ Photo"}
                  </button>
                  {" "}
                </div>
                {" "}
                <label style={{ "display": "flex", "flexDirection": "column", "gap": "6px", "fontSize": "13px", "fontWeight": "500", "marginTop": "14px" }}>
                  {"Note pour le chef d'atelier"}
                  <textarea rows="2" style={{ "border": "1.5px solid var(--trait-fort)", "borderRadius": "8px", "padding": "10px", "fontSize": "14px" }} defaultValue={"Pompe à eau suintante, à changer ? Pièce à prévoir."} />
                </label>
                {" "}
                <div style={{ "marginTop": "12px", "fontSize": "12px", "color": "var(--texte-3)" }}>
                  {"Vous ne voyez ni les prix ni les coordonnées du client."}
                </div>
                {" "}
              </div>
              {" "}
              </>
            ) : null}
            {" "}
            {v.tab?.week ? (
              <>
              {" "}
              <div className="scr" style={{ "padding": "18px" }}>
                {" "}
                <h2 style={{ "margin": "0 0 12px", "fontSize": "16px", "fontWeight": "600" }}>
                  {"Ma semaine"}
                </h2>
                {" "}
                {list(v.week).map((w: any, __i: number) => (
                  <Fragment key={__i}>
                  {" "}
                  <div style={{ "display": "flex", "justifyContent": "space-between", "alignItems": "center", "background": "var(--carte)", "border": "1px solid var(--trait-fort)", "borderRadius": "12px", "padding": "12px 14px", "marginBottom": "8px", "fontSize": "14px" }}>
                    <span>
                      <strong style={{ "fontWeight": "600" }}>
                        {w?.d}
                      </strong>
                      <span style={{ "display": "block", "fontSize": "12px", "color": "var(--texte-3)" }}>
                        {w?.t}
                      </span>
                    </span>
                    <span style={{ "fontFamily": "'IBM Plex Mono', monospace", "fontSize": "13px" }}>
                      {w?.h}
                    </span>
                  </div>
                  {" "}
                  </Fragment>
                ))}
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
