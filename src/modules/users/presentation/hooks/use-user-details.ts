"use client";

import { useState, useCallback } from "react";
import type { User } from "../../domain/entities/user";
import type { GetUserDetails } from "../../application/use-cases/get-user-details";

interface UseUserDetailsReturn {
  user: User | null;
  loading: boolean;
  error: string | null;
  fetchUser: (id: number) => Promise<void>;
}

export function useUserDetails(
  getUserDetails: GetUserDetails
): UseUserDetailsReturn {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchUser = useCallback(
    async (id: number) => {
      setLoading(true);
      setError(null);
      const result = await getUserDetails.execute(id);
      if (result.ok) {
        setUser(result.value);
      } else {
        setError(result.error.message);
      }
      setLoading(false);
    },
    [getUserDetails]
  );

  return { user, loading, error, fetchUser };
}
