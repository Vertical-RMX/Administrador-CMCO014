<template>
  <v-dialog
    v-model="show"
    persistent
    width="800"
    class="elevation-0"
    scrollable
    v-if="company"
  >
    <validation-observer ref="observer" v-slot="{ invalid }">
      <v-form
        @submit.prevent="handleSubmit(invalid, $event)"
        name="form-company"
      >
        <v-card>
          <v-toolbar color="primary" dark>
            <v-toolbar-title>{{
              $tc("adminProfileCompanyTitle", 0)
            }}</v-toolbar-title>
            <v-spacer></v-spacer>
            <v-btn icon @click="show = false">
              <v-icon>mdi-close</v-icon>
            </v-btn>
          </v-toolbar>
          <v-card-text class="py-4">
            <v-row>
              <v-col cols="12" md="2" class="pb-0 pt-2">
                <validation-provider
                  v-slot="{ errors }"
                  :rules="{
                    required: true,
                  }"
                >
                  <v-text-field
                    :label="$t('adminProfileLabelCode')"
                    :error-messages="errors"
                    @keypress="handleKeyPress('str', $event)"
                    @paste="handlePaste('str', $event)"
                    @keydown.enter.stop.prevent
                    v-model="company.Code"
                    maxlength="10"
                    prepend-icon="mdi-key"
                  ></v-text-field>
                </validation-provider>
              </v-col>
              <v-col cols="12" md="8" class="pb-0 pt-2">
                <validation-provider
                  v-slot="{ errors }"
                  :rules="{
                    required: true,
                  }"
                >
                  <v-text-field
                    :label="$t('adminProfileLabelName')"
                    :error-messages="errors"
                    @keypress="handleKeyPress('str', $event)"
                    @paste="handlePaste('str', $event)"
                    @keydown.enter.stop.prevent
                    v-model="company.Name"
                    maxlength="512"
                    prepend-icon="mdi-card-text"
                  ></v-text-field>
                </validation-provider>
              </v-col>
              <v-col cols="12" md="2" class="pb-0 pt-2">
                <v-switch
                  :label="
                    company.Active ? $t('booleanActive') : $t('booleanInactive')
                  "
                  v-model="company.Active"
                  color="green"
                ></v-switch>
              </v-col>
            </v-row>
          </v-card-text>
          <v-card-actions style="height: 75px">
            <v-spacer></v-spacer>
            <v-btn
              :disabled="invalid || submitted"
              :dark="!invalid && !submitted"
              type="submit"
              color="primary"
              class="mr-4"
            >
              <v-icon left> mdi-content-save </v-icon>
              {{ $t("buttonSave") }}
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-form>
    </validation-observer>
  </v-dialog>
</template>

<script>
import { ValidationObserver, ValidationProvider } from "vee-validate";
import { mapState, mapActions } from "vuex";
import formMixin from "@/mixins/form.js";
import common from "@/mixins/common";

export default {
  name: "DialogAdminProfileCompany",

  props: {
    visible: Boolean,
    id: String,
  },

  components: {
    ValidationObserver,
    ValidationProvider,
  },

  mixins: [formMixin],

  data: () => ({}),

  computed: {
    ...mapState({
      lang: (state) => state.session.lang,
      company: (state) => state.company.company,
      result: (state) => state.company.result,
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
      alertClean: "alert/clean",
      companyView: "company/view",
      companyInsert: "company/insert",
      companyUpdate: "company/update",
    }),

    async viewCompany() {
      this.company.Id = this.id;
      const { company } = this;
      await this.companyView({ company });
      if (!this.result) return false;
    },

    async handleSubmit(invalid, e) {
      e.preventDefault();
      if (invalid || this.submitted) return false;
      this.alertClean();
      this.submitted = true;

      if (common.isEmpty(this.company.Active)) this.company.Active = false;

      const { company } = this;
      if (this.id == null) await this.companyInsert({ company });
      else await this.companyUpdate({ company });

      this.$nextTick(() => {
        this.submitted = false;
        this.$refs.observer.reset();
        if (this.result) this.show = false;
      });
    },
  },

  watch: {
    show() {
      if (this.show && !common.isEmpty(this.id)) this.viewCompany();
    },
  },
};
</script>

<style scoped>
</style>