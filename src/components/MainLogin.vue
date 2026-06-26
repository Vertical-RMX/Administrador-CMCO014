<template>
  <v-container fluid>
    <v-row align="center" justify="center">
      <v-col cols="12" md="8">
        <v-card class="elevation-1 mt-lg-4 outlineHolcim">
          <v-card-text
            :class="{ 'bg-login-image': $vuetify.breakpoint.mdAndUp }"
          >
            <v-row>
              <v-col cols="12" class="pa-0">
                <v-card class="elevation-0 py-0 px-3 offset-md-7" height="480">
                  <v-card-title
                    class="nva-text-h4 text-center pl-4 d-flex justify-center"
                    >{{ $t("mainLoginTitle") }}</v-card-title
                  >
                  <v-card-subtitle
                    class="nva-text-h4 py-2 d-flex justify-center card-subtitle-Holcim"
                    style="font-style: italic;"
                    >{{ $t("mainLoginSubtitle") }}</v-card-subtitle
                  >
                  <v-card-text>
                    <v-form @submit.prevent="handleSubmit" name="form-user">
                      <v-text-field
                        :label="$t('mainLoginLabelId')"
                        @keypress="handleKeyPress('str', $event)"
                        @paste="handlePaste('str', $event)"
                        @keydown.enter.stop.prevent
                        v-model="id"
                        name="id"
                        prepend-icon="mdi-account"
                        autocomplete="off"
                        class="mr-1"
                        clearable
                        color="primary"
                      ></v-text-field>
                      <v-text-field
                        :label="$t('mainLoginLabelPassword')"
                        :append-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
                        :type="showPassword ? 'text' : 'password'"
                        @keypress="handleKeyPress('str', $event)"
                        @paste="handlePaste('str', $event)"
                        @keydown.enter.stop.prevent
                        @click:append="showPassword = !showPassword"
                        v-model="password"
                        name="password"
                        prepend-icon="mdi-lock"
                        autocomplete="off"
                        class="mr-1"
                        clearable
                        color="primary"
                      ></v-text-field>
                      <vue-recaptcha
                        :sitekey="profile.GoogleRecaptchaSiteKey"
                        @verify="onVerify"
                        @expired="onExpired"
                        v-if="!parseIsEmpty(profile.GoogleRecaptchaSiteKey)"
                        ref="recaptcha"
                        size="80"
                        class="py-3 d-flex justify-center"
                      ></vue-recaptcha>
                      <v-btn
                        type="submit"
                        block
                        color="primary"
                        class="mt-2"
                        :disabled="!recaptchaVerified || submitted"
                        :dark="recaptchaVerified"
                        >{{ $t("mainLoginButton") }}</v-btn
                      >
                      <div class="text-center mt-2 pa-0" v-if="session.token">
                        <a v-on:click="dialogRecovery = true">{{
                          $t("mainLoginRecoverPassword")
                        }}</a>
                      </div>
                      <v-alert
                        v-if="session.message"
                        class="text-caption mt-2 mb-0"
                        border="left"
                        color="red"
                        elevation="2"
                        text
                        dense
                        dismissible
                        >{{ $t(session.message) }}</v-alert
                      >
                    </v-form>
                  </v-card-text>
                </v-card>
              </v-col>
            </v-row>
          </v-card-text>
          <v-footer>
            <v-card-text
              class="font-weight-regular text-caption text-center py-1"
            >
              {{ $t("mainLoginFooter") }} {{ $t("poweredby") }}
            </v-card-text>
          </v-footer>
          <DialogLoading :visible="dialogLoading" />
        </v-card>
      </v-col>
    </v-row>
    <DialogRecovery :visible="dialogRecovery" @close="closeRecovery" />
  </v-container>
</template>

<script>
import DialogLoading from "@/components/DialogLoading";
import DialogRecovery from "@/components/DialogRecovery";
import { VueRecaptcha } from "vue-recaptcha";
import { mapState, mapActions } from "vuex";
import formMixin from "@/mixins/form.js";
import common from "@/mixins/common";

export default {
  name: "MainLogin",

  components: {
    DialogLoading,
    DialogRecovery,
    VueRecaptcha,
  },

  mixins: [formMixin],

  data: () => ({
    id: null,
    password: null,
    showPassword: false,
    showLoginRecover: false,
    recaptchaVerified: true,
    recaptchaToken: null,
    dialogRecovery: false,
  }),

  computed: {
    ...mapState({
      session: (state) => state.session,
      profile: (state) => state.profile.profile,
    }),
  },

  methods: {
    ...mapActions({
      sessionLogin: "session/login",
      sessionLogout: "session/logout",
      profileView: "profile/view",
    }),

    onVerify: function (response) {
      this.recaptchaToken = response;
      this.recaptchaVerified = true;
    },

    onExpired: function () {
      this.resetRecaptcha();
    },

    resetRecaptcha() {
      this.recaptchaVerified = false;
      this.recaptchaToken = null;
      if (!common.isEmpty(this.$refs.recaptcha)) this.$refs.recaptcha.reset();
    },

    handleSubmit() {
      if (
        this.submitted ||
        common.isEmpty(this.id) ||
        common.isEmpty(this.password)
      )
        return false;
      this.submitted = true;
      const { id, password } = this;
      if (id && password) {
        this.sessionLogin({ id, password });
        this.submitted = false;
      }
    },

    closeRecovery() {
      this.dialogRecovery = false;
    },
  },

  watch: {
    profile: function () {
      this.recaptchaVerified = !this.profile.GoogleRecaptcha;
    },
  },
};
</script>

<style scoped>
.v-card__text {
  color: var(--corporate-blue) !important;
}



.bg-login-image {
  background: url("../assets/img/homeLogin.jpg");
  background-position: left;
  background-repeat: no-repeat;
  background-size: 100% 100%;
}

a,
a:focus,
a:visited {
  color: var(--corporate-blue) !important;
  caret-color: var(--corporate-blue) !important;
  text-decoration: none;
}
a:hover {
  text-decoration: underline;
}
</style>
