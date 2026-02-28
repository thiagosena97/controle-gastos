import { User } from '../../domain/entities/User';
import { UserDTO } from '../dto';

export class UserMapper {
  static toDTO(entity: User): UserDTO {
    return {
      id: entity.id,
      email: entity.email.value,
      createdAt: entity.createdAt.toISOString(),
    };
  }
}
