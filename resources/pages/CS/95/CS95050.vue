<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize">
  <v-row no-gutters>
    <v-col md="12">
      <v-card class="pa-2 py-0 rounded" outlined tile>
        <v-row align="center" justify="space-between">
          <v-col md="1" class="pt-3">
          </v-col>
          <v-col md="2" class="pt-3">
            <date-picker :inputValue="P_SHOW_DATE" :label="$t('date')" @returnValue="P_SHOW_DATE = $event" placeholder=" " outlined></date-picker>
          </v-col>
          <v-col md="2" class="pt-3">
            <v-text-field v-model="modelShow.TOTAL" :label="$t('total')" readonly dense hide-details outlined filled />
          </v-col>
          <v-col md="2" class="pt-3">
            <v-text-field v-model="modelShow.WAITING" :label="$t('waiting')" readonly dense hide-details outlined filled />
          </v-col>
          <v-col md="2" class="pt-3">
            <v-text-field v-model="modelShow.PROCESSING" :label="$t('processing')" readonly dense hide-details outlined filled />
          </v-col>
          <v-col md="2" class="pt-3">
            <v-text-field v-model="modelShow.COMPLETED" :label="$t('complete')" readonly dense hide-details outlined filled />
          </v-col>
          <v-col md="1" class="pt-3">
          </v-col>
        </v-row>

      </v-card>
      <v-card class="pa-2 py-0 rounded" outlined tile>
        <v-row class="pt-1" align="center" justify="space-between">
          <v-col md="4" class="pt-2">
            <BaseSelect :label="$t('company')" v-model="fCOMPANY_PK" :lstData="lstCompany" item-text="TEXT" item-value="PK" />
          </v-col>
          <v-col md="2" class="pt-2">
            <BaseSelect :label="$t('biz_center')" v-model="fBIZCENTER_PK" :lstData="lstBiz" item-text="TEXT" item-value="PK" />
          </v-col>
          <v-col md="2" class="pt-2" align="center">
            <i style="color:red; ">{{$t('rows')}} : {{this.itemsCount}} </i>
          </v-col>
          <v-col md="4" class="pt-2" align="right" justify="space-between">
            <v-row justify="end" class="mr-1">
              <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="masterSearch" />
              <BaseButton icon_type="add_new" :btn_text="$t('btn_add')" :disabled="isProcessing" @onclick="masterAddNew" />
              <BaseButton icon_type="update" :btn_text="$t('update')" :disabled="isProcessing" @onclick="masterUpdate" />
              <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="isProcessing" @onclick="masterPrint" />
            </v-row>
          </v-col>
        </v-row>

        <v-row class="pt-0" align="center" justify="space-between">
          <v-col md="2" class="pt-0">
            <BaseInput v-model="fSLIP_NO" :label="$t('slip_no')" @keyPressEnter="masterSearch" />
          </v-col>
          <v-col md="1" class="pt-0">
            <BaseDatePicker :label="$t('slip_date_from')" v-model="fSLIP_DATE_FROM" default />
          </v-col>
          <v-col md="1" class="pt-0">
            <BaseDatePicker :label="$t('slip_date_to')" v-model="fSLIP_DATE_TO" default />
          </v-col>

          <v-col md="2" class="pt-0">
            <BaseInput v-model="fREMARK" :label="$t('remark')" @keyPressEnter="masterSearch" />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseInput v-model="fSTORE" :label="$t('store')" @keyPressEnter="masterSearch" />
          </v-col>
          <v-col md="2" class="pt-0" align="right" justify="space-between">
            <BaseInput v-model="fITEM_SEARCH" :label="$t('item')" @keyPressEnter="masterSearch" />
          </v-col>

          <v-col md="1" class="pt-0">
            <BaseSelect :label="$t('DELI_STATUS')" v-model="fDELI_STATUS" :lstData="lstDeliStatus" item-text="NAME" item-value="CODE" :text_all="$t('all')" />
          </v-col>
          <v-col md="1" class="pt-0">
            <BaseSelect :label="$t('slip_satus')" v-model="fSLIP_STATUS" :lstData="lstSlipStatus" item-text="NAME" item-value="CODE" :text_all="$t('all')" />
          </v-col>
        </v-row>
      </v-card>

      <v-row class="pt-1" align="center" justify="space-between">
        <v-col md="12" class="pt-0">
          <DataGridView ref="grdMaster" :header="header1" sel_procedure="CW_SEL_CS95050_1_NOCACHE" upd_procedure="CW_UPD_CS95050_1" :filter_paras="filterPara1" :update_paras="[ 'PK', 'DATE_IN', 'TIME_IN', 'DATE_OUT', 'TIME_OUT', 'DESCRIPTION' ]" :max_height="limitHeight" @is_process="isProcessing = $event" @setDataSource="onAfterLoadGrid(1)" @onRowPrepared="onRowPrepared" @cellDblClick="cellDblClick1" />
        </v-col>
      </v-row>
      <AlertDialog ref="alertDialog" />
      <ConfirmDialog ref="confirmDialog" :dialogInfo="[$t('do_you_want_delete')]" @onConfirm="onDelete()" />

      <ConfirmDialog ref="confirmDialog2" :dialogInfo="[$t('do_you_want_confirm_this_slip')]" @onConfirm="onCONFIRM()" />
      <ConfirmDialog ref="confirmDialog3" :dialogInfo="[$t('do_you_want_cancel_this_slip')]" @onConfirm="onCANCEL()" />
      <AlertDialog ref="alertDialog" />

      <form-entry ref="refFormEntry" @callBackData="callBackData" />
    </v-col>
  </v-row>

</v-container>
</template>

<script>
import AlertDialog from "@/components/dialog/AlertDialog";
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import FormEntry from "@/pages/CS/95/CS95050_POP01";

export default {
  layout: "default",
  middleware: "user",
  components: {
    AlertDialog,
    ConfirmDialog,
    FormEntry
  },
  data: () => ({
    header1: [],
    isRefresh: 0,
    P_MAPPING_PK: "",
    P_TLG_TRUCK_IO_M_PK: "",
    P_SHOW_DATE: "",
    modelShow: {
      TOTAL: 0,
      WAITING: 0,
      PROCESSING: 0,
      CAN_GO_OUT: 0,
      COMPLETED: 0,
    },

    lstCompany: [],
    lstBiz: [],
    lstSlipStatus: [],

    lstStorageType: [],
    lstDeliStatus: [],

    fCOMPANY_PK: null,
    fBIZCENTER_PK: null,
    fSLIP_DATE_FROM: null,
    fSLIP_DATE_TO: null,
    fSLIP_NO: null,
    fCONSIGNOR: null,
    fDRIVE_NAME: null,
    fTO_LOCATION: null,
    fRO_NO_DETAIL: null,
    fTRUCK_NO: null,
    fREMARK: null,
    fStatus: null,
    fSLIP_STATUS: null,
    fDELI_STATUS: null,

    P_TRUCK_GROUP: null,

    fSTORE: null,
    fDO_NO: null,
    fDO_DATE_FROM: null,
    fDO_DATE_TO: null,
    fITEM_SEARCH: null,
    fRO_NO: null,

    lstBiz2: [],

    isNoAllowEdit: false,
    stockStorageName: null,
    stockLocID: null,

    locatoinStorageName: null,
    locatoinLocID: null,

    itemsCount: 0,
    old_mdata: {},

    f_num1: 0,
    f_num3: 0,
    f_num2: 0,
    f_num4: 0,
    f_num5: 0,
    f_num6: 0,
  }),

  computed: {
    filterPara1() {
      return [ this.fCOMPANY_PK, this.fBIZCENTER_PK, this.fSLIP_NO, this.fSLIP_DATE_FROM, this.fSLIP_DATE_TO, this.fDELI_STATUS, this.fSLIP_STATUS, this.fTRUCK_NO, this.fDRIVE_NAME, this.fREMARK, this.fDO_NO, this.fDO_DATE_FROM, this.fDO_DATE_TO, this.fCONSIGNOR, this.fSTORE, this.fITEM_SEARCH, this.fRO_NO ]
    },
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this.windowHeight * 0.67;
    },
    cwCommonParam() {
      return {
        ...this.$store.getters["auth/cwCommonParam"]
      }
    }
  },
  created() {

    this.loadCommentCode();
    this.onDashBoard([this._CurrentDate()]);

    this.f_num1 = this.cwCommonParam.CW_F_NUM1;
    this.f_num2 = this.cwCommonParam.CW_F_NUM2;
    this.f_num3 = this.cwCommonParam.CW_F_NUM3;
    this.f_num4 = this.cwCommonParam.CW_F_NUM4;
    this.f_num5 = this.cwCommonParam.CW_F_NUM5;
    this.f_num6 = this.cwCommonParam.CW_F_NUM6;

  },

  mounted() {

  },

  watch: {
    fCOMPANY_PK(val) {
      this.loadBizCenterSearch();
    },
    P_SHOW_DATE(val) {
      this.onDashBoard([val]);
    }
  },

  methods: {
		cellDblClick1(){
			let row = this.$refs.grdMaster.getSelectRowsData()[0];
			this.$refs.refFormEntry.modelMaster01.PK = row.PK;
			this.$refs.refFormEntry.P_TLG_WMS_TD_STORE_PK = null;
			this.$refs.refFormEntry.P_ITEM_SEARCH = null;
			this.$refs.refFormEntry.DF_TCO_BUSPLACE_PK = this.fBIZCENTER_PK;
			this.$refs.refFormEntry.dialogIsShow = true;
		},
    initHeader() {
      this.header1 = [ 
      	{ dataField: 'SLIP_DATE', caption: this.$t('slip_date'), allowEditing: false, dataType: 'date' },
      	{ dataField: 'SLIP_NO', caption: this.$t('slip_no'), allowEditing: false },
				{ dataField: 'ORD_NO_STR_CD', caption: this.$t('ord_no_str_cd'), allowEditing: false },
				{ dataField: 'ORD_SLIP_NO', caption: this.$t('ord_slip_no'), allowEditing: false },
      	{ dataField: 'SLIP_STATUS', caption: this.$t('slip_status'), allowEditing: false, lookup: { dataSource: this.lstSlipStatus, displayExpr: 'NAME', valueExpr: 'CODE', }, },
      	{ dataField: 'DELI_STATUS', caption: this.$t('deli_status'), allowEditing: false, lookup: { dataSource: this.lstDeliStatus, displayExpr: 'NAME', valueExpr: 'CODE', }, },
      	{ dataField: 'QTY', caption: this.$t('req_qty'), allowEditing: true, formatFloat: this.f_num2, summaryType: 'sum' },
				{ dataField: 'SCH_QTY', caption: this.$t('sch_qty'), allowEditing: true, formatFloat: this.f_num2, summaryType: 'sum' },
      	{ dataField: 'DELI_CBM', caption: this.$t('deli_cbm'), allowEditing: false, formatFloat: this.f_num6, summaryType: 'sum' },
      	{ dataField: 'DESCRIPTION', caption: this.$t('description'), allowEditing: false, },
      	{ dataField: 'CRT_BY', caption: this.$t('create_by'), allowEditing: false },
      	{ dataField: 'CONFIRM_BY', caption: this.$t('confirm_by'), allowEditing: false },
      	{ dataField: 'LIST_STORE_ID', caption: this.$t('list_store_id'), allowEditing: false },
      	{ dataField: 'PK', caption: this.$t('pk'), visible: false, }, 
      ]
    },
    onRowPrepared(e) {
      if (e.rowType === "data") {
        // if(e.data.SLIP_STATUS === '1') {
        //   //e.rowElement.style.fontWeight = "bold"
        //   e.rowElement.style.background = "#FFE599";          
        // }
        // else 
        if (e.data.SLIP_STATUS === '3') {
          //e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FFE599"; //"#8CC5E3";
        }
        // else if(e.data.SLIP_STATUS === '3') {
        //   //e.rowElement.style.fontWeight = "bold"
        //   e.rowElement.style.background = "#FF3333";
        // }
      }
    },

    callBackData(obj) {
      if (obj == 1) {
        this.masterSearch();
      }
    },

    onAfterLoadGrid(id) {
      this.itemsCount = this.$refs.grdMaster.getDataSource().length;
    },

    async onDashBoard(_param) {
      const dso = {
        type: "control",
        selpro: "CW_SEL_CS95050_2_NOCACHE",
        para: _param,
      };
      let rData = await this._dsoCall(dso, "select", false);
      this.modelShow = {
        ...rData,
      };
    },

    async loadCommentCode() {
      this.isProcessing = true;
      let param = [this.user.PK];
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: param,
      };
      this.lstCompany = await this._dsoCall(dso, "select", false);
      this.$refs.refFormEntry.lstCompany = [...this.lstCompany];

      let lstCommoncode = await this._getCommonCode2(
        ["CS0004", "CS0001"],
        this.user.TCO_COMPANY_PK
      );
      this.lstSlipStatus = lstCommoncode[0];
      this.lstDeliStatus = lstCommoncode[1];

      this.$refs.refFormEntry.lstSlipStatus = [...lstCommoncode[0]];
      this.$refs.refFormEntry.lstDeliStatus = [...lstCommoncode[1]];
      this.initHeader()
    },

    async loadBizCenterSearch() {
      this.isProcessing = true;
      let param = [this.fCOMPANY_PK];
      const dso = {
        type: "grid",
        selpro: "LG_SEL_WMS_BIZ",
        para: param,
      };
      this.lstBiz = await this._dsoCall(dso, "select", false);

      this.isProcessing = false;
    },

    onSaveData() {
      this.$refs.grdMaster.saveData();
    },

    masterPrint() {
      let selectRows = this.$refs.grdMaster.getSelectRowsData().length;
      if (selectRows == 0) {
        this.showNotification("danger", this.$t("pls_choose_one_detail_first"), "");
        return;
      }
      this.onReport(this.$refs.grdMaster.getSelectRowsData()[0].PK, this.$refs.grdMaster.getSelectRowsData()[0].TCO_BUSPLACE_PK);
    },

    masterAddNew() {
      this.$refs.refFormEntry.dialogIsShow = true;
      this.$refs.refFormEntry.P_TLG_WMS_TD_STORE_PK = null;
      this.$refs.refFormEntry.P_ITEM_SEARCH = null;
      this.$refs.refFormEntry.DF_TCO_BUSPLACE_PK = this.fBIZCENTER_PK;
    },
    masterCellDblClickData() {
      this.masterUpdate();
    },
    masterUpdate() {
      if (this.$refs.grdMaster.getSelectRowsData().length > 0) {
        let row = this.$refs.grdMaster.getSelectRowsData()[0];
        this.$refs.refFormEntry.modelMaster01.PK = row.PK;
        this.$refs.refFormEntry.P_TLG_WMS_TD_STORE_PK = null;
        this.$refs.refFormEntry.P_ITEM_SEARCH = null;
        this.$refs.refFormEntry.DF_TCO_BUSPLACE_PK = this.fBIZCENTER_PK;
        this.$refs.refFormEntry.dialogIsShow = true;
      }
    },
    masterSearch() {
      this.$refs.grdMaster.loadData();

    },

    masterDelete() {
      if (this.$refs.grdMaster.getSelectRowsData().length == 0) {
        this.showNotification("danger", this.$t("pls_choose_one_detail_first"), "");
        return;
      }
      this.$refs.confirmDialog.dialogIsShow = true;
    },
    onDelete() {
      this.$refs.grdMaster.deleteRows2();
    },

    async onReport(PK, TAC_ABPL_PK) {
      let p_param = [PK];
      let report_no = "01";
      let report_path = "";
      let report_name = "";
      let excel = [];

      switch (report_no) {
        case "01": {
          report_path = "report/CS/70/rpt_CS95050_01.xlsx";
          report_name = "rpt_CS95050_01.xlsx";

          excel = [
            //sheet1
            {
              sheet: 1,
              insertRange: [{
                  range: "A1:P3",
                  proc: "CW_RPT_BUSPLACE_INFO",
                  params: [TAC_ABPL_PK]
                }, //header
                {
                  range: "A5:P17",
                  proc: "CW_RPT_CS95050_01_1_NOCACHE",
                  params: [...p_param]
                }, //master
              ],
              insertRows: [{
                startRow: 15,
                proc: "CW_RPT_CS95050_01_2_NOCACHE",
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
          excel: JSON.stringify(excel)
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

  },
};
</script>
