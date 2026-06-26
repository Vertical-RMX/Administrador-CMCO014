import axios from 'axios';
import i18n from "@/plugins/i18n";
import common from '@/mixins/common';

const axiosConfig = { headers: { 'Content-Type': 'application/json;charset=UTF-8', } };

const _client = { Id: null, Code: null, Name: null, Active: false, CompanyId: null, ParentId: null, ChildId: null, TypeId: 0 }

const state = {
  client: {},
  parentId: null,
  companyId: null,
  filter: { Code: null, Name: null, Active: null, CompanyId: null, ParentId: null },
  list: [],
  listS: [],
  listPS: [],
  result: false,
  message: null,
}

const actions = {

  new({ commit }) {
    commit('newRequest');
  },

  insert({ commit }, { client } = {}) {
    this.dispatch('loading/show');
    commit('insertRequest');

    let request = new Object();
    request.ActionId = 11;
    request.Language = i18n.locale;
    request.CompanyId = client.CompanyId;
    switch (client.TypeId) {
      case 1:
        request.ClientParent = client.Parent;
        break;
      case 2:
        request.ClientChild = client.Child;
        request.ParentId = client.ParentId;
        break;
    }
    if (process.env.VUE_APP_API_DEBUG == 1) console.log(request);

    return axios
      .post(`${process.env.VUE_APP_API_URL}api/client`, JSON.stringify(request), axiosConfig)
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
    if (process.env.VUE_APP_API_DEBUG == 1) console.log(axios.defaults.headers);

    return axios
      .post(`${process.env.VUE_APP_API_URL}api/client`, JSON.stringify(request), axiosConfig)
      .then(async (response) => {
        if (process.env.VUE_APP_API_DEBUG == 1) console.log(response.data);
        if (response.data.Result) {
          await this.dispatch('client/listAll', { filter: filter });
          commit('viewAllSuccess', response.data);
        } else commit('viewAllFailure', response.data);
        this.dispatch('loading/hide');
      })
      .catch((e) => {
        commit('viewAllFailure', e);
        this.dispatch('loading/hide');
      })
  },

  view({ commit }, { client } = {}) {
    commit('viewRequest');
    this.dispatch('loading/show');

    let request = new Object();
    request.ActionId = 21;
    request.Language = i18n.locale;
    request.CompanyId = client.CompanyId;
    switch (client.TypeId) {
      case 1:
        request.ClientParent = client.Parent;
        break;
      case 2:
        request.ClientChild = client.Child;
        request.ParentId = client.ParentId;
        break;
    }
    if (process.env.VUE_APP_API_DEBUG == 1) console.log(request);

    return axios
      .post(`${process.env.VUE_APP_API_URL}api/client`, JSON.stringify(request), axiosConfig)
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

  update({ commit }, { client } = {}) {
    commit('updateRequest');
    this.dispatch('loading/show');

    let request = new Object();
    request.ActionId = 31;
    request.Language = i18n.locale;
    request.CompanyId = client.CompanyId;
    switch (client.TypeId) {
      case 1:
        request.ClientParent = client.Parent;
        break;
      case 2:
        request.ClientChild = client.Child;
        request.ParentId = client.ParentId;
        break;
    }
    if (process.env.VUE_APP_API_DEBUG == 1) console.log(request);

    return axios
      .post(`${process.env.VUE_APP_API_URL}api/client`, JSON.stringify(request), axiosConfig)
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

  delete({ commit }, { client } = {}) {
    commit('deleteRequest');
    this.dispatch('loading/show');

    let request = new Object();
    request.ActionId = 41;
    request.Language = i18n.locale;
    request.CompanyId = client.CompanyId;
    switch (client.TypeId) {
      case 1:
        request.ClientParent = client.Parent;
        break;
      case 2:
        request.ClientChild = client.Child;
        request.ParentId = client.ParentId;
        break;
    }
    if (process.env.VUE_APP_API_DEBUG == 1) console.log(request);

    return axios
      .post(`${process.env.VUE_APP_API_URL}api/client`, JSON.stringify(request), axiosConfig)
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
    if (process.env.VUE_APP_API_DEBUG == 1) console.log(axios.defaults.headers);
    if (process.env.VUE_APP_API_DEBUG == 1) console.log(request);

    return axios
      .post(`${process.env.VUE_APP_API_URL}api/client`, JSON.stringify(request), axiosConfig)
      .then((response) => {
        if (process.env.VUE_APP_API_DEBUG == 1) console.log(response.data);
        if (response.data.Result) commit('listAllSuccess', response.data);
        else commit('listAllFailure', response.data);
      })
      .catch((e) => {
        commit('listAllFailure', e);
      })
  },

  listParentAll({ commit }, { filter } = {}) {
    commit('listParentAllRequest', filter);

    let request = new Object();
    request.ActionId = 20;
    request.Language = i18n.locale;
    request.Filter = filter;
    if (process.env.VUE_APP_API_DEBUG == 1) console.log(request);
    if (process.env.VUE_APP_API_DEBUG == 1) console.log(axios.defaults.headers);

    return axios
      .post(`${process.env.VUE_APP_API_URL}api/client`, JSON.stringify(request), axiosConfig)
      .then(async (response) => {
        if (process.env.VUE_APP_API_DEBUG == 1) console.log(response.data);
        if (response.data.Result) {
          await this.dispatch('client/listAll', { filter: filter });
          commit('listParentAllSuccess', response.data);
        } else commit('listParentAllFailure', response.data);
      })
      .catch((e) => {
        commit('listParentAllFailure', e);
      })
  },

  clean({ commit } = {}) {
    commit('clean');
  },

}

const mutations = {

  newRequest(state) {
    state.client = { ..._client };
    state.client.TypeId = 1;
    state.parentId = null;
    state.companyId = null;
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
    state.filter = filter;
    state.list = [];
    state.result = false;
    state.message = null;
    //console.log('viewAllRequest');
  },

  viewAllSuccess(state, data) {
    if (common.isEmpty(data.List)) return;
    state.list = [];

    data.List.forEach((c) => {
      if (common.isEmpty(c.Code)) return;
      let _typeId = !common.isEmpty(c.ParentId) ? 2 : 1;

      let _clientParent = { Id: null, Code: null, Name: null }
      if (common.equal(_typeId, 2)) {
        let _cpi = state.listS.findIndex((cp) => common.equal(cp.value, c.ParentId))
        if (!common.equal(_cpi, -1)) {
          _clientParent.Id = state.listS[_cpi].value;
          _clientParent.Code = state.listS[_cpi].text.split(' - ')[0];
          _clientParent.Name = state.listS[_cpi].text.split(' - ')[1];
        }
      }

      state.list.push({
        TypeId: _typeId,
        Id: common.equal(_typeId, 1) ? c.Id : _clientParent.Id,
        Code: common.equal(_typeId, 1) ? String(common.integer(c.Code)) : _clientParent.Code,
        Name: common.equal(_typeId, 1) ? c.Name : _clientParent.Name,
        ChildId: common.equal(_typeId, 2) ? c.Id : null,
        ChildCode: common.equal(_typeId, 2) ? String(common.integer(c.Code)) : null,
        ChildName: common.equal(_typeId, 2) ? c.Name : null,
        Active: c.Active,
        CompanyId: c.CompanyId,
        ParentId: c.ParentId,
        ModifiedBy: c.ModifiedBy,
        ModifiedDate: c.ModifiedDate,
      });
    });

    state.list = common.sortBy(state.list, "Code");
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
    state.client = { ..._client };
    state.client.TypeId = 1;
    state.parentId = null;
    state.companyId = null;
    state.result = false;
    state.message = null;
    //console.log('viewRequest');
  },

  viewSuccess(state, data) {
    state.client = !common.isEmpty(data.ClientChild) && !common.isEmpty(data.ClientChild.Id) ? data.ClientChild : data.ClientParent;
    state.client.TypeId = !common.isEmpty(data.ClientChild) && !common.isEmpty(data.ClientChild.Id) ? 2 : 1;
    state.client.CompanyId = data.CompanyId;
    state.client.ParentId = data.ParentId;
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
    state.typeId = 0;
    state.clientParent = {};
    state.clientChild = {};
    state.companyId = null;
    state.parentId = null;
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
    state.typeId = 0;
    state.clientParent = {};
    state.clientChild = {};
    state.companyId = null;
    state.parentId = null;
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
    state.listS = [];
    data.ListS.forEach((l) => {
      state.listS.push({
        value: l.value,
        text: common.integer(l.text.split(" - ")[0]) + " - " + l.text.split(" - ")[1],
      });
    });

    if (!common.isEmpty(state.listS)) state.listS = common.sortBy(state.listS, "text");
    state.result = data.Result;
    state.message = data.Message;
    //console.log('listAllSuccess');
  },

  listAllFailure(state, e) {
    console.log(e);//don't comment
    state.message = e.message;
    //console.log('listAllFailure');
  },

  listParentAllRequest(state, filter) {
    state.filter = filter;
    state.listPS = [];
    state.result = false;
    state.message = null;
    //console.log('listParentAllRequest');
  },

  listParentAllSuccess(state, data) {
    if (common.isEmpty(data.List)) return;
    state.listPS = [];

    data.List.forEach((c) => {
      if (common.isEmpty(c.Code) || !common.isEmpty(c.ParentId)) return;
      let _cpi = state.listS.findIndex((cp) => common.equal(cp.value, c.Id))
      if (!common.equal(_cpi, -1)) state.listPS.push(...[state.listS[_cpi]]);
    });

    if (!common.isEmpty(state.listPS)) state.listPS = common.sortBy(state.listPS, "text");
    state.result = data.Result;
    state.message = data.Message;
    //console.log('listParentAllSuccess');
  },

  listParentAllFailure(state, e) {
    console.log(e);//don't comment
    state.message = e.message;
    //console.log('listParentAllFailure');
  },

  clean(state) {
    state.client = {};
    state.companyId = null;
    state.parentId = null;
    state.filter = {};
    state.list = [];
    state.listS = [];
    state.listPS = [];
    state.result = false;
    state.message = null;
    //console.log('clean');
  },

}

export const client = {
  namespaced: true,
  state,
  actions,
  mutations,
}