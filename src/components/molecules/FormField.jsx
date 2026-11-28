import { useId } from 'react'
import Input from '../atoms/Input'

export default function FormField({
    id,
    label,
    required = false,
    error,
    ...inputProps
}) {
    const generatedId = useId()
    const inputId = id || generatedId

    return (
        <div className="flex flex-col gap-2">
            <label
                htmlFor={inputId}
                className="font-body text-sm font-medium text-primary dark:text-white"
            >
                {label}

                {required && (
                    <span className="ms-1 text-red-500">*</span>
                )}
            </label>

            <Input
                {...inputProps}
                id={inputId}
                required={required}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? `${inputId}-error` : undefined}
            />

            {error && (
                <p
                    id={`${inputId}-error`}
                    className="font-body text-xs text-red-500 dark:text-red-400"
                >
                    {error}
                </p>
            )}
        </div>
    )
}