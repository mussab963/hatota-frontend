import HeroActions from './HeroActions'

export default function HeroContent() {
    return (
        <div className="mx-auto w-full max-w-md space-y-5 text-center text-primary transition-colors duration-300 dark:text-white lg:mx-0 lg:w-1/2 lg:text-right">

            <h1 className="font-display text-3xl leading-relaxed sm:text-4xl lg:text-5xl">
                اجعل طفلك
                <br />
                <span className="text-primary dark:text-orange">
                    بطل
                </span> قصته
                <br />
                الخاصة
            </h1>

            <p className="font-body text-sm leading-relaxed lg:text-base">
                اكتب اسم طفلك، اهتماماته، وصديقه المفضل، ونحن نصنع له قصة
                صوتية احترافية يسمعها كل ليلة قبل النوم، بصوته وغلافه الخاص.
            </p>

            <HeroActions />

            <p className="font-body text-xs text-primary/90 dark:text-white/80">
                نضمن حماية خصوصية بيانات أطفالكم بأعلى معايير الأمان，
                ولن نشاركها أبداً.
            </p>

        </div>
    )
}