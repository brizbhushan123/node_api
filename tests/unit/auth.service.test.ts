import '../setup';

jest.mock('../../src/repositories/auth.repository');
jest.mock('../../src/repositories/profile.repository');
jest.mock('../../src/repositories/subscription.repository');
jest.mock('../../src/services/email.service');

import * as authService from '../../src/services/auth.service';
import { authRepository } from '../../src/repositories/auth.repository';
import { AppError } from '../../src/utils/app-error';

const mockAuthRepo = authRepository as jest.Mocked<typeof authRepository>;

describe('AuthService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('signIn', () => {
    it('should throw unauthorized when email not found', async () => {
      mockAuthRepo.findByEmail.mockResolvedValue(null);
      await expect(authService.signIn({ email: 'notfound@test.com', password: 'pass123' })).rejects.toThrow(AppError);
    });

    it('should throw unauthorized when password is incorrect', async () => {
      mockAuthRepo.findByEmail.mockResolvedValue({
        _id: 'id1',
        email: 'test@test.com',
        password: 'wronghash',
        role: 'employee',
        isAccountVerified: true,
        status: 1,
      } as never);
      await expect(authService.signIn({ email: 'test@test.com', password: 'wrong' })).rejects.toThrow(AppError);
    });
  });

  describe('verifyEmail', () => {
    it('should throw when token is not found', async () => {
      mockAuthRepo.findByToken.mockResolvedValue(null);
      await expect(authService.verifyEmail('invalid-token')).rejects.toThrow(AppError);
    });

    it('should verify email when token is valid', async () => {
      mockAuthRepo.findByToken.mockResolvedValue({ _id: 'userId', token: 'valid-token' } as never);
      mockAuthRepo.markVerified.mockResolvedValue(undefined);
      await expect(authService.verifyEmail('valid-token')).resolves.not.toThrow();
      expect(mockAuthRepo.markVerified).toHaveBeenCalledWith('userId');
    });
  });

  describe('changePassword', () => {
    it('should throw when user not found', async () => {
      mockAuthRepo.findById.mockResolvedValue(null);
      await expect(authService.changePassword('userId', 'old', 'new')).rejects.toThrow(AppError);
    });
  });
});
