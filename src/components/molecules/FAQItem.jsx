import { useId } from 'react'
import { ChevronDown } from 'lucide-react'

export default function FAQItem({ question, answer, isOpen, onToggle }) {
    const answerId = useId()

    return (
        <article
            className={`overflow-hidden rounded-xl border bg-white font-body transition-colors duration-300 dark:bg-primary/20 ${isOpen
                ? 'border-primary dark:border-secondary'
                : 'border-primary/15 dark:border-white/10'
                }`}
        >
            <button
                type="button"
                onClick={onToggle}
                aria-expanded={isOpen}
                aria-controls={answerId}
                className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-right text-primary dark:text-white"
            >
                <span className="text-base font-medium">
                    {question}
                </span>

                <span
                    className={`flex size-7 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${isOpen
                        ? 'rotate-180 bg-primary text-white dark:bg-secondary dark:text-primary'
                        : 'bg-primary/10 text-primary dark:bg-white/10 dark:text-secondary'
                        }`}
                >
                    <ChevronDown size={16} aria-hidden="true" />
                </span>
            </button>

            <div
                id={answerId}
                aria-hidden={!isOpen}
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out motion-reduce:transition-none ${isOpen
                    ? 'grid-rows-[1fr] opacity-100'
                    : 'grid-rows-[0fr] opacity-0'
                    }`}
            >
                <div className="min-h-0 overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-loose text-primary/80 dark:text-white/80">
                        {answer}
                    </p>
                </div>
            </div>
        </article>
    )
}