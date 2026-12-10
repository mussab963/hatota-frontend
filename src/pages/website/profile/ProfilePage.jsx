import { useEffect, useState } from 'react'
import { useAuth } from '../../../hooks/useAuth'
import {
    getChildren,
    getLibrarySummary,
} from '../../../services/profileService'
import Button from '../../../components/atoms/Button'
import Select from '../../../components/atoms/Select'
import AddChildForm from './components/AddChildForm'
import EditAccountForm from './components/EditAccountForm'
import ProfileOverviewSection from './sections/ProfileOverviewSection'
import ProfilePrivacySection from './sections/ProfilePrivacySection'
import ProfilePrivacySettingsSection from './sections/ProfilePrivacySettingsSection'
import ProfileQRSection from './sections/ProfileQRSection'
import { useLocation } from 'react-router'

const roleLabels = {
    parent: 'حساب ولي أمر',
    school_admin: 'حساب إدارة مدرسة',
}

export default function ProfilePage() {
    const { hash, key } = useLocation()

    // Scroll to the requested profile section
    useEffect(() => {
        if (hash !== '#privacy-settings') return

        const frame = requestAnimationFrame(() => {
            document.getElementById('privacy-settings')?.scrollIntoView({
                behavior: 'instant',
                block: 'start',
            })
        })

        return () => cancelAnimationFrame(frame)
    }, [hash, key])

    const { user, getAccessToken } = useAuth()

    // Manage profile form modes
    const [profileForm, setProfileForm] = useState(null)

    const [childrenState, setChildrenState] = useState({
        status: 'loading',
        data: [],
    })

    const [summaryState, setSummaryState] = useState({
        status: 'loading',
        data: null,
    })

    const [retryCount, setRetryCount] = useState(0)

    // Load profile resources
    useEffect(() => {
        const controller = new AbortController()

        async function loadResource(fetchData, setState, fallback) {
            try {
                const accessToken = await getAccessToken()

                if (controller.signal.aborted) return

                const data = await fetchData(accessToken, {
                    signal: controller.signal,
                })

                if (!controller.signal.aborted) {
                    setState({
                        status: 'success',
                        data,
                    })
                }
            } catch {
                if (!controller.signal.aborted) {
                    setState({
                        status: 'error',
                        data: fallback,
                    })
                }
            }
        }

        loadResource(getChildren, setChildrenState, [])
        loadResource(getLibrarySummary, setSummaryState, null)

        return () => controller.abort()
    }, [getAccessToken, retryCount])

    function handleRetry() {
        setChildrenState({
            status: 'loading',
            data: [],
        })

        setSummaryState({
            status: 'loading',
            data: null,
        })

        setRetryCount(count => count + 1)
    }

    function closeForm() {
        setProfileForm(null)
    }

    // Refresh children after creation or editing
    function handleChildSaved() {
        closeForm()
        handleRetry()
    }

    const canAddChild = user?.role === 'parent'

    const canEditChild =
        canAddChild &&
        childrenState.status === 'success' &&
        childrenState.data.length > 0

    // Open the selected account or child editor
    function handleSelectProfile(event) {
        const value = event.target.value

        if (value === 'account') {
            setProfileForm({ mode: 'account' })
            return
        }

        if (!canEditChild) return

        const selectedChild = childrenState.data.find(
            child => String(child.id) === value
        )

        if (selectedChild) {
            setProfileForm({
                mode: 'editChild',
                child: selectedChild,
            })
        }
    }

    const profileOptions = [
        {
            value: '',
            label: 'اختر الملف المراد تعديله',
            disabled: true,
            hidden: true,
        },
        {
            value: 'account',
            label: canAddChild ? 'حساب ولي الأمر' : 'حسابي',
        },
        ...(canEditChild
            ? childrenState.data.map(child => ({
                value: String(child.id),
                label: `ملف الطفل: ${child.name}`,
            }))
            : []),
    ]

    const summary = summaryState.data

    const remaining = summary?.credits?.remaining

    const remainingStories =
        Number.isInteger(remaining) && remaining >= 0
            ? remaining
            : null

    let planLabel = 'جاري تحميل الباقة...'

    if (summaryState.status === 'error') {
        planLabel = 'تعذر تحميل الباقة'
    }

    if (summaryState.status === 'success') {
        planLabel =
            summary?.plan === null
                ? 'لا يوجد اشتراك'
                : summary?.plan
                    ? 'توجد باقة مرتبطة بالحساب'
                    : 'معلومات الباقة غير متاحة'
    }

    const account = {
        name: user?.name || 'الاسم غير متاح',
        email: user?.email || 'البريد غير متاح',
        phone: user?.phone || 'غير مضاف',
        plan: `${roleLabels[user?.role] || 'حساب مستخدم'} • ${planLabel}`,
        isVerified: false,
        image: null,
    }

    return (
        <div className="mx-auto w-full max-w-7xl space-y-8 px-4 py-6 sm:px-6 lg:py-8">

            <ProfileOverviewSection
                remainingStories={remainingStories}
                summaryStatus={summaryState.status}
                onRetrySummary={handleRetry}
                account={account}
                childrenProfiles={childrenState.data}
                childrenStatus={childrenState.status}
                onRetryChildren={handleRetry}
                onAddChild={
                    canAddChild && !profileForm
                        ? () => setProfileForm({ mode: 'createChild' })
                        : undefined
                }
                onEditChild={
                    user && !profileForm
                        ? () => setProfileForm({ mode: 'select' })
                        : undefined
                }
            />

            {/* Select the profile to edit */}
            {profileForm?.mode === 'select' && (
                <section className="space-y-5 rounded-3xl bg-white p-5 shadow-lg shadow-primary/5 dark:bg-primary/20 sm:p-6">

                    <h2 className="font-body text-xl text-primary dark:text-white">
                        اختر الملف المراد تعديله
                    </h2>

                    <Select
                        aria-label="اختيار الملف"
                        value=""
                        options={profileOptions}
                        onChange={handleSelectProfile}
                    />

                    <Button
                        type="button"
                        variant="outline"
                        onClick={closeForm}
                        className="dark:border-white/20 dark:text-white"
                    >
                        إلغاء
                    </Button>

                </section>
            )}

            {/* Account editor */}
            {profileForm?.mode === 'account' && (
                <EditAccountForm
                    onCancel={closeForm}
                    onSaved={closeForm}
                />
            )}

            {/* Child creation and editing */}
            {canAddChild &&
                (profileForm?.mode === 'createChild' ||
                    profileForm?.mode === 'editChild') && (
                    <AddChildForm
                        key={profileForm.child?.id ?? 'new'}
                        child={profileForm.child ?? null}
                        onCancel={closeForm}
                        onCreated={handleChildSaved}
                    />
                )}

            <ProfilePrivacySection />
            <ProfilePrivacySettingsSection />
            <ProfileQRSection />

        </div>
    )
}