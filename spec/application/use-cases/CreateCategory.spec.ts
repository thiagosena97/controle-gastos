import { CreateCategoryUseCase } from '../../../src/application/use-cases/category/CreateCategoryUseCase';
import { MockCategoryRepository } from '../__mocks__/MockCategoryRepository';

describe('CreateCategoryUseCase', () => {
  let useCase: CreateCategoryUseCase;
  let repo: MockCategoryRepository;

  beforeEach(() => {
    repo = new MockCategoryRepository();
    useCase = new CreateCategoryUseCase(repo);
  });

  it('should create a category successfully', async () => {
    const result = await useCase.execute({
      userId: 'user-1',
      nome: 'Alimentação',
      cor: '#FF0000',
      essencial: true,
    });

    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value.nome).toBe('Alimentação');
      expect(result.value.cor).toBe('#FF0000');
      expect(result.value.essencial).toBe(true);
    }
  });

  it('should fail with invalid color', async () => {
    const result = await useCase.execute({
      userId: 'user-1',
      nome: 'Test',
      cor: 'not-a-color',
      essencial: false,
    });

    expect(result.ok).toBe(false);
  });
});
