"use client";

import { useEffect } from "react";
import { useUserDetails } from "../hooks/use-user-details";
import { UserDetailsCard } from "./user-details-card";
import type { GetUserDetails } from "../../application/use-cases/get-user-details";

interface UserDetailsContainerProps {
  userId: number;
  getUserDetails: GetUserDetails;
}

export function UserDetailsContainer({
  userId,
  getUserDetails,
}: UserDetailsContainerProps) {
  const { user, loading, error, fetchUser } = useUserDetails(getUserDetails);

  useEffect(() => {
    fetchUser(userId);
  }, [userId, fetchUser]);

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
        {error}
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return <UserDetailsCard user={user} />;
}
