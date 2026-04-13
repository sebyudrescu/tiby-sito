# Piano personalizzazione sito — Tiberiu Udrescu

## Obiettivo
Trasformare il template Warfit in un sito coerente per un solo personal trainer (Tiberiu Udrescu), eliminando la parte dual-trainer (Miriam) e inserendo solo le informazioni realmente utili alla conversione.

## Fase 1 — Rebranding e pulizia struttura
- [ ] Sostituire riferimenti brand/nome "Giancarlo" -> "Tiberiu" nei punti chiave.
- [ ] Rimuovere o nascondere sezione/rotte/menu legati a "Miriam".
- [ ] Aggiornare metadata globali (`src/app/layout.tsx`) con naming e descrizione di Tiberiu.
- [ ] Allineare navbar e collezioni a un solo professionista (`src/components/Navbar.tsx`, `src/app/collections/[slug]/page.tsx`).

## Fase 2 — Riposizionamento offerta (copy conversione)
- [ ] Aggiornare Hero, About, Features con posizionamento reale (coaching 1:1, mindset, supporto WhatsApp).
- [ ] Inserire sezione chiara "Cosa include" + "Come funziona" usando i bullet selezionati.
- [ ] Inserire blocco target (donne glutei, ricomposizione corporea, livelli principianti/intermedi).
- [ ] Inserire risultati/tempi attesi e differenziatori di Tiberiu senza sovraccaricare la pagina.

## Fase 3 — Offerte, pricing e CTA
- [ ] Rimodellare i "prodotti" in servizi coerenti (coaching 1:1, coaching online, ibrido, protocolli in arrivo).
- [ ] Aggiornare pricing copy in modo non fuorviante (pacchetti mensili, 1/2/3 volte settimana, prezzo agevolato primo incontro).
- [ ] Aggiornare CTA verso canale primario (WhatsApp) mantenendo struttura checkout solo se richiesta.
- [ ] Inserire scarsità/urgenza in modo credibile (posti limitati, selezione clienti).

## Fase 4 — Rifinitura tecnica e QA
- [ ] Coerenza testi tra home, pagine servizi e metadata SEO.
- [ ] Verifica navigazione (nessun link rotto dopo rimozione Miriam).
- [ ] Build e test smoke (`npm run build`) + preview locale.
- [ ] Mini review finale: tono, chiarezza, conversione.

## Sprint corrente (richieste Sebi)
- [x] Rimuovere completamente Miriam e Gianz dall'app (menu, sezioni, riferimenti e categorie).
- [x] Rinominare path collezione principale da `/collections/giancarlo` a `/collections/tiberiu` con redirect compatibile.
- [x] Mantenere checkout diretto Stripe (no deviazione WhatsApp nel flow di acquisto).
- [x] Fix bottone "Vai al checkout": gestione robusta errori (anche risposte non JSON) e ripristino UX.
- [x] Implementare webhook post-acquisto: persistenza ordine + email automatica di conferma.
- [x] Verificare end-to-end locale: checkout session API, webhook handling e navigazione aggiornata.

## File principali previsti
- `src/app/layout.tsx`
- `src/app/page.tsx`
- `src/components/Navbar.tsx`
- `src/components/Hero.tsx`
- `src/components/Features.tsx`
- `src/components/About.tsx`
- `src/components/Products.tsx`
- `src/components/Footer.tsx`
- `src/lib/products.ts`
- `src/app/collections/[slug]/page.tsx`

## Note
- Useremo solo le informazioni utili per conversione e chiarezza; niente copia-incolla totale del brief.
- Prima di toccare checkout/Stripe conferma esplicita se mantenerlo o convertirlo full lead-gen WhatsApp.
