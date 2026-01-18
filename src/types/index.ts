// Tipos TypeScript fundamentais para as 5 entidades principais do sistema

/**
 * Tipo de transação: receita (income) ou despesa (expense)
 */
export type TransactionType = 'income' | 'expense';

/**
 * Status da transação
 */
export type TransactionStatus = 'pending' | 'completed' | 'cancelled';

/**
 * Transação financeira
 */
export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  description: string;
  category: string;
  date: Date;
  accountId: string | null; // ID da conta bancária ou cartão de crédito
  memberId: string | null; // ID do membro da família responsável (null = família geral)
  installments: number; // Número de parcelas (1 = à vista)
  currentInstallment: number; // Parcela atual (1, 2, 3, etc)
  status: TransactionStatus;
  isRecurring: boolean; // Se é despesa/receita recorrente
  recurringPeriod?: 'monthly' | 'yearly'; // Período de recorrência
  isPaid: boolean; // Se foi paga (para despesas)
  dueDate?: Date; // Data de vencimento (para despesas)
}

/**
 * Tipo de conta: conta bancária ou cartão de crédito
 */
export type AccountType = 'account' | 'creditCard';

/**
 * Tema visual do cartão de crédito
 */
export type CardTheme = 'black' | 'lime' | 'white';

/**
 * Conta bancária
 */
export interface BankAccount {
  id: string;
  name: string;
  type: 'account';
  balance: number; // Saldo atual
  holderId: string; // ID do membro titular da conta
}

/**
 * Cartão de crédito
 */
export interface CreditCard {
  id: string;
  name: string;
  type: 'creditCard';
  holderId: string; // ID do membro titular do cartão
  limit: number; // Limite total
  currentBill: number; // Fatura atual
  closingDay: number; // Dia de fechamento (1-31)
  dueDay: number; // Dia de vencimento (1-31)
  theme: CardTheme; // Tema visual: black, lime ou white
  lastDigits?: string; // Últimos 4 dígitos (opcional)
}

/**
 * Tipo unificado de conta (bancária ou cartão)
 */
export type Account = BankAccount | CreditCard;

/**
 * Status do objetivo
 */
export type GoalStatus = 'active' | 'completed' | 'paused';

/**
 * Objetivo financeiro
 */
export interface Goal {
  id: string;
  title: string;
  description?: string;
  targetAmount: number; // Valor meta
  currentAmount: number; // Valor acumulado
  deadline: Date; // Prazo final
  status: GoalStatus;
  category?: string; // Categoria do objetivo
  memberId: string | null; // ID do membro (null = objetivo familiar)
}

/**
 * Membro da família
 */
export interface FamilyMember {
  id: string;
  name: string;
  role: string; // Função na família: "Pai", "Mãe", "Filho", etc.
  avatar?: string; // URL do avatar
  email?: string; // Email do membro
  monthlyIncome?: number; // Renda mensal estimada (opcional)
}

/**
 * Tipo de filtro de transação
 */
export type TransactionFilterType = 'all' | 'income' | 'expense';

/**
 * Filtros globais do sistema
 */
export interface GlobalFilters {
  selectedMember: string | null; // ID do membro selecionado ou null para todos
  dateRange: {
    startDate: Date | null;
    endDate: Date | null;
  };
  transactionType: TransactionFilterType;
  searchText: string;
}
