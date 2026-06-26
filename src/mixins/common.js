import moment from "moment";

export default {

  capitalizeFirstLetter(s) {
    return (String(s)[0].toUpperCase() + String(s).slice(1).toLowerCase());
  },

  firstWord(s) {
    return (String(s).split(' ').shift());
  },

  normalize(s) {
    return (String(this.string(s)).normalize('NFKD').replace(/[^\w]/g, ''));
  },

  equal(s, t) {
    if (this.isEmpty(s) || this.isEmpty(t)) return false;
    return (String(s).localeCompare(String(t), navigator.language.split('-')[0], { sensitivity: 'base' }) === 0);
  },

  contain(s, t) {
    return (String(s).trim().toLowerCase().includes(String(t).trim().toLowerCase()));
  },

  float(s, d = 2) {
    return (!this.isEmpty(s) || !isNaN(parseFloat(s)) ? parseFloat(parseFloat(s).toFixed(d)) : 0);
  },

  integer(s) {
    return (!this.isEmpty(s) || !isNaN(parseInt(s, 10)) ? parseInt(s) : 0);
  },

  number(s) {
    let n = !this.isEmpty(s) || !isNaN(parseFloat(s)) ? parseFloat(s) : 0;
    return (n.toLocaleString(navigator.language, { minimumFractionDigits: 0 }));
  },

  currency(s) {
    let n = !this.isEmpty(s) || !isNaN(parseFloat(s)) ? parseFloat(s) : 0;
    return (n.toLocaleString(navigator.language, { minimumFractionDigits: 2 }));
  },

  quantity(s) {
    let n = !this.isEmpty(s) || !isNaN(parseFloat(s)) ? parseFloat(s) : 0;
    return (n.toLocaleString(navigator.language, { minimumFractionDigits: 3 }));
  },

  isEmpty(v) {
    return (
      (v == null) ||
      (Object.prototype.hasOwnProperty.call(v, 'length') && v.length === 0) ||
      (v.constructor === Object && Object.keys(v).length === 0)
    );
  },

  isZero(v) {
    return (
      this.isEmpty(v) || isNaN(parseFloat(v)) || parseFloat(v) === 0
    );
  },

  string(s) {
    return (s === null || this.equal(String(s), 'null') ? '' : s);
  },

  firstChar(s, p) {
    s = this.string(s);
    return (s.length > p ? s.trim().substring(0, p) : s);
  },

  concat(a) {
    return (a.join(' ').trim());
  },

  sortBy(a, k, d = false) {
    return (d ? a.sort((a, b) => (a[k] < b[k] ? 1 : -1)) : a.sort((a, b) => (a[k] > b[k] ? 1 : -1)));
  },

  datePicker(d) {
    return (d instanceof Date && !isNaN(d) ? moment(d).format("YYYY-MM-DD") : '');
  },

  dateSAP(d) {
    return (d instanceof Date && !isNaN(d) ? moment(d).format("YYYYMMDD") : '');
  },

  dateLocal(d) {
    return (moment(d, "YYYY-MM-DD").isValid() ? moment(d, "YYYY-MM-DD").format("DD/MM/YYYY") : '');
  },

  dateLocalToSAP(d) {
    return (moment(d, "DD/MM/YYYY").isValid() ? moment(d, "DD/MM/YYYY").format("YYYYMMDD") : '');
  },

  dateSAPToLocal(d) {
    return (moment(d, "YYYYMMDD").isValid() ? moment(d, "YYYYMMDD").format("DD/MM/YYYY") : '');
  },

  dateTimeSAPToLocal(d) {
    return (moment(d, "YYYYMMDDHHmmSS").isValid() ? moment(d, "YYYYMMDDHHmmSS").format("DD/MM/YYYY HH:mm:SS") : '');
  },

  dateJsonToLocal(d) {
    return moment(d).format("DD/MM/YYYY HH:mm:ss");
  },

  numberSAP(s, l) {
    if (this.isEmpty(s) || this.isEmpty(l)) return '';
    return (String(s).padStart(l, '0'));
  }

}