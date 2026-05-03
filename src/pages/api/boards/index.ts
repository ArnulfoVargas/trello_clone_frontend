export const GET = async ({ cookies }) => {
    const token = cookies.get("token")?.value

    if (!token) {
        return new Response(null, { status: 401 })
    }

    const res = await fetch(`${import.meta.env.API_URL}/boards/`, {
        headers: {
            'Authorization': `Bearer ${token}`
        }
    })

    if (res.ok) {
        const data = await res.json()
        return new Response(JSON.stringify(data), { status: res.status })
    }

    return new Response(null, { status: res.status })
}