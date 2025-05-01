import { useCallback, useEffect, useState } from "react";

export function useAsync<T>(
  asyncFn: () => Promise<T>,
  deps: any[] = []
): { value: T | null; loading: boolean; error: Error | null } {
  const [value, setValue] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);

  const run = useCallback(() => {
    setLoading(true);
    setError(null);
    asyncFn()
      .then(setValue)
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, deps); // dependency array passed by user

  useEffect(() => {
    run();
  }, [run]);

  return { value, loading, error };
}
