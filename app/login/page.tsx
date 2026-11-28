import { signIn } from "@/auth";

export default function LoginPage() {
    return (
        <main className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-6 py-12">
            <h1 className="mb-2 text-3xl font-bold">
                Administrator Login
            </h1>

            <p className="mb-8 text-gray-600">
                Sign in to manage sacrament meetings.
            </p>

            <form
                action={async (formData) => {
                    "use server";

                    await signIn("credentials", {
                        email: formData.get("email"),
                        password: formData.get("password"),
                        redirectTo: "/meetings/new",
                    });
                }}
                className="space-y-5"
            >
                <div>
                    <label htmlFor="email" className="mb-2 block font-medium">
                        Email
                    </label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        className="w-full rounded-md border border-gray-300 px-4 py-2"
                    />
                </div>

                <div>
                    <label htmlFor="password" className="mb-2 block font-medium">
                        Password
                    </label>
                    <input
                        id="password"
                        name="password"
                        type="password"
                        required
                        autoComplete="current-password"
                        className="w-full rounded-md border border-gray-300 px-4 py-2"
                    />
                </div>

                <button
                    type="submit"
                    className="w-full rounded-md bg-blue-900 px-4 py-3 font-semibold text-white hover:bg-blue-800"
                >
                    Sign In
                </button>
            </form>
        </main>
    );
}