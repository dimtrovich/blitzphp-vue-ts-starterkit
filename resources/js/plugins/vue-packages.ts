import 'bootstrap-vue-next/dist/bootstrap-vue-next.css'
import { createBootstrap } from 'bootstrap-vue-next'
import { App } from 'vue'

import { createMetaManager, plugin as metaPlugin } from 'vue-meta'
import { createPersistedState } from 'pinia-plugin-persistedstate'
import { createPinia, Pinia } from 'pinia'

import { APP_ID } from '@/utils/constants'

import router from '../router'

export default function(app: App): App {
	app.use(createBootstrap())
		
	app.use(createMetaManager())
	app.use(metaPlugin)
		
	const pinia: Pinia = createPinia()
	pinia.use(createPersistedState({ key: (id: String) => `${APP_ID}.${id}` }))
	app.use(pinia)

	app.use(router)

	return app
}