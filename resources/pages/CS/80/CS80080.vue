<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize">
  <v-row no-gutters>
    <v-col md="12" class="pa-1">
      <v-row no-gutters>
        <v-col md="12">
          <v-card class="pa-2 pt-0" v-show="selectedTab === '1'">
            <v-row align="center" justify="space-between" no-gutters>
              <v-col md="12">
                <v-card class="pa-2 py-0 rounded" outlined tile>
                  <v-row class="pt-1" align="center" justify="space-between">
                    <v-col md="4" class="pt-2">
                      <v-select v-model="modelSearch.P_TCO_COMPANY_PK" :label="$t('company')" :items="dataList.lstCompany1" item-value="PK" item-text="TEXT" @change="onChangeField('lstCompany1')" dense hide-details />
                    </v-col>
                    <v-col md="4" class="pt-2">
                      <v-select v-model="modelSearch.P_TAC_ABPL_PK" :label="$t('biz_center')" :items="dataList.lstBizCenter1" item-value="PK" item-text="TEXT" @change="onChangeField('lstBizCenter1')" dense hide-details />
                    </v-col>
                    <v-col md="2" class="pt-2">

                    </v-col>

                    <v-col md="2" class="pt-0" align="right" justify="space-between">
                      <v-row justify="end" class="mr-1">
                        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch')" />
                        <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="isProcessing" @onclick="onReport" />
                      </v-row>
                    </v-col>
                  </v-row>

                </v-card>

              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" class="pa-2">
              <v-col cols="12" class="pt-0">
                <DataGridView column-resizing-mode="widget" ref="grdDetail01" sel_procedure="CW_SEL_CS80080_1_NOCACHE" upd_procedure="" @setDataSource="onAfterLoad" select_mode="MultipleHideBox" :auto_load="false" :max_height="limitHeight" @onRowPrepared="onRowPrepared" :filter_paras="[
                          this.modelSearch.P_TCO_COMPANY_PK,
                          this.modelSearch.P_TAC_ABPL_PK                         

                      ]" :update_paras="[ 
                      'PK'                       
                      ]" :header="[                                    
                    {dataField: 'STRG_ID',caption: this.$t('zone'), allowEditing: false },      
                    {dataField: 'STRG_NAME',caption: this.$t('zone_name'), allowEditing: false, },                                                                         
                    {dataField: 'TOTAL_QTY',caption: this.$t('capa_plt'), allowEditing: false, formatFloat:'0' },
                    {dataField: 'USE_RATE',caption: this.$t('used_rate'), allowEditing: false, formatFloat:'1' },
                    {dataField: 'USE_QTY',caption: this.$t('used_plt'), allowEditing: false, formatFloat:'0' }, 
                    {dataField: 'FREE_RATE',caption: this.$t('free_rate'), allowEditing: false, formatFloat:'1' },                                                          
                    {dataField: 'FREE_QTY',caption: this.$t('free_plt'), allowEditing: false, formatFloat:'0' },                   
                    {dataField: 'STOCK_QTY',caption: this.$t('stock_p_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2  },
                    {dataField: 'STOCK_TOTAL_WEIGHT',caption: this.$t('stock_total_weight'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3  },
                    {dataField: 'STOCK_PALLET_QTY',caption: this.$t('stock_plts_qty'), allowEditing: false, formatFloat: '0' },
                    {dataField: 'BOOK_STOCK_QTY',caption: this.$t('book_p_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2  },
                    {dataField: 'BOOK_STOCK_TOTAL_WEIGHT',caption: this.$t('book_total_weight'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3  },
                    {dataField: 'BOOK_PALLET_QTY',caption: this.$t('book_plts_qty'), allowEditing: false, formatFloat: '0' },
                  ]" />
              </v-col>
            </v-row>
          </v-card>
        </v-col>
      </v-row>
    </v-col>
  </v-row>

  <partner-dialog ref="delitoDialog" @callBackData="callBackData" />
</v-container>
</template>

<script>
import DateControlPicker from '@/components/control/DateControl';
import DatePicker from "@/components/control/DatePicker";
import PartnerDialog from '@/components/dialog/CWPartnerDialog';

export default {
  layout: "default",
  middleware: "user",

  components: {
    "date-picker": DatePicker,
    'date-control': DateControlPicker,
    PartnerDialog
  },
  data: () => ({
    dataList: {
      lstCompany1: [],
      lstBizCenter1: [],
      lstStorage1: [],
      selectList: [],
      selectedDatas: []
    },
    selectedTab: "1",
    CustomerType: "",
    returnRows: 0,
    modelSearch: {
      P_TCO_COMPANY_PK: "",
      P_TAC_ABPL_PK: "",
      P_TLG_IN_STORAGE_PK: "",
      P_LOCATION: "",
      P_CONSIGNOR: "",
      P_CONSIGNOR_PK: "",
      P_RO_NO: "",
      P_RESULT_NO: "",
      P_ITEM_SEARCH: "",
      P_PALLET_NO: "",
      P_STOCK_DATE_FROM: "",
      P_STOCK_DATE_TO: ""
    },

    objClick: "",

    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */
    this.SYS_SEL_LIST_COMPANY([this.user.PK]);
  },

  watch: {},
  mounted() {
    console.log("cwCommonParam!")
    console.log(this.cwCommonParam)
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this.windowHeight - 280;
    },    
    cwCommonParam() {
      return {...this.$store.getters["auth/cwCommonParam"]}
    }
  },
  methods: {
    onRowPrepared(e) {
      if (e.rowType === "data") {
        if (e.data.ISTOTAL === 1) {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FFECD9";
        }
      }
    },
    onAfterLoad() {
      this.returnRows = this.$refs.grdDetail01.getDataSource().length;
    },

    onClickLabel(obj) {
      if (this.isPopYN) {
        return
      }
      switch (obj) {
        case 'CUSTOMER01':
          this.CustomerType = obj;
          this.$refs.delitoDialog.dialogIsShow = true;
          break;
      }
    },

    onClickButton(obj) {
      switch (obj) {
        case "btnSearch":

          this.$refs.grdDetail01.loadData();
          break;
        case "btnAgreeCF":
          if (this.objClick == "btnSave") {
            this.$refs.grdDetail01.saveData();
          } else if (this.objClick == "btnDelete") {
            this.$refs.grdDetail01.deleteRows2();
          }

          break;
      }
    },

    onChangeField(obj) {
      switch (obj) {
        case "lstCompany1":
          this.LG_SEL_WMS_BIZ([
            this.modelSearch.P_TCO_COMPANY_PK
          ]);
          break;
        case "lstBizCenter1":
          this.LG_GET_STORAGE_COMM2([
            this.modelSearch.P_TCO_COMPANY_PK, this.modelSearch.P_TAC_ABPL_PK
          ]);
          break;
      }
    },

    /*NOTE: */

    /*NOTE: */
    async SYS_SEL_LIST_COMPANY(_param) {
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: _param,
      };
      this.dataList.lstCompany1 = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstCompany1.length > 0) {
        this.modelSearch.P_TCO_COMPANY_PK = this.dataList.lstCompany1[0]["PK"];
      }
      this.onChangeField("lstCompany1");
    },
    /*NOTE: */
    async LG_SEL_WMS_BIZ(_param) {
      const dso = {
        type: "list",
        selpro: "LG_SEL_WMS_BIZ",
        para: _param,
      };
      this.dataList.lstBizCenter1 = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstBizCenter1.length > 0) {
        this.modelSearch.P_TAC_ABPL_PK = this.dataList.lstBizCenter1[0]["PK"];
      }
      this.onChangeField("lstBizCenter1");
    },
    /*NOTE: */
    async LG_GET_STORAGE_COMM2(_param) {
      const dso = {
        type: "list",
        selpro: "LG_GET_STORAGE_COMM2",
        para: _param,
      };
      this.dataList.lstStorage1 = await this._dsoCall(dso, "select", false);
      this.dataList.lstStorage1.unshift({
        PK: "",
        TEXT: "All"
      });
      if (this.dataList.lstStorage1.length > 0) {
        this.modelSearch.P_TLG_IN_STORAGE_PK = this.dataList.lstStorage1[0]["PK"];
      }
      //this.$refs.grdDetail01.reRender(); 
    },
    async getListCodes() {
      // let lstCommoncode = await this._getCommonCode2( ['CODC0010','LGCM0210','CS0002','CS0001','CS0004','CS0005' ],  this.user.TCO_COMPANY_PK  );
      // this.dataList.lstPartnerType01 = lstCommoncode[0];     
      // this.dataList.lstPartnerType01.unshift({ CODE: "", NAME: "All" });          
    },
    /*NOTE: */
    onPopup(obj) {
      this.objClick = obj;
      switch (obj) {
        case 'CUSTOMER01':
          this.$refs.delitoDialog.dialogIsShow = true;
          break;
      }
    },
    callBackData(item) {
      if (item) {
        if (this.objClick == 'CUSTOMER01') {
          this.modelSearch.P_CONSIGNOR_PK = item.PK;
          this.modelSearch.P_CONSIGNOR = item.PARTNER_ID + " - " + item.PARTNER_NAME;
        }
      }
    },

    onClearData(obj) {
      switch (obj) {
        case 'CUSTOMER01':
          this.modelSearch.P_CONSIGNOR = "";
          this.modelSearch.P_CONSIGNOR_PK = "";
          break;
      }

    },

    async onReport() {
      //  if (!this._hasValue(this.modelSearch.P_CONSIGNOR_PK))
      //  {
      //    this.showNotification(
      //         "danger",
      //         this.$t("please_select_one_consignor"),
      //         "",
      //         4000
      //       );
      //    return;
      //  }
      let p_param = [
        this.modelSearch.P_TCO_COMPANY_PK,
        this.modelSearch.P_TAC_ABPL_PK
      ];
      let report_no = "01";
      let report_path = "";
      let report_name = "";
      let report_name_ext = "pdf";
      let excel = [];

      switch (report_no) {
        case "01": {
          report_path = "report/CS/80/rpt_CS80080_01.xlsx";
          report_name = "rpt_CS80080_01." + report_name_ext;

          excel = [
            //sheet1
            {
              sheet: 1,
              insertRange: [{
                  range: "A1:O3",
                  proc: "CW_RPT_BUSPLACE_INFO",
                  params: [this.modelSearch.P_TAC_ABPL_PK]
                } //header
                //{ range: "A6:O7", proc: "CW_RPT_CS80080_01_1_NOCACHE", params: [...p_param]  },//master
              ],
              insertRows: [{
                startRow: 8,
                proc: "CW_RPT_CS80080_01_2_NOCACHE",
                params: [...p_param],
                stringColumns: ["STRG_ID", "STRG_NAME"],
                subStyle: {
                  font: {
                    bold: true
                  }
                }
              }],
            },
          ];

          break;
        }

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

      console.log('stringify!')
      console.log(JSON.stringify(excel))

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

        this.showNotification(
          "danger",
          this.$t("fail_to_export_report"),
          "",
          4000
        );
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
