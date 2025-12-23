import 'bootstrap-vue-next/dist/bootstrap-vue-next.css'
import { App } from 'vue'
import { createBootstrap } from 'bootstrap-vue-next'

import { createMetaManager, plugin as metaPlugin } from 'vue-meta'
import { createPinia, Pinia } from 'pinia'
import { createPersistedState } from 'pinia-plugin-persistedstate'

import { APP_ID } from '@/utils/constants'

import router from '../router'

export default function(app: App): App {
	app.use(createBootstrap())
		
	app.use(createMetaManager())
	app.use(metaPlugin)
		
	const pinia: Pinia = createPinia()
	pinia.use(createPersistedState({ key: (id: string) => `${APP_ID}.${id}` }))
	app.use(pinia)

	app.use(router)

	return app
}