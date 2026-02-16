import { registerAuthStrategy } from '../utils';
import { passkeyStrategy, passwordStrategy, ssoStrategy } from '../constants';
import { initRbacFromSession } from '../stores';

export function bootstrapAuthStrategies() {
  registerAuthStrategy(passwordStrategy);
  registerAuthStrategy(ssoStrategy);
  registerAuthStrategy(passkeyStrategy);

  // Re-hydrate RBAC permissions from persisted session
  initRbacFromSession();
}
