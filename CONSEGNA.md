# Consegna del sito — Step by Step ASD

Documento di consegna destinato a **Step by Step ASD**.
Data: **dicembre 2026**.
Stato del sito: **online** su https://stepbystepasd.vercel.app

---

## Fatto e verificato

- Testo della pagina iniziale identico al sito precedente, confrontato carattere per carattere (5.799 caratteri).
- Title, description, immagini, testi alternativi, link e sitemap identici all'originale.
- Pagina note legali riportata fedelmente, con l'indicazione di non indicizzare la pagina (noindex).
- La pagina legale riporta la sede della scuola, Via Corridoni 2, 45100 Rovigo (RO).
- Google Analytics caricato **solo dopo il consenso** dell'utente al banner cookie; nessuna richiesta a Google prima dell'accettazione.
- Nessun modulo che raccoglie dati: il sito è una vetrina informativa e non chiede né conserva dati dei visitatori.
- Font Poppins servito dal sito stesso: nessuna chiamata a server esterni per i caratteri.
- Lingua della pagina dichiarata correttamente (`lang="it"`).
- Testi alternativi presenti su tutte le 19 immagini.
- I loghi dei corsi Diva's Dance, Sit Fit Gym, Dance 4 You, You and Me e Dance 4 All sono della scuola. Per Balla&Snella, unico corso in franchising, la scuola conferma di avere l'autorizzazione all'uso del logo.
- Le 6 recensioni pubblicate sono autentiche e le allieve interessate hanno acconsentito alla pubblicazione.
- La pagina legale indica titolare, base giuridica, destinatari, tempi di conservazione, diritto di reclamo al Garante ed elenco dei cookie utilizzati.
- Le sei foto della galleria ritraggono persone adulte o oggetti: non compaiono minorenni.
- Compilazione automatica a ogni modifica: ogni cambiamento viene compilato da un controllo automatico, così un errore si vede subito.

---

## Da decidere o fornire da parte della scuola

| Punto | Cosa serve |
|---|---|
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

---

**Nota.** I testi della pagina legale sono stati completati sui punti richiesti dal GDPR, ma vanno fatti validare dal consulente privacy della scuola prima della pubblicazione definitiva.
