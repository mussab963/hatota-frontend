export default function UsersHeaderSection() {
  return (
    <section
      aria-labelledby="users-page-title"
      className="flex flex-col gap-2"
    >
      <h1
        id="users-page-title"
        className="font-display text-xl text-primary dark:text-white sm:text-2xl"
      >
        المستخدمون والمدارس
      </h1>

      <p className="text-sm leading-relaxed text-primary/60 dark:text-white/60">
        إدارة حسابات أولياء الأمور، المدارس والروضات،
        والباقات النشطة.
      </p>
    </section>
  )
}