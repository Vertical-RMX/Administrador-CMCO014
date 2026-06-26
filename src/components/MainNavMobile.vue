<template>
  <div>
    <v-app-bar
      app
      clipped-left
      class="elevation-1 pa-0 ma-0 v-toolbar__content2"
      color="white"
      :extension-height="isLogged ? ($vuetify.breakpoint.xsOnly ? 85 : 60) : 10"
    >
    <v-app-bar-nav-icon
        v-if="isLogged"
        @click.stop="(menu.mini = false), (menu.drawer = !menu.drawer)"
        color="grey darken-1"
        class="pa-0 ma-0"
      ></v-app-bar-nav-icon>
      <v-img
        src="@/assets/img/logo.jpg"
        max-width="130"
        height="auto"
        content
        alt="Vertical RMX logo"
      />
      <v-toolbar-title
        v-if="isLogged"
        class="align-center pa-1 ma-0 hidden-xs-only"
        color="grey darken-1"
      >
        <div class="app-name">
          {{ $t("mainNavAppName") }}
          <span>{{ambient}}</span>
        </div>
      </v-toolbar-title>
      <v-spacer></v-spacer>
      <HomeNavIcon class="d-flex" />
      <MainNavLang />
      <template #extension>
        <v-card class="elevation-0 pa-0 ma-0" style="width: 100%">
          <v-card-title
            v-if="isLogged"
            color="grey darken-1"
            class="justify-center pa-0 ma-0 hidden-sm-and-up"
          >
            <div class="app-name pa-0 ma-0">
              {{ $t("mainNavAppName") }}
              <span>{{ambient}}</span>
            </div>
          </v-card-title>
          <v-card-text class="pa-0 ma-0 pt-2">
            <HomeNavIcon class="d-flex justify-center" />
          </v-card-text>
        </v-card>
      </template>
    </v-app-bar>
    <HomeNavMenu />
  </div>
</template>

<script>
import MainNavLang from "@/components/MainNavLang";
import HomeNavIcon from "@/components/HomeNavIcon";
import HomeNavMenu from "@/components/HomeNavMenu";
import { mapState } from "vuex";

export default {
  name: "MainNavMobile",

  data: () => ({

    ambient: process.env.VUE_APP_API_AMBIENT == 'PRO' ? '' : process.env.VUE_APP_API_AMBIENT,

  }),

  props: { source: String },

  components: {
    MainNavLang,
    HomeNavIcon,
    HomeNavMenu,
  },

  computed: {
    ...mapState({
      isLogged: (state) => state.session.isLogged,
      menu: (state) => state.session.menu,
    }),
  },
};
</script>

<style scoped>
.app-name {
  font-size: 15pt;
  line-height: 1.5rem;
  text-shadow: 0.075rem 0.075rem 0 rgba(0, 0, 0, 0.1);
  color: rgba(117, 117, 117, 1);
}

.app-name > span {
  color: red;
  margin-left: 0.25rem;
}

.active-user .name {
  color: white;
}
.v-toolbar__content2{
    border-bottom: 10px solid var(--corporate-bright-green) !important;
    border-image: linear-gradient(0.25turn, var(--corporate-bright-green), var(--corporate-bright-blue), var(--corporate-blue));
    border-image-slice: 1;
    width:100%;
    height: 70px !important;
}
</style>
