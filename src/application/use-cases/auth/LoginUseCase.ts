import { Result, success, failure } from '../../../shared/types/Result';
import { DomainError } from '../../../domain/errors/DomainError';
import { ILoginUseCase } from '../../ports/in/ILoginUseCase';
import { IAuthService } from '../../ports/out/IAuthService';
import { LoginDTO, UserDTO } from '../../dto';
import { UserMapper } from '../../mappers/UserMapper';

class LoginError extends DomainError {
  constructor(reason: string) { super(`Erro no login: ${reason}`); }
}

export class LoginUseCase implements ILoginUseCase {
  constructor(private readonly authService: IAuthService) {}

  async execute(dto: LoginDTO): Promise<Result<UserDTO, DomainError>> {
    try {
      const user = await this.authService.login({ email: dto.email, password: dto.password });
      return success(UserMapper.toDTO(user));
    } catch (error) {
      return failure(new LoginError(error instanceof Error ? error.message : 'Credenciais inválidas'));
    }
  }
}
