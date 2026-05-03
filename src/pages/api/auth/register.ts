export const POST = async ({ request, cookies }) => {
    const body = await request.json()

    try {
        const res = await fetch(`${import.meta.env.API_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        })
    
        const data = await res.json()
    
        if (!res.ok) {
            return new Response(JSON.stringify(data), { status: res.status })
        }
    
        if (data.token) {
            cookies.set("token", data.token, {
                httpOnly: true,
                secure: true,
                sameSite: "strict",
                path: "/",
                maxAge: 60 * 60 * 24 * 7
            });
            
            delete data.token;
        }
    
        return new Response(JSON.stringify(data), { status: 200 })
    } catch {
        return new Response(null, {status: 404})
    }
}