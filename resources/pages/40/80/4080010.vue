<template>
<v-container fluid class="pa-0" v-resize="onResize">
  <v-row no-gutters>
    <v-col cols="3" class="clsLeft pa-0">
      <v-card class="pa-2 pt-0">
        <v-row align="center" justify="space-between" class="pt-3">
          <v-col md="4" class="pt-0">
            <BaseDatePicker :label="$t('date_from')" v-model="modelSearch.P_FROM_DATE" start />
          </v-col>
          <v-col md="4" class="pt-0">
            <BaseDatePicker :label="$t('date_to')" v-model="modelSearch.P_TO_DATE" default />
          </v-col>

          <v-col md="4" class="pt-0">
            <div class="d-flex justify-center">
              <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" @onclick="onClickButton('btnSearch')" />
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
            <BaseSelect :label="$t('factory')" v-model="modelSearch.P_FACTORY" :lstData="dataList.lstFactory" item-text="TEXT" item-value="PK" @change="onChangeField('lstFactory')" />
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" class="pt-0">
          <v-col md="12" class="pt-0">
            <BaseSelect :label="$t('wh_name')" v-model="modelSearch.P_TLG_IN_WAREHOUSE_PK" :lstData="dataList.lstWH_Search" item-text="TEXT" item-value="PK" />
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" class="pt-0">
          <v-col md="12" class="pt-0">
            <BaseSelect :label="$t('line_name')" v-model="modelSearch.P_PB_LINE_PK" :lstData="dataList.lstLine_Search" item-text="TEXT" item-value="PK" />
          </v-col>
        </v-row>
        <v-row dense align="center" justify="space-between">
          <v-col md="12" class="pt-0">
            <BaseSelect :label="$t('shift')" v-model="modelSearch.P_WORK_SHIFT" :lstData="dataList.lstShift_Search" item-text="CODEDESC" item-value="CODEKEY" />
          </v-col>
        </v-row>

        <v-row dense align="center" justify="space-between">
          <v-col md="8" class="pt-0">
            <BaseInput :label="$t('slip_no_search')" v-model="modelSearch.P_SEARCH_NO" />
          </v-col>
          <v-col md="4" class="pt-0">
            <BaseCheckbox :label="$t('user_yn')" true-value="Y" false-value="N" v-model="modelSearch.P_USER_YN" />
          </v-col>
        </v-row>

        <v-row>
          <v-col md="12" class="pt-0">
            <DataGridView column-resizing-mode="widget" ref="grdSearch" sel_procedure="LG_SEL_4080010_SEARCH" upd_procedure="" select_mode="Single" :auto_load="false" :max_height="limitHeightGrd1" @cellClick="onCellClickGrdSearch" :filter_paras="[ modelSearch.P_FACTORY, modelSearch.P_FROM_DATE, modelSearch.P_TO_DATE, modelSearch.P_PB_LINE_PK, modelSearch.P_SEARCH_NO, user.THR_ABEMP_PK, modelSearch.P_USER_YN, modelSearch.P_TLG_IN_WAREHOUSE_PK, modelSearch.P_WORK_SHIFT, 'Q1', modelSearch.P_COMPANY_PK, user.PK, ]" :update_paras="[]" :header="headerGrdS" />
          </v-col>
        </v-row>
      </v-card>
    </v-col>
    <v-col cols="9">
      <v-card class="pa-2 pt-0">
        <v-row align="center" justify="space-between" class="pt-3">
          <v-col md="4" class="pt-0">
            <BaseInput :label="$t('slip_no')" v-model="modelMaster.SLIP_NO" readonly />
          </v-col>

          <v-col md="2" class="pt-0">
            <BaseDatePicker :label="$t('slip_date')" v-model="modelMaster.SLIP_DT" default :readonly="_hasValue(DAYS) ? true : false" />
          </v-col>

          <v-col class="pt-0" md="2" align="center">
            <b style="color: red">{{ this.modelMaster.STATUS }}</b>
          </v-col>

          <v-col md="4" class="pt-0">
            <v-row justify="end" class="mr-1">
              <BaseButton icon_type="submit" :btn_text="$t('submit')" :disabled="
                    modelMaster.STATUS == 'APPROVED' || modelMaster.STATUS == ''
                  " @onclick="onClickButton('btnSubmit')" />
              <BaseButton icon_type="new" :btn_text="$t('new')" :disabled="isProcessing" @onclick="onClickButton('btnAddNewMaster')" />
              <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onClickButton('btnDelMaster')" />
              <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onClickButton('btnSaveMaster')" />
            </v-row>
          </v-col>
        </v-row>

        <v-row align="center" justify="space-between" class="pt-0" v-show="_hasValue(DAYS) ? true : false">
          <v-col md="2" class="pt-0">
            <BaseDatePicker :label="$t('input_date')" v-model="modelMaster.INPUT_DT" default />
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
          <v-col md="2" class="pt-0">
            <BaseInput :label="$t('charger_id')" v-model="modelMaster.CHARGER_ID" readonly />
          </v-col>
          <v-col md="4" class="pt-0">
            <BaseInput :label="$t('charger_name')" v-model="modelMaster.CHARGER_NM" readonly />
          </v-col>
        </v-row>

        <v-row align="center" justify="space-between" class="pt-0">
          <v-col md="3" class="pt-0">
            <BaseSelect :label="$t('line')" v-model="modelMaster.LINE_PK" :lstData="dataList.lstLine" item-text="TEXT" item-value="PK" @change="onChangeField('lstLine')" />
          </v-col>
          <v-col md="3" class="pt-0">
            <BaseSelect :label="$t('w_process')" v-model="modelMaster.W_PROCESS_PK" :lstData="dataList.lstW_PROCESS" item-text="CODEDESC" item-value="CODEKEY" />
          </v-col>
          <v-col md="6" class="pt-0">
            <BaseSelect :label="$t('ware_house')" v-model="modelMaster.WH_PK" :lstData="dataList.lstWH" item-text="TEXT" item-value="PK" />
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" class="pt-0">
          <v-col md="3" class="pt-0">
            <BaseSelect :label="$t('slip_type')" v-model="modelMaster.SLIP_TYPE" :lstData="dataList.lstSlipType" item-text="CODEDESC" item-value="CODEKEY" />
          </v-col>
          <v-col md="3" class="pt-0">
            <BaseSelect :label="$t('shift')" v-model="modelMaster.SHIFT" :lstData="dataList.lstShift" item-text="CODEDESC" item-value="CODEKEY" />
          </v-col>
          <v-col md="6" class="pt-0">
            <BaseInput :label="$t('remarks')" v-model="modelMaster.DESCRIPTION" />
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" class="pt-0">
          <v-col md="6" class="pt-0"> </v-col>

          <v-col md="6" class="pt-0">
            <v-row justify="end" class="mr-1">
              <BaseButton icon_type="new" :btn_text="$t('scan_barcode')" :disabled="isProcessing" @onclick="onClickButton('btnScanBarcode')" />
              <BaseButton icon_type="new" :btn_text="$t('btn_sale_order')" :disabled="isProcessing" @onclick="onClickButton('btnAddSO')" />
              <BaseButton icon_type="new" :btn_text="$t('btn_freeitem')" :disabled="isProcessing" @onclick="onClickButton('btnAddFreeItem')" />
              <BaseButton icon_type="undelete" :btn_text="$t('undelete')" :disabled="isProcessing" @onclick="onClickButton('btnUnDeleteDetail')" />
              <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onClickButton('btnDeleteDetail')" />
            </v-row>

            <!--v-btn icon depressed  tile color="error" :disabled="isProcessing" @click="onDeleteDetail" > <v-icon>{{ selectionMode === 'none' ? 'mdi-delete-outline' : 'mdi-delete-empty' }}</v-icon>  </v-btn-->
            <!--v-btn icon tile color="error" :disabled="isProcessing" @click="onClickButton('btnDeleteDetail')"> <v-icon>mdi-delete</v-icon> </v-btn-->
          </v-col>
        </v-row>
        <!-- Search Panel -->
        <v-row align="center" justify="center">
          <v-col md="12" class="pt-0">
            <DataGridView column-resizing-mode="widget" ref="grdDetail" sel_procedure="LG_SEL_4080010_2" upd_procedure="LG_UPD_4080010_2" select_mode="Single" :auto_load="false" :max_height="limitHeightGrd2" @row-updated="onCheckUpdated" @cellDblClick="onCellDbClick" :filter_paras="[modelMaster.PK]" :update_paras="paraGrdD" :header="headerGrdD" />
          </v-col>
        </v-row>
      </v-card>
    </v-col>
  </v-row>
  <free-item-dialog ref="refFreeItemDialog" @callBackData="callBackFreeItem"></free-item-dialog>
  <sale-order-dialog ref="refSaleOrderDialog" @callBackData="callBackSaleOrder"></sale-order-dialog>
  <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
  <alert-dialog ref="alertDialog"></alert-dialog>

  <lgmapbarcodedialog01 ref="refLGMapBarcodeDialog01" @callBackData="callBackMapBarcode" />

  <dialogScanBarcode ref="dialogScanBarcode" :objMaster="objMasterSB" @refresh="refresh"></dialogScanBarcode>
</v-container>
</template>

<script>
import moment from "moment";
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import FreeItemDialog from "@/components/dialog/FreeItemDialog";
import SaleOrderDialog from "@/pages/40/80/4080010_pop01";
import lgmapbarcodedialog01 from "@/components/dialog/LGMapBarcodeDialog01";
import dialogScanBarcode from "@/components/dialog/LGBarcodeScan";

export default {
  layout: "default",
  middleware: "user",

  components: {
    ConfirmDialog,
    AlertDialog,
    FreeItemDialog,
    SaleOrderDialog,
    dialogScanBarcode,
    employeedialog: () => import("@/components/dialog/EmployeeDialog"),
    partnerdialog: () => import("@/components/dialog/PartnerDialog"),
    partnerlocdialog: () => import("@/components/dialog/PartnerLocDialog"),
    lgmapbarcodedialog01,
  },

  data: () => ({
    objMasterSB: {
      MasterPK: 0,
      WHPK: 0,
      isYNLoc: false,
      WHName: "na",
      Type: "INCOM",
    },
    headerGrdD: [],
    paraGrdD: [
      "PK",
      "TLG_PR_PROD_INCOME_M_PK",
      "SEQ",
      "REF_NO",
      "BC_QTY",
      "ITEM_PK",
      "ITEM_CODE",
      "ITEM_NAME",
      "IN_QTY",
      "IN_UOM",
      "REF_QTY",
      "REF_UOM",
      "UNIT_PRICE",
      "ITEM_AMOUNT",
      "LOT_NO",
      "PO_NO",
      "GRADE",
      "START_TIME",
      "END_TIME",
      "WORK_TIME",
      "DESCRIPTION",
      "REF_TABLE_PK",
      "REF_TABLE_NAME",
      "TLG_SA_SALEORDER_D_PK",
      "F_SEQ",
      "REF_UOM",
      "QTY_U1",
      "REF_UOM_2",
      "QTY_U2",
      "TLG_SA_SALEORDER_M_PK",
      "HHMM",
      "ROLL_NO",
      "LOC_NAME",
      "TLG_IN_WHLOC_PK",
      "REF_QTY_2",
      "REF_UOM_2",
    ],
    isPopYN: false,
    dataList: {
      lstCompany: [],
      lstFactory: [],
      lstWH_Search: [],
      lstLine_Search: [],
      lstShift_Search: [],
      lstSlipType: [],
      lstWH: [],
      lstW_PROCESS: [],
      lstLine: [],
      lstShift: [],
    },
    modelSearch: {
      P_FROM_DATE: "",
      P_TO_DATE: "",
      P_COMPANY_PK: "",
      P_FACTORY: "",
      P_TLG_IN_WAREHOUSE_PK: "",
      P_PB_LINE_PK: "",
      P_WORK_SHIFT: "",
      P_SEARCH_NO: "",
      P_USER_YN: "Y",
    },
    modelMaster: {
      _rowstatus: "",
      PK: "",
      SLIP_NO: "",
      SLIP_DT: "",
      INPUT_DT: "",
      INPUT_HOUR: "",
      REF_NO: "",
      CHARGER_PK: "",
      CHARGER_ID: "",
      CHARGER_NM: "",
      LINE_PK: "",
      WH_PK: "",
      DESCRIPTION: "",
      STATUS: "",
      SHIFT: "",
      W_PROCESS_PK: "",
      SLIP_TYPE: "",
      GRADE: "",
      TCO_COMPANY_PK: "",
    },
    params: [
      "_rowstatus",
      "PK",
      "SLIP_NO",
      "SLIP_DT",
      "INPUT_DT",
      "INPUT_HOUR",
      "REF_NO",
      "CHARGER_PK",
      "CHARGER_ID",
      "CHARGER_NM",
      "LINE_PK",
      "WH_PK",
      "DESCRIPTION",
      "STATUS",
      "SHIFT",
      "W_PROCESS_PK",
      "SLIP_TYPE",
      "GRADE",
      "TCO_COMPANY_PK",
    ],

    FROM_HOUR: "",
    TO_HOUR: "",
    DAYS: "",

    dataGrid1: [],

    dataGrid2: [],

    objClick: "",
    selectedDetail_PK: "",
    deleteProps1: [],
    isProcessing: true,
    selectionMode: "multiple",

    gw_btnFreeItem: {
      disabled: false,
      visibled: true,
    },
    gw_btnSO: {
      disabled: false,
      visibled: true,
    },

    actionDialog: false,
    actionProcess: "",

    formIsValid: undefined,

    resultList: [],

    headerGrdS: [],
  }),
  created() {
    //this.v_user_pk = this.user.TCO_COMPANY_PK;
    this.v_user_pk = this.user.PK;
    this.onAddNew_Master();
    this.getListCodes();
    this.SYS_SEL_LIST_COMPANY([this.user.PK]);
    this.LG_LST_4080010_LISTBOX(["SHIFT", "", this.user.PK]);
    this.LG_LST_4080010_LISTBOX(["SLIP_TYPE", "", this.user.PK]);
    this.initHeader();
  },
  // mounted() {
  //   this.LG_LST_4080010_LISTBOX(["COMPANY","",this.user.PK]);
  //   //this.LG_LST_4080010_LISTBOX(["FACTORY",this.P_COMPANY_PK,this.user.PK]);
  //   this.LG_LST_4080010_LISTBOX(["SHIFT","",this.user.PK]);
  //   //this.LG_LST_4080010_LISTBOX(["WARE_HOUSE",this.P_COMPANY_PK,this.user.PK]);
  //   this.LG_LST_4080010_LISTBOX(["LINE","",this.user.PK]);
  //   this.LG_LST_4080010_LISTBOX(["SLIP_TYPE","",this.user.PK]);
  // },

  watch: {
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

  computed: {
    limitHeightGrd1() {
      switch (this.$vuetify.breakpoint.name) {
        case "md":
          return this.windowHeight * 0.45;
          break;
        case "lg":
          return this.windowHeight * 0.51;
          break;
        case "xl":
          return this.windowHeight * 0.57;
          break;
        default:
          return this.windowHeight * 0.45;
      }
    },
    limitHeightGrd2() {
      let addHeight = this._hasValue(this.DAYS) == true ? -40 : 0;
      switch (this.$vuetify.breakpoint.name) {
        case "md":
          return this.windowHeight * 0.52 + addHeight;
          break;
        case "lg":
          return this.windowHeight * 0.58 + addHeight;
          break;
        case "xl":
          return this.windowHeight * 0.64 + addHeight;
          break;
        default:
          return this.windowHeight * 0.52 + addHeight;
      }
    },

    user() {
      return this.$store.getters["auth/user"];
    },
    cwCommonParam() {
      return {
        ...this.$store.getters["auth/cwCommonParam"],
      };
    },
  },

  methods: {
    scanBarcode() {
      if (this.modelMaster.PK != 0) {
        this.objMasterSB.MasterPK = this.modelMaster.PK;
        this.objMasterSB.WHPK = 0;
        this.dataList.lstWH.forEach((ee1) => {
          if (
            this.modelMaster.WH_PK == ee1.PK &&
            ee1.TEXT.indexOf("CASTING WORKSHOP") >= 0
          ) {
            this.objMasterSB.WHPK = ee1.PK;
            this.objMasterSB.WHName = "CASTING WORKSHOP";
          }
        });
        this.objMasterSB.isYNLoc = true;
        this.$refs.dialogScanBarcode.dialogIsShow = true;
      } else {
        this.showNotification( "warning", this.$t("please_choose_one_item"), "", 3000 );
      }
    },
    refresh(val) {
      if (val == 1) {
        this.$refs.grdDetail.Clear();
        this.$refs.grdDetail.loadData();
      }
    },
    initHeader() {
      this.headerGrdD = [
        { dataField: "SEQ", caption: this.$t("seq"), allowEditing: false, },
        { dataField: "REF_NO", caption: this.$t("ref_no"), allowEditing: true, },
        { dataField: "BC_QTY", caption: this.$t("item_bc"), allowEditing: false, formatFloat: 0, },
        { dataField: "ITEM_CODE", caption: this.$t("item_code"), allowEditing: false, },
        { dataField: "ITEM_NAME", caption: this.$t("item_name"), allowEditing: false, },
        { dataField: "IN_QTY", caption: this.$t("in_qty"), allowEditing: true, formatFloat: 0, },
        { dataField: "IN_UOM", caption: this.$t("uom"), allowEditing: false, },
        { dataField: "REF_QTY", caption: this.$t("ref_qty"), allowEditing: true, formatFloat: 0, visible: this.cwCommonParam.SHOW_REF_QTY == "Y", },
        { dataField: "REF_UOM", caption: this.$t("ref_uom"), allowEditing: false, visible: this.cwCommonParam.SHOW_REF_QTY == "Y", },
        { dataField: "REF_QTY_2", caption: this.$t("ref_qty_2"), allowEditing: true, formatFloat: 0, visible: this.cwCommonParam.SHOW_REF_QTY_2 == "Y", },
        { dataField: "REF_UOM_2", caption: this.$t("ref_uom_2"), allowEditing: false, visible: this.cwCommonParam.SHOW_REF_QTY_2 == "Y", },
        { dataField: "UNIT_PRICE", caption: this.$t("u_price"), allowEditing: true, formatFloat: 3, },
        { dataField: "ITEM_AMOUNT", caption: this.$t("amount"), allowEditing: false, formatFloat: 3, },
        { dataField: "LOT_NO", caption: this.$t("lot_no"), allowEditing: true, },
        { dataField: "PO_NO", caption: this.$t("po_no"), allowEditing: false, },
        { dataField: "START_TIME", caption: this.$t("start_time"), allowEditing: true, dataType: "time", },
        { dataField: "END_TIME", caption: this.$t("end_time"), allowEditing: true, dataType: "time", },
        { dataField: "WORK_TIME", caption: this.$t("work_time"), allowEditing: true, },
        { dataField: "HHMM", caption: this.$t("hh_mm"), allowEditing: false, dataType: "time", },
        { dataField: "LOC_NAME", caption: this.$t("location"), allowEditing: false, },
        { dataField: "DESCRIPTION", caption: this.$t("remark"), allowEditing: true, },
      ];
      this.headerGrdS = [
        { dataField: "PK", caption: this.$t("pk"), allowEditing: false, visible: false, },
        { dataField: "STATUS", caption: this.$t("grd1_status"), allowEditing: false, },
        { dataField: "SLIP_NO", caption: this.$t("grd1_slip_no"), allowEditing: false, },
        { dataField: "PROD_DATE", caption: this.$t("grd1_date"), allowEditing: false, dataType: "date", },
        { dataField: "LINE_NAME", caption: this.$t("grd1_line"), allowEditing: false, },
      ];
    },
    //==================================================================================

    GetDateTimeCurrent() {
      let date = new Date();
      // return moment(date).format("HH:MM");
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
        this.modelMaster.INPUT_DT.substr(0, 4),
        this.modelMaster.INPUT_DT.substr(4, 2) - 1,
        this.modelMaster.INPUT_DT.substr(6, 2)
      );
      let date_hours = this.modelMaster.INPUT_HOUR.replace(":", "");

      if (date_hours >= cha_value1 && date_hours <= cha_value2) {
        //date_day = date_day.addDays(numvalue1);
        date_day.setDate(date_day.getDate() + numvalue1);
        // let year_voucher = date_day.getFullYear()+"";
        // let month_voucher = (date_day.getMonth()+1)<10 ? ("0"+(date_day.getMonth()+1)) : (date_day.getMonth()+1);
        // let date_voucher = date_day.getDate()<10 ? ("0"+date_day.getDate()) : date_day.getDate();
        // this.modelMaster.SLIP_DT = year_voucher + month_voucher + date_voucher;
        this.modelMaster.SLIP_DT = moment(date_day).format("YYYYMMDD");
      } else {
        this.modelMaster.SLIP_DT = this.modelMaster.INPUT_DT;
      }
    },

    //==================================================================================
    onCellDbClick(_event) {
      switch (_event.column.dataField) {
        case "BC_QTY":
          if (!this._hasValue(_event.data.PK)) {
            this.$refs.alertDialog.showAlert( "warning", "Error", "please_save_detail_first" );
            return;
          }

          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_TABLE_MASTER_PK =
            this.modelMaster.PK;
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_TABLE_DETAIL_PK =
            _event.data.PK;
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_TABLE_MASTER_NM =
            "TLG_PR_PROD_INCOME_M";
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_TABLE_DETAIL_NM =
            "TLG_PR_PROD_INCOME_D";
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_ITEM_PK =
            _event.data.ITEM_PK;
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_WH_PK =
            this.modelMaster.WH_PK;
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_LOC_PK =
            _event.data.TLG_IN_WHLOC_PK;
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_LOT_NO =
            _event.data.LOT_NO;
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_PO_NO =
            _event.data.PO_NO;
          this.$refs.refLGMapBarcodeDialog01.modelSearch.P_TYPE = "IN";

          this.$refs.refLGMapBarcodeDialog01.dialogIsShow = true;

          break;
      }
    },

    callBackMapBarcode(obj) {},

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
          this.$refs.confirmDialog.showConfirm( this.$t("do_you_want_delete"), "warning" );
          break;

        case "btnSubmit":
          this.submitType = "SUBMIT";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_submit"));
          break;
        case "btnCancel":
          this.submitType = "CANCEL";
          this.$refs.confirmDialog.showConfirm( this.$t("do_you_want_cancel"), "warning" );
          break;
        case "btnAddFreeItem":
          this.onAddFreeItem();
          break;
        case "btnScanBarcode":
          this.scanBarcode();
          break;
        case "btnAddSO":
          this.onAdd_SO();
          break;
        case "btnDeleteDetail":
          this.objClick = "btnDeleteDetail";
          this.$refs.confirmDialog.showConfirm( this.$t("do_you_want_delete"), "warning" );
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
        updpro: "LG_PRO_4080010_SUBMIT",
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
      this.modelMaster.PK = '';
      this.modelMaster.SLIP_NO = "***New Voucher***";
      this.modelMaster.SLIP_DT = this._CurrentDate("");
      this.modelMaster.REF_NO = "";
      this.modelMaster.CHARGER_PK = this.user.THR_ABEMP_PK;
      this.modelMaster.CHARGER_ID = this.user.USER_ID;
      this.modelMaster.CHARGER_NM = this.user.USER_NAME;
      this.modelMaster.DESCRIPTION = "";
      this.modelMaster.STATUS = "NEW";

      this.modelMaster.TCO_COMPANY_PK = this.modelSearch.P_COMPANY_PK;

      this.modelMaster.INPUT_DT = this._CurrentDate("");
      this.modelMaster.INPUT_HOUR = this.GetDateTimeCurrent();
      try {
        this.$refs.grdDetail.Clear();
      } catch {}
    },

    async onUpdMaster(p_action) {
      let v_masterPK = this.modelMaster.PK;
      this.modelMaster._rowstatus = p_action.toString().toUpperCase();
      const dso = {
        type: "control",
        selpro: "LG_SEL_4080010_1",
        updpro: "LG_UPD_4080010_1",
        para: [this.modelMaster.PK],
        elname: [ "_rowstatus", "PK", "SLIP_NO", "SLIP_DT", "INPUT_DT", "INPUT_HOUR", "REF_NO", "CHARGER_PK", "CHARGER_ID", "CHARGER_NM", "LINE_PK", "WH_PK", "DESCRIPTION", "STATUS", "SHIFT", "W_PROCESS_PK", "SLIP_TYPE", "GRADE", "TCO_COMPANY_PK", ],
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
              this.$refs.grdDetail.getDataSource()[i].TLG_PR_PROD_INCOME_M_PK =
                this.modelMaster.PK;
            }
            let newPK = this.modelMaster.PK;
            this.$refs.grdDetail.setValueColumnIfNull(
              "TLG_PR_PROD_INCOME_M_PK",
              newPK
            );
            this.$refs.grdDetail.saveData();
          } else if (p_action == "select") {
            this.$refs.grdDetail.loadData();
          }
        }
      }
    },

    //==================Event======================================
    setQtyAmount: function (newData, value, currentRowData) {
      if (value >= 0) {
        newData.IN_QTY = value;
        newData.ITEM_AMOUNT = (
          newData.IN_QTY * currentRowData.UNIT_PRICE
        ).toFixed(2);
      }
    },
    setPriceAmount: function (newData, value, currentRowData) {
      if (value >= 0) {
        newData.UNIT_PRICE = value;
        newData.ITEM_AMOUNT = (
          currentRowData.IN_QTY * newData.UNIT_PRICE
        ).toFixed(2);
      }
    },

    onAddFreeItem() {
      this.$refs.refFreeItemDialog.dialogIsShow = true;
      this.$refs.refFreeItemDialog.dataGrid1 = [];
      this.$refs.refFreeItemDialog.dataGrid2 = [];
    },

    onAdd_SO() {
      this.$refs.refSaleOrderDialog.dataList.lstFactory = [
        ...this.dataList.lstFactory,
      ];
      this.$refs.refSaleOrderDialog.dialogIsShow = true;
      this.$refs.refSaleOrderDialog.dataGrid1 = [];
      this.$refs.refSaleOrderDialog.dataGrid2 = [];
    },

    callBackFreeItem(objData) {
      if (objData) {
        objData.forEach((item) => {
          let insertRow = {};
          insertRow.PK = this._uniqueID();
          insertRow.SEQ = this.$refs.grdDetail.getDataSource().length + 1;
          insertRow.REF_NO = "";
          insertRow.BC_QTY = 0;
          insertRow.ITEM_CODE = item.ITEM_CODE;
          insertRow.ITEM_NAME = item.ITEM_NAME;
          insertRow.IN_QTY = 0;
          insertRow.IN_UOM = item.UOM;
          insertRow.REF_QTY = 0;
          insertRow.REF_UOM = item.REF_UOM;
          insertRow.REF_QTY_2 = 0;
          insertRow.REF_UOM_2 = item.REF_UOM_2;
          insertRow.UNIT_PRICE = 0;
          insertRow.ITEM_AMOUNT = 0;
          insertRow.LOT_NO = "";
          insertRow.PO_NO = "";
          insertRow.START_TIME = "";
          insertRow.END_TIME = "";
          insertRow.WORK_TIME = "";
          insertRow.DESCRIPTION = "";
          insertRow.REF_TABLE_NAME = "TLG_IT_ITEM";
          insertRow.REF_TABLE_PK = item.TLG_IT_ITEM_PK;
          insertRow.TLG_SA_SALEORDER_D_PK = "";
          insertRow.TLG_PR_PROD_INCOME_M_PK = this.modelMaster.PK;
          insertRow.ITEM_PK = item.TLG_IT_ITEM_PK;

          this.$refs.grdDetail.addRowStruct(insertRow);
        });
      }
    },
    //============================================================
    callBackSaleOrder(objData) {
      console.log(objData);
      if (objData) {
        objData.forEach((item) => {
          let insertRow = {};
          insertRow.PK = this._uniqueID();
          //insertRow.SEQ = item.PK;
          insertRow.SEQ = this.$refs.grdDetail.getDataSource().length + 1;
          insertRow.REF_NO = item.PO_NO;
          insertRow.BC_QTY = 0;
          insertRow.ITEM_CODE = item.ITEM_CODE;
          insertRow.ITEM_NAME = item.ITEM_NAME;
          insertRow.IN_QTY = item.ORD_QTY;
          insertRow.IN_UOM = item.ORD_UOM;
          insertRow.REF_QTY = item.QTY_U1;
          insertRow.REF_UOM = item.REF_UOM;
          insertRow.REF_QTY_2 = item.QTY_U2;
          insertRow.REF_UOM_2 = item.REF_UOM_2;
          insertRow.UNIT_PRICE = item.UNIT_PRICE;
          insertRow.ITEM_AMOUNT = item.AMOUNT;
          insertRow.LOT_NO = "";
          insertRow.PO_NO = item.PO_NO;
          insertRow.START_TIME = "";
          insertRow.END_TIME = "";
          insertRow.WORK_TIME = "";
          insertRow.DESCRIPTION = "";
          insertRow.REF_TABLE_NAME = "TLG_SA_SALEORDER_D";
          insertRow.REF_TABLE_PK = item.TLG_SA_SALEORDER_D_PK;
          insertRow.TLG_SA_SALEORDER_D_PK = item.TLG_SA_SALEORDER_D_PK;
          insertRow.TLG_PR_PROD_INCOME_M_PK = this.modelMaster.PK;
          insertRow.ITEM_PK = item.TLG_IT_ITEM_PK;
          insertRow.TLG_SA_SALEORDER_M_PK = item.TLG_SA_SALEORDER_M_PK;

          this.$refs.grdDetail.addRowStruct(insertRow);
        });
      }
    },

    onCheckUpdated(e, colName) {
      this.InputProcess(e.data, colName);
    },
    InputProcess(item, col) {
      var dAmount = 0,
        dTotalAmount = 0,
        dQuantiy = 0;
      if (col == "IN_QTY" || col == "UNIT_PRICE") {
        dQuantiy = Number(item.IN_QTY);
        if (dQuantiy < 0) {
          this.$refs.alertDialog.showAlert( "error", "Error", this.$t("value_must_greater_than_zero") );
          item.IN_QTY = "";
        }
        dAmount = Number(item.IN_QTY) * Number(item.UNIT_PRICE);

        item.ITEM_AMOUNT = dAmount;
      }
    },

    /*NOTE: */
    /*list load data listbox: */
    async LG_LST_4080010_LISTBOX(_param) {
      const dso = {
        type: "list",
        selpro: "LG_LST_4080010",
        para: _param,
      };
      switch (_param[0]) {
        case "SHIFT":
          this.dataList.lstShift_Search = await this._dsoCall( dso, "select", false );
          this.dataList.lstShift = [...this.dataList.lstShift_Search];
          this.dataList.lstShift_Search.unshift({ CODEKEY: "", CODEDESC: "", });
          break;
        case "SLIP_TYPE":
          this.dataList.lstSlipType = await this._dsoCall(dso, "select", false);
          break;
        case "W_PROCESS":
          this.dataList.lstW_PROCESS = await this._dsoCall( dso, "select", false );
          this.modelMaster.W_PROCESS_PK = "";

          break;
      }
    },

    onChangeField(obj) {
      switch (obj) {
        case "lstCompanySearch":
          this.GSF20_LG_SEL_COMPANY_USER_FACTORY([ this.modelSearch.P_COMPANY_PK, this.user.PK, ]);
          this.LG_SEL_COMPANY_WH_V3([ "", this.user.PK, "FROM_WH", "", this.modelSearch.P_COMPANY_PK, ]);
          break;
        case "lstFactory":
          // this.$refs.grdSearch.loadData();
          this.GSF20_LG_SYS_GET_LINE_V2([ this.modelSearch.P_COMPANY_PK, this.modelSearch.P_FACTORY, "", this.user.PK, ]);
          this.onClickButton("btnAddNewMaster");
          break;
        case "lstLine":
          this.LG_LST_4080010_LISTBOX([ "W_PROCESS", this.modelSearch.P_FACTORY, this.modelMaster.LINE_PK, ]);
          break;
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
        this.modelSearch.P_COMPANY_PK = this.dataList.lstCompany[0]["PK"];
      }
      //this.onChangeField("lstCompanySearch");
    },

    async LG_SEL_COMPANY_WH_V3(_param) {
      const dso = {
        type: "list",
        selpro: "LG_SEL_COMPANY_WH_V3",
        para: _param,
      };
      this.dataList.lstWH_Search = await this._dsoCall(dso, "select", false);
      this.dataList.lstWH = [...this.dataList.lstWH_Search];
      this.dataList.lstWH_Search.unshift({ PK: "", TEXT: "", });
      this.modelSearch.P_TLG_IN_WAREHOUSE_PK = "";
      if (this.dataList.lstWH.length > 0) {
        this.modelMaster.WH_PK = this.dataList.lstWH[0].PK;
      }
      //this.onAddNew_Master();
    },

    async GSF20_LG_SEL_COMPANY_USER_FACTORY(_param) {
      const dso = {
        type: "list",
        selpro: "GSF20_LG_SEL_COMPANY_USER_FACTORY",
        para: _param,
      };
      this.dataList.lstFactory = await this._dsoCall(dso, "select", false);
      this.modelSearch.P_FACTORY = "";
      //this.onChangeField("lstFactory");
    },
    async GSF20_LG_SYS_GET_LINE_V2(_param) {
      const dso = {
        type: "list",
        selpro: "GSF20_LG_SYS_GET_LINE_V2",
        para: _param,
      };
      this.dataList.lstLine_Search = await this._dsoCall(dso, "select", false);
      this.dataList.lstLine = [...this.dataList.lstLine_Search];
      this.dataList.lstLine_Search.unshift({ PK: "", TEXT: "", });
      this.modelSearch.P_PB_LINE_PK = "";
      //this.onChangeField("lstLine");
    },

    async getListCodes() {
      let lstCommoncode = await this._getCommonCode2(
        ["LGIN0310"],
        this.user.TCO_COMPANY_PK
      );

      const lstTemp = lstCommoncode[0];
      if (lstTemp.length == 0) return;

      this.FROM_HOUR = lstTemp[0].VAL1;
      this.TO_HOUR = lstTemp[0].VAL2;
      this.DAYS = lstTemp[0].NUM1;
    },
  },
};
</script>
