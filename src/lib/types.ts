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
  causes: string[];
  consequences: string[];
  categories: string[];
  probability: {
    level: number;
    label: string;
  };
  impact: {
    level: number;
    label: string;
  };
  level: 'BAIXO' | 'MÉDIO' | 'ALTO' | 'EXTREMO';
  responsibles: string[];
  actionPlans: string[];
  contingencyPlans: string[];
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
  type: 'Ação' | 'Contingência';
  description: string;
  priority: 'Baixa' | 'Média' | 'Alta' | 'Crítica';
  status: 'Existente' | 'Em Implantação' | 'Implantados' | 'Sobrestados';
  assignee: string;
  dueDate: string;
  lastSimulationDate?: string;
  nextSimulationDate?: string;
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

export type AssessmentQuestion = {
  id: string;
  question: string;
};

export type AssessmentPillar = {
  id: string;
  title: string;
  questions: AssessmentQuestion[];
};

export type AssessmentAnswers = {
  [questionId: string]: number;
};

export type CompletedAssessment = {
  id: string;
  date: string;
  user: string; // ou um objeto User mais complexo
  scores: {
    [pillarId: string]: {
      score: number;
      title: string;
    };
  };
  overallScore: number;
};

export type MeetingRecord = {
    id: string;
    title: string;
    date: string;
    participants: string[];
    url: string;
};
