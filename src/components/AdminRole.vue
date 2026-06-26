<template>
  <v-container id="role" fluid tag="section" class="main-container pa-6 pt-4">
    <v-row v-if="role">
      <v-col cols="12">
        <v-data-table
          :headers="$t('adminRoleTableHeader')"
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
          @click:row="viewRole($event, false)"
          sort-by="Name"
          class="elevation-1 text-truncate default-height fixed-last-column" dense fixed-header
        >
          <template v-slot:top>
            <v-toolbar>
              <v-toolbar-title>{{ $tc("adminRoleTitle", 1) }}</v-toolbar-title>
              <v-divider class="mx-4" inset vertical></v-divider>
              <v-spacer></v-spacer>
              <v-text-field
                :label="$t('labelSearch')"
                @keypress="handleKeyPress('str', $event)"
                @paste="handlePaste('str', $event)"
                @keydown.enter.stop.prevent
                v-model="search"
                append-icon="mdi-magnify"
                hide-details
              ></v-text-field>
              <v-spacer></v-spacer>
              <v-dialog
                v-model="dialogForm"
                v-if="role"
                persistent
                scrollable
                width="800"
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
                    @click="newRole()"
                  >
                    <v-icon left> mdi-plus</v-icon> {{ $t("buttonNew") }}
                  </v-btn>
                </template>
                <validation-observer ref="observer" v-slot="{ invalid }">
                  <v-form
                    @submit.prevent="handleSubmit(invalid, $event)"
                    name="form-role"
                  >
                    <v-card class="elevation-0 pa-0 ma-0">
                      <v-toolbar color="primary" dark>
                        <v-toolbar-title>{{
                          $tc("adminRoleTitle", 0)
                        }}</v-toolbar-title>
                        <v-spacer></v-spacer>
                        <v-btn icon @click="closeView">
                          <v-icon>mdi-close</v-icon>
                        </v-btn>
                      </v-toolbar>
                      <v-card-text
                        class="py-2"
                        style="height: 400px; overflow-y: auto"
                      >
                        <v-row>
                          <v-col cols="12" md="8" class="pb-0 pt-2">
                            <validation-provider
                              v-slot="{ errors }"
                              :rules="{
                                required: true,
                              }"
                            >
                              <v-text-field
                                :label="$t('adminRoleLabelName')"
                                :disabled="role.Id != null"
                                :error-messages="errors"
                                @keypress="handleKeyPress('str', $event)"
                                @paste="handlePaste('str', $event)"
                                @keydown.enter.stop.prevent
                                v-model="role.Name"
                                maxlength="256"
                                prepend-icon="mdi-card-text"
                              ></v-text-field>
                            </validation-provider>
                          </v-col>
                          <v-col cols="12" md="4" class="pb-0 pt-2">
                            <v-switch
                              :label="
                                role.Active
                                  ? $t('booleanActive')
                                  : $t('booleanInactive')
                              "
                              :disabled="!edit"
                              v-model="role.Active"
                              color="green"
                            ></v-switch>
                          </v-col>
                        </v-row>
                        <v-row>
                          <v-col cols="12" md="4" class="pb-0 pt-2">
                            {{ $t("adminRoleLabelSelectAll") }}
                            <v-switch
                              :label="$t('adminRoleLabelCompanyAll')"
                              :disabled="!edit"
                              v-model="role.CompanyAll"
                              color="green"
                              class="mt-1"
                            ></v-switch>
                          </v-col>
                          <v-col cols="12" md="4" class="pb-0 pt-2">
                            <v-switch
                              :label="$t('adminRoleLabelClientParentAll')"
                              :disabled="!edit"
                              v-model="role.ClientParentAll"
                              color="green"
                              class="mt-7"
                            ></v-switch>
                          </v-col>
                          <v-col cols="12" md="4" class="pb-0 pt-2">
                            <v-switch
                              :label="$t('adminRoleLabelClientChildAll')"
                              :disabled="!edit"
                              v-model="role.ClientChildAll"
                              color="green"
                              class="mt-7"
                            ></v-switch>
                          </v-col>
                        </v-row>
                        <v-row>
                          <v-col cols="12" class="mt-0">
                            <v-expansion-panels
                              v-model="panelCompanies"
                              multiple
                              accordion
                            >
                              <template v-for="_company in companies">
                                <v-expansion-panel
                                  :key="_company.id"
                                  class="py-2"
                                >
                                  <v-expansion-panel-header class="text-h4">
                                    <v-switch
                                      :label="_company.name"
                                      :disabled="!edit"
                                      v-model="_company.active"
                                      color="green"
                                      hide-details="auto"
                                    ></v-switch
                                  ></v-expansion-panel-header>
                                  <v-expansion-panel-content>
                                    <v-row>
                                      <v-col cols="12">
                                        <v-treeview
                                          :items="_company.moduleList"
                                          :open="openModules"
                                          :disabled="!edit"
                                          v-model="_company.module"
                                          multiple-active
                                          activatable
                                          item-key="id"
                                          selectable
                                          selected-color="primary"
                                        >
                                          <template
                                            v-slot:prepend="{ item, open }"
                                          >
                                            <v-icon v-if="!item.icon">
                                              {{
                                                open
                                                  ? "mdi-folder-open"
                                                  : "mdi-folder"
                                              }}
                                            </v-icon>
                                            <v-icon v-else>
                                              {{ item.icon }}
                                            </v-icon>
                                          </template>
                                        </v-treeview>
                                      </v-col>
                                    </v-row>
                                  </v-expansion-panel-content>
                                </v-expansion-panel>
                              </template>
                            </v-expansion-panels>
                          </v-col>
                        </v-row>
                      </v-card-text>
                      <v-card-actions style="height: 75px" v-if="edit">
                        <v-spacer></v-spacer>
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
            </v-toolbar>
          </template>
          <template v-slot:no-data>
            {{ $t("listNoData") }}
          </template>
          <template v-slot:[`item.Company`]="{ item }">
            {{ getViewAllCompany(item.Company) }}
          </template>
          <template v-slot:[`item.ModifiedBy`]="{ item }">
            {{ parseDateTimeSAPToLocal(item.ModifiedDate) }}
            {{ $t("listLastModifiedBy") }} {{ item.ModifiedBy }}
          </template>
          <template v-slot:[`item.Active`]="{ item }">
            {{ item.Active ? $t("booleanActive") : $t("booleanInactive") }}
          </template>
          <template v-slot:[`item.Actions`]="{ item }">
            <v-btn color="primary" icon @click.stop="viewRole(item, true)">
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
    <DialogDelete
      :visible="dialogDelete"
      :dialog="dialogDeleteData"
      @response="deleteResponse"
    />
    <DialogLog :visible="dialogLog" :id="dialogLogId" @close="closeLog" />
  </v-container>
</template>

<script>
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
  name: "AdminRole",

  components: {
    DialogLoading,
    DialogDelete,
    DialogLog,
    ValidationObserver,
    ValidationProvider,
  },

  mixins: [formMixin, viewMixin],

  data: () => ({
    panelCompanies: [],
    openModules: [],
    companies: [],
  }),

  computed: {
    ...mapState({
      companyList: (state) => state.company.listS,
      moduleList: (state) => state.module.list,
      role: (state) => state.role.role,
      company: (state) => state.role.company,
      filter: (state) => state.role.filter,
      list: (state) => state.role.list,
      result: (state) => state.role.result,
    }),

    getModuleTypes() {
      return i18n.t("adminModuleType");
    },
  },

  methods: {
    ...mapActions({
      alertClean: "alert/clean",
      sessionMenuInit: "session/menuInit",
      companyListAll: "company/listAll",
      moduleViewAll: "module/viewAll",
      roleViewAll: "role/viewAll",
      roleView: "role/view",
      roleNew: "role/new",
      roleInsert: "role/insert",
      roleUpdate: "role/update",
      roleDelete: "role/delete",
      roleClean: "role/clean",
    }),

    async getViewAll() {
      this.viewLoading = true;
      const filter = {};
      await this.roleViewAll({ filter });
      this.$nextTick(() => {
        this.viewLoading = false;
      });
    },

    getViewAllCompany(c) {
      if (common.isEmpty(c)) return i18n.tc("labelAll", 1);
      let _c = [];
      c.forEach((c) => {
        _c.push(c.Code);
      });
      return _c.sort().join(", ");
    },

    viewLog(id) {
      this.dialogLogId = id;
      this.dialogLog = true;
    },

    async viewRole(item, edit) {
      this.edit = edit;
      this.role.Id = item.Id;
      const { role } = this;
      await this.roleView({ role });
      this.$nextTick(async () => {
        if (!this.result) return false;
        await Promise.all(
          this.company.map(async (c) => {
            let _c = this.companies.findIndex((_c) =>
              common.equal(_c.id, c.Id)
            );
            if (common.equal(_c, -1)) return;
            this.companies[_c].active = true;
            const filter = { Admin: false, CompanyId: c.Id };
            await this.moduleViewAll({ filter });
            this.$nextTick(() => {
              c.Module.forEach((m) => {
                let _mp = this.moduleList.filter((mp) =>
                  common.equal(mp.ParentId, m.Id)
                );
                if (common.isEmpty(_mp)) this.companies[_c].module.push(m.Id);
              });
            });
          })
        ).catch((err) => {
          err.message;
        });

        this.$forceUpdate();
        this.dialogForm = true;
        this.$nextTick(() => {
          this.$refs.observer.reset();
        });
      });
    },

    async newRole() {
      await this.roleNew();
      this.edit = true;
      this.dialogForm = true;

      this.$forceUpdate();
      this.$nextTick(() => {
        this.reset();
        this.$refs.observer.reset();
      });
    },

    deleteConfirm(item) {
      this.role.Id = item.Id;
      this.dialogDeleteData = {
        title: i18n.tc("adminRoleTitle", 0),
        content: item.Name,
      };
      this.dialogDelete = true;
    },

    async deleteResponse(confirm) {
      if (confirm) {
        const { role } = this;
        await this.roleDelete({ role });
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
      this.role.Id = null;
      this.panelCompanies = [];
      this.openModules = [];
      this.companies = [];
      await this.getCompanyAll();
    },

    async getCompanyAll() {
      const filter = { Code: null, Active: null };
      await this.companyListAll({ filter });
      this.$nextTick(() => {
        this.companyList.forEach(async (c, i) => {
          this.companies[i] = {
            id: c.value,
            name: c.text,
            active: false,
            module: [],
            moduleList: await this.getModuleAll(c.value),
          };
        });
      });
    },

    async getModuleAll(companyId) {
      let modules = [];
      const filter = { Admin: false, CompanyId: companyId };
      await this.moduleViewAll({ filter });
      this.$nextTick(() => {
        if (common.isEmpty(this.moduleList)) return modules;
        let _mlt = [...new Set(this.moduleList.map((m) => m.TypeId))];
        _mlt.forEach((mlt) => {
          if (common.equal(mlt, 2)) return; // icon bar submenu
          let _m = [];
          let _m2 = [];
          let _m3 = [];
          let _c = [];
          let _c2 = [];
          let _c3 = [];
          switch (mlt) {
            case 1: // icon bar
              _m = this.moduleList.filter((_m) => common.equal(_m.TypeId, mlt));
              _c = [];
              _m.forEach((m) => {
                _m2 = this.moduleList.filter(
                  (_m) =>
                    common.equal(_m.TypeId, 2) &&
                    common.equal(_m.ParentId, m.Id)
                ); // icon bar submenu
                _c2 = [];
                if (!common.isEmpty(_m2)) {
                  _m2.forEach((m) => {
                    _c2.push({
                      id: m.Id,
                      name: m.Name,
                      icon: "mdi-square-small",
                      children: [],
                    });
                  });
                }
                _c.push({
                  id: m.Id,
                  name: m.Name,
                  icon: common.isEmpty(_c2) ? "mdi-square-small" : "",
                  children: _c2,
                });
              });
              modules.push({
                id: mlt,
                name: this.getTypeText(mlt),
                icon: "",
                children: _c,
              });
              break;
            case 3: // menu
              _m = this.moduleList.filter(
                (_m) =>
                  common.equal(_m.TypeId, mlt) && common.isEmpty(_m.ParentId)
              );
              _c = [];
              _m.forEach((m) => {
                _c2 = [];
                _m2 = this.moduleList.filter(
                  (_m) =>
                    common.equal(_m.TypeId, mlt) &&
                    common.equal(_m.ParentId, m.Id)
                ); // submenu level 2
                _c2 = [];
                if (!common.isEmpty(_m2)) {
                  _m2.forEach((m) => {
                    _m3 = this.moduleList.filter(
                      (_m) =>
                        common.equal(_m.TypeId, mlt) &&
                        common.equal(_m.ParentId, m.Id)
                    ); // submenu level 3
                    _c3 = [];
                    if (!common.isEmpty(_m3)) {
                      _m3.forEach((m) => {
                        _c3.push({
                          id: m.Id,
                          name: m.Name,
                          icon: "mdi-square-small",
                          children: [],
                        });
                      });
                    }
                    _c2.push({
                      id: m.Id,
                      name: m.Name,
                      icon: common.isEmpty(_c3) ? "mdi-square-small" : "",
                      children: _c3,
                    });
                  });
                }
                _c.push({
                  id: m.Id,
                  name: m.Name,
                  icon: common.isEmpty(_c2) ? "mdi-square-small" : "",
                  children: _c2,
                });
              });
              modules.push({
                id: mlt,
                name: this.getTypeText(mlt),
                icon: "",
                children: _c,
              });
              break;
            default:
              _m = this.moduleList.filter((_m) => common.equal(_m.TypeId, mlt));
              _c = [];
              _m.forEach((m) => {
                _c.push({
                  id: m.Id,
                  name: m.Name,
                  icon: "mdi-square-small",
                  children: [],
                });
              });
              modules.push({
                id: mlt,
                name: this.getTypeText(mlt),
                icon: "",
                children: _c,
              });
              break;
          }
        });
      });
      return modules;
    },

    getTypeText(value) {
      let t = this.getModuleTypes.filter((t) => common.equal(t.value, value));
      return !common.isEmpty(t[0]) ? t[0].text : "";
    },

    async handleSubmit(invalid, e) {
      e.preventDefault();
      if (invalid || this.submitted) return false;
      this.dialogLoading = true;
      this.alertClean();
      this.submitted = true;

      let company = [];
      await Promise.all(
        this.companies.map(async (c) => {
          if (!c.active) return;
          const filter = { Admin: false, CompanyId: c.id };
          await this.moduleViewAll({ filter });
          this.$nextTick(() => {
            let _m = [];
            c.module.forEach((m) => {
              _m.push({ Id: m });

              // add module parent
              let _mpi = this.moduleList.findIndex((ml) =>
                common.equal(ml.Id, m)
              );
              if (!common.equal(_mpi, -1)) {
                let _mpId = this.moduleList[_mpi].ParentId;

                while (!common.isEmpty(_mpId)) {
                  let _mpsi = this.moduleList.findIndex((ml) =>
                    common.equal(ml.Id, _mpId)
                  );
                  if (!common.equal(_mpsi, -1)) {
                    let _mi = _m.findIndex((m) =>
                      common.equal(m.Id, this.moduleList[_mpsi].Id)
                    );
                    if (common.equal(_mi, -1))
                      _m.push({ Id: this.moduleList[_mpsi].Id });

                    _mpId = this.moduleList[_mpsi].ParentId;
                  }
                }
              }
            });

            _m = _m.filter(
              (value, index, self) =>
                self.findIndex((m) => m.Id === value.Id) === index
            );
            company.push({ Id: c.id, Module: _m });
          });
        })
      ).catch((err) => {
        err.message;
      });

      if (common.isEmpty(this.role.Active)) this.role.Active = false;
      if (common.isEmpty(this.role.CompanyAll)) this.role.CompanyAll = false;
      if (common.isEmpty(this.role.ClientParentAll))
        this.role.ClientParentAll = false;
      if (common.isEmpty(this.role.ClientChildAll))
        this.role.ClientChildAll = false;

      const { role } = this;
      if (this.role.Id == null) await this.roleInsert({ role, company });
      else await this.roleUpdate({ role, company });
      this.submitted = false;
      this.$nextTick(async () => {
        this.dialogLoading = false;
        if (!this.result) return;
        this.dialogLoading = true;
        await this.getViewAll();
        this.$nextTick(() => {
          this.reset();
          this.$refs.observer.reset();
          this.dialogForm = false;
          this.dialogLoading = false;
        });
      });
    },
  },

  created() {
    this.sessionMenuInit();
    this.getViewAll();
  },

  mounted() {
    this.getCompanyAll();
  },

  beforeDestroy() {
    this.roleClean();
  },
};
</script>

<style scoped>
</style>