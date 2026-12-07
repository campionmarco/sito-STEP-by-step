# Step by Step ASD — Sito Web

Sito vetrina della scuola di danza **Step by Step ASD** (Via Corridoni 2, Rovigo).
Progetto realizzato da **Marco Digital Solutions** come portfolio e come sito ufficiale della scuola.

🔗 **Sito online:** _https://stepbystepasd.vercel.app/_

---

## 📁 Struttura del progetto

Progetto **Next.js (App Router) + TypeScript + Tailwind CSS**: una pagina unica con sezioni ad ancore, ogni sezione è un componente e tutti i contenuti stanno in file di dati.

```
step-by-step/
├── app/                     # pagine (App Router)
│   ├── layout.tsx           # layout comune: font Poppins, metadata, Analytics
│   ├── page.tsx             # home: assembla le sezioni in ordine
│   ├── globals.css          # CSS portato dall'originale + variabili della palette
│   └── note-legali/         # pagina note legali (noindex)
├── components/              # una sezione = un componente (Navbar, Hero, Corsi, Orari, …)
├── data/                    # contenuti modificabili senza toccare il codice
│   ├── corsi.ts             # corsi, categorie, dettagli e locandine
│   ├── orari.ts             # tabella settimanale e frequenza
│   ├── recensioni.ts        # recensioni del carosello
│   ├── galleria.ts          # foto della galleria
│   ├── contenuti.ts         # testi delle sezioni e link di navigazione
│   ├── contatti.ts          # contatti, footer, logo
│   └── noteLegali.ts        # testo della pagina note legali
├── lib/                     # stato condiviso (accordion corsi, consenso cookie)
├── public/
│   ├── assets/              # loghi, locandine e foto (percorsi invariati)
│   ├── robots.txt
│   └── sitemap.xml
├── tailwind.config.ts       # palette colori e font
└── next.config.ts
```

Nessun contenuto è scritto dentro i componenti: per aggiornare corsi, orari, recensioni o foto si modificano solo i file in `data/`.

---

## 🧩 Sezioni del sito (in ordine)

| Sezione | ID ancora | Descrizione |
|---|---|---|
| Home / Hero | `#home` | Logo, claim, bottone WhatsApp |
| Chi Siamo | `#chi-siamo` | Presentazione della scuola |
| I Nostri Corsi | `#corsi` | Card corsi principali (Diva's Dance, Sit Fit Gym, Dance 4 You, You and Me, Dance 4 All) con accordion per locandina e orari |
| Balla&Snella | `#balla-snella` | Sezione dedicata (corso in franchising, non gestito direttamente dalla scuola) |
| Danza e Benessere | `#danza-benessere` | Sezione dedicata (corso per la disabilità) |
| Perché Noi | `#perche-noi` | Punti di forza della scuola |
| Orari Corsi | `#orari` | Tabella settimanale (Lun/Mer, Mar, Gio) con link diretti alle card corso |
| Dicono di Noi | `#recensioni` | Carosello recensioni allieve |
| Galleria | `#galleria` | Griglia foto della scuola |
| Il Nostro Impegno | `#impegno` | Valori, franchising, beneficenza |
| Contatti | `#contatti` | Contatti e mappa |

---

## 🎨 Palette colori

Definita in `tailwind.config.ts` ed esposta come variabili CSS in `app/globals.css`. Ogni corso ha un colore identificativo, usato coerentemente su bordo card, nome corso in tabella orari e badge.

| Corso | Variabile CSS | Colore |
|---|---|---|
| Diva's Dance | `--magenta` | `#D03460` |
| Sit Fit Gym | `--verde` | `#86BC25` |
| Dance 4 You | `--giallo` | `#F4C123` |
| You and Me | `--turchese` | `#4DB6AC` |
| Dance 4 All | `--blu` | `#494495` |
| Balla&Snella | `--bs-lilla`, `--bs-lilla-chiaro`, `--bs-grigio` | `#8F8CBF`, `#A3A1C2`, `#666666` |
| Danza e Benessere | `--arancio` | `#FF5F00` |

> Per cambiare il colore di **un solo corso**, modifica `colore` e `coloreBordo` di quel corso in `data/corsi.ts` — ogni card ha i suoi valori separati, così una modifica non si propaga a tutte le card.

---

## 🚀 Avvio e compilazione

Serve **Node.js 18 o superiore**.

```bash
npm install      # installa le dipendenze (una volta sola)
npm run dev      # sito in sviluppo su http://localhost:3000
npm run build    # compila la versione di produzione
npm start        # avvia la versione compilata
```

In sviluppo le modifiche ai file si vedono subito nel browser senza ricaricare a mano.

---

## 🔑 Variabile `NEXT_PUBLIC_GA_ID`

L'ID di misurazione **Google Analytics 4** (formato `G-XXXXXXXXXX`) si imposta con la variabile d'ambiente `NEXT_PUBLIC_GA_ID`.

- In locale: crea un file `.env.local` nella radice del progetto con `NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX`.
- In produzione: la stessa variabile va impostata nelle impostazioni del progetto su Vercel.
- Il modello è in `.env.example`.
- Se la variabile **manca**, il codice usa l'ID di ricaduta `G-M2K0XS64FY` incorporato in `components/Analytics.tsx`: Analytics funziona lo stesso. La variabile serve solo a cambiare ID senza toccare il codice.
- Se la variabile contiene `XXXXXXXXXX` (il segnaposto del modello), Analytics non viene caricato.
- Lo script di Analytics viene caricato **solo dopo il consenso** dell'utente al banner cookie.

---

## ✏️ Come aggiornare i contenuti (solo `data/`)

### Aggiungere o modificare un corso — `data/corsi.ts`
1. Copia un oggetto esistente in `corsiPrincipali` e cambia `id`, `cardId`, `nome`, testi, colori, logo/locandina e link WhatsApp.
2. Aggiungi l'`id` del nuovo corso all'elenco giusto in `categorieCorsi` (in fondo allo stesso file): è quello che decide in quale gruppo di card compare.

### Aggiornare gli orari — `data/orari.ts` e `data/corsi.ts`
- `data/orari.ts` → `orariSettimanali`: la tabella della sezione Orari. Ogni voce ha `ora`, `nome`, l'`id` del corso a cui punta il link (`corso`, lo stesso `id` di `data/corsi.ts`) e l'eventuale `badge` (es. SOLD OUT).
- `data/corsi.ts` → campo `orari` della card del corso: il dettaglio che si apre nell'accordion (per barratura usare `barrato: true`).
- `data/orari.ts` → `frequenzaCorsi`: la nota di frequenza mostrata accanto al corso.

### Aggiungere una recensione — `data/recensioni.ts`
Aggiungi un oggetto a `recensioni` con `stelle`, `testo` e `autore`. Il carosello si aggiorna da solo.

### Aggiungere una foto alla galleria — `data/galleria.ts`
1. Metti il file in `public/assets/foto/`.
2. Aggiungi una voce a `galleria`: `{ src: '/assets/foto/nomefile.png', alt: 'Descrizione foto' }`. L'ordine nell'elenco è l'ordine in pagina.

### Altri testi
Titoli, paragrafi e link di navigazione sono in `data/contenuti.ts`; indirizzo, telefono, social e footer in `data/contatti.ts`; il testo delle note legali in `data/noteLegali.ts`.

---

## ⚙️ Funzionalità principali

- **Accordion corsi**: click sul titolo di un corso apre/chiude locandina e orari (`components/CorsoAccordion.tsx`, stato in `lib/accordionCorsi.ts`)
- **Collegamento orari → corso**: click su un orario nella sezione "Orari Corsi" scorre alla card del corso, la apre e la evidenzia (`lib/accordionCorsi.ts` → `apriCorso`)
- **Menu mobile**: hamburger che apre/chiude la navigazione sotto i 768px (`components/Navbar.tsx`)
- **Navbar a scomparsa**: si nasconde scorrendo verso il basso, riappare scorrendo verso l'alto (`components/Navbar.tsx`)
- **Carosello recensioni**: scroll orizzontale con `scroll-snap`, card centrale ingrandita via `IntersectionObserver` (`components/Recensioni.tsx`)
- **Banner cookie + Analytics**: consenso salvato in `localStorage`, Google Analytics caricato solo dopo l'accettazione (`components/CookieBanner.tsx`, `components/Analytics.tsx`, `lib/consenso.ts`)

---

## 🌿 Branch di lavoro

- **`main` è la produzione ed è protetto da un ruleset**: niente force push, niente cancellazione. Ogni modifica passa da una **Pull Request**.
- Si lavora su un **branch dedicato** (`Aggiornamento` o uno nuovo), mai con commit diretti su `main`.
- Push su `main` = **pubblicazione in produzione**; push su un altro branch = solo **anteprima**.

---

## 📦 Deploy

- **Hosting**: Vercel (piano gratuito), collegato a questo repository
- **Dominio**: _(da aggiungere una volta registrato — vedi nota sotto)_
- Ogni push su `main` pubblica la **produzione** (il sito visibile a chiunque).
- Ogni push su `Aggiornamento` genera solo un'**anteprima**: un indirizzo separato, utile per controllare le modifiche, che i visitatori del sito non vedono.

---

## 📝 Note per il proprietario (Step by Step ASD)

- Il dominio (se registrato) deve essere intestato alla scuola/associazione, non allo sviluppatore
- Le credenziali di accesso a Vercel e al registrar del dominio devono essere note anche al proprietario, non solo allo sviluppatore
- Per richieste di modifica al sito: contattare Marco Digital Solutions

---

*Ultimo aggiornamento: Novembre 2026*
