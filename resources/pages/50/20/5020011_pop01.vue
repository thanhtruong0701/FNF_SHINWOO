<template>
<v-dialog id="gd_entry" max-width="1300" v-model="dialogIsShow">
  <v-card>
    <v-card-title class="headline primary-gradient white--text py-2">
      <span>{{ $t("gd_entry") }}</span>
      <v-spacer></v-spacer>
      <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
    </v-card-title>
    <v-card-text class="pa-0">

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
                  <BaseSelect :label="$t('company')" v-model="modelSearch.P_COMPANY_PK" :lstData="dataList.lstCompany" item-text="TEXT" item-value="PK" @change="onChangeField('lstCompanySearch')" readonly />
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
                  <DataGridView column-resizing-mode="widget" ref="grdSearch" sel_procedure="LG_SEL_5020011_POP01_NOCACHE" upd_procedure="" select_mode="Single" :auto_load="false" :max_height="limitHeightGrd1" @cellClick="onCellClickGrdSearch" :filter_paras="[ modelSearch.P_FROM_DT, modelSearch.P_TO_DT, modelSearch.P_SEARCH_NO, modelSearch.P_ITEM, modelSearch.P_EMP_PK, modelSearch.P_EMP_YN, modelSearch.P_WH_PK, modelSearch.P_COMPANY_PK, modelSearch.P_USER_PK ]" :update_paras="[]" :header="headerSearch" />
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
                  <BaseDatePicker :label="$t('slip_date')" v-model="modelMaster.OUT_DATE" default :readonly="_hasValue(DAYS) ? true : false" />
                </v-col>
                <v-col class="pt-0" md="2" align="center">
                  <b style="color:red; ">{{ this.modelMaster.STATUS }}</b>
                </v-col>
                <v-col md="4" class="pt-0">
                </v-col>
              </v-row>

              <v-row align="center" justify="space-between" class="pt-0" v-show="this._hasValue(this.DAYS) ? true : false">
                <v-col md="2" class="pt-0">
                  <BaseDatePicker :label="$t('input_date')" v-model="modelMaster.INPUT_DATE" default readonly />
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
                  <BaseInput :label="$t('ref_no')" v-model="modelMaster.REF_NO" readonly />
                </v-col>
                <v-col md="2" class="pt-0">
                  <BaseSelect :label="$t('SLIP_TYPE')" v-model="modelMaster.SLIP_TYPE" :lstData="dataList.lstOutType" item-text="NAME" item-value="CODE" readonly />
                </v-col>
                <v-col md="2" class="pt-0">
                  <BaseInput :label="$t('charger_name')" v-model="modelMaster.CHARGER_NM" readonly />
                </v-col>
                <v-col md="4" class="pt-0">
                  <BaseInput :label="$t('end_user_name')" v-model="modelMaster.END_USER_NAME" readonly>
                    <template v-slot:append>
                      <BaseButton icon_type="find" onlyIcon @onclick="onClickLabel('END_USER')" />
                    </template>
                  </BaseInput>
                </v-col>
              </v-row>
              <v-row align="center" justify="space-between" class="pt-0">
                <v-col md="6" class="pt-0">
                  <BaseInput :label="$t('deli_to_name')" v-model="modelMaster.PARTNER_NAME" readonly />
                </v-col>
                <v-col md="4" class="pt-0">
                  <BaseInput :label="$t('deli_loc')" v-model="modelMaster.LOC_NM" readonly />
                </v-col>
                <v-col md="2" class="pt-0">
                  <BaseSelect :label="$t('dest_port')" v-model="modelMaster.DEST_PORT" :lstData="dataList.lstDestPort" item-text="NAME" item-value="CODE" readonly />
                </v-col>
              </v-row>
              <v-row align="center" justify="space-between" class="pt-0">
                <v-col md="2" class="pt-0">
                  <BaseSelect :label="$t('ccy')" v-model="modelMaster.TR_CCY" :lstData="dataList.lstCurrency" item-text="NAME" item-value="CODE" readonly />
                </v-col>
                <v-col md="2" class="pt-0">
                  <BaseInput :label="$t('ex_rate')" v-model="modelMaster.EX_RATE" number="0" readonly />
                </v-col>
                <v-col md="2" class="pt-0">
                  <BaseInput :label="$t('total_item_amt')" v-model="modelMaster.ITEM_AMOUNT" number="0" readonly />
                </v-col>
                <v-col md="2" class="pt-0">
                  <BaseInput :label="$t('total_vat_amt')" v-model="modelMaster.TAX_AMOUNT" number="0" readonly />
                </v-col>
                <v-col md="2" class="pt-0">
                  <BaseInput :label="$t('total_amt')" v-model="modelMaster.TOTAL_AMOUNT" number="0" readonly />
                </v-col>
                <v-col md="2" class="pt-0">
                  <BaseDatePicker :label="$t('etd')" v-model="modelMaster.ETD" default readonly />
                </v-col>
              </v-row>
              <v-row align="center" justify="space-between" class="pt-0">

                <v-col md="2" class="pt-0">
                  <BaseInput :label="$t('booking_no')" v-model="modelMaster.BOOKING_NO" readonly />
                </v-col>
                <v-col md="2" class="pt-0">
                  <BaseInput :label="$t('cont_no')" v-model="modelMaster.CONT_NO" readonly />
                </v-col>
                <v-col md="2" class="pt-0">
                  <BaseInput :label="$t('seal_no')" v-model="modelMaster.SEAL_NO" readonly />
                </v-col>
                <v-col md="2" class="pt-0">
                  <BaseInput :label="$t('closing_time')" v-model="modelMaster.CLOSING_TIME" readonly />
                </v-col>
                <v-col md="2" class="pt-0">
                  <BaseInput :label="$t('vessel_name')" v-model="modelMaster.VESSEL_NAME" readonly />
                </v-col>
                <v-col md="2" class="pt-0">
                  <BaseDatePicker :label="$t('eta')" v-model="modelMaster.ETA" default readonly />
                </v-col>
              </v-row>
              <v-row align="center" justify="space-between" class="pt-0">
                <v-col md="8" class="pt-0">
                  <BaseInput :label="$t('remark')" v-model="modelMaster.DESCRIPTION" readonly />
                </v-col>
                <v-col md="4" class="pt-0">
                  <BaseSelect :label="$t('warehouse')" v-model="modelMaster.OUT_WH_PK" :lstData="dataList.lstWH_Entry" item-text="TEXT" item-value="PK" readonly />
                </v-col>
              </v-row>
              <v-row align="center" justify="space-between" class="pt-0">
                <v-col md="4" class="pt-0">
                  <BaseInput :label="$t('desc_ar')" v-model="modelMaster.DESC_AR" readonly />
                </v-col>
                <v-col md="4" class="pt-0">
                  <BaseInput :label="$t('local_desc_ar')" v-model="modelMaster.DESC_AR2" readonly />
                </v-col>
                <v-col md="4" class="pt-0">
                  <BaseInput :label="$t('ar_voucher_no')" v-model="modelMaster.VOUCHERNO" readonly />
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
                <v-col md="1" class="pt-0">
                  <BaseInput :label="$t('item')" v-model="modelOthers.ITEMS" number="0" readonly />
                </v-col>
                <v-col md="1" class="pt-0">
                  <BaseInput :label="$t('total_qty')" v-model="modelMaster.TOTAL_OUT_QTY" number="0" readonly />
                </v-col>
                <v-col md="2" class="pt-0">
                </v-col>
                <v-col md="4" class="pt-0">
                  <v-row justify="end" class="mr-1">
                    <BaseButton icon_type="select" :btn_text="$t('fill_to_select')" :disabled="false" @onclick="onClickButton('btnSelectData')" />
                  </v-row>
                </v-col>
              </v-row>
              <!-- Search Panel -->
              <v-row align="center" justify="center">
                <v-col md="12" class="pt-0">
                  <DataGridView column-resizing-mode="widget" ref="grdDetail" sel_procedure="LG_SEL_5020011_POP01_2_NOCACHE" upd_procedure="" select_mode="Multiple" :auto_load="false" :max_height="limitHeightGrd2" @setDataSource="onAfterLoad" :filter_paras="[modelMaster.PK]" :update_paras="[ 'PK' ]" :header="headerDetail" />
                </v-col>
              </v-row>

            </v-card>
          </v-col>
        </v-row>

        <alert-dialog ref="alertDialog"></alert-dialog>
      </v-container>
    </v-card-text>
  </v-card>
</v-dialog>
</template>

<script>
import moment from "moment";
import AlertDialog from '@/components/dialog/AlertDialog'

export default {
  layout: "default",
  middleware: "user",

  components: {
    AlertDialog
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
      lstDestPort: [],
      lstCurrency: [],
      lstOutType: [],
      lstWH_Search: [],
      lstWH_Entry: []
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
      OUT_DATE: "",
      INPUT_DATE: "",
      INPUT_HOUR: "",
      STATUS: "",
      REF_NO: "",
      CHARGER_PK: "",
      CHARGER_NM: "",
      END_USER_PK: "",
      END_USER_NAME: "",
      CUST_PK: "",
      PARTNER_NAME: "",
      DELI_LOC_PK: "",
      LOC_NM: "",
      ITEM_AMOUNT: "",
      TAX_AMOUNT: "",
      TOTAL_AMOUNT: "",
      TR_CCY: "",
      EX_RATE: "",
      DESCRIPTION: "",
      DESC_AR: "",
      DESC_AR2: "",
      SLIP_TYPE: "",
      OUT_WH_PK: "",
      BOOKING_NO: "",
      CONT_NO: "",
      SEAL_NO: "",
      CLOSING_TIME: "",
      VESSEL_NAME: "",
      DEST_PORT: "",
      ETD: "",
      ETA: "",
      VOUCHERNO: "",
      TCO_COMPANY_PK: "",
      TOTAL_OUT_QTY: "",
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

    "modelMaster.INPUT_DATE"(val) {
      if (this._hasValue(this.DAYS)) {
        //this.OnChangeInputDate();
      }
    },
    "modelMaster.INPUT_HOUR"(val) {
      if (this._hasValue(this.DAYS)) {
        //this.OnChangeInputDate();
      }
    },

  },

  computed: {

    limitHeightGrd1() {
      return this.windowHeight * 0.65
    },
    limitHeightGrd2() {
      return this.windowHeight * 0.45 + (45 * (this._hasValue(this.DAYS) ? 0 : 1))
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
        { dataField: 'OUT_DATE', caption: this.$t('date'), allowEditing: false, dataType: 'date' },
        { dataField: 'PARTNER_NAME', caption: this.$t('partner'), allowEditing: false }
      ]
      this.headerDetail = [
        { dataField: 'PK', caption: 'pk', allowEditing: false, visible: false },
        { dataField: 'SEQ', caption: this.$t('seq'), allowEditing: false },
        { dataField: 'REF_NO', caption: this.$t('ref_no'), allowEditing: false },
        { dataField: 'REQ_ITEM_PK', caption: '_req_item_pk', allowEditing: false, visible: false },
        { dataField: 'REQ_ITEM_CODE', caption: this.$t('req_item_code'), allowEditing: false, visible: this.isShowHideCols },
        { dataField: 'REQ_ITEM_NAME', caption: this.$t('req_item_name'), allowEditing: false, visible: this.isShowHideCols },
        { dataField: 'ITEM_BC', caption: this.$t('item_bc'), allowEditing: false, visible: false },
        { dataField: 'OUT_ITEM_PK', caption: '_outgo_item_pk', allowEditing: false, visible: false },
        { dataField: 'OUT_ITEM_CODE', caption: this.$t('out_item_code'), allowEditing: false },
        { dataField: 'OUT_ITEM_NAME', caption: this.$t('out_item_name'), allowEditing: false },
        { dataField: 'CUST_ITEM_CODE', caption: this.$t('cust_item_code'), allowEditing: false, visible: false },
        { dataField: 'CUST_ITEM_NAME', caption: this.$t('cust_item_name'), allowEditing: false, visible: false },
        { dataField: 'REQ_QTY', caption: this.$t('req_qty'), allowEditing: false, visible: this.isShowHideCols },
        { dataField: 'REQ_UOM', caption: this.$t('req_uom'), allowEditing: false, visible: this.isShowHideCols },
        { dataField: 'OUT_QTY', caption: this.$t('out_qty'), allowEditing: false, formatFloat: 2 },
        { dataField: 'OUT_UOM', caption: this.$t('out_uom'), allowEditing: false },
        { dataField: 'PALLET_QTY', caption: this.$t('pallet_qty'), allowEditing: false, formatFloat: 0 },
        { dataField: 'UNIT_PRICE', caption: this.$t('u_price'), allowEditing: false, formatFloat: 3 },
        { dataField: 'ITEM_AMOUNT', caption: this.$t('item_amt'), allowEditing: false, formatFloat: 2 },
        { dataField: 'VAT_RATE', caption: this.$t('tax_rate'), allowEditing: false, formatFloat: 0 },
        { dataField: 'VAT_AMOUNT', caption: this.$t('tax_amt'), allowEditing: false, formatFloat: 2 },
        { dataField: 'TOTAL_AMOUNT', caption: this.$t('total_amt'), allowEditing: false, formatFloat: 2 },
        { dataField: 'LOT_NO', caption: this.$t('lot_no'), allowEditing: false },
        { dataField: 'PO_NO', caption: this.$t('po_no'), allowEditing: false },
        { dataField: 'GRADE', caption: this.$t('grade'), allowEditing: false },
        { dataField: 'WH_PK', caption: '_wh_pk', allowEditing: false, visible: false },
        { dataField: 'WH_NAME', caption: this.$t('wh_name'), allowEditing: false },
        { dataField: 'GD_TYPE', caption: this.$t('gd_type'), allowEditing: false },
        { dataField: 'LOC_NAME', caption: this.$t('location'), allowEditing: false },
        { dataField: 'TLG_IN_WHLOC_PK', caption: '_loc_pk', allowEditing: false, visible: false },
        { dataField: 'ATT_3', caption: this.$t('dia_cm'), allowEditing: false, visible: false },
        { dataField: 'DESCRIPTION', caption: this.$t('remark'), allowEditing: false },
        { dataField: 'TLG_GD_OUTGO_M_PK', caption: '_master_pk', allowEditing: false, visible: false },
        { dataField: 'TLG_SA_SALEORDER_D_PK', caption: '_so_d_pk', allowEditing: false, visible: false },
        { dataField: 'TLG_GD_REQ_D_PK', caption: 'TLG_GD_REQ_D_PK', allowEditing: false, visible: false },
        { dataField: 'TABLE_PK', caption: 'TABLE_PK', allowEditing: false, visible: false },
        { dataField: 'TABLE_NAME', caption: 'TABLE_NAME', allowEditing: false, visible: false },
        { dataField: 'PARENT_PK', caption: 'PARENT_PK', allowEditing: false, visible: false },
        { dataField: 'ACC_GET_YN', caption: this.$t('acc_get_yn'), allowEditing: false },
        { dataField: 'TLG_CO_SALEORDER_D_PK', caption: '_tlg_co_saleorder_d_pk', allowEditing: false, visible: false },
        { dataField: 'TLG_SA_SALEORDER_M_PK', caption: '_tlg_sa_saleorder_m_pk', allowEditing: false, visible: false },
        { dataField: 'REQ_SLIP', caption: this.$t('req_slip'), allowEditing: false },
      ]
    },
    //==================================================================================
    async onBodyInit() {
      this.modelSearch.P_EMP_PK = this.user.THR_ABEMP_PK;
      this.modelSearch.P_USER_PK = this.user.PK;
      this.dataList.lstCompany = await this._getCompanyByUser2(this.user.PK);
      this.dataList.lstOutType = await this._getCommonCodePar('LGIN0204', 'O100');

      this.dataList.lstReport = await this._getCommonCodePar('LGCM0050', 'dscd00070');
      let lstCommoncode = await this._getCommonCode2(['LGCM0100', 'IEBS0021', 'LGIN0310'], this.user.TCO_COMPANY_PK);
      this.dataList.lstCurrency = lstCommoncode[0];
      this.dataList.lstDestPort = lstCommoncode[1];
      let result = lstCommoncode[2];
      this.FROM_HOUR = result[0].VAL1;
      this.TO_HOUR = result[0].VAL2;
      this.DAYS = result[0].NUM1;
      //this.onAddNew_Master();
      // this.dataList.lstDestPortType.unshift({CODE: "", NAME: this.$t('all')});
    },

    async getWH() {
      this.dataList.lstWH_Search = await this._getWarehouseLG("", this.user.PK, "FROM_WH", "", this.modelSearch.P_COMPANY_PK);
      this.dataList.lstWH_Search.unshift({ PK: "", TEXT: this.$t('all') });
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

    GetDateTimeCurrent() {
      let date = new Date();
      let hours = date.getHours() < 10 ? "0" + date.getHours() : date.getHours();
      let minutes = date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes();
      let HoursMinutes = hours + ":" + minutes;
      return HoursMinutes;
    },
    OnChangeInputDate() {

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

    onClickLabel(obj) {
      if (this.isPopYN) {
        return
      }
      this.objClick = obj;
      switch (obj) {
        case 'DELI_TO':
          this.$refs.delitoDialog.dialogIsShow = true;
          break;
        case 'DELI_LOC':
          this.$refs.delitoLocDialog.dialogIsShow = true;
          break;
        case 'DEST_PORT':
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.editable = true;
          this.$refs.refLogisticCode.parentcode = "IEBS0021";
          break;
        case 'END_USER':
          this.$refs.delitoDialog.dialogIsShow = true;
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
          case 'END_USER':
            this.modelMaster.END_USER_PK = item.PK;
            this.modelMaster.END_USER_NAME = item.PARTNER_ID + " - " + item.PARTNER_NAME;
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

    onClickButton(obj) {

      switch (obj) {
        case 'btnSearch':
          this.$refs.grdSearch.loadData();
          break;
        case 'btnSelectData':
          this.onSelectData();
          break;
      }
    },
    /*NOTE: */

    //==============
    onAddNew_Master() {
      this.modelMaster.PK = "";
      this.modelMaster.SLIP_NO = "***New Voucher***";
      this.modelMaster.OUT_DATE = this._CurrentDate("");
      this.modelMaster.INPUT_DATE = this._CurrentDate("");
      this.modelMaster.INPUT_HOUR = this.GetDateTimeCurrent();
      this.modelMaster.STATUS = "NEW";
      this.modelMaster.REF_NO = "";
      this.modelMaster.CHARGER_PK = this.user.THR_ABEMP_PK;
      this.modelMaster.CHARGER_NM = this.user.USER_NAME;
      this.modelMaster.END_USER_PK = "";
      this.modelMaster.END_USER_NAME = "";
      this.modelMaster.CUST_PK = "";
      this.modelMaster.PARTNER_NAME = "";
      this.modelMaster.DELI_LOC_PK = "";
      this.modelMaster.LOC_NM = "";
      this.modelMaster.ITEM_AMOUNT = "0";
      this.modelMaster.TAX_AMOUNT = "0";
      this.modelMaster.TOTAL_AMOUNT = "0";
      // this.modelMaster.TR_CCY = ""; 
      // this.modelMaster.EX_RATE = ""; 
      this.modelMaster.DESCRIPTION = "";
      this.modelMaster.DESC_AR = "";
      this.modelMaster.DESC_AR2 = "";
      // this.modelMaster.SLIP_TYPE = ""; 
      this.modelMaster.BOOKING_NO = "";
      this.modelMaster.CONT_NO = "";
      this.modelMaster.SEAL_NO = "";
      this.modelMaster.CLOSING_TIME = "";
      this.modelMaster.VESSEL_NAME = "";
      // this.modelMaster.DEST_PORT = ""; 
      this.modelMaster.ETD = this._CurrentDate("");
      this.modelMaster.ETA = this._CurrentDate("");
      this.modelMaster.VOUCHERNO = "";
      this.modelMaster.TCO_COMPANY_PK = this.modelSearch.P_COMPANY_PK;
      this.modelMaster.TOTAL_OUT_QTY = "0";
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
        selpro: "LG_SEL_5010022_1_NOCACHE",
        updpro: "LG_UPD_5010022_1",
        para: [this.modelMaster.PK],
        elname: [
          '_rowstatus', 'PK', 'SLIP_NO', 'OUT_DATE', 'INPUT_DT', 'INPUT_HOUR', 'STATUS', 'REF_NO', 'CHARGER_PK', 'CHARGER_NM', 'END_USER_PK', 'END_USER_NAME', 'CUST_PK', 'PARTNER_NAME', 'DELI_LOC_PK', 'LOC_NM', 'ITEM_AMOUNT', 'TAX_AMOUNT', 'TOTAL_AMOUNT', 'TR_CCY', 'EX_RATE', 'DESCRIPTION', 'DESC_AR', 'DESC_AR2', 'SLIP_TYPE', 'OUT_WH_PK', 'BOOKING_NO', 'CONT_NO', 'SEAL_NO', 'CLOSING_TIME', 'VESSEL_NAME', 'DEST_PORT', 'ETD', 'ETA', 'VOUCHERNO', 'TCO_COMPANY_PK'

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
            this.$refs.grdDetail.setValueColumnIfNull("TLG_GD_OUTGO_M_PK", newPK);
            this.$refs.grdDetail.saveData();
          } else if (p_action == "select") {
            this.$refs.grdDetail.loadData();
          }
        }
      }
    },

    onSelectData() {
      if (this.modelMaster.STATUS_CODE != '3') {
        this.$refs.alertDialog.showAlert("warning", "warning", this.$t("this_slip_not_yet_approved"));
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
      //this.dialogIsShow = false;
    },

  }
};
</script>
