<template>
  <div></div>
</template>

<script>
import { mapActions } from "vuex";

export default {
  name: "MainRecovery",

  methods: {
    ...mapActions({
      loadingShow: "loading/show",
    }),
  },

  created() {
    this.loadingShow();
  },
};
</script>

<style scoped>
</style>