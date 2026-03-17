<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row no-gutters>
        <v-col :md="cols_left" class="clsLeft pa-0">
            <v-card class="pa-2 pt-0">
                <v-row align="center" justify="space-between">
                    <v-col md="4">
                        <BaseDatePicker :label="$t('from_date')" v-model="modelSearch.P_FROM_DT" start />
                    </v-col>
                    <v-col md="1">~</v-col>
                    <v-col md="4">
                        <BaseDatePicker :label="$t('to_date')" v-model="modelSearch.P_TO_DT" default />
                    </v-col>
                    <v-col md="3">
                        <v-row justify="end" class="mr-1">
                            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onSearchLeft" />
                        </v-row>
                    </v-col>
                </v-row>
                <v-row align="center" justify="space-between">
                    <v-col md="12" class="pt-0">
                        <BaseSelect :label="$t('company')" v-model="modelSearch.P_TCO_COMPANY_PK" :lstData="dataList.lstCompany" item-text="TEXT" item-value="PK" @change="onChangeField('lstCompanySearch')" />
                    </v-col>
                </v-row>
                <v-row align="center" justify="space-between">
                    <v-col md="12" class="pt-0">
                        <BaseSelect :label="$t('warehouse')" v-model="modelSearch.P_OUT_WH_PK" :lstData="dataList.lstWareHouseSearch" item-text="TEXT" item-value="PK" />
                    </v-col>
                </v-row>
                <v-row align="center" justify="space-between">
                    <v-col md="12" class="pt-0">
                        <BaseInput :label="$t('slip_no_search')" v-model="modelSearch.P_SEARCH_NO" />
                    </v-col>
                </v-row>
                <v-row align="center" justify="space-between">
                    <v-col md="12" class="pt-0">
                        <BaseInput :label="$t('dep_line_search')" v-model="modelSearch.P_LINE_DEPT" />
                    </v-col>
                </v-row>
                <v-row align="center" justify="space-between">
                    <v-col md="9" class="pt-0">
                        <BaseInput :label="$t('item')" v-model="modelSearch.P_ITEM" />
                    </v-col>
                    <v-col md="3" class="pt-0">
                        <BaseCheckbox :label="$t('user_yn')" true-value="Y" false-value="N" v-model="modelSearch.P_EMP_YN" />
                    </v-col>
                </v-row>
                <v-row>
                    <v-col cols="12">
                        <DataGridView column-resizing-mode="widget" ref="grdSearch" sel_procedure="LG_SEL_5030051_SEARCH" select_mode="Single" :auto_load="false" :max_height="heightGridLeft" :filter_paras="filterParamsGrdS" @onSelectionChanged="onSelectionChangedLeft" @cellClick="OncellClickGridLeft" :header="headerGrdS" />
                    </v-col>
                </v-row>
            </v-card>
        </v-col>
        <v-col :md="cols_right" class="pa-0">
            <v-card class="pa-2 pt-0">
                <v-row align="center" justify="space-between">
                    <v-col md="2">
                        <BaseInput :label="$t('slip_no')" readonly v-model="modelMaster.SLIP_NO" />
                    </v-col>
                    <v-col md="2">
                        <BaseDatePicker :label="$t('slip_date')" v-model="modelMaster.OUT_DATE" default :readonly="_hasValue(DAYS) ? true : false" />
                    </v-col>
                    <v-col class="px-0" md="1" style="text-align: center">
                        <b style="color: red">{{ $t(modelMaster.STATUS) }}</b>
                    </v-col>
                    <v-col md="7" style="text-align: right">
                        <v-row justify="end" class="mr-1">
                            <BaseButton icon_type="add_new" :btn_text="$t('new')" :disabled="isPopYN || isProcessing" @onclick="onClickButton('btnAddNew')" />
                            <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isPopYN || isProcessing" @onclick="onClickButton('btnDelete')" />
                            <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isPopYN || isProcessing" @onclick="onClickButton('btnSaveMaster')" />
                            <BaseButton icon_type="submit" :btn_text="$t('submit')" :disabled="isPopYN || modelMaster.STATUS_CODE == '3'" @onclick="onClickButton('btnSubmit')" />
                            <BaseButton icon_type="cancel" :btn_text="$t('cancel')" :disabled="isPopYN || modelMaster.STATUS_CODE != '3'" @onclick="onClickButton('btnCancel')" />
                            <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="isPopYN || isProcessing" @onclick="onClickButton('btnPrint')" />
                        </v-row>
                    </v-col>
                </v-row>
                <v-row align="center" justify="space-between" class="pt-0" v-show="this._hasValue(this.DAYS) ? true : false">
                    <v-col md="2" class="pt-0">
                        <BaseDatePicker :label="$t('input_dt')" v-model="modelMaster.INPUT_DATE" default />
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
                    <v-col md="2" class="pt-0"> </v-col>
                </v-row>

                <v-row align="center" justify="space-between">
                    <v-col md="4" class="pt-0">
                        <BaseInput :label="$t('ref_no')" v-model="modelMaster.REF_NO" />
                    </v-col>
                    <v-col md="4" class="pt-0">
                        <BaseInput :label="$t('charger_name')" v-model="modelMaster.CHARGER_NM" readonly />
                    </v-col>
                    <v-col md="4" class="pt-0">
                        <BaseInput :label="$t('receiver_name')" v-model="modelMaster.RECEIVER_NAME" readonly>
                            <template v-slot:append>
                                <BaseButton icon_type="find" onlyIcon @onclick="onShowPopReceiver()" />
                                <BaseButton icon_type="clear" onlyIcon @onclick=" (modelMaster.RECEIVER_NAME = ''), (modelMaster.RECEIVER_PK = '') " />
                            </template>
                        </BaseInput>
                    </v-col>
                </v-row>

                <v-row align="center" justify="space-between">
                    <v-col md="4" class="pt-0">
                        <BaseSelect :label="$t('warehouse')" v-model="modelMaster.OUT_WH_PK" :lstData="dataList.lstWareHouse" item-text="TEXT" item-value="PK" />
                    </v-col>
                    <v-col md="4" class="pt-0">
                        <BaseSelect :label="$t('out_to')" v-model="modelMaster.TLG_PB_LINE_PK" :lstData="dataList.lstLine" item-text="LINE_NAME" item-value="PK" />
                    </v-col>
                    <v-col cols="4" class="pt-0">
                        <BaseInput :label="$t('pl_id')" v-model="modelMaster.PL_NM" readonly>
                            <template v-slot:append>
                                <BaseButton icon_type="find" onlyIcon @onclick="DLG_POP('PL_UNIT')" />
                                <BaseButton icon_type="clear" onlyIcon @onclick=" (modelMaster.PL_PK = ''), (modelMaster.CENTER_ID = ''), (modelMaster.PL_NM = '') " />
                            </template>
                        </BaseInput>
                    </v-col>
                </v-row>

                <v-row align="center" justify="space-between">
                    <v-col md="4" class="pt-0">
                        <BaseSelect :label="$t('out_type')" v-model="modelMaster.OUT_TYPE" :lstData="dataList.lstSlipType" item-text="NAME" item-value="CODE" />
                    </v-col>
                    <v-col md="4" class="pt-0">
                        <BaseSelect :label="$t('out_type')" v-model="modelMaster.TLG_PO_DEPT_PK" :lstData="dataList.lstDept" item-text="NAME" item-value="PK" />
                    </v-col>
                    <v-col md="2" class="pt-0">
                        <BaseSelect :label="$t('lstCurrency')" v-model="modelMaster.CCY" :lstData="dataList.lstCurrency" item-text="NAME" item-value="CODE" />
                    </v-col>
                    <v-col md="2" class="pt-0">
                        <BaseInput :label="$t('ex_rate')" v-model="modelMaster.EX_RATE" number="4" />
                    </v-col>
                </v-row>

                <v-row align="center" justify="space-between">
                    <v-col md="12" class="pt-0">
                        <BaseInput :label="$t('remark')" v-model="modelMaster.DESCRIPTION" />
                    </v-col>
                </v-row>

                <v-row dense>
                    <v-col md="1">
                        <BaseButton btn_type="icon" :icon_type="isShowLeft ? 'left' : 'right'" :btn_text="isShowLeft ? $t('collapse') : $t('expand')" :disabled="isProcessing" @onclick="onShowLeft" />
                    </v-col>
                    <v-col md="1">
                        <BaseButton btn_type="icon" :icon_type="isShowHideCols ? 'eye_on' : 'eye_off'" :btn_text="isShowHideCols ? $t('hide_cols') : $t('show_cols')" :disabled="isProcessing" @onclick="onShowHideCols" />
                    </v-col>
                    <v-col md="1">
                        <BaseInput :label="$t('items')" v-model="modelOthers.ITEMS" number="0" readonly />
                    </v-col>
                    <v-col md="1">
                        <BaseInput :label="$t('out_qty')" v-model="modelOthers.OUT_QTY" :number="formatNumber.OUT_QTY" readonly />
                    </v-col>
                    <v-col md="2">
                        <BaseInput :label="$t('total_amt')" v-model="modelMaster.AMOUNT" :number="formatNumber.F_ITEM_AMT" readonly />
                    </v-col>
                    <v-col md="1">
                        <BaseCheckbox :label="$t('auto_cal')" true-value="Y" false-value="N" v-model="modelOthers.AUTO_CAL" />
                    </v-col>
                    <v-col md="1"></v-col>
                    <v-col md="4">
                        <div class="d-flex justify-end">
                            <BaseButton icon_type="new" :btn_text="$t('request')" :disabled="isPopYN || isProcessing" @onclick="onClickButton('btnAddReq')" />
                            <BaseButton icon_type="new" :btn_text="$t('po')" :disabled="isPopYN || isProcessing" @onclick="onClickButton('btnAddPO')" />
                            <BaseButton icon_type="new" :btn_text="$t('stock')" :disabled="isPopYN || isProcessing" @onclick="onClickButton('btnStock')" />
                            <BaseButton icon_type="new" :btn_text="$t('freeitem')" :disabled="isPopYN || isProcessing" @onclick="onClickButton('btnFreeItem')" />
                        </div>
                    </v-col>
                </v-row>
                <v-row dense>
                    <v-col md="5"></v-col>
                    <v-col md="1">
                        <div class="d-flex justify-center">
                            <BaseButton icon_type="process" :btn_text="$t('cal_amt')" :disabled="isProcessing" @onclick="onClickButton('btnCalAmt')" />
                        </div>
                    </v-col>
                    <v-col md="4"></v-col>
                    <v-col md="1">
                        <div class="d-flex justify-center">
                            <BaseButton icon_type="new" :btn_text="$t('scan_bc')" :disabled="isPopYN || isProcessing" @onclick="onClickButton('btnScanBc')" />
                        </div>
                    </v-col>
                    <v-col md="1">
                        <div class="d-flex justify-center">
                            <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isPopYN || isProcessing" @onclick="onClickButton('btnDeleteDetail')" />
                        </div>
                    </v-col>
                </v-row>

                <v-row align="center" justify="space-between" class="pa-0">
                    <v-col cols="12" class="pt-0">
                        <DataGridView column-resizing-mode="widget" ref="grdDetail" sel_procedure="LG_SEL_5030051_2_NOCACHE" upd_procedure="LG_UPD_5030051_2" select_mode="MultipleHideBox" :auto_load="false" :max_height="heightGrid_detail" @row-updated="onCheckUpdated" @setDataSource="setDataSource" @cellDblClick="onCellDbClick" :filter_paras="[this.modelMaster.PK]" :update_paras="filterParamsGrdD" :header="headerGrdD" />
                    </v-col>
                </v-row>
            </v-card>
        </v-col>
    </v-row>
    <current-stock-dialog ref="refCurrentStockDialog" @callBackData="callBackCurrentStock"></current-stock-dialog>
    <free-item-dialog ref="refFreeItemDialog" @callBackData="callBackFreeItem"></free-item-dialog>
    <cost-center-dialog ref="refPLCenter" :companyPK="user.P_TCO_COMPANY_PK" @returnData="callBackPLCenter">
    </cost-center-dialog>
    <logistic-code-dialog ref="refLogisticCode" @callBackData="callBackLogisticCode"></logistic-code-dialog>
    <budget-dialog ref="refbudget" :companyPK="user.TCO_COMPANY_PK" @returnData="mappingBudget"></budget-dialog>
    <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
    <alert-dialog ref="alertDialog"></alert-dialog>

    <partner-dialog ref="partnerDialog" @callBackData="mappingPartner" />
    <dynamic-dialog ref="dlg_pop" :companyPK="modelSearch.P_TCO_COMPANY_PK" :header="dynamicHeader" :codeLabel="codeLabel" :nameLabel="nameLabel" :dialogTitle="dialogTitle" :procedure="procedure" :moreParas="moreParas" :autoSearch="autoSearch" @returnData="CallBack_DLG"></dynamic-dialog>
    <po-dialog ref="refPODialog" @callBackData="callBackPO"></po-dialog>
    <account-dialog ref="accountDialog" :multiSelectMode="multiSelectMode" @returnAccountInfo="mappingAccount"></account-dialog>
    <warehouse-location-dialog ref="refWHLoc" @callBackData="callBackLocation"></warehouse-location-dialog>

    <lgmapbarcodedialog01 ref="refLGMapBarcodeDialog01" @callBackData="callBackMapBarcode" />

    <dialogScanBarcode ref="dialogScanBarcode" :objMaster="objMasterSB" @refresh="refresh"></dialogScanBarcode>

    <dialogReceiver ref="dialogReceiver" @callBackData="receiveDataFromDialogReceiver" txtNamePop="get_receiver">
    </dialogReceiver>

    <v-dialog eager v-model="reqDialogIsShow" max-width="1500">
        <v-card outlined tile v-resize="onResize">
            <v-card-title class="headline grey lighten-2">{{ $t("stock_out_request") }}
            </v-card-title>
            <stockoutrequest ref="refOutRequest" :paras="[true]" v-if="true" @callBackData="callBackOutReq">
            </stockoutrequest>
        </v-card>
    </v-dialog>
    <v-dialog eager v-model="showTypeRPT" max-width="400">
        <v-card outlined tile v-resize="onResize">
            <v-card-title class="headline grey lighten-2">{{ $t("stock_outgoing") }}
            </v-card-title>
            <v-card-text>
                <v-row dense>
                    <v-col cols="10">
                        <BaseSelect item-value="CODE" item-text="NAME" :label="$t('type_report')" :lstData="lstRPT01" v-model="itemRPT01" disableSearch />
                    </v-col>
                    <v-col cols="2">
                        <BaseButton btn_type="icon" icon_type="excel" :btn_text="$t('report')" @onclick="reportILSHIN01()" />
                    </v-col>
                </v-row>
            </v-card-text>
        </v-card>
    </v-dialog>

</v-container>
</template>

<script>
import moment from "moment";
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import CurrentStockDialog from "@/components/dialog/CurrentStockDialog";
import CostCenterDialog from "@/components/dialog/CostCenterDialog";
import LogisticCodeDialog from "@/components/dialog/LogisticCodeDialog";
import WarehouseLocationDialog from "@/components/dialog/WarehouseLocationDialog";
import FreeItemDialog from "@/components/dialog/FreeItemDialog";
import dialogScanBarcode from "@/components/dialog/LGBarcodeScan";
import dialogReceiver from "@/pages/50/30/5030051_POPUP_1";
import stockoutrequest from "@/pages/50/30/5030040";

import DatePicker from "@/components/control/DatePicker";
import DataGridView from "@/components/control/DataGridView";
import PartnerDialog from "@/components/dialog/PartnerDialog";
import DynamicDialog from "@/components/dialog/DynamicDialog";
import BudgetDialog from "@/components/dialog/BudgetDialog";
import AccountDialog from "@/components/dialog/AccountDialog";

import PoDialog from "@/components/part/50/30/5030050_PO1";

import lgmapbarcodedialog01 from "@/components/dialog/LGMapBarcodeDialog01";

export default {
  layout: "default",
  middleware: "user",

  components: {
    stockoutrequest,
    dialogScanBarcode,
    dialogReceiver,
    "date-picker": DatePicker,
    "partner-dialog": PartnerDialog,
    "billto-dialog": PartnerDialog,
    "delito-dialog": PartnerDialog,
    "shipto-dialog": PartnerDialog,
    "budget-dialog": BudgetDialog,
    "account-dialog": AccountDialog,
    DynamicDialog,
    DataGridView,
    ConfirmDialog,
    AlertDialog,
    CurrentStockDialog,
    FreeItemDialog,
    CostCenterDialog,
    LogisticCodeDialog,
    WarehouseLocationDialog,
    PoDialog,

    lgmapbarcodedialog01,
  },
  data: () => ({
    lstRPT01: [
      { CODE: "01", NAME: "English - Vietnamese - Amount", },
      { CODE: "02", NAME: "English - Amount", },
      { CODE: "03", NAME: "English - Vietnamese", },
      { CODE: "04", NAME: "English", },
      { CODE: "05", NAME: "-", },
      { CODE: "06", NAME: "Output Voucher", }
    ],
    itemRPT01: "05",
    showTypeRPT: false,
    typeSite: "",
    reqDialogIsShow: false,
    objMasterSB: {
      MasterPK: 0,
      WHPK: 0,
      isYNLoc: false,
      Type: "OUT",
    },
    seft: this,
    selectedBudget: {},
    headerGrid: [],
    dataList: {
      lstCompany: [],
      lstWareHouse: [],
      lstWareHouseSearch: [],
      lstSlipType: [],
      lstCurrency: [],
      lstLine: [],
      lstDept: [],
    },

    modelSearch: {
      P_FROM_DT: "",
      P_TO_DT: "",
      P_TCO_COMPANY_PK: "",
      P_OUT_WH_PK: "",
      P_PARTNER: "",
      P_SEARCH_NO: "",
      P_EMP_YN: "N",
      P_LINE_DEPT: "",
    },

    modelMaster: {
      _rowstatus: "",
      PK: "",
      SLIP_NO: "",
      OUT_DATE: "",
      INPUT_DATE: "",
      INPUT_HOUR: "00:00",
      CHARGER_PK: "",
      CHARGER_NM: "",
      TLG_PB_LINE_PK: "",
      OUT_WH_PK: "",
      PL_PK: "",
      PL_NM: "",
      DESCRIPTION: "",
      STATUS: "",
      REF_NO: "",
      AMOUNT: 0,
      CCY: "",
      EX_RATE: "",
      OUT_TYPE: "",
      RECEIVER_NAME: "",
      RECEIVER_PK: "",
      TLG_PO_DEPT_PK: "",
      TCO_COMPANY_PK: "",
    },

    formatNumber: {
      CCY: "",
      F_REQ_QTY: 0,
      F_OUT_QTY: 2,
      F_UNIT_PRICE: 0,
      F_ITEM_AMT: 0,
      F_TAX_RATE: 0,
      F_TAX_AMT: 0,
      F_TOTAL_AMT: 0,
      F_REF_QTY: 2,

      M_REQ_QTY: "",
      M_OUT_QTY: "",
      M_UNIT_PRICE: "",
      M_ITEM_AMT: "",
      M_TAX_RATE: "",
      M_TAX_AMT: "",
      M_TOTAL_AMT: "",
      M_REF_QTY: "",

      AUTO_CAL: "Y",
    },
    modelOthers: {
      ITEMS: 0,
      OUT_QTY: 0,
      AUTO_CAL: "Y",
    },
    selectedRowsData: [],
    dataGrid1: [],
    dataGrid2: [],
    objClick: "",
    isLoadData: "0",

    FROM_HOUR: "",
    TO_HOUR: "",
    DAYS: "",

    radType: "",
    isShowLeft: true,
    cols_right: 9,
    cols_left: 3,
    isPopYN: false,
    isPopup: false,
    isShowHideCols: false,
    addNewYN: false,
    multiSelectMode: false,

    dynamicHeader: [],
    codeLabel: "",
    nameLabel: "",
    dialogTitle: "",
    procedure: "",
    moreParas: null,
    autoSearch: false,
    action_dlg: "",

    formatQty: "###,###,###.##",
    formatUnitPrice: "###,###,###.####",
    formatAmount: "###,###,###.##",
    roundQty: 2,
    roundUnitPrice: 4,
    roundAmount: 2,

    gw_btnSubmit: {
      disabled: false,
      visibled: false,
    },
    gw_btnSave: {
      disabled: false,
      visibled: true,
    },
    gw_btnDelete: {
      disabled: false,
      visibled: false,
    },
    gw_btnDeleteDetail: {
      disabled: false,
      visibled: true,
    },
    gw_btnSaveDetail: {
      disabled: false,
      visibled: true,
    },
    gw_btnLoadStock: {
      disabled: false,
      visibled: true,
    },
    gw_btnAddPO: {
      disabled: false,
      visibled: true,
    },
    gw_btnFreeItem: {
      disabled: false,
      visibled: true,
    },
    // gw_btnProcCalcAdjQty: { disabled: false, visibled: true },
    gw_btnShowAllCol: {
      disabled: false,
      visibled: true,
      value: false,
    },

    cellDblClickgrdDetail: {},
  }),
  created() {
    /*TODO: */
    this.radType = "0";

    this.modelMaster.CHARGER_PK = this.user.THR_ABEMP_PK;
    this.modelMaster.CHARGER_NM = this.user.USER_NAME;
    this.modelMaster.SLIP_DATE = this._CurrentDate("-");
    this.modelMaster.INPUT_DATE = this._CurrentDate("-");

    //this.DSO_SEL_5030051_FORMAT_01("select");
    this.SYS_SEL_LIST_COMPANY([this.user.PK]);
  },
  watch: {
    "modelMaster.CCY"(val) {
      this.reloadExRate();
    },
    selectedBudget(value) {
      let tmp = JSON.parse(value);
      this.modelMaster.TAC_ABBUDGET_PK = tmp.PK;
      console.log("watch");
    },
  },
  async mounted() {
    this.LG_LST_5030051(["SLIPTYPE", "O10", this.user.PK]);
    this.LG_LST_5030051(["DEPARTMENT", "O10", this.user.PK]);
    this.getListCodes();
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
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGridLeft() {
      switch (this.$vuetify.breakpoint.name) {
        case "lg":
          return this.windowHeight * 0.5;
          break;
        case "xl":
          return this.windowHeight * 0.58;
          break;
        default:
          return this.windowHeight * 0.5;
      }
    },
    heightGrid_detail() {
      let addHeight = this._hasValue(this.DAYS) == true ? -40 : 0;
      switch (this.$vuetify.breakpoint.name) {
        case "lg":
          return this.windowHeight * 0.48 + addHeight;
          break;
        case "xl":
          return this.windowHeight * 0.58 + addHeight;
          break;
        default:
          return this.windowHeight * 0.48 + addHeight;
      }
    },
    cwCommonParam() {
      return {
        ...this.$store.getters["auth/cwCommonParam"],
      };
    },
    filterParamsGrdS() {
      const params = [
        this.modelSearch.P_OUT_WH_PK,
        this.modelSearch.P_SEARCH_NO,
        this.modelSearch.P_FROM_DT,
        this.modelSearch.P_TO_DT,
        this.user.THR_ABEMP_PK,
        this.modelSearch.P_EMP_YN,
        this.modelSearch.P_ITEM,
        this.modelSearch.P_LINE_DEPT,
        this.modelSearch.P_TCO_COMPANY_PK,
        this.user.PK,
      ];
      return params;
    },
    headerGrdS() {
      const header = [
        { dataField: "STATUS", caption: this.$t("status"), allowEditing: false, },
        { dataField: "SLIP_NO", caption: this.$t("slip_no"), allowEditing: false, },
        { dataField: "OUT_DATE", caption: this.$t("slip_date"), allowEditing: false, dataType: "date", format: this.curLang.DATE_FORMAT, },
        { dataField: "DEPT_NAME", caption: this.$t("dept"), allowEditing: false, },
        { dataField: "LINE_NAME", caption: this.$t("line"), allowEditing: false, },
        { dataField: "COMPANY_NAME", caption: this.$t("company"), allowEditing: false, },
      ];
      return header;
    },
    filterParamsGrdD() {
      const params = [
        'PK', 'SEQ', 'REF_NO', 'REQ_ITEM_PK', 'REQ_ITEM_CODE', 'REQ_ITEM_NAME', 'OUTGO_ITEM_PK', 'OUT_ITEM_CODE', 'OUT_ITEM_NAME', 'REQ_QTY', 'REQ_UOM', 'OUT_QTY', 'OUT_UOM', 'REF_QTY', 'REF_UOM', 'UNIT_PRICE', 'ITEM_AMOUNT', 'VAT_RATE', 'VAT_AMOUNT', 'TOTAL_AMOUNT', 'LOT_NO', 'ITEM_BC', 'PO_NO', 'GRADE', 'LOC_NAME', 'TLG_IN_WHLOC_PK', 'DESCRIPTION', 'TLG_ST_OUTGO_M_PK', 'TLG_PO_PO_D_PK', 'TLG_ST_OUTGO_REQ_D_PK', 'TABLE_PK', 'TABLE_NAME', 'TLG_SA_SALEORDER_M_PK', 'REF_QTY_2', 'REF_UOM_2', 'EXPIRE_DATE_1', 'FREE_QTY_01', 'FREE_QTY_02', 'FREE_QTY_03', 'FREE_CODE_01', 'FREE_CODE_02', 'FREE_CODE_03', 'FREE_DATE_01', 'FREE_DATE_02', 'FREE_DATE_03',
      ]
      return params
    },
    headerGrdD() {
      const header = [
        { dataField: 'SEQ', caption: this.$t('seq'), allowEditing: false, },
        { dataField: 'REF_NO', caption: this.$t('ref_no'), allowEditing: true, },
        { dataField: 'REQ_ITEM_CODE', caption: this.$t('req_item_code'), allowEditing: false, visible: this.isShowHideCols, },
        { dataField: 'REQ_ITEM_NAME', caption: this.$t('req_item_name'), allowEditing: false, visible: this.isShowHideCols, },
        { dataField: 'OUT_ITEM_CODE', caption: this.$t('out_item_code'), allowEditing: false, },
        { dataField: 'OUT_ITEM_NAME', caption: this.$t('out_item_name'), allowEditing: false, },
        { dataField: 'EXPIRE_DATE_1', caption: this.$t('expire_date_1'), allowEditing: true, dataType: 'date', visible: this.cwCommonParam.SHOW_EXPIRE_DATE == 'Y', },
        { dataField: 'ITEM_BC', caption: this.$t('item_bc'), allowEditing: false, formatFloat: 0, },
        { dataField: 'REQ_QTY', caption: this.$t('req_qty'), allowEditing: true, formatFloat: this.formatNumber.F_REQ_QTY, visible: this.isShowHideCols, },
        { dataField: 'REQ_UOM', caption: this.$t('uom'), allowEditing: true, visible: this.isShowHideCols, },
        { dataField: 'OUT_QTY', caption: this.$t('out_qty'), allowEditing: true, formatFloat: this.formatNumber.F_OUT_QTY, },
        { dataField: 'OUT_UOM', caption: this.$t('uom'), allowEditing: false, },
        { dataField: 'REF_QTY', caption: this.$t('ref_qty'), allowEditing: true, formatFloat: 0, visible: this.cwCommonParam.SHOW_REF_QTY == 'Y', },
        { dataField: 'REF_UOM', caption: this.$t('ref_uom'), allowEditing: false, visible: this.cwCommonParam.SHOW_REF_QTY == 'Y', },
        { dataField: 'REF_QTY_2', caption: this.$t('ref_qty_2'), allowEditing: true, formatFloat: 0, visible: this.cwCommonParam.SHOW_REF_QTY_2 == 'Y', },
        { dataField: 'REF_UOM_2', caption: this.$t('ref_uom_2'), allowEditing: false, visible: this.cwCommonParam.SHOW_REF_QTY_2 == 'Y', },
        { dataField: 'UNIT_PRICE', caption: this.$t('unit_price'), allowEditing: true, formatFloat: this.formatNumber.F_UNIT_PRICE, },
        { dataField: 'ITEM_AMOUNT', caption: this.$t('item_amt'), allowEditing: false, formatFloat: this.formatNumber.F_ITEM_AMT, },
        { dataField: 'VAT_RATE', caption: this.$t('vat_rate'), allowEditing: true, formatFloat: 0, },
        { dataField: 'VAT_AMOUNT', caption: this.$t('vat_amt'), allowEditing: false, formatFloat: this.formatNumber.F_TAX_AMT, },
        { dataField: 'TOTAL_AMOUNT', caption: this.$t('total_amt'), allowEditing: false, formatFloat: this.formatNumber.TOTAL_AMT, },
        { dataField: 'LOT_NO', caption: this.$t('lot_no'), allowEditing: true, },
        { dataField: 'PO_NO', caption: this.$t('po_no'), allowEditing: false, },
        { dataField: 'GRADE', caption: this.$t('grade'), allowEditing: false, },
        { dataField: 'LOC_NAME', caption: this.$t('loc_name'), allowEditing: false, }, { dataField: 'DESCRIPTION', caption: this.$t('remark'), allowEditing: true, },
        { dataField: 'FREE_QTY_01', caption: this.cwCommonParam.COL1_CAP, allowEditing: true, dataType: this.cwCommonParam.COL1_TYPE, formatFloat: this.cwCommonParam.COL1_NUMBER, visible: this.cwCommonParam.COL1_SHOW == 'Y', },
        { dataField: 'FREE_QTY_02', caption: this.cwCommonParam.COL2_CAP, allowEditing: true, dataType: this.cwCommonParam.COL2_TYPE, formatFloat: this.cwCommonParam.COL2_NUMBER, visible: this.cwCommonParam.COL2_SHOW == 'Y', },
        { dataField: 'FREE_QTY_03', caption: this.cwCommonParam.COL3_CAP, allowEditing: true, dataType: this.cwCommonParam.COL3_TYPE, formatFloat: this.cwCommonParam.COL3_NUMBER, visible: this.cwCommonParam.COL3_SHOW == 'Y', },
        { dataField: 'FREE_CODE_01', caption: this.cwCommonParam.COL4_CAP, allowEditing: true, dataType: this.cwCommonParam.COL4_TYPE, visible: this.cwCommonParam.COL4_SHOW == 'Y', },
        { dataField: 'FREE_CODE_02', caption: this.cwCommonParam.COL5_CAP, allowEditing: true, dataType: this.cwCommonParam.COL5_TYPE, visible: this.cwCommonParam.COL5_SHOW == 'Y', },
        { dataField: 'FREE_CODE_03', caption: this.cwCommonParam.COL6_CAP, allowEditing: true, dataType: this.cwCommonParam.COL6_TYPE, visible: this.cwCommonParam.COL6_SHOW == 'Y', },
        { dataField: 'FREE_DATE_01', caption: this.cwCommonParam.COL7_CAP, allowEditing: true, dataType: this.cwCommonParam.COL7_TYPE, visible: this.cwCommonParam.COL7_SHOW == 'Y', },
        { dataField: 'FREE_DATE_02', caption: this.cwCommonParam.COL8_CAP, allowEditing: true, dataType: this.cwCommonParam.COL8_TYPE, visible: this.cwCommonParam.COL8_SHOW == 'Y', },
        { dataField: 'FREE_DATE_03', caption: this.cwCommonParam.COL9_CAP, allowEditing: true, dataType: this.cwCommonParam.COL9_TYPE, visible: this.cwCommonParam.COL9_SHOW == 'Y', },
      ]
      return header
    }
  },
  methods: {
    async reportILSHINtype04() {
      // this.showNotification("warning", this.$t("no_data_to_export"), '');
      let report = "stock_out_en_1_" + moment(new Date()).format("DD-MM-YYYY_HH-mm-ss");
      try {
        this._ExcelSaveAs(
          await this.$axios.$get("/dso/makereport", {
            responseType: "blob",
            params: {
              template: "report/50/30/rpt_5030051_t3_ilshin.xlsx",
              excel: JSON.stringify([{
                sheet: 2,
                insertRange: [
                  { range: "C1:L3", proc: "LG_RPT_BASIC_INFO_3", params: [this.user.USER_ID, this.user.TCO_COMPANY_PK], },
                  { range: "A5:L8", proc: "LG_RPT_5030051_T1_1_NC", params: [this.modelMaster.PK], },
                  { range: "J13:J13", proc: "LG_RPT_5030051_T1_3_NC", params: [this.modelMaster.PK], },
                ],
                insertRows: [{
                  startRow: 12,
                  proc: "LG_RPT_5030051_T3_2_NC",
                  params: [this.modelMaster.PK],
                },],
              },]),
              convert: "xlsx",
            },
          }),
          report + ".xlsx"
        );
      } catch (e) {
        this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
      }
      //
      report = "stock_out_en_2_" + moment(new Date()).format("DD-MM-YYYY_HH-mm-ss");
      try {
        this._ExcelSaveAs(
          await this.$axios.$get("/dso/makereport", {
            responseType: "blob",
            params: {
              template: "report/50/30/rpt_5030051_t5_ilshin.xlsx",
              excel: JSON.stringify([{
                sheet: 1,
                insertRange: [
                  { range: "C1:I3", proc: "LG_RPT_BASIC_INFO_3", params: [this.user.USER_ID, this.user.TCO_COMPANY_PK], },
                  { range: "C5:I8", proc: "LG_RPT_5030051_T5_1_NC", params: [this.modelMaster.PK], },
                  { range: "G13:G15", proc: "LG_RPT_5030051_T5_3_NC", params: [this.modelMaster.PK], },
                ],
                insertRows: [{
                  startRow: 12,
                  proc: "LG_RPT_5030051_T5_2_NC",
                  params: [this.modelMaster.PK],
                },],
              },]),
              convert: "xlsx",
            },
          }),
          report + ".xlsx"
        );
      } catch (e) {
        this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
      }
      this.showTypeRPT = false
    },
    async reloadExRate() {
      const dsoExRate = {
        type: "list",
        selpro: "LG_PRO_GET_EXT_RATE_NODEJS",
        para: [this.modelMaster.INPUT_DATE, this.modelMaster.CCY, "SELL"],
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
    // New funtions
    onShowHideCols() {
      this.isShowHideCols = !this.isShowHideCols;
      this.$refs.grdDetail.reRender();
    },
    onSearchLeft() {
      this.$refs.grdSearch.loadData();
    },
    onShowLeft() {
      if (this.isShowLeft) {
        $(".clsLeft").hide();
        this.isShowLeft = false;
        this.cols_right = 12;
      } else {
        $(".clsLeft").show();
        this.isShowLeft = true;
        if (this.windowWidth > 1919) {
          this.cols_left = 3;
          this.cols_right = 9;
        } else {
          this.cols_left = 3;
          this.cols_right = 9;
        }
      }
    },

    OncellClickGridLeft(e) {
      this.modelMaster.PK = e.data.PK;
      this.onUpdMaster("select");
      //this.$refs.grdDetail.loadData();
    },

    onSelectionChangedLeft(e) {
      this.selectedRowsData = e.selectedRowsData;
      this.currentSelectedRowKeys = e.currentSelectedRowKeys;
    },

    onCellDbClick(_event) {
      this.cellDblClickgrdDetail = _event;
      this.multiSelectMode = false;
      switch (_event.column.dataField) {
        case "ACCOUNT_NAME":
          this.objClick = "ACCOUNT_NAME";
          this.$refs.accountDialog.dialogIsShow = true;
          break;
        case "PL_NM":
          this.objClick = "grdDetail_Cell_PL_NM";
          this.DLG_POP("PL_UNIT");
          break;
        case "BUDGET_NM":
          this.objClick = "grdDetail_Cell_BUDGET_NM";
          this.$refs.refbudget.dialogIsShow = true;
          break;
        case "LOC_NAME":
          this.$refs.refWHLoc.dialogIsShow = true;
          this.$refs.refWHLoc.gw_WarehousePK.value = this.modelMaster.OUT_WH_PK;
          this.objClick = "GrdDetail_Cell_WHLOC_IN";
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
            "TLG_ST_OUTGO_M";
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_TABLE_DETAIL_NM =
            "TLG_ST_OUTGO_D";
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_ITEM_PK =
            _event.data.OUTGO_ITEM_PK;
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_WH_PK =
            this.modelMaster.OUT_WH_PK;
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_LOC_PK =
            _event.data.TLG_IN_WHLOC_PK;
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_LOT_NO =
            _event.data.LOT_NO;
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_PO_NO =
            _event.data.PO_NO;
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_TYPE = "OUT";

          this.$refs.refLGMapBarcodeDialog01.dialogIsShow = true;

          break;
      }
    },
    callBackMapBarcode(obj) { },

    onClickLabel(obj) {
      if (this.isPopYN) {
        return;
      }
      switch (obj) {
        case "SUPPLIER":
          this.$refs.partnerDialog.dialogIsShow = true;
          break;
      }
    },

    mappingPartner(item) {
      if (item) {
        this.modelMaster.SUPPLIER_PK = item.PK;
        this.modelMaster.SUPPLIER_NM =
          item.PARTNER_ID + " - " + item.PARTNER_NAME;
      }
    },

    onClearPartner() {
      this.modelMaster.SUPPLIER_PK = "";
      this.modelMaster.SUPPLIER_NM = "";
    },

    mappingBudget(item) {
      if (item) {
        this.$refs.grdDetail.setCellValue(
          "TAC_ABBUDGET_PK",
          item.PK,
          this.cellDblClickgrdDetail.data.PK
        );
        this.$refs.grdDetail.setCellValue(
          "BUDGET_NM",
          item.NAME,
          this.cellDblClickgrdDetail.data.PK
        );
      }
    },

    mappingAccount(item) {
      if (item) {
        this.$refs.grdDetail.setCellValue(
          "TAC_ABACCTCODE_PK",
          item.PK,
          this.cellDblClickgrdDetail.data.PK
        );
        this.$refs.grdDetail.setCellValue(
          "ACCOUNT_NAME",
          item.AC_NM,
          this.cellDblClickgrdDetail.data.PK
        );
      }
    },

    DLG_POP(obj) {
      var header = [{ dataField: "AC_CODE", caption: this.$t("code"), width: 200, },
      { dataField: "AC_CD", caption: this.$t("ac_code"), width: 200, },
      { dataField: "ACC_NM", caption: this.$t("acc_nm"), },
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
          this.header = [{ dataField: "ORG_NM", caption: this.$t("organization_name"), },
          { dataField: "CODE", caption: this.$t("employee_id"), },
          { dataField: "NAME", caption: this.$t("charger_nm"), },
          { dataField: "FULL_FNAME", caption: this.$t("full_fname"), },
          { dataField: "JOIN_DT", caption: this.$t("join_date"), },
          { dataField: "PL_NM", caption: this.$t("pl_name"), },
          ];
          this.dialogTitle = this.$t("employee_list");
          this.codeLabel = this.$t("employee_id");
          this.nameLabel = this.$t("employee_name");
          this.dynamicHeader = this.header;
          this.procedure = "ac_sel_employee_adv";
          break;
        case "PL_UNIT":
          this.header = [{ dataField: "PL_CD", caption: this.$t("pl_code"), width: 200, },
          { dataField: "PL_NM", caption: this.$t("pl_nm"), },
          { dataField: "PLC_CD", caption: this.$t("plc_cd"), width: 200, },
          { dataField: "PLC_NM", caption: this.$t("plc_nm"), },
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
            this.$refs.grdDetail.setCellValue(
              "TAC_ABPL_PK",
              item.PL_PK,
              this.cellDblClickgrdDetail.data.PK
            );
            this.$refs.grdDetail.setCellValue(
              "PL_NM",
              item.PL_NM,
              this.cellDblClickgrdDetail.data.PK
            );
          } else {
            this.modelMaster.PL_PK = item.PL_PK;
            this.modelMaster.PL_NM = item.PL_CD + " - " + item.PL_NM;
          }
          break;
      }
    },

    onAddNew_Master() {
      this.addNewYN = true;
      this.modelMaster.PK = "";
      this.modelMaster.SLIP_NO = "***New P/O***";
      this.modelMaster.OUT_DATE = this._CurrentDate("");
      this.modelMaster.INPUT_DATE = this._CurrentDate("");
      this.modelMaster.INPUT_HOUR = this.GetDateTimeCurrent();
      this.modelMaster.CHARGER_PK = this.user.THR_ABEMP_PK;
      this.modelMaster.CHARGER_NM = this.user.USER_NAME;
      this.modelMaster.TLG_PB_LINE_PK = "";
      this.modelMaster.OUT_WH_PK = this.dataList.lstWareHouse.length > 0 ? this.dataList.lstWareHouse[0].PK : "";
      this.modelMaster.PL_PK = "";
      this.modelMaster.PL_NM = "";
      this.modelMaster.DESCRIPTION = "";
      this.modelMaster.STATUS = "";
      this.modelMaster.REF_NO = "";
      this.modelMaster.AMOUNT = 0;
      this.modelMaster.CCY = "VND";
      this.modelMaster.EX_RATE = 1;
      this.modelMaster.OUT_TYPE = this.dataList.lstSlipType.length > 0 ? this.dataList.lstSlipType[0].CODE : "";
      this.modelMaster.RECEIVER_NAME = "";
      this.modelMaster.RECEIVER_PK = "";
      this.modelMaster.TLG_PO_DEPT_PK = "";
      this.modelMaster.TCO_COMPANY_PK = this.modelSearch.TCO_COMPANY_PK;

      this.$refs.grdDetail.Clear();
    },

    async onUpdMaster(p_action) {
      let v_masterPK = this.modelMaster.PK;
      this.modelMaster._rowstatus = p_action.toString().toUpperCase();
      const dso = {
        type: "control",
        selpro: "LG_SEL_5030051_1",
        updpro: "LG_UPD_5030051_1",
        para: [this.modelMaster.PK],
        elname: ["_rowstatus", "PK", "SLIP_NO", "OUT_DATE", "INPUT_DATE", "INPUT_HOUR", "CHARGER_PK", "CHARGER_NM", "TLG_PB_LINE_PK", "OUT_WH_PK", "PL_PK", "PL_NM", "DESCRIPTION", "STATUS", "REF_NO", "AMOUNT", "CCY", "EX_RATE", "OUT_TYPE", "RECEIVER_NAME", "RECEIVER_PK", "TLG_PO_DEPT_PK", "TCO_COMPANY_PK",],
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
            for (
              let i = 0; i < this.$refs.grdDetail.getDataSource().length; i++
            ) {
              this.$refs.grdDetail.getDataSource()[i].TLG_ST_OUTGO_M_PK =
                this.modelMaster.PK;
            }
            this.$refs.grdDetail.saveData();
          } else if (p_action == "select") {
            //this.$refs.grdDetail.loadData();
            this.onSearchGridDetail();
          }
        }
      }
    },

    // async DSO_SEL_5030051_FORMAT_01(action = "select") {
    //   const dso = {
    //     type: "control",
    //     selpro: "LG_SEL_5030051_FORMAT_01",
    //     para: [this.modelMaster.CCY],
    //   };
    //   let row = await this._dsoCall(dso, "select", false);
    //   if (row) {
    //     if (!this._hasValue(this.modelMaster.PK)) {
    //       this.modelMaster.CCY = row.CCY;
    //       this.modelOthers.AUTO_CAL = row.AUTO_CAL;
    //     }
    //     this.formatNumber.CCY = row.CCY;
    //     this.formatNumber.F_REQ_QTY = row.F_REQ_QTY;
    //     this.formatNumber.F_OUT_QTY = row.F_OUT_QTY;
    //     this.formatNumber.F_UNIT_PRICE = row.F_UNIT_PRICE;
    //     this.formatNumber.F_ITEM_AMT = row.F_ITEM_AMT;
    //     this.formatNumber.F_TAX_RATE = row.F_TAX_RATE;
    //     this.formatNumber.F_TAX_AMT = row.F_TAX_AMT;
    //     this.formatNumber.F_TOTAL_AMT = row.F_TOTAL_AMT;
    //     this.formatNumber.F_REF_QTY = row.F_REF_QTY;
    //     this.formatNumber.M_REQ_QTY = row.M_REQ_QTY;
    //     this.formatNumber.M_OUT_QTY = row.M_OUT_QTY;
    //     this.formatNumber.M_UNIT_PRICE = row.M_UNIT_PRICE;
    //     this.formatNumber.M_ITEM_AMT = row.M_ITEM_AMT;
    //     this.formatNumber.M_TAX_RATE = row.M_TAX_RATE;
    //     this.formatNumber.M_TAX_AMT = row.M_TAX_AMT;
    //     this.formatNumber.M_TOTAL_AMT = row.M_TOTAL_AMT;
    //     this.formatNumber.M_REF_QTY = row.M_REF_QTY;
    //   }
    // },

    // async DSO_SEL_5030051_FORMAT_02(action = "select") {
    //   const dso = {
    //     type: "control",
    //     selpro: "LG_SEL_5030051_FORMAT_01",
    //     para: [this.modelMaster.CCY],
    //   };
    //   let row = await this._dsoCall(dso, "select", false);
    //   if (row) {
    //     this.formatNumber.F_REQ_QTY = row.F_REQ_QTY;
    //     this.formatNumber.F_OUT_QTY = row.F_OUT_QTY;
    //     this.formatNumber.F_UNIT_PRICE = row.F_UNIT_PRICE;
    //     this.formatNumber.F_ITEM_AMT = row.F_ITEM_AMT;
    //     this.formatNumber.F_TAX_RATE = row.F_TAX_RATE;
    //     this.formatNumber.F_TAX_AMT = row.F_TAX_AMT;
    //     this.formatNumber.F_TOTAL_AMT = row.F_TOTAL_AMT;
    //     this.formatNumber.F_REF_QTY = row.F_REF_QTY;
    //     this.formatNumber.M_REQ_QTY = row.M_REQ_QTY;
    //     this.formatNumber.M_OUT_QTY = row.M_OUT_QTY;
    //     this.formatNumber.M_UNIT_PRICE = row.M_UNIT_PRICE;
    //     this.formatNumber.M_ITEM_AMT = row.M_ITEM_AMT;
    //     this.formatNumber.M_TAX_RATE = row.M_TAX_RATE;
    //     this.formatNumber.M_TAX_AMT = row.M_TAX_AMT;
    //     this.formatNumber.M_TOTAL_AMT = row.M_TOTAL_AMT;
    //     this.formatNumber.M_REF_QTY = row.M_REF_QTY;
    //     this.$refs.grdDetail.reRender();
    //   }
    // },

    async getListCodes() {
      let lstCommoncode = await this._getCommonCode2(
        ["LGCM0100", "LGIN0310"],
        this.user.TCO_COMPANY_PK
      );
      this.dataList.lstCurrency = lstCommoncode[0];

      const lstTemp = lstCommoncode[1];
      if (lstTemp.length == 0) return;

      this.FROM_HOUR = lstTemp[0].VAL1;
      this.TO_HOUR = lstTemp[0].VAL2;
      this.DAYS = lstTemp[0].NUM1;
    },
    /*NOTE: */
    async onSubmit(action) {
      //
      if (this.typeSite == "OT MOTOR") {
        if (this.modelMaster.OUT_WH_PK == 222 || this.modelMaster.OUT_WH_PK == 121) {
          if (this.modelMaster.PL_PK == null || this.modelMaster.PL_PK == undefined || this.modelMaster.PL_PK == "") {
            this.showNotification("warning", this.$t("please_input_pl_center"), "", 3000)
            return
          }
        }
      }
      const dso = {
        type: "process",
        updpro: "LG_PRO_5030051_SUBMIT",
        para: [action, this.modelMaster.PK],
      };
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.showNotification("success", "Information", this.$t("success"));
        this.onUpdMaster("select");
      }
    },

    /*NOTE: */
    async SYS_SEL_LIST_COMPANY(_param) {
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: _param,
      };
      this.dataList.lstCompany = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstCompany.length > 0) {
        this.modelSearch.P_TCO_COMPANY_PK = this.dataList.lstCompany[0]["PK"];
      }
      this.onChangeField("lstCompanySearch");
    },
    /*NOTE: */
    /*NOTE: */
    async LG_SEL_COMPANY_WH_V3(_param) {
      const dso = {
        type: "list",
        selpro: "LG_SEL_COMPANY_WH_V3",
        para: _param,
      };

      this.dataList.lstWareHouseSearch = await this._dsoCall(dso, "select", false);
      this.dataList.lstWareHouse = [...this.dataList.lstWareHouseSearch];
      this.dataList.lstWareHouseSearch.unshift({
        PK: "",
        TEXT: "",
      });
      this.modelSearch.P_OUT_WH_PK = "";
      if (this.dataList.lstWareHouse.length > 0) {
        this.modelMaster.OUT_WH_PK = this.dataList.lstWareHouse[0].PK;
      }
      this.onAddNew_Master();
    },
    async LG_SEL_COMPANY_USER_LINE(_param) {
      const dso = {
        type: "list",
        selpro: "GSF20_LG_SEL_COMPANY_USER_LINE",
        para: _param,
      };

      this.dataList.lstLine = await this._dsoCall(dso, "select", false);
      this.dataList.lstLine.unshift({
        PK: "",
        LINE_NAME: "",
      });
      this.modelMaster.TLG_PB_LINE_PK = "";
    },

    /* ---------------------*/
    onSearchGridDetail() {
      this.$refs.grdDetail.loadData();
    },
    /* ---------------------*/
    onSaveGridDetail() {
      this.$refs.grdDetail.saveData();
    },
    /* ---------------------*/
    onDeleteGridDetail() {
      this.$refs.grdDetail.deleteRows();
    },
    /* ---------------------*/
    setDataSource(e) {
      //console.log("bon", e.data)
      this.modelOthers.ITEMS = Number(
        this.$refs.grdDetail.getDataSource().length
      );
      this.TotalQty();
    },
    onCheckUpdated(e) {
      this.InputProcess(e.data);
      // if (!e.cancel) {
      //   if (e.data._rowstatus !=="i") {
      //     e.data._rowstatus = "u";
      //   }
    },

    InputProcess(item) {
      var dPOAmount = 0,
        dVATAmount = 0,
        dTotalAmount = 0;
      if (this.modelOthers.AUTO_CAL == "Y") {
        dPOAmount = Number(item.OUT_QTY) * Number(item.UNIT_PRICE);
        dVATAmount = (dPOAmount * Number(item.VAT_RATE)) / 100;
        dTotalAmount = dPOAmount + dVATAmount;

        item.ITEM_AMOUNT = dPOAmount;
        item.VAT_AMOUNT = dVATAmount;
        item.TOTAL_AMOUNT = dTotalAmount;
        this.TotalAmount();
      }
    },
    InputProcess2(item) {
      var dPOAmount = 0,
        dVATAmount = 0,
        dTotalAmount = 0;
      if (this.modelOthers.AUTO_CAL == "Y") {
        dPOAmount = Number(item.OUT_QTY) * Number(item.UNIT_PRICE);
        dVATAmount = (dPOAmount * Number(item.VAT_RATE)) / 100;
        dTotalAmount = dPOAmount + dVATAmount;

        item.ITEM_AMOUNT = dPOAmount;
        item.VAT_AMOUNT = dVATAmount;
        item.TOTAL_AMOUNT = dTotalAmount;
        // this.TotalAmount();
      }
    },
    TotalAmount() {
      //---------CALCULATE AMOUNT----------------
      var sumPOAmount = 0,
        sumVATAmount = 0,
        sumTotalAmount = 0;
      this.dataGrid2 = this.$refs.grdDetail.getDataSource();
      for (var i = 0; i < this.dataGrid2.length; i++) {
        sumTotalAmount =
          sumTotalAmount + Number(this.dataGrid2[i].TOTAL_AMOUNT);
      }
      this.modelMaster.AMOUNT = sumTotalAmount;
    },

    TotalQty() {
      //---------CALCULATE AMOUNT----------------
      var sumPOQty = 0,
        sumTotalAmount = 0;
      this.dataGrid2 = this.$refs.grdDetail.getDataSource();
      for (var i = 0; i < this.dataGrid2.length; i++) {
        sumPOQty = sumPOQty + Number(this.dataGrid2[i].OUT_QTY);
        sumTotalAmount =
          sumTotalAmount + Number(this.dataGrid2[i].TOTAL_AMOUNT);
      }
      this.modelOthers.OUT_QTY = sumPOQty;
      this.modelMaster.AMOUNT = sumTotalAmount;
    },

    OnProcess(pos) {
      switch (pos) {
        case "Submit":
          this.onSubmit("SUBMIT");
          break;
        case "Cancel":
          this.onSubmit("CANCEL");
          break;
        case "CAL-AMOUNT":
          for (
            var i = 0; i < this.$refs.grdDetail.getDataSource().length; i++
          ) {
            this.InputProcess(this.$refs.grdDetail.getDataSource()[i]);
            //console.log("bonhv",this.$refs.grdDetail.getDataSource()[i]);
          }
          break;
      }
    },

    GetDateTimeCurrent() {
      var date = new Date();
      var hours =
        date.getHours() < 10 ? "0" + date.getHours() : date.getHours();
      var minutes =
        date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes();
      var HoursMinutes = hours + ":" + minutes;

      return HoursMinutes;
    },
    // -------------------------------------------

    onClickButton(obj) {
      switch (obj) {
        case "btnCalAmt":
          this.objClick = "btnCalAmt";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_to_auto_calculate_amount "));
        case "btnSearch":
          break;
        case "btnAddNew":
          this.onAddNew_Master();
          this.modelMaster._rowstatus = "INSERT";
          break;
        case "btnSaveMaster":
          this.objClick = "btnSaveMaster";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_save"));
          break;
        case "btnDelete":
          this.objClick = "btnDelete";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_delete"), "warning");
          break;
        case "btnSubmit":
          if (this.typeSite == "OT MOTOR") {
            if (this.modelMaster.OUT_WH_PK == 222 || this.modelMaster.OUT_WH_PK == 121) {
              if (this.modelMaster.PL_PK == null || this.modelMaster.PL_PK == undefined || this.modelMaster.PL_PK == "") {
                this.showNotification("warning", this.$t("please_input_pl_center"), "", 3000)
                return
              }
            }
          }
          this.objClick = "btnSubmit";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_submit"), "warning");
          break;
        case "btnCancel":
          this.objClick = "btnCancel";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_cancel"), "warning");
          break;
        case "btnPrint":
          this.objClick = "btnPrint";
          this.report01("xlsx");
          break;
        case "btnDeleteDetail":
          this.objClick = "btnDeleteDetail";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_delete"), "warning");
          break;
        case "btnScanBc":
          if (this.modelMaster.PK != 0) {
            this.objMasterSB.MasterPK = this.modelMaster.PK;
            this.objMasterSB.WHPK = this.modelMaster.OUT_WH_PK;
            this.objMasterSB.isYNLoc = false;
            this.$refs.dialogScanBarcode.dialogIsShow = true;
          } else {
            this.showNotification("warning", this.$t("please_choose_one_item"), "", 3000);
          }
          break;
        case "btnFreeItem":
          this.$refs.refFreeItemDialog.dialogIsShow = true;
          this.$refs.refFreeItemDialog.dataGrid1 = [];
          this.$refs.refFreeItemDialog.dataGrid2 = [];
          break;
        case "btnStock":
          if (this.modelMaster.OUT_WH_PK != "") {
            this.$refs.refCurrentStockDialog.dialogIsShow = true;
            this.$refs.refCurrentStockDialog.gw_Wh.value =
              this.modelMaster.OUT_WH_PK;
            this.$refs.refCurrentStockDialog.gw_Wh.disabled = true;
            this.$refs.refCurrentStockDialog.gw_StockDate.disabled = true;
            this.$refs.refCurrentStockDialog.dsGrdSearch = [];
            this.$refs.refCurrentStockDialog.dsGrdDetail = [];
          } else {
            this.$refs.alertDialog.showAlert("error", "Error Occurs", this.$t("msg_pls_select_out_warehouse_first"));
          }
          break;
        case "btnAddReq":
          if (this.modelMaster.PK != 0) {
            this.reqDialogIsShow = true;
          } else {
            this.showNotification("warning", this.$t("please_choose_one_item"), "", 3000);
          }
          break;
        case "btnAddPO":
          this.$refs.refPODialog.dialogIsShow = true;
          this.$refs.refPODialog.dataGrid1 = [];
          this.$refs.refPODialog.dataGrid2 = [];
          break;
        case "btnSaveDetail":
          this.objClick = "btnSaveDetail";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_save"));
          break;
        case "btnAgreeCF":
          if (this.objClick == "btnCalAmt") {
            this.OnProcess("CAL-AMOUNT");
          } else if (
            this.objClick == "btnSaveMaster" ||
            this.objClick == "btnDelete"
          ) {
            let action = "";
            if (this.objClick == "btnSaveMaster") {
              if (this.modelMaster.PK == "") {
                this.modelMaster._rowstatus = "INSERT";
                action = "insert";
              } else {
                this.modelMaster._rowstatus = "UPDATE";
                action = "update";
              }
            } else {
              this.modelMaster._rowstatus = "DELETE";
              action = "delete";
            }
            this.onUpdMaster(action);
          } else if (this.objClick == "btnSaveDetail") {
            /*
              if(this.modelMaster.PK != ""){
                //this.DSO_LG_5040075_1();
                this.DSO_LG_5040075_2();
              }else{
                this.objClick = "btnSaveMaster";
                this.onClickButton('btnAgreeCF');
              }
              */
            this.objClick = "btnSaveMaster";
            this.onClickButton("btnAgreeCF");
            //this.DSO_LG_5040075_2();
          } else if (this.objClick == "btnSubmit") {
            this.OnProcess("Submit");
          } else if (this.objClick == "btnCancel") {
            this.OnProcess("Cancel");
          } else if (this.objClick == "btnDeleteDetail") {
            this.onDeleteGridDetail();
          }
          break;
      }
    },

    onChangeField(obj) {
      switch (obj) {
        case "lstCompanySearch":
          this.LG_SEL_COMPANY_USER_LINE([
            this.modelSearch.P_TCO_COMPANY_PK,
            this.user.PK,
          ]);
          this.LG_SEL_COMPANY_WH_V3([
            "",
            this.user.PK,
            "FROM_WH",
            "",
            this.modelSearch.P_TCO_COMPANY_PK,
          ]);
          break;
      }
    },

    callBackLogisticCode(objData) { },
    callBackOutReq(objData) {
      if (objData) {
        objData.forEach((item) => {
          let insertRow = {};
          insertRow.PK = this._uniqueID();
          insertRow.SEQ = this.$refs.grdDetail.getDataSource().length + 1;
          insertRow.REF_NO = item.REF_NO;
          insertRow.TLG_PO_PO_D_PK = item.TLG_PO_PO_D_PK;
          insertRow.REQ_ITEM_PK = item.ITEM_PK;
          insertRow.OUTGO_ITEM_PK = item.ITEM_PK;
          insertRow.OUT_ITEM_CODE = item.ITEM_CODE;
          insertRow.OUT_ITEM_NAME = item.ITEM_NAME;
          insertRow.REQ_QTY = item.REQ_QTY;
          insertRow.REQ_UOM = item.REQ_UOM;
          insertRow.OUT_QTY = item.REQ_QTY;
          insertRow.OUT_UOM = item.REQ_UOM;
          insertRow.UNIT_PRICE = 0;
          insertRow.ITEM_AMOUNT = 0;
          insertRow.VAT_RATE = 0;
          insertRow.VAT_AMOUNT = 0;
          insertRow.TOTAL_AMOUNT = 0;
          insertRow.TLG_ST_OUTGO_M_PK = this.modelMaster.PK;
          insertRow.REF_QTY = item.REF_QTY;
          insertRow.REF_QTY_2 = item.REF_QTY_2;
          insertRow.REF_UOM = item.REF_UOM;
          insertRow.REF_UOM_2 = item.REF_UOM;
          insertRow._rowstatus = "i";
          this.InputProcess2(insertRow);
          this.$refs.grdDetail.addRowStruct(insertRow);
        });
        this.TotalAmount();
      }
      this.reqDialogIsShow = false;
    },
    callBackPO(objData) {
      if (objData) {
        objData.forEach((item) => {
          let insertRow = {};
          insertRow.PK = this._uniqueID();
          insertRow.SEQ = this.$refs.grdDetail.getDataSource().length + 1;
          insertRow.REF_NO = item.REF_NO;

          insertRow.TLG_PO_PO_D_PK = item.TLG_PO_PO_D_PK;
          insertRow.REQ_ITEM_PK = item.PO_ITEM_PK;
          insertRow.OUTGO_ITEM_PK = item.PO_ITEM_PK;
          insertRow.OUT_ITEM_CODE = item.ITEM_CODE;
          insertRow.OUT_ITEM_NAME = item.ITEM_NAME;
          insertRow.REQ_QTY = item.BAL_QTY;
          insertRow.REQ_UOM = item.PO_UOM;
          insertRow.OUT_QTY = item.BAL_QTY;
          insertRow.OUT_UOM = item.PO_UOM;
          insertRow.UNIT_PRICE = item.UNIT_PRICE;

          insertRow.ITEM_AMOUNT = 0;
          insertRow.VAT_RATE = 0;
          insertRow.VAT_AMOUNT = 0;
          insertRow.TOTAL_AMOUNT = 0;

          insertRow.TLG_ST_OUTGO_M_PK = this.modelMaster.PK;

          insertRow.REF_QTY = 0;
          insertRow.REF_QTY_2 = 0;
          insertRow.REF_UOM = item.REF_UOM;
          insertRow.REF_UOM_2 = item.REF_UOM_2;

          insertRow._rowstatus = "i";

          this.InputProcess2(insertRow);

          this.$refs.grdDetail.addRowStruct(insertRow);
        });
        this.TotalAmount();
      }
    },

    callBackCurrentStock(objData) {
      if (objData) {
        objData.forEach((item) => {
          let insertRow = {};
          insertRow.PK = this._uniqueID();
          insertRow.SEQ = this.$refs.grdDetail.getDataSource().length + 1;
          insertRow.REF_NO = "";
          insertRow.REQ_ITEM_PK = "";
          insertRow.REQ_ITEM_CODE = "";
          insertRow.REQ_ITEM_NAME = "";
          insertRow.OUTGO_ITEM_PK = item.TLG_IT_ITEM_PK;
          insertRow.OUT_ITEM_CODE = item.ITEM_CODE;
          insertRow.OUT_ITEM_NAME = item.ITEM_NAME;
          insertRow.REQ_QTY = 0;
          insertRow.REQ_UOM = "";
          insertRow.OUT_QTY = item.STOCK_QTY;
          insertRow.OUT_UOM = item.UOM;
          // insertRow.REF_QTY = "";
          // insertRow.REF_UOM = "";
          insertRow.UNIT_PRICE = 0;
          insertRow.ITEM_AMOUNT = 0;
          insertRow.VAT_RATE = 0;
          insertRow.VAT_AMOUNT = 0;
          insertRow.TOTAL_AMOUNT = 0;
          insertRow.LOT_NO = item.LOT_NO;
          insertRow.ITEM_BC = 0;
          insertRow.PO_NO = item.PO_NO;
          insertRow.GRADE = item.GRADE;
          insertRow.LOC_NAME = item.LOC_NAME;
          insertRow.TLG_IN_WHLOC_PK = item.TLG_IN_WHLOC_PK;
          insertRow.DESCRIPTION = "";
          insertRow.TLG_ST_OUTGO_M_PK = this.modelMaster.PK;
          insertRow.TLG_PO_PO_D_PK = "";
          insertRow.TLG_ST_OUTGO_REQ_D_PK = "";
          insertRow.TABLE_PK = "";
          insertRow.TABLE_NAME = "";
          insertRow.TLG_SA_SALEORDER_M_PK = item.TLG_SA_SALEORDER_M_PK;

          insertRow.REF_QTY = item.REF_QTY;
          insertRow.REF_QTY_2 = item.REF_QTY_2;
          insertRow.REF_UOM = item.REF_UOM;
          insertRow.REF_UOM_2 = item.REF_UOM_2;

          insertRow._rowstatus = "i";
          this.InputProcess2(insertRow);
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
          insertRow.OUTGO_ITEM_PK = item.TLG_IT_ITEM_PK;
          insertRow.OUT_ITEM_CODE = item.ITEM_CODE;
          insertRow.OUT_ITEM_NAME = item.ITEM_NAME;
          insertRow.OUT_UOM = item.UOM;
          insertRow.UNIT_PRICE = item.SALE_PRICE;
          insertRow.ITEM_AMOUNT = 0;
          insertRow.VAT_RATE = 0;
          insertRow.VAT_AMOUNT = 0;
          insertRow.TOTAL_AMOUNT = 0;
          insertRow.ITEM_BC = 0;

          insertRow.TLG_ST_OUTGO_M_PK = this.modelMaster.PK;

          insertRow.REF_QTY = 0;
          insertRow.REF_QTY_2 = 0;
          insertRow.REF_UOM = item.REF_UOM;
          insertRow.REF_UOM_2 = item.REF_UOM_2;

          insertRow._rowstatus = "i";

          this.$refs.grdDetail.addRowStruct(insertRow);
        });
      }
    },

    callBackPLCenter(objData) {
      if (objData) {
        switch (this.objClick) {
          case "OUT_PL":
            this.modelMaster.OUT_PL_PK = objData.PK;
            this.modelMaster.OUT_PL = objData.CODE + " * " + objData.NAME;
            break;
          case "IN_PL":
            this.modelMaster.IN_PL_PK = objData.PK;
            this.modelMaster.IN_PL = objData.CODE + " * " + objData.NAME;
            break;
        }
      }
    },

    callBackLocation(item) {
      if (item) {
        this.$refs.grdDetail.setCellValue(
          "TLG_IN_WHLOC_PK",
          item.TLG_IN_WHLOC_PK,
          this.cellDblClickgrdDetail.data.PK
        );
        this.$refs.grdDetail.setCellValue(
          "LOC_NAME",
          item.LOC_NAME,
          this.cellDblClickgrdDetail.data.PK
        );
      }
    },

    hasValue(value) {
      if (typeof value == "number") return true;
      else if (value == null || value == undefined || value == "null")
        return false;

      if (typeof value == "object") {
        for (var i = 0; i < value.length; i++) {
          if (value[i] == null || value[i] == undefined || value[i] == "null") {
            return false;
          }
        }
      } else if (typeof value == "string") {
        if (value == null || value == undefined || value == "null") {
          return false;
        }
      }
      return true;
    },

    async LG_LST_5030051(_param) {
      const dso = {
        type: "list",
        selpro: "LG_LST_5030051",
        para: _param,
      };
      switch (_param[0]) {
        case "SLIPTYPE":
          this.dataList.lstSlipType = await this._dsoCall(dso, "select", false);
          // this.dataList.lstSlipType.unshift({ CODE: "", NAME: "" });
          if (this.dataList.lstSlipType.length > 0) {
            this.modelMaster.OUT_TYPE = this.dataList.lstSlipType[0].CODE;
          }
          break;
        case "DEPARTMENT":
          this.dataList.lstDept = await this._dsoCall(dso, "select", false);
          this.dataList.lstDept.unshift({
            PK: "",
            NAME: "",
          });
          if (this.dataList.lstDept.length > 0) {
            this.modelMaster.TLG_PO_DEPT_PK = this.dataList.lstDept[0].CODE;
          }
          break;
      }
    },

    async reportILSHIN01() {
      let report = ""
      switch (this.itemRPT01) {
        case "01":
          report = "stock_out_en_vn_amt_" + moment(new Date()).format("DD-MM-YYYY_HH-mm-ss");
          try {
            this._ExcelSaveAs(
              await this.$axios.$get("/dso/makereport", {
                responseType: "blob",
                params: {
                  template: "report/50/30/rpt_5030051_t1_ilshin.xlsx",
                  excel: JSON.stringify([{
                    sheet: 1,
                    insertRange: [{ range: "C1:I3", proc: "LG_RPT_BASIC_INFO_3", params: [this.user.USER_ID, this.user.TCO_COMPANY_PK], },
                    { range: "C5:I8", proc: "LG_RPT_5030051_T1_1_NC", params: [this.modelMaster.PK], },
                    { range: "G11:K11", proc: "LG_RPT_5030051_T1_3_NC", params: [this.modelMaster.PK], },
                    ],
                    insertRows: [{
                      startRow: 10,
                      proc: "LG_RPT_5030051_T1_2_NC",
                      params: [this.modelMaster.PK],
                    },],
                  },]),
                  convert: "xlsx",
                },
              }),
              report + ".xlsx"
            );
          } catch (e) {
            this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
          }
          this.showTypeRPT = false
          break;
        case "02":
          report = "stock_out_en_amt_" + moment(new Date()).format("DD-MM-YYYY_HH-mm-ss");
          try {
            this._ExcelSaveAs(
              await this.$axios.$get("/dso/makereport", {
                responseType: "blob",
                params: {
                  template: "report/50/30/rpt_5030051_t1_ilshin.xlsx",
                  excel: JSON.stringify([{
                    sheet: 1,
                    insertRange: [
                      { range: "C1:I3", proc: "LG_RPT_BASIC_INFO_3", params: [this.user.USER_ID, this.user.TCO_COMPANY_PK], },
                      { range: "C5:I8", proc: "LG_RPT_5030051_T1_1_NC", params: [this.modelMaster.PK], },
                      { range: "G11:K11", proc: "LG_RPT_5030051_T1_3_NC", params: [this.modelMaster.PK], },
                    ],
                    insertRows: [{
                      startRow: 10,
                      proc: "LG_RPT_5030051_T2_2_NC",
                      params: [this.modelMaster.PK],
                    },],
                  },]),
                  convert: "xlsx",
                },
              }),
              report + ".xlsx"
            );
          } catch (e) {
            this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
          }
          this.showTypeRPT = false
          break;
        case "03":
          report = "stock_out_en_vn_" + moment(new Date()).format("DD-MM-YYYY_HH-mm-ss");
          try {
            this._ExcelSaveAs(
              await this.$axios.$get("/dso/makereport", {
                responseType: "blob",
                params: {
                  template: "report/50/30/rpt_5030051_t3_ilshin.xlsx",
                  excel: JSON.stringify([{
                    sheet: 2,
                    insertRange: [
                      { range: "C1:L3", proc: "LG_RPT_BASIC_INFO_3", params: [this.user.USER_ID, this.user.TCO_COMPANY_PK], },
                      { range: "A5:L8", proc: "LG_RPT_5030051_T1_1_NC", params: [this.modelMaster.PK], },
                      { range: "J13:J13", proc: "LG_RPT_5030051_T1_3_NC", params: [this.modelMaster.PK], },
                    ],
                    insertRows: [{
                      startRow: 12,
                      proc: "LG_RPT_5030051_T1_2_NC",
                      params: [this.modelMaster.PK],
                    },],
                  },]),
                  convert: "xlsx",
                },
              }),
              report + ".xlsx"
            );
          } catch (e) {
            this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
          }
          this.showTypeRPT = false
          break;
        case "04":
          this.reportILSHINtype04()
          break;
        case "05":
          report = "stock_out_-_" + moment(new Date()).format("DD-MM-YYYY_HH-mm-ss");
          try {
            this._ExcelSaveAs(
              await this.$axios.$get("/dso/makereport", {
                responseType: "blob",
                params: {
                  template: "report/50/30/rpt_5030051_t5_ilshin.xlsx",
                  excel: JSON.stringify([{
                    sheet: 1,
                    insertRange: [
                      { range: "C1:I3", proc: "LG_RPT_BASIC_INFO_3", params: [this.user.USER_ID, this.user.TCO_COMPANY_PK], },
                      { range: "C5:I8", proc: "LG_RPT_5030051_T5_1_NC", params: [this.modelMaster.PK], },
                      { range: "G13:G15", proc: "LG_RPT_5030051_T5_3_NC", params: [this.modelMaster.PK], },
                    ],
                    insertRows: [{
                      startRow: 12,
                      proc: "LG_RPT_5030051_T5_2_NC",
                      params: [this.modelMaster.PK],
                    },],
                  },]),
                  convert: "xlsx",
                },
              }),
              report + ".xlsx"
            );
          } catch (e) {
            this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
          }
          this.showTypeRPT = false
          break;
        case "06":
          report = "stock_out_output_voucher_" + moment(new Date()).format("DD-MM-YYYY_HH-mm-ss");
          try {
            this._ExcelSaveAs(
              await this.$axios.$get("/dso/makereport", {
                responseType: "blob",
                params: {
                  template: "report/50/30/rpt_5030051_t6_ilshin.xlsx",
                  excel: JSON.stringify([{
                    sheet: 1,
                    insertRange: [{
                      range: "D7:J12",
                      proc: "LG_RPT_5030051_T6_1_NC",
                      params: [this.modelMaster.PK],
                    },],
                    insertRows: [{
                      startRow: 15,
                      proc: "LG_RPT_5030051_T6_2_NC",
                      params: [this.modelMaster.PK],
                    },],
                  },]),
                  convert: "xlsx",
                },
              }),
              report + ".xlsx"
            );
          } catch (e) {
            this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
          }
          this.showTypeRPT = false
          break;
        default:
          break;
      }
    },
    showDialogILSHIN() {
      this.showTypeRPT = true;
    },
    async reportOTM() {
      let report = "stock_out_" + moment(new Date()).format("DD-MM-YYYY_HH-mm-ss");
      try {
        this._ExcelSaveAs(
          await this.$axios.$get("/dso/makereport", {
            responseType: "blob",
            params: {
              template: "report/50/30/rpt_5030051_t1_otm.xlsx",
              excel: JSON.stringify([{
                sheet: 1,
                insertRange: [
                  // { range: "C1:I3", proc: "LG_RPT_5030051_ST02_01", params: [this.user.USER_ID, this.user.TCO_COMPANY_PK], },
                  { range: "C5:R6", proc: "LG_RPT_5030051_ST02_01", params: [this.modelMaster.PK], },
                  { range: "E11:T11", proc: "LG_RPT_5030051_ST02_03", params: [this.modelMaster.PK], },
                ],
                insertRows: [{ startRow: 10, proc: "LG_RPT_5030051_ST02_02", params: [this.modelMaster.PK], },],
              },]),
              convert: "xlsx",
            },
          }),
          "Stock_out_" + this.modelMaster.SLIP_NO + ".xlsx"
        );
      } catch (e) {
        this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
      }
    },
    async report01(type) {
      switch (this.typeSite) {
        case "ILSHIN":
          this.showDialogILSHIN()
          break;
        case "OT MOTOR":
          // this.showDialogOTM() nếu sau ni cần 2 report trở lên thì viết hàm này, hiện tại 1 thì cho nó chạy 1 hàm
          this.reportOTM()
          break;

        default:
          let report = "rpt_5030051";
          try {
            this._ExcelSaveAs(
              await this.$axios.$get("/dso/makereport", {
                responseType: "blob",
                params: {
                  template: "report/50/30/" + report + ".xlsx",
                  excel: JSON.stringify([{
                    sheet: 1,
                    insertRange: [{
                      range: "A1:H15",
                      proc: "LG_RPT_5030051_M",
                      params: [this.modelMaster.PK],
                      dateColumns: ["SLIP_DT"],
                    },],
                    insertRows: [{
                      startRow: 12,
                      proc: "LG_RPT_5030051_D",
                      params: [this.modelMaster.PK],
                    },],
                  },]),
                  convert: type,
                },
              }),
              report + "." + type
            );
          } catch (e) {
            this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
          }
          break;
      }

    },
  },
};
</script>

<style>
.btn { min-width: 100px; min-height: 30px; max-width: 100px; max-height: 30px; }
</style>
