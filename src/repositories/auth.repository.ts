import { AuthModel, IAuthDocument } from '../models/auth.model';
import { BaseRepository } from './base.repository';

export class AuthRepository extends BaseRepository<IAuthDocument> {
  constructor() {
    super(AuthModel);
  }

  async findByEmail(email: string): Promise<IAuthDocument | null> {
    return AuthModel.findOne({ email: email.toLowerCase() }).lean() as Promise<IAuthDocument | null>;
  }

  async findByToken(token: string): Promise<IAuthDocument | null> {
    return AuthModel.findOne({ token }).lean() as Promise<IAuthDocument | null>;
  }

  async markVerified(id: string): Promise<void> {
    await AuthModel.findByIdAndUpdate(id, { isAccountVerified: true, otp: '' });
  }
}

export const authRepository = new AuthRepository();
