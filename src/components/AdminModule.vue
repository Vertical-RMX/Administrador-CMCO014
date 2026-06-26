<template>
  <v-container id="module" fluid tag="section" class="main-container pa-6 pt-4">
    <v-row v-if="module">
      <v-col cols="12">
        <v-data-table
          :headers="$t('adminModuleTableHeader')"
          :items="list"
          :search="search"
          :custom-filter="filterText"
          :items-per-page="100"
          :item-class="rowClass"
          :loader-height="1"
          :loading="viewLoading"
          :loading-text="$t('loading')"
          :no-data-text="$t('listNoData')"
          :footer-props="{ 'items-per-page-options': [50, 100, 250, -1] }"
          @click:row="viewModule($event, false)"
          sort-by="Code"
          group-by="Admin"
          group-desc
          class="elevation-1 text-truncate default-height fixed-last-column" dense fixed-header
        >
          <template v-slot:top>
            <v-toolbar> 
              <v-toolbar-title>{{
                $tc("adminModuleTitle", 1)
              }}</v-toolbar-title>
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
                persistent
                width="800"
                class="elevation-0"
                scrollable
                v-if="module"
              >
                <template v-slot:activator="{ on, attrs }">
                  <v-btn
                    color="primary"
                    elevation="4"
                    dark
                    class="ma-2"
                    v-bind="attrs"
                    v-on="on"
                    @click="newModule()"
                  >
                    <v-icon left> mdi-plus</v-icon> {{ $t("buttonNew") }}
                  </v-btn>
                </template>
                <validation-observer ref="observer" v-slot="{ invalid }">
                  <v-form
                    @submit.prevent="handleSubmit(invalid, $event)"
                    name="form-module"
                  >
                    <v-card class="elevation-0 pa-0 ma-0">
                      <v-toolbar color="primary" dark>
                        <v-toolbar-title>{{
                          $tc("adminModuleTitle", 0)
                        }}</v-toolbar-title>
                        <v-spacer></v-spacer>
                        <v-btn icon @click="closeView">
                          <v-icon>mdi-close</v-icon>
                        </v-btn>
                      </v-toolbar>
                      <v-card-text class="py-2" style="height: 450px">
                        <v-row>
                          <v-col cols="12" md="8" class="pb-0 pt-2">
                            <validation-provider
                              v-slot="{ errors }"
                              :rules="{
                                required: true,
                              }"
                            >
                              <v-text-field
                                :label="$t('adminModuleLabelId')"
                                :disabled="module.Id != null"
                                :error-messages="errors"
                                @keypress="handleKeyPress('str', $event)"
                                @paste="handlePaste('str', $event)"
                                @keydown.enter.stop.prevent
                                v-model="module.Code"
                                maxlength="256"
                                prepend-icon="mdi-key"
                              ></v-text-field>
                            </validation-provider>
                          </v-col>
                          <v-col cols="12" md="4" class="pb-0 pt-2">
                            <v-switch
                              :label="
                                module.Active
                                  ? $t('booleanActive')
                                  : $t('booleanInactive')
                              "
                              :disabled="!edit"
                              v-model="module.Active"
                              color="green"
                            ></v-switch>
                          </v-col>
                          <v-col cols="12" md="4" class="py-0">
                            <validation-provider
                              v-slot="{ errors }"
                              :rules="{
                                required: true,
                              }"
                            >
                              <v-autocomplete
                                :label="$t('adminModuleLabelAdmin')"
                                :disabled="!edit"
                                :items="getAdmin"
                                :error-messages="errors"
                                :no-data-text="$t('listNoData')"
                                @change="updAdmin"
                                v-model.number="module.Admin"
                                prepend-icon="mdi-view-dashboard-variant"
                              ></v-autocomplete>
                            </validation-provider>
                          </v-col>
                          <v-col cols="12" md="4" class="py-0">
                            <validation-provider
                              v-slot="{ errors }"
                              :rules="{
                                required: true,
                              }"
                            >
                              <v-autocomplete
                                :label="$t('adminModuleLabelType')"
                                :disabled="!edit"
                                :items="getTypes"
                                :error-messages="errors"
                                :no-data-text="$t('listNoData')"
                                v-model.number="module.TypeId"
                                prepend-icon="mdi-television-guide"
                              ></v-autocomplete>
                            </validation-provider>
                          </v-col>
                          <v-col cols="12" md="4" class="py-0">
                            <v-switch
                              :label="$t('adminModuleLabelHit')"
                              :disabled="!edit"
                              v-model="module.Hit"
                              color="green"
                            ></v-switch>
                          </v-col>
                          <v-col cols="12" class="py-0">
                            <validation-provider
                              v-slot="{ errors }"
                              :rules="{
                                required: true,
                              }"
                            >
                              <v-text-field
                                :label="$t('adminModuleLabelDescription')"
                                :disabled="!edit"
                                :error-messages="errors"
                                @keypress="handleKeyPress('str', $event)"
                                @paste="handlePaste('str', $event)"
                                @keydown.enter.stop.prevent
                                v-model="module.Name"
                                maxlength="512"
                                prepend-icon="mdi-card-text"
                              ></v-text-field>
                            </validation-provider>
                          </v-col>
                          <v-col cols="12" class="py-0">
                            <v-text-field
                              :label="$t('adminModuleLabelWebservice')"
                              :disabled="!edit"
                              @keypress="handleKeyPress('str', $event)"
                              @paste="handlePaste('str', $event)"
                              @keydown.enter.stop.prevent
                              v-model="module.UrlWebService"
                              maxlength="512"
                              prepend-icon="mdi-web"
                            ></v-text-field>
                          </v-col>
                          <v-col cols="12" class="py-0" v-if="!module.Admin">
                            <validation-provider
                              v-slot="{ errors }"
                              :rules="{
                                required: !module.Admin,
                              }"
                            >
                              <v-autocomplete
                                :label="$t('adminModuleLabelCompany')"
                                :disabled="!edit || module.Admin"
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
                          <v-col cols="12" md="8" class="py-0">
                            <v-autocomplete
                              :label="$t('adminModuleLabelParentId')"
                              :disabled="!edit"
                              :items="modules"
                              :no-data-text="$t('listNoData')"
                              v-model="module.ParentId"
                              prepend-icon="mdi-relation-one-to-one"
                            ></v-autocomplete>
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
          <template v-slot:[`group.header`]="{ items, isOpen, toggle }">
            <th colspan="7">
              <v-icon @click="toggle"
                >{{ isOpen ? "mdi-minus" : "mdi-plus" }}
              </v-icon>
              {{ items[0].Admin ? $t("siteAdmin") : $t("sitePortal") }}
            </th>
          </template>
          <template v-slot:[`item.TypeId`]="{ item }">
            {{ getTypeText(item.TypeId) }}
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
            <v-btn color="primary" icon @click.stop="viewModule(item, true)">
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
  name: "AdminModule",

  components: {
    DialogLoading,
    DialogDelete,
    DialogLog,
    ValidationObserver,
    ValidationProvider,
  },

  mixins: [formMixin, viewMixin],

  data: () => ({
    companies: [],
    companySelected: [],
    modules: [],
  }),

  computed: {
    ...mapState({
      lang: (state) => state.session.lang,
      companyList: (state) => state.company.listS,
      moduleList: (state) => state.module.listS,
      module: (state) => state.module.module,
      company: (state) => state.module.company,
      filter: (state) => state.module.filter,
      list: (state) => state.module.list,
      result: (state) => state.module.result,
    }),

    getTypes() {
      return i18n.t("adminModuleType");
    },

    getAdmin() {
      return [
        { text: i18n.t("siteAdmin"), value: true },
        { text: i18n.t("sitePortal"), value: false },
      ];
    },
  },

  methods: {
    ...mapActions({
      alertClean: "alert/clean",
      sessionMenuInit: "session/menuInit",
      companyListAll: "company/listAll",
      moduleListAll: "module/listAll",
      moduleViewAll: "module/viewAll",
      moduleView: "module/view",
      moduleNew: "module/new",
      moduleInsert: "module/insert",
      moduleUpdate: "module/update",
      moduleDelete: "module/delete",
      moduleClean: "module/clean",
    }),

    async getList() {
      await this.getCompanyAll();
    },

    async getViewAll() {
      this.viewLoading = true;
      const filter = {};
      await this.moduleViewAll({ filter });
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

    async updAdmin(value) {
      this.companySelected = value ? ["0"] : [];
      await this.getModuleAll();
    },

    getTypeText(value) {
      let t = this.getTypes.filter((t) => t.value == value);
      return t[0] === null || t[0] === undefined ? "" : t[0].text;
    },

    viewLog(id) {
      this.dialogLogId = id;
      this.dialogLog = true;
    },

    async viewModule(item, edit) {
      this.edit = edit;
      this.module.Id = item.Id;
      const { module } = this;
      await this.moduleView({ module });
      if (!this.result) return;
      if (this.module.CompanyAll) this.companySelected = ["0"];
      else {
        this.company.forEach((c) => {
          this.companySelected.push(c.Id);
        });
      }
      await this.getModuleAll();
      this.dialogForm = true;
      this.$nextTick(() => {
        this.$refs.observer.reset();
      });
    },

    async newModule() {
      await this.moduleNew();
      this.reset();
      this.edit = true;
      this.dialogForm = true;
    },

    deleteConfirm(item) {
      this.module.Id = item.Id;
      this.dialogDeleteData = {
        title: i18n.tc("adminModuleTitle", 0),
        content: item.Code + " - " + item.Name,
      };
      this.dialogDelete = true;
    },

    async deleteResponse(confirm) {
      if (confirm) {
        const { module } = this;
        await this.moduleDelete({ module });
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

    reset() {
      this.module.Id = null;
      this.companySelected = [];
    },

    async getCompanyAll() {
      const filter = {};
      await this.companyListAll({ filter });
      this.companies = [
        { text: i18n.tc("labelAll", 1), value: "0", disabled: false },
        ...this.companyList,
      ];
    },

    async getModuleAll() {
      const filter = { Admin: this.module.Admin };
      await this.moduleListAll({ filter });
      this.modules = [
        { text: "", value: "", disabled: false },
        ...this.moduleList,
      ];
    },

    getCompanyDisabled() {
      this.companies = [];
      this.companies.push({ text: i18n.tc("labelAll", 1), value: "0" });
      this.company.forEach((c) => {
        this.companies.push({ text: c.Code + " - " + c.Name, value: c.Id });
      });
    },

    async handleSubmit(invalid, e) {
      e.preventDefault();
      if (invalid || this.submitted) return false;
      this.dialogLoading = true;
      this.alertClean();
      this.submitted = true;
      let company = [];
      if (this.companySelected[0] == "0") this.module.CompanyAll = true;
      else {
        this.module.CompanyAll = false;
        this.companySelected.forEach((c) => {
          company.push({ id: c });
        });
      }

      if (common.isEmpty(this.module.Active)) this.module.Active = false;

      const { module } = this;
      if (this.module.Id == null) await this.moduleInsert({ module, company });
      else await this.moduleUpdate({ module, company });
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
    this.getList();
  },

  watch: {
    lang() {
      this.getList();
    },

    companySelected(newCS) {
      if (newCS.length === 0) {
        this.companies.forEach((c) => {
          c.disabled = false;
        });
      } else if (newCS.find((e) => e == "0") !== undefined) {
        this.companies.forEach((c) => {
          if (c.value != "0") c.disabled = true;
        });
      } else this.companies[0].disabled = true;
    },
  },

  beforeDestroy() {
    this.moduleClean();
  },
};
</script>

<style scoped>
</style>