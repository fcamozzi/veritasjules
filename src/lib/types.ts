export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'user';
}

export interface AuditEntry {
    id: string;
    timestamp: Date;
    user: string;
    action: string;
    details: string;
}

export interface Requirement {
    id: string;
    description: string;
    status: 'Conforme' | 'Não Conforme' | 'Parcialmente Conforme';
    evidence: string[];
}


export type Risk = {
  id: string;
  name: string;
  category: string;
  probability: {
    level: number;
    label: string;
  };
  impact: {
    level: number;
    label: string;
  };
  level: 'BAIXO' | 'MÉDIO' | 'ALTO' | 'EXTREMO';
  responsible: string;
  status: 'Em Mitigação' | 'Monitoramento' | 'Mitigado' | 'Identificado';
};

export interface Framework {
  id: string;
  name: string;
  description: string;
  type: 'ISO' | 'COSO' | 'DOJ' | 'Outro';
  requirements: Requirement[];
  complianceLevel: number;
  lastAssessment: Date;
  status: 'Implementado' | 'Em Implementação' | 'Planejado';
}

export interface ActionPlan {
  id: string;
  title: string;
  description: string;
  type: 'Ação' | 'Contingência';
  priority: 'Baixa' | 'Média' | 'Alta' | 'Crítica';
  status: 'Planejado' | 'Em Andamento' | 'Concluído' | 'Cancelado';
  assignee: string;
  startDate: Date;
  dueDate: Date;
  completionDate?: Date;
  relatedRisks: string[];
  budget: number;
  progress: number;
  attachments: string[];
}

export type Policy = {
  id: string;
  title: string;
  type: 'Política' | 'Procedimento' | 'Template';
  status: 'Ativo' | 'Em Desenvolvimento';
  createdAt: string;
};

export type Resource = {
  id: string;
  title: string;
  type: 'document' | 'video' | 'standard';
  description: string;
  tags: string[];
  url: string;
};
