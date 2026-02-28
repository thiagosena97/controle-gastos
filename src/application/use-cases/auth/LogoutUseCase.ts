import { Result, success, failure } from '../../../shared/types/Result';
import { DomainError } from '../../../domain/errors/DomainError';
import { ILogoutUseCase } from '../../ports/in/ILogoutUseCase';
import { IAuthService } from '../../ports/out/IAuthService';

class LogoutError extends DomainError {
  constructor(reason: string) { super(`Erro no logout: ${reason}`); }
}

export class LogoutUseCase implements ILogoutUseCase {
  constructor(private readonly authService: IAuthService) {}

  async execute(): Promise<Result<void, DomainError>> {
    try {
      await this.authService.logout();
      return success(undefined);
    } catch (error) {
      return failure(new LogoutError(error instanceof Error ? error.message : 'Erro desconhecido'));
    }
  }
}
