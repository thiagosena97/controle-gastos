import { Result } from '../../../shared/types/Result';
import { DomainError } from '../../../domain/errors/DomainError';
import { LoginDTO, UserDTO } from '../../dto';

export interface ILoginUseCase {
  execute(dto: LoginDTO): Promise<Result<UserDTO, DomainError>>;
}
