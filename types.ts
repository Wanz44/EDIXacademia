
export interface TableField {
  name: string;
  type: string;
  isPK?: boolean;
  isFK?: boolean;
  nullable?: boolean;
  description?: string;
}

export interface TableSchema {
  name: string;
  description: string;
  fields: TableField[];
}

export interface ArchitectureModule {
  id: string;
  title: string;
  icon: string;
  description: string;
  tables: TableSchema[];
}

export interface APIRoute {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  path: string;
  description: string;
}

export enum AppTab {
  HOME = 'HOME',
  MCD = 'MCD',
  LOGIC = 'LOGIC',
  STACK = 'STACK',
  API = 'API',
  ASSISTANT = 'ASSISTANT',
  FORMATION = 'FORMATION',
  ADMIN = 'ADMIN'
}

export interface User {
  email: string;
  role: 'SUPREME_ADMIN' | 'USER';
}
