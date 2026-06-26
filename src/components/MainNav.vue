<template>
  <div>
    <v-app-bar app clipped-left class="elevation-1 v-toolbar__content2" style="overflow: hidden" color="white">
      <v-app-bar-nav-icon
        v-if="isLogged"
        @click.stop="menu.mini = !menu.mini"
        color="primary"
        
      ></v-app-bar-nav-icon>
      <v-img
        width="200px"
        max-width="200px"
        max-height="55px"
        content
              src="@/assets/img/logo.jpg"
              alt="Vertical RMX logo"
            />
      <v-toolbar-title
        v-if="isLogged"
        class="ml-3 align-center"
        
      >
        <div class="app-name">
          {{ $t("mainNavAppName") }}
          <span>{{ambient}}</span>
        </div>
      </v-toolbar-title>
      <v-spacer></v-spacer>
      <MainNavLang />
      <HomeNavIcon />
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
  name: "MainNav",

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
  font-size: 18pt;
  line-height: 1.5rem;
  text-shadow: 0.075rem 0.075rem 0 rgba(0, 0, 0, 0.1);
  color: var(--corporate-blue);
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