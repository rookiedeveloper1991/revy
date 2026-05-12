import { authMiddleware } from '@clerk/nextjs/server'

export default authMiddleware({
  // Review funnel pages are public — customers don't need to log in
  publicRoutes: ['/r/:slug*'],
})

export const config = {
  matcher: ['/((?!.+\\.[\\w]+$|_next).*)', '/', '/(api|trpc)(.*)'],
}
