<template>
  <v-container id="event" fluid tag="section" class="main-container pa-6 pt-4">
    <v-row v-if="event">
      <v-col cols="12">
        <v-data-table
          :headers="$t('adminEventTableHeader')"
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
          @click:row="viewEvent($event, false)"
          sort-by="Date"
          sort-desc
          class="elevation-1 text-truncate default-height fixed-last-column" dense fixed-header
        >
          <template v-slot:top>
            <v-toolbar>
              <v-toolbar-title>{{ $tc("adminEventTitle", 1) }}</v-toolbar-title>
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
                v-if="event"
                persistent
                scrollable
                width="1000"
                class="elevation-0"
              >
                <v-card>
                  <v-toolbar color="primary" dark>
                    <v-toolbar-title>{{
                      $tc("adminEventTitle", 0)
                    }}</v-toolbar-title>
                    <v-spacer></v-spacer>
                    <v-btn icon @click="closeView">
                      <v-icon>mdi-close</v-icon>
                    </v-btn>
                  </v-toolbar>
                  <v-card-text class="pt-4 pb-8">
                    <v-row>
                      <v-col cols="12" md="6" class="py-2">
                        <label class="text-caption">{{
                          $t("adminLogLabelDate")
                        }}</label>
                        <div>{{ parseJsonDateToLocal(event.Date) }}</div>
                      </v-col>
                      <v-col cols="12" md="3" class="py-2">
                        <label class="text-caption">{{
                          $t("adminLogLabelModuleAdmin")
                        }}</label>
                        <div>
                          {{ event.ModuleAdmin }}
                          {{
                            module.Admin ? $t("siteAdmin") : $t("sitePortal")
                          }}
                        </div>
                      </v-col>
                      <v-col cols="12" md="3" class="py-2">
                        <label class="text-caption">{{
                          $t("adminLogLabelSite")
                        }}</label>
                        <div>{{ siteName }}</div>
                      </v-col>
                      <v-col cols="12" md="9" class="py-2">
                        <label class="text-caption">{{
                          $t("adminLogLabelUser")
                        }}</label>
                        <div>{{ user.Name }} &lt;{{ user.UserName }}&gt;</div>
                      </v-col>
                      <v-col cols="12" md="3" class="py-2">
                        <label class="text-caption">{{
                          $t("adminLogLabelRole")
                        }}</label>
                        <div>{{ role }}</div>
                      </v-col>
                      <v-col cols="12" md="4" class="py-2">
                        <label class="text-caption">{{
                          $t("adminLogLabelCompany")
                        }}</label>
                        <div>{{ company }}</div>
                      </v-col>
                      <v-col cols="12" md="4" class="py-2">
                        <label class="text-caption">{{
                          $t("adminLogLabelClientParent")
                        }}</label>
                        <div>{{ clientParent }}</div>
                      </v-col>
                      <v-col cols="12" md="4" class="py-2">
                        <label class="text-caption">{{
                          $t("adminLogLabelClientChild")
                        }}</label>
                        <div>{{ clientChild }}</div>
                      </v-col>
                      <v-col cols="12" md="8" class="py-2">
                        <label class="text-caption">{{
                          $t("adminLogLabelModule")
                        }}</label>
                        <div>{{ module.Name }}</div>
                      </v-col>
                      <v-col cols="12" md="4" class="py-2">
                        <label class="text-caption">{{
                          $t("adminLogLabelAction")
                        }}</label>
                        <div>{{ action }}</div>
                      </v-col>
                      <v-col cols="12" md="6" class="py-2">
                        <label class="text-caption">{{
                          $t("adminLogLabelReference")
                        }}</label>
                        <div>{{ event.Reference }}</div>
                      </v-col>
                      <v-col cols="12" md="6" class="py-2">
                        <label class="text-caption">{{
                          $t("adminLogLabelSessionId")
                        }}</label>
                        <div>{{ event.SessionId }}</div>
                      </v-col>
                      <v-col cols="12" md="4" class="py-2">
                        <label class="text-caption">{{
                          $t("adminLogLabelTarget")
                        }}</label>
                        <div>{{ event.HttpHost }}</div>
                      </v-col>
                      <v-col cols="12" md="4" class="py-2">
                        <label class="text-caption">{{
                          $t("adminLogLabelURI")
                        }}</label>
                        <div>{{ event.RequestUri }}</div>
                      </v-col>
                      <v-col cols="12" md="4" class="py-2">
                        <label class="text-caption">{{
                          $t("adminLogLabelLanguage")
                        }}</label>
                        <div>{{ language }}</div>
                      </v-col>
                      <v-col cols="12" md="4" class="py-2">
                        <label class="text-caption">{{
                          $t("adminLogLabelRemoteAddr")
                        }}</label>
                        <div>{{ event.RemoteAddr }}</div>
                      </v-col>
                      <v-col cols="12" md="8" class="py-2">
                        <label class="text-caption">{{
                          $t("adminLogLabelHttpUserAgent")
                        }}</label>
                        <div>{{ event.HttpUserAgent }}</div>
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
                        >{{ $t("adminLogMenuSearch") }}</v-list-item-title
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
          <template v-slot:[`item.Date`]="{ item }">
            {{ parseDateTimeSAPToLocal(item.Date) }}
          </template>
          <template v-slot:[`item.ModuleAdmin`]="{ item }">
            {{ item.ModuleAdmin ? $t("siteAdmin") : $t("sitePortal") }}
          </template>
          <template v-slot:[`item.UserName`]="{ item }">
            {{ item.UserDisplayName }} &lt;{{ item.UserName }}&gt;
          </template>
          <template v-slot:[`item.ActionId`]="{ item }">
            {{ actions[item.ActionId] }}
          </template>
          <template v-slot:[`item.Actions`]="{ item }">
            <v-btn color="primary" icon @click.stop="viewEvent(item, true)">
              <v-icon small>mdi-eye</v-icon>
            </v-btn>
          </template>
        </v-data-table>
      </v-col>
    </v-row>
    <AdminEventDialogSearch
      :visible="dialogSearch"
      @response="searchResponse"
    />
  </v-container>
</template>

<script>
import AdminEventDialogSearch from "@/components/AdminEventDialogSearch";
import { mapState, mapActions } from "vuex";
import formMixin from "@/mixins/form.js";
import viewMixin from "@/mixins/view.js";
import common from "@/mixins/common";
import i18n from "@/plugins/i18n";

export default {
  name: "AdminEvent",

  components: {
    AdminEventDialogSearch,
  },

  mixins: [formMixin, viewMixin],

  data: () => ({
    actions: [],
    clientParentList: [],
    clientChildList: [],
  }),

  computed: {
    ...mapState({
      lang: (state) => state.session.lang,
      user: (state) => state.user.user,
      module: (state) => state.module.module,
      site: (state) => state.site.site,
      roleList: (state) => state.role.listS,
      companyList: (state) => state.company.listS,
      clientList: (state) => state.client.listS,
      event: (state) => state.event.event,
      filter: (state) => state.event.filter,
      list: (state) => state.event.list,
      result: (state) => state.event.result,
    }),

    siteName() {
      return !common.isEmpty(this.site) ? this.site.Name : "";
    },

    role() {
      let r = this.roleList.filter((r) =>
        common.equal(r.value, this.user.RoleId)
      );
      return !common.isEmpty(r) ? r[0].text : "";
    },

    company() {
      if (common.isEmpty(this.site)) return "";
      let c = this.companyList.filter((c) =>
        common.equal(c.value, this.site.CompanyId)
      );
      return !common.isEmpty(c) ? c[0].text : "";
    },

    clientParent() {
      if (common.isEmpty(this.site)) return "";
      let c = this.clientParentList.filter((c) =>
        common.equal(c.value, this.user.ClientParentId)
      );
      return !common.isEmpty(c) ? c[0].text : "";
    },

    clientChild() {
      if (common.isEmpty(this.site)) return "";
      let c = this.clientChildList.filter((c) =>
        common.equal(c.value, this.user.ClientChildId)
      );
      return !common.isEmpty(c) ? c[0].text : "";
    },

    action() {
      let a = i18n
        .t("action")
        .filter((a) => common.equal(a.value, this.event.ActionId));
      return !common.isEmpty(a) ? a[0].text : "";
    },

    language() {
      let l = i18n
        .t("language")
        .filter((l) => common.equal(l.value, this.event.Language));
      return !common.isEmpty(l) ? l[0].text : "";
    },
  },

  methods: {
    ...mapActions({
      alertClean: "alert/clean",
      sessionMenuInit: "session/menuInit",
      roleListAll: "role/listAll",
      companyListAll: "company/listAll",
      clientListAll: "client/listAll",
      userView: "user/view",
      moduleView: "module/view",
      siteView: "site/view",
      eventViewAll: "event/viewAll",
      eventView: "event/view",
      eventClean: "event/clean",
    }),

    async getList() {
      const filter = {};
      await this.roleListAll({ filter });
      await this.companyListAll({ filter });
      if (!common.isEmpty(this.site)) {
        const filter = { CompanyId: this.site.CompanyId };
        await this.clientListAll({ filter });
        this.clientParentList = [...this.clientList];
        this.getClientChildList();
      }
    },

    async getClientChildList() {
      const filter = {
        CompanyId: this.site.CompanyId,
        ParentId: this.user.ParentId,
      };
      await this.clientListAll({ filter });
      this.clientChildList = [...this.clientList];
    },

    async getViewAll() {
      this.viewLoading = true;
      const { filter } = this;
      await this.eventViewAll({ filter });
      this.$nextTick(() => {
        this.viewLoading = false;
      });
    },

    async viewEvent(item, edit) {
      this.edit = edit;
      this.event.Id = item.Id;
      const { event } = this;
      await this.eventView({ event });
      if (!this.result) return false;
      if (!common.isEmpty(this.event.SiteId)) {
        this.site.Id = this.event.SiteId;
        const { site } = this;
        await this.siteView({ site });
      }
      this.user.Id = this.event.UserId;
      const { user } = this;
      await this.userView({ user });
      this.module.Id = this.event.ModuleId;
      const { module } = this;
      await this.moduleView({ module });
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

    closeView() {
      this.dialogForm = false;
    },
  },

  created() {
    this.sessionMenuInit();
    this.getViewAll();

    i18n.t("action").forEach((a) => {
      this.actions[a.value] = a.text;
    });
  },

  mounted() {
    this.getList();
  },

  watch: {
    lang() {
      i18n.t("action").forEach((a) => {
        this.actions[a.value] = a.text;
      });
    },
  },

  beforeDestroy() {
    this.eventClean();
  },
};
</script>

<style scoped>
</style>