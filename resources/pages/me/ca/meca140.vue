<template>
<v-container fluid v-resize="onResize" class="pa-2">
  <v-row dense>
    <v-col md="2">
      <BaseDatePicker :label="$t('from_dt')" v-model="txtFromDate" start />
    </v-col>
    <v-col md="2">
      <BaseDatePicker :label="$t('to_dt')" v-model="txtToDate" today />
    </v-col>
    <v-col md="2">
      <BaseInput :label="$t('item_name')" v-model="txtItemName" @keyPressEnter="onClick('search')" />
    </v-col>
    <v-col md="2">
      <BaseSelect item-value="PK" item-text="TEXT" :label="$t('work_proc')" :lstData="lstProcess" v-model="itemProcess" disableSearch />
    </v-col>
    <v-col md="2">
      <BaseSelect item-value="PK" item-text="TEXT" :label="$t('line')" :lstData="lstLine" v-model="itemLine" :text_all="$t('all')" />
    </v-col>  
    <v-col md="2">
      <div class="d-flex justify-center">
        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick('search')" />
      </div>
    </v-col>
  </v-row>
  <v-row dense>
    <BaseGridView column-resizing-mode="widget" ref="grdD" :setting="true" :multiselect="true" :height="heightGrdD" :header="headerGrdD" sel_procedure="MES_SEL_MECA140_1_NOCACHE" :filter_paras="[this.txtFromDate, this.txtToDate, this.txtItemName, this.itemProcess, this.itemLine]" />
  </v-row>
</v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",
  props: ["paras"],

  components: {},

  data: () => ({
    itemLine: '',
    lstLine: [],
    itemProcess: '',
    lstProcess: [],
    txtItemName: '',
    headerGrdD: [],
    txtFromDate: '',
    txtToDate: '',

  }),

  async created() {
    this.getDataList()
    this.initHeader()
  },

  watch: {
    async itemProcess(val) {
      let lineData = await this._callProcedure("GSF20_LG_SEL_LINE_BY_WP", [val]);
      this.lstLine = [...lineData];
    },
  },

  mounted() {},

  computed: {
    user() {
      return this.$store.getters["auth/user"]
    },
    heightGrdD() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.4
      } else {
        return this.windowHeight * 0.8
      }
    },
  },

  methods: {
    onlyUnique(value, index, self) {
      return self.indexOf(value) === index;
    },

    async onSearch() {
      const dso = {
        type: "list",
        selpro: "MES_SEL_MECA140_1_NOCACHE",
        para: [this.txtFromDate, this.txtToDate, this.txtItemName, this.itemProcess, this.itemLine]
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result.length > 0) {
        let arrLine = []
        result.forEach(ee1 => {
          arrLine.push(ee1.LINE)
        });
        let uniqueLine = arrLine.filter(this.onlyUnique);
        let arr01 = []
        uniqueLine.forEach(ee1 => {
          let arr02 = []
          result.forEach(ee2 => {
            if (ee1 == ee2.LINE) {
              arr01.push(ee2)
              arr02.push(ee2)
            }
          });
          let obj = {
            LINE: '-',
            LOT_NO: 'TOTAL',
            ITEM_CODE: '-',
            ITEM_NAME: '-',
            EMPLOYEE_NAME: '-',
            PRODUCTION_QTY: 0,
          }
          arr02.forEach(ee1 => {
            obj.LINE = ee1.LINE
            obj.PRODUCTION_QTY += parseInt(ee1.PRODUCTION_QTY)
          });
          arr01.push(obj)
        });
        this.$refs.grdD.setDataSource(arr01)
      } else {
        this.$refs.grdD.setDataSource([])
        this.showNotification("warning", this.$t("no_data_found"), "", 3000)
      }
    },
    onClick(action) {
      switch (action) {
        case "search":
          this.onSearch()
          break;
      }
    },
    async getDataList() {
      let workProcessData = await this._callProcedure("GSF20_LG_SEL_WORK_PROCESS_01");
      this.lstProcess = workProcessData
      this.itemProcess = workProcessData[0].PK
      let lineData = await this._callProcedure("GSF20_LG_SEL_LINE_BY_WP", ['']);
      this.lstLine = [...lineData];
    },
    initHeader() {
      this.headerGrdD = [{
          dataField: "LINE",
          caption: this.$t("line"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "LOT_NO",
          caption: this.$t("lot_no"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "ITEM_CODE",
          caption: this.$t("item_code"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "ITEM_NAME",
          caption: this.$t("item_name"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "EMPLOYEE_NAME",
          caption: this.$t("employee_name"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "PRODUCTION_QTY",
          caption: this.$t("production_qty"),
          width: 120,
          allowEditing: false,
          hidden: false,
          formatFloat: 0,
          dataType: "number",
        },
      ]
      //  {
      //     dataField: "SEQ",
      //     caption: this.$t("seq"),
      //     dataType: "date",
      //     width: 120,
      //     allowEditing: false,
      //     hidden: true,
      //     lookup: {
      //       dataSource: this.lstST,
      //       displayExpr: "NAME",
      //       valueExpr: "CODE",
      //     },
      //     formatFloat: 2,
      //     dataType: "number",
      //   },
    },
  },
};
</script>

<style>
</style>
