import { Result } from '../../../shared/types/Result';
import { DomainError } from '../../../domain/errors/DomainError';
import { RegisterDTO, UserDTO } from '../../dto';

export interface IRegisterUseCase {
  execute(dto: RegisterDTO): Promise<Result<UserDTO, DomainError>>;
}
