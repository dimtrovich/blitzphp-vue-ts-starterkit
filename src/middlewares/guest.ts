import { NavigationGuardNext, RouteLocationNormalized } from 'vue-router'

import { useAuthStore } from '@/stores/auth.store'

interface GuestContext {
  from: RouteLocationNormalized;
  next: NavigationGuardNext;
}

export default function({ from, next }: GuestContext): void {
	if (useAuthStore().isLoggedIn()) {
		if (from.name) {
			return next({ name: from.name as string })
		}
		if (from.path) {
			return next(from.path)
		}

		return next({ name: 'home' })
	}

	return next()
}