<template>
  <v-menu
    v-model="menu"
    v-if="isLogged"
    offset-y
    :nudge-top="7"
    :close-on-content-click="false"
  >
    <template v-slot:activator="{ on, attrs }">
      <v-btn
        v-if="isLogged"
        v-bind="attrs"
        v-on="on"
        icon
        x-large
        color="primary"
        class="text-decoration-none mx-1"
      >
        <v-badge :content="total" :value="total" color="red darken-3" overlap>
          <v-icon>mdi-bell-outline</v-icon>
        </v-badge>
      </v-btn>
    </template>
    <v-card class="mx-auto" width="400">
      <v-toolbar color="primary" dark>
        <v-toolbar-title>{{ $t("mainNavNotificationTitle") }}</v-toolbar-title>
        <v-spacer></v-spacer>
        <v-btn icon @click="menu = false">
          <v-icon>mdi-close</v-icon>
        </v-btn>
      </v-toolbar>
    </v-card>
  </v-menu>
</template>

<script>
import { mapState } from "vuex";

export default {
  name: "HomeNavNotification",

  data: () => ({
    menu: false,
    total: 0,
    selected: [],
    items: [],
  }),

  computed: {
    ...mapState({
      isLogged: (state) => state.session.isLogged,
    }),
  },

  methods: {
    handleClick: (href) => {
      window.open(href, "_blank");
    },
  },
};
</script>

<style scoped>
</style>