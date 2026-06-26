<template>
  <v-snackbar
    v-model="alert.show"
    :color="alert.type"
    top
    tile
    :timeout="alert.timeout"
    min-width="30%"
  >
    <v-row class="text-body-1">
      <v-col cols="1" class="pa-2"
        ><v-icon dark>{{ alert.icon }}</v-icon></v-col
      >
      <v-col cols="11" class="py-2 px-4">{{ alert.message }}</v-col>
    </v-row>
    <template v-slot:action="{ attrs }">
      <v-btn
        dark
        outlined
        small
        v-bind="attrs"
        @click="alertClean()"
        class="ml-10"
      >
        Cerrar
      </v-btn>
    </template>
  </v-snackbar>
</template>

<script>
import { mapState, mapActions } from "vuex";

export default {
  name: "MainAlert",

  computed: {
    ...mapState({
      alert: (state) => state.alert,
    }),
  },

  methods: {
    ...mapActions({
      alertClean: "alert/clean",
    }),
  },
};
</script>

<style scoped>
</style>