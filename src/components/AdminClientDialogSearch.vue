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
              v-model="dialogFilter.ParentId"
              dense
              prepend-icon="mdi-account-tie"
              hide-details="auto"
            ></v-autocomplete>
          </v-col>
          <v-col cols="6">
            <v-autocomplete
              :label="$t('adminUserLabelClientChild')"
              :items="clientChilds"
              v-model="dialogFilter.ChildId"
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

export default {
  name: "AdminClientDialogSearch",

  props: {
    visible: Boolean,
  },

  data: () => ({
    dialogFilter: {
      CompanyId: null,
      ParentId: null,
      ChildId: null,
    },
    companies: [],
    clientParents: [],
    clientChilds: [],
  }),

  computed: {
    ...mapState({
      lang: (state) => state.session.lang,
      companyList: (state) => state.company.listS,
      clientList: (state) => state.client.listS,
      clientListParent: (state) => state.client.listPS,
      filter: (state) => state.client.filter,
    }),

    show: {
      get() {
        return this.visible;
      },
    },
  },

  methods: {
    ...mapActions({
      companyListAll: "company/listAll",
      clientListAll: "client/listAll",
      clientListParentAll: "client/listParentAll",
    }),

    confirm() {
      this.filter.CompanyId = this.dialogFilter.CompanyId;
      this.filter.ParentId = this.dialogFilter.ParentId;
      this.filter.ChildId = this.dialogFilter.ChildId;
      this.$emit("response", true);
    },

    clean() {
      this.filter.CompanyId = null;
      this.filter.ParentId = null;
      this.filter.ChildId = null;
      this.$emit("response", true);
    },

    cancel() {
      this.$emit("response", false);
    },

    async getList() {
      await this.getCompanyAll();
      await this.getClientParentAll();
      await this.getClientChildAll();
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
        common.isEmpty(this.dialogFilter.ParentId)
      )
        return;

      const filter = {
        CompanyId: this.dialogFilter.CompanyId,
        ParentId: this.dialogFilter.ParentId,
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
      this.dialogFilter.CompanyId = this.filter.CompanyId;
      this.dialogFilter.ParentId = this.filter.ParentId;
      this.dialogFilter.ChildId = this.filter.ChildId;
    },
  },
};
</script>

<style scoped>
</style>