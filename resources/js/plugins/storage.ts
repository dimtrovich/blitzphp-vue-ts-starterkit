import fluidStorage, { FluidStorage } from 'fluid-storage'
import { App } from 'vue'

import { APP_ID } from '@/utils/constants'

interface StorageTypes {
	cookie: FluidStorage;
	local: FluidStorage;
	session: FluidStorage;
}

export const storage: StorageTypes = {
	cookie: fluidStorage.init(APP_ID, 'cookie'),
	local: fluidStorage.init(APP_ID, 'localstorage'),
	session: fluidStorage.init(APP_ID, 'sessionstorage'),
}

export const $storage: StorageTypes = storage

export default function(app: App): App {
	return app
}