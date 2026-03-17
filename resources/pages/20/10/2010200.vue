<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize">
  <v-card class="px-2 pt-0" width="100%" color="#CCFFFF">
    <v-row align="center" justify="space-between" class="pt-2">
      <v-col md="1" class="pt-0" align="center">
      </v-col>
      <v-col md="2" class="pt-0" align="center">
        <BaseSelect :label="$t('factory')" v-model="modelSearch.P_FACTORY" :lstData="dataList.lstFactory" item-text="TEXT" item-value="PK" />
      </v-col>
      <v-col md="2" class="px-3 pt-0" align="center">
        <BaseInput v-model="txtCustNum" :label="$t('cust_num')" number readonly />
      </v-col>
      <v-col md="2" class="pt-0" align="center">
        <BaseInput v-model="txtPONum" :label="$t('po_num')" number readonly />
      </v-col>
      <v-col md="2" class="pt-0" align="center">
        <BaseInput v-model="txtPOQty" :label="$t('po_qty')" number precision="2" readonly />
      </v-col>
      <v-col md="2" class="pt-0" align="center">
        <BaseInput v-model="txtPOAmount" :label="$t('pro_qty')" number precision="2" readonly />
      </v-col>
      <v-col md="1" class="pt-0" align="center">
      </v-col>
    </v-row>
  </v-card>
  <v-card class="pa-2 pt-0">
    <v-row align="center" justify="space-between" class="pt-3">
      <v-col md="2" class="pt-0">
        <BaseSelect :label="$t('company')" v-model="modelSearch.lstCompany" :lstData="dataList.lstCompany" item-text="TEXT" item-value="PK" />
      </v-col>
      <v-col md="1" class="pt-0">
        <BaseSelect :label="$t('date_type')" v-model="modelSearch.lstDateType" :lstData="dataList.lstDateType" item-text="TEXT" item-value="PK" />
      </v-col>

      <v-col md="1" class="pt-0">
        <BaseDatePicker v-model="modelSearch.dtFrom" default :label="$t('date_from')"></BaseDatePicker>
      </v-col>
      <v-col md="1" class="pt-0">
        <BaseDatePicker v-model="modelSearch.dtTo" default :label="$t('date_to')"></BaseDatePicker>
      </v-col>
      <v-col md="3" class="pt-0">
        <BaseInput v-model="modelSearch.txtPOItem" :label="$t('po_item')" />
      </v-col>

      <v-col md="3" class="pt-0">
        <BaseSelect :label="$t('ord_type')" v-model="modelSearch.lstOrderType" :lstData="dataList.lstOrderType" item-text="NAME" item-value="CODE" />
      </v-col>

      <v-col md="1" class="pt-0">
        <v-row justify="end" class="mr-1">
          <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isSearch" @onclick="onSearch(1)" />
        </v-row>
      </v-col>
    </v-row>
    <v-row align="center" justify="space-between" class="pt-0">
      <v-col md="5" class="pt-0">
        <v-card class="px-2 pt-0" width="100%" color="#CCFFFF">
          <v-row align="center" justify="space-between" class="pt-1">
            <v-col md="12" class="pt-0" align="center">
              <input type="radio" id="rad00" value="0" v-model="radType">
              <label class="px-1" v-bind:style="{ color: radType == '0' ? 'blue' : '' }" for="rad00">{{ $t('one_week') }}</label>
              <input type="radio" id="rad01" value="1" v-model="radType">
              <label class="px-1" v-bind:style="{ color: radType == '1' ? 'blue' : '' }" for="rad01">{{ $t('two_weeks') }}</label>
              <input type="radio" id="rad02" value="2" v-model="radType">
              <label class="px-1" v-bind:style="{ color: radType == '2' ? 'blue' : '' }" for="rad02">{{ $t('one_month') }}</label>
            </v-col>
          </v-row>
        </v-card>
      </v-col>

      <v-col md="3" class="pt-0">
        <BaseInput v-model="modelSearch.txtBillTo" :label="$t('buyer')" />
      </v-col>
      <v-col md="3" class="pt-0">
        <BaseSelect :label="$t('grid_type')" v-model="modelSearch.lstGridType" :lstData="dataList.lstGridType" item-text="TEXT" item-value="PK" />
      </v-col>
      <v-col md="1" class="pt-0">

      </v-col>
    </v-row>
  </v-card>
  <v-card class="pt-0">
    <v-row align="center" justify="space-between" class="pt-0">
      <v-col cols="12" class="pt-0">
        <DataGridView ref="grdDetail11" column-resizing-mode="widget" :auto_load="false" select_mode="MultipleHideBox" :max_height="this.windowHeight * 0.7" sel_procedure="LG_SEL_2010200_NOCACHE" upd_procedure="" @onRowPrepared="onRowPreparedGrid11" @setDataSource="onAfterLoad" 
        :filter_paras="[ modelSearch.lstCompany, modelSearch.txtDivisionPK, modelSearch.lstDateType, modelSearch.dtFrom, modelSearch.dtTo, modelSearch.txtPOItem, modelSearch.lstOrderType, modelSearch.txtBillTo, modelSearch.lstFactory, modelSearch.lstGridType ]" 
        :header="headerDetail" />
      </v-col>

    </v-row>
  </v-card>

</v-container>
</template>

<script>
import moment from "moment";
export default {
  layout: "default",
  middleware: "user",

  components: {

  },
  data: () => ({
    headerDetail:[],
    isSearch: false,
    isBegin: 1,

    dataList: {
      headerGrid01: [],
      headerGrid11: [],

      lstDateType: [],
      lstFactory: [],
      lstCompany: [],
      lstOrderType: [],
      lstGridType: [],
      lstReportType: [],

    },
    isShowMess: "N",
    selectedTab: "1",

    txtCustNum: 0,
    txtPONum: 0,
    txtPOQty: 0,
    txtPOAmount: 0,
    radType: '0',
    modelSearch: {
      lstCompany: '',
      txtDivisionPK: '',
      lstDateType: 'O',
      dtFrom: '',
      dtTo: '',
      txtPOItem: '',
      lstOrderType: '',
      txtBillTo: '',
      chkSalePrice: 'Y',
      lstFactory: '',
      lstGridType: ''
    },

    lstHeader01: [],
    limitHeight01: 0,
    limitHeight02: 0,
    objClick: "",
    cellDblClickgrdDetail11: {}
  }),
  created() {

    this.dataList.lstDateType = [{ PK: 'O', TEXT: this.$t('order_date') }, { PK: 'E', TEXT: this.$t('etd_date') }];
    this.dataList.lstGridType = [{ PK: '10', TEXT: this.$t('grand') }, { PK: '20', TEXT: this.$t('by_partner') }];
    this.onBodyInit();
    this.onChangeDate(-7);
    this.initHeader()
  },

  watch: {
    "modelSearch.lstOrderType"(val) {
      this.onGetCCYUnit();
    },
    "modelSearch.dtMTo"(val) {
      //this.onGetInfo1();
    },
    radType(val) {
      switch (val) {
        case '0':
          this.onChangeDate(-7);
          break;
        case '1':
          this.onChangeDate(-14);
          break;
        case '2':
          this.onChangeDate(-30);
          break;
      }
    }
  },

  mounted() {
    /*TODO: */

  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },

  },
  methods: {
    initHeader(){
      this.headerDetail = [
        { dataField: 'TLG_SA_SALEORDER_D_PK', caption: '_so_d_pk', allowEditing: false, visible: false, allowMerge: true },
        { dataField: 'BILL_TO_NAME', caption: this.$t('buyer'), allowEditing: false, allowMerge: true },
        { dataField: 'PO_NO', caption: this.$t('po_no'), allowEditing: false, allowMerge: true },
        { dataField: 'SEQ_NUM', caption: this.$t('seq'), allowEditing: false },
        { dataField: 'ORDER_DT', caption: this.$t('ord_date'), allowEditing: false, dataType: 'date', allowMerge: true },
        { dataField: 'ITEM_ETD', caption: this.$t('etd_date'), allowEditing: false, dataType: 'date', allowMerge: true },
        { dataField: 'P_ITEM_CODE', caption: this.$t('item_code'), allowEditing: false },
        { dataField: 'P_ITEM_NAME', caption: this.$t('item_name'), allowEditing: false },
        { dataField: 'CUST_ITEM_NM', caption: this.$t('cust_item'), allowEditing: false },
        { dataField: 'ORD_UOM', caption: this.$t('uom'), allowEditing: false },
        { dataField: 'ORD_QTY', caption: this.$t('ord_qty'), allowEditing: false, formatFloat: 0 },
        {
          caption: this.$t('production'),
          alignment: 'center',
          columns: [
            { dataField: 'PROD_QTY', caption: this.$t('prod_qty'), allowEditing: false, formatFloat: 0 },
            { dataField: 'BAL_QTY', caption: this.$t('bal_qty'), allowEditing: false, formatFloat: 0 },
            { dataField: 'PRO_PERCENT', caption: this.$t('prod_rate'), allowEditing: false }
          ]
        },
        {
          caption: this.$t('material'),
          alignment: 'center',
          columns: [
            { dataField: 'ITEM_CODE', caption: this.$t('mat_code'), allowEditing: false },
            { dataField: 'ITEM_NAME', caption: this.$t('material_name'), allowEditing: false },
            { dataField: 'CHILD_UOM', caption: this.$t('uom'), allowEditing: false },
            { dataField: 'ORDER_CONS_QTY', caption: this.$t('need_qty'), allowEditing: false, formatFloat: 3 },
            { dataField: 'MAT_OUT', caption: this.$t('out_qty'), allowEditing: false, formatFloat: 3 },
            { dataField: 'MAT_BAL', caption: this.$t('balance'), allowEditing: false, visible: false, formatFloat: 3 }
          ]
        },
      ]
    },
    limitHeight() {
      this.limitHeight01 = this.windowHeight - 250;
      this.limitHeight02 = this.windowHeight - 250;
    },

    onChangeDate(days) {
      let ToDate = new Date(this.modelSearch.dtTo.substring(0, 4), this.modelSearch.dtTo.substring(4, 6) - 1, this.modelSearch.dtTo.substring(6, 8));
      let FromDate = new Date();
      FromDate.setDate(ToDate.getDate() + days);
      this.modelSearch.dtFrom = moment(FromDate).format("YYYYMMDD");

    },

    onSearch(obj) {
      if (obj == '1') {
        this.isSearch = true;
        this.$refs.grdDetail11.Clear();
        this.$refs.grdDetail11.loadData();
      }
    },

    onAfterLoad1() {
      this.isSearch = false;
      this.txtCustNum = this.$refs.grdDetail11.getDataSource().length;
    },
    onAfterLoad() {
      this.isSearch = false;
      var sumCustNum = 0;
      var sumPONum = 0;
      var sumPOQty = 0;
      var sumPOAmount = 0;

      var sBillTo = "";
      var sPONo = "";

      for (var i = 0; i < this.$refs.grdDetail11.getDataSource().length; i++) {
        if (sBillTo != this.$refs.grdDetail11.getDataSource()[i].BILL_TO_NAME) {
          sumCustNum = sumCustNum + 1;
          sBillTo = this.$refs.grdDetail11.getDataSource()[i].BILL_TO_NAME;
        }
        //------
        if (sPONo != this.$refs.grdDetail11.getDataSource()[i].TLG_CO_SALEORDER_M_PK) {
          sumPONum = sumPONum + 1;
          sPONo = this.$refs.grdDetail11.getDataSource()[i].TLG_CO_SALEORDER_M_PK;
        }
        //------
        sumPOQty = Number(sumPOQty) + Number(this.$refs.grdDetail11.getDataSource()[i].ORD_QTY);
        sumPOAmount = Number(sumPOAmount) + Number(this.$refs.grdDetail11.getDataSource()[i].PROD_QTY);
      }

      this.txtCustNum = sumCustNum;
      this.txtPONum = sumPONum;
      this.txtPOQty = sumPOQty;
      this.txtPOAmount = sumPOAmount;
    },

    onRowPreparedGrid11(e) {
      if (e.rowType === "data") {
        if (e.data.ISTOTAL === 1) {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FFE599";

        }
      }
    },

    async getHeader01(obj) {
      if (obj === 1) {
        const dso = {
          type: "process",
          updpro: "LG_PRO_9020OTM180_01",
          para: [this.modelSearch.dtMTo]
        };
        this.lstHeader01 = await this._dsoCall(dso, "process", false);
        if (this.lstHeader01.length > 0) {
          this.processHeader1(obj);
        }
      }
    },

    /*NOTE: */
    async SYS_SEL_LIST_COMPANY(_param) {
      const dso = {
        type: "list",
        selpro: "GSF20_LG_GET_COMMON_LIST",
        para: _param,
      };
      this.dataList.lstCompany = await this._dsoCall(dso, "select", false);
      //this.dataList.lstCompany.unshift({PK: "", TEXT: ""});
      if (this.dataList.lstCompany.length > 0) {
        this.modelSearch.lstCompany = this.user.TCO_COMPANY_PK; // this.dataList.lstCompany[0]["PK"];        
      }

    },
    async LG_GET_REPORT_LIST_01(_param) {
      const dso = {
        type: "list",
        selpro: "LG_GET_REPORT_LIST_01",
        para: _param,
      };
      this.dataList.lstReportType = await this._dsoCall(dso, "select", false);
      //this.dataList.lstCompany.unshift({PK: "", TEXT: ""});
      if (this.dataList.lstReportType.length > 0) {
        this.modelSearch.lstReportType = this.dataList.lstReportType[0]["NUM1"];
      }

    },

    async SYS_SEL_LIST_COMPANY_ALL() {
      const dso = {
        type: "list",
        selpro: "sys_get_company",
        para: null,
      };
      this.dataList.lstCompany = await this._dsoCall(dso, "select", false);
      this.dataList.lstCompany.unshift({
        PK: '',
        TEXT: this.$t('all')
      });
      if (this.dataList.lstCompany.length > 0) {
        this.modelSearch.lstCompany = this.dataList.lstCompany[0]["PK"];
      }
    },
    async onBodyInit() {
      this.dataList.lstFactory = await this._getFactoryByUsery(this.user.PK, this.user.PR_LEVEL);
      this.dataList.lstFactory.push({
        PK: "",
        TEXT: ""
      });

      let lstCommoncode = await this._getCommonCode2(['LGSA1020'], this.user.TCO_COMPANY_PK);
      this.dataList.lstOrderType = lstCommoncode[0];
      this.dataList.lstOrderType.unshift({
        CODE: "",
        NAME: ""
      });

      this.SYS_SEL_LIST_COMPANY([this.user.PK, '', '', '', '', 5]);
      //this.LG_GET_REPORT_LIST_01(['LGCM0050', 'dsbs00066']);

    },

    async onReport() {
      let p_param = [
        this.modelSearch.lstCompany,
        this.modelSearch.txtDivisionPK,
        this.modelSearch.lstDateType,
        this.modelSearch.dtFrom,
        this.modelSearch.dtTo,
        this.modelSearch.txtPOItem,
        this.modelSearch.lstOrderType,
        this.modelSearch.txtBillTo,
        this.modelSearch.chkSalePrice,
        this.modelSearch.lstFactory,
        this.modelSearch.lstGridType
      ];
      let report_no = "01";
      let report_path = "";
      let report_name = "";
      let report_name_ext = "xlsx";
      let excel = [];

      switch (report_no) {
        case "01":
          report_path = "report/20/10/rpt_2010180_st01.xlsx";
          report_name = "rpt_2010180_st01." + report_name_ext;
          excel = [{
            sheet: 1,
            insertRange: [{
                range: "A1:T4",
                proc: "LG_RPT_COMPANY_INFO_02",
                params: [this.modelSearch.lstCompany],
                imageColumns: ["COM_PIC"]
              },
              {
                range: "A6:T6",
                proc: "LG_RPT_2010180_ST01_0_NOCACHE",
                params: [...p_param]
              }, //master
            ],
            insertRows: [{
              startRow: 9,
              proc: "LG_RPT_2010180_ST01_1_NOCACHE",
              params: [...p_param],
              subStyle: {
                font: {
                  bold: true
                },
                fill: {
                  type: 'pattern',
                  pattern: 'solid',
                  fgColor: {
                    argb: 'FFE599'
                  },
                  bgColor: {
                    argb: 'FFE599'
                  }
                }
              }
            }],
          }, ];
          break;

        default:
          report_path = "";
          break;
      }

      if (!report_path) {
        this.showNotification(
          "danger",
          this.$t("please_select_report"),
          "",
          4000
        );
        return;
      }

      const res = await this.$axios.$get('/dso/makereport', {
        responseType: "blob",
        params: {
          template: report_path,
          excel: JSON.stringify(excel),
          convert: report_name_ext
        }
      });
      if (res) {
        this._ExcelSaveAs(res, report_name);
      } else {
        this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
      }

    },

  }
};
</script>

<style>
.btn {
  min-width: 100px;
  min-height: 30px;
  max-width: 100px;
  max-height: 30px;
}
</style>
