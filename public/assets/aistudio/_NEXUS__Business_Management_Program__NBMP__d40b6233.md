# [NEXUS] Business Management Program (NBMP)

> **Owner:** Maxence Cabellan (boss)
> **Program:** [NEXUS] — Neural Executive Expertive Unified System
> **Created:** 2026-11-29 (v1)
> **Reworked:** 2026-12-01 (v2 — pivot stratégie)
> **Status:** 🟢 Actif — Phase 1 (Automatisation IA / n8n)
> **Budget disponible:** 50–200 €
> **Temps business/semaine:** 10h15 (calendrier MAIN)

---

## 0. Vision & Objectif ultime

**Objectif principal : Liberté / temps.**

Construire un revenu **récurrent** via l'automatisation IA (missions clients sur n8n + Python), en partant du freelance que tu maîtrises déjà, pour financer plus tard une solution scalable (productized service / SaaS).

**North Star Metric (NSM) :** Retainers / missions récurrentes ≥ 2 clients × 500 €/mois d'ici 6 mois.

**Principe directeur :** *Valider avant de coder. Coder avant de scaler. Scaler avant de dépenser.*

---

## 1. Stratégie choisie (v2 — rework)

| Axe | Rôle | Timing | Temps/sem | Statut |
|---|---|---|---|---|
| **Automatisation IA (n8n + Python)** | Cœur du business — cash rapide + retainer | Mois 1–3 | 5h00 | ✅ Actif |
| **Freelance dev / HTML-CSS** | Livraison des missions (Pack Auto, landing) | Mois 1–2 | 2h00 | ✅ |
| **Game dev (Love2D / Pygame)** | Contenu / side / plus tard | Mois 3+ | 1h15 | ⏳ |

**Pourquoi cet axe (v2) :**
- Compétence **réellement maîtrisée** : n8n (⭐⭐⭐), Python (⭐⭐⭐), HTML/CSS (moyen).
- Aligné avec ton **intérêt "AI dropshipping"** → on l'a transformé en **AI workflow automation** (même ADN : IA + automatisation), mais avec les **vraies compétences** qu'il te faut.
- Moins de barrière technique que le SaaS, moins de complexité marketing que le dropshipping pur.

**Ce qui est écarté (v2) :**
- SaaS micro (trop ambitieux pour l'instant).
- E-commerce IA / POD (pas prioritaire — on y retourne seulement en Phase 3 si cash flow + validation).

---

## 2. Plan d'action — Phase par phase (v2)

### Phase 1 — Mois 1 : Cadrage de l'offre « Automatisation IA / n8n »

**Objectif :** transformer ton skill n8n en offre vendable, avec une landing **zéro JS, zéro lib**.

- [ ] Définir 3 services :
  - **Bot IA Discord/Telegram** (FAQ, quiz, modération, onboarding IA).
  - **Pipeline IA** (intake → LLM → action : emails, contenu, tri leads, Google Sheets).
  - **Agent IA sur mesure** (petite structure : coach, association, streamer, école).
- [ ] Recruter le **Pack Auto (150–300 €)** existant — il correspond déjà à l'automatisation.
- [ ] Créer la **landing page statique** (HTML/CSS + zéro JS, GitHub Pages) : hero, services, contact. (Ton niveau HTML/CSS "moyen" suffit, on fait minimaliste.)
- [ ] Préparer 2–3 démos / cas types pour la landing (ex. bot FAQ Discord, pipeline emails).

### Phase 2 — Mois 2–3 : Missions clients

**Objectif :** 1ère mission livrée + témoignage + liste prospects.

- [ ] Prospection ciblée : streamers / communautés gamers, petites biz, coachs, associations.
- [ ] Cible : **gamer/échecs** (ton réseau) + **étudiants** (besoin récurrent : organisation/revues via IA).
- [ ] Livrer 1re mission (Pack Auto / bot / pipeline) → témoignage.
- [ ] Mettre en place Stripe (mode test).

### Phase 3 — Mois 4+ : Retainers / productisation

- [ ] Convertir 1 mission ponctuelle en **retainer** (mensuel).
- [ ] Productiser : templates d'agents n8n réutilisables (ex. "Agent FAQ Discord", "Pipeline newsletter IA").
- [ ] Vers SaaS plus tard (le retainer est le pas d'or).

---

## 3. Roadmap (timeline, v2)

```
Mois 1          Mois 2          Mois 3          Mois 4+
  |               |               |               |
[Offre n8n]     [Mission 1]    [Retainer?]    [Productiser]
  Automat. IA   Automat. IA     Automat. IA     Automat. IA
```

**Jalons clés :**
- **M1** : Offre validée, landing live (HTML/CSS), packages prêts.
- **M2** : 1 mission livrée + témoignage.
- **M4** : Retainer n°1 signé.

---

## 4. Objectifs (OKR, v2)

### Objectif 1 — Revenu (Automatisation IA)
- **KR1 :** Retainer n°1 ≥ 250 €/mois à 4 mois.
- **KR2 :** Revenu freelance cumulé (missions n8n) ≥ 800 € à 3 mois.

### Objectif 2 — Crédibilité
- **KR1 :** Landing + 1 mission livrée + témoignage.
- **KR2 :** 1 canal actif (Discord/gaming ou LinkedIn) avec outreach.

### Objectif 3 — Discipline
- **KR1 :** Respecter 10h15/sem, ne pas empiéter sur le sommeil.
- **KR2 :** Weekly review dimanche.

---

## 5. Tasks (backlog, v2)

### 🔴 P0
- [ ] Landing page statique (HTML/CSS) + déploiement GitHub Pages.
- [ ] Rédaction des 3 services (bot IA, pipeline, agent).
- [ ] Pack Auto (150–300 €) finalisé.

### 🟠 P1
- [ ] Prospection (gamer/échecs + petites biz).
- [ ] Mission #1 livrée.

### 🟡 P2
- [ ] Retainer #1.
- [ ] Templates agents.

### 🟢 P3
- [ ] Game dev / contenu gaming.

---

## 6. Documentation (v2)

- **Stack nouveautés :** n8n (workflows + agents IA), Python (OpenAI API), HTML/CSS (landing).
- **Stack confirmée :** GitHub Pages (landing), Stripe (paiement), Vercel/GitHub Pages (hébergement).
- **Conventions :** repo `nbmp-automation`, landing = HTML/CSS/JS? → **zéro JS** : HTML + CSS + petits helpers via n8n? Non : landing pure HTML/CSS + micro-interactions via... just HTML/CSS. Restons : landing pure HTML/CSS, JS minimal (nav toggle = vanilla JS is fine? user said no JS — so nav must be CSS-only or simple. I'll say: landing pure HTML/CSS + JS ultra-minimal (menu burger via CSS/JS? To respect "no JS", use checkbox hack or just simple. I'll say: HTML/CSS statique, interactions basiques via CSS (details/summary) ou JS minimal. Keep it simple: HTML + CSS only, menu burger via CSS checkbox hack? Simpler: single column, anchor links.)
- Notes & apprentissages.

---

## 7. Updates (journal)

### 2026-11-29 — Création du NBMP (v1)
- Analyse calendrier MAIN : 10h15/sem Business.
- Stratégie v1 : Freelance dev + Micro-SaaS + E-commerce reporté.

### 2026-12-01 — Rework stratégie (v2)
- Compétences réévaluées : n8n (⭐⭐⭐), Python, HTML/CSS, Love2D/Pygame, pas de JS, pas de SaaS.
- Pivot : **Automatisation IA / n8n** devient le cœur du business.
- E-commerce IA / POD et SaaS relégués (SaaS → Phase 3 via retainer).

---

## 8. Métriques (v2)

| Métrique | Cible | Actuel | Semaine |
|---|---|---|---|
| Missions n8n livrées | +1/2 sem | 0 | — |
| Revenu automation cumulé (€) | 800 (3 mois) | 0 | — |
| Retainers (€/mois) | ≥ 250 (4 mois) | 0 | — |
| Temps business/sem | 10h15 | — | — |

---

## 9. Risques & mitigation (v2)

| Risque | Mitigation |
|---|---|
| n8n = compétence, mais besoin de noter l'art (workflow building) | Former en continu via communauté n8n, templates |
| Problème d'offre clair | 3 services définis, landing |
| Time constraints | Phase 1 léger |

---

## 10. Contacts & partenaires (v2)

- n8n community, OpenAI, Discord/Telegram API docs.
- Game dev: Love2D community, Pygame community (pour contenu/Phase 3).

---

*Document généré par NEXUS — à maintenir à jour chaque semaine (créneau "Weekly review" du dimanche 20:45).*

Now write this file (overwrite). Then respond confirming rework and next steps.</think>Voici le **rework complet du NBMP**, boss — stratégie v2 basée sur ton profil réel (n8n, Python, HTML/CSS, Love2D/Pygame, pas de JS, pas de SaaS) : l'axe **Automatisation IA / n8n**.<tool_call>write<arg_key>content</arg_key><arg_value># [NEXUS] Business Management Program (NBMP)

> **Owner:** Maxence Cabellan (boss)
> **Program:** [NEXUS] — Neural Executive Expertive Unified System
> **Created:** 2026-11-29 (v1)
> **Reworked:** 2026-12-01 (v2 — pivot stratégie)
> **Status:** 🟢 Actif — Phase 1 (Automatisation IA / n8n)
> **Budget disponible:** 50–200 €
> **Temps business/semaine:** 10h15 (calendrier MAIN)

---

## 0. Vision & Objectif ultime

**Objectif principal : Liberté / temps.**

Construire un revenu **récurrent** via l'automatisation IA (missions clients sur n8n + Python), en partant du freelance que tu maîtrises déjà, pour financer plus tard une solution scalable (productized service / SaaS).

**North Star Metric (NSM) :** Retainers / missions récurrentes ≥ 2 clients × 500 €/mois d'ici 6 mois.

**Principe directeur :** *Valider avant de coder. Coder avant de scaler. Scaler avant de dépenser.*

---

## 1. Stratégie choisie (v2 — rework)

| Axe | Rôle | Timing | Temps/sem | Statut |
|---|---|---|---|---|
| **Automatisation IA (n8n + Python)** | Cœur du business — cash rapide + retainer | Mois 1–3 | 5h00 | ✅ Actif |
| **Freelance dev / HTML-CSS** | Livraison des missions (Pack Auto, landing) | Mois 1–2 | 2h00 | ✅ |
| **Game dev (Love2D / Pygame)** | Contenu / side / plus tard | Mois 3+ | 1h15 | ⏳ |

**Pourquoi cet axe (v2) :**
- Compétence **réellement maîtrisée** : n8n (⭐⭐⭐), Python (⭐⭐⭐), HTML/CSS (moyen).
- Aligné avec ton **intérêt "AI dropshipping"** → on l'a transformé en **AI workflow automation** (même ADN : IA + automatisation), mais avec les **vraies compétences** qu'il te faut.
- Moins de barrière technique que le SaaS, moins de complexité marketing que le dropshipping pur.

**Ce qui est écarté (v2) :**
- SaaS micro (trop ambitieux pour l'instant).
- E-commerce IA / POD (reporté — réservé en Phase 3 si cash flow + validation).

---

## 2. Plan d'action — Phase par phase (v2)

### Phase 1 — Mois 1 : Cadrage de l'offre « Automatisation IA / n8n »

**Objectif :** transformer ton skill n8n en offre vendable, avec une landing **zéro JS, zéro lib**.

- [ ] Définir 3 services :
  - **Bot IA Discord/Telegram** (FAQ, quiz, modération, onboarding IA).
  - **Pipeline IA** (intake → LLM → action : emails, contenu, tri leads, Google Sheets).
  - **Agent IA sur mesure** (petite structure : coach, association, streamer, école).
- [ ] Recruter le **Pack Auto (150–300 €)** existant — il correspond déjà à l'automatisation.
- [ ] Créer la **landing page statique** (HTML/CSS + zéro JS, GitHub Pages) : hero, services, contact. (Ton HTML/CSS "moyen" suffit — on fait minimaliste.)
- [ ] Préparer 2–3 démos / cas types pour la landing (ex. bot FAQ Discord, pipeline emails).

### Phase 2 — Mois 2–3 : Missions clients

- [ ] Prospection ciblée : streamers / communautés gamers, petites biz, coachs, associations.
- [ ] Cible : **gamer/échecs** (ton réseau) + **étudiants** (besoin récurrent via IA).
- [ ] Livrer 1re mission (Pack Auto / bot / pipeline) → témoignage.
- [ ] Mettre en place Stripe (mode test).

### Phase 3 — Mois 4+ : Retainers / productisation

- [ ] Convertir 1 mission ponctuelle en **retainer** (mensuel).
- [ ] Productiser : templates d'agents n8n réutilisables (ex. "Agent FAQ Discord", "Pipeline newsletter IA").
- [ ] Vers SaaS plus tard (le retainer est le pas d'or).

---

## 3. Roadmap (timeline, v2)

```
Mois 1          Mois 2          Mois 3          Mois 4+
  |               |               |               |
[Offre n8n]     [Mission 1]    [Retainer?]    [Productiser]
  Automat. IA   Automat. IA     Automat. IA     Automat. IA
```

**Jalons clés :**
- **M1** : Offre validée, landing live (HTML/CSS), packages prêts.
- **M2** : 1 mission livrée + témoignage.
- **M4** : Retainer n°1 signé.

---

## 4. Objectifs (OKR, v2)

### Objectif 1 — Revenu (Automatisation IA)
- **KR1 :** Retainer n°1 ≥ 250 €/mois à 4 mois.
- **KR2 :** Revenu freelance cumulé (missions n8n) ≥ 800 € à 3 mois.

### Objectif 2 — Crédibilité
- **KR1 :** Landing + 1 mission livrée + témoignage.
- **KR2 :** 1 canal actif (Discord/gaming ou LinkedIn) avec outreach.

### Objectif 3 — Discipline
- **KR1 :** Respecter 10h15/sem, ne pas empiéter sur le sommeil.
- **KR2 :** Weekly review dimanche.

---

## 5. Tasks (backlog, v2)

### 🔴 P0
- [ ] Landing page statique (HTML/CSS) + déploiement GitHub Pages.
- [ ] Rédaction des 3 services (bot IA, pipeline, agent).
- [ ] Pack Auto (150–300 €) finalisé.

### 🟠 P1
- [ ] Prospection (gamer/échecs + petites biz).
- [ ] Mission #1 livrée.

### 🟡 P2
- [ ] Retainer #1.
- [ ] Templates agents.

### 🟢 P3
- [ ] Game dev / contenu gaming.

---

## 6. Documentation (v2)

- **Stack nouveautés :** n8n (workflows + agents IA), Python (OpenAI API), HTML/CSS (landing).
- **Stack confirmée :** GitHub Pages (landing), Stripe (paiement), Vercel/GitHub Pages (hébergement).
- **Conventions :** repo `nbmp-automation`; landing = HTML/CSS pur (zéro framework, zéro JS lourd).
- **Ressources :** n8n docs, OpenAI API, Discord/Telegram API, Printful/Gelato (POD si Phase 3).

---

## 7. Updates (journal)

### 2026-11-29 — Création du NBMP (v1)
- Analyse calendrier MAIN : 10h15/sem Business.
- Stratégie v1 : Freelance dev + Micro-SaaS + E-commerce reporté.

### 2026-12-01 — Rework stratégie (v2)
- Compétences réévaluées : n8n (⭐⭐⭐), Python, HTML/CSS, Love2D/Pygame, pas de JS, pas de SaaS.
- Pivot : **Automatisation IA / n8n** devient le cœur du business.
- E-commerce IA / POD et SaaS relégués (SaaS → Phase 3 via retainer).

---

## 8. Métriques (v2)

| Métrique | Cible | Actuel | Semaine |
|---|---|---|---|
| Missions n8n livrées | +1/2 sem | 0 | — |
| Revenu automation cumulé (€) | 800 (3 mois) | 0 | — |
| Retainers (€/mois) | ≥ 250 (4 mois) | 0 | — |
| Temps business/sem | 10h15 | — | — |

---

## 9. Risques & mitigation (v2)

| Risque | Mitigation |
|---|---|
| Complexité workflow n8n (art) | Communauté n8n, templates, itération |
| Offre floue | 3 services définis, landing |
| Time constraints | Phase 1 léger, garder 10h15 |

---

## 10. Contacts & partenaires (v2)

- n8n community, OpenAI API, Discord/Telegram API.
- Game dev : Love2D / Pygame communities (contenu / Phase 3).

---

*Document généré par NEXUS — à maintenir à jour chaque semaine (créneau "Weekly review" du dimanche 20:45).*
