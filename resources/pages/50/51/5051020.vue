<template>
<v-container fluid class="px-0 pt-2" v-resize="onResize">
  <v-row align="center" justify="space-between" no-gutters>
    <v-col md="12" sm="12" lg="12" cols="12" class="d-flex align-center">
      <v-select persistent-hint hide-details dense v-model="modelSearch.P_FILTER_BY" :items="itemOrderBy" item-text="NAME" item-value="CODE" :label="$t('filter_by')" :disabled="isProcessing" class="pr-2" />
      <date-picker :label="$t('from_date')" @returnValue="modelSearch.P_DT_FR = $event" :inputValue="modelSearch.P_DT_FR" defaultType="null"></date-picker>
      <date-picker :label="$t('to_date')" @returnValue="modelSearch.P_DT_TO = $event" :inputValue="modelSearch.P_DT_TO"></date-picker>
      <base-checkbox v-if="modelSearch.P_FILTER_BY == 'invoice_date'" :label="$t('get_pay_date')" v-model="modelSearch.P_GETPAYDATE" /> &nbsp;
      <v-select persistent-hint hide-details dense v-model="modelSearch.P_COMPANY_PK" :items="listCompany" item-text="PARTNER_NAME" item-value="PK" :label="$t('company')" :disabled="isProcessing" class="pr-2" />
      <v-select persistent-hint hide-details dense v-model="modelSearch.P_CCY_CONVERT" :items="itemCCY" item-text="NAME" item-value="CODE" :label="$t('ccy_convert')" :disabled="isProcessing" class="pr-2" @change="changedCCY" />
      <v-text-field persistent-hint hide-details dense clearable :label="$t('ccy_unit')" v-model="modelSearch.P_CCY_UNIT" :disabled="isProcessing" class="pr-2" />
      <v-btn icon tile :color="currentTheme" @click="onSearch" :disabled="isProcessing" :loading="isProcessing">
        <v-icon>mdi-magnify</v-icon>
      </v-btn>
      <v-btn icon tile :color="currentTheme" @click="onExcel1" :disabled="isProcessing" :loading="isProcessing">
        <v-icon>mdi-file-excel</v-icon>
      </v-btn>
    </v-col>
  </v-row>
  <DataGridView ref="gridContainer" :header="this.headerGrid" sel_procedure="LG_SEL_5051020_1" select_mode="Single" :auto_load="false" :max_height="limitHeight" :filter_paras="[
        this.modelSearch.P_DT_FR,
        this.modelSearch.P_DT_TO,
        this.modelSearch.P_COMPANY_PK,
        this.modelSearch.P_CCY_CONVERT,
        this.modelSearch.P_CCY_UNIT,
        this.modelSearch.P_FILTER_BY,
        this.modelSearch.P_GETPAYDATE,
      ]" @onSelectionChanged="onSelectionChangedTest" @onCellPrepared="onCellPreparedgridContainer" @onRowPrepared="onRowPreparedgridContainer" />
  <v-row cols="12">
    <v-col cols="9"> </v-col>
    <v-col cols="2">
      <v-text-field persistent-hint hide-details dense :clearable="false" :label="$t('total', 'common')" v-model="modelResult.TOTAL" :disabled="isProcessing" class="pr-2" :reverse="true" readonly />
    </v-col>
  </v-row>
  <v-row cols="12">
    <v-col cols="9"> </v-col>
    <v-col cols="2">
      <v-text-field persistent-hint hide-details dense readonly :clearable="false" :label="$t('overdue_total')" v-model="modelResult.OVERDUE_TOTAL" :disabled="isProcessing" class="pr-2" :reverse="true" />
    </v-col>
  </v-row>
  <v-row cols="12">
    <v-col cols="9"> </v-col>
    <v-col cols="2">
      <v-text-field persistent-hint hide-details dense :clearable="false" :label="$t('under_due_3m_amt')" v-model="modelResult.UNDER_3M" :disabled="isProcessing" class="pr-2" :reverse="true" readonly />
    </v-col>
  </v-row>
  <v-row cols="12">
    <v-col cols="9"> </v-col>
    <v-col cols="2">
      <v-text-field persistent-hint hide-details dense :clearable="false" :label="$t('over_due_3m_amt')" v-model="modelResult.OVER_3M" :disabled="isProcessing" class="pr-2" :reverse="true" readonly />
    </v-col>
  </v-row>
  <v-row cols="12">
    <v-col cols="9"> </v-col>
    <v-col cols="2">
      <v-text-field persistent-hint hide-details dense :clearable="false" :label="$t('over_due_5m_amt')" v-model="modelResult.OVER_5M" :disabled="isProcessing" class="pr-2" :reverse="true" readonly />
    </v-col>
  </v-row>
</v-container>
</template>

<script>
import {
  DxTreeList,
  DxSelection,
  DxColumn
} from "devextreme-vue/tree-list";
import DatePicker from "@/components/control/DatePicker";
import DeleteDialog from "@/components/dialog/DeleteDialog";
import DataGridView from "@/components/control/DataGridView";
import DateControl from "@/components/control/DateControl";
import DxTextBox from "devextreme-vue/text-box";

// import {
//     exportDataGrid
// } from "devextreme/excel_exporter";
// import saveAs from "file-saver";
// import ExcelJS from "exceljs";

export default {
  layout: "default",
  middleware: "user",
  components: {
    DxTreeList,
    DxSelection,
    DxColumn,
    DeleteDialog,
    "date-picker": DatePicker,
    DynamicDialog: () => import("@/components/dialog/DynamicDialog"),
    DataGridView,
    "date-control": DateControl,
    DxTextBox,
  },

  data: () => ({
    headerGrid: [],
    modelResult: {
      TOTAL: 0,
      OVERDUE_TOTAL: 0,
      UNDER_3M: 0,
      OVER_3M: 0,
      OVER_5M: 0,
    },
    selectedRowKeys: null,
    modelSearch: {
      P_FILTER_BY: "invoice_date",
      P_DT_FR: "",
      P_DT_TO: "",
      P_CCY_CONVERT: "",
      P_CCY_UNIT: "",
      P_COMPANY_PK: "",
      P_GETPAYDATE: 'Y',
    },
    selectedRowsData: [],
    dialog: false,
    currentSelectedRowKeys: [],
    listCompany: [],
  }),

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },

    itemStatus() {
      return [{ CODE: "", NAME: "", }, { CODE: "Over_Due", NAME: this.$t("over due"), }, ];
    },

    itemCCY() {
      return [{ CODE: "USD", NAME: "USD DOLLAR" }, { CODE: "VND", NAME: "VND VIETNAM DONG" }, { CODE: "EUR", NAME: "EURO" }, { CODE: "KRW", NAME: "KOREAN WON" }, { CODE: "JPY", NAME: "JAPANESE YEN" }, ];
    },

    itemOrderBy() {
      return [{ CODE: "invoice_date", NAME: this.$t("invoice_date"), }, { CODE: "payment_date", NAME: this.$t("payment_date"), }, ];
    },

    limitHeight() {
      if (this.windowHeight > 965) {
        return this.windowHeight * 0.84 - 54 * 4;
      } else {
        return this.windowHeight * 0.8 - 54 * 4;
      }
    },
  },

  created() {
    this.modelSearch.P_COMPANY_PK = this.user.TCO_COMPANY_PK;
  },

  mounted() {
    this.onSetHeader();
    this.getCompanyList();
    this.modelSearch.P_CONVERT_CCY = "USD";
    this.getConvertedCCYRate("USD");
  },
  watch: {},

  methods: {
    onSetHeader() {
      let headerobj = [
        { dataField: "PARTNER_NAME", caption: this.$t("partner_name"), allowEditing: false, }, 
        { dataField: "SHORT_NAME", caption: this.$t("short_name"), allowEditing: false, }, 
        { dataField: "OUTSTANDING_CONVCCY", caption: this.$t("outstanding_convccy"), allowEditing: false, formatFloat: 2, summaryType: "sum", }, 
        { dataField: "TR_CCY", caption: this.$t("tr_ccy"), allowEditing: false, }, 
        { dataField: "OUTSTANDING", caption: this.$t("outstanding"), allowEditing: false, formatFloat: 2, summaryType: "sum", },
        {
          caption: "OVERDUE",
          columns: [
            { dataField: "UNDER_3M", caption: this.$t("under_3m"), allowEditing: false, formatFloat: 2, summaryType: "sum", }, 
            { dataField: "RATIO_UNDER_3M", caption: this.$t("ratio_under_3m"), allowEditing: false, formatFloat: 2, summaryType: "sum", }, 
            { dataField: "OVER_3M", caption: this.$t("over_3m"), allowEditing: false, formatFloat: 2, summaryType: "sum", }, 
            { dataField: "RATIO_OVER_3M", caption: this.$t("ratio_over_3m"), allowEditing: false, formatFloat: 2, summaryType: "sum", }, 
            { dataField: "OVER_5M", caption: this.$t("over_5m"), allowEditing: false, formatFloat: 2, summaryType: "sum", }, 
            { dataField: "RATIO_OVER_5M", caption: this.$t("ratio_over_5m"), allowEditing: false, formatFloat: 2, }, 
            { dataField: "TOTAL", caption: this.$t("total"), allowEditing: false, formatFloat: 2, summaryType: "sum", }, 
            { dataField: "TOTAL_RATIO", caption: this.$t("total_ratio"), allowEditing: false, formatFloat: 2, },
          ],
        },
      ];

      this.headerGrid = headerobj;
    },

    changedCCY(value) {
      this.getConvertedCCYRate(value);
    },

    async onSearch() {
      try {
        const load_data = await this.$refs.gridContainer.loadData();
        const load_total = await this.onCallProcess("lg_sel_5051020_2", [
          this.modelSearch.P_DT_FR,
          this.modelSearch.P_DT_TO,
          this.modelSearch.P_COMPANY_PK,
          this.modelSearch.P_CCY_CONVERT,
          this.modelSearch.P_CCY_UNIT,
          this.modelSearch.P_FILTER_BY,
        ]);
        if (load_total.length > 0) {
          this.modelResult.TOTAL = this._formatNumber(
            load_total[0].PAYAMOUNT_CONVCCY,
            2
          );
          this.modelResult.OVERDUE_TOTAL = this._formatNumber(
            load_total[0].TOTAL,
            2
          );
          this.modelResult.UNDER_3M = this._formatNumber(
            load_total[0].UNDER_3M,
            2
          );
          this.modelResult.OVER_3M = this._formatNumber(
            load_total[0].OVER_3M,
            2
          );
          this.modelResult.OVER_5M = this._formatNumber(
            load_total[0].OVER_5M,
            2
          );
        }
      } catch (err) {
        console.log(err);
      }
    },

    async getCompanyList() {
      const dso = {
        type: "grid",
        selpro: "LG_GET_5051010_COMPANY",
        para: null,
      };
      let v_Ret = [];
      v_Ret = await this._dsoCall(dso, "select", false);
      if (v_Ret) {
        this.listCompany = v_Ret;
      }
    },

    async getConvertedCCYRate(vConvertedCCY) {
      let pa = [];
      pa = [this.modelSearch.P_COMPANY_PK, vConvertedCCY];
      const dso = {
        type: "grid",
        selpro: "sf_get_current_buy_ex_rate_v2",
        para: pa, //type array[]
      };
      let v_Ret = [];
      v_Ret = await this._dsoCall(dso, "select", false);
      if (v_Ret) {
        //console.log(v_Ret);
        //console.log(v_Ret[0]["EX_RATE"]);
        this.modelSearch.P_CCY_UNIT = v_Ret[0]["EX_RATE"];

        this.onSearch();
      } else {
        this.modelSearch.P_CCY_UNIT = 0;
      }
    },

    ///***********************************************************

    async getDataList(p_procedure, p_param = []) {
      let dso = {};

      if (p_param.length == 0) {
        dso = {
          type: "list",
          selpro: p_procedure,
        };
      } else {
        dso = {
          type: "list",
          selpro: p_procedure,
          para: p_param,
        };
      }

      let result = await this._dsoCall(dso, "select", false);

      if (result) {
        return result;
      } else {
        return [];
      }
    },

    async onCallProcess(p_procedure, p_param = []) {
      let dso = {};

      if (p_param.length == 0) {
        dso = {
          type: "process",
          updpro: p_procedure,
        };
      } else {
        dso = {
          type: "process",
          updpro: p_procedure,
          para: p_param,
        };
      }

      let result = await this._dsoCall(dso, "process", false);

      if (result) {
        return result;
      } else {
        return [];
      }
    },

    onSelectionChangedTest(e) {
      this.selectedRowsData = e.selectedRowsData;
      this.currentSelectedRowKeys = e.currentSelectedRowKeys;
    },

    onCellPreparedgridContainer(e) {
      if (e.rowType == "data") {
        if (
          e.column.dataField == "PAYMENT_DT" ||
          e.column.dataField == "PAY_AMOUNT" ||
          e.column.dataField == "CLAIM_AMOUNT" ||
          e.column.dataField == "PRICE_DISCREPANCY" ||
          e.column.dataField == "ADVANCED_AMOUNT" ||
          e.column.dataField == "DESCRIPTION"
        ) {
          e.cellElement.style.backgroundColor = "#c6e0b4";
        }
      }
    },
    onRowPreparedgridContainer(e) {},

    async onExcel1() {
      const report = "rpt5051020_v01";
      try {
        this._ExcelSaveAs(
          await this.$axios.$get("/dso/makereport", {
            responseType: "blob",
            params: {
              template: "report/50/51/" + report + ".xlsx",
              excel: JSON.stringify([{
                sheet: 1,
                insertRange: [{
                    range: "D6:M6",
                    proc: "LG_RPT_5051020_2",
                    params: [
                      this.modelSearch.P_DT_FR,
                      this.modelSearch.P_DT_TO,
                      this.modelSearch.P_COMPANY_PK,
                      this.modelSearch.P_CCY_CONVERT,
                      this.modelSearch.P_CCY_UNIT,
                      this.modelSearch.P_FILTER_BY,
                      this.modelSearch.P_GETPAYDATE,
                    ],
                  },
                ],
                insertRows: [{
                  startRow: 5,
                  proc: "LG_RPT_5051020_1",
                  params: [
                    this.modelSearch.P_DT_FR,
                    this.modelSearch.P_DT_TO,
                    this.modelSearch.P_COMPANY_PK,
                    this.modelSearch.P_CCY_CONVERT,
                    this.modelSearch.P_CCY_UNIT,
                    this.modelSearch.P_FILTER_BY,
                    this.modelSearch.P_GETPAYDATE,
                  ],
                }, ],
              }, ]),
              convert: "xlsx",
            },
          }),
          "Outstanding Payment Summary " + parseInt(Math.random()*1000) + ".xlsx"
        );
      } catch (e) {
        console.log('1 ', e);
        this.showNotification( "danger", this.$t("fail_to_export_report"), "", 4000 );
      }
    },

    async onExcel2() {
      let report_path = "report/50/51/rpt5051020_v01_test.xlsx";
      let excel = [];

      let param = [
        this.modelSearch.P_DT_FR,
        this.modelSearch.P_DT_TO,
        this.modelSearch.P_COMPANY_PK,
        this.modelSearch.P_CCY_CONVERT,
        this.modelSearch.P_CCY_UNIT,
        this.modelSearch.P_FILTER_BY,
      ];

      excel = [
        //sheet1
        {
          sheet: 1,
          insertRange: [{
              range: "A1:M3",
              data: {
                P_CONVERT_CCY: this.modelSearch.P_CCY_CONVERT,
                P_CONVERT_EXRATE: this.modelSearch.P_CCY_UNIT,
              },
            }, //header
            {
              range: "C12:C16",
              proc: "lg_sel_5051020_2",
              params: [...param]
            },
          ],
          insertRows: [{
            startRow: 8,
            proc: "lg_sel_5051020_1",
            params: [...param],
            total: [{
                column: "PARTNER_NAME",
                isDisplay: false,
                type: "SUM",
                text: "Total $[0]: $[1] record(s) ",
                isMerge: true,
                fill: { type: "pattern", pattern: "solid", fgColor: { argb: "a3daff" }, bgColor: { argb: "a3daff" }, },
              },
              { column: null, isDisplay: true, type: "SUM", text: "Total", isMerge: true, isGrandTotal: true, font: { size: 13, bold: true }, },
            ],
          }, ],
        },
      ];

      const res = await this.$axios.$get("/dso/makereport", {
        responseType: "blob",
        params: {
          template: report_path,
          excel: JSON.stringify(excel)
        },
      });

      let file_nm = "rpt5051020_v01" + "_" + this.user.USER_ID + ".xlsx";
      if (res && res.size > 0) {
        this._ExcelSaveAs(res, file_nm);
      } else {
        this.showNotification( "danger", this.$t("fail_to_export_report"), "", 4000 );
      }
    },
  },
};
</script>
