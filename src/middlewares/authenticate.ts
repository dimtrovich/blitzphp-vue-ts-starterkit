import { NavigationGuardNext, RouteLocationNormalized } from 'vue-router'

import { useAuthStore } from '@/stores/auth.store'

interface AuthenticateContext {
  to: RouteLocationNormalized;
  next: NavigationGuardNext;
  router: any;
}

export default async function({ to, next, router }: AuthenticateContext): Promise<void> {
	if (!useAuthStore().isLoggedIn()) {
		return router.push({ name: 'login', query: { redirect: to.path } })
	}

	return next()
}