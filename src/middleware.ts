import { cookies } from "next/headers"
import { NextRequest, NextResponse } from "next/server"

const protectedRoutes = ["/dashboard" , "/users"]
const publicRoutes = ["/login"]

export default async function middleware(req: NextRequest) {
    const path = req.nextUrl.pathname

    const isProtectedRoute = protectedRoutes.includes(path)
    const isPublicRoute = publicRoutes.includes(path)

    const cookiesStore = await cookies()
    const token = cookiesStore.get("test-login-token")

    if (isProtectedRoute && !token) {
        return NextResponse.redirect(new URL("/login", req.nextUrl))
    }

    if (isPublicRoute && token) {
        return NextResponse.redirect(new URL("/dashboard", req.nextUrl))
    }

    return NextResponse.next()
}