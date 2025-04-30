import { useCallback, useState } from "react";

interface AsyncState<T> {
  loading: boolean;
  error: Error | null;
  value: T | null;
}

export function useAsyncFn<T>(
  fn: () => Promise<T>,
  deps: React.DependencyList = []
): [AsyncState<T>, () => Promise<T | void>] {
  const [state, setState] = useState<AsyncState<T>>({
    loading: false,
    error: null,
    value: null,
  });

  const callback = useCallback(async () => {
    setState({ loading: true, error: null, value: null });
    try {
      const value = await fn();
      setState({ loading: false, error: null, value });
      return value;
    } catch (error: any) {
      setState({ loading: false, error, value: null });
    }
  }, deps);

  return [state, callback];
}
