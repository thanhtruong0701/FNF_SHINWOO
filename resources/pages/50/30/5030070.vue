<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize">
  <v-card class="pa-2 pt-0">
    <v-row align="center" justify="space-between" class="pt-3">
      <v-col md="2" class="pt-0">
        <BaseSelect :label="$t('company')" v-model="modelSearch.lstCompany" :lstData="dataList.lstCompany" item-text="TEXT" item-value="PK" />
      </v-col>
      <v-col md="1" class="pt-0">
        <BaseDatePicker v-model="modelSearch.dtFrom" start :label="$t('date_from')"></BaseDatePicker>
      </v-col>

      <v-col md="1" class="pt-0">
        <BaseDatePicker v-model="modelSearch.dtTo" default :label="$t('date_to')"></BaseDatePicker>
      </v-col>
      <v-col md="1" class="pt-0">
        <BaseCheckbox :label="$t('user_yn')" true-value="Y" false-value="N" v-model="modelSearch.P_EMP_YN" />
      </v-col>
      <v-col md="4" class="pt-0">
        <BaseInput v-model="modelSearch.txtRefNoSupplier" :label="$t('buyer')" />
      </v-col>

      <v-col md="2" class="pt-0">
        <BaseSelect :label="$t('report_type')" v-model="modelSearch.lstReportType" :lstData="dataList.lstReportType" item-text="TEXT" item-value="PK" />
      </v-col>
      <v-col md="1" class="pt-0">
        <v-row justify="end" class="mr-1">
          <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onSearch(1)" />
        </v-row>
      </v-col>
    </v-row>
    <v-row align="center" justify="space-between" class="pt-0">
      <v-col md="2" class="pt-0">
        <BaseSelect :label="$t('wh_type')" v-model="modelSearch.lstWHType" :lstData="dataList.lstWHType" item-text="NAME" item-value="CODE" />
      </v-col>
      <v-col md="3" class="pt-0">
        <BaseSelect :label="$t('warehouse')" v-model="modelSearch.lstWH" :lstData="dataList.lstWH" item-text="WH_NAME" item-value="PK" />
      </v-col>
      <v-col md="2" class="pt-0">
        <BaseSelect :label="$t('item_group')" v-model="modelSearch.lstGroup" :lstData="dataList.lstGroup" item-text="GRP_NM" item-value="PK" />
      </v-col>
      <v-col md="2" class="pt-0">
        <BaseInput v-model="modelSearch.txtItem" :label="$t('item')" />
      </v-col>
      <v-col md="2" class="pt-0">
        <BaseSelect :label="$t('sub_total')" v-model="modelSearch.lstGridType" :lstData="dataList.lstGridType" item-text="TEXT" item-value="PK" />
      </v-col>
      <v-col md="1" class="pt-0">
        <v-row justify="end" class="mr-1">
          <BaseButton icon_type="excel" :btn_text="$t('excel')" :disabled="isProcessing" @onclick="onReport" />
        </v-row>
      </v-col>
    </v-row>
    <v-row align="center" justify="space-between" class="pt-0">
      <v-col md="2" class="pt-0">

      </v-col>
      <v-col md="3" class="pt-0">

      </v-col>
      <v-col md="2" class="pt-0">
        <BaseSelect :label="$t('in_type')" v-model="modelSearch.lstInType" :lstData="dataList.lstInType" item-text="NAME" item-value="CODE" />
      </v-col>
      <v-col md="2" class="pt-0">
        <BaseSelect :label="$t('currency')" v-model="modelSearch.lstCurrency" :lstData="dataList.lstCurrency" item-text="NAME" item-value="CODE" />
      </v-col>
      <v-col md="3" class="pt-0">

      </v-col>
    </v-row>
  </v-card>
  <v-card class="pt-0">
    <v-row align="center" justify="space-between" class="pt-0">
      <v-col cols="12" class="pt-0">
        <DataGridView ref="grdDetail11" column-resizing-mode="widget" :auto_load="false" select_mode="MultipleHideBox" :max_height="this.windowHeight * 0.7" sel_procedure="LG_SEL_2010170_NOCACHE" upd_procedure="" @onRowPrepared="onRowPreparedGrid11" @setDataSource="onAfterLoad" :filter_paras="[
                          modelSearch.lstCompany,
                          modelSearch.txtDivisionPK,
                          modelSearch.lstWHType,
                          modelSearch.dtFrom,
                          modelSearch.dtTo,
                          modelSearch.txtRefNoSupplier,
                          modelSearch.lstGroup,
                          modelSearch.txtItem,
                          modelSearch.chkSalePrice,
                          modelSearch.lstWH,
                          modelSearch.lstGridType

                        ]" :header="[
                          { dataField: 'BILL_TO_NAME', caption: this.$t('buyer'), allowEditing: false, allowMerge: true },
                          { dataField: 'TLG_CO_SALEORDER_M_PK', caption: '_so_pk', allowEditing: false, visible: false, allowMerge: true },
                          { dataField: 'ORDER_DT', caption: this.$t('ord_date'), allowEditing: false, dataType: 'date', allowMerge: true },
                          { dataField: 'PO_NO', caption: this.$t('po_no'), allowEditing: false, allowMerge: true },
                          { dataField: 'ITEM_ETD', caption: this.$t('etd_date'), allowEditing: false, dataType: 'date', allowMerge: true },
                          { dataField: 'TLG_CO_SALEORDER_D_PK', caption: '_so_d_pk', allowEditing: false, visible: false },
                          { dataField: 'SEQ_NUM', caption: this.$t('seq'), allowEditing: false },
                          { dataField: 'TLG_IT_ITEM_PK', caption: '_tco_item_pk', allowEditing: false, visible: false },
                          { dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false },
                          { dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false },
                          { dataField: 'CUST_ITEM_NM', caption: this.$t('cust_item'), allowEditing: false },
                          { dataField: 'ORD_UOM', caption: this.$t('uom'), allowEditing: false },
                          { dataField: 'UNIT_PRICE', caption: this.$t('unit_price'), allowEditing: false, formatFloat: 5 },
                          { dataField: 'ORD_QTY', caption: this.$t('ord_qty'), allowEditing: false, formatFloat: 2 },
                          { dataField: 'ITEM_AMOUNT', caption: this.$t('item_amount'), allowEditing: false, formatFloat: 2 },
                          { dataField: 'CANCEL_QTY', caption: this.$t('cancel_qty'), allowEditing: false, visible: false, formatFloat: 2 },
                          { dataField: 'CANCEL_AMOUNT', caption: this.$t('cancel_amount'), allowEditing: false, visible: false, formatFloat: 2 },
                          { dataField: 'OUT_QTY', caption: this.$t('deli_qty'), allowEditing: false, formatFloat: 2 },
                          { dataField: 'DELI_AMOUNT', caption: this.$t('deli_amount'), allowEditing: false, formatFloat: 2 },
                          { dataField: 'BAL_QTY', caption: this.$t('bal_qty'), allowEditing: false, formatFloat: 2 },
                          { dataField: 'BAL_AMOUNT', caption: this.$t('bal_amount'), allowEditing: false, formatFloat: 2 },
                          { dataField: 'DELI_RATE', caption: this.$t('deli_rate'), allowEditing: false },

                        ]" />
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
    typeSite: "OTHER",

    isBegin: 1,

    dataList: {
      headerGrid01: [],
      headerGrid11: [],

      lstWHType: [],
      lstWH: [],
      lstCompany: [],
      lstGroup: [],
      lstCurrency: [],
      lstInType: [],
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
      lstWHType: "",
      lstWH: "",
      dtFrom: "",
      dtTo: "",
      txtRefNoSupplier: "",
      lstGroup: "",
      txtItem: "",
      lstCurrency: "",
      lstInType: "",
      chkDate: "",
      lstCompany: "",
      lstGridType: ''
    },

    lstHeader01: [],
    limitHeight01: 0,
    limitHeight02: 0,
    objClick: "",
    cellDblClickgrdDetail11: {}
  }),
  created() {
    this.dataList.lstReportType = [{ PK: '10', TEXT: this.$t('type_1') }, { PK: '30', TEXT: this.$t('type_2') }, { PK: '70', TEXT: this.$t('type_3') }]; 
    this.dataList.lstGridType = [{ PK: '10', TEXT: this.$t('grand_total') }, { PK: '20', TEXT: this.$t('wh_subtotal') }, { PK: '30', TEXT: this.$t('wh_date_subtotal') }];
    // this.onBodyInit();
    this.getNameCompany()
  },

  watch: {
    "modelSearch.lstWHType"(val) {
      this.getWH()
    }
  },

  async mounted() {

  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },

  },
  methods: {
    async getWH() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_5060011_WAREHOUSE",
        para: ["", this.user.PK, "CHECKING_WH", this.modelSearch.lstWHType, this.modelSearch.lstCompany, "", "ALL"]
        // EXEC LG_SEL_5060011_WAREHOUSE ('','230170929018704','CHECKING_WH','','22134','','ALL', 'ENG', 'taesung0211', :p_rtn_cur)
      };
      this.dataList.lstWH = await this._dsoCall(dso, "select", false);
      this.dataList.lstWH.unshift({
        PK: "",
        WH_NAME: "ALL"
      });
    },
    async getNameCompany() {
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
      this.onBodyInit();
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
        this.$refs.grdDetail11.loadData();
      }
    },

    onRowClickDetail(row) {
      this.tab02.txtPartnerPK = row.data.CUST_PK;
      this.$refs.grdDetail22.loadData();
    },

    onAfterLoad1() {
      this.txtCustNum = this.$refs.grdDetail11.getDataSource().length;
    },
    onAfterLoad() {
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
        sumPOAmount = Number(sumPOAmount) + Number(this.$refs.grdDetail11.getDataSource()[i].ITEM_AMOUNT);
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
    // async SYS_SEL_LIST_COMPANY(_param) {
    //   const dso = {
    //     type: "list",
    //     selpro: "GSF20_LG_GET_COMMON_LIST",
    //     para: _param,
    //   };      
    //   this.dataList.lstCompany = await this._dsoCall(dso, "select", false);
    //   //this.dataList.lstCompany.unshift({PK: "", TEXT: ""});
    //   if (this.dataList.lstCompany.length > 0) {
    //     this.modelSearch.lstCompany = this.user.TCO_COMPANY_PK;// this.dataList.lstCompany[0]["PK"];        
    //   }       
    // },

    async GSF20_LG_GET_COMMON_LIST(_param, id) {
      const dso = {
        type: "list",
        selpro: "GSF20_LG_GET_COMMON_LIST",
        para: _param,
      };
      let result = await this._dsoCall(dso, "select", false);
      if (id == 5) {
        this.dataList.lstCompany = result;
        this.modelSearch.lstCompany = result[0].PK
      }
      // else if (id == 20)
      // {
      //   this.dataList.lstGroup = result;
      //   this.dataList.lstGroup.unshift({PK: "", TEXT: ""});
      // }
    },

    // async LG_GET_REPORT_LIST_01(_param) {
    //   const dso = {
    //     type: "list",
    //     selpro: "LG_GET_REPORT_LIST_01",
    //     para: _param,
    //   };
    //   this.dataList.lstReportType = await this._dsoCall(dso, "select", false);
    //   if (this.dataList.lstReportType.length > 0) {
    //     this.modelSearch.lstReportType = this.dataList.lstReportType[0]["NUM1"];        
    //   }  
    // },

    // async SYS_SEL_LIST_COMPANY_ALL() {
    //   const dso = {
    //     type: "list",
    //     selpro: "sys_get_company",
    //     para: null,
    //   };
    //   this.dataList.lstCompany = await this._dsoCall(dso, "select", false);
    //   this.dataList.lstCompany.unshift({PK: '', TEXT: this.$t('all')});
    //   if (this.dataList.lstCompany.length > 0) {
    //     this.modelSearch.lstCompany = this.dataList.lstCompany[0]["PK"];        
    //   }     
    // },
    async onBodyInit() {
      this.getWH()
      const dso2 = {
        type: "list",
        selpro: "LG_SEL_5060011_ITEMGROUP",
        para: [this.user.USER_ID]
      };
      this.dataList.lstGroup = await this._dsoCall(dso2, "select", false);
      this.dataList.lstGroup.unshift({
        PK: "",
        GRP_NM: "ALL"
      });
      let lstCommoncode = await this._getCommonCode2(['LGIN0210', 'LGCM0100', 'LGIN0301'], this.user.TCO_COMPANY_PK);
      if (this.typeSite == "ILSHIN") {
        const dso = {
          type: "list",
          selpro: "LG_SEL_5030070_1_NC",
          para: ['LGIN0210']
        };
        const result = await this._dsoCall(dso, "select", false);
        this.dataList.lstWHType = result
      } else {
        this.dataList.lstWHType = lstCommoncode[0];
      }
      this.dataList.lstCurrency = lstCommoncode[1];
      this.dataList.lstInType = lstCommoncode[2];

      this.dataList.lstWHType.unshift({
        CODE: "",
        NAME: "ALL"
      });
      this.dataList.lstInType.unshift({
        CODE: "",
        NAME: "ALL"
      });

      this.GSF20_LG_GET_COMMON_LIST([this.user.PK, '', '', '', '', 5], 5);
      // this.GSF20_LG_GET_COMMON_LIST([this.user.PK, '', '', '', '', 20], 20);

    },

    async report01() {
      let p_param = [
        this.modelSearch.lstCompany,
        this.modelSearch.txtDivisionPK,
        this.modelSearch.lstWHType,
        this.modelSearch.dtFrom,
        this.modelSearch.dtTo,
        this.modelSearch.txtRefNoSupplier,
        this.modelSearch.lstGroup,
        this.modelSearch.txtItem,
        this.modelSearch.chkSalePrice,
        this.modelSearch.lstWH,
        this.modelSearch.lstGridType
      ];
      let report_no = "01";
      let report_path = "";
      let report_name = "";
      let report_name_ext = "xlsx";
      let excel = [];

      switch (report_no) {
        case "01":
          report_path = "report/20/10/rpt_2010170_st01.xlsx";
          report_name = "rpt_2010170_st01." + report_name_ext;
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
                proc: "LG_RPT_2010170_ST01_0_NOCACHE",
                params: [...p_param]
              }, //master
            ],
            insertRows: [{
              startRow: 9,
              proc: "LG_RPT_2010170_ST01_1_NOCACHE",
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

    async reportIlshin() {
      // this.user.TCO_COMPANY_PK
      switch (this.modelSearch.lstReportType) {
        case '10': {
          let report_path = "report/50/30/rpt_5030070_1_ilshin.xlsx";
          let report_name = "stock_in_checking_1_rpt1_" + moment(new Date()).format("DD-MM-YYYY_HH-mm-ss") + ".xlsx";
          let excel = [{
            sheet: 1,
            insertRange: [{
              range: "B1:R3",
              proc: "LG_RPT_5030070_STD_1_NC",
              params: [this.user.TCO_COMPANY_PK],
            },
            {
              range: "H7:N7",
              proc: "LG_RPT_5030070_2_NC",
              params: [this.modelSearch.lstCompany, this.modelSearch.txtDivisionPK, this.modelSearch.lstWHType, this.modelSearch.dtFrom, this.modelSearch.dtTo, this.modelSearch.txtRefNoSupplier, this.modelSearch.lstGroup, this.modelSearch.txtItem, this.modelSearch.chkSalePrice, this.modelSearch.lstWH, this.modelSearch.lstGridType]
            },
            ],
            insertRows: [{
              startRow: 6,
              proc: "LG_RPT_5030070_1_NC",
              params: [this.modelSearch.lstCompany, this.modelSearch.txtDivisionPK, this.modelSearch.lstWHType, this.modelSearch.dtFrom, this.modelSearch.dtTo, this.modelSearch.txtRefNoSupplier, this.modelSearch.lstGroup, this.modelSearch.txtItem, this.modelSearch.chkSalePrice, this.modelSearch.lstWH, this.modelSearch.lstGridType]
            }],
          },];
          const res = await this.$axios.$get('/dso/makereport', {
            responseType: "blob",
            params: {
              template: report_path,
              excel: JSON.stringify(excel),
              convert: "xlsx"
            }
          });
          if (res) {
            this._ExcelSaveAs(res, report_name);
          } else {
            this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
          }
          break;
        }
        case '30': {
          let report_path = "report/50/30/rpt_5030070_2_ilshin.xlsx";
          let report_name = "stock_in_checking_1_rpt2_" + moment(new Date()).format("DD-MM-YYYY_HH-mm-ss") + ".xlsx";
          let excel = [{
            sheet: 1,
            insertRange: [{
              range: "B1:J3",
              proc: "LG_RPT_5030070_STD_1_NC",
              params: [this.user.TCO_COMPANY_PK],
            },
            {
              range: "A5:J8",
              // range: "C8:J8",
              proc: "LG_RPT_5030070_3_NC",
              params: [this.modelSearch.lstWH, this.modelSearch.dtFrom, this.modelSearch.dtTo, this.modelSearch.txtRefNoSupplier, this.modelSearch.txtItem, this.modelSearch.lstCurrency, ""]
            },
            ],
            insertRows: [{
              startRow: 7,
              proc: "LG_RPT_5030070_4_NC",
              params: [this.modelSearch.lstWH, this.modelSearch.dtFrom, this.modelSearch.dtTo, this.modelSearch.txtRefNoSupplier, this.modelSearch.txtItem, this.modelSearch.lstCurrency, ""]
            }],
          },];
          const res = await this.$axios.$get('/dso/makereport', {
            responseType: "blob",
            params: {
              template: report_path,
              excel: JSON.stringify(excel),
              convert: "xlsx"
            }
          });
          if (res) {
            this._ExcelSaveAs(res, report_name);
          } else {
            this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
          }
          break;
        }
        default:
          break;
      }
      
    },

    async onReport() {
      switch (this.typeSite) {
        case "ILSHIN":
          this.reportIlshin()
          break;
        default:
          this.report01()
          break;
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
