import { UsersRound, School } from "lucide-react";

const accountTypes = [
    {
        id: "PARENT",
        label: "ولي أمر / عائلة",
        icon: UsersRound,
    },
    {
        id: "SCHOOL_ADMIN",
        label: "مدرسة / روضة",
        icon: School,
    },
];

export default function AccountTypeSelector({ value, onChange }) {
    return (
        <fieldset className="space-y-2">
            <legend className="text-xs text-primary/70 dark:text-white/70">
                نوع الحساب والخدمة
            </legend>

            <div className="grid grid-cols-2 gap-3">
                {accountTypes.map(({ id, label, icon: Icon }) => (
                    <label key={id} className="cursor-pointer">
                        <input
                            type="radio"
                            name="accountType"
                            value={id}
                            checked={value === id}
                            onChange={() => onChange(id)}
                            className="peer sr-only"
                        />

                        <span className="flex min-h-11 items-center justify-center gap-2 rounded-xl border border-primary/15 px-2 py-3 text-xs text-primary transition-colors peer-checked:border-primary peer-checked:bg-primary peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-orange dark:border-white/15 dark:text-white dark:peer-checked:border-secondary dark:peer-checked:bg-secondary dark:peer-checked:text-primary">
                            <Icon size={17} aria-hidden="true" />
                            {label}
                        </span>
                    </label>
                ))}
            </div>
        </fieldset>
    );
}
