import { Result } from '../../../shared/types/Result';
import { DomainError } from '../../../domain/errors/DomainError';
import { ForecastDTO } from '../../dto';

export interface IGetForecastUseCase {
  execute(userId: string): Promise<Result<ForecastDTO, DomainError>>;
}
