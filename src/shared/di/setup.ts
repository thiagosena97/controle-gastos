import { container } from './Container';
import { TOKENS } from './tokens';
import { getSupabaseClient } from '../../infrastructure/supabase/client';

// Repositories
import { SupabaseTransactionRepository } from '../../infrastructure/supabase/repositories/SupabaseTransactionRepository';
import { SupabaseCategoryRepository } from '../../infrastructure/supabase/repositories/SupabaseCategoryRepository';
import { SupabaseInstallmentRepository } from '../../infrastructure/supabase/repositories/SupabaseInstallmentRepository';
import { SupabaseBudgetRepository } from '../../infrastructure/supabase/repositories/SupabaseBudgetRepository';
import { SupabaseAuthService } from '../../infrastructure/supabase/services/SupabaseAuthService';
import { AsyncStorageService } from '../../infrastructure/storage/AsyncStorageService';
import { CsvExporter } from '../../infrastructure/export/CsvExporter';
import { JsonBackupService } from '../../infrastructure/export/JsonBackupService';

// Use Cases
import { CreateTransactionUseCase } from '../../application/use-cases/transaction/CreateTransactionUseCase';
import { UpdateTransactionUseCase } from '../../application/use-cases/transaction/UpdateTransactionUseCase';
import { DeleteTransactionUseCase } from '../../application/use-cases/transaction/DeleteTransactionUseCase';
import { ListTransactionsUseCase } from '../../application/use-cases/transaction/ListTransactionsUseCase';
import { SearchTransactionsUseCase } from '../../application/use-cases/transaction/SearchTransactionsUseCase';
import { CreateCategoryUseCase } from '../../application/use-cases/category/CreateCategoryUseCase';
import { UpdateCategoryUseCase } from '../../application/use-cases/category/UpdateCategoryUseCase';
import { DeleteCategoryUseCase } from '../../application/use-cases/category/DeleteCategoryUseCase';
import { ListCategoriesUseCase } from '../../application/use-cases/category/ListCategoriesUseCase';
import { CreateInstallmentUseCase } from '../../application/use-cases/installment/CreateInstallmentUseCase';
import { DeleteInstallmentUseCase } from '../../application/use-cases/installment/DeleteInstallmentUseCase';
import { ListInstallmentsUseCase } from '../../application/use-cases/installment/ListInstallmentsUseCase';
import { SimulateInstallmentUseCase } from '../../application/use-cases/installment/SimulateInstallmentUseCase';
import { GetAmortizationTableUseCase } from '../../application/use-cases/installment/GetAmortizationTableUseCase';
import { CreateBudgetUseCase } from '../../application/use-cases/budget/CreateBudgetUseCase';
import { UpdateBudgetUseCase } from '../../application/use-cases/budget/UpdateBudgetUseCase';
import { ListBudgetsUseCase } from '../../application/use-cases/budget/ListBudgetsUseCase';
import { CheckBudgetAlertsUseCase } from '../../application/use-cases/budget/CheckBudgetAlertsUseCase';
import { GetDashboardUseCase } from '../../application/use-cases/dashboard/GetDashboardUseCase';
import { GetForecastUseCase } from '../../application/use-cases/forecast/GetForecastUseCase';
import { ExportDataUseCase } from '../../application/use-cases/export/ExportDataUseCase';
import { LoginUseCase } from '../../application/use-cases/auth/LoginUseCase';
import { LogoutUseCase } from '../../application/use-cases/auth/LogoutUseCase';
import { RegisterUseCase } from '../../application/use-cases/auth/RegisterUseCase';
import { GetCurrentUserUseCase } from '../../application/use-cases/auth/GetCurrentUserUseCase';

export function setupDependencies(): void {
  const client = getSupabaseClient();

  // Register repositories (driven ports)
  const transactionRepo = new SupabaseTransactionRepository(client);
  const categoryRepo = new SupabaseCategoryRepository(client);
  const installmentRepo = new SupabaseInstallmentRepository(client);
  const budgetRepo = new SupabaseBudgetRepository(client);
  const authService = new SupabaseAuthService(client);
  const cacheService = new AsyncStorageService();
  const csvExporter = new CsvExporter();
  const jsonBackupService = new JsonBackupService();

  container.registerSingleton(TOKENS.TransactionRepository, transactionRepo);
  container.registerSingleton(TOKENS.CategoryRepository, categoryRepo);
  container.registerSingleton(TOKENS.InstallmentRepository, installmentRepo);
  container.registerSingleton(TOKENS.BudgetRepository, budgetRepo);
  container.registerSingleton(TOKENS.AuthService, authService);
  container.registerSingleton(TOKENS.OfflineCacheService, cacheService);
  container.registerSingleton(TOKENS.CsvExporter, csvExporter);
  container.registerSingleton(TOKENS.JsonBackupService, jsonBackupService);

  // Register use cases (driving ports)
  container.registerSingleton(TOKENS.CreateTransactionUseCase, new CreateTransactionUseCase(transactionRepo));
  container.registerSingleton(TOKENS.UpdateTransactionUseCase, new UpdateTransactionUseCase(transactionRepo));
  container.registerSingleton(TOKENS.DeleteTransactionUseCase, new DeleteTransactionUseCase(transactionRepo));
  container.registerSingleton(TOKENS.ListTransactionsUseCase, new ListTransactionsUseCase(transactionRepo));
  container.registerSingleton(TOKENS.SearchTransactionsUseCase, new SearchTransactionsUseCase(transactionRepo));
  container.registerSingleton(TOKENS.CreateCategoryUseCase, new CreateCategoryUseCase(categoryRepo));
  container.registerSingleton(TOKENS.UpdateCategoryUseCase, new UpdateCategoryUseCase(categoryRepo));
  container.registerSingleton(TOKENS.DeleteCategoryUseCase, new DeleteCategoryUseCase(categoryRepo));
  container.registerSingleton(TOKENS.ListCategoriesUseCase, new ListCategoriesUseCase(categoryRepo));
  container.registerSingleton(TOKENS.CreateInstallmentUseCase, new CreateInstallmentUseCase(installmentRepo));
  container.registerSingleton(TOKENS.DeleteInstallmentUseCase, new DeleteInstallmentUseCase(installmentRepo));
  container.registerSingleton(TOKENS.ListInstallmentsUseCase, new ListInstallmentsUseCase(installmentRepo));
  container.registerSingleton(TOKENS.SimulateInstallmentUseCase, new SimulateInstallmentUseCase());
  container.registerSingleton(TOKENS.GetAmortizationTableUseCase, new GetAmortizationTableUseCase(installmentRepo));
  container.registerSingleton(TOKENS.CreateBudgetUseCase, new CreateBudgetUseCase(budgetRepo));
  container.registerSingleton(TOKENS.UpdateBudgetUseCase, new UpdateBudgetUseCase(budgetRepo));
  container.registerSingleton(TOKENS.ListBudgetsUseCase, new ListBudgetsUseCase(budgetRepo));
  container.registerSingleton(TOKENS.CheckBudgetAlertsUseCase, new CheckBudgetAlertsUseCase(budgetRepo, transactionRepo));
  container.registerSingleton(TOKENS.GetDashboardUseCase, new GetDashboardUseCase(transactionRepo, categoryRepo));
  container.registerSingleton(TOKENS.GetForecastUseCase, new GetForecastUseCase(transactionRepo));
  container.registerSingleton(TOKENS.ExportDataUseCase, new ExportDataUseCase(transactionRepo, categoryRepo, installmentRepo, budgetRepo, csvExporter, jsonBackupService));
  container.registerSingleton(TOKENS.LoginUseCase, new LoginUseCase(authService));
  container.registerSingleton(TOKENS.LogoutUseCase, new LogoutUseCase(authService));
  container.registerSingleton(TOKENS.RegisterUseCase, new RegisterUseCase(authService));
  container.registerSingleton(TOKENS.GetCurrentUserUseCase, new GetCurrentUserUseCase(authService));
}
