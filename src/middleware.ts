import { authMiddleware } from '@clerk/nextjs/server'

export default authMiddleware({
  // Public routes — no login required
  publicRoutes: ['/', '/r/:slug*', '/sign-in(.*)', '/sign-up(.*)', '/api/stripe/webhook'],
})

export const config = {
  matcher: ['/((?!.+\\.[\\w]+$|_next).*)', '/', '/(api|trpc)(.*)'],
}
