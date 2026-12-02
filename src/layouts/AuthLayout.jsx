import MagicRibbon from "../pages/auth/components/MagicRibbon";
import { Outlet } from "react-router";
import authBackground from "../assets/images/auth/auth-background.webp";
import MagicStars from "../components/atoms/MagicStars";
import DrowsyEyes from "../pages/auth/components/DrowsyEyes";

const authStars = [
    { top: "36%", left: "54%", size: 22, delay: 0 },
    { top: "32%", left: "67%", size: 26, delay: 1.2 },
    { top: "36%", left: "74%", size: 24, delay: 2.4 },
    { top: "28%", left: "57%", size: 12, delay: 0.8 },
    { top: "29%", left: "79%", size: 16, delay: 1.8 },
    { top: "25%", left: "87%", size: 14, delay: 3 },
    { top: "31%", left: "62%", size: 10, delay: 2 },
    { top: "37%", left: "69%", size: 12, delay: 0.5 },
];

export default function AuthLayout() {
    return (
        <main className="relative isolate h-dvh w-full overflow-hidden bg-[#19234B] font-body">

            {/* Fixed background */}
            <div
                aria-hidden="true"
                className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-cover bg-right bg-no-repeat lg:bg-center"
                style={{
                    backgroundImage: `url(${authBackground})`,
                }}
            >
                <div className="absolute inset-0 bg-[#19234B]/70 lg:bg-transparent" />

                {/* Magical background animations */}
                <div className="absolute left-1/2 top-1/2 hidden aspect-[45/32] w-[max(100vw,140.625dvh)] -translate-x-1/2 -translate-y-1/2 lg:block">

                    <MagicRibbon />

                    <MagicStars
                        stars={authStars}
                        className="[&_.magic-star]:-translate-x-1/2 [&_.magic-star]:-translate-y-1/2 [&_.magic-star]:leading-none"
                    />

                    {/* Magical background animations */}
                    <div className="absolute left-1/2 top-1/2 hidden aspect-[45/32] w-[max(100vw,140.625dvh)] -translate-x-1/2 -translate-y-1/2 lg:block">

                        <MagicRibbon />

                        <DrowsyEyes />

                        <MagicStars
                            stars={authStars}
                            className="[&_.magic-star]:-translate-x-1/2 [&_.magic-star]:-translate-y-1/2 [&_.magic-star]:leading-none"
                        />

                    </div>

                </div>

            </div>

            {/* Authentication content */}
            <div
                dir="ltr"
                className="relative z-10 grid h-full min-h-0 w-full lg:grid-cols-[48%_1fr]"
            >
                <div
                    dir="rtl"
                    className="flex min-h-0 flex-col items-center overflow-y-auto overscroll-contain px-4 py-4 sm:px-6 lg:py-2"
                >
                    <div className="my-auto w-full max-w-md shrink-0">
                        <Outlet />
                    </div>
                </div>
            </div>

        </main>
    );
}
