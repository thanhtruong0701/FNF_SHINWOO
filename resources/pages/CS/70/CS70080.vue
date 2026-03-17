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
                    <v-col md="2" class="pt-2">
                      <v-select v-model="modelSearch.P_TAC_ABPL_PK" :label="$t('biz_center')" :items="dataList.lstBizCenter1" item-value="PK" item-text="TEXT" @change="onChangeField('lstBizCenter1')" dense hide-details />
                    </v-col>

                    <v-col md="2" class="pt-2">
                      <v-text-field v-model="modelSearch.P_LOCATION" :label="$t('location')" clearable dense hide-details @keypress.enter="onClickButton('btnSearch')" />
                    </v-col>

                    <v-col md="2" class="pt-0">
                      <v-text-field v-model="modelSearch.P_PALLET_NO" :label="$t('pallet_no')" clearable dense hide-details @keypress.enter="onClickButton('btnSearch')" />
                    </v-col>
                    <v-col md="2" class="pt-0">
                      <v-text-field v-model="modelSearch.P_LOT_NO" :label="$t('lot_no')" clearable dense @keypress.enter="onClickButton('btnSearch')" hide-details />
                    </v-col>
                  </v-row>
                  <v-row class="pt-1" align="center" justify="space-between">
                    <v-col md="2" class="pt-0">
                      <v-text-field v-model="modelSearch.P_CONSIGNOR" :label="$t('consignor')" dense hide-details @keypress.enter="onClickButton('btnSearch')">
                      </v-text-field>
                    </v-col>
                    <v-col md="2" class="pt-0">
                      <v-text-field v-model="modelSearch.P_RO_NO" :label="$t('ro_no')" clearable dense hide-details @keypress.enter="onClickButton('btnSearch')" />
                    </v-col>
                    <v-col md="2" class="pt-0">
                      <v-text-field v-model="modelSearch.P_ITEM_SEARCH" :label="$t('item')" clearable dense hide-details @keypress.enter="onClickButton('btnSearch')" />
                    </v-col>
                    <v-col md="1" class="pt-0">
                      <BaseDatePicker :label="$t('expired_date_from')" v-model="modelSearch.P_STOCK_DATE_FROM" />
                    </v-col>
                    <v-col md="1" class="pt-0">
                      <BaseDatePicker :label="$t('expired_date_to')" v-model="modelSearch.P_STOCK_DATE_TO" />
                    </v-col>
                    <v-col md="1" class="pt-0">
                      <BaseSelect :label="$t('grade')" v-model="modelSearch.P_GRADE" :lstData="dataList.lstGrade" item-text="NAME" item-value="CODE" :text_all="$t('all')" />
                    </v-col>
                    <v-col md="1" class="pt-0">
                      <BaseSelect :label="$t('pallet_type')" v-model="modelSearch.P_PALLET_TYPE" :lstData="dataList.lstPalletType" item-text="NAME" item-value="CODE" :text_all="$t('all')" />
                    </v-col>
                    <v-col md="1" class="pt-0">
                      <BaseSelect :label="$t('holding_yn')" v-model="modelSearch.P_HOLDING_YN" :lstData="dataList.lstHoldType" item-text="NAME" item-value="CODE" :text_all="$t('all')" />
                    </v-col>
                    <v-col md="1" class="pt-0">
                    </v-col>
                  </v-row>
                </v-card>
                <v-card class="pa-2 py-0 rounded" outlined tile>
                  <v-row class="pt-1" align="center" justify="space-between">
                    <v-col md="1" class="pt-0">
                      <BaseSelect :label="$t('holding_yn')" v-model="SET_HOLDING_YN" :lstData="dataList.lstHoldType" item-text="NAME" item-value="CODE" />
                    </v-col>
                    <v-col md="1" class="pt-0" align="right" justify="space-between">
                      <v-row justify="end" class="mr-1">
                        <BaseButton icon_type="move_down" :btn_text="$t('set_data')" :disabled="isProcessing" @onclick="onSetData('HOLDING_YN')" />
                      </v-row>
                    </v-col>
                    <v-col md="1" class="pt-0">
                      <BaseSelect :label="$t('grade')" v-model="SET_GRADE" :lstData="dataList.lstGrade" item-text="NAME" item-value="CODE" />
                    </v-col>
                    <v-col md="1" class="pt-0" align="right" justify="space-between">
                      <v-row justify="end" class="mr-1">
                        <BaseButton icon_type="move_down" :btn_text="$t('set_data')" :disabled="isProcessing" @onclick="onSetData('GRADE')" />
                      </v-row>
                    </v-col>
                    <v-col md="1" class="pt-0">
                      <BaseSelect :label="$t('pallet_type')" v-model="SET_PALLET_TYPE" :lstData="dataList.lstPalletType" item-text="NAME" item-value="CODE" />
                    </v-col>
                    <v-col md="1" class="pt-0" align="right" justify="space-between">
                      <v-row justify="end" class="mr-1">
                        <BaseButton icon_type="move_down" :btn_text="$t('set_data')" :disabled="isProcessing" @onclick="onSetData('PLT_TYPE')" />
                      </v-row>
                    </v-col>
                    <v-col md="1" class="pt-0">
                      <BaseInput :label="$t('packing_weight')" v-model="SET_PACKING_WEIGHT" :precision="cwCommonParam.CW_F_NUM3" number @keyPressEnter="onClickButton('btnSearch')" />
                    </v-col>
                    <v-col md="1" class="pt-0" align="right" justify="space-between">
                      <v-row justify="end" class="mr-1">
                        <BaseButton icon_type="move_down" :btn_text="$t('set_data')" :disabled="isProcessing" @onclick="onSetData('PACKING_WEIGHT')" />
                      </v-row>
                    </v-col>
                    <v-col md="2" class="pt-0" align="center">
                      <i style="color:red; ">{{ $t('rows') }} : {{ this.returnRows }} </i>
                    </v-col>
                    <v-col md="2" class="pt-0" align="right" justify="space-between">
                      <v-row justify="end" class="mr-1">
                        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch')" />
                        <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onClickButton('btnSave')" v-show="true" />
                      </v-row>
                    </v-col>
                  </v-row>

                </v-card>

              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" class="pa-0">
              <v-col cols="12" class="pt-0">
                <DataGridView column-resizing-mode="widget" ref="grdDetail01" sel_procedure="CW_SEL_CS70080_1_NOCACHE" upd_procedure="CW_UPD_CS70080_1" @setDataSource="onAfterLoad" select_mode="Multiple" :auto_load="false" :max_height="limitHeight" :filter_paras="filterDetail" :update_paras="paraDetail" :header="headerDetail" />
              </v-col>
            </v-row>
          </v-card>
        </v-col>
      </v-row>
    </v-col>
  </v-row>

  <partner-dialog ref="delitoDialog" @callBackData="callBackData" />
  <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
</v-container>
</template>

<script>
import DateControlPicker from '@/components/control/DateControl';
import DatePicker from "@/components/control/DatePicker";
import PartnerDialog from '@/components/dialog/CWPartnerDialog';
import ConfirmDialog from "@/components/dialog/ConfirmDialog";

export default {
  layout: "default",
  middleware: "user",

  components: {
    "date-picker": DatePicker,
    'date-control': DateControlPicker,
    PartnerDialog,
    ConfirmDialog
  },
  data: () => ({
    headerDetail: [],
    dataList: {
      lstCompany1: [],
      lstBizCenter1: [],
      lstStorage1: [],
      lstPalletType: [],
      lstGrade: [],
      lstYesNo: [],
      lstHoldType: [],
    },
    selectedTab: "1",
    CustomerType: "",
    returnRows: 0,
    SET_GRADE: "",
    SET_PALLET_TYPE: "",
    SET_PACKING_WEIGHT: 0,
    SET_HOLDING_YN: "",
    modelSearch: {
      P_TCO_COMPANY_PK: "",
      P_TAC_ABPL_PK: "",
      P_LOT_NO: "",
      P_LOCATION: "",
      P_PALLET_NO: "",
      P_LOT_NO: "",
      P_CONSIGNOR: "",
      P_CONSIGNOR_PK: "",
      P_RO_NO: "",
      P_ITEM_SEARCH: "",
      P_STOCK_DATE_FROM: "",
      P_STOCK_DATE_TO: "",
      P_GRADE: "",
      P_PALLET_TYPE: "",
      P_HOLDING_YN: ""
    },

    objClick: "",

    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */
    this.dataList.lstYesNo = [{ CODE: "Y", NAME: this.$t("yes") }, { CODE: "N", NAME: this.$t("no") }];
    this.SYS_SEL_LIST_COMPANY([this.user.PK]);
    this.getListCodes();
  },

  watch: {},
  mounted() {

    /*TODO: */
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this.windowHeight - 280;
    },
    cwCommonParam() {
      return {
        ...this.$store.getters["auth/cwCommonParam"]
      }
    },
		filterDetail(){
			return [this.modelSearch.P_TCO_COMPANY_PK, this.modelSearch.P_TAC_ABPL_PK, this.modelSearch.P_LOCATION, this.modelSearch.P_PALLET_NO, this.modelSearch.P_LOT_NO, this.modelSearch.P_CONSIGNOR, this.modelSearch.P_RO_NO, this.modelSearch.P_ITEM_SEARCH, this.modelSearch.P_STOCK_DATE_FROM, this.modelSearch.P_STOCK_DATE_TO, this.modelSearch.P_GRADE, this.modelSearch.P_PALLET_TYPE, this.modelSearch.P_HOLDING_YN]
		},
		paraDetail(){
			return ['PK', 'BIZ_CENTER', 'PARTNER_NAME', 'RO_NO', 'ITEM_CODE', 'ITEM_NAME', 'UOM', 'PALLET_NO', 'LOCATION_ID', 'LOT_NO', 'GRADE', 'PLT_TYPE', 'P_COUNT', 'QTY', 'EXPIRE_DATE', 'DESCRIPTION', 'PACKING_WEIGHT', 'CONS_BARCODE', 'HOLDING_YN']
		}
  },
  methods: {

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
    onSetData(obj) {
      let value = '';
      switch (obj) {
        case "HOLDING_YN":
          value = this.SET_HOLDING_YN;
          break;
        case "GRADE":
          value = this.SET_GRADE;
          break;
        case "PLT_TYPE":
          value = this.SET_PALLET_TYPE;
          break;
        case "PACKING_WEIGHT":
          value = this.SET_PACKING_WEIGHT;
          break;
      }

      let selectRows = this.$refs.grdDetail01.getSelectRowsData().length;
      if (selectRows > 0) {
        for (let i = 0; i < selectRows; i++) {
          let pk = this.$refs.grdDetail01.getSelectRowsData()[i].PK;
          this.$refs.grdDetail01.setCellValue(obj, value, pk);
        }
      }

    },

    onClickButton(obj) {
      switch (obj) {
        case "btnSearch":
          this.$refs.grdDetail01.loadData();
          break;
        case "btnSetData":
          let selectRows = this.$refs.grdDetail01.getSelectRowsData().length;
          if (selectRows > 0) {
            let value = this.SET_GRADE;
            for (let i = 0; i < selectRows; i++) {
              let pk = this.$refs.grdDetail01.getSelectRowsData()[i].PK;
              this.$refs.grdDetail01.setCellValue("GRADE", value, pk);
            }
          }
          break;
        case "btnSave":
          this.objClick = "btnSave";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_save"));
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
      //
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
        this.modelSearch.P_LOT_NO = this.dataList.lstStorage1[0]["PK"];
      }
      //this.$refs.grdDetail01.reRender(); 
    },
    initHeader() {
      this.headerDetail = [ 
      	{dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false, formatFloat:'0' },
      	{dataField: 'BIZ_CENTER',caption: this.$t('biz_center'), allowEditing: false, visible: false },
      	{dataField: 'PARTNER_NAME',caption: this.$t('partner_name'), allowEditing: false, fixed: true, width: 200  },
      	{dataField: 'RO_NO',caption: this.$t('ro_no'), allowEditing: false, fixed: true },
      	{dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false, fixed: true},
      	{dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false, width: 200 , fixed: true },
      	{dataField: 'UOM',caption: this.$t('unit'), allowEditing: false , fixed: true},
      	{dataField: 'PALLET_NO',caption: this.$t('pallet_no'), allowEditing: false, fixed: true },
      	{dataField: 'CONS_BARCODE',caption: this.$t('cons_pallet_no'), allowEditing: true, width: 100 ,  bgColor: '#FFFF00' },
      	{dataField: 'LOCATION_ID',caption: this.$t('location_id'), allowEditing: false },
      	{dataField: 'LOT_NO',caption: this.$t('lot_no'), allowEditing: false },
      	{dataField: 'HOLDING_YN',caption: this.$t('holding_yn'), allowEditing: true, width: 70 ,  bgColor: '#FFFF00', 
      		lookup: { dataSource: this.dataList.lstHoldType, displayExpr: 'NAME', valueExpr: 'CODE', }
      	},
      	{dataField: 'GRADE',caption: this.$t('grade'), allowEditing: true, width: 50 , bgColor: '#FFFF00', 
      		lookup: { dataSource: this.dataList.lstGrade, displayExpr: 'NAME', valueExpr: 'CODE', } 
      	},
      	{dataField: 'PLT_TYPE',caption: this.$t('pallet_type'), allowEditing: true, width: 70 , bgColor: '#FFFF00', 
      		lookup: { dataSource: this.dataList.lstPalletType, displayExpr: 'NAME', valueExpr: 'CODE', } 
      	},
      	{dataField: 'P_COUNT',caption: this.$t('p_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
      	{dataField: 'QTY',caption: this.$t('qty_kg'), allowEditing: false, formatFloat:  this.cwCommonParam.CW_F_NUM3 },
      	{dataField: 'PACKING_WEIGHT',caption: this.$t('packing_weight'), allowEditing: true, formatFloat:  this.cwCommonParam.CW_F_NUM3 },
      	{dataField: 'EXPIRE_DATE',caption: this.$t('expire_date'), allowEditing: false, dataType:'date'},
      	{dataField: 'DESCRIPTION',caption: this.$t('remark'), allowEditing: true },
      	{dataField: 'SYNC_YN',caption: this.$t('sync_yn'), allowEditing: true },
      	{dataField: 'CRT_BY',caption: this.$t('crt_by'), allowEditing: false },
      	{dataField: 'CRT_DT',caption: this.$t('crt_dt'), allowEditing: false },
      	{dataField: 'MOD_BY',caption: this.$t('mod_by'), allowEditing: false },
      	{dataField: 'MOD_DT',caption: this.$t('mod_dt'), allowEditing: false }
      ]
    },
    async getListCodes() {
      let lstCommoncode = await this._getCommonCode2(['CS0022', 'CS0023', 'CS0042'], this.user.TCO_COMPANY_PK);
      this.dataList.lstGrade = lstCommoncode[0];
      this.dataList.lstPalletType = lstCommoncode[1];
      this.dataList.lstHoldType = lstCommoncode[2];
      // this.dataList.lstPartnerType01.unshift({ CODE: "", NAME: "All" });
      this.initHeader()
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
      if (!this._hasValue(this.modelSearch.P_CONSIGNOR_PK)) {
        this.showNotification(
          "danger",
          this.$t("please_select_one_consignor"),
          "",
          4000
        );
        return;
      }
      let p_param = [
        this.modelSearch.P_TCO_COMPANY_PK,
        this.modelSearch.P_TAC_ABPL_PK,
        this.modelSearch.P_LOT_NO,
        this.modelSearch.P_LOCATION,
        this.modelSearch.P_CONSIGNOR,
        this.modelSearch.P_CONSIGNOR_PK,
        this.modelSearch.P_RO_NO,
        this.modelSearch.P_ITEM_SEARCH,
        this.modelSearch.P_PALLET_NO,
        this.modelSearch.P_STOCK_DATE_FROM,
        this.modelSearch.P_EXP_DATE_FR,
        this.modelSearch.P_EXP_DATE_TO
      ];
      let report_no = "01";
      let report_path = "";
      let report_name = "";
      let report_name_ext = "pdf";
      let excel = [];

      switch (report_no) {
        case "01": {
          report_path = "report/CS/80/rpt_CS70080_01.xlsx";
          report_name = "rpt_CS70080_01." + report_name_ext;

          excel = [
            //sheet1
            {
              sheet: 1,
              insertRange: [{
                  range: "A1:K3",
                  proc: "CW_RPT_BUSPLACE_INFO",
                  params: [this.modelSearch.P_TAC_ABPL_PK]
                }, //header
                {
                  range: "A6:K6",
                  proc: "CW_RPT_CS70080_01_1_NOCACHE",
                  params: [...p_param]
                }, //master
              ],
              insertRows: [{
                startRow: 9,
                proc: "CW_RPT_CS70080_01_2_NOCACHE",
                params: [...p_param],
                stringColumns: ["ITEM_CODE", "ITEM_NAME"],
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
