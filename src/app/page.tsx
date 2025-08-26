"use client"
import Image from "next/image";
import { signIn, signOut, useSession } from "next-auth/react";

export default function Home() {
  const { data: session, status } = useSession();
  const accessToken = session?.accessToken;
  const idToken = session?.idToken;

  console.log({ accessToken, idToken });

  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={180}
          height={38}
          priority
        />
        {/* SNS Login Section */}
        <div className="w-full flex flex-col items-center gap-4 py-6">
          <h2 className="text-lg font-bold mb-2">Login with Social Media</h2>
          {status === "loading" ? (
            <div>Checking login...</div>
          ) : session ? (
            <div className="flex flex-col items-center gap-2">
              <Image
                src={session.user?.image || "/file.svg"}
                alt="Avatar"
                width={48}
                height={48}
                className="rounded-full border"
              />
              <div className="font-semibold">Hi, {session.user?.name || session.user?.email}</div>
              <button
                className="mt-2 px-4 py-2 rounded bg-red-500 text-white hover:bg-red-600"
                onClick={() => signOut()}
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-2 w-full">
              <button
                className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 w-full"
                onClick={() => signIn("google")}
              >
                Login with Google
              </button>
              <button
                className="px-4 py-2 rounded bg-gray-800 text-white hover:bg-gray-900 w-full"
                onClick={() => signIn("github")}
              >
                Login with GitHub
              </button>
              <button
                className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 w-full"
                onClick={() => signIn("facebook")}
              >
                Login with Facebook
              </button>
              <button
                className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 w-full"
                onClick={() => signIn("twitter")}
              >
                Login with Twitter
              </button>
              <button
                className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 w-full"
                onClick={() => signIn("instagram")}
              >
                Login with Instagram
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
