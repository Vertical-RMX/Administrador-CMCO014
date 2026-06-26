<template>
  <v-container id="dashboard" fluid tag="section" class="pa-6 pt-4">
    <v-row>
      <v-col cols="12"> </v-col>
    </v-row>
    <DialogAgreement :visible="dialogAgreement" @close="closeAgreement" />
    <DialogPasswordChange
      :visible="dialogPasswordChange"
      @close="closePasswordChange"
    />
  </v-container>
</template>

<script>
import DialogAgreement from "@/components/DialogAgreement";
import DialogPasswordChange from "@/components/DialogPasswordChange";
import { mapState, mapActions } from "vuex";

export default {
  name: "HomeMain",

  components: {
    DialogAgreement,
    DialogPasswordChange,
  },

  data: () => ({
    dialogAgreement: false,
    dialogPasswordChange: false,
  }),

  computed: {
    ...mapState({
      isLogged: (state) => state.session.isLogged,
      user: (state) => state.session.user,
    }),
  },

  methods: {
    ...mapActions({
      sessionMenuInit: "session/menuInit",
    }),

    closeAgreement() {
      this.dialogAgreement = false;
      if (this.user.ForcePasswordChange) this.dialogPasswordChange = true;
    },

    closePasswordChange() {
      this.dialogPasswordChange = false;
    },
  },

  created() {
    this.sessionMenuInit();
    if (this.user.ForceAgreementAccept) this.dialogAgreement = true;
    else if (this.user.ForcePasswordChange) this.dialogPasswordChange = true;
  },
};
</script>

<style scoped>
</style>