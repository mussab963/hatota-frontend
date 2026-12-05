
import AuthTabs from "./AuthTabs";

export default function AuthCard({ mode, children }) {
    return (
        <section className="space-y-3 rounded-3xl border border-primary/15 bg-white p-4 shadow-2xl transition-colors duration-300 dark:border-white/15 dark:bg-[#22263D] lg:space-y-2 lg:p-3">

            <AuthTabs mode={mode} />

            <div className="
        space-y-3
        lg:space-y-2
        [&_form]:space-y-2.5
        lg:[&_form]:space-y-2
        [&_form>div]:space-y-1
        [&_input:not([type=radio]):not([type=checkbox])]:h-10
        lg:[&_input:not([type=radio]):not([type=checkbox])]:h-9
        [&_input:not([type=radio]):not([type=checkbox])]:min-h-0
        [&_input:not([type=radio]):not([type=checkbox])]:py-1.5
        [&_input:not([type=radio]):not([type=checkbox])]:bg-[#E2E5EF]
        dark:[&_input:not([type=radio]):not([type=checkbox])]:bg-[#15192D]
      ">
                {children}
            </div>

        </section>
    );
}
