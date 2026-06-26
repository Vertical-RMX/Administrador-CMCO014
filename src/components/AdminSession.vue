<template>
  <v-container
    id="session"
    fluid
    tag="section"
    class="main-container pa-6 pt-4"
  >
    <v-row v-if="session">
      <v-col cols="12">
        <v-data-table
          :headers="$t('adminSessionTableHeader')"
          :items="list"
          :search="search"
          :custom-filter="filterText"
          :items-per-page="50"
          :item-class="rowClass"
          :loader-height="1"
          :loading="viewLoading"
          :loading-text="$t('loading')"
          :no-data-text="$t('listNoData')"
          :footer-props="{ 'items-per-page-options': [100, 250, 500, -1] }"
          @click:row="viewSession($event, false)"
          v-model="sessionSelected"
          item-key="Id"
          sort-by="CreatedDate"
          sort-desc
          show-select
          class="elevation-1 text-truncate default-height fixed-last-column" dense fixed-header
        >
          <template v-slot:top>
            <v-toolbar>
              <v-toolbar-title>{{
                $tc("adminSessionTitle", 1)
              }}</v-toolbar-title>
              <v-divider class="mx-4" inset vertical></v-divider>
              <v-spacer></v-spacer>
              <v-chip class="ma-2 pr-6" color="green" outlined pill>
                {{ $tc("adminSessionActive", 1) }}
                <v-avatar right class="px-2">
                  {{ parseNumber(total.active) }}
                </v-avatar>
              </v-chip>
              <v-chip class="ma-2 pr-6" color="gray" outlined pill>
                {{ $tc("adminSessionExpired", 1) }}
                <v-avatar right class="px-2">
                  {{ parseNumber(total.expired) }}
                </v-avatar>
              </v-chip>
              <v-chip class="ma-2 pr-6" color="primary" outlined pill>
                {{ $tc("labelAll", 1) }}
                <v-avatar right class="px-2">
                  {{ parseNumber(total.all) }}
                </v-avatar>
              </v-chip>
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
                v-if="session"
                persistent
                scrollable
                width="1000"
                class="elevation-0"
              >
                <v-card>
                  <v-toolbar color="primary" dark>
                    <v-toolbar-title>{{
                      $tc("adminSessionTitle", 0)
                    }}</v-toolbar-title>
                    <v-spacer></v-spacer>
                    <v-btn icon @click="closeView">
                      <v-icon>mdi-close</v-icon>
                    </v-btn>
                  </v-toolbar>
                  <v-card-text class="pt-3 pb-8">
                    <v-row>
                      <v-col cols="12" md="3" class="py-2">
                        <label class="text-caption">{{
                          $t("adminSessionLabelDate")
                        }}</label>
                        <div>
                          {{ parseJsonDateToLocal(session.CreatedDate) }}
                        </div>
                      </v-col>
                      <v-col cols="12" md="4" class="py-2">
                        <label class="text-caption">{{
                          $t("adminSessionLabelId")
                        }}</label>
                        <div>{{ session.Id }}</div>
                      </v-col>
                      <v-col cols="12" md="2" class="py-2">
                        <label class="text-caption">{{
                          $t("adminSessionLabelStatus")
                        }}</label>
                        <div>
                          {{
                            active
                              ? $tc("adminSessionActive", 0)
                              : $tc("adminSessionExpired", 0)
                          }}
                        </div>
                      </v-col>
                      <v-col cols="12" md="3" class="py-2">
                        <label class="text-caption">{{
                          $t("adminSessionLabelExpiredDate")
                        }}</label>
                        <div>
                          {{ parseJsonDateToLocal(session.ExpiredDate) }}
                        </div>
                      </v-col>
                      <v-col cols="12" md="3" class="py-2">
                        <label class="text-caption">{{
                          $t("adminSessionLabelModuleAdmin")
                        }}</label>
                        <div></div>
                      </v-col>
                      <v-col cols="12" md="4" class="py-2">
                        <label class="text-caption">{{
                          $t("adminSessionLabelSite")
                        }}</label>
                        <div></div>
                      </v-col>
                      <v-col cols="12" md="5" class="py-2">
                        <label class="text-caption">{{
                          $t("adminSessionLabelModule")
                        }}</label>
                        <div></div>
                      </v-col>
                      <v-col cols="12" md="9" class="py-2">
                        <label class="text-caption">{{
                          $t("adminSessionLabelUser")
                        }}</label>
                        <div></div>
                      </v-col>
                      <v-col cols="12" md="3" class="py-2">
                        <label class="text-caption">{{
                          $t("adminSessionLabelRole")
                        }}</label>
                        <div></div>
                      </v-col>
                      <v-col cols="12" md="4" class="py-2">
                        <label class="text-caption">{{
                          $t("adminSessionLabelCompany")
                        }}</label>
                        <div></div>
                      </v-col>
                      <v-col cols="12" md="4" class="py-2">
                        <label class="text-caption">{{
                          $t("adminSessionLabelClientParent")
                        }}</label>
                        <div></div>
                      </v-col>
                      <v-col cols="12" md="4" class="py-2">
                        <label class="text-caption">{{
                          $t("adminSessionLabelClientChild")
                        }}</label>
                        <div></div>
                      </v-col>
                      <v-col cols="12" class="py-2">
                        <label class="text-caption">{{
                          $t("adminSessionLabelContext")
                        }}</label>
                        <div class="text-context">{{ session.Data }}</div>
                      </v-col>
                      <v-col cols="12" md="4" class="py-2">
                        <label class="text-caption">{{
                          $t("adminSessionLabelTarget")
                        }}</label>
                        <div>{{ session.HttpHost }}</div>
                      </v-col>
                      <v-col cols="12" md="4" class="py-2">
                        <label class="text-caption">{{
                          $t("adminSessionLabelURI")
                        }}</label>
                        <div>{{ session.RequestUri }}</div>
                      </v-col>
                      <v-col cols="12" md="4" class="py-2">
                        <label class="text-caption">{{
                          $t("adminSessionLabelLanguage")
                        }}</label>
                        <div>{{ language }}</div>
                      </v-col>
                      <v-col cols="12" md="4" class="py-2">
                        <label class="text-caption">{{
                          $t("adminSessionLabelRemoteAddr")
                        }}</label>
                        <div>{{ session.RemoteAddr }}</div>
                      </v-col>
                      <v-col cols="12" md="8" class="py-2">
                        <label class="text-caption">{{
                          $t("adminSessionLabelHttpUserAgent")
                        }}</label>
                        <div>{{ session.HttpUserAgent }}</div>
                      </v-col>
                    </v-row>
                  </v-card-text>
                </v-card>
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
                        >{{ $t("adminSessionMenuSearch") }}</v-list-item-title
                      >
                    </v-list-item-content>
                  </v-list-item>
                  <v-list-item
                    class="text-decoration-none"
                    @click="deleteConfirm()"
                  >
                    <v-list-item-icon class="mr-4">
                      <v-icon>mdi-delete</v-icon>
                    </v-list-item-icon>
                    <v-list-item-content class="pr-4">
                      <v-list-item-title
                        class="text-body-2 font-weight-light"
                        >{{ $t("adminSessionMenuDelete") }}</v-list-item-title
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
          <template v-slot:[`item.CreatedDate`]="{ item }">
            {{ parseJsonDateToLocal(item.CreatedDate) }}
          </template>
          <template v-slot:[`item.ExpiredDate`]="{ item }">
            {{ parseJsonDateToLocal(item.ExpiredDate) }}
          </template>
          <template v-slot:[`item.Active`]="{ item }">
            <v-chip
              small
              class="ma-2"
              :color="item.Active ? 'green' : 'gray'"
              :text-color="item.Active ? 'white' : 'gray'"
            >
              {{
                item.Active
                  ? $tc("adminSessionActive", 0)
                  : $tc("adminSessionExpired", 0)
              }}
            </v-chip>
          </template>
          <template v-slot:[`item.Actions`]="{ item }">
            <v-btn color="primary" icon @click.stop="viewSession(item, true)">
              <v-icon small>mdi-eye</v-icon>
            </v-btn>
          </template>
        </v-data-table>
      </v-col>
    </v-row>
    <AdminSessionDialogSearch
      :visible="dialogSearch"
      @response="searchResponse"
    />
    <DialogDelete
      :visible="dialogDelete"
      :dialog="dialogDeleteData"
      @response="deleteResponse"
    />
  </v-container>
</template>

<script>
import AdminSessionDialogSearch from "@/components/AdminSessionDialogSearch";
import DialogDelete from "@/components/DialogDelete";
import { mapState, mapActions } from "vuex";
import formMixin from "@/mixins/form.js";
import viewMixin from "@/mixins/view.js";
import common from "@/mixins/common";
import i18n from "@/plugins/i18n";
import moment from "moment";

export default {
  name: "AdminSession",

  components: {
    AdminSessionDialogSearch,
    DialogDelete,
  },

  mixins: [formMixin, viewMixin],

  data: () => ({
    sessionSelected: [],
    actions: [],
    clientParentList: [],
    clientChildList: [],
  }),

  computed: {
    ...mapState({
      lang: (state) => state.session.lang,
      session: (state) => state.session.session,
      filter: (state) => state.session.filter,
      list: (state) => state.session.list,
      total: (state) => state.session.total,
      result: (state) => state.session.result,
    }),

    active() {
      let now = moment();
      return moment(this.session.ExpiredDate).diff(now) >= 0;
    },

    language() {
      let l = i18n
        .t("language")
        .filter((l) => common.equal(l.value, this.session.Language));
      return !common.isEmpty(l) ? l[0].text : "";
    },
  },

  methods: {
    ...mapActions({
      alertClean: "alert/clean",
      sessionMenuInit: "session/menuInit",
      sessionViewAll: "session/viewAll",
      sessionView: "session/view",
      sessionDelete: "session/delete",
      sessionClean: "session/cleanSession",
    }),

    async getList() {},

    async getViewAll() {
      this.viewLoading = true;
      const { filter } = this;
      await this.sessionViewAll({ filter });
      this.$nextTick(() => {
        this.viewLoading = false;
      });
    },

    async viewSession(item, edit) {
      this.edit = edit;
      this.session.Id = item.Id;
      const { session } = this;
      await this.sessionView({ session });
      if (!this.result) return false;
      this.$forceUpdate();
      this.dialogForm = true;
    },

    openDialogSearch() {
      this.dialogSearch = true;
    },

    async searchResponse(confirm) {
      if (confirm) await this.getViewAll();
      this.dialogSearch = false;
    },

    deleteConfirm() {
      if (common.isEmpty(this.sessionSelected)) return;
      this.dialogDeleteData = {
        title: i18n.tc("adminSessionTitle", 0),
        content: "",
      };
      this.dialogDelete = true;
    },

    async deleteResponse(confirm) {
      if (confirm) {
        const { session } = this;
        await Promise.all(
          this.sessionSelected.map(async (s) => {
            session.Id = s.Id;
            await this.sessionDelete({ session });
          })
        ).catch((err) => {
          err.message;
        });
      }

      this.$forceUpdate();
      this.dialogDelete = false;
      this.$nextTick(() => {
        if (confirm) this.getViewAll();
      });
    },

    closeView() {
      this.dialogForm = false;
    },
  },

  created() {
    this.sessionMenuInit();
    this.getViewAll();
  },

  mounted() {
    this.getList();
  },

  beforeDestroy() {
    this.sessionClean();
  },
};
</script>

<style scoped>
</style>