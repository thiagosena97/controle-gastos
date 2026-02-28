export interface BackupData {
  transactions: unknown[];
  categories: unknown[];
  installments: unknown[];
  budgets: unknown[];
  exportedAt: string;
  version: string;
}

export interface IJsonBackupService {
  exportBackup(data: BackupData): Promise<string>;
  importBackup(filePath: string): Promise<BackupData>;
}
