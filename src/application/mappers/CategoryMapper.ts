import { Category } from '../../domain/entities/Category';
import { Color } from '../../domain/value-objects/Color';
import { CategoryDTO, CreateCategoryDTO } from '../dto';

export class CategoryMapper {
  static toDTO(entity: Category): CategoryDTO {
    return {
      id: entity.id,
      userId: entity.userId,
      nome: entity.nome,
      cor: entity.cor.value,
      icone: entity.icone,
      essencial: entity.essencial,
      createdAt: entity.createdAt.toISOString(),
    };
  }

  static toDTOList(entities: Category[]): CategoryDTO[] {
    return entities.map(CategoryMapper.toDTO);
  }

  static toDomain(dto: CreateCategoryDTO, id: string): Category | null {
    const colorResult = Color.create(dto.cor);
    if (!colorResult.ok) return null;

    return new Category({
      id,
      userId: dto.userId,
      nome: dto.nome,
      cor: colorResult.value,
      icone: dto.icone,
      essencial: dto.essencial,
      createdAt: new Date(),
    });
  }
}
