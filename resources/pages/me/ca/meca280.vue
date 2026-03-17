<template>
<v-container fluid class="pa-2" v-resize="onResize">
  <v-row dense>
    <v-col md="2">
      <BaseDatePicker :label="$t('from_date')" v-model="txtFromDate" start />
    </v-col>
    <v-col md="2">
      <BaseDatePicker :label="$t('to_date')" v-model="txtToDate" today />
    </v-col>
    <v-col md="2">
      <div class="d-flex justify-start">
        <BaseButton icon_type="search" @onclick="onAction('search')" />
        <BaseButton icon_type="excel" @onclick="onAction('excel')" />
      </div>
    </v-col>
  </v-row>
  <v-row dense>
    <BaseGridView
      ref="grdD" :header="headerGrdD" :max_height="heightGrdD"
      :autoresize="true"
      sel_procedure="LG_SEL_MECA280_NOCACHE"
      :filter_paras="[ txtFromDate, txtToDate ]"
    />
  </v-row>
</v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",
  props: {
    callBackData: {
      type: Array,
      default: () => {
        return []
      },
    },
  },

  components: {},

  data: () => ({
    txtFromDate: "",
    txtToDate: "",
    // currentDate: moment(new Date()).format("YYYYMMDD"),
    headerGrdD: [],
    itemCell: {},
  }),

  async created() {
    this.initHeader();
    // this.txtMoney.toLocaleString("en", {   minimumFractionDigits: 0, maximumFractionDigits: 0, })
    // this.showNotification("warning", this.$t("no_data_to_export"), '');
  },

  watch: {
  },

  mounted() {
  },

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGrdD() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.38;
      } else {
        return this.windowHeight * 0.8;
      }
    },
  },

  methods: {
    onAction(action) {
      switch (action) {
        case "search":
          this.$refs.grdD.loadData();
          break;
        case "excel":
          this.onReport("xlsx");
          break;
      }
    },

    async onReport(type) {
      let report = "rpt_meca280_1";
      try {
        this._ExcelSaveAs(
          await this.$axios.$get("/dso/makereport", {
            responseType: "blob",
            params: {
              template: "report/me/ca/" + report + ".xlsx",
              excel: JSON.stringify([
                {
                  sheet: 1,
                  insertRange: [
                    {
                      range: "D3:D3",
                      proc: "LG_RPT_MECA280_M",
                      params: [this.txtFromDate, this.txtToDate],
                    },
                  ],
                  insertRows: [
                    {
                      startRow: 8,
                      proc: "LG_RPT_MECA280_D",
                      params: [this.txtFromDate, this.txtToDate],
                    },
                  ],
                },
              ]),
              convert: type,
            },
          }),
          report + "." + type
        );
      } catch (e) {
        this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
      }
    },

    initHeader() {
      this.headerGrdD = [
        { dataField: 'NO', caption: this.$t('no'), allowEditing: false, visible: true },
        { dataField: 'LINE_NAME', caption: this.$t('casting_line'), allowEditing: false, visible: true },
        { dataField: 'WORK_SHIFT', caption: this.$t('work_shift'), allowEditing: false, visible: true },
        { dataField: 'CUSTOMER', caption: this.$t('customer'), allowEditing: false, visible: true },
        { dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false, visible: true },
        { dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false, visible: true },
        { dataField: 'MOLD_CODE', caption: this.$t('ci_mold'), allowEditing: false, visible: true },
        { 
          caption: this.$t('total'), 
          alignment: 'center',
          columns: [
            { dataField: 'TOTAL_COUNT', caption: this.$t('times'), allowEditing: false, dataType: "number", formatFloat: 0 },
            { dataField: 'TOTAL_SUM', caption: this.$t('minutes'), allowEditing: false, dataType: "number", formatFloat: 0 },
          ]
        },
        {
          caption: this.$t('planned_downtime'), alignment: 'center',
          columns: [
            { 
              caption: this.$t('tryout'), 
              alignment: 'center',
              columns: [
                { dataField: 'NWC11_COUNT', caption: this.$t('times'), allowEditing: false, dataType: "number", formatFloat: 0 },
                { dataField: 'NWC11_SUM', caption: this.$t('minutes'), allowEditing: false, dataType: "number", formatFloat: 0 },
              ]
            },
            { 
              caption: this.$t('shortage'), 
              alignment: 'center',
              columns: [
                { dataField: 'NWC12_COUNT', caption: this.$t('times'), allowEditing: false, dataType: "number", formatFloat: 0 },
                { dataField: 'NWC12_SUM', caption: this.$t('minutes'), allowEditing: false, dataType: "number", formatFloat: 0 },
              ]
            },
            { 
              caption: this.$t('others'), 
              alignment: 'center',
              columns: [
                { dataField: 'NWC13_COUNT', caption: this.$t('times'), allowEditing: false, dataType: "number", formatFloat: 0 },
                { dataField: 'NWC13_SUM', caption: this.$t('minutes'), allowEditing: false, dataType: "number", formatFloat: 0 },
              ]
            },
          ],
        },
        {
          caption: this.$t('mold_repair'), alignment: 'center',
          columns: [
            { 
              caption: this.$t('polishing'), 
              alignment: 'center',
              columns: [
                { dataField: 'NWC21_COUNT', caption: this.$t('times'), allowEditing: false, dataType: "number", formatFloat: 0 },
                { dataField: 'NWC21_SUM', caption: this.$t('minutes'), allowEditing: false, dataType: "number", formatFloat: 0 },
              ]
            },
            { 
              caption: this.$t('pin_replacement'), 
              alignment: 'center',
              columns: [
                { dataField: 'NWC22_COUNT', caption: this.$t('times'), allowEditing: false, dataType: "number", formatFloat: 0 },
                { dataField: 'NWC22_SUM', caption: this.$t('minutes'), allowEditing: false, dataType: "number", formatFloat: 0 },
              ]
            },
            { 
              caption: this.$t('welding'), 
              alignment: 'center',
              columns: [
                { dataField: 'NWC23_COUNT', caption: this.$t('times'), allowEditing: false, dataType: "number", formatFloat: 0 },
                { dataField: 'NWC23_SUM', caption: this.$t('minutes'), allowEditing: false, dataType: "number", formatFloat: 0 },
              ]
            },
            { 
              caption: this.$t('sanding'), 
              alignment: 'center',
              columns: [
                { dataField: 'NWC24_COUNT', caption: this.$t('times'), allowEditing: false, dataType: "number", formatFloat: 0 },
                { dataField: 'NWC24_SUM', caption: this.$t('minutes'), allowEditing: false, dataType: "number", formatFloat: 0 },
              ]
            },
            { 
              caption: this.$t('cooling_water'), 
              alignment: 'center',
              columns: [
                { dataField: 'NWC25_COUNT', caption: this.$t('times'), allowEditing: false, dataType: "number", formatFloat: 0 },
                { dataField: 'NWC25_SUM', caption: this.$t('minutes'), allowEditing: false, dataType: "number", formatFloat: 0 },
              ]
            },
            { 
              caption: this.$t('mold_replacement'), 
              alignment: 'center',
              columns: [
                { dataField: 'NWC26_COUNT', caption: this.$t('times'), allowEditing: false, dataType: "number", formatFloat: 0 },
                { dataField: 'NWC26_SUM', caption: this.$t('minutes'), allowEditing: false, dataType: "number", formatFloat: 0 },
              ]
            },
            { 
              caption: this.$t('others'), 
              alignment: 'center',
              columns: [
                { dataField: 'NWC27_COUNT', caption: this.$t('times'), allowEditing: false, dataType: "number", formatFloat: 0 },
                { dataField: 'NWC27_SUM', caption: this.$t('minutes'), allowEditing: false, dataType: "number", formatFloat: 0 },
              ]
            },
          ],
        },
        {
          caption: this.$t('moment_stop'), alignment: 'center',
          columns: [
            { 
              caption: this.$t('mold'), 
              alignment: 'center',
              columns: [
                { dataField: 'NWC31_COUNT', caption: this.$t('times'), allowEditing: false, dataType: "number", formatFloat: 0 },
                { dataField: 'NWC31_SUM', caption: this.$t('minutes'), allowEditing: false, dataType: "number", formatFloat: 0 },
              ]
            },
            { 
              caption: this.$t('machine'), 
              alignment: 'center',
              columns: [
                { dataField: 'NWC32_COUNT', caption: this.$t('times'), allowEditing: false, dataType: "number", formatFloat: 0 },
                { dataField: 'NWC32_SUM', caption: this.$t('minutes'), allowEditing: false, dataType: "number", formatFloat: 0 },
              ]
            },
            { 
              caption: this.$t('tip_replacement'), 
              alignment: 'center',
              columns: [
                { dataField: 'NWC33_COUNT', caption: this.$t('times'), allowEditing: false, dataType: "number", formatFloat: 0 },
                { dataField: 'NWC33_SUM', caption: this.$t('minutes'), allowEditing: false, dataType: "number", formatFloat: 0 },
              ]
            },
            { 
              caption: this.$t('cooling_water'), 
              alignment: 'center',
              columns: [
                { dataField: 'NWC34_COUNT', caption: this.$t('times'), allowEditing: false, dataType: "number", formatFloat: 0 },
                { dataField: 'NWC34_SUM', caption: this.$t('minutes'), allowEditing: false, dataType: "number", formatFloat: 0 },
              ]
            },
            { 
              caption: this.$t('ladle'), 
              alignment: 'center',
              columns: [
                { dataField: 'NWC35_COUNT', caption: this.$t('times'), allowEditing: false, dataType: "number", formatFloat: 0 },
                { dataField: 'NWC35_SUM', caption: this.$t('minutes'), allowEditing: false, dataType: "number", formatFloat: 0 },
              ]
            },
            { 
              caption: this.$t('robot'), 
              alignment: 'center',
              columns: [
                { dataField: 'NWC36_COUNT', caption: this.$t('times'), allowEditing: false, dataType: "number", formatFloat: 0 },
                { dataField: 'NWC36_SUM', caption: this.$t('minutes'), allowEditing: false, dataType: "number", formatFloat: 0 },
              ]
            },
            { 
              caption: this.$t('pre_heating'), 
              alignment: 'center',
              columns: [
                { dataField: 'NWC37_COUNT', caption: this.$t('times'), allowEditing: false, dataType: "number", formatFloat: 0 },
                { dataField: 'NWC37_SUM', caption: this.$t('minutes'), allowEditing: false, dataType: "number", formatFloat: 0 },
              ]
            },
            { 
              caption: this.$t('furnace'), 
              alignment: 'center',
              columns: [
                { dataField: 'NWC38_COUNT', caption: this.$t('times'), allowEditing: false, dataType: "number", formatFloat: 0 },
                { dataField: 'NWC38_SUM', caption: this.$t('minutes'), allowEditing: false, dataType: "number", formatFloat: 0 },
              ]
            },
            { 
              caption: this.$t('others'), 
              alignment: 'center',
              columns: [
                { dataField: 'NWC39_COUNT', caption: this.$t('times'), allowEditing: false, dataType: "number", formatFloat: 0 },
                { dataField: 'NWC39_SUM', caption: this.$t('minutes'), allowEditing: false, dataType: "number", formatFloat: 0 },
              ]
            },
          ],
        },
        {
          caption: this.$t('others'), alignment: 'center',
          columns: [
            { 
              caption: this.$t('others'), 
              alignment: 'center',
              columns: [
                { dataField: 'NWC41_COUNT', caption: this.$t('times'), allowEditing: false, dataType: "number", formatFloat: 0 },
                { dataField: 'NWC41_SUM', caption: this.$t('minutes'), allowEditing: false, dataType: "number", formatFloat: 0 },
              ]
            },
          ],
        },
      ];
    },
  },
}
</script>

<style>

</style>
