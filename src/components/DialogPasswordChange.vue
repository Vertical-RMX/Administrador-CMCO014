<template>
  <v-dialog
    v-model="show"
    persistent
    width="400"
    class="elevation-0"
    v-if="isLogged"
  >
    <v-card>
      <validation-observer ref="observer" v-slot="{ invalid }">
        <v-form
          @submit.prevent="handleSubmit(invalid, $event)"
          name="form-user"
        >
          <v-toolbar color="primary" dark>
            <v-toolbar-title>{{
              $t("dialogChangePasswordTitle")
            }}</v-toolbar-title>
            <v-spacer></v-spacer>
            <v-btn
              icon
              @click.stop="close"
              :disabled="user.ForcePasswordChange"
            >
              <v-icon>mdi-close</v-icon>
            </v-btn>
          </v-toolbar>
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
                    :label="$t('dialogChangePasswordLabelPassword')"
                    :append-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
                    :type="showPassword ? 'text' : 'password'"
                    :error-messages="errors"
                    @keypress="handleKeyPress('str', $event)"
                    @paste="handlePaste('str', $event)"
                    @keydown.enter.stop.prevent
                    @click:append="showPassword = !showPassword"
                    v-model="password"
                    name="password"
                    href="password"
                    prepend-icon="mdi-key"
                    cleanable
                    autocomplete="off"
                    class="mr-1"
                    v-show="!isRecovery"
                  ></v-text-field>
                </validation-provider>
              </v-col>
              <v-col cols="12" class="py-0">
                <validation-provider
                  vid="passwordNew"
                  v-slot="{ errors }"
                  :rules="{
                    required: true,
                    min: userPasswordLenght,
                    regex: userPasswordComplexityRegExp,
                    is_not: password,
                  }"
                  :custom-messages="{
                    is_not: $t('dialogChangePasswordLabelPasswordEqualError'),
                  }"
                >
                  <v-text-field
                    :label="$t('dialogChangePasswordLabelPasswordNew')"
                    :append-icon="showPasswordNew ? 'mdi-eye' : 'mdi-eye-off'"
                    :type="showPasswordNew ? 'text' : 'password'"
                    :error-messages="errors"
                    @keypress="handleKeyPress('str', $event)"
                    @paste="handlePaste('str', $event)"
                    @keydown.enter.stop.prevent
                    @click:append="showPasswordNew = !showPasswordNew"
                    v-model="passwordNew"
                    name="passwordNew"
                    prepend-icon="mdi-lock"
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
                    confirmed: 'passwordNew',
                  }"
                >
                  <v-text-field
                    :label="$t('dialogChangePasswordLabelPasswordConfirm')"
                    :append-icon="
                      showPasswordConfirm ? 'mdi-eye' : 'mdi-eye-off'
                    "
                    :type="showPasswordConfirm ? 'text' : 'password'"
                    :error-messages="errors"
                    @keypress="handleKeyPress('str', $event)"
                    @paste="handlePaste('str', $event)"
                    @keydown.enter.stop.prevent
                    @click:append="showPasswordConfirm = !showPasswordConfirm"
                    v-model="passwordConfirm"
                    name="passwordConfirm"
                    prepend-icon="mdi-check"
                    cleanable
                    autocomplete="off"
                    class="mr-1"
                  ></v-text-field>
                </validation-provider>
              </v-col>
            </v-row>
          </v-card-text>
          <v-card-actions
            style="height: 155px"
            class="px-3 mx-2 d-flex justify-start align-start"
          >
            <v-row>
              <v-col cols="12" class="pt-2 pb-4">
                <v-btn
                  :disabled="invalid || submitted"
                  :dark="!invalid && !submitted"
                  type="submit"
                  color="primary"
                  block
                >
                  <v-icon left> mdi-content-save </v-icon>
                  {{ $t("buttonSave") }}
                </v-btn>
              </v-col>
              <v-col cols="12" class="py-0">
                <v-alert
                  icon="mdi-alert"
                  class="text-caption"
                  outlined
                  text
                  dense
                  color="primary"
                  border="left"
                  v-if="userPasswordHelp"
                >
                  {{ userPasswordHelp }}
                </v-alert>
              </v-col>
            </v-row>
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
import common from "@/mixins/common";
import i18n from "@/plugins/i18n";

export default {
  name: "DialogPasswordChange",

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
    password: null,
    passwordNew: null,
    passwordConfirm: null,
    showPassword: false,
    showPasswordNew: false,
    showPasswordConfirm: false,
    userPasswordLenght: 10,
  }),

  computed: {
    ...mapState({
      isLogged: (state) => state.session.isLogged,
      isRecovery: (state) => state.session.isRecovery,
      recovery: (state) => state.session.recovery,
      user: (state) => state.session.user,
      profile: (state) => state.profile.profile,
      result: (state) => state.user.result,
    }),

    show: {
      get() {
        return this.visible;
      },
    },

    userPasswordComplexityRegExp: {
      get() {
        let _r = new RegExp(
          "(?=.*?[A-Z])(?=(.*[a-z]){1,})(?=(.*[\\d]){1,})(?=(.*[\\W]){1,})(?!.*\\s)",
          "g"
        );

        if (common.isEmpty(this.profile)) return _r;
        switch (common.integer(this.profile.UserPasswordComplexity)) {
          case 1:
            _r = new RegExp(
              "(?=.*?[A-Z])(?=(.*[a-z]){1,})(?=(.*[\\d]){1,})(?=(.*[\\W]){1,})(?!.*\\s)",
              "g"
            );
            break;
          case 2:
            _r = new RegExp(
              "(?=.*?[aA-zZ]{1,})(?=(.*[\\d]){1,})(?=(.*[\\W]){1,})(?!.*\\s)",
              "g"
            );
            break;
          case 3:
            _r = new RegExp(
              "(?=.*?[A-Z])(?=(.*[a-z]){1,})(?=(.*[\\d]){1,})(?!(.*[\\W]){1,})(?!.*\\s)",
              "g"
            );
            break;
          case 4:
            _r = new RegExp(
              "(?=(.*[aA-zZ]){1,})(?=(.*[\\d]){1,})(?!(.*[\\W]){1,})(?!.*\\s)",
              "g"
            );
            break;
        }

        return _r;
      },
    },

    userPasswordHelp: {
      get() {
        let _m = i18n
          .t("dialogChangePasswordComplexity")
          .filter((l) =>
            common.equal(
              l.value,
              common.integer(this.profile.UserPasswordComplexity)
            )
          )[0];

        return !common.isEmpty(_m)
          ? i18n.t("dialogChangePasswordHelp", {
              text: _m.text,
              length: this.userPasswordLenght,
            })
          : "";
      },
    },
  },

  methods: {
    ...mapActions({
      profileView: "profile/view",
      userChgPassword: "user/chgPassword",
    }),

    close() {
      this.clean();
      this.$emit("close");
    },

    clean() {
      this.password = null;
      this.passwordNew = null;
      this.passwordConfirm = null;
      this.showPassword = false;
      this.showPasswordNew = false;
      this.showPasswordConfirm = false;
    },

    async handleSubmit(invalid, e) {
      e.preventDefault();
      if (invalid || this.submitted) return false;
      this.submitted = true;
      this.dialogLoading = true;
      const user = { Id: this.user.Id };
      const hash = { Current: this.password, New: this.passwordNew };
      await this.userChgPassword({ user, hash });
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

    async getProfileView() {
      await this.profileView();
      this.$nextTick(() => {
        this.userPasswordLenght = this.profile.UserPasswordLenght;
      });
    },
  },

  created() {
    if (this.isLogged) this.getProfileView();
    if (this.isRecovery) this.password = this.recovery.Hash;
  },

  watch: {
    show() {
      if (this.show) this.getProfileView();
    },
  },
};
</script>

<style scoped>
</style>