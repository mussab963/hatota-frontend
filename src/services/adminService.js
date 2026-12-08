import api from './api'

const timeout = 30000

async function getAdminResponse(path, accessToken, options = {}) {
    const response = await api.get(path, {
        ...options,
        headers: {
            Authorization: `Bearer ${accessToken}`,
        },
        timeout,
    })

    if (response.data?.success !== true) {
        throw new Error('Invalid admin response')
    }

    return response.data
}

export async function getAdminStats(accessToken, { signal } = {}) {
    const response = await getAdminResponse(
        '/admin/stats',
        accessToken,
        { signal }
    )

    return response.data
}

export async function getAdminOverview(
    accessToken,
    period,
    { signal } = {}
) {
    const response = await getAdminResponse(
        '/admin/overview',
        accessToken,
        {
            params: { period },
            signal,
        }
    )

    return response.data
}

export function getAdminStoryRequests(
    accessToken,
    params,
    { signal } = {}
) {
    return getAdminResponse(
        '/admin/story-requests',
        accessToken,
        { params, signal }
    )
}
export async function createAdminAnnouncement(accessToken, announcement) {
    const response = await api.post(
        '/admin/announcements',
        announcement,
        {
            headers: {
                Authorization: `Bearer ${accessToken}`,
            },
            timeout,
        }
    )

    if (response.data?.success !== true) {
        throw new Error('تعذر نشر الإعلان.')
    }

    return response.data.data
}
export function getAdminStories(
    accessToken,
    params,
    { signal } = {}
) {
    return getAdminResponse(
        '/admin/stories',
        accessToken,
        { params, signal }
    )
}

export async function getAdminStory(
    accessToken,
    id,
    { signal } = {}
) {
    const response = await getAdminResponse(
        `/admin/stories/${id}`,
        accessToken,
        { signal }
    )

    return response.data
}

export async function updateAdminStoryLink(
    accessToken,
    id,
    enabled
) {
    const action = enabled ? 'enable' : 'disable'

    const response = await api.post(
        `/admin/stories/${id}/link/${action}`,
        undefined,
        {
            headers: {
                Authorization: `Bearer ${accessToken}`,
            },
            timeout,
        }
    )

    if (response.data?.success !== true) {
        throw new Error('تعذر تحديث حالة الرابط.')
    }

    return response.data.data
}
export async function getAdminSettings(accessToken, { signal } = {}) {
    const response = await getAdminResponse(
        '/admin/settings',
        accessToken,
        { signal }
    )
    return response.data
}

export async function updateAdminSettings(accessToken, settings) {
    const response = await api.patch('/admin/settings', settings, {
        headers: { Authorization: `Bearer ${accessToken}` },
        timeout,
    })

    if (response.data?.success !== true) {
        throw new Error('تعذر حفظ الإعدادات.')
    }

    return response.data.data
}