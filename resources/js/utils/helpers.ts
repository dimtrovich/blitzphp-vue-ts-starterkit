import { is_string } from 'php-in-js/modules/types'
import { trim } from 'php-in-js/modules/string'

import { LOGIN_NOT_REDIRECTABLE } from './constants'
import router from '@/router'

/**
 * Regroupe un tableau d'objet par cle
 */
export function groupBy<T extends Record<string, any>>(array: T[], key: keyof T): Record<string, T[]> {
    return array.reduce(function(r, a) {
        const keyValue = a[key] as string
        r[keyValue] = r[keyValue] || []
        r[keyValue].push(a)
        return r
    }, {} as Record<string, T[]>)
}

/**
 * Determine l'url complete d'une route en fonction de son path
 */
export function resolveRoutePath(to: string | { path: string }): string {
    const routeObj: { path: string } = is_string(to) ? { path: to as string } : to as { path: string };

    return router.resolve(routeObj).href;
}

/**
 * Verifie si l'url courrante peut etre redirigée vers le login ou pas
 */
export function isLoginRedirectable(): boolean {
    const currentUrl = trim(window.location.pathname, '/')

    for (const path of LOGIN_NOT_REDIRECTABLE) {
        if (currentUrl.startsWith(path)) {
            return false
        }
    }

    return true
}
