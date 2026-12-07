# Consegna del sito — Step by Step ASD

Documento di consegna destinato a **Step by Step ASD**.
Data: **dicembre 2026**.
Stato del sito: **online** su https://stepbystepasd.vercel.app

---

## Fatto e verificato

- Testo della pagina iniziale identico al sito precedente, confrontato carattere per carattere (5.799 caratteri).
- Title, description, immagini, testi alternativi, link e sitemap identici all'originale.
- Pagina note legali riportata fedelmente, con l'indicazione di non indicizzare la pagina (noindex).
- Google Analytics caricato **solo dopo il consenso** dell'utente al banner cookie; nessuna richiesta a Google prima dell'accettazione.
- Nessun modulo che raccoglie dati: il sito è una vetrina informativa e non chiede né conserva dati dei visitatori.
- Font Poppins servito dal sito stesso: nessuna chiamata a server esterni per i caratteri.
- Lingua della pagina dichiarata correttamente (`lang="it"`).
- Testi alternativi presenti su tutte le 19 immagini.
- Compilazione automatica a ogni modifica: ogni cambiamento viene compilato da un controllo automatico, così un errore si vede subito.

---

## Da decidere o fornire da parte della scuola

| Punto | Cosa serve |
|---|---|
| **Indirizzo della sede** | Il sito riporta "Via Corridoni 2" nella sezione contatti, mentre le note legali indicano "Via Girolamo Savonarola 160". Va indicato quale indirizzo è la sede dei corsi e quale la sede legale, e corretto dove serve. |
| **Recensioni** | Le 6 testimonianze sono pubblicate con nome o iniziali. Serve conferma che siano reali e che le persone interessate abbiano acconsentito alla pubblicazione (GDPR). |
| **Foto della galleria** | Se nelle foto compaiono allieve minorenni serve il consenso firmato dei genitori. |
| **Loghi dei corsi in franchising** | Per Diva's Dance, Balla&Snella, Sit Fit Gym e gli altri marchi in franchising serve l'autorizzazione del franchisor all'uso del marchio sul sito. |
| **Cookie policy** | La pagina note legali spiega Analytics e il consenso, ma non elenca i cookie per nome. Da valutare con il consulente privacy l'aggiunta di un elenco (`_ga`, `_ga_*`, durata, finalità). |
| **Privacy policy** | Mancano la durata di conservazione dei dati e il riferimento al diritto di reclamo al Garante. Da integrare con il consulente. |
| **Condizioni d'uso / termini di servizio** | Non presenti. Su un sito vetrina senza vendite online non sono obbligatorie: la decisione spetta alla scuola. |

---

## Accessibilità — punti aperti

Alcuni colori usati nella grafica hanno un contrasto troppo basso tra testo e sfondo. Il contrasto si misura con un rapporto numerico: **4,5** è il minimo consigliato per il testo normale, **3,0** per il testo grande. Più il numero è basso, più il testo risulta difficile da leggere.

- **Pulsante WhatsApp**: testo bianco su verde WhatsApp `#25D366` — contrasto **2,0**, sotto soglia.
- **Nomi dei corsi** scritti con il colore del corso su sfondo chiaro:
  - giallo `#F4C123` — **1,7**
  - verde `#86BC25` — **2,3**
  - turchese `#4DB6AC` — **2,4**
  - arancio `#FF5F00` — **3,1**
  - lilla `#8F8CBF` — **3,2**

  Tutti sotto soglia. Sono invece a norma il blu `#494495` (**8,3**) e il magenta `#D03460` (**4,8**).

Correggere questi punti **cambia l'aspetto grafico** del sito: serve quindi il via libera della scuola. Al momento **non è stata fatta alcuna modifica**.

---

## Licenze

- **Font Poppins**: distribuito con SIL Open Font License, servito direttamente dal sito, senza richieste a server esterni.
- **Immagini e logo**: di proprietà della scuola.
- **Codice**: di proprietà della scuola; non è applicata alcuna licenza open source (scelta consigliata).

---

Per chiedere modifiche future ai contenuti (corsi, orari, recensioni, foto) è sufficiente intervenire sui file della cartella `data/`, come spiegato nel `README.md`.
