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
          <v-col md="8" class="pt-0">
            <BaseInput :label="$t('partner_no')" v-model="modelSearch.P_SEARCH_NO" />
          </v-col>
          <v-col md="4" class="pt-0">
            <BaseCheckbox :label="$t('user_yn')" true-value="Y" false-value="N" v-model="modelSearch.P_EMP_YN" />
            <BaseButton icon_type="process" :btn_text="$t('make_income')" @onclick="onClickButton('btnMakeIncome')" v-show="false" />
          </v-col>
        </v-row>

        <v-row>
          <v-col md="12" class="pt-0">
            <DataGridView column-resizing-mode="widget" ref="grdSearch" sel_procedure="LG_SEL_5040016_NOCACHE" upd_procedure="" select_mode="Single" :auto_load="false" :max_height="limitHeightGrd1" @cellClick="onCellClickGrdSearch" :filter_paras="[ modelSearch.P_FROM_DT, modelSearch.P_TO_DT, modelSearch.P_SEARCH_NO, modelSearch.P_WH_PK, modelSearch.P_EMP_PK, modelSearch.P_EMP_YN, modelSearch.P_COMPANY_PK, modelSearch.P_USER_PK ]" :update_paras="[]" :header="headerSearch" />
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
            <BaseDatePicker :label="$t('slip_date')" v-model="modelMaster.SLIP_DATE" default :readonly="_hasValue(DAYS) ? true : false" />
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

        <v-row align="center" justify="space-between" class="pt-0" v-show="this._hasValue(this.DAYS) ? true : false">
          <v-col md="2" class="pt-0">
            <BaseDatePicker :label="$t('input_date')" v-model="modelMaster.INPUT_DATE" default />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseTimePicker v-model="modelMaster.INPUT_HOUR" :label="$t('input_hour')" />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseInput :label="$t('from_hour')" v-model="FROM_HOUR" readonly />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseInput :label="$t('to_hour')" v-model="TO_HOUR" readonly />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseInput :label="$t('days')" v-model="DAYS" readonly />
          </v-col>
          <v-col md="2" class="pt-0">
          </v-col>
        </v-row>

        <v-row align="center" justify="space-between" class="pt-0">
          <v-col md="4" class="pt-0">
            <BaseInput :label="$t('ref_no')" v-model="modelMaster.REF_NO" />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseInput :label="$t('charger_name')" v-model="modelMaster.CHARGER_NM" readonly />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseSelect :label="$t('SLIP_TYPE')" v-model="modelMaster.SLIP_TYPE" :lstData="dataList.lstSlipType" item-text="NAME" item-value="CODE" />
          </v-col>
          <v-col md="4" class="pt-0">
            <BaseInput :label="$t('pl_name')" v-model="modelMaster.PL_NM" readonly>
              <template v-slot:append>
                <BaseButton icon_type="find" onlyIcon @onclick="onClickLabel('PL_NM')" />
                <BaseButton icon_type="clear" onlyIcon @onclick="(modelMaster.PL_PK = ''), (modelMaster.PL_NM = '')" />
              </template>
            </BaseInput>
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" class="pt-0">
          <v-col md="6" class="pt-0">
            <BaseSelect :label="$t('warehouse')" v-model="modelMaster.RE_WH_PK" :lstData="dataList.lstWH_Entry" item-text="TEXT" item-value="PK" />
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
          <v-col md="6" class="pt-0">
            <BaseInput :label="$t('remark')" v-model="modelMaster.DESCRIPTION" />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseSelect :label="$t('ccy')" v-model="modelMaster.TR_CCY" :lstData="dataList.lstCurrency" item-text="NAME" item-value="CODE" />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseInput :label="$t('ex_rate')" v-model="modelMaster.EX_RATE" number="0" :precision="precision1"/>
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseInput :label="$t('total_amt')" v-model="modelMaster.TOTAL_AMOUNT" number="0" readonly :precision="precision1" />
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
          <v-col md="6" class="pt-0">
            <v-row justify="end" class="mr-1">
              <BaseButton icon_type="new" :btn_text="$t('stock')" :disabled="isProcessing" @onclick="onClickButton('btnAddStock')" />
              <BaseButton icon_type="new" :btn_text="$t('free_item')" :disabled="isProcessing" @onclick="onClickButton('btnAddFreeItem')" />
              <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onClickButton('btnDeleteDetail')" />
              <BaseButton icon_type="undelete" :btn_text="$t('undelete')" :disabled="isProcessing" @onclick="onClickButton('btnUnDeleteDetail')" />
            </v-row>
          </v-col>
        </v-row>
        <v-row align="center" justify="center">
          <v-col md="12" class="pt-0">
            <DataGridView column-resizing-mode="widget" ref="grdDetail" sel_procedure="LG_SEL_5040016_2_NOCACHE" upd_procedure="LG_UPD_5040016_2" select_mode="MultipleHideBox" :auto_load="false" :max_height="limitHeightGrd2" @row-updated="onCheckUpdated" @setDataSource="onAfterLoad" @cellDblClick="onCellDbClick" :filter_paras="[modelMaster.PK]" :update_paras="[ 'PK', 'SEQ', 'REF_NO', 'REQ_ITEM_PK', 'REQ_ITEM_CODE', 'REQ_ITEM_NAME', 'RETURN_ITEM_PK', 'RETURN_ITEM_CODE', 'RETURN_ITEM_NAME', 'REQ_QTY', 'REQ_UOM', 'RETURN_QTY', 'RETURN_UOM', 'LOT_NO', 'PO_NO', 'GRADE', 'LOC_NAME', 'UNIT_PRICE', 'ITEM_AMOUNT', 'TAX_RATE', 'TAX_AMOUNT', 'TOTAL_AMOUNT', 'DESCRIPTION', 'TLG_ST_OUTGO_RETURN_M_PK', 'TLG_ST_OUTGO_RETURN_REQ_D_PK', 'TLG_ST_INCOME_D_PK', 'TLG_SA_SALEORDER_M_PK', 'TLG_IN_WHLOC_PK' , 'REF_QTY', 'REF_UOM', 'REF_QTY_2', 'REF_UOM_2' ]" :header="headerDetail" />
          </v-col>
        </v-row>

      </v-card>
    </v-col>
  </v-row>

  <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
  <alert-dialog ref="alertDialog"></alert-dialog>
  <partnerdialog ref="delitoDialog" @callBackData="mappingPartner" />

  <currentstockdialog ref="refCurrentStockDialog" @callBackData="callBackCurrentStock"></currentstockdialog>
  <freeitemdialog ref="refFreeItemDialog" @callBackData="callBackFreeItem"></freeitemdialog>
  <warehouselocationdialog ref="refWHLoc" @callBackData="callBackLocation" />

  <lgmapbarcodedialog01 ref="refLGMapBarcodeDialog01" @callBackData="callBackMapBarcode" />

  <dynamicdialog ref="dlg_pop" :selectedCompany="modelSearch.P_TCO_COMPANY_PK" :header="dynamicHeader" :codeLabel="codeLabel" :nameLabel="nameLabel" :dialogTitle="dialogTitle" :procedure="procedure" :moreParas="moreParas" :autoSearch="autoSearch" @returnData="CallBack_DLG"></dynamicdialog>

</v-container>
</template>

<script>
import moment from "moment";
import ConfirmDialog from '@/components/dialog/ConfirmDialog';
import AlertDialog from '@/components/dialog/AlertDialog';
import partnerdialog from '@/components/dialog/PartnerDialogAll';
import currentstockdialog from "@/components/dialog/CurrentStockDialog";
import dynamicdialog from "@/components/dialog/DynamicDialog";
import freeitemdialog from "@/components/dialog/FreeItemDialog";
import warehouselocationdialog from "@/components/dialog/WarehouseLocationDialog";

import lgmapbarcodedialog01 from "@/components/dialog/LGMapBarcodeDialog01";

export default {
  layout: "default",
  middleware: "user",

  components: {
    ConfirmDialog,
    AlertDialog,
    currentstockdialog,
    partnerdialog,
    dynamicdialog,
    freeitemdialog,
    warehouselocationdialog,
    lgmapbarcodedialog01
  },

  data: () => ({
    precision1: 2,
    headerSearch: [],
    headerDetail: [],
    isPopYN: false,
    cols_right: 9,
    cols_left: 3,
    isShowLeft: true,
    isShowHideCols: false,

    dialogIsShow: false,

    FROM_HOUR: "",
    TO_HOUR: "",
    DAYS: "",

    dataList: {
      lstCompany: [],
      lstDestPort: [],
      lstCurrency: [],
      lstSlipType: [],
      lstWH_Search: [],
      lstWH_Entry: [],
      lstGDType: []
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
      RE_WH_PK: "",
      SLIP_DATE: "",
      REF_NO: "",
      CHARGER_PK: "",
      CHARGER_NM: "",
      DESCRIPTION: "",
      TCO_BUSPARTNER_PK: "",
      PARTNER_NAME: "",
      SLIP_NO: "",
      PL_PK: "",
      PL_NM: "",
      STATUS: "",
      TOTAL_AMOUNT: "0",
      TR_CCY: "",
      EX_RATE: "",
      SLIP_TYPE: "",
      INPUT_DATE: "",
      INPUT_HOUR: "",
      TCO_COMPANY_PK: "",
      STATUS_CODE: "",
      TOTAL_QTY: "0",
    },

    modelOthers: {
      QTY: 0,
      ITEMS: 0,
      CHK_AUTO: 'Y'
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
    "modelMaster.TR_CCY"(val) {
      this.DSO_SEL_3010050_FORMAT_02("select");
      this.reloadExRate();
    },
    isShowLeft(val) {
      if (val) {
        this.cols_right = 9;
        this.cols_left = 3;
      } else {
        this.cols_right = 12;
        this.cols_left = 0;
      }
    },

    "modelMaster.INPUT_DATE"(val) {
      if (this._hasValue(this.DAYS)) {
        this.OnChangeInputDate();
      }
    },
    "modelMaster.INPUT_HOUR"(val) {
      if (this._hasValue(this.DAYS)) {
        this.OnChangeInputDate();
      }
    },

  },

  computed: {

    limitHeightGrd1() {
      return this.windowHeight * 0.67
    },
    limitHeightGrd2() {
      return this.windowHeight * 0.58 + (45 * (this._hasValue(this.DAYS) ? 0 : 1))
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
    initHeade2(){
      this.headerDetail = [
        { dataField: 'PK', caption: 'pk', allowEditing: false, visible: false },
        { dataField: 'SEQ', caption: this.$t('seq'), allowEditing: false },
        { dataField: 'REF_NO', caption: this.$t('ref_no'), allowEditing: true },
        { dataField: 'REQ_ITEM_PK', caption: '_req_item_pk', allowEditing: false, visible: false },
        { dataField: 'REQ_ITEM_CODE', caption: this.$t('req_item_code'), allowEditing: false, visible: this.isShowHideCols },
        { dataField: 'REQ_ITEM_NAME', caption: this.$t('req_item_name'), allowEditing: false, visible: this.isShowHideCols },
        { dataField: 'RETURN_ITEM_PK', caption: '_return_item_pk', allowEditing: false, visible: false },
        { dataField: 'RETURN_ITEM_CODE', caption: this.$t('return_item_code'), allowEditing: false },
        { dataField: 'RETURN_ITEM_NAME', caption: this.$t('return_item_name'), allowEditing: false },
        { dataField: 'ITEM_BC', caption: this.$t('item_bc'), allowEditing: false, formatFloat: 0 },
        { dataField: 'REQ_QTY', caption: this.$t('req_qty'), allowEditing: true, visible: this.isShowHideCols },
        { dataField: 'REQ_UOM', caption: this.$t('req_uom'), allowEditing: false, visible: this.isShowHideCols },
        { dataField: 'RETURN_QTY', caption: this.$t('return_qty'), allowEditing: true, formatFloat: 2 },
        { dataField: 'RETURN_UOM', caption: this.$t('return_uom'), allowEditing: false },
        { dataField: 'REF_QTY', caption: this.$t('ref_qty'), allowEditing: true, formatFloat: 0, visible: this.cwCommonParam.SHOW_REF_QTY == 'Y' },
        { dataField: 'REF_UOM', caption: this.$t('ref_uom'), allowEditing: false, visible: this.cwCommonParam.SHOW_REF_QTY == 'Y' },
        { dataField: 'REF_QTY_2', caption: this.$t('ref_qty_2'), allowEditing: true, formatFloat: 0, visible: this.cwCommonParam.SHOW_REF_QTY_2 == 'Y' },
        { dataField: 'REF_UOM_2', caption: this.$t('ref_uom_2'), allowEditing: false, visible: this.cwCommonParam.SHOW_REF_QTY_2 == 'Y' },
        { dataField: 'LOT_NO', caption: this.$t('lot_no'), allowEditing: true },
        { dataField: 'PO_NO', caption: this.$t('po_no'), allowEditing: false },
        { dataField: 'GRADE', caption: this.$t('grade'), allowEditing: false },
        { dataField: 'LOC_NAME', caption: this.$t('location'), allowEditing: false },
        { dataField: 'UNIT_PRICE', caption: this.$t('u_price'), allowEditing: true, formatFloat: 3, visible: this.isShowHideCols },
        { dataField: 'ITEM_AMOUNT', caption: this.$t('item_amt'), allowEditing: true, formatFloat: 2, visible: this.isShowHideCols },
        { dataField: 'TAX_RATE', caption: this.$t('tax_rate'), allowEditing: true, formatFloat: 0, visible: this.isShowHideCols },
        { dataField: 'TAX_AMOUNT', caption: this.$t('tax_amt'), allowEditing: true, formatFloat: 2, visible: this.isShowHideCols },
        { dataField: 'TOTAL_AMOUNT', caption: this.$t('total_amt'), allowEditing: false, formatFloat: 2, visible: this.isShowHideCols },
        { dataField: 'DESCRIPTION', caption: this.$t('remark'), allowEditing: true },
        { dataField: 'TLG_ST_OUTGO_RETURN_M_PK', caption: '_master_pk', allowEditing: false, visible: false },
        { dataField: 'TLG_ST_OUTGO_RETURN_REQ_D_PK', caption: 'tlg_st_outgo_return_req_d_pk', allowEditing: false, visible: false },
        { dataField: 'TLG_ST_INCOME_D_PK', caption: '_tlg_st_income_d_pk', allowEditing: false, visible: false },
        { dataField: 'TLG_SA_SALEORDER_M_PK', caption: '_tlg_sa_saleorder_m_pk', allowEditing: false, visible: false },
        { dataField: 'TLG_IN_WHLOC_PK', caption: '_loc_pk', allowEditing: false, visible: false },
      ]
    },
    initHeader(){
      this.headerSearch = [
        { dataField: 'PK', caption: this.$t('pk'), allowEditing: false, visible: false },
        { dataField: 'STATUS', caption: this.$t('status'), allowEditing: false },
        { dataField: 'SLIP_NO', caption: this.$t('slip_ref_no'), allowEditing: false },
        { dataField: 'SLIP_DATE', caption: this.$t('date'), allowEditing: false, dataType: 'date' },
        { dataField: 'PARTNER_NAME', caption: this.$t('partner'), allowEditing: false },
        { dataField: 'COMPANY_NAME', caption: this.$t('company'), allowEditing: false },
      ]
      this.initHeade2()
    },
    async reloadExRate() {
      const dsoExRate = {
        type: "list",
        selpro: "LG_PRO_GET_EXT_RATE_NODEJS",
        para: [this.modelMaster.SLIP_DATE, this.modelMaster.TR_CCY, "SELL"],
      };
      const res = await this._dsoCall(dsoExRate, "select", false);
      this.modelMaster.EX_RATE = res[0].RTN;
      this.modelMaster.TR_CCY == "VND" ? this.precision1 = 0 : this.precision1 = 2
    },
    async DSO_SEL_3010050_FORMAT_02(action = "select") {
      const dso = {
        type: "control",
        selpro: "LG_SEL_3010050_FORMAT_02",
        para: [this.modelMaster.TR_CCY],
      };
      let row = await this._dsoCall(dso, "select", false);
      if (row) {
        this.formatNumber.F_PO_QTY = row.F_PO_QTY;
        this.formatNumber.F_UNIT_PRICE = row.F_UNIT_PRICE;
        this.formatNumber.F_PO_AMT = row.F_PO_AMT;
        this.formatNumber.F_TAX_RATE = row.F_TAX_RATE;
        this.formatNumber.F_TAX_AMT = row.F_TAX_AMT;
        this.formatNumber.F_OTHER_EXP = row.F_OTHER_EXP;
        this.formatNumber.F_TOTAL_AMT = row.F_TOTAL_AMT;
        this.formatNumber.F_REQ_QTY = row.F_REQ_QTY;

        this.formatNumber.M_PO_QTY = row.M_PO_QTY;
        this.formatNumber.M_UNIT_PRICE = row.M_UNIT_PRICE;
        this.formatNumber.M_PO_AMT = row.M_PO_AMT;
        this.formatNumber.M_TAX_RATE = row.M_TAX_RATE;
        this.formatNumber.M_TAX_AMT = row.M_TAX_AMT;
        this.formatNumber.M_OTHER_EXP = row.M_OTHER_EXP;
        this.formatNumber.M_TOTAL_AMT = row.M_TOTAL_AMT;
        this.formatNumber.M_REQ_QTY = row.M_REQ_QTY;
        this.modelOthers.AUTO_CAL = row.AUTO_CAL == "Y" ? true : false;
        this.initHeade2()
      }
    },
    //==================================================================================
    async onBodyInit() {
      this.modelSearch.P_EMP_PK = this.user.THR_ABEMP_PK;
      this.modelSearch.P_USER_PK = this.user.PK;
      this.dataList.lstCompany = await this._getCompanyByUser2(this.user.PK);
      this.dataList.lstSlipType = await this._getCommonCodePar('LGIN0204', 'O70');

      let lstCommoncode = await this._getCommonCode2(['LGCM0100', 'LGIN0310'], this.user.TCO_COMPANY_PK);
      this.dataList.lstCurrency = lstCommoncode[0];

      let result = lstCommoncode[1];
      this.FROM_HOUR = result[0].VAL1;
      this.TO_HOUR = result[0].VAL2;
      this.DAYS = result[0].NUM1;

      this.onAddNew_Master();
      // this.dataList.lstDestPortType.unshift({CODE: "", NAME: this.$t('all')});
    },

    async getWH() {
      this.dataList.lstWH_Search = await this._getWarehouseLG("", this.user.PK, "FROM_WH", "", this.modelSearch.P_COMPANY_PK);
      this.dataList.lstWH_Entry = [...this.dataList.lstWH_Search];
      this.dataList.lstWH_Search.unshift({
        PK: "",
        TEXT: this.$t('all')
      });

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

    GetDateTimeCurrent() {
      let date = new Date();
      let hours = date.getHours() < 10 ? "0" + date.getHours() : date.getHours();
      let minutes = date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes();
      let HoursMinutes = hours + ":" + minutes;
      return HoursMinutes;
    },
    OnChangeInputDate() {
      this.CalculateVoucherDate();
    },
    CalculateVoucherDate() {
      let numvalue1 = Number(this.DAYS);
      let cha_value1 = this.FROM_HOUR.replace(':', '');
      let cha_value2 = this.TO_HOUR.replace(':', '');
      let date_day = new Date(this.modelMaster.INPUT_DATE.substr(0, 4), this.modelMaster.INPUT_DATE.substr(4, 2) - 1, this.modelMaster.INPUT_DATE.substr(6, 2));
      let date_hours = this.modelMaster.INPUT_HOUR.replace(':', '');

      if (date_hours >= cha_value1 && date_hours <= cha_value2) {
        date_day.setDate(date_day.getDate() + numvalue1);
        this.modelMaster.SLIP_DATE = moment(date_day).format("YYYYMMDD");
      } else {
        this.modelMaster.SLIP_DATE = this.modelMaster.INPUT_DATE;
      }
    },

    //==================================================================================
    onShowHideCols() {
      this.isShowHideCols = !this.isShowHideCols;
      this.initHeade2()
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

    onCellDbClick(_event) {
      this.cellDblClickgrdDetail = _event;
      this.multiSelectMode = false;
      switch (_event.column.dataField) {

        case 'LOC_NAME':
          this.$refs.refWHLoc.dialogIsShow = true;
          this.$refs.refWHLoc.gw_WarehousePK.value = this.modelMaster.RE_WH_PK;
          this.objClick = 'GrdDetail_Cell_WHLOC_IN';
          break;
        case "RETURN_ITEM_NAME":
          break;

        case 'ITEM_BC':
          if (!this._hasValue(_event.data.PK)) {
            this.$refs.alertDialog.showAlert("warning", "Error", "please_save_detail_first");
            return;
          }

          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_TABLE_MASTER_PK = this.modelMaster.PK;
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_TABLE_DETAIL_PK = _event.data.PK;
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_TABLE_MASTER_NM = "TLG_ST_OUTGO_RETURN_M";
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_TABLE_DETAIL_NM = "TLG_ST_OUTGO_RETURN_D";
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_ITEM_PK = _event.data.RETURN_ITEM_PK;
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_WH_PK = this.modelMaster.RE_WH_PK;
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_LOC_PK = _event.data.TLG_IN_WHLOC_PK;
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_LOT_NO = _event.data.LOT_NO;
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_PO_NO = _event.data.PO_NO;
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_TYPE = "OUT";

          this.$refs.refLGMapBarcodeDialog01.dialogIsShow = true;

          break;
      }
    },

    callBackMapBarcode(obj) {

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
        case 'PL_NM':
          this.DLG_POP('PL_UNIT');
          break;
      }
    },

    mappingPartner(item) {
      if (item) {
        switch (this.objClick) {
          case 'DELI_TO':
            this.modelMaster.TCO_BUSPARTNER_PK = item.PK;
            this.modelMaster.PARTNER_NAME = item.PARTNER_ID + " - " + item.PARTNER_NAME;
            break;
          case 'PL_NM':
            this.modelMaster.PL_NM_PK = item.PK;
            this.modelMaster.PL_NM_NAME = item.PARTNER_ID + " - " + item.PARTNER_NAME;
            break;
        }
      }
    },

    mappingDeliToLoc(item) {
      if (item) {
        this.modelMaster.DELI_LOC_PK = item.PK;
        this.modelMaster.LOC_NM = item.LOC_NM;
      }
    },

    callBackLogisticCode(obj) {

    },

    DLG_POP(obj) {
      var header = [
        { dataField: "AC_CODE", caption: this.$t("code"), width: 200 },
        { dataField: "AC_CD", caption: this.$t("ac_code"), width: 200 },
        { dataField: "ACC_NM", caption: this.$t("acc_nm") }
      ];
      this.action_dlg = obj;
      this.dialogTitle = this.$t("account");
      this.codeLabel = this.$t("ac_cd");
      this.nameLabel = this.$t("acc_name");
      this.dynamicHeader = header;
      this.procedure = "AC_SEL_GROUP_CODE";
      this.moreParas = null;
      switch (obj) {
        case "CHARGER":
          this.header = [
            { dataField: "ORG_NM", caption: this.$t("organization_name") },
            { dataField: "CODE", caption: this.$t("employee_id") },
            { dataField: "NAME", caption: this.$t("charger_nm") },
            { dataField: "FULL_FNAME", caption: this.$t("full_fname") },
            { dataField: "JOIN_DT", caption: this.$t("join_date") },
            { dataField: "PL_NM", caption: this.$t("pl_name") }
          ];
          this.dialogTitle = this.$t("employee_list");
          this.codeLabel = this.$t("employee_id");
          this.nameLabel = this.$t("employee_name");
          this.dynamicHeader = this.header;
          this.procedure = "ac_sel_employee_adv";
          break;
        case "PL_UNIT":
          this.header = [
            { dataField: "PL_CD", caption: this.$t("pl_code"), width: 200 },
            { dataField: "PL_NM", caption: this.$t("pl_nm") },
            { dataField: "PLC_CD", caption: this.$t("plc_cd"), width: 200 },
            { dataField: "PLC_NM", caption: this.$t("plc_nm") }
          ];
          this.dialogTitle = this.$t("pl_center");
          this.codeLabel = this.$t("pl_code");
          this.nameLabel = this.$t("pl_name");
          this.dynamicHeader = this.header;
          this.procedure = "AC_SEL_PL_COMM_POPUP";
          this.moreParas = ["PL"];
          break;

      }
      this.autoSearch = true;
      this.$refs.dlg_pop.dialogIsShow = true;
    },

    CallBack_DLG(item) {
      switch (this.action_dlg) {
        case "CHARGER":
          this.modelMaster.CHARGER = item.CODE + " - " + item.NAME;
          break;
        case "PL_UNIT":
          if (this.objClick == "grdDetail_Cell_PL_NM") {
            this.objClick = "";
            //this.$refs.grdDetail.setCellSelected("TAC_ABPL_PK",item.PL_PK);
            //this.$refs.grdDetail.setCellSelected("PL_NM",item.PL_NM);
            this.$refs.grdDetail.setCellValue("TAC_ABPL_PK", item.PL_PK, this.cellDblClickgrdDetail.data.PK);
            this.$refs.grdDetail.setCellValue("PL_NM", item.PL_NM, this.cellDblClickgrdDetail.data.PK);
          } else {
            this.modelMaster.PL_PK = item.PL_PK;
            this.modelMaster.PL_NM = item.PL_CD + ' - ' + item.PL_NM;
          }
          break;
      }
    },

    callBackLocation(item) {
      if (item) {
        this.$refs.grdDetail.setCellValue("TLG_IN_WHLOC_PK", item.TLG_IN_WHLOC_PK, this.cellDblClickgrdDetail.data.PK);
        this.$refs.grdDetail.setCellValue("LOC_NAME", item.LOC_NAME, this.cellDblClickgrdDetail.data.PK);
      }
    },

    onClickButton(obj) {
      if (obj != 'btnAgreeCF') {
        this.objClick = obj;
      }
      switch (obj) {
        case 'btnSearch':
          this.$refs.grdSearch.loadData();
          break;
        case 'btnMakeIncome':
          if (this._hasValue(this.modelMaster.PK)) {
            this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_make_income_slip"));
          }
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
        case 'btnAddStock':
          if (this.modelMaster.RE_WH_PK != '') {
            this.$refs.refCurrentStockDialog.dialogIsShow = true;
            this.$refs.refCurrentStockDialog.gw_Wh.value = this.modelMaster.RE_WH_PK;
            this.$refs.refCurrentStockDialog.gw_Wh.disabled = true;
            this.$refs.refCurrentStockDialog.gw_StockDate.disabled = true;
            this.$refs.refCurrentStockDialog.dataGrid2 = [];
            this.$refs.refCurrentStockDialog.dataGrid1 = [];
          } else {
            this.$refs.alertDialog.showAlert("error", "Error Occurs", this.$t("msg_pls_select_out_warehouse_first"));
          }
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
        case 'btnPrint':
          this.onReport();
          break;

        case "btnAgreeCF":
          switch (this.objClick) {
            case "btnMakeIncome":
              this.onMakeIncome();
              break;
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
    async onMakeIncome() {
      const dso = {
        type: "process",
        updpro: "LG_PRO_5040016_1",
        para: [this.modelMaster.PK],
      };
      let row = await this._dsoCall(dso, "", false);
      if (row) {
        this.showNotification("success", "Information", this.$t("success"));
      }
    },
    /*NOTE: */
    async onSubmit(action) {
      const dso = {
        type: "process",
        updpro: "LG_PRO_5040016",
        para: [this.modelMaster.PK],
      };
      let row = await this._dsoCall(dso, action, false);
      console.log(row);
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
      //this.modelMaster.RE_WH_PK = "";
      this.modelMaster.SLIP_NO = "***New Voucher***";
      this.modelMaster.SLIP_DATE = this._CurrentDate("");
      this.modelMaster.REF_NO = "";
      this.modelMaster.CHARGER_PK = this.user.THR_ABEMP_PK;
      this.modelMaster.CHARGER_NM = this.user.USER_NAME;
      this.modelMaster.DESCRIPTION = "";
      this.modelMaster.TCO_BUSPARTNER_PK = "";
      this.modelMaster.PARTNER_NAME = "";
      this.modelMaster.PL_PK = "";
      this.modelMaster.PL_NM = "";
      this.modelMaster.STATUS = "NEW";
      this.modelMaster.TOTAL_AMOUNT = "0";
      // this.modelMaster.TR_CCY = ""; 
      // this.modelMaster.EX_RATE = ""; 
      // this.modelMaster.SLIP_TYPE = ""; 
      this.modelMaster.INPUT_DATE = this._CurrentDate("");
      this.modelMaster.INPUT_HOUR = this.GetDateTimeCurrent();
      this.modelMaster.TCO_COMPANY_PK = this.modelSearch.P_COMPANY_PK;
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
        selpro: "LG_SEL_5040016_1_NOCACHE",
        updpro: "LG_UPD_5040016_1",
        para: [this.modelMaster.PK],
        elname: [
          '_rowstatus', 'PK', 'RE_WH_PK', 'SLIP_DATE', 'REF_NO', 'CHARGER_PK', 'CHARGER_NM', 'DESCRIPTION', 'TCO_BUSPARTNER_PK', 'PARTNER_NAME',
          'SLIP_NO', 'PL_PK', 'PL_NM', 'STATUS', 'TOTAL_AMOUNT', 'TR_CCY', 'EX_RATE', 'SLIP_TYPE', 'INPUT_DATE', 'INPUT_HOUR', 'TCO_COMPANY_PK'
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
            this.$refs.grdDetail.setValueColumnIfNull("TLG_ST_OUTGO_RETURN_M_PK", newPK);
            this.$refs.grdDetail.saveData();
          } else if (p_action == "select") {
            this.$refs.grdDetail.loadData();
          }
        }
      }
    },

    callBackCurrentStock(objData) {
      if (objData) {
        objData.forEach(item => {
          let insertRow = {};
          insertRow.PK = this._uniqueID();
          insertRow.SEQ = (this.$refs.grdDetail.getDataSource().length + 1);
          insertRow.REF_NO = "";
          insertRow.REQ_ITEM_PK = "";
          insertRow.REQ_ITEM_CODE = "";
          insertRow.REQ_ITEM_NAME = "";
          insertRow.RETURN_ITEM_PK = item.TLG_IT_ITEM_PK;
          insertRow.RETURN_ITEM_CODE = item.ITEM_CODE;
          insertRow.RETURN_ITEM_NAME = item.ITEM_NAME;
          insertRow.REQ_QTY = 0;
          insertRow.REQ_UOM = "";
          insertRow.RETURN_QTY = item.STOCK_QTY;
          insertRow.RETURN_UOM = item.UOM;
          insertRow.LOT_NO = item.LOT_NO;
          insertRow.PO_NO = item.PO_NO;
          insertRow.GRADE = item.GRADE;
          insertRow.LOC_NAME = item.LOC_NAME;
          insertRow.UNIT_PRICE = 0;
          insertRow.ITEM_AMOUNT = 0;
          insertRow.TAX_RATE = 0;
          insertRow.TAX_AMOUNT = 0;
          insertRow.TOTAL_AMOUNT = 0;
          insertRow.DESCRIPTION = "";
          insertRow.TLG_ST_OUTGO_RETURN_M_PK = this.modelMaster.PK;
          insertRow.TLG_ST_OUTGO_RETURN_REQ_D_PK = "";
          insertRow.TLG_ST_INCOME_D_PK = "";
          insertRow.TLG_SA_SALEORDER_M_PK = item.TLG_SA_SALEORDER_M_PK;
          insertRow.TLG_IN_WHLOC_PK = item.TLG_IN_WHLOC_PK;

          insertRow.REF_QTY = item.REF_QTY;
          insertRow.REF_QTY_2 = item.REF_QTY_2;
          insertRow.REF_UOM = item.REF_UOM;
          insertRow.REF_UOM_2 = item.REF_UOM_2;

          this.$refs.grdDetail.addRowStruct(insertRow);
        });
      }
    },

    //===============================
    callBackFreeItem(objData) {
      if (objData) {
        objData.forEach((item) => {
          let insertRow = {};

          insertRow.PK = this._uniqueID();
          insertRow.SEQ = this.$refs.grdDetail.getDataSource().length + 1;
          insertRow.RETURN_ITEM_CODE = item.ITEM_CODE;
          insertRow.RETURN_ITEM_NAME = item.ITEM_NAME;
          insertRow.RETURN_UOM = item.UOM;
          insertRow.UNIT_PRICE = item.SALE_PRICE;

          insertRow.REQ_QTY = 0;
          insertRow.RETURN_QTY = 0;
          insertRow.ITEM_AMOUNT = 0;
          insertRow.TAX_RATE = 0;
          insertRow.TAX_AMOUNT = 0;
          insertRow.TOTAL_AMOUNT = 0;

          insertRow.RETURN_ITEM_PK = item.TLG_IT_ITEM_PK;

          insertRow.TLG_ST_OUTGO_RETURN_M_PK = this.modelMaster.PK;

          insertRow.REF_QTY = 0;
          insertRow.REF_QTY_2 = 0
          insertRow.REF_UOM = item.REF_UOM;
          insertRow.REF_UOM_2 = item.REF_UOM_2;

          insertRow._rowstatus = "i";
          this.$refs.grdDetail.addRowStruct(insertRow);

        });
      }
    },

    onCheckUpdated(e, colName) {
      if (!this.isPopYN) {
        this.InputProcess(e.data, colName);
      }
    },
    // InputProcess_old(item, col){
    //   var dAmount = 0 , dTotalAmount = 0,  dQuantiy = 0 ;                 
    //     if ( col == "IN_QTY" || col == "UNIT_PRICE")
    //     {   
    //       dQuantiy =  Number(item.IN_QTY);
    //       if (dQuantiy < 0)
    //       {
    //         this.$refs.alertDialog.showAlert("error", "Error", this.$t("value_must_greater_than_zero"));
    //         item.IN_QTY = "";
    //       }             
    //       dAmount = Number(item.IN_QTY) * Number(item.UNIT_PRICE) ;

    //       item.ITEM_AMOUNT = dAmount;      
    //     }                         

    // },
    InputProcess(item, col) {
      //----------------------Calculate Amount -----
      if (this.modelOthers.CHK_AUTO == 'Y') {

        if (col == "RETURN_QTY" || col == "UNIT_PRICE" || col == "TAX_RATE") {
          let dQuantiy = Number(item.RETURN_QTY);
          let dPrice = Number(item.UNIT_PRICE);
          let dAmount = dQuantiy * dPrice;
          let dVATAmount = dAmount * Number(item.TAX_RATE) / 100;
          let dTotalAmount = dAmount + dVATAmount;
          item.ITEM_AMOUNT = dAmount;
          item.TAX_AMOUNT = dVATAmount;
          item.TOTAL_AMOUNT = dTotalAmount;
        } else if (col == "ITEM_AMOUNT") {
          let dVATAmount = Number(item.ITEM_AMOUNT) * Number(item.TAX_RATE) / 100;
          let dTotalAmount = Number(item.ITEM_AMOUNT) + dVATAmount;
          item.TAX_AMOUNT = dVATAmount;
          item.TOTAL_AMOUNT = dTotalAmount;
        } else if (col == "TAX_AMOUNT") {
          let dTotalAmount = Number(item.ITEM_AMOUNT) + Number(item.TAX_AMOUNT);
          item.TOTAL_AMOUNT = dTotalAmount;
        }
        this.TotalAmount();
      }
    },
    //====================================================
    TotalAmount() {
      //---------CALCULATE AMOUNT---------------- 
      let sumAmount = 0;

      for (let i = 0; i < this.$refs.grdDetail.getDataSource().length; i++) {
        sumAmount = sumAmount + Number(this.$refs.grdDetail.getDataSource()[i].TOTAL_AMOUNT);
      }

      this.modelMaster.TOTAL_AMOUNT = sumAmount;
    },

    //====================================================

    /*NOTE: */

  }
};
</script>
