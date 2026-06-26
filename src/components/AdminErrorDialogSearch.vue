<template>
  <v-dialog v-model="show" persistent width="1000" class="elevation-0">
    <v-card>
      <v-toolbar color="primary" dark>
        <v-toolbar-title>{{ $t("dialogSearchTitle") }}</v-toolbar-title>
        <v-spacer></v-spacer>
        <v-btn icon @click="cancel">
          <v-icon>mdi-close</v-icon>
        </v-btn>
      </v-toolbar>
      <v-card-text class="pt-8">
        <v-row>
          <v-col cols="12" md="3">
            <v-menu
              ref="menu"
              v-model="datePickerStart"
              transition="scale-transition"
              offset-y
              min-width="auto"
            >
              <template v-slot:activator="{ on, attrs }">
                <v-text-field
                  :label="$t('dialogSearchLabelStartDate')"
                  v-model="dialogFilter.StartDate"
                  v-bind="attrs"
                  v-on="on"
                  readonly
                  dense
                  maxlength="12"
                  prepend-icon="mdi-calendar"
                  hide-details="auto"
                ></v-text-field>
              </template>
              <v-date-picker
                :locale="lang"
                :max="dialogFilter.EndDate"
                v-model="dialogFilter.StartDate"
                no-title
                scrollable
              >
              </v-date-picker>
            </v-menu>
          </v-col>
          <v-col cols="12" md="3">
            <v-menu
              ref="menu"
              v-model="datePickerEnd"
              transition="scale-transition"
              offset-y
              min-width="auto"
            >
              <template v-slot:activator="{ on, attrs }">
                <v-text-field
                  :label="$t('dialogSearchLabelEndDate')"
                  v-model="dialogFilter.EndDate"
                  v-bind="attrs"
                  v-on="on"
                  readonly
                  dense
                  maxlength="12"
                  prepend-icon="mdi-calendar"
                  hide-details="auto"
                ></v-text-field>
              </template>
              <v-date-picker
                :locale="lang"
                :min="dialogFilter.StartDate"
                v-model="dialogFilter.EndDate"
                no-title
                scrollable
              >
              </v-date-picker>
            </v-menu>
          </v-col>
          <v-col cols="12" md="3">
            <v-autocomplete
              :label="$t('adminLogLabelModuleAdmin')"
              :items="modulesAdmin"
              v-model="dialogFilter.ModuleAdmin"
              prepend-icon="mdi-view-dashboard-variant"
              dense
              hide-details="auto"
            ></v-autocomplete>
          </v-col>
          <v-col cols="12" md="3">
            <v-autocomplete
              :label="$t('adminLogLabelSite')"
              :items="sites"
              v-model="dialogFilter.SiteId"
              prepend-icon="mdi-web"
              dense
              hide-details="auto"
            ></v-autocomplete>
          </v-col>
          <v-col cols="12" md="9">
            <v-autocomplete
              :label="$t('adminLogLabelUser')"
              :items="users"
              v-model="dialogFilter.UserId"
              prepend-icon="mdi-account"
              dense
              hide-details="auto"
            ></v-autocomplete>
          </v-col>
          <v-col cols="12" md="3">
            <v-autocomplete
              :label="$t('adminLogLabelRole')"
              :items="roles"
              v-model="dialogFilter.RoleId"
              prepend-icon="mdi-account-lock"
              dense
              hide-details="auto"
            ></v-autocomplete>
          </v-col>
          <v-col cols="12" md="4">
            <v-autocomplete
              :label="$t('adminLogLabelCompany')"
              :items="companies"
              @change="chgCompany()"
              v-model="dialogFilter.CompanyId"
              prepend-icon="mdi-domain"
              dense
              hide-details="auto"
            ></v-autocomplete>
          </v-col>
          <v-col cols="12" md="4">
            <v-autocomplete
              :label="$t('adminLogLabelClientParent')"
              :items="clientParents"
              @change="chgClientParent()"
              v-model="dialogFilter.ClientParentId"
              prepend-icon="mdi-account-tie"
              dense
              hide-details="auto"
            ></v-autocomplete>
          </v-col>
          <v-col cols="12" md="4">
            <v-autocomplete
              :label="$t('adminLogLabelClientChild')"
              :items="clientChilds"
              v-model="dialogFilter.ClientChildId"
              prepend-icon="mdi-account-multiple"
              dense
              hide-details="auto"
            ></v-autocomplete>
          </v-col>
          <v-col cols="12" md="6">
            <v-autocomplete
              :label="$t('adminLogLabelModule')"
              :items="modules"
              v-model="dialogFilter.ModuleId"
              prepend-icon="mdi-menu"
              dense
              hide-details="auto"
            ></v-autocomplete>
          </v-col>
          <v-col cols="12" md="3">
            <v-autocomplete
              :label="$t('adminLogLabelAction')"
              :items="actions"
              v-model="dialogFilter.ActionId"
              prepend-icon="mdi-book-open-variant"
              dense
              hide-details="auto"
            ></v-autocomplete>
          </v-col>
          <v-col cols="12" md="3">
            <v-autocomplete
              :label="$t('adminLogLabelErrorType')"
              :items="types"
              v-model="dialogFilter.TypeId"
              prepend-icon="mdi-format-list-bulleted-type"
              dense
              hide-details="auto"
            ></v-autocomplete>
          </v-col>
          <v-col cols="12" md="6">
            <v-text-field
              :label="$t('adminLogLabelReference')"
              @keypress="handleKeyPress('str', $event)"
              @paste="handlePaste('str', $event)"
              @keydown.enter.stop.prevent
              v-model="dialogFilter.Reference"
              type="text"
              dense
              maxlength="1024"
              prepend-icon="mdi-note-text-outline"
              hide-details="auto"
            ></v-text-field>
          </v-col>
          <v-col cols="12" md="6">
            <v-text-field
              :label="$t('adminLogLabelSessionId')"
              @keypress="handleKeyPress('str', $event)"
              @paste="handlePaste('str', $event)"
              @keydown.enter.stop.prevent
              v-model="dialogFilter.SessionId"
              type="text"
              dense
              maxlength="128"
              prepend-icon="mdi-key"
              hide-details="auto"
            ></v-text-field>
          </v-col>
          <v-col cols="12" md="4">
            <v-text-field
              :label="$t('adminLogLabelTarget')"
              @keypress="handleKeyPress('str', $event)"
              @paste="handlePaste('str', $event)"
              @keydown.enter.stop.prevent
              v-model="dialogFilter.HttpHost"
              type="text"
              dense
              maxlength="100"
              prepend-icon="mdi-web"
              hide-details="auto"
            ></v-text-field>
          </v-col>
          <v-col cols="12" md="4">
            <v-text-field
              :label="$t('adminLogLabelURI')"
              @keypress="handleKeyPress('str', $event)"
              @paste="handlePaste('str', $event)"
              @keydown.enter.stop.prevent
              v-model="dialogFilter.RequestUri"
              type="text"
              dense
              maxlength="100"
              prepend-icon="mdi-link-variant"
              hide-details="auto"
            ></v-text-field>
          </v-col>
          <v-col cols="12" md="4">
            <v-autocomplete
              :label="$t('adminLogLabelLanguage')"
              :items="langs"
              v-model="dialogFilter.Language"
              prepend-icon="mdi-account-voice"
              dense
              hide-details="auto"
            ></v-autocomplete>
          </v-col>
          <v-col cols="12" md="4">
            <v-text-field
              :label="$t('adminLogLabelRemoteAddr')"
              @keypress="handleKeyPress('str', $event)"
              @paste="handlePaste('str', $event)"
              @keydown.enter.stop.prevent
              v-model="dialogFilter.RemoteAddr"
              type="text"
              dense
              maxlength="128"
              prepend-icon="mdi-ip-network"
              hide-details="auto"
            ></v-text-field>
          </v-col>
          <v-col cols="12" md="8">
            <v-text-field
              :label="$t('adminLogLabelHttpUserAgent')"
              @keypress="handleKeyPress('str', $event)"
              @paste="handlePaste('str', $event)"
              @keydown.enter.stop.prevent
              v-model="dialogFilter.HttpUserAgent"
              type="text"
              dense
              maxlength="255"
              prepend-icon="mdi-application-cog-outline"
              hide-details="auto"
            ></v-text-field>
          </v-col>
        </v-row>
      </v-card-text>
      <v-card-actions style="height: 75px">
        <v-spacer></v-spacer>
        <v-btn
          color="primary"
          elevation="4"
          class="mr-2 pr-4"
          dark
          @click="clean"
          ><v-icon left> mdi-delete-sweep </v-icon>{{ $t("buttonReset") }}
        </v-btn>
        <v-btn color="primary" elevation="4" class="pr-4" dark @click="confirm"
          ><v-icon left> mdi-magnify </v-icon>{{ $t("buttonSearch") }}
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>
import { mapState, mapActions } from "vuex";
import moment from "moment";
import common from "@/mixins/common";
import i18n from "@/plugins/i18n";

export default {
  name: "AdminUserDialogSearch",

  props: {
    visible: Boolean,
  },

  data: () => ({
    dialogFilter: {
      StartDate: null,
      EndDate: null,
      SiteId: null,
      ActionId: null,
      ModuleId: null,
      ReferenceId: null,
      Reference: null,
      UserId: null,
      SessionId: null,
      TypeId: null,
      Language: null,
      HttpHost: null,
      HttpUserAgent: null,
      RemoteAddr: null,
      RequestUri: null,

      ModuleAdmin: null,
      RoleId: null,
      CompanyId: null,
      ClientParentId: null,
      ClientChildId: null,
    },
    datePickerStart: false,
    datePickerEnd: false,
    sites: [],
    users: [],
    modules: [],
    langs: [],

    modulesAdmin: [],
    roles: [],
    companies: [],
    clientParents: [],
    clientChilds: [],
    actions: [],
    types: [],
  }),

  computed: {
    ...mapState({
      lang: (state) => state.session.lang,
      siteList: (state) => state.site.listS,
      userList: (state) => state.user.listS,
      moduleList: (state) => state.module.listS,
      roleList: (state) => state.role.listS,
      companyList: (state) => state.company.listS,
      clientList: (state) => state.client.listS,
      clientListParent: (state) => state.client.listPS,
      filter: (state) => state.error.filter,
    }),

    show: {
      get() {
        return this.visible;
      },
    },
  },

  methods: {
    ...mapActions({
      siteListAll: "site/listAll",
      userListAll: "user/listAll",
      moduleListAll: "module/listAll",
      roleListAll: "role/listAll",
      companyListAll: "company/listAll",
      clientListAll: "client/listAll",
      clientListParentAll: "client/listParentAll",
    }),

    confirm() {
      this.filter.StartDate = moment(this.dialogFilter.StartDate)
        .startOf("day")
        .format();
      this.filter.EndDate = moment(this.dialogFilter.EndDate)
        .endOf("day")
        .format();
      this.filter.SiteId = this.dialogFilter.SiteId;
      this.filter.ActionId = this.dialogFilter.ActionId;
      this.filter.ModuleId = this.dialogFilter.ModuleId;
      this.filter.ReferenceId = this.dialogFilter.ReferenceId;
      this.filter.Reference = this.dialogFilter.Reference;
      this.filter.UserId = this.dialogFilter.UserId;
      this.filter.SessionId = this.dialogFilter.SessionId;
      this.filter.TypeId = this.dialogFilter.TypeId;
      this.filter.Language = this.dialogFilter.Language;
      this.filter.HttpHost = this.dialogFilter.HttpHost;
      this.filter.HttpUserAgent = this.dialogFilter.HttpUserAgent;
      this.filter.RemoteAddr = this.dialogFilter.RemoteAddr;
      this.filter.RequestUri = this.dialogFilter.RequestUri;

      this.filter.ModuleAdmin = this.dialogFilter.ModuleAdmin;
      this.filter.RoleId = this.dialogFilter.RoleId;
      this.filter.CompanyId = this.dialogFilter.CompanyId;
      this.filter.ClientParentId = this.dialogFilter.ClientParentId;
      this.filter.ClientChildId = this.dialogFilter.ClientChildId;

      this.$emit("response", true);
    },

    clean() {
      this.filter.StartDate = null;
      this.filter.EndDate = null;
      this.filter.SiteId = null;
      this.filter.ActionId = null;
      this.filter.ModuleId = null;
      this.filter.ReferenceId = null;
      this.filter.Reference = null;
      this.filter.UserId = null;
      this.filter.SessionId = null;
      this.filter.TypeId = null;
      this.filter.Language = null;
      this.filter.HttpHost = null;
      this.filter.HttpUserAgent = null;
      this.filter.RemoteAddr = null;
      this.filter.RequestUri = null;

      this.filter.ModuleAdmin = null;
      this.filter.RoleId = null;
      this.filter.CompanyId = null;
      this.filter.ClientParentId = null;
      this.filter.ClientChildId = null;
      this.$emit("response", true);
    },

    cancel() {
      this.$emit("response", false);
    },

    async getList() {
      await this.getModuleAdminAll();
      await this.getSiteAll();
      await this.getUserAll();
      await this.getModuleAll();
      await this.getRoleAll();
      await this.getCompanyAll();
      await this.getClientParentAll();
      await this.getClientChildAll();
      await this.getActionAll();
      await this.getLangAll();
      await this.getTypeAll();
    },

    getModuleAdminAll() {
      this.modulesAdmin = [
        { text: i18n.tc("labelAll", 0), value: null },
        { text: i18n.t("siteAdmin"), value: true },
        { text: i18n.t("sitePortal"), value: false },
      ];
    },

    async getSiteAll() {
      const filter = {};
      await this.siteListAll({ filter });
      this.sites = [
        { text: i18n.tc("labelAll", 0), value: null, disabled: false },
        ...this.siteList,
      ];
    },

    async getUserAll() {
      const filter = {};
      await this.userListAll({ filter });
      this.users = [
        { text: i18n.tc("labelAll", 0), value: null, disabled: false },
        ...this.userList,
      ];
    },

    async getModuleAll() {
      const filter = {};
      await this.moduleListAll({ filter });
      this.modules = [
        { text: i18n.tc("labelAll", 0), value: null, disabled: false },
        ...this.moduleList,
      ];
    },

    async getRoleAll() {
      const filter = {};
      await this.roleListAll({ filter });
      this.roles = [
        { text: i18n.tc("labelAll", 0), value: null, disabled: false },
        ...this.roleList,
      ];
    },

    async getCompanyAll() {
      const filter = {};
      await this.companyListAll({ filter });
      this.companies = [
        { text: i18n.tc("labelAll", 1), value: null, disabled: false },
        ...this.companyList,
      ];
    },

    async chgCompany() {
      await this.getClientParentAll();
    },

    async getClientParentAll() {
      this.clientParents = [
        { text: i18n.tc("labelAll", 0), value: null, disabled: false },
      ];
      if (common.isEmpty(this.dialogFilter.CompanyId)) return;

      const filter = { CompanyId: this.dialogFilter.CompanyId };
      await this.clientListParentAll({ filter });
      this.$nextTick(() => {
        this.clientParents = [...this.clientParents, ...this.clientListParent];
      });
    },

    async chgClientParent() {
      await this.getClientChildAll();
    },

    async getClientChildAll() {
      this.clientChilds = [
        { text: i18n.tc("labelAll", 0), value: null, disabled: false },
      ];
      if (
        common.isEmpty(this.dialogFilter.CompanyId) ||
        common.isEmpty(this.dialogFilter.ClientParentId)
      )
        return;

      const filter = {
        CompanyId: this.dialogFilter.CompanyId,
        ParentId: this.dialogFilter.ClientParentId,
      };
      await this.clientListAll({ filter });
      this.$nextTick(() => {
        this.clientChilds = [...this.clientChilds, ...this.clientList];
      });
    },

    getActionAll() {
      let actions = [];
      i18n.t("action").forEach((a) => {
        actions.push({ text: a.text, value: a.value });
      });
      actions = common.sortBy(actions, "text");
      this.actions = [
        { text: i18n.tc("labelAll", 0), value: null },
        ...actions,
      ];
    },

    getLangAll() {
      let langs = [];
      i18n.t("language").forEach((a) => {
        langs.push({ text: a.text, value: a.value });
      });
      langs = common.sortBy(langs, "text");
      this.langs = [{ text: i18n.tc("labelAll", 0), value: null }, ...langs];
    },

    getTypeAll() {
      let types = [];
      i18n.t("errorType").forEach((a) => {
        types.push({ text: a.text, value: a.value });
      });
      types = common.sortBy(types, "text");
      this.types = [{ text: i18n.tc("labelAll", 0), value: null }, ...types];
    },
  },

  mounted() {
    this.getList();
  },

  watch: {
    lang() {
      this.getList();
    },

    show() {
      if (!this.show) return;
      this.dialogFilter.StartDate = moment(this.filter.StartDate).format(
        "YYYY-MM-DD"
      );
      this.dialogFilter.EndDate = moment(this.filter.EndDate).format(
        "YYYY-MM-DD"
      );
      this.dialogFilter.SiteId = this.filter.SiteId;
      this.dialogFilter.ActionId = this.filter.ActionId;
      this.dialogFilter.ModuleId = this.filter.ModuleId;
      this.dialogFilter.ReferenceId = this.filter.ReferenceId;
      this.dialogFilter.Reference = this.filter.Reference;
      this.dialogFilter.UserId = this.filter.UserId;
      this.dialogFilter.SessionId = this.filter.SessionId;
      this.dialogFilter.TypeId = this.filter.TypeId;
      this.dialogFilter.Language = this.filter.Language;
      this.dialogFilter.HttpHost = this.filter.HttpHost;
      this.dialogFilter.HttpUserAgent = this.filter.HttpUserAgent;
      this.dialogFilter.RemoteAddr = this.filter.RemoteAddr;
      this.dialogFilter.RequestUri = this.filter.RequestUri;

      this.dialogFilter.ModuleAdmin = null;
      this.dialogFilter.RoleId = null;
      this.dialogFilter.CompanyId = null;
      this.dialogFilter.ClientParentId = null;
      this.dialogFilter.ClientChildId = null;
    },
  },
};
</script>

<style scoped>
</style>