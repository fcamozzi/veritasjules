export type Risk = {
  id: string;
  risk: string;
  category: 'Operacional' | 'Financeiro' | 'Legal' | 'Cibernético';
  probability: 'Baixa' | 'Média' | 'Alta';
  impact: 'Baixo' | 'Médio' | 'Alto';
  status: 'Aberto' | 'Em Mitigação' | 'Fechado';
  mitigationPlan: string;
};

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
