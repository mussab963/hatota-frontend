import { useState } from "react";
import { ArrowLeft } from "lucide-react";

import Button from "../../../components/atoms/Button";
import FormField from "../../../components/molecules/FormField";
import PasswordField from "./PasswordField";

export default function LoginForm() {
    const [message, setMessage] = useState("");

    function handleSubmit(event) {
        event.preventDefault();

        setMessage(
            "واجهة تجريبية، تسجيل الدخول الفعلي غير متاح حالياً."
        );
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <FormField
                label="البريد الإلكتروني"
                name="email"
                type="email"
                dir="ltr"
                placeholder="sara@example.com"
                autoComplete="email"
                required
            />

            <PasswordField
                name="password"
                autoComplete="current-password"
                maxLength={72}
                required
                action={
                    <button
                        type="button"
                        disabled
                        className="text-xs text-primary/60 disabled:cursor-not-allowed dark:text-white/60"
                    >
                        نسيت كلمة المرور؟
                    </button>
                }
            />

            <label className="flex items-center gap-2 text-xs text-primary/70 dark:text-white/70">
                <input
                    type="checkbox"
                    name="rememberMe"
                    disabled
                    className="size-4 accent-primary disabled:cursor-not-allowed dark:accent-secondary"
                />

                تذكر بياناتي في هذا المتصفح
            </label>

            <Button
                type="submit"
                variant="secondary"
                className="w-full rounded-full shadow-md"
            >
                تسجيل الدخول ومتابعة الحكايات
                <ArrowLeft size={18} aria-hidden="true" />
            </Button>

            {message && (
                <p
                    role="status"
                    className="rounded-xl bg-primary/5 p-3 text-center text-xs leading-relaxed text-primary dark:bg-white/5 dark:text-white"
                >
                    {message}
                </p>
            )}
        </form>
    );
}
