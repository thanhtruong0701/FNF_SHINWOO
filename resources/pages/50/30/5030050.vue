<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row no-gutters>
      <v-col :md="cols_left" class="clsLeft pa-0">
        <v-card class="pa-2 pt-0">
          <v-row align="center" justify="space-between">
            <v-col md="4">
              <date-picker :inputValue="modelSearch.P_FROM_DT" :label="$t('from_date')" @returnValue="modelSearch.P_FROM_DT = $event" placeholder=" "></date-picker>
            </v-col>
            <v-col md="1">~</v-col>
            <v-col md="4">
              <date-picker :inputValue="modelSearch.P_TO_DT" :label="$t('to_date')" @returnValue="modelSearch.P_TO_DT = $event" placeholder=" "></date-picker>
            </v-col>
            <v-col md="3">
              <v-btn icon tile dark :color="currentTheme" @click="onSearchLeft">
                <v-icon>mdi-magnify</v-icon>
              </v-btn>
            </v-col>
          </v-row>
          <v-row align="center" justify="space-between">
            <v-col md="12" class="pt-0">
              <v-select id="lstCompanySearch" v-model="modelSearch.P_TCO_COMPANY_PK" :label="$t('company')" :items="dataList.lstCompany" item-value="PK" item-text="TEXT" @change="onChangeField('lstCompanySearch')" dense hide-details />
            </v-col>
          </v-row>
          <v-row align="center" justify="space-between">
            <v-col md="12" class="pt-0">
              <v-select v-model="modelSearch.P_OUT_WH_PK" :label="$t('w/h')" :items="dataList.lstWareHouseSearch" item-value="PK" item-text="TEXT" dense hide-details />
            </v-col>
          </v-row>
          <v-row align="center" justify="space-between">
            <v-col md="12" class="pt-0">
              <v-text-field :label="$t('slip_no_search')" v-model="modelSearch.P_SEARCH_NO" clearable dense hide-details />
            </v-col>
          </v-row>
          <v-row align="center" justify="space-between">
            <v-col md="12" class="pt-0">
              <v-text-field :label="$t('dep_line_search')" v-model="modelSearch.P_LINE_DEPT" clearable dense hide-details />
            </v-col>
  
          </v-row>
          <v-row align="center" justify="space-between">
            <v-col md="9" class="pt-0">
              <v-text-field :label="$t('item')" v-model="modelSearch.P_ITEM" clearable dense hide-details />
            </v-col>
            <v-col md="3" class="pt-0">
              <v-checkbox dense hide-details class="mt-0" :color="currentTheme" :label="$t('user_yn')" v-model="modelSearch.P_EMP_YN" :value="modelSearch.P_EMP_YN ? 'Y' : 'N'" />
            </v-col>
          </v-row>
          <v-row>
            <v-col cols="12">
              <DataGridView column-resizing-mode="widget" ref="grdSearch" sel_procedure="LG_SEL_5030050_SEARCH" select_mode="Single" :auto_load="false" :max_height="heightGridLeft" :filter_paras="[ modelSearch.P_OUT_WH_PK, modelSearch.P_SEARCH_NO, modelSearch.P_FROM_DT, modelSearch.P_TO_DT, user.THR_ABEMP_PK, modelSearch.P_EMP_YN, modelSearch.P_ITEM, modelSearch.P_LINE_DEPT, modelSearch.P_TCO_COMPANY_PK, user.PK ]" @onSelectionChanged="onSelectionChangedLeft" @cellClick="OncellClickGridLeft" :header="header1" />
            </v-col>
          </v-row>
        </v-card>
      </v-col>
      <v-col :md="cols_right" class="pa-0">
        <v-card class="pa-2 pt-0">
          <v-row align="center" justify="space-between">
            <v-col md="4">
              <v-text-field :label="$t('slip_no')" v-model="modelMaster.SLIP_NO" :disabled="true" background-color="#CFD8DC" clearable dense hide-details />
            </v-col>
            <v-col md="2">
              <date-picker :inputValue="modelMaster.OUT_DATE" @returnValue="modelMaster.OUT_DATE = $event" :label="$t('slip_date')" :disabled="isProcessing" />
            </v-col>
            <v-col class="px-0" md="2" style="text-align: center">
              <b style="color: red">{{ $t(modelMaster.STATUS) }}</b>
            </v-col>
            <v-col md="4" style="text-align: right">
              <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                  <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onClickButton('btnAddNew')" v-on="on">
                    <v-icon>mdi-plus-box</v-icon>
                  </v-btn>
                </template>
                <span>{{ $t("btn_new") }}</span>
              </v-tooltip>
              <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                  <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onClickButton('btnDelete')" v-on="on">
                    <v-icon>mdi-delete</v-icon>
                  </v-btn>
                </template>
                <span>{{ $t("btn_delete") }}</span>
              </v-tooltip>
              <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                  <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onClickButton('btnSaveMaster')" v-on="on">
                    <v-icon>mdi-content-save</v-icon>
                  </v-btn>
                </template>
                <span>{{ $t("btn_save") }}</span>
              </v-tooltip>
  
              <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                  <v-btn icon tile :color="currentTheme" :disabled="modelMaster.STATUS=='APPROVED'" @click="onClickButton('btnSubmit')" v-on="on">
                    <v-icon>mdi-check-circle</v-icon>
                  </v-btn>
                </template>
                <span>{{ $t("submit") }}</span>
              </v-tooltip>
  
              <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                  <v-btn icon tile :color="currentTheme" :disabled="modelMaster.STATUS!='APPROVED'" @click="onClickButton('btnCancel')" v-on="on">
                    <v-icon>mdi-cancel</v-icon>
                  </v-btn>
                </template>
                <span>{{ $t("cancel") }}</span>
              </v-tooltip>
  
              <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                  <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onClickButton('btnPrint')" v-on="on">
                    <v-icon>mdi-file-excel</v-icon>
                  </v-btn>
                </template>
                <span>{{ $t("export_excel") }}</span>
              </v-tooltip>
            </v-col>
          </v-row>
  
          <v-row align="center" justify="space-between" v-show="this._hasValue(DAYS) ? true : false">
            <v-col md="2" class="pt-0">
              <date-picker :inputValue="modelMaster.INPUT_DATE" :label="$t('input_date')" @returnValue="modelMaster.INPUT_DATE = $event" readonly></date-picker>
            </v-col>
            <v-col md="2" class="pt-0">
              <v-menu ref="menuInputHour" :close-on-content-click="false" :return-value.sync="modelMaster.INPUT_HOUR" transition="scale-transition" offset-y max-width="290px" min-width="290px">
                <template v-slot:activator="{ on, attrs }">
                  <v-text-field v-model="modelMaster.INPUT_HOUR" :label="$t('input_hour')" readonly hide-details dense v-bind="attrs" v-on="on"></v-text-field>
                </template>
                <v-time-picker v-model="modelMaster.INPUT_HOUR" full-width @click:minute="$refs.menuInputHour.save(modelMaster.INPUT_HOUR)"></v-time-picker>
              </v-menu>
            </v-col>
            <v-col md="2" class="pt-0">
              <v-text-field v-model="FROM_HOUR" :label="$t('from_hour')" placeholder=" " readonly hide-details dense />
            </v-col>
            <v-col md="2" class="pt-0">
              <v-text-field v-model="TO_HOUR" :label="$t('to_hour')" placeholder=" " readonly hide-details dense />
            </v-col>
            <v-col md="2" class="pt-0">
              <v-text-field v-model="DAYS" :label="$t('days')" placeholder=" " dense hide-details readonly />
            </v-col>
            <v-col md="2" class="pt-0">
  
            </v-col>
          </v-row>
  
          <v-row align="center" justify="space-between">
            <v-col md="4" class="pt-0">
              <v-text-field v-model="modelMaster.REF_NO" :label="$t('ref_no')" clearable dense hide-details />
            </v-col>
            <v-col md="4" class="pt-0">
              <v-text-field v-model="modelMaster.CHARGER_NM" :label="$t('charger_nm')" background-color="#CFD8DC" readonly dense hide-details />
            </v-col>
            <v-col md="4" class="pt-0">
              <v-text-field v-model="modelMaster.RECEIVER_NAME" :label="$t('receiver_name')" background-color="#CFD8DC" readonly dense hide-details />
            </v-col>
          </v-row>
  
          <v-row align="center" justify="space-between">
            <v-col md="4" class="pt-0">
              <v-select v-model="modelMaster.OUT_WH_PK" :label="$t('w/h')" item-value="PK" item-text="TEXT" :items="dataList.lstWareHouse" dense hide-details />
            </v-col>
            <v-col md="4" class="pt-0">
              <v-select v-model="modelMaster.TLG_PB_LINE_PK" :label="$t('out_to')" item-value="PK" item-text="LINE_NAME" :items="dataList.lstLine" dense hide-details />
            </v-col>
            <v-col cols="4" class="pt-0">
              <v-text-field dense :readonly="true" hide-details :label="$t('pl_id')" @dblclick="DLG_POP('PL_UNIT')" :placeholder="$t('doubleclick_to_get_data')" v-model="modelMaster.PL_NM">
                <template v-slot:append>
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-icon v-on="on" :color="currentTheme" @click="DLG_POP('PL_UNIT')">mdi-window-restore</v-icon>
                    </template>
                  </v-tooltip>
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-icon v-on="on" :color="currentTheme" @click="(modelMaster.PL_PK = ''), (modelMaster.CENTER_ID = ''), (modelMaster.PL_NM = '')">mdi-eraser</v-icon>
                    </template>
                  </v-tooltip>
                </template>
              </v-text-field>
            </v-col>
          </v-row>
  
          <v-row align="center" justify="space-between">
            <v-col md="4" class="pt-0">
              <v-select :label="$t('out_type')" v-model="modelMaster.OUT_TYPE" :items="dataList.lstSlipType" item-text="NAME" item-value="CODE" persistent-hint dense hide-details />
            </v-col>
            <v-col md="4" class="pt-0">
              <v-select v-model="modelMaster.TLG_PO_DEPT_PK" :label="$t('dept')" item-value="PK" item-text="NAME" :items="dataList.lstDept" dense hide-details />
            </v-col>
            <v-col md="2" class="pt-0">
              <v-select id="lstCurrency" :label="$t('ccy')" v-model="modelMaster.CCY" item-value="CODE" item-text="NAME" :items="dataList.lstCurrency" dense hide-details />
            </v-col>
            <v-col md="2" class="pt-0">
              <number-control :outlined="false" :disabled="false" :inputValue="modelMaster.EX_RATE" @returnValue="modelMaster.EX_RATE = $event" :label="$t('ex_rate')" :precision="4"></number-control>
            </v-col>
          </v-row>
  
          <v-row align="center" justify="space-between">
            <v-col md="12" class="pt-0">
              <v-text-field v-model="modelMaster.DESCRIPTION" :label="$t('remark')" clearable dense hide-details />
            </v-col>
          </v-row>
  
          <v-row align="center" justify="space-between">
            <v-col md="1" class="pa-1" align="left">
              <v-btn class="ma-1" icon tile :color="currentTheme" @click="onShowLeft" :disabled="isPopYN || isProcessing">
                <v-icon>{{
                      this.isShowLeft == true ? "mdi-arrow-left-bold-circle" : "mdi-arrow-right-bold-circle"
                    }}
                </v-icon>
              </v-btn>
            </v-col>
            <v-col md="1" class="px-1 py-0">
              <v-btn icon tile :color="currentTheme" @click="onShowHideCols" :title="$t('btn_show_all_column')">
                <v-icon>{{ isShowHideCols ? 'mdi-eye' : 'mdi-eye-off' }} </v-icon>
              </v-btn>
            </v-col>
            <v-col md="1" class="pt-2">
              <number-control :outlined="false" :disabled="true" :inputValue="modelOthers.ITEMS" @returnValue="modelOthers.ITEMS = $event" :label="$t('items')" :precision="0"></number-control>
            </v-col>
            <v-col md="1" class="pt-2">
              <number-control :outlined="false" :disabled="true" :inputValue="modelOthers.OUT_QTY" @returnValue="modelOthers.OUT_QTY = $event" :label="$t('out_qty')" :precision="formatNumber.OUT_QTY"></number-control>
            </v-col>
            <v-col md="2" class="pt-2">
              <number-control :outlined="false" :disabled="true" :inputValue="modelMaster.AMOUNT" @returnValue="modelMaster.AMOUNT = $event" :label="$t('total_amt')" :precision="formatNumber.F_ITEM_AMT"></number-control>
            </v-col>
  
            <v-col md="1" class="pt-2">
            </v-col>
            <v-col md="1" class="pt-2">
              <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                  <v-btn icon tile :disabled="isProcessing" :color="currentTheme" @click="onClickButton('btnCalAmt')" v-on="on">
                    <v-icon>mdi-cog</v-icon>
                  </v-btn>
                </template>
                <span>{{ $t("cal_amount") }}</span>
              </v-tooltip>
            </v-col>
            <v-col md="2" class="pt-2">
              <v-checkbox dense hide-details class="mt-0" :color="currentTheme" :label="$t('auto_cal')" v-model="modelOthers.AUTO_CAL" :value="modelOthers.AUTO_CAL ? 'Y' : 'N'" />
            </v-col>
            <v-col md="2" class="pt-2" align="right">
              <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                  <v-btn icon tile :disabled="isProcessing" v-show="false" :color="currentTheme" @click="onClickButton('btnAddPO')" v-on="on">
                    <v-icon>mdi-plus-box</v-icon>
                  </v-btn>
                </template>
                <span>{{ $t("btn_po") }}</span>
              </v-tooltip>
              <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                  <v-btn icon tile :disabled="isProcessing" :color="currentTheme" @click="onClickButton('btnStock')" v-on="on">
                    <v-icon>mdi-plus-box</v-icon>
                  </v-btn>
                </template>
                <span>{{ $t("btn_stock") }}</span>
              </v-tooltip>
              <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                  <v-btn icon tile :disabled="isProcessing" :color="currentTheme" @click="onClickButton('btnFreeItem')" v-on="on">
                    <v-icon>mdi-plus-box</v-icon>
                  </v-btn>
                </template>
                <span>{{ $t("btn_freeitem") }}</span>
              </v-tooltip>
              <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                  <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onClickButton('btnDeleteDetail')" v-on="on">
                    <v-icon>mdi-delete</v-icon>
                  </v-btn>
                </template>
                <span> {{ $t("btn_del") }}</span>
              </v-tooltip>
              <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                  <v-btn icon tile v-show="false" color="currentTheme" visibled="false" @click="onClickButton('btnSaveDetail')" v-on="on">
                    <v-icon>mdi-content-save</v-icon>
                  </v-btn>
                </template>
                <span> {{ $t("btn_save") }}</span>
              </v-tooltip>
            </v-col>
          </v-row>
  
          <v-row align="center" justify="space-between" class="pa-0">
            <v-col cols="12" class="pt-0">
              <DataGridView column-resizing-mode="widget" ref="grdDetail" sel_procedure="lg_sel_5030050_2" upd_procedure="lg_upd_5030050_2" select_mode="MultipleHideBox" :auto_load="false" :max_height="heightGrid_detail" @row-updated="onCheckUpdated" @setDataSource="setDataSource" @cellDblClick="onCellDbClick" :filter_paras="[this.modelMaster.PK]" :update_paras="[ 'PK', 'SEQ', 'REF_NO', 'REQ_ITEM_PK', 'REQ_ITEM_CODE', 'REQ_ITEM_NAME', 'OUTGO_ITEM_PK', 'OUT_ITEM_CODE', 'OUT_ITEM_NAME', 'REQ_QTY', 'REQ_UOM', 'OUT_QTY', 'OUT_UOM', 'REF_QTY', 'REF_UOM', 'UNIT_PRICE', 'ITEM_AMOUNT', 'VAT_RATE', 'VAT_AMOUNT', 'TOTAL_AMOUNT', 'LOT_NO', 'ITEM_BC', 'PO_NO', 'GRADE', 'LOC_NAME', 'TLG_IN_WHLOC_PK', 'DESCRIPTION', 'TLG_ST_OUTGO_M_PK', 'TLG_PO_PO_D_PK', 'TLG_ST_OUTGO_REQ_D_PK', 'TABLE_PK', 'TABLE_NAME', 'TLG_SA_SALEORDER_M_PK' ]" :header="header2" />
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>
    <current-stock-dialog ref="refCurrentStockDialog" @callBackData="callBackCurrentStock"></current-stock-dialog>
    <free-item-dialog ref="refFreeItemDialog" @callBackData="callBackFreeItem"></free-item-dialog>
    <cost-center-dialog ref="refPLCenter" :companyPK="user.P_TCO_COMPANY_PK" @returnData="callBackPLCenter"> </cost-center-dialog>
    <logistic-code-dialog ref="refLogisticCode" @callBackData="callBackLogisticCode"></logistic-code-dialog>
    <budget-dialog ref="refbudget" :companyPK="user.TCO_COMPANY_PK" @returnData="mappingBudget"></budget-dialog>
    <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
    <alert-dialog ref="alertDialog"></alert-dialog>
  
    <partner-dialog ref="partnerDialog" @callBackData="mappingPartner" />
    <dynamic-dialog ref="dlg_pop" :companyPK="modelSearch.P_TCO_COMPANY_PK" :header="dynamicHeader" :codeLabel="codeLabel" :nameLabel="nameLabel" :dialogTitle="dialogTitle" :procedure="procedure" :moreParas="moreParas" :autoSearch="autoSearch" @returnData="CallBack_DLG"></dynamic-dialog>
    <po-dialog ref="refPODialog" @callBackData="callBackPO"></po-dialog>
    <account-dialog ref="accountDialog" :multiSelectMode="multiSelectMode" @returnAccountInfo="mappingAccount"></account-dialog>
    <warehouse-location-dialog ref="refWHLoc" @callBackData="callBackLocation"></warehouse-location-dialog>
  </v-container>
  </template>

<script>
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import CurrentStockDialog from "@/components/dialog/CurrentStockDialog";
import CostCenterDialog from "@/components/dialog/CostCenterDialog";
import LogisticCodeDialog from "@/components/dialog/LogisticCodeDialog";
import WarehouseLocationDialog from "@/components/dialog/WarehouseLocationDialog";
import FreeItemDialog from "@/components/dialog/FreeItemDialog";

import DatePicker from "@/components/control/DatePicker";
import DataGridView from "@/components/control/DataGridView";
import PartnerDialog from "@/components/dialog/PartnerDialog";
import DynamicDialog        from "@/components/dialog/DynamicDialog";
import BudgetDialog from "@/components/dialog/BudgetDialog";
import AccountDialog from "@/components/dialog/AccountDialog";

import PoDialog from '@/components/part/50/30/5030050_PO1'

import NumberControl from '@/components/control/NumberControl.vue';

export default {
  layout: "default",
  middleware: "user",

  components: {
    "date-picker": DatePicker,
    "partner-dialog": PartnerDialog,
    "billto-dialog": PartnerDialog,
    "delito-dialog": PartnerDialog,
    "shipto-dialog": PartnerDialog,
    "budget-dialog": BudgetDialog,
    'number-control': NumberControl,
    'account-dialog':AccountDialog,
    DynamicDialog,
    DataGridView,
    ConfirmDialog,
    AlertDialog,
    CurrentStockDialog,
    FreeItemDialog,
    CostCenterDialog,
    LogisticCodeDialog,
    WarehouseLocationDialog,
    PoDialog
  },
  data: () => ({
		header1: [],
		header2: [],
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
      P_LINE_DEPT: ""
    },

    modelMaster: {
      _rowstatus: "",
      PK: "",
      SLIP_NO: "",
      OUT_DATE: "",
      INPUT_DATE: "",
      INPUT_HOUR: "00:00" ,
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
      TCO_COMPANY_PK: "" 
    },
  
    formatNumber: {          
      CCY: "",
      F_REQ_QTY: 0,  
      F_OUT_QTY: 0,
      F_UNIT_PRICE: 0,
      F_ITEM_AMT: 0,
      F_TAX_RATE: 0,
      F_TAX_AMT: 0,
      F_TOTAL_AMT: 0,
      F_REF_QTY: 0,   

      M_REQ_QTY: "",  
      M_OUT_QTY: "",
      M_UNIT_PRICE: "",
      M_ITEM_AMT: "",
      M_TAX_RATE: "",
      M_TAX_AMT: "",
      M_TOTAL_AMT: "",
      M_REF_QTY: "",  
     
      AUTO_CAL: 'Y'
    },
    modelOthers: {
      ITEMS: 0,
      OUT_QTY: 0,
      AUTO_CAL: 'Y'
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
    addNewYN:false,
    multiSelectMode:false,

    dynamicHeader       : [],
                codeLabel           : "",
                nameLabel           : "",
                dialogTitle         : "",
                procedure           : "", 
                moreParas           : null,
                autoSearch          : false,
                action_dlg          : "",

    formatQty: "###,###,###.##",
    formatUnitPrice: "###,###,###.####",
    formatAmount: "###,###,###.##",
    roundQty: 2,
    roundUnitPrice: 4,
    roundAmount: 2,

    gw_btnSubmit: { disabled: false, visibled: false },
    gw_btnSave: { disabled: false, visibled: true },
    gw_btnDelete: { disabled: false, visibled: false },
    gw_btnDeleteDetail: { disabled: false, visibled: true },
    gw_btnSaveDetail: { disabled: false, visibled: true },
    gw_btnLoadStock: { disabled: false, visibled: true },
    gw_btnAddPO: { disabled: false, visibled: true },
    gw_btnFreeItem: { disabled: false, visibled: true },
    // gw_btnProcCalcAdjQty: { disabled: false, visibled: true },
    gw_btnShowAllCol: { disabled: false, visibled: true, value: false },

    cellDblClickgrdDetail: {},
  }),
  created() {
    /*TODO: */
    this.radType = "0";
    let today = new Date();
    this.modelSearch.P_FROM_DT = this._formatYYYYMM(today, "-") + "-01";
    this.modelSearch.P_TO_DT = this._CurrentDate("-");
    this.modelMaster.CHARGER_PK = this.user.THR_ABEMP_PK;
    this.modelMaster.CHARGER_NM = this.user.USER_NAME;
    this.modelMaster.SLIP_DATE = this._CurrentDate("-");
    this.modelMaster.INPUT_DATE = this._CurrentDate("-");
            
    //this.DSO_SEL_5030050_FORMAT_01("select");
    this.SYS_SEL_LIST_COMPANY([this.user.PK]);
    this.initHeader()
  },
  watch: {  
    "modelMaster.CCY"(val){
       //this.DSO_SEL_5030050_FORMAT_02("select");
     },
     selectedBudget(value) {

       let tmp = JSON.parse(value);
       this.modelMaster.TAC_ABBUDGET_PK= tmp.PK;
       console.log("watch");
     }
  },
  mounted() {    
    this.LG_LST_5030050(["SLIPTYPE", "O10", this.user.PK]);
    this.LG_LST_5030050(["DEPARTMENT", "O10", this.user.PK]);
    this.getListCodes();    
    /*TODO: */
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGridLeft() {
      switch (this.$vuetify.breakpoint.name) {
        case "lg":
          return this.windowHeight * 0.52;
          break;
        case "xl":
          return this.windowHeight * 0.62;
          break;
        default:
          return this.windowHeight * 0.52;
      }
    },
     heightGrid_detail() {
       
        let addHeight = this._hasValue(this.DAYS) == true ? - 40 : 0;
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
     }
  },
  methods: {
		initHeader(){
			this.header1 = [
				{ dataField: 'STATUS', caption: this.$t('status'), allowEditing: false, },
				{ dataField: 'SLIP_NO', caption: this.$t('slip_no'), allowEditing: false, },
				{ dataField: 'OUT_DATE', caption: this.$t('slip_date'), allowEditing: false, dataType: 'date', format: this.curLang.DATE_FORMAT },
				{ dataField: 'DEPT_NAME', caption: this.$t('dept'), allowEditing: false, },
				{ dataField: 'LINE_NAME', caption: this.$t('line'), allowEditing: false, },
				{ dataField: 'COMPANY_NAME', caption: this.$t('company'), allowEditing: false, }
			]
			this.header2 = [
				{ dataField: 'SEQ', caption: this.$t('seq'), allowEditing: false },
				{ dataField: 'REF_NO', caption: this.$t('ref_no'), allowEditing: true },
				{ dataField: 'REQ_ITEM_CODE', caption: this.$t('req_item_code'), allowEditing: false, visible: this.isShowHideCols },
				{ dataField: 'REQ_ITEM_NAME', caption: this.$t('req_item_name'), allowEditing: false , visible: this.isShowHideCols },
				{ dataField: 'OUT_ITEM_CODE', caption: this.$t('out_item_code'), allowEditing: false },
				{ dataField: 'OUT_ITEM_NAME', caption: this.$t('out_item_name'), allowEditing: false },
				{ dataField: 'REQ_QTY', caption: this.$t('req_qty'), allowEditing: true, formatFloat: this.formatNumber.F_REQ_QTY, visible: this.isShowHideCols },
				{ dataField: 'REQ_UOM', caption: this.$t('uom'), allowEditing: true, visible: this.isShowHideCols },
				{ dataField: 'OUT_QTY', caption: this.$t('out_qty'), allowEditing: true, formatFloat: this.formatNumber.F_OUT_QTY },
				{ dataField: 'OUT_UOM', caption: this.$t('uom'), allowEditing: false },
				{ dataField: 'REF_QTY', caption: this.$t('ref_qty'), allowEditing: true, formatFloat: this.formatNumber.F_REQ_QTY, visible: this.isShowHideCols },
				{ dataField: 'REF_UOM', caption: this.$t('ref_uom'), allowEditing: true, visible: this.isShowHideCols },
				{ dataField: 'UNIT_PRICE', caption: this.$t('unit_price'), allowEditing: true, formatFloat:this.formatNumber.F_UNIT_PRICE },
				{ dataField: 'ITEM_AMOUNT', caption: this.$t('item_amt'), allowEditing: false, formatFloat:this.formatNumber.F_ITEM_AMT },
				{ dataField: 'VAT_RATE', caption: this.$t('vat_rate'), allowEditing: true, formatFloat: 0 },
				{ dataField: 'VAT_AMOUNT', caption: this.$t('vat_amt'), allowEditing: false, formatFloat:this.formatNumber.F_TAX_AMT },
				{ dataField: 'TOTAL_AMOUNT', caption: this.$t('total_amt'), allowEditing: false, formatFloat:this.formatNumber.TOTAL_AMT },
				{ dataField: 'LOT_NO', caption: this.$t('lot_no'), allowEditing: true },
				{ dataField: 'PO_NO', caption: this.$t('po_no'), allowEditing: false },
				{ dataField: 'GRADE', caption: this.$t('grade'), allowEditing: false },
				{ dataField: 'LOC_NAME', caption: this.$t('loc_name'), allowEditing: false },
				{ dataField: 'ITEM_BC', caption: this.$t('item_bc'), allowEditing: false, formatFloat: 0 },
				{ dataField: 'DESCRIPTION', caption: this.$t('remark'), allowEditing: true }
			]
		},
    // New funtions
    onShowHideCols()
    {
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
          this.objClick="ACCOUNT_NAME";
          this.$refs.accountDialog.dialogIsShow = true;   
        break;    
        case "PL_NM":        
          this.objClick = "grdDetail_Cell_PL_NM";   
          this.DLG_POP('PL_UNIT');       
          break;
        case "BUDGET_NM":         
          this.objClick="grdDetail_Cell_BUDGET_NM";
          this.$refs.refbudget.dialogIsShow = true;      
          break;
        case 'LOC_NAME':
          this.$refs.refWHLoc.dialogIsShow = true;
          this.$refs.refWHLoc.gw_WarehousePK.value = this.modelMaster.OUT_WH_PK;       
          this.objClick = 'GrdDetail_Cell_WHLOC_IN';
          break;    
        case "ITEM_NAME":
          break;
        }                 
    },
     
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
        this.modelMaster.SUPPLIER_NM = item.PARTNER_ID + " - " + item.PARTNER_NAME;       
      }
    },
   
    onClearPartner() {
      this.modelMaster.SUPPLIER_PK = "";
      this.modelMaster.SUPPLIER_NM = "";
    },
    
    mappingBudget(item) {
      if (item) {
        this.$refs.grdDetail.setCellValue("TAC_ABBUDGET_PK",item.PK,this.cellDblClickgrdDetail.data.PK);
        this.$refs.grdDetail.setCellValue("BUDGET_NM",item.NAME,this.cellDblClickgrdDetail.data.PK); 
      }
    },

    mappingAccount(item) {
      if (item) {
        this.$refs.grdDetail.setCellValue("TAC_ABACCTCODE_PK",item.PK,this.cellDblClickgrdDetail.data.PK);
        this.$refs.grdDetail.setCellValue("ACCOUNT_NAME",item.AC_NM,this.cellDblClickgrdDetail.data.PK); 
      }
    },

    DLG_POP(obj) {
      var header = [
        {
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
          this.header = [
            {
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
          this.header =
            [
              {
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
    
    CallBack_DLG(item) {
      switch (this.action_dlg) {
        case "CHARGER":
          this.modelMaster.CHARGER = item.CODE + " - " + item.NAME;
          break;
        case "PL_UNIT":
          if (this.objClick == "grdDetail_Cell_PL_NM")
          {
            this.objClick = "";
            //this.$refs.grdDetail.setCellSelected("TAC_ABPL_PK",item.PL_PK);
            //this.$refs.grdDetail.setCellSelected("PL_NM",item.PL_NM);
            this.$refs.grdDetail.setCellValue("TAC_ABPL_PK",item.PL_PK,this.cellDblClickgrdDetail.data.PK);
            this.$refs.grdDetail.setCellValue("PL_NM",item.PL_NM,this.cellDblClickgrdDetail.data.PK);   
          }
          else
          {
            this.modelMaster.PL_PK = item.PL_PK;
            this.modelMaster.PL_NM = item.PL_CD + ' - ' + item.PL_NM;            
          }          
          break;
      }
    }, 
        
    onAddNew_Master() {
      this.addNewYN = true;
      this.modelMaster.PK           = "";
      this.modelMaster.SLIP_NO      = "***New P/O***";
      this.modelMaster.OUT_DATE      = this._CurrentDate("");
      this.modelMaster.INPUT_DATE     = this._CurrentDate("");
      this.modelMaster.INPUT_HOUR    = this.GetDateTimeCurrent();
      this.modelMaster.CHARGER_PK    = this.user.THR_ABEMP_PK;
      this.modelMaster.CHARGER_NM    = this.user.USER_NAME;
      this.modelMaster.TLG_PB_LINE_PK  = "";
      this.modelMaster.OUT_WH_PK      = this.dataList.lstWareHouse.length > 0 ? this.dataList.lstWareHouse[0].PK : "";
      this.modelMaster.PL_PK          = "";
      this.modelMaster.PL_NM          = "";
      this.modelMaster.DESCRIPTION    = "";
      this.modelMaster.STATUS         = "";
      this.modelMaster.REF_NO         = "";
      this.modelMaster.AMOUNT         = 0;
      this.modelMaster.CCY            = this.dataList.lstCurrency.length > 0 ? this.dataList.lstCurrency[0].CODE : "";
      this.modelMaster.EX_RATE        = 1;
      this.modelMaster.OUT_TYPE      = this.dataList.lstSlipType.length > 0 ? this.dataList.lstSlipType[0].CODE : "";
      this.modelMaster.RECEIVER_NAME    = "";
      this.modelMaster.RECEIVER_PK    = "";
      this.modelMaster.TLG_PO_DEPT_PK    = "";
      this.modelMaster.TCO_COMPANY_PK = this.modelSearch.TCO_COMPANY_PK;
     
      this.$refs.grdDetail.Clear();             
    },
          
    async onUpdMaster(p_action) {
      let v_masterPK = this.modelMaster.PK;
      this.modelMaster._rowstatus = p_action.toString().toUpperCase();
      const dso = {
        type: "control",
        selpro: "LG_SEL_5030050_1",
        updpro: "LG_UPD_5030050_1",
        para: [this.modelMaster.PK],
        elname: [
          "_rowstatus",
          "PK",
          "SLIP_NO",
          "OUT_DATE",
          "INPUT_DATE",
          "INPUT_HOUR",
          "CHARGER_PK",
          "CHARGER_NM",
          "TLG_PB_LINE_PK",
          "OUT_WH_PK",
          "PL_PK",
          "PL_NM",
          "DESCRIPTION",
          "STATUS",
          "REF_NO",
          "AMOUNT",
          "CCY",
          "EX_RATE",
          "OUT_TYPE",
          "RECEIVER_NAME",
          "RECEIVER_PK",
          "TLG_PO_DEPT_PK",
          "TCO_COMPANY_PK"
        ],
        data: this.modelMaster,
      };
      let rows = await this._dsoCall(dso, p_action, false);
      if (rows) {
        if (p_action == "delete") {
          this.onAddNew_Master();
          let index_grid_left = this.$refs.grdSearch.getDataSource().map(function (e) {return e.PK;}).indexOf(v_masterPK);
          if (index_grid_left > -1) {
            this.$refs.grdSearch.getDataSource().splice(index_grid_left, 1);
          }
        } else {
          this.modelMaster = { ...rows };          
          if(p_action == 'update' || p_action == 'insert' ){
            for(let i = 0; i < this.$refs.grdDetail.getDataSource().length; i++){
              this.$refs.grdDetail.getDataSource()[i].TLG_ST_OUTGO_M_PK = this.modelMaster.PK;
            }
            this.$refs.grdDetail.saveData();
          }
          else if(p_action == "select")
          {           
            //this.$refs.grdDetail.loadData();
            this.onSearchGridDetail();
            
          }
        }
      }
    },

    async DSO_SEL_5030050_FORMAT_01(action='select') {
      const dso = {
        type: 'control',
        selpro: 'LG_SEL_5030050_FORMAT_01',
        para: [this.modelMaster.CCY],
      }
      let row = await this._dsoCall(dso, "select", false);
      if (row) {
        if(!this._hasValue(this.modelMaster.PK)){
          this.modelMaster.CCY = row.CCY;         
          this.modelOthers.AUTO_CAL = row.AUTO_CAL;          
        }        
        this.formatNumber.CCY           = row.CCY;         
        this.formatNumber.F_REQ_QTY     = row.F_REQ_QTY; 
        this.formatNumber.F_OUT_QTY      = row.F_OUT_QTY;
        this.formatNumber.F_UNIT_PRICE  = row.F_UNIT_PRICE;
        this.formatNumber.F_ITEM_AMT    = row.F_ITEM_AMT;
        this.formatNumber.F_TAX_RATE    = row.F_TAX_RATE;
        this.formatNumber.F_TAX_AMT     = row.F_TAX_AMT;        
        this.formatNumber.F_TOTAL_AMT   = row.F_TOTAL_AMT;
        this.formatNumber.F_REF_QTY     = row.F_REF_QTY;
                
        this.formatNumber.M_REQ_QTY     = row.M_REQ_QTY; 
        this.formatNumber.M_OUT_QTY      = row.M_OUT_QTY;
        this.formatNumber.M_UNIT_PRICE  = row.M_UNIT_PRICE;
        this.formatNumber.M_ITEM_AMT    = row.M_ITEM_AMT;
        this.formatNumber.M_TAX_RATE    = row.M_TAX_RATE;
        this.formatNumber.M_TAX_AMT     = row.M_TAX_AMT;        
        this.formatNumber.M_TOTAL_AMT   = row.M_TOTAL_AMT;
        this.formatNumber.M_REF_QTY     = row.M_REF_QTY;           
      }
    },
  
    async DSO_SEL_5030050_FORMAT_02(action='select') {
      const dso = {
        type: 'control',
        selpro: 'LG_SEL_5030050_FORMAT_01',
        para: [this.modelMaster.CCY],
      }
      let row = await this._dsoCall(dso, "select", false);
      if (row) {              
        this.formatNumber.F_REQ_QTY     = row.F_REQ_QTY; 
        this.formatNumber.F_OUT_QTY      = row.F_OUT_QTY;
        this.formatNumber.F_UNIT_PRICE  = row.F_UNIT_PRICE;
        this.formatNumber.F_ITEM_AMT    = row.F_ITEM_AMT;
        this.formatNumber.F_TAX_RATE    = row.F_TAX_RATE;
        this.formatNumber.F_TAX_AMT     = row.F_TAX_AMT;        
        this.formatNumber.F_TOTAL_AMT   = row.F_TOTAL_AMT;
        this.formatNumber.F_REF_QTY     = row.F_REF_QTY;
                
        this.formatNumber.M_REQ_QTY     = row.M_REQ_QTY; 
        this.formatNumber.M_OUT_QTY      = row.M_OUT_QTY;
        this.formatNumber.M_UNIT_PRICE  = row.M_UNIT_PRICE;
        this.formatNumber.M_ITEM_AMT    = row.M_ITEM_AMT;
        this.formatNumber.M_TAX_RATE    = row.M_TAX_RATE;
        this.formatNumber.M_TAX_AMT     = row.M_TAX_AMT;        
        this.formatNumber.M_TOTAL_AMT   = row.M_TOTAL_AMT;
        this.formatNumber.M_REF_QTY     = row.M_REF_QTY;              
        
        this.$refs.grdDetail.reRender();
      }
    },
    
    async getListCodes() {
       let lstCommoncode = await this._getCommonCode2( ['LGCM0100','LGIN0310'],  this.user.TCO_COMPANY_PK  );
      this.dataList.lstCurrency = lstCommoncode[0];
       
      const lstTemp = lstCommoncode[1];     
      if(lstTemp.length == 0) return;

        this.FROM_HOUR = lstTemp[0].VAL1;
        this.TO_HOUR = lstTemp[0].VAL2;
        //this.DAYS = lstTemp[0].NUM1;      
    },
     /*NOTE: */
    async onSubmit(action) {
      const dso = {
        type: "process",
        updpro: "LG_PRO_5030050_SUBMIT",
        para: [action,this.modelMaster.PK],
      };
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.showNotification("success","Information",this.$t("success"));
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
        para: _param
      };    
      
        this.dataList.lstWareHouseSearch = await this._dsoCall(dso,"select",false);          
        this.dataList.lstWareHouse = [...this.dataList.lstWareHouseSearch];
        this.dataList.lstWareHouseSearch.unshift({ PK: "", TEXT: "" });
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
        para: _param
      };    
      
        this.dataList.lstLine = await this._dsoCall(dso,"select",false);                  
        this.dataList.lstLine.unshift({ PK: "", LINE_NAME: "" });
        this.modelMaster.TLG_PB_LINE_PK = "";        
    },
         
    /* ---------------------*/
    onSearchGridDetail()
     {
        this.$refs.grdDetail.loadData();           
     },
    /* ---------------------*/
    onSaveGridDetail() {       
      this.$refs.grdDetail.saveData()
    },
    /* ---------------------*/
    onDeleteGridDetail() {
       this.$refs.grdDetail.deleteRows()
    },
    /* ---------------------*/  
    setDataSource(e) {
      //console.log("bon", e.data)
      this.modelOthers.ITEMS = Number(this.$refs.grdDetail.getDataSource().length);
      this.TotalQty();
    },
    onCheckUpdated(e) {
      this.InputProcess(e.data);
      // if (!e.cancel) {
      //   if (e.data._rowstatus !=="i") {
      //     e.data._rowstatus = "u";
      //   }     
    },

    InputProcess(item){
      var dPOAmount = 0 , dVATAmount = 0 , dTotalAmount = 0 ; 
      if ( this.modelOthers.AUTO_CAL == 'Y' )
      {           
        dPOAmount = Number(item.OUT_QTY) * Number(item.UNIT_PRICE);
        dVATAmount = dPOAmount * Number(item.VAT_RATE) / 100;
        dTotalAmount = dPOAmount + dVATAmount;

        item.ITEM_AMOUNT = dPOAmount;
        item.VAT_AMOUNT = dVATAmount;
        item.TOTAL_AMOUNT = dTotalAmount;
         this.TotalAmount();                         
      }    	    
    },
    InputProcess2(item){
      var dPOAmount = 0 , dVATAmount = 0 , dTotalAmount = 0 ; 
      if ( this.modelOthers.AUTO_CAL == 'Y' )
      {           
        dPOAmount = Number(item.OUT_QTY) * Number(item.UNIT_PRICE);
        dVATAmount = dPOAmount * Number(item.VAT_RATE) / 100;
        dTotalAmount = dPOAmount + dVATAmount;

        item.ITEM_AMOUNT = dPOAmount;
        item.VAT_AMOUNT = dVATAmount;
        item.TOTAL_AMOUNT = dTotalAmount;
        // this.TotalAmount();                         
      }    	    
    },        
    TotalAmount()
    { 
        //---------CALCULATE AMOUNT---------------- 
        var sumPOAmount = 0, sumVATAmount = 0, sumTotalAmount = 0;
        this.dataGrid2 = this.$refs.grdDetail.getDataSource();
        for (var i=0; i<this.dataGrid2.length; i++ )
        {          
            sumTotalAmount = sumTotalAmount + Number(this.dataGrid2[i].TOTAL_AMOUNT);
        }
        this.modelMaster.AMOUNT = sumTotalAmount;
    },

    TotalQty()
    { 
        //---------CALCULATE AMOUNT---------------- 
        var sumPOQty = 0, sumTotalAmount = 0;
        this.dataGrid2 = this.$refs.grdDetail.getDataSource();
        for (var i=0; i<this.dataGrid2.length; i++ )
        {
            sumPOQty   = sumPOQty   + Number(this.dataGrid2[i].OUT_QTY);     
            sumTotalAmount = sumTotalAmount + Number(this.dataGrid2[i].TOTAL_AMOUNT);     
        }      
        this.modelOthers.OUT_QTY  = sumPOQty;    
        this.modelMaster.AMOUNT = sumTotalAmount;   
    },

    OnProcess(pos)
    {
       switch(pos)
        {
          case 'Submit' :             
                  this.onSubmit("SUBMIT");;              
            break;
          case 'Cancel' :             
                  this.onSubmit("CANCEL");;              
            break;  
          case 'CAL-AMOUNT':             
                for ( var i=0; i < this.$refs.grdDetail.getDataSource().length; i++ )
                {			 					 
                  this.InputProcess(this.$refs.grdDetail.getDataSource()[i]);	
                  //console.log("bonhv",this.$refs.grdDetail.getDataSource()[i]);

                }              
            break;
        }
    },

   GetDateTimeCurrent(){
      var date = new Date();
      var hours = date.getHours()<10 ? "0"+date.getHours() : date.getHours();
      var minutes = date.getMinutes()<10 ? "0"+date.getMinutes() : date.getMinutes();
      var HoursMinutes = hours+":"+minutes;
      
      return HoursMinutes;
    },
    // -------------------------------------------

    onClickButton(obj) {
      switch (obj) {
        case "btnCalAmt":
          this.objClick = "btnCalAmt";
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_to_auto_calculate_amount ")
          );          
        case "btnSearch":         
          break;
        case "btnAddNew":
          this.onAddNew_Master();
          this.modelMaster._rowstatus = "INSERT";
          break;
        case "btnSaveMaster":
          this.objClick = "btnSaveMaster";
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_save")
          );
          break;
        case "btnDelete":
          this.objClick = "btnDelete";
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_delete"),
            "warning"
          );
          break;
        case "btnSubmit":
          this.objClick = "btnSubmit";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_submit"),"warning");
          break;
        case "btnCancel":
          this.objClick = "btnCancel";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_cancel"),"warning");
          break;  
        case "btnPrint":
          this.objClick = "btnPrint";
          this.report("xlsx");
          break;
        case "btnDeleteDetail":
          this.objClick = "btnDeleteDetail";
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_delete"),
            "warning"
          );
          break;
     
        case "btnFreeItem":
          this.$refs.refFreeItemDialog.dialogIsShow = true;
          this.$refs.refFreeItemDialog.dataGrid1 = [];
          this.$refs.refFreeItemDialog.dataGrid2 = [];
          break;
        case 'btnStock':
          if(this.modelMaster.OUT_WH_PK != ''){
            this.$refs.refCurrentStockDialog.dialogIsShow = true;
            this.$refs.refCurrentStockDialog.gw_Wh.value = this.modelMaster.OUT_WH_PK;
            this.$refs.refCurrentStockDialog.gw_Wh.disabled = true;
            this.$refs.refCurrentStockDialog.gw_StockDate.disabled = true;
            this.$refs.refCurrentStockDialog.dsGrdSearch = [];
            this.$refs.refCurrentStockDialog.dsGrdDetail = [];
          }else{
            this.$refs.alertDialog.showAlert("error", "Error Occurs", this.$t("msg_pls_select_out_warehouse_first"));
          }
          break;
        case "btnAddPO":
          this.$refs.refPODialog.dialogIsShow = true;
          this.$refs.refPODialog.dataGrid1 = [];
          this.$refs.refPODialog.dataGrid2 = [];         
          break;
        case "btnSaveDetail":
          this.objClick = "btnSaveDetail";
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_save")
          );
          break;        
        case "btnAgreeCF":
          if (this.objClick == "btnCalAmt")
          {
            this.OnProcess('CAL-AMOUNT');          
          }
          else if (this.objClick == "btnSaveMaster" || this.objClick == "btnDelete")
          {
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
            this.OnProcess('Submit');
          } else if (this.objClick == "btnCancel") {
            this.OnProcess('Cancel');  
          } else if (this.objClick == "btnDeleteDetail") {
            this.onDeleteGridDetail();
          }
          break;
      }
    },

    onChangeField(obj) {
      switch (obj) {
        case "lstCompanySearch":     
          this.LG_SEL_COMPANY_USER_LINE([this.modelSearch.P_TCO_COMPANY_PK, this.user.PK]); 
          this.LG_SEL_COMPANY_WH_V3(["",this.user.PK,"FROM_WH","",this.modelSearch.P_TCO_COMPANY_PK]);             
        break;      
      }
    },
    
    
    callBackLogisticCode(objData) {},
    
    callBackPO(objData){
      if(objData){
        objData.forEach(item => {
          let insertRow = {};
          insertRow.PK = this._uniqueID();;          
          insertRow.SEQ = (this.$refs.grdDetail.getDataSource().length+1);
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
          
          insertRow._rowstatus = "i";

          this.InputProcess2(insertRow);
          
          this.$refs.grdDetail.addRowStruct(insertRow);
        });
        this.TotalAmount();
      }
    },

    callBackCurrentStock(objData){
      if(objData){
        objData.forEach(item => {
          let insertRow = {};
          insertRow.PK = this._uniqueID();
          insertRow.SEQ = (this.$refs.grdDetail.getDataSource().length+1);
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
          insertRow.REF_QTY = "";
          insertRow.REF_UOM = "";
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
          insertRow.TLG_ST_OUTGO_M_PK =  this.modelMaster.PK;
          insertRow.TLG_PO_PO_D_PK = "";
          insertRow.TLG_ST_OUTGO_REQ_D_PK = "";
          insertRow.TABLE_PK = "";
          insertRow.TABLE_NAME = "";
          insertRow.TLG_SA_SALEORDER_M_PK = item.TLG_SA_SALEORDER_M_PK;
        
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
            
            insertRow.PK= this._uniqueID();
            insertRow.SEQ= this.$refs.grdDetail.getDataSource().length + 1;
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
   
    callBackLocation(item){
      if(item){      
          this.$refs.grdDetail.setCellValue("TLG_IN_WHLOC_PK",item.TLG_IN_WHLOC_PK,this.cellDblClickgrdDetail.data.PK);
          this.$refs.grdDetail.setCellValue("LOC_NAME",item.LOC_NAME,this.cellDblClickgrdDetail.data.PK);           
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
   
    async LG_LST_5030050(_param) {
      const dso = {
        type: "list",
        selpro: "LG_LST_5030050",
        para: _param,
      };
      switch (_param[0]) {
                      
        case "SLIPTYPE":
          this.dataList.lstSlipType = await this._dsoCall(dso, "select", false);
          //this.dataList.lstSlipType.unshift({ CODE: "", NAME: "" });
          if (this.dataList.lstSlipType.length > 0) {
            this.modelMaster.OUT_TYPE = this.dataList.lstSlipType[0].CODE;
          }          
          break;     
        case "DEPARTMENT":
          this.dataList.lstDept = await this._dsoCall(dso, "select", false);          
          this.dataList.lstDept.unshift({ PK: "", NAME: "" });
          if (this.dataList.lstDept.length > 0) {
            this.modelMaster.TLG_PO_DEPT_PK = this.dataList.lstDept[0].CODE;
          }          
          break;        
      }
    },

    async report(type) {
      let report = "rpt_5030050";
      try{
        this._ExcelSaveAs(await this.$axios.$get('/dso/makereport', {responseType: "blob", params: {
          template: "report/50/30/" + report + ".xlsx",
          excel: JSON.stringify([{
            sheet: 1,
            insertRange: [{
              range: "A1:H15", proc: "LG_RPT_5030050_M", params: [this.modelMaster.PK], dateColumns: [ "SLIP_DT" ]
            }],
            insertRows: [{
              startRow: 12, proc: "LG_RPT_5030050_D", params: [this.modelMaster.PK]
            }]
          }]),
          convert: type}
        }), report + "." + type);
      } catch (e) {
        this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
      }
    },
  },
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
