<template>
  <v-dialog
    v-model="show"
    persistent
    width="700"
    class="elevation-0"
    scrollable
  >
    <v-card>
      <v-toolbar color="primary" dark>
        <v-toolbar-title>{{ $t("dialogLogTitle") }}</v-toolbar-title>
        <v-spacer></v-spacer>
        <v-btn icon @click="show = false">
          <v-icon>mdi-close</v-icon>
        </v-btn>
      </v-toolbar>
      <v-card-text style="height: 400px" class="py-4">
        <v-data-table
          :headers="$t('dialogLogTableHeader')"
          :items="list"
          :items-per-page="50"
          :footer-props="{ 'items-per-page-options': [25, 50, 100, -1] }"
          sort-by="Date"
          sort-desc
          class="elevation-1"
          height="300"
        >
          <template v-slot:[`item.Date`]="{ item }">
            {{ parseDateTimeSAPToLocal(item.Date) }}
          </template>
          <template v-slot:[`item.ActionId`]="{ item }">
            {{ actions[item.ActionId] }}
          </template>
          <template v-slot:no-data>
            {{ $t("listNoData") }}
          </template>
        </v-data-table>
      </v-card-text>
      <DialogLoading :visible="dialogLoading" />
    </v-card>
  </v-dialog>
</template>

<script>
import { mapState, mapActions } from "vuex";
import DialogLoading from "@/components/DialogLoading";
import formMixin from "@/mixins/form.js";
import viewMixin from "@/mixins/view.js";
import i18n from "@/plugins/i18n";

export default {
  name: "DialogLog",

  props: {
    visible: Boolean,
    id: String,
  },

  components: {
    DialogLoading,
  },

  mixins: [formMixin, viewMixin],

  data: () => ({
    actions: [],
  }),

  computed: {
    ...mapState({
      lang: (state) => state.session.lang,
      list: (state) => state.event.list,
    }),

    show: {
      get() {
        return this.visible;
      },
      set(v) {
        if (!v) this.$emit("close");
      },
    },
  },

  methods: {
    ...mapActions({
      eventViewAll: "event/viewAll",
    }),

    async getViewAll() {
      this.dialogLoading = true;
      const filter = { ReferenceId: this.id };
      await this.eventViewAll({ filter });
      this.$nextTick(() => {
        this.dialogLoading = false;
      });
    },
  },

  created() {
    i18n.t("action").forEach((a) => {
      this.actions[a.value] = a.text;
    });
  },

  watch: {
    lang() {
      i18n.t("action").forEach((a) => {
        this.actions[a.value] = a.text;
      });
    },

    show() {
      if (this.show) this.getViewAll();
    },
  },
};
</script>

<style scoped>
</style>