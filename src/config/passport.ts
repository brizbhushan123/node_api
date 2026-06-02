import passport from 'passport';
import { Strategy as JwtStrategy, ExtractJwt, StrategyOptions } from 'passport-jwt';
import { env } from './env';
import { AuthModel } from '../models/auth.model';
import { logger } from './logger';

const jwtOptions: StrategyOptions = {
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey: env.ACCESS_TOKEN_SECRET,
};

passport.use(
  'access-token',
  new JwtStrategy(jwtOptions, async (payload, done) => {
    try {
      const auth = await AuthModel.findById(payload.authId).select('-password').lean();
      if (!auth) return done(null, false);
      return done(null, payload);
    } catch (err) {
      logger.error('Passport JWT strategy error', { err });
      return done(err, false);
    }
  }),
);

export { passport };
