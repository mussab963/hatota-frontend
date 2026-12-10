import { useEffect, useState } from 'react'
import { Link } from 'react-router'

import FormSection from '../../../../components/molecules/FormSection'
import FormField from '../../../../components/molecules/FormField'
import Select from '../../../../components/atoms/Select'

import { useAuth } from '../../../../hooks/useAuth'
import { getChildren } from '../../../../services/profileService'
import { getInterests } from '../../../../services/catalogService'

const genderOptions = [
  { value: 'boy', label: 'ولد (بطل شجاع)' },
  { value: 'girl', label: 'بنت (أميرة مغامرة)' },
]

export default function ChildDetailsSection({
  childDetails,
  setChildDetails,
}) {
  const { getAccessToken, isAuthenticated } = useAuth()
  const [catalog, setCatalog] = useState({
    status: 'loading',
    children: [],
    interests: [],
  })

  const [retryCount, setRetryCount] = useState(0)

  // Load registered children and available interests
  useEffect(() => {
    const controller = new AbortController()

    async function loadData() {
      try {
        const accessToken = isAuthenticated
          ? await getAccessToken()
          : null
        if (controller.signal.aborted) return

        const [children, interests] = await Promise.all([
          isAuthenticated
            ? getChildren(accessToken, {
              signal: controller.signal,
            })
            : Promise.resolve([]),

          getInterests({
            signal: controller.signal,
          }),
        ])

        if (controller.signal.aborted) return

        setCatalog({
          status: 'success',
          children,
          interests,
        })
      } catch {
        if (!controller.signal.aborted) {
          setCatalog({
            status: 'error',
            children: [],
            interests: [],
          })
        }
      }
    }

    loadData()

    return () => controller.abort()
  }, [getAccessToken, retryCount, isAuthenticated])

  function handleRetry() {
    setCatalog(previous => ({
      ...previous,
      status: 'loading',
    }))

    setRetryCount(count => count + 1)
  }

  // Fill the child's details from the selected profile
  function handleChildSelect(event) {
    const child = catalog.children.find(
      item => String(item.id) === event.target.value
    )

    if (!child) return

    const age = child.birthYear
      ? new Date().getFullYear() - Number(child.birthYear)
      : null

    setChildDetails(previous => ({
      ...previous,
      childId: child.id,
      childName: child.name,
      childAge: Number.isInteger(age) && age >= 0
        ? String(age)
        : '',
      gender: '',
      friendName: '',
      favoriteAnimal: '',
      city: '',
      interests: [],
      interestName: '',
      petName: '',
      dedication: '',
    }))
  }

  function handleChange(event) {
    const { name, value } = event.target

    setChildDetails(previous => ({
      ...previous,
      [name]: value,
    }))
  }

  // Store backend interest IDs instead of display names
  function toggleInterest(id) {
    setChildDetails(previous => {
      const interests = previous.interests.includes(id)
        ? previous.interests.filter(item => item !== id)
        : [...previous.interests, id]

      const primaryInterest = catalog.interests.find(
        item => item.id === interests[0]
      )

      return {
        ...previous,
        interests,
        interestName: primaryInterest?.name ?? '',
      }
    })
  }

  const childOptions = [
    {
      value: '',
      label: 'اختر الطفل',
      disabled: true,
      hidden: true,
    },
    ...catalog.children.map(child => ({
      value: String(child.id),
      label: child.name,
    })),
  ]

  return (
    <div className="mx-auto w-full max-w-7xl px-6 pb-6">

      <FormSection
        number={1}
        total={5}
        title="بيانات الطفل والبطل"
        description="الاسم، العمر، نوع القصة، الصديق، الحيوان المفضل، المدينة والاهتمامات"
      >
        <div className="space-y-6">

          {/* Loading and error states */}
          {catalog.status === 'loading' && (
            <p role="status" className="text-sm text-primary dark:text-white">
              جاري تحميل بيانات الأطفال والاهتمامات...
            </p>
          )}

          {catalog.status === 'error' && (
            <div role="alert" className="space-y-2 text-sm text-red-500">

              <p>تعذر تحميل البيانات.</p>

              <button
                type="button"
                onClick={handleRetry}
                className="underline"
              >
                إعادة المحاولة
              </button>

            </div>
          )}

          {isAuthenticated &&
            catalog.status === 'success' &&
            !catalog.children.length && (
              <p className="text-sm text-primary dark:text-white">
                لم تتم إضافة أطفال بعد.{' '}

                <Link
                  to="/profile"
                  className="underline"
                >
                  إضافة طفل من الملف الشخصي
                </Link>
              </p>
            )}

          {/* Child profile and age */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

            {isAuthenticated ? (
              <div className="flex flex-col gap-2">

                <label
                  htmlFor="story-child"
                  className="font-body text-sm font-medium text-primary dark:text-white"
                >
                  اسم الطفل / البطل
                  <span className="ms-1 text-red-500">*</span>
                </label>

                <Select
                  id="story-child"
                  name="childId"
                  options={childOptions}
                  value={String(childDetails.childId ?? '')}
                  onChange={handleChildSelect}
                  disabled={
                    catalog.status !== 'success' ||
                    !catalog.children.length
                  }
                  required
                />

              </div>
            ) : (
              <FormField
                label="اسم الطفل / البطل"
                name="childName"
                placeholder="أدخل اسماً تجريبياً"
                value={childDetails.childName}
                onChange={handleChange}
                required
              />
            )}

            <FormField
              label="عمر الطفل"
              name="childAge"
              type="number"
              value={childDetails.childAge}
              placeholder={
                isAuthenticated ? 'حسب سنة الميلاد' : 'أدخل العمر'
              }
              readOnly={isAuthenticated}
              onChange={handleChange}
              required
            />

          </div>

          {!isAuthenticated && (
            <p className="text-sm text-primary/70 dark:text-white/70">
              يمكنك تجربة تخصيص حكايتك بحرية قبل الاشتراك.
            </p>
          )}

          {/* Gender */}
          <fieldset className="space-y-2">

            <legend className="font-body text-sm text-primary dark:text-white">
              نوع بطل القصة
              <span className="mr-1 text-red-500">*</span>
            </legend>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

              {genderOptions.map(option => (
                <label
                  key={option.value}
                  className="flex cursor-pointer items-center justify-between rounded-xl border border-primary/10 bg-primary/10 px-4 py-3 font-body text-sm text-primary dark:border-white/10 dark:bg-white/10 dark:text-white"
                >
                  <span>{option.label}</span>

                  <input
                    type="radio"
                    name="gender"
                    value={option.value}
                    checked={childDetails.gender === option.value}
                    onChange={handleChange}
                    required
                    className="size-4 accent-primary dark:accent-secondary"
                  />

                </label>
              ))}

            </div>

          </fieldset>

          {/* Additional personalization details */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

            <FormField
              label="اسم الصديق الأقرب"
              name="friendName"
              placeholder="زيد"
              value={childDetails.friendName}
              onChange={handleChange}
            />

            <FormField
              label="الحيوان المفضل / الأليف"
              name="favoriteAnimal"
              placeholder="التنين الصغير، نمر"
              value={childDetails.favoriteAnimal}
              onChange={handleChange}
            />

            <FormField
              label="المدينة أو الحي"
              name="city"
              placeholder="الرياض"
              value={childDetails.city}
              onChange={handleChange}
            />

          </div>

          {/* Dynamic interests */}
          <fieldset className="space-y-3">

            <legend className="font-body text-sm text-primary dark:text-white">
              ما الشيء الذي يفضله طفلك أكثر؟
            </legend>

            <div className="flex flex-wrap gap-2">

              {catalog.interests.map(interest => {
                const isSelected =
                  childDetails.interests.includes(interest.id)

                return (
                  <button
                    key={interest.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => toggleInterest(interest.id)}
                    className={`cursor-pointer rounded-full border px-4 py-2 font-body text-xs motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-0.5 ${isSelected
                      ? 'border-primary bg-primary text-white dark:border-secondary dark:bg-secondary dark:text-primary'
                      : 'border-transparent bg-primary/10 text-primary/80 hover:border-primary dark:bg-white/10 dark:text-white/80 dark:hover:border-secondary'
                      }`}
                  >
                    {interest.name}
                  </button>
                )
              })}

            </div>

          </fieldset>

        </div>

      </FormSection>

    </div>
  )
}