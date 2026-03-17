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
                  <v-row align="center" justify="space-between">
                    <v-col md="1" class="pt-3">
                    </v-col>
                    <v-col md="2" class="pt-3">
                      <date-picker :inputValue="P_SHOW_DATE" :label="$t('date')" @returnValue="P_SHOW_DATE = $event" placeholder=" " outlined></date-picker>
                    </v-col>
                    <v-col md="2" class="pt-3">
                      <v-text-field v-model="modelShow.L_NUM_OF_RO" :label="$t('ro')" readonly dense hide-details outlined filled />
                    </v-col>
                    <v-col md="2" class="pt-3">
                      <v-text-field v-model="modelShow.L_NUM_OF_RI" :label="$t('ri')" readonly dense hide-details outlined filled />
                    </v-col>
                    <v-col md="2" class="pt-3">
                      <v-text-field v-model="modelShow.L_NUM_OF_PROCESSING" :label="$t('incoming_processing')" readonly dense hide-details outlined filled />
                    </v-col>
                    <v-col md="2" class="pt-3">
                      <v-text-field v-model="modelShow.L_NUM_OF_COMPLETE" :label="$t('incoming_completion')" readonly dense hide-details outlined filled />
                    </v-col>
                    <v-col md="1" class="pt-3" align="right" justify="space-between">

                    </v-col>
                  </v-row>

                </v-card>
                <v-card class="pa-2 py-0 rounded" outlined tile>
                  <v-row class="pt-1" align="center" justify="space-between">
                    <v-col md="2" class="pt-2">
                      <v-select v-model="modelSearch.P_TCO_COMPANY_PK" :label="$t('company')" :items="dataList.lstCompany1" item-value="PK" item-text="TEXT" @change="onChangeField('lstCompany1')" dense hide-details />
                    </v-col>
                    <v-col md="2" class="pt-2">
                      <v-select v-model="modelSearch.P_TAC_ABPL_PK" :label="$t('biz_center')" :items="dataList.lstBizCenter1" item-value="PK" item-text="TEXT" dense hide-details />
                    </v-col>

                    <v-col md="2" class="pt-2" align="center">
                      <i style="color:red; ">{{$t('rows')}} : {{this.returnRows}} </i>
                    </v-col>
                    <v-col md="5" class="pt-0" align="right" justify="space-between">
                      <v-row justify="end" class="mr-1">
                        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch')" />
                        <BaseButton icon_type="add_new" :btn_text="$t('btn_add')" :disabled="isProcessing" @onclick="onClickButton('btnAddNew')" />
                        <BaseButton icon_type="update" :btn_text="$t('update')" :disabled="isProcessing" @onclick="onClickButton('btnEdit')" />
                        <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onClickButton('btnDelete')" />
                        <BaseButton icon_type="sync" :btn_text="$t('sysc_data')" :disabled="isProcessing" @onclick="onClickButton('btnSync')" />
                        <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="isProcessing" @onclick="onClickButton('btnPrint')" />
                      </v-row>
                    </v-col>
                    <v-col md="1" class="pt-0" align="right" justify="space-between">
                      <BaseSelect :label="$t('list_report')" v-model="fReports" :lstData="dataList.lstReportList" item-text="NAME" item-value="CODE" disableSearch/>
                    </v-col>
                  </v-row>
                  <v-row class="pt-0" align="center" justify="space-between">
                    <v-col md="2" class="pt-0">
                      <v-text-field v-model="modelSearch.P_RO_NO" :label="$t('ro_no')" clearable dense hide-details @keypress.enter="onClickButton('btnSearch')" />
                    </v-col>
                    <v-col md="2" class="pt-0">
                      <BaseDatePicker :label="$t('ro_date_from')" v-model="modelSearch.P_RO_DATE_FR" start />
                    </v-col>
                    <v-col md="2" class="pt-0">
                      <BaseDatePicker :label="$t('ro_date_to')" v-model="modelSearch.P_RO_DATE_TO" default />
                    </v-col>
                    
                    <v-col md="2" class="pt-0">
                      <BaseInput v-model="modelSearch.P_TRUCK_NO" :label="$t('truck_cont_no')" @keyPressEnter="onClickButton('btnSearch')" />
                    </v-col>
                    <v-col md="1" class="pt-0">
                      <BaseDatePicker :label="$t('incoming_date_from')" v-model="modelSearch.P_PLAN_DT_FR" />
                    </v-col>
                    <v-col md="1" class="pt-0">
                      <BaseDatePicker :label="$t('incoming_date_to')" v-model="modelSearch.P_PLAN_DT_TO" />
                    </v-col>
                    <v-col md="1" class="pt-0">
                      <v-select :label="$t('incoming_type')" v-model="modelSearch.P_INCOME_TYPE" item-value="CODE" item-text="NAME" :items="dataList.lstIncomeType01" dense hide-details />
                    </v-col>
                    <v-col md="1" class="pt-0">
                      <v-select :label="$t('incoming_status')" v-model="modelSearch.P_INCOME_STATUS" item-value="CODE" item-text="NAME" :items="dataList.lstIncomeStatus01" dense hide-details />
                    </v-col>
                  </v-row>
                  <v-row align="center" justify="space-between">
                    <v-col md="2" class="pt-0">
                      <v-text-field v-model="modelSearch.P_CONSIGNOR" :label="$t('consignor')" clearable dense hide-details @keypress.enter="onClickButton('btnSearch')" />
                    </v-col>
                    <v-col md="2" class="pt-0">
                      <v-select :label="$t('partner_type')" v-model="modelSearch.P_PARTNER_TYPE" item-value="CODE" item-text="NAME" :items="dataList.lstPartnerType01" dense hide-details />
                    </v-col>
                    <v-col md="2" class="pt-0">
                      <v-text-field v-model="modelSearch.P_ITEM_SEARCH" :label="$t('item')" clearable dense hide-details @keypress.enter="onClickButton('btnSearch')" />
                    </v-col>
                    <v-col md="2" class="pt-0">
                      <v-select :label="$t('origin')" v-model="modelSearch.P_ORIGIN" item-value="CODE" item-text="NAME" :items="dataList.lstOrigin01" dense hide-details />
                    </v-col>
                    <v-col md="1" class="pt-0">
                      <v-text-field v-model="modelSearch.P_BL_NO" :label="$t('bl_no')" clearable dense hide-details @keypress.enter="onClickButton('btnSearch')" />
                    </v-col>
                    <v-col md="1" class="pt-0">
                      <v-select :label="$t('slip_status')" v-model="modelSearch.P_SLIP_STATUS" item-value="CODE" item-text="NAME" :items="dataList.lstSlipStatus01" dense hide-details />
                    </v-col>
                    <v-col md="1" class="pt-0">
                      <v-select :label="$t('storage_type')" v-model="modelSearch.P_STORAGE_TYPE" item-value="PK" item-text="TEXT" :items="dataList.lstStorageType" dense hide-details />
                    </v-col>
                    <v-col md="1" class="pt-0">
                      <v-select :label="$t('ro_in_type')" v-model="modelSearch.P_RO_IN_TYPE" item-value="CODE" item-text="NAME" :items="dataList.lstRoInType" dense hide-details />
                    </v-col>
                  </v-row>
                  <v-row align="center" justify="space-between">
                    <v-col md="1" class="pt-0">
                      <BaseDatePicker :label="$t('crt_date_from')" v-model="modelSearch.P_CRT_DATE_FR"  />
                    </v-col>
                    <v-col md="1" class="pt-0">
                      <BaseTimePicker v-model="modelSearch.P_CRT_TIME_FR" :label="$t('crt_time_from')"  />
                    </v-col>
                    <v-col md="1" class="pt-0">
                      <BaseDatePicker :label="$t('crt_date_to')" v-model="modelSearch.P_CRT_DATE_TO"  />
                    </v-col>
                    <v-col md="1" class="pt-0">
                      <BaseTimePicker v-model="modelSearch.P_CRT_TIME_TO" :label="$t('crt_time_to')" />
                    </v-col>
                    <v-col md="8" class="pt-0">
                    </v-col>
                  </v-row>
                </v-card>
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" class="pa-2">
              <v-col cols="12" class="pt-0">
                <DataGridView column-resizing-mode="widget" ref="grdDetail01" sel_procedure="CW_SEL_CS30011_2_NOCACHE" upd_procedure="CW_UPD_CS30011_2" @setDataSource="onAfterLoad" select_mode="MultipleHideBox" :auto_load="false" :max_height="limitHeight" :filter_paras="[ modelSearch.P_TCO_COMPANY_PK, modelSearch.P_TAC_ABPL_PK, modelSearch.P_RO_NO, modelSearch.P_CONSIGNOR, modelSearch.P_ORIGIN, modelSearch.P_RO_DATE_FR, modelSearch.P_RO_DATE_TO, modelSearch.P_PARTNER_TYPE, modelSearch.P_BL_NO, modelSearch.P_PLAN_DT_FR, modelSearch.P_PLAN_DT_TO, modelSearch.P_ITEM_SEARCH, modelSearch.P_INCOME_TYPE, modelSearch.P_INCOME_STATUS, modelSearch.P_SLIP_STATUS, modelSearch.P_TRUCK_NO, modelSearch.P_STORAGE_TYPE, modelSearch.P_RO_IN_TYPE, modelSearch.P_CRT_DATE_FR, modelSearch.P_CRT_TIME_FR, modelSearch.P_CRT_DATE_TO, modelSearch.P_CRT_TIME_TO  ]" :update_paras="[ 'PK']" :header="headerDetail" @onRowPrepared="onRowPrepared" @cellDblClick="cellDblClick1"/>
              </v-col>
            </v-row>
          </v-card>
        </v-col>
      </v-row>
    </v-col>
  </v-row>

  <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
  <alert-dialog ref="alertDialog"></alert-dialog>
  <form-entry ref="refFormEntry" @callBackData="callBackData" />

</v-container>
</template>

<script>
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import DateControlPicker from '@/components/control/DateControl';
import DatePicker from "@/components/control/DatePicker";
import DataGridView from "@/components/control/DataGridView";
import FormEntry from "@/pages/CS/30/CS30011_POP01";

export default {
  layout: "default",
  middleware: "user",

  components: {
    "date-picker": DatePicker,
    'date-control': DateControlPicker,
    DataGridView,
    ConfirmDialog,
    AlertDialog,
    FormEntry
  },
  data: () => ({
    headerDetail: [],
    dataList: {
      lstCompany1: [],
      lstCompany2: [],
      lstBizCenter1: [],
      lstBizCenter2: [],
      lstPartnerType01: [],
      lstOrigin01: [],
      lstIncomeStatus01: [],
      lstIncomeType01: [],
      lstPartnerType02: [],
      lstOrigin02: [],
      lstIncomeStatus02: [],
      lstIncomeType02: [],
      lstSlipStatus01: [],
      lstStorageType: [], // [{PK: "", TEXT: this.$t('all')},{PK: "M", TEXT: this.$t('manual')}, {PK: "A", TEXT: this.$t('auto')}, {PK: "A, M", TEXT: this.$t('both')}],
      selectList: [],
      selectedDatas: [],
      lstReportList: [],
      lstRoInType: [],
    },
    selectedTab: "1",
    CustomerType: "",
    chkCheckAll1: false,
    returnRows: 0,
    P_SHOW_DATE: "",

    fReports: "",

    modelShow: {
      L_NUM_OF_RO: "",
      L_NUM_OF_RI: "",
      L_NUM_OF_PROCESSING: "",
      L_NUM_OF_COMPLETE: ""
    },
    modelSearch: {
      P_TCO_COMPANY_PK: "",
      P_TAC_ABPL_PK: "",
      P_RO_NO: "",
      P_CONSIGNOR: "",
      P_ORIGIN: "",
      P_RO_DATE_FR: "",
      P_RO_DATE_TO: "",
      P_PARTNER_TYPE: "",
      P_BL_NO: "",
      P_PLAN_DT_FR: "",
      P_PLAN_DT_TO: "",
      P_ITEM_SEARCH: "",
      P_INCOME_TYPE: "",
      P_INCOME_STATUS: "",
      P_SLIP_STATUS: "",
      P_TRUCK_NO: "",
      P_STORAGE_TYPE: "",
      P_RO_IN_TYPE: "",
      P_CRT_TIME_FR: "",
      P_CRT_TIME_TO: "",
      P_CRT_DATE_FR: "",
      P_CRT_DATE_TO: ""

    },
    format: {
      qty01: "###,###,###.00",
      ratio01: "###,###,###.00",
      price01: "###,###,###.00"
    },
    dataGrid2: [],

    objClick: "",

    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */
    this.SYS_SEL_LIST_COMPANY([this.user.PK]);

    // this.CW_LST_CS10040(["COLUMNS", "", this.user.PK]);
    // this.CW_LST_CS10040(["UOM", "", this.user.PK]);
    // this.CW_LST_CS10040(["ITEMGROUP", "", this.user.PK]);
    this.getListCodes();
    this.getReportList();
    this.P_SHOW_DATE = this._CurrentDate();
    this.CW_SEL_CS30011_1([this._CurrentDate()]);
    this.dataList.lstStorageType = [{ PK: "", TEXT: this.$t('all') }, { PK: "MAN", TEXT: this.$t('manual') }, { PK: "AUTO", TEXT: this.$t('auto') }, { PK: "MAN,AUTO", TEXT: this.$t('both') }];
    this.initHeader();
  },

  watch: {
    P_SHOW_DATE(val) {
      this.onChangeField('viewDataByDate');
    }
  },
  mounted() {

    /*TODO: */
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this.windowHeight - 350;
    },
    cwCommonParam() {
      return {
        ...this.$store.getters["auth/cwCommonParam"]
      }
    }
  },
  methods: {
		cellDblClick1(){
			this.$refs.refFormEntry.modelMaster.PK = this.$refs.grdDetail01.getSelectRowsData()[0].PK;
			this.$refs.refFormEntry.modelMaster.TLG_RO_M_HIS_PK = this.$refs.grdDetail01.getSelectRowsData()[0].TLG_RO_M_HIS_PK;
			this.$refs.refFormEntry.dialogIsShow = true;
		},
		onRowPrepared(e) {
			if (e.rowType == "data" && e.data.COLOR_1=='RED') {
				e.rowElement.style.backgroundColor = "#FA6E6E";
			}
		},
    initHeader(){
      this.headerDetail = [
        {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false, formatFloat:'0' },
        {dataField: 'REVISION',caption: this.$t('version') , allowEditing: false },
        {dataField: 'SLIP_STATUS',caption: this.$t('status'), allowEditing: false },
        {dataField: 'RO_NO',caption: this.$t('ro_no'), allowEditing: false, }, //fixed: true
				{dataField: 'ORD_SLIP_NO', caption: this.$t('ord_slip_no'), allowEditing: false },
        {dataField: 'RO_DATE2',caption: this.$t('ro_date'), allowEditing: false },         
        {dataField: 'INCOME_PLAN_DATE2',caption: this.$t('income_plan_date'), allowEditing: false }, 
        {dataField: 'CRT_DT',caption: this.$t('crt_dt'), allowEditing: false }, 
        {dataField: 'PARTNER_ID',caption: this.$t('consignor_code'), allowEditing: false }, 
        {dataField: 'PARTNER_NAME',caption: this.$t('consignor_name'), allowEditing: false,  },
        {dataField: 'TRUCK_NO',caption: this.$t('truck_cont_no'), allowEditing: false },
        {dataField: 'RO_IN_TYPE',caption: this.$t('ro_in_type'), allowEditing: false },  
        {dataField: 'INCOME_TYPE',caption: this.$t('incoming_type'), allowEditing: false },  
        {dataField: 'INCOME_STATUS',caption: this.$t('incoming_status'), allowEditing: false },
        {dataField: 'STORAGE_TYPE',caption: this.$t('storage_type'), allowEditing: false },
        {dataField: 'PALLET_COUNT',caption: this.$t('pallet_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM4, summaryType: 'sum'  },
        {dataField: 'W_COUNT',caption: this.$t('w_count'), allowEditing: false, visible: false, formatFloat: this.cwCommonParam.CW_F_NUM1 },
        {dataField: 'P_COUNT',caption: this.$t('p_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2, summaryType: 'sum' },
        {dataField: 'QTY',caption: this.$t('qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3, summaryType: 'sum' },
        {dataField: 'ITEM_COUNT',caption: this.$t('item_count'), allowEditing: false, formatFloat:'0' },
        {dataField: 'R_DESCRIPTION', caption: this.$t('remark') , allowEditing: false },
        {dataField: 'TRUCK_IO_TIME', caption: this.$t('truck_in_out_time') , allowEditing: false, visible: false },
        {dataField: 'T_FR_DT',caption: this.$t('truck_in_time'), allowEditing: false },
        {dataField: 'T_TO_DT',caption: this.$t('truck_out_time'), allowEditing: false },
        {dataField: 'BL_NO',caption: this.$t('bl_no'), allowEditing: false }, 
        {dataField: 'CT_NO',caption: this.$t('cn_no'), allowEditing: false },
        {dataField: 'ORIGIN',caption: this.$t('origin'), allowEditing: false },
        {dataField: 'R_FR_DT',caption: this.$t('start_time'), allowEditing: false },
        {dataField: 'R_TO_DT',caption: this.$t('end_time'), allowEditing: false },
        {dataField: 'R_DOCK',caption: this.$t('dock'), allowEditing: false },
        {dataField: 'TEMP',caption: this.$t('temperature'), allowEditing: false },
        {dataField: 'R_SEAL',caption: this.$t('seal_no'), allowEditing: false },
        {dataField: 'SERVICE_NAME',caption: this.$t('item_service_name'), allowEditing: false },
        {dataField: 'ELECTRICITY_CHARGE',caption: this.$t('electricity_charge'), allowEditing: false },
        {dataField: 'MADE_BY',caption: this.$t('made_by'), allowEditing: false},
        {dataField: 'SYNC_YN',caption: this.$t('sync_yn'), allowEditing: false},
        {dataField: 'TLG_RO_M_PK',caption: 'TLG_RO_M_PK', allowEditing: false, visible: false },
        {dataField: 'COLOR_1',caption: 'color_1', allowEditing: false, visible: false },
      ]
    },
    callBackData(obj) {
      if (obj == 1) {
        this.onClickButton("btnSearch");
        this.onChangeField('viewDataByDate');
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
        case "btnAddNew":
          this.$refs.refFormEntry.dialogIsShow = true;
          break;
        case "btnEdit":
          let selectRows = this.$refs.grdDetail01.getSelectRowsData().length;
          if (selectRows == 0) {
            this.showNotification("danger", this.$t("pls_choose_one_detail_first"), "");
            return;
          }
          this.$refs.refFormEntry.modelMaster.PK = this.$refs.grdDetail01.getSelectRowsData()[0].PK;
          this.$refs.refFormEntry.modelMaster.TLG_RO_M_HIS_PK = this.$refs.grdDetail01.getSelectRowsData()[0].TLG_RO_M_HIS_PK;
          this.$refs.refFormEntry.dialogIsShow = true;
          break;
        case "btnSave":
          this.objClick = "btnSave";
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_save")
          );
          break;
        case "btnDelete":

          if (this.$refs.grdDetail01.getSelectRowsData().length == 0) {
            this.showNotification("danger", this.$t("pls_choose_one_detail_first"), "");
            return;
          }
          this.objClick = "btnDelete";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_delete"), "warning");
          break;
        case "btnPrint":
          let selectRows3 = this.$refs.grdDetail01.getSelectRowsData().length;
          if (selectRows3 == 0) {
            this.showNotification("danger", this.$t("pls_choose_one_detail_first"), "");
            return;
          }
          //  if (this.$refs.grdDetail01.getSelectRowsData()[0].INCOME_STATUS != "COMPLETE")
          //  {
          //    return;
          //  }              
          this.onReport(this.$refs.grdDetail01.getSelectRowsData()[0].PK);
          break;
        case "btnSync":
          //  let selectRows2 = this.$refs.grdDetail01.getSelectRowsData().length;
          //  if (selectRows2 == 0)
          //  {
          //    this.showNotification("danger", this.$t("pls_choose_one_detail_first"), "");
          //    return;
          //  }   
          this.objClick = "btnSync";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_sync_data"));
          break;
        case "btnAgreeCF":
          if (this.objClick == "btnSave") {
            this.$refs.grdDetail01.saveData();
          } else if (this.objClick == "btnDelete") {
            this.$refs.grdDetail01.deleteRows2();
          } else if (this.objClick == "btnSync") {
            this.syncData();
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
        case "viewDataByDate":
          this.CW_SEL_CS30011_1([
            this.P_SHOW_DATE
          ]);
          break;

      }
    },

    async syncData(action) {
      const dso = {
        type: "process",
        updpro: "CW_RO_SYNC",
        para: [''],
      };
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.isRefresh = 1;
        this.showNotification("success", "Information", this.$t("success"));
        this.$refs.grdDetail01.loadData();
      }
    },
    /*NOTE: */
    async CW_SEL_CS30011_1(_param) {
      const dso = {
        type: "list",
        selpro: "CW_SEL_CS30011_1",
        para: _param,
      };
      let rData = await this._dsoCall(dso, "select", false);
      if (rData.length > 0) {
        this.modelShow.L_NUM_OF_RO = rData[0]["L_NUM_OF_RO"];
        this.modelShow.L_NUM_OF_RI = rData[0]["L_NUM_OF_RI"];
        this.modelShow.L_NUM_OF_PROCESSING = rData[0]["L_NUM_OF_PROCESSING"];
        this.modelShow.L_NUM_OF_COMPLETE = rData[0]["L_NUM_OF_COMPLETE"];
      }
      //this.$refs.grdDetail01.reRender(); 
    },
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
      //this.$refs.grdDetail01.reRender(); 
    },
    async getReportList() {
      const dso = {
        type: "list",
        selpro: "CW_GET_REPORT_LIST_01",
        para: ["LGCM0050", "CS30011"] //type array[]
      };
      this.dataList.lstReportList = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstReportList.length > 0) {
        this.fReports = this.dataList.lstReportList[0].CODE;
      }
    },
    async getListCodes() {
      let lstCommoncode = await this._getCommonCode2(['CODC0010', 'LGCM0210', 'CS0002', 'CS0001', 'CS0004', 'CS0005','CS0043'], this.user.TCO_COMPANY_PK);
      this.dataList.lstPartnerType01 = lstCommoncode[0];
      this.dataList.lstOrigin01 = lstCommoncode[1];
      this.dataList.lstIncomeType01 = lstCommoncode[2];
      this.dataList.lstIncomeStatus01 = lstCommoncode[3];
      this.dataList.lstSlipStatus01 = lstCommoncode[4];
      this.dataList.lstRoInType =  lstCommoncode[6];

      this.$refs.refFormEntry.dataList.lstPartnerType01 = [...this.dataList.lstPartnerType01];
      this.$refs.refFormEntry.dataList.lstOrigin01 = [...this.dataList.lstOrigin01];
      this.$refs.refFormEntry.dataList.lstIncomeType01 = [...this.dataList.lstIncomeType01];
      this.$refs.refFormEntry.dataList.lstIncomeStatus01 = [...this.dataList.lstIncomeStatus01];
      this.$refs.refFormEntry.dataList.lstSettleOption01 = lstCommoncode[5];
      this.$refs.refFormEntry.dataList.lstRoInType = [...this.dataList.lstRoInType];



      this.dataList.lstPartnerType01.unshift({
        CODE: "",
        NAME: "All"
      });
      this.dataList.lstOrigin01.unshift({
        CODE: "",
        NAME: "All"
      });
      this.dataList.lstIncomeType01.unshift({
        CODE: "",
        NAME: "All"
      });
      this.dataList.lstIncomeStatus01.unshift({
        CODE: "",
        NAME: "All"
      });
      this.dataList.lstSlipStatus01.unshift({
        CODE: "",
        NAME: "All"
      });
      this.dataList.lstRoInType.unshift({
        CODE: "",
        NAME: "All"
      });
    },
    /*NOTE: */
    async CW_LST_CS10040(_param) {
      const dso = {
        type: "list",
        selpro: "CW_LST_CS10040",
        para: _param
      };
      switch (_param[0]) {

        case "UOM":
          this.dataList.lstUOM = await this._dsoCall(dso, "select", false);
          // if (this.dataList.lstUOM.length > 0) {
          //      this.modelSet.lstUOM = this.dataList.lstUOM[0]["CODE"];
          //  }
          break;
      }
    },

    async onReport(PK) {
      let p_param = [PK];
      let report_no = this.fReports;
      let report_path = "";
      let report_name = "";
      let excel = [];
      let report_name_ext = "pdf";

      switch (report_no) {
        case "01": {
          report_path = "report/CS/30/rpt_CS30011_01.xlsx";
          report_name = "rpt_CS30011_01." + report_name_ext;

          excel = [
            //sheet1
            {
              sheet: 1,
              insertRange: [{ range: "A1:N3", proc: "CW_RPT_BUSPLACE_INFO", params: [this.modelSearch.P_TAC_ABPL_PK],imageColumns: ["COM_PIC"] }, //header
                { range: "O3:R3", proc: "CW_RPT_CS30011_01_1", params: [...p_param] }, //barcode128
                { range: "A4:Z25", proc: "CW_RPT_CS30011_01_1", params: [...p_param] }, //master
              ],
              insertRows: [{ startRow: 18, proc: "CW_RPT_CS30011_01_2", params: [...p_param], stringColumns: ["ITEM_CODE", "ITEM_NAME"], }],
            },
          ];

          break;
        }
        case "05": {
          report_path = "report/CS/30/rpt_CS30011_05.xlsx";
          report_name = "rpt_CS30011_05." + report_name_ext;

          excel = [
            //sheet1
            {
              sheet: 1,
              insertRange: [{ range: "A1:Z3", proc: "CW_RPT_BUSPLACE_INFO", params: [this.modelSearch.P_TAC_ABPL_PK],imageColumns: ["COM_PIC"] }, //header
                { range: "A4:Z25", proc: "CW_RPT_CS30011_01_1", params: [...p_param] }, //master
              ],
              insertRows: [{ startRow: 17, proc: "CW_RPT_CS30011_01_2", params: [...p_param], stringColumns: ["ITEM_CODE", "ITEM_NAME"], }],
            },
          ];

          break;
        }
        case "02": {
          report_path = "report/CS/30/rpt_CS30011_02.xlsx";
          report_name = "rpt_CS30011_02." + report_name_ext;

          excel = [
            //sheet1
            {
              sheet: 1,
              insertRange: [{ range: "A1:Z3", proc: "CW_RPT_BUSPLACE_INFO", params: [this.modelSearch.P_TAC_ABPL_PK],imageColumns: ["COM_PIC"] }, //header
                { range: "A4:Z25", proc: "CW_RPT_CS30011_01_1", params: [...p_param] }, //master
              ],
              insertRows: [{ startRow: 17, proc: "CW_RPT_CS30011_02_2", params: [...p_param], stringColumns: ["ITEM_CODE", "ITEM_NAME"], }],
            },
          ];

          break;
        }
        case "03": {
          report_path = "report/CS/30/rpt_CS30011_03.xlsx";
          report_name = "rpt_CS30011_03." + report_name_ext;

          excel = [
            //sheet1
            {
              sheet: 1,
              insertRange: [{ range: "A1:Z3", proc: "CW_RPT_BUSPLACE_INFO", params: [this.modelSearch.P_TAC_ABPL_PK],imageColumns: ["COM_PIC"] }, //header
                { range: "A4:Z25", proc: "CW_RPT_CS30011_03_1", params: [...p_param] }, //master
              ],
              insertRows: [{ startRow: 17, proc: "CW_RPT_CS30011_03_2", params: [...p_param], stringColumns: ["ITEM_CODE", "ITEM_NAME"], subStyle: { font: { bold: true, }, fill: { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFE599' }, bgColor: { argb: 'FFE599' } } } }],
            },
          ];

          break;
        }
        case "04": {
          report_name_ext = "xlsx";
          report_path = "report/CS/30/rpt_CS30011_03.xlsx";
          report_name = "rpt_CS30011_03." + report_name_ext;

          excel = [
            //sheet1
            {
              sheet: 1,
              insertRange: [{ range: "A1:Z3", proc: "CW_RPT_BUSPLACE_INFO", params: [this.modelSearch.P_TAC_ABPL_PK],imageColumns: ["COM_PIC"] }, //header
                { range: "A4:Z25", proc: "CW_RPT_CS30011_03_1", params: [...p_param] }, //master
              ],
              insertRows: [{ startRow: 17, proc: "CW_RPT_CS30011_03_2", params: [...p_param], stringColumns: ["ITEM_CODE", "ITEM_NAME"], subStyle: { font: { bold: true, }, fill: { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFE599' }, bgColor: { argb: 'FFE599' } } } }],
            },
          ];

          break;
        }

        default:
          report_path = "";
          break;
      }

      if (!report_path) {
        this.showNotification("danger", this.$t("please_select_report"), "", 4000);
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
.btn { min-width: 100px; min-height: 30px; max-width: 100px; max-height: 30px; }
</style>
