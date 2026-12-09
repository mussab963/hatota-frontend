import Button from '../../../../components/atoms/Button'

export default function HeroActions() {
  return (
    <div className="flex flex-wrap justify-center gap-3 lg:justify-start">
      <Button
        to="/create-story"
        variant="primary"
        className="min-w-36"
      >
        اصنع قصة الآن
      </Button>
      <Button
        variant="lightOutline"
        className="min-w-36"
        onClick={() => {
          document.getElementById('story-samples')
            ?.scrollIntoView({ behavior: 'smooth' })
        }}
      >
        استمع لنموذج
      </Button>
    </div>
  )
}