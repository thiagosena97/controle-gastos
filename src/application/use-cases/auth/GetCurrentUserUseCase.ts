import { Result, success, failure } from '../../../shared/types/Result';
import { DomainError } from '../../../domain/errors/DomainError';
import { IGetCurrentUserUseCase } from '../../ports/in/IGetCurrentUserUseCase';
import { IAuthService } from '../../ports/out/IAuthService';
import { UserDTO } from '../../dto';
import { UserMapper } from '../../mappers/UserMapper';

class GetCurrentUserError extends DomainError {
  constructor(reason: string) { super(`Erro ao obter usuário: ${reason}`); }
}

export class GetCurrentUserUseCase implements IGetCurrentUserUseCase {
  constructor(private readonly authService: IAuthService) {}

  async execute(): Promise<Result<UserDTO | null, DomainError>> {
    try {
      const user = await this.authService.getCurrentUser();
      return success(user ? UserMapper.toDTO(user) : null);
    } catch (error) {
      return failure(new GetCurrentUserError(error instanceof Error ? error.message : 'Erro desconhecido'));
    }
  }
}
