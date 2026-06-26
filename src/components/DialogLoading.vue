<template>
  <v-overlay opacity="1" :value="showLoading" light color="#fff" absolute>
    <v-progress-circular indeterminate size="110" color="primary">
      {{ $t("loading") }}
    </v-progress-circular>
  </v-overlay>
</template>

<script>
export default {
  name: "DialogLoading",

  props: {
    visible: Boolean,
  },

  computed: {
    showLoading: {
      get() {
        return this.visible;
      },
    },
  },
};
</script>

<style scoped>
</style>