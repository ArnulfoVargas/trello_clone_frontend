export const POST = async ({ request, cookies }) => {
    const body = await request.json()

    try {
        const token = cookies.get("token")?.value

        if (!token) {
            return new Response(null, { status: 401 })
        }

        const res = await fetch(`${import.meta.env.API_URL}/boards/create`, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(body)
        })
    
        if (!res.ok) {
            return new Response(null, { status: res.status })
        }

        const data = await res.json()
    
        return new Response(JSON.stringify(data), { status: 200 })
    } catch {
        return new Response(null, {status: 404})
    }
}