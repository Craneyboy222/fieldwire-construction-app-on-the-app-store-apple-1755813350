export interface DatabaseConfig {
  user: string;
  host: string;
  database: string;
  password: string;
  port: number;
}

export interface QueryResult {
  rows: any[];
  rowCount: number;
}

export interface QueryConfig {
  text: string;
  params: any[];
}