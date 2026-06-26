<template>
  <v-dialog v-model="show" persistent width="800" class="elevation-0">
    <v-card>
      <v-toolbar color="primary" dark>
        <v-toolbar-title>{{ $t("dialogSearchTitle") }}</v-toolbar-title>
        <v-spacer></v-spacer>
        <v-btn icon @click="cancel">
          <v-icon>mdi-close</v-icon>
        </v-btn>
      </v-toolbar>
      <v-card-text class="pt-6">
        <v-row>
          <v-col cols="6">
            <v-text-field
              :label="$t('adminUserLabelName')"
              @keypress="handleKeyPress('str', $event)"
              @paste="handlePaste('str', $event)"
              @keydown.enter.stop.prevent
              v-model="dialogFilter.Name"
              type="text"
              dense
              maxlength="512"
              prepend-icon="mdi-account"
              hide-details="auto"
            ></v-text-field>
          </v-col>
          <v-col cols="6">
            <v-text-field
              :label="$t('adminUserLabelEmail')"
              @keypress="handleKeyPress('str', $event)"
              @paste="handlePaste('str', $event)"
              @keydown.enter.stop.prevent
              v-model="dialogFilter.Email"
              type="text"
              dense
              maxlength="256"
              prepend-icon="mdi-email"
              hide-details="auto"
            ></v-text-field>
          </v-col>
          <v-col cols="3">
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
          <v-col cols="3">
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
                  dense
                  readonly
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
          <v-col cols="6">
            <v-autocomplete
              :label="$t('adminUserLabelRole')"
              :items="roles"
              v-model="dialogFilter.RoleId"
              dense
              prepend-icon="mdi-account-lock"
              hide-details="auto"
            ></v-autocomplete>
          </v-col>
          <v-col cols="6">
            <v-autocomplete
              :label="$t('adminUserLabelCompany')"
              :items="companies"
              @change="chgCompany()"
              v-model="dialogFilter.CompanyId"
              dense
              prepend-icon="mdi-domain"
              hide-details="auto"
            ></v-autocomplete>
          </v-col>
          <v-col cols="6"></v-col>
          <v-col cols="6">
            <v-autocomplete
              :label="$t('adminUserLabelClientParent')"
              :items="clientParents"
              @change="chgClientParent()"
              v-model="dialogFilter.ClientParentId"
              dense
              prepend-icon="mdi-account-tie"
              hide-details="auto"
            ></v-autocomplete>
          </v-col>
          <v-col cols="6">
            <v-autocomplete
              :label="$t('adminUserLabelClientChild')"
              :items="clientChilds"
              v-model="dialogFilter.ClientChildId"
              dense
              prepend-icon="mdi-account-multiple"
              hide-details="auto"
            ></v-autocomplete>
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
import common from "@/mixins/common";
import i18n from "@/plugins/i18n";
import formMixin from "@/mixins/form.js";
import viewMixin from "@/mixins/view.js";

export default {
  name: "AdminUserDialogSearch",

  props: {
    visible: Boolean,
  },

  mixins: [formMixin, viewMixin],

  data: () => ({
    dialogFilter: {
      StartDate: null,
      EndDate: null,
      Name: null,
      Email: null,
      Active: null,
      RoleId: null,
      CompanyId: null,
      ClientParentId: null,
      ClientChildId: null,
    },
    datePickerStart: false,
    datePickerEnd: false,
    roles: [],
    companies: [],
    clientParents: [],
    clientChilds: [],
  }),

  computed: {
    ...mapState({
      lang: (state) => state.session.lang,
      roleList: (state) => state.role.listS,
      companyList: (state) => state.company.listS,
      clientList: (state) => state.client.listS,
      clientListParent: (state) => state.client.listPS,
      filter: (state) => state.user.filter,
    }),

    show: {
      get() {
        return this.visible;
      },
    },
  },

  methods: {
    ...mapActions({
      roleListAll: "role/listAll",
      companyListAll: "company/listAll",
      clientListAll: "client/listAll",
      clientListParentAll: "client/listParentAll",
    }),

    confirm() {
      this.filter.StartDate = this.dialogFilter.StartDate;
      this.filter.EndDate = this.dialogFilter.EndDate;
      this.filter.Name = this.dialogFilter.Name;
      this.filter.Email = this.dialogFilter.Email;
      this.filter.Active = this.dialogFilter.Active;
      this.filter.RoleId = this.dialogFilter.RoleId;
      this.filter.CompanyId = this.dialogFilter.CompanyId;
      this.filter.ClientParentId = this.dialogFilter.ClientParentId;
      this.filter.ClientChildId = this.dialogFilter.ClientChildId;
      this.$emit("response", true);
    },

    clean() {
      this.filter.StartDate = null;
      this.filter.EndDate = null;
      this.filter.Name = null;
      this.filter.Email = null;
      this.filter.Active = null;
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
      await this.getRoleAll();
      await this.getCompanyAll();
      await this.getClientParentAll();
      await this.getClientChildAll();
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
      this.dialogFilter.StartDate = this.filter.StartDate;
      this.dialogFilter.EndDate = this.filter.EndDate;
      this.dialogFilter.Name = this.filter.Name;
      this.dialogFilter.Email = this.filter.Email;
      this.dialogFilter.Active = this.filter.Active;
      this.dialogFilter.RoleId = this.filter.RoleId;
      this.dialogFilter.CompanyId = this.filter.CompanyId;
      this.dialogFilter.ClientParentId = this.filter.ClientParentId;
      this.dialogFilter.ClientChildId = this.filter.ClientChildId;
    },
  },
};
</script>

<style scoped>
</style>