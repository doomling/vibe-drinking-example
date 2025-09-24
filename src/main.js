import { createApp } from 'vue'
import App from './App.vue'
import { createRouter, createWebHistory } from 'vue-router'

import HomeView from './views/HomeView.vue'
import UserDetail from './views/UserDetail.vue'
import UsersList from './views/UsersList.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/user/:name', name: 'user-detail', component: UserDetail, props: true },
    { path: '/users', name: 'users', component: UsersList },
  ],
})

createApp(App).use(router).mount('#app')
