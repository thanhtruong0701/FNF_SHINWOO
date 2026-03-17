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
            <BaseSelect :label="$t('company')" v-model="modelSearch.P_COMPANY_PK" :lstData="dataList.lstCompany" item-text="TEXT" item-value="PK" @change="onChangeField('lstCompanySearch')" :readonly="isPopYN" />
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" class="pt-0">
          <v-col md="12" class="pt-0">
            <BaseSelect :label="$t('out_warehouse')" v-model="modelSearch.P_OUT_WH_PK" :lstData="dataList.lstOutWHSearch" item-text="TEXT" item-value="PK" />
          </v-col>

        </v-row>
        <v-row align="center" justify="space-between" class="pt-0">
          <v-col md="12" class="pt-0">
            <BaseSelect :label="$t('in_warehouse')" v-model="modelSearch.P_IN_WH_PK" :lstData="dataList.lstInWHSearch" item-text="TEXT" item-value="PK" />
          </v-col>

        </v-row>
        <v-row align="center" justify="space-between" class="pt-0">
          <v-col md="8" class="pt-0">
            <BaseInput :label="$t('search_no')" v-model="modelSearch.P_SEARCH_NO" />
          </v-col>
          <v-col md="4" class="pt-0">
            <BaseCheckbox :label="$t('user_yn')" true-value="Y" false-value="N" v-model="modelSearch.P_EMP_YN" />
            <BaseButton icon_type="process" :btn_text="$t('make_income')" @onclick="onClickButton('btnMakeIncome')" v-show="false" />
          </v-col>
        </v-row>

        <v-row>
          <v-col md="12" class="pt-0">
            <DataGridView column-resizing-mode="widget" ref="grdSearch" sel_procedure="LG_SEL_5040035_NOCACHE" upd_procedure="" select_mode="Single" :auto_load="false" :max_height="limitHeightGrd1" @cellClick="onCellClickGrdSearch" :filter_paras="[ modelSearch.P_OUT_WH_PK, modelSearch.P_IN_WH_PK, modelSearch.P_SEARCH_NO, modelSearch.P_FROM_DT, modelSearch.P_TO_DT, modelSearch.P_EMP_PK, modelSearch.P_EMP_YN, modelSearch.P_COMPANY_PK, modelSearch.P_USER_PK ]" :update_paras="[]" :header="headerSearch" />
          </v-col>
        </v-row>
      </v-card>
    </v-col>
    <v-col :md="cols_right" class="pa-0">
      <v-card class="pa-2 pt-0">
        <v-row align="center" justify="space-between" class="pt-3">
          <v-col md="3" class="pt-0">
            <BaseInput :label="$t('slip_no')" v-model="modelMaster.SLIP_NO" readonly />
          </v-col>

          <v-col md="2" class="pt-0">
            <BaseDatePicker :label="$t('slip_date')" v-model="modelMaster.SLIP_DATE" default :readonly="_hasValue(DAYS) ? true : false" />
          </v-col>

          <v-col class="pt-0" md="2" align="center">
            <b style="color:red; ">{{ this.modelMaster.STATUS }}</b>
          </v-col>

          <v-col md="5" class="pt-0">
            <v-row justify="end" class="mr-1">
              <BaseButton icon_type="submit" :btn_text="$t('submit')" v-show="!isPopYN" :disabled="!(modelMaster.STATUS_CODE == '1')" @onclick="onClickButton('btnSubmit')" />
              <BaseButton icon_type="new" :btn_text="$t('new')" v-show="!isPopYN" :disabled="isProcessing" @onclick="onClickButton('btnAddNewMaster')" />
              <BaseButton icon_type="delete" :btn_text="$t('delete')" v-show="!isPopYN" :disabled="isProcessing" @onclick="onClickButton('btnDelMaster')" />
              <BaseButton icon_type="save" :btn_text="$t('save')" v-show="!isPopYN" :disabled="isProcessing" @onclick="onClickButton('btnSaveMaster')" />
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
          <v-col md="3" class="pt-0">
            <BaseInput :label="$t('ref_no')" v-model="modelMaster.REF_NO" />
          </v-col>
          <v-col md="3" class="pt-0">
            <BaseSelect :label="$t('tr_type')" v-model="modelMaster.TR_TYPE" :lstData="dataList.lstTrType" item-text="NAME" item-value="CODE" />
          </v-col>
          <v-col md="3" class="pt-0">
            <BaseSelect :label="$t('slip_type')" v-model="modelMaster.SLIP_TYPE" :lstData="dataList.lstSlipType" item-text="NAME" item-value="CODE" />
          </v-col>
          <v-col md="3" class="pt-0">
            <BaseInput :label="$t('charger_name')" v-model="modelMaster.CHARGER_NM" readonly />
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" class="pt-0">
          <v-col md="3" class="pt-0">
            <BaseSelect :label="$t('out_warehouse')" v-model="modelMaster.OUT_WH_PK" :lstData="dataList.lstOutWHEntry" item-text="TEXT" item-value="PK" />
          </v-col>
          <v-col md="3" class="pt-0">
            <BaseSelect :label="$t('in_warehouse')" v-model="modelMaster.IN_WH_PK" :lstData="dataList.lstInWHEntry" item-text="TEXT" item-value="PK" />
          </v-col>
          <v-col md="3" class="pt-0">
            <BaseInput :label="$t('out_pl_name')" v-model="modelMaster.OUT_PL_NM" readonly>
              <template v-slot:append>
                <BaseButton icon_type="find" onlyIcon @onclick="onClickLabel('OUT_PL_NM')" v-show="!isPopYN" />
                <BaseButton icon_type="clear" onlyIcon @onclick="(modelMaster.OUT_PL_PK = ''), (modelMaster.OUT_PL_NM = '')" v-show="!isPopYN" />
              </template>
            </BaseInput>
          </v-col>
          <v-col md="3" class="pt-0">
            <BaseInput :label="$t('in_pl_name')" v-model="modelMaster.IN_PL_NM" readonly>
              <template v-slot:append>
                <BaseButton icon_type="find" onlyIcon @onclick="onClickLabel('IN_PL_NM')" v-show="!isPopYN" />
                <BaseButton icon_type="clear" onlyIcon @onclick="(modelMaster.IN_PL_PK = ''), (modelMaster.IN_PL_NM = '')" v-show="!isPopYN" />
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
            <BaseInput :label="$t('ex_rate')" v-model="modelMaster.EX_RATE" number="0" />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseInput :label="$t('total_amt')" v-model="modelMaster.TOTAL_AMOUNT" number="0" readonly />
          </v-col>

        </v-row>
        <v-row align="center" justify="space-between" class="pt-0">
          <v-col md="2" class="pt-0" align="left">
            <v-row justify="begin" class="mr-1">
              <BaseButton btn_type="icon" :icon_type="isShowLeft ? 'left' : 'right'" :btn_text="isShowLeft ? $t('collapse') : $t('expand')" :disabled="isProcessing" @onclick="onShowLeft" />
              <BaseButton btn_type="icon" :icon_type="isShowHideCols ? 'eye_on' : 'eye_off'" :btn_text="isShowHideCols ? $t('hide_cols') : $t('show_cols')" :disabled="isProcessing" @onclick="onShowHideCols" />
            </v-row>
          </v-col>

          <v-col md="2" class="pt-0">
            <BaseInput :label="$t('total_qty')" v-model="modelMaster.TOTAL_QTY" number="0" readonly />
          </v-col>

          <v-col md="8" class="pt-0">
            <v-row justify="end" class="mr-1">
              <BaseButton icon_type="new" :btn_text="$t('stock')" :disabled="isProcessing" @onclick="onClickButton('btnAddStock')" v-show="!isPopYN" />
              <BaseButton icon_type="new" :btn_text="$t('free_item')" :disabled="isProcessing" @onclick="onClickButton('btnAddFreeItem')" v-show="!isPopYN" />
              <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onClickButton('btnDeleteDetail')" v-show="!isPopYN" />
              <BaseButton icon_type="undelete" :btn_text="$t('undelete')" :disabled="isProcessing" @onclick="onClickButton('btnUnDeleteDetail')" v-show="!isPopYN" />
              <BaseButton icon_type="select" :btn_text="$t('fill_to_select')" @onclick="onClickButton('btnSelectData')" v-show="isPopYN" />
            </v-row>
          </v-col>
        </v-row>
        <!-- Search Panel -->
        <v-row align="center" justify="center">
          <v-col md="12" class="pt-0">
            <DataGridView column-resizing-mode="widget" ref="grdDetail" sel_procedure="LG_SEL_5040035_2_NOCACHE" upd_procedure="LG_UPD_5040035_2" :select_mode="isPopYN ? 'Multiple' : 'MultipleHideBox'" :auto_load="false" :max_height="limitHeightGrd2" @row-updated="onCheckUpdated" @setDataSource="onAfterLoad" @cellDblClick="onCellDbClick" :filter_paras="[modelMaster.PK]" :update_paras="[ 'PK', 'SEQ', 'REF_NO', 'REQ_ITEM_PK', 'REQ_ITEM_CODE', 'REQ_ITEM_NAME', 'REQ_UOM', 'REQ_QTY', 'UNIT_PRICE', 'ITEM_AMOUNT', 'VAT_RATE', 'VAT_AMOUNT', 'TOTAL_AMOUNT', 'LOT_NO', 'PO_NO', 'GRADE', 'OUT_LOC_NM', 'IN_LOC_NM', 'TLG_SA_SALEORDER_M_PK', 'DESCRIPTION', 'TLG_ST_TRANSFER_REQ_M_PK', 'TLG_PO_PO_D_PK', 'REF_UOM_01', 'REF_QTY_01', 'REF_UOM_02', 'REF_QTY_02', 'REF_SEQ', 'TABLE_NM', 'TABLE_PK', 'TLG_IN_WHLOC_IN_PK', 'TLG_IN_WHLOC_OUT_PK', 'REF_QTY', 'REF_UOM', 'REF_QTY_2', 'REF_UOM_2' ]" :header="headerDetail" />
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

  <costcenterdialog ref="refPLCenter" @returnData="callBackPLCenter"></costcenterdialog>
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
import costcenterdialog from '@/components/dialog/CostCenterDialog';
import freeitemdialog from "@/components/dialog/FreeItemDialog";
import warehouselocationdialog from "@/components/dialog/WarehouseLocationDialog";

export default {
  layout: "default",
  middleware: "user",
  props: ["paras"],

  components: {
    ConfirmDialog,
    AlertDialog,
    currentstockdialog,
    partnerdialog,
    dynamicdialog,
    freeitemdialog,
    warehouselocationdialog,
    costcenterdialog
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

    FROM_HOUR: "",
    TO_HOUR: "",
    DAYS: "",

    dataList: {
      lstCompany: [],
      lstCurrency: [],
      lstSlipType: [],
      lstOutWHSearch: [],
      lstInWHSearch: [],
      lstOutWHEntry: [],
      lstInWHEntry: [],
      lstTrType: []
    },
    modelSearch: {
      P_OUT_WH_PK: "",
      P_IN_WH_PK: "",
      P_SEARCH_NO: "",
      P_FROM_DT: "",
      P_TO_DT: "",
      P_EMP_PK: "",
      P_EMP_YN: "Y",
      P_COMPANY_PK: "",
      P_USER_PK: "",
    },
    modelMaster: {
      _rowstatus: "",
      PK: "",
      SLIP_NO: "",
      SLIP_DATE: "",
      STATUS: "",
      CHARGER_PK: "",
      CHARGER_NM: "",
      OUT_WH_PK: "",
      IN_WH_PK: "",
      OUT_PL_PK: "",
      OUT_PL_NM: "",
      IN_PL_PK: "",
      IN_PL_NM: "",
      REF_NO: "",
      DESCRIPTION: "",
      TOTAL_AMOUNT: "0",
      TR_CCY: "",
      EX_RATE: "",
      TR_TYPE: "",
      SLIP_TYPE: "",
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
  mounted() {
    if (this._hasValue(this.paras)) {
      this.isPopYN = this.paras[0];
    }
  },

  computed: {

    limitHeightGrd1() {
      return this.windowHeight * 0.63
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
    initHeader(){
      this.headerSearch = [
        { dataField: 'PK', caption: this.$t('pk'), allowEditing: false, visible: false },
        { dataField: 'STATUS', caption: this.$t('status'), allowEditing: false },
        { dataField: 'SLIP_NO', caption: this.$t('slip_ref_no'), allowEditing: false },
        { dataField: 'SLIP_DATE', caption: this.$t('date'), allowEditing: false, dataType: 'date' },
        { dataField: 'OUT_WH_NAME', caption: this.$t('out_wh'), allowEditing: false },
        { dataField: 'IN_WH_NAME', caption: this.$t('in_wh'), allowEditing: false },
        { dataField: 'COMPANY_NAME', caption: this.$t('company'), allowEditing: false },
      ]
      this.headerDetail = [
        { dataField: 'PK', caption: 'pk', allowEditing: false, visible: false },
        { dataField: 'SEQ', caption: this.$t('seq'), allowEditing: false },
        { dataField: 'REF_NO', caption: this.$t('ref_no'), allowEditing: true },
        { dataField: 'REQ_ITEM_PK', caption: '_req_item_pk', allowEditing: false, visible: false },
        { dataField: 'REQ_ITEM_CODE', caption: this.$t('req_item_code'), allowEditing: false },
        { dataField: 'REQ_ITEM_NAME', caption: this.$t('req_item_name'), allowEditing: false },
        { dataField: 'REQ_UOM', caption: this.$t('req_uom'), allowEditing: false },
        { dataField: 'REQ_QTY', caption: this.$t('req_qty'), allowEditing: true, formatFloat: 2 },
        { dataField: 'REF_QTY', caption: this.$t('ref_qty'), allowEditing: true, formatFloat: 0, visible: this.cwCommonParam.SHOW_REF_QTY == 'Y' },
        { dataField: 'REF_UOM', caption: this.$t('ref_uom'), allowEditing: false, visible: this.cwCommonParam.SHOW_REF_QTY == 'Y' },
        { dataField: 'REF_QTY_2', caption: this.$t('ref_qty_2'), allowEditing: true, formatFloat: 0, visible: this.cwCommonParam.SHOW_REF_QTY_2 == 'Y' },
        { dataField: 'REF_UOM_2', caption: this.$t('ref_uom_2'), allowEditing: false, visible: this.cwCommonParam.SHOW_REF_QTY_2 == 'Y' },
        { dataField: 'UNIT_PRICE', caption: this.$t('u_price'), allowEditing: true, formatFloat: 3, visible: this.isShowHideCols },
        { dataField: 'ITEM_AMOUNT', caption: this.$t('item_amt'), allowEditing: true, formatFloat: 2, visible: this.isShowHideCols },
        { dataField: 'VAT_RATE', caption: this.$t('tax_rate'), allowEditing: true, formatFloat: 0, visible: this.isShowHideCols },
        { dataField: 'VAT_AMOUNT', caption: this.$t('tax_amt'), allowEditing: true, formatFloat: 2, visible: this.isShowHideCols },
        { dataField: 'TOTAL_AMOUNT', caption: this.$t('total_amt'), allowEditing: false, formatFloat: 2, visible: this.isShowHideCols },
        { dataField: 'LOT_NO', caption: this.$t('lot_no'), allowEditing: true },
        { dataField: 'PO_NO', caption: this.$t('po_no'), allowEditing: false },
        { dataField: 'GRADE', caption: this.$t('grade'), allowEditing: false },
        { dataField: 'OUT_LOC_NM', caption: this.$t('out_location'), allowEditing: false },
        { dataField: 'IN_LOC_NM', caption: this.$t('in_location'), allowEditing: false },
        { dataField: 'TLG_SA_SALEORDER_M_PK', caption: '_tlg_sa_saleorder_m_pk', allowEditing: false, visible: false },
        { dataField: 'DESCRIPTION', caption: this.$t('remark'), allowEditing: true },
        { dataField: 'TLG_ST_TRANSFER_REQ_M_PK', caption: '_master_pk', allowEditing: false, visible: false },
        { dataField: 'TLG_PO_PO_D_PK', caption: 'tlg_po_po_d_pk', allowEditing: false, visible: false },
        { dataField: 'REF_UOM_01', caption: 'REF_UOM_01', allowEditing: false, visible: false },
        { dataField: 'REF_QTY_01', caption: 'REF_QTY_01', allowEditing: true, visible: false, formatFloat: 2 },
        { dataField: 'REF_UOM_02', caption: 'REF_UOM_02', allowEditing: false, visible: false },
        { dataField: 'REF_QTY_02', caption: 'REF_QTY_02', allowEditing: true, visible: false, formatFloat: 2 },
        { dataField: 'REF_SEQ', caption: 'REF_SEQ', allowEditing: false, visible: false },
        { dataField: 'TABLE_NM', caption: 'TABLE_NM', allowEditing: false, visible: false },
        { dataField: 'TABLE_PK', caption: 'TABLE_PK', allowEditing: false, visible: false },
        { dataField: 'TLG_IN_WHLOC_IN_PK', caption: 'tlg_in_whloc_in_pk', allowEditing: false, visible: false },
        { dataField: 'TLG_IN_WHLOC_OUT_PK', caption: 'tlg_in_whloc_out_pk', allowEditing: false, visible: false },
      ]
    },
    //==================================================================================
    async onBodyInit() {
      this.modelSearch.P_EMP_PK = this.user.THR_ABEMP_PK;
      this.modelSearch.P_USER_PK = this.user.PK;
      this.dataList.lstTrType = [{
        CODE: 1,
        NAME: this.$t('transfer')
      }, {
        CODE: 2,
        NAME: this.$t('rework')
      }];
      this.dataList.lstCompany = await this._getCompanyByUser2(this.user.PK);
      //this.dataList.lstSlipType = await this._getCommonCodePar('LGIN0204', 'O70');   

      let lstCommoncode = await this._getCommonCode2(['LGCM0100', 'LGIN0310', 'LGIN0305'], this.user.TCO_COMPANY_PK);
      this.dataList.lstCurrency = lstCommoncode[0];
      this.dataList.lstSlipType = lstCommoncode[2];

      let result = lstCommoncode[1];
      this.FROM_HOUR = result[0].VAL1;
      this.TO_HOUR = result[0].VAL2;
      this.DAYS = ''; //result[0].NUM1;  

      this.onAddNew_Master();
    },

    async getOUTWH() {
      this.dataList.lstOutWHSearch = await this._getWarehouseLG("", this.user.PK, "FROM_WH", "", this.modelSearch.P_COMPANY_PK);
      this.dataList.lstOutWHEntry = [...this.dataList.lstOutWHSearch];
      this.dataList.lstOutWHSearch.unshift({
        PK: "",
        TEXT: ""
      });
    },
    async getINWH() {
      this.dataList.lstInWHSearch = await this._getWarehouseLG("", this.user.PK, "TO_WH", "", this.modelSearch.P_COMPANY_PK);
      this.dataList.lstInWHEntry = [...this.dataList.lstInWHSearch];
      this.dataList.lstInWHSearch.unshift({
        PK: "",
        TEXT: ""
      });
    },

    onChangeField(obj) {
      switch (obj) {
        case 'lstCompanySearch':
          this.$refs.grdSearch.Clear();
          this.getINWH();
          this.getOUTWH();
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

    onCellDbClick(_event) {
      this.cellDblClickgrdDetail = _event;
      this.multiSelectMode = false;
      switch (_event.column.dataField) {
        case 'OUT_LOC_NM':
          this.$refs.refWHLoc.dialogIsShow = true;
          this.$refs.refWHLoc.gw_WarehousePK.value = this.modelMaster.OUT_WH_PK;
          this.objClick = 'POP_WHLOC_OUT';
          break;
        case 'IN_LOC_NM':
          this.$refs.refWHLoc.dialogIsShow = true;
          this.$refs.refWHLoc.gw_WarehousePK.value = this.modelMaster.IN_WH_PK;
          this.objClick = 'POP_WHLOC_IN';
          break;
        case "ITEM_NAME":
          break;
      }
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
        case 'OUT_PL_NM':
        case 'IN_PL_NM':
          this.$refs.refPLCenter.companyPK = this.modelSearch.P_COMPANY_PK;
          this.$refs.refPLCenter.dialogIsShow = true;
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
        }
      }
    },

    callBackLogisticCode(obj) {

    },

    DLG_POP(obj) {
      var header = [{
          dataField: "AC_CODE",
          caption: this.$t("code"),
          width: 200
        },
        {
          dataField: "AC_CD",
          caption: this.$t("ac_code"),
          width: 200
        },
        {
          dataField: "ACC_NM",
          caption: this.$t("acc_nm")
        }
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
          this.header = [{
              dataField: "ORG_NM",
              caption: this.$t("organization_name")
            },
            {
              dataField: "CODE",
              caption: this.$t("employee_id")
            },
            {
              dataField: "NAME",
              caption: this.$t("charger_nm")
            },
            {
              dataField: "FULL_FNAME",
              caption: this.$t("full_fname")
            },
            {
              dataField: "JOIN_DT",
              caption: this.$t("join_date")
            },
            {
              dataField: "PL_NM",
              caption: this.$t("pl_name")
            }
          ];
          this.dialogTitle = this.$t("employee_list");
          this.codeLabel = this.$t("employee_id");
          this.nameLabel = this.$t("employee_name");
          this.dynamicHeader = this.header;
          this.procedure = "ac_sel_employee_adv";
          break;
        case "PL_UNIT":
          this.header = [{
              dataField: "PL_CD",
              caption: this.$t("pl_code"),
              width: 200
            },
            {
              dataField: "PL_NM",
              caption: this.$t("pl_nm")
            },
            {
              dataField: "PLC_CD",
              caption: this.$t("plc_cd"),
              width: 200
            },
            {
              dataField: "PLC_NM",
              caption: this.$t("plc_nm")
            }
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

    callBackPLCenter(objData) {
      if (objData) {
        switch (this.objClick) {
          case 'OUT_PL_NM':
            this.modelMaster.OUT_PL_PK = objData.PK;
            this.modelMaster.OUT_PL_NM = objData.CODE + " - " + objData.NAME;
            break;
          case 'IN_PL_NM':
            this.modelMaster.IN_PL_PK = objData.PK;
            this.modelMaster.IN_PL_NM = objData.CODE + " - " + objData.NAME;
            break;
        }
      }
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
          } else if (this.objClick == "OUT_PL_NM") {
            this.modelMaster.OUT_PL_PK = item.PL_PK;
            this.modelMaster.OUT_PL_NM = item.PL_CD + ' - ' + item.PL_NM;
          } else if (this.objClick == "IN_PL_NM") {
            this.modelMaster.IN_PL_PK = item.PL_PK;
            this.modelMaster.IN_PL_NM = item.PL_CD + ' - ' + item.PL_NM;
          }
          break;
      }
    },

    callBackLocation(item) {
      if (item) {
        if (this.objClick == 'POP_WHLOC_OUT') {
          this.$refs.grdDetail.setCellValue("TLG_IN_WHLOC_OUT_PK", item.TLG_IN_WHLOC_PK, this.cellDblClickgrdDetail.data.PK);
          this.$refs.grdDetail.setCellValue("OUT_LOC_NM", item.LOC_NAME, this.cellDblClickgrdDetail.data.PK);
        } else if (this.objClick == 'POP_WHLOC_IN') {
          this.$refs.grdDetail.setCellValue("TLG_IN_WHLOC_IN_PK", item.TLG_IN_WHLOC_PK, this.cellDblClickgrdDetail.data.PK);
          this.$refs.grdDetail.setCellValue("IN_LOC_NM", item.LOC_NAME, this.cellDblClickgrdDetail.data.PK);
        }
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
          if (this.modelMaster.OUT_WH_PK != '') {
            this.$refs.refCurrentStockDialog.dialogIsShow = true;
            this.$refs.refCurrentStockDialog.gw_Wh.value = this.modelMaster.OUT_WH_PK;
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
        case 'btnSelectData':
          this.onSelectData();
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
        updpro: "LG_PRO_5040035_1",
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
        updpro: "LG_PRO_5040035",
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
      this.modelMaster.SLIP_NO = "***New Voucher***";
      this.modelMaster.SLIP_DATE = this._CurrentDate("");
      this.modelMaster.STATUS = "NEW";
      this.modelMaster.CHARGER_PK = this.user.THR_ABEMP_PK;
      this.modelMaster.CHARGER_NM = this.user.USER_NAME;
      // this.modelMaster.OUT_WH_PK = "";
      // this.modelMaster.IN_WH_PK = "";            
      this.modelMaster.OUT_PL_PK = "";
      this.modelMaster.OUT_PL_NM = "";
      this.modelMaster.IN_PL_PK = "";
      this.modelMaster.IN_PL_NM = "";
      this.modelMaster.REF_NO = "";
      this.modelMaster.DESCRIPTION = "";
      this.modelMaster.TOTAL_AMOUNT = "0";
      // this.modelMaster.TR_CCY = ""; 
      // this.modelMaster.EX_RATE = ""; 
      // this.modelMaster.TR_TYPE = ""; 
      // this.modelMaster.SLIP_TYPE = ""; 
      // this.modelMaster.INPUT_DATE = this._CurrentDate("");
      // this.modelMaster.INPUT_HOUR = this.GetDateTimeCurrent(); 
      this.modelMaster.TCO_COMPANY_PK = this.modelSearch.P_COMPANY_PK;
      this.modelMaster.STATUS_CODE = "0";
      this.modelMaster.TOTAL_QTY = "0";
      try {
        this.$refs.grdDetail.Clear();
      } catch {}
    },

    async onUpdMaster(p_action) {
      let v_masterPK = this.modelMaster.PK;
      this.modelMaster._rowstatus = p_action.toString().toUpperCase();
      const dso = {
        type: "control",
        selpro: "LG_SEL_5040035_1_NOCACHE",
        updpro: "LG_UPD_5040035_1",
        para: [this.modelMaster.PK],
        elname: [
          '_rowstatus', 'PK', 'SLIP_NO', 'SLIP_DATE', 'STATUS', 'CHARGER_PK', 'CHARGER_NM', 'OUT_WH_PK', 'IN_WH_PK', 'OUT_PL_PK', 'OUT_PL_NM', 'IN_PL_PK', 'IN_PL_NM',
          'REF_NO', 'DESCRIPTION', 'TOTAL_AMOUNT', 'TR_CCY', 'EX_RATE', 'TR_TYPE', 'SLIP_TYPE', 'TCO_COMPANY_PK'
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
            this.$refs.grdDetail.setValueColumnIfNull("TLG_ST_TRANSFER_REQ_M_PK", newPK);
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
          insertRow.REQ_ITEM_PK = item.TLG_IT_ITEM_PK;
          insertRow.REQ_ITEM_CODE = item.ITEM_CODE;
          insertRow.REQ_ITEM_NAME = item.ITEM_NAME;
          insertRow.REQ_UOM = item.UOM;
          insertRow.REQ_QTY = item.STOCK_QTY;
          insertRow.UNIT_PRICE = 0;
          insertRow.ITEM_AMOUNT = 0;
          insertRow.VAT_RATE = 0;
          insertRow.VAT_AMOUNT = 0;
          insertRow.TOTAL_AMOUNT = 0;
          insertRow.LOT_NO = item.LOT_NO;
          insertRow.PO_NO = item.PO_NO;
          insertRow.GRADE = item.GRADE;
          insertRow.OUT_LOC_NM = item.LOC_NAME;
          insertRow.IN_LOC_NM = '';
          insertRow.TLG_SA_SALEORDER_M_PK = item.TLG_SA_SALEORDER_M_PK;
          insertRow.DESCRIPTION = "";
          insertRow.TLG_ST_TRANSFER_REQ_M_PK = this.modelMaster.PK;
          insertRow.TLG_PO_PO_D_PK = "";
          insertRow.TLG_ST_OUTGO_RETURN_REQ_D_PK = "";
          insertRow.TLG_ST_INCOME_D_PK = "";

          insertRow.TLG_IN_WHLOC_OUT_PK = item.TLG_IN_WHLOC_PK;
          insertRow.TLG_IN_WHLOC_IN_PK = '';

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
          insertRow.REQ_ITEM_PK = item.TLG_IT_ITEM_PK;
          insertRow.REQ_ITEM_CODE = item.ITEM_CODE;
          insertRow.REQ_ITEM_NAME = item.ITEM_NAME;
          insertRow.REQ_UOM = item.UOM;

          insertRow.REQ_QTY = 0;
          insertRow.ITEM_AMOUNT = 0;
          insertRow.VAT_RATE = 0;
          insertRow.VAT_AMOUNT = 0;
          insertRow.TOTAL_AMOUNT = 0;

          insertRow.TLG_ST_TRANSFER_REQ_M_PK = this.modelMaster.PK;
          this.$refs.grdDetail.addRowStruct(insertRow);

        });
      }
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
      if (col == "IN_QTY" || col == "UNIT_PRICE") {
        dQuantiy = Number(item.IN_QTY);
        if (dQuantiy < 0) {
          this.$refs.alertDialog.showAlert("error", "Error", this.$t("value_must_greater_than_zero"));
          item.IN_QTY = "";
        }
        dAmount = Number(item.IN_QTY) * Number(item.UNIT_PRICE);

        item.ITEM_AMOUNT = dAmount;
      }

    },
    InputProcess(item, col) {
      //----------------------Calculate Amount -----
      if (this.modelOthers.CHK_AUTO == 'Y') {
        if (col == "REQ_QTY" || col == "UNIT_PRICE" || col == "VAT_RATE") {
          let dQuantiy = Number(item.REQ_QTY);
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
        sumQty = sumQty + Number(this.$refs.grdDetail.getDataSource()[i].REQ_QTY);
      }

      this.modelMaster.TOTAL_AMOUNT = sumAmount;
      this.modelMaster.TOTAL_QTY = sumQty;
    },

    //====================================================
    onSelectData() {
      if (this.modelMaster.STATUS_CODE != '2') {
        this.$refs.alertDialog.showAlert("warning", "warning", this.$t("this_slip_not_yet_submitted"));
        return;
      }
      let arrRowSelected = this.$refs.grdDetail.getSelectRowsData();

      if (arrRowSelected.length == 0) {
        this.$refs.alertDialog.showAlert("warning", "warning", this.$t("please_select_item_first"));
        return;
      } else {
        this.callBackData(arrRowSelected);
      }
    },
    callBackData(_data) {
      this.$emit("callBackData", _data);
      this.$refs.grdDetail.Clear();
      this.$refs.grdSearch.Clear();
    },
    /*NOTE: */

  }
};
</script>
