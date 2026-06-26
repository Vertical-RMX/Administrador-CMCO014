import axios from 'axios';
import i18n from "@/plugins/i18n";
import CryptoJS from "crypto-js";

const axiosConfig = { headers: { 'Content-Type': 'application/json;charset=UTF-8', } };

const state = {
  user: {},
  company: [],
  module: [],
  clientParent: [],
  filter: { StartDate: null, EndDate: null, Name: null, Email: null, Active: null, RoleId: null, CompanyId: null },
  list: [],
  listS: [],
  result: false,
  message: null,
  supplier: []
}

const actions = {

  new({ commit }) {
    commit('newRequest');
  },

  insert({ commit }, { user, company, clientParent, module } = {}) {
    commit('insertRequest');
    this.dispatch('loading/show');

    let request = new Object();
    request.ActionId = 11;
    request.Language = i18n.locale;
    request.User = user;
    request.RoleId = user.RoleId;
    request.Company = company;
    request.Supplier = clientParent;
    request.Module = module;
    if (process.env.VUE_APP_API_DEBUG == 1) console.log(request);

    return axios
      .post(`${process.env.VUE_APP_API_URL}api/user`, JSON.stringify(request), axiosConfig)
      .then((response) => {
        if (process.env.VUE_APP_API_DEBUG == 1) console.log(response.data);
        if (response.data.Result) {
          commit('insertSuccess', response.data);
          this.dispatch('alert/show', { type: 'success', message: i18n.t("confirmInsert") }, { root: true });
        } else {
          commit('insertFailure', response.data);
          this.dispatch('alert/show', { type: 'error', message: response.data.Message }, { root: true });
        }
        this.dispatch('loading/hide');
      })
      .catch((e) => {
        commit('insertFailure', e);
        this.dispatch('alert/show', { type: 'error', message: e.message }, e);
        this.dispatch('loading/hide');
      })
  },

  viewAll({ commit }, { filter } = {}) {
    commit('viewAllRequest', filter);
    this.dispatch('loading/show');

    let request = new Object();
    request.ActionId = 20;
    request.Language = i18n.locale;
    request.Filter = filter;
    if (process.env.VUE_APP_API_DEBUG == 1) console.log(request);

    return axios
      .post(`${process.env.VUE_APP_API_URL}api/user`, JSON.stringify(request), axiosConfig)
      .then((response) => {
        if (process.env.VUE_APP_API_DEBUG == 1) console.log(response.data);
        if (response.data.Result) commit('viewAllSuccess', response.data);
        else commit('viewAllFailure', response.data);
        this.dispatch('loading/hide');
      })
      .catch((e) => {
        commit('viewAllFailure', e);
        this.dispatch('alert/show', { type: 'error', message: e.message }, e);
        this.dispatch('loading/hide');
      })
  },

  view({ commit }, { user } = {}) {
    commit('viewRequest');
    this.dispatch('loading/show');

    let request = new Object();
    request.ActionId = 21;
    request.Language = i18n.locale;
    request.User = user;
    if (process.env.VUE_APP_API_DEBUG == 1) console.log(request);

    return axios
      .post(`${process.env.VUE_APP_API_URL}api/user`, JSON.stringify(request), axiosConfig)
      .then((response) => {
        if (process.env.VUE_APP_API_DEBUG == 1) console.log(response.data);
        if (response.data.Result) commit('viewSuccess', response.data);
        else {
          commit('viewFailure', response.data);
          this.dispatch('alert/show', { type: 'error', message: response.data.Message }, { root: true });
        }
        this.dispatch('loading/hide');
      })
      .catch((e) => {
        commit('viewFailure', e);
        this.dispatch('alert/show', { type: 'error', message: e.message }, e);
        this.dispatch('loading/hide');
      })
  },

  update({ commit }, { user, company, clientParent, module } = {}) {
    commit('updateRequest');
    this.dispatch('loading/show');
    let request = new Object();
    request.ActionId = 31;
    request.Language = i18n.locale;
    request.User = user;
    request.RoleId = user.RoleId;
    request.Company = company;
    request.Supplier = clientParent;
    request.Module = module;
    if (process.env.VUE_APP_API_DEBUG == 1) console.log(request);

    return axios
      .post(`${process.env.VUE_APP_API_URL}api/user`, JSON.stringify(request), axiosConfig)
      .then((response) => {
        if (process.env.VUE_APP_API_DEBUG == 1) console.log(response.data);
        if (response.data.Result) {
          commit('updateSuccess', response.data);
          this.dispatch('alert/show', { type: 'success', message: i18n.t("confirmUpdate") }, { root: true });
        } else {
          commit('updateFailure', response.data);
          this.dispatch('alert/show', { type: 'error', message: response.data.Message }, { root: true });
        }
        this.dispatch('loading/hide');
      })
      .catch((e) => {
        commit('updateFailure', e);
        this.dispatch('alert/show', { type: 'error', message: e.message }, e);
        this.dispatch('loading/hide');
      })
  },

  delete({ commit }, { user } = {}) {
    commit('deleteRequest');
    this.dispatch('loading/show');

    let request = new Object();
    request.ActionId = 41;
    request.Language = i18n.locale;
    request.User = user;
    if (process.env.VUE_APP_API_DEBUG == 1) console.log(request);

    return axios
      .post(`${process.env.VUE_APP_API_URL}api/user`, JSON.stringify(request), axiosConfig)
      .then((response) => {
        if (process.env.VUE_APP_API_DEBUG == 1) console.log(response.data);
        if (response.data.Result) {
          commit('deleteSuccess', response.data);
          this.dispatch('alert/show', { type: 'success', message: i18n.t("confirmDelete") }, { root: true });
        } else {
          commit('deleteFailure', response.data);
          this.dispatch('alert/show', { type: 'error', message: response.data.Message }, { root: true });
        }
        this.dispatch('loading/hide');
      })
      .catch((e) => {
        commit('deleteFailure', e);
        this.dispatch('alert/show', { type: 'error', message: e.message }, e);
        this.dispatch('loading/hide');
      })
  },

  listAll({ commit }, { filter } = {}) {
    commit('listAllRequest');

    let request = new Object();
    request.ActionId = 10;
    request.Language = i18n.locale;
    request.Filter = filter;
    if (process.env.VUE_APP_API_DEBUG == 1) console.log(request);

    return axios
      .post(`${process.env.VUE_APP_API_URL}api/user`, JSON.stringify(request), axiosConfig)
      .then((response) => {
        if (process.env.VUE_APP_API_DEBUG == 1) console.log(response.data);
        if (response.data.Result) commit('listAllSuccess', response.data);
        else commit('listAllFailure', response.data);
      })
      .catch((e) => {
        commit('listAllFailure', e);
      })
  },

  sndActivation({ commit }, { user } = {}) {
    commit('sndActivationRequest');
    this.dispatch('loading/show');

    let request = new Object();
    request.ActionId = 34;
    request.Language = i18n.locale;
    request.User = user;
    if (process.env.VUE_APP_API_DEBUG == 1) console.log(request);

    return axios
      .post(`${process.env.VUE_APP_API_URL}api/user`, JSON.stringify(request), axiosConfig)
      .then((response) => {
        if (process.env.VUE_APP_API_DEBUG == 1) console.log(response.data);
        if (response.data.Result) {
          commit('sndActivationSuccess', response.data);
          this.dispatch('alert/show', { type: 'success', message: i18n.t(response.data.Message) }, { root: true });
        } else {
          commit('sndActivationFailure', response.data);
          this.dispatch('alert/show', { type: 'error', message: response.data.Message }, { root: true });
        }
        this.dispatch('loading/hide');
      })
      .catch((e) => {
        commit('sndActivationFailure', e);
        this.dispatch('alert/show', { type: 'error', message: e.message }, e);
        this.dispatch('loading/hide');
      })
  },

  acceptAgreement({ commit }, { user } = {}) {
    commit('acceptAgreementRequest');
    this.dispatch('loading/show');

    let request = new Object();
    request.ActionId = 35;
    request.Language = i18n.locale;
    request.User = user;
    if (process.env.VUE_APP_API_DEBUG == 1) console.log(request);

    return axios
      .post(`${process.env.VUE_APP_API_URL}api/user`, JSON.stringify(request), axiosConfig)
      .then((response) => {
        if (process.env.VUE_APP_API_DEBUG == 1) console.log(response.data);
        if (response.data.Result) {
          commit('acceptAgreementSuccess', response.data);
          this.dispatch('session/updUserForceAgreementAccept');
        } else commit('acceptAgreementFailure', response.data);
        this.dispatch('loading/hide');
      })
      .catch((e) => {
        commit('acceptAgreementFailure', e);
      })
  },

  chgPassword({ commit }, { user, hash } = {}) {
    commit('chgPasswordRequest');
    this.dispatch('loading/show');

    let request = new Object();
    request.ActionId = 32;
    request.Language = i18n.locale;
    request.User = user;
    request.Hash = encryptHash(hash); //request.Hash = hash;
    if (process.env.VUE_APP_API_DEBUG == 1) console.log(request);

    return axios
      .post(`${process.env.VUE_APP_API_URL}api/user`, JSON.stringify(request), axiosConfig)
      .then((response) => {
        if (process.env.VUE_APP_API_DEBUG == 1) console.log(response.data);
        if (response.data.Result) {
          commit('chgPasswordSuccess', response.data);
          this.dispatch('session/updUserForceChangePassword');
          this.dispatch('alert/show', { type: 'success', message: i18n.t(response.data.Message) }, { root: true });
        } else {
          commit('chgPasswordFailure', response.data);
          this.dispatch('alert/show', { type: 'error', message: i18n.t(response.data.Message) }, { root: true });
        }
        this.dispatch('loading/hide');
      })
      .catch((e) => {
        commit('chgPasswordFailure', e);
        this.dispatch('alert/show', { type: 'error', message: e.message }, e);
        this.dispatch('loading/hide');
      })
  },

  sndRecovery({ commit }, { user } = {}) {
    commit('sndRecoveryRequest');
    this.dispatch('loading/show');

    let request = new Object();
    request.ActionId = 33;
    request.Language = i18n.locale;
    request.User = user;
    if (process.env.VUE_APP_API_DEBUG == 1) console.log(request);

    return axios
      .post(`${process.env.VUE_APP_API_URL}api/user`, JSON.stringify(request), axiosConfig)
      .then((response) => {
        if (process.env.VUE_APP_API_DEBUG == 1) console.log(response.data);
        if (response.data.Result) {
          commit('sndRecoverySuccess', response.data);
          this.dispatch('alert/show', { type: 'success', message: i18n.t(response.data.Message) }, { root: true });
        } else {
          commit('sndRecoveryFailure', response.data);
          this.dispatch('alert/show', { type: 'error', message: i18n.t(response.data.Message) }, { root: true });
        }
        this.dispatch('loading/hide');
      })
      .catch((e) => {
        commit('sndRecoveryFailure', e);
        this.dispatch('alert/show', { type: 'error', message: e.message }, e);
        this.dispatch('loading/hide');
      })
  },

  clean({ commit } = {}) {
    commit('clean');
  },

}

const mutations = {

  newRequest(state) {
    state.user = {};
    state.company = [];
    state.module = [];
    state.clientParent = [];
    state.result = false;
    state.message = null;
    state.supplier = []
    //console.log('newRequest');
  },

  insertRequest(state) {
    state.result = false;
    state.message = null;
    //console.log('insertRequest');
  },

  insertSuccess(state, data) {
    state.result = data.Result;
    state.message = data.Message;
    //console.log('insertSuccess');
  },

  insertFailure(state, e) {
    console.log(e);//don't comment
    state.message = e.message;
    //console.log('insertFailure');
  },

  viewAllRequest(state, filter) {
    state.user = {};
    state.company = [];
    state.module = [];
    state.clientParent = [];
    state.filter = filter;
    state.list = [];
    state.result = false;
    state.message = null;
    state.supplier = []
    //console.log('viewAllRequest');
  },

  viewAllSuccess(state, data) {
    state.list = data.List;
    state.result = data.Result;
    state.message = data.Message;
    // console.log('viewAllSuccess');
    // console.log({data});
  },

  viewAllFailure(state, e) {
    console.log(e);//don't comment
    state.message = e.message;
    //console.log('viewAllFailure');
  },

  viewRequest(state) {
    state.user = {};
    state.company = [];
    state.module = [];
    state.clientParent = [];
    state.result = false;
    state.message = null;
    state.supplier = []
    //console.log('viewRequest');
  },

  viewSuccess(state, data) {
    state.user = data.User;
    state.user.RoleId = data.RoleId;
    state.company = data.Company;
    state.module = data.Module;
    state.clientParent = data.ClientParent;
    state.result = data.Result;
    state.message = data.Message;
    state.supplier = data.Supplier;
    // console.log('viewSuccess');
  },

  viewFailure(state, e) {
    console.log(e);//don't comment
    state.message = e.message;
    //console.log('viewFailure');
  },

  updateRequest(state) {
    state.result = false;
    state.message = null;
    //console.log('updateRequest');
  },

  updateSuccess(state, data) {
    state.user = {};
    state.company = [];
    state.module = [];
    state.clientParent = [];
    state.result = data.Result;
    state.message = data.Message;
    state.supplier = []
    //console.log('updateSuccess');
  },

  updateFailure(state, e) {
    console.log(e);//don't comment
    state.message = e.message;
    //console.log('updateFailure');
  },

  deleteRequest(state) {
    state.result = false;
    state.message = null;
    //console.log('deleteRequest');
  },

  deleteSuccess(state, data) {
    state.user = {};
    state.company = [];
    state.module = [];
    state.clientParent = [];
    state.result = data.Result;
    state.message = data.Message;
    state.supplier = []
    //console.log('deleteSuccess');
  },

  deleteFailure(state, e) {
    console.log(e);//don't comment
    state.message = e.message;
    //console.log('deleteFailure');
  },

  listAllRequest(state) {
    state.listS = [];
    state.result = false;
    state.message = null;
    //console.log('listAllRequest');
  },

  listAllSuccess(state, data) {
    state.listS = data.ListS;
    state.result = data.Result;
    state.message = data.Message;
    //console.log('listAllSuccess');
  },

  listAllFailure(state, e) {
    console.log(e);//don't comment
    state.message = e.message;
    //console.log('listAllFailure');
  },

  sndActivationRequest(state) {
    state.result = false;
    state.message = null;
    //console.log('sndActivationRequest');
  },

  sndActivationSuccess(state, data) {
    state.result = data.Result;
    state.message = data.Message;
    //console.log('sndActivationSuccess');
  },

  sndActivationFailure(state, e) {
    console.log(e);//don't comment
    state.message = e.message;
    //console.log('sndActivationFailure');
  },

  acceptAgreementRequest(state) {
    state.result = false;
    state.message = null;
    //console.log('acceptAgreementRequest');
  },

  acceptAgreementSuccess(state, data) {
    state.result = data.Result;
    state.message = data.Message;
    //console.log('acceptAgreementSuccess');
  },

  acceptAgreementFailure(state, e) {
    console.log(e);//don't comment
    state.message = e.message;
    //console.log('acceptAgreementFailure');
  },

  chgPasswordRequest(state) {
    state.result = false;
    state.message = null;
    //console.log('chgPasswordRequest');
  },

  chgPasswordSuccess(state, data) {
    state.result = data.Result;
    state.message = data.Message;
    //console.log('chgPasswordSuccess');
  },

  chgPasswordFailure(state, e) {
    console.log(e);//don't comment
    state.message = e.message;
    //console.log('chgPasswordFailure');
  },

  sndRecoveryRequest(state) {
    state.result = false;
    state.message = null;
    //console.log('sndRecoveryRequest');
  },

  sndRecoverySuccess(state, data) {
    state.result = data.Result;
    state.message = data.Message;
    //console.log('sndRecoverySuccess');
  },

  sndRecoveryFailure(state, e) {
    console.log(e);//don't comment
    state.message = e.message;
    //console.log('sndRecoveryFailure');
  },

  clean(state) {
    state.user = {};
    state.company = [];
    state.module = [];
    state.clientParent = [];
    state.filter = {};
    state.list = [];
    state.listS = [];
    state.result = false;
    state.message = null;
    state.supplier = []
    //console.log('clean');
  },

}

function encryptHash(h) {
  let _enc = CryptoJS.AES.encrypt('', '', { mode: CryptoJS.mode.CBC });
  h.Key = _enc.key.toString().substring(0, 32);
  h.IV = _enc.iv.toString().substring(0, 16);

  _enc = CryptoJS.AES.encrypt(
    h.Current,
    CryptoJS.enc.Utf8.parse(h.Key),
    {
      iv: CryptoJS.enc.Utf8.parse(h.IV),
      mode: CryptoJS.mode.CBC,
    }
  );
  h.Current = _enc.toString();

  _enc = CryptoJS.AES.encrypt(
    h.New,
    CryptoJS.enc.Utf8.parse(h.Key),
    {
      iv: CryptoJS.enc.Utf8.parse(h.IV),
      mode: CryptoJS.mode.CBC,
    }
  );
  h.New = _enc.toString();

  return h;
}

export const user = {
  namespaced: true,
  state,
  actions,
  mutations,
}