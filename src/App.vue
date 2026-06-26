<template>
  <v-app id="app">
    <component
      :is="$vuetify.breakpoint.smAndDown ? 'MainNavMobile' : 'MainNav'"
    ></component>
    <v-main v-bind:class="{ 'background-gradient': !isLogged, '': isLogged }">
      <MainNavHelper :bar="$route.fullPath" v-if="isLogged" />
      <RouterView :key="$route.fullPath" />
      <MainAlert />
      <MainLoading />
    </v-main>
  </v-app>
</template>

<script>
import MainNav from "@/components/MainNav";
import MainNavMobile from "@/components/MainNavMobile";
import MainNavHelper from "@/components/MainNavHelper";
import MainAlert from "@/components/MainAlert";
import MainLoading from "@/components/MainLoading";
import { mapState, mapActions } from "vuex";
import "@/styles/overrides.sass";

export default {
  name: "app",

  components: {
    MainNav,
    MainNavMobile,
    MainNavHelper,
    MainAlert,
    MainLoading,
  },

  computed: {
    ...mapState({
      isLogged: (state) => state.session.isLogged,
    }),
  },

  methods: {
    ...mapActions({
      alertClean: "alert/clean",
      loadingShow: "loading/show",
      sessionStart: "session/start",
      sessionClean: "session/clean",
    }),
  },

  watch: {
    $route() {
      this.alertClean();
      this.loadingShow();
      this.sessionStart();
    },
  },

  beforeDestroy() {
    this.sessionClean();
  },
};
</script>

<style>
:root {
  --color:193, 197, 200;
  --hoverTable:  rgb(180, 175, 173);

  --corporate-blue: rgb(29 67 112);
  --corporate-bright-green: rgb(148 193 46);
  --corporate-bright-blue: rgb(4 187 241);
}

@font-face {
  font-family: "Holcim";
  font-style: inherit;
  src: local("Holcim Regular"), local("Holcim-Regular"),
    url(./assets/font/Holcim-Bold.woff) format("woff");
}

* {
  font-family: "Holcim";
}

html {
  overflow-y: hidden;
}

#app {
  background-color: #fff;
}

.background {
  background-color: #fff;
}

.background-gradient {
  background: -moz-linear-gradient(top, #fff 0%, #f6f6f6 75%, #bbb 100%) fixed;
  background: -webkit-linear-gradient(top, #fff 0%, #f6f6f6 75%, #bbb 100%)
    fixed;
  background: -o-linear-gradient(top, #fff 0%, #f6f6f6 75%, #bbb 100%) fixed;
  background: -ms-linear-gradient(top, #fff 0%, #f6f6f6 75%, #bbb 100%) fixed;
  background: linear-gradient(to bottom, #fff 0%, #f6f6f6 75%, #bbb 100%) fixed;
  filter: progid:DXImageTransform.Microsoft.gradient(startColorstr='#fff',endColorstr='#bbb',GradientType=0);
}

.main-container {
  overflow-y: auto;
  height: calc(100vh - 120px);
}
/*tbody tr:nth-of-type(odd) {
  background-color: rgb(var(--color));
}*/
.theme--light.v-data-table > .v-data-table__wrapper > table > tbody > tr:hover:not(.v-data-table__expanded__content):not(.v-data-table__empty-wrapper) {
    background: var(--hoverTable);
}

.nva-text-h4 {
  font-size: 1.125rem !important;
  font-weight: 300;
  line-height: 1.4em;
  letter-spacing: 0.0073529412em !important;
}

.outlineHolcim {
    border: 3px solid;
    border-image-source: linear-gradient(to right, var(--corporate-bright-green), var(--corporate-bright-blue), var(--corporate-blue));
    border-image-slice: 4;
    border-image-width: 3px;
    /* padding: 2.1875rem 2.5rem; */
}

.card-subtitle-Holcim {
  color: var(--corporate-bright-green) !important;
}

.default-height > .v-data-table__wrapper {
  height: calc(100vh - 300px) !important;
}

.fixed-last-column th:last-child,
.fixed-last-column td:last-child
{
  position: sticky;
  right: 0;
  background: rgb(238,238,238);
  z-index: 2;
  width:200px; 
  padding: 0px !important; 
  margin: 0px !important;
}
</style>