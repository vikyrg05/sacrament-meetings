import { auth, signOut } from "@/auth";
import { redirect } from "next/navigation";

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const session = await auth();

    if (!session?.user) {
        redirect("/login");
    }

    return (
        <div className="mx-auto w-full max-w-6xl flex-1 px-6 py-8">
            <div className="mb-6 flex justify-end">
                <form
                    action={async () => {
                        "use server";
                        await signOut({ redirectTo: "/login" });
                    }}
                >
                    <button
                        type="submit"
                        className="rounded-md bg-gray-800 px-4 py-2 text-white hover:bg-gray-700"
                    >
                        Sign Out
                    </button>
                </form>
            </div>

            {children}
        </div>
    );
}