/**
 * Middlware pour automatiquement deconnecter l'utilisateur apres une durée d'inactivité
 */

import { NavigationGuardNext } from 'vue-router'
import php from 'php-in-js'

import { $dayjs } from '@/plugins/dayjs'
import { useAuthStore } from '@/stores/auth.store'

interface AutoLogoutContext {
  next: NavigationGuardNext;
}

export default function({ next }: AutoLogoutContext): void {
	const authStore = useAuthStore()
	
	const { expireAt } = authStore

	if (php.empty(expireAt) || $dayjs().isAfter(expireAt, 'minutes')) {
		authStore.logout()
		
		return next({ name: 'login' })
	}

	authStore.incrementTimeout()

	return next()
}