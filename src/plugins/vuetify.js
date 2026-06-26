import Vue from 'vue';
import Vuetify from 'vuetify/lib/framework';
import '@mdi/font/css/materialdesignicons.css';

Vue.use(Vuetify);

export default new Vuetify({
  theme: {
    themes: {
      light: {
        primary: '#004e7c',
      },
    },
  },
  font: {
    family: 'Source Sans Pro',
  },
  icons: {
    iconfont: 'mdi',
  },
});