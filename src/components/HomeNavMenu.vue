<template>
  <v-navigation-drawer
    v-if="isLogged && user"
    v-model="menu.drawer"
    :clipped="$vuetify.breakpoint.mdAndUp"
    :mini-variant.sync="menu.mini"
    class="background-gradient"
    width="235"
    app
  >
    <v-list flat dense class="pa-0">
      <v-list-item
        style="background-color: rgba(0, 78, 124, 1)"
        class="ml-n2 pr-0"
      >
        <v-list-item-avatar class="mr-2 pr-0">
          <v-icon large dark class="px-0 mx-0">mdi-account-outline</v-icon>
        </v-list-item-avatar>
        <v-list-item-content>
          <v-list-item-title
            class="white--text text-body-1 font-weight-medium"
            >{{ user.Name }}</v-list-item-title
          >
        </v-list-item-content>
      </v-list-item>
      <v-list-item :to="{ name: 'HomeMain' }">
        <v-list-item-icon class="mr-2 pr-0">
          <v-icon>mdi-home-outline</v-icon>
        </v-list-item-icon>
        <v-list-item-content>
          <v-list-item-title class="text-body-2 font-weight-light"
            >{{$t("siteLabelHome")}}</v-list-item-title
          >
        </v-list-item-content>
      </v-list-item>
      <v-divider></v-divider>

      <template v-for="menu in $t('mainNavMenu')">
        <v-list-item
          :key="menu.id"
          :to="menu.to"
          class="pl-4"
          v-if="!menu.menus.length"
        >
          <v-icon v-text="menu.icon" class="mr-2"></v-icon>
          <v-list-item-content class="pt-0 pb-0">
            <v-list-item-title
              v-text="menu.title"
              class="text-body-2 font-weight-light"
            ></v-list-item-title>
          </v-list-item-content>
        </v-list-item>

        <v-list-group v-else :key="menu.id" v-model="menu.active" no-action>
          <template v-slot:activator>
            <v-icon v-text="menu.icon" class="mr-2"></v-icon>
            <v-list-item-content class="pl-0">
              <v-list-item-title
                v-text="menu.title"
                class="text-body-2 font-weight-light"
              ></v-list-item-title>
            </v-list-item-content>
          </template>

          <template v-for="child in menu.menus">
            <v-list-item
              v-if="!child.menus.length"
              :key="child.id"
              :to="child.to"
              class="pl-4"
            >
              <v-icon class="mr-2">mdi-square-small</v-icon>
              <v-list-item-content class="pt-0 pb-0">
                <v-list-item-title
                  v-text="child.title"
                  class="text-body-2 font-weight-light"
                ></v-list-item-title>
              </v-list-item-content>
            </v-list-item>

            <v-list-group
              v-else
              :key="child.id"
              no-action
              sub-group
              class="pl-0 ml-0"
            >
              <template v-slot:activator>
                <v-list-item-content class="pl-0">
                  <v-list-item-title
                    v-text="child.title"
                    class="text-body-2 font-weight-light pl-0 ml-0"
                  ></v-list-item-title>
                </v-list-item-content>
              </template>
              <v-divider :key="'_' + child.id"></v-divider>
              <template v-for="subitem in child.menus">
                <v-list-item :key="subitem.id" :to="subitem.to" class="pl-4">
                  <v-icon class="mr-2">mdi-square-small</v-icon>
                  <v-list-item-content class="pt-0 pb-0">
                    <v-list-item-title
                      v-text="subitem.title"
                      class="text-body-2 font-weight-light"
                    ></v-list-item-title>
                  </v-list-item-content>
                </v-list-item>
                <v-divider :key="'_' + subitem.id"></v-divider>
              </template>
            </v-list-group>
            <v-divider :key="'_' + child.id"></v-divider>
          </template>
        </v-list-group>
      </template>
    </v-list>
  </v-navigation-drawer>
</template>

<script>
import { mapState } from "vuex";

export default {
  name: "HomeNavMenu",

  computed: {
    ...mapState({
      isLogged: (state) => state.session.isLogged,
      user: (state) => state.session.user,
      menu: (state) => state.session.menu,
    }),
  },
};
</script>

<style>
.v-list-item {
  padding: 0 4px 0 16px !important;
}
.v-list-item__icon:last-of-type:not(:only-child) {
  margin-left: 0 !important;
}
.v-list-group
  .v-list-group__header
  .v-list-item__icon.v-list-group__header__append-icon {
  min-width: 20px !important;
}
.v-list-group--sub-group .v-list-group__header {
  padding-left: 16px !important;
}
.v-list-group--sub-group .v-list-item__action:first-child,
.v-application--is-ltr
  .v-list-group--sub-group
  .v-list-item__avatar:first-child,
.v-application--is-ltr .v-list-group--sub-group .v-list-item__icon:first-child {
  margin-right: 8px !important;
}
.v-application--is-ltr
  .v-list--dense
  .v-list-group--sub-group
  .v-list-group__header {
  padding-left: 16px !important;
}
</style>
