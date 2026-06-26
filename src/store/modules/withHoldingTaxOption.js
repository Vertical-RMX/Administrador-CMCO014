import axios from 'axios';
import i18n from "@/plugins/i18n";
import common from "@/mixins/common";

const axiosConfig = { headers: { 'Content-Type': 'application/json;charset=UTF-8', } };

const state = {
  company: {},
  filter: { Code: null, Active: null },
  list: [],
  listS: [],
  result: false,
  message: null,
}

const actions = {

  new({ commit }) {
    commit('newRequest');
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
      .post(`${process.env.VUE_APP_API_URL}api/WithHoldingTaxOption`, JSON.stringify(request), axiosConfig)
      .then((response) => {
        if (process.env.VUE_APP_API_DEBUG == 1) console.log(response.data);
        if (response.data.Result) commit('viewAllSuccess', response.data);
        else commit('viewAllFailure', response.data);
        this.dispatch('loading/hide');
      })
      .catch((e) => {
        commit('viewAllFailure', e);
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
      .post(`${process.env.VUE_APP_API_URL}api/WithHoldingTaxOption`, JSON.stringify(request), axiosConfig)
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
    state.company = {};
    state.result = false;
    state.message = null;
    //console.log('newRequest');
  },

  viewAllRequest(state, filter) {
    state.company = {};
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
    // console.log('viewAllSuccess');
    // console.log(data);
  },

  viewAllFailure(state, e) {
    console.log(e);//don't comment
    state.message = e.message;
    //console.log('viewAllFailure');
  },

  listAllRequest(state) {
    state.listS = [];
    state.result = false;
    state.message = null;
    //console.log('listAllRequest');
  },

  listAllSuccess(state, data) {
    state.listS = common.sortBy(data.ListS, 'text');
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
    state.company = {};
    state.filter = {};
    state.list = [];
    state.listS = [];
    state.result = false;
    state.message = null;
    //console.log('clean');
  },

}

export const withHoldingTaxOption = {
  namespaced: true,
  state,
  actions,
  mutations,
}