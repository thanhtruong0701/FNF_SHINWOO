<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize">
  <v-row>
    <v-col :md="cols_left" class="clsLeft pa-1">
      <v-row dense>
        <v-col cols="12" class="pa-0">
          <v-card class="pa-2 py-0" outlined tile>
            <v-row dense class="pt-1">
              <v-col cols="4" class="pl-3">
                <!-- <datePicker dense :label="$t('from_close')" :defaultType="'startOfYear'" type='month' @returnValue="from_month = $event"></datePicker> -->
                <BaseDatePicker :label="$t('from_close')" v-model="from_month" month start></BaseDatePicker>
              </v-col>
              <v-col cols="4" class="pl-3">
                <!-- <datePicker dense :label="$t('to_close')" :type="'month'" @returnValue="to_month = $event"></datePicker> -->
                <BaseDatePicker :label="$t('to_close')" v-model="to_month" month default></BaseDatePicker>
              </v-col>
              <v-col cols="3">
                <!-- <v-btn icon tile :color="currentTheme" @click="On_Click('SEARCH_MST')">
                  <v-icon>mdi-magnify</v-icon>
                </v-btn> -->
                <div class="d-flex justify-end">
                    <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="On_Click('SEARCH_MST')" :disabled="isProcessing" />
                </div>
              </v-col>
            </v-row>
            <v-row dense>
              <v-col cols="12" class="pl-3">
                <BaseSelect :label="$t('company')" v-model="selectedCompany" :lstData="companyList" item-text="TEXT" item-value="PK" @change="GETBIZPLACE"/>
                <!-- <v-select dense hide-details item-value="PK" item-text="TEXT" :label="$t('company', 'common')" :items="companyList" v-model="selectedCompany" @change="GETBIZPLACE"></v-select> -->
              </v-col>
            </v-row>
            <v-row dense>
              <v-col cols="12" class="pl-3">
                <BaseSelect :label="$t('biz_place')" v-model="lstBizPlace" :lstData="bizPlaceList" item-text="TEXT" item-value="PK"/>
                <!-- <v-select dense hide-details item-value="PK" item-text="TEXT" :label="$t('biz_place')" :items="bizPlaceList" v-model="lstBizPlace"></v-select> -->
              </v-col>
            </v-row>
            <v-row dense>
              <v-col cols="12">
                <v-row>
                  <v-col cols="12">
                    <DataGridView ref="gridData_MST" :header="headerSearch" select_mode="Single" :auto_load="true" :max_height="windowHeight - 310" @cellClick="onCellClick" sel_procedure="LG_SEL_6085010" upd_procedure="" :filter_paras="[ from_month, to_month, selectedCompany, lstBizPlace ]" />
                  </v-col>
                </v-row>
              </v-col>
            </v-row>
          </v-card>
        </v-col>
      </v-row>
    </v-col>
    <v-col :md="cols_right" class="pa-1">
      <v-card>
        <v-row dense>
          <v-col cols="1">
            <v-btn icon tile color="success" @click="onShowLeft" :disabled="isProcessing">
              <v-icon>{{ this.isShowLeft == true ? 'mdi-arrow-left-thick' : 'mdi-arrow-right-thick' }} </v-icon>
            </v-btn>
          </v-col>
          <v-col cols="3">
            <BaseSelect :label="$t('company')" v-model="mstData.TCO_COMPANY_PK" :lstData="companyList1" item-text="TEXT" item-value="PK" @change="GETBIZPLACE1"/>
            <!-- <v-select dense hide-details background-color="yellow lighten-4" validate-on-blur :rules="validationRule.require" item-value="PK" item-text="TEXT" :label="$t('company')" :items="companyList1" v-model="mstData.TCO_COMPANY_PK" @change="GETBIZPLACE1"></v-select> -->
          </v-col>
          <v-col cols="3">
            <BaseSelect :label="$t('biz_place')" v-model="mstData.TCO_BUSPLACE_PK" :lstData="bizPlaceList1" item-text="TEXT" item-value="PK"/>
            <!-- <v-select dense hide-details :rules="validationRule.require" item-value="PK" item-text="TEXT" :label="$t('biz_place')" :items="bizPlaceList1" v-model="mstData.TCO_BUSPLACE_PK"></v-select> -->
          </v-col>
          <v-col cols="1">
            <BaseDatePicker :label="$t('month')" v-model="mstData.CLOSE_MONTH" month default></BaseDatePicker>
            <!-- <datePicker dense :inputValue="mstData.CLOSE_MONTH" :label="$t('month')" :type="'month'" @returnValue="month = $event"></datePicker> -->
          </v-col>
          <v-col cols="4">
            <div class="d-flex">
              <BaseButton icon_type="process" :btn_text="$t('load')" @onclick="On_Click('RELOAD')" :disabled="isProcessing" />
              <BaseButton icon_type="restore" :btn_text="$t('release')" @onclick="On_Click('RELEASE')" :disabled="isProcessing" />
            </div>
          </v-col>
        </v-row>
        <v-row dense>
          <v-col cols="1"></v-col>
          <v-col cols="3">
            <!-- <v-text-field dense readonly hide-details :label="$t('charge')" v-model="mstData.CHARGER_NAME" placeholder=" " /> -->
            <BaseInput :label="$t('charge')" v-model="mstData.CHARGER_NAME" />
          </v-col>
          <v-col cols="3">
            <BaseInput :label="$t('closing_date')" v-model="mstData.CRT_DT" />
            <!-- <v-text-field dense hide-details :label="$t('closing_date')" v-model="mstData.CRT_DT" placeholder=" " /> -->
          </v-col>
          <v-col cols="1" align="center">
            <b style="color:red; ">{{ $t('') }} {{ mstData.STATUS }}</b>
          </v-col>
          <v-col cols="4">
            <div class="d-flex">
              <BaseButton icon_type="confirm" :btn_text="$t('confirm')" @onclick="On_Click('CONFIRM')" :disabled="isProcessing" />
              <BaseButton icon_type="cancel" :btn_text="$t('unconfirm')" @onclick="On_Click('UNCONFIRM')" :disabled="isProcessing" />
            </div>
          </v-col>
        </v-row>
      </v-card>
      <v-row dense>
        <v-col cols="4" class="align-self-center pa-1">
          <v-btn-toggle dense mandatory :color="currentTheme" v-model="selectedTab">
            <v-btn value="tabDetail">{{ $t("detail") }}</v-btn>
            <v-btn value="tabSummary">{{ $t("summary") }}</v-btn>
          </v-btn-toggle>
        </v-col>
      </v-row>
      <!-- Data Table -->
      <v-row dense class="pl-3" v-show="selectedTab == 'tabDetail'">
        <v-row dense>
          <v-col cols="2" class="pl-5">
            <BaseDatePicker :label="$t('from')" v-model="from_date" default></BaseDatePicker>
            <!-- <datePicker :inputValue="from_date" :label="$t('from')" @returnValue="from_date = $event"> 
            </datePicker>-->
          </v-col>
          <v-col cols="2">
            <BaseDatePicker :label="$t('to')" v-model="to_date" default></BaseDatePicker>
            <!-- <datePicker :inputValue="to_date" :label="$t('to')" @returnValue="to_date = $event"> 
            </datePicker>-->
          </v-col>
          <v-col cols="3">
            <BaseSelect :label="$t('item')" v-model="selectItem" :lstData="lstItem" item-text="GRP_NM" item-value="PK"/>
            <!-- <v-select :items="lstItem" v-model="selectItem" item-text="GRP_NM" item-value="PK" :label="$t('item')" class="pr-2" :disabled="isProcessing" dense hide-details persistent-hint></v-select> -->
          </v-col>
          <v-col cols="3">
            <BaseInput :label="$t('item')" v-model="txtItem" />
            <!-- <v-text-field :label="$t('item')" v-model="txtItem" class="pr-2" placeholder="Item" :disabled="isProcessing" dense hide-details persistent-hint></v-text-field> -->
          </v-col>
          <v-col cols="2">
            <div class="d-flex">
              <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="On_Click('SEARCH_DTL')" :disabled="isProcessing" />
            </div>
            <!-- <v-btn icon tile :color="currentTheme" @click="On_Click('SEARCH_DTL')">
              <v-icon>mdi-magnify</v-icon>
            </v-btn> -->
          </v-col>
        </v-row>
        <v-row dense>
          <v-col cols="2" class="pl-5">
            <BaseSelect :label="$t('ware_house')" v-model="selectWH" :lstData="lstWH" item-text="NAME" item-value="PK"/>
            <!-- <v-select :items="lstWH" v-model="selectWH" item-text="NAME" item-value="PK" :label="$t('ware_house')" class="pr-2" :disabled="isProcessing" dense hide-details persistent-hint></v-select> -->
          </v-col>
          <v-col cols="2">
            <BaseSelect :label="$t('transaction')" v-model="selectedTrans" :lstData="lstTrans" item-text="NAME" item-value="CODE"/>
            <!-- <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('transaction')" :items="lstTrans" v-model="selectedTrans"></v-select> -->
          </v-col>
          <v-col cols="2">
            <BaseSelect :label="$t('transaction')" v-model="selectedTrType" :lstData="lstTrType" item-text="TRANS_NAME" item-value="TRANS_CODE"/>
            <!-- <v-select dense hide-details item-value="TRANS_CODE" item-text="TRANS_NAME" :label="$t('transaction')" :items="lstTrType" v-model="selectedTrType"></v-select> -->
          </v-col>
          <v-col cols="2" class="pl-5">
            <BaseSelect :label="$t('line')" v-model="selectLine" :lstData="lstLine" item-text="LINE_NAME" item-value="PK"/>
            <!-- <v-select :items="lstLine" v-model="selectLine" item-text="LINE_NAME" item-value="PK" :label="$t('line')" class="pr-2" :disabled="isProcessing" dense hide-details persistent-hint></v-select> -->
          </v-col>
          <v-col cols="2">
            <BaseInput :label="$t('slip_no')" v-model="txtSlipNo" />
            <!-- <v-text-field :label="$t('slip_no')" v-model="txtSlipNo" class="pr-2" placeholder="Slip_no" :disabled="isProcessing" dense hide-details persistent-hint></v-text-field> -->
          </v-col>
        </v-row>
        <v-col cols="12" class="py-0">
          <v-card class="py-0" tile v-resize="onResize">
            <DataGridView ref="grdDetail" :header="headerTab1" sel_procedure="LG_SEL_6085010_DETAIL" select_mode="Single" @is_process="isProcessing = $event" :filter_paras="[ MST_PK, from_date, to_date, selectItem, txtItem, selectWH, selectedTrans, selectedTrType, txtSlipNo, selectLine, ]" :is_allow_paste="false" :max_height="windowHeight - 350" />
          </v-card>
        </v-col>
      </v-row>
      <v-row dense class="pl-3" v-show="selectedTab == 'tabSummary'">
        <v-row dense>
          <v-col cols="4" class="pl-5">
            <BaseSelect :label="$t('ware_house')" v-model="selectWH_Sum" :lstData="lstWH" item-text="NAME" item-value="PK"/>
            <!-- <v-select attach="" :items="lstWH" v-model="selectWH_Sum" item-text="NAME" item-value="PK" :label="$t('ware_house')" class="pr-2" :disabled="isProcessing" dense hide-details persistent-hint></v-select> -->
          </v-col>
          <v-col cols="3">
            <BaseSelect :label="$t('transaction')" v-model="selectedItem_Sum" :lstData="lstItem_Sum" item-text="GRP_NM" item-value="PK"/>
            <!-- <v-select dense hide-details item-value="PK" item-text="GRP_NM" :label="$t('transaction')" :items="lstItem_Sum" v-model="selectedItem_Sum"></v-select> -->
          </v-col>
          <v-col cols="3">
            <BaseInput :label="$t('slip_no')" v-model="txtItem_Sum" />
            <!-- <v-text-field :label="$t('slip_no')" v-model="txtItem_Sum" class="pr-2" placeholder="Slip_no" :disabled="isProcessing" dense hide-details persistent-hint></v-text-field> -->
          </v-col>
          <v-col cols="2">
            <div class="d-flex">
              <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="On_Click('SEARCH_SUM')" :disabled="isProcessing" />
            </div>
            <!-- <v-btn icon tile :color="currentTheme" @click="On_Click('SEARCH_SUM')">
              <v-icon>mdi-magnify</v-icon>
            </v-btn> -->
          </v-col>
        </v-row>
        <v-col cols="12" class="py-0">
          <v-card class="py-0" tile v-resize="onResize">
            <DataGridView ref="grdSummary" :header="headerTab2" sel_procedure="LG_SEL_6085010_SUM" select_mode="Single" @is_process="isProcessing = $event" :filter_paras="[ MST_PK, mstData.CLOSE_MONTH, selectedItem_Sum, txtItem_Sum, selectWH_Sum, ]" :is_allow_paste="false" :max_height="windowHeight - 300" />
          </v-card>
        </v-col>
      </v-row>
    </v-col>
  </v-row>
  <confirm-dialog ref="dlg_Reload" @onConfirm="On_CallBack_Data(...arguments, 'RELOAD')"></confirm-dialog>
  <confirm-dialog ref="dlg_Release" @onConfirm="On_CallBack_Data(...arguments, 'RELEASE')"></confirm-dialog>
  <confirm-dialog ref="dlg_Conf" @onConfirm="On_CallBack_Data(...arguments, 'CONFIRM')"></confirm-dialog>
  <confirm-dialog ref="dlg_UnConf" @onConfirm="On_CallBack_Data(...arguments, 'UNCONFIRM')"></confirm-dialog>
  <alert-dialog ref="alertDialog"></alert-dialog>
</v-container>
</template>

<script>
export default {
  layout: 'default',
  middleware: 'user',

  components: {
    DataGridView: () => import("@/components/control/DataGridView"),
    accountDialog: () => import("@/components/dialog/AccountDialog"),
    datePicker: () => import("@/components/control/DatePicker"),
    AlertDialog: () => import("@/components/dialog/AlertDialog"),
    ConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
    partnerDialog: () => import("@/components/dialog/PartnerDialog"),
    transactionTypeDialog: () => import("@/components/dialog/TransactionTypeDialog"),
    EmployeeDialog: () => import("@/components/dialog/EmployeeDialog"),
    ConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
  },
  data: () => ({
    headerSearch: [],
    headerTab1: [],
    headerTab2: [],
    companyList: [],
    companyList1: [],
    selectedCompany: "",
    from_date: "",
    from_month: "",
    to_month: "",
    cols_right: 9,
    cols_left: 3,
    mstData: {},
    MST_PK: "",
    selectedTab: "",
    from_date: "",
    to_date: "",
    txtItem: "",
    lstItem: [],
    lstTrType: [],
    selectedTrType: "ALL",
    selectItem: "ALL",
    selectWH: "",
    lstWH: [],
    selectedTrans: "ALL",
    lstLine: [],
    selectLine: "ALL",
    txtSlipNo: "",
    selectWH_Sum: "",
    lstItem_Sum: [],
    selectedItem_Sum: "ALL",
    txtItem_Sum: "",
    Charger_PK: "",
    txtRequesterName: "",
    txtRequesterPK: "",
    isShowLeft: true,
    CLOSE_DT: "",
    rtnData: {},
    bizPlaceList: [],
    lstBizPlace: "",
    bizPlaceList1: [],
  }),

  computed: {
    user() {
      return this.$store.getters["auth/user"]
    },
    lstTrans() {
      return [{ CODE: "I", NAME: this.$t("i * in") }, { CODE: "O", NAME: this.$t("o * out") }, { CODE: "ALL", NAME: this.$t("select all") } ];
    },
  },
  mounted() {
    this.DSO_LST_6085010(['1', '1', '2', '3', '4', '5']);
    this.DSO_LST_6085010(['3', '1', '2', '3', '4', '5']);
    this.DSO_LST_6085010(['4', '1', '2', '3', '4', '5']);
    this.DSO_LST_6085010(['20', '1', '2', '3', '4', '5']);
  },
  created() {
    let today = new Date();
    this.selectedCompany = this.user.TCO_COMPANY_PK;
    this.mstData.TCO_COMPANY_PK = this.user.TCO_COMPANY_PK;
    this.mstData.STATUS_CODE = '1';
    this.getCompanyList();
    this.getWH();
    this.GETBIZPLACE();
    this.GETBIZPLACE1();
    this.initHeaader()
  },
  watch: {},
  methods: {
    initHeaader(){
      this.headerSearch = [
        { dataField: 'CLOSE_MONTH', caption: this.$t('closing_month'), allowEditing: true, dataType: 'month' },
        { dataField: 'STATUS', caption: this.$t('status'), allowEditing: true },
        { dataField: 'CHARGER_NAME', caption: this.$t('charge'), allowEditing: true },
        { dataField: 'CRT_DT', caption: this.$t('close_date'), allowEditing: true, dataType: 'date', format: this.curLang.DATE_FORMAT }
      ]
      this.headerTab1 = [
        { dataField: 'TRANS_NAME', caption: this.$t('trans_name'), allowEditing: false },
        { dataField: 'SLIP_NO', caption: this.$t('slip_no'), allowEditing: false },
        { dataField: 'WH_NAME', caption: this.$t('wh_name'), allowEditing: false },
        { dataField: 'TR_DATE', caption: this.$t('order_date'), allowEditing: false, dataType: 'date' },
        { dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false },
        { dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false },
        { dataField: 'QTY', caption: this.$t('qty'), allowEditing: false, dataType: 'number', formatFloat: 2 },
        { dataField: 'UOM', caption: this.$t('uom'), allowEditing: false },
        { dataField: 'DEBIT_ACC', caption: this.$t('debit_acc'), allowEditing: false },
        { dataField: 'CRDIT_ACC', caption: this.$t('crdit_acc'), allowEditing: false },
        { dataField: 'D_TAC_ABPL_NM', caption: this.$t('pl_debit'), allowEditing: false },
        { dataField: 'C_TAC_ABPL_NM', caption: this.$t('pl_credit'), allowEditing: false },
        { dataField: 'LINE_NAME', caption: this.$t('line_name'), allowEditing: false },
        { dataField: 'DEPT_NAME', caption: this.$t('derp_name'), allowEditing: false },
        { dataField: 'WH_NAME_REF', caption: this.$t('ref_wh_name'), allowEditing: false },
        { dataField: 'SLIP_TYPE', caption: this.$t('slip_type'), allowEditing: false },
        { dataField: 'PARTNER_NAME', caption: this.$t('supplier'), allowEditing: false },
      ]
      this.headerTab2 = [
        { dataField: 'WH_NAME', caption: this.$t('ware_house'), allowEditing: false },
        { dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false },
        { dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false },
        { dataField: 'UOM', caption: this.$t('uom'), allowEditing: false },
        { dataField: 'BEGIN_QTY', caption: this.$t('begin_qty'), allowEditing: false, dataType: 'number', formatFloat: 0 },
        { dataField: 'IN_QTY', caption: this.$t('in_qty'), allowEditing: false, dataType: 'number', formatFloat: 0 },
        { dataField: 'OUT_QTY', caption: this.$t('out_qty'), allowEditing: false, dataType: 'number', formatFloat: 0 },
        { dataField: 'END_QTY', caption: this.$t('end_qty'), allowEditing: false, dataType: 'number', formatFloat: 0 },
      ]
    },
    onShowLeft() {
      if (this.isShowLeft) {
        $(".clsLeft").hide()
        this.isShowLeft = false
        this.cols_right = 12
      } else {
        $(".clsLeft").show()
        this.isShowLeft = true
        if (this.windowWidth > 1919) {
          this.cols_left = 3
          this.cols_right = 9
        } else {
          this.cols_left = 4
          this.cols_right = 8
        }
      }
    },
    async GETBIZPLACE() {
      this.bizPlaceList = [];
      const dso_bizplace_list = {
        type: 'list',
        selpro: 'SYS_SEL_BIZ_PLACE_V2',
        para: [this.selectedCompany, this.user.PK]
      }
      this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
      if (this.bizPlaceList.length > 0) {
        this.lstBizPlace = this.bizPlaceList[0].PK;
        //this.mstData.TCO_BUSPLACE_PK = this.bizPlaceList[0].PK
      } else {
        this.lstBizPlace = [];
      }
    },
    async GETBIZPLACE1() {
      const dso_bizplace_list = {
        type: 'list',
        selpro: 'SYS_SEL_BIZ_PLACE_V2',
        para: [this.mstData.TCO_COMPANY_PK, this.user.PK]
      }
      this.bizPlaceList1 = await this._dsoCall(dso_bizplace_list, 'select', false)
      if (this.bizPlaceList1.length > 0) {
        this.mstData.TCO_BUSPLACE_PK = this.bizPlaceList1[0].PK;
      } else {
        this.lstBizPlace = [];
      }
    },

    onCellClick(item) {
      //  alert(item.data.PK);
      this.MST_PK = item.data.PK;
      this.searchMaster(item.data.PK);
      var val = item.data.CLOSE_MONTH;
      this.from_date = val + "01";
      this.to_date = val + this._maxDateOfMonth(val);
    },
    async searchMaster(p_tac_hgtrh_pk) {
      const dso = {
        type: "control",
        selpro: "LG_SEL_6085010_MASTER",
        para: [p_tac_hgtrh_pk]
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.mstData = result;
        this.On_Click('SEARCH_MST');
        this.On_Click('SEARCH_DTL');
        this.On_Click('SEARCH_SUM');
      }
    },
    async On_Click(obj) {
      switch (obj) {
        case "SEARCH_MST":
          await this.$refs.gridData_MST.loadData();
          break;
        case "SEARCH_DTL":
          if (this.MST_PK != undefined && this.MST_PK != "") {
            await this.$refs.grdDetail.loadData();
          } else {
            var MSG_ERR = "Select_one_Closing_Month!";
            this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
            return;
          }
          break;
        case "SEARCH_SUM":
          if (this.MST_PK != undefined || this.MST_PK != "") {
            await this.$refs.grdSummary.loadData();
          } else {
            var MSG_ERR = "Select_one_Closing_Month!";
            this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
            return;
          }
          break;
        case "RELOAD":
          this.$refs.dlg_Reload.showConfirm(this.$t("are_you_sure_to_reload"));
          break;
        case "RELEASE":
          if (this.MST_PK != undefined || this.MST_PK != "") {
            this.$refs.dlg_Release.showConfirm(this.$t("are_you_sure_to_release"));
          }
          break;
        case "CONFIRM":
          if (this.MST_PK != undefined || this.MST_PK != "") {
            this.$refs.dlg_Conf.showConfirm(this.$t("are_you_sure_to_confirm"));
          }
          break;
        case "UNCONFIRM":
          if (this.MST_PK != undefined || this.MST_PK != "") {
            this.$refs.dlg_UnConf.showConfirm(this.$t("are_you_sure_to_unconfirm"));
          }
          break;
      }
    },
    On_CallBack_Data(rtnMess, confirmYN, type) {
      switch (type) {
        case "RELOAD":
          this.ON_PROCESS_GENERARE(type, confirmYN);
          break;
        case "RELEASE":
          this.ON_PROCESS_GENERARE(type, confirmYN);
          break;
        case "CONFIRM":
          this.ON_PROCESS_GENERARE(type, confirmYN);
          break;
        case "UNCONFIRM":
          this.ON_PROCESS_GENERARE(type, confirmYN);
          break;
      }
    },

    /* handleReturn(rtnMess, yn) {
       this.rtnData = {
         message: rtnMess,
         confYN: yn
       }
     },*/
    async ON_PROCESS_GENERARE(obj, confirmYN) { //console.log(obj)
      switch (obj) {
        case "RELOAD":
          if (confirmYN == true) {
            this.txtRequesterPK = this.user.PK;
            this.txtRequesterName = this.user.USER_NAME;
            const dso = {
              type: "process",
              updpro: "LG_PRO_6085010",
              para: [this.mstData.CLOSE_MONTH, this.mstData.TCO_COMPANY_PK, this.mstData.TCO_BUSPLACE_PK, this.txtRequesterPK, this.txtRequesterName]
            };
            const result = await this._dsoCall(dso, "process", false);
            var return_msg = result[0].MASTER_PK;
            if (return_msg == 0) {
              this.showNotification("error", this.$t("fail!"), "", 1000);
            } else {
              this.showNotification("success", this.$t("sucessful"), "", 1000);
              this.MST_PK = "";
              this.mstData.CRT_DT = "";
              this.mstData.STATUS = "";
              this.On_Click('SEARCH_MST');
            }
          } else {
            return;
          }
          break;
        case "RELEASE":
          if (confirmYN == true) {
            const dso1 = {
              type: "process",
              updpro: "LG_PRO_6085010_RELEASE",
              para: [this.MST_PK]
            };
            const result1 = await this._dsoCall(dso1, "process", false);
            var return_msg = result1[0].RETURN_ID;
            if (return_msg == 0) {
              var MSG_ERR = "This month already confirmed! Can not Release data.";
              this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
              return;
            } else {
              this.showNotification("success", this.$t("release sucessful"), "", 1000);
              this.MST_PK = "0";
              this.mstData.CRT_DT = "";
              this.mstData.STATUS = "";
              this.On_Click('SEARCH_MST');
              this.On_Click('SEARCH_DTL');
              this.On_Click('SEARCH_SUM');
            }
          } else {
            return;
          }
          // this.showNotification(return_msg,  this.$t(result[0].RETURN_ID), "", 5000 );  
          break;
        case "CONFIRM":
          if (confirmYN == true) {
            const dso2 = {
              type: "process",
              updpro: "LG_PRO_6085010_CONFIRM",
              para: [this.MST_PK]
            };
            const result2 = await this._dsoCall(dso2, "process", false);
            var return_msg = result2[0].RETURN_ID;
            if (return_msg == 2) {
              var MSG_ERR = "This month already transfer to Accouting Department!Can not confirm data again.";
              this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
              return;
              //this.showNotification( "error", this.$t("this month already transfer to accouting department!can not confirm data again!"), "", 1000);
            } else if (return_msg == 3) {
              var MSG_ERR = "Please input Cost Center or account code enough!.";
              this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
              return;
            } else {
              this.showNotification("success", this.$t("confirm sucessful"), "", 1000);
              this.searchMaster(this.MST_PK);
            }
          } else {
            return;
          }
          break;
        case "UNCONFIRM":
          if (confirmYN == true) {
            const dso3 = {
              type: "process",
              updpro: "LG_PRO_6085010_UNCONFIRM",
              para: [this.MST_PK]
            };
            const result3 = await this._dsoCall(dso3, "process", false);
            var return_msg = result3[0].RETURN_ID;
            if (return_msg == 0) {
              var MSG_ERR = "Data already closee!Can not unconfirm data .";
              this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
              return;
              //this.showNotification( "error", this.$t("this month already transfer to accouting department!can not confirm data again!"), "", 1000);
            } else {
              this.showNotification("success", this.$t("unconfirm sucessful"), "", 1000);
              this.searchMaster(this.MST_PK);
            }
          } else {
            return;
          }
          break;
      }
    },
    async DSO_LST_6085010(_param) {
      const dso = {
        type: 'list',
        selpro: 'LG_GET_COMMON_LIST',
        para: _param
      }
      switch (_param[0]) {
        case "1":
          this.lstItem = await this._dsoCall(dso, 'select', false);
          break;
        case "3":
          this.lstTrType = await this._dsoCall(dso, 'select', false);
          break;
        case "4":
          this.lstLine = await this._dsoCall(dso, 'select', false);
          break;
        case "20":
          this.lstItem_Sum = await this._dsoCall(dso, 'select', false);
          this.lstItem_Sum.push({ PK: "ALL", GRP_NM: this.$t("select all") });
          this.selectedItem_Sum = "ALL";
          break;
      }
    },
    async getWH() {
      const dso = {
        type: "list",
        selpro: "ACNT_SP_SEL_WH",
        para: [this.selectedCompany]
      };
      const result = await this._dsoCall(dso, "select", false);
      var add_result = {
        PK: "ALL",
        NAME: this.$t("select_all")
      };
      if (result) {
        result.push(add_result);
        this.lstWH = result;
        this.selectWH = "ALL";
        this.selectWH_Sum = "ALL";
      } else {
        this.lstWH = add_result;
      }
    },
    async getCompanyList() {
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY_ALL",
        para: [this.user.PK]
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result.length > 0) {
        this.companyList = result;
        this.companyList1 = result;
      } else {
        this.companyList = [];
        this.companyList1 = [];
      }
    },
  }
}
</script>
