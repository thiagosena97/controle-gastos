import { Result, success, failure } from '../../../shared/types/Result';
import { DomainError } from '../../../domain/errors/DomainError';
import { IRegisterUseCase } from '../../ports/in/IRegisterUseCase';
import { IAuthService } from '../../ports/out/IAuthService';
import { RegisterDTO, UserDTO } from '../../dto';
import { UserMapper } from '../../mappers/UserMapper';

class RegisterError extends DomainError {
  constructor(reason: string) { super(`Erro no cadastro: ${reason}`); }
}

export class RegisterUseCase implements IRegisterUseCase {
  constructor(private readonly authService: IAuthService) {}

  async execute(dto: RegisterDTO): Promise<Result<UserDTO, DomainError>> {
    try {
      if (dto.password.length < 6) return failure(new RegisterError('A senha deve ter pelo menos 6 caracteres'));
      const user = await this.authService.register({ email: dto.email, password: dto.password });
      return success(UserMapper.toDTO(user));
    } catch (error) {
      return failure(new RegisterError(error instanceof Error ? error.message : 'Erro desconhecido'));
    }
  }
}
