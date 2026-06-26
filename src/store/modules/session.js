import { router } from '@/router';
import axios from 'axios';
import moment from "moment";
import i18n from "@/plugins/i18n";
import common from "@/mixins/common";
import CryptoJS from "crypto-js";

var Buffer = require('buffer/').Buffer

const axiosConfig = { headers: { 'Content-Type': 'application/json;charset=UTF-8' } };

const state = {
  isLogged: false,
  isRecovery: false,
  id: null,
  lang: navigator.language.split('-')[0],
  token: {},
  user: {},
  recovery: {},
  menu: { drawer: true, mini: true, menus: [] },

  session: {},
  filter: {
    Id: null,
    StartDate: null,
    EndDate: null,
    SiteId: null,
    ModuleId: null,
    UserId: null,
    SessionId: null,
    RoleId: null,
    CompanyId: null,
    ClientParentId: null,
    ClientChildId: null,
    Language: null,
    HttpHost: null,
    HttpUserAgent: null,
    RemoteAddr: null,
    RequestUri: null,
  },
  list: [],
  total: { active: 0, expired: 0, all: 0 },
  result: false,
  message: null,
}

const actions = {

  start({ state } = {}) {
    switch (router.currentRoute.path) {
      case '/login':
        if (state.token === null || Object.keys(state.token).length === 0) {
          this.dispatch('session/initNew');
        } else if (state.id === undefined || state.id === null) {
          this.dispatch('session/loginInit');
        } else this.dispatch('session/get');
        break;
      case '/recovery':
        this.dispatch('session/initNew');
        break;
      default:
        if (state.id === undefined || state.id === null || state.token === null) this.dispatch('session/logout');
        else this.dispatch('session/get');
        break;
    }
  },

  initNew({ commit } = {}) {
    commit('initNewRequest');
    delete axios.defaults.headers.common['Authorization'];
    delete axios.defaults.headers.common['SessionId'];

    let request = new URLSearchParams();
    request.append('username', `${getBaseCS('Usr')}`); //request.append('username', `${process.env.VUE_APP_API_USR}`);
    request.append('password', new Buffer(`${getBaseCS('Pwd')}`, 'base64').toString('binary')); //request.append('password', new Buffer(`${process.env.VUE_APP_API_PWD}`, 'base64').toString('binary'));
    request.append('grant_type', 'password');
    if (process.env.VUE_APP_API_DEBUG == 1) console.log(request);

    return axios
      .post(`${process.env.VUE_APP_API_URL}Token`, request)
      .then((response) => {
        if (process.env.VUE_APP_API_DEBUG == 1) console.log(response.data);
        commit('initNewSuccess', response.data);
        this.dispatch('session/loginInit');
      })
      .catch((e) => {
        commit('initNewFailure', e);
        this.dispatch('loading/hide');
      })
  },

  loginInit({ commit, state } = {}) {
    commit('loginInitRequest');

    let request = new Object();
    request.ActionId = 11;
    request.Language = state.lang;
    if (process.env.VUE_APP_API_DEBUG == 1) console.log(request);

    return axios
      .post(`${process.env.VUE_APP_API_URL}api/session`, JSON.stringify(request), axiosConfig)
      .then((response) => {
        if (process.env.VUE_APP_API_DEBUG == 1) console.log(response.data);
        if (response.data.Result) {
          commit('loginInitSuccess', response.data);
          this.dispatch("profile/view");
          if (common.equal(router.currentRoute.path, '/recovery')) {
            this.dispatch('session/recovery', { id: router.currentRoute.query.id });
          } else this.dispatch('loading/hide');
        } else {
          commit('loginInitFailure', response.data);
          this.dispatch('loading/hide');
        }
      })
      .catch((e) => {
        commit('loginInitFailure', e);
        this.dispatch('loading/hide');
      })
  },

  login({ commit }, { id, password } = {}) {
    commit('loginRequest');
    this.dispatch('loading/show');
    delete axios.defaults.headers.common['Authorization'];

    let request = new URLSearchParams();
    request.append('username', id);
    request.append('password', password);
    request.append('grant_type', 'password');
    if (process.env.VUE_APP_API_DEBUG == 1) console.log(request);

    return axios
      .post(`${process.env.VUE_APP_API_URL}Token`, request)
      .then((response) => {
        if (process.env.VUE_APP_API_DEBUG == 1) console.log(response.data);
        commit('loginSuccess', response.data);
        this.dispatch('session/logged');
      })
      .catch((e) => {
        commit('loginFailure', e);
        this.dispatch('loading/hide');
      })
  },

  logged({ commit, state } = {}) {
    commit('loggedRequest');

    let request = new Object();
    request.ActionId = 31;
    request.Language = state.lang;
    if (process.env.VUE_APP_API_DEBUG == 1) console.log(request);

    return axios
      .post(`${process.env.VUE_APP_API_URL}api/session`, JSON.stringify(request), axiosConfig)
      .then((response) => {
        if (process.env.VUE_APP_API_DEBUG == 1) console.log(response.data);
        this.dispatch('loading/hide');
        if (!response.data.Result) {
          commit('loggedFailure', { message: response.data.Message });
          return;
        }

        commit('loggedSuccess', response.data);

        // eslint-disable-next-line no-unused-vars
        router.push('/').catch(e => { });
      })
      .catch((e) => {
        commit('loggedFailure', e);
        this.dispatch('loading/hide');
      })
  },

  get({ commit, state } = {}) {
    commit('getRequest');

    let request = new Object();
    request.ActionId = 21;
    request.Language = state.lang;
    if (process.env.VUE_APP_API_DEBUG == 1) console.log(request);

    return axios
      .post(`${process.env.VUE_APP_API_URL}api/session`, JSON.stringify(request), axiosConfig)
      .then((response) => {
        if (process.env.VUE_APP_API_DEBUG == 1) console.log(response.data);
        if (response.data.Result) {
          commit('getSuccess', response.data);
          this.dispatch('loading/hide');
        } else {
          commit('getFailure');
          this.dispatch('session/logout');
          this.dispatch('loading/hide');
        }
      })
      .catch((e) => {
        commit('getFailure', e);
        this.dispatch('session/logout');
        this.dispatch('loading/hide');
      })
  },

  logout({ commit, state } = {}) {
    commit('logoutRequest');
    this.dispatch('loading/show');

    if (state.id === undefined || state.id === null) {
      this.dispatch('session/clean');
      // eslint-disable-next-line no-unused-vars
      router.push('/login').catch(e => { });
    }

    let request = new Object();
    request.ActionId = 41;
    request.Language = state.lang;
    if (process.env.VUE_APP_API_DEBUG == 1) console.log(request);

    return axios
      .post(`${process.env.VUE_APP_API_URL}api/session`, JSON.stringify(request), axiosConfig)
      .then(() => {
        //.then((response) => {
        //console.log(response.data);
        this.dispatch('session/clean');
        // eslint-disable-next-line no-unused-vars
        router.push('/login').catch(e => { });
      })
      .catch((e) => {
        this.dispatch('session/clean', e);
        // eslint-disable-next-line no-unused-vars
        router.push('/login').catch(e => { });
      })
  },

  recovery({ commit }, { id } = {}) {
    let request = new Object();
    request.ActionId = 22;
    request.Language = i18n.locale;
    request.Token = { Id: id };
    if (process.env.VUE_APP_API_DEBUG == 1) console.log(request);

    return axios
      .post(`${process.env.VUE_APP_API_URL}api/user`, JSON.stringify(request), axiosConfig)
      .then((response) => {
        if (process.env.VUE_APP_API_DEBUG == 1) console.log(response.data);
        if (response.data.Result) {
          if (!common.isEmpty(response.data.Token.UserName) && !common.isEmpty(response.data.Token.Hash)) {
            commit('recoverySuccess', response.data);
            this.dispatch('session/login', { id: response.data.Token.UserName, password: response.data.Token.Hash })
          } else {
            commit('recoveryFailure', { message: response.data.Message });
            // eslint-disable-next-line no-unused-vars
            router.push('/login').catch(e => { });
          }
        } else {
          commit('recoveryFailure', { message: response.data.Message });
          // eslint-disable-next-line no-unused-vars
          router.push('/login').catch(e => { });
        }
      })
      .catch((e) => {
        commit('recoveryFailure', e);
      })
  },

  updLang({ commit }, { lang } = {}) {
    commit('updLang', lang);
  },

  menuInit({ commit } = {}) {
    commit('menuInit');
  },

  setDefaultAuthHeaders({ commit } = {}) {
    commit('getRequest');
  },

  updUserForceChangePassword({ commit } = {}) {
    commit('updUserForceChangePassword');
  },

  updUserForceAgreementAccept({ commit } = {}) {
    commit('updUserForceAgreementAccept');
  },

  clean({ commit } = {}) {
    this.dispatch('alert/clean');
    this.dispatch('site/clean');
    this.dispatch('event/clean');
    this.dispatch('error/clean');
    this.dispatch('client/clean');
    this.dispatch('user/clean');
    this.dispatch('role/clean');
    this.dispatch('module/clean');
    this.dispatch('company/clean');
    this.dispatch('profile/clean');
    commit('cleanSession');
    commit('clean');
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
      .post(`${process.env.VUE_APP_API_URL}api/session`, JSON.stringify(request), axiosConfig)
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

  view({ commit }, { session } = {}) {
    commit('viewRequest');
    this.dispatch('loading/show');

    let request = new Object();
    request.ActionId = 21;
    request.Language = i18n.locale;
    request.Session = session;
    if (process.env.VUE_APP_API_DEBUG == 1) console.log(request);

    return axios
      .post(`${process.env.VUE_APP_API_URL}api/session`, JSON.stringify(request), axiosConfig)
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

  delete({ commit }, { session } = {}) {
    commit('deleteRequest');
    this.dispatch('loading/show');

    let request = new Object();
    request.ActionId = 41;
    request.Language = i18n.locale;
    request.Session = session;
    if (process.env.VUE_APP_API_DEBUG == 1) console.log(request);

    return axios
      .post(`${process.env.VUE_APP_API_URL}api/session`, JSON.stringify(request), axiosConfig)
      .then((response) => {
        if (process.env.VUE_APP_API_DEBUG == 1) console.log(response.data);
        if (response.data.Result) {
          commit('deleteSuccess', response.data);
          this.dispatch('alert/show', { type: 'success', message: i18n.t("confirmDelete") }, { root: true });
        } else {
          commit('deleteFailure', response.data);
        }
        this.dispatch('loading/hide');
      })
      .catch((e) => {
        commit('deleteFailure', e);
        this.dispatch('alert/show', { type: 'error', message: e.message }, e);
        this.dispatch('loading/hide');
      })
  },

  cleanSession({ commit } = {}) {
    commit('cleanSession');
  },

}

const mutations = {

  initNewRequest(state) {
    state.isLogged = false;
    state.isRecovery = false;
    state.id = null;
    state.message = null;
    state.user = {};
    state.recovery = {};
    state.menu.menus = [];
    //console.log('initNewRequest');
  },

  initNewSuccess(state, data) {
    state.isLogged = false;
    state.id = '';
    state.message = null;
    state.token = data;
    setDefaultAuthHeaders(state);
    //console.log('initNewSuccess');
  },

  initNewFailure(state, e) {
    console.log(e);//don't comment
    state.isLogged = false;
    state.id = null;
    state.message = 'mainLoginErrorSession';
    state.user = {};
    state.menu.menus = [];
    //console.log('initNewFailure');
  },

  loginInitRequest(state) {
    state.id = '';
    state.message = null;
    state.user = {};
    state.menu.menus = [];
    setDefaultAuthHeaders(state);
    //console.log('loginInitRequest');
  },

  loginInitSuccess(state, data) {
    state.isLogged = false;
    state.id = data.Session.Id;
    state.message = null;
    state.user = data.User;
    setDefaultAuthHeaders(state);
    //console.log('loginInitSuccess');
  },

  loginInitFailure(state, e) {
    console.log(e);//don't comment
    state.isLogged = false;
    state.message = (!common.isEmpty(e.message) ? e.message : "mainLoginErrorDefault");
    state.user = {};
    state.menu.menus = [];
    //console.log('loginInitFailure');
  },

  loginRequest(state) {
    state.isLogged = false;
    state.message = null;
    state.user = {};
    state.menu.menus = [];
    //console.log('loginRequest');
  },

  loginSuccess(state, data) {
    state.isLogged = false;
    state.message = null;
    state.token = data;
    setDefaultAuthHeaders(state);
    //console.log('loginSuccess');
  },

  loginFailure(state, e) {
    console.log(e);//don't comment
    state.isLogged = false;
    state.message = 'mainLoginErrorDefault';
    state.user = {};
    state.menu.menus = [];
    //console.log('loginFailure');
  },

  loggedRequest(state) {
    state.isLogged = false;
    state.message = null;
    state.user = {};
    state.menu.menus = [];
    //console.log('loggedRequest');
  },

  loggedSuccess(state, data) {
    state.isLogged = true;
    state.message = null;
    state.user = data.User;
    state.menu.menus = i18n.t("mainNavMenu");
    //console.log('loggedSuccess');
  },

  loggedFailure(state, e) {
    console.log(e);//don't comment
    state.isLogged = false;
    state.message = 'mainLoginErrorDefault';
    state.user = {};
    state.menu.menus = [];
    //console.log('loggedFailure');
  },

  getRequest(state) {
    setDefaultAuthHeaders(state);
    //console.log('getRequest');
  },

  getSuccess(state, data) {
    state.user = data.User;
    //console.log('getSuccess');
  },

  getFailure(state, e) {
    console.log(e);//don't comment
    state.isLogged = false;
    state.user = {};
    state.menu.menus = [];
    //console.log('getFailure');
  },

  logoutRequest() {
    state.user = {};
    //console.log('logoutRequest');
  },

  recoverySuccess(state, data) {
    state.isRecovery = true;
    state.recovery = data.Token;
    //console.log('recoverySuccess');
  },

  recoveryFailure(state, e) {
    console.log(e);//don't comment
    state.isRecovery = false;
    state.message = (!common.isEmpty(e.message) ? e.message : null);
    //console.log('recoveryFailure');
  },

  updLang(state, lang) {
    state.lang = lang;
    state.menu.menus = i18n.t("mainNavMenu");
    //console.log('updLang');
  },

  menuInit(state) {
    state.menu.drawer = true;
    state.menu.mini = true;
    //console.log('menuInit');
  },

  updUserForceChangePassword(state) {
    state.isRecovery = false;
    state.recovery = {};
    state.user.ForcePasswordChange = false;
    //console.log('updUserForceChangePassword');
  },

  updUserForceAgreementAccept(state) {
    state.user.ForceAgreementAccept = false;
    //console.log('updUserForceAgreementAccept');
  },

  clean(state) {
    state.isLogged = false;
    state.isRecovery = false;
    state.id = null;
    state.message = null;
    state.token = null;
    state.user = {};
    state.recovery = {};
    state.menu.menus = [];
    //console.log('clean');
  },

  viewAllRequest(state, filter) {
    state.session = {};
    if (common.isEmpty(filter.StartDate) || common.isEmpty(filter.EndDate)) {
      state.filter.StartDate = moment().startOf('day').format();
      state.filter.EndDate = moment().endOf('day').format();
    } else state.filter = filter;
    state.list = [];
    state.result = false;
    state.message = null;
    //console.log('viewAllRequest');
  },

  viewAllSuccess(state, data) {
    state.total = { active: 0, expired: 0, all: 0 };
    let _now = moment();
    data.List.forEach((s) => {
      if (moment(s.ExpiredDate).diff(_now) >= 0) {
        s.Active = true;
        state.total.active++;
      } else {
        s.Active = false;
        state.total.expired++;
      }
      state.total.all++;
    });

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
    state.session = {};
    state.result = false;
    state.message = null;
    //console.log('viewRequest');
  },

  viewSuccess(state, data) {
    state.session = data.Session;
    state.result = data.Result;
    state.message = data.Message;
    //console.log('viewSuccess');
  },

  viewFailure(state, e) {
    console.log(e);//don't comment
    state.message = e.message;
    //console.log('viewFailure');
  },

  deleteRequest(state) {
    state.result = false;
    state.message = null;
    //console.log('deleteRequest');
  },

  deleteSuccess(state, data) {
    state.session = {};
    state.result = data.Result;
    state.message = data.Message;
    //console.log('deleteSuccess');
  },

  deleteFailure(state, e) {
    console.log(e);//don't comment
    state.message = e.message;
    //console.log('deleteFailure');
  },

  cleanSession(state) {
    state.session = {};
    state.filter = {};
    state.list = [];
    state.total = {};
    state.result = false;
    state.message = null;
    //console.log('cleanSession');
  },
}

function setDefaultAuthHeaders(state) {
  if (state.token !== null && Object.keys(state.token).length !== 0)
    axios.defaults.headers.common.Authorization = state.token.token_type + ' ' + state.token.access_token; //Idiaz >> 15/02/2023 >> Se actualiza main_token por access_token
  if (state.id !== undefined && state.id !== null)
    axios.defaults.headers.SessionId = state.id;
}

function getBaseCS(p) {
  let _wa = CryptoJS.enc.Hex.parse(`${process.env.VUE_APP_API_CS}`);
  let _cs = JSON.parse(_wa.toString(CryptoJS.enc.Utf8));
  let _dec = null;

  switch (p) {
    case 'Usr': case 'Pwd':
      _dec = CryptoJS.AES.decrypt(_cs[p], CryptoJS.enc.Utf8.parse(_cs.Key), {
        iv: CryptoJS.enc.Utf8.parse(_cs.IV),
        mode: CryptoJS.mode.CBC,
      });
      return _dec.toString(CryptoJS.enc.Utf8);
    default:
      return _cs[p];
  }
}

export const session = {
  namespaced: true,
  state,
  mutations,
  actions,
}