<template>
<v-container fluid class="pa-0" v-resize="onResize">
  <v-row no-gutters>
    <v-col :md="cols_left" class="clsLeft pa-0" v-show="this.isShowLeft">
      <v-card class="pa-2 pt-0">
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
            <BaseSelect :label="$t('company')" v-model="modelSearch.P_COMPANY_PK" :lstData="dataList.lstCompany" item-text="TEXT" item-value="PK" @change="onChangeField('lstCompanySearch')" />
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" class="pt-0">
          <v-col md="12" class="pt-0">
            <BaseSelect :label="$t('warehouse')" v-model="modelSearch.P_WH_PK" :lstData="dataList.lstWH_Search" item-text="TEXT" item-value="PK" />
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" class="pt-0">
          <v-col md="12" class="pt-0">
            <BaseInput :label="$t('item')" v-model="modelSearch.P_ITEM" />
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" class="pt-0">
          <v-col md="8" class="pt-0">
            <BaseInput :label="$t('partner_no')" v-model="modelSearch.P_SEARCH_NO" />
          </v-col>
          <v-col md="4" class="pt-0">
            <BaseCheckbox :label="$t('user_yn')" true-value="Y" false-value="N" v-model="modelSearch.P_EMP_YN" />
          </v-col>
        </v-row>

        <v-row>
          <v-col md="12" class="pt-0">
            <DataGridView column-resizing-mode="widget" ref="grdSearch" sel_procedure="LG_SEL_5020011_NOCACHE" upd_procedure="" select_mode="Single" :auto_load="false" :max_height="limitHeightGrd1" @cellClick="onCellClickGrdSearch" :filter_paras="[ modelSearch.P_FROM_DT, modelSearch.P_TO_DT, modelSearch.P_WH_PK, modelSearch.P_SEARCH_NO, modelSearch.P_ITEM, modelSearch.P_EMP_PK, modelSearch.P_EMP_YN, modelSearch.P_COMPANY_PK, modelSearch.P_USER_PK ]" :update_paras="[]" :header="headerSearch" />
          </v-col>
        </v-row>
      </v-card>
    </v-col>
    <v-col :md="cols_right" class="pa-0">
      <v-card class="pa-2 pt-0">
        <v-row align="center" justify="space-between" class="pt-3">
          <v-col md="4" class="pt-0">
            <BaseInput :label="$t('slip_no')" v-model="modelMaster.SLIP_NO" readonly />
          </v-col>

          <v-col md="2" class="pt-0">
            <BaseDatePicker :label="$t('slip_date')" v-model="modelMaster.RTN_DATE" default />
          </v-col>

          <v-col class="pt-0" md="2" align="center">
            <b style="color:red; ">{{ this.modelMaster.STATUS }}</b>
          </v-col>

          <v-col md="4" class="pt-0">
            <v-row justify="end" class="mr-1">
              <BaseButton icon_type="submit" :btn_text="$t('submit')" :disabled="!(modelMaster.STATUS_CODE == '1')" @onclick="onClickButton('btnSubmit')" />
              <BaseButton icon_type="new" :btn_text="$t('new')" :disabled="isProcessing" @onclick="onClickButton('btnAddNewMaster')" />
              <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onClickButton('btnDelMaster')" />
              <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onClickButton('btnSaveMaster')" />
            </v-row>
          </v-col>

        </v-row>

        <v-row align="center" justify="space-between" class="pt-0">
          <v-col md="4" class="pt-0">
            <BaseInput :label="$t('ref_no')" v-model="modelMaster.REF_NO" />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseSelect :label="$t('SLIP_TYPE')" v-model="modelMaster.SLIP_TYPE" :lstData="dataList.lstOutType" item-text="NAME" item-value="CODE" />
          </v-col>
          <v-col md="6" class="pt-0">
            <BaseInput :label="$t('charger_name')" v-model="modelMaster.CHARGER_NM" readonly />
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" class="pt-0">
          <v-col md="6" class="pt-0">
            <BaseSelect :label="$t('warehouse')" v-model="modelMaster.RTN_WH_PK" :lstData="dataList.lstWH_Entry" item-text="TEXT" item-value="PK" />
          </v-col>
          <v-col md="6" class="pt-0">
            <BaseInput :label="$t('customer')" v-model="modelMaster.PARTNER_NAME" readonly>
              <template v-slot:append>
                <BaseButton icon_type="find" onlyIcon @onclick="onClickLabel('DELI_TO')" />
              </template>
            </BaseInput>
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" class="pt-0">
          <v-col md="2" class="pt-0">
            <BaseSelect :label="$t('ccy')" v-model="modelMaster.TR_CCY" :lstData="dataList.lstCurrency" item-text="NAME" item-value="CODE" />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseInput :label="$t('ex_rate')" v-model="modelMaster.EX_RATE" number="0" />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseInput :label="$t('total_amt')" v-model="modelMaster.TOTAL_AMOUNT" number="0" readonly />
          </v-col>
          <v-col md="6" class="pt-0">
            <BaseInput :label="$t('remark')" v-model="modelMaster.DESCRIPTION" />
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
          <v-col md="2" class="pt-0">
            <BaseInput :label="$t('total_qty')" v-model="modelMaster.TOTAL_QTY" number="0" readonly />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseCheckbox :label="$t('auto_cal')" true-value="Y" false-value="N" v-model="modelOthers.CHK_AUTO" />
          </v-col>
          <v-col md="2" class="pt-0">
            <v-row justify="end" class="mr-1">
              <BaseButton icon_type="popup" :btn_text="$t('return_type')" :disabled="isProcessing" @onclick="onClickLabel('RTN_TYPE')" />
            </v-row>
          </v-col>
          <v-col md="4" class="pt-0">
            <v-row justify="end" class="mr-1">
              <BaseButton icon_type="new" :btn_text="$t('gd_entry')" :disabled="isProcessing" @onclick="onClickButton('btnAddGDEntry')" />
              <BaseButton icon_type="undelete" :btn_text="$t('undelete')" :disabled="isProcessing" @onclick="onClickButton('btnUnDeleteDetail')" />
              <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onClickButton('btnDeleteDetail')" />
            </v-row>
          </v-col>
        </v-row>
        <!-- Search Panel -->
        <v-row align="center" justify="center" class="pt-0">
          <v-col md="12" class="pt-0">
            <DataGridView column-resizing-mode="widget" ref="grdDetail" sel_procedure="LG_SEL_5020011_2_NOCACHE" upd_procedure="LG_UPD_5020011_2" select_mode="Single" :auto_load="false" :max_height="limitHeightGrd2" @row-updated="onCheckUpdated" @setDataSource="onAfterLoad" @cellDblClick="onCellDbClick" :filter_paras="[modelMaster.PK]" :update_paras="[ 'PK', 'SEQ', 'REF_NO', 'REQ_ITEM_PK', 'REQ_ITEM_CODE', 'REQ_ITEM_NAME', 'RTN_ITEM_PK', 'RTN_ITEM_CODE', 'RTN_ITEM_NAME', 'REQ_QTY', 'REQ_UOM', 'RTN_QTY', 'RTN_UOM', 'UNIT_PRICE', 'ITEM_AMOUNT', 'VAT_RATE', 'VAT_AMOUNT', 'TOTAL_AMOUNT', 'LOT_NO', 'PO_NO', 'GRADE', 'WH_PK', 'WH_NAME', 'LOC_NAME', 'RTN_TYPE', 'DESCRIPTION', 'TLG_GD_RETURN_M_PK', 'TLG_SA_SALEORDER_D_PK', 'TLG_GD_OUTGO_D_PK', 'TLG_SA_SALEORDER_M_PK', 'TLG_IN_WHLOC_PK' ]" :header="headerDetail" />
          </v-col>
        </v-row>

      </v-card>
    </v-col>
  </v-row>

  <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
  <alert-dialog ref="alertDialog"></alert-dialog>
  <partnerdialog ref="delitoDialog" @callBackData="mappingPartner" />
  <logistic-code-dialog ref="refLogisticCode" @callBackData="callBackLogisticCode" />
  <gdentry ref="refGDEntry" @callBackData="callBackGDEntry"> </gdentry>

  <lgmapbarcodedialog01 ref="refLGMapBarcodeDialog01" @callBackData="callBackMapBarcode" />

</v-container>
</template>

<script>
import ConfirmDialog from '@/components/dialog/ConfirmDialog'
import AlertDialog from '@/components/dialog/AlertDialog'
import LogisticCodeDialog from '@/components/dialog/CommonCodeDialog'
import gdentry from "@/pages/50/20/5020011_pop01";

import lgmapbarcodedialog01 from "@/components/dialog/LGMapBarcodeDialog01";

export default {
  layout: "default",
  middleware: "user",

  components: {
    ConfirmDialog,
    AlertDialog,
    LogisticCodeDialog,
    gdentry,
    employeedialog: () => import("@/components/dialog/EmployeeDialog"),
    partnerdialog: () => import("@/components/dialog/PartnerDialogAll"),
    lgmapbarcodedialog01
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
      lstCompany: [],
      lstDestPort: [],
      lstCurrency: [],
      lstOutType: [],
      lstWH_Search: [],
      lstWH_Entry: [],
      lstReturnType: []
    },
    modelSearch: {
      P_FROM_DT: "",
      P_TO_DT: "",
      P_SEARCH_NO: "",
      P_ITEM: "",
      P_EMP_PK: "",
      P_EMP_YN: "Y",
      P_WH_PK: "",
      P_COMPANY_PK: "",
      P_USER_PK: "",
    },
    modelMaster: {
      _rowstatus: "",
      PK: "",
      SLIP_NO: "",
      RTN_DATE: "",
      STATUS: "",
      REF_NO: "",
      CHARGER_PK: "",
      CHARGER_NM: "",
      RTN_WH_PK: "",
      CUST_PK: "",
      PARTNER_NAME: "",
      TOTAL_AMOUNT: "",
      TR_CCY: "",
      EX_RATE: "",
      DESCRIPTION: "",
      SLIP_TYPE: "",
      TCO_COMPANY_PK: "",
      TOTAL_QTY: "",
      STATUS_CODE: ""
    },

    modelOthers: {
      QTY: 0,
      ITEMS: 0,
      CHK_AUTO: 'Y'
    },

    objClick: "",
    selectedDetail_PK: "",
    deleteProps1: [],
    isProcessing: false,
    selectionMode: 'multiple',

    gw_btnFreeItem: {
      disabled: false,
      visibled: true
    },
    gw_btnSO: {
      disabled: false,
      visibled: true
    },

    actionDialog: false,
    actionProcess: '',

    formIsValid: undefined,

    resultList: [],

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
      return this.windowHeight * 0.63
    },
    limitHeightGrd2() {
      return this.windowHeight * 0.63
    },
    user() {
      return this.$store.getters["auth/user"];
    }
  },

  methods: {
    initHeader(){
      this.headerSearch = [
        { dataField: 'PK', caption: this.$t('pk'), allowEditing: false, visible: false },
        { dataField: 'STATUS', caption: this.$t('status'), allowEditing: false },
        { dataField: 'SLIP_NO', caption: this.$t('slip_ref_no'), allowEditing: false },
        { dataField: 'RTN_DATE', caption: this.$t('date'), allowEditing: false, dataType: 'date' },
        { dataField: 'PARTNER_NAME', caption: this.$t('partner'), allowEditing: false }
      ]
      this.headerDetail = [
        { dataField: 'PK', caption: 'pk', allowEditing: false, visible: false },
        { dataField: 'SEQ', caption: this.$t('seq'), allowEditing: false },
        { dataField: 'REF_NO', caption: this.$t('ref_no'), allowEditing: true },
        { dataField: 'REQ_ITEM_PK', caption: '_req_item_pk', allowEditing: false, visible: false },
        { dataField: 'REQ_ITEM_CODE', caption: this.$t('req_item_code'), allowEditing: false, visible: this.isShowHideCols },
        { dataField: 'REQ_ITEM_NAME', caption: this.$t('req_item_name'), allowEditing: false, visible: this.isShowHideCols },
        { dataField: 'RTN_ITEM_PK', caption: '_rtn_item_pk', allowEditing: false, visible: false },
        { dataField: 'RTN_ITEM_CODE', caption: this.$t('rtn_item_code'), allowEditing: false },
        { dataField: 'RTN_ITEM_NAME', caption: this.$t('rtn_item_name'), allowEditing: false },
        { dataField: 'ITEM_BC', caption: this.$t('item_bc'), allowEditing: false, formatFloat: 0 },
        { dataField: 'REQ_QTY', caption: this.$t('req_qty'), allowEditing: false, visible: this.isShowHideCols },
        { dataField: 'REQ_UOM', caption: this.$t('req_uom'), allowEditing: false, visible: this.isShowHideCols },
        { dataField: 'RTN_QTY', caption: this.$t('rtn_qty'), allowEditing: true, formatFloat: 2 },
        { dataField: 'RTN_UOM', caption: this.$t('rtn_uom'), allowEditing: false },
        { dataField: 'UNIT_PRICE', caption: this.$t('u_price'), allowEditing: true, formatFloat: 3, visible: this.isShowHideCols },
        { dataField: 'ITEM_AMOUNT', caption: this.$t('item_amt'), allowEditing: true, formatFloat: 2, visible: this.isShowHideCols },
        { dataField: 'VAT_RATE', caption: this.$t('tax_rate'), allowEditing: true, formatFloat: 0, visible: this.isShowHideCols },
        { dataField: 'VAT_AMOUNT', caption: this.$t('tax_amt'), allowEditing: true, formatFloat: 2, visible: this.isShowHideCols },
        { dataField: 'TOTAL_AMOUNT', caption: this.$t('total_amt'), allowEditing: false, formatFloat: 2, visible: this.isShowHideCols },
        { dataField: 'LOT_NO', caption: this.$t('lot_no'), allowEditing: true },
        { dataField: 'PO_NO', caption: this.$t('po_no'), allowEditing: false },
        { dataField: 'GRADE', caption: this.$t('grade'), allowEditing: false },
        { dataField: 'WH_PK', caption: '_wh_pk', allowEditing: false, visible: false },
        { dataField: 'WH_NAME', caption: this.$t('wh_name'), allowEditing: false },
        {
          dataField: 'RTN_TYPE', caption: this.$t('rtn_type'), allowEditing: true,
          lookup: { dataSource: this.dataList.lstReturnType, displayExpr: 'NAME', valueExpr: 'CODE', }
        },
        { dataField: 'LOC_NAME', caption: this.$t('location'), allowEditing: false },
        { dataField: 'DESCRIPTION', caption: this.$t('remark'), allowEditing: true },
        { dataField: 'TLG_GD_RETURN_M_PK', caption: '_master_pk', allowEditing: false, visible: false },
        { dataField: 'TLG_SA_SALEORDER_D_PK', caption: '_so_d_pk', allowEditing: false, visible: false },
        { dataField: 'TLG_GD_OUTGO_D_PK', caption: 'TLG_GD_OUTGO_D_PK', allowEditing: false, visible: false },
        { dataField: 'TLG_SA_SALEORDER_M_PK', caption: '_tlg_sa_saleorder_m_pk', allowEditing: false, visible: false },
        { dataField: 'TLG_IN_WHLOC_PK', caption: '_loc_pk', allowEditing: false, visible: false },
      ]
    },
    //==================================================================================
    async onBodyInit() {
      this.modelSearch.P_EMP_PK = this.user.THR_ABEMP_PK;
      this.modelSearch.P_USER_PK = this.user.PK;
      this.dataList.lstCompany = await this._getCompanyByUser2(this.user.PK);
      this.dataList.lstOutType = await this._getCommonCodePar('LGIN0204', 'I100');

      //this.dataList.lstReport = await this._getCommonCodePar('LGCM0050', 'dscd00050');
      let lstCommoncode = await this._getCommonCode2(['LGCM0100', 'LGSA7010'], this.user.TCO_COMPANY_PK);
      this.dataList.lstCurrency = lstCommoncode[0];
      this.dataList.lstReturnType = lstCommoncode[1];
      this.dataList.lstReturnType.unshift({
        CODE: "",
        NAME: ""
      });
      this.onAddNew_Master();
      // this.dataList.lstDestPortType.unshift({CODE: "", NAME: this.$t('all')});
    },

    async getWH() {
      this.dataList.lstWH_Search = await this._getWarehouseLG("", this.user.PK, "FROM_WH", "", this.modelSearch.P_COMPANY_PK);
      this.dataList.lstWH_Search.unshift({
        PK: "",
        TEXT: this.$t('all')
      });
      this.dataList.lstWH_Entry = [...this.dataList.lstWH_Search];
    },

    onChangeField(obj) {
      switch (obj) {
        case 'lstCompanySearch':
          this.getWH();
          this.onAddNew_Master();
          break;
      }
    },

    onAfterLoad() {
      this.modelOthers.ITEMS = this.$refs.grdDetail.getDataSource().length;
    },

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
    onCellDbClick(_event) {
      switch (_event.column.dataField) {
        case 'ITEM_BC':
          if (!this._hasValue(_event.data.PK)) {
            this.$refs.alertDialog.showAlert("warning", "Error", "please_save_detail_first");
            return;
          }

          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_TABLE_MASTER_PK = this.modelMaster.PK;
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_TABLE_DETAIL_PK = _event.data.PK;
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_TABLE_MASTER_NM = "TLG_GD_RETURN_M";
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_TABLE_DETAIL_NM = "TLG_GD_RETURN_D";
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_ITEM_PK = _event.data.RTN_ITEM_PK;
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_WH_PK = this._hasValue(_event.data.WH_PK) ? _event.data.WH_PK : this.modelMaster.RTN_WH_PK;
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_LOC_PK = _event.data.TLG_IN_WHLOC_PK;
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_LOT_NO = _event.data.LOT_NO;
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_PO_NO = _event.data.PO_NO;
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_TYPE = "IN";

          this.$refs.refLGMapBarcodeDialog01.dialogIsShow = true;

          break;
      }
    },

    callBackMapBarcode(obj) {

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

    onClickLabel(obj) {
      if (this.isPopYN) {
        return
      }
      this.objClick = obj;
      switch (obj) {
        case 'DELI_TO':
          this.$refs.delitoDialog.dialogIsShow = true;
          break;
        case 'RTN_TYPE':
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.editable = true;
          this.$refs.refLogisticCode.parentcode = "LGSA7010";
          break;
      }
    },

    mappingPartner(item) {
      if (item) {
        switch (this.objClick) {
          case 'DELI_TO':
            this.modelMaster.CUST_PK = item.PK;
            this.modelMaster.PARTNER_NAME = item.PARTNER_ID + " - " + item.PARTNER_NAME;
            break;
        }
      }
    },

    callBackLogisticCode(obj) {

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
          this.submitType = "SUBMIT";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_submit"));
          break;
        case "btnCancel":
          this.submitType = "CANCEL";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_cancel"), "warning");
          break;
        case 'btnAddFreeItem':
          this.onAddFreeItem();
          break;
        case 'btnAddGDEntry':
          this.onAddGDEntry();
          break;
        case "btnDeleteDetail":
          this.objClick = "btnDeleteDetail";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_delete"), "warning");
          break;
        case "btnUnDeleteDetail":
          this.$refs.grdDetail.unDeleteRows();
          break;
        case 'btnPrint':
          this.onReport();
          break;

        case "btnAgreeCF":
          switch (this.objClick) {
            case "btnSaveMaster":
              let action = "";
              if (!this._hasValue(this.modelMaster.PK)) {
                action = "insert";
              } else {
                action = "update";
              }
              this.onUpdMaster(action);
              break;
            case "btnDelMaster":
              this.onUpdMaster("delete");
              break;
            case "btnDeleteDetail":
              this.$refs.grdDetail.deleteRows();
              break;
            case "btnSubmit":
              this.onProcess("SUBMIT");
              // break; 
              // case "btnCancel":
              //   this.onProcess("CANCEL");
              // break;             
          }
      }
    },
    /*NOTE: */
    async onSubmit(action) {
      const dso = {
        type: "process",
        updpro: "LG_PRO_5020011",
        para: [this.modelMaster.PK],
      };
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.showNotification("success", "Information", this.$t("success"));
        this.onUpdMaster("select");
      }
    },

    onProcess() {
      if (this.objClick === 'btnSubmit') {
        this.onSubmit("SUBMIT")
      }

    },

    //==============
    onAddNew_Master() {
      this.modelMaster.PK = "";
      this.modelMaster.SLIP_NO = "***New Voucher***";
      this.modelMaster.RTN_DATE = this._CurrentDate("");
      this.modelMaster.STATUS = "NEW";
      this.modelMaster.REF_NO = "";
      this.modelMaster.CHARGER_PK = this.user.THR_ABEMP_PK;
      this.modelMaster.CHARGER_NM = this.user.USER_NAME;
      this.modelMaster.CUST_PK = "";
      this.modelMaster.PARTNER_NAME = "";
      this.modelMaster.TOTAL_AMOUNT = "0";
      // this.modelMaster.TR_CCY = ""; 
      // this.modelMaster.EX_RATE = ""; 
      this.modelMaster.DESCRIPTION = "";
      // this.modelMaster.SLIP_TYPE = ""; 
      this.modelMaster.TCO_COMPANY_PK = this.modelSearch.P_COMPANY_PK;
      this.modelMaster.TOTAL_QTY = "0";
      this.modelMaster.STATUS_CODE = "0";
      try {
        this.$refs.grdDetail.Clear();
      } catch {}
    },

    async onUpdMaster(p_action) {
      let v_masterPK = this.modelMaster.PK;
      this.modelMaster._rowstatus = p_action.toString().toUpperCase();
      const dso = {
        type: "control",
        selpro: "LG_SEL_5020011_1_NOCACHE",
        updpro: "LG_UPD_5020011_1",
        para: [this.modelMaster.PK],
        elname: [
          '_rowstatus', 'PK', 'SLIP_NO', 'RTN_DATE', 'STATUS', 'REF_NO', 'CHARGER_PK', 'CHARGER_NM', 'RTN_WH_PK', 'CUST_PK', 'PARTNER_NAME',
          'TOTAL_AMOUNT', 'TR_CCY', 'EX_RATE', 'DESCRIPTION', 'SLIP_TYPE', 'TCO_COMPANY_PK'
        ],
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
            this.$refs.grdDetail.setValueColumnIfNull("TLG_GD_RETURN_M_PK", newPK);
            this.$refs.grdDetail.saveData();
          } else if (p_action == "select") {
            this.$refs.grdDetail.loadData();
          }
        }
      }
    },

    onAddGDEntry() {
      this.$refs.refGDEntry.modelMaster.TCO_COMPANY_PK = this.modelSearch.P_COMPANY_PK;
      this.$refs.refGDEntry.dialogIsShow = true;
    },

    //============================================================
    callBackGDEntry(objData) {

      if (objData) {
        objData.forEach(item => {
          let insertRow = {};

          insertRow.PK = "";
          insertRow.SEQ = (this.$refs.grdDetail.getDataSource().length + 1);
          insertRow.REF_NO = item.REF_NO;
          insertRow.REQ_ITEM_PK = item.OUT_ITEM_PK;
          insertRow.REQ_ITEM_CODE = item.OUT_ITEM_CODE;
          insertRow.REQ_ITEM_NAME = item.OUT_ITEM_NAME;
          insertRow.RTN_ITEM_PK = item.OUT_ITEM_PK;
          insertRow.RTN_ITEM_CODE = item.OUT_ITEM_CODE;
          insertRow.RTN_ITEM_NAME = item.OUT_ITEM_NAME;
          insertRow.REQ_QTY = item.OUT_QTY;
          insertRow.REQ_UOM = item.OUT_UOM;
          insertRow.RTN_QTY = item.OUT_QTY;
          insertRow.RTN_UOM = item.OUT_UOM;

          insertRow.UNIT_PRICE = item.UNIT_PRICE;
          insertRow.ITEM_AMOUNT = item.ITEM_AMOUNT;
          insertRow.VAT_RATE = item.VAT_RATE;
          insertRow.VAT_AMOUNT = item.VAT_AMOUNT;
          insertRow.TOTAL_AMOUNT = item.TOTAL_AMOUNT;
          insertRow.LOT_NO = item.LOT_NO;
          insertRow.PO_NO = item.PO_NO;
          insertRow.GRADE = item.GRADE;
          insertRow.WH_PK = item.WH_PK;
          insertRow.WH_NAME = item.WH_NAME;
          insertRow.RTN_TYPE = "";
          insertRow.LOC_NAME = item.LOC_NAME;
          insertRow.DESCRIPTION = item.DESCRIPTION;
          insertRow.TLG_GD_RETURN_M_PK = this.modelMaster.PK;
          insertRow.TLG_SA_SALEORDER_D_PK = item.TLG_SA_SALEORDER_D_PK;
          insertRow.TLG_GD_OUTGO_D_PK = item.PK;
          insertRow.TLG_SA_SALEORDER_M_PK = item.TLG_SA_SALEORDER_M_PK;
          insertRow.TLG_IN_WHLOC_PK = item.TLG_IN_WHLOC_PK;

          this.$refs.grdDetail.addRowStruct(insertRow);
        });

        if (this._hasValue(this.modelMaster.REF_NO)) {
          this.modelMaster.REF_NO = this.modelMaster.REF_NO + "," + this.$refs.refGDEntry.modelMaster.SLIP_NO;
        } else {
          this.modelMaster.REF_NO = this.$refs.refGDEntry.modelMaster.SLIP_NO;
        }
        //this.modelMaster.SLIP_TYPE = this.$refs.refGDEntry.modelMaster.OUT_TYPE;   
        this.modelMaster.CUST_PK = this.$refs.refGDEntry.modelMaster.CUST_PK;
        this.modelMaster.PARTNER_NAME = this.$refs.refGDEntry.modelMaster.PARTNER_NAME;
        this.modelMaster.RTN_WH_PK = this.$refs.refGDEntry.modelMaster.OUT_WH_PK;
        this.modelMaster.TR_CCY = this.$refs.refGDEntry.modelMaster.TR_CCY;
        this.modelMaster.EX_RATE = this.$refs.refGDEntry.modelMaster.EX_RATE;

      }
      this.$refs.refGDEntry.dialogIsShow = false;
    },

    onCheckUpdated(e, colName) {
      if (!this.isPopYN) {
        this.InputProcess(e.data, colName);
      }
    },
    InputProcess_old(item, col) {
      var dAmount = 0,
        dTotalAmount = 0,
        dQuantiy = 0;
      if (col == "RTN_QTY" || col == "UNIT_PRICE") {
        dQuantiy = Number(item.RTN_QTY);
        if (dQuantiy < 0) {
          this.$refs.alertDialog.showAlert("error", "Error", this.$t("value_must_greater_than_zero"));
          item.RTN_QTY = "";
        }
        dAmount = Number(item.RTN_QTY) * Number(item.UNIT_PRICE);

        item.ITEM_AMOUNT = dAmount;
      }

    },
    InputProcess(item, col) {
      //----------------------Calculate Amount -----
      if (this.modelOthers.CHK_AUTO == 'Y') {
        if (col == "RTN_QTY" || col == "UNIT_PRICE" || col == "VAT_RATE") {
          let dQuantiy = Number(item.RTN_QTY);
          let dPrice = Number(item.UNIT_PRICE);
          let dAmount = dQuantiy * dPrice;
          let dVATAmount = dAmount * Number(item.VAT_RATE) / 100;
          let dTotalAmount = dAmount + dVATAmount;
          item.ITEM_AMOUNT = dAmount;
          item.VAT_AMOUNT = dVATAmount;
          item.TOTAL_AMOUNT = dTotalAmount;
        } else if (col == "ITEM_AMOUNT") {
          let dVATAmount = Number(item.ITEM_AMOUNT) * Number(item.VAT_RATE) / 100;
          let dTotalAmount = Number(item.ITEM_AMOUNT) + dVATAmount;
          item.VAT_AMOUNT = dVATAmount;
          item.TOTAL_AMOUNT = dTotalAmount;
        } else if (col == "VAT_AMOUNT") {
          let dTotalAmount = Number(item.ITEM_AMOUNT) + Number(item.VAT_AMOUNT);
          item.TOTAL_AMOUNT = dTotalAmount;
        }

        this.TotalAmount();
      }

    },
    //====================================================
    TotalAmount() {
      //---------CALCULATE AMOUNT---------------- 
      let sumAmount = 0;
      let sumQty = 0;

      for (let i = 0; i < this.$refs.grdDetail.getDataSource().length; i++) {
        sumAmount = sumAmount + Number(this.$refs.grdDetail.getDataSource()[i].TOTAL_AMOUNT);
        sumQty = sumQty + Number(this.$refs.grdDetail.getDataSource()[i].RTN_QTY);
      }

      this.modelMaster.TOTAL_AMOUNT = sumAmount;
      this.modelMaster.TOTAL_QTY = sumQty;
    },

    //====================================================

    /*NOTE: */

  }
};
</script>
