<template>
  <div>
    <v-dialog
      v-model="showDialog"
      persistent
      max-width="800"
      class="elevation-0"
      v-if="user"
    >
      <v-card class="elevation-0 pa-0 ma-0" min-height="250">
        <v-toolbar color="primary" dark>
          <v-toolbar-title>{{ $t("mainNavUserProfileTitle") }}</v-toolbar-title>
          <v-spacer></v-spacer>
          <v-btn icon @click="showDialog = false">
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-toolbar>

        <v-card-text class="pa-4">
          <v-form @submit.prevent="handleSubmit" name="form-user">
            <v-row justify="space-between">
              <v-col cols="12" md="6">
                <v-text-field
                  :label="$t('mainNavUserProfileLabelId')"
                  name="id"
                  v-model="user.UserName"
                  type="text"
                  prepend-icon="mdi-account"
                  class="mr-1 my-0"
                  hide-details="auto"
                  disabled
                ></v-text-field>
              </v-col>
              <v-col cols="12" md="2"></v-col>
              <v-col cols="12" md="4">
                <v-btn
                  @click.stop="openPasswordChange($event)"
                  color="primary"
                  class="mt-2 pr-4"
                  dark
                  ><v-icon left> mdi-key-change </v-icon
                  >{{ $t("mainNavUserProfileChangePasswordButton") }}</v-btn
                >
              </v-col>
              <v-col cols="12" md="6">
                <v-text-field
                  :label="$t('mainNavUserProfileLabelName')"
                  name="id"
                  v-model="user.Name"
                  type="text"
                  prepend-icon="mdi-card-account-details"
                  class="mr-1 my-0"
                  hide-details="auto"
                  disabled
                ></v-text-field>
              </v-col>
              <v-col cols="12" md="6" py0>
                <v-text-field
                  :label="$t('mainNavUserProfileLabelEmail')"
                  name="id"
                  v-model="user.Email"
                  type="text"
                  prepend-icon="mdi-email"
                  class="mr-1 my-0"
                  hide-details="auto"
                  disabled
                ></v-text-field>
              </v-col>
            </v-row>
          </v-form>
        </v-card-text>
      </v-card>
    </v-dialog>
    <DialogPasswordChange
      :visible="dialogPasswordChange"
      @close="closePasswordChange"
    />
  </div>
</template>

<script>
import DialogPasswordChange from "@/components/DialogPasswordChange";
import { mapState } from "vuex";

export default {
  name: "HomeNavUserProfile",

  props: { visible: Boolean },

  components: {
    DialogPasswordChange,
  },

  data: () => ({
    dialogPasswordChange: false,
  }),

  computed: {
    ...mapState({
      user: (state) => state.session.user,
    }),

    showDialog: {
      get() {
        return this.visible;
      },
      set(value) {
        if (!value) {
          this.$emit("close");
        }
      },
    },
  },

  methods: {
    handleSubmit() {
      this.submitted = true;
    },

    openPasswordChange(e) {
      e.preventDefault();
      this.showDialog = false;
      this.dialogPasswordChange = true;
    },

    closePasswordChange() {
      this.dialogPasswordChange = false;
    },
  },
};
</script>

<style scoped>
.v-card__text {
  color: #757575 !important;
}
</style>