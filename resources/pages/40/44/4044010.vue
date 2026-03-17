<template>
  <v-container fluid v-resize="onResize">
    <v-row dense>
      <v-col md="3" :class="!isShowLeft ? 'd-none' : null">
        <v-row dense>
          <v-col md="3">
            <BaseDatePicker v-model="modelSearch.FROM_DATE" :label="$t('from_date')" />
          </v-col>
          <v-col md="3">
            <BaseDatePicker v-model="modelSearch.TO_DATE" :label="$t('to_date')" />
          </v-col>
          <v-col md="3">
            <BaseDatePicker today year v-model="modelSearch.YEAR" :label="$t('year')" />
          </v-col>
          <v-col md="3">
            <BaseInput number precision="0" :label="$t('week')" v-model="modelSearch.WEEK" />
          </v-col>
          <v-col md="12">
            <BaseSelect :label="$t('factory')" v-model="modelSearch.FACTORY" :lstData="dataSearchList.factoryList" item-text="TEXT" item-value="PK" :text_all="$t('all')" />
          </v-col>
          <v-col md="6">
            <BaseSelect :label="$t('order_type')" v-model="modelSearch.ORDER_TYPE" :lstData="dataSearchList.orderTypeList" item-text="NAME" item-value="CODE" :text_all="$t('all')" />
          </v-col>
          <v-col md="3">
            <BaseSelect :label="$t('book_close')" v-model="modelSearch.BOOK_CLOSE" :lstData="dataSearchList.bookCloseList" item-text="NAME" item-value="CODE" :text_all="$t('all')" />
          </v-col>
          <v-col md="3">
            <BaseSelect :label="$t('make_mr')" v-model="modelSearch.MAKE_MR" :lstData="dataSearchList.makeMRList" item-text="NAME" item-value="CODE" :text_all="$t('all')" />
          </v-col>
          <v-col md="6">
            <BaseInput :label="$t('po_no')" v-model="modelSearch.PO_NO" />
          </v-col>
          <v-col md="6">
            <BaseInput :label="$t('item')" v-model="modelSearch.ITEM" />
          </v-col>
          <v-col md="6">
            <BaseInput :label="$t('design')" v-model="modelSearch.DESIGN" />
          </v-col>
          <v-col md="3" class="d-flex justify-center">
            <BaseCheckbox :label="$t('user_yn')" v-model="modelSearch.USER_YN" true-value="Y" false-value="N" />
          </v-col>
          <v-col md="3" class="d-flex justify-end">
            <BaseButton icon_type="search" @onclick="onAction('search')" />
          </v-col>
          <v-col cols="12">
            <DataGridView ref="grdSearch" select_mode="Single" :max_height="600" :header="headerList.grdSearch" sel_procedure="LG_SEL_4044010" :filter_paras="filterPara1" @cellClick="onAction('grdSearchClick')" />
          </v-col>
        </v-row>
      </v-col>
      <v-col :md="isShowLeft ? 9 : 12">
        <v-row dense>
          <v-col md="1" class="d-flex justify-start">
            <BaseButton btn_type="icon" :icon_type="this.isShowLeft ? 'left' : 'right'" :btn_text="$t(this.isShowLeft ? 'hide' : 'show')" @onclick="isShowLeft = !isShowLeft" />
          </v-col>
          <v-col md="2">
            <BaseDatePicker v-model="modelMaster.ORDER_DATE" :label="$t('order_date')" readonly />
          </v-col>
          <v-col md="3">
            <BaseInput readonly :label="$t('so_no')" v-model="modelMaster.SLIP_NO" />
          </v-col>
          <v-col md="6">
            <BaseInput readonly :label="$t('customer')" v-model="modelMaster.PARTNER_NAME" />
          </v-col>
          <v-col md="3">
            <BaseInput readonly :label="$t('po_no')" v-model="modelMaster.PO_NO" />
          </v-col>
          <v-col md="3">
            <BaseInput readonly :label="$t('item_code')" v-model="modelMaster.ITEM_CODE" />
          </v-col>
          <v-col md="6">
            <BaseInput readonly :label="$t('item_name')" v-model="modelMaster.ITEM_NAME" />
          </v-col>
          <v-col md="3">
            <BaseInput readonly :label="$t('order_qty')" v-model="modelMaster.ORDER_QTY" number precision="0" />
          </v-col>
          <v-col md="3">
            <BaseInput readonly :label="$t('common_stock_qty')" v-model="modelMaster.CUR_STOCK" number precision="0" />
          </v-col>
          <v-col md="3">
            <!-- <BaseInput readonly :label="$t('booking')" v-model="modelMaster.BOOK_QTY" number precision="0" /> -->
						<BaseInput :label="$t('booking')" v-model="modelMaster.BOOK_QTY" number precision="0" @dblClick="onBooking1()" readonly>
							<template v-slot:append>
								<v-tooltip bottom>
									<template v-slot:activator="{ on }">
										<v-icon v-on="on" :color="currentTheme" @click="onBooking1()">mdi-window-restore</v-icon>
									</template>
								</v-tooltip>
							</template>
						</BaseInput>
          </v-col>
          <v-col md="3">
            <BaseInput readonly :label="$t('production_qty')" v-model="modelMaster.PROD_QTY" number precision="0" />
          </v-col>
          <v-col md="12" class="d-flex justify-end">
            <BaseButton icon_type="process" btn_text="bom" @onclick="onAction('bom')" :disabled="!modelMaster.SALE_M_PK" />
            <BaseButton icon_type="close" btn_text="close_booking" @onclick="onAction('close')" :disabled="modelMaster.BOOKING_CLOSE_YN != 'N'" />
            <BaseButton icon_type="confirm" btn_text="open_booking" @onclick="onAction('open')" :disabled="modelMaster.BOOKING_CLOSE_YN != 'Y'" />
            <BaseButton icon_type="process" btn_text="make_mr" @onclick="onAction('makeMR')" :disabled="!modelMaster.SALE_M_PK" />
          </v-col>
          <v-col md="12">
            <DataGridView
              ref="grdDetail"
              :max_height="640"
              :header="headerList.grdDetail"
              sel_procedure="LG_SEL_4044010_2"
              upd_procedure="SP_UPD_SH10010_D_NOCACHE"
              :filter_paras="[modelMaster.SALE_D_PK, modelMaster.PRO_ITEM_PK, modelMaster.BOM_VERSION]"
              :update_paras="[ 'PK', 'TSA_SALEORDER_PK', 'TCO_ITEM_PK', 'ITEM_CODE', 'ITEM_NAME', 'ITEM_UNIT', 'SIZE_NM', 'ORD_QTY', 'TAKEOUT_QTY', 'CANCEL_QTY', 'UNIT_PRICE', 'AMOUNT', 'VAT_RATE', 'CAP_COL', 'CAP_COL_NM', 'CAP_PRINT_TYPE', 'CAP_PRINT_COL', 'CAP_PRINT_COL_DESC', 'CAP_CHAR', 'BODY_COL', 'BODY_COL_NM', 'BODY_PRINT_TYPE', 'BODY_PRINT_COL', 'BODY_PRINT_COL_DESC', 'BODY_CHAR', 'ITEM_ETD', 'ITEM_ETA', 'ORD_ITEM_TYPE', 'DESCRIPTION', ]"
            />
          </v-col>
        </v-row>
      </v-col>
    </v-row>
    <ConfirmDialog ref="refConfirm" @onConfirm="onAction('confirm')" />
    <BOMDialog ref="refBOM" @callBackData="callBackBOM" />
    <MakeMRDialog ref="refMakeMR" />
    <BookingDialog ref="refBookingDialog" :objSend="objSend1" @callBackData="callBackDat1" />
  </v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",

  components: {
    ConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
    BookingDialog: () => import("@/components/dialog/BookingDialog"),
    BOMDialog: () => import("@/components/part/40/44/4044010_bom"),
    MakeMRDialog: () => import("@/components/part/40/44/4044010_make_mr"),
  },
  data: () => ({
		objSend1: {
			P_ITEM_PK:null,
			P_ORDER_D_PK:null,
			P_ORDER_QTY:0,
			P_PO_NO:"",
			P_SALEORDER_M_PK:null,
			P_TLG_WI_BOM_PK:0,
			P_BOM_VER:null,
		},
    isShowLeft: true,
    action: null,
    headerList: {
      grdSearch: [],
      grdDetail: [],
    },
    dataSearchList: {
      orderTypeList: [],
      factoryList: [],
      bookCloseList: [],
      makeMRList: [],
    },
    modelSearch: {
      FROM_DATE: null,
      TO_DATE: null,
      YEAR: null,
      WEEK: null,
      FACTORY: null,
      PO_NO: null,
      ITEM: null,
      ORDER_TYPE: null,
      BOOK_CLOSE: null,
      MAKE_MR: null,
      DESIGN: null,
      USER_YN: "N",
    },
    dataMasterList: {
      factoryList: [],
      orderTypeList: [],
    },
    modelMaster: {
      _rowstatus: null,
      SALE_M_PK: null,
      SALE_D_PK: null,
      PRO_ITEM_PK: null,
      BOM_VERSION: null,
      PO_NO: null,

      ORDER_DATE: null,
      SLIP_NO: null,
      PARTNER_NAME: null,
      ITEM_CODE: null,
      ITEM_NAME: null,
      ITEM: null,
      ORDER_QTY: null,
      BOOK_QTY: null,
      PROD_QTY: null,
      CUR_STOCK: null,
      BOOKING_CLOSE_YN: null,
      TLG_KL_RF_DESIGN_MAP_PK: null,
      DESIN_NM: null,
    },
    dataDetailList: {},
  }),
  async created() {
    await this.initDataList();
    await this.initHeaderList();
    await this.initModel();
  },
  mounted() {},
  watch: {},
  computed: {
		filterPara2(){ return [ this.modelSearch.FROM_DATE, this.modelSearch.TO_DATE, this.modelSearch.YEAR, this.modelSearch.WEEK, this.modelSearch.FACTORY, this.modelSearch.PO_NO, this.modelSearch.ITEM, this.modelSearch.ORDER_TYPE, this.modelSearch.BOOK_CLOSE, this.modelSearch.MAKE_MR, this.modelSearch.DESIGN, this.modelSearch.USER_YN, ] },
		filterPara1(){ return [ this.modelSearch.FROM_DATE, this.modelSearch.TO_DATE, this.modelSearch.YEAR, this.modelSearch.WEEK, this.modelSearch.FACTORY, this.modelSearch.PO_NO, this.modelSearch.ITEM, this.modelSearch.ORDER_TYPE, this.modelSearch.BOOK_CLOSE, this.modelSearch.MAKE_MR, this.modelSearch.DESIGN, this.modelSearch.USER_YN, ] },
    user() {
      return this.$store.getters["auth/user"];
    },
  },
  methods: {
		async callBackDat1(){
			this.showNotification("success",this.$t("Production_cons_qty_will_re-calculate..."),"",3000)
			const dso1 = { type: 'process', updpro: 'LG_PRO_4044010_01_3', para: [this.objSend1.P_ORDER_D_PK, this.objSend1.P_ITEM_PK, this.objSend1.P_BOM_VER], }
			// console.log('1 ', dso1);
			const res1 = await this._dsoCall(dso1, 'process', false)
			if(res1){
      	this.dsoMaster("select");
			}
		},
		onBooking1(){
			this.objSend1.P_ORDER_QTY = this.modelMaster.PROD_QTY
			this.objSend1.P_PO_NO = this.modelMaster.PO_NO
			this.$refs.refBookingDialog.dialogIsShow = true
		},
    async onAction(pos) {
      switch (pos) {
        case "search":
          this.$refs.grdSearch.loadData();
          break;
        case "grdSearchClick":
          this.modelMaster.SALE_M_PK = this.$refs.grdSearch.selectedDatas[0].SALE_M_PK;
          this.modelMaster.SALE_D_PK = this.$refs.grdSearch.selectedDatas[0].SALE_D_PK;
          this.modelMaster.PRO_ITEM_PK = this.$refs.grdSearch.selectedDatas[0].PRO_ITEM_PK;
          this.modelMaster.BOM_VERSION = this.$refs.grdSearch.selectedDatas[0].BOM_VERSION;

					this.objSend1.P_ITEM_PK = this.$refs.grdSearch.selectedDatas[0].PRO_ITEM_PK
					this.objSend1.P_ORDER_D_PK = this.$refs.grdSearch.selectedDatas[0].SALE_D_PK;
					this.objSend1.P_SALEORDER_M_PK = this.$refs.grdSearch.selectedDatas[0].SALE_M_PK
					this.objSend1.P_BOM_VER = this.$refs.grdSearch.selectedDatas[0].BOM_VERSION

          this.dsoMaster("select");
          this.$refs.grdDetail.loadData();
          break;
        case "bom":
          this.$refs.refBOM.SALE_D_PK = this.modelMaster.SALE_D_PK;
          this.$refs.refBOM.PRO_ITEM_PK = this.modelMaster.PRO_ITEM_PK;
          this.$refs.refBOM.dialogIsShow = true;
          break;
        case "open":
        case "close":
          this.action = pos;
          this.$refs.refConfirm.showConfirm(this.$t("do_you_want_to_" + this.action + "_booking_for") + " " + this.modelMaster.ITEM);
          break;
        case "confirm":
          await this._dsoCall(
            { type: "process", updpro: "LG_PRO_4044010", para: [this.modelMaster.SALE_D_PK, this.modelMaster.PRO_ITEM_PK, this.modelMaster.BOM_VERSION, this.action] },
            "update",
            true
          ).then((res) => {
            this.onAction("grdSearchClick");
          });
          break;
        case "makeMR":
          this.$refs.refMakeMR.SALE_D_PK = this.modelMaster.SALE_D_PK;
          this.$refs.refMakeMR.PO_NO = this.modelMaster.PO_NO;
          this.$refs.refMakeMR.ITEM_CODE = this.modelMaster.ITEM_CODE;
          this.$refs.refMakeMR.dialogIsShow = true;
          break;
        case "deleteMaster":
          this.modelMaster._rowstatus = "d";
          this.dsoMaster("update");
          this.$refs.grdSearch.loadData();
          break;
        case "saveMaster":
          if (this.modelMaster.END_BILL_TO_PK == null) {
            this.showNotification("danger", this.$t("can_not_save"), this.$t("please_input_customer"));
            return;
          } else if (this.modelMaster.SO_NO == null) {
            this.showNotification("danger", this.$t("can_not_save"), this.$t("please_input_po_no"));
            return;
          } else if (this.modelMaster.PO_DATE == null) {
            this.showNotification("danger", this.$t("can_not_save"), this.$t("please_input_po_date"));
            return;
          } else {
            this.dsoMaster("update");
            this.onAction("saveDetail");
            this.onAction("search");
          }
          break;
      }
    },

    async dsoMaster(action) {
      await this._dsoCall(
        {
          type: "control",
          selpro: "LG_SEL_4044010_1",
          para: [this.modelMaster.SALE_M_PK, this.modelMaster.SALE_D_PK, this.modelMaster.PRO_ITEM_PK, this.modelMaster.BOM_VERSION],
          data: this.modelMaster,
        },
        action,
        false
      ).then((res) => {
        if (res) {
          switch (action) {
            case "select":
              this.modelMaster = { ...res };
              this.modelMaster._rowstatus = "u";
              break;
          }
        }
      });
    },

    async callBackBOM(BOM) {
      this.$refs.grdSearch.selectedDatas[0].BOM_VERSION = await BOM;
      await this.onAction("grdSearchClick");
    },

    async initHeaderList() {
      this.headerList.grdSearch = [
        { dataField: "PO_NO", caption: this.$t("po_no"), allowEditing: false },
        { dataField: "ITEM_CODE", caption: this.$t("item_code"), allowEditing: false },
        { dataField: "ITEM_NAME", caption: this.$t("item_name"), allowEditing: false },
        { dataField: "CUST_ITEM_NM", caption: this.$t("cust_item"), allowEditing: false },
        { dataField: "ORD_UOM", caption: this.$t("uom"), allowEditing: false },
        { dataField: "ORD_QTY", caption: this.$t("qty"), allowEditing: false, formatFloat: 0 },
        { dataField: "BOM_VERSION", caption: this.$t("bom_version"), allowEditing: false },
        { dataField: "BOOKING_CLOSE_YN", caption: this.$t("booking_close"), allowEditing: false },
        { dataField: "MAKE_MR_YN", caption: this.$t("make_mr"), allowEditing: false },
        { dataField: "WEEK_NO", caption: this.$t("week_no"), allowEditing: false },
      ];
      this.headerList.grdDetail = [
        { dataField: "ITEM_CODE", caption: this.$t("prod_item_code"), allowEditing: false, fixed: true },
        { dataField: "ITEM_NAME", caption: this.$t("prod_item_name"), allowEditing: false, fixed: true },
        { dataField: "UOM", caption: this.$t("uom"), allowEditing: false, fixed: true },
        { dataField: "PRO_QTY", caption: this.$t("plan_qty"), allowEditing: false, fixed: true },
        { dataField: "WP_NAME", caption: this.$t("work_process"), allowEditing: false, fixed: true },
        { dataField: "M_ITEM_CODE", caption: this.$t("mat_code"), allowEditing: false, fixed: true },
        { dataField: "M_ITEM_NAME", caption: this.$t("mat_name"), allowEditing: false },
        { dataField: "M_UOM", caption: this.$t("uom"), allowEditing: false },
        { dataField: "NEED_QTY", caption: this.$t("need_qty"), allowEditing: false, formatFloat: 10 },
        { dataField: "LOSS_RATE", caption: this.$t("loss"), allowEditing: false, formatFloat: 5 },
        { dataField: "CONS_QTY", caption: this.$t("cons_qty"), allowEditing: false, formatFloat: 10 },
        { dataField: "PLAN_QTY", caption: this.$t("plan_qty"), allowEditing: false, formatFloat: 2 },
        { dataField: "BOOKING_QTY", caption: this.$t("booked_qty"), allowEditing: false, formatFloat: 2 },
        { dataField: "PARENT_BOOK_QTY", caption: this.$t("parent_book"), allowEditing: false, formatFloat: 2 },
        { dataField: "PLAN_BAL_QTY", caption: this.$t("plan_balance"), allowEditing: false, formatFloat: 2 },
        { dataField: "CUR_STOCK", caption: this.$t("common_stock_qty"), allowEditing: false, formatFloat: 2 },
      ];
    },

    async initDataList() {
      this.dataSearchList.factoryList = await this._getFactoryByUsery(this.user.PK, this.user.PR_LEVEL);
      const commoncode = await this._getCommonCode2(["LGSA1020", "LGMF0090", "LGCM0250", "LGCM0100", "LGCM0120", "LGCM0260", "LGCM0170", "LGCM0110", "LGCM0280"], this.user.TCO_COMPANY_PK);
      this.dataSearchList.orderTypeList = commoncode[0]; //LGSA1020
      this.dataMasterList.orderTypeList = commoncode[0]; //LGSA1020

      this.dataSearchList.bookCloseList = [
        { CODE: "Y", NAME: this.$t("Yes") },
        { CODE: "N", NAME: this.$t("No") },
      ];
      this.dataSearchList.makeMRList = [
        { CODE: "Y", NAME: this.$t("Yes") },
        { CODE: "N", NAME: this.$t("No") },
      ];
    },

    async initModel() {
      this.modelMaster._rowstatus = "i";
      this.modelMaster.PK = null;
      this.modelMaster.SO_NO = null;
      this.modelMaster.ORDER_DATE = new Date().toISOString().substr(0, 10).replaceAll("-", "");
      this.modelMaster.ORD_STATUS = null;
      this.modelMaster.BILL_TO_NAME = null;
      this.modelMaster.DELI_TO_PK = null;
      this.modelMaster.DELI_TO_NAME = null;
      this.modelMaster.DELI_METHOD = null;
      this.modelMaster.DELI_TERM = null;
      this.modelMaster.DELI_LOC_PK = null;
      this.modelMaster.DELI_LOC_NAME = null;
      this.modelMaster.SO_NO = null;
      this.modelMaster.DESCRIPTION = null;
      this.modelMaster.CCY_UNIT = null;
      this.modelMaster.EMP_PK = this.user.THR_ABEMP_PK;
      this.modelMaster.EMP_NAME = this.user.THR_ABEMP_PK ? this.user.EMP_ID + " * " + this.user.USER_NAME : null;
      this.modelMaster.TAX_RATE = null;
      this.modelMaster.ORDER_TYPE = null;
      this.modelMaster.PAY_FORM = null;
      this.modelMaster.SALE_REP = null;
      this.modelMaster.PAY_TERM = null;
      this.modelMaster.BUY_REP = null;
      this.modelMaster.CUSTOMER = null;
      this.modelMaster.ORDER_QTY = 0;
      this.modelMaster.ETD = null;
      this.modelMaster.ETA = null;
      this.modelMaster.EXCHANGE_RATE = null;
      this.modelMaster.PO_DATE = new Date().toISOString().substr(0, 10).replaceAll("-", "");
      this.modelMaster.TCO_DEPT_PK = null;
      this.modelMaster.PRODUCTION_INST_YN = "Y";
      this.modelMaster.DELI_REGION = null;
      this.modelMaster.TCO_BUSPLACE_PK = null;
      this.modelMaster.TCO_COMPANY_PK = this.user.TCO_COMPANY_PK;
      this.modelMaster.END_BILL_TO_PK = null;
      this.modelMaster.END_BILL_TO_NAME = null;
			setTimeout(() => {
				this.$refs.grdDetail.Clear();
			}, 10);
    },
  },
};
</script>
