// src/pages/api/auth/logout.ts
export const POST = async ({ cookies }) => {
    cookies.delete("token", { path: "/" })
    return new Response(JSON.stringify({ success: true }), { status: 200 })
}