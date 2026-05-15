import type { User } from "../../domain/entities/user";

interface UserDetailsCardProps {
  user: User;
}

export function UserDetailsCard({ user }: UserDetailsCardProps) {
  return (
    <div className="rounded-lg border bg-white p-6 shadow-sm">
      <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
      <dl className="mt-4 space-y-2 text-sm text-gray-600">
        <div>
          <dt className="inline font-medium">Email: </dt>
          <dd className="inline">{user.email}</dd>
        </div>
        <div>
          <dt className="inline font-medium">Phone: </dt>
          <dd className="inline">{user.phone}</dd>
        </div>
        <div>
          <dt className="inline font-medium">Website: </dt>
          <dd className="inline">{user.website}</dd>
        </div>
      </dl>
    </div>
  );
}
