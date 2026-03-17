<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize">

  <v-row align="center" justify="space-between" no-gutters>
    <v-col md="12">
      <v-card class="pa-2 py-0 rounded" outlined tile>
        <v-row align="center" justify="space-between">
          <v-col md="3" class="pt-3">
            <BaseSelect :label="$t('company')" v-model="modelSearch.P_TCO_COMPANY_PK" :lstData="dataList.lstCompany1" item-text="TEXT" item-value="PK" @change="onChangeField('lstCompany1')" />
          </v-col>
          <v-col md="3" class="pt-3">
            <BaseSelect :label="$t('biz_center')" v-model="modelSearch.P_TCO_BUSPLACE_PK" :lstData="dataList.lstBizCenter1" item-text="TEXT" item-value="PK" />
          </v-col>
          <v-col md="1" class="pt-3">
            <BaseDatePicker v-model="modelSearch.P_FROM_DATE" start :label="$t('date_from')" />
          </v-col>
          <v-col md="1" class="pt-3">
            <BaseDatePicker v-model="modelSearch.P_TO_DATE" default :label="$t('date_to')" />
          </v-col>
          <v-col md="4" class="pt-3">
            <v-row justify="end" class="mr-1">
              <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch01')" />
              <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="isProcessing" @onclick="onClickButton('btnPrint')" />
            </v-row>
          </v-col>

        </v-row>
        <v-row align="center" justify="space-between">
          <v-col md="2" class="pt-0">
            <BaseInput v-model="modelSearch.P_EMP_SEARCH" :label="$t('handling_employee')" @keyPressEnter="onClickButton('btnSearch01')" />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseInput v-model="modelSearch.P_MANAGER_SEARCH" :label="$t('manager_confirm')" @keyPressEnter="onClickButton('btnSearch01')" />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseSelect :label="$t('handling_worker_item')" v-model="modelSearch.P_ITEM_SEARCH" :lstData="dataList.lstTCSITEM" item-text="ITEM_CODE" item-value="PK" />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseInput v-model="modelSearch.P_TCO_BUSPARTNER_NAME" :label="$t('consignor')" @keyPressEnter="onClickButton('btnSearch01')" />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseInput v-model="modelSearch.P_TRUCK_NO" :label="$t('truck_cont_no')" @keyPressEnter="onClickButton('btnSearch01')" />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseInput v-model="modelSearch.P_RODO_NO" :label="$t('ro_do_no')" @keyPressEnter="onClickButton('btnSearch01')" />
          </v-col>
        </v-row>
      </v-card>

    </v-col>
  </v-row>
  <v-row align="center" justify="space-between" no-gutters>
    <v-col md="12">

      <v-row align="center" justify="space-between" class="pa-0">
        <v-col cols="12" class="pt-0">
          <DataGridView column-resizing-mode="widget" ref="grdDetail01" sel_procedure="CW_SEL_CS93030_1" upd_procedure="" @setDataSource="onAfterLoad('1')" select_mode="Single" :auto_load="false" :max_height="limitHeight1" @cellClick="onCellClickGrd01" :filter_paras="[ modelSearch.P_TCO_COMPANY_PK, modelSearch.P_TCO_BUSPLACE_PK, modelSearch.P_FROM_DATE, modelSearch.P_TO_DATE, modelSearch.P_EMP_SEARCH, modelSearch.P_MANAGER_SEARCH, modelSearch.P_ITEM_SEARCH, modelSearch.P_TCO_BUSPARTNER_PK, modelSearch.P_TRUCK_NO, modelSearch.P_RODO_NO ]" :update_paras="[ 'PK' ]" :header="header1" />
        </v-col>
      </v-row>

      <v-row align="center" justify="space-between" class="pa-0">
        <v-col cols="12" class="pt-0">
          <DataGridView column-resizing-mode="widget" ref="grdDetail11" sel_procedure="CW_SEL_CS93030_2" upd_procedure="" @setDataSource="onAfterLoad('2')" select_mode="Single" :auto_load="false" :max_height="limitHeight2" :filter_paras="[ modelSearch.P_TCO_COMPANY_PK, modelSearch.P_TCO_BUSPLACE_PK, modelSearch.P_FROM_DATE, modelSearch.P_TO_DATE, modelSearch.P_EMP_SEARCH, modelSearch.P_MANAGER_SEARCH, modelSearch.P_ITEM_SEARCH, modelSearch.P_TCO_BUSPARTNER_PK, modelSearch.P_TRUCK_NO, modelSearch.P_RODO_NO, modelSearch.P_THR_EMP_PK ]" :update_paras="[ ]" :header="header2" />
        </v-col>
      </v-row>

    </v-col>
  </v-row>

  <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
  <alert-dialog ref="alertDialog"></alert-dialog>

</v-container>
</template>

<script>
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";

export default {
  layout: "default",
  middleware: "user",

  async asyncData({
    route
  }) {
    return {
      p_type: route.query.P_TYPE
    }
  },

  components: {
    ConfirmDialog,
    AlertDialog
  },
  data: () => ({
    header1: [],
    header2: [],
    dataList: {
      lstCompany1: [],
      lstBizCenter1: [],
      lstTotalAllocation: [],
      selectedDatas: []
    },
    selectedTab: "1",
    CustomerType: "",
    chkCheckAll1: false,

    isHideAMT: true,

    modelSet: {
      P_ALLOCATION_01: 0,
      P_ALLOCATION_02: 0,
    },
    modelSearch: {
      P_TCO_COMPANY_PK: "",
      P_TCO_BUSPLACE_PK: "",
      P_FROM_DATE: "",
      P_TO_DATE: "",
      P_EMP_SEARCH: "",
      P_MANAGER_SEARCH: "",
      P_ITEM_SEARCH: "",
      P_TCO_BUSPARTNER_PK: "",
      P_TCO_BUSPARTNER_NAME: "",
      P_TRUCK_NO: "",
      P_RODO_NO: "",
      P_THR_EMP_PK: "",
      P_TOTAL_ALLOCATION: "",
      P_RODO_M_PK: "",
      P_RODO_TYPE: "",
    },

    objClick: "",

    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */
    this.dataList.lstTotalAllocation = [{ CODE: '', NAME: this.$t('all') }, { CODE: '100', NAME: this.$t('equal_to_100') }, { CODE: '<>100', NAME: this.$t('not_equal_to_100') }];
    this.SYS_SEL_LIST_COMPANY([this.user.PK]);
    this.CW_SEL_TCS_ITEM_LIST(['UOM', '']);
    this.isHideAMT = (this.p_type == 1);
    this.initHeader();
    //this.getListCodes();
  },

  watch: {

  },
  mounted() {

    /*TODO: */
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight1() {
      return this.windowHeight * 0.3;
    },
    limitHeight2() {
      return this.windowHeight * 0.3;
    }
  },
  methods: {
    initHeader(){
      this.header1 = [
        { dataField: 'SEQ', caption: this.$t('seq'), allowEditing: false },
        { dataField: 'EMP_NAME', caption: this.$t('employee_name'), allowEditing: false },
        { dataField: 'ITEM_NAME', caption: this.$t('handling_item'), allowEditing: false },
        { dataField: 'UOM', caption: this.$t('uom'), allowEditing: false },
        { dataField: 'HANDLING_QTY', caption: this.$t('handling_qty'), allowEditing: false, formatFloat: 3 },
        { dataField: 'HANDLING_PRICE', caption: this.$t('handling_price'), allowEditing: false, formatFloat: 0, visible: this.isHideAMT },
        { dataField: 'HANDLING_AMOUNT', caption: this.$t('handling_amount'), allowEditing: false, formatFloat: 0, visible: this.isHideAMT },
        { dataField: 'THR_EMPLOYEE_PK', caption: 'THR_EMPLOYEE_PK', allowEditing: false, visible: false },
        { dataField: 'TLG_HANDLING_PRICE_PK', caption: 'TLG_HANDLING_PRICE_PK', allowEditing: false, visible: false },
      ]
      this.header2 = [
        { dataField: 'SEQ', caption: this.$t('seq'), allowEditing: false },
        { dataField: 'EMPLOYEE_NAME', caption: this.$t('employee_name'), allowEditing: false },
        { dataField: 'ITEM_NAME', caption: this.$t('handling_item'), allowEditing: false },
        { dataField: 'HANDLING_RATE', caption: this.$t('handling_rate'), allowEditing: true, formatFloat: 0 },
        { dataField: 'HANDLING_QTY', caption: this.$t('ro_do_qty'), allowEditing: false, formatFloat: 3 },
        { dataField: 'PAY_RATIO', caption: this.$t('pay_ratio'), allowEditing: true, formatFloat: 0 },
        { dataField: 'TT_HANDLING_QTY', caption: this.$t('handling_qty'), allowEditing: false, formatFloat: 3 },
        { dataField: 'MANAGER_CONFIRM', caption: this.$t('manager_name'), allowEditing: false },
        { dataField: 'DESCRIPTION', caption: this.$t('description'), allowEditing: false },
        { dataField: 'RODO_DATE', caption: this.$t('rodo_date'), allowEditing: false, dataType: 'date' },
        { dataField: 'RODO_NO', caption: this.$t('rodo_no'), allowEditing: false },
        { dataField: 'RODO_TYPE', caption: this.$t('ro_do_type'), allowEditing: false },
        { dataField: 'TOTAL_QTY', caption: this.$t('total_qty'), allowEditing: false, formatFloat: 3 },
        { dataField: 'TRUCK_NO', caption: this.$t('truck_no'), allowEditing: false },
        { dataField: 'PARTNER_NAME', caption: this.$t('partner_name'), allowEditing: false },
      ]
    },
    //========================================================
    onCellClickGrd01(_event) {
      this.modelSearch.P_THR_EMP_PK = _event.data.THR_EMPLOYEE_PK;
      this.onClickButton("btnSearch11");
    },
    onCellClickGrd02(_event) {
      this.modelSearch.P_RODO_M_PK = _event.data.RODO_M_PK;
      this.modelSearch.P_RODO_TYPE = _event.data.RODO_TYPE;
      this.onClickButton("btnSearch12");
    },
    onAfterLoad(id) {
      switch (id) {
        case '1':
          //this.returnRows1 = this.$refs.grdDetail01.getDataSource().length;
          break;
        case '2':
          ///this.returnRows2 = this.$refs.grdDetail02.getDataSource().length;
          break;
        case '3':
          //this.returnRows3 = this.$refs.grdDetail03.getDataSource().length;
          break;
        case '4':
          //this.returnRows4 = this.$refs.grdDetail04.getDataSource().length;
          break;
      }

    },

    onSetData11() {
      let arrRowSelected = this.$refs.grdDetail11.getSelectRowsData();
      if (arrRowSelected.length == 0) {
        this.$refs.alertDialog.showAlert("warning", "warning", this.$t("please_select_detail_first"));
        return;
      } else {
        this.$refs.grdDetail11.getSelectRowsData().forEach((element) => {
          this.$refs.grdDetail11.setCellValue('ALLOCATE_PERCENT', this.modelSet.P_ALLOCATION_01, element.TLG_CW_EMP_MAP_PK, 'TLG_CW_EMP_MAP_PK');
        });
      }
    },

    onSetData12() {
      let arrRowSelected = this.$refs.grdDetail12.getSelectRowsData();
      if (arrRowSelected.length == 0) {
        this.$refs.alertDialog.showAlert("warning", "warning", this.$t("please_select_detail_first"));
        return;
      } else {
        this.$refs.grdDetail12.getSelectRowsData().forEach((element) => {
          this.$refs.grdDetail12.setCellValue('ALLOCATE_PERCENT', this.modelSet.P_ALLOCATION_02, element.TLG_CW_EMP_MAP_PK, 'TLG_CW_EMP_MAP_PK');
        });
      }
    },

    onClickButton(obj) {
      switch (obj) {
        case "btnSearch01":
          this.$refs.grdDetail01.loadData();
          this.$refs.grdDetail11.loadData();
          break;
        case "btnSearch11":
          this.$refs.grdDetail11.loadData();
          break;
        case "btnSetData11":
          this.onSetData11();
          break;
        case "btnUpdate11":
          this.$refs.grdDetail11.saveData();
          break;
        case "btnSearch02":
          this.$refs.grdDetail02.loadData();
          break;
        case "btnSearch12":
          this.$refs.grdDetail12.loadData();
          break;
        case "btnSetData12":
          this.onSetData12();
          break;
        case "btnUpdate12":
          this.$refs.grdDetail12.saveData();
          break;

        case "btnProcess":
          this.objClick = "btnProcess";
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_process_data")
          );
          break;
        case "btnConfirm":
          this.objClick = "btnConfirm";
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_confirm")
          );
          break;
        case "btnCancel":
          this.objClick = "btnCancel";
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_cancel")
          );
          break;

        case "btnAgreeCF":
          if (this.objClick == "btnProcess") {
            this.onProcess("LOAD");
          } else if (this.objClick == "btnConfirm") {
            this.onProcess("CONFIRM");
          } else if (this.objClick == "btnCancel") {
            this.onProcess("CANCEL");
          }

          break;
      }
    },
    async onProcess(action) {
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS93020_LOAD",
        para: [action,
          this.modelSearch.P_TCO_COMPANY_PK,
          this.modelSearch.P_TCO_BUSPLACE_PK,
          this.modelSearch.P_FROM_DATE
        ],
      };
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.showNotification("success", "Information", this.$t("success"));
        this.$refs.grdDetail01.Clear();
        this.$refs.grdDetail02.Clear();
        this.$refs.grdDetail11.Clear();
        this.$refs.grdDetail12.Clear();
      }
    },

    onChangeField(obj) {
      switch (obj) {
        case "lstCompany1":
          this.LG_SEL_WMS_BIZ([
            this.modelSearch.P_TCO_COMPANY_PK
          ]);
          break;
      }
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
        this.modelSearch.P_TCO_BUSPLACE_PK = this.dataList.lstBizCenter1[0]["PK"];
      }
      //this.$refs.grdDetail01.reRender(); 
    },
    async CW_SEL_TCS_ITEM_LIST(_param) {
      const dso = {
        type: "list",
        selpro: "CW_SEL_TCS_ITEM_LIST",
        para: _param,
      };
      this.dataList.lstTCSITEM = await this._dsoCall(dso, "select", false);
      this.dataList.lstTCSITEM.unshift({
        PK: "",
        ITEM_CODE: "All"
      });
    },
    async getListCodes() {
      // let lstCommoncode = await this._getCommonCode2( ['LGCM0100','LGCM0130'],  this.user.TCO_COMPANY_PK  );    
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
