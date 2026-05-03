export const PUT = async ({ request, cookies }) => {
    const body = await request.json()

    try {
        const token = cookies.get("token")?.value

        if (!token) {
            return new Response(null, { status: 401 })
        }

        const res = await fetch(`${import.meta.env.API_URL}/boards/update`, {
            method: 'PUT',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(body)
        })

        return new Response(null, { status: res.status })

    } catch {
        return new Response(null, {status: 404})
    }
}