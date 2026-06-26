<template>
  <div>
    <v-btn
      v-if="isLogged"
      to="/"
      icon
      x-large
      color="primary"
      class="text-decoration-none mx-1"
    >
      <v-icon>mdi-home-outline</v-icon>
    </v-btn>
    <HomeNavNotification />
    <v-btn
      v-if="isLogged"
      icon
      color="primary"
      x-large
      class="text-decoration-none mx-1"
      @click="showHelp()"
    >
      <v-icon>mdi-help-circle-outline</v-icon>
    </v-btn>
    <v-menu
      v-if="isLogged"
      left
      bottom
      :offset-y="true"
      class="text-decoration-none mx-1"
    >
      <template v-slot:activator="{ on, attrs }">
        <v-btn
          v-bind="attrs"
          v-on="on"
          icon
          x-large
          color="primary"
          class="text-decoration-none mx-1"
        >
          <v-icon>mdi-account-outline</v-icon>
        </v-btn>
      </template>
      <v-list nav dense>
        <v-list-item
          class="text-decoration-none"
          @click="showUser('userProfile')"
        >
          <v-list-item-icon class="mr-4">
            <v-icon>mdi-card-account-details-outline</v-icon>
          </v-list-item-icon>
          <v-list-item-content class="pr-4">
            <v-list-item-title class="text-body-2 font-weight-light">{{
              $t("mainNavIconUserProfile")
            }}</v-list-item-title>
          </v-list-item-content>
        </v-list-item>
        <v-list-item @click.stop="sessionLogout" class="text-decoration-none">
          <v-list-item-icon class="mr-4">
            <v-icon>mdi-exit-to-app</v-icon>
          </v-list-item-icon>
          <v-list-item-content class="pr-4">
            <v-list-item-title class="text-body-2 font-weight-light">{{
              $t("mainNavIconUserLogout")
            }}</v-list-item-title>
          </v-list-item-content>
        </v-list-item>
      </v-list>
    </v-menu>
    <HomeNavUserProfile
      :visible="showDialogUserProfile"
      @close="showDialogUserProfile = false"
    />
  </div>
</template>

<script>
import HomeNavNotification from "@/components/HomeNavNotification";
import HomeNavUserProfile from "@/components/HomeNavUserProfile";
import { mapState, mapActions } from "vuex";

export default {
  name: "HomeNavIcon",

  components: {
    HomeNavNotification,
    HomeNavUserProfile,
  },

  data: () => ({
    showDialogHelpText: false,
    showDialogUserProfile: false,
    contentHelpText: "",
  }),

  computed: {
    ...mapState({
      isLogged: (state) => state.session.isLogged,
      session: (state) => state.session,
      help: (state) => state.help,
    }),
  },

  methods: {
    ...mapActions({
      sessionLogout: "session/logout",
    }),

    showHelp: function () {
      // window.open("file/pdf/help_1.pdf", "_blank");
      return false;
    },

    showUser: function (menuOption) {
      switch (menuOption) {
        case "userProfile":
          this.showDialogUserProfile = true;
          break;
        default:
      }
    },

    handleClick: function (menuOption) {
      this.$emit("clicked", menuOption);
    },
  },
};
</script>

<style scoped>
</style>