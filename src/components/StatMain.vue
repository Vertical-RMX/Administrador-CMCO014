<template>
  <v-container id="stat" fluid tag="section" class="main-container pa-6 pt-4">
    <v-row>
      <v-col cols="12"></v-col>
    </v-row>
  </v-container>
</template>

<script>
import { mapActions } from "vuex";

export default {
  name: "StatMain",

  methods: {
    ...mapActions({
      sessionMenuInit: "session/menuInit",
    }),
  },

  created() {
    this.sessionMenuInit();
  },
};
</script>

<style scoped>
</style>