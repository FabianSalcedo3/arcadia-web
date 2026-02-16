import { Component } from '@angular/core';

@Component({
  selector: 'app-solution',
  standalone: false,
  templateUrl: './solution.component.html',
})
export class SolutionComponent {
  steps = [
    {
      number: '01',
      title: 'Contatto',
      description: 'Il cliente contatta la concessionaria tramite telefono, WhatsApp o email.',
      color: 'violet',
    },
    {
      number: '02',
      title: 'Comprensione',
      description: 'Arcadia comprende la richiesta in linguaggio naturale: tipo di servizio, veicolo, giorno e orario.',
      color: 'rose',
    },
    {
      number: '03',
      title: 'Verifica',
      description: 'Verifica la disponibilità nel calendario o gestionale della concessionaria in tempo reale.',
      color: 'amber',
    },
    {
      number: '04',
      title: 'Conferma',
      description: 'Conferma l\'appuntamento o fornisce le informazioni richieste, sullo stesso canale.',
      color: 'teal',
    },
    {
      number: '05',
      title: 'Registrazione',
      description: 'Tutto viene registrato: trascrizione, intento, sentiment del cliente, dati estratti.',
      color: 'violet',
    },
  ];
}
