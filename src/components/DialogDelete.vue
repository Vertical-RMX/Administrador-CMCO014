<template>
  <v-dialog v-model="show" persistent width="600" class="elevation-0">
    <v-card>
      <v-toolbar color="primary" dark>
        <v-toolbar-title>{{ dialog.title }}</v-toolbar-title>
        <v-spacer></v-spacer>
        <v-btn icon @click="cancel">
          <v-icon>mdi-close</v-icon>
        </v-btn>
      </v-toolbar>
      <v-card-title class="text-h5"
        >{{ $t("confirmDeleteQuestion") }}
      </v-card-title>
      <v-card-text class="text-h4">{{ dialog.content }}</v-card-text>
      <v-card-actions style="height: 75px">
        <v-spacer></v-spacer>
        <v-btn
          color="red darken-1"
          elevation="4"
          class="pr-4"
          outlined
          @click="confirm"
          ><v-icon left> mdi-delete </v-icon>{{ $t("buttonDelete") }}
        </v-btn>
        <v-btn color="primary" elevation="4" class="pr-4" dark @click="cancel"
          ><v-icon left> mdi-cancel </v-icon>{{ $t("buttonCancel") }}
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  name: "DialogDelete",

  props: {
    visible: Boolean,
    dialog: { type: Object, default: () => ({}) },
  },

  computed: {
    show: {
      get() {
        return this.visible;
      },
    },
  },

  methods: {
    confirm() {
      this.$emit("response", true);
    },

    cancel() {
      this.$emit("response", false);
    },
  },
};
</script>

<style scoped>
</style>