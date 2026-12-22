"use client";

import { GRAVE, lireReglages } from "./reglages";
import type { SalleId } from "./salles";

/** Prononce une phrase ; la promesse se termine avec elle. Rend false si aucun son n'est possible. */
type Pilote = { dire: (phrase: string, grave: boolean, rang: number) => Promise<boolean>; couper: () => void };

const navigateur: Pilote = {
  dire: (phrase, grave, rang) =>
    new Promise((ok) => {
      const s = window.speechSynthesis;
      if (!s) return ok(false);
      const fr = s.getVoices().filter((v) => v.lang.toLowerCase().startsWith("fr"));
      if (!fr.length) return ok(false);
      const homme = /thomas|paul|henri|nicolas|claude|jacques|daniel|r[ée]my|male|homme/i;
      const bons = fr.filter((v) => (grave ? homme.test(v.name) : !homme.test(v.name)));
      const naturels = (l: SpeechSynthesisVoice[]) => l.filter((v) => /natural|premium|enhanced|google|siri/i.test(v.name));
      const choix = naturels(bons).concat(bons, naturels(fr), fr);
      const u = new SpeechSynthesisUtterance(phrase);
      u.voice = choix[0];
      u.lang = u.voice.lang;
      u.rate = 1.04;
      u.pitch = (bons.length ? 1 : grave ? 0.72 : 1.12) + ((rang % 3) - 1) * 0.05;
      const garde = setTimeout(() => ok(true), 4000 + phrase.length * 130);
      u.onend = () => { clearTimeout(garde); ok(true); };
      u.onerror = () => { clearTimeout(garde); ok(false); };
      s.speak(u);
    }),
  couper: () => window.speechSynthesis?.cancel(),
};
let pilote = navigateur;
export const brancherVoix = (p: Pilote) => { pilote = p; };

const pause = (ms: number) => new Promise((ok) => setTimeout(ok, ms));

/** Fait parler un agent au fil du texte qui arrive : une phrase après l'autre. */
export class Parole {
  private lu = 0;
  private suite: Promise<void> = Promise.resolve();
  private arret = false;
  constructor(private salle: SalleId, private auSon: (k: number) => void) {}

  /** Texte complet reçu jusqu'ici. `fin` : il ne grandira plus. */
  texte(t: string, fin = false) {
    const reste = t.slice(this.lu);
    const m = fin ? [reste] : reste.match(/^[\s\S]*?[.!?…](?=\s)/);
    if (!m || !m[0].trim()) return;
    this.lu += m[0].length;
    const phrase = m[0].trim();
    this.suite = this.suite.then(() => this.phrase(phrase));
    if (!fin) this.texte(t);
  }
  private async phrase(p: string) {
    if (this.arret) return;
    this.auSon(1);
    const r = lireReglages(), v = r.visages[this.salle];
    const son = r.voix && (await pilote.dire(p, GRAVE[v], v.length).catch(() => false));
    // Sans le son, l'agent articule le temps de la lecture.
    if (!son && !this.arret) await pause(Math.min(5200, 500 + p.length * 42));
    this.auSon(0);
  }
  async fini() {
    await this.suite;
  }
  couper() {
    this.arret = true;
    pilote.couper();
  }
}
