import { logout } from "@/app/actions";

export default function DashboardPage() {
    return (
        <div className="flex flex-col gap-4 p-8">
            <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                Dashboard
            </h1>
            <p className="text-zinc-500 dark:text-zinc-400">
                Welcome to your dashboard. This page is currently under construction.
            </p>

            <form action={logout}>
                <button
                    type="submit"
                    className="w-fit rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950"
                >
                    Log Out
                </button>
            </form>
        </div>
    );
}
