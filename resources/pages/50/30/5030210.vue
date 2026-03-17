<template>
<v-container fluid class="pa-2" v-resize="onResize">
  <v-row dense>
    <v-col md="2">
      <BaseSelect item-value="CODE" item-text="NAME" :label="$t('company')" :lstData="lstCompany" v-model="itemCompany" disableSearch />
    </v-col>
    <v-col md="1">
      <BaseDatePicker :label="$t('from_date')" v-model="txtFromDate" start />
    </v-col>
    <v-col md="1">
      <BaseDatePicker :label="$t('to_date')" v-model="txtToDate" today />
    </v-col>
    <v-col md="2">
      <BaseInput :label="$t('no_or_supplier')" v-model="txtNoSupplier" @keyPressEnter="onClick('search')" />
    </v-col>
    <v-col offset-md="2" md="1">
      <BaseSelect item-value="CODE" item-text="NAME" :label="$t('report')" :lstData="lstReport" v-model="itemReport" disableSearch />
    </v-col>
    <v-col md="1">
      <div class="d-flex justify-center">
        <BaseButton icon_type="excel" :btn_text="$t('excel')" :disabled="isProcessing" @onclick="onClick('report')" />
      </div>
    </v-col>
  </v-row>
  <v-row dense>
    <v-col md="2">
      <BaseSelect item-value="CODE" item-text="NAME" :label="$t('w_h_grp')" :lstData="lstGroupWH" v-model="itemGroupWH" :text_all="$t('all')" disableSearch />
    </v-col>
    <v-col md="2">
      <BaseSelect item-value="PK" item-text="TEXT" :label="$t('w_h')" :lstData="lstWarehouse" v-model="itemWarehouse" :text_all="$t('all')" disableSearch />
    </v-col>
    <v-col md="2">
      <BaseSelect item-value="CODE" item-text="NAME" :label="$t('item_group')" :lstData="lstGrpItem" v-model="itemGrpItem" :text_all="$t('all')" />
    </v-col>
    <v-col md="2">
      <BaseInput :label="$t('item_name')" v-model="txtItemName" @keyPressEnter="onClick('search')" />
    </v-col>
    <v-col md="1">
      <BaseSelect item-value="CODE" item-text="NAME" :label="$t('sub_total')" :lstData="lstSubTotal" v-model="itemSubTotal" disableSearch />
    </v-col>
    <v-col md="1">
      <div class="d-flex justify-center">
        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick('search')" />
      </div>
    </v-col>
  </v-row>
  <v-row dense>
    <v-col md="2">
      <BaseSelect item-value="CODE" item-text="NAME" :label="$t('in_type')" :lstData="lstInType" v-model="itemInType" :text_all="$t('all')" disableSearch />
    </v-col>
    <v-col md="2">
      <BaseSelect item-value="CODE" item-text="NAME" :label="$t('ccy')" :lstData="lstCcy" v-model="itemCcy" disableSearch />
    </v-col>
  </v-row>
  <v-row dense>
    <DataGridView column-resizing-mode="widget" ref="grdD" :header="headerGrdD" :filterRow="true" select_mode="Single" :auto_load="false" :max_height="heightGrdD" sel_procedure="LG_SEL_5030210_1_NC" :filter_paras="filterPara" />
  </v-row>
</v-container>
</template>

<script>
import moment from "moment";

export default {
  layout: "default",
  middleware: "user",
  props: {},

  components: {},

  data: () => ({
    typeSite:"",
    tile01:"usd_amount",
    lstCompany: [],
    itemCompany: "",
    txtFromDate: "",
    txtToDate: "",
    txtNoSupplier: "",
    lstReport: [{ CODE: "10", NAME: "Type 1" }, { CODE: "20", NAME: "Type 2" } ],
    itemReport: "",
    lstGroupWH: [],
    itemGroupWH: "",
    lstWarehouse: [],
    itemWarehouse: "",
    lstGrpItem: [],
    itemGrpItem: "",
    txtItemName: "",
    lstSubTotal: [{ CODE: "10", NAME: "Grand Total", }, { CODE: "20", NAME: "W/H Subtotal", }, { CODE: "30", NAME: "W/H-Date Subtotal", }, ],
    itemSubTotal: "",
    lstInType: [],
    itemInType: "",
    lstCcy: [],
    itemCcy: "",
    currentDate: moment(new Date()).format("YYYYMMDD"),
    headerGrdD: [],
    dialogIsShow: false,
    itemCell: {},
  }),

  async created() {
    await this.getDataList();
    this.initHeader();
  },

  watch: {
    itemCcy(val){
      this.tile01 = `${val.toLowerCase()}_amount`
      this.initHeader()
    },
  },

  async mounted() {
    const dso = {
      type: "list",
      selpro: "LG_RPT_BASIC_INFO_3",
      para: [this.user.USER_ID, this.user.TCO_COMPANY_PK],
    };
    const result = await this._dsoCall(dso, "select", false);
    if (result.length > 0) {
			if (result[0].PARTNER_NAME.indexOf('LOTTE GLOBAL LOGISTICS') == 13) {
				this.typeSite = "LGL"
			};
      if (result[0].PARTNER_NAME.indexOf('KPX') == 0) {
        this.typeSite = "KPX"
      };
      if (result[0].PARTNER_NAME.indexOf('OT MOTOR') == 0) {
        this.typeSite = "OT MOTOR"
      };
      if (result[0].PARTNER_NAME.indexOf('ILSHIN') > -1) {
        this.typeSite = "ILSHIN"
      };
      if (result[0].PARTNER_NAME.indexOf('WEBCASH GENUWIN') > -1) {
        this.typeSite = "WEBCASH"
      };
      if (result[0].PARTNER_NAME.indexOf('SAMBU') == 13) {
        this.typeSite = "SAMBU"
      };
    }
  },

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGrdD() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.38;
      } else {
        return this.windowHeight * 0.78;
      }
    },
    filterPara() {
      return [
        this.itemGroupWH, this.itemWarehouse, this.txtFromDate, this.txtToDate, this.txtNoSupplier, this.itemGrpItem, this.txtItemName, this.itemCcy, this.itemInType, this.itemCompany, this.user.PK,
      ]
    },
  },

  methods: {
    async onReport01() {
      let report = "", templateRPT = "", range1 = "", range2 = "", proc2 = "", params2 = [], startRow3 = 0, proc3 = "", params3 = []
      switch (this.itemReport) {
        case "10":
          templateRPT = "report/50/30/rpt_5030210_t1_"
          range1 = "A1:S3"
          range2 = "H7:P7"
          proc2 = "LG_RPT_5030210_T1_1_NOCACHE"
          params2 = [this.itemGroupWH, this.itemWarehouse, this.txtFromDate, this.txtToDate, this.txtNoSupplier, this.txtItemName, this.itemCcy]
          startRow3 = 6
          proc3 = "LG_RPT_5030210_T1_2_NOCACHE"
          params3 = [this.itemGroupWH, this.itemWarehouse, this.txtFromDate, this.txtToDate, this.txtNoSupplier, this.txtItemName, this.itemCcy]
          report = "stock_in_chk_type_1_" + moment(new Date()).format("DD-MM-YYYY_HH-mm-ss");
          break;
        case "20":
          templateRPT = "report/50/30/rpt_5030210_t2_"
          range1 = "A1:H3"
          range2 = "A5:J8"
          proc2 = "LG_RPT_5030210_T2_1_NOCACHE"
          params2 = [this.itemWarehouse, this.txtFromDate, this.txtToDate, this.txtNoSupplier, this.txtItemName, this.itemCcy]
          startRow3 = 7
          proc3 = "LG_RPT_5030210_T2_2_NOCACHE"
          params3 = [this.itemWarehouse, this.txtFromDate, this.txtToDate, this.txtNoSupplier, this.txtItemName, this.itemCcy]
          report = "stock_in_chk_type_2_" + moment(new Date()).format("DD-MM-YYYY_HH-mm-ss");
          break;
        default:
          break;
      }
      switch (this.typeSite) {
        case "SAMBU":
          templateRPT = templateRPT + "sambu.xlsx"
          break;
        case "OT MOTOR":
          templateRPT = templateRPT + "otm.xlsx"
          break;
        case "KPX":
          templateRPT = templateRPT + "kpx.xlsx"
          switch (this.itemReport) {
            case "10":
              range2 = "H7:Q7"
              break;
            case "20":
              range2 = "A5:K8"
              break;
            default:
              break;
          }
          break;
        default:
          break;
      }

      // export report excel
      try {
        this._ExcelSaveAs(
          await this.$axios.$get("/dso/makereport", {
            responseType: "blob",
            params: {
              template: templateRPT,
              excel: JSON.stringify([{
                sheet: 1,
                insertRange: [
                  { range: range1, proc: "LG_RPT_BASIC_INFO_3", params: [this.user.USER_ID, this.user.TCO_COMPANY_PK], imageColumns: ["PIC"] },
                  { range: range2, proc: proc2, params: params2, },
                ],
                insertRows: [{ startRow: startRow3, proc: proc3, params: params3, },],
              },]),
              convert: "xlsx",
            },
          }),
          report + ".xlsx"
        );
      } catch (e) {
        console.log('e ', e);
        this.showNotification( "danger", this.$t("fail_to_export_report"), "", 4000 );
      }
    },
    onClick(action) {
      switch (action) {
        case "search":
          this.$refs.grdD.loadData();
          break;
        case "report":
          this.onReport01()
          break;
      }
    },
    async getDataList() {
      const dso1 = {
        type: "list",
        selpro: "LG_SYS_GET_COMPANY_1",
        para: [this.user.PK]
      };
      const result1 = await this._dsoCall(dso1, "select", false);
      this.lstCompany = result1
      //
      const dso2 = {
        type: "list",
        selpro: "LG_GET_COMMONCODE",
        para: ["LGIN0210"]
      };
      const result2 = await this._dsoCall(dso2, "select", false);
      this.lstGroupWH = result2
      //
      const dso3 = {
        type: "list",
        selpro: "LG_SEL_COMPANY_WH_V3",
        para: ["", this.user.PK, "CHECKING_WH", "", this.user.TCO_COMPANY_PK, ]
      };
      const result3 = await this._dsoCall(dso3, "select", false);
      this.lstWarehouse = result3
      //
      const dso4 = {
        type: "list",
        selpro: "LG_SEL_GRP_ITEM",
        para: [""]
      };
      const result4 = await this._dsoCall(dso4, "select", false);
      this.lstGrpItem = result4
      //
      const dso5 = {
        type: "list",
        selpro: "LG_GET_COMMONCODE",
        para: ["LGIN0301"]
      };
      const result5 = await this._dsoCall(dso5, "select", false);
      this.lstInType = result5
      //
      const dso6 = {
        type: "list",
        selpro: "LG_GET_COMMONCODE",
        para: ["LGCM0100"]
      };
      const result6 = await this._dsoCall(dso6, "select", false);
      this.lstCcy = result6
    },
    initHeader() {
      this.headerGrdD = [
        { dataField: "WH_ID", caption: this.$t("w_h"), width: 120, allowEditing: false, visible: true, allowMerge: true, }, 
        { dataField: "IN_DATE", caption: this.$t("in_date"), width: 120, dataType: "date", allowEditing: false, visible: true, allowMerge: true, }, 
        { dataField: "SLIP_NO", caption: this.$t("slip_no"), width: 120, allowEditing: false, visible: true, allowMerge: true, }, 
        { dataField: "IN_TYPE", caption: this.$t("in_type"), width: 120, allowEditing: false, visible: true, }, 
        { dataField: "REF_NO", caption: this.$t("ref_no"), width: 120, allowEditing: false, visible: true, }, 
        { dataField: "SEQ", caption: this.$t("seq"), width: 120, allowEditing: false, visible: true, }, 
        { dataField: "GRP_NM", caption: this.$t("group_name"), width: 120, allowEditing: false, visible: true, }, 
        { dataField: "ITEM_CODE", caption: this.$t("item_code"), width: 120, allowEditing: false, visible: true, }, 
        { dataField: "ITEM_NAME", caption: this.$t("item_name"), width: 120, allowEditing: false, visible: true, }, 
        { dataField: "IN_UOM", caption: this.$t("uom"), width: 120, allowEditing: false, visible: true, }, 
        { dataField: "LOT_NO", caption: this.$t("lot_no"), width: 120, allowEditing: false, visible: true, }, 
        { dataField: "IN_QTY", caption: this.$t("in_qty"), width: 120, allowEditing: false, visible: true, formatFloat: 3, dataType: "number", summaryType: 'sum', }, 
        { dataField: "UNIT_PRICE", caption: this.$t("u_p"), width: 120, allowEditing: false, visible: true, formatFloat: 3, dataType: "number", }, 
        { dataField: "ITEM_AMOUNT", caption: this.$t("amount"), width: 120, allowEditing: false, visible: true, formatFloat: 3, dataType: "number", summaryType: 'sum', }, 
        { dataField: "VAT_RATE", caption: this.$t("vat"), width: 120, allowEditing: false, visible: true, formatFloat: 3, dataType: "number", }, 
        { dataField: "VAT_AMOUNT", caption: this.$t("vat_amt"), width: 120, allowEditing: false, visible: true, formatFloat: 3, dataType: "number", summaryType: 'sum', }, 
        { dataField: "TOTAL_AMOUNT", caption: this.$t("total_amt"), width: 120, allowEditing: false, visible: true, formatFloat: 3, dataType: "number", summaryType: 'sum', }, 
        { dataField: "CCY", caption: this.$t("ccy"), width: 120, allowEditing: false, visible: true, }, 
        { dataField: "EX_RATE", caption: this.$t("ex_rate"), width: 120, allowEditing: false, visible: true, formatFloat: 3, dataType: "number" }, 
        { dataField: "DIS_AMOUNT", caption: this.$t(this.tile01), width: 120, allowEditing: false, visible: true, formatFloat: 3, dataType: "number", summaryType: 'sum', }, 
        { dataField: "PARTNER_NAME", caption: this.$t("supplier"), width: 120, allowEditing: false, visible: true, }, 
        { dataField: "PL", caption: this.$t("p_l"), width: 120, allowEditing: false, visible: true, }, 
        { dataField: "CHARGER", caption: this.$t("charger"), width: 120, allowEditing: false, visible: true, }, 
        { dataField: "DESCRIPTION", caption: this.$t("remark"), width: 120, allowEditing: false, visible: true, },
      ];
    },
  },
};
</script>

<style>
    </style>
