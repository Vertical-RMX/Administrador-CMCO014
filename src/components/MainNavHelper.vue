<template>
  <v-row v-if="$vuetify.breakpoint.mdAndUp">
    <v-col cols="12" md="8" class="mt-4 pl-6">
      <v-breadcrumbs
        :items="items"
        large
        color="grey"
        class="pl-4 pt-0"
      ></v-breadcrumbs>
    </v-col>
    <v-col
      cols="12"
      md="4"
      class="mt-4 pr-12 d-flex justify-end text-body-1 font-weight-medium"
    >
      <span class="main-nav-helper-label"
        >{{ $t("mainNavHelperLabelUser") }}:&nbsp;</span
      ><span class="main-nav-helper-data pr-3">{{ user.UserName }}</span>
    </v-col>
  </v-row>
  <div v-else>
    <v-breadcrumbs
      :items="items"
      large
      color="grey"
      class="pl-4 pt-4 pb-2"
    ></v-breadcrumbs>
    <div class="pl-4 pb-2">
      <span class="main-nav-helper-label"
        >{{ $t("mainNavHelperLabelUser") }}:&nbsp;</span
      ><span class="main-nav-helper-data pr-5">{{ user.UserName }}</span>
    </div>
  </div>
</template>

<script>
import { mapState } from "vuex";
import i18n from "@/plugins/i18n";

export default {
  name: "MainNavHelper",

  props: { bar: String },

  data: () => ({
    items: [],
  }),

  computed: {
    ...mapState({
      isLogged: (state) => state.session.isLogged,
      lang: (state) => state.session.lang,
      user: (state) => state.session.user,
    }),
  },

  methods: {
    getItems() {
      this.items = [];
      this.items.push(i18n.t("mainNavHelperBar.home"));
      switch (this.$router.currentRoute.path) {
        // case "/":
        //   this.items.push(i18n.t("mainNavHelperBar.dashboard"));
        //   break;
        case "/site":
          this.items.push(i18n.t("mainNavHelperBar.site"));
          break;
        case "/stat":
          this.items.push(i18n.t("mainNavHelperBar.stat"));
          break;
        case "/admin_event":
          this.items.push(i18n.t("mainNavHelperBar.admin"));
          this.items.push(i18n.t("mainNavHelperBar.admin_event"));
          break;
        case "/admin_error":
          this.items.push(i18n.t("mainNavHelperBar.admin"));
          this.items.push(i18n.t("mainNavHelperBar.admin_error"));
          break;
        case "/admin_session":
          this.items.push(i18n.t("mainNavHelperBar.admin"));
          this.items.push(i18n.t("mainNavHelperBar.admin_session"));
          break;
        case "/admin_user":
          this.items.push(i18n.t("mainNavHelperBar.admin"));
          this.items.push(i18n.t("mainNavHelperBar.admin_user"));
          break;
        case "/admin_role":
          this.items.push(i18n.t("mainNavHelperBar.admin"));
          this.items.push(i18n.t("mainNavHelperBar.admin_role"));
          break;
        case "/admin_module":
          this.items.push(i18n.t("mainNavHelperBar.admin"));
          this.items.push(i18n.t("mainNavHelperBar.admin_module"));
          break;
        case "/admin_profile":
          this.items.push(i18n.t("mainNavHelperBar.admin"));
          this.items.push(i18n.t("mainNavHelperBar.admin_profile"));
          break;
        case "/supplier":
          this.items.push(i18n.t("mainNavHelperBar.admin"));
          this.items.push(i18n.t("mainNavHelperBar.supplier"));
          break;
      }
    },
  },

  created() {
    this.getItems();
  },

  watch: {
    lang() {
      this.getItems();
    },

    $route() {
      this.getItems();
    },
  },
};
</script>

<style scoped>
.main-nav-helper-label {
  color: rgba(0, 0, 0, 0.38);
}
.main-nav-helper-data {
  color: #757575;
}
</style>