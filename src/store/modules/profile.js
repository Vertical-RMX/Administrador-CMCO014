import axios from 'axios';
import i18n from "@/plugins/i18n";

const axiosConfig = { headers: { 'Content-Type': 'application/json;charset=UTF-8', } };

const state = {
  profile: {},
  result: false,
  message: null,
}

const actions = {

  view({ commit }) {
    commit('viewRequest');
    this.dispatch('loading/show');

    let request = new Object();
    request.ActionId = 21;
    request.Language = i18n.locale;
    if (process.env.VUE_APP_API_DEBUG == 1) console.log(request);

    return axios
      .post(`${process.env.VUE_APP_API_URL}api/profile`, JSON.stringify(request), axiosConfig)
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

  update({ commit }, { profile } = {}) {
    commit('updateRequest');
    this.dispatch('loading/show');

    let request = new Object();
    request.ActionId = 31;
    request.Language = i18n.locale;
    request.Profile = profile;
    if (process.env.VUE_APP_API_DEBUG == 1) console.log(request);

    return axios
      .post(`${process.env.VUE_APP_API_URL}api/profile`, JSON.stringify(request), axiosConfig)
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

  clean({ commit } = {}) {
    commit('clean');
  },

}

const mutations = {

  viewRequest(state) {
    state.profile = {};
    state.result = false;
    state.message = null;
    //console.log('viewRequest');
  },

  viewSuccess(state, data) {
    state.profile = data.Profile;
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
    state.profile = data.Profile;
    state.result = data.Result;
    state.message = data.Message;
    //console.log('updateSuccess');
  },

  updateFailure(state, e) {
    console.log(e);//don't comment
    state.message = e.message;
    //console.log('updateFailure');
  },

  clean(state) {
    state.profile = {};
    state.result = false;
    state.message = null;
    //console.log('clean');
  },

}

export const profile = {
  namespaced: true,
  state,
  actions,
  mutations,
}