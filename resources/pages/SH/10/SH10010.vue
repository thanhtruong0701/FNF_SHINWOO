<template>
<v-container fluid v-resize="onResize">
  <v-row class="pt-1" dense>
      <v-col md="3" :class="!isShowLeft ? 'd-none' : null">
        <v-row class="pt-1" dense>
          <v-col md="5">
            <BaseDatePicker v-model="modelSearch.FROM_DATE" :label="$t('from_date')" pretoday="7"/>
          </v-col>
          <v-col md="5">
            <BaseDatePicker today v-model="modelSearch.TO_DATE" :label="$t('to_date')"/>
          </v-col>
          <v-col md="2" class="d-flex justify-center">
            <BaseButton btn_type="icon" icon_type="search" :disabled="isProcessing" @onclick="onClick('search')" />
          </v-col>
        </v-row>
        <v-row class="pt-1" dense>
          <v-col md="12">
            <BaseInput :label="$t('so_no')" v-model="modelSearch.SLIP_NO" />
          </v-col>
        </v-row>
        <v-row class="pt-1" dense>
          <v-col md="12">
            <BaseInput :label="$t('customer')" v-model="modelSearch.CUSTOMER" />
          </v-col>
        </v-row>
        <v-row class="pt-1" dense>
          <v-col md="12">
            <BaseSelect :label="$t('plant')" v-model="modelSearch.PLANT" :lstData="dataSearchList.plantList" item-text="NM" item-value="PK" :text_all="$t('all')" />
          </v-col>
        </v-row>
        <v-row class="pt-1" dense>
          <v-col md="12">
            <BaseSelect :label="$t('status')" v-model="modelSearch.STATUS" :lstData="dataSearchList.statusList" item-text="NAME" item-value="CODE" :text_all="$t('all')" />
          </v-col>
        </v-row>
        <v-row class="pt-1" dense>
          <v-col cols="12">
            <DataGridView
              ref="grdSearch"
              select_mode="Single"
              :max_height="600"
              :header="headerList.grdSearch"
              sel_procedure="SP_SEL_SH10010_NOCACHE"
              :filter_paras="[
                this.modelSearch.FROM_DATE,
                this.modelSearch.TO_DATE,
                this.modelSearch.SLIP_NO,
                this.modelSearch.CUSTOMER,
                this.modelSearch.PLANT,
                this.modelSearch.STATUS,
              ]"
              @cellClick="onClick('grdSearchClick')"
            />
          </v-col>
        </v-row>
      </v-col>
      <v-col :md="isShowLeft ? 9 : 12">
          <v-row class="pt-1" dense>
            <v-col md="1" class="d-flex justify-start">
              <BaseButton btn_type="icon" :icon_type="this.isShowLeft ? 'left' : 'right'" :btn_text="$t(this.isShowLeft ? 'hide' : 'show')" @onclick="isShowLeft = !isShowLeft" />
            </v-col>
            <v-col md="2">
              <BaseInput readonly :label="$t('request_production_no')" v-model="modelMaster.SLIP_NO" />
            </v-col>
            <v-col md="3">
              <BaseSelect :label="$t('plant')" v-model="modelMaster.TCO_BUSPLACE_PK" :lstData="dataMasterList.plantList" item-text="NM" item-value="PK" :text_all="$t('none')" />
            </v-col>
            <v-col md="2">
              <BaseDatePicker today v-model="modelMaster.ORDER_DT" :label="$t('request_date')"/>
            </v-col>
            <v-col md="2">
              <BaseSelect :label="$t('status')" v-model="modelMaster.ORD_STATUS" :lstData="dataMasterList.statusList" item-text="NAME" item-value="CODE" :text_all="$t('none')" />
            </v-col>
            <v-col md="2" class="d-flex justify-end">
              <BaseButton btn_type="icon" icon_type="new" @onclick="onClick('newMaster')" :disabled="isProcessing" />
              <BaseButton btn_type="icon" icon_type="delete" @onclick="onClick('deleteMaster')" :disabled="isProcessing" />
              <BaseButton btn_type="icon" icon_type="save" @onclick="onClick('saveMaster')" :disabled="isProcessing" />
              <BaseButton btn_type="icon" icon_type="pdf" @onclick="modelMaster.PK ? onClick('pdf') : showNotification('warning', $t('print_report'), $t('please_select_master_to_print_report'))" :disabled="isProcessing"/>
              <BaseButton btn_type="icon" icon_type="excel" @onclick="modelMaster.PK ? onClick('excel') : showNotification('warning', $t('print_report'), $t('please_select_master_to_print_report'))" :disabled="isProcessing"/>
            </v-col>
          </v-row>
          <v-row class="pt-1" dense>
            <v-col md="3">
              <BaseSelect :label="$t('company')" v-model="modelMaster.TCO_COMPANY_PK" :lstData="dataMasterList.companyList" item-text="TEXT" item-value="PK" />
            </v-col>
            <v-col md="3">
              <BaseSelect :label="$t('type')" v-model="modelMaster.ORDER_TYPE" :lstData="dataMasterList.orderTypeList" item-text="NAME" item-value="CODE" :text_all="$t('none')" />
            </v-col>
            <v-col md="2">
              <BaseInput :label="$t('po_no')" v-model="modelMaster.PO_NO" />
            </v-col>
            <v-col md="2">
              <BaseDatePicker today v-model="modelMaster.PO_DATE" :label="$t('po_date')"/>
            </v-col>
            <v-col md="2" class="d-flex justify-center">
              <BaseCheckbox :label="$t('production_inst')" v-model="modelMaster.PRODUCTION_INST_YN" true-value="Y" false-value="N" />
            </v-col>
          </v-row>
          <v-row class="pt-1" dense>
            <v-col md="12">
              <BaseTabs>
                <BaseTab :name="$t('general_info')">
                  <v-row dense>
                    <v-col md="6">
                      <BaseSelect :label="$t('department')" v-model="modelMaster.TCO_DEPT_PK" :lstData="dataMasterList.deptList" item-text="TEXT" item-value="PK" :text_all="$t('none')" />
                    </v-col>
                    <v-col md="6">
                      <BaseInput readonly :label="$t('sale_person')" v-model="modelMaster.EMP_NAME" :placeholder="$t('doubleclick_to_get_data')" @dblClick="onClick('popEmployee')">
                        <template v-slot:append>
                          <div class="d-flex">
                            <BaseIcon icon_size icon_type="popup" @click="onClick('popEmployee')" class="mr-2" />
                            <BaseIcon icon_size icon_type="reset" @click="onClick('resetEmployee')" />
                          </div>
                        </template>
                      </BaseInput>
                    </v-col>
                  </v-row>
                  <v-row class="pt-1" dense>
                    <v-col md="6">
                      <BaseInput readonly :label="$t('purchaser')" v-model="modelMaster.BILL_TO_NAME" :placeholder="$t('doubleclick_to_get_data')" @dblClick="onClick('popPurchaser')">
                        <template v-slot:append>
                          <div class="d-flex">
                            <BaseIcon icon_size icon_type="popup" @click="onClick('popPurchaser')" class="mr-2" />
                            <BaseIcon icon_size icon_type="reset" @click="onClick('resetPurchaser')" />
                          </div>
                        </template>
                      </BaseInput>
                    </v-col>
                    <v-col md="6">
                      <BaseInput readonly :label="$t('deli_to')" v-model="modelMaster.DELI_TO_NAME" :placeholder="$t('doubleclick_to_get_data')" @dblClick="onClick('popDeliTo')">
                        <template v-slot:append>
                          <div class="d-flex">
                            <BaseIcon icon_size icon_type="popup" @click="onClick('popDeliTo')" class="mr-2" />
                            <BaseIcon icon_size icon_type="reset" @click="onClick('resetDeliTo')" />
                          </div>
                        </template>
                      </BaseInput>
                    </v-col>
                  </v-row>
                  <v-row class="pt-1" dense>
                    <v-col md="6">
                      <BaseInput readonly :label="$t('end_customer')" v-model="modelMaster.END_BILL_TO_NAME" :placeholder="$t('doubleclick_to_get_data')" @dblClick="onClick('popEndCustomer')">
                        <template v-slot:append>
                          <div class="d-flex">
                            <BaseIcon icon_size icon_type="popup" @click="onClick('popEndCustomer')" class="mr-2" />
                            <BaseIcon icon_size icon_type="reset" @click="onClick('resetEndCustomer')" />
                          </div>
                        </template>
                      </BaseInput>
                    </v-col>
                    <v-col md="3">
                      <BaseInput readonly :label="$t('deli_loc')" v-model="modelMaster.DELI_LOC_NAME" :placeholder="$t('doubleclick_to_get_data')" @dblClick="onClick('popDeliLoc')">
                        <template v-slot:append>
                          <div class="d-flex">
                            <BaseIcon icon_size icon_type="popup" @click="onClick('popDeliLoc')" class="mr-2" />
                            <BaseIcon icon_size icon_type="reset" @click="onClick('resetDeliLoc')" />
                          </div>
                        </template>
                      </BaseInput>
                    </v-col>
                    <v-col md="3">
                      <BaseSelect :label="$t('deli_method')" v-model="modelMaster.DELI_METHOD" :lstData="dataMasterList.deliMethodList" item-text="NAME" item-value="CODE" :text_all="$t('none')" />
                    </v-col>
                  </v-row>
                  <v-row class="pt-1" dense>
                    <v-col md="3">
                      <BaseSelect :label="$t('deli_region')" v-model="modelMaster.DELI_REGION" :lstData="dataMasterList.deliRegionList" item-text="NAME" item-value="CODE" :text_all="$t('none')" />
                    </v-col>
                    <v-col md="3">
                      <BaseSelect :label="$t('deli_term')" v-model="modelMaster.DELI_TERM" :lstData="dataMasterList.deliTermList" item-text="NAME" item-value="CODE" :text_all="$t('none')" />
                    </v-col>
                    <v-col md="3">
                      <BaseDatePicker v-model="modelMaster.ETD" :label="$t('etd')" @change="alert(1)"/>
                    </v-col>
                    <v-col md="3">
                      <BaseDatePicker v-model="modelMaster.ETA" :label="$t('eta')" @change="alert(2)"/>
                    </v-col>
                  </v-row>
                </BaseTab>
                <BaseTab :name="$t('extension_info')">
                  <v-row dense>
                    <v-col md="4">
                      <BaseInput readonly :label="$t('order_amount')" v-model="modelMaster.ORD_AMT" precision="3" number />
                    </v-col>
                    <v-col md="4">
                      <BaseSelect :label="$t('currency')" v-model="modelMaster.CCY_UNIT" :lstData="dataMasterList.ccyUnitList" item-text="NAME" item-value="CODE" :text_all="$t('none')" />
                    </v-col>
                    <v-col md="4">
                      <BaseInput :label="$t('ex_rate')" v-model="modelMaster.EXCHANGE_RATE" precision="3" number />
                    </v-col>
                  </v-row>
                  <v-row class="pt-1" dense>
                    <v-col md="4">
                      <BaseSelect :label="$t('tax_rate')" v-model="modelMaster.TAX_RATE" :lstData="dataMasterList.taxRateList" item-text="NAME" item-value="CODE" :text_all="$t('none')" />
                    </v-col>
                    <v-col md="4">
                      <BaseSelect :label="$t('payment_method')" v-model="modelMaster.PAY_FORM" :lstData="dataMasterList.payFormList" item-text="NAME" item-value="CODE" :text_all="$t('none')" />
                    </v-col>
                    <v-col md="4">
                      <BaseInput :label="$t('sale_rep')" v-model="modelMaster.SALE_REP" />
                    </v-col>
                  </v-row>
                  <v-row class="pt-1" dense>
                    <v-col md="4">
                      <BaseInput readonly :label="$t('total_amount')" v-model="modelMaster.TOTAL_AMOUNT" precision="3" number />
                    </v-col>
                    <v-col md="4">
                      <BaseSelect :label="$t('payment_term')" v-model="modelMaster.PAY_TERM" :lstData="dataMasterList.payTermList" item-text="NAME" item-value="CODE" :text_all="$t('none')" />
                    </v-col>
                    <v-col md="4">
                      <BaseInput :label="$t('buy_rep')" v-model="modelMaster.BUY_REP" />
                    </v-col>
                  </v-row>
                  <v-row class="pt-1" dense>
                    <v-col md="12">
                      <BaseTextarea rows="1" :label="$t('remarks')" v-model="modelMaster.DESCRIPTION" />
                    </v-col>
                  </v-row>
                </BaseTab>
              </BaseTabs>
            </v-col>
          </v-row>
          <v-row class="pt-1">
            <v-col md="12" class="d-flex justify-end">
              <BaseButton btn_type="icon" icon_type="new" @onclick="onClick('newDetail')" :disabled="isProcessing" />
              <BaseButton btn_type="icon" icon_type="delete" @onclick="onClick('deleteDetail')" :disabled="isProcessing" />
              <BaseButton btn_type="icon" icon_type="save" @onclick="onClick('saveDetail')" :disabled="isProcessing" />
            </v-col>
          </v-row>
          <v-row dense>
            <v-col md="12">
              <DataGridView
                ref="grdDetail"
                :max_height="445"
                :header="headerList.grdDetail"
                @row-updated="rowUpdatedDetail"
                sel_procedure="SP_SEL_SH10010_D_NOCACHE"
                upd_procedure="SP_UPD_SH10010_D_NOCACHE"
                :filter_paras="[modelMaster.PK]"
                :update_paras="[
                  'PK',
                  'TSA_SALEORDER_PK',
                  'TCO_ITEM_PK',
                  'ITEM_CODE',
                  'ITEM_NAME',
                  'ITEM_UNIT',
                  'SIZE_NM',
                  'ORD_QTY',
                  'TAKEOUT_QTY',
                  'CANCEL_QTY',
                  'UNIT_PRICE',
                  'AMOUNT',
                  'VAT_RATE',
                  'CAP_COL',
                  'CAP_COL_NM',
                  'CAP_PRINT_TYPE',
                  'CAP_PRINT_COL',
                  'CAP_PRINT_COL_DESC',
                  'CAP_CHAR',
                  'BODY_COL',
                  'BODY_COL_NM',
                  'BODY_PRINT_TYPE',
                  'BODY_PRINT_COL',
                  'BODY_PRINT_COL_DESC',
                  'BODY_CHAR',
                  'ITEM_ETD',
                  'ITEM_ETA',
                  'ORD_ITEM_TYPE',
                  'DESCRIPTION',
                ]"
              />
            </v-col>
          </v-row>
      </v-col>
    </v-row>
    <EmployeeDialog ref="refEmployee" @callBackData="callBackEmployee" />
    <PartnerDialog ref="refPurchaser" @callBackData="callBackPurchaser" />
    <PartnerDialog ref="refDeliTo" @callBackData="callBackDeliTo" />
    <PartnerDialog ref="refCustomer" @callBackData="callBackEndCustomer" />
    <FreeItemTCODialog ref="refFreeItemTCO" @callBackData="callBackFreeItemTCO" />
</v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",

  components: {
    EmployeeDialog: () => import("@/components/dialog/EmployeeDialog"),
    PartnerDialog: () => import("@/components/dialog/PartnerDialog"),
    FreeItemTCODialog: () => import("@/components/dialog/FreeItemTCODialog"),
  },
  data: () => ({
    isShowLeft: true,
    headerList:{
      grdSearch: [],
      grdDetail: [],
    },
    dataSearchList:{
      statusList: [],
      plantList: [],
    },
    modelSearch: {
      FROM_DATE: null,
      TO_DATE: null,
      SLIP_NO: null,
      CUSTOMER : null,
      PLANT: null,
      STATUS: null,
    },
    dataMasterList:{
      deptList: [],
      plantList: [],
      companyList: [],
      orderTypeList: [],
      deliMethodList: [],
      deliTermList: [],
      ccyUnitList: [],
      payTermList: [],
      taxRateList: [],
      payFormList: [],
      deliRegionList: [],
    },
    modelMaster: {
      _rowstatus: null,
      PK: null,
      SLIP_NO: null,
      ORDER_DT: null,
      ORD_STATUS: null,
      BILL_TO_PK: null,
      BILL_TO_NAME: null,
      DELI_TO_PK: null,
      DELI_TO_NAME: null,
      DELI_METHOD: null,
      DELI_TERM: null,
      DELI_LOC_PK: null,
      DELI_LOC_NAME: null,
      PO_NO: null,
      DESCRIPTION: null,
      CCY_UNIT: null,
      EMP_PK: null,
      EMP_NAME: null,
      TAX_RATE: null,
      ORDER_TYPE: null,
      PAY_FORM: null,
      SALE_REP: null,
      PAY_TERM: null,
      BUY_REP: null,
      ORD_AMT: null,
      TOTAL_AMOUNT: null,
      ETD: null,
      ETA: null,
      EXCHANGE_RATE: null,
      PO_DATE: null,
      TCO_DEPT_PK: null,
      PRODUCTION_INST_YN: null,
      DELI_REGION: null,
      TCO_BUSPLACE_PK: null,
      TCO_COMPANY_PK: null,
      END_BILL_TO_PK: null,
      END_BILL_TO_NAME: null,
    },
    dataDetailList: {
      gelatinTypeList: [],
    },
  }),
  async created() {
    await this.initDataList();
    await this.initHeaderList();
    await this.initModel();
  },
  mounted() {
  },
  watch: {
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
  },
  methods: {
    async onClick(pos) {
      switch(pos){
        case "popEmployee":
          this.$refs.refEmployee.dialogIsShow = true;
          break;
        case "popPurchaser":
          if (this.$refs.grdDetail.dataList.length) {
              this.showNotification("danger", this.$t("warning"), this.$t("can_not_change_purchaser_when_you_have_selected_item"));
              return;
          }
          else{
            this.$refs.refPurchaser.dialogIsShow = true;
          }
          break;
        case "popDeliTo":
          if (this.$refs.grdDetail.dataList.length) {
              this.showNotification("danger", this.$t("warning"), this.$t("can_not_change_deli_to_when_you_have_selected_item"));
              return;
          }
          else{
            this.$refs.refDeliTo.dialogIsShow = true;
          }
          break;
        case "popDeliLoc":
          if (this.$refs.grdDetail.dataList.length) {
              this.showNotification("danger", this.$t("warning"), this.$t("can_not_change_deli_loc_when_you_have_selected_item"));
              return;
          }
          else{
            this.$refs.refDeliLoc.dialogIsShow = true;
          }
          break;
        case "popEndCustomer":
          if (this.$refs.grdDetail.dataList.length) {
              this.showNotification("danger", this.$t("warning"), this.$t("can_not_change_customer_when_you_have_selected_item"));
              return;
          }
          else{
            this.$refs.refCustomer.dialogIsShow = true;
          }
          break;
        case "resetEmployee":
          this.modelMaster.EMP_PK = null;
          this.modelMaster.EMP_NAME = null;
          break;
        case "resetPurchaser":
          if (this.$refs.grdDetail.dataList.length) {
              this.showNotification("danger", this.$t("warning"), this.$t("can_not_change_purchaser_when_you_have_selected_item"));
              return;
          }
          else {
            this.modelMaster.BILL_TO_PK = null;
            this.modelMaster.BILL_TO_NAME = null;
          }
          break;
        case "resetDeliTo":
          if (this.$refs.grdDetail.dataList.length) {
              this.showNotification("danger", this.$t("warning"), this.$t("can_not_change_deli_id_when_you_have_selected_item"));
              return;
          }
          else {
            this.modelMaster.DELI_TO_PK = null;
            this.modelMaster.DELI_TO_NAME = null;
          }
          break;
        case "resetDeliLoc":
          if (this.$refs.grdDetail.dataList.length) {
              this.showNotification("danger", this.$t("warning"), this.$t("can_not_change_deli_loc_when_you_have_selected_item"));
              return;
          }
          else {
            this.modelMaster.DELI_LOC_PK = null;
            this.modelMaster.DELI_LOC_NAME = null;
          }
          break;
        case "resetEndCustomer":
          if (this.$refs.grdDetail.dataList.length) {
              this.showNotification("danger", this.$t("warning"), this.$t("can_not_change_customer_when_you_have_selected_item"));
              return;
          }
          else {
            this.modelMaster.END_BILL_TO_PK = null;
            this.modelMaster.END_BILL_TO_NAME = null;
          }
          break;
        case "search":
          this.$refs.grdSearch.loadData();
          break;
        case "grdSearchClick":
          this.modelMaster.PK = this.$refs.grdSearch.selectedDatas[0].PK;
          this.dsoMaster("select");
          this.$refs.grdDetail.loadData();
          break;
        case "newMaster":
          this.initModel();
          break;
        case "deleteMaster":
          this.modelMaster._rowstatus = "d";
          this.dsoMaster("update");
          this.$refs.grdSearch.loadData();
          break;
        case "saveMaster":
          if (this.modelMaster.BILL_TO_PK == null) {
            this.showNotification("danger", this.$t("can_not_save"), this.$t("please_input_purchaser"));
            return;
          }
          else if (this.modelMaster.END_BILL_TO_PK == null) {
            this.showNotification("danger", this.$t("can_not_save"), this.$t("please_input_customer"));
            return;
          }
          else if (this.modelMaster.PO_NO == null) {
            this.showNotification("danger", this.$t("can_not_save"), this.$t("please_input_po_no"));
            return;
          }
          else if (this.modelMaster.PO_DATE == null) {
            this.showNotification("danger", this.$t("can_not_save"), this.$t("please_input_po_date"));
            return;
          }
          else{
            this.dsoMaster("update");
            this.onClick("saveDetail");
            this.onClick("search");
          }
          break;
        case "newDetail":
          this.$refs.refFreeItemTCO.dataGrid1 = [];
          this.$refs.refFreeItemTCO.dataGrid2 = [];
          this.$refs.refFreeItemTCO.dialogIsShow = true;
          break;
        case "deleteDetail":
          this.$refs.grdDetail.deleteRows();
          break;
        case "saveDetail":
          let data = this.$refs.grdDetail.dataList;
          for (let i = 0; i < data.length; i++) {
            if(!data[i].ORD_QTY){
              this.showNotification("danger", this.$t("can_not_save"), this.$t("please_input_ord_qty_at_" + (i+1)));
              return;
            }
          }
          this.$refs.grdDetail.saveData();
          break;
        case "pdf":
          this.report("pdf");
          break;
        case "excel":
          this.report_1("xlsx");
          break;
      }
    },

    async dsoMaster(action){
      await this._dsoCall({
        type: "control",
        selpro: "SP_SEL_SH10010_M_NOCACHE",
        updpro: "SP_UPD_SH10010_M_NOCACHE",
        para: [this.modelMaster.PK],
        elname: [
          "_rowstatus",
          "PK",
          "SLIP_NO",
          "ORDER_DT",
          "ORD_STATUS",
          "BILL_TO_PK",
          "BILL_TO_NAME",
          "DELI_TO_PK",
          "DELI_TO_NAME",
          "DELI_METHOD",
          "DELI_TERM",
          "DELI_LOC_PK",
          "DELI_LOC_NAME",
          "PO_NO",
          "DESCRIPTION",
          "CCY_UNIT",
          "EMP_PK",
          "EMP_NAME",
          "TAX_RATE",
          "ORDER_TYPE",
          "PAY_FORM",
          "SALE_REP",
          "PAY_TERM",
          "BUY_REP",
          "ORD_AMT",
          "TOTAL_AMOUNT",
          "ETD",
          "ETA",
          "EXCHANGE_RATE",
          "PO_DATE",
          "TCO_DEPT_PK",
          "PRODUCTION_INST_YN",
          "DELI_REGION",
          "TCO_BUSPLACE_PK",
          "TCO_COMPANY_PK",
          "END_BILL_TO_PK",
          "END_BILL_TO_NAME",
        ],
        data: this.modelMaster,
      }, action, false).then((res) => {
        if(res){
          switch(action){
            case "select":
              this.modelMaster = {...res};
              this.modelMaster._rowstatus = "u";
              break;
            case "update":
              switch(this.modelMaster._rowstatus){
                case "i":
                  this.modelMaster = {...res};
                  this.modelMaster._rowstatus = "u";
                  break
                case "u":
                  this.modelMaster = {...res};
                  this.modelMaster._rowstatus = "u";
                  break;
                case "d":
                  this.onClick('newMaster');
                  break;
              }
              break;
            }
          }
      });
    },

    rowUpdatedDetail(res){
      if(res.data.ORD_QTY && res.data.UNIT_PRICE){
        res.data.AMOUNT = res.data.ORD_QTY * res.data.UNIT_PRICE;
      }
      else{
        res.data.AMOUNT = 0;
      }

      res.data.TAKEOUT_QTY = res.data.ORD_QTY;
      res.data.CANCEL_QTY = res.data.ORD_QTY - res.data.TAKEOUT_QTY;

      let total_amount = 0;

      for(let row of this.$refs.grdDetail.dataList){
        total_amount += row.AMOUNT;
      }

      this.modelMaster.TOTAL_AMOUNT = total_amount;
      this.modelMaster.ORD_AMT = total_amount;
    },

    callBackEmployee(data){
      this.modelMaster.EMP_PK = data.PK;
      this.modelMaster.EMP_NAME = data.EMP_ID + " - " + data.FULL_NAME;
    },

    callBackPurchaser(data){
      this.modelMaster.BILL_TO_PK = data.PK;
      this.modelMaster.BILL_TO_NAME = data.PARTNER_ID + " - " + data.PARTNER_NAME;
    },

    callBackDeliTo(data){
      this.modelMaster.DELI_TO_PK = data.PK;
      this.modelMaster.DELI_TO_NAME = data.PARTNER_ID + " - " + data.PARTNER_NAME;
    },

    callBackDeliLoc(data){
      // this.modelMaster.DELI_LOC_PK = data.PK;
      // this.modelMaster.DELI_LOC_NAME = data.PARTNER_ID + " - " + data.PARTNER_NAME;
    },

    callBackEndCustomer(data){
      this.modelMaster.END_BILL_TO_PK = data.PK;
      this.modelMaster.END_BILL_TO_NAME = data.PARTNER_ID + " - " + data.PARTNER_NAME;
    },

    callBackFreeItemTCO(data){
      for (var i = 0; i < data.length; i++) {
            this.$refs.grdDetail.addRowStruct({
              PK: null,
              TSA_SALEORDER_PK: this.modelMaster.PK,
              TCO_ITEM_PK: data[i].TCO_ITEM_PK,
              ITEM_CODE: data[i].ITEM_CODE,
              ITEM_NAME: data[i].ITEM_NAME,
              ITEM_UNIT: data[i].ITEM_UNIT,
              SIZE_NM: data[i].SIZE_NAME,
              ORD_QTY: null,
              TAKEOUT_QTY: null,
              CANCEL_QTY: null,
              UNIT_PRICE: null,
              AMOUNT: null,
              VAT_RATE: null,
              CAP_COL: data[i].CAP_COLOR_CODE,
              CAP_COL_NM: data[i].CAP_COLOR_NAME,
              CAP_PRINT_TYPE: data[i].CAP_PRINT_TYPE,
              CAP_PRINT_COL: data[i].CAP_PRINT_COL,
              CAP_PRINT_COL_DESC: data[i].CAP_PRINT_COL_DESC,
              CAP_CHAR: data[i].CAP_CHAR,
              BODY_COL: data[i].BODY_COLOR_CODE,
              BODY_COL_NM: data[i].BODY_COLOR_NAME,
              BODY_PRINT_TYPE: data[i].BODY_PRINT_TYPE,
              BODY_PRINT_COL: data[i].BODY_PRINT_COL,
              BODY_PRINT_COL_DESC: data[i].BODY_PRINT_COL_DESC,
              BODY_CHAR: data[i].BODY_CHAR,
              ITEM_ETD: this.modelMaster.ETD,
              ITEM_ETA: this.modelMaster.ETA,
              ORD_ITEM_TYPE: this.modelMaster.ORDER_TYPE,
              DESCRIPTION: null,
            });
        }
    },
    
    async initHeaderList(){
      this.headerList.grdSearch = 
      [
        {
          dataField: "SLIP_NO",
          caption: this.$t("so_no"),
        },
        {
          dataField: "ORDER_DT",
          caption: this.$t("order_dt"),
          dataType: "date",
          format: this.curLang.DATE_FORMAT
        },
        {
          dataField: "PO_NO",
          caption: this.$t("po_no"),
        },
        {
          dataField: "PARTNER_NAME",
          caption: this.$t("customer"),
        },
      ];
      this.headerList.grdDetail = 
      [
        {
          dataField: "ITEM_CODE",
          caption: this.$t("item_code"),
        },
        {
          dataField: "ITEM_NAME",
          caption: this.$t("item_name"),
        },
        {
          dataField: "ITEM_UNIT",
          caption: this.$t("unit"),
        },
        {
          dataField: "SIZE_NM",
          caption: this.$t("size"),
        },
        {
          dataField: "ORD_QTY",
          caption: this.$t("ord_qty"),
          dataType: "number",
          formatFloat: 0,
        },
        {
          dataField: "TAKEOUT_QTY",
          caption: this.$t("supply_qty"),
          dataType: "number",
          formatFloat: 0,
        },
        {
          dataField: "CANCEL_QTY",
          caption: this.$t("cancelle_qty"),
          dataType: "number",
          formatFloat: 0,
        },
        {
          dataField: "UNIT_PRICE",
          caption: this.$t("unit_price"),
          dataType: "number",
          formatFloat: 2,
        },
        {
          dataField: "AMOUNT",
          caption: this.$t("amount"),
          dataType: "number",
          formatFloat: 2,
        },
        {
          dataField: "VAT_RATE",
          caption: this.$t("vat_rate"),
          dataType: "number",
          formatFloat: 0,
        },
        {
          dataField: "CAP_COL",
          caption: this.$t("cap_col"),
        },
        {
          dataField: "CAP_COL_NM",
          caption: this.$t("cap_col_nm"),
        },
        {
          dataField: "CAP_PRINT_TYPE",
          caption: this.$t("cap_print"),
        },
        {
          dataField: "CAP_PRINT_COL",
          caption: this.$t("cap_print_col"),
        },
        {
          dataField: "CAP_PRINT_COL_DESC",
          caption: this.$t("cap_print_col_desc"),
        },
        {
          dataField: "CAP_CHAR",
          caption: this.$t("cap_text"),
        },
        {
          dataField: "BODY_COL",
          caption: this.$t("body_col"),
        },
        {
          dataField: "BODY_COL_NM",
          caption: this.$t("body_col_nm"),
        },
        {
          dataField: "BODY_PRINT_TYPE",
          caption: this.$t("body_print_type"),
        },
        {
          dataField: "BODY_PRINT_COL",
          caption: this.$t("body_print_col"),
        },
        {
          dataField: "BODY_PRINT_COL_DESC",
          caption: this.$t("body_print_col_desc"),
        },
        {
          dataField: "BODY_CHAR",
          caption: this.$t("body_text"),
        },
        {
          dataField: "ITEM_ETD",
          caption: this.$t("item_etd"),
          dataType: "date",
          format: this.curLang.DATE_FORMAT
        },
        {
          dataField: "ITEM_ETA",
          caption: this.$t("item_eta"),
          dataType: "date",
          format: this.curLang.DATE_FORMAT
        },
        {
          dataField: "DESCRIPTION",
          caption: this.$t("remark"),
        },
      ];
    },

    async initDataList(){
      const commoncode = await this._getCommonCode2(["LGSA1010", "LGMF0090", "LGCM0250", "LGCM0100", "LGCM0120", "LGCM0260", "LGCM0170", "LGCM0110", "LGCM0280"], this.user.TCO_COMPANY_PK);
      this.dataSearchList.statusList = commoncode[0];//LGSA1010
      this.dataSearchList.plantList = await this._getDataList("SP_LST_SH10010_NOCACHE", ["PLANT"]);
      this.dataMasterList.statusList = commoncode[0];//LGSA1010
      this.dataMasterList.orderTypeList = commoncode[1];//LGMF0090
      this.dataMasterList.deliMethodList = commoncode[2];//LGCM0250
      this.dataMasterList.ccyUnitList = commoncode[3];//LGCM0100
      this.dataMasterList.payTermList = commoncode[4];//LGCM0120
      this.dataMasterList.deliTermList = commoncode[5];//LGCM0260
      this.dataMasterList.taxRateList = commoncode[6];//LGCM0170
      this.dataMasterList.payFormList = commoncode[7];//LGCM0110
      this.dataMasterList.deliRegionList = commoncode[8];//LGCM0280
      this.dataMasterList.deptList = await this._getOrgByUser(this.user.PK);
      this.dataMasterList.companyList = await this._getCompany();
      this.dataMasterList.plantList = await this._getDataList("SP_LST_SH10010_NOCACHE", ["PLANT"]);
      this.dataDetailList.gelatinTypeList = await this._getDataList("SP_LST_SH10010_NOCACHE", ["GELATIN_TYPE"]);
    },

    async initModel(){
      this.modelMaster._rowstatus = "i";
      this.modelMaster.PK = null;
      this.modelMaster.SLIP_NO = null;
      this.modelMaster.ORDER_DT = new Date().toISOString().substr(0, 10).replaceAll("-", "");
      this.modelMaster.ORD_STATUS = null;
      this.modelMaster.BILL_TO_PK = null;
      this.modelMaster.BILL_TO_NAME = null;
      this.modelMaster.DELI_TO_PK = null;
      this.modelMaster.DELI_TO_NAME = null;
      this.modelMaster.DELI_METHOD = null;
      this.modelMaster.DELI_TERM = null;
      this.modelMaster.DELI_LOC_PK = null;
      this.modelMaster.DELI_LOC_NAME = null;
      this.modelMaster.PO_NO = null;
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
      this.modelMaster.ORD_AMT = 0;
      this.modelMaster.TOTAL_AMOUNT = 0;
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
      this.$refs.grdDetail.Clear();
    },

    async report(type) {
      let report = "rpt_SH10010";
      try{
        this._ExcelSaveAs(await this.$axios.$get('/dso/makereport', {responseType: "blob", params: {
          template: "report/SH/10/" + report + ".xlsx",
          excel: JSON.stringify([{
            sheet: 1,
            insertRange: [
              {range: "A1:M9", proc: "SP_RPT_SH10010_M_NOCACHE", params: [this.modelMaster.PK]},
              {range: "A14:M22", proc: "SP_RPT_SH10010_M_NOCACHE", params: [this.modelMaster.PK]},
            ],
            insertRange2: [{
              range: "A12:M13",
              proc: "SP_RPT_SH10010_D_NOCACHE",
              params: [this.modelMaster.PK],
            }]
          }]),
          convert: type}
        }), report + "." + type);
      } catch (e) {
        this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
      }
    },

    async report_1(type) {
      let report = "rpt_SH10010_1";
      try{
        this._ExcelSaveAs(await this.$axios.$get('/dso/makereport', {responseType: "blob", params: {
          template: "report/SH/10/" + report + ".xlsx",
          excel: JSON.stringify([{
            sheet: 1,               
            insertRange: [{
              range: "A1:J100", proc: "SP_RPT_SH10010_1_M_NOCACHE", params: [this.modelMaster.PK], dateColumns: [ "PO_DATE" ]
            }],
            insertRows: [{
              startRow: 24, proc: "SP_RPT_SH10010_1_D_NOCACHE", params: [this.modelMaster.PK]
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
