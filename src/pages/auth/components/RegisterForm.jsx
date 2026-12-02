
import { useState } from "react";
import { ArrowLeft } from "lucide-react";

import Button from "../../../components/atoms/Button";
import FormField from "../../../components/molecules/FormField";
import PasswordField from "./PasswordField";

export default function RegisterForm({ accountType }) {
    const [feedback, setFeedback] = useState(null);

    function handleSubmit(event) {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);

        const name = String(formData.get("name") ?? "").trim();
        const password = formData.get("password");
        const confirmPassword = formData.get("confirmPassword");

        if (name.length < 2) {
            setFeedback({
                type: "error",
                message: "يرجى إدخال اسم صحيح.",
            });
            return;
        }

        if (password !== confirmPassword) {
            setFeedback({
                type: "error",
                message: "كلمتا المرور غير متطابقتين.",
            });
            return;
        }

        if (!["PARENT", "SCHOOL_ADMIN"].includes(accountType)) {
            setFeedback({
                type: "error",
                message: "يرجى اختيار نوع الحساب.",
            });
            return;
        }

        setFeedback({
            type: "info",
            message: "البيانات صالحة مبدئياً. إنشاء الحساب الفعلي غير متاح حالياً.",
        });
    }

    return (
        <form
            onSubmit={handleSubmit}
            onChange={() => setFeedback(null)}
            className="space-y-4"
        >
            <FormField
                label="الاسم الكامل"
                name="name"
                type="text"
                placeholder="أدخل اسمك الكامل"
                autoComplete="name"
                minLength={2}
                maxLength={100}
                required
            />

            <FormField
                label="البريد الإلكتروني"
                name="email"
                type="email"
                dir="ltr"
                placeholder="sara@example.com"
                autoComplete="email"
                maxLength={255}
                required
            />

            <PasswordField
                name="password"
                autoComplete="new-password"
                minLength={8}
                maxLength={72}
                required
            />

            <PasswordField
                label="تأكيد كلمة المرور"
                name="confirmPassword"
                autoComplete="new-password"
                minLength={8}
                maxLength={72}
                required
            />

            <Button
                type="submit"
                variant="secondary"
                className="w-full rounded-full shadow-md"
            >
                إنشاء حساب وبدء المغامرة
                <ArrowLeft size={18} aria-hidden="true" />
            </Button>

            {feedback && (
                <p
                    role={feedback.type === "error" ? "alert" : "status"}
                    className={`rounded-xl p-3 text-center text-xs leading-relaxed ${feedback.type === "error"
                            ? "bg-red-500/10 text-red-600 dark:text-red-400"
                            : "bg-primary/5 text-primary dark:bg-white/5 dark:text-white"
                        }`}
                >
                    {feedback.message}
                </p>
            )}
        </form>
    );
}
