import axios from 'axios';
import i18n from "@/plugins/i18n";

const axiosConfig = { headers: { 'Content-Type': 'application/json;charset=UTF-8', } };

const state = {
  role: {},
  company: [],
  filter: { Code: null, Active: null, CompanyId: null },
  list: [],
  listS: [],
  result: false,
  message: null,
}

const actions = {

  new({ commit }) {
    commit('newRequest');
  },

  insert({ commit }, { role, company } = {}) {
    commit('insertRequest');
    this.dispatch('loading/show');

    let request = new Object();
    request.ActionId = 11;
    request.Language = i18n.locale;
    request.Role = role;
    request.Company = company;
    if (process.env.VUE_APP_API_DEBUG == 1) console.log(request);

    return axios
      .post(`${process.env.VUE_APP_API_URL}api/role`, JSON.stringify(request), axiosConfig)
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
    request.Filter = state.filter;
    if (process.env.VUE_APP_API_DEBUG == 1) console.log(request);

    return axios
      .post(`${process.env.VUE_APP_API_URL}api/role`, JSON.stringify(request), axiosConfig)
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

  view({ commit }, { role } = {}) {
    commit('viewRequest');
    this.dispatch('loading/show');

    let request = new Object();
    request.ActionId = 21;
    request.Language = i18n.locale;
    request.Role = role;
    if (process.env.VUE_APP_API_DEBUG == 1) console.log(request);

    return axios
      .post(`${process.env.VUE_APP_API_URL}api/role`, JSON.stringify(request), axiosConfig)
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

  update({ commit }, { role, company } = {}) {
    commit('updateRequest');
    this.dispatch('loading/show');

    let request = new Object();
    request.ActionId = 31;
    request.Language = i18n.locale;
    request.Role = role;
    request.Company = company;
    if (process.env.VUE_APP_API_DEBUG == 1) console.log(request);

    return axios
      .post(`${process.env.VUE_APP_API_URL}api/role`, JSON.stringify(request), axiosConfig)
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
      })
  },

  delete({ commit }, { role } = {}) {
    commit('deleteRequest');
    this.dispatch('loading/show');

    let request = new Object();
    request.ActionId = 41;
    request.Language = i18n.locale;
    request.Role = role;
    if (process.env.VUE_APP_API_DEBUG == 1) console.log(request);

    return axios
      .post(`${process.env.VUE_APP_API_URL}api/role`, JSON.stringify(request), axiosConfig)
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
      .post(`${process.env.VUE_APP_API_URL}api/role`, JSON.stringify(request), axiosConfig)
      .then((response) => {
        if (process.env.VUE_APP_API_DEBUG == 1) console.log(response.data);
        if (response.data.Result) commit('listAllSuccess', response.data);
        else commit('listAllFailure', response.data);
      })
      .catch((e) => {
        commit('listAllFailure', e);
      })
  },

  clean({ commit } = {}) {
    commit('clean');
  },

}

const mutations = {

  newRequest(state) {
    state.role = {};
    state.company = [];
    state.result = false;
    state.message = null;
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
    state.role = {};
    state.company = [];
    state.filter = filter;
    state.list = [];
    state.result = false;
    state.message = null;
    //console.log('viewAllRequest');
  },

  viewAllSuccess(state, data) {
    state.list = data.List;
    state.result = data.Result;
    state.message = data.Message;
    //console.log('viewAllSuccess');
  },

  viewAllFailure(state, e) {
    console.log(e);//don't comment
    state.message = e.message;
    //console.log('viewAllFailure');
  },

  viewRequest(state) {
    state.role = {};
    state.company = [];
    state.result = false;
    state.message = null;
    //console.log('viewRequest');
  },

  viewSuccess(state, data) {
    state.role = data.Role;
    state.company = data.Company;
    state.result = data.Result;
    state.message = data.Message;
    //console.log('viewSuccess');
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
    state.role = {};
    state.company = [];
    state.result = data.Result;
    state.message = data.Message;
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
    state.role = {};
    state.company = [];
    state.result = data.Result;
    state.message = data.Message;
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

  clean(state) {
    state.role = {};
    state.company = [];
    state.filter = {};
    state.list = [];
    state.listS = [];
    state.result = false;
    state.message = null;
    //console.log('clean');
  },

}

export const role = {
  namespaced: true,
  state,
  actions,
  mutations,
}