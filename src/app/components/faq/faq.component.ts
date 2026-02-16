import { Component } from '@angular/core';

@Component({
  selector: 'app-faq',
  standalone: false,
  templateUrl: './faq.component.html',
})
export class FaqComponent {
  faqs = [
    {
      question: 'Arcadia sostituisce il personale umano?',
      answer: 'No. Arcadia gestisce il primo contatto e le operazioni ripetitive (prenotazioni, informazioni base). Il personale si concentra sull\'accoglienza in sede, sulle trattative e sul servizio di qualità.',
      open: false,
    },
    {
      question: 'Quanto tempo serve per attivare il servizio?',
      answer: 'La configurazione base richiede 1-2 giorni lavorativi. L\'integrazione con il gestionale può richiedere fino a 1 settimana a seconda del sistema.',
      open: false,
    },
    {
      question: 'I clienti capiscono che stanno parlando con un\'AI?',
      answer: 'La voce è naturale e la conversazione è fluida. Alcuni clienti potrebbero accorgersene, ma l\'esperienza è progettata per essere indistinguibile da un receptionist umano esperto.',
      open: false,
    },
    {
      question: 'Funziona anche con clienti che parlano un\'altra lingua?',
      answer: 'Sì. Arcadia rileva automaticamente la lingua del cliente e può rispondere in inglese oltre che in italiano. Altre lingue possono essere aggiunte su richiesta.',
      open: false,
    },
    {
      question: 'Cosa succede se Arcadia non riesce a gestire una richiesta?',
      answer: 'La chiamata o il messaggio vengono trasferiti a un operatore umano con un riepilogo della conversazione, in modo che il cliente non debba ripetere le informazioni.',
      open: false,
    },
    {
      question: 'Posso personalizzare il tono e le risposte?',
      answer: 'Assolutamente. Il comportamento dell\'assistente viene configurato per riflettere il brand e lo stile comunicativo della concessionaria.',
      open: false,
    },
  ];

  toggle(index: number): void {
    this.faqs[index].open = !this.faqs[index].open;
  }
}
