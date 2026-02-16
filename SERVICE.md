# Arcadia AI Receptionist

## Il Receptionist Virtuale per la Tua Concessionaria

Arcadia è un receptionist virtuale basato su intelligenza artificiale, progettato esclusivamente per concessionarie auto italiane. Gestisce telefonate, messaggi WhatsApp e email in modo autonomo, 24 ore su 24, 7 giorni su 7 -- parlando un italiano naturale e professionale.

Niente più chiamate perse. Niente più clienti in attesa. Ogni richiesta viene compresa, classificata e gestita in tempo reale.

---

## Il Problema

Le concessionarie italiane perdono ogni giorno opportunità concrete:

- **Il 40% delle telefonate** in orario lavorativo non riceve risposta perché il personale è impegnato.
- **Il 100% delle richieste fuori orario** (sera, weekend, festivi) viene semplicemente ignorato.
- I clienti che non ricevono risposta entro pochi minuti si rivolgono a un concorrente.
- Il personale alla reception gestisce contemporaneamente accoglienza fisica, telefono, email e WhatsApp, spesso con risultati frammentari.
- Ogni concessionaria usa un gestionale diverso (DMS), rendendo impossibile una soluzione unica "standard".

Il risultato: appuntamenti mancati, clienti insoddisfatti e fatturato lasciato sul tavolo.

---

## La Soluzione

Arcadia risponde a ogni contatto su ogni canale, in italiano, con la competenza di un receptionist esperto e la disponibilità di una macchina.

### Come Funziona

```
Cliente chiama / scrive / invia email
            |
            v
    Arcadia comprende la richiesta
    (marca, modello, servizio, data preferita)
            |
            v
    Verifica disponibilità nel gestionale
            |
            v
    Conferma l'appuntamento o risponde
    con le informazioni richieste
```

1. **Il cliente contatta la concessionaria** tramite telefono, WhatsApp o email.
2. **Arcadia comprende la richiesta** in linguaggio naturale: tipo di servizio, veicolo, giorno e orario preferiti.
3. **Verifica la disponibilità** nel calendario o gestionale della concessionaria in tempo reale.
4. **Conferma l'appuntamento** o fornisce le informazioni richieste, direttamente al cliente, sullo stesso canale.
5. **Tutto viene registrato**: trascrizione, intento, sentiment del cliente, dati estratti.

---

## Canali Supportati

### Telefono (Voce AI)

Il cuore di Arcadia. Un assistente vocale che risponde al telefono della concessionaria con voce naturale italiana.

- Risponde in meno di 1 secondo, senza attesa.
- Comprende accenti regionali e linguaggio colloquiale.
- Guida la conversazione: raccoglie marca, modello, tipo di servizio, preferenza di data.
- Verifica gli slot disponibili in tempo reale.
- Conferma verbalmente l'appuntamento al cliente.
- Trasferisce a un operatore umano quando necessario.

**Esempio di conversazione:**

> **Cliente:** "Buongiorno, dovrei fare il tagliando alla mia BMW X5."
>
> **Arcadia:** "Buongiorno! Certamente, posso aiutarla a prenotare il tagliando per la sua BMW X5. Ha un giorno e un orario preferiti?"
>
> **Cliente:** "Lunedì mattina, se possibile."
>
> **Arcadia:** "Verifico subito. Per lunedì mattina abbiamo disponibilità alle 9:00 e alle 10:30. Quale preferisce?"
>
> **Cliente:** "Le 9 vanno benissimo."
>
> **Arcadia:** "Perfetto. Le confermo: tagliando BMW X5, lunedì alle ore 9:00. Le invio un promemoria su WhatsApp. Buona giornata!"

### WhatsApp

Il canale preferito dai clienti italiani per comunicazioni rapide.

- Risponde istantaneamente ai messaggi in arrivo.
- Stessa intelligenza del canale voce: comprende intenti ed estrae entità.
- Invia conferme, promemoria e informazioni in formato testo.
- Supporta messaggi template per conferme appuntamento e follow-up.

**Esempio:**

> **Cliente:** "Ciao, avrei bisogno di cambiare l'olio alla Fiat Panda, avete posto questa settimana?"
>
> **Arcadia:** "Buongiorno! Per il cambio olio della Fiat Panda abbiamo i seguenti slot disponibili questa settimana: Mercoledì 14:00, Giovedì 09:00, Venerdì 10:30. Quale preferisce?"

### Email

Per clienti che preferiscono la comunicazione scritta e per richieste più articolate.

- Riceve e analizza email in arrivo automaticamente.
- Comprende il contenuto, classifica la richiesta.
- Risponde con un'email professionale e dettagliata.
- Ideale per preventivi, richieste ricambi e informazioni commerciali.

---

## Servizi Gestiti

Arcadia classifica automaticamente ogni richiesta in una delle seguenti categorie e agisce di conseguenza.

### Prenotazione Assistenza

L'operazione principale. Il cliente vuole prenotare un intervento sull'auto.

**Tipologie riconosciute:**
- Tagliando ordinario e straordinario
- Cambio olio e filtri
- Sostituzione e controllo freni
- Revisione ministeriale
- Cambio pneumatici (stagionale)
- Riparazione carrozzeria
- Diagnostica elettronica
- Interventi in garanzia
- Richiamo del costruttore

**Informazioni estratte automaticamente:**
- Marca e modello del veicolo (es. BMW X5, Audi A4, Fiat Panda)
- Anno di immatricolazione
- Targa
- Tipo di intervento richiesto
- Giorno e orario preferiti

**Azioni:**
- Verifica disponibilità nel calendario della concessionaria
- Propone gli slot liberi al cliente
- Conferma la prenotazione
- Registra l'appuntamento nel gestionale

### Ricambi e Accessori

Il cliente cerca un pezzo di ricambio o un accessorio.

**Informazioni estratte:**
- Nome del ricambio
- Marca e modello del veicolo di riferimento
- Codice OEM (se fornito)

**Azioni:**
- Registra la richiesta con tutti i dettagli
- Invia una notifica al reparto ricambi
- Conferma al cliente che verrà ricontattato con disponibilità e prezzo

### Informazioni Commerciali e Vendita

Il cliente è interessato all'acquisto di un veicolo nuovo o usato.

**Informazioni estratte:**
- Marca e modello di interesse
- Budget indicativo
- Richiesta di test drive
- Permuta

**Azioni:**
- Registra l'interesse del cliente
- Invia una notifica al reparto commerciale
- Propone di fissare un appuntamento con un consulente

### Domande Generali

Orari di apertura, indirizzo, indicazioni stradali, informazioni generiche.

**Azioni:**
- Risponde direttamente con le informazioni della concessionaria
- Se la domanda esula dalle sue competenze, trasferisce a un operatore

---

## Integrazione con il Gestionale (DMS)

Ogni concessionaria utilizza un gestionale diverso. Arcadia è progettato con un'architettura ad adattatori: si collega a qualsiasi sistema esistente senza sostituirlo.

**Gestionali supportabili:**
- DealerSocket
- CDK Global
- Keyloop (ex Autoline)
- Sistemi proprietari
- Calendari Google / Microsoft 365
- Qualsiasi sistema con API REST

L'integrazione avviene tramite un modulo dedicato per ogni gestionale. La concessionaria non deve cambiare nulla nel proprio modo di lavorare: Arcadia si adatta.

---

## Analisi e Reportistica

Ogni interazione genera dati strutturati, consultabili in un pannello di controllo.

**Dati raccolti per ogni contatto:**
- Canale utilizzato (telefono, WhatsApp, email)
- Trascrizione completa della conversazione
- Intento classificato (assistenza, ricambi, vendita, generico)
- Entità estratte (veicolo, servizio, data)
- Sentiment del cliente (positivo, neutro, negativo)
- Esito (appuntamento prenotato, informazione fornita, trasferito a operatore)
- Data e ora

**Insights disponibili:**
- Volume di richieste per canale e per giorno della settimana
- Distribuzione degli intenti (quante richieste di assistenza vs. vendita)
- Tempi di risposta medi
- Tasso di conversione (richiesta -> appuntamento confermato)
- Analisi del sentiment nel tempo
- Veicoli e servizi più richiesti

---

## Prezzi

| Piano             | Starter                     | Professional                | Enterprise                   |
|-------------------|-----------------------------|-----------------------------|------------------------------|
| **Canali**        | Telefono                    | Telefono + WhatsApp         | Telefono + WhatsApp + Email  |
| **Chiamate/mese** | Fino a 200                  | Fino a 1.000                | Illimitate                   |
| **Messaggi/mese** | --                          | Fino a 2.000                | Illimitati                   |
| **Integrazione DMS** | Calendario base          | 1 gestionale                | Gestionali multipli          |
| **Reportistica**  | Base                        | Avanzata                    | Avanzata + export API        |
| **Supporto**      | Email                       | Email + telefono            | Dedicato                     |
| **Setup**         | Incluso                     | Incluso                     | Incluso + personalizzazione  |
| **Prezzo**        | A partire da 299 EUR/mese   | A partire da 599 EUR/mese   | Su misura                    |

Tutti i piani includono:
- Configurazione iniziale e onboarding guidato
- Voce AI in italiano naturale
- Aggiornamenti continui del modello AI
- Nessun costo per chiamata o messaggio entro i limiti del piano
- Prova gratuita di 14 giorni

---

## Casi d'Uso

### Caso 1: Concessionaria BMW Multisede

**Problema:** 3 sedi, un solo centralino. Il 35% delle chiamate cadeva senza risposta, specialmente in pausa pranzo e il sabato mattina.

**Soluzione:** Arcadia gestisce tutte le chiamate in ingresso come primo livello. Le richieste di assistenza vengono prenotate direttamente nel DMS. Le richieste commerciali vengono inoltrate al venditore disponibile.

**Risultato:**
- 0% chiamate perse
- +45% appuntamenti officina nel primo mese
- Il personale alla reception si concentra sull'accoglienza in sede

### Caso 2: Officina Autorizzata Multimarca

**Problema:** Titolare e 2 meccanici, nessun receptionist. Le chiamate vengono perse durante le riparazioni. WhatsApp gestito dal telefono personale del titolare, con risposte in ritardo.

**Soluzione:** Arcadia risponde a telefono e WhatsApp, prenota appuntamenti sul calendario Google condiviso dell'officina.

**Risultato:**
- Il titolare non interrompe più il lavoro per rispondere al telefono
- I clienti ricevono risposta immediata su WhatsApp anche alle 22:00
- +30% nuovi clienti provenienti da ricerche Google (grazie alla reattività)

### Caso 3: Gruppo Concessionario con 12 Sedi

**Problema:** Ogni sede usa un gestionale diverso. Impossibile avere una visione unificata delle richieste clienti. Il call center centralizzato ha costi elevati e tempi di attesa medi di 4 minuti.

**Soluzione:** Arcadia come primo livello su tutte le 12 sedi, con adattatori diversi per ogni gestionale. Dashboard unificata per la direzione.

**Risultato:**
- Tempo di risposta medio: < 1 secondo
- Riduzione del 60% dei costi del call center
- Visibilità completa su volumi, intenti e sentiment per sede

---

## Sicurezza e Privacy

- **Dati in Europa**: tutti i dati vengono elaborati e archiviati su infrastruttura europea.
- **Crittografia**: comunicazioni cifrate in transito (TLS) e a riposo (AES-256).
- **GDPR compliant**: trattamento dei dati conforme al Regolamento Europeo sulla Privacy.
- **Autenticazione**: ogni canale è protetto con meccanismi di verifica dedicati (Bearer token, HMAC-SHA256, API key).
- **Nessuna condivisione**: i dati di una concessionaria non sono mai accessibili ad altre.
- **Data retention configurabile**: il cliente decide per quanto tempo conservare le trascrizioni.

---

## Domande Frequenti

**Arcadia sostituisce il personale umano?**
No. Arcadia gestisce il primo contatto e le operazioni ripetitive (prenotazioni, informazioni base). Il personale si concentra sull'accoglienza in sede, sulle trattative e sul servizio di qualità.

**Quanto tempo serve per attivare il servizio?**
La configurazione base richiede 1-2 giorni lavorativi. L'integrazione con il gestionale può richiedere fino a 1 settimana a seconda del sistema.

**I clienti capiscono che stanno parlando con un'AI?**
La voce è naturale e la conversazione è fluida. Alcuni clienti potrebbero accorgersene, ma l'esperienza è progettata per essere indistinguibile da un receptionist umano esperto.

**Funziona anche con clienti che parlano un'altra lingua?**
Sì. Arcadia rileva automaticamente la lingua del cliente e può rispondere in inglese oltre che in italiano. Altre lingue possono essere aggiunte su richiesta.

**Cosa succede se Arcadia non riesce a gestire una richiesta?**
La chiamata o il messaggio vengono trasferiti a un operatore umano con un riepilogo della conversazione, in modo che il cliente non debba ripetere le informazioni.

**Posso personalizzare il tono e le risposte?**
Assolutamente. Il comportamento dell'assistente viene configurato per riflettere il brand e lo stile comunicativo della concessionaria.

---

## Contatti

Vuoi vedere Arcadia in azione nella tua concessionaria?

- **Email:** info@arcadia-ai.it
- **Telefono:** +39 02 1234 5678
- **Demo live:** Richiedi una dimostrazione gratuita personalizzata per la tua realtà.
