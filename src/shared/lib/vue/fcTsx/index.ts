import Vue, { FunctionalComponentOptions } from 'vue'

export function FC<T extends object>(component: FunctionalComponentOptions<T>) {
	return component as unknown as (props: T | { props: T }) => JSX.Element
}

export function componentToTsx<T extends object>(component: JSX.Element) {
	return component as unknown as (props: T | { props: T }) => JSX.Element
}

export function componentToTsxAll<T extends object>(component: JSX.Element) {
	return component as unknown as (props: T | { props: T }) => JSX.Element
}
