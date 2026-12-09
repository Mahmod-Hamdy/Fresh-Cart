import { getToken } from 'next-auth/jwt'
import { NextResponse } from 'next/server'
import { NextRequest } from 'next/server'

// This function can be marked `async` if using `await` inside
export async function proxy(request: NextRequest) {
    const token = await getToken({req:request})
    const {pathname}=request.nextUrl
    const isAuthLoginAndRegister = pathname === "/login" || pathname==="/signup"
    if(token && isAuthLoginAndRegister){
      return NextResponse.redirect(new URL(`${process.env.NEXTAUTH_URL}/`))
    }
    if(!token && !isAuthLoginAndRegister){
      return NextResponse.redirect(new URL(`${process.env.NEXTAUTH_URL}/login`))
    }
  return NextResponse.next()
}

export const config = {
  matcher: ["/cart","/wishlist","/allorders","/login","/signup"]
}