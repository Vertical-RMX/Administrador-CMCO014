<template>
  <v-dialog v-model="show" persistent width="400" class="elevation-0">
    <v-card>
      <validation-observer ref="observer" v-slot="{ invalid }">
        <v-form
          @submit.prevent="handleSubmit(invalid, $event)"
          name="form-user"
        >
          <v-toolbar color="primary" dark>
            <v-toolbar-title>{{ $t("dialogRecoveryTitle") }}</v-toolbar-title>
            <v-spacer></v-spacer>
            <v-btn icon @click.stop="close">
              <v-icon>mdi-close</v-icon>
            </v-btn>
          </v-toolbar>
          <v-card-subtitle class="pb-2">{{
            $t("dialogRecoveryHelp")
          }}</v-card-subtitle>
          <v-card-text class="text-h4 px-4">
            <v-row>
              <v-col cols="12" class="pb-0">
                <validation-provider
                  v-slot="{ errors }"
                  :rules="{
                    required: true,
                  }"
                >
                  <v-text-field
                    :label="$t('dialogRecoveryLabelUser')"
                    :error-messages="errors"
                    @keypress="handleKeyPress('str', $event)"
                    @paste="handlePaste('str', $event)"
                    @keydown.enter.stop.prevent
                    v-model="id"
                    name="id"
                    prepend-icon="mdi-account"
                    cleanable
                    autocomplete="off"
                    class="mr-1"
                  ></v-text-field>
                </validation-provider>
              </v-col>
              <v-col cols="12" class="pt-0">
                <validation-provider
                  v-slot="{ errors }"
                  :rules="{
                    required: true,
                    email: true,
                  }"
                >
                  <v-text-field
                    :label="$t('dialogRecoveryLabelEmail')"
                    :error-messages="errors"
                    @keypress="handleKeyPress('str', $event)"
                    @paste="handlePaste('str', $event)"
                    @keydown.enter.stop.prevent
                    v-model="email"
                    name="email"
                    prepend-icon="mdi-email"
                    cleanable
                    autocomplete="off"
                    class="mr-1"
                  ></v-text-field>
                </validation-provider>
              </v-col>
            </v-row>
          </v-card-text>
          <v-card-actions style="height: 60px" class="px-4 d-flex align-start">
            <v-btn
              :disabled="invalid || submitted"
              :dark="!invalid && !submitted"
              type="submit"
              color="primary"
              block
            >
              <v-icon left> mdi-email-fast-outline </v-icon>
              {{ $t("buttonSend") }}
            </v-btn>
          </v-card-actions>
        </v-form>
      </validation-observer>
      <DialogLoading :visible="dialogLoading" />
    </v-card>
  </v-dialog>
</template>

<script>
import DialogLoading from "@/components/DialogLoading";
import { ValidationObserver, ValidationProvider } from "vee-validate";
import { mapState, mapActions } from "vuex";
import formMixin from "@/mixins/form.js";

export default {
  name: "DialogRecovery",

  props: {
    visible: Boolean,
  },

  components: {
    DialogLoading,
    ValidationObserver,
    ValidationProvider,
  },

  mixins: [formMixin],

  data: () => ({
    id: null,
    email: null,
  }),

  computed: {
    ...mapState({
      isLogged: (state) => state.session.isLogged,
      token: (state) => state.session.token,
      user: (state) => state.session.user,
      result: (state) => state.user.result,
    }),

    show: {
      get() {
        return this.visible;
      },
    },
  },

  methods: {
    ...mapActions({
      userRecoverySnd: "user/sndRecovery",
      sessionStart: "session/start",
    }),

    close() {
      this.clean();
      this.$emit("close");
    },

    clean() {
      this.id = null;
      this.email = null;
    },

    async handleSubmit(invalid, e) {
      e.preventDefault();
      if (invalid || this.submitted) return false;
      this.submitted = true;
      this.dialogLoading = true;
      const user = { UserName: this.id, Email: this.email };
      await this.userRecoverySnd({ user });
      this.submitted = false;
      this.$nextTick(() => {
        this.$refs.observer.reset();
        this.dialogLoading = false;
        if (this.result) {
          this.clean();
          this.close();
        }
      });
    },
  },

  watch: {
    show() {
      if (this.show) this.sessionStart();
    },
  },
};
</script>

<style scoped>
</style>