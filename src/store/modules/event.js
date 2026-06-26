import axios from 'axios';
import moment from "moment";
import i18n from "@/plugins/i18n";
import common from "@/mixins/common";

const axiosConfig = { headers: { 'Content-Type': 'application/json;charset=UTF-8', } };

const state = {
  event: {},
  filter: {
    StartDate: null,
    EndDate: null,
    SiteId: null,
    ActionId: null,
    ModuleId: null,
    ReferenceId: null,
    Reference: null,
    UserId: null,
    SessionId: null,
    Language: null,
    HttpHost: null,
    HttpUserAgent: null,
    RemoteAddr: null,
    RequestUri: null,
  },
  list: [],
  result: false,
  message: null,
}

const actions = {

  viewAll({ commit }, { filter } = {}) {
    commit('viewAllRequest', filter);
    this.dispatch('loading/show');

    let request = new Object();
    request.ActionId = 20;
    request.Language = i18n.locale;
    request.Filter = filter;
    if (process.env.VUE_APP_API_DEBUG == 1) console.log(request);

    return axios
      .post(`${process.env.VUE_APP_API_URL}api/event`, JSON.stringify(request), axiosConfig)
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

  view({ commit }, { event } = {}) {
    commit('viewRequest');
    this.dispatch('loading/show');

    let request = new Object();
    request.ActionId = 21;
    request.Language = i18n.locale;
    request.Event = event;
    if (process.env.VUE_APP_API_DEBUG == 1) console.log(request);

    return axios
      .post(`${process.env.VUE_APP_API_URL}api/event`, JSON.stringify(request), axiosConfig)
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

  clean({ commit } = {}) {
    commit('clean');
  },

}

const mutations = {

  viewAllRequest(state, filter) {
    state.event = {};
    if (common.isEmpty(filter.ReferenceId) && common.isEmpty(filter.StartDate) || common.isEmpty(filter.EndDate)) {
      state.filter.StartDate = moment().startOf('day').format();
      state.filter.EndDate = moment().endOf('day').format();
    } else state.filter = filter;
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
    state.event = {};
    state.result = false;
    state.message = null;
    //console.log('viewRequest');
  },

  viewSuccess(state, data) {
    state.event = data.Event;
    state.result = data.Result;
    state.message = data.Message;
    //console.log('viewSuccess');
  },

  viewFailure(state, e) {
    console.log(e);//don't comment
    state.message = e.message;
    //console.log('viewFailure');
  },

  clean(state) {
    state.event = {};
    state.filter = {};
    state.list = [];
    state.result = false;
    state.message = null;
    //console.log('clean');
  },

}

export const event = {
  namespaced: true,
  state,
  actions,
  mutations,
}