import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

interface B2BOpportunity {
  id: string;
  companyName: string;
  contactPerson: string;
  estimatedValue: number;
  stage: 'discovery' | 'proposal' | 'negotiation' | 'closed-won' | 'closed-lost';
  lastContact: string;
}

@Component({
  selector: 'app-b2b-opportunities',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './b2b-opportunities.html',
  styleUrl: './b2b-opportunities.scss'
})
export class B2BOpportunities {
  opportunities = signal<B2BOpportunity[]>([
    { id: 'B2B-001', companyName: 'TecnoSoluciones S.A.', contactPerson: 'Roberto Gómez', estimatedValue: 5000, stage: 'proposal', lastContact: '2026-05-28' },
    { id: 'B2B-002', companyName: 'Logística Global', contactPerson: 'Elena Rivas', estimatedValue: 12000, stage: 'negotiation', lastContact: '2026-06-01' },
    { id: 'B2B-003', companyName: 'Suministros Industriales', contactPerson: 'Marco Polo', estimatedValue: 2500, stage: 'discovery', lastContact: '2026-05-25' },
    { id: 'B2B-004', companyName: 'Redes y Comunicaciones', contactPerson: 'Sofía Lara', estimatedValue: 8000, stage: 'closed-won', lastContact: '2026-06-02' },
  ]);

  updateStage(oppId: string, newStage: B2BOpportunity['stage']) {
    this.opportunities.update(opps => 
      opps.map(o => o.id === oppId ? { ...o, stage: newStage } : o)
    );
  }

  getStageLabel(stage: B2BOpportunity['stage']): string {
    switch (stage) {
      case 'discovery': return 'Descubrimiento';
      case 'proposal': return 'Propuesta';
      case 'negotiation': return 'Negociación';
      case 'closed-won': return 'Cerrada Ganada';
      case 'closed-lost': return 'Cerrada Perdida';
      default: return stage;
    }
  }
}
