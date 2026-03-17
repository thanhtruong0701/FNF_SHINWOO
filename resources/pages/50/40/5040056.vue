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
            <BaseSelect :label="$t('out_warehouse')" v-model="modelSearch.P_WH_PK" :lstData="dataList.lstExcWHSearch" item-text="TEXT" item-value="PK" />
          </v-col>
        </v-row>

        <v-row align="center" justify="space-between" class="pt-0">
          <v-col md="8" class="pt-0">
            <BaseInput :label="$t('search_no')" v-model="modelSearch.P_SEARCH_NO" />
          </v-col>
          <v-col md="4" class="pt-0">
            <BaseCheckbox :label="$t('user_yn')" true-value="Y" false-value="N" v-model="modelSearch.P_EMP_YN" />
          </v-col>
        </v-row>

        <v-row>
          <v-col md="12" class="pt-0">
            <DataGridView column-resizing-mode="widget" ref="grdSearch" sel_procedure="LG_SEL_5040056_NOCACHE" upd_procedure="" select_mode="Single" :auto_load="false" :max_height="limitHeightGrd1" @cellClick="onCellClickGrdSearch" :filter_paras="[ modelSearch.P_WH_PK, modelSearch.P_SEARCH_NO, modelSearch.P_FROM_DT, modelSearch.P_TO_DT, modelSearch.P_EMP_PK, modelSearch.P_EMP_YN, modelSearch.P_COMPANY_PK, modelSearch.P_USER_PK, ]" :update_paras="[]" :header="headerSearch" />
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
          <v-col md="2" class="pt-0"> </v-col>
        </v-row>

        <v-row align="center" justify="space-between" class="pt-0">
          <v-col md="6" class="pt-0">
            <BaseInput :label="$t('ref_no')" v-model="modelMaster.REF_NO" />
          </v-col>
          <v-col md="6" class="pt-0">
            <BaseInput :label="$t('charger_name')" v-model="modelMaster.CHARGER_NM" readonly />
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" class="pt-0">
          <v-col md="6" class="pt-0">
            <BaseSelect :label="$t('exc_warehouse')" v-model="modelMaster.EX_WH_PK" :lstData="dataList.lstExcWHEntry" item-text="TEXT" item-value="PK" />
          </v-col>
          <v-col md="6" class="pt-0">
            <BaseInput :label="$t('exc_pl_name')" v-model="modelMaster.EX_PL_NM" readonly>
              <template v-slot:append>
                <BaseButton icon_type="find" onlyIcon @onclick="onClickLabel('EX_PL_NM')" />
                <BaseButton icon_type="clear" onlyIcon @onclick="
                      (modelMaster.EX_PL_PK = ''), (modelMaster.EX_PL_NM = '')
                    " />
              </template>
            </BaseInput>
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" class="pt-0">
          <v-col md="12" class="pt-0">
            <BaseInput :label="$t('remark')" v-model="modelMaster.DESCRIPTION" />
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" class="pt-0">
          <v-col md="2" class="pt-0" align="left">
            <v-row justify="begin" class="mr-1">
              <BaseButton btn_type="icon" :icon_type="isShowLeft ? 'left' : 'right'" :btn_text="isShowLeft ? $t('collapse') : $t('expand')" :disabled="isProcessing" @onclick="onShowLeft" />
              <BaseButton btn_type="icon" :icon_type="isShowHideCols ? 'eye_on' : 'eye_off'" :btn_text="isShowHideCols ? $t('hide_cols') : $t('show_cols')" :disabled="isProcessing" @onclick="onShowHideCols" v-show="false" />
            </v-row>
          </v-col>

          <v-col md="2" class="pt-0">
            <BaseInput :label="$t('total_req_qty')" v-model="modelMaster.TOTAL_OUT_QTY" number="0" readonly />
          </v-col>

          <v-col md="8" class="pt-0">
            <v-row justify="end" class="mr-1">
              <BaseButton icon_type="new" :btn_text="$t('stock')" :disabled="isProcessing" @onclick="onClickButton('btnAddStock')" />
              <BaseButton icon_type="new" :btn_text="$t('free_item')" v-show="false" :disabled="isProcessing" @onclick="onClickButton('btnAddFreeItem')" />
              <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onClickButton('btnDeleteDetail')" />
              <BaseButton icon_type="undelete" :btn_text="$t('undelete')" :disabled="isProcessing" @onclick="onClickButton('btnUnDeleteDetail')" />
            </v-row>
          </v-col>
        </v-row>
        <v-row align="center" justify="center">
          <v-col md="12" class="pt-0">
            <DataGridView column-resizing-mode="widget" ref="grdDetail" sel_procedure="LG_SEL_5040056_2_NOCACHE" upd_procedure="LG_UPD_5040056_2" select_mode="MultipleHideBox" :auto_load="false" :max_height="limitHeightGrd2" @row-updated="onCheckUpdated" @setDataSource="onAfterLoad" @cellDblClick="onCellDbClick" :filter_paras="[modelMaster.PK]" :update_paras="['PK', 'SEQ', 'REF_NO', 'OUT_ITEM_PK', 'OUT_ITEM_CODE', 'OUT_ITEM_NAME', 'EX_ITEM_PK', 'EX_ITEM_CODE', 'EX_ITEM_NAME', 'OUT_QTY', 'OUT_UOM', 'EX_QTY', 'EX_UOM', 'NULL_01', 'NULL_02', 'OUT_LOT_NO', 'OUT_PO_NO', 'OUT_GRADE', 'REQ_LOC_NAME', 'EX_LOT_NO', 'EX_PO_NO', 'EX_GRADE', 'EX_LOC_NAME', 'DESCRIPTION', 'TLG_ST_EXCHANGE_M_PK', 'TLG_IN_WHLOC_PK', 'EX_IN_WHLOC_PK', 'OUT_SALEORDER_M_PK', 'EX_SALEORDER_M_PK', 'OUT_REF_QTY', 'OUT_REF_UOM', 'OUT_REF_QTY_2', 'OUT_REF_UOM_2', 'EX_REF_QTY', 'EX_REF_UOM', 'EX_REF_QTY_2', 'EX_REF_UOM_2','EX_EXPIRE_DATE_1', 'EX_FREE_QTY_01', 'EX_FREE_QTY_02', 'EX_FREE_QTY_03', 'EX_FREE_CODE_01', 'EX_FREE_CODE_02', 'EX_FREE_CODE_03', 'EX_FREE_DATE_01', 'EX_FREE_DATE_02', 'EX_FREE_DATE_03', 'OUT_EXPIRE_DATE_1', 'OUT_FREE_QTY_01', 'OUT_FREE_QTY_02', 'OUT_FREE_QTY_03', 'OUT_FREE_CODE_01', 'OUT_FREE_CODE_02', 'OUT_FREE_CODE_03', 'OUT_FREE_DATE_01', 'OUT_FREE_DATE_02', 'OUT_FREE_DATE_03',
                ]" :header="headerDetail" />
          </v-col>
        </v-row>
      </v-card>
    </v-col>
  </v-row>

  <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
  <alert-dialog ref="alertDialog"></alert-dialog>

  <currentstockdialog ref="refCurrentStockDialog" @callBackData="callBackCurrentStock"></currentstockdialog>
  <freeitemdialog ref="refFreeItemDialog" @callBackData="callBackFreeItem"></freeitemdialog>
  <warehouselocationdialog ref="refWHLoc" @callBackData="callBackLocation" />

  <costcenterdialog ref="refPLCenter" @returnData="callBackPLCenter"></costcenterdialog>
  <itemlogisticdialog ref="refItemLogisticDialog" @callBackData="callBackItemLogistic" />
  <pologisticdialog ref="refPOLogisticDialog" @callBackData="callBackPOLogistic" />
</v-container>
</template>

<script>
import moment from "moment";
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import currentstockdialog from "@/components/dialog/CurrentStockDialog_v2";
import costcenterdialog from "@/components/dialog/CostCenterDialog";
import freeitemdialog from "@/components/dialog/FreeItemDialog";
import warehouselocationdialog from "@/components/dialog/WarehouseLocationDialog";

import itemlogisticdialog from "@/components/dialog/ItemLogisticDialog";
import pologisticdialog from "@/components/dialog/POLogisticDialog";

export default {
  layout: "default",
  middleware: "user",

  components: {
    ConfirmDialog,
    AlertDialog,
    currentstockdialog,
    costcenterdialog,
    freeitemdialog,
    warehouselocationdialog,
    itemlogisticdialog,
    pologisticdialog,
  },

  data: () => ({
    headerSearch: [],
    headerDetail: [],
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
      lstExcWHSearch: [],
      lstExcWHEntry: [],
      lstGrade: [],
    },
    modelSearch: {
      P_WH_PK: "",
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
      EX_WH_PK: "",
      EX_PL_PK: "",
      EX_PL_NM: "",
      REF_NO: "",
      DESCRIPTION: "",
      INPUT_DATE: "",
      INPUT_HOUR: "",
      TCO_COMPANY_PK: "",
      STATUS_CODE: "",
      TOTAL_OUT_QTY: "0",
      TOTAL_EX_QTY: "0",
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

  computed: {
    limitHeightGrd1() {
      return this.windowHeight * 0.67;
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
        ...this.$store.getters["auth/cwCommonParam"]
      };
    },
  },

  methods: {
    initHeader(){
      this.headerSearch = [
        { dataField: 'PK', caption: this.$t('pk'), allowEditing: false, visible: false, }, 
        { dataField: 'STATUS', caption: this.$t('status'), allowEditing: false, }, 
        { dataField: 'SLIP_NO', caption: this.$t('slip_no'), allowEditing: false, }, 
        { dataField: 'SLIP_DATE', caption: this.$t('date'), allowEditing: false, dataType: 'date', }, 
        { dataField: 'REF_NO', caption: this.$t('ref_no'), allowEditing: false, }, 
        { dataField: 'COMPANY_NAME', caption: this.$t('company'), allowEditing: false, },
      ]
      this.headerDetail = [
        { dataField: 'PK', caption: 'pk', allowEditing: false, visible: false, }, 
        { dataField: 'SEQ', caption: this.$t('seq'), allowEditing: false, }, 
        { dataField: 'REF_NO', caption: this.$t('ref_no'), allowEditing: true, }, 
        { 
          caption: this.$t('out_information'), alignment: 'center', 
          columns: [ 
            { dataField: 'OUT_ITEM_PK', caption: '_req_item_pk', allowEditing: false, visible: false, }, 
            { dataField: 'OUT_ITEM_CODE', caption: this.$t('req_item_code'), allowEditing: false, }, 
            { dataField: 'OUT_ITEM_NAME', caption: this.$t('req_item_name'), allowEditing: false, }, 
            { dataField: 'OUT_QTY', caption: this.$t('req_qty'), allowEditing: true, formatFloat: 2, }, 
            { dataField: 'OUT_UOM', caption: this.$t('req_uom'), allowEditing: false, }, 
            { dataField: 'OUT_REF_QTY', caption: this.$t('ref_qty'), allowEditing: true, formatFloat: 0, visible: this.cwCommonParam.SHOW_REF_QTY == 'Y', }, 
            { dataField: 'OUT_REF_UOM', caption: this.$t('ref_uom'), allowEditing: false, visible: this.cwCommonParam.SHOW_REF_QTY == 'Y', }, 
            { dataField: 'OUT_REF_QTY_2', caption: this.$t('ref_qty_2'), allowEditing: true, formatFloat: 0, visible: this.cwCommonParam.SHOW_REF_QTY_2 == 'Y', }, 
            { dataField: 'OUT_REF_UOM_2', caption: this.$t('ref_uom_2'), allowEditing: false, visible: this.cwCommonParam.SHOW_REF_QTY_2 == 'Y', }, 
            { dataField: 'OUT_LOT_NO', caption: this.$t('lot_no'), allowEditing: false, }, 
            { dataField: 'OUT_PO_NO', caption: this.$t('po_no'), allowEditing: false, }, 
            { dataField: 'OUT_GRADE', caption: this.$t('grade'), allowEditing: false, }, 
            { dataField: 'REQ_LOC_NAME', caption: this.$t('location'), allowEditing: false, }, 
            { dataField: 'OUT_EXPIRE_DATE_1', caption: this.$t('out_expire_date'), allowEditing: true, dataType: 'date', visible: this.cwCommonParam.SHOW_EXPIRE_DATE == 'Y', }, 
            { dataField: 'OUT_FREE_QTY_01', caption: this.cwCommonParam.COL1_CAP, allowEditing: true, dataType: this.cwCommonParam.COL1_TYPE, formatFloat: this.cwCommonParam.COL1_NUMBER, visible: this.cwCommonParam.COL1_SHOW == 'Y', }, 
            { dataField: 'OUT_FREE_QTY_02', caption: this.cwCommonParam.COL2_CAP, allowEditing: true, dataType: this.cwCommonParam.COL2_TYPE, formatFloat: this.cwCommonParam.COL2_NUMBER, visible: this.cwCommonParam.COL2_SHOW == 'Y', }, 
            { dataField: 'OUT_FREE_QTY_03', caption: this.cwCommonParam.COL3_CAP, allowEditing: true, dataType: this.cwCommonParam.COL3_TYPE, formatFloat: this.cwCommonParam.COL3_NUMBER, visible: this.cwCommonParam.COL3_SHOW == 'Y', }, 
            { dataField: 'OUT_FREE_CODE_01', caption: this.cwCommonParam.COL4_CAP, allowEditing: true, dataType: this.cwCommonParam.COL4_TYPE, visible: this.cwCommonParam.COL4_SHOW == 'Y', }, 
            { dataField: 'OUT_FREE_CODE_02', caption: this.cwCommonParam.COL5_CAP, allowEditing: true, dataType: this.cwCommonParam.COL5_TYPE, visible: this.cwCommonParam.COL5_SHOW == 'Y', }, 
            { dataField: 'OUT_FREE_CODE_03', caption: this.cwCommonParam.COL6_CAP, allowEditing: true, dataType: this.cwCommonParam.COL6_TYPE, visible: this.cwCommonParam.COL6_SHOW == 'Y', }, 
            { dataField: 'OUT_FREE_DATE_01', caption: this.cwCommonParam.COL7_CAP, allowEditing: true, dataType: this.cwCommonParam.COL7_TYPE, visible: this.cwCommonParam.COL7_SHOW == 'Y', }, 
            { dataField: 'OUT_FREE_DATE_02', caption: this.cwCommonParam.COL8_CAP, allowEditing: true, dataType: this.cwCommonParam.COL8_TYPE, visible: this.cwCommonParam.COL8_SHOW == 'Y', }, 
            { dataField: 'OUT_FREE_DATE_03', caption: this.cwCommonParam.COL9_CAP, allowEditing: true, dataType: this.cwCommonParam.COL9_TYPE, visible: this.cwCommonParam.COL9_SHOW == 'Y', },
          ], 
        }, 
        { 
          caption: this.$t('exchange_information'), alignment: 'center',
          columns: [ 
            { dataField: 'EX_ITEM_PK', caption: '_trans_item_pk', allowEditing: false, visible: false, }, 
            { dataField: 'EX_ITEM_CODE', caption: this.$t('trans_item_code'), allowEditing: false, }, 
            { dataField: 'EX_ITEM_NAME', caption: this.$t('trans_item_name'), allowEditing: false, }, 
            { dataField: 'EX_QTY', caption: this.$t('qty'), allowEditing: true, formatFloat: 2, }, 
            { dataField: 'EX_UOM', caption: this.$t('uom'), allowEditing: false, }, 
            { dataField: 'EX_REF_QTY', caption: this.$t('ref_qty'), allowEditing: true, formatFloat: 0, visible: this.cwCommonParam.SHOW_REF_QTY == 'Y', }, 
            { dataField: 'EX_REF_UOM', caption: this.$t('ref_uom'), allowEditing: false, visible: this.cwCommonParam.SHOW_REF_QTY == 'Y', }, 
            { dataField: 'EX_REF_QTY_2', caption: this.$t('ref_qty_2'), allowEditing: true, formatFloat: 0, visible: this.cwCommonParam.SHOW_REF_QTY_2 == 'Y', }, 
            { dataField: 'EX_REF_UOM_2', caption: this.$t('ref_uom_2'), allowEditing: false, visible: this.cwCommonParam.SHOW_REF_QTY_2 == 'Y', }, 
            { dataField: 'EX_LOT_NO', caption: this.$t('lot_no'), allowEditing: true, }, 
            { dataField: 'EX_PO_NO', caption: this.$t('po_no'), allowEditing: false, }, 
            { dataField: 'EX_GRADE', caption: this.$t('grade'), allowEditing: true, lookup: { dataSource: this.dataList.lstGrade, displayExpr: 'NAME', valueExpr: 'CODE', }, }, 
            { dataField: 'EX_LOC_NAME', caption: this.$t('location'), allowEditing: false, }, 
            { dataField: 'EX_EXPIRE_DATE_1', caption: this.$t('ex_expire_date'), allowEditing: true, dataType: 'date', visible: this.cwCommonParam.SHOW_EXPIRE_DATE == 'Y', }, 
            { dataField: 'EX_FREE_QTY_01', caption: this.cwCommonParam.COL1_CAP, allowEditing: true, dataType: this.cwCommonParam.COL1_TYPE, formatFloat: this.cwCommonParam.COL1_NUMBER, visible: this.cwCommonParam.COL1_SHOW == 'Y', }, 
            { dataField: 'EX_FREE_QTY_02', caption: this.cwCommonParam.COL2_CAP, allowEditing: true, dataType: this.cwCommonParam.COL2_TYPE, formatFloat: this.cwCommonParam.COL2_NUMBER, visible: this.cwCommonParam.COL2_SHOW == 'Y', }, 
            { dataField: 'EX_FREE_QTY_03', caption: this.cwCommonParam.COL3_CAP, allowEditing: true, dataType: this.cwCommonParam.COL3_TYPE, formatFloat: this.cwCommonParam.COL3_NUMBER, visible: this.cwCommonParam.COL3_SHOW == 'Y', }, 
            { dataField: 'EX_FREE_CODE_01', caption: this.cwCommonParam.COL4_CAP, allowEditing: true, dataType: this.cwCommonParam.COL4_TYPE, visible: this.cwCommonParam.COL4_SHOW == 'Y', }, 
            { dataField: 'EX_FREE_CODE_02', caption: this.cwCommonParam.COL5_CAP, allowEditing: true, dataType: this.cwCommonParam.COL5_TYPE, visible: this.cwCommonParam.COL5_SHOW == 'Y', }, 
            { dataField: 'EX_FREE_CODE_03', caption: this.cwCommonParam.COL6_CAP, allowEditing: true, dataType: this.cwCommonParam.COL6_TYPE, visible: this.cwCommonParam.COL6_SHOW == 'Y', }, 
            { dataField: 'EX_FREE_DATE_01', caption: this.cwCommonParam.COL7_CAP, allowEditing: true, dataType: this.cwCommonParam.COL7_TYPE, visible: this.cwCommonParam.COL7_SHOW == 'Y', }, 
            { dataField: 'EX_FREE_DATE_02', caption: this.cwCommonParam.COL8_CAP, allowEditing: true, dataType: this.cwCommonParam.COL8_TYPE, visible: this.cwCommonParam.COL8_SHOW == 'Y', }, 
            { dataField: 'EX_FREE_DATE_03', caption: this.cwCommonParam.COL9_CAP, allowEditing: true, dataType: this.cwCommonParam.COL9_TYPE, visible: this.cwCommonParam.COL9_SHOW == 'Y', },
          ],
        },
        { dataField: 'DESCRIPTION', caption: this.$t('remark'), allowEditing: true, }, 
        { dataField: 'TLG_ST_EXCHANGE_M_PK', caption: 'TLG_ST_EXCHANGE_M_PK', allowEditing: false, visible: false, }, 
        { dataField: 'TLG_IN_WHLOC_PK', caption: 'TLG_IN_WHLOC_PK', allowEditing: false, visible: false, }, 
        { dataField: 'EX_IN_WHLOC_PK', caption: 'EX_IN_WHLOC_PK', allowEditing: false, visible: false, }, 
        { dataField: 'OUT_SALEORDER_M_PK', caption: 'OUT_SALEORDER_M_PK', allowEditing: false, visible: false, }, 
        { dataField: 'EX_SALEORDER_M_PK', caption: 'EX_SALEORDER_M_PK', allowEditing: false, visible: false, },
      ]
    },
    //==================================================================================
    async onBodyInit() {
      this.modelSearch.P_EMP_PK = this.user.THR_ABEMP_PK;
      this.modelSearch.P_USER_PK = this.user.PK;
      this.dataList.lstCompany = await this._getCompanyByUser2(this.user.PK);

      let lstCommoncode = await this._getCommonCode2(
        ["LGPC0071", "LGIN0310"],
        this.user.TCO_COMPANY_PK
      );
      this.dataList.lstGrade = lstCommoncode[0];
      let result = lstCommoncode[1];
      this.FROM_HOUR = result[0].VAL1;
      this.TO_HOUR = result[0].VAL2;
      this.DAYS = result[0].NUM1;

      this.onAddNew_Master();
    },

    async getOUTWH() {
      this.dataList.lstExcWHSearch = await this._getWarehouseLG( "", this.user.PK, "FROM_WH", "", this.modelSearch.P_COMPANY_PK );
      this.dataList.lstExcWHEntry = [...this.dataList.lstExcWHSearch];
      this.dataList.lstExcWHSearch.unshift({ PK: "", TEXT: "" });
    },

    onChangeField(obj) {
      switch (obj) {
        case "lstCompanySearch":
          this.$refs.grdSearch.Clear();
          this.getOUTWH();
          this.onAddNew_Master();
          break;
      }
    },

    onAfterLoad() {
      //this.modelOthers.ITEMS = this.$refs.grdDetail.getDataSource().length;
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
      this.modelMaster.PK = _event.data.PK;
      this.onUpdMaster("select");
    },

    onCellDbClick(_event) {
      this.cellDblClickgrdDetail = _event;
      this.multiSelectMode = false;
      switch (_event.column.dataField) {
        case "EX_LOC_NAME":
          this.$refs.refWHLoc.dialogIsShow = true;
          this.$refs.refWHLoc.gw_WarehousePK.value = this.modelMaster.EX_WH_PK;
          this.objClick = "POP_WHLOC_IN";
          break;
        case "EX_ITEM_CODE":
        case "EX_ITEM_NAME":
          this.objClick = "EX_ITEM";
          this.$refs.refItemLogisticDialog.dialogIsShow = true;
          this.$refs.refItemLogisticDialog.gw_GroupType.value = "||Y|Y||";
          break;
        case "EX_PO_NO":
          this.objClick = "EX_PO_NO";
          this.$refs.refPOLogisticDialog.dialogIsShow = true;
          break;
      }
    },

    onClickLabel(obj) {
      if (this.isPopYN) {
        return;
      }
      this.objClick = obj;
      switch (obj) {
        case "EX_PL_NM":
          this.$refs.refPLCenter.companyPK = this.modelSearch.P_COMPANY_PK;
          this.$refs.refPLCenter.dialogIsShow = true;
          break;
      }
    },

    callBackLogisticCode(obj) {},

    callBackPLCenter(objData) {
      if (objData) {
        switch (this.objClick) {
          case "EX_PL_NM":
            this.modelMaster.EX_PL_PK = objData.PK;
            this.modelMaster.EX_PL_NM = objData.CODE + " - " + objData.NAME;
            break;
        }
      }
    },

    callBackLocation(item) {
      if (item) {
        if (this.objClick == "POP_WHLOC_IN") {
          this.$refs.grdDetail.setCellValue(
            "EX_IN_WHLOC_PK",
            item.TLG_IN_WHLOC_PK,
            this.cellDblClickgrdDetail.data.PK
          );
          this.$refs.grdDetail.setCellValue(
            "EX_LOC_NAME",
            item.LOC_NAME,
            this.cellDblClickgrdDetail.data.PK
          );
        }
      }
    },
    callBackItemLogistic(item) {
      if (item) {
        this.$refs.grdDetail.setCellValue( "EX_ITEM_PK", item.PK, this.cellDblClickgrdDetail.data.PK );
        this.$refs.grdDetail.setCellValue( "EX_ITEM_CODE", item.ITEM_CODE, this.cellDblClickgrdDetail.data.PK );
        this.$refs.grdDetail.setCellValue( "EX_ITEM_NAME", item.ITEM_NAME, this.cellDblClickgrdDetail.data.PK );
      }
    },
    callBackPOLogistic(item) {
      if (item) {
        this.$refs.grdDetail.setCellValue( "EX_SALEORDER_M_PK", item.PK, this.cellDblClickgrdDetail.data.PK );
        this.$refs.grdDetail.setCellValue( "EX_PO_NO", item.PO_NO, this.cellDblClickgrdDetail.data.PK );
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

        case "btnAddStock":
          if (this.modelMaster.EX_WH_PK != "") {
            this.$refs.refCurrentStockDialog.dialogIsShow = true;
            this.$refs.refCurrentStockDialog.gw_Wh.value =
              this.modelMaster.EX_WH_PK;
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
        updpro: "LG_PRO_5040056",
        para: [this.modelMaster.PK],
      };
      let row = await this._dsoCall(dso, action, false);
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
      // this.modelMaster.EX_WH_PK = "";
      this.modelMaster.EX_PL_PK = "";
      this.modelMaster.EX_PL_NM = "";
      this.modelMaster.REF_NO = "";
      this.modelMaster.DESCRIPTION = "";
      this.modelMaster.INPUT_DATE = this._CurrentDate("");
      this.modelMaster.INPUT_HOUR = this.GetDateTimeCurrent();
      this.modelMaster.TCO_COMPANY_PK = this.modelSearch.P_COMPANY_PK;
      this.modelMaster.STATUS_CODE = "0";
      this.modelMaster.TOTAL_OUT_QTY = "0";
      try {
        this.$refs.grdDetail.Clear();
      } catch {}
    },

    async onUpdMaster(p_action) {
      let v_masterPK = this.modelMaster.PK;
      this.modelMaster._rowstatus = p_action.toString().toUpperCase();
      const dso = {
        type: "control",
        selpro: "LG_SEL_5040056_1_NOCACHE",
        updpro: "LG_UPD_5040056_1",
        para: [this.modelMaster.PK],
        elname: [
          "_rowstatus",
          "PK",
          "SLIP_NO",
          "SLIP_DATE",
          "STATUS",
          "CHARGER_PK",
          "CHARGER_NM",
          "EX_WH_PK",
          "EX_PL_PK",
          "EX_PL_NM",
          "REF_NO",
          "DESCRIPTION",
          "INPUT_DATE",
          "INPUT_HOUR",
          "TCO_COMPANY_PK",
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
            ...rows
          };
          if (p_action == "update" || p_action == "insert") {
            let newPK = this.modelMaster.PK;
            this.$refs.grdDetail.setValueColumnIfNull(
              "TLG_ST_EXCHANGE_M_PK",
              newPK
            );
            this.$refs.grdDetail.saveData();
          } else if (p_action == "select") {
            this.$refs.grdDetail.loadData();
          }
        }
      }
    },

    callBackCurrentStock(objData) {
      if (objData) {
        objData.forEach((item) => {
          let insertRow = {};
          insertRow.PK = this._uniqueID();
          insertRow.SEQ = this.$refs.grdDetail.getDataSource().length + 1;
          insertRow.REF_NO = "";
          insertRow.OUT_ITEM_PK = item.TLG_IT_ITEM_PK;
          insertRow.OUT_ITEM_CODE = item.ITEM_CODE;
          insertRow.OUT_ITEM_NAME = item.ITEM_NAME;
          insertRow.EX_ITEM_PK = item.TLG_IT_ITEM_PK;
          insertRow.EX_ITEM_CODE = item.ITEM_CODE;
          insertRow.EX_ITEM_NAME = item.ITEM_NAME;
          insertRow.OUT_UOM = item.UOM;
          insertRow.OUT_QTY = item.STOCK_QTY;
          insertRow.EX_UOM = item.UOM;
          insertRow.EX_QTY = item.STOCK_QTY;

          insertRow.OUT_LOT_NO = item.LOT_NO;
          insertRow.OUT_PO_NO = item.PO_NO;
          insertRow.OUT_GRADE = item.GRADE;
          insertRow.REQ_LOC_NAME = item.LOC_NAME;

          insertRow.EX_LOT_NO = item.LOT_NO;
          insertRow.EX_PO_NO = item.PO_NO;
          insertRow.EX_GRADE = item.GRADE;
          insertRow.EX_LOC_NAME = item.LOC_NAME;

          insertRow.DESCRIPTION = "";
          insertRow.TLG_ST_EXCHANGE_M_PK = this.modelMaster.PK;

          insertRow.TLG_IN_WHLOC_PK = item.TLG_IN_WHLOC_PK;
          insertRow.EX_IN_WHLOC_PK = item.TLG_IN_WHLOC_PK;
          insertRow.OUT_SALEORDER_M_PK = item.TLG_SA_SALEORDER_M_PK;
          insertRow.EX_SALEORDER_M_PK = item.TLG_SA_SALEORDER_M_PK;

          insertRow.OUT_REF_QTY = item.REF_QTY;
          insertRow.OUT_REF_QTY_2 = item.REF_QTY_2;
          insertRow.OUT_REF_UOM = item.REF_UOM;
          insertRow.OUT_REF_UOM_2 = item.REF_UOM_2;

          insertRow.EX_REF_QTY = item.REF_QTY;
          insertRow.EX_REF_QTY_2 = item.REF_QTY_2;
          insertRow.EX_REF_UOM = item.REF_UOM;
          insertRow.EX_REF_UOM_2 = item.REF_UOM_2;
          insertRow.EX_EXPIRE_DATE_1 = item.EXPIRE_DATE_1;
          insertRow.OUT_EXPIRE_DATE_1 = item.EXPIRE_DATE_1;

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
          insertRow.OUT_ITEM_PK = item.TLG_IT_ITEM_PK;
          insertRow.OUT_ITEM_CODE = item.ITEM_CODE;
          insertRow.OUT_ITEM_NAME = item.ITEM_NAME;
          insertRow.EX_ITEM_PK = item.TLG_IT_ITEM_PK;
          insertRow.EX_ITEM_CODE = item.ITEM_CODE;
          insertRow.EX_ITEM_NAME = item.ITEM_NAME;
          insertRow.OUT_UOM = item.UOM;
          insertRow.EX_UOM = item.UOM;

          insertRow.OUT_QTY = 0;
          insertRow.EX_QTY = 0;

          insertRow.TLG_ST_EXCHANGE_M_PK = this.modelMaster.PK;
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
      if (col == "OUT_QTY" || col == "EX_QTY") {
        if (col == "OUT_QTY") {
          let dQuantiy = Number(item.OUT_QTY);
          if (dQuantiy < 0) {
            item.OUT_QTY = 0;
          }
        } else if (col == "EX_QTY") {
          let dQuantiy = Number(item.EX_QTY);
          if (dQuantiy < 0) {
            item.EX_QTY = 0;
          }
        }

        this.TotalAmount();
      }
    },
    //====================================================
    TotalAmount() {
      //---------CALCULATE AMOUNT----------------
      let sumQty1 = 0;
      let sumQty2 = 0;

      for (let i = 0; i < this.$refs.grdDetail.getDataSource().length; i++) {
        sumQty1 =
          sumQty1 + Number(this.$refs.grdDetail.getDataSource()[i].EX_QTY);
        sumQty2 =
          sumQty2 + Number(this.$refs.grdDetail.getDataSource()[i].OUT_QTY);
      }

      this.modelMaster.TOTAL_OUT_QTY = sumQty2;
      this.modelMaster.TOTAL_EX_QTY = sumQty1;
    },

    //====================================================

    /*NOTE: */
  },
};
</script>
