const state = {
  show: false,
  type: null,
  message: null,
  color: null,
  icon: null,
  timeout: null,
  stop: false
}

const actions = {

  show({ commit }, data) {
    commit('show', data);
    this.dispatch('loading/hide');
  },

  clean({ commit }) {
    commit('clean');
    this.dispatch('loading/hide');
  },

}

const mutations = {

  show(state, data) {
    state.show = true;
    state.type = data.type;
    state.message = data.message;
    switch (state.type) {
      case 'success': state.icon = 'mdi-check-circle'; break;
      case 'warning': state.icon = 'mdi-alert'; break;
      case 'error': state.icon = 'mdi-shield-alert'; break;
      default: state.icon = 'mdi-message'; break;
    }
    state.timeout = data.stop ? -1 : (data.timeout != null ? data.timeout : 5000);
    //console.log('show');
  },

  clean(state) {
    state.show = false;
    state.type = null;
    state.message = null;
    state.color = null;
    state.icon = null;
    state.timeout = null;
    state.stop = false;
    //console.log('clean');
  },

}

export const alert = {
  namespaced: true,
  state,
  actions,
  mutations,
}