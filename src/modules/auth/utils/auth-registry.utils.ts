import type { AuthPayloadMap, AuthResult, AuthStrategy, AuthStrategyDefinition } from '../types';

const strategyStore = new Map<AuthStrategy, AuthStrategyDefinition>();

export function registerAuthStrategy<T extends AuthStrategy>(strategy: AuthStrategyDefinition<T>) {
  strategyStore.set(strategy.id, strategy as unknown as AuthStrategyDefinition);
}

export function getAuthStrategy<T extends AuthStrategy>(id: T) {
  const strategy = strategyStore.get(id);
  if (!strategy) {
    throw new Error(`Auth strategy not registered: ${id}`);
  }
  return strategy as AuthStrategyDefinition;
}

export function listAuthStrategies() {
  return Array.from(strategyStore.values());
}

export async function authenticateWith<T extends AuthStrategy>(
  id: T,
  payload: AuthPayloadMap[T]
): Promise<AuthResult> {
  const strategy = getAuthStrategy(id);
  return strategy.authenticate(payload);
}
