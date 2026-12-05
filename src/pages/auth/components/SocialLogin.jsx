
import googleLogo from "../../../assets/images/auth/google.svg";
import appleLogo from "../../../assets/images/auth/apple.svg";

const providers = [
    {
        id: "google",
        label: "حساب Google",
        logo: googleLogo,
    },
    {
        id: "apple",
        label: "Apple ID",
        logo: appleLogo,
    },
];

export default function SocialLogin() {
    return (
        <div className="space-y-2">
            <div className="flex items-center gap-3">
                <span className="h-px flex-1 bg-primary/15 dark:bg-white/15" />

                <span className="shrink-0 text-xs text-primary/60 dark:text-white/60">
                    الدخول السريع (قريباً)
                </span>

                <span className="h-px flex-1 bg-primary/15 dark:bg-white/15" />
            </div>

            <div className="grid grid-cols-2 gap-3">
                {providers.map((provider) => (
                    <button
                        key={provider.id}
                        type="button"
                        disabled
                        className="flex min-h-10 items-center justify-center gap-2 rounded-xl border border-primary/10 bg-[#E2E5EF] px-3 py-2 text-sm text-primary disabled:cursor-not-allowed dark:border-white/10 dark:bg-[#15192D] dark:text-white"
                    >
                        <img
                            src={provider.logo}
                            alt=""
                            className={`size-4 object-contain ${provider.id === "apple" ? "dark:invert" : ""
                                }`}
                        />

                        {provider.label}
                    </button>
                ))}
            </div>
        </div>
    );
}
