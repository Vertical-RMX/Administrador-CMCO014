import "@/plugins/vee-validate";
import common from './common';

export default {

  data: () => ({
    edit: false,
    submitted: false,
    dialogLoading: false,

    rule_int_pwd:
    {
      integer: true,
      max: 2,
      between: { min: 1, max: 50 },
    },
    rule_int_tiny:
    {
      integer: true,
      max: 3,
      between: { min: 0, max: 255 },
    },
    rule_int_small:
    {
      integer: true,
      max: 5,
      between: { min: 0, max: 32767 },
    },
    rule_int:
    {
      integer: true,
      max: 10,
      between: { min: 0, max: 2147483647 },
    },
    rule_int_big:
    {
      integer: true,
      max: 19,
      between: { min: 0, max: 9223372036854775807 },
    },
  }),

  methods: {
    handleKeyPress(type, e) {
      const v = this.$sanitize(e.target.value);
      const t = type.split("_");
      switch (t[0]) {
        case "str":
          if (e.target.value.length > 0 && v.length === 0) {
            e.target.value = v;
            e.preventDefault();
            return false;
          }
          break;
        case "int":
          var m = 10;
          if (t[1] !== undefined) {
            switch (t[1]) {
              case "pwd": m = 2; break;
              case "tiny": m = 3; break;
              case "small": m = 5; break;
              case "big": m = 19; break;
            }
          }
          if (!/^[0-9]$/i.test(e.key) || e.target.value.length === m) {
            e.preventDefault();
            return false;
          }
          break;
      }
      return true;
    },

    handlePaste(type, e) {
      const v = this.$sanitize(e.clipboardData.getData('text'));
      const t = type.split("_");
      switch (t[0]) {
        case "str":
          if (v.length === 0) {
            e.preventDefault();
            return false;
          }
          break;
        case "int":
          var vi = parseInt(e.target.value + v);
          var m = 2147483647;
          if (t[1] !== undefined) {
            switch (t[1]) {
              case "pwd": m = 50; break;
              case "tiny": m = 255; break;
              case "small": m = 32767; break;
              case "big": m = 9223372036854775807; break;
            }
          }
          if (isNaN(vi) || vi < 0 || vi > m) {
            e.preventDefault();
            return false;
          }
          break;
      }
      return true;
    },

    parseIsEmpty(v) {
      return common.isEmpty(v);
    },

    parseEqual(s, t) {
      return common.equal(s, t);
    },

    parseContain(s, t) {
      return common.contain(s, t);
    },

    parseNumber(s) {
      return common.number(s);
    },
  },
};