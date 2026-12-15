/** Contenuti della pagina Note Legali e Privacy */

export type RigaLegale = {
  /** etichetta in grassetto a inizio riga (es. "Partita IVA:") */
  etichetta?: string;
  prima: string;
  link?: { testo: string; href: string };
  dopo?: string;
};

export type BloccoLegale = { titolo: string; righe: RigaLegale[] };

const EMAIL = 'info.stepbystep.asd@gmail.com';

export const blocchiLegali: BloccoLegale[] = [
  {
    titolo: 'Note Legali',
    righe: [
      {
        etichetta: 'Ragione sociale:',
        prima:
          'Associazione Sportiva Dilettantistica Step by Step ETS - ASD/AC',
      },
      {
        etichetta: 'Sede:',
        prima: 'Via Corridoni 2, 45100 Rovigo (RO)',
      },
      { etichetta: 'Partita IVA:', prima: 'IT01640950299' },
      { etichetta: 'Codice Fiscale:', prima: '93043770291' },
      {
        etichetta: 'Email di contatto:',
        prima: '',
        link: { testo: EMAIL, href: `mailto:${EMAIL}` },
      },
    ],
  },
  {
    titolo: 'Privacy Policy del Sito Web',
    righe: [
      {
        prima:
          'Il presente sito web ha natura puramente informativa/vetrina e non raccoglie dati personali tramite moduli di contatto: il contatto con la scuola avviene esclusivamente tramite link diretto a WhatsApp, gestito da Meta secondo le proprie condizioni d\'uso e privacy.',
      },
      {
        prima:
          "Il trattamento dei dati personali relativi all'iscrizione ai corsi (nome, contatti, dati del minore ove applicabile) avviene esclusivamente tramite il modulo di iscrizione cartaceo/digitale sottoscritto direttamente presso la segreteria della scuola, che riporta l'informativa privacy completa ai sensi del Regolamento UE 2016/679 (GDPR).",
      },
      {
        prima:
          'Titolare del trattamento: Associazione Sportiva Dilettantistica Step by Step ETS - ASD/AC, Via Corridoni 2, 45100 Rovigo (RO), contattabile all\'indirizzo info.stepbystep.asd@gmail.com.',
      },
      {
        prima:
          'Il sito non utilizza cookie di profilazione e non effettua attività di marketing. L\'unico trattamento di dati personali compiuto tramite il sito è la statistica delle visite descritta nella sezione successiva, e avviene soltanto previo consenso dell\'utente.',
      },
      {
        prima:
          'Base giuridica del trattamento: il consenso dell\'interessato, ai sensi dell\'articolo 6, paragrafo 1, lettera a) del Regolamento UE 2016/679.',
      },
      {
        prima:
          'Destinatari: i dati di navigazione sono trattati da Google Ireland Limited, Gordon House, Barrow Street, Dublino 4, Irlanda, in qualità di responsabile del trattamento per conto della scuola. Il trasferimento dei dati verso gli Stati Uniti avviene sulla base delle clausole contrattuali standard approvate dalla Commissione europea.',
      },
      {
        prima:
          'Tempi di conservazione: i dati di navigazione raccolti da Google Analytics sono conservati per il periodo configurato nella proprietà Analytics della scuola (impostazione predefinita di Google: 14 mesi). I dati relativi alle iscrizioni ai corsi sono conservati per il tempo previsto dalla normativa fiscale e assicurativa applicabile.',
      },
      {
        prima:
          'Per esercitare i propri diritti (accesso, rettifica, cancellazione, limitazione, opposizione, portabilità e revoca del consenso in qualsiasi momento) è possibile scrivere a',
        link: { testo: EMAIL, href: `mailto:${EMAIL}` },
        dopo: '.',
      },
      {
        prima:
          'È inoltre possibile proporre reclamo al Garante per la protezione dei dati personali, Piazza Venezia 11, 00187 Roma, www.garanteprivacy.it.',
      },
    ],
  },
  {
    titolo: 'Cookie e Statistiche di Visita',
    righe: [
      {
        prima:
          'Questo sito utilizza Google Analytics, uno strumento statistico che raccoglie informazioni in forma aggregata e anonima sul numero di visitatori e sulle pagine più visitate, per aiutarci a migliorare il sito.',
      },
      {
        prima:
          'Google Analytics viene attivato solo dopo il consenso esplicito dato tramite il banner mostrato alla prima visita. È possibile revocare il consenso in qualsiasi momento cancellando i cookie del browser.',
      },
      {
        prima:
          'Cookie utilizzati: il sito installa esclusivamente cookie statistici di Google Analytics, e soltanto dopo il consenso: _ga e _ga_<identificativo>, entrambi con durata di 2 anni, che servono a distinguere i visitatori in forma anonima e a misurare l\'utilizzo del sito. Non sono presenti cookie di profilazione, pubblicitari o di social network.',
      },
    ],
  },
];
