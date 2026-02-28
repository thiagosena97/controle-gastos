import { Result } from '../../../shared/types/Result';
import { DomainError } from '../../../domain/errors/DomainError';
import { UserDTO } from '../../dto';

export interface IGetCurrentUserUseCase {
  execute(): Promise<Result<UserDTO | null, DomainError>>;
}
