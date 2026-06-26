<template>
  <v-container id="site" fluid tag="section" class="main-container pa-6 pt-4">
    <v-row v-if="site">
      <v-col cols="12">
        <v-data-table
          :headers="$t('siteTableHeader')"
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
          @click:row="viewSite($event, false)"
          sort-by="Name"
          class="elevation-1 text-truncate default-height fixed-last-column" dense fixed-header
        >
          <template v-slot:top>
            <v-toolbar>
              <v-toolbar-title>{{ $tc("siteTitle", 1) }}</v-toolbar-title>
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
                          $tc("siteTitle", 0)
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
                                :label="$t('siteLabelName')"
                                :disabled="!edit"
                                :error-messages="errors"
                                @keypress="handleKeyPress('str', $event)"
                                @paste="handlePaste('str', $event)"
                                @keydown.enter.stop.prevent
                                v-model="site.Name"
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
                                :label="$t('siteLabelUrl')"
                                :disabled="!edit"
                                :error-messages="errors"
                                @keypress="handleKeyPress('str', $event)"
                                @paste="handlePaste('str', $event)"
                                @keydown.enter.stop.prevent
                                v-model="site.Url"
                                maxlength="256"
                                prepend-icon="mdi-web"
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
                          <v-col cols="12" md="10">
                            <validation-provider
                              v-slot="{ errors }"
                              :rules="{
                                required: true,
                              }"
                            >
                              <v-autocomplete
                                :label="$t('siteLabelCompany')"
                                :items="companies"
                                :disabled="!edit"
                                :error-messages="errors"
                                v-model="site.CompanyId"
                                prepend-icon="mdi-domain"
                              ></v-autocomplete>
                            </validation-provider>
                          </v-col>
                        </v-row>
                        <v-row>
                          <v-col cols="12">
                            <v-expansion-panels v-model="captchaPanel" multiple>
                              <v-expansion-panel>
                                <v-expansion-panel-header class="text-h4 py-0">
                                  <v-switch
                                    :label="$t('siteLabelCaptcha')"
                                    :disabled="!edit"
                                    v-model="site.GoogleRecaptcha"
                                    color="green"
                                  ></v-switch>
                                </v-expansion-panel-header>
                                <v-expansion-panel-content>
                                  <v-row>
                                    <v-col cols="12" class="py-0">
                                      <validation-provider
                                        v-slot="{ errors }"
                                        :rules="{
                                          required: site.GoogleRecaptcha,
                                        }"
                                      >
                                        <v-text-field
                                          :label="$t('siteLabelCaptchaSiteKey')"
                                          :disabled="
                                            !edit || !site.GoogleRecaptcha
                                          "
                                          :error-messages="errors"
                                          @keypress="
                                            handleKeyPress('str', $event)
                                          "
                                          @paste="handlePaste('str', $event)"
                                          @keydown.enter.stop.prevent
                                          v-model="site.GoogleRecaptchaSiteKey"
                                          maxlength="128"
                                          prepend-icon="mdi-key"
                                        ></v-text-field
                                      ></validation-provider>
                                    </v-col>
                                  </v-row>
                                </v-expansion-panel-content>
                              </v-expansion-panel>
                            </v-expansion-panels>
                          </v-col>
                        </v-row>
                        <v-row>
                          <v-col cols="12">
                            <v-expansion-panels
                              v-model="msgStartPanel"
                              multiple
                            >
                              <v-expansion-panel>
                                <v-expansion-panel-header class="text-h4 py-0">
                                  <v-switch
                                    :label="$t('siteLabelMsgStart')"
                                    :disabled="!edit"
                                    v-model="site.MsgStart"
                                    color="green"
                                  ></v-switch>
                                </v-expansion-panel-header>
                                <v-expansion-panel-content>
                                  <v-row>
                                    <v-col cols="12" class="py-0">
                                      <validation-provider
                                        v-slot="{ errors }"
                                        :rules="{
                                          required: site.MsgStart,
                                        }"
                                      >
                                        <v-textarea
                                          :label="$t('siteLabelMsgStartBody')"
                                          :disabled="!edit || !site.MsgStart"
                                          :error-messages="errors"
                                          @keypress="
                                            handleKeyPress('str', $event)
                                          "
                                          @paste="handlePaste('str', $event)"
                                          @keydown.enter.stop.prevent
                                          v-model="site.MsgStartBody"
                                          class="text-caption"
                                          prepend-icon="mdi-text"
                                          rows="3"
                                        ></v-textarea>
                                      </validation-provider>
                                    </v-col>
                                  </v-row>
                                </v-expansion-panel-content>
                              </v-expansion-panel>
                            </v-expansion-panels>
                          </v-col>
                        </v-row>
                        <v-row>
                          <v-col cols="12">
                            <v-expansion-panels v-model="msgOutPanel" multiple>
                              <v-expansion-panel>
                                <v-expansion-panel-header class="text-h4 py-0">
                                  <v-switch
                                    :label="$t('siteLabelMsgOut')"
                                    :disabled="!edit"
                                    v-model="site.MsgOut"
                                    color="green"
                                  ></v-switch>
                                </v-expansion-panel-header>
                                <v-expansion-panel-content>
                                  <v-row>
                                    <v-col cols="12" class="py-0">
                                      <validation-provider
                                        v-slot="{ errors }"
                                        :rules="{
                                          required: site.MsgOut,
                                        }"
                                      >
                                        <v-textarea
                                          :label="$t('siteLabelMsgOutBody')"
                                          :disabled="!edit || !site.MsgOut"
                                          :error-messages="errors"
                                          @keypress="
                                            handleKeyPress('str', $event)
                                          "
                                          @paste="handlePaste('str', $event)"
                                          @keydown.enter.stop.prevent
                                          v-model="site.MsgOutBody"
                                          class="text-caption"
                                          prepend-icon="mdi-text"
                                          rows="3"
                                        ></v-textarea>
                                      </validation-provider>
                                    </v-col>
                                  </v-row>
                                </v-expansion-panel-content>
                              </v-expansion-panel>
                            </v-expansion-panels>
                          </v-col>
                        </v-row>
                        <v-row>
                          <v-col cols="12">
                            <v-expansion-panels v-model="imagePanel" multiple>
                              <v-expansion-panel>
                                <v-expansion-panel-header class="text-h4 py-0">
                                  {{ $t("siteLabelImage") }}
                                </v-expansion-panel-header>
                                <v-expansion-panel-content class="py-0">
                                  <v-row>
                                    <v-col cols="12" md="3">
                                      <v-subheader class="pl-0">{{
                                        $t("siteLabelColorPrimary")
                                      }}</v-subheader>
                                    </v-col>
                                    <v-col cols="12" md="9">
                                      <v-row>
                                        <v-color-picker
                                          :disabled="!edit"
                                          v-model="colorPicker"
                                          mode="hexa"
                                          hide-canvas
                                        ></v-color-picker>
                                      </v-row>
                                    </v-col>
                                  </v-row>
                                  <v-row>
                                    <v-col cols="12" md="3">
                                      <v-subheader class="pl-0">{{
                                        $t("siteLabelFavicon")
                                      }}</v-subheader>
                                      <div class="text-caption" v-if="edit">
                                        {{ $t("siteLabelImageWidth") }}: 16px<br />
                                        {{ $t("siteLabelImageHeight") }}: 16px
                                        <br />
                                        <v-btn
                                          v-if="
                                            !parseIsEmpty(site.ImageFaviconFile)
                                          "
                                          class="mt-3"
                                          color="red darken-1"
                                          outlined
                                          x-small
                                          @click.stop="
                                            site.ImageFaviconFile = null
                                          "
                                          ><v-icon left class="mr-1">
                                            mdi-delete </v-icon
                                          >{{ $t("buttonDelete") }}
                                        </v-btn>
                                      </div>
                                    </v-col>
                                    <v-col cols="12" md="9">
                                      <v-row v-if="edit">
                                        <v-col cols="12" md="9">
                                          <v-file-input
                                            :label="$t('siteLabelFavicon')"
                                            v-model="imageFaviconFile"
                                            accept="image/*"
                                            show-size
                                          ></v-file-input>
                                        </v-col>
                                        <v-col cols="12" md="3" class="mt-3">
                                          <v-btn
                                            color="primary"
                                            elevation="4"
                                            :disabled="
                                              parseIsEmpty(imageFaviconFile)
                                            "
                                            :dark="
                                              !parseIsEmpty(imageFaviconFile)
                                            "
                                            class="mb-2 mt-2 mr-12"
                                            small
                                            @click.stop="
                                              createBase64ImageFavicon(
                                                imageFaviconFile
                                              )
                                            "
                                          >
                                            <v-icon left>mdi-upload</v-icon>
                                            {{ $t("buttonUpload") }}
                                          </v-btn>
                                        </v-col>
                                      </v-row>
                                      <v-img
                                        :src="site.ImageFaviconFile"
                                        width="16px"
                                        height="16px"
                                      />
                                    </v-col>
                                  </v-row>
                                  <v-row>
                                    <v-col cols="12" md="3">
                                      <v-subheader class="pl-0">{{
                                        $t("siteLabelLogotype")
                                      }}</v-subheader>
                                      <div class="text-caption" v-if="edit">
                                        {{ $t("siteLabelImageWidth") }}:
                                        155px<br />
                                        {{ $t("siteLabelImageHeight") }}: 45px
                                        <br />
                                        <v-btn
                                          v-if="
                                            !parseIsEmpty(
                                              site.ImageLogotypeFile
                                            )
                                          "
                                          class="mt-3"
                                          color="red darken-1"
                                          outlined
                                          x-small
                                          @click.stop="
                                            site.ImageLogotypeFile = null
                                          "
                                          ><v-icon left class="mr-1">
                                            mdi-delete </v-icon
                                          >{{ $t("buttonDelete") }}
                                        </v-btn>
                                      </div>
                                    </v-col>
                                    <v-col cols="12" md="9">
                                      <v-row v-if="edit">
                                        <v-col cols="12" md="9">
                                          <v-file-input
                                            :label="$t('siteLabelLogotype')"
                                            v-model="imageLogotypeFile"
                                            accept="image/*"
                                            show-size
                                          ></v-file-input>
                                        </v-col>
                                        <v-col cols="12" md="3" class="mt-3">
                                          <v-btn
                                            color="primary"
                                            elevation="4"
                                            :disabled="
                                              parseIsEmpty(imageLogotypeFile)
                                            "
                                            :dark="
                                              !parseIsEmpty(imageLogotypeFile)
                                            "
                                            class="mb-2 mt-2 mr-12"
                                            small
                                            @click.stop="
                                              createBase64ImageLogotype(
                                                imageLogotypeFile
                                              )
                                            "
                                          >
                                            <v-icon left>mdi-upload</v-icon>
                                            {{ $t("buttonUpload") }}
                                          </v-btn>
                                        </v-col>
                                      </v-row>
                                      <v-img
                                        :src="site.ImageLogotypeFile"
                                        width="155px"
                                        height="45px"
                                      />
                                    </v-col>
                                  </v-row>
                                  <v-row>
                                    <v-col cols="12" md="3">
                                      <v-subheader class="pl-0">{{
                                        $t("siteLabelHome")
                                      }}</v-subheader>
                                      <div class="text-caption" v-if="edit">
                                        {{ $t("siteLabelImageWidth") }}:
                                        440px<br />
                                        {{ $t("siteLabelImageHeight") }}: 440px
                                        <br />
                                        <v-btn
                                          v-if="
                                            !parseIsEmpty(site.ImageHomeFile)
                                          "
                                          class="mt-3"
                                          color="red darken-1"
                                          outlined
                                          x-small
                                          @click.stop="
                                            site.ImageHomeFile = null
                                          "
                                          ><v-icon left class="mr-1">
                                            mdi-delete </v-icon
                                          >{{ $t("buttonDelete") }}
                                        </v-btn>
                                      </div>
                                    </v-col>
                                    <v-col cols="12" md="9">
                                      <v-row v-if="edit">
                                        <v-col cols="12" md="9">
                                          <v-file-input
                                            :label="$t('siteLabelHome')"
                                            v-model="imageHomeFile"
                                            accept="image/*"
                                            show-size
                                          ></v-file-input>
                                        </v-col>
                                        <v-col cols="12" md="3" class="mt-3">
                                          <v-btn
                                            color="primary"
                                            elevation="4"
                                            :disabled="
                                              parseIsEmpty(imageHomeFile)
                                            "
                                            :dark="!parseIsEmpty(imageHomeFile)"
                                            class="mb-2 mt-2 mr-12"
                                            small
                                            @click.stop="
                                              createBase64ImageHome(
                                                imageHomeFile
                                              )
                                            "
                                          >
                                            <v-icon left>mdi-upload</v-icon>
                                            {{ $t("buttonUpload") }}
                                          </v-btn>
                                        </v-col>
                                      </v-row>
                                      <v-img
                                        :src="site.ImageHomeFile"
                                        width="440px"
                                        height="440px"
                                      />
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
    captchaPanel: [],
    msgOutPanel: [],
    msgStartPanel: [],
    imagePanel: [],
    colorPicker: "",
    imageFaviconFile: null,
    imageLogotypeFile: null,
    imageHomeFile: null,
  }),

  computed: {
    ...mapState({
      companyList: (state) => state.company.listS,
      site: (state) => state.site.site,
      filter: (state) => state.site.filter,
      list: (state) => state.site.list,
      result: (state) => state.site.result,
    }),
  },

  methods: {
    ...mapActions({
      alertClean: "alert/clean",
      sessionMenuInit: "session/menuInit",
      companyListAll: "company/listAll",
      siteViewAll: "site/viewAll",
      siteView: "site/view",
      siteNew: "site/new",
      siteInsert: "site/insert",
      siteUpdate: "site/update",
      siteDelete: "site/delete",
      siteClean: "site/clean",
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
      this.edit = edit;
      this.site.Id = item.Id;
      const { site } = this;
      await this.siteView({ site });
      if (!this.result) return false;

      this.$forceUpdate();
      this.dialogForm = true;
      this.$nextTick(() => {
        this.colorPicker = this.site.ColorPrimary;
        this.$refs.observer.reset();
      });
    },

    async newSite() {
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
        title: i18n.tc("siteTitle", 0),
        content: item.Name,
      };
      this.dialogDelete = true;
    },

    async deleteResponse(confirm) {
      if (confirm) {
        const { site } = this;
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
    },

    createBase64ImageFavicon(fo) {
      const reader = new FileReader();
      reader.onload = (event) => {
        this.site.ImageFaviconFile = event.target.result;
      };
      reader.readAsDataURL(fo);
      this.imageFaviconFile = null;
    },

    createBase64ImageLogotype(fo) {
      const reader = new FileReader();
      reader.onload = (event) => {
        this.site.ImageLogotypeFile = event.target.result;
      };
      reader.readAsDataURL(fo);
      this.imageLogotypeFile = null;
    },

    createBase64ImageHome(fo) {
      const reader = new FileReader();
      reader.onload = (event) => {
        this.site.ImageHomeFile = event.target.result;
      };
      reader.readAsDataURL(fo);
      this.imageHomeFile = null;
    },

    async handleSubmit(invalid, e) {
      e.preventDefault();
      if (invalid || this.submitted) return false;
      this.alertClean();
      this.submitted = true;
      this.dialogLoading = true;

      if (common.isEmpty(this.site.Active)) this.site.Active = false;
      if (common.isEmpty(this.site.GoogleRecaptcha))
        this.site.GoogleRecaptcha = false;
      if (common.isEmpty(this.site.MsgStart)) this.site.MsgStart = false;
      if (common.isEmpty(this.site.MsgOut)) this.site.MsgOut = false;

      this.site.ColorPrimary =
        typeof this.colorPicker === "object"
          ? this.colorPicker.hex
          : this.colorPicker;

      const { site } = this;
      if (this.site.Id == null) await this.siteInsert({ site });
      else await this.siteUpdate({ site });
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

  watch: {
    colorPicker(n) {
      if (common.isEmpty(n)) return;
      if (n.toString().match(/#[a-zA-Z0-9]{8}/)) {
        this.colorPicker = n.substr(0, 7);
      }
    },
  },

  beforeDestroy() {
    this.siteClean();
  },
};
</script>

<style scoped>
</style>