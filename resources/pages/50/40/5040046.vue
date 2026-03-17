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
            <BaseSelect :label="$t('out_warehouse')" v-model="modelSearch.P_OUT_WH_PK" :lstData="dataList.lstOutWHSearch" item-text="TEXT" item-value="PK" />
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" class="pt-0">
          <v-col md="8" class="pt-0">
            <BaseSelect :label="$t('in_warehouse')" v-model="modelSearch.P_IN_WH_PK" :lstData="dataList.lstInWHSearch" item-text="TEXT" item-value="PK" />
          </v-col>
          <v-col md="4" class="pt-0">
            <BaseSelect :label="$t('status')" v-model="itemStatus" :lstData="lstStatus" item-text="NAME" item-value="CODE" :text_all="$t('all')" />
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
            <DataGridView column-resizing-mode="widget" ref="grdSearch" sel_procedure="LG_SEL_5040046_NOCACHE" upd_procedure="" select_mode="Single" :auto_load="false" :max_height="limitHeightGrd1" @cellClick="onCellClickGrdSearch" :filter_paras="filterParamsGrdS" :update_paras="[]" :header="headerGrdS" />
          </v-col>
        </v-row>
      </v-card>
    </v-col>
    <v-col :md="cols_right" class="pa-0">
      <v-card class="pa-2 pt-0">
        <v-row align="center" justify="space-between" class="pt-3">
          <v-col md="2" class="pt-0">
            <BaseInput :label="$t('slip_no')" v-model="modelMaster.SLIP_NO" readonly />
          </v-col>

          <v-col md="2" class="pt-0">
            <BaseDatePicker :label="$t('slip_date')" v-model="modelMaster.SLIP_DATE" default :readonly="_hasValue(DAYS) ? true : false" />
          </v-col>

          <v-col class="pt-0" md="2" align="center">
            <b style="color: red">{{ this.modelMaster.STATUS }}</b>
          </v-col>

          <v-col md="6" class="pt-0">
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
            <v-row justify="end" class="mr-1" v-if="typeSite=='ILSHIN'">
              <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="isProcessing" @onclick="onClickButton('btnPrint')" />
            </v-row>
          </v-col>
        </v-row>

        <v-row align="center" justify="space-between" class="pt-0">
          <v-col md="3" class="pt-0">
            <BaseInput :label="$t('ref_no')" v-model="modelMaster.REF_NO" />
          </v-col>
          <v-col md="3" class="pt-0">
            <BaseSelect :label="$t('tr_type')" v-model="modelMaster.TR_TYPE" :lstData="dataList.lstTrType" item-text="NAME" item-value="CODE" />
          </v-col>

          <v-col md="2" class="pt-0">
            <BaseSelect :label="$t('slip_type')" v-model="modelMaster.SLIP_TYPE" :lstData="dataList.lstSlipType" item-text="NAME" item-value="CODE" />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseInput :label="$t('receiver_name')" v-model="modelMaster.RECEIVER_NAME" readonly>
              <template v-slot:append>
                <BaseButton icon_type="find" onlyIcon @onclick="onShowPopReceiver()" />
                <BaseButton icon_type="clear" onlyIcon @onclick="
                      (modelMaster.RECEIVER_NAME = ''),
                        (modelMaster.RECEIVER_PK = '')
                    " />
              </template>
            </BaseInput>
          </v-col>
          <v-col md="2" class="pt-0">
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
          <v-col md="2" class="pt-0">
            <BaseSelect :label="$t('trans_to_line')" v-model="modelMaster.TLG_PB_LINE_PK" :lstData="dataList.lstLine" item-text="LINE_NAME" item-value="PK" />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseInput :label="$t('out_pl_name')" v-model="modelMaster.OUT_PL_NM" readonly>
              <template v-slot:append>
                <BaseButton icon_type="find" onlyIcon @onclick="onClickLabel('OUT_PL_NM')" />
                <BaseButton icon_type="clear" onlyIcon @onclick="
                      (modelMaster.OUT_PL_PK = ''), (modelMaster.OUT_PL_NM = '')
                    " />
              </template>
            </BaseInput>
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseInput :label="$t('in_pl_name')" v-model="modelMaster.IN_PL_NM" readonly>
              <template v-slot:append>
                <BaseButton icon_type="find" onlyIcon @onclick="onClickLabel('IN_PL_NM')" />
                <BaseButton icon_type="clear" onlyIcon @onclick="
                      (modelMaster.IN_PL_PK = ''), (modelMaster.IN_PL_NM = '')
                    " />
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
              <BaseButton icon_type="new" :btn_text="$t('scan_bc')" :disabled="isProcessing" @onclick="onClickButton('btnScanBc')" v-if="typeSite!='ILSHIN'" />
              <BaseButton icon_type="new" :btn_text="$t('request')" :disabled="isProcessing" @onclick="onClickButton('btnAddTransReq')" />
              <BaseButton icon_type="new" :btn_text="$t('stock')" :disabled="isProcessing" @onclick="onClickButton('btnAddStock')" />
              <BaseButton icon_type="new" :btn_text="$t('free_item')" :disabled="isProcessing" @onclick="onClickButton('btnAddFreeItem')" v-if="typeSite=='ILSHIN'"/>
              <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onClickButton('btnDeleteDetail')" />
              <BaseButton icon_type="undelete" :btn_text="$t('undelete')" :disabled="isProcessing" @onclick="onClickButton('btnUnDeleteDetail')" />
            </v-row>
          </v-col>
        </v-row>
        <!-- Search Panel -->
        <v-row align="center" justify="center">
          <v-col md="12" class="pt-0">
            <DataGridView column-resizing-mode="widget" ref="grdDetail" sel_procedure="LG_SEL_5040046_2_NOCACHE" upd_procedure="LG_UPD_5040046_2" select_mode="MultipleHideBox" :auto_load="false" :max_height="limitHeightGrd2" @row-updated="onCheckUpdated" @setDataSource="onAfterLoad" @cellDblClick="onCellDbClick" :filter_paras="[modelMaster.PK]" :update_paras="updParamsGrdD" :header="headerGrdD" />
          </v-col>
        </v-row>
      </v-card>
    </v-col>
  </v-row>

  <v-dialog eager v-model="reqDialogIsShow" max-width="1500">
    <v-card outlined tile v-resize="onResize">
      <v-card-title class="headline grey lighten-2">{{ $t("stock_transfer_request") }}
      </v-card-title>
      <stocktransrequest ref="refTransRequest" :paras="[true, this.modelSearch.P_COMPANY_PK]" v-if="true" @callBackData="callBackTransReq">
      </stocktransrequest>
    </v-card>
  </v-dialog>

  <v-dialog eager v-model="showTypeRPT" max-width="400">
        <v-card outlined tile v-resize="onResize">
            <v-card-title class="headline grey lighten-2">{{ $t("stock_transfer") }}
            </v-card-title>
            <v-card-text>
                <v-row dense>
                    <v-col cols="10">
                        <BaseSelect item-value="CODE" item-text="NAME" :label="$t('type_report')" :lstData="lstRPT01" v-model="itemRPT01" disableSearch />
                    </v-col>
                    <v-col cols="2">
                        <BaseButton btn_type="icon" icon_type="excel" :btn_text="$t('report')" @onclick="reportILSHIN()" />
                    </v-col>
                </v-row>
            </v-card-text>
        </v-card>
    </v-dialog>

  <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
  <alert-dialog ref="alertDialog"></alert-dialog>
  <partnerdialog ref="delitoDialog" @callBackData="mappingPartner" />

  <currentstockdialog ref="refCurrentStockDialog" @callBackData="callBackCurrentStock"></currentstockdialog>
  <freeitemdialog ref="refFreeItemDialog" @callBackData="callBackFreeItem"></freeitemdialog>
  <warehouselocationdialog ref="refWHLoc" @callBackData="callBackLocation" />

  <costcenterdialog ref="refPLCenter" @returnData="callBackPLCenter"></costcenterdialog>

  <lgmapbarcodedialog01 ref="refLGMapBarcodeDialog01" @callBackData="callBackMapBarcode" />

  <dialogReceiver ref="dialogReceiver" @callBackData="receiveDataFromDialogReceiver" txtNamePop="get_receiver">
  </dialogReceiver>

  <dialogScanBarcode ref="dialogScanBarcode" :objMaster="objMasterSB" @refresh="refresh"></dialogScanBarcode>
</v-container>
</template>

<script>
import moment from "moment";
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import partnerdialog from "@/components/dialog/PartnerDialogAll";
import currentstockdialog from "@/components/dialog/CurrentStockDialog";
import costcenterdialog from "@/components/dialog/CostCenterDialog";
import freeitemdialog from "@/components/dialog/FreeItemDialog";
import warehouselocationdialog from "@/components/dialog/WarehouseLocationDialog";
import stocktransrequest from "@/pages/50/40/5040035";

import lgmapbarcodedialog01 from "@/components/dialog/LGMapBarcodeDialog01";
import dialogReceiver from "@/pages/50/30/5030051_POPUP_1"; // pop get receiver from Stock Out
import dialogScanBarcode from "@/components/dialog/LGBarcodeScan";

export default {
  layout: "default",
  middleware: "user",

  components: {
    dialogScanBarcode,
    dialogReceiver,
    ConfirmDialog,
    AlertDialog,
    currentstockdialog,
    partnerdialog,
    costcenterdialog,
    freeitemdialog,
    warehouselocationdialog,
    stocktransrequest,
    lgmapbarcodedialog01,
  },

  data: () => ({
    showTypeRPT: false,
    lstRPT01: [
      { CODE: "01", NAME: "Stock Transfer (Type 1)", },
      { CODE: "02", NAME: "Stock Transfer (Type 2)", },
    ],
    itemRPT01: "01",
    typeSite:"",
    itemStatus:"",
    lstStatus:[
      {
        CODE: 1,
        NAME: 'SAVED',
      },
      {
        CODE: 2,
        NAME: 'SUBMITTED',
      },
      {
        CODE: 3,
        NAME: 'APPROVED',
      },
      {
        CODE: 4,
        NAME: 'CANCEL',
      },
    ],
    objMasterSB: {
      MasterPK: 0,
      WHPK: 0,
      isYNLoc: false,
      WHName: "na",
      Type: "TRANS",
    },
    reqDialogIsShow: false,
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
      lstTrType: [],
      lstLine: []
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
      INPUT_DATE: "",
      INPUT_HOUR: "",
      TCO_COMPANY_PK: "",
      STATUS_CODE: "",
      TOTAL_QTY: "0",
      RECEIVER_NAME: "",
      RECEIVER_PK: "",
      TLG_PB_LINE_PK: "",
    },

    modelOthers: {
      QTY: 0,
      ITEMS: 0,
      CHK_AUTO: "Y",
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
    "modelMaster.TR_CCY"(val) {
      this.reloadExRate();
    },
  },
  async mounted() {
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
  },
  computed: {
    limitHeightGrd1() {
      return this.windowHeight * 0.63;
    },
    limitHeightGrd2() {
      return (
        this.windowHeight * 0.58 + 45 * (this._hasValue(this.DAYS) ? 0 : 1)
      );
    },
    user() {
      return this.$store.getters["auth/user"];
    },
    cwCommonParam() {
      return {
        ...this.$store.getters["auth/cwCommonParam"],
      };
    },
    filterParamsGrdS() {
      const params = [
        this.modelSearch.P_OUT_WH_PK,
        this.modelSearch.P_IN_WH_PK,
        this.modelSearch.P_SEARCH_NO,
        this.modelSearch.P_FROM_DT,
        this.modelSearch.P_TO_DT,
        this.modelSearch.P_EMP_PK,
        this.modelSearch.P_EMP_YN,
        this.modelSearch.P_COMPANY_PK,
        this.modelSearch.P_USER_PK,
        this.itemStatus
      ];
      return params;
    },
    headerGrdS() {
      const header = [
      { dataField: "PK", caption: this.$t("pk"), allowEditing: false, visible: false, }, 
      { dataField: "STATUS", caption: this.$t("status"), allowEditing: false, }, 
      { dataField: "SLIP_NO", caption: this.$t("slip_ref_no"), allowEditing: false, }, 
      { dataField: "SLIP_DATE", caption: this.$t("date"), allowEditing: false, dataType: "date", }, 
      { dataField: "OUT_WH_NAME", caption: this.$t("out_wh"), allowEditing: false, }, 
      { dataField: "IN_WH_NAME", caption: this.$t("in_wh"), allowEditing: false, }, 
      { dataField: "COMPANY_NAME", caption: this.$t("company"), allowEditing: false, },
      ];
      return header;
    },
    updParamsGrdD() {
      const params = [
      "PK", "SEQ", "REF_NO", "REQ_ITEM_PK", "REQ_ITEM_CODE", "REQ_ITEM_NAME", "TR_ITEM_PK", "TR_ITEM_CODE", "TR_ITEM_NAME", "ITEM_BC", "REQ_QTY", "REQ_UOM", "TR_QTY", "TR_UOM", "REF_QTY", "REQ_UOM", "UNIT_PRICE", "ITEM_AMOUNT", "VAT_RATE", "VAT_AMOUNT", "TOTAL_AMOUNT", "LOT_NO", "PO_NO", "GRADE", "OUT_LOC_NM", "IN_LOC_NM", "TLG_ST_TRANSFER_REQ_D_PK", "DESCRIPTION", "TLG_ST_TRANSFER_M_PK", "TLG_PO_PO_D_PK", "NULL_02", "REF_SEQ", "REF_UOM_01", "REF_QTY_01", "REF_UOM_02", "REF_QTY_02", "TLG_SA_SALEORDER_M_PK", "TLG_IN_WHLOC_IN_PK", "TLG_IN_WHLOC_OUT_PK", "REF_QTY_2", "REF_UOM_2", "EXPIRE_DATE_1", "FREE_QTY_01", "FREE_QTY_02", "FREE_QTY_03", "FREE_CODE_01", "FREE_CODE_02", "FREE_CODE_03", "FREE_DATE_01", "FREE_DATE_02", "FREE_DATE_03",
      ];
      return params;
    },
    headerGrdD() {
      const header = [
      { dataField: "PK", caption: "pk", allowEditing: false, visible: false, }, 
      { dataField: "SEQ", caption: this.$t("seq"), allowEditing: false, }, 
      { dataField: "REF_NO", caption: this.$t("ref_no"), allowEditing: true, }, 
      { dataField: "REQ_ITEM_PK", caption: "_req_item_pk", allowEditing: false, visible: false, }, 
      { dataField: "REQ_ITEM_CODE", caption: this.$t("req_item_code"), allowEditing: false, visible: this.isShowHideCols, }, 
      { dataField: "REQ_ITEM_NAME", caption: this.$t("req_item_name"), allowEditing: false, visible: this.isShowHideCols, }, 
      { dataField: "TR_ITEM_PK", caption: "_trans_item_pk", allowEditing: false, visible: false, }, 
      { dataField: "TR_ITEM_CODE", caption: this.$t("trans_item_code"), allowEditing: false, }, 
      { dataField: "TR_ITEM_NAME", caption: this.$t("trans_item_name"), allowEditing: false, },  { dataField: "EXPIRE_DATE_1", caption: this.$t("expire_date_1"), allowEditing: true, dataType: "date", visible: this.cwCommonParam.SHOW_EXPIRE_DATE == "Y", },  { dataField: "ITEM_BC", caption: this.$t("item_bc"), allowEditing: false, formatFloat: 0, }, 
      { dataField: "REQ_QTY", caption: this.$t("req_qty"), allowEditing: false, formatFloat: 2, visible: this.isShowHideCols, }, 
      { dataField: "REQ_UOM", caption: this.$t("uom"), allowEditing: false, visible: this.isShowHideCols, }, 
      { dataField: "TR_QTY", caption: this.$t("trans_qty"), allowEditing: true, formatFloat: 2, }, 
      { dataField: "TR_UOM", caption: this.$t("uom"), allowEditing: false, }, 
      { dataField: "REQ_QTY", caption: this.$t("req_qty"), allowEditing: true, formatFloat: 2, }, 
      { dataField: "REF_QTY", caption: this.$t("ref_qty"), allowEditing: true, formatFloat: 0, visible: this.cwCommonParam.SHOW_REF_QTY == "Y", }, 
      { dataField: "REF_UOM", caption: this.$t("ref_uom"), allowEditing: false, visible: this.cwCommonParam.SHOW_REF_QTY == "Y", }, 
      { dataField: "REF_QTY_2", caption: this.$t("ref_qty_2"), allowEditing: true, formatFloat: 0, visible: this.cwCommonParam.SHOW_REF_QTY_2 == "Y", }, 
      { dataField: "REF_UOM_2", caption: this.$t("ref_uom_2"), allowEditing: false, visible: this.cwCommonParam.SHOW_REF_QTY_2 == "Y", },  { dataField: "UNIT_PRICE", caption: this.$t("u_price"), allowEditing: true, formatFloat: 3, visible: this.isShowHideCols, }, 
      { dataField: "ITEM_AMOUNT", caption: this.$t("item_amt"), allowEditing: true, formatFloat: 2, visible: this.isShowHideCols, }, 
      { dataField: "VAT_RATE", caption: this.$t("tax_rate"), allowEditing: true, formatFloat: 0, visible: this.isShowHideCols, }, 
      { dataField: "VAT_AMOUNT", caption: this.$t("tax_amt"), allowEditing: true, formatFloat: 2, visible: this.isShowHideCols, }, 
      { dataField: "TOTAL_AMOUNT", caption: this.$t("total_amt"), allowEditing: false, formatFloat: 2, visible: this.isShowHideCols, },  { dataField: "LOT_NO", caption: this.$t("lot_no"), allowEditing: true, }, 
      { dataField: "PO_NO", caption: this.$t("po_no"), allowEditing: false, }, 
      { dataField: "GRADE", caption: this.$t("grade"), allowEditing: false, }, 
      { dataField: "OUT_LOC_NM", caption: this.$t("out_location"), allowEditing: false, }, 
      { dataField: "IN_LOC_NM", caption: this.$t("in_location"), allowEditing: false, }, 
      { dataField: "TLG_ST_TRANSFER_REQ_D_PK", caption: "tlg_st_transfer_req_d_pk", allowEditing: false, visible: false, }, 
      { dataField: "DESCRIPTION", caption: this.$t("remark"), allowEditing: true, }, 
      { dataField: "TLG_ST_TRANSFER_M_PK", caption: "_st_transfer_m_pk", allowEditing: false, visible: false, }, 
      { dataField: "TLG_PO_PO_D_PK", caption: "tlg_po_po_d_pk", allowEditing: false, visible: false, }, 
      { dataField: "NULL_02", caption: "NULL_02", allowEditing: false, visible: false, }, 
      { dataField: "REF_SEQ", caption: "REF_SEQ", allowEditing: false, visible: false, }, 
      { dataField: "REF_UOM_01", caption: "REF_UOM_01", allowEditing: false, visible: false, }, 
      { dataField: "REF_QTY_01", caption: "REF_QTY_01", allowEditing: true, visible: false, formatFloat: 2, }, 
      { dataField: "REF_UOM_02", caption: "REF_UOM_02", allowEditing: false, visible: false, }, 
      { dataField: "REF_QTY_02", caption: "REF_QTY_02", allowEditing: true, visible: false, formatFloat: 2, }, 
      { dataField: "TLG_SA_SALEORDER_M_PK", caption: "_tlg_sa_saleorder_m_pk", allowEditing: false, visible: false, }, 
      { dataField: "TLG_IN_WHLOC_IN_PK", caption: "tlg_in_whloc_in_pk", allowEditing: false, visible: false, }, 
      { dataField: "TLG_IN_WHLOC_OUT_PK", caption: "tlg_in_whloc_out_pk", allowEditing: false, visible: false, }, 
      { dataField: "FREE_QTY_01", caption: this.cwCommonParam.COL1_CAP, allowEditing: true, dataType: this.cwCommonParam.COL1_TYPE, formatFloat: this.cwCommonParam.COL1_NUMBER, visible: this.cwCommonParam.COL1_SHOW == "Y", }, 
      { dataField: "FREE_QTY_02", caption: this.cwCommonParam.COL2_CAP, allowEditing: true, dataType: this.cwCommonParam.COL2_TYPE, formatFloat: this.cwCommonParam.COL2_NUMBER, visible: this.cwCommonParam.COL2_SHOW == "Y", }, 
      { dataField: "FREE_QTY_03", caption: this.cwCommonParam.COL3_CAP, allowEditing: true, dataType: this.cwCommonParam.COL3_TYPE, formatFloat: this.cwCommonParam.COL3_NUMBER, visible: this.cwCommonParam.COL3_SHOW == "Y", }, 
      { dataField: "FREE_CODE_01", caption: this.cwCommonParam.COL4_CAP, allowEditing: true, dataType: this.cwCommonParam.COL4_TYPE, visible: this.cwCommonParam.COL4_SHOW == "Y", }, 
      { dataField: "FREE_CODE_02", caption: this.cwCommonParam.COL5_CAP, allowEditing: true, dataType: this.cwCommonParam.COL5_TYPE, visible: this.cwCommonParam.COL5_SHOW == "Y", }, 
      { dataField: "FREE_CODE_03", caption: this.cwCommonParam.COL6_CAP, allowEditing: true, dataType: this.cwCommonParam.COL6_TYPE, visible: this.cwCommonParam.COL6_SHOW == "Y", }, 
      { dataField: "FREE_DATE_01", caption: this.cwCommonParam.COL7_CAP, allowEditing: true, dataType: this.cwCommonParam.COL7_TYPE, visible: this.cwCommonParam.COL7_SHOW == "Y", }, 
      { dataField: "FREE_DATE_02", caption: this.cwCommonParam.COL8_CAP, allowEditing: true, dataType: this.cwCommonParam.COL8_TYPE, visible: this.cwCommonParam.COL8_SHOW == "Y", }, 
      { dataField: "FREE_DATE_03", caption: this.cwCommonParam.COL9_CAP, allowEditing: true, dataType: this.cwCommonParam.COL9_TYPE, visible: this.cwCommonParam.COL9_SHOW == "Y", },
      ];
      return header;
    },
  },

  methods: {
    async reportILSHIN(){
      let report = ""
      switch (this.itemRPT01) {
        case "01":
          report = "stock_transfer_type_1_" + moment(new Date()).format("DD-MM-YYYY_HH-mm-ss");
          try {
            this._ExcelSaveAs(
              await this.$axios.$get("/dso/makereport", {
                responseType: "blob",
                params: {
                  template: "report/50/40/rpt_5040046_t1_ilshin.xlsx",
                  excel: JSON.stringify([{
                    sheet: 1,
                    insertRange: [
                      {
                        range: "C1:G3",
                        proc: "LG_RPT_BASIC_INFO_3",
                        params: [this.user.USER_ID, this.user.TCO_COMPANY_PK],
                      },
                      {
                        range: "C5:L6",
                        proc: "LG_RPT_5040046_1_NC",
                        params: [this.modelMaster.PK],
                      },
                      {
                        range: "G11:G11",
                        proc: "LG_RPT_5040046_3_NC",
                        params: [this.modelMaster.PK],
                      },
                    ],
                    insertRows: [{
                      startRow: 10,
                      proc: "LG_RPT_5040046_2_NC",
                      params: [this.modelMaster.PK],
                    },],
                  },]),
                  convert: "xlsx",
                },
              }),
              report + ".xlsx"
            );
          } catch (e) {
            this.showNotification(
              "danger",
              this.$t("fail_to_export_report"),
              "",
              4000
            );
          }
          break;
        case "02":
        report = "stock_transfer_type_2_" + moment(new Date()).format("DD-MM-YYYY_HH-mm-ss");
          try {
            this._ExcelSaveAs(
              await this.$axios.$get("/dso/makereport", {
                responseType: "blob",
                params: {
                  template: "report/50/40/rpt_5040046_t2_ilshin.xlsx",
                  excel: JSON.stringify([{
                    sheet: 1,
                    insertRange: [
                      {
                        range: "C1:I3",
                        proc: "LG_RPT_BASIC_INFO_3",
                        params: [this.user.USER_ID, this.user.TCO_COMPANY_PK],
                      },
                      {
                        range: "A5:H8",
                        proc: "LG_RPT_5040046_1_NC",
                        params: [this.modelMaster.PK],
                      },
                      {
                        range: "H12:H12",
                        proc: "LG_RPT_5040046_3_NC",
                        params: [this.modelMaster.PK],
                      },
                    ],
                    insertRows: [{
                      startRow: 11,
                      proc: "LG_RPT_5040046_2_NC",
                      params: [this.modelMaster.PK],
                    },],
                  },]),
                  convert: "xlsx",
                },
              }),
              report + ".xlsx"
            );
          } catch (e) {
            this.showNotification(
              "danger",
              this.$t("fail_to_export_report"),
              "",
              4000
            );
          }
          break;
        default:
          break;
      }
    },
    onReport(){
      this.showTypeRPT = true;
    },
    async reloadExRate() {
      const dsoExRate = {
        type: "list",
        selpro: "LG_PRO_GET_EXT_RATE_NODEJS",
        para: [this.modelMaster.INPUT_DATE, this.modelMaster.TR_CCY, "SELL"],
      };
      const res = await this._dsoCall(dsoExRate, "select", false);
      this.modelMaster.EX_RATE = res[0].RTN;
    },
    refresh(val) {
      if (val == 1) {
        this.$refs.grdDetail.Clear();
        this.$refs.grdDetail.loadData();
      }
    },
    receiveDataFromDialogReceiver(data) {
      this.modelMaster.RECEIVER_NAME = data[0].FULL_NAME;
      this.modelMaster.RECEIVER_PK = data[0].PK;
    },
    onShowPopReceiver() {
      this.$refs.dialogReceiver.dialogIsShow = true;
    },
    //==================================================================================
    async onBodyInit() {
      this.modelSearch.P_EMP_PK = this.user.THR_ABEMP_PK;
      this.modelSearch.P_USER_PK = this.user.PK;
      this.dataList.lstTrType = [{
          CODE: 1,
          NAME: this.$t("transfer"),
        },
        {
          CODE: 2,
          NAME: this.$t("rework"),
        },
        {
          CODE: 3,
          NAME: this.$t("exchange"),
        },
      ];
      this.dataList.lstCompany = await this._getCompanyByUser2(this.user.PK);
      this.dataList.lstSlipType = await this._getCommonCodePar('LGIN0204', 'O70');

      let lstCommoncode = await this._getCommonCode2(
        ["LGCM0100", "LGIN0310", "LGIN0305"],
        this.user.TCO_COMPANY_PK
      );
      this.dataList.lstCurrency = lstCommoncode[0];
      if (this.typeSite == "OT MOTOR") {
        this.dataList.lstSlipType = lstCommoncode[2];
      }

      let result = lstCommoncode[1];
      this.FROM_HOUR = result[0].VAL1;
      this.TO_HOUR = result[0].VAL2;
      this.DAYS = result[0].NUM1;

      this.onAddNew_Master();
    },

    async getLine() {
        const dso = {
            type: "list",
            selpro: "GSF20_LG_SEL_COMPANY_USER_LINE",
            para: [this.modelSearch.P_COMPANY_PK, this.user.PK],
        };

        this.dataList.lstLine = await this._dsoCall(dso, "select", false);
        this.dataList.lstLine.unshift({
            PK: "",
            LINE_NAME: "",
        });
        this.modelMaster.TLG_PB_LINE_PK = "";
    },

    async getOUTWH() {
      this.dataList.lstOutWHSearch = await this._getWarehouseLG(
        "",
        this.user.PK,
        "FROM_WH",
        "",
        this.modelSearch.P_COMPANY_PK
      );
      this.dataList.lstOutWHEntry = [...this.dataList.lstOutWHSearch];
      this.dataList.lstOutWHSearch.unshift({
        PK: "",
        TEXT: "",
      });
    },
    async getINWH() {
      this.dataList.lstInWHSearch = await this._getWarehouseLG(
        "",
        this.user.PK,
        "TO_WH",
        "",
        this.modelSearch.P_COMPANY_PK
      );
      this.dataList.lstInWHEntry = [...this.dataList.lstInWHSearch];
      this.dataList.lstInWHSearch.unshift({
        PK: "",
        TEXT: "",
      });
    },

    onChangeField(obj) {
      switch (obj) {
        case "lstCompanySearch":
          this.$refs.grdSearch.Clear();
          this.getINWH();
          this.getOUTWH();
          this.getLine();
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
      let hours =
        date.getHours() < 10 ? "0" + date.getHours() : date.getHours();
      let minutes =
        date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes();
      let HoursMinutes = hours + ":" + minutes;
      return HoursMinutes;
    },
    OnChangeInputDate() {
      this.CalculateVoucherDate();
    },
    CalculateVoucherDate() {
      let numvalue1 = Number(this.DAYS);
      let cha_value1 = this.FROM_HOUR.replace(":", "");
      let cha_value2 = this.TO_HOUR.replace(":", "");
      let date_day = new Date(
        this.modelMaster.INPUT_DATE.substr(0, 4),
        this.modelMaster.INPUT_DATE.substr(4, 2) - 1,
        this.modelMaster.INPUT_DATE.substr(6, 2)
      );
      let date_hours = this.modelMaster.INPUT_HOUR.replace(":", "");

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
      if (this.modelMaster.PK != _event.data.PK) {
        this.modelMaster.PK = _event.data.PK;
        this.onUpdMaster("select");
      }
    },

    onCellDbClick(_event) {
      this.cellDblClickgrdDetail = _event;
      this.multiSelectMode = false;
      switch (_event.column.dataField) {
        case "OUT_LOC_NM":
          this.$refs.refWHLoc.dialogIsShow = true;
          this.$refs.refWHLoc.gw_WarehousePK.value = this.modelMaster.OUT_WH_PK;
          this.objClick = "POP_WHLOC_OUT";
          break;
        case "IN_LOC_NM":
          this.$refs.refWHLoc.dialogIsShow = true;
          this.$refs.refWHLoc.gw_WarehousePK.value = this.modelMaster.IN_WH_PK;
          this.objClick = "POP_WHLOC_IN";
          break;
        case "ITEM_NAME":
          break;

        case "ITEM_BC":
          if (!this._hasValue(_event.data.PK)) {
            this.$refs.alertDialog.showAlert(
              "warning",
              "Error",
              "please_save_detail_first"
            );
            return;
          }

          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_TABLE_MASTER_PK =
            this.modelMaster.PK;
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_TABLE_DETAIL_PK =
            _event.data.PK;
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_TABLE_MASTER_NM =
            "TLG_ST_TRANSFER_M";
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_TABLE_DETAIL_NM =
            "TLG_ST_TRANSFER_D";
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_ITEM_PK =
            _event.data.TR_ITEM_PK;
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_WH_PK =
            this.modelMaster.OUT_WH_PK;
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_LOC_PK =
            _event.data.TLG_IN_WHLOC_OUT_PK;
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_LOT_NO =
            _event.data.LOT_NO;
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_PO_NO =
            _event.data.PO_NO;
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_TYPE = "OUT";

          this.$refs.refLGMapBarcodeDialog01.dialogIsShow = true;

          break;
      }
    },

    callBackMapBarcode(obj) {},

    onClickLabel(obj) {
      if (this.isPopYN) {
        return;
      }
      this.objClick = obj;
      switch (obj) {
        case "DELI_TO":
          this.$refs.delitoDialog.dialogIsShow = true;
          break;
        case "OUT_PL_NM":
        case "IN_PL_NM":
          this.$refs.refPLCenter.companyPK = this.modelSearch.P_COMPANY_PK;
          this.$refs.refPLCenter.dialogIsShow = true;
          break;
      }
    },

    mappingPartner(item) {
      if (item) {
        switch (this.objClick) {
          case "DELI_TO":
            this.modelMaster.TCO_BUSPARTNER_PK = item.PK;
            this.modelMaster.PARTNER_NAME =
              item.PARTNER_ID + " - " + item.PARTNER_NAME;
            break;
        }
      }
    },

    callBackLogisticCode(obj) {},

    callBackPLCenter(objData) {
      if (objData) {
        switch (this.objClick) {
          case "OUT_PL_NM":
            this.modelMaster.OUT_PL_PK = objData.PK;
            this.modelMaster.OUT_PL_NM = objData.CODE + " - " + objData.NAME;
            break;
          case "IN_PL_NM":
            this.modelMaster.IN_PL_PK = objData.PK;
            this.modelMaster.IN_PL_NM = objData.CODE + " - " + objData.NAME;
            break;
        }
      }
    },

    callBackLocation(item) {
      if (item) {
        if (this.objClick == "POP_WHLOC_OUT") {
          this.$refs.grdDetail.setCellValue(
            "TLG_IN_WHLOC_OUT_PK",
            item.TLG_IN_WHLOC_PK,
            this.cellDblClickgrdDetail.data.PK
          );
          this.$refs.grdDetail.setCellValue(
            "OUT_LOC_NM",
            item.LOC_NAME,
            this.cellDblClickgrdDetail.data.PK
          );
        } else if (this.objClick == "POP_WHLOC_IN") {
          this.$refs.grdDetail.setCellValue(
            "TLG_IN_WHLOC_IN_PK",
            item.TLG_IN_WHLOC_PK,
            this.cellDblClickgrdDetail.data.PK
          );
          this.$refs.grdDetail.setCellValue(
            "IN_LOC_NM",
            item.LOC_NAME,
            this.cellDblClickgrdDetail.data.PK
          );
        }
      }
    },

    onClickButton(obj) {
      if (obj != "btnAgreeCF") {
        this.objClick = obj;
      }
      switch (obj) {
        case "btnSearch":
          this.$refs.grdSearch.loadData();
          break;
        case "btnMakeIncome":
          if (this._hasValue(this.modelMaster.PK)) {
            this.$refs.confirmDialog.showConfirm(
              this.$t("do_you_want_make_income_slip")
            );
          }
          break;
        case "btnAddNewMaster":
          this.onAddNew_Master();
          break;
        case "btnSaveMaster":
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
        case "btnDelMaster":
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_delete"),
            "warning"
          );
          break;
        case "btnSubmit":
          this.submitType = "SUBMIT";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_submit"));
          break;
        case "btnCancel":
          this.submitType = "CANCEL";
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_cancel"),
            "warning"
          );
          break;
        case "btnScanBc":
          if (this.modelMaster.PK != 0) {
            this.objMasterSB.MasterPK = this.modelMaster.PK;
            this.objMasterSB.WHPK = 0;
            this.dataList.lstInWHEntry.forEach((ee1) => {
              if (
                this.modelMaster.IN_WH_PK == ee1.PK &&
                ee1.TEXT.indexOf("CASTING WORKSHOP") >= 0
              ) {
                this.objMasterSB.WHPK = ee1.PK;
                this.objMasterSB.WHName = "CASTING WORKSHOP";
              }
            });
            this.objMasterSB.isYNLoc = true;

            this.$refs.dialogScanBarcode.dialogIsShow = true;
          } else {
            this.showNotification(
              "warning",
              this.$t("please_choose_one_item"),
              "",
              3000
            );
          }
          break;
        case "btnAddTransReq":
          this.$refs.refTransRequest.modelSearch.P_COMPANY_PK =
            this.modelSearch.P_COMPANY_PK;
          this.$refs.refTransRequest.modelSearch.P_STATUS = "4";
          this.$refs.refTransRequest.isPopYN = true;
          this.$refs.refTransRequest.isDi = true;
          this.reqDialogIsShow = true;
          break;
        case "btnAddStock":
          if (this.modelMaster.OUT_WH_PK != "") {
            this.$refs.refCurrentStockDialog.dialogIsShow = true;
            this.$refs.refCurrentStockDialog.gw_Wh.value =
              this.modelMaster.OUT_WH_PK;
            this.$refs.refCurrentStockDialog.gw_Wh.disabled = true;
            this.$refs.refCurrentStockDialog.gw_StockDate.disabled = true;
            this.$refs.refCurrentStockDialog.dataGrid2 = [];
            this.$refs.refCurrentStockDialog.dataGrid1 = [];
          } else {
            this.$refs.alertDialog.showAlert(
              "error",
              "Error Occurs",
              this.$t("msg_pls_select_out_warehouse_first")
            );
          }
          break;
        case "btnAddFreeItem":
          this.$refs.refFreeItemDialog.dialogIsShow = true;
          this.$refs.refFreeItemDialog.dataGrid1 = [];
          this.$refs.refFreeItemDialog.dataGrid2 = [];
          break;
        case "btnDeleteDetail":
          this.objClick = "btnDeleteDetail";
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_delete"),
            "warning"
          );
          break;
        case "btnUnDeleteDetail":
          this.$refs.grdDetail.unDeleteRows();
          break;
        case "btnPrint":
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
        updpro: "LG_PRO_5040046",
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
      if (this.objClick === "btnSubmit") {
        this.onSubmit("SUBMIT");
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
      this.modelMaster.TR_CCY = "VND";
      this.modelMaster.EX_RATE = 1;
      // this.modelMaster.TR_TYPE = "";
      // this.modelMaster.SLIP_TYPE = "";
      if(this.typeSite == "OT MOTOR"){
        this.modelMaster.SLIP_TYPE = "";
      }
      this.modelMaster.INPUT_DATE = this._CurrentDate("");
      this.modelMaster.INPUT_HOUR = this.GetDateTimeCurrent();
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
        selpro: "LG_SEL_5040046_1_NOCACHE",
        updpro: "LG_UPD_5040046_1",
        para: [this.modelMaster.PK],
        elname: [
          "_rowstatus", "PK", "SLIP_NO", "SLIP_DATE", "STATUS", "CHARGER_PK", "CHARGER_NM", "OUT_WH_PK", "IN_WH_PK", "OUT_PL_PK", "OUT_PL_NM", "IN_PL_PK", "IN_PL_NM", "REF_NO", "DESCRIPTION", "TOTAL_AMOUNT", "TR_CCY", "EX_RATE", "TR_TYPE", "SLIP_TYPE", "INPUT_DATE", "INPUT_HOUR", "TCO_COMPANY_PK", "RECEIVER_PK", "TLG_PB_LINE_PK"
        ],
        data: this.modelMaster,
      };
      let rows = await this._dsoCall(dso, p_action, false);
      if (rows) {
        if (p_action == "delete") {
          this.onAddNew_Master();
          let index_grid_left = this.$refs.grdSearch
            .getDataSource()
            .map(function (e) {
              return e.PK;
            })
            .indexOf(v_masterPK);
          if (index_grid_left > -1) {
            this.$refs.grdSearch.getDataSource().splice(index_grid_left, 1);
          }
        } else {
          this.modelMaster = {
            ...rows,
          };
          if (p_action == "update" || p_action == "insert") {
            let newPK = this.modelMaster.PK;
            this.$refs.grdDetail.setValueColumnIfNull(
              "TLG_ST_TRANSFER_M_PK",
              newPK
            );
            this.$refs.grdDetail.saveData();
          } else if (p_action == "select") {
            this.$refs.grdDetail.loadData();
          }
        }
      }
    },

    callBackTransReq(objData) {
      if (objData) {
        objData.forEach((item) => {
          let insertRow = {};
          insertRow.PK = this._uniqueID();
          insertRow.SEQ = this.$refs.grdDetail.getDataSource().length + 1;
          insertRow.REF_NO = item.REF_NO;
          insertRow.REQ_ITEM_PK = item.REQ_ITEM_PK;
          insertRow.REQ_ITEM_CODE = item.REQ_ITEM_CODE;
          insertRow.REQ_ITEM_NAME = item.REQ_ITEM_NAME;
          insertRow.TR_ITEM_PK = item.REQ_ITEM_PK;
          insertRow.TR_ITEM_CODE = item.REQ_ITEM_CODE;
          insertRow.TR_ITEM_NAME = item.REQ_ITEM_NAME;
          insertRow.REQ_QTY = item.REQ_QTY;
          insertRow.REQ_UOM = item.REQ_UOM;
          insertRow.TR_QTY = item.REQ_QTY;
          insertRow.TR_UOM = item.REQ_UOM;

          insertRow.UNIT_PRICE = item.UNIT_PRICE;

          insertRow.ITEM_AMOUNT = item.ITEM_AMOUNT;
          insertRow.VAT_RATE = item.VAT_RATE;
          insertRow.VAT_AMOUNT = item.VAT_AMOUNT;
          insertRow.TOTAL_AMOUNT = item.TOTAL_AMOUNT;

          insertRow.LOT_NO = item.LOT_NO;
          insertRow.PO_NO = item.PO_NO;
          insertRow.GRADE = item.GRADE;
          insertRow.OUT_LOC_NM = item.OUT_LOC_NM;
          insertRow.IN_LOC_NM = item.IN_LOC_NM;
          insertRow.TLG_ST_TRANSFER_REQ_D_PK = item.PK;
          insertRow.DESCRIPTION = item.DESCRIPTION;
          insertRow.TLG_ST_TRANSFER_M_PK = this.modelMaster.PK;
          insertRow.TLG_PO_PO_D_PK = "";
          insertRow.NULL_02 = "";
          insertRow.REF_SEQ = item.REF_SEQ;
          insertRow.REF_UOM_01 = item.REF_UOM_01;
          insertRow.REF_QTY_01 = item.REF_QTY_01;
          insertRow.REF_UOM_02 = item.REF_UOM_02;
          insertRow.REF_QTY_02 = item.REF_QTY_02;
          insertRow.TLG_SA_SALEORDER_M_PK = item.TLG_SA_SALEORDER_M_PK;
          insertRow.TLG_IN_WHLOC_IN_PK = item.TLG_IN_WHLOC_IN_PK;
          insertRow.TLG_IN_WHLOC_OUT_PK = item.TLG_IN_WHLOC_OUT_PK;

          insertRow.REF_QTY = item.REF_QTY;
          insertRow.REF_QTY_2 = item.REF_QTY_2;
          insertRow.REF_UOM = item.REF_UOM;
          insertRow.REF_UOM_2 = item.REF_UOM_2;

          insertRow._rowstatus = "i";

          this.InputProcess(insertRow);

          this.$refs.grdDetail.addRowStruct(insertRow);
        });

        this.modelMaster.OUT_WH_PK =
          this.$refs.refTransRequest.modelMaster.OUT_WH_PK;
        this.modelMaster.IN_WH_PK =
          this.$refs.refTransRequest.modelMaster.IN_WH_PK;
        this.modelMaster.OUT_PL_PK =
          this.$refs.refTransRequest.modelMaster.OUT_PL_PK;
        this.modelMaster.OUT_PL_NM =
          this.$refs.refTransRequest.modelMaster.OUT_PL_NM;
        this.modelMaster.IN_PL_PK =
          this.$refs.refTransRequest.modelMaster.IN_PL_PK;
        this.modelMaster.IN_PL_NM =
          this.$refs.refTransRequest.modelMaster.IN_PL_NM;
        this.modelMaster.TR_CCY = this.$refs.refTransRequest.modelMaster.TR_CCY;
        this.modelMaster.REF_NO =
          this.$refs.refTransRequest.modelMaster.SLIP_NO;

        this.TotalAmount();
      }
      this.reqDialogIsShow = false;
    },

    callBackCurrentStock(objData) {
      if (objData) {
        objData.forEach((item) => {
          let insertRow = {};
          insertRow.PK = this._uniqueID();
          insertRow.SEQ = this.$refs.grdDetail.getDataSource().length + 1;
          insertRow.REF_NO = "";
          insertRow.REQ_ITEM_PK = item.TLG_IT_ITEM_PK;
          insertRow.REQ_ITEM_CODE = item.ITEM_CODE;
          insertRow.REQ_ITEM_NAME = item.ITEM_NAME;
          insertRow.TR_ITEM_PK = item.TLG_IT_ITEM_PK;
          insertRow.TR_ITEM_CODE = item.ITEM_CODE;
          insertRow.TR_ITEM_NAME = item.ITEM_NAME;
          insertRow.REQ_UOM = "";
          insertRow.REQ_QTY = 0;
          insertRow.TR_UOM = item.UOM;
          insertRow.TR_QTY = item.STOCK_QTY;
          insertRow.UNIT_PRICE = 0;
          insertRow.ITEM_AMOUNT = 0;
          insertRow.VAT_RATE = 0;
          insertRow.VAT_AMOUNT = 0;
          insertRow.TOTAL_AMOUNT = 0;
          insertRow.LOT_NO = item.LOT_NO;
          insertRow.PO_NO = item.PO_NO;
          insertRow.GRADE = item.GRADE;
          insertRow.OUT_LOC_NM = item.LOC_NAME;
          insertRow.IN_LOC_NM = "";
          insertRow.TLG_ST_TRANSFER_REQ_D_PK = "";
          insertRow.DESCRIPTION = "";
          insertRow.TLG_ST_TRANSFER_M_PK = this.modelMaster.PK;
          insertRow.TLG_PO_PO_D_PK = "";

          insertRow.TLG_SA_SALEORDER_M_PK = item.TLG_SA_SALEORDER_M_PK;
          insertRow.TLG_IN_WHLOC_IN_PK = "";
          insertRow.TLG_IN_WHLOC_OUT_PK = item.TLG_IN_WHLOC_PK;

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
          insertRow.TR_ITEM_PK = item.TLG_IT_ITEM_PK;
          insertRow.TR_ITEM_CODE = item.ITEM_CODE;
          insertRow.TR_ITEM_NAME = item.ITEM_NAME;
          insertRow.TR_UOM = item.UOM;

          insertRow.TR_QTY = 0;
          insertRow.ITEM_AMOUNT = 0;
          insertRow.VAT_RATE = 0;
          insertRow.VAT_AMOUNT = 0;
          insertRow.TOTAL_AMOUNT = 0;

          insertRow.TLG_ST_TRANSFER_M_PK = this.modelMaster.PK;
          this.$refs.grdDetail.addRowStruct(insertRow);
        });
      }
    },

    onCheckUpdated(e, colName) {
      if (!this.isPopYN) {
        this.InputProcess(e.data, colName);
      }
    },

    InputProcess(item, col) {
      //----------------------Calculate Amount -----
      if (this.modelOthers.CHK_AUTO == "Y") {
        if (col == "TR_QTY" || col == "UNIT_PRICE" || col == "VAT_RATE") {
          let dQuantiy = Number(item.TR_QTY);
          let dPrice = Number(item.UNIT_PRICE);
          let dAmount = dQuantiy * dPrice;
          let dVATAmount = (dAmount * Number(item.VAT_RATE)) / 100;
          let dTotalAmount = dAmount + dVATAmount;
          item.ITEM_AMOUNT = dAmount;
          item.VAT_AMOUNT = dVATAmount;
          item.TOTAL_AMOUNT = dTotalAmount;
        } else if (col == "ITEM_AMOUNT") {
          let dVATAmount =
            (Number(item.ITEM_AMOUNT) * Number(item.VAT_RATE)) / 100;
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
        sumAmount =
          sumAmount +
          Number(this.$refs.grdDetail.getDataSource()[i].TOTAL_AMOUNT);
        sumQty =
          sumQty + Number(this.$refs.grdDetail.getDataSource()[i].TR_QTY);
      }

      this.modelMaster.TOTAL_AMOUNT = sumAmount;
      this.modelMaster.TOTAL_QTY = sumQty;
    },

    //====================================================

    /*NOTE: */
  },
};
</script>
