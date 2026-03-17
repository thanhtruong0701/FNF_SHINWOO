<template>
<v-container fluid class="pa-0" v-resize="onResize">
  <v-row no-gutters>
    <v-col :md="cols_left" class="clsLeft pa-0" v-show="this.isShowLeft">
      <v-card class="pa-1 pt-0">
        <v-row align="center" justify="space-between" class="pt-3">
          <v-col md="4" class="pt-0">
            <BaseDatePicker :label="$t('date_from')" v-model="modelSearch.P_FROM_DT" start />
          </v-col>
          <v-col md="4" class="pt-0">
            <BaseDatePicker :label="$t('date_to')" v-model="modelSearch.P_TO_DT" default />
          </v-col>

          <v-col md="4" class="pt-0">
            <div class="d-flex justify-center">
              <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClickButton('btnSearch')" />
            </div>
          </v-col>
        </v-row>

        <v-row align="center" justify="space-between" class="pt-0">
          <v-col md="12" class="pt-0">
            <BaseSelect :label="$t('factory')" v-model="modelSearch.P_FACTORY_PK" :lstData="dataList.lstFactory" item-text="TEXT" item-value="PK" @change="onChangeField('lstCompanySearch')" />
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" class="pt-0">
          <v-col md="12" class="pt-0">
            <BaseSelect :label="$t('status')" v-model="modelSearch.P_STATUS" :lstData="dataList.lstStatus" item-text="TEXT" item-value="PK" />
          </v-col>

        </v-row>
        <v-row align="center" justify="space-between" class="pt-0">
          <v-col md="8" class="pt-0">
            <BaseInput :label="$t('po_so_no')" v-model="modelSearch.P_SEARCH_NO" />
          </v-col>
          <v-col md="4" class="pt-0">
            <BaseCheckbox :label="$t('user_yn')" true-value="Y" false-value="N" v-model="modelSearch.P_EMP_YN" />
            <BaseButton icon_type="process" :btn_text="$t('make_income')" @onclick="onClickButton('btnMakeIncome')" v-show="false" />
          </v-col>
        </v-row>

        <v-row>
          <v-col md="12" class="pt-0">
            <DataGridView column-resizing-mode="widget" ref="grdSearch" sel_procedure="LG_SEL_4035010_1_NOCACHE" upd_procedure="" select_mode="Single" :auto_load="false" :max_height="limitHeightGrd1" @cellClick="onCellClickGrdSearch" :filter_paras="[ modelSearch.P_FROM_DT, modelSearch.P_TO_DT, modelSearch.P_SEARCH_NO, modelSearch.P_STATUS, modelSearch.P_EMP_PK, modelSearch.P_EMP_YN, modelSearch.P_FACTORY_PK ]" :update_paras="[]" :header="headerSearch" />
          </v-col>
        </v-row>
      </v-card>
    </v-col>
    <v-col :md="cols_right" class="pa-0">
      <v-card class="pa-1 pt-0">
        <v-row align="center" justify="space-between" class="pt-3">
          <v-col md="2" class="pt-0">
            <BaseInput :label="$t('slip_no')" v-model="modelMaster.SLIP_NO" readonly />
          </v-col>

          <v-col md="2" class="pt-0">
            <BaseDatePicker :label="$t('order_dt')" v-model="modelMaster.ORDER_DT" default />
          </v-col>
          <v-col md="1" class="pt-0">
            <BaseSelect :label="$t('order_type')" v-model="modelMaster.ORDER_TYPE_2" :lstData="dataList.lstOrderType" item-text="TEXT" item-value="PK" />
          </v-col>
          <v-col class="pt-0" md="2" align="center">
            <b style="color:red; ">{{ this.modelMaster.STATUS }}</b>
          </v-col>

          <v-col md="5" class="pt-0">
            <v-row justify="end" class="mr-1">
              <BaseButton icon_type="submit" :btn_text="$t('submit')" :disabled="(modelMaster.STATUS_CODE == '3')" @onclick="onClickButton('btnSubmit')" />
              <BaseButton icon_type="cancel" :btn_text="$t('cancel')" :disabled="!(modelMaster.STATUS_CODE == '3')" @onclick="onClickButton('btnCancel')" />
              <BaseButton icon_type="new" :btn_text="$t('new')" :disabled="isProcessing" @onclick="onClickButton('btnAddNewMaster')" />
              <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onClickButton('btnDelMaster')" />
              <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onClickButton('btnSaveMaster')" />
            </v-row>
          </v-col>

        </v-row>

        <v-row align="center" justify="space-between" class="pt-0">
          <v-col md="2" class="pt-0">
            <BaseInput :label="$t('po_num')" v-model="modelMaster.PO_NO" />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseInput :label="$t('charger_id')" v-model="modelMaster.EMP_ID" readonly />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseInput :label="$t('charger_name')" v-model="modelMaster.EMP_NM" readonly />
          </v-col>
          <v-col md="6" class="pt-0">
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" class="pt-0">
          <v-col md="2" class="pt-0">
            <BaseSelect :label="$t('ccy')" v-model="modelMaster.CCY_UNIT" :lstData="dataList.lstCurrency" item-text="NAME" item-value="CODE" />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseDatePicker :label="$t('etd')" v-model="modelMaster.ETD" default />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseDatePicker :label="$t('eta')" v-model="modelMaster.ETA" default />
          </v-col>
          <v-col md="6" class="pt-0">
            <BaseInput :label="$t('description')" v-model="modelMaster.DESCRIPTION" />
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" class="pt-0">
          <v-col md="1" class="pt-0" align="left">
            <v-row justify="begin" class="mr-1">
              <BaseButton btn_type="icon" :icon_type="isShowLeft ? 'left' : 'right'" :btn_text="isShowLeft ? $t('collapse') : $t('expand')" :disabled="isProcessing" @onclick="onShowLeft" />
            </v-row>
          </v-col>
          <v-col md="1" class="pt-0">
            <v-row justify="begin" class="mr-1">
              <BaseButton btn_type="icon" :icon_type="isShowHideCols ? 'eye_on' : 'eye_off'" :btn_text="isShowHideCols ? $t('hide_cols') : $t('show_cols')" :disabled="isProcessing" @onclick="onShowHideCols" />
            </v-row>
          </v-col>
          <v-col md="1" class="pt-0">
            <BaseInput :label="$t('items')" v-model="modelOthers.ITEMS" number="0" readonly />
          </v-col>
          <v-col md="1" class="pt-0">
            <BaseInput :label="$t('total_qty')" v-model="modelOthers.QTY" number="0" readonly />
          </v-col>
          <v-col md="8" class="pt-0">
            <v-row justify="end" class="mr-1">
              <BaseButton icon_type="new" :btn_text="$t('stock')" :disabled="isProcessing" @onclick="onClickButton('btnAddStock')" v-show="false" />
              <BaseButton icon_type="new" :btn_text="$t('free_item')" :disabled="isProcessing" @onclick="onClickButton('btnAddFreeItem')" />
              <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onClickButton('btnDeleteDetail')" />
              <BaseButton icon_type="undelete" :btn_text="$t('undelete')" :disabled="isProcessing" @onclick="onClickButton('btnUnDeleteDetail')" />
              <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onClickButton('btnSaveDetail')" />
            </v-row>
          </v-col>
        </v-row>
        <!-- Search Panel -->
        <v-row align="center" justify="center">
          <v-col md="12" class="pt-0">
            <DataGridView column-resizing-mode="widget" ref="grdDetail" sel_procedure="LG_SEL_4035010_3_NOCACHE" upd_procedure="LG_UPD_4035010_3" select_mode="MultipleHideBox" :auto_load="false" :max_height="limitHeightGrd2" @row-updated="onCheckUpdated" @setDataSource="onAfterLoad" :filter_paras="[modelMaster.PK]" :update_paras="[ 'PK', 'TLG_SA_SALEORDER_M_PK', 'SO_ITEM_NO', 'SEQ_NUM', 'TLG_KL_RF_DESIGN_MAP_PK', 'TLG_IT_ITEM_PK', 'ITEM_CODE', 'ITEM_NAME', 'ST_UOM', 'ST_ORD_QTY', 'UNIT_PRICE', 'ITEM_AMOUNT', 'ITEM_ETD', 'ITEM_ETA', 'DESCRIPTION' ]" :header="headerDetail" />
          </v-col>
        </v-row>

      </v-card>
    </v-col>
  </v-row>

  <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
  <alert-dialog ref="alertDialog"></alert-dialog>

  <freeitemdialog ref="refFreeItemDialog" @callBackData="callBackFreeItem"></freeitemdialog>

</v-container>
</template>

<script>
import moment from "moment";
import ConfirmDialog from '@/components/dialog/ConfirmDialog';
import AlertDialog from '@/components/dialog/AlertDialog';

import freeitemdialog from "@/components/dialog/FreeItemDialog";

export default {
  layout: "default",
  middleware: "user",

  components: {
    ConfirmDialog,
    AlertDialog,

    freeitemdialog
  },

  data: () => ({
    headerSearch: [],
    headerDetail: [],
    isPopYN: false,
    cols_right: 9,
    cols_left: 3,
    isShowLeft: true,
    isShowHideCols: false,

    dialogIsShow: false,

    dataList: {
      lstFactory: [],
      lstDestPort: [],
      lstCurrency: [],
      lstSlipType: [],
      lstStatus: [],
      lstOrderType: [],
      lstGDType: []
    },
    modelSearch: {
      P_FROM_DT: "",
      P_TO_DT: "",
      P_SEARCH_NO: "",
      P_ITEM: "",
      P_EMP_PK: "",
      P_EMP_YN: "Y",
      P_STATUS: "",
      P_FACTORY_PK: "",
      P_USER_PK: "",
    },
    modelMaster: {
      _rowstatus: "",
      PK: "",
      ORDER_DT: "",
      SLIP_NO: "",
      STATUS: "",
      TLG_PR_FACTORY_PK: "",
      PO_NO: "",
      EMP_PK: "",
      EMP_ID: "",
      EMP_NM: "",
      CCY_UNIT: "",
      ETD: "",
      ETA: "",
      DESCRIPTION: "",
      ORDER_TYPE_2: "",
      STATUS_CODE: ""
    },

    modelOthers: {
      QTY: 0,
      ITEMS: 0
    },

    objClick: "",
    isProcessing: false,

    dynamicHeader: [],
    codeLabel: "",
    nameLabel: "",
    dialogTitle: "",
    procedure: "",
    moreParas: null,
    autoSearch: false,
    action_dlg: "",

    cellDblClickgrdDetail: {},

  }),
  created() {
    this.onBodyInit();
    this.initHeader()
  },
  watch: {
    isShowLeft(val) {
      if (val) {
        this.cols_right = 9;
        this.cols_left = 3;
      } else {
        this.cols_right = 12;
        this.cols_left = 0;
      }
    },

  },

  computed: {

    limitHeightGrd1() {
      return this.windowHeight * 0.67
    },
    limitHeightGrd2() {
      return this.windowHeight * 0.67
    },
    user() {
      return this.$store.getters["auth/user"];
    },
    cwCommonParam() {
      return {
        ...this.$store.getters["auth/cwCommonParam"]
      }
    }
  },

  methods: {
    initHeader(){
      this.headerSearch = [
        { dataField: 'PK', caption: this.$t('pk'), allowEditing: false, visible: false },
        { dataField: 'SLIP_NO', caption: this.$t('slip_ref_no'), allowEditing: false },
        { dataField: 'ORDER_DT', caption: this.$t('date'), allowEditing: false, dataType: 'date' },
        { dataField: 'PO_NO', caption: this.$t('partner'), allowEditing: false },
        { dataField: 'STATUS', caption: this.$t('status'), allowEditing: false }
      ]
      this.headerDetail = [
        { dataField: 'PK', caption: 'pk', allowEditing: false, visible: false },
        { dataField: 'TLG_SA_SALEORDER_M_PK', caption: 'TLG_SA_SALEORDER_M_PK', allowEditing: false, visible: false },
        { dataField: 'SO_ITEM_NO', caption: this.$t('so_item_no'), allowEditing: true },
        { dataField: 'SEQ_NUM', caption: this.$t('seq'), allowEditing: true },
        { dataField: 'TLG_KL_RF_DESIGN_MAP_PK', caption: 'TLG_KL_RF_DESIGN_MAP_PK', allowEditing: false, visible: false },
        { dataField: 'TLG_IT_ITEM_PK', caption: 'TLG_IT_ITEM_PK', allowEditing: false, visible: false },
        { dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false },
        { dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false },
        { dataField: 'ST_UOM', caption: this.$t('item_uom'), allowEditing: false },
        { dataField: 'ST_ORD_QTY', caption: this.$t('item_qty'), allowEditing: true, formatFloat: 0 },
        { dataField: 'UNIT_PRICE', caption: this.$t('u_price'), allowEditing: true, formatFloat: 3 },
        { dataField: 'ITEM_AMOUNT', caption: this.$t('item_amt'), allowEditing: true, formatFloat: 2 },
        { dataField: 'ITEM_ETD', caption: this.$t('etd'), allowEditing: true, dataType: 'date' },
        { dataField: 'ITEM_ETA', caption: this.$t('eta'), allowEditing: true, dataType: 'date' },
        { dataField: 'DESCRIPTION', caption: this.$t('description'), allowEditing: true }
      ]
    },
    //==================================================================================
    async onBodyInit() {
      this.modelSearch.P_EMP_PK = this.user.THR_ABEMP_PK;
      this.modelSearch.P_USER_PK = this.user.PK;
      this.dataList.lstStatus = [
        { PK: '', TEXT: this.$t('all') },
        { PK: 1, TEXT: this.$t('save') },
        { PK: 2, TEXT: this.$t('submitted') },
        { PK: 3, TEXT: this.$t('approved') },
        { PK: 4, TEXT: this.$t('cancel') }
      ];
      this.dataList.lstOrderType = [
        { PK: 'IN', TEXT: this.$t('internal') },
        { PK: 'TR', TEXT: this.$t('tryout') },
        { PK: 'WE', TEXT: this.$t('po_Weekly') }
      ];
      this.dataList.lstFactory = await this._getFactoryByUsery(this.user.PK);
      //this.dataList.lstSlipType = await this._getCommonCodePar('LGIN0204', 'O70');

      let lstCommoncode = await this._getCommonCode2(['LGCM0100'], this.user.TCO_COMPANY_PK);
      this.dataList.lstCurrency = lstCommoncode[0];

      this.onAddNew_Master();
    },

    onChangeField(obj) {
      switch (obj) {
        case 'lstCompanySearch':
          this.$refs.grdSearch.loadData();
          this.onAddNew_Master();
          break;
      }
    },

    onAfterLoad() {
      //this.modelOthers.ITEMS = this.$refs.grdDetail.getDataSource().length;
      this.TotalAmount();
    },

    //==================================================================================

    //==================================================================================
    onShowHideCols() {
      this.isShowHideCols = !this.isShowHideCols;
      this.$refs.grdDetail.reRender();
    },
    //==================================================================================
    onShowLeft() {
      this.isShowLeft = !this.isShowLeft;
    },
    //==================================================================================

    onSaveValidate() {
      return true;
    },
    //========================================================
    onCellClickGrdSearch(_event) {
      this.modelMaster.PK = _event.data.PK;
      this.onUpdMaster("select");
    },

    onClickButton(obj) {
      if (obj != 'btnAgreeCF') {
        this.objClick = obj;
      }
      switch (obj) {
        case 'btnSearch':
          this.$refs.grdSearch.loadData();
          break;
        case 'btnAddNewMaster':
          this.onAddNew_Master();
          break;
        case 'btnSaveMaster':
          if (this.onSaveValidate()) {
            let action = "";
            if (!this._hasValue(this.modelMaster.PK)) {
              action = "insert";
            } else {
              action = "update";
            }
            this.onUpdMaster(action);
          }
          break;
        case 'btnDelMaster':
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_delete"), "warning");
          break;

        case 'btnSubmit':
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_submit"));
          break;
        case "btnCancel":
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_cancel"), "warning");
          break;

        case 'btnAddFreeItem':
          this.$refs.refFreeItemDialog.dialogIsShow = true;
          this.$refs.refFreeItemDialog.dataGrid1 = [];
          this.$refs.refFreeItemDialog.dataGrid2 = [];
          break;
          break;

        case "btnDeleteDetail":
          this.objClick = "btnDeleteDetail";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_delete"), "warning");
          break;
        case "btnUnDeleteDetail":
          this.$refs.grdDetail.unDeleteRows();
          break;
        case "btnSaveDetail":
          if (!this._hasValue(this.modelMaster.PK)) {
            this.$refs.alertDialog.showAlert("warning", "warning", "please_save_master_first");
          } else {
            this.$refs.grdDetail.saveData();
          }
          break;
        case 'btnPrint':
          this.onReport();
          break;

        case "btnAgreeCF":
          switch (this.objClick) {

            case "btnSaveMaster":
              let action = "";
              if (!this._hasValue(this.modelMaster.PK)) { action = "insert"; } else { action = "update"; }
              this.onUpdMaster(action);
              break;
            case "btnDelMaster":
              this.onUpdMaster("delete");
              break;
            case "btnDeleteDetail":
              this.$refs.grdDetail.deleteRows();
              break;
            case "btnSubmit":
              this.onProcess("CONFIRM");
              break;
            case "btnCancel":
              this.onProcess("CANCEL");
              break;
          }
      }
    },

    /*NOTE: */
    async onSubmit(action) {
      const dso = {
        type: "process",
        updpro: "LG_PRO_4035010_1",
        para: [action, this.modelMaster.PK],
      };
      let row = await this._dsoCall(dso, action, false);
      console.log(row);
      if (row) {
        this.showNotification("success", "Information", this.$t(row[0].RTN_MESS));
        this.onUpdMaster("select");
      }
    },

    onProcess(action) {
      this.onSubmit(action)
    },

    //==============
    onAddNew_Master() {
      this.modelMaster.PK = "";
      this.modelMaster.ORDER_DT = this._CurrentDate("");
      this.modelMaster.SLIP_NO = "***New Voucher***";
      this.modelMaster.STATUS = "NEW";
      this.modelMaster.TLG_PR_FACTORY_PK = this.modelSearch.P_FACTORY_PK;
      this.modelMaster.PO_NO = "";
      this.modelMaster.EMP_PK = this.user.THR_ABEMP_PK;
      this.modelMaster.EMP_ID = this.user.EMP_ID;
      this.modelMaster.EMP_NM = this.user.USER_NAME;
      //this.modelMaster.CCY_UNIT = ""; 
      this.modelMaster.ETD = this._CurrentDate("");
      this.modelMaster.ETA = this._CurrentDate("");
      this.modelMaster.DESCRIPTION = "";
      //this.modelMaster.ORDER_TYPE_2 = "";            
      this.modelMaster.STATUS_CODE = "0";
      this.modelMaster.TOTAL_AMOUNT = "0";

      try {
        this.$refs.grdDetail.Clear();
      } catch {}
    },

    async onUpdMaster(p_action) {
      let v_masterPK = this.modelMaster.PK;
      this.modelMaster._rowstatus = p_action.toString().toUpperCase();
      const dso = {
        type: "control",
        selpro: "LG_SEL_4035010_2_NOCACHE",
        updpro: "LG_UPD_4035010_2",
        para: [this.modelMaster.PK],
        elname: [ '_rowstatus', 'PK', 'ORDER_DT', 'SLIP_NO', 'STATUS', 'TLG_PR_FACTORY_PK', 'PO_NO', 'EMP_PK', 'EMP_ID', 'EMP_NM', 'CCY_UNIT', 'ETD', 'ETA', 'DESCRIPTION', 'ORDER_TYPE_2' ],
        data: this.modelMaster,
      };
      let rows = await this._dsoCall(dso, p_action, false);
      if (rows) {
        if (p_action == "delete") {
          this.onAddNew_Master();
          let index_grid_left = this.$refs.grdSearch.getDataSource().map(function (e) {
            return e.PK;
          }).indexOf(v_masterPK);
          if (index_grid_left > -1) {
            this.$refs.grdSearch.getDataSource().splice(index_grid_left, 1);
          }
        } else {
          this.modelMaster = {
            ...rows
          };
          if (p_action == 'update' || p_action == 'insert') {
            let newPK = this.modelMaster.PK;
            this.$refs.grdDetail.setValueColumnIfNull("TLG_SA_SALEORDER_M_PK", newPK);
            for (let i = 0; i < this.$refs.grdDetail.getDataSource().length; i++) {
              let seq = this.$refs.grdDetail.getDataSource()[i].SEQ_NUM;
              this.$refs.grdDetail.getDataSource()[i].SO_ITEM_NO = this.modelMaster.SLIP_NO + "-" + seq;
            }
            this.$refs.grdDetail.saveData();
          } else if (p_action == "select") {
            this.$refs.grdDetail.loadData();
          }
        }
      }
    },

    //===============================
    callBackFreeItem(objData) {
      if (objData) {
        objData.forEach((item) => {
          let insertRow = {};
          let seq = this.onLpad(
            this.$refs.grdDetail.getDataSource().length + 1,
            5
          );

          insertRow.PK = this._uniqueID();
          insertRow.TLG_SA_SALEORDER_M_PK = this.modelMaster.PK;
          if (this.modelMaster.STATUS_CODE != "0") {
            insertRow.SO_ITEM_NO = this.modelMaster.SLIP_NO + "-" + seq;
          }
          insertRow.SEQ_NUM = seq;
          insertRow.TLG_IT_ITEM_PK = item.TLG_IT_ITEM_PK;
          insertRow.ITEM_CODE = item.ITEM_CODE;
          insertRow.ITEM_NAME = item.ITEM_NAME;
          insertRow.ST_UOM = item.UOM;
          insertRow.ST_ORD_QTY = 1;
          insertRow.UNIT_PRICE = item.SALE_PRICE;
          insertRow.ITEM_AMOUNT = item.SALE_PRICE;
          insertRow.ITEM_ETD = this.modelMaster.ETD;
          insertRow.ITEM_ETA = this.modelMaster.ETA;
          insertRow._rowstatus = "i";
          this.$refs.grdDetail.addRowStruct(insertRow);
          //'PK','TLG_SA_SALEORDER_M_PK','SO_ITEM_NO','SEQ_NUM','TLG_KL_RF_DESIGN_MAP_PK','TLG_IT_ITEM_PK','ITEM_CODE','ITEM_NAME','ST_UOM','ST_ORD_QTY','UNIT_PRICE','ITEM_AMOUNT','ITEM_ETD','ITEM_ETA','DESCRIPTION'

        });
      }
    },

    onLpad(xval) {
      var l_result;
      if (xval < 10) {
        l_result = "000" + xval + "0";
      } else if (xval < 100) {
        l_result = "00" + xval + "0";
      } else if (xval < 1000) {
        l_result = "0" + xval + "0";
      }
      return l_result;
    },
    onCheckUpdated(e, colName) {
      if (!this.isPopYN) {
        this.InputProcess(e.data, colName);
      }
    },
    InputProcess(item, col) {
      var dAmount = 0,
        dTotalAmount = 0,
        dQuantiy = 0;
      if (col == "ST_ORD_QTY" || col == "UNIT_PRICE") {
        dQuantiy = Number(item.ST_ORD_QTY);
        if (dQuantiy < 0) {
          this.$refs.alertDialog.showAlert("error", "Error", this.$t("value_must_greater_than_zero"));
          item.ST_ORD_QTY = "";
        }
        dAmount = Number(item.ST_ORD_QTY) * Number(item.UNIT_PRICE);

        item.ITEM_AMOUNT = dAmount;
      }
      this.TotalAmount();
    },

    //====================================================
    TotalAmount() {
      //---------CALCULATE AMOUNT---------------- 
      let sumAmount = 0;

      for (let i = 0; i < this.$refs.grdDetail.getDataSource().length; i++) {
        sumAmount = sumAmount + Number(this.$refs.grdDetail.getDataSource()[i].ST_ORD_QTY);
      }

      this.modelOthers.QTY = sumAmount;
      this.modelOthers.ITEMS = this.$refs.grdDetail.getDataSource().length;
    },

    //====================================================

    /*NOTE: */

  }
};
</script>
