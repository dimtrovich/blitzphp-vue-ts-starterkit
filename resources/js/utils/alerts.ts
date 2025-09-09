import Swal, { SweetAlertOptions, SweetAlertResult } from 'sweetalert2'

import { $i18n } from '@/plugins/i18n'

type AlertOptions = SweetAlertOptions & {
    text?: string
    title?: string
}

interface ToastOptions extends SweetAlertOptions {
  	timer?: number;
  	position?: 'top-end' | 'top' | 'bottom' | 'bottom-end';
}

const swalSuccess = (options: AlertOptions, toast: boolean = false): AlertOptions => ({
	...options,
	icon: 'success',
	toast,
})

const swalError = (options: AlertOptions, toast: boolean = false): AlertOptions => ({
	...options,
	icon: 'error',
	toast,
})

const swalInfo = (options: AlertOptions, toast: boolean = false): AlertOptions => ({
	...options,
	icon: 'info',
	toast,
})

const alertSuccess = (message: string, options: AlertOptions = {}): Promise<SweetAlertResult> => {
	return Swal.fire(
		swalSuccess({
			...options,
			text: message,
			title: $i18n.t('Succès') as string,
		}),
	)
}

const alertError = (message: string, options: AlertOptions = {}): Promise<SweetAlertResult> => {
	return Swal.fire(
		swalError({
			...options,
			text: message,
			title: $i18n.t('Erreur') as string,
		}),
	)
}

const alertInfo = (message: string, options: AlertOptions = {}): Promise<SweetAlertResult> => {
	return Swal.fire(
		swalInfo({
			...options,
			text: message,
			title: $i18n.t('Info') as string,
		}),
	)
}

export const confirm = (message: string, callback: () => void): Promise<SweetAlertResult> => {
	return Swal.fire({
		buttonsStyling: true,
		cancelButtonText: $i18n.t('Non') as string,
		confirmButtonText: $i18n.t('Oui') as string,
		customClass: {
			cancelButton: 'btn btn-danger',
			confirmButton: 'btn btn-primary',
		},
		html: message,
		icon: 'warning',
		showCancelButton: true,
	} as SweetAlertOptions).then((result: SweetAlertResult) => {
		if (result.isConfirmed) {
			callback()
		} else if (result.isDenied) {
			Swal.close()
		}
		return result
	})
}

export const $confirm = confirm

const toastSuccess = (message: string, options: ToastOptions = {}): Promise<SweetAlertResult> => {
	return Swal.fire(
		swalSuccess(
			{
				position: 'top-end',
				timer: 4000,
				...options,
				showConfirmButton: false,
				text: message,
				title: $i18n.t('Succès') as string,
			},
			true,
		),
	)
}

const toastError = (message: string, options: ToastOptions = {}): Promise<SweetAlertResult> => {
	return Swal.fire(
		swalError(
			{
				position: 'top-end',
				timer: 4000,
				...options,
				showConfirmButton: false,
				text: message,
				title: $i18n.t('Erreur') as string,
			},
			true,
		),
	)
}

interface AlertMethods {
	error: (message: string, options?: AlertOptions) => Promise<SweetAlertResult>;
	info: (message: string, options?: AlertOptions) => Promise<SweetAlertResult>;
	success: (message: string, options?: AlertOptions) => Promise<SweetAlertResult>;
}

interface ToastMethods {
	error: (message: string, options?: ToastOptions) => Promise<SweetAlertResult>;
	success: (message: string, options?: ToastOptions) => Promise<SweetAlertResult>;
}

export const alert: AlertMethods = {
	error: alertError,
	info: alertInfo,
	success: alertSuccess,
}

export const $alert = alert

export const toast: ToastMethods = {
	error: toastError,
	success: toastSuccess,
}

export const $toast = toast

export const useAlert = (): AlertMethods & { confirm: typeof confirm } => ({
	...alert,
	confirm,
})

export const useToast = (): ToastMethods => ({
	error: toastError,
	success: toastSuccess,
})
