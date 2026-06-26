import common from './common';

export default {

  data: () => ({
    dialogForm: false,
    dialogDelete: false,
    dialogDeleteData: {},
    dialogLog: false,
    dialogLogId: null,
    dialogSearch: false,
    viewLoading: false,
    search: null,
  }),

  methods: {
    parseDateTimeSAPToLocal(s) {
      return common.dateTimeSAPToLocal(s);
    },

    parseJsonDateToLocal(d) {
      return common.dateJsonToLocal(d);
    },

    filterText(value, search, item) {
      return Object.values(item).some(
        (v) =>
          v &&
          v
            .toString()
            .toLocaleLowerCase()
            .indexOf(search.toString().toLocaleLowerCase()) !== -1
      );
    },

    rowClass() {
      let rowClass = 'row-link'
      return rowClass;
    },
  },
};