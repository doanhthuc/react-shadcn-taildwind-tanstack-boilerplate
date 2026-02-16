type KeyBuilder = Record<string, (...args: never[]) => readonly unknown[]>;

export function createQueryKeyFactory<T extends KeyBuilder>(scope: string, keys: T) {
  const factory = {
    all: [scope] as const,
  } as {
    all: readonly [string];
  } & {
    [K in keyof T]: (...args: Parameters<T[K]>) => readonly [string, K, ...ReturnType<T[K]>];
  };

  for (const key of Object.keys(keys) as Array<keyof T>) {
    factory[key] = ((...args: Parameters<T[typeof key]>) => {
      return [scope, key, ...keys[key](...args)] as const;
    }) as (typeof factory)[typeof key];
  }

  return factory;
}
