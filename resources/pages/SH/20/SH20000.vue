<template>
  <base-wrapper>
    <v-container fluid v-resize="onResize">
      <v-row class="pt-1" dense>
        <v-col md="3" :class="!isShowLeft ? 'd-none' : null">
          <v-row class="pt-1" dense>
            <v-col md="5">
              <BaseDatePicker
                v-model="modelSearch.FROM_DATE"
                :label="$t('from_date')"
                pretoday="7"
              />
            </v-col>
            <v-col md="5">
              <BaseDatePicker
                today
                v-model="modelSearch.TO_DATE"
                :label="$t('to_date')"
              />
            </v-col>
            <v-col md="2" class="d-flex justify-center">
              <BaseButton
                btn_type="icon"
                icon_type="search"
                :disabled="isProcessing"
                @onclick="onClick('search')"
              />
            </v-col>
          </v-row>
          <v-row class="pt-1" dense>
            <v-col md="12">
              <BaseInput
                :label="$t('po_so_no')"
                v-model="modelSearch.SLIP_NO"
              />
            </v-col>
          </v-row>
          <v-row class="pt-1" dense>
            <v-col md="12">
              <BaseInput
                :label="$t('customer')"
                v-model="modelSearch.CUSTOMER"
              />
            </v-col>
          </v-row>
          <v-row class="pt-1" dense>
            <v-col md="12">
              <BaseSelect
                :label="$t('plant')"
                v-model="modelSearch.PLANT"
                :lstData="dataSearchList.plantList"
                item-text="NM"
                item-value="PK"
                :text_all="$t('all')"
              />
            </v-col>
          </v-row>
          <v-row class="pt-1" dense>
            <v-col md="12">
              <BaseSelect
                :label="$t('status')"
                v-model="modelSearch.STATUS"
                :lstData="dataSearchList.statusList"
                item-text="NAME"
                item-value="CODE"
                :text_all="$t('all')"
              />
            </v-col>
          </v-row>
          <v-row class="pt-1" dense>
            <v-col cols="12">
              <DataGridView
                ref="grdSearch"
                select_mode="Single"
                :max_height="600"
                :header="headerList.grdSearch"
                sel_procedure="SP_SEL_SH20000_NOCACHE"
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
              <BaseButton
                btn_type="icon"
                :icon_type="this.isShowLeft ? 'left' : 'right'"
                :btn_text="$t(this.isShowLeft ? 'hide' : 'show')"
                @onclick="isShowLeft = !isShowLeft"
              />
            </v-col>
            <v-col md="2">
              <BaseInput
                readonly
                :label="$t('request_production_no')"
                v-model="modelMaster.SLIP_NO"
              />
            </v-col>
            <v-col md="3">
              <BaseSelect
                :label="$t('plant')"
                v-model="modelMaster.TCO_BUSPLACE_PK"
                :lstData="dataMasterList.plantList"
                item-text="NM"
                item-value="PK"
                :text_all="$t('none')"
              />
            </v-col>
            <v-col md="2">
              <BaseDatePicker
                today
                v-model="modelMaster.ORDER_DT"
                :label="$t('request_date')"
              />
            </v-col>
            <v-col md="2" class="d-flex justify-center">
              <BaseCheckbox
                :label="$t('return_yn')"
                v-model="modelMaster.RETURN_YN"
                true-value="Y"
                false-value="N"
              />
            </v-col>
            <v-col md="2" class="d-flex justify-end">
              <BaseButton
                btn_type="icon"
                icon_type="new"
                @onclick="onClick('newMaster')"
                :disabled="isProcessing"
              />
              <BaseButton
                btn_type="icon"
                icon_type="delete"
                @onclick="onClick('deleteMaster')"
                :disabled="isProcessing"
              />
              <BaseButton
                btn_type="icon"
                icon_type="save"
                @onclick="onClick('saveMaster')"
                :disabled="isProcessing"
              />
              <BaseButton
                btn_type="icon"
                icon_type="excel"
                @onclick="onClick('exportReport')"
                :disabled="isProcessing"
              />
              <!-- <BaseButton btn_type="icon" icon_type="excel" @onclick="onClick('excelMaster')" :disabled="isProcessing" /> -->
            </v-col>
          </v-row>
          <v-row class="pt-1" dense>
            <v-col md="3">
              <BaseSelect
                :label="$t('company')"
                v-model="modelMaster.TCO_COMPANY_PK"
                :lstData="dataMasterList.companyList"
                item-text="TEXT"
                item-value="PK"
              />
            </v-col>
            <v-col md="3">
              <BaseSelect
                :label="$t('type')"
                v-model="modelMaster.ORDER_TYPE"
                :lstData="dataMasterList.orderTypeList"
                item-text="NAME"
                item-value="CODE"
                :text_all="$t('none')"
              />
            </v-col>
            <v-col md="2">
              <BaseDatePicker
                v-model="modelMaster.CONFIRM_DT"
                :label="$t('confirm_date')"
              />
            </v-col>
            <v-col md="2">
              <BaseDatePicker
                v-model="modelMaster.VALIDITY_DT"
                :label="$t('validity')"
              />
            </v-col>
            <v-col md="2" class="d-flex justify-center">
              <BaseButton
                icon_type="cancel"
                :btn_text="$t('cancel_confirm')"
                @onclick="onClick('cancelConfirm')"
                :disabled="isProcessing"
              />
            </v-col>
          </v-row>
          <v-row class="pt-1" dense>
            <v-col md="12">
              <BaseTabs>
                <BaseTab :name="$t('general_info')">
                  <v-row dense>
                    <v-col md="6">
                      <BaseSelect
                        :label="$t('department')"
                        v-model="modelMaster.TCO_DEPT_PK"
                        :lstData="dataMasterList.deptList"
                        item-text="TEXT"
                        item-value="PK"
                        :text_all="$t('none')"
                      />
                    </v-col>
                    <v-col md="6">
                      <BaseInput
                        readonly
                        :label="$t('sale_person')"
                        v-model="modelMaster.EMP_NAME"
                        :placeholder="$t('doubleclick_to_get_data')"
                        @dblClick="onClick('popEmployee')"
                      >
                        <template v-slot:append>
                          <div class="d-flex">
                            <BaseIcon
                              icon_size
                              icon_type="popup"
                              @click="onClick('popEmployee')"
                              class="mr-2"
                            />
                            <BaseIcon
                              icon_size
                              icon_type="reset"
                              @click="onClick('resetEmployee')"
                            />
                          </div>
                        </template>
                      </BaseInput>
                    </v-col>
                  </v-row>
                  <v-row class="pt-1" dense>
                    <v-col md="6">
                      <BaseInput
                        readonly
                        :label="$t('purchaser')"
                        v-model="modelMaster.BILL_TO_NAME"
                        :placeholder="$t('doubleclick_to_get_data')"
                        @dblClick="onClick('popPurchaser')"
                      >
                        <template v-slot:append>
                          <div class="d-flex">
                            <BaseIcon
                              icon_size
                              icon_type="popup"
                              @click="onClick('popPurchaser')"
                              class="mr-2"
                            />
                            <BaseIcon
                              icon_size
                              icon_type="reset"
                              @click="onClick('resetPurchaser')"
                            />
                          </div>
                        </template>
                      </BaseInput>
                    </v-col>
                    <v-col md="6">
                      <BaseInput
                        readonly
                        :label="$t('end_customer')"
                        v-model="modelMaster.END_BILL_TO_NAME"
                        :placeholder="$t('doubleclick_to_get_data')"
                        @dblClick="onClick('popEndCustomer')"
                      >
                        <template v-slot:append>
                          <div class="d-flex">
                            <BaseIcon
                              icon_size
                              icon_type="popup"
                              @click="onClick('popEndCustomer')"
                              class="mr-2"
                            />
                            <BaseIcon
                              icon_size
                              icon_type="reset"
                              @click="onClick('resetEndCustomer')"
                            />
                          </div>
                        </template>
                      </BaseInput>
                    </v-col>
                  </v-row>
                  <v-row class="pt-1" dense>
                    <v-col md="3">
                      <BaseSelect
                        :label="$t('transport')"
                        v-model="modelMaster.DELI_METHOD"
                        :lstData="dataMasterList.deliMethodList"
                        item-text="NAME"
                        item-value="CODE"
                        :text_all="$t('none')"
                      />
                    </v-col>
                    <v-col md="3">
                      <BaseSelect
                        :label="$t('arrival_country')"
                        v-model="modelMaster.DEST_NATION"
                        :lstData="dataMasterList.destNationList"
                        item-text="NM"
                        item-value="PK"
                        :text_all="$t('none')"
                      />
                    </v-col>
                    <v-col md="3">
                      <BaseSelect
                        :label="$t('arrival_port')"
                        v-model="modelMaster.DEST_PORT"
                        :lstData="dataMasterList.destPortList"
                        item-text="NAME"
                        item-value="CODE"
                        :text_all="$t('none')"
                      />
                    </v-col>
                    <v-col md="3">
                      <BaseInput
                        readonly
                        :label="$t('last_updated')"
                        v-model="modelMaster.MOD_BY"
                      />
                    </v-col>
                  </v-row>
                  <v-row class="pt-1" dense>
                    <v-col md="2">
                      <BaseInput
                        :label="$t('dying_component')"
                        v-model="modelMaster.DYE_COMP_TABLE"
                        precision="0"
                        number
                      />
                    </v-col>
                    <v-col md="2">
                      <BaseInput
                        :label="$t('certificate_of_analysis')"
                        v-model="modelMaster.COA"
                        precision="0"
                        number
                      />
                    </v-col>
                    <v-col md="2">
                      <BaseInput
                        readonly
                        :label="$t('country')"
                        v-model="modelMaster.CUST_COUNTRY"
                      />
                    </v-col>
                    <v-col md="2">
                      <BaseInput
                        :label="$t('po_no')"
                        v-model="modelMaster.PO_NO"
                      />
                    </v-col>
                    <v-col md="2">
                      <BaseDatePicker
                        v-model="modelMaster.PO_DATE"
                        :label="$t('po_date')"
                      />
                    </v-col>
                    <v-col md="2">
                      <BaseDatePicker
                        v-model="modelMaster.RETURN_DT"
                        :label="$t('return_date')"
                        :class="
                          this.modelMaster.RETURN_YN == 'N' ? 'd-none' : null
                        "
                        class="none"
                      />
                    </v-col>
                  </v-row>
                </BaseTab>
                <BaseTab :name="$t('extension_info')">
                  <v-row dense>
                    <v-col md="4">
                      <BaseSelect
                        :label="$t('price_term')"
                        v-model="modelMaster.PRICE_TYPE"
                        :lstData="dataMasterList.priceTypeList"
                        item-text="NAME"
                        item-value="CODE"
                        :text_all="$t('none')"
                      />
                    </v-col>
                    <v-col md="4">
                      <BaseSelect
                        :label="$t('currency')"
                        v-model="modelMaster.CCY_UNIT"
                        :lstData="dataMasterList.ccyUnitList"
                        item-text="NAME"
                        item-value="CODE"
                        :text_all="$t('none')"
                      />
                    </v-col>
                    <v-col md="4">
                      <BaseSelect
                        :label="$t('payment_term')"
                        v-model="modelMaster.PAY_TERM"
                        :lstData="dataMasterList.payTermList"
                        item-text="NAME"
                        item-value="CODE"
                        :text_all="$t('none')"
                      />
                    </v-col>
                  </v-row>
                  <v-row class="pt-1" dense>
                    <v-col md="4">
                      <BaseInput
                        readonly
                        :label="$t('gross_amount')"
                        v-model="modelMaster.GROSS_AMOUNT"
                        precision="3"
                        number
                      />
                    </v-col>
                    <v-col md="4">
                      <BaseSelect
                        :label="$t('packing_method')"
                        v-model="modelMaster.PACKING_METHOD"
                        :lstData="dataMasterList.packingMethodList"
                        item-text="NAME"
                        item-value="CODE"
                        :text_all="$t('none')"
                      />
                    </v-col>
                    <v-col md="4">
                      <BaseSelect
                        :label="$t('price_by')"
                        v-model="modelMaster.PRICE_BY"
                        :lstData="dataMasterList.priceByList"
                        item-text="NAME"
                        item-value="CODE"
                        :text_all="$t('none')"
                      />
                    </v-col>
                  </v-row>
                  <v-row class="pt-1" dense>
                    <v-col md="4">
                      <BaseInput
                        readonly
                        :label="$t('net_amount')"
                        v-model="modelMaster.NET_AMOUNT"
                        precision="3"
                        number
                      />
                    </v-col>
                    <v-col md="4">
                      <BaseInput
                        :label="$t('lc_no')"
                        v-model="modelMaster.LC_NO"
                      />
                    </v-col>
                    <v-col md="4">
                      <BaseInput
                        :label="$t('recipient')"
                        v-model="modelMaster.RECEIPT_DEPT"
                      />
                    </v-col>
                  </v-row>
                  <v-row class="pt-1" dense>
                    <v-col md="4">
                      <BaseInput
                        :label="$t('freight_charges')"
                        v-model="modelMaster.FREIGHT_CHARGES_AMT"
                        precision="3"
                        number
                      />
                    </v-col>
                    <v-col md="4">
                      <BaseInput
                        :label="$t('discount')"
                        v-model="modelMaster.DISCOUNT_AMT"
                        precision="3"
                        number
                      />
                    </v-col>
                    <v-col md="4">
                      <BaseInput
                        :label="$t('others')"
                        v-model="modelMaster.OTHERS_AMT"
                        precision="3"
                        number
                      />
                    </v-col>
                  </v-row>
                  <v-row class="pt-1" dense>
                    <v-col md="4">
                      <BaseInput
                        :label="$t('insurance')"
                        v-model="modelMaster.INSURANCE_AMT"
                        precision="3"
                        number
                      />
                    </v-col>
                    <v-col md="4">
                      <BaseInput
                        :label="$t('surcharge')"
                        v-model="modelMaster.SURCHARGE_AMT"
                        precision="3"
                        number
                      />
                    </v-col>
                    <v-col md="4">
                      <BaseInput
                        readonly
                        :label="$t('total_amount')"
                        v-model="modelMaster.TOTAL_AMOUNT"
                        precision="3"
                        number
                      />
                    </v-col>
                  </v-row>
                  <v-row class="pt-1" dense>
                    <v-col md="6">
                      <BaseTextarea
                        rows="2"
                        :label="$t('shipping_mark')"
                        v-model="modelMaster.SHIPPING_MARK"
                      />
                    </v-col>
                    <v-col md="6">
                      <BaseTextarea
                        rows="2"
                        :label="$t('remark')"
                        v-model="modelMaster.DESCRIPTION"
                      />
                    </v-col>
                  </v-row>
                </BaseTab>
              </BaseTabs>
            </v-col>
          </v-row>
          <v-row class="pt-1" dense>
            <v-col md="12">
              <BaseTabs>
                <BaseTab :name="$t('finish_good')">
                  <v-row dense>
                    <v-col md="12" class="d-flex justify-end">
                      <BaseButton
                        btn_type="icon"
                        icon_type="new"
                        @onclick="onClick('newDetail')"
                        :disabled="isProcessing"
                      />
                      <BaseButton
                        btn_type="icon"
                        icon_type="delete"
                        @onclick="onClick('deleteDetail')"
                        :disabled="isProcessing"
                      />
                      <BaseButton
                        btn_type="icon"
                        icon_type="save"
                        @onclick="onClick('saveDetail')"
                        :disabled="isProcessing"
                      />
                    </v-col>
                  </v-row>
                  <v-row class="pt-1" dense>
                    <v-col md="12">
                      <DataGridView
                        ref="grdDetail"
                        :max_height="400"
                        :header="headerList.grdDetail"
                        @row-updated="rowUpdatedDetail"
                        sel_procedure="SP_SEL_SH20000_D1_NOCACHE"
                        upd_procedure="SP_UPD_SH20000_D1_NOCACHE"
                        :filter_paras="[modelMaster.PK]"
                        :update_paras="[
                          'PK',
                          'SEQ_NUMBER',
                          'TSA_SALEORDER_PK',
                          'PENDING_YN',
                          'TCO_ITEM_PK',
                          'ITEM_CODE',
                          'ITEM_NAME',
                          'CUSTOMER',
                          'RELEASE_DATE',
                          'RETURN_DATE',
                          'ITEM_ETD',
                          'ORD_QTY',
                          'UNIT_PRICE',
                          'UNIT_PRICE_2',
                          'AMOUNT',
                          'AMOUNT_2',
                          'SURCHARGE_AMT',
                          'COMM_RATE',
                          'PRODUCT_NAME',
                          'GELATIN_TYPE',
                          'SIZE_NM',
                          'CAP_PRINT_NAME',
                          'CAP_COLOR_PK',
                          'BODY_COLOR_PK',
                          'CAP_COLOR_CODE',
                          'BODY_COLOR_CODE',
                          'CAP_COLOR_NAME',
                          'BODY_COLOR_NAME',
                          'CAP_CHAR',
                          'BODY_CHAR',
                          'CAP_PRINT_TYPE',
                          'CAP_PRINT_COL',
                          'CAP_PRINT_COL_DESC',
                          'BODY_PRINT_TYPE',
                          'BODY_PRINT_COL',
                          'BODY_PRINT_COL_DESC',
                          'DESCRIPTION',
                          'ORIGINAL_RELEASE_DT',
                        ]"
                      />
                    </v-col>
                  </v-row>
                </BaseTab>
                <BaseTab :name="$t('services')">
                  <v-row dense>
                    <v-col md="12" class="d-flex justify-end">
                      <BaseButton
                        btn_type="icon"
                        icon_type="new"
                        @onclick="onClick('newServices')"
                        :disabled="isProcessing"
                      />
                      <BaseButton
                        btn_type="icon"
                        icon_type="delete"
                        @onclick="onClick('deleteServices')"
                        :disabled="isProcessing"
                      />
                      <BaseButton
                        btn_type="icon"
                        icon_type="save"
                        @onclick="onClick('saveServices')"
                        :disabled="isProcessing"
                      />
                    </v-col>
                  </v-row>
                  <v-row class="pt-1" dense>
                    <v-col md="12">
                      <DataGridView
                        ref="grdServices"
                        :max_height="400"
                        :header="headerList.grdServices"
                        sel_procedure="SP_SEL_SH20000_D2_NOCACHE"
                        upd_procedure="SP_UPD_SH20000_D2_NOCACHE"
                        :filter_paras="[modelMaster.PK]"
                        :update_paras="[]"
                      />
                    </v-col>
                  </v-row>
                </BaseTab>
              </BaseTabs>
            </v-col>
          </v-row>
        </v-col>
      </v-row>
    </v-container>
    <EmployeeDialog ref="refEmployee" @callBackData="callBackEmployee" />
    <PartnerDialog ref="refPurchaser" @callBackData="callBackPurchaser" />
    <PartnerDialog ref="refCustomer" @callBackData="callBackEndCustomer" />
    <FreeItemTCODialog ref="refFreeItemTCO" @callBackData="callBackFreeItemTCO" />
    <GwLoading :visible="showLoading" />
  </base-wrapper>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",

  components: {
    EmployeeDialog: () => import("@/components/dialog/EmployeeDialog"),
    PartnerDialog: () => import("@/components/dialog/PartnerDialog"),
    FreeItemTCODialog: () => import("@/components/dialog/FreeItemTCODialog"),
    GwLoading: () => import("@/components/control/GwLoading")
  },

  data: () => ({
    isShowLeft: true,
    headerList: {
      grdSearch: [],
      grdDetail: [],
      grdServices: [],
    },
    dataSearchList: {
      statusList: [],
      plantList: [],
    },
    modelSearch: {
      FROM_DATE: null,
      TO_DATE: null,
      SLIP_NO: null,
      CUSTOMER: null,
      PLANT: null,
      STATUS: null,
    },
    dataMasterList: {
      deptList: [],
      plantList: [],
      companyList: [],
      orderTypeList: [],
      deliMethodList: [],
      destNationList: [],
      destPortList: [],
      priceTypeList: [],
      ccyUnitList: [],
      payTermList: [],
      packingMethodList: [],
      priceByList: [],
    },
    modelMaster: {
      _rowstatus: null,
      PK: null,
      SLIP_NO: null,
      ORDER_DT: null,
      TCO_COMPANY_PK: null,
      ORDER_TYPE: null,
      CONFIRM_DT: null,
      TCO_DEPT_PK: null,
      EMP_PK: null,
      EMP_NAME: null,
      BILL_TO_PK: null,
      BILL_TO_NAME: null,
      CUST_COUNTRY: null,
      DELI_METHOD: null,
      DEST_NATION: null,
      PO_NO: null,
      DYE_COMP_TABLE: null,
      COA: null,
      DEST_PORT: null,
      PO_DATE: null,
      PRICE_TYPE: null,
      CCY_UNIT: null,
      PAY_TERM: null,
      GROSS_AMOUNT: null,
      PACKING_METHOD: null,
      PRICE_BY: null,
      NET_AMOUNT: null,
      LC_NO: null,
      RECEIPT_DEPT: null,
      FREIGHT_CHARGES_AMT: null,
      DISCOUNT_AMT: null,
      OTHERS_AMT: null,
      INSURANCE_AMT: null,
      SURCHARGE_AMT: null,
      TOTAL_AMOUNT: null,
      SHIPPING_MARK: null,
      DESCRIPTION: null,
      RETURN_YN: null,
      RETURN_DT: null,
      TCO_BUSPLACE_PK: null,
      MOD_BY: null,
      END_BILL_TO_PK: null,
      END_BILL_TO_NAME: null,
    },
    dataDetailList: {
      gelatinTypeList: [],
    },
    showLoading: false
  }),

  async created() {
    await this.initDataList();
    await this.initHeaderList();
    await this.initModel();
  },

  watch: {
    "modelMaster.RETURN_YN"(val) {
      this.initHeaderList();
      this.$refs.grdDetail.reRender();
    },
  },

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
  },

  methods: {
    async onClick(pos) {
      switch (pos) {
        case "popEmployee":
          this.$refs.refEmployee.dialogIsShow = true;
          break;
        case "popPurchaser":
          if (this.$refs.grdDetail.dataList.length) {
            this.showNotification(
              "danger",
              this.$t("warning"),
              this.$t("can_not_change_purchaser_when_you_have_selected_item")
            );
            return;
          } else {
            this.$refs.refPurchaser.dialogIsShow = true;
          }
          break;
        case "popEndCustomer":
          if (this.$refs.grdDetail.dataList.length) {
            this.showNotification(
              "danger",
              this.$t("warning"),
              this.$t("can_not_change_customer_when_you_have_selected_item")
            );
            return;
          } else {
            this.$refs.refCustomer.dialogIsShow = true;
          }
          break;
        case "resetEmployee":
          this.modelMaster.EMP_PK = null;
          this.modelMaster.EMP_NAME = null;
          break;
        case "resetPurchaser":
          if (this.$refs.grdDetail.dataList.length) {
            this.showNotification(
              "danger",
              this.$t("warning"),
              this.$t("can_not_change_purchaserr_when_you_have_selected_item")
            );
            return;
          } else {
            this.modelMaster.BILL_TO_PK = null;
            this.modelMaster.BILL_TO_NAME = null;
          }
          break;
        case "resetEndCustomer":
          if (this.$refs.grdDetail.dataList.length) {
            this.showNotification(
              "danger",
              this.$t("warning"),
              this.$t("can_not_change_customer_when_you_have_selected_item")
            );
            return;
          } else {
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
          this.$refs.grdServices.loadData();
          break;
        case "newMaster":
          this.initModel();
          break;
        case "deleteMaster":
          if (this.modelMaster.PK) {
            this.modelMaster._rowstatus = "d";
            this.dsoMaster("update");
            this.$refs.grdSearch.loadData();
          }
          break;
        case "saveMaster":
          if (this.modelMaster.BILL_TO_PK == null) {
            this.showNotification(
              "danger",
              this.$t("can_not_save"),
              this.$t("please_input_purchaser")
            );
            return;
          } else if (this.modelMaster.END_BILL_TO_PK == null) {
            this.showNotification(
              "danger",
              this.$t("can_not_save"),
              this.$t("please_input_customer")
            );
            return;
          } else if (this.modelMaster.PO_NO == null) {
            this.showNotification(
              "danger",
              this.$t("can_not_save"),
              this.$t("please_input_po_no")
            );
            return;
          } else if (this.modelMaster.PO_DATE == null) {
            this.showNotification(
              "danger",
              this.$t("can_not_save"),
              this.$t("please_input_po_date")
            );
            return;
          } else {
            this.dsoMaster("update");
            this.onClick("saveDetail");
            this.onClick("saveServices");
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
            if (!data[i].ORD_QTY) {
              this.showNotification(
                "danger",
                this.$t("can_not_save"),
                this.$t("please_input_ord_qty_at_" + (i + 1))
              );
              return;
            } else if (!data[i].UNIT_PRICE) {
              this.showNotification(
                "danger",
                this.$t("can_not_save"),
                this.$t("please_input_unit_price_at_" + (i + 1))
              );
              return;
            } else if (!data[i].UNIT_PRICE_2) {
              this.showNotification(
                "danger",
                this.$t("can_not_save"),
                this.$t("please_input_unit_price_2_at_" + (i + 1))
              );
              return;
            }
          }
          this.$refs.grdDetail.saveData();
          break;
        case "newServices":
          break;
        case "deleteServices":
          break;
        case "saveServices":
          this.$refs.grdServices.saveData();
          break;
        case "cancelConfirm":
          this.dsoProcess("cancel_confirm");
          this.dsoMaster("select");
          break;
        case "exportReport":
          this.exportReport();
          break;
      }
    },

    async dsoMaster(action) {
      await this._dsoCall(
        {
          type: "control",
          selpro: "SP_SEL_SH20000_M_NOCACHE",
          updpro: "SP_UPD_SH20000_M_NOCACHE",
          para: [this.modelMaster.PK],
          elname: [
            "_rowstatus",
            "PK",
            "SLIP_NO",
            "ORDER_DT",
            "TCO_COMPANY_PK",
            "ORDER_TYPE",
            "CONFIRM_DT",
            "TCO_DEPT_PK",
            "EMP_PK",
            "EMP_NAME",
            "BILL_TO_PK",
            "BILL_TO_NAME",
            "CUST_COUNTRY",
            "DELI_METHOD",
            "DEST_NATION",
            "PO_NO",
            "DYE_COMP_TABLE",
            "COA",
            "DEST_PORT",
            "PO_DATE",
            "PRICE_TYPE",
            "CCY_UNIT",
            "PAY_TERM",
            "GROSS_AMOUNT",
            "PACKING_METHOD",
            "PRICE_BY",
            "NET_AMOUNT",
            "LC_NO",
            "RECEIPT_DEPT",
            "FREIGHT_CHARGES_AMT",
            "DISCOUNT_AMT",
            "OTHERS_AMT",
            "INSURANCE_AMT",
            "SURCHARGE_AMT",
            "TOTAL_AMOUNT",
            "SHIPPING_MARK",
            "DESCRIPTION",
            "RETURN_YN",
            "RETURN_DT",
            "TCO_BUSPLACE_PK",
            "MOD_BY",
            "END_BILL_TO_PK",
            "END_BILL_TO_NAME",
          ],
          data: this.modelMaster,
        },
        action,
        false
      ).then((res) => {
        if (res) {
          switch (action) {
            case "select":
              this.modelMaster = {
                ...res,
              };
              this.modelMaster._rowstatus = "u";
              break;
            case "update":
              switch (this.modelMaster._rowstatus) {
                case "i":
                  this.modelMaster = {
                    ...res,
                  };
                  this.modelMaster._rowstatus = "u";
                  break;
                case "u":
                  this.modelMaster = {
                    ...res,
                  };
                  this.modelMaster._rowstatus = "u";
                  break;
                case "d":
                  this.onClick("newMaster");
                  break;
              }
              break;
          }
        }
      });
    },

    async dsoProcess(action) {
      await this._dsoCall(
        {
          type: "process",
          updpro: "SP_PRO_SH20000_NOCACHE",
          para: [action, this.modelMaster.PK],
        },
        action,
        false
      ).then((res) => {
        switch (action) {
          case "cancel_confirm":
            this.showNotification(
              "success",
              this.$t(action),
              this.$t(res[0].RES)
            );
            break;
        }
      });
    },

    rowUpdatedDetail(res) {
      if (res.data.ORD_QTY && res.data.UNIT_PRICE) {
        res.data.AMOUNT = res.data.ORD_QTY * res.data.UNIT_PRICE;
      } else {
        res.data.AMOUNT = 0;
      }

      if (res.data.ORD_QTY && res.data.UNIT_PRICE_2) {
        res.data.AMOUNT_2 = res.data.ORD_QTY * res.data.UNIT_PRICE_2;
      } else {
        res.data.AMOUNT_2 = 0;
      }

      let total_amount = 0,
        total_amount_2 = 0;

      for (let row of this.$refs.grdDetail.dataList) {
        total_amount += row.AMOUNT;
        total_amount_2 += row.AMOUNT_2;
      }

      this.modelMaster.NET_AMOUNT = total_amount;
      this.modelMaster.GROSS_AMOUNT =
        total_amount_2 + this.modelMaster.SURCHARGE_AMT;
      this.modelMaster.TOTAL_AMOUNT =
        this.modelMaster.GROSS_AMOUNT +
        this.modelMaster.FREIGHT_CHARGES_AMT +
        this.modelMaster.INSURANCE_AMT +
        this.modelMaster.SURCHARGE_AMT +
        this.modelMaster.DISCOUNT_AMT +
        this.modelMaster.OTHERS_AMT;
    },

    callBackEmployee(data) {
      this.modelMaster.EMP_PK = data.PK;
      this.modelMaster.EMP_NAME = data.EMP_ID + " - " + data.FULL_NAME;
    },

    callBackPurchaser(data) {
      this.modelMaster.BILL_TO_PK = data.PK;
      this.modelMaster.BILL_TO_NAME =
        data.PARTNER_ID + " - " + data.PARTNER_NAME;
    },

    callBackEndCustomer(data) {
      this.modelMaster.END_BILL_TO_PK = data.PK;
      this.modelMaster.END_BILL_TO_NAME =
        data.PARTNER_ID + " - " + data.PARTNER_NAME;
    },

    callBackFreeItemTCO(data) {
      for (var i = 0; i < data.length; i++) {
        this.$refs.grdDetail.addRowStruct({
          PK: null,
          SEQ_NUMBER: null,
          TSA_SALEORDER_PK: this.modelMaster.PK,
          PENDING_YN: "N",
          TCO_ITEM_PK: data[i].TCO_ITEM_PK,
          ITEM_CODE: data[i].ITEM_CODE,
          ITEM_NAME: data[i].ITEM_NAME,
          CUSTOMER: data[i].CUSTOMER,
          RELEASE_DATE: null,
          RETURN_DATE: null,
          ITEM_ETD: null,
          ORD_QTY: 0,
          UNIT_PRICE: null,
          UNIT_PRICE_2: null,
          AMOUNT: 0,
          AMOUNT_2: 0,
          SURCHARGE_AMT: null,
          COMM_RATE: null,
          PRODUCT_NAME: null,
          GELATIN_TYPE: data[i].BLENDING_TYPE,
          SIZE_NM: data[i].SIZE_NAME,
          CAP_PRINT_NAME: data[i].CAP_PRINT_NAME,
          CAP_COLOR_PK: data[i].CAP_COLOR_PK,
          BODY_COLOR_PK: data[i].BODY_COLOR_PK,
          CAP_COLOR_CODE: data[i].CAP_COLOR_CODE,
          BODY_COLOR_CODE: data[i].BODY_COLOR_CODE,
          CAP_COLOR_NAME: data[i].CAP_COLOR_NAME,
          BODY_COLOR_NAME: data[i].BODY_COLOR_NAME,
          CAP_CHAR: data[i].CAP_CHAR,
          BODY_CHAR: data[i].BODY_CHAR,
          CAP_PRINT_TYPE: data[i].CAP_PRINT_TYPE,
          CAP_PRINT_COL: data[i].CAP_PRINT_COL,
          CAP_PRINT_COL_DESC: data[i].CAP_PRINT_COL_DESC,
          BODY_PRINT_TYPE: data[i].BODY_PRINT_TYPE,
          BODY_PRINT_COL: data[i].BODY_PRINT_COL,
          BODY_PRINT_COL_DESC: data[i].BODY_PRINT_COL_DESC,
          DESCRIPTION: null,
          ORIGINAL_RELEASE_DT: null,
        });
      }
    },

    async initHeaderList() {
      this.headerList.grdSearch = [
        {
          dataField: "SLIP_NO",
          caption: this.$t("slip_no"),
        },
        {
          dataField: "ORDER_DT",
          caption: this.$t("order_dt"),
          dataType: "date",
          format: this.curLang.DATE_FORMAT,
        },
        {
          dataField: "PO_NO",
          caption: this.$t("order_no"),
        },
      ];
      this.headerList.grdDetail = [
        {
          dataField: "PENDING_YN",
          caption: this.$t("pending"),
          dataType: "checkbox",
        },
        {
          dataField: "SEQ_NUMBER",
          caption: this.$t("seq_number"),
        },
        {
          dataField: "ITEM_CODE",
          caption: this.$t("item_code"),
        },
        {
          dataField: "ITEM_NAME",
          caption: this.$t("item_name"),
        },
        {
          dataField: "CUSTOMER",
          caption: this.$t("end_customer"),
        },
        {
          dataField:
            this.modelMaster.RETURN_YN == "Y" ? "RETURN_DATE" : "RELEASE_DATE",
          caption:
            this.modelMaster.RETURN_YN == "Y"
              ? this.$t("return_date")
              : this.$t("release_date"),
          dataType: "date",
          format: this.curLang.DATE_FORMAT,
        },
        {
          dataField: "ITEM_ETD",
          caption: this.$t("etd"),
          dataType: "date",
          format: this.curLang.DATE_FORMAT,
        },
        {
          dataField: "ORD_QTY",
          caption: this.$t("order_quantity"),
          dataType: "number",
          formatFloat: 2,
        },
        {
          dataField: "UNIT_PRICE",
          caption: this.$t("unit_price_1"),
          dataType: "number",
          formatFloat: 3,
        },
        {
          dataField: "UNIT_PRICE_2",
          caption: this.$t("unit_price_2"),
          dataType: "number",
          formatFloat: 3,
        },
        {
          dataField: "AMOUNT",
          caption: this.$t("amount_1"),
          dataType: "number",
          formatFloat: 3,
        },
        {
          dataField: "AMOUNT_2",
          caption: this.$t("amount_2"),
          dataType: "number",
          formatFloat: 3,
        },
        {
          dataField: "SURCHARGE_AMT",
          caption: this.$t("surcharge"),
          dataType: "number",
          formatFloat: 3,
        },
        {
          dataField: "COMM_RATE",
          caption: this.$t("comm_rate"),
          dataType: "number",
          formatFloat: 3,
        },
        {
          dataField: "PRODUCT_NAME",
          caption: this.$t("product_name"),
        },
        {
          dataField: "GELATIN_TYPE",
          caption: this.$t("gelatin_type"),
          lookup: {
            dataSource: this.dataDetailList.gelatinTypeList,
            valueExpr: "CODE",
            displayExpr: "NAME",
          },
        },
        {
          dataField: "SIZE_NM",
          caption: this.$t("size"),
        },
        {
          dataField: "CAP_PRINT_TYPE",
          caption: this.$t("print"),
        },
        {
          dataField: "CAP_COLOR_CODE",
          caption: this.$t("cap_color_code"),
        },
        {
          dataField: "BODY_COLOR_CODE",
          caption: this.$t("body_color_code"),
        },
        {
          dataField: "CAP_COLOR_NAME",
          caption: this.$t("cap_color_name"),
        },
        {
          dataField: "BODY_COLOR_NAME",
          caption: this.$t("body_color_name"),
        },
        {
          dataField: "CAP_PRINT_COL_DESC",
          caption: this.$t("text_of_cap_printing"),
        },
        {
          dataField: "BODY_PRINT_COL_DESC",
          caption: this.$t("text_of_body_printing"),
        },
        {
          dataField: "CAP_PRINT_COL",
          caption: this.$t("ink_of_cap"),
        },
        {
          dataField: "BODY_PRINT_COL",
          caption: this.$t("ink_of_body"),
        },
        {
          dataField: "DESCRIPTION",
          caption: this.$t("remark"),
        },
        {
          dataField: "ORIGINAL_RELEASE_DT",
          caption: this.$t("original_release_data"),
        },
      ];
      this.headerList.grdServices = [
        {
          dataField: "so_item_no",
          caption: this.$t("so_item_no"),
        },
        {
          dataField: "seq",
          caption: this.$t("seq"),
        },
        {
          dataField: "req_no",
          caption: this.$t("req_no"),
        },
        {
          dataField: "item_code",
          caption: this.$t("item_code"),
        },
        {
          dataField: "item_name",
          caption: this.$t("item_name"),
        },
        {
          dataField: "qty",
          caption: this.$t("qty"),
          dataType: "number",
          formatFloat: 0,
        },
        {
          dataField: "uom",
          caption: this.$t("uom"),
        },
        {
          dataField: "unit_price",
          caption: this.$t("unit_price"),
        },
        {
          dataField: "item_amount",
          caption: this.$t("item_amount"),
        },
      ];
    },

    async initDataList() {
      const commoncode = await this._getCommonCode2(
        [
          "LGSA1010",
          "LGMF0090",
          "LGCM0250",
          "LGSA50",
          "LGCM0130",
          "LGCM0100",
          "LGCM0120",
          "LGMF0150",
          "LGHC0020",
        ],
        this.user.TCO_COMPANY_PK
      );
      this.dataSearchList.statusList = commoncode[0]; //LGSA1010
      this.dataSearchList.plantList = await this._getDataList(
        "SP_LST_SH20010_NOCACHE",
        ["PLANT"]
      );
      this.dataMasterList.orderTypeList = commoncode[1]; //LGMF0090
      this.dataMasterList.deliMethodList = commoncode[2]; //LGCM0250
      this.dataMasterList.destPortList = commoncode[3]; //LGSA50
      this.dataMasterList.priceTypeList = commoncode[4]; //LGCM0130
      this.dataMasterList.ccyUnitList = commoncode[5]; //LGCM0100
      this.dataMasterList.payTermList = commoncode[6]; //LGCM0120
      this.dataMasterList.packingMethodList = commoncode[7]; //LGMF0150
      this.dataMasterList.priceByList = commoncode[8]; //LGHC0020
      this.dataMasterList.deptList = await this._getOrgByUser(this.user.PK);
      this.dataMasterList.companyList = await this._getCompany();
      this.dataMasterList.plantList = await this._getDataList(
        "SP_LST_SH20010_NOCACHE",
        ["PLANT"]
      );
      this.dataMasterList.destNationList = await this._getDataList(
        "SP_LST_SH20010_NOCACHE",
        ["COUNTRY"]
      );
      this.dataDetailList.gelatinTypeList = await this._getDataList(
        "SP_LST_SH20010_NOCACHE",
        ["GELATIN_TYPE"]
      );
    },

    async initModel() {
      this.modelMaster._rowstatus = "i";
      this.modelMaster.PK = null;
      this.modelMaster.SLIP_NO = null;
      this.modelMaster.ORDER_DT = new Date()
        .toISOString()
        .substr(0, 10)
        .replaceAll("-", "");
      this.modelMaster.TCO_COMPANY_PK = this.user.TCO_COMPANY_PK;
      this.modelMaster.ORDER_TYPE = null;
      this.modelMaster.CONFIRM_DT = null;
      this.modelMaster.TCO_DEPT_PK = null;
      this.modelMaster.EMP_PK = this.user.THR_ABEMP_PK;
      this.modelMaster.EMP_NAME = this.user.THR_ABEMP_PK
        ? this.user.EMP_ID + " * " + this.user.USER_NAME
        : null;
      this.modelMaster.BILL_TO_PK = null;
      this.modelMaster.BILL_TO_NAME = null;
      this.modelMaster.CUST_COUNTRY = null;
      this.modelMaster.DELI_METHOD = null;
      this.modelMaster.DEST_NATION = null;
      this.modelMaster.PO_NO = null;
      this.modelMaster.DYE_COMP_TABLE = null;
      this.modelMaster.COA = null;
      this.modelMaster.DEST_PORT = null;
      this.modelMaster.PO_DATE = null;
      this.modelMaster.PRICE_TYPE = null;
      this.modelMaster.CCY_UNIT = null;
      this.modelMaster.PAY_TERM = null;
      this.modelMaster.GROSS_AMOUNT = 0;
      this.modelMaster.PACKING_METHOD = null;
      this.modelMaster.PRICE_BY = null;
      this.modelMaster.NET_AMOUNT = 0;
      this.modelMaster.LC_NO = null;
      this.modelMaster.RECEIPT_DEPT = "PLANT MANAGER";
      this.modelMaster.FREIGHT_CHARGES_AMT = 0;
      this.modelMaster.DISCOUNT_AMT = 0;
      this.modelMaster.OTHERS_AMT = 0;
      this.modelMaster.INSURANCE_AMT = 0;
      this.modelMaster.SURCHARGE_AMT = 0;
      this.modelMaster.TOTAL_AMOUNT = 0;
      this.modelMaster.SHIPPING_MARK = null;
      this.modelMaster.DESCRIPTION = null;
      (this.modelMaster.RETURN_YN = "N"), (this.modelMaster.RETURN_DT = null);
      this.modelMaster.TCO_BUSPLACE_PK = null;
      this.modelMaster.MOD_BY = null;
      this.modelMaster.END_BILL_TO_PK = null;
      this.modelMaster.END_BILL_TO_NAME = null;
      this.$refs.grdDetail.Clear();
      this.$refs.grdServices.Clear();
    },

    async exportReport() {
      try {
        this.showLoading = true;
        let report_name_ext = "xlsx";
        let report_path = "report/SH/20/rpt_SH20000_v2.xlsx"; 
        let report_name = "rpt_SH20000." + report_name_ext; 
        let excel = [{
          sheet: 1,               
          insertRange: [
            { range: "A10:AN14", proc: "SP_RPT_SH20000_NOCACHE", params: [ this.modelMaster.PK ] }, // A7:O10
            { range: "A34:AN36", proc: "SP_RPT_SH20000_NOCACHE", params: [ this.modelMaster.PK ] }, // A29:O31
            { range: "A32:AN33", proc: "SP_RPT_SH20000_2_NOCACHE", params: [ this.modelMaster.PK ] } // A27:O28
          ],
          insertRange2: [
            { 
              range: "A21:AN29", // A17:O24
              proc: "SP_RPT_SH20000_1_NOCACHE", 
              params: [ this.modelMaster.PK ],
              stringColumns: [ "ITEM_CODE", "ITEM_NAME" ]
            },
          ],
          insertImages:{
            rowAdded2: [
              {
                proc: "SP_RPT_SH20000_1_NOCACHE", 
                params: [ this.modelMaster.PK ],
                multiple: 9
              }
            ],
            images: {
              proc: "SP_RPT_SH20000_3", params: [ this.modelMaster.PK ]
            }
          }
        }];
        const res = await this.$axios.$get('/dso/makereport', { 
          responseType: "blob", 
          params: {
            template: report_path,
            excel: JSON.stringify(excel),
            convert: report_name_ext
          } 
        });
        if(res) {
          this._ExcelSaveAs(res, report_name);
        } else {
          this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000 );
        }
      } catch (error) {
        this.showLoading = false;
      } finally {
        this.showLoading = false;
      }
    },
  },
};
</script>
