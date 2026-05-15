"use client";

import { MockUserDataSource } from "@/modules/users/infrastructure/datasources/mock-user-data-source";
import { UserRepositoryImpl } from "@/modules/users/infrastructure/repositories/user-repository-impl";
import { GetUserDetails } from "@/modules/users/application/use-cases/get-user-details";
import { UserDetailsContainer } from "@/modules/users/presentation/components/user-details-container";
import { Button } from "@/components/atoms/button";

export default function HomePage() {
  // Composition Root: wire up dependencies here
  const dataSource = new MockUserDataSource();
  const repository = new UserRepositoryImpl(dataSource);
  const getUserDetails = new GetUserDetails(repository);

  return (
    <main className="mx-auto max-w-2xl px-4 py-16">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Claudia Boilerplate
        </h1>
        <p className="mt-2 text-gray-600">
          Next.js + Clean Architecture + Atomic Design + TDD
        </p>
      </header>

      <section className="mb-8">
        <h2 className="mb-4 text-xl font-semibold text-gray-800">
          User Details Demo
        </h2>
        <UserDetailsContainer
          userId={1}
          getUserDetails={getUserDetails}
        />
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold text-gray-800">
          Atomic Design Demo
        </h2>
        <div className="flex flex-wrap gap-2">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button disabled>Disabled</Button>
          <Button loading>Saving</Button>
        </div>
      </section>
    </main>
  );
}
