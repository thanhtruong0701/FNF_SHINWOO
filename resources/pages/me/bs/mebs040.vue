<template>
<v-container fluid v-resize="onResize">
  <v-row class="pt-1" dense>
    <v-row dense>
      <v-col md="12" class="d-flex justify-end">
        <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onSearch()" />
      </v-col>
      <v-col md="12">
        <BaseGridView ref="refMonitoring" :header="grdSearch" sel_procedure="mes_convert_mebs040" selectionmode="singlerow" :multiselect="true" :height="limitHeight" :headertype="1" />
      </v-col>
    </v-row>
  </v-row>
</v-container>
</template>

<script>
import moment from "moment";
export default {
  layout: "default",
  middleware: "user",
  components: {},

  data: () => ({
    grdSearch: [],
    intervalID: null
  }),
  mounted() {
    this.onResize();
  },
  created() {
    this.initHeaderList();

  },
  beforeDestroy() {
    clearInterval(this.intervalID);
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this.windowHeight * 0.7;
    },

    activeForm2() {
      return this.$store.getters["auth/activeForm2"];
    }

  },
  watch: {},
  methods: {
    onSearch() {
      if (this.intervalID) {
        clearInterval(this.intervalID);
      }
      this.$refs.refMonitoring.loadData();
      let that = this;
      this.intervalID = setInterval(function () {
        if (that.activeForm2 !== that.activeForm) return;
        that.$refs.refMonitoring.loadData();
      }, 10000); //2 minute
    },
    cellClassName(row, columnfield, value, rowdata) {

      // let last_update = moment('2023-05-25 13:07:17').format("YYYYMMDDHHmm")

      let last_update = moment(rowdata.last_update).format("YYYYMMDDHHmm");
      let today = moment(new Date()).format("YYYYMMDDHHmm");
      let todayPrev = moment(today, "YYYYMMDDHHmm").subtract(15, "minutes").format("YYYYMMDDHHmm");
      if (todayPrev >= last_update) {
        return "mebs040_text-success";
      }
    },
    async initHeaderList() {
      this.grdSearch = [
        { dataField: "machine_name", caption: this.$t("machine"), cellclassname: this.cellClassName, },
        { dataField: "factory_name", caption: this.$t("factory"), cellclassname: this.cellClassName, },
        { dataField: "operation_name", caption: this.$t("point"), cellclassname: this.cellClassName, },
        { dataField: "last_update", caption: this.$t("last_update"), cellclassname: this.cellClassName, width: 180, },
        { dataField: "last_value", caption: this.$t("data"), cellclassname: this.cellClassName, width: 350, },
      ]
    }
  }
}
</script>

<style>
.mebs040_text-success { background-color: #ff6060 !important; }
</style>
