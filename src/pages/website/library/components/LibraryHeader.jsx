import { Link } from "react-router";

export default function LibraryHeader({ user }) {
    return (
        <div className="flex flex-col gap-4 font-body sm:flex-row sm:items-center sm:justify-between">
            {/* Welcome message */}
            <div className="space-y-2">
                <h1 className="font-display text-xl text-primary sm:text-2xl dark:text-secondary">
                    أهلاً بك، {user.name}
                </h1>

                <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                    استكشفي حكايات أبطالك المخصصة، وأطلقي خيالهم
                    قبل النوم في أي لحظة.
                </p>
            </div>

            {/* Create story button */}
            <Link
                to="/create-story"
                className="inline-flex shrink-0 items-center justify-center self-start rounded-xl bg-secondary px-5 py-3 font-display text-sm text-primary transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold hover:shadow-md sm:self-center"
            >
                اصنع قصة جديدة
            </Link>
        </div>
    );
}
