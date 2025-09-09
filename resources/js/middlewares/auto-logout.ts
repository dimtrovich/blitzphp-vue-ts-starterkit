/**
 * Middlware pour automatiquement deconnecter l'utilisateur apres une durée d'inactivité
 */

import { empty } from 'php-in-js/modules/types'
import { NavigationGuardNext } from 'vue-router'

import { $dayjs } from '@/plugins/dayjs'
import { useAuthStore } from '@/stores/auth.store'

interface AutoLogoutContext {
  next: NavigationGuardNext;
}

export default function({ next }: AutoLogoutContext): void {
	const authStore = useAuthStore()
	
	const { expireAt } = authStore

	if (empty(expireAt) || $dayjs().isAfter(expireAt, 'minutes')) {
		authStore.logout()
		
		return next({ name: 'login' })
	}

	authStore.incrementTimeout()

	return next()
}