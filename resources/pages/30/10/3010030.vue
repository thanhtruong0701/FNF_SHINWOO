<template>
<v-container fluid v-resize="onResize">
  <v-row class="pt-0" dense>
    <v-col :md="cols_left" class="clsLeft">
      <v-card class="pa-1" outlined tile :height="windowHeight * 0.85">
        <v-row class="pt-0" dense>
          <v-col md="5">
            <BaseDatePicker start v-model="modelSearch.P_FROM_DT" :label="$t('from_date')"></BaseDatePicker>
          </v-col>
          <v-col md="5">
            <BaseDatePicker today v-model="modelSearch.P_TO_DT" :label="$t('to_date')"></BaseDatePicker>
          </v-col>
          <v-col md="2">
            <div class="d-flex justify-center">
              <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" @onclick="onSearchLeft" />
            </div>
          </v-col>
        </v-row>
        <v-row class="pt-0" dense>
          <v-col md="12">
            <BaseSelect :label="$t('dept')" v-model="modelSearch.P_PO_DEPT_PK" :lstData="dataList.lstDeptSearch" item-text="TEXT" item-value="PK" />
          </v-col>
        </v-row>
        <v-row class="pt-0" dense>
          <v-col md="12">
            <BaseInput :label="$t('supplier')" v-model="modelSearch.P_PARTNER" />
          </v-col>
        </v-row>
        <v-row class="pt-0" dense>
          <v-col md="6">
            <BaseInput :label="$t('pr_no_search')" v-model="modelSearch.P_SEARCH_NO" />
          </v-col>
          <v-col md="6">
            <BaseInput :label="$t('ref_no')" v-model="modelSearch.P_REF_NO" />
          </v-col>
        </v-row>
        <v-row class="pt-0" dense>
          <v-col md="9">
            <BaseInput :label="$t('item')" v-model="modelSearch.P_ITEM" />
          </v-col>
          <v-col md="3">
            <BaseCheckbox :label="$t('user_yn')" v-model="modelSearch.P_EMP_YN" true-value="Y" false-value="N" />
          </v-col>
        </v-row>
        <v-row class="pt-0" dense>
          <v-col cols="12">
            <DataGridView column-resizing-mode="widget" ref="grdSearch" sel_procedure="LG_SEL_3010030_NOCACHE" select_mode="Single" :auto_load="false" :max_height="heightGridLeft" :filter_paras="filterPara1" @onSelectionChanged="onSelectionChangedLeft" @cellClick="OncellClickGridLeft" 
            :header="headerSearch" />
          </v-col>
        </v-row>
      </v-card>
    </v-col>
    <v-col :md="cols_right">
      <v-card class="pa-1" outlined tile :height="windowHeight * 0.85">
        <v-row class="pt-0" dense>
          <v-col md="1" align="left">
            <div class="d-flex justify-center">
              <BaseButton btn_type="icon" :icon_type="isShowLeft ? 'left' : 'right'" :btn_text="$t(isShowLeft ? 'hide' : 'show')" @onclick="onShowLeft" />
            </div>
          </v-col>
          <v-col md="2">
            <div class="d-flex justify-center">
              <b style="color: red">{{ $t(modelMaster.STATUS) }}</b>
            </div>
          </v-col>
          <v-col md="9" style="text-align: right">
            <div class="d-flex justify-end">
              <BaseButton icon_type="new" :btn_text="$t('new')" @onclick="onClickButton('btnAddNew')" :disabled="isProcessing" />
              <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClickButton('btnDelete')" :disabled="isProcessing" />
              <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClickButton('btnSaveMaster')" :disabled="isProcessing" />
              <BaseButton icon_type="submit" :btn_text="$t('submit')" @onclick="onClickButton('btnSubmit')" :disabled="isProcessing || modelMaster.STATUS == 'APPROVED'" />
              <BaseButton icon_type="attach" :btn_text="$t('attach_file')" @onclick="onClickButton('btnAttachFile')" :disabled="isProcessing || modelMaster.STATUS == 'SAVE'" v-show="btn01" />
              <BaseButton icon_type="cancel" :btn_text="$t('cancel')" @onclick="onClickButton('btnCancel')" :disabled="isProcessing || modelMaster.STATUS != 'APPROVED'" v-show="false" />
              <BaseButton icon_type="print" :btn_text="$t('print')" @onclick="onClickButton('btnPrint')" :disabled="isProcessing" v-show="false" />
              <BaseButton icon_type="excel" :btn_text="$t('excel')" @onclick="onClickButton('btnExcel1')" :disabled="isProcessing" v-show="btn02"/>
            </div>
          </v-col>
        </v-row>
        <v-row class="pt-0" dense>
          <v-col md="3">
            <BaseInput readonly :label="$t('slip_no')" v-model="modelMaster.PR_NO" />
          </v-col>
          <v-col md="2">
            <BaseDatePicker today v-model="modelMaster.REQ_DATE" :label="$t('req_date')"></BaseDatePicker>
          </v-col>
          <v-col md="3">
            <BaseInput :label="$t('group_no')" v-model="modelMaster.GROUP_NO" />
          </v-col>
          <v-col md="4">
            <BaseInput readonly :label="$t('charger_nm')" v-model="modelMaster.FULL_NAME" />
          </v-col>

        </v-row>

        <v-row class="pt-0" dense>

          <v-col md="8">
            <BaseInput readonly :label="$t('supplier')" v-model="modelMaster.PARTNER_NAME" :placeholder="$t('doubleclick_to_get_data')" @dblClick="onClickLabel('SUPPLIER')">
              <template v-slot:append>
                <div class="d-flex">
                  <BaseIcon icon_size icon_type="popup" @click="onClickLabel('SUPPLIER')" class="mr-2" />
                  <BaseIcon icon_size icon_type="reset" @click="onClearPartner" />
                </div>
              </template>
            </BaseInput>
          </v-col>
          <v-col md="4">
            <BaseSelect :label="$t('b_type')" v-model="modelMaster.TLG_PO_BUDGET_TYPE_PK" :lstData="dataList.lstBudgetType" item-text="TEXT" item-value="PK" />
          </v-col>
        </v-row>
        <v-row class="pt-0" dense>
          <v-col md="4">
            <BaseSelect :label="$t('budget')" v-model="selectedBudget" :lstData="dataList.lstDept" item-text="TEXT" item-value="MODEL" />
          </v-col>
          <v-col md="4">
            <BaseSelect :label="$t('deli_loc')" v-model="modelMaster.DELI_LOC" :lstData="dataList.lstDeliLoc" item-text="NAME" item-value="CODE" />
          </v-col>
          <v-col md="2">
            <BaseSelect :label="$t('ccy')" v-model="modelMaster.CCY" :lstData="dataList.lstCurrency" item-text="NAME" item-value="CODE" />
          </v-col>
          <v-col md="2">
            <BaseInput :label="$t('ex_rate')" v-model="modelMaster.EX_RATE" precision="4" number />
          </v-col>

        </v-row>
        <v-row class="pt-0" dense>
          <v-col md="2">
            <BaseDatePicker v-model="modelMaster.ETD_FROM" :label="$t('eta_from')"></BaseDatePicker>
          </v-col>
          <v-col md="2">
            <BaseDatePicker v-model="modelMaster.ETD_TO" :label="$t('eta_to')"></BaseDatePicker>
          </v-col>
          <v-col md="2">
            <BaseInput :label="$t('time_from')" v-model="modelMaster.ETD_FROM_TIME" />
          </v-col>
          <v-col md="2">
            <BaseInput :label="$t('time_to')" v-model="modelMaster.ETD_TO_TIME" />
          </v-col>
          <v-col md="4">
            <BaseInput :label="$t('item_amt')" v-model="modelMaster.PR_AMOUNT" :precision="formatNumber.F_PR_AMT" number readonly />
          </v-col>

        </v-row>
        <v-row class="pt-0" dense>
          <v-col md="2">
            <BaseInput readonly :label="$t('pl_id')" v-model="modelMaster.PL_CD" />
          </v-col>
          <v-col md="6">
            <BaseInput readonly :label="$t('pl_name')" v-model="modelMaster.PL_NM" :placeholder="$t('doubleclick_to_get_data')" @dblClick="DLG_POP('PL_UNIT')">
              <template v-slot:append>
                <div class="d-flex">
                  <BaseIcon icon_size icon_type="popup" @click="DLG_POP('PL_UNIT')" class="mr-2" />
                  <BaseIcon icon_size icon_type="reset" @click="(modelMaster.TLG_CO_COST_CENTER_PK = ''), (modelMaster.PL_CD = ''), (modelMaster.PL_NM = '')" />
                  <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" :disabled="isProcessing" @onclick="$refs.grdDetail.setCellSelected('TAC_ABPL_PK', modelMaster.TLG_CO_COST_CENTER_PK), $refs.grdDetail.setCellSelected('PL_NM', modelMaster.PL_CD + '-' + modelMaster.PL_NM)" />
                </div>
              </template>
            </BaseInput>
          </v-col>
          <v-col md="4">
            <BaseInput :label="$t('tax_amt')" v-model="modelMaster.TAX_AMOUNT" :precision="formatNumber.F_TAX_AMT" number readonly />
          </v-col>

        </v-row>
        <v-row class="pt-0" dense>
          <v-col md="4">
            <BaseInput :label="$t('ref_no')" v-model="modelMaster.REF_NO" />
          </v-col>
          <v-col md="4">
            <BaseInput :label="$t('remark')" v-model="modelMaster.DESCRIPTION" />
          </v-col>
          <v-col md="4">
            <BaseInput :label="$t('total_amt')" v-model="modelMaster.TOTAL_AMOUNT" :precision="formatNumber.F_TOTAL_AMT" number readonly />
          </v-col>
        </v-row>

        <v-row class="pt-0" dense>
          <v-col md="1">
            <div class="d-flex justify-center">
              <BaseButton btn_type="icon" :icon_type="isShowHideCols ? 'eye_on' : 'eye_off'" @onclick="onShowHideCols" />
            </div>
          </v-col>
          <v-col md="2">
            <BaseInput :label="$t('items')" v-model="modelOthers.ITEMS" :precision="0" number readonly />
          </v-col>
          <v-col md="2">
            <BaseInput :label="$t('pr_qty')" v-model="modelOthers.PR_QTY" :precision="formatNumber.PR_QTY" number readonly />
          </v-col>
          <v-col md="7" align="right">
            <v-row justify="end" class="mr-1">
              <BaseButton icon_type="add" :btn_text="$t('btn_stock')" @onclick="onClickButton('btnStock')" :disabled="isProcessing" v-show="true" />
              <BaseButton icon_type="add" :btn_text="$t('btn_supplieritem')" @onclick="onClickButton('btnSupplierItemPrice')" :disabled="isProcessing" v-show="false" />
              <BaseButton icon_type="add" :btn_text="$t('btn_freeitem')" @onclick="onClickButton('btnFreeItem')" :disabled="isProcessing" />
              <BaseButton icon_type="delete" :btn_text="$t('btn_del')" @onclick="onClickButton('btnDeleteDetail')" :disabled="isProcessing" />
              <BaseButton icon_type="save" :btn_text="$t('btn_save')" @onclick="onClickButton('btnSaveDetail')" :disabled="isProcessing" v-show="false" />
            </v-row>
          </v-col>
        </v-row>

        <v-row class="pt-1">
          <v-col cols="12">
            <DataGridView column-resizing-mode="widget" ref="grdDetail" sel_procedure="lg_sel_3010030_2" upd_procedure="lg_upd_3010030_2" select_mode="MultipleHideBox" :auto_load="false" :max_height="heightGrid_detail" @row-updated="onCheckUpdated" @setDataSource="setDataSource" @cellDblClick="onCellDbClick" :filter_paras="filterPara2" :update_paras="[ 'PK', 'TLG_PO_PR_M_PK', 'SEQ', 'TLG_IT_ITEM_PK', 'ITEM_CODE', 'ITEM_NAME', 'PR_SPECIFICATION', 'REQ_QTY', 'REQ_UOM', 'UNIT_PRICE', 'ITEM_AMOUNT', 'TAX_RATE', 'TAX_AMOUNT', 'TOTAL_AMOUNT', 'PR_STOCK_QTY', 'PR_EXPECT_QTY', 'ETD_FROM', 'ETD_TO', 'REF_TABLE_NAME', 'REF_TABLE_PK', 'AC_NM', 'TAC_ABACCTCODE_PK', 'PL_NM', 'TAC_ABPL_PK', 'BUDGET_NM', 'TAC_ABBUDGET_PK', 'DESCRIPTION' ]" 
            :header="headerDetail" />
          </v-col>
        </v-row>
      </v-card>
    </v-col>
  </v-row>
  <current-stock-dialog ref="refCurrentStockDialog" @callBackData="callBackCurrentStock"></current-stock-dialog>
  <free-item-dialog ref="refFreeItemDialog" @callBackData="callBackFreeItem"></free-item-dialog>
  <SupplierItemPriceDialog ref="refSupplierItemPriceDialog" @returnData="returnSupplierItemPriceDialog"></SupplierItemPriceDialog>

  <cost-center-dialog ref="refPLCenter" :companyPK="modelSearch.P_TCO_COMPANY_PK" @returnData="callBackPLCenter"> </cost-center-dialog>
  <logistic-code-dialog ref="refLogisticCode" @callBackData="callBackLogisticCode"></logistic-code-dialog>

  <budget-dialog ref="refbudget" :companyPK="modelSearch.P_TCO_COMPANY_PK" @returnData="mappingBudget"></budget-dialog>

  <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
  <alert-dialog ref="alertDialog"></alert-dialog>

  <partner-dialog ref="partnerDialog" @callBackData="mappingPartner" />
  <upload-files-dialog ref="refUploadFile" :obj="objSend" />

  <dynamic-dialog ref="dlg_pop" :header="dynamicHeader" :codeLabel="codeLabel" :nameLabel="nameLabel" :dialogTitle="dialogTitle" :procedure="procedure" :moreParas="moreParas" :autoSearch="autoSearch" @returnData="CallBack_DLG"></dynamic-dialog>
</v-container>
</template>

<script>
import UploadFilesDialog from "@/components/dialog/upload-files-dialog";
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import CurrentStockDialog from "@/components/dialog/CurrentStockDialog";
import CostCenterDialog from "@/components/dialog/CostCenterDialog";
import LogisticCodeDialog from "@/components/dialog/LogisticCodeDialog";
import WarehouseLocationDialog from "@/components/dialog/WarehouseLocationDialog";
import SupplierItemPriceDialog from "@/components/dialog/SupplierItemPriceDialog";
import FreeItemDialog from "@/components/dialog/FreeItemDialog";
import DataGridView from "@/components/control/DataGridView";
import PartnerDialog from "@/components/dialog/PartnerDialog";
import DynamicDialog from "@/components/dialog/DynamicDialog";
import BudgetDialog from "@/components/dialog/BudgetDialog";

export default {
  layout: "default",
  middleware: "user",

  components: {
    "partner-dialog": PartnerDialog,
    "budget-dialog": BudgetDialog,
    DynamicDialog,
    DataGridView,
    UploadFilesDialog,
    ConfirmDialog,
    AlertDialog,
    CurrentStockDialog,
    FreeItemDialog,
    SupplierItemPriceDialog,
    CostCenterDialog,
    LogisticCodeDialog,
    WarehouseLocationDialog,
  },
  data: () => ({
		btn01:false,
		btn02:false,
		objSend:{
			tableName: "TLG_PO_PR_M",
			selPro:"LG_SEL_3010030_1_1",
			updPro1:"LG_UPD_3010030_1_1",
			updPro2:"LG_UPD_3010030_1_2"
		},
		typeSite:"",
    headerSearch: [],
    headerDetail: [],
    seft: this,
    selectedBudget: {},
    headerGrid: [],
    dataList: {
      lstCompany: [],
      lstDept: [],
      lstDeptSearch: [],
      lstPayMethod: [],
      lstPriceType: [],
      lstPOType: [],
      lstPayTerm: [],
      lstTransCode: [],
      lstSlipType: [],
      lstCostCenter: [],
      lstExNation: [],
      lstDeliType: [],
      lstCurrency: [],
      lstBudgetType: [],
      lstDeliLoc: []
    },

    modelSearch: {
      P_FROM_DT: "",
      P_TO_DT: "",
      P_TCO_COMPANY_PK: "",
      P_PO_DEPT_PK: "",
      P_PARTNER: "",
      P_SEARCH_NO: "",
      P_EMP_YN: "N",
      P_REF_NO: "",
      v_adjradio: "3",
    },

    modelMaster: {
      _rowstatus: "",
      PK: "",
      PR_NO: "",
      REQ_DATE: "",
      STATUS: "",
      REQUESTER_PK: "",
      EMP_ID: "",
      FULL_NAME: "",
      ARRAY_SO_PK: "",
      REF_PO_NO: "",
      PR_AMOUNT: "",
      TLG_CO_COST_CENTER_PK: "",
      PL_CD: "",
      PL_NM: "",
      TLG_PB_LINE_PK: "",
      LINE_NAME: "",
      DELI_LOC: "",
      CCY: "",
      TAC_ABBUDGET_PK: "",
      DESCRIPTION: "",
      ETD_FROM: "",
      ETD_TO: "",
      EX_RATE: "",
      TAX_AMOUNT: "",
      TOTAL_AMOUNT: "",
      SUPPLIER_PK: "",
      PARTNER_NAME: "",
      TLG_PO_BUDGET_TYPE_PK: "",
      ETD_FROM_TIME: "",
      ETD_TO_TIME: "",
      GROUP_NO: "",
      REF_NO: "",

    },

    formatNumber: {
      CCY: "",
      SUPPLIER_PK: "",
      SUPPLIER_NAME: "",

      PL_PK: "",
      PL_CD: "",
      PL_NM: "",

      F_PR_QTY: 0,
      F_UNIT_PRICE: 0,
      F_PR_AMT: 0,
      F_TAX_RATE: 0,
      F_TAX_AMT: 0,
      F_TOTAL_AMT: 0
    },
    modelOthers: {
      ITEMS: 0,
      PR_QTY: 0,
      AUTO_CAL: 'Y',
      setCostCenterPK: null,
      setCostCenterNM: null,
    },
    selectedRowsData: [],
    dataGrid1: [],
    dataGrid2: [],
    objClick: "",
    isLoadData: "0",

    isShowLeft: true,
    cols_right: 9,
    cols_left: 3,
    isPopYN: false,
    isPopup: false,
    isShowHideCols: false,
    addNewYN: false,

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
      visibled: false
    },
    gw_btnSave: {
      disabled: false,
      visibled: true
    },
    gw_btnDelete: {
      disabled: false,
      visibled: false
    },
    gw_btnDeleteDetail: {
      disabled: false,
      visibled: true
    },
    gw_btnSaveDetail: {
      disabled: false,
      visibled: true
    },
    gw_btnLoadStock: {
      disabled: false,
      visibled: true
    },
    gw_btnStock: {
      disabled: false,
      visibled: true
    },
    gw_btnFreeItem: {
      disabled: false,
      visibled: true
    },
    // gw_btnProcCalcAdjQty: { disabled: false, visibled: true },
    gw_btnShowAllCol: {
      disabled: false,
      visibled: true,
      value: false
    },

    cellDblClickgrdDetail: {},
  }),
  created() {
    /*TODO: */
    let today = new Date();
    this.modelMaster.REQUESTER_PK = this.user.THR_ABEMP_PK;
    this.modelMaster.FULL_NAME = this.user.USER_NAME;

    this.onBodyInit();
    this.initHeader()
    this.LG_SEL_3010030_BUDGET_BY_EMP();
		this.onShowBtn();
  },
  watch: {
    "modelMaster.CCY"(val) {
      this.DSO_SEL_3010030_FORMAT_02();
    },
    selectedBudget(value) {
      let tmp = JSON.parse(value);
      this.modelMaster.TAC_ABBUDGET_PK = tmp.PK;
    },
    "modelMaster.REQUESTER_PK"(val) {
      //this.LG_SEL_3010030_BUDGET_BY_EMP();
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
			if (result[0].PARTNER_NAME.indexOf('SHINWOO') == 0) {
				this.typeSite = "SHINWOO"
			};
		}
  },
  computed: {
		filterPara1(){ 
			// switch (this.typeSite) {
			// 	case 'SHIWOO':
					return [this.modelSearch.P_FROM_DT, this.modelSearch.P_TO_DT, this.modelSearch.P_PARTNER, this.modelSearch.P_SEARCH_NO, this.user.THR_ABEMP_PK, this.modelSearch.P_EMP_YN, this.modelSearch.P_PO_DEPT_PK, this.modelSearch.P_ITEM, this.user.PK, this.modelSearch.P_TCO_COMPANY_PK, this.modelSearch.P_REF_NO] 
			
			// 	default:
					// return [this.modelSearch.P_FROM_DT, this.modelSearch.P_TO_DT, this.modelSearch.P_PARTNER, this.modelSearch.P_SEARCH_NO, this.user.THR_ABEMP_PK, this.modelSearch.P_EMP_YN, this.modelSearch.P_PO_DEPT_PK, this.modelSearch.P_ITEM, this.user.PK, this.modelSearch.P_TCO_COMPANY_PK ] 
			// }
		},
		filterPara2(){ return [this.modelMaster.PK] },
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGridLeft() {
      switch (this.$vuetify.breakpoint.name) {
        case "lg":
          return this.windowHeight * 0.55;
          break;
        case "xl":
          return this.windowHeight * 0.6;
          break;
        default:
          return this.windowHeight * 0.55;
      }
    },
    heightGrid_detail() {
      if (this.windowHeight >= 969) {
        return this.windowHeight * 0.52;
      } else {
        return this.windowHeight * 0.47;
      }
    },
  },
  methods: {
		async onShowBtn(){
			const dso1 = {
				type: "list",
				selpro: "LG_SEL_3010030_BTN", // store này ở site LGLERP
				para: ['SBTN01','3010030',this.user.TCO_COMPANY_PK] // cần khai báo commoncode để 2 cái nút nó hiện hoặc ẩn trên form
			};
			// exec LG_SEL_3010030_BTN('SBTN01','3010030',22134,'','',:p_rtn)
			const res1 = await this._dsoCall(dso1, "select", false);
			if(res1){
				if (res1.length>0) {
					if(res1.findIndex(item => item.CODE == 'BTN01')>=0) this.btn01=true
					if(res1.findIndex(item => item.CODE == 'BTN02')>=0) this.btn02=true
				}
			}
		},
    initHeader(){
      this.headerSearch = [
        { dataField: 'REQ_DATE', caption: this.$t('pr_date'), allowEditing: false, dataType: 'date', format: this.curLang.DATE_FORMAT },
        { dataField: 'STATUS', caption: this.$t('status'), allowEditing: false, },
        { dataField: 'PR_NO', caption: this.$t('pr_no'), allowEditing: false, },
        { dataField: 'PARTNER_NAME', caption: this.$t('supplier'), allowEditing: false, },
        { dataField: 'FULL_NAME', caption: this.$t('requester'), allowEditing: false, },
      ]
      this.headerDetail = [
        { dataField: 'SEQ', caption: this.$t('seq'), allowEditing: false },
        { dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false },
        { dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false, width: 250 },
        { dataField: 'REQ_QTY', caption: this.$t('req_qty'), allowEditing: true, formatFloat: this.formatNumber.F_REQ_QTY },
        { dataField: 'REQ_UOM', caption: this.$t('uom'), allowEditing: true },
        { dataField: 'UNIT_PRICE', caption: this.$t('unit_price'), allowEditing: true, formatFloat: this.formatNumber.F_UNIT_PRICE, visible: this.isShowHideCols },
        { dataField: 'ITEM_AMOUNT', caption: this.$t('item_amt'), allowEditing: true, formatFloat: this.formatNumber.F_PR_AMT, visible: this.isShowHideCols },
        { dataField: 'TAX_RATE', caption: this.$t('tax_rate'), allowEditing: true, formatFloat: 0, visible: this.isShowHideCols },
        { dataField: 'TAX_AMOUNT', caption: this.$t('tax_amt'), allowEditing: true, formatFloat: this.formatNumber.F_TAX_AMT, visible: this.isShowHideCols },
        { dataField: 'TOTAL_AMOUNT', caption: this.$t('total_amt'), allowEditing: true, formatFloat: this.formatNumber.F_TOTAL_AMT, visible: this.isShowHideCols },
        { dataField: 'ETD_FROM', caption: this.$t('etd_from'), allowEditing: true, dataType: 'date' },
        { dataField: 'ETD_TO', caption: this.$t('etd_to'), allowEditing: true, dataType: 'date' },
        { dataField: 'AC_NM', caption: this.$t('account_name'), allowEditing: false },
        { dataField: 'PL_NM', caption: this.$t('cost_center'), allowEditing: false },
        { dataField: 'BUDGET_NM', caption: this.$t('budget'), allowEditing: false },
        { dataField: 'DESCRIPTION', caption: this.$t('remark'), allowEditing: true }
      ]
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
      switch (_event.column.dataField) {
        case "PL_NM":
          this.objClick = "grdDetail_Cell_PL_NM";
          this.DLG_POP('PL_UNIT');
          break;
        case "BUDGET_NM":
          this.objClick = "grdDetail_Cell_BUDGET_NM";
          this.multiSelectMode = false;
          this.cellDblClickgrdDetail = _event;
          this.$refs.refbudget.dialogIsShow = true;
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
        case "STOCK_TYPE":
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.gw_GroupCode.value = "LGSA1050";
          break;
      }
    },

    mappingPartner(item) {
      if (item) {
        this.modelMaster.SUPPLIER_PK = item.PK;
        this.modelMaster.PARTNER_NAME =
          item.PARTNER_ID + " * " + item.PARTNER_NAME;
      }
    },

    onClearPartner() {
      this.modelMaster.SUPPLIER_PK = "";
      this.modelMaster.PARTNER_NAME = "";
    },

    mappingBudget(item) {
      if (item) {
        this.$refs.grdDetail.setCellValue("TAC_ABBUDGET_PK", item.PK, this.cellDblClickgrdDetail.data.PK);
        this.$refs.grdDetail.setCellValue("BUDGET_NM", item.NAME, this.cellDblClickgrdDetail.data.PK);
      }
    },

    DLG_POP(obj) {
      var header = [{ dataField: "AC_CODE", caption: this.$t("code"), width: 200 }, { dataField: "AC_CD", caption: this.$t("ac_code"), width: 200 }, { dataField: "ACC_NM", caption: this.$t("acc_nm") } ];
      this.action_dlg = obj;
      this.dialogTitle = this.$t("account");
      this.codeLabel = this.$t("ac_cd");
      this.nameLabel = this.$t("acc_name");
      this.dynamicHeader = header;
      this.procedure = "AC_SEL_GROUP_CODE";
      this.moreParas = null;
      switch (obj) {
        case "CHARGER":
          this.header = [{ dataField: "ORG_NM", caption: this.$t("organization_name") }, { dataField: "CODE", caption: this.$t("employee_id") }, { dataField: "NAME", caption: this.$t("full_name") }, { dataField: "FULL_FNAME", caption: this.$t("full_fname") }, { dataField: "JOIN_DT", caption: this.$t("join_date") }, { dataField: "PL_NM", caption: this.$t("pl_name") } ];
          this.dialogTitle = this.$t("employee_list");
          this.codeLabel = this.$t("employee_id");
          this.nameLabel = this.$t("employee_name");
          this.dynamicHeader = this.header;
          this.procedure = "ac_sel_employee_adv";
          break;
        case "PL_UNIT":
          this.header = [{ dataField: "PL_CD", caption: this.$t("pl_code"), width: 200 }, { dataField: "PL_NM", caption: this.$t("pl_nm") }, { dataField: "PLC_CD", caption: this.$t("plc_cd"), width: 200 }, { dataField: "PLC_NM", caption: this.$t("plc_nm") } ];
          this.dialogTitle = this.$t("pl_center");
          this.codeLabel = this.$t("pl_code");
          this.nameLabel = this.$t("pl_name");
          this.dynamicHeader = this.header;
          this.procedure = "AC_SEL_PL_COMM_POPUP";
          this.moreParas = ["PL"];
          break;
        case "SET_PL_UNIT":
          this.header = [{ dataField: "PL_CD", caption: this.$t("pl_code"), width: 200 }, { dataField: "PL_NM", caption: this.$t("pl_nm") }, { dataField: "PLC_CD", caption: this.$t("plc_cd"), width: 200 }, { dataField: "PLC_NM", caption: this.$t("plc_nm") } ];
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
            this.modelMaster.TLG_CO_COST_CENTER_PK = item.PL_PK;
            this.modelMaster.PL_CD = item.PL_CD;
            this.modelMaster.PL_NM = item.PL_NM;
          }
          break;
        case "SET_PL_UNIT":
          this.modelOthers.setCostCenterPK = item.PL_PK;
          this.modelOthers.setCostCenterNM = item.PL_CD + ' - ' + item.PL_NM;
          break;
      }
    },

    onAddNew_Master() {
      this.addNewYN = true;
      this.modelMaster.PK = "";
      this.modelMaster.PR_NO = "***New PR***";
      this.modelMaster.REQ_DATE = this._CurrentDate("");
      this.modelMaster.STATUS = "NEW";
      this.modelMaster.REQUESTER_PK = this.user.THR_ABEMP_PK;
      this.modelMaster.EMP_ID = "";
      this.modelMaster.FULL_NAME = this.user.USER_NAME;
      this.modelMaster.ARRAY_SO_PK = "";
      this.modelMaster.REF_PO_NO = "";
      this.modelMaster.PR_AMOUNT = 0;
      this.modelMaster.TLG_CO_COST_CENTER_PK = "";
      this.modelMaster.PL_CD = "";
      this.modelMaster.PL_NM = "";
      this.modelMaster.TLG_PB_LINE_PK = "";
      this.modelMaster.LINE_NAME = "";
      //this.modelMaster.DELI_LOC = "";
      this.modelMaster.CCY = "";
      //this.modelMaster.TAC_ABBUDGET_PK = "";
      this.modelMaster.DESCRIPTION = "";
      this.modelMaster.ETD_FROM = "";
      this.modelMaster.ETD_TO = "";
      this.modelMaster.EX_RATE = 0;
      this.modelMaster.TAX_AMOUNT = 0;
      this.modelMaster.TOTAL_AMOUNT = 0;
      this.modelMaster.SUPPLIER_PK = "";
      this.modelMaster.PARTNER_NAME = "";
      //this.modelMaster.TLG_PO_BUDGET_TYPE_PK = "";
      this.modelMaster.ETD_FROM_TIME = "";
      this.modelMaster.ETD_TO_TIME = "";
      this.modelMaster.GROUP_NO = "";

      this.$refs.grdDetail.Clear();
      this.modelOthers.ITEMS = 0;
      this.modelOthers.PR_QTY = 0;
    },

    async onBodyInit() {
      let lstCommoncode = await this._getCommonCode2(['LGCM0100', 'LGPO1001'], this.user.TCO_COMPANY_PK);
      this.dataList.lstCurrency = lstCommoncode[0];
      this.dataList.lstDeliLoc = lstCommoncode[1];

      this.dataList.lstBudgetType = await this._execSQL("select pk, BG_TYPE_ID || ' * ' || BG_TYPE_NAME TEXT from TLG_PO_BUDGET_TYPE a where  del_if=0 order by BG_TYPE_ID");
      this.dataList.lstBudgetType.unshift({ PK: "", TEXT: "" });

    },

    async onUpdMaster(p_action) {
      let v_masterPK = this.modelMaster.PK;
      this.modelMaster._rowstatus = p_action.toString().toUpperCase();
			let elnam1 = ["_rowstatus", 'PK', 'PR_NO', 'REQ_DATE', 'STATUS', 'REQUESTER_PK', 'EMP_ID', 'FULL_NAME', 'ARRAY_SO_PK', 'REF_PO_NO', 'PR_AMOUNT', 'TLG_CO_COST_CENTER_PK', 'PL_CD', 'PL_NM', 'TLG_PB_LINE_PK', 'LINE_NAME', 'DELI_LOC', 'CCY', 'TAC_ABBUDGET_PK', 'DESCRIPTION', 'ETD_FROM', 'ETD_TO', 'EX_RATE', 'TAX_AMOUNT', 'TOTAL_AMOUNT', 'SUPPLIER_PK', 'PARTNER_NAME', 'TLG_PO_BUDGET_TYPE_PK', 'ETD_FROM_TIME', 'ETD_TO_TIME', 'GROUP_NO']
			switch (this.typeSite) {
				case 'SHINWOO':
					elnam1 = ["_rowstatus", 'PK', 'PR_NO', 'REQ_DATE', 'STATUS', 'REQUESTER_PK', 'EMP_ID', 'FULL_NAME', 'ARRAY_SO_PK', 'REF_PO_NO', 'PR_AMOUNT', 'TLG_CO_COST_CENTER_PK', 'PL_CD', 'PL_NM', 'TLG_PB_LINE_PK', 'LINE_NAME', 'DELI_LOC', 'CCY', 'TAC_ABBUDGET_PK', 'DESCRIPTION', 'ETD_FROM', 'ETD_TO', 'EX_RATE', 'TAX_AMOUNT', 'TOTAL_AMOUNT', 'SUPPLIER_PK', 'PARTNER_NAME', 'TLG_PO_BUDGET_TYPE_PK', 'ETD_FROM_TIME', 'ETD_TO_TIME', 'GROUP_NO','REF_NO']
					break;
			
				default:
					elnam1 = ["_rowstatus", 'PK', 'PR_NO', 'REQ_DATE', 'STATUS', 'REQUESTER_PK', 'EMP_ID', 'FULL_NAME', 'ARRAY_SO_PK', 'REF_PO_NO', 'PR_AMOUNT', 'TLG_CO_COST_CENTER_PK', 'PL_CD', 'PL_NM', 'TLG_PB_LINE_PK', 'LINE_NAME', 'DELI_LOC', 'CCY', 'TAC_ABBUDGET_PK', 'DESCRIPTION', 'ETD_FROM', 'ETD_TO', 'EX_RATE', 'TAX_AMOUNT', 'TOTAL_AMOUNT', 'SUPPLIER_PK', 'PARTNER_NAME', 'TLG_PO_BUDGET_TYPE_PK', 'ETD_FROM_TIME', 'ETD_TO_TIME', 'GROUP_NO']
					break;
			}
      const dso = {
        type: "control",
        selpro: "LG_SEL_3010030_1",
        updpro: "LG_UPD_3010030_1",
        para: [this.modelMaster.PK],
        elname: elnam1,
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
            for (let i = 0; i < this.$refs.grdDetail.getDataSource().length; i++) {
              this.$refs.grdDetail.getDataSource()[i].TLG_PO_PR_M_PK = this.modelMaster.PK;
            }
            this.$refs.grdDetail.saveData();
          } else if (p_action == "select") {

            let idx = this.dataList.lstDept.findIndex(x => x.PK === this.modelMaster.TAC_ABBUDGET_PK);
            if (idx >= 0) {
              this.selectedBudget = this.dataList.lstDept[idx].MODEL;
            }
            //this.$refs.grdDetail.loadData();
            this.onSearchGridDetail();

          }
        }
      }
    },

    async DSO_SEL_3010030_FORMAT_01() {
      const dso = {
        type: 'control',
        selpro: 'LG_SEL_3010030_FORMAT_01',
        para: [this.modelMaster.CCY],
      }
      let row = await this._dsoCall(dso, "select", false);
      if (row) {
        this.formatNumber.CCY = row.CCY;
        this.formatNumber.SUPPLIER_PK = row.SUPPLIER_PK;
        this.formatNumber.SUPPLIER_NAME = row.SUPPLIER_NAME;

        this.formatNumber.PL_PK = row.PL_PK;
        this.formatNumber.PL_CD = row.PL_CD;
        this.formatNumber.PL_NM = row.PL_NM;

        this.formatNumber.F_PR_QTY = row.F_PR_QTY;
        this.formatNumber.F_UNIT_PRICE = row.F_UNIT_PRICE;
        this.formatNumber.F_PR_AMT = row.F_PR_AMT;
        this.formatNumber.F_TAX_RATE = row.F_TAX_RATE;
        this.formatNumber.F_TAX_AMT = row.F_TAX_AMT;
        this.formatNumber.F_TOTAL_AMT = row.F_TOTAL_AMT;
      }
    },

    async DSO_SEL_3010030_FORMAT_02() {
      const dso = {
        type: 'control',
        selpro: 'LG_SEL_3010030_FORMAT_01',
        para: [this.modelMaster.CCY],
      }
      let row = await this._dsoCall(dso, "select", false);
      if (row) {
        this.formatNumber.F_PR_QTY = row.F_PR_QTY;
        this.formatNumber.F_UNIT_PRICE = row.F_UNIT_PRICE;
        this.formatNumber.F_PR_AMT = row.F_PR_AMT;
        this.formatNumber.F_TAX_RATE = row.F_TAX_RATE;
        this.formatNumber.F_TAX_AMT = row.F_TAX_AMT;
        this.formatNumber.F_TOTAL_AMT = row.F_TOTAL_AMT;
        this.$refs.grdDetail.reRender();
      }
    },

    /*NOTE: */
    async onSubmit(action) {
      const dso = {
        type: "process",
        updpro: "LG_PRO_3010030_1",
        para: [action, this.modelMaster.PK],
      };
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.showNotification("success", "Information", this.$t(row[0].RTN_MESS));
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
    async LG_SEL_3010030_BUDGET_BY_EMP() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_3010030_BUDGET_BY_EMP",
        para: [this.modelMaster.REQUESTER_PK, this.user.PK, ''],
      };
      this.dataList.lstDeptSearch = await this._dsoCall(dso, "select", false);
      let lstTmp = [];
      this.dataList.lstDeptSearch.forEach(x => {
        lstTmp.push({ TEXT: x.TEXT, PK: x.PK, MODEL: JSON.stringify(x) });
      });
      this.dataList.lstDept = [...lstTmp]; //= [...this.dataList.lstDeptSearch];            
      if (this.dataList.lstDeptSearch.length > 0) {
        //this.modelMaster.TAC_ABBUDGET_PK = this.dataList.lstDept[0].PK;
        this.selectedBudget = this.dataList.lstDept[0].MODEL;
      }
      this.dataList.lstDeptSearch.unshift({ PK: "", TEXT: "" });
      this.modelSearch.TAC_ABBUDGET_PK = "";
      this.onAddNew_Master();
    },
    /*NOTE: */

    /* ---------------------*/
    onSearchGridDetail() {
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
        dTotalAmount = 0;
      if (this.modelOthers.AUTO_CAL) {
        if (col == "REQ_QTY" || col == "UNIT_PRICE" || col == "DISCOUNT_AMT") {
          dPOAmount = Number(item.REQ_QTY) * Number(item.UNIT_PRICE);
          dVATAmount = dPOAmount * (this._hasValue(Number(item.VAT_RATE)) ? 0 : Number(item.VAT_RATE)) / 100;
          dTotalAmount = dPOAmount + dVATAmount;

          item.ITEM_AMOUNT = dPOAmount;
          item.TAX_AMOUNT = dVATAmount;
          item.TOTAL_AMOUNT = dTotalAmount;
        } else if (col == "ITEM_AMOUNT" || col == "TAX_RATE") {
          dPOAmount = Number(item.ITEM_AMOUNT);
          dVATAmount = dPOAmount * Number(item.TAX_RATE) / 100;
          dTotalAmount = dPOAmount + dVATAmount;

          item.TAX_AMOUNT = dVATAmount;
          item.TOTAL_AMOUNT = dTotalAmount;
        } else if (col == "TAX_AMOUNT") {
          dTotalAmount = Number(item.ITEM_AMOUNT) + Number(item.TAX_AMOUNT);
          item.TOTAL_AMT = dTotalAmount;
        }

        this.TotalAmount();
      } else {

      }
    },

    TotalAmount() {
      //---------CALCULATE AMOUNT---------------- 
      var sumPOAmount = 0,
        sumVATAmount = 0,
        sumTotalAmount = 0,
        sumPOQty = 0;
      this.dataGrid2 = this.$refs.grdDetail.getDataSource();
      for (var i = 0; i < this.dataGrid2.length; i++) {
        sumPOAmount = sumPOAmount + Number(this.dataGrid2[i].ITEM_AMOUNT);
        sumVATAmount = sumVATAmount + Number(this.dataGrid2[i].TAX_AMOUNT);
        sumTotalAmount = sumTotalAmount + Number(this.dataGrid2[i].TOTAL_AMOUNT);

        sumPOQty = sumPOQty + Number(this.dataGrid2[i].REQ_QTY);
      }

      this.modelMaster.PR_AMOUNT = sumPOAmount;
      this.modelMaster.TAX_AMOUNT = sumVATAmount;
      this.modelMaster.TOTAL_AMOUNT = sumTotalAmount;

      this.modelOthers.PR_QTY = sumPOQty;
    },

    TotalQty() {
      //---------CALCULATE AMOUNT---------------- 
      var sumPOQty = 0;
      this.dataGrid2 = this.$refs.grdDetail.getDataSource();
      for (var i = 0; i < this.dataGrid2.length; i++) {
        sumPOQty = sumPOQty + Number(this.dataGrid2[i].REQ_QTY);
      }
      this.modelOthers.PR_QTY = sumPOQty;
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
            //console.log("bonhv",this.$refs.grdDetail.getDataSource()[0]);
          }
          break;
      }
    },
    // -------------------------------------------

    onClickButton(obj) {
      switch (obj) {
				case "btnAttachFile":
					this.$refs.refUploadFile.dataGrid1 = [];
					this.$refs.refUploadFile.P_MASTER_PK = this.modelMaster.PK;
					this.$refs.refUploadFile.isApprove = false;
					this.$refs.refUploadFile.dialogIsShow = true;
					break;
        case "btnCalAmt":
          this.objClick = "btnCalAmt";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_to_auto_calculate_amount"));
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
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_delete"),
            "warning"
          );
          break;
        case "btnSubmit":
          this.objClick = "btnSubmit";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_submit", "warning"));
          break;
        case "btnCancel":
          this.objClick = "btnCancel";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_cancel"), "warning");
          break;
        case "btnPrint":
          this.objClick = "btnPrint";
          if (!this.modelMaster.PK) {
            this.$refs.alertDialog.showAlert("warning", "Error", "PLS_CHOOSE_ONE_DO_TO_PRINT");
            return;
          }
          this.onReport(this.modelMaster.PK, "pdf")
          break;
        case "btnExcel2":
          break;
        case "btnExcel1":
          this.objClick = "btnExcel1";
          if (!this.modelMaster.PK) {
            this.$refs.alertDialog.showAlert("warning", "Error", "PLS_CHOOSE_ONE_DO_TO_PRINT");
            return;
          }
          this.onReport(this.modelMaster.PK, "xlsx")
          break;
        case "btnDeleteDetail":
          this.objClick = "btnDeleteDetail";
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_delete"),
            "warning"
          );
          break;
        case "btnProcCalcAdjQty":
          for (let i = 0; i < this.dataGrid2.length; i++) {
            var dStockQty = Number(this.dataGrid2[i].STOCK_QTY);
            var dCheckQty = Number(this.dataGrid2[i].CHECK_QTY);

            var dAdjust = Number(dCheckQty) - Number(dStockQty);

            this.dataGrid2[i].ADJUST_QTY = dAdjust;
          }
          break;
        case "btnFreeItem":
          this.$refs.refFreeItemDialog.dialogIsShow = true;
          this.$refs.refFreeItemDialog.dataGrid1 = [];
          this.$refs.refFreeItemDialog.dataGrid2 = [];
          break;
        case "btnSupplierItemPrice":
          this.$refs.refSupplierItemPriceDialog.dialogIsShow = true;
          this.$refs.refSupplierItemPriceDialog.modelVal.txtSupplierPK = this.modelMaster.SUPPLIER_PK;
          this.$refs.refSupplierItemPriceDialog.modelVal.txtSupplierNM = this.modelMaster.SUPPLIER_NAME;
          break;
        case "btnStock":
          //  if (this.modelMaster.TAC_ABBUDGET_PK != "") {
          this.$refs.refCurrentStockDialog.dialogIsShow = true;
          //    this.$refs.refCurrentStockDialog.gw_Wh.value = this.modelMaster.TAC_ABBUDGET_PK;
          //   this.$refs.refCurrentStockDialog.gw_Wh.disabled = true;
          this.$refs.refCurrentStockDialog.gw_StockDate.disabled = true;
          this.$refs.refCurrentStockDialog.dataGrid1 = [];
          this.$refs.refCurrentStockDialog.dataGrid2 = [];
          // } else {
          //   this.$refs.alertDialog.showAlert(
          //     "error",
          //     "Error Occurs",
          //     "Please Select warehouse out first!"
          //   );
          // }

          /*this.dataGrid2.unshift({
              _rowstatus: 'INSERT', PK: "", SEQ: (this.dataGrid2.length+1)
            })*/
          break;
        case "btnSaveDetail":
          this.objClick = "btnSaveDetail";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_save"));
          break;
        case "btnSearDetail":
          this.DSO_LG_5040075_2("select");
          //debugger;
          //this.searchDetail(this.modelMaster.PK);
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
          }
          break;
      }
    },

    onChangeField(obj) {
      switch (obj) {
        case "lstCompanySearch":
          this.LG_SEL_3010030_BUDGET_BY_EMP();
          break;
      }
    },

    callBackLogisticCode(objData) {},

    callBackFreeItem(objData) {
      if (objData) {
        objData.forEach((item) => {
          let insertRow = {};
          insertRow.PK = this._uniqueID();
          insertRow.SEQ = this.$refs.grdDetail.getDataSource().length + 1;
          insertRow.TLG_IT_ITEM_PK = item.TLG_IT_ITEM_PK;
          insertRow.ITEM_CODE = item.ITEM_CODE;
          insertRow.ITEM_NAME = item.ITEM_NAME;
          insertRow.PR_SPECIFICATION = "";
          insertRow.REQ_QTY = 1;
          insertRow.REQ_UOM = item.UOM;
          insertRow.UNIT_PRICE = 0;
          insertRow.ITEM_AMOUNT = 0;
          insertRow.TAX_RATE = 0;
          insertRow.TAX_AMOUNT = 0;
          insertRow.TOTAL_AMOUNT = 0;
          insertRow.ETD_FROM = this.modelMaster.ETD_FROM;
          insertRow.ETD_TO = this.modelMaster.ETD_TO;
          insertRow.PR_STOCK_QTY = 0;
          insertRow.PR_EXPECT_QTY = 0;
          insertRow.DEPT_NAME = "";
          insertRow.AC_NM = "";
          insertRow.TAC_ABACCTCODE_PK = "";
          insertRow.PL_NM = this.modelMaster.PL_NM;
          insertRow.TAC_ABPL_PK = this.modelMaster.TLG_CO_COST_CENTER_PK;

          let tmp = JSON.parse(this.selectedBudget);

          insertRow.BUDGET_NM = tmp.TEXT;
          insertRow.TAC_ABBUDGET_PK = tmp.PK;
          insertRow.DESCRIPTION = "";
          insertRow.TLG_PO_PR_M_PK = this.modelMaster.PK;

          this.$refs.grdDetail.addRowStruct(insertRow);

        });
      }
    },
    returnSupplierItemPriceDialog(objData) {
      if (objData) {
        objData.forEach((item) => {
          let insertRow = {};
          insertRow.PK = this._uniqueID();
          insertRow.SEQ = this.$refs.grdDetail.getDataSource().length + 1;
          insertRow.TLG_IT_ITEM_PK = item.TLG_IT_ITEM_PK;
          insertRow.ITEM_CODE = item.ITEM_CODE;
          insertRow.ITEM_NAME = item.ITEM_NAME;
          insertRow.PR_SPECIFICATION = "";
          insertRow.REQ_QTY = 1;
          insertRow.REQ_UOM = item.UOM;
          insertRow.UNIT_PRICE = 0;
          insertRow.ITEM_AMOUNT = 0;
          insertRow.TAX_RATE = 0;
          insertRow.TAX_AMOUNT = 0;
          insertRow.TOTAL_AMOUNT = 0;
          insertRow.ETD_FROM = this.modelMaster.ETD_FROM;
          insertRow.ETD_TO = this.modelMaster.ETD_TO;
          insertRow.PR_STOCK_QTY = 0;
          insertRow.PR_EXPECT_QTY = 0;
          insertRow.DEPT_NAME = "";
          insertRow.AC_NM = "";
          insertRow.TAC_ABACCTCODE_PK = "";
          insertRow.PL_NM = this.modelMaster.PL_NM;
          insertRow.TAC_ABPL_PK = this.modelMaster.TLG_CO_COST_CENTER_PK;

          let tmp = JSON.parse(this.selectedBudget);

          insertRow.BUDGET_NM = tmp.TEXT;
          insertRow.TAC_ABBUDGET_PK = tmp.PK;
          insertRow.DESCRIPTION = "";
          insertRow.TLG_PO_PR_M_PK = this.modelMaster.PK;

          this.$refs.grdDetail.addRowStruct(insertRow);

        });
      }
    },
    callBackCurrentStock(objData) {
      if (objData) {
        objData.forEach((item) => {
          let insertRow = {};
          insertRow.PK = this._uniqueID();
          insertRow.SEQ = this.$refs.grdDetail.getDataSource().length + 1;
          insertRow.TLG_IT_ITEM_PK = item.TLG_IT_ITEM_PK;
          insertRow.ITEM_CODE = item.ITEM_CODE;
          insertRow.ITEM_NAME = item.ITEM_NAME;
          insertRow.PR_SPECIFICATION = "";
          insertRow.REQ_QTY = 1;
          insertRow.REQ_UOM = item.UOM;
          insertRow.UNIT_PRICE = 0;
          insertRow.ITEM_AMOUNT = 0;
          insertRow.TAX_RATE = 0;
          insertRow.TAX_AMOUNT = 0;
          insertRow.TOTAL_AMOUNT = 0;
          insertRow.ETD_FROM = this.modelMaster.ETD_FROM;
          insertRow.ETD_TO = this.modelMaster.ETD_TO;
          insertRow.PR_STOCK_QTY = item.STOCK_QTY;
          insertRow.PR_EXPECT_QTY = 0;
          insertRow.DEPT_NAME = "";
          insertRow.AC_NM = "";
          insertRow.TAC_ABACCTCODE_PK = "";
          insertRow.PL_NM = this.modelMaster.PL_NM;
          insertRow.TAC_ABPL_PK = this.modelMaster.TLG_CO_COST_CENTER_PK;

          let tmp = JSON.parse(this.selectedBudget);

          insertRow.BUDGET_NM = tmp.TEXT;
          insertRow.TAC_ABBUDGET_PK = tmp.PK;
          insertRow.DESCRIPTION = "";
          insertRow.TLG_PO_PR_M_PK = this.modelMaster.PK;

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
    callBackLocation(objData) {
      if (objData) {
        switch (this.objClick) {
          case "grdDetail_Cell_LOC_IN":
            this.$refs.grdDetail.instance.cellValue(
              this.cellDblClickgrdDetail.rowIndex,
              "TLG_IN_WHLOC_PK",
              objData.TLG_IN_WHLOC_PK
            );
            this.$refs.grdDetail.instance.cellValue(
              this.cellDblClickgrdDetail.rowIndex,
              "LOC_ID",
              objData.LOC_NAME
            );
            this.$refs.grdDetail.instance.saveEditData();
            break;
        }
      }
    },

    async LG_LST_5040075(_param) {
      const dso = {
        type: "list",
        selpro: "LG_LST_5040075",
        para: _param,
      };
      switch (_param[0]) {
        case "COMPANY":
          this.dataList.lstCompany = await this._dsoCall(dso, "select", false);
          //this.dataList.lstCompany.unshift({ CODEKEY: "", CODEDESC: "" });
          if (this.dataList.lstCompany.length > 0) {
            this.modelSearch.P_TCO_COMPANY_PK = this.dataList.lstCompany[0][
              "CODEKEY"
            ];
          }
          this.onChangeField("lstCompanySearch");
          break;

        case "SLIPTYPE":
          this.dataList.lstSlipType.length = 0;
          this.dataList.lstSlipType = await this._dsoCall(dso, "select", false);
          this.dataList.lstSlipType.unshift({
            CODEKEY: "",
            CODEDESC: ""
          });
          if (this.dataList.lstSlipType.length > 0) {
            this.modelMaster.SLIP_TYPE = this.dataList.lstSlipType[0].CODEKEY;
          }
          if (this.isLoadData == "1") {
            this.isLoadData = "0";
            this.DSO_LG_5040075_1("select");
            this.DSO_LG_5040075_2("select");
          }
          break;

        case "COST_CENTER":
          this.dataList.lstCostCenter = await this._dsoCall( dso, "select", false );
          this.dataList.lstCostCenter.unshift({ CODEKEY: "", CODEDESC: "" });
          if (this.dataList.lstCostCenter.length > 0) {
            this.modelMaster.TLG_CO_COST_CENTER_PK = this.dataList.lstCostCenter[0].CODEKEY;
          }
          break;
      }
    },

    async data_sel_tac_abbudget_by_emp() {
      const dso = {
        type: "list",
        selpro: "SP_GET_TAC_ABBUDGET_BY_EMP2_GSF20",
        para: [this.modelMaster.REQUESTER_PK, this.user.PK, ''],
      };

      this.dataList.lstDept = await this._dsoCall(dso, "select", false);
    },

    async onReport(PK, report_type) {
      let p_param = [PK];
      let report_no = "01";
      let report_path = "";
      let report_name = "";
      let excel = [];
			let reportTemplate = 'rpt_3010030_01'
			switch (this.typeSite) {
				case 'LGL':
					reportTemplate = 'rpt_3010030_01_LGL'
					break;
			
				default:
					break;
			}
      switch (report_no) {
        case "01": {
          report_path = `report/30/10/${reportTemplate}.xlsx`;
          report_name = "rpt_3010030_01." + report_type;
          excel = [
            //sheet1
            {
              sheet: 1,
              insertRange: [{ range: "A1:T3", proc: "LG_RPT_COMPANY_INFO_02", params: [this.modelMaster.TCO_COMPANY_PK], imageColumns: ["COM_PIC"] },
                { range: "A5:I16", proc: "LG_RPT_3010030_1", params: [...p_param] }, //header
              ],
              insertRows: [{ startRow: 12, proc: "LG_RPT_3010030_2", params: [...p_param], }],
            },
          ];
          break;
        }
        default:
          report_path = "";
          break;
      }
      if (!report_path) {
        this.showNotification( "danger", this.$t("please_select_report"), "", 4000 );
        return;
      }
      const res = await this.$axios.$get('/dso/makereport', {
        responseType: "blob",
        params: {
          template: report_path,
          excel: JSON.stringify(excel),
          convert: report_type
        }
      });
      if (res) {
        this._ExcelSaveAs(res, report_name);
      } else {
        this.showNotification( "danger", this.$t("fail_to_export_report"), "", 4000 );
      }
    },
  },
};
</script>

<style>
.btn { min-width: 100px; min-height: 30px; max-width: 100px; max-height: 30px; }
</style>
