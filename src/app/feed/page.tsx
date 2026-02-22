import { UserButton } from "@clerk/nextjs";

export default function FeedPage() {
  return (
    <main className="min-h-screen p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">CampusConnect</h1>
        <UserButton afterSignOutUrl="/" />
      </div>
      <p>Welcome to your feed!</p>
    </main>
  );
}