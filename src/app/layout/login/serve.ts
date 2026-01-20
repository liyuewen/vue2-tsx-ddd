import Vue from 'vue'

export default class LoginServe {
	constructor(private vue: Vue) {}

	login() {
		this.vue.$router.push('/')
	}
}
