<template>
  <v-overlay
    :value="loading.show"
    class="main-loading"
    color="#fff"
    opacity="1"
    absolute
    light
  >
    <v-progress-circular indeterminate size="110" color="primary">
      {{ $t("loading") }}
    </v-progress-circular>
  </v-overlay>
</template>

<script>
import { mapState } from "vuex";

export default {
  name: "MainLoading",

  computed: {
    ...mapState({
      loading: (state) => state.loading,
    }),
  },
};
</script>

<style scoped>
.main-loading :deep() .v-overlay__content {
  align-self: flex-start;
  margin-top: 15%;
}
</style>