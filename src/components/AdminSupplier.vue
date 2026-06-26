<template>
  <v-container id="site" fluid tag="section" class="main-container pa-6 pt-4">
    <v-row v-if="site">
      <v-col cols="12">
        <v-data-table
          :headers="$t('supplierTableHeader')"
          :items="list"
          :search="search"
          :custom-filter="filterText"
          :items-per-page="50"
          :item-class="rowClass"
          :loader-height="1"
          :loading="viewLoading"
          :loading-text="$t('loading')"
          :no-data-text="$t('listNoData')"
          :footer-props="{ 'items-per-page-options': [25, 50, 100, -1], 'items-per-page-text':$t('rowperpage') }"
          @click:row="viewSite($event, false)"
          sort-by="Name"
          class="elevation-1 text-truncate default-height fixed-last-column" dense fixed-header
        >
          <template v-slot:top>
            <v-toolbar>
              <v-toolbar-title>{{ $tc("siteTupplier", 1) }}</v-toolbar-title>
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
                v-if="site"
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
                    @click="newSite()"
                  >
                    <v-icon left> mdi-plus</v-icon> {{ $t("buttonNew") }}
                  </v-btn>
                </template>
                <validation-observer ref="observer" v-slot="{ invalid }">
                  <v-form
                    @submit.prevent="handleSubmit(invalid, $event)"
                    name="form-site"
                  >
                    <v-card class="elevation-0 pa-0 ma-0">
                      <v-toolbar color="primary" dark>
                        <v-toolbar-title>{{
                          $tc("siteTupplier", 0)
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
                          <v-col cols="12" md="4" class="pb-0 pt-2">
                            <validation-provider
                              v-slot="{ errors }"
                              :rules="{
                                required: true,
                              }"
                            >
                              <v-text-field
                                :label="$t('supplierLabelName')"
                                :disabled="!edit"
                                :error-messages="errors"
                                @keypress="handleKeyPress('str', $event)"
                                @paste="handlePaste('str', $event)"
                                @keydown.enter.stop.prevent
                                v-model="site.Name"
                                maxlength="256"
                                prepend-icon="mdi-account"
                              ></v-text-field>
                            </validation-provider>
                          </v-col>
                          <v-col cols="12" md="6" class="pb-0 pt-2">
                            <validation-provider
                              v-slot="{ errors }"
                              :rules="{
                                required: true,
                              }"
                            >
                              <v-text-field
                                :label="$t('supplierLabelTin')"
                                :disabled="!edit"
                                :error-messages="errors"
                                @keypress="handleKeyPress('str', $event)"
                                @paste="handlePaste('str', $event)"
                                @keydown.enter.stop.prevent
                                v-model="site.TIN"
                                maxlength="256"
                                prepend-icon="mdi-card-text"
                              ></v-text-field>
                            </validation-provider>
                          </v-col>
                          <v-col cols="12" md="6" class="pb-0 pt-2">
                            <validation-provider
                              v-slot="{ errors }"
                              :rules="{
                                required: true,
                              }"
                            >
                              <v-text-field
                                label="Code"
                                :disabled="!edit"
                                :error-messages="errors"
                                @keypress="handleKeyPress('str', $event)"
                                @paste="handlePaste('str', $event)"
                                @keydown.enter.stop.prevent
                                v-model="site.Code"
                                maxlength="10"
                                prepend-icon="mdi-card-text"
                              ></v-text-field>
                            </validation-provider>
                          </v-col>
                          <v-col cols="12" md="2" class="pb-0 pt-2">
                            <v-switch
                              :label="
                                site.Active
                                  ? $t('booleanActive')
                                  : $t('booleanInactive')
                              "
                              :disabled="!edit"
                              v-model="site.Active"
                              color="green"
                            ></v-switch>
                          </v-col>
                          <v-col cols="12" md="6">
                            <validation-provider
                              v-slot="{ errors }"
                              :rules="{
                                required: true,
                              }"
                            >
                              <v-autocomplete
                                chips
                                multiple
                                :label="$t('siteLabelCompany')"
                                :items="companies"
                                :disabled="!edit"
                                :error-messages="errors"
                                v-model="companySelected"
                                prepend-icon="mdi-domain"
                              ></v-autocomplete>
                            </validation-provider>
                          </v-col>
                          <v-col cols="12" md="6">
                            <validation-provider
                              v-slot="{ errors }"
                              :rules="{
                                required: true,
                              }"
                            >
                            <v-autocomplete
                                chips
                                multiple
                                :label="$t('siteLabelOrder')"
                                :items="purchaseOrder"
                                :disabled="!edit"
                                :error-messages="errors"
                                v-model="orderSelected"
                                prepend-icon="mdi-domain"
                              ></v-autocomplete>
                            </validation-provider>
                          </v-col>
                          <v-col cols="12">
                          <v-expansion-panels v-model="invoicePanelE" multiple>
                            <v-expansion-panel>
                              <v-expansion-panel-header class="text-h4">{{
                                $t("siteLabelInvoiceE")
                              }}</v-expansion-panel-header>
                              <v-expansion-panel-content>
                                <v-row>
                                  <v-col cols="12" md="6">
                                    <validation-provider
                                      v-slot="{ errors }"
                                      :rules="{
                                        required: validationInvoiceE,
                                      }"
                                      >
                                        <v-autocomplete
                                          chips
                                          clearable
                                          :label="$t('siteLabelInvoiceType')"
                                          :items="[invoiceOption[0]]"
                                          :disabled="!edit"
                                          :error-messages="errors"
                                          @change="handleChangeInvoiceE"
                                          v-model="invoiceOptionSelectedE"
                                          prepend-icon="mdi-receipt-text-outline"
                                        ></v-autocomplete>
                                  </validation-provider>
                                  </v-col>
                                  <v-col cols="12" md="6">
                                    <validation-provider
                                      v-slot="{ errors }"
                                      :rules="{
                                        required: validationInvoiceE,
                                      }"
                                      >
                                        <v-autocomplete
                                          chips
                                          clearable
                                          :label="$t('siteLabelInvoiceStatus')"
                                          :items="invoiceStatus"
                                          :disabled="!edit"
                                          :error-messages="errors"
                                          v-model="invoiceStatusSelectedE"
                                          prepend-icon="mdi-receipt-text-outline"
                                        ></v-autocomplete>
                                  </validation-provider>
                                  </v-col>
                                  <v-col cols="12" md="6">
                                    <validation-provider
                                      v-slot="{ errors }"
                                      :rules="{
                                        required: validationInvoiceE,
                                      }"
                                      >
                                        <v-autocomplete
                                          chips
                                          clearable
                                          :label="$t('siteLabelInvoiceOrder')"
                                          :items="invoiceType"
                                          :disabled="!edit"
                                          :error-messages="errors"
                                          v-model="invoiceTypeSelectedE"
                                          prepend-icon="mdi-receipt-text-outline"
                                        ></v-autocomplete>
                                  </validation-provider>
                                  </v-col>
                                  <v-col cols="12" md="6">
                                    <validation-provider
                                      v-slot="{ errors }"
                                      :rules="{
                                        required: validationInvoiceE,
                                      }"
                                      >
                                        <v-autocomplete
                                          chips
                                          clearable
                                          :label="$t('siteLabelOrder')"
                                          :items="withHoldingTax"
                                          :disabled="!edit"
                                          :error-messages="errors"
                                          v-model="withHoldingTaxSelectedE"
                                          prepend-icon="mdi-receipt-text-outline"
                                        ></v-autocomplete>
                                  </validation-provider>
                                  </v-col>
                                </v-row>
                              </v-expansion-panel-content>
                            </v-expansion-panel>
                          </v-expansion-panels>
                          </v-col>
                          <v-col cols="12">
                          <v-expansion-panels v-model="invoicePanelNoE" multiple>
                            <v-expansion-panel>
                              <v-expansion-panel-header class="text-h4">{{
                                $t("siteLabelInvoiceNotE")
                              }}</v-expansion-panel-header>
                              <v-expansion-panel-content>
                                <v-row>
                                  <v-col cols="12" md="6">
                                    <validation-provider
                                      v-slot="{ errors }"
                                      :rules="{
                                        required: validationInvoiceNoE,
                                      }"
                                      >
                                        <v-autocomplete
                                          chips
                                          clearable
                                          :label="$t('siteLabelInvoiceType')"
                                          :items="[invoiceOption[1]]"
                                          :disabled="!edit"
                                          :error-messages="errors"
                                          v-model="invoiceOptionSelectedNoE"
                                          @change="handleChangeInvoiceNoE"
                                          prepend-icon="mdi-receipt-text-outline"
                                        ></v-autocomplete>
                                  </validation-provider>
                                  </v-col>
                                  <v-col cols="12" md="6">
                                    <validation-provider
                                      v-slot="{ errors }"
                                      :rules="{
                                        required: validationInvoiceNoE,
                                      }"
                                      >
                                        <v-autocomplete
                                          chips
                                          clearable
                                          :label="$t('siteLabelInvoiceStatus')"
                                          :items="invoiceStatus"
                                          :disabled="!edit"
                                          :error-messages="errors"
                                          v-model="invoiceStatusSelectedNoE"
                                          prepend-icon="mdi-receipt-text-outline"
                                        ></v-autocomplete>
                                  </validation-provider>
                                  </v-col>
                                  <v-col cols="12" md="6">
                                    <validation-provider
                                      v-slot="{ errors }"
                                      :rules="{
                                        required: validationInvoiceNoE,
                                      }"
                                      >
                                        <v-autocomplete
                                          chips
                                          clearable
                                          :label="$t('siteLabelInvoiceOrder')"
                                          :items="invoiceType"
                                          :disabled="!edit"
                                          :error-messages="errors"
                                          v-model="invoiceTypeSelectedNoE"
                                          prepend-icon="mdi-receipt-text-outline"
                                        ></v-autocomplete>
                                  </validation-provider>
                                  </v-col>
                                  <v-col cols="12" md="6">
                                    <validation-provider
                                      v-slot="{ errors }"
                                      :rules="{
                                        required: validationInvoiceNoE,
                                      }"
                                      >
                                        <v-autocomplete
                                          chips
                                          clearable
                                          :label="$t('siteLabelOrder')"
                                          :items="withHoldingTax"
                                          :disabled="!edit"
                                          :error-messages="errors"
                                          v-model="withHoldingTaxSelectedNoE"
                                          prepend-icon="mdi-receipt-text-outline"
                                        ></v-autocomplete>
                                  </validation-provider>
                                  </v-col>
                                </v-row>
                              </v-expansion-panel-content>
                            </v-expansion-panel>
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
          <template v-slot:[`item.ModifiedBy`]="{ item }">
            {{ parseDateTimeSAPToLocal(item.ModifiedDate) }}
            {{ $t("listLastModifiedBy") }} {{ item.ModifiedBy }}
          </template>
          <template v-slot:[`item.Active`]="{ item }">
            {{ item.Active ? $t("booleanActive") : $t("booleanInactive") }}
          </template>
          <template v-slot:[`item.Actions`]="{ item }">
            <v-btn color="primary" icon @click.stop="viewSite(item, true)">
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
          <template v-slot:[`item.Company`]="{ item }">
            {{ getViewAllCompany(item.Company) }}
          </template>
          <template v-slot:[`footer.page-text`]="items"> 
        {{ items.pageStart }} - {{ items.pageStop }} {{ $t('listOf') }} {{ items.itemsLength }}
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
  name: "SiteMain",
  components: {
    DialogLoading,
    DialogDelete,
    DialogLog,
    ValidationObserver,
    ValidationProvider,
  },

  mixins: [formMixin, viewMixin],

  data: () => ({
    search: '',
    companySelected:[],
    orderSelected: [],

    invoiceOptionSelectedE:[],
    invoiceStatusSelectedE:[],
    invoiceTypeSelectedE:[],
    withHoldingTaxSelectedE:[],

    invoiceOptionSelectedNoE:[],
    invoiceStatusSelectedNoE:[],
    invoiceTypeSelectedNoE:[],
    withHoldingTaxSelectedNoE:[],

    invoicePanelE: [0],
    invoicePanelNoE: [0],
    validationInvoiceE: false,
    validationInvoiceNoE: false
  }),

  computed: {
    ...mapState({
      companyList: (state) => state.company.listS,
      purchaseOrderTypeList: (state) => state.purchaseOrderType.listS,
      invoiceOptionListComputed: (state) => state.invoiceOption.listS,
      invoiceStatusListComputed: (state) => state.invoiceStatus.listS,
      invoiceTypeListComputed: (state) => state.invoiceType.listS,
      withHoldingTaxOptionListComputed: (state) => state.withHoldingTaxOption.listS,
      site: (state) => state.supplier.site,
      company: (state) => state.supplier.company,
      orderType: (state) => state.supplier.purchaseOrderType,
      invoiceTypeSupplier: (state) => state.supplier.invoiceType,
      filter: (state) => state.supplier.filter,
      list: (state) => state.supplier.list,
      result: (state) => state.supplier.result,
    }),
  },

  methods: {
    ...mapActions({
      alertClean: "alert/clean",
      sessionMenuInit: "session/menuInit",
      companyListAll: "company/listAll",
      purchaseOrderTypeListAll: "purchaseOrderType/listAll",
      invoiceTypeListAll: "invoiceType/listAll",
      invoiceStatusListAll: "invoiceStatus/listAll",
      invoiceOptionListAll: "invoiceOption/listAll",
      withHoldingTaxOptionListAll: "withHoldingTaxOption/listAll",
      siteViewAll: "supplier/viewAll",
      siteView: "supplier/view",
      siteNew: "supplier/new",
      siteInsert: "supplier/insert",
      siteUpdate: "supplier/update",
      siteDelete: "supplier/delete",
      siteClean: "supplier/clean",
    }),

    async getViewAll() {
      this.viewLoading = true;
      const filter = {};
      await this.siteViewAll({ filter });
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

    async viewSite(item, edit) {
      this.companySelected = []
      this.orderSelected = []

      this.invoiceOptionSelectedE = [];
      this.invoiceStatusSelectedE = [];
      this.invoiceTypeSelectedE = [];
      this.withHoldingTaxSelectedE = [];

      this.invoiceOptionSelectednoE = [];
      this.invoiceStatusSelectednoE = [];
      this.invoiceTypeSelectednoE = [];
      this.withHoldingTaxSelectednoE = [];

      this.edit = edit;
      this.site.Id = item.Id;
      const { site } = this;
      await this.siteView({ site });
      if (!this.result) return false;
      if (common.isEmpty(this.company)) this.companySelected = ["0"];
      else {
        this.company.forEach((c) => {
          this.companySelected.push(c.Id);
        });
      }
      if (common.isEmpty(this.orderType)) this.orderSelected = [];
      else {
        this.orderType.forEach((c) => {
          this.orderSelected.push(c.Id);
        });
      }
      if (common.isEmpty(this.invoiceTypeSupplier)) {
        this.invoiceOptionSelectedE = []
        this.invoiceStatusSelectedE = []
        this.invoiceTypeSelectedE = []
        this.withHoldingTaxSelectedE = []

        this.invoiceOptionSelectedNoE = []
        this.invoiceStatusSelectedNoE = []
        this.invoiceTypeSelectedNoE = []
        this.withHoldingTaxSelectedNoE = []

        this.validationInvoiceE = false,
        this.validationInvoiceNoE = false
      }
      else {
                  this.invoiceOptionSelectedNoE = []
                  this.invoiceStatusSelectedNoE = []
                  this.invoiceTypeSelectedNoE = []
                  this.withHoldingTaxSelectedNoE = []
                  this.invoiceOptionSelectedE = []
                  this.invoiceStatusSelectedE = []
                  this.invoiceTypeSelectedE = []
                  this.withHoldingTaxSelectedE = []
                  this.validationInvoiceE = false
                  this.validationInvoiceNoE = false

              this.invoiceTypeSupplier.forEach((c) => {
                let typeInvoice = this.invoiceOption.find(invoiceData => invoiceData.value == c.InvoiceOptionId);
                let typeInvoiceSplit = typeInvoice.text.split('-');
                if(typeInvoiceSplit[0].trim() === 'EL'){
                  this.invoiceOptionSelectedE = c.InvoiceOptionId
                  this.invoiceStatusSelectedE = c.InvoiceStatusId
                  this.invoiceTypeSelectedE = c.InvoiceTypeId
                  this.withHoldingTaxSelectedE = c.WithHoldingTaxOptionId
                }
                if(typeInvoiceSplit[0].trim() === 'NE'){
                  this.invoiceOptionSelectedNoE = c.InvoiceOptionId
                  this.invoiceStatusSelectedNoE = c.InvoiceStatusId
                  this.invoiceTypeSelectedNoE = c.InvoiceTypeId
                  this.withHoldingTaxSelectedNoE = c.WithHoldingTaxOptionId
                }
             }); 
            }
            
      this.$forceUpdate();
      this.dialogForm = true;
      this.$nextTick(() => {
        this.$refs.observer.reset();
      });
    },

    async newSite() {
      this.companySelected = []
      this.orderSelected = []

      this.invoiceOptionSelectedE = [];
      this.invoiceStatusSelectedE = [];
      this.invoiceTypeSelectedE = [];
      this.withHoldingTaxSelectedE = [];

      this.invoiceOptionSelectedNoE = [];
      this.invoiceStatusSelectedNoE = [];
      this.invoiceTypeSelectedNoE = [];
      this.withHoldingTaxSelectedNoE = [];

      this.validationInvoiceE = false
      this.validationInvoiceNoE = false

      await this.siteNew();
      this.edit = true;
      this.dialogForm = true;

      this.$forceUpdate();
      this.$nextTick(() => {
        this.reset();
        this.$refs.observer.reset();
      });
    },

    deleteConfirm(item) {
      this.site.Id = item.Id;
      this.dialogDeleteData = {
        title: i18n.tc("siteTupplier", 0),
        content: item.Name,
      };
      this.dialogDelete = true;
    },

    async deleteResponse(confirm) {
      if (confirm) {
        // const { site } = this;
        const site = this.site.Id
        await this.siteDelete({ site });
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
      this.site.Id = null;
      await this.getCompanyAll();
    },

    async getCompanyAll() {
      const filter = {};
      await this.companyListAll({ filter });
      this.companies = [...this.companyList];
      await this.purchaseOrderTypeListAll({filter});
      this.purchaseOrder = [...this.purchaseOrderTypeList];

      await this.invoiceOptionListAll({filter});
      this.invoiceOption = [...this.invoiceOptionListComputed];

      await this.invoiceStatusListAll({filter});
      this.invoiceStatus = [...this.invoiceStatusListComputed];

      await this.invoiceTypeListAll({filter});
      this.invoiceType = [...this.invoiceTypeListComputed];

      await this.withHoldingTaxOptionListAll({filter});
      this.withHoldingTax = [...this.withHoldingTaxOptionListComputed]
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

      let orderType = [];
      this.orderSelected.forEach((c) => {
        orderType.push({ Id: c });
      });

      // invoice type
      
      let invoiceE = { 'InvoiceOptionId': this.invoiceOptionSelectedE === null ? [] : this.invoiceOptionSelectedE, 'InvoiceStatusId': this.invoiceStatusSelectedE, 'InvoiceTypeId': this.invoiceTypeSelectedE, 'WithHoldingTaxOptionId': this.withHoldingTaxSelectedE };

      let invoiceNoE = { 'InvoiceOptionId': this.invoiceOptionSelectedNoE === null ? [] : this.invoiceOptionSelectedNoE, 'InvoiceStatusId': this.invoiceStatusSelectedNoE, 'InvoiceTypeId': this.invoiceTypeSelectedNoE, 'WithHoldingTaxOptionId': this.withHoldingTaxSelectedNoE };

      if (common.isEmpty(this.site.Active)) this.site.Active = false;
      this.site.Deleted = false;
      const { site } = this;
      if (this.site.Id == null) await this.siteInsert({ site, company, orderType, invoiceE, invoiceNoE });
      else await this.siteUpdate({ site, company, orderType, invoiceE, invoiceNoE });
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

    handleChangeInvoiceE(){
      if((typeof(this.invoiceOptionSelectedE) === 'string')){
        this.validationInvoiceE = true
      }
      if(this.invoiceOptionSelectedE === null){
        this.validationInvoiceE = false
        this.invoiceStatusSelectedE = [];
        this.invoiceTypeSelectedE = [];
        this.withHoldingTaxSelectedE = [];
      }
    },

    handleChangeInvoiceNoE(){
      if((typeof(this.invoiceOptionSelectedNoE) === 'string')){
        this.validationInvoiceNoE = true
      }
      if(this.invoiceOptionSelectedNoE === null){
        this.validationInvoiceNoE = false
        this.invoiceStatusSelectedNoE = []
        this.invoiceTypeSelectedNoE = []
        this.withHoldingTaxSelectedNoE = []
      }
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
    this.siteClean();
  },
};
</script>

<style scoped>
</style>