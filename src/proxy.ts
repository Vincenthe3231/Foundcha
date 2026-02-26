import { type NextRequest, NextResponse } from 'next/server'
import { updateSession } from '@/lib/supabase/proxy'
import { createClient } from '@/lib/supabase/server'

export async function proxy(request: NextRequest) {
    // Update session
    let response = await updateSession(request)

    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    const url = new URL(request.nextUrl.href)

    // Protected routes check
    // Any route under (authenticated) group should be protected
    // Since we don't know the exact paths, let's check for /dashboard and /location which were in (authenticated) dir
    const protectedPaths = ['/dashboard', '/location']
    const isProtectedPath = protectedPaths.some(path => url.pathname.startsWith(path))

    if (isProtectedPath && !user) {
        return NextResponse.redirect(new URL('/', request.url))
    }

    // Redirect authenticated users away from login page (root)
    if (url.pathname === '/' && user) {
        return NextResponse.redirect(new URL('/dashboard', request.url))
    }

    return response
}
