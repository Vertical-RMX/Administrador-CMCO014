<template>
  <v-container id="user" fluid tag="section" class="main-container pa-6 pt-4">
    <v-row v-if="user">
      <v-col cols="12">
        <v-data-table
          :headers="$t('adminUserTableHeader')"
          :items="list"
          :search="search"
          :custom-filter="filterText"
          :items-per-page="50"
          :item-class="rowClass"
          :loader-height="1"
          :loading="viewLoading"
          :loading-text="$t('loading')"
          :no-data-text="$t('listNoData')"
          :footer-props="{ 'items-per-page-options': [25, 50, 100, -1] }"
          @click:row="viewUser($event, false)"
          sort-by="RoleName"
          group-by="RoleName"
          class="elevation-1 text-truncate default-height fixed-last-column" dense fixed-header
        >
          <template v-slot:top>
            <v-toolbar>
              <v-toolbar-title>{{ $tc("adminUserTitle", 1) }}</v-toolbar-title>
              <v-divider class="mx-4" inset vertical></v-divider>
              <v-spacer></v-spacer>
              <v-text-field
                :label="$t('labelSearch')"
                @keypress="handleKeyPress('str', $event)"
                @paste="handlePaste('str', $event)"
                @keydown.enter.stop.prevent
                v-model="search"
                maxlength="256"
                append-icon="mdi-magnify"
                hide-details
              ></v-text-field>
              <v-spacer></v-spacer>
              <v-dialog
                v-model="dialogForm"
                v-if="user"
                persistent
                scrollable
                width="1000"
                class="elevation-0"
              >
                <template v-slot:activator="{ on, attrs }">
                  <v-btn
                    color="primary"
                    elevation="4"
                    dark
                    class="ma-2"
                    v-bind="attrs"
                    v-on="on"
                    @click="newUser()"
                  >
                    <v-icon left> mdi-plus</v-icon> {{ $t("buttonNew") }}
                  </v-btn>
                </template>
                <validation-observer ref="observer" v-slot="{ invalid }">
                  <v-form
                    @submit.prevent="handleSubmit(invalid, $event)"
                    name="form-user"
                  >
                    <v-card class="elevation-0 pa-0 ma-0">
                      <v-toolbar color="primary" dark>
                        <v-toolbar-title>{{
                          $tc("adminUserTitle", 0)
                        }}</v-toolbar-title>
                        <v-spacer></v-spacer>
                        <v-btn icon @click="closeView">
                          <v-icon>mdi-close</v-icon>
                        </v-btn>
                      </v-toolbar>
                      <v-card-text
                        class="py-2"
                        style="height: 360px; overflow-y: auto"
                      >
                        <v-row>
                          <v-col cols="12" md="3" class="pt-4 pb-0">
                            <validation-provider
                              v-slot="{ errors }"
                              :rules="{
                                required: true,
                              }"
                            >
                              <v-text-field
                                :label="$t('adminUserLabelID')"
                                :disabled="!edit"
                                :error-messages="errors"
                                @keypress="handleKeyPress('str', $event)"
                                @paste="handlePaste('str', $event)"
                                @keydown.enter.stop.prevent
                                v-model="user.UserName"
                                maxlength="256"
                                prepend-icon="mdi-account"
                              ></v-text-field>
                            </validation-provider>
                          </v-col>
                          <v-col cols="12" md="4" class="pt-4 pb-0">
                            <validation-provider
                              v-slot="{ errors }"
                              :rules="{
                                required: true,
                              }"
                            >
                              <v-autocomplete
                                :label="$t('adminUserLabelRole')"
                                :disabled="!edit"
                                :items="roles"
                                :error-messages="errors"
                                :no-data-text="$t('listNoData')"
                                @change="chgRole()"
                                v-model="user.RoleId"
                                prepend-icon="mdi-account-lock"
                              ></v-autocomplete>
                            </validation-provider>
                          </v-col>
                          <v-col cols="12" md="3" class="py-0 my-0">
                            <v-switch
                              :label="$t('siteAdmin')"
                              :disabled="!edit"
                              v-model="user.SiteAdmin"
                              v-if="parseEqual(roleName, 'administrador')"
                              color="green"
                              class="pb-0 mb-0"
                              hide-details
                            ></v-switch>
                            <v-switch
                              :label="$t('sitePortal')"
                              :disabled="!edit"
                              :class="
                                parseEqual(roleName, 'administrador')
                                  ? 'pt-0 mt-0'
                                  : ''
                              "
                              v-model="user.SitePortal"
                              color="green"
                              class="pb-0 mb-0"
                              hide-details
                            ></v-switch>
                            <v-switch
                              :label="$t('adminUserLabelCreatedByClient')"
                              v-model="user.Child"
                              v-if="!parseIsEmpty(user.Id)"
                              color="green"
                              class="pt-0 mt-0"
                              disabled
                              hide-details
                            ></v-switch>
                          </v-col>
                          <v-col cols="12" md="2" class="py-0 my-0">
                            <v-switch
                              :label="
                                user.Active
                                  ? $t('booleanActive')
                                  : $t('booleanInactive')
                              "
                              :disabled="!edit"
                              v-model="user.Active"
                              color="green"
                              class="pb-0 mb-0"
                              hide-details
                            ></v-switch>
                            <v-switch
                              :label="$t('booleanLockout')"
                              :disabled="!edit"
                              v-model="user.LockoutEnabled"
                              color="red"
                              class="pt-0 mt-0"
                              hide-details
                            ></v-switch>
                          </v-col>
                          <v-col cols="12" md="6" class="pb-0">
                            <validation-provider
                              v-slot="{ errors }"
                              :rules="{
                                required: true,
                              }"
                            >
                              <v-text-field
                                :label="$t('adminUserLabelName')"
                                :disabled="!edit"
                                :error-messages="errors"
                                @keypress="handleKeyPress('str', $event)"
                                @paste="handlePaste('str', $event)"
                                @keydown.enter.stop.prevent
                                v-model="user.Name"
                                maxlength="512"
                                prepend-icon="mdi-card-text"
                              ></v-text-field>
                            </validation-provider>
                          </v-col>
                          <v-col cols="12" md="6" class="pb-0">
                            <validation-provider
                              v-slot="{ errors }"
                              :rules="{
                                required: true,
                              }"
                            >
                              <v-text-field
                                :label="$t('adminUserLabelEmail')"
                                :disabled="!edit"
                                :error-messages="errors"
                                @keypress="handleKeyPress('str', $event)"
                                @paste="handlePaste('str', $event)"
                                @keydown.enter.stop.prevent
                                v-model="user.Email"
                                maxlength="256"
                                prepend-icon="mdi-email"
                              ></v-text-field>
                            </validation-provider>
                          </v-col>
                          <v-col cols="12" md="6" class="pb-0">
                            <validation-provider
                              v-slot="{ errors }"
                              :rules="{
                                required: true,
                              }"
                            >
                              <v-autocomplete
                                :label="$t('adminUserLabelCompany')"
                                :disabled="!edit"
                                :items="companies"
                                :error-messages="errors"
                                :no-data-text="$t('listNoData')"
                                v-model="companySelected"
                                multiple
                                chips
                                prepend-icon="mdi-domain"
                              ></v-autocomplete>
                            </validation-provider>
                          </v-col>
                          <!-- <v-col cols="12" md="3" class="pb-0">
                            <v-switch
                              :label="$t('adminUserLabelEmployee')"
                              :disabled="!edit"
                              v-if="!parseContain(roleName, 'cliente')"
                              v-model="user.Employee"
                              color="green"
                              hide-details
                            ></v-switch>
                          </v-col> -->
                          <v-col cols="12" md="3" class="pb-0">
                            <validation-provider
                              v-slot="{ errors }"
                              :rules="{
                                required:
                                  !parseContain(roleName, 'cliente') &&
                                  user.Employee,
                              }"
                            >
                              <v-text-field
                                :label="$t('adminUserLabelEmployeeNumber')"
                                :disabled="!edit || !user.Employee"
                                :error-messages="errors"
                                @keypress="handleKeyPress('str', $event)"
                                @paste="handlePaste('str', $event)"
                                @keydown.enter.stop.prevent
                                v-model="user.EmployeeNumber"
                                v-if="
                                  !parseContain(roleName, 'cliente') &&
                                  user.Employee
                                "
                                maxlength="25"
                                prepend-icon="mdi-account"
                              ></v-text-field>
                            </validation-provider>
                          </v-col>
                          <v-col cols="6">
                            <validation-provider
                              v-slot="{ errors }"
                              :rules="{
                                required: false,
                              }"
                            >
                              <v-autocomplete
                                :label="$t('adminUserLabelSupplier')"
                                :items="supplierListState"
                                :disabled="!edit"
                                :error-messages="errors"
                                v-model="clientParentsSelected"
                                multiple
                                chips
                                prepend-icon="mdi-account-tie"
                              ></v-autocomplete>
                            </validation-provider>
                          </v-col>
                        </v-row>
                      </v-card-text>
                      <v-card-actions style="height: 60px" v-if="edit">
                        <v-spacer></v-spacer>
                        <v-btn
                          :disabled="parseIsEmpty(user.Id)"
                          @click.stop="sndUserActivation($event)"
                          color="primary"
                          dark
                        >
                          <v-icon left> mdi-email </v-icon>
                          {{ $t("adminUserActivationButton") }}
                        </v-btn>
                        <v-btn
                          :disabled="parseIsEmpty(user.Id)"
                          @click.stop="sndUserRecovery($event)"
                          color="primary"
                          dark
                        >
                          <v-icon left> mdi-key-wireless </v-icon>
                          {{ $t("adminUserRecoveryButton") }}
                        </v-btn>
                        <v-btn
                          :disabled="invalid || submitted"
                          :dark="!invalid && !submitted"
                          type="submit"
                          color="primary"
                          class="mr-4"
                        >
                          <v-icon left> mdi-content-save </v-icon>
                          {{ $t("buttonSave") }}
                        </v-btn>
                      </v-card-actions>
                      <DialogLoading :visible="dialogLoading" />
                    </v-card>
                  </v-form>
                </validation-observer>
              </v-dialog>
              <v-spacer></v-spacer>
              <v-menu left bottom :offset-y="true">
                <template v-slot:activator="{ on, attrs }">
                  <v-btn icon small class="my-2 mx-1" v-bind="attrs" v-on="on">
                    <v-icon>mdi-dots-vertical</v-icon>
                  </v-btn>
                </template>
                <v-list nav dense>
                  <v-list-item
                    class="text-decoration-none"
                    @click="openDialogSearch()"
                  >
                    <v-list-item-icon class="mr-4">
                      <v-icon>mdi-magnify</v-icon>
                    </v-list-item-icon>
                    <v-list-item-content class="pr-4">
                      <v-list-item-title
                        class="text-body-2 font-weight-light"
                        >{{ $t("adminUserMenuSearch") }}</v-list-item-title
                      >
                    </v-list-item-content>
                  </v-list-item>
                </v-list>
              </v-menu>
            </v-toolbar>
          </template>
          <template v-slot:no-data>
            {{ $t("listNoData") }}
          </template>
          <template v-slot:[`group.header`]="{ items, isOpen, toggle }">
            <th colspan="9">
              <v-icon @click="toggle"
                >{{ isOpen ? "mdi-minus" : "mdi-plus" }}
              </v-icon>
              {{ items[0].RoleName }}
            </th>
          </template>
          <template v-slot:[`item.CompanyCode`]="{ item }">
            {{ getViewAllCompany(item.CompanyCode) }}
          </template>
          <template v-slot:[`item.SupplierUser`]="{ item }">
            <v-tooltip v-if="getViewAllCompany(item.CompanyCode).length > 25" top>
              <template v-slot:activator="{ on, attrs }">
                <div class="text-truncate" style="max-width:150px"
                  v-bind="attrs"
                  v-on="on"
                >
                {{ getViewAllSupplier(item.SupplierUser) }}
                </div>
              </template>
              {{ getViewAllSupplier(item.SupplierUser) }}
              </v-tooltip>
               <div v-else class="text-truncate" style="max-width:150px">
                {{ getViewAllSupplier(item.SupplierUser) }}
              </div>        
          </template>
          <template v-slot:[`item.Site`]="{ item }">
            {{ getViewAllSite(item) }}
          </template>
          <template v-slot:[`item.ModifiedBy`]="{ item }">
            {{ parseDateTimeSAPToLocal(item.ModifiedDate) }}
            {{ $t("listLastModifiedBy") }} {{ item.ModifiedBy }}
          </template>
          <template v-slot:[`item.Active`]="{ item }">
            {{
              item.LockoutEnabled
                ? $t("booleanLockout")
                : item.Active
                ? $t("booleanActive")
                : $t("booleanInactive")
            }}
          </template>
          <template v-slot:[`item.Actions`]="{ item }">
            <v-btn color="primary" icon @click.stop="viewUser(item, true)">
              <v-icon small>mdi-pencil</v-icon>
            </v-btn>
            <v-btn
              color="primary"
              icon
              @click.stop="deleteConfirm(item)"
              class="mx-n2"
            >
              <v-icon small>mdi-delete</v-icon>
            </v-btn>
            <v-btn color="primary" icon @click.stop="viewLog(item.Id)">
              <v-icon small>mdi-math-log</v-icon>
            </v-btn>
          </template>
        </v-data-table>
      </v-col>
    </v-row>
    <AdminUserDialogSearch :visible="dialogSearch" @response="searchResponse" />
    <DialogDelete
      :visible="dialogDelete"
      :dialog="dialogDeleteData"
      @response="deleteResponse"
    />
    <DialogLog :visible="dialogLog" :id="dialogLogId" @close="closeLog" />
  </v-container>
</template>

<script>
import AdminUserDialogSearch from "@/components/AdminUserDialogSearch";
import DialogLoading from "@/components/DialogLoading";
import DialogDelete from "@/components/DialogDelete";
import DialogLog from "@/components/DialogLog";
import { ValidationObserver, ValidationProvider } from "vee-validate";
import { mapState, mapActions } from "vuex";
import formMixin from "@/mixins/form.js";
import viewMixin from "@/mixins/view.js";
import common from "@/mixins/common";
import i18n from "@/plugins/i18n";

export default {
  name: "AdminUser",

  components: {
    AdminUserDialogSearch,
    DialogLoading,
    DialogDelete,
    DialogLog,
    ValidationObserver,
    ValidationProvider,
  },

  mixins: [formMixin, viewMixin],

  data: () => ({
    roles: [],
    companies: [],
    companySelected: [],
    clientParents: [],
    clientParentsSelected: [],
    clientChilds: [],
    clientChildsSelected: [],
  }),

  computed: {
    ...mapState({
      lang: (state) => state.session.lang,
      roleList: (state) => state.role.listS,
      role: (state) => state.role.role,
      companyList: (state) => state.company.listS,
      supplierListState: (state) => state.supplier.listS,
      user: (state) => state.user.user,
      company: (state) => state.user.company,
      clientParent: (state) => state.user.clientParent,
      filter: (state) => state.user.filter,
      list: (state) => state.user.list,
      result: (state) => state.user.result,
      supplier: (state) => state.user.supplier,
    }),

    roleName() {
      let r = this.roles.findIndex((r) =>
        common.equal(r.value, this.user.RoleId)
      );
      return !common.equal(r, -1) ? this.roles[r].text : "";
    },
  },

  methods: {
    ...mapActions({
      alertClean: "alert/clean",
      sessionMenuInit: "session/menuInit",
      roleListAll: "role/listAll",
      roleView: "role/view",
      companyListAll: "company/listAll",
      userViewAll: "user/viewAll",
      userView: "user/view",
      userNew: "user/new",
      userInsert: "user/insert",
      userUpdate: "user/update",
      userDelete: "user/delete",
      userActivationSnd: "user/sndActivation",
      userRecoverySnd: "user/sndRecovery",
      userClean: "user/clean",
      supplierList: "supplier/listAll",
    }),

    getViewAllSupplier(c) {
      if (common.isEmpty(c)) return i18n.tc("labelAll", 1);
      let _c = [];
      c.forEach((c) => {
        _c.push(c.Code);
      });
      return _c.sort().join(", ");
    },

    async getList() {
      await this.getRoleAll();
      await this.getCompanyAll();
      await this.supplierList();
    },

    async getViewAll() {
      this.viewLoading = true;
      const { filter } = this;
      await this.userViewAll({ filter });
      this.$nextTick(() => {
        this.viewLoading = false;
      });
    },

    getViewAllCompany(c) {
      return common.isEmpty(c) ? i18n.tc("labelAll", 1) : c;
    },

    getViewAllSite(c) {
      let _s = [];
      if (c.SiteAdmin) _s.push(i18n.t("siteAdmin"));
      if (c.SitePortal) _s.push(i18n.t("sitePortal"));
      return _s.sort().join(", ");
    },

    viewLog(id) {
      this.dialogLogId = id;
      this.dialogLog = true;
    },

    async viewUser(item, edit) {
      this.edit = edit;
      this.user.Id = item.Id;
      const { user } = this;
      await this.userView({ user });
      if (!this.result) return false;
      if (common.isEmpty(this.company)) this.companySelected = ["0"];
      else {
        this.company.forEach((c) => {
          this.companySelected.push(c.Id);
        });
      }
      if (common.isEmpty(this.supplier)) this.clientParentsSelected =  []
      else {
          this.supplier.forEach(async (c) => {
          this.clientParentsSelected.push(c.Id);
        });
      }

      this.$forceUpdate();
      this.dialogForm = true;
      this.$nextTick(() => {
        this.$refs.observer.reset();
      });
    },

    async newUser() {
      await this.userNew();
      this.reset();
      this.edit = true;
      this.dialogForm = true;
    },

    openDialogSearch() {
      this.dialogSearch = true;
    },

    async searchResponse(confirm) {
      if (confirm) await this.getViewAll();
      this.dialogSearch = false;
    },

    deleteConfirm(item) {
      this.user.Id = item.Id;
      this.dialogDeleteData = {
        title: i18n.tc("adminUserTitle", 0),
        content: item.Name,
      };
      this.dialogDelete = true;
    },

    async deleteResponse(confirm) {
      if (confirm) {
        const { user } = this;
        await this.userDelete({ user });
        this.$nextTick(() => {
          if (this.result) this.getViewAll();
        });
      }

      this.$forceUpdate();
      this.dialogDelete = false;
      this.$nextTick(() => {
        this.reset();
      });
    },

    closeView() {
      this.dialogForm = false;
      this.$nextTick(() => {
        this.reset();
        this.$refs.observer.reset();
      });
    },

    closeLog() {
      this.dialogLog = false;
      this.$nextTick(() => {
        this.dialogLogId = null;
      });
    },

    async reset() {
      this.companySelected = [];
      this.clientParentsSelected = [];
      this.clientChildsSelected = [];
    },

    async getRoleAll() {
      const filter = {};
      await this.roleListAll({ filter });
      this.roles = [{ text: "", value: "", disabled: false }, ...this.roleList];
    },

    async chgRole() {
      if (common.isEmpty(this.user.RoleId)) return;
      this.role.Id = this.user.RoleId;
      const { role } = this;
      await this.roleView({ role });
      this.$nextTick(() => {
        this.reset();
        this.companies[0].disabled = !this.role.CompanyAll;
      });
    },

    async getCompanyAll() {
      
      const filter = {};
      await this.companyListAll({ filter });
      await this.supplierList({filter});
      this.companies = [
        { text: i18n.tc("labelAll", 1), value: "0", disabled: false },
        ...this.companyList,
      ];
    },


    async handleSubmit(invalid, e) {
      e.preventDefault();
      if (invalid || this.submitted) return false;
      this.alertClean();
      this.submitted = true;
      this.dialogLoading = true;

      let company = [];
      this.companySelected.forEach((c) => {
        company.push({ Id: c });
      });

      let clientParent = [];
      this.clientParentsSelected.forEach((c) => {
        clientParent.push({ Id: c });
      });
     

      if (common.contain(this.roleName, "cliente"))
        this.user.ClientParentId = this.clientParentsSelected[0];

      if (common.equal(this.roleName, "cliente"))
        this.user.ClientChildId = this.clientChildsSelected[0];
      this.user.Child = false;

      if (common.isEmpty(this.user.SiteAdmin)) this.user.SiteAdmin = false;
      if (common.isEmpty(this.user.SitePortal)) this.user.SitePortal = false;
      if (common.isEmpty(this.user.Active)) this.user.Active = false;
      if (common.isEmpty(this.user.LockoutEnabled))
        this.user.LockoutEnabled = false;
      if (common.isEmpty(this.user.Employee)) this.user.Employee = false;

      let module = [];

      const { user } = this;
      if (this.user.Id == null)
        await this.userInsert({ user, company, clientParent, module });
      else await this.userUpdate({ user, company, clientParent, module });
      this.submitted = false;
      this.$nextTick(async () => {
        this.dialogLoading = false;
        if (!this.result) return;
        this.dialogLoading = true;
        await this.getViewAll();
        this.$nextTick(async () => {
          this.reset();
          this.$refs.observer.reset();
          this.dialogForm = false;
          this.dialogLoading = false;
        });
      });
    },

    async sndUserActivation(e) {
      e.preventDefault();
      if (this.submitted) return false;
      this.alertClean();
      this.dialogLoading = true;
      this.submitted = true;

      const { user } = this;
      await this.userActivationSnd({ user });
      this.$nextTick(() => {
        this.submitted = false;
        this.dialogLoading = false;
      });
    },

    async sndUserRecovery(e) {
      e.preventDefault();
      if (this.submitted) return false;
      this.alertClean();
      this.dialogLoading = true;
      this.submitted = true;

      const user = { UserName: this.user.UserName, Email: this.user.Email };
      await this.userRecoverySnd({ user });
      this.$nextTick(() => {
        this.submitted = false;
        this.dialogLoading = false;
      });
    },
  },

  created() {
    this.sessionMenuInit();
    this.getViewAll();
  },

  mounted() {
    this.getList();
  },

  watch: {
    lang() {
      this.getList();
    },
  },

  beforeDestroy() {
    this.userClean();
  },
};
</script>

<style scoped>
</style>