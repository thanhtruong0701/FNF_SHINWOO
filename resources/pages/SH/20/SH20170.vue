<template>
  <base-wrapper>
    <v-container fluid v-resize="onResize">
      <v-row dense align="center" justify="space-between">
        <v-col cols="12">
          <v-sheet color="blue lighten-3" class="d-flex align-center w-100">
            <GwRadioGroup row :items="radioGroups" v-model="selectedRadio" />
          </v-sheet>
        </v-col>
        <v-col lg="3" cols="12">
          <BaseSelect :label="$t('company')" :lstData="companyList" v-model="masterData.TCO_COMPANY_PK" item-value="PK" item-text="TEXT" />
        </v-col>
        <v-col lg="3" cols="12">
          <BaseSelect :label="$t('plant')" :lstData="plantList" v-model="masterData.TCO_BUSPLACE_PK" item-value="PK" item-text="LOC_NM" />
        </v-col>
        <v-col lg="3" cols="12">
          <BaseInput readonly :label="$t('charger')" v-model="chargerDisplay" @dblClick="$refs.employeeDialog.dialogIsShow = true" />
        </v-col>
        <v-col lg="3" cols="12">
          <div class="d-flex align-center justify-end">
            <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" @onclick="onBtnClick('search')" />
            <BaseButton btn_type="icon" icon_type="add" :btn_text="$t('add')" @onclick="onBtnClick('add')" />
            <BaseButton btn_type="icon" icon_type="copy" :btn_text="$t('copy')" @onclick="onBtnClick('copy')" />
            <BaseButton btn_type="icon" icon_type="delete" :btn_text="$t('delete')" @onclick="onBtnClick('confirmDelete')" />
            <BaseButton btn_type="icon" icon_type="save" :btn_text="$t('save')" @onclick="onBtnClick('save')" />
          </div>
        </v-col>
        <v-col cols="12">
          <v-tabs-items v-model="selectedRadio">
            <v-tab-item eager transition="fade-transition" value="generalItem">
              <v-container fluid class="pa-0">
                <v-row dense align="center" justiyf="space-between">
                  <v-col lg="6" cols="12">
                    <v-card outlined tile color="blue lighten-3">
                      <v-container fluid class="px-1">
                        <v-row dense align="center" justify="space-between">
                          <v-col lg="6" cols="12">
                            <BaseInput readonly :label="$t('file_no')" v-model="masterData.CO_INVOICE_NO" />
                          </v-col>
                          <v-col lg="6" cols="12">
                            <BaseInput :label="$t('case_name')" v-model="masterData.CASE_NAME" />
                          </v-col>
                          <v-col cols="12">
                            <BaseInput readonly :label="$t('supplier')" v-model="supplierDisplay" @dblClick="$refs.partnerDialog.dialogIsShow = true" />
                          </v-col>
                          <v-col lg="6" cols="12">
                            <BaseInput mandatory :label="$t('import_license')" v-model="masterData.LICENSE_NO" />
                          </v-col>
                          <v-col lg="6" cols="12">
                            <BaseInput :label="$t('matl_type')" v-model="masterData.MAT_TYPE" />
                          </v-col>
                          <v-col lg="6" cols="12">
                            <BaseInput mandatory :label="$t('nation')" v-model="masterData.NATION" />
                          </v-col>
                          <v-col lg="6" cols="12">
                            <BaseSelect :label="$t('departing_port')" :lstData="departingPortList" v-model="masterData.OS_PORT" item-value="CODE" item-text="NAME" />
                          </v-col>
                          <v-col lg="6" cols="12">
                            <BaseSelect :label="$t('arriving_port')" :lstData="arrivingPortList" v-model="masterData.DM_PORT" item-value="CODE" item-text="NAME" />
                          </v-col>
                          <v-col lg="6" cols="12">
                            <BaseInput :label="$t('shipment_no')" v-model="masterData.SHIP_NO" />
                          </v-col>
                          <v-col lg="6" cols="12">
                            <BaseDatePicker null :label="$t('etd')" v-model="masterData.ETD_FROM" />
                          </v-col>
                          <v-col lg="6" cols="12">
                            <BaseDatePicker null :label="$t('eta')" v-model="masterData.ETA_FROM" />
                          </v-col>
                          <v-col lg="6" cols="12">
                            <BaseDatePicker null :label="$t('sample_arrival_date')" v-model="masterData.SAMPLE_ARRIVAL_DT" />
                          </v-col>
                          <v-col lg="6" cols="12">
                            <BaseDatePicker null :label="$t('sample_pass_date')" v-model="masterData.SAMPLE_PASS_DT" />
                          </v-col>
                          <v-col cols="12">
                            <BaseInput :label="$t('sample_lot_no')" v-model="masterData.SAM_LOT_NO" />
                          </v-col>
                        </v-row>
                      </v-container>
                    </v-card>
                  </v-col>
                  <v-col lg="6" cols="12">
                    <v-card outlined tile>
                      <v-container fluid class="px-1">
                        <v-row dense align="center" justify="space-between">
                          <v-col cols="12">
                            <BaseInput :label="$t('lc_no')" v-model="masterData.LC_NO" />
                          </v-col>
                          <v-col cols="12">
                            <BaseSelect :label="$t('opening_bank')" :lstData="lcBankList" v-model="masterData.LC_BANK" item-value="CODE" item-text="NAME" />
                          </v-col>
                          <v-col cols="12">
                            <BaseDatePicker null :label="$t('opening_date')" v-model="masterData.LC_DATE" />
                          </v-col>
                          <v-col cols="12">
                            <BaseSelect :label="$t('payment_term')" :lstData="paymentTermList" v-model="masterData.PAYMENT_TERM" item-value="CODE" item-text="NAME" />
                          </v-col>
                          <v-col cols="12">
                            <BaseDatePicker null :label="$t('last_date')" v-model="masterData.LC_LAST_DATE" />
                          </v-col>
                          <v-col cols="12">
                            <BaseDatePicker null :label="$t('lc_expiary_date ')" v-model="masterData.LC_EXPIRY_DATE" />
                          </v-col>
                          <v-col cols="12">
                            <BaseSelect :label="$t('currency')" :lstData="currencyList" v-model="masterData.PAYMENT_CCY" item-value="CODE" item-text="NAME" />
                          </v-col>
                          <v-col cols="12">
                            <BaseInput number :label="$t('total_amount')" v-model="masterData.TOTAL_DECLARE_AMOUNT" precision="0" />
                          </v-col>
                        </v-row>
                      </v-container>
                    </v-card>
                  </v-col>
                </v-row>
              </v-container>
            </v-tab-item>

            <v-tab-item eager transition="fade-transition" value="licenseBL">
              <v-container fluid class="pa-0">
                <v-row dense align="center" justiyf="space-between">
                  <v-col col="12">
                    <v-card outlined tile color="blue lighten-3">
                      <v-container fluid class="px-1">
                        <v-row dense align="center" justify="space-between">
                          <v-col lg="6" cols="12">
                            <BaseInput mandatory :label="$t('bl_no')" v-model="masterData.BL_NO" />
                          </v-col>
                          <v-col lg="6" cols="12">
                            <BaseInput mandatory :label="$t('import_license_no')" v-model="masterData.LICENSE_NO_1" />
                          </v-col>
                          <v-col lg="6" cols="12">
                            <BaseSelect :label="$t('arriving_port')" :lstData="arrivingPortList" v-model="masterData.DM_PORT_1" item-value="CODE" item-text="NAME" />
                          </v-col>
                          <v-col lg="6" cols="12">
                            <BaseSelect :label="$t('custom_area')" :lstData="customPortList" v-model="masterData.CUSTOMS_PORT" item-value="CODE" item-text="NAME" />
                          </v-col>
                          <v-col lg="4" cols="12">
                            <BaseDatePicker default :label="$t('declare_date')" v-model="masterData.DECLARE_DATE" />
                          </v-col>
                          <v-col lg="4" cols="12">
                            <BaseDatePicker null :label="$t('warehouse_date ')" v-model="masterData.WAREHOUSE_DT" />
                          </v-col>
                          <v-col lg="4" cols="12">
                            <BaseDatePicker null :label="$t('paid_date')" v-model="masterData.PAID_DATE" />
                          </v-col>
                        </v-row>
                      </v-container>
                    </v-card>
                  </v-col>
                </v-row>
              </v-container>
            </v-tab-item>
          </v-tabs-items>
        </v-col>
        <v-col cols="12">
          <div class="d-flex align-center justify-end">
            <BaseButton btn_type="icon" icon_type="popup" :btn_text="$t('add_item')" @onclick="onBtnClick('addFreeItem')" />
            <BaseButton btn_type="icon" icon_type="undelete" :btn_text="$t('undelete')" @onclick="onBtnClick('undeleteDetail')" />
            <BaseButton btn_type="icon" icon_type="delete" :btn_text="$t('delete')" @onclick="onBtnClick('deleteDetail')" />
          </div>
        </v-col>
        <v-col cols="12">
          <DataGridView 
            select_mode="MultipleHideBox" 
            ref="dataGrid" 
            :max_height="gridHeight"
            :header="headers"
            sel_procedure="SP_SEL_SH20170_D_NOCACHE"
            upd_procedure="SP_UPD_SH20170_D"
            :filter_paras="[ this.masterData.PK ]"
            :update_paras="[
              'PK',
              'TIM_CO_INV_MST_PK',
              'ITEM_PK',
              'ITEM_CODE',
              'ITEM_NAME',
              'INV_QTY_01',
              'UOM',
              'INV_UPRICE',
              'INV_AMOUNT',
              'OTHER_FEES',
              'SPEC',
              'COMMODITI',
              'HS_CODE',
              'TOTAL_DECLARED',
              'CUSTOM_EX_RATE',
              'CUSTOM_VAT',
              'IMPORT_TAX_RATE',
              'TAX_AMOUNT',
              'TOTAL_AMOUNT'
            ]"
            @setDataSource="onAfterLoad"
          />
        </v-col>
      </v-row>
    </v-container>
    <ImportInvoiceDialog 
      ref="importInvoiceDialog" 
      :dataList="{ 
        company: companyList.length ? [...companyList] : [], 
        plant: plantList.length ? [...plantList] : []
      }" 
      :formHeight="formContainerHeight"
      @onDataReturn="handleReturnedInvoice" 
    />
    <employee-dialog ref="employeeDialog" @callBackData="handleReturnedEmployee" />
    <partner-dialog ref="partnerDialog" @callBackData="handleReturnedPartner" />
    <free-item-dialog ref="freeItemDialog" :formHeight="formContainerHeight" :supplierPK="masterData.PARTNER_SUPPLIER_PK" @callBackData="callBackFreeItem" />
    <confirm-dialog ref="confirmDialog" @onConfirm="onBtnClick('delete')" />
  </base-wrapper>
</template>

<script>
export default {
  layout: "default",
  middleaware: "user",

  components: {
    EmployeeDialog: () => import("@/components/dialog/EmployeeDialog"),
    PartnerDialog: () => import("@/components/dialog/PartnerDialog"),
    ConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
    ImportInvoiceDialog: () => import("@/components/part/SH/20/SH20170/ImportInvoiceDialog"),
    FreeItemDialog: () => import("@/components/part/SH/20/SH20170/FreeItemDialog")
  },

  data:()=>({
    selectedRadio: "generalItem",
    companyList: [],
    plantList: [],
    departingPortList: [],
    arrivingPortList: [],
    lcBankList: [],
    paymentTermList: [],
    currencyList: [],
    customPortList: [],
    commondityList: [],
    masterData: {}
  }),

  async created() {
    this.initMaster();
    await this.getDataList();
  },

  computed: {
    user() { return this.$store.getters["auth/user"] },
    radioGroups() {
      return [
        { value: "generalItem", text: this.$t('general_item') },
        { value: "licenseBL", text: this.$t('license_bl') }
      ]
    },
    chargerDisplay: {
      get() {
        if(!this.masterData.CHARGER_PK) {
          return "";
        }
        return `${this.masterData.EMP_ID} - ${this.masterData.FULL_NAME}`
      },
      set(newvalue) {}
    },
    supplierDisplay: {
      get() {
        if(!this.masterData.PARTNER_SUPPLIER_PK) {
          return "";
        }
        return `${this.masterData.PARTNER_ID} - ${this.masterData.PARTNER_NAME}`;
      },
      set(newValue) {}
    },
    gridHeight() {
      if(this.selectedRadio === "generalItem") {
        return Math.floor((this.formContainerHeight*40)/100);
      } else {
        return Math.floor((this.formContainerHeight*60)/100);
      }
    },
    headers() {
      if(this.selectedRadio === "generalItem") {
        return [
          {
            dataField: "ITEM_CODE",
            caption: this.$t("item_code"),
            allowEditing: false
          },
          {
            dataField: "ITEM_NAME",
            caption: this.$t("item_name"),
            allowEditing: false
          },
          {
            dataField: "INV_QTY_01",
            caption: this.$t("qty"),
            dataType: "number",
            setCellValue: function(newData, value, currentRowData) {
              newData.INV_QTY_01 = value;
              newData.INV_AMOUNT = value * currentRowData.INV_UPRICE
              newData.TOTAL_DECLARED = (value * currentRowData.INV_UPRICE) + currentRowData.OTHER_FEES
            }
          },
          {
            dataField: "UOM",
            caption: this.$t("unit"),
            allowEditing: false
          },
           {
            dataField: "INV_UPRICE",
            caption: this.$t("unit_price"),
            dataType: "number",
            formatFloat: 2,
            setCellValue: function(newData, value, currentRowData) {
              newData.INV_UPRICE = value;
              newData.INV_AMOUNT = value * currentRowData.INV_QTY_01;
              newData.TOTAL_DECLARED = (value * currentRowData.INV_QTY_01) + currentRowData.OTHER_FEES
            }
          },
          {
            dataField: "INV_AMOUNT",
            caption: this.$t("amount"),
            dataType: "number",
            allowEditing: false
          },
          {
            dataField: "OTHER_FEES",
            caption: this.$t("other_fee"),
            dataType: "number",
            setCellValue: function(newData, value, currentRowData) {
              newData.OTHER_FEES = value;
              newData.TOTAL_DECLARED = (currentRowData.INV_QTY_01 * currentRowData.INV_UPRICE) + value;
              newData.TOTAL_AMOUNT = currentRowData.TAX_AMOUNT + value;
            }
          },
          {
            dataField: "SPEC",
            caption: this.$t("spec")
          },
          {
            dataField: "COMMODITI",
            caption: this.$t("commondity"),
            lookup: {
              dataSource: [...this.commondityList],
              valueExpr: 'CODE',
              displayExpr: 'NAME'
            },
          },
          {
            dataField: "HS_CODE",
            caption: this.$t("hs-code")
          }
        ]
      } else {
        return [
          {
            dataField: "ITEM_CODE",
            caption: this.$t("item_code"),
            allowEditing: false
          },
          {
            dataField: "ITEM_NAME",
            caption: this.$t("item_name"),
            allowEditing: false
          },
          {
            dataField: "INV_QTY_01",
            caption: this.$t("qty"),
            dataType: "number",
            setCellValue: function(newData, value, currentRowData) {
              newData.INV_QTY_01 = value;
              newData.INV_AMOUNT = value * currentRowData.INV_UPRICE
              newData.TOTAL_DECLARED = (value * currentRowData.INV_UPRICE) + currentRowData.OTHER_FEES
            }
          },
          {
            dataField: "UOM",
            caption: this.$t("unit"),
            allowEditing: false
          },
          {
            dataField: "INV_UPRICE",
            caption: this.$t("unit_price"),
            dataType: "number",
            formatFloat: 2,
            setCellValue: function(newData, value, currentRowData) {
              newData.INV_UPRICE = value;
              newData.INV_AMOUNT = value * currentRowData.INV_QTY_01;
              newData.TOTAL_DECLARED = (value * currentRowData.INV_QTY_01) + currentRowData.OTHER_FEES
            }
          },
          {
            dataField: "INV_AMOUNT",
            caption: this.$t("amount"),
            dataType: "number",
            allowEditing: false
          },
          {
            dataField: "OTHER_FEES",
            caption: this.$t("other_fee"),
            dataType: "number",
            setCellValue: function(newData, value, currentRowData) {
              newData.OTHER_FEES = value;
              newData.TOTAL_DECLARED = (currentRowData.INV_QTY_01 * currentRowData.INV_UPRICE) + value;
              newData.TOTAL_AMOUNT = currentRowData.TAX_AMOUNT + value;
            }
          },
          {
            dataField: "TOTAL_DECLARED",
            caption: this.$t("total_declare"),
            allowEditing: false,
            dataType: "number"
          },
          {
            dataField: "CUSTOM_EX_RATE",
            caption: this.$t("custom_ex_rate"),
            dataType: "number",
            setCellValue: function(newData, value, currentRowData) {
              newData.CUSTOM_EX_RATE = value;
              const importTax = (value * currentRowData.TOTAL_DECLARED * currentRowData.IMPORT_TAX_RATE) / 100;
              const vat = (value * currentRowData.TOTAL_DECLARED * (1 + currentRowData.IMPORT_TAX_RATE / 100) * currentRowData.CUSTOM_VAT) / 100;
              newData.TAX_AMOUNT = Math.round(importTax + vat);
              newData.TOTAL_AMOUNT = currentRowData.TAX_AMOUNT + currentRowData.OTHER_FEES;
            }
          },
          {
            dataField: "CUSTOM_VAT",
            caption: this.$t("custom_vat"),
            dataType: "number",
            setCellValue: function(newData, value, currentRowData) {
              newData.CUSTOM_VAT = value;
              const importTax = (currentRowData.CUSTOM_EX_RATE * currentRowData.TOTAL_DECLARED * currentRowData.IMPORT_TAX_RATE) / 100;
              const vat = (currentRowData.CUSTOM_EX_RATE * currentRowData.TOTAL_DECLARED * (1 + currentRowData.IMPORT_TAX_RATE / 100) * value) / 100;
              newData.TAX_AMOUNT = Math.round(importTax + vat);
              newData.TOTAL_AMOUNT = currentRowData.TAX_AMOUNT + currentRowData.OTHER_FEES;
            }
          },
          {
            dataField: "IMPORT_TAX_RATE",
            caption: this.$t("import_tax_rate"),
            dataType: "number",
            setCellValue: function(newData, value, currentRowData) {
              newData.IMPORT_TAX_RATE = value;
              const importTax = (currentRowData.CUSTOM_EX_RATE * currentRowData.TOTAL_DECLARED * value) / 100;
              const vat = (currentRowData.CUSTOM_EX_RATE * currentRowData.TOTAL_DECLARED * (1 + value / 100) * currentRowData.CUSTOM_VAT) / 100;
              newData.TAX_AMOUNT = Math.round(importTax + vat);
              newData.TOTAL_AMOUNT = currentRowData.TAX_AMOUNT + currentRowData.OTHER_FEES;
            }
          },
          {
            dataField: "TAX_AMOUNT",
            caption: this.$t("tax_amount"),
            dataType: "number",
            formatFloat: 2
          }          
        ]
      }
    },
    dataGridRefs() {
      return this.$refs.dataGrid;
    },
    gridSource() {
      return this.dataGridRefs.getDataSource();
    }
  },

  watch: {
    selectedRadio(val) {
      this.dataGridRefs.reRender();
    }
  },

  methods: {
    async getDataList() {
      this.companyList = await this._getCompany();
      this.plantList = await this._getDataList("SP_SEL_SH20160_PLANT_LST");
      const commoncode = await this._getCommonCode2([ "LGSA50", "LGCM0230", "IEBS0010", "LGCM0120", "LGCM0100", "IEBS0020", "SHEX0020" ]);
      this.departingPortList = commoncode[0] ? [...commoncode[0]] : [];
      this.arrivingPortList = commoncode[1] ? [...commoncode[1]] : [];
      this.lcBankList = commoncode[2] ? [...commoncode[2]] : [];
      this.paymentTermList = commoncode[3] ? [...commoncode[3]] : [];
      this.currencyList = commoncode[4] ? [...commoncode[4]] : [];
      this.customPortList = commoncode[5] ? [...commoncode[5]] : [];
      this.commondityList = commoncode[6] ? [...commoncode[6]] : [];
    },

    handleReturnedEmployee({ PK, EMP_ID, FULL_NAME }) {
      this.masterData.CHARGER_PK = PK;
      this.masterData.EMP_ID = EMP_ID;
      this.masterData.FULL_NAME = FULL_NAME;
    },

    handleReturnedPartner({ PK, PARTNER_ID, PARTNER_NAME }) {
      this.masterData.PARTNER_SUPPLIER_PK = PK;
      this.masterData.PARTNER_ID = PARTNER_ID;
      this.masterData.PARTNER_NAME = PARTNER_NAME;
    },

    async handleReturnedInvoice(data) {
      await this.dsoMaster("select", data);
    },

    callBackFreeItem(datas) {
      console.log("callBackFreeItem:", datas)
      datas.forEach(item => {
        this.dataGridRefs.addRowStruct({
          TIM_CO_INV_MST_PK: this.masterData.PK,
          ITEM_PK: item.PK,
          ITEM_CODE: item.ITEM_CODE,
          ITEM_NAME: item.ITEM_NAME,
          UOM: item.UOM,
          SPEC: item.SPEC,
          HS_CODE: item.HS_CODE,
          INV_QTY_01: 0,
          INV_UPRICE: 0,
          INV_AMOUNT: 0,
          TOTAL_DECLARED: 0,
          CUSTOM_EX_RATE: 0,
          IMPORT_TAX_RATE: 0,
          OTHER_FEES: 0,
          CUSTOM_VAT: 10,
          TAX_AMOUNT: 0,
          TOTAL_AMOUNT: 0
        })
      });
    },

    onBtnClick(type) {
      switch (type) {
        case "search":
          this.$refs.importInvoiceDialog.dialogIsShow = true;
          break;
        case "add":
          this.initMaster()
          break;
        case "copy":
          break;
        case "confirmDelete":
          if(this.masterData._rowstatus === "u") {
            this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_to_delete"), "warning", false);
          }
          break;
        case "delete":
          this.masterData._rowstatus = "d";
          this.dsoMaster("update", this.masterData);
          break;
        case "save":
          this.dsoMaster("update", this.masterData);
          this.dataGridRefs.saveData();
          break;
        case "addFreeItem":
          if(!this.masterData.PARTNER_SUPPLIER_PK) {
            this.showNotification("danger", this.$t("please_select_a_supplier_first"), "", 3000);
            return;
          } else {
            this.$refs.freeItemDialog.dialogIsShow = true;
          }
          break;
        case "undeleteDetail":
          if(!this.gridSource.length) {
            return;
          }
          this.dataGridRefs.unDeleteRows();
          break;
        case "deleteDetail":
          if(!this.gridSource.length) {
            return;
          }
          this.dataGridRefs.deleteRows();
          break;
        default:
          break;
      }
    },

    initMaster() {
      const params = [
        "PK",
        "CHARGER_PK",
        "EMP_ID",
        "FULL_NAME",
        "CO_INVOICE_NO",
        "CASE_NAME",
        "PARTNER_SUPPLIER_PK",
        "PARTNER_ID",
        "PARTNER_NAME",
        "LICENSE_NO",
        "MAT_TYPE",
        "NATION",
        "OS_PORT",
        "DM_PORT",
        "SHIP_NO",
        "ETD_FROM",
        "ETA_FROM",
        "SAMPLE_ARRIVAL_DT",
        "SAMPLE_PASS_DT",
        "SAM_LOT_NO",
        "LC_NO",
        "LC_BANK",
        "BANK_NAME",
        "LC_DATE",
        "PAYMENT_TERM",
        "LC_LAST_DATE",
        "LC_EXPIRY_DATE",
        "PAYMENT_CCY",
        "TOTAL_DECLARE_AMOUNT",
        "BL_NO",
        "LICENSE_NO_1",
        "DM_PORT_1",
        "CUSTOMS_PORT",
        "DECLARE_DATE",
        "WAREHOUSE_DT",
        "PAID_DATE",
        "TCO_BUSPLACE_PK",
        "TCO_COMPANY_PK"
      ];
      const defaultMaster = {
        TCO_COMPANY_PK: 1,
        TCO_BUSPLACE_PK: 4,
        CHARGER_PK: this.user.THR_ABEMP_PK,
        EMP_ID: this.user.USER_ID,
        FULL_NAME: this.user.USER_NAME,
        DM_PORT: "01",
        PAYMENT_CCY: "USD",
        OS_PORT: this.departingPortList.length ? this.departingPortList[0].CODE : "",
        PAYMENT_TERM: this.paymentTermList.length ? this.paymentTermList[0].CODE : "",
        TOTAL_DECLARE_AMOUNT: 0,
        CUSTOMS_PORT: this.customPortList.length ? this.customPortList[0].CODE : "",
        DECLARE_DATE: this._CurrentDate()

      };
      this.masterData = { ...this._initObject(params), ...defaultMaster };
    },

    async dsoMaster(action, {PK}) {
      console.log("action:", action)
      await this._dsoCall({
        type: "control",
        selpro: "SP_SEL_SH20170_M_NOCACHE",
        updpro: "SP_UPD_SH20170_M",
        para: [ PK ],
        elname: [
          "_rowstatus",
          "PK",
          "CHARGER_PK",
          "EMP_ID",
          "FULL_NAME",
          "CO_INVOICE_NO",
          "CASE_NAME",
          "PARTNER_SUPPLIER_PK",
          "PARTNER_ID",
          "PARTNER_NAME",
          "LICENSE_NO",
          "MAT_TYPE",
          "NATION",
          "OS_PORT",
          "DM_PORT",
          "SHIP_NO",
          "ETD_FROM",
          "ETA_FROM",
          "SAMPLE_ARRIVAL_DT",
          "SAMPLE_PASS_DT",
          "SAM_LOT_NO",
          "LC_NO",
          "LC_BANK",
          "BANK_NAME",
          "LC_DATE",
          "PAYMENT_TERM",
          "LC_LAST_DATE",
          "LC_EXPIRY_DATE",
          "PAYMENT_CCY",
          "TOTAL_DECLARE_AMOUNT",
          "BL_NO",
          "LICENSE_NO_1",
          "DM_PORT_1",
          "CUSTOMS_PORT",
          "DECLARE_DATE",
          "WAREHOUSE_DT",
          "PAID_DATE",
          "TCO_BUSPLACE_PK"
        ],
        data: this.masterData,
      }, action, action === "select" ? false : true).then((result) => {
        console.log(result)
        switch (action) {
          case "select":
            this.masterData = result ? {...result, _rowstatus: "u" } : {};
            this.dataGridRefs.loadData();
            break;
          case "update":
            this.masterData = result ? {...result, _rowstatus: "u" } : {};
            this.dataGridRefs.loadData();
            break;
          default:
            break;
        }
      })
    },

    onAfterLoad() {},
  }
}
</script>