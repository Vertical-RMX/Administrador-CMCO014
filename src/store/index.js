import Vue from 'vue';
import Vuex from 'vuex';
import VuexPersistence from 'vuex-persist';
import localForage from 'localforage';
import { alert } from './modules/alert';
import { loading } from './modules/loading';
import { company } from './modules/company';
import { client } from './modules/client';
import { site } from './modules/site';
import { event } from './modules/event';
import { error } from './modules/error';
import { user } from './modules/user';
import { role } from './modules/role';
import { module } from './modules/module';
import { profile } from './modules/profile';
import { session } from './modules/session';
import { supplier } from './modules/supplier';
import { purchaseOrderType } from './modules/purchaseOrderType';
import { invoiceType } from './modules/invoiceType';
import { invoiceStatus } from './modules/invoiceStatus';
import { invoiceOption } from './modules/invoiceOption';
import { withHoldingTaxOption } from './modules/withHoldingTaxOption';
import infoPkg  from '../../package.json';

const vuexLocal = new VuexPersistence({
  key: `vrmx_admin_014${process.env.VUE_APP_API_AMBIENT == 'PRO' ? '' : '_' + process.env.VUE_APP_API_AMBIENT}_${infoPkg.version}`,
  storage: localForage,
  asyncStorage: true,
});

Vue.use(Vuex);

const store = new Vuex.Store({
  state: {},
  mutations: {},
  actions: {},
  modules: {
    alert,
    loading,
    company,
    client,
    site,
    event,
    error,
    user,
    role,
    module,
    profile,
    session,
    supplier,
    purchaseOrderType,
    invoiceType,
    invoiceStatus,
    invoiceOption,
    withHoldingTaxOption
  },
  plugins: [vuexLocal.plugin],
});

export default store;
