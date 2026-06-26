import Vue from 'vue';
import VueRouter from 'vue-router';
import MainLogin from '@/components/MainLogin';
import MainRecovery from '@/components/MainRecovery';
import HomeMain from '@/components/HomeMain';
import SiteMain from '@/components/SiteMain';
import StatMain from '@/components/StatMain';
import AdminEvent from '@/components/AdminEvent';
import AdminError from '@/components/AdminError';
import AdminSession from '@/components/AdminSession';
import AdminUser from '@/components/AdminUser';
import AdminRole from '@/components/AdminRole';
import AdminModule from '@/components/AdminModule';
import AdminProfile from '@/components/AdminProfile';
import store from '@/store';
import AdminSupplier from '@/components/AdminSupplier.vue';

Vue.use(VueRouter);

const routes = [
  { path: '/supplier', name: 'SupplierSites', component: AdminSupplier },
  { path: '/site', name: 'SiteMain', component: SiteMain },
  { path: '/stat', name: 'StatMain', component: StatMain },
  { path: '/admin_event', name: 'AdminEvent', component: AdminEvent },
  { path: '/admin_error', name: 'AdminError', component: AdminError },
  { path: '/admin_session', name: 'AdminSession', component: AdminSession },
  { path: '/admin_user', name: 'AdminUser', component: AdminUser },
  { path: '/admin_role', name: 'AdminRole', component: AdminRole },
  { path: '/admin_module', name: 'AdminModule', component: AdminModule },
  { path: '/admin_profile', name: 'AdminProfile', component: AdminProfile },
  { path: '/login', name: 'MainLogin', component: MainLogin },
  { path: '/recovery', name: 'MainRecovery', component: MainRecovery },
  { path: '/', name: 'HomeMain', component: HomeMain },
  { path: '*', redirect: '/' },
];

export const router = new VueRouter({
  mode: 'hash',
  base: process.env.BASE_URL,
  routes,
});

router.beforeEach(async (to, from, next) => {
  await store.restored;
  const publicPages = ['/login', '/recovery'];
  const authRequired = !publicPages.includes(to.path);

  if (to.name === 'MainRecovery') next();
  else if (authRequired && !store.state.session.isLogged && to.name !== 'MainLogin') next('/login');
  else if (to.path === '/login' && from.path === '/' && store.state.session.isLogged) store.dispatch("session/logout");
  else next();
});

export default router;