import jwt from 'jsonwebtoken'

export const GET = async ({ cookies }) => {
    const token = cookies.get("token")?.value

    if (!token) {
        return new Response(null, { status: 401 })
    }

    try {
        jwt.verify(token, import.meta.env.JWT_SECRET)
        return new Response(null, { status: 200 })
    } catch {
        return new Response(null, { status: 401 })
    }
}