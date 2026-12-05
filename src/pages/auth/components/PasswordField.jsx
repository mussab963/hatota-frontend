import { useId, useState } from "react";
import { Eye, EyeOff, LockKeyhole } from "lucide-react";

import Input from "../../../components/atoms/Input";

export default function PasswordField({
    label = "كلمة المرور",
    action,
    ...props
}) {
    const id = useId();
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
                <label
                    htmlFor={id}
                    className="text-sm text-primary dark:text-white"
                >
                    {label}
                </label>

                {action}
            </div>

            <div className="relative">
                <LockKeyhole
                    size={17}
                    aria-hidden="true"
                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 dark:text-white dark:text-black"
                />

                <Input
                    {...props}
                    id={id}
                    dir="ltr"
                    type={showPassword ? "text" : "password"}
                    className="px-12"
                    placeholder="••••••••"
                />

                <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                        showPassword
                            ? "إخفاء كلمة المرور"
                            : "إظهار كلمة المرور"
                    }
                    className="absolute left-4 top-1/2 -translate-y-1/2 cursor-pointer text-primary/60 transition-colors hover:text-primary dark:text-white/60 dark:hover:text-secondary"
                >
                    {showPassword ? (
                        <EyeOff
                            size={18}
                            className="stroke-slate-500 dark:text-white dark:stroke-slate-300"
                        />
                    ) : (
                        <Eye
                            size={18}
                            className="stroke-slate-500 dark:stroke-slate-300"
                        />
                    )}                </button>
            </div>
        </div>
    );
}
