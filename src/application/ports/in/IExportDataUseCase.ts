import { Result } from '../../../shared/types/Result';
import { DomainError } from '../../../domain/errors/DomainError';
import { ExportRequestDTO, ExportResultDTO } from '../../dto';

export interface IExportDataUseCase {
  execute(dto: ExportRequestDTO): Promise<Result<ExportResultDTO, DomainError>>;
}
