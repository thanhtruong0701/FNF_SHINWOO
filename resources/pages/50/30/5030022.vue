<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize">
  <v-row no-gutters>
    <v-col :md="cols_left" class="clsLeft pa-0" v-show="this.isShowLeft">
      <v-card class="pa-2 pt-0">
        <v-row align="center" justify="space-between" class="pt-2">
          <v-col md="4" class="pt-0">
            <BaseDatePicker :label="$t('from_date')" v-model="modelSearch.P_FROM_DT" start />
          </v-col>
          <v-col md="1" class="pt-0">~</v-col>
          <v-col md="4" class="pt-0">
            <BaseDatePicker :label="$t('to_date')" v-model="modelSearch.P_TO_DT" default />
          </v-col>
          <v-col md="3" class="pt-0" style="text-align: right">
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
            <BaseSelect :label="$t('warehouse')" v-model="modelSearch.P_WH_PK" :lstData="dataList.lstWareHouseSearch" item-text="TEXT" item-value="PK" />
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between">
          <v-col md="9" class="pt-0">
            <BaseInput :label="$t('slip_no_search')" v-model="modelSearch.P_SEARCH_NO" />
          </v-col>
          <v-col md="3" class="pt-0"> </v-col>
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
            <DataGridView column-resizing-mode="widget" ref="grdSearch" sel_procedure="LG_SEL_5030022_SEARCH" select_mode="Single" :auto_load="false" :max_height="heightGridLeft" :filter_paras="[
              this.modelSearch.P_WH_PK,
              this.modelSearch.P_SEARCH_NO,
              this.modelSearch.P_FROM_DT,
              this.modelSearch.P_TO_DT,
              this.user.THR_ABEMP_PK,
              this.modelSearch.P_EMP_YN,
              this.modelSearch.P_ITEM,
              this.modelSearch.P_TCO_COMPANY_PK,
              this.user.PK
            ]" @onSelectionChanged="onSelectionChangedLeft" @cellClick="OncellClickGridLeft" 
            :header="headerListMaster01"
               
            />
          </v-col>
        </v-row>
      </v-card>
    </v-col>
    <v-col :md="cols_right" class="pa-0">
      <v-card class="pa-2 pt-0">
        <v-row align="center" justify="space-between" class="pt-2">
          <v-col md="2" class="pt-0">
            <BaseInput :label="$t('slip_no')" readonly v-model="modelMaster.SLIP_NO" />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseDatePicker :label="$t('slip_date')" v-model="modelMaster.SLIP_DT" default :readonly="_hasValue(DAYS) ? true : false" />
          </v-col>
          <v-col class="pt-0" md="2" align="center">
            <b style="color:red; ">{{this.modelMaster.STATUS}}</b>
          </v-col>
          <v-col md="6" class="pt-0" style="text-align: right">
            <v-row justify="end" class="mr-1">
              <BaseButton icon_type="add_new" :btn_text="$t('new')" :disabled="isPopYN || isProcessing" @onclick="onClickButton('btnAddNew')" />
              <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isPopYN || isProcessing" @onclick="onClickButton('btnDelete')" />
              <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isPopYN || isProcessing" @onclick="onClickButton('btnSaveMaster')" />
              <BaseButton icon_type="submit" :btn_text="$t('submit')" :disabled="isPopYN || (modelMaster.STATUS_CODE == '3')" @onclick="onClickButton('btnSubmit')" />
              <BaseButton icon_type="cancel" :btn_text="$t('cancel')" :disabled="isPopYN || (modelMaster.STATUS_CODE != '3')" @onclick="onClickButton('btnCancel')" />
              <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="isPopYN || isProcessing" @onclick="onClickButton('btnPrint')" />
            </v-row>
          </v-col>
        </v-row>

        <v-row align="center" justify="space-between" class="pt-0" v-show="this._hasValue(this.DAYS) ? true : false">
          <v-col md="2" class="pt-0">
            <BaseDatePicker :label="$t('INPUT_DT')" v-model="modelMaster.INPUT_DT" default />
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

        <v-row align="center" justify="space-between">
          <v-col md="6" class="pt-0">
            <BaseInput :label="$t('ref_no')" v-model="modelMaster.REF_NO" />
          </v-col>
          <v-col md="6" class="pt-0">
            <BaseInput :label="$t('charger_name')" v-model="modelMaster.CHARGER_NM" readonly />
          </v-col>
        </v-row>

        <v-row align="center" justify="space-between">
          <v-col md="6" class="pt-0">
            <BaseInput :label="$t('supplier')" v-model="modelMaster.SUPPLIER_NM" readonly>
              <template v-slot:append>
                <BaseButton icon_type="find" onlyIcon @onclick="onClickLabel('SUPPLIER')" />
                <BaseButton icon_type="clear" onlyIcon @onclick="onClearPartner" />
              </template>
            </BaseInput>
          </v-col>
          <v-col md="4" class="pt-0">
            <BaseInput :label="$t('pl_id')" v-model="modelMaster.PL_NM" readonly>
              <template v-slot:append>
                <BaseButton icon_type="find" onlyIcon @onclick="DLG_POP('PL_UNIT')" />
                <BaseButton icon_type="clear" onlyIcon @onclick="(modelMaster.COST_CENTER_PK = ''), (modelMaster.CENTER_ID = ''), (modelMaster.PL_NM = '')" />
              </template>
            </BaseInput>
          </v-col>

          <v-col md="2" class="pt-0">
            <BaseInput :label="$t('item_amt')" v-model="modelMaster.ITEM_AMOUNT" :number="formatNumber.F_ITEM_AMT" readonly />
          </v-col>
        </v-row>

        <v-row align="center" justify="space-between">
          <v-col md="6" class="pt-0">
            <BaseSelect :label="$t('warehouse')" v-model="modelMaster.WH_PK" :lstData="dataList.lstWareHouse" item-text="TEXT" item-value="PK" />
          </v-col>
          <v-col md="4" class="pt-0">
            <BaseSelect :label="$t('slip_type')" v-model="modelMaster.SLIP_TYPE" :lstData="dataList.lstSlipType" item-text="NAME" item-value="CODE" />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseInput :label="$t('tax_amt')" v-model="modelMaster.VAT_AMOUNT" :number="formatNumber.F_ITEM_AMT" readonly />
          </v-col>
        </v-row>

        <v-row align="center" justify="space-between">
          <v-col md="4" class="pt-0">
            <BaseInput :label="$t('remark')" v-model="modelMaster.DESCRIPTION" />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseCheckbox :label="$t('group_by_item')" true-value="Y" false-value="N" v-model="modelOthers.GRP_ITEM_YN" />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseSelect :label="$t('ccy')" v-model="modelMaster.CCY" :lstData="dataList.lstCurrency" item-text="NAME" item-value="CODE" />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseInput :label="$t('ex_rate')" v-model="modelMaster.EX_RATE" number="4" />
          </v-col>
          <v-col md="2" class="pt-0">
            <BaseInput :label="$t('total_amt')" v-model="modelMaster.TOTAL_AMOUNT" :number="formatNumber.F_ITEM_AMT" readonly />
          </v-col>

        </v-row>
        <v-row align="center" justify="space-between" no-gutters class="clsDetail">
          <BaseTabs>
            <BaseTab :name="$t('detail')">
              <v-row align="center" justify="space-between">
                <v-col md="1" class="pt-0" align="left">
                  <v-row justify="begin" class="mr-1">
                    <BaseButton btn_type="icon" :icon_type="isShowLeft ? 'left' : 'right'" :btn_text="isShowLeft ?  $t('collapse') : $t('expand')" :disabled="isProcessing" @onclick="onShowLeft" />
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
                  <BaseInput :label="$t('in_qty')" v-model="modelOthers.IN_QTY" :number="formatNumber.IN_QTY" readonly />
                </v-col>
                <v-col md="1" class="pt-0">
                  <v-row justify="begin" class="mr-1">
                    <BaseButton icon_type="process" :btn_text="$t('cal_amt')" :disabled="isProcessing" @onclick="onClickButton('btnCalAmt')" />
                  </v-row>
                </v-col>
                <v-col md="2" class="pt-0">
                  <BaseCheckbox :label="$t('auto_cal')" true-value="Y" false-value="N" v-model="modelOthers.AUTO_CAL" />
                </v-col>
                <v-col md="5" class="pt-0" style="text-align: right">
                  <v-row justify="end" class="mr-1">
                    <BaseButton icon_type="new" :btn_text="$t('add_req')" :disabled="isPopYN || isProcessing" @onclick="onClickButton('btnAddStockReq')" />
                    <BaseButton icon_type="new" :btn_text="$t('add_po')" :disabled="isPopYN || isProcessing" @onclick="onClickButton('btnAddPO')" />
                    <BaseButton icon_type="new" :btn_text="$t('add_freeitem')" :disabled="isPopYN || isProcessing" @onclick="onClickButton('btnFreeItem')" />
                    <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isPopYN || isProcessing" @onclick="onClickButton('btnDeleteDetail')" />
                  </v-row>
                </v-col>
              </v-row>

              <v-row align="center" justify="space-between" class="pa-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView column-resizing-mode="widget" ref="grdDetail" sel_procedure="lg_sel_5030022_2" upd_procedure="lg_upd_5030022_2" select_mode="MultipleHideBox" :auto_load="false" :max_height="heightGrid_detail" @row-updated="onCheckUpdated" @setDataSource="setDataSource" @cellDblClick="onCellDbClick" :filter_paras="[this.modelMaster.PK]" :update_paras="['PK', 'SEQ', 'REF_NO', 'REQ_ITEM_PK', 'REQ_ITEM_CODE', 'REQ_ITEM_NAME', 'INCOME_ITEM_PK', 'IN_ITEM_CODE', 'IN_ITEM_NAME', 'REQ_QTY', 'REQ_UOM', 'IN_QTY', 'IN_UOM', 'REF_QTY', 'REF_UOM', 'UNIT_PRICE', 'ITEM_AMOUNT', 'VAT_RATE', 'VAT_AMOUNT', 'TOTAL_AMOUNT', 'LOT_NO', 'PO_NO', 'LOC_NAME', 'EXPIRE_DATE', 'ITEM_BC', 'ACCOUNT_NAME', 'TAC_ABACCTCODE_PK', 'PL_NM', 'TAC_ABPL_PK', 'BUDGET_NM', 'TAC_ABBUDGET_PK',  'DESCRIPTION', 'TLG_ST_INCOME_M_PK', 'TLG_PO_PO_D_PK', 'TLG_ST_INCOME_REQ_D_PK', 'TLG_IN_WHLOC_PK', 'TLG_SA_SALEORDER_M_PK', 'REF_QTY_2', 'REF_UOM_2', 'EXPIRE_DATE_1', 'FREE_QTY_01', 'FREE_QTY_02', 'FREE_QTY_03', 'FREE_CODE_01', 'FREE_CODE_02', 'FREE_CODE_03', 'FREE_DATE_01', 'FREE_DATE_02', 'FREE_DATE_03' ]" 
                   :header="headerListDetail01"     
                  />
                </v-col>
              </v-row>
            </BaseTab>
            <BaseTab :name="$t('services')">
              <v-row>
                <v-col md="12" class="pt-0" align="right">
                  <v-row justify="end" class="mr-1">
                    <BaseButton icon_type="new" :btn_text="$t('get_po_service')" :disabled="isPopYN||isProcessing||(!_hasValue(modelMaster.PK))" @onclick="onClickButton('btnAddService1')" />
                    <BaseButton icon_type="new" :btn_text="$t('new_item_service')" :disabled="isPopYN||isProcessing||(!_hasValue(modelMaster.PK))" @onclick="onClickButton('btnAddService2')" />
                    <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isPopYN||isProcessing||(!_hasValue(modelMaster.PK))" @onclick="onClickButton('btnSaveService')" />
                    <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isPopYN||isProcessing||(!_hasValue(modelMaster.PK))" @onclick="onClickButton('btnDelService')" />
                  </v-row>
                </v-col>
              </v-row>
              <v-row>
                <v-col md="12" class="pt-0">
                  <DataGridView column-resizing-mode="widget" ref="refGrdService" sel_procedure="LG_SEL_5030022_3_NOCACHE" upd_procedure="LG_UPD_5030022_3" select_mode="MultipleHideBox" :auto_load="false" :max_height="heightGrid_detail" @row-updated="onCheckUpdatedService" :filter_paras="[
                                  this.modelMaster.PK                       
                              ]" :update_paras="[ 
                              'PK','TLG_ST_INCOME_M_PK','TLG_IT_ITEM_PK','SEQ_NUM','REF_NO','ITEM_CODE','ITEM_NAME','CUST_ITEM_NM','QTY','UOM','UNIT_PRICE','ITEM_AMOUNT','TLG_PO_PO_D3_PK'                                     
                              ]" 
                              :header="headerListDetail02"  
                           />
                </v-col>
              </v-row>
            </BaseTab>
            <BaseTab :name="$t('group_detail')">
              <v-row align="center" justify="space-between" class="pa-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView column-resizing-mode="widget" ref="grdGrpDetail" sel_procedure="LG_SEL_5030022_5_NOCACHE" upd_procedure="lg_upd_5030022_5" select_mode="single" :auto_load="false" :max_height="heightGrid_grpdetail" @setDataSource="setDataSource" :filter_paras="[this.modelMaster.PK]" :update_paras="[]" 
                  :header="headerListDetail03"
                  />
                </v-col>
              </v-row>
            </BaseTab>
          </BaseTabs>
        </v-row>
      </v-card>
    </v-col>
  </v-row>
  <v-dialog eager v-model="reqDialogIsShow" max-width="1500">
    <v-card outlined tile v-resize="onResize">
      <v-card-title class="headline grey lighten-2">{{ $t("stock_in_request") }}
      </v-card-title>
      <stockrequest ref="refStockRequest" :paras="[true, this.modelSearch.P_TCO_COMPANY_PK]" v-if="true" @callBackData="callBackStockReq"> </stockrequest>
    </v-card>
  </v-dialog>

  <free-item-dialog ref="refFreeItemDialog" @callBackData="callBackFreeItem"></free-item-dialog>
  <cost-center-dialog ref="refPLCenter" :selectedCompany="user.P_TCO_COMPANY_PK" @returnData="callBackPLCenter"> </cost-center-dialog>
  <logistic-code-dialog ref="refLogisticCode" @callBackData="callBackLogisticCode"></logistic-code-dialog>
  <budget-dialog ref="refbudget" :selectedCompany="user.TCO_COMPANY_PK" @returnData="mappingBudget"></budget-dialog>
  <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
  <alert-dialog ref="alertDialog"></alert-dialog>

  <partner-dialog ref="partnerDialog" @callBackData="mappingPartner" />
  <dynamic-dialog ref="dlg_pop" :selectedCompany="modelSearch.P_TCO_COMPANY_PK" :header="dynamicHeader" :codeLabel="codeLabel" :nameLabel="nameLabel" :dialogTitle="dialogTitle" :procedure="procedure" :moreParas="moreParas" :autoSearch="autoSearch" @returnData="CallBack_DLG"></dynamic-dialog>
  <po-dialog ref="refPODialog" @callBackData="callBackPO"></po-dialog>
  <account-dialog ref="accountDialog" :multiSelectMode="multiSelectMode" @returnAccountInfo="mappingAccount"></account-dialog>
  <warehouse-location-dialog ref="refWHLoc" @callBackData="callBackLocation"></warehouse-location-dialog>

  <freeitemservicedialog ref="refFreeItemServiceDialog" @callBackData="callBackFreeItemService" />
  <poservice ref="refPOServiceDialog" @callBackData="callBackPOService" />

  <lgmapbarcodedialog01 ref="refLGMapBarcodeDialog01" @callBackData="callBackMapBarcode" />

  <v-dialog eager v-model="showTypeRPT" max-width="400">
    <v-card outlined tile v-resize="onResize">
      <v-card-title class="headline grey lighten-2">{{ $t("stock_in") }}</v-card-title>
      <v-card-text>
        <v-row dense>
          <v-col cols="10">
            <BaseSelect item-value="CODE" item-text="NAME" :label="$t('type_report')" :lstData="lstRPT01" v-model="itemRPT01" disableSearch />
          </v-col>
          <v-col cols="2">
            <BaseButton btn_type="icon" icon_type="excel" :btn_text="$t('report')" @onclick="reportOTM01()" />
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

import CostCenterDialog from "@/components/dialog/CostCenterDialog";
import LogisticCodeDialog from "@/components/dialog/LogisticCodeDialog";
import WarehouseLocationDialog from "@/components/dialog/WarehouseLocationDialog";
import FreeItemDialog from "@/components/dialog/FreeItemDialog";
import freeitemservicedialog from "@/components/dialog/FreeItemServiceDialog";

import PartnerDialog from "@/components/dialog/PartnerDialog";
import DynamicDialog from "@/components/dialog/DynamicDialog";
import BudgetDialog from "@/components/dialog/BudgetDialog";
import AccountDialog from "@/components/dialog/AccountDialog";

import PoDialog from '@/components/part/50/30/5030020_PO1';
import stockrequest from "@/pages/50/30/5030011";
import poservice from "@/pages/50/30/5030022_POP02";

import lgmapbarcodedialog01 from "@/components/dialog/LGMapBarcodeDialog01";

export default {
  layout: "default",
  middleware: "user",

  components: {
    "partner-dialog": PartnerDialog,
    "billto-dialog": PartnerDialog,
    "delito-dialog": PartnerDialog,
    "shipto-dialog": PartnerDialog,
    "budget-dialog": BudgetDialog,
    'account-dialog': AccountDialog,
    freeitemservicedialog,
    DynamicDialog,
    ConfirmDialog,
    AlertDialog,
    FreeItemDialog,
    CostCenterDialog,
    LogisticCodeDialog,
    WarehouseLocationDialog,
    PoDialog,
    stockrequest,
    poservice,
    lgmapbarcodedialog01
  },
  data: () => ({
    itemRPT01: "",
    lstRPT01: [],
    showTypeRPT: false,
    typeSite: "",
    selectedBudget: {},
    headerGrid: [],
    dataList: {
      lstCompany: [],
      lstWareHouse: [],
      lstWareHouseSearch: [],
      lstSlipType: [],
      lstCurrency: []
    },

    modelSearch: {
      P_FROM_DT: "",
      P_TO_DT: "",
      P_TCO_COMPANY_PK: "",
      P_WH_PK: "",
      P_PARTNER: "",
      P_SEARCH_NO: "",
      P_EMP_YN: "N"
    },

    modelMaster: {
      _rowstatus: "",
      PK: "",
      SLIP_NO: "",
      SLIP_DT: "",
      INPUT_DT: "",
      INPUT_HOUR: "00:00",
      CHARGER_PK: "",
      CHARGER_NM: "",
      WH_PK: "",
      COST_CENTER_PK: "",
      PL_NM: "",
      SUPPLIER_PK: "",
      SUPPLIER_NM: "",
      DESCRIPTION: "TEST",
      STATUS: "NEW",
      REF_NO: "",
      ITEM_AMOUNT: 0,
      VAT_AMOUNT: 0,
      TOTAL_AMOUNT: 0,
      CCY: "",
      EX_RATE: 0,
      SLIP_TYPE: "",
      TCO_COMPANY_PK: "",
      STATUS_CODE: "",
      GRP_ITEM_YN: "N"
    },

    formatNumber: {
      CCY: "",
      F_REQ_QTY: 0,
      F_IN_QTY: 0,
      F_UNIT_PRICE: 0,
      F_ITEM_AMT: 0,
      F_TAX_RATE: 0,
      F_TAX_AMT: 0,
      F_TOTAL_AMT: 0,
      F_REF_QTY: 0,

      M_REQ_QTY: "",
      M_IN_QTY: "",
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
      IN_QTY: 0,
      AUTO_CAL: 'Y',
      GRP_ITEM_YN: "N"
      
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
    isShowHideCols: false,
    isPopYN: false,
    multiSelectMode: true,
    reqDialogIsShow: false,

    dynamicHeader: [],
    codeLabel: "",
    nameLabel: "",
    dialogTitle: "",
    procedure: "",
    moreParas: null,
    autoSearch: false,
    action_dlg: "",

    cellDblClickgrdDetail: {},

    headerListMaster01: [],
    headerListDetail01: [],
    headerListDetail02: [],
    headerListDetail03: [],
  }),
  created() {
    /*TODO: */
    this.onBodyInit();
    this.initHeaderList();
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

    "modelMaster.CCY"(val) {
      this.DSO_SEL_5030022_FORMAT_02("select");
      this.reloadExRate();
    },
    selectedBudget(value) {

      let tmp = JSON.parse(value);
      this.modelMaster.TAC_ABBUDGET_PK = tmp.PK;
      console.log("watch");
    },

    "modelMaster.INPUT_DT"(val) {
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
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGridLeft() {
      switch (this.$vuetify.breakpoint.name) {
        case "md":
          return this.windowHeight * 0.5;
          break;
        case "lg":
          return this.windowHeight * 0.56;
          break;
        case "xl":
          return this.windowHeight * 0.62;
          break;
        default:
          return this.windowHeight * 0.5;
      }
    },
    heightGrid_grpdetail() {
      let addHeight = this._hasValue(this.DAYS) == true ? -40 : 0;
      switch (this.$vuetify.breakpoint.name) {
        case "md":
          return this.windowHeight * 0.4 + addHeight;
          break;
        case "lg":
          return this.windowHeight * 0.52 + addHeight;
          break;
        case "xl":
          return this.windowHeight * 0.578 + addHeight;
          break;
        default:
          return this.windowHeight * 0.4 + addHeight;
      }
    },
    heightGrid_detail() {

      let addHeight = this._hasValue(this.DAYS) == true ? -40 : 0;
      switch (this.$vuetify.breakpoint.name) {
        case "md":
          return this.windowHeight * 0.35 + addHeight;
          break;
        case "lg":
          return this.windowHeight * 0.44 + addHeight;
          break;
        case "xl":
          return this.windowHeight * 0.532 + addHeight;
          break;
        default:
          return this.windowHeight * 0.35 + addHeight;
      }
    },
    cwCommonParam() {
      return {
        ...this.$store.getters["auth/cwCommonParam"]
      }
    }
  },
  methods: {
    async reloadExRate() {
      const dsoExRate = {
        type: "list",
        selpro: "LG_PRO_GET_EXT_RATE_NODEJS",
        para: [this.modelMaster.INPUT_DT, this.modelMaster.CCY, "SELL"],
      };
      const res = await this._dsoCall(dsoExRate, "select", false);
      this.modelMaster.EX_RATE = res[0].RTN;
    },
    // New funtions
    //==================================================================================
    async onBodyInit() {

      this.DSO_SEL_5030022_FORMAT_01("select");
      this.dataList.lstCompany = await this._getCompanyByUser2(this.user.PK);
      this.dataList.lstSlipType = await this._getCommonCodePar('LGIN0204', 'I10');

      let lstCommoncode = await this._getCommonCode2(['LGCM0100', 'LGIN0310'], this.user.TCO_COMPANY_PK);
      this.dataList.lstCurrency = lstCommoncode[0];

      let result = lstCommoncode[1];
      this.FROM_HOUR = result[0].VAL1;
      this.TO_HOUR = result[0].VAL2;
      this.DAYS = result[0].NUM1;

      this.onAddNew_Master();
      const dso1 = {
        type: "list",
        selpro: "LG_SEL_5030022_RPT",
        para: ['LGCM0050', 'bini00030']
      };
      const res1 = await this._dsoCall(dso1, "select", false);
      if(res1){
        this.lstRPT01 = res1
      }
    },

     initHeaderList() {
            this.headerListMaster01 = [
                { dataField: "STATUS", caption: this.$t("status"), allowEditing: false, }, 
                { dataField: "SLIP_NO", caption: this.$t("slip_no"), allowEditing: false, }, 
                { dataField: "IN_DATE", caption: this.$t("slip_date"), allowEditing: false, dataType: "date", format: this.curLang.DATE_FORMAT }, 
                { dataField: "PARTNER_NAME", caption: this.$t("supplier"), allowEditing: false, }, 
                { dataField: "COMPANY_NAME", caption: this.$t("company"), allowEditing: false, }
            ];
            this.headerListDetail01=[  
                  { dataField: "SEQ", caption: this.$t("seq"), allowEditing: false }, 
                  { dataField: "REF_NO", caption: this.$t("ref_no"), allowEditing: true }, 
                  { dataField: "REQ_ITEM_CODE", caption: this.$t("req_item_code"), allowEditing: false, visible: this.isShowHideCols }, 
                  { dataField: "REQ_ITEM_NAME", caption: this.$t("req_item_name"), allowEditing: false, visible: this.isShowHideCols }, 
                  { dataField: "IN_ITEM_CODE", caption: this.$t("in_item_code"), allowEditing: false }, 
                  { dataField: "IN_ITEM_NAME", caption: this.$t("in_item_name"), allowEditing: false }, 
                  { dataField: "ITEM_BC", caption: this.$t("item_bc"), allowEditing: false, formatFloat: 0 }, 
                  { dataField: "REQ_QTY", caption: this.$t("req_qty"), allowEditing: true, formatFloat: this.formatNumber.F_REQ_QTY, visible: this.isShowHideCols }, 
                  { dataField: "REQ_UOM", caption: this.$t("uom"), allowEditing: true, visible:  this.isShowHideCols }, 
                  { dataField: "IN_QTY", caption: this.$t("in_qty"), allowEditing: true, formatFloat: this.formatNumber.F_IN_QTY }, 
                  { dataField: "IN_UOM", caption: this.$t("uom"), allowEditing: false }, 
                  { dataField: "REF_QTY", caption: this.$t("ref_qty"), allowEditing: true, formatFloat: 0, visible: this.cwCommonParam.SHOW_REF_QTY == "Y" }, 
                  { dataField: "REF_UOM", caption: this.$t("ref_uom"), allowEditing: false, visible: this.cwCommonParam.SHOW_REF_QTY == "Y" }, 
                  { dataField: "REF_QTY_2", caption: this.$t("ref_qty_2"), allowEditing: true, formatFloat: 0, visible: this.cwCommonParam.SHOW_REF_QTY_2 == "Y" }, 
                  { dataField: "REF_UOM_2", caption: this.$t("ref_uom_2"), allowEditing: false, visible: this.cwCommonParam.SHOW_REF_QTY_2 == "Y" }, 
                  { dataField: "UNIT_PRICE", caption: this.$t("unit_price"), allowEditing: true, formatFloat: this.formatNumber.F_UNIT_PRICE }, 
                  { dataField: "ITEM_AMOUNT", caption: this.$t("item_amt"), allowEditing: true, formatFloat: this.formatNumber.F_ITEM_AMT }, 
                  { dataField: "VAT_RATE", caption: this.$t("vat_rate"), allowEditing: true, formatFloat: 0 }, 
                  { dataField: "VAT_AMOUNT", caption: this.$t("vat_amt"), allowEditing: false, formatFloat: this.formatNumber.F_TAX_AMT }, 
                  { dataField: "TOTAL_AMOUNT", caption: this.$t("total_amt"), allowEditing: false, formatFloat: this.formatNumber.TOTAL_AMT }, 
                  { dataField: "LOT_NO", caption: this.$t("lot_no"), allowEditing: true }, 
                  { dataField: "PO_NO", caption: this.$t("po_no"), allowEditing: false }, 
                  { dataField: "LOC_NAME", caption: this.$t("loc_name"), allowEditing: false },  { dataField: "ACCOUNT_NAME", caption: this.$t("account_name"), allowEditing: false }, 
                  { dataField: "PL_NM", caption: this.$t("cost_center"), allowEditing: false }, 
                  { dataField: "BUDGET_NM", caption: this.$t("budget"), allowEditing: false }, 
                  { dataField: "DESCRIPTION", caption: this.$t("remark"), allowEditing: true }, 
                  { dataField: "EXPIRE_DATE_1", caption: this.$t("expire_date_1"), allowEditing: true, dataType: "date", visible: this.cwCommonParam.SHOW_EXPIRE_DATE == "Y" }, 
                  { dataField: "FREE_QTY_01", caption: this.cwCommonParam.COL1_CAP, allowEditing: true, dataType: this.cwCommonParam.COL1_TYPE, formatFloat: this.cwCommonParam.COL1_NUMBER, visible: this.cwCommonParam.COL1_SHOW == "Y" }, 
                  { dataField: "FREE_QTY_02", caption: this.cwCommonParam.COL2_CAP, allowEditing: true, dataType: this.cwCommonParam.COL2_TYPE, formatFloat: this.cwCommonParam.COL2_NUMBER, visible: this.cwCommonParam.COL2_SHOW == "Y" }, 
                  { dataField: "FREE_QTY_03", caption: this.cwCommonParam.COL3_CAP, allowEditing: true, dataType: this.cwCommonParam.COL3_TYPE, formatFloat: this.cwCommonParam.COL3_NUMBER, visible: this.cwCommonParam.COL3_SHOW == "Y" }, 
                  { dataField: "FREE_CODE_01", caption: this.cwCommonParam.COL4_CAP, allowEditing: true, dataType: this.cwCommonParam.COL4_TYPE, visible: this.cwCommonParam.COL4_SHOW == "Y" }, 
                  { dataField: "FREE_CODE_02", caption: this.cwCommonParam.COL5_CAP, allowEditing: true, dataType: this.cwCommonParam.COL5_TYPE, visible: this.cwCommonParam.COL5_SHOW == "Y" }, 
                  { dataField: "FREE_CODE_03", caption: this.cwCommonParam.COL6_CAP, allowEditing: true, dataType: this.cwCommonParam.COL6_TYPE, visible: this.cwCommonParam.COL6_SHOW == "Y" }, 
                  { dataField: "FREE_DATE_01", caption: this.cwCommonParam.COL7_CAP, allowEditing: true, dataType: this.cwCommonParam.COL7_TYPE, visible: this.cwCommonParam.COL7_SHOW == "Y" }, 
                  { dataField: "FREE_DATE_02", caption: this.cwCommonParam.COL8_CAP, allowEditing: true, dataType: this.cwCommonParam.COL8_TYPE, visible: this.cwCommonParam.COL8_SHOW == "Y" }, 
                  { dataField: "FREE_DATE_03", caption: this.cwCommonParam.COL9_CAP, allowEditing: true, dataType: this.cwCommonParam.COL9_TYPE, visible: this.cwCommonParam.COL9_SHOW == "Y" },
                  ]  ;
                  
             this.headerListDetail02 = [
                 {dataField: "PK",caption: this.$t("pk"), allowEditing: false, visible: false }, 
                  {dataField: "TLG_ST_INCOME_M_PK",caption: "TLG_ST_INCOME_M_PK", allowEditing: false, visible: false }, 
                  {dataField: "TLG_IT_ITEM_PK",caption: "TLG_IT_ITEM_PK", allowEditing: false, visible: false },                            
                  {dataField: "SEQ_NUM",caption: this.$t("seq"), allowEditing: false}, 
                  {dataField: "REF_NO",caption: this.$t("ref_no"), allowEditing: false},                            
                  {dataField: "ITEM_CODE",caption: this.$t("item_code"), allowEditing: false },  
                  {dataField: "ITEM_NAME",caption: this.$t("item_name"), allowEditing: false },  
                  {dataField: "CUST_ITEM_NM",caption: this.$t("cust_item"), allowEditing: false, visible: false },

                  {dataField: "QTY",caption: this.$t("qty"), allowEditing: true, formatFloat: 0 },    
                  {dataField: "UOM",caption: this.$t("uom"), allowEditing: false},  
                  {dataField: "UNIT_PRICE",caption: this.$t("u_price"), allowEditing: true, formatFloat: this.formatNumber.F_UNIT_PRICE },                                                                                                   
                  {dataField: "ITEM_AMOUNT",caption: this.$t("item_amt"), allowEditing: false, formatFloat: this.formatNumber.F_PO_AMT },
                  {dataField: "TLG_PO_PO_D3_PK",caption: "TLG_PO_PO_D3_PK", allowEditing: false, visible: false },                                                     
            ];      

            this.headerListDetail03 = [
                 { dataField: "SEQ", caption: this.$t("seq"), allowEditing: false }, 
                  { dataField: "REF_NO", caption: this.$t("ref_no"), allowEditing: true }, 
                  { dataField: "REQ_ITEM_CODE", caption: this.$t("req_item_code"), allowEditing: false, visible: this.isShowHideCols }, 
                  { dataField: "REQ_ITEM_NAME", caption: this.$t("req_item_name"), allowEditing: false, visible: this.isShowHideCols }, 
                  { dataField: "IN_ITEM_CODE", caption: this.$t("in_item_code"), allowEditing: false }, 
                  { dataField: "IN_ITEM_NAME", caption: this.$t("in_item_name"), allowEditing: false }, 
                  { dataField: "ITEM_BC", caption: this.$t("item_bc"), allowEditing: false, formatFloat: 0 }, 
                  { dataField: "REQ_QTY", caption: this.$t("req_qty"), allowEditing: true, formatFloat: this.formatNumber.F_REQ_QTY, visible: this.isShowHideCols }, 
                  { dataField: "REQ_UOM", caption: this.$t("uom"), allowEditing: true, visible: this.isShowHideCols }, 
                  { dataField: "IN_QTY", caption: this.$t("in_qty"), allowEditing: true, formatFloat: this.formatNumber.F_IN_QTY }, 
                  { dataField: "IN_UOM", caption: this.$t("uom"), allowEditing: false }, 
                  { dataField: "REF_QTY", caption: this.$t("ref_qty"), allowEditing: true, formatFloat: 0, visible: this.cwCommonParam.SHOW_REF_QTY == "Y" }, 
                  { dataField: "REF_UOM", caption: this.$t("ref_uom"), allowEditing: false, visible: this.cwCommonParam.SHOW_REF_QTY == "Y" }, 
                  { dataField: "REF_QTY_2", caption: this.$t("ref_qty_2"), allowEditing: true, formatFloat: 0, visible: this.cwCommonParam.SHOW_REF_QTY_2 == "Y" }, 
                  { dataField: "REF_UOM_2", caption: this.$t("ref_uom_2"), allowEditing: false, visible: this.cwCommonParam.SHOW_REF_QTY_2 == "Y" }, 
                  { dataField: "UNIT_PRICE", caption: this.$t("unit_price"), allowEditing: true, formatFloat: this.formatNumber.F_UNIT_PRICE }, 
                  { dataField: "ITEM_AMOUNT", caption: this.$t("item_amt"), allowEditing: true, formatFloat: this.formatNumber.F_ITEM_AMT }, 
                  { dataField: "VAT_RATE", caption: this.$t("vat_rate"), allowEditing: true, formatFloat: 0 }, 
                  { dataField: "VAT_AMOUNT", caption: this.$t("vat_amt"), allowEditing: false, formatFloat: this.formatNumber.F_TAX_AMT }, 
                  { dataField: "TOTAL_AMOUNT", caption: this.$t("total_amt"), allowEditing: false, formatFloat: this.formatNumber.TOTAL_AMT }, 
                  { dataField: "LOT_NO", caption: this.$t("lot_no"), allowEditing: true }, 
                  { dataField: "PO_NO", caption: this.$t("po_no"), allowEditing: false }, 
                  { dataField: "LOC_NAME", caption: this.$t("loc_name"), allowEditing: false },  { dataField: "ACCOUNT_NAME", caption: this.$t("account_name"), allowEditing: false }, 
                  { dataField: "PL_NM", caption: this.$t("cost_center"), allowEditing: false }, 
                  { dataField: "BUDGET_NM", caption: this.$t("budget"), allowEditing: false }, 
                  { dataField: "DESCRIPTION", caption: this.$t("remark"), allowEditing: true }, 
                  { dataField: "EXPIRE_DATE_1", caption: this.$t("expire_date_1"), allowEditing: true, dataType: "date", visible: this.cwCommonParam.SHOW_EXPIRE_DATE == "Y" }, 
                  { dataField: "FREE_QTY_01", caption: this.cwCommonParam.COL1_CAP, allowEditing: true, dataType: this.cwCommonParam.COL1_TYPE, formatFloat: this.cwCommonParam.COL1_NUMBER, visible: this.cwCommonParam.COL1_SHOW == "Y" }, 
                  { dataField: "FREE_QTY_02", caption: this.cwCommonParam.COL2_CAP, allowEditing: true, dataType: this.cwCommonParam.COL2_TYPE, formatFloat: this.cwCommonParam.COL2_NUMBER, visible: this.cwCommonParam.COL2_SHOW == "Y" }, 
                  { dataField: "FREE_QTY_03", caption: this.cwCommonParam.COL3_CAP, allowEditing: true, dataType: this.cwCommonParam.COL3_TYPE, formatFloat: this.cwCommonParam.COL3_NUMBER, visible: this.cwCommonParam.COL3_SHOW == "Y" }, 
                  { dataField: "FREE_CODE_01", caption: this.cwCommonParam.COL4_CAP, allowEditing: true, dataType: this.cwCommonParam.COL4_TYPE, visible: this.cwCommonParam.COL4_SHOW == "Y" }, 
                  { dataField: "FREE_CODE_02", caption: this.cwCommonParam.COL5_CAP, allowEditing: true, dataType: this.cwCommonParam.COL5_TYPE, visible: this.cwCommonParam.COL5_SHOW == "Y" }, 
                  { dataField: "FREE_CODE_03", caption: this.cwCommonParam.COL6_CAP, allowEditing: true, dataType: this.cwCommonParam.COL6_TYPE, visible: this.cwCommonParam.COL6_SHOW == "Y" }, 
                  { dataField: "FREE_DATE_01", caption: this.cwCommonParam.COL7_CAP, allowEditing: true, dataType: this.cwCommonParam.COL7_TYPE, visible: this.cwCommonParam.COL7_SHOW == "Y" }, 
                  { dataField: "FREE_DATE_02", caption: this.cwCommonParam.COL8_CAP, allowEditing: true, dataType: this.cwCommonParam.COL8_TYPE, visible: this.cwCommonParam.COL8_SHOW == "Y" }, 
                  { dataField: "FREE_DATE_03", caption: this.cwCommonParam.COL9_CAP, allowEditing: true, dataType: this.cwCommonParam.COL9_TYPE, visible: this.cwCommonParam.COL9_SHOW == "Y" },                                                                                        
            ];           
    },
      initHeaderList2() {
            this.headerListDetail01=[  
                  { dataField: "SEQ", caption: this.$t("seq"), allowEditing: false }, 
                  { dataField: "REF_NO", caption: this.$t("ref_no"), allowEditing: true }, 
                  { dataField: "REQ_ITEM_CODE", caption: this.$t("req_item_code"), allowEditing: false, visible: this.isShowHideCols }, 
                  { dataField: "REQ_ITEM_NAME", caption: this.$t("req_item_name"), allowEditing: false, visible: this.isShowHideCols }, 
                  { dataField: "IN_ITEM_CODE", caption: this.$t("in_item_code"), allowEditing: false }, 
                  { dataField: "IN_ITEM_NAME", caption: this.$t("in_item_name"), allowEditing: false }, 
                  { dataField: "ITEM_BC", caption: this.$t("item_bc"), allowEditing: false, formatFloat: 0 }, 
                  { dataField: "REQ_QTY", caption: this.$t("req_qty"), allowEditing: true, formatFloat: this.formatNumber.F_REQ_QTY, visible: this.isShowHideCols }, 
                  { dataField: "REQ_UOM", caption: this.$t("uom"), allowEditing: true, visible: this.isShowHideCols }, 
                  { dataField: "IN_QTY", caption: this.$t("in_qty"), allowEditing: true, formatFloat: this.formatNumber.F_IN_QTY }, 
                  { dataField: "IN_UOM", caption: this.$t("uom"), allowEditing: false }, 
                  { dataField: "REF_QTY", caption: this.$t("ref_qty"), allowEditing: true, formatFloat: 0, visible: this.cwCommonParam.SHOW_REF_QTY == "Y" }, 
                  { dataField: "REF_UOM", caption: this.$t("ref_uom"), allowEditing: false, visible: this.cwCommonParam.SHOW_REF_QTY == "Y" }, 
                  { dataField: "REF_QTY_2", caption: this.$t("ref_qty_2"), allowEditing: true, formatFloat: 0, visible: this.cwCommonParam.SHOW_REF_QTY_2 == "Y" }, 
                  { dataField: "REF_UOM_2", caption: this.$t("ref_uom_2"), allowEditing: false, visible: this.cwCommonParam.SHOW_REF_QTY_2 == "Y" }, 
                  { dataField: "UNIT_PRICE", caption: this.$t("unit_price"), allowEditing: true, formatFloat: this.formatNumber.F_UNIT_PRICE }, 
                  { dataField: "ITEM_AMOUNT", caption: this.$t("item_amt"), allowEditing: true, formatFloat: this.formatNumber.F_ITEM_AMT }, 
                  { dataField: "VAT_RATE", caption: this.$t("vat_rate"), allowEditing: true, formatFloat: 0 }, 
                  { dataField: "VAT_AMOUNT", caption: this.$t("vat_amt"), allowEditing: false, formatFloat: this.formatNumber.F_TAX_AMT }, 
                  { dataField: "TOTAL_AMOUNT", caption: this.$t("total_amt"), allowEditing: false, formatFloat: this.formatNumber.TOTAL_AMT }, 
                  { dataField: "LOT_NO", caption: this.$t("lot_no"), allowEditing: true }, 
                  { dataField: "PO_NO", caption: this.$t("po_no"), allowEditing: false }, 
                  { dataField: "LOC_NAME", caption: this.$t("loc_name"), allowEditing: false },  { dataField: "ACCOUNT_NAME", caption: this.$t("account_name"), allowEditing: false }, 
                  { dataField: "PL_NM", caption: this.$t("cost_center"), allowEditing: false }, 
                  { dataField: "BUDGET_NM", caption: this.$t("budget"), allowEditing: false }, 
                  { dataField: "DESCRIPTION", caption: this.$t("remark"), allowEditing: true }, 
                  { dataField: "EXPIRE_DATE_1", caption: this.$t("expire_date_1"), allowEditing: true, dataType: "date", visible: this.cwCommonParam.SHOW_EXPIRE_DATE == "Y" }, 
                  { dataField: "FREE_QTY_01", caption: this.cwCommonParam.COL1_CAP, allowEditing: true, dataType: this.cwCommonParam.COL1_TYPE, formatFloat: this.cwCommonParam.COL1_NUMBER, visible: this.cwCommonParam.COL1_SHOW == "Y" }, 
                  { dataField: "FREE_QTY_02", caption: this.cwCommonParam.COL2_CAP, allowEditing: true, dataType: this.cwCommonParam.COL2_TYPE, formatFloat: this.cwCommonParam.COL2_NUMBER, visible: this.cwCommonParam.COL2_SHOW == "Y" }, 
                  { dataField: "FREE_QTY_03", caption: this.cwCommonParam.COL3_CAP, allowEditing: true, dataType: this.cwCommonParam.COL3_TYPE, formatFloat: this.cwCommonParam.COL3_NUMBER, visible: this.cwCommonParam.COL3_SHOW == "Y" }, 
                  { dataField: "FREE_CODE_01", caption: this.cwCommonParam.COL4_CAP, allowEditing: true, dataType: this.cwCommonParam.COL4_TYPE, visible: this.cwCommonParam.COL4_SHOW == "Y" }, 
                  { dataField: "FREE_CODE_02", caption: this.cwCommonParam.COL5_CAP, allowEditing: true, dataType: this.cwCommonParam.COL5_TYPE, visible: this.cwCommonParam.COL5_SHOW == "Y" }, 
                  { dataField: "FREE_CODE_03", caption: this.cwCommonParam.COL6_CAP, allowEditing: true, dataType: this.cwCommonParam.COL6_TYPE, visible: this.cwCommonParam.COL6_SHOW == "Y" }, 
                  { dataField: "FREE_DATE_01", caption: this.cwCommonParam.COL7_CAP, allowEditing: true, dataType: this.cwCommonParam.COL7_TYPE, visible: this.cwCommonParam.COL7_SHOW == "Y" }, 
                  { dataField: "FREE_DATE_02", caption: this.cwCommonParam.COL8_CAP, allowEditing: true, dataType: this.cwCommonParam.COL8_TYPE, visible: this.cwCommonParam.COL8_SHOW == "Y" }, 
                  { dataField: "FREE_DATE_03", caption: this.cwCommonParam.COL9_CAP, allowEditing: true, dataType: this.cwCommonParam.COL9_TYPE, visible: this.cwCommonParam.COL9_SHOW == "Y" },
                  
                  ]   ;
                  
            this.headerListDetail03 = [
                 { dataField: "SEQ", caption: this.$t("seq"), allowEditing: false }, 
                  { dataField: "REF_NO", caption: this.$t("ref_no"), allowEditing: true }, 
                  { dataField: "REQ_ITEM_CODE", caption: this.$t("req_item_code"), allowEditing: false, visible: this.isShowHideCols }, 
                  { dataField: "REQ_ITEM_NAME", caption: this.$t("req_item_name"), allowEditing: false, visible: this.isShowHideCols }, 
                  { dataField: "IN_ITEM_CODE", caption: this.$t("in_item_code"), allowEditing: false }, 
                  { dataField: "IN_ITEM_NAME", caption: this.$t("in_item_name"), allowEditing: false }, 
                  { dataField: "ITEM_BC", caption: this.$t("item_bc"), allowEditing: false, formatFloat: 0 }, 
                  { dataField: "REQ_QTY", caption: this.$t("req_qty"), allowEditing: true, formatFloat: this.formatNumber.F_REQ_QTY, visible: this.isShowHideCols }, 
                  { dataField: "REQ_UOM", caption: this.$t("uom"), allowEditing: true, visible: this.isShowHideCols }, 
                  { dataField: "IN_QTY", caption: this.$t("in_qty"), allowEditing: true, formatFloat: this.formatNumber.F_IN_QTY }, 
                  { dataField: "IN_UOM", caption: this.$t("uom"), allowEditing: false }, 
                  { dataField: "REF_QTY", caption: this.$t("ref_qty"), allowEditing: true, formatFloat: 0, visible: this.cwCommonParam.SHOW_REF_QTY == "Y" }, 
                  { dataField: "REF_UOM", caption: this.$t("ref_uom"), allowEditing: false, visible: this.cwCommonParam.SHOW_REF_QTY == "Y" }, 
                  { dataField: "REF_QTY_2", caption: this.$t("ref_qty_2"), allowEditing: true, formatFloat: 0, visible: this.cwCommonParam.SHOW_REF_QTY_2 == "Y" }, 
                  { dataField: "REF_UOM_2", caption: this.$t("ref_uom_2"), allowEditing: false, visible: this.cwCommonParam.SHOW_REF_QTY_2 == "Y" }, 
                  { dataField: "UNIT_PRICE", caption: this.$t("unit_price"), allowEditing: true, formatFloat: this.formatNumber.F_UNIT_PRICE }, 
                  { dataField: "ITEM_AMOUNT", caption: this.$t("item_amt"), allowEditing: true, formatFloat: this.formatNumber.F_ITEM_AMT }, 
                  { dataField: "VAT_RATE", caption: this.$t("vat_rate"), allowEditing: true, formatFloat: 0 }, 
                  { dataField: "VAT_AMOUNT", caption: this.$t("vat_amt"), allowEditing: false, formatFloat: this.formatNumber.F_TAX_AMT }, 
                  { dataField: "TOTAL_AMOUNT", caption: this.$t("total_amt"), allowEditing: false, formatFloat: this.formatNumber.TOTAL_AMT }, 
                  { dataField: "LOT_NO", caption: this.$t("lot_no"), allowEditing: true }, 
                  { dataField: "PO_NO", caption: this.$t("po_no"), allowEditing: false }, 
                  { dataField: "LOC_NAME", caption: this.$t("loc_name"), allowEditing: false },  { dataField: "ACCOUNT_NAME", caption: this.$t("account_name"), allowEditing: false }, 
                  { dataField: "PL_NM", caption: this.$t("cost_center"), allowEditing: false }, 
                  { dataField: "BUDGET_NM", caption: this.$t("budget"), allowEditing: false }, 
                  { dataField: "DESCRIPTION", caption: this.$t("remark"), allowEditing: true }, 
                  { dataField: "EXPIRE_DATE_1", caption: this.$t("expire_date_1"), allowEditing: true, dataType: "date", visible: this.cwCommonParam.SHOW_EXPIRE_DATE == "Y" }, 
                  { dataField: "FREE_QTY_01", caption: this.cwCommonParam.COL1_CAP, allowEditing: true, dataType: this.cwCommonParam.COL1_TYPE, formatFloat: this.cwCommonParam.COL1_NUMBER, visible: this.cwCommonParam.COL1_SHOW == "Y" }, 
                  { dataField: "FREE_QTY_02", caption: this.cwCommonParam.COL2_CAP, allowEditing: true, dataType: this.cwCommonParam.COL2_TYPE, formatFloat: this.cwCommonParam.COL2_NUMBER, visible: this.cwCommonParam.COL2_SHOW == "Y" }, 
                  { dataField: "FREE_QTY_03", caption: this.cwCommonParam.COL3_CAP, allowEditing: true, dataType: this.cwCommonParam.COL3_TYPE, formatFloat: this.cwCommonParam.COL3_NUMBER, visible: this.cwCommonParam.COL3_SHOW == "Y" }, 
                  { dataField: "FREE_CODE_01", caption: this.cwCommonParam.COL4_CAP, allowEditing: true, dataType: this.cwCommonParam.COL4_TYPE, visible: this.cwCommonParam.COL4_SHOW == "Y" }, 
                  { dataField: "FREE_CODE_02", caption: this.cwCommonParam.COL5_CAP, allowEditing: true, dataType: this.cwCommonParam.COL5_TYPE, visible: this.cwCommonParam.COL5_SHOW == "Y" }, 
                  { dataField: "FREE_CODE_03", caption: this.cwCommonParam.COL6_CAP, allowEditing: true, dataType: this.cwCommonParam.COL6_TYPE, visible: this.cwCommonParam.COL6_SHOW == "Y" }, 
                  { dataField: "FREE_DATE_01", caption: this.cwCommonParam.COL7_CAP, allowEditing: true, dataType: this.cwCommonParam.COL7_TYPE, visible: this.cwCommonParam.COL7_SHOW == "Y" }, 
                  { dataField: "FREE_DATE_02", caption: this.cwCommonParam.COL8_CAP, allowEditing: true, dataType: this.cwCommonParam.COL8_TYPE, visible: this.cwCommonParam.COL8_SHOW == "Y" }, 
                  { dataField: "FREE_DATE_03", caption: this.cwCommonParam.COL9_CAP, allowEditing: true, dataType: this.cwCommonParam.COL9_TYPE, visible: this.cwCommonParam.COL9_SHOW == "Y" },                                                                                        
            ];                 
    },

    async getWH() {
      this.dataList.lstWareHouseSearch = await this._getWarehouseLG("", this.user.PK, "FROM_WH", "", this.modelSearch.P_TCO_COMPANY_PK);
      this.dataList.lstWareHouse = [...this.dataList.lstWareHouseSearch];
      this.dataList.lstWareHouseSearch.unshift({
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
      let date_day = new Date(this.modelMaster.INPUT_DT.substr(0, 4), this.modelMaster.INPUT_DT.substr(4, 2) - 1, this.modelMaster.INPUT_DT.substr(6, 2));
      let date_hours = this.modelMaster.INPUT_HOUR.replace(':', '');

      if (date_hours >= cha_value1 && date_hours <= cha_value2) {
        date_day.setDate(date_day.getDate() + numvalue1);
        this.modelMaster.SLIP_DT = moment(date_day).format("YYYYMMDD");
      } else {
        this.modelMaster.SLIP_DT = this.modelMaster.INPUT_DT;
      }
    },

    onShowHideCols() {
      this.isShowHideCols = !this.isShowHideCols;
      this.initHeaderList2();
      // this.$refs.grdDetail.reRender();
    },
    onSearchLeft() {
      this.$refs.grdSearch.loadData();
    },
    //==================================================================================
    onShowLeft() {
      this.isShowLeft = !this.isShowLeft;
    },

    OncellClickGridLeft(e) {
      this.modelMaster.PK = e.data.PK;
      this.onUpdMaster("select");
      // //this.$refs.grdDetail.loadData();
    },

    onSelectionChangedLeft(e) {
      this.selectedRowsData = e.selectedRowsData;
      this.currentSelectedRowKeys = e.currentSelectedRowKeys;
    },

    // ---------------Tab Service------------------------------
    callBackFreeItemService(objData) {
      if (objData) {
        objData.forEach(item => {
          let seq = ((this.$refs.refGrdService.getDataSource().length + 1) + "").padStart(2, '0');
          let insertRow = {};
          insertRow.PK = this._uniqueID();
          insertRow.TLG_ST_INCOME_M_PK = this.modelMaster.PK;
          insertRow.TLG_IT_ITEM_PK = item.TLG_IT_ITEM_PK;
          insertRow.SEQ_NUM = seq;
          insertRow.REF_NO = "";
          insertRow.ITEM_CODE = item.ITEM_CODE;
          insertRow.ITEM_NAME = item.ITEM_NAME;
          insertRow.CUST_ITEM_NM = "";
          insertRow.QTY = 0;
          insertRow.UOM = item.UOM;
          insertRow.UNIT_PRICE = item.SALE_PRICE;
          insertRow.ITEM_AMOUNT = 0;

          this.$refs.refGrdService.addRowStruct(insertRow);
        });
      }
    },

    // ---------------Tab Service------------------------------
    callBackPOService(objData) {
      if (objData) {
        objData.forEach(item => {
          let seq = ((this.$refs.refGrdService.getDataSource().length + 1) + "").padStart(2, '0');
          let insertRow = {};
          insertRow.PK = this._uniqueID();
          insertRow.TLG_ST_INCOME_M_PK = this.modelMaster.PK;
          insertRow.TLG_IT_ITEM_PK = item.TLG_IT_ITEM_PK;
          insertRow.SEQ_NUM = seq;
          insertRow.REF_NO = item.PO_NO + "-" + item.SEQ_NUM;
          insertRow.ITEM_CODE = item.ITEM_CODE;
          insertRow.ITEM_NAME = item.ITEM_NAME;
          insertRow.CUST_ITEM_NM = item.CUST_ITEM_NM;
          insertRow.QTY = item.BAL_QTY;
          insertRow.UOM = item.UOM;
          insertRow.UNIT_PRICE = item.UNIT_PRICE;
          insertRow.ITEM_AMOUNT = item.BAL_QTY * item.UNIT_PRICE;
          insertRow.TLG_PO_PO_D3_PK = item.PK;

          this.$refs.refGrdService.addRowStruct(insertRow);
        });
      }
    },

    onCheckUpdatedService(e, col) {
      var dItemAmount = 0;
      if (col == "QTY" || col == "UNIT_PRICE") {
        dItemAmount = Number(e.data.QTY) * Number(e.data.UNIT_PRICE);
        e.data.ITEM_AMOUNT = dItemAmount;
      }

    },
    //---------------------------------------------------------------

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
          this.DLG_POP('PL_UNIT');
          break;
        case "BUDGET_NM":
          this.objClick = "grdDetail_Cell_BUDGET_NM";
          this.$refs.refbudget.dialogIsShow = true;
          break;
        case 'LOC_NAME':
          this.$refs.refWHLoc.dialogIsShow = true;
          this.$refs.refWHLoc.gw_WarehousePK.value = this.modelMaster.WH_PK;
          this.objClick = 'GrdDetail_Cell_WHLOC_IN';
          break;
        case "ITEM_NAME":
          break;
        case 'ITEM_BC':
          if (!this._hasValue(_event.data.PK)) {
            this.$refs.alertDialog.showAlert("warning", "Error", "please_save_detail_first");
            return;
          }

          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_TABLE_MASTER_PK = this.modelMaster.PK;
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_TABLE_DETAIL_PK = _event.data.PK;
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_TABLE_MASTER_NM = "TLG_ST_INCOME_M";
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_TABLE_DETAIL_NM = "TLG_ST_INCOME_D";
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_ITEM_PK = _event.data.INCOME_ITEM_PK;
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_WH_PK = this.modelMaster.WH_PK;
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
        this.$refs.grdDetail.setCellValue("TAC_ABBUDGET_PK", item.PK, this.cellDblClickgrdDetail.data.PK);
        this.$refs.grdDetail.setCellValue("BUDGET_NM", item.NAME, this.cellDblClickgrdDetail.data.PK);
      }
    },

    mappingAccount(item) {
      if (item) {
        this.$refs.grdDetail.setCellValue("TAC_ABACCTCODE_PK", item.PK, this.cellDblClickgrdDetail.data.PK);
        this.$refs.grdDetail.setCellValue("ACCOUNT_NAME", item.AC_NM, this.cellDblClickgrdDetail.data.PK);
      }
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
            this.modelMaster.COST_CENTER_PK = item.PL_PK;
            this.modelMaster.PL_NM = item.PL_CD + ' - ' + item.PL_NM;
          }
          break;
      }
    },

    onAddNew_Master() {

      this.modelMaster.PK = "";
      this.modelMaster.SLIP_NO = "***New P/O***";
      this.modelMaster.SLIP_DT = this._CurrentDate("");
      this.modelMaster.INPUT_DT = this._CurrentDate("");
      this.modelMaster.INPUT_HOUR = this.GetDateTimeCurrent();
      this.modelMaster.CHARGER_PK = this.user.THR_ABEMP_PK;
      this.modelMaster.CHARGER_NM = this.user.USER_NAME;
      this.modelMaster.WH_PK = this.dataList.lstWareHouse.length > 0 ? this.dataList.lstWareHouse[0].PK : "";
      this.modelMaster.COST_CENTER_PK = "";
      this.modelMaster.PL_NM = "";
      this.modelMaster.SUPPLIER_PK = "";
      this.modelMaster.SUPPLIER_NM = "";
      this.modelMaster.DESCRIPTION = "";
      this.modelMaster.STATUS = "NEW";
      this.modelMaster.REF_NO = "";
      this.modelMaster.ITEM_AMOUNT = 0;
      this.modelMaster.VAT_AMOUNT = 0;
      this.modelMaster.TOTAL_AMOUNT = 0;
      this.modelMaster.CCY = this.formatNumber.CCY;
      this.modelMaster.EX_RATE = 0;
      this.modelMaster.SLIP_TYPE = this.dataList.lstSlipType.length > 0 ? this.dataList.lstSlipType[0].CODE : "";
      this.modelMaster.TCO_COMPANY_PK = this.modelSearch.TCO_COMPANY_PK;
      this.modelMaster.STATUS_CODE = "0";
      // })

      this.OnChangeInputDate();
      this.$refs.grdDetail.Clear();
      this.$refs.refGrdService.Clear();
    },

    async onUpdMaster(p_action) {
      let v_masterPK = this.modelMaster.PK;
      this.modelMaster._rowstatus = p_action.toString().toUpperCase();
      this.modelMaster.GRP_ITEM_YN = this.modelOthers.GRP_ITEM_YN
      const dso = {
        type: "control",
        selpro: "LG_SEL_5030022_4_NOCACHE",
        updpro: "LG_UPD_5030022_4",
        para: [this.modelMaster.PK],
        elname: ["_rowstatus", "PK", "SLIP_NO", "SLIP_DT", "INPUT_DT", "INPUT_HOUR", "CHARGER_PK", "CHARGER_NM", "WH_PK", "COST_CENTER_PK", "PL_NM", "SUPPLIER_PK", "SUPPLIER_NM", "DESCRIPTION", "STATUS", "REF_NO", "ITEM_AMOUNT", "VAT_AMOUNT", "TOTAL_AMOUNT", "CCY", "EX_RATE", "SLIP_TYPE", "TCO_COMPANY_PK", "GRP_ITEM_YN"],
        data: this.modelMaster,
      };
      if (this.typeSite == "OT MOTOR") {
        // update ref_no cho master
        let arr = this.$refs.grdDetail.getDataSource()
        let str = ""
        arr.forEach(ee1 => {
          str += ee1.REF_NO + ", "
        });
        str = str.slice(0, str.length - 2)
        this.modelMaster.REF_NO = str
      }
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
          this.modelOthers.GRP_ITEM_YN = this.modelMaster.GRP_ITEM_YN
          if (p_action == 'update' || p_action == 'insert') {
            for (let i = 0; i < this.$refs.grdDetail.getDataSource().length; i++) {
              this.$refs.grdDetail.getDataSource()[i].TLG_ST_INCOME_M_PK = this.modelMaster.PK;
            }
            this.$refs.refGrdService.setValueColumnIfNull("TLG_ST_INCOME_M_PK", this.modelMaster.PK);
            this.$refs.grdDetail.saveData();
            this.$refs.refGrdService.saveData();
            this.onProcessGrpDetail()
          } else if (p_action == "select") {
            let idx = this.dataList.lstWareHouse.findIndex(x => x.PK === this.modelMaster.TAC_ABBUDGET_PK);
            if (idx >= 0) {
              this.selectedBudget = this.dataList.lstWareHouse[idx].MODEL;
            }
            //this.$refs.grdDetail.loadData();
            this.onSearchGridDetail();
            this.$refs.refGrdService.loadData();
          }
        }
      }
    },

    async DSO_SEL_5030022_FORMAT_01(action = 'select') {
      const dso = {
        type: 'control',
        selpro: 'LG_SEL_5030022_FORMAT_01',
        para: [this.modelMaster.CCY],
      }
      let row = await this._dsoCall(dso, "select", false);
      if (row) {
        if (!this._hasValue(this.modelMaster.PK)) {
          this.modelMaster.CCY = row.CCY;
          this.modelOthers.AUTO_CAL = row.AUTO_CAL;
        }
        this.formatNumber.CCY = row.CCY;
        this.formatNumber.F_REQ_QTY = row.F_REQ_QTY;
        this.formatNumber.F_IN_QTY = row.F_IN_QTY;
        this.formatNumber.F_UNIT_PRICE = row.F_UNIT_PRICE;
        this.formatNumber.F_ITEM_AMT = row.F_ITEM_AMT;
        this.formatNumber.F_TAX_RATE = row.F_TAX_RATE;
        this.formatNumber.F_TAX_AMT = row.F_TAX_AMT;
        this.formatNumber.F_TOTAL_AMT = row.F_TOTAL_AMT;
        this.formatNumber.F_REF_QTY = row.F_REF_QTY;

        this.formatNumber.M_REQ_QTY = row.M_REQ_QTY;
        this.formatNumber.M_IN_QTY = row.M_IN_QTY;
        this.formatNumber.M_UNIT_PRICE = row.M_UNIT_PRICE;
        this.formatNumber.M_ITEM_AMT = row.M_ITEM_AMT;
        this.formatNumber.M_TAX_RATE = row.M_TAX_RATE;
        this.formatNumber.M_TAX_AMT = row.M_TAX_AMT;
        this.formatNumber.M_TOTAL_AMT = row.M_TOTAL_AMT;
        this.formatNumber.M_REF_QTY = row.M_REF_QTY;
      }
    },

    async DSO_SEL_5030022_FORMAT_02(action = 'select') {
      const dso = {
        type: 'control',
        selpro: 'LG_SEL_5030022_FORMAT_01',
        para: [this.modelMaster.CCY],
      }
      let row = await this._dsoCall(dso, "select", false);
      if (row) {
        this.formatNumber.F_REQ_QTY = row.F_REQ_QTY;
        this.formatNumber.F_IN_QTY = row.F_IN_QTY;
        this.formatNumber.F_UNIT_PRICE = row.F_UNIT_PRICE;
        this.formatNumber.F_ITEM_AMT = row.F_ITEM_AMT;
        this.formatNumber.F_TAX_RATE = row.F_TAX_RATE;
        this.formatNumber.F_TAX_AMT = row.F_TAX_AMT;
        this.formatNumber.F_TOTAL_AMT = row.F_TOTAL_AMT;
        this.formatNumber.F_REF_QTY = row.F_REF_QTY;

        this.formatNumber.M_REQ_QTY = row.M_REQ_QTY;
        this.formatNumber.M_IN_QTY = row.M_IN_QTY;
        this.formatNumber.M_UNIT_PRICE = row.M_UNIT_PRICE;
        this.formatNumber.M_ITEM_AMT = row.M_ITEM_AMT;
        this.formatNumber.M_TAX_RATE = row.M_TAX_RATE;
        this.formatNumber.M_TAX_AMT = row.M_TAX_AMT;
        this.formatNumber.M_TOTAL_AMT = row.M_TOTAL_AMT;
        this.formatNumber.M_REF_QTY = row.M_REF_QTY;
         this.initHeaderList2();
        // this.$refs.grdDetail.reRender();
      }
    },

    /*NOTE: */
    async onSubmit(action) {
      const dso = {
        type: "process",
        updpro: "LG_PRO_5030022_SUBMIT",
        para: [action, this.modelMaster.PK],
      };
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.showNotification("success", "Information", this.$t("success"));
        this.onUpdMaster("select");
      }
    },

    /* ---------------------*/
    onSearchGridDetail() {
      this.$refs.grdDetail.loadData();
      this.$refs.grdGrpDetail.loadData();
    },
    async onProcessGrpDetail(){
      const dso = {
        type: 'process',
        updpro: 'LG_PRO_5030022_1',
        para: [this.modelMaster.PK, this.modelOthers.GRP_ITEM_YN],
      }
      const result = await this._dsoCall(dso, 'process', false)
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
    onCheckUpdated(e, colName) {
      this.InputProcess(e.data, colName);
      // if (!e.cancel) {
      //   if (e.data._rowstatus !=="i") {
      //     e.data._rowstatus = "u";
      //   }     
    },

    InputProcess(item, col) {
      var dPOAmount = 0,
        dVATAmount = 0,
        dOthersExp = 0,
        dTotalAmount = 0;
      if (this.modelOthers.AUTO_CAL == 'Y') {
        if (col == "IN_QTY" || col == "UNIT_PRICE") {
          dPOAmount = Number(item.IN_QTY) * Number(item.UNIT_PRICE);
          dVATAmount = dPOAmount * Number(item.VAT_RATE) / 100;
          dTotalAmount = dPOAmount + dVATAmount;

          item.ITEM_AMOUNT = dPOAmount;
          item.VAT_AMOUNT = dVATAmount;
          item.TOTAL_AMOUNT = dTotalAmount;
        } else if (col == "ITEM_AMOUNT" || col == "VAT_RATE") {
          dPOAmount = Number(item.ITEM_AMOUNT);
          dVATAmount = dPOAmount * Number(item.VAT_RATE) / 100;
          dTotalAmount = dPOAmount + dVATAmount;

          item.VAT_AMOUNT = dVATAmount;
          item.TOTAL_AMOUNT = dTotalAmount;
        } else if (col == "VAT_AMOUNT") {
          dTotalAmount = Number(item.ITEM_AMOUNT) + Number(item.VAT_AMOUNT);
          item.TOTAL_AMOUNT = dTotalAmount;
        }

        this.TotalAmount();
      } else {

      }
    },

    InputProcess2(item) {
      var dPOAmount = 0,
        dVATAmount = 0,
        dTotalAmount = 0;
      if (this.modelOthers.AUTO_CAL == 'Y') {
        dPOAmount = Number(item.IN_QTY) * Number(item.UNIT_PRICE);
        dVATAmount = dPOAmount * Number(item.VAT_RATE) / 100;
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
        sumPOAmount = sumPOAmount + Number(this.dataGrid2[i].ITEM_AMOUNT);
        sumVATAmount = sumVATAmount + Number(this.dataGrid2[i].VAT_AMOUNT);
        sumTotalAmount = sumTotalAmount + Number(this.dataGrid2[i].TOTAL_AMOUNT);
      }

      this.modelMaster.ITEM_AMOUNT = sumPOAmount;
      this.modelMaster.VAT_AMOUNT = sumVATAmount;
      this.modelMaster.TOTAL_AMOUNT = sumTotalAmount;
    },

    TotalQty() {
      //---------CALCULATE AMOUNT---------------- 
      var sumPOQty = 0;
      this.dataGrid2 = this.$refs.grdDetail.getDataSource();
      for (var i = 0; i < this.dataGrid2.length; i++) {
        sumPOQty = sumPOQty + Number(this.dataGrid2[i].IN_QTY);
      }
      this.modelOthers.IN_QTY = sumPOQty;
    },

    OnProcess(pos) {
      switch (pos) {
        case 'Submit':
          this.onSubmit("SUBMIT");;
          break;
        case 'Cancel':
          this.onSubmit("CANCEL");;
          break;
        case 'CAL-AMOUNT':
          for (var i = 0; i < this.$refs.grdDetail.getDataSource().length; i++) {
            this.InputProcess(this.$refs.grdDetail.getDataSource()[i]);

          }
          break;
      }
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
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_submit"), "warning");
          break;
        case "btnCancel":
          this.objClick = "btnCancel";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_cancel"), "warning");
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
        case "btnAddPO":
          this.$refs.refPODialog.dialogIsShow = true;
          this.$refs.refPODialog.dataGrid1 = [];
          this.$refs.refPODialog.dataGrid2 = [];
          break;
        case "btnAddStockReq":
          this.onAddStockReq();
          break;

        case "btnSaveDetail":
          this.objClick = "btnSaveDetail";
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_save")
          );
          break;

        case 'btnAddService1':
          if (this._hasValue(this.modelMaster.PK)) {
            this.$refs.refPOServiceDialog.modelSearch.P_TLG_ST_INCOME_M_PK = this.modelMaster.PK;
            this.$refs.refPOServiceDialog.dialogIsShow = true;
          } else {
            this.$refs.alertDialog.showAlert("warning", "Error", "please_save_master_infor_first");
            return;
          }
          break;

        case 'btnAddService2':
          if (this._hasValue(this.modelMaster.PK)) {
            this.$refs.refFreeItemServiceDialog.dialogIsShow = true;
            this.$refs.refFreeItemServiceDialog.dataGrid1 = [];
            this.$refs.refFreeItemServiceDialog.dataGrid2 = [];
          } else {
            this.$refs.alertDialog.showAlert("warning", "Error", "please_save_master_infor_first");
            return;
          }
          break;
        case 'btnSaveService':
          if (this._hasValue(this.modelMaster.PK)) {
            this.$refs.refGrdService.saveData();
          } else {
            this.$refs.alertDialog.showAlert("warning", "Error", "please_save_master_infor_first");
            return;
          }
          break;
        case 'btnDelService':
          this.objClick = "btnDelService";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_delete"), "warning");
          break;

        case "btnAgreeCF":
          if (this.objClick == "btnCalAmt") {
            this.OnProcess('CAL-AMOUNT');
          } else if (this.objClick == "btnSaveMaster" || this.objClick == "btnDelete") {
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
          } else if (this.objClick == "btnDelService") {
            this.$refs.refGrdService.deleteRows();
          }
          break;
      }
    },

    onAddStockReq() {
      this.$refs.refStockRequest.modelSearch.P_TCO_COMPANY_PK = this.modelSearch.P_TCO_COMPANY_PK;
      this.$refs.refStockRequest.modelSearch.P_STATUS = "4";
      this.$refs.refStockRequest.isPopYN = true;
      this.reqDialogIsShow = true;
    },

    //============================================================

    callBackStockReq(objData) {
      if (objData) {
        objData.forEach(item => {
          let insertRow = {};
          insertRow.PK = this._uniqueID();
          insertRow.SEQ = (this.$refs.grdDetail.getDataSource().length + 1);
          insertRow.REF_NO = item.REF_NO;
          insertRow.REQ_ITEM_PK = item.ITEM_PK;
          insertRow.REQ_ITEM_CODE = item.ITEM_CODE;
          insertRow.REQ_ITEM_NAME = item.ITEM_NAME;
          insertRow.INCOME_ITEM_PK = item.ITEM_PK;
          insertRow.IN_ITEM_CODE = item.ITEM_CODE;
          insertRow.IN_ITEM_NAME = item.ITEM_NAME;
          insertRow.REQ_QTY = item.REQ_QTY_01;
          insertRow.REQ_UOM = item.REQ_UOM_01;
          insertRow.IN_QTY = item.REQ_QTY_01;
          insertRow.IN_UOM = item.REQ_UOM_01;
          insertRow.UNIT_PRICE = item.UNIT_PRICE;

          insertRow.ITEM_AMOUNT = item.AMOUNT;
          insertRow.VAT_RATE = item.VAT_RATE;
          insertRow.VAT_AMOUNT = item.VAT_AMOUNT;
          insertRow.TOTAL_AMOUNT = item.TOTAL_AMT;

          insertRow.ACCOUNT_NAME = item.AC_NM;
          insertRow.TAC_ABACCTCODE_PK = item.TAC_ABACCTCODE_PK;
          insertRow.PL_NM = item.PL_NM;
          insertRow.TAC_ABPL_PK = item.TAC_ABPL_PK;
          insertRow.BUDGET_NM = item.BUDGET_NM;
          insertRow.TAC_ABBUDGET_PK = item.TAC_ABBUDGET_PK;
          insertRow.TLG_ST_INCOME_M_PK = this.modelMaster.PK;
          insertRow.TLG_ST_INCOME_REQ_D_PK = item.PK;
          insertRow.TLG_SA_SALEORDER_M_PK = item.TLG_SA_SALEORDER_M_PK;
          insertRow.TLG_PO_PO_D_PK = item.TLG_PO_PO_D_PK;

          insertRow.REF_QTY = item.REF_QTY;
          insertRow.REF_QTY_2 = item.REF_QTY_2;
          insertRow.REF_UOM = item.REF_UOM;
          insertRow.REF_UOM_2 = item.REF_UOM_2;

          insertRow._rowstatus = "i";

          this.InputProcess2(insertRow);

          this.$refs.grdDetail.addRowStruct(insertRow);
        });
        this.TotalAmount();

        if (this._hasValue(this.modelMaster.REF_NO)) {
          // this.modelMaster.REF_NO = this.modelMaster.REF_NO + "," + this.$refs.refStockRequest.modelMaster.SLIP_NO;
          this.modelMaster.DESCRIPTION = this.modelMaster.REF_NO + "," + this.$refs.refStockRequest.modelMaster.SLIP_NO;
        } else {
          // this.modelMaster.REF_NO = this.$refs.refStockRequest.modelMaster.SLIP_NO;
          this.modelMaster.DESCRIPTION = this.$refs.refStockRequest.modelMaster.SLIP_NO;
        }

        this.modelMaster.SUPPLIER_PK = this.$refs.refStockRequest.modelMaster.SUPPLIER_PK;
        this.modelMaster.SUPPLIER_NM = this.$refs.refStockRequest.modelMaster.SUPPLIER_NM;
        this.modelMaster.COST_CENTER_PK = this.$refs.refStockRequest.modelMaster.TLG_CO_COST_CENTER_PK;
        this.modelMaster.PL_NM = this.$refs.refStockRequest.modelMaster.PL_NM;
        this.modelMaster.WH_PK = this.$refs.refStockRequest.modelMaster.IN_WH_PK;
      }
      this.reqDialogIsShow = false;
      if (this.typeSite == "OT MOTOR") {
        // update ref_no cho master
        let arr = this.$refs.grdDetail.getDataSource()
        let str = ""
        arr.forEach(ee1 => {
          str += ee1.REF_NO + ", "
        });
        str = str.slice(0, str.length - 2)
        this.modelMaster.REF_NO = str
      }
      //  else {
        // this.modelMaster.REF_NO = ""
      // }

    },

    callBackLogisticCode(objData) {},

    callBackPO(objData) {
      if (objData) {
        objData.forEach(item => {
          let insertRow = {};
          insertRow.PK = this._uniqueID();;
          insertRow.SEQ = (this.$refs.grdDetail.getDataSource().length + 1);
          if (this._hasValue(item.REF_NO)) {
            insertRow.REF_NO = item.REF_NO;
          } else {
            insertRow.REF_NO = item.PO_NO;
          }

          insertRow.TLG_PO_PO_D_PK = item.TLG_PO_PO_D_PK;
          insertRow.REQ_ITEM_PK = item.PO_ITEM_PK;
          insertRow.INCOME_ITEM_PK = item.PO_ITEM_PK;
          insertRow.IN_ITEM_CODE = item.ITEM_CODE;
          insertRow.IN_ITEM_NAME = item.ITEM_NAME;
          insertRow.REQ_QTY = item.BAL_QTY;
          insertRow.REQ_UOM = item.PO_UOM;
          insertRow.IN_QTY = item.BAL_QTY;
          insertRow.IN_UOM = item.PO_UOM;
          insertRow.UNIT_PRICE = item.UNIT_PRICE;

          insertRow.ITEM_AMOUNT = 0;
          insertRow.VAT_RATE = 0;
          insertRow.VAT_AMOUNT = 0;
          insertRow.TOTAL_AMOUNT = 0;

          insertRow.ACCOUNT_NAME = item.AC_NM;
          insertRow.TAC_ABACCTCODE_PK = item.TAC_ABACCTCODE_PK;
          insertRow.PL_NM = item.PL_NM;
          insertRow.TAC_ABPL_PK = item.TAC_ABPL_PK;
          insertRow.BUDGET_NM = item.BUDGET_NM;
          insertRow.TAC_ABBUDGET_PK = item.TAC_ABBUDGET_PK;
          insertRow.TLG_ST_INCOME_M_PK = this.modelMaster.PK;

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

    //===============================
    callBackFreeItem(objData) {
      if (objData) {
        objData.forEach((item) => {
          let insertRow = {};

          insertRow.PK = this._uniqueID();
          insertRow.SEQ = this.$refs.grdDetail.getDataSource().length + 1;
          insertRow.IN_ITEM_CODE = item.ITEM_CODE;
          insertRow.IN_ITEM_NAME = item.ITEM_NAME;
          insertRow.IN_UOM = item.UOM;
          insertRow.UNIT_PRICE = item.SALE_PRICE;

          insertRow.REQ_QTY = 0;
          insertRow.IN_QTY = 0;
          insertRow.ITEM_AMOUNT = 0;
          insertRow.VAT_RATE = 0;
          insertRow.VAT_AMOUNT = 0;
          insertRow.TOTAL_AMOUNT = 0;

          insertRow.INCOME_ITEM_PK = item.TLG_IT_ITEM_PK;

          insertRow.TLG_ST_INCOME_M_PK = this.modelMaster.PK;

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
        this.$refs.grdDetail.setCellValue("TLG_IN_WHLOC_PK", item.TLG_IN_WHLOC_PK, this.cellDblClickgrdDetail.data.PK);
        this.$refs.grdDetail.setCellValue("LOC_NAME", item.LOC_NAME, this.cellDblClickgrdDetail.data.PK);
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
    async reportOTM01() {
      let reportName = this.itemRPT01 + ".xlsx"
      switch (this.itemRPT01) {
        case "rpt_5030022_01":
          // reportName = this.itemRPT01 + ".xlsx"
          try {
            this._ExcelSaveAs(
              await this.$axios.$get("/dso/makereport", {
                responseType: "blob",
                params: {
                  template: "report/50/30/" + reportName,
                  excel: JSON.stringify([{
                    sheet: 1,
                    insertRange: [{ range: "O4:O4", proc: "LG_RPT_5030022_OTM02_1", params: [this.modelMaster.PK], },],
                    insertRows: [{ startRow: 7, proc: "LG_RPT_5030022_OTM02_2", params: [this.modelMaster.PK], },],
                  },]),
                  convert: "xlsx",
                },
              }),
              "stock_in_type1_" + this.modelMaster.SLIP_NO + ".xlsx"
            );
          } catch (e) {
            this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
          }
          this.showTypeRPT = false
          break;
        case "rpt_5030022_02":
          // reportName = this.itemRPT01 + ".xlsx"
          try {
            this._ExcelSaveAs(
              await this.$axios.$get("/dso/makereport", {
                responseType: "blob",
                params: {
                  template: "report/50/30/" + reportName,
                  excel: JSON.stringify([{
                    sheet: 1,
                    insertRange: [{ range: "O4:O4", proc: "LG_RPT_5030022_OTM02_1", params: [this.modelMaster.PK], },],
                    insertRows: [{ startRow: 7, proc: "LG_RPT_5030022_OTM02_2", params: [this.modelMaster.PK], },],
                  },]),
                  convert: "xlsx",
                },
              }),
              "stock_in_type2_" + this.modelMaster.SLIP_NO + ".xlsx"
            );
          } catch (e) {
            this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
          }
          this.showTypeRPT = false
          break;
        case "rpt_5030022_03":
          // reportName = this.itemRPT01 + ".xlsx"
          try {
            this._ExcelSaveAs(
              await this.$axios.$get("/dso/makereport", {
                responseType: "blob",
                params: {
                  template: "report/50/30/" + reportName,
                  excel: JSON.stringify([{
                    sheet: 1,
                    insertRange: [{ range: "I8:M8", proc: "LG_RPT_5030022_OTM03_3", params: [this.modelMaster.PK], },],
                    insertRows: [{ startRow: 7, proc: "lg_rpt_5030022_OTM03_2", params: [this.modelMaster.PK], },],
                  },]),
                  convert: "xlsx",
                },
              }),
              "stock_in_type3_" + this.modelMaster.SLIP_NO + ".xlsx"
            );
          } catch (e) {
            this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
          }
          this.showTypeRPT = false
          break;
        case "rpt_5030022_04":
          // reportName = this.itemRPT01 + ".xlsx"
          try {
            this._ExcelSaveAs(
              await this.$axios.$get("/dso/makereport", {
                responseType: "blob",
                params: {
                  template: "report/50/30/" + reportName,
                  excel: JSON.stringify([{
                    sheet: 1,
                    insertRange: [
                      { range: "P4:P4", proc: "lg_rpt_5030022_OTM04_1", params: [this.modelMaster.PK], },
                      { range: "I8:M8", proc: "lg_rpt_5030022_OTM04_3", params: [this.modelMaster.PK], },
                    ],
                    insertRows: [{ startRow: 7, proc: "lg_rpt_5030022_OTM04_2", params: [this.modelMaster.PK], },],
                  },]),
                  convert: "xlsx",
                },
              }),
              "stock_in_type4_" + this.modelMaster.SLIP_NO + ".xlsx"
            );
          } catch (e) {
            this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
          }
          this.showTypeRPT = false
          break;
        case "rpt_5030022_05":
          // reportName = this.itemRPT01 + ".xlsx"
          try {
            this._ExcelSaveAs(
              await this.$axios.$get("/dso/makereport", {
                responseType: "blob",
                params: {
                  template: "report/50/30/" + reportName,
                  excel: JSON.stringify([{
                    sheet: 1,
                    insertRange: [{ range: "G6:K6", proc: "LG_RPT_5030022_OTM05_1", params: [this.modelMaster.PK], },],
                    insertRows: [{ startRow: 5, proc: "LG_RPT_5030022_OTM05_2", params: [this.modelMaster.PK], },],
                  },]),
                  convert: "xlsx",
                },
              }),
              "stock_in_type5_" + this.modelMaster.SLIP_NO + ".xlsx"
            );
          } catch (e) {
            this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
          }
          this.showTypeRPT = false
          break;
        case "rpt_5030022_06":
          // reportName = this.itemRPT01 + ".xlsx"
          try {
            this._ExcelSaveAs(
              await this.$axios.$get("/dso/makereport", {
                responseType: "blob",
                params: {
                  template: "report/50/30/" + reportName,
                  excel: JSON.stringify([{
                    sheet: 1,
                    insertRange: [
                      { range: "P4:P4", proc: "lg_rpt_5030022_OTM06_1", params: [this.modelMaster.PK], }, 
                      { range: "I8:M8", proc: "lg_rpt_5030022_OTM06_3", params: [this.modelMaster.PK], },
                    ],
                    insertRows: [{ startRow: 7, proc: "lg_rpt_5030022_OTM06_2", params: [this.modelMaster.PK], },],
                  },]),
                  convert: "xlsx",
                },
              }),
              "stock_in_type6_" + this.modelMaster.SLIP_NO + ".xlsx"
            );
          } catch (e) {
            this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
          }
          this.showTypeRPT = false
          break;

        default:
          reportName = this.itemRPT01 + ".xlsx"
          try {
            this._ExcelSaveAs(
              await this.$axios.$get("/dso/makereport", {
                responseType: "blob",
                params: {
                  template: "report/50/30/" + reportName,
                  excel: JSON.stringify([{
                    sheet: 1,
                    insertRange: [{ range: "O4:O4", proc: "LG_RPT_5030022_OTM02_1", params: [this.modelMaster.PK], },],
                    insertRows: [{ startRow: 7, proc: "LG_RPT_5030022_OTM02_2", params: [this.modelMaster.PK], },],
                  },]),
                  convert: "xlsx",
                },
              }),
              "stock_in_" + this.modelMaster.SLIP_NO + ".xlsx"
            );
          } catch (e) {
            this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
          }
          this.showTypeRPT = false
          break;
      }
    },
    showDialogOTM(){
      this.showTypeRPT = true;
    },
    async report(type) {
      switch (this.typeSite) {
        case "OT MOTOR":
          this.showDialogOTM()
          break;
      
        default:
          let report = "rpt_5030022_std";
          try {
            this._ExcelSaveAs(await this.$axios.$get('/dso/makereport', {
              responseType: "blob",
              params: {
                template: "report/50/30/" + report + ".xlsx",
                excel: JSON.stringify([{
                  sheet: 1,
                  insertRange: [
                    { range: "A1:T4", proc: "LG_RPT_COMPANY_INFO_02", params: [this.modelMaster.TCO_COMPANY_PK], imageColumns: ["COM_PIC"] },
                    { range: "A1:I15", proc: "LG_RPT_5030022_M", params: [this.modelMaster.PK], dateColumns: ["SLIP_DT"] }
                  ],
                  insertRows: [{ startRow: 12, proc: "LG_RPT_5030022_D", params: [this.modelMaster.PK] }]
                }]),
                convert: type
              }
            }), "stock_in_entry_" + this.modelMaster.SLIP_NO +"_"+ parseInt(Math.random()*10) + "." + type);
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
.btn {
  min-width: 100px;
  min-height: 30px;
  max-width: 100px;
  max-height: 30px;
}
</style>
