<template>
  <v-menu offset-y>
    <template v-slot:activator="{ on, attrs }">
      <v-btn
        text
        class="text-caption mr-4"
        v-bind="attrs"
        v-on="on"
        @click.native="clicked = !clicked"
      >
        <v-avatar size="24" class="mr-3">
          <img :src="currFlag" height="15" width="15" />
        </v-avatar>
        {{ currLang }}
        <v-icon class="ml-1" v-if="!clicked">mdi-menu-down</v-icon>
        <v-icon class="ml-1" v-else>mdi-menu-up</v-icon>
      </v-btn>
    </template>
    <v-list>
      <v-list-item
        v-for="(lang, index) in langs"
        :key="index"
        @click="changeLang(index)"
        class="pr-6"
      >
        <v-list-item-avatar>
          <v-img :src="lang.flag"></v-img>
        </v-list-item-avatar>
        <v-list-item-title>{{ lang.name }}</v-list-item-title>
      </v-list-item>
    </v-list>
  </v-menu>
</template>

<script>
import { mapActions, mapState } from "vuex";
import { localeChanged } from "vee-validate";
import i18n from "@/plugins/i18n";

export default {
  name: "MainNavLang",

  data: () => ({
    clicked: false,
    langs: {
      es: {
        name: "ESPAÑOL",
        flag: require("../assets/img/icon/es.svg"),
      },
      en: {
        name: "ENGLISH",
        flag: require("../assets/img/icon/en.svg"),
      },
    },
    currLang: i18n.locale == "es" ? "ESPAÑOL" : "ENGLISH",
    currFlag:
      i18n.locale == "es"
        ? require("../assets/img/icon/es.svg")
        : require("../assets/img/icon/en.svg"),
  }),

  computed: {
    ...mapState({
      lang: (state) => state.session.lang,
    }),
  },

  methods: {
    ...mapActions({
      sessionUpdLang: "session/updLang",
    }),

    changeLang: function (lang) {
      i18n.locale = lang;
      switch (i18n.locale) {
        case "es":
          this.currLang = this.langs.es.name;
          this.currFlag = this.langs.es.flag;
          break;
        case "en":
          this.currLang = this.langs.en.name;
          this.currFlag = this.langs.en.flag;
          break;
      }
      localeChanged();
      this.sessionUpdLang({ lang });
    },
  },

  async created() {
    await this.$store.restored;
    if (i18n.locale !== this.lang) this.changeLang(this.lang);
  },
};
</script>

<style scoped>
.v-application .text-caption {
  font-size: 0.75rem !important;
}

.v-list-item__avatar {
  height: 30px !important;
  min-width: 30px !important;
  width: 30px !important;
}

.v-list-item__title {
  font-size: 0.75rem !important;
}
</style>
