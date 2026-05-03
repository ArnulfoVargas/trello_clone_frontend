export const DELETE = async ({ cookies, params }) => {
    const token = cookies.get("token")?.value
    if (!token) return new Response(null, { status: 401 })

    const res = await fetch(`${import.meta.env.API_URL}/boards/${params.id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
    })

    return new Response(null, { status: res.status })
}