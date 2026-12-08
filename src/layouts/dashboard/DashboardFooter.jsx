export default function DashboardFooter() {
    return (
        <footer className="border-t border-primary/10 bg-white px-6 py-4 text-xs text-primary/60 dark:border-white/10 dark:bg-[#191C30] dark:text-white/60">
            <p>
                جميع الحقوق محفوظة لمنصة حدوتة © {new Date().getFullYear()}
            </p>
        </footer>
    )
}