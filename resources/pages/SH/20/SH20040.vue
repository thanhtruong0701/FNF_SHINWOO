<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-card>
      <v-row>
        <v-col md="2">
          <BaseSelect
            :label="$t('customer_nation')"
            :lstData="customerNationList"
            item-text="NAME"
            item-value="CODE"
            v-model="selectedCustomerNation"
          />
        </v-col>
        <v-col md="4">
          <BaseInput
            :label="$t('customer')"
            readonly
            v-model="txtCustomerName"
            @dblClick="onGetCustomer"
          />
        </v-col>
        <v-col md="2">
          <BaseSelect
            :label="$t('size')"
            :lstData="sizeList"
            item-text="NAME"
            item-value="CODE"
            v-model="selectedSize"
          />
        </v-col>
        <v-col md="2">
          <BaseSelect
            :label="$t('print_type')"
            :lstData="printTypeList"
            item-text="NAME"
            item-value="CODE"
            v-model="selectedPrintType"
          />
        </v-col>
        <v-col md="1">
          <BaseButton
            btn_type="icon"
            icon_type="search"
            :btn_text="$t('search')"
            @onclick="OnSearch"
          />
        </v-col>
        <v-col md="1">
          <BaseButton
            btn_type="icon"
            icon_type="print"
            :btn_text="$t('print')"
            @onclick="OnPrint"
          />
        </v-col>
      </v-row>
      <v-row>
        <v-col md="2">
          <BaseSelect
            :label="$t('purchaser_nation')"
            :lstData="purchaserNationList"
            item-text="NAME"
            item-value="CODE"
            v-model="selectedPurchaserNation"
          />
        </v-col>
        <v-col md="4">
          <BaseInput
            :label="$t('purchaser')"
            readonly
            v-model="txtPurchaserName"
            @dblClick="onGetPurchaser"
          />
        </v-col>
        <v-col md="3">
          <BaseSelect
            :label="$t('plant')"
            :lstData="plantList"
            item-text="NAME"
            item-value="CODE"
            v-model="selectedPlant"
          />
        </v-col>
        <v-col md="3">
          <BaseInput
            :label="$t('po_no')"
            v-model="txtPONo"
            @keyPressEnter="OnSearch"
          />
        </v-col>
      </v-row>
      <v-row>
        <v-col md="2">
          <BaseSelect
            :label="$t('search_date')"
            :lstData="searchDateList"
            item-text="NAME"
            item-value="CODE"
            v-model="selectedSearchDate"
          />
        </v-col>
        <v-col md="2">
          <BaseDatePicker v-model="fromDate" :label="$t('from_date')" default />
        </v-col>
        <v-col md="2">
          <BaseDatePicker v-model="toDate" :label="$t('to_date')" default />
        </v-col>
        <v-col md="2">
          <BaseInput
            :label="$t('item_code')"
            v-model="txtItemCode"
            @keyPressEnter="OnSearch"
          />
        </v-col>
        <v-col md="2">
          <BaseInput
            :label="$t('c_color')"
            v-model="txtCColor"
            @keyPressEnter="OnSearch"
          />
        </v-col>
        <v-col md="2">
          <BaseInput
            :label="$t('b_color')"
            v-model="txtBColor"
            @keyPressEnter="OnSearch"
          />
        </v-col>
      </v-row>
      <v-row no-gutters>
        <v-col md="12">
          <DataGridView
            column-resizing-mode="widget"
            ref="grdData"
            sel_procedure="LG_SEL_SH20040"
            select_mode="MultipleHideBox"
            :auto_load="false"
            :max_height="limitHeight"
            :filter_paras="[
              this.fromDate,
              this.toDate,
              this.selectedCustomerNation,
              this.customerPK,
              this.selectedSize,
              this.selectedPrintType,
              this.txtPONo,
              this.selectedSearchDate,
              this.txtItemCode,
              this.txtCColor,
              this.txtBColor,
              this.selectedPlant,
              this.selectedPurchaserNation,
              this.purchaserPK,
            ]"
            :header="[
              {
                dataField: 'CUSTOMER_NATION',
                caption: this.$t('nation_of_purchaser'),
                allowEditing: false,
              },
              {
                dataField: 'BILL_TO_NAME',
                caption: this.$t('purchaser'),
                allowEditing: false,
              },
              {
                dataField: 'END_NATION',
                caption: this.$t('nation_of_customer'),
                allowEditing: false,
              },
              {
                dataField: 'END_BILL_TO_NAME',
                caption: this.$t('customer'),
                allowEditing: false,
              },
              {
                dataField: 'PO_NO',
                caption: this.$t('po_no'),
                allowEditing: false,
              },
              {
                dataField: 'ORDER_DT',
                caption: this.$t('pro_req_date'),
                allowEditing: false,
                dataType: 'date',
              },
              {
                dataField: 'RELEASE_DATE',
                caption: this.$t('releasing_date'),
                allowEditing: false,
                dataType: 'date',
              },
              {
                dataField: 'DECLARATION_DT',
                caption: this.$t('declaration_date'),
                allowEditing: false,
                dataType: 'date',
              },
              {
                dataField: 'ITEM_ETD',
                caption: this.$t('etd'),
                allowEditing: false,
                dataType: 'date',
              },
              {
                dataField: 'DEST_PORT',
                caption: this.$t('destination_port'),
                allowEditing: false,
              },
              {
                dataField: 'DELI_METHOD',
                caption: this.$t('transport_by'),
                allowEditing: false,
              },
              {
                dataField: 'ITEM_CODE',
                caption: this.$t('item_code'),
                allowEditing: false,
              },
              {
                dataField: 'PRODUCT_NAME',
                caption: this.$t('product_name'),
                allowEditing: false,
              },
              {
                dataField: 'GALETIN_TYPE',
                caption: this.$t('galetin_type'),
                allowEditing: false,
              },
              {
                dataField: 'SIZE_NM',
                caption: this.$t('size'),
                allowEditing: false,
              },
              {
                dataField: 'PRINT_TYPE',
                caption: this.$t('printing'),
                allowEditing: false,
              },
              {
                dataField: 'CAP_COLOR_CODE',
                caption: this.$t('cap_color'),
                allowEditing: false,
              },
              {
                dataField: 'BODY_COLOR_CODE',
                caption: this.$t('body_color'),
                allowEditing: false,
              },
              {
                dataField: 'QTY',
                caption: this.$t('qty_1000'),
                allowEditing: false,
                summaryType: 'sum',
                formatFloat: '0',
              },
              {
                dataField: 'UNIT_PRICE',
                caption: this.$t('unit_price1'),
                allowEditing: false,
                formatFloat: '3',
              },
              {
                dataField: 'AMOUNT',
                caption: this.$t('amount1'),
                allowEditing: false,
                summaryType: 'sum',
                formatFloat: '3',
              },
              {
                dataField: 'UNIT_PRICE_2',
                caption: this.$t('unit_price_2'),
                allowEditing: false,
                formatFloat: '3',
              },
              {
                dataField: 'AMOUNT_2',
                caption: this.$t('amount_2'),
                allowEditing: false,
                summaryType: 'sum',
                formatFloat: '3',
              },
              {
                dataField: 'SURCHARGE_AMT',
                caption: this.$t('surcharge'),
                allowEditing: false,
                summaryType: 'sum',
                formatFloat: '2',
              },
              {
                dataField: 'GROSS_AMT',
                caption: this.$t('gross_amt'),
                allowEditing: false,
                summaryType: 'sum',
                formatFloat: '3',
              },
              {
                dataField: 'COMM_RATE',
                caption: this.$t('comm_rate'),
                allowEditing: false,
                formatFloat: '3',
              },
              {
                dataField: 'PAY_TERM',
                caption: this.$t('payment_term'),
                allowEditing: false,
              },
            ]"
          />
        </v-col>
      </v-row>
    </v-card>
    <partner-dialog ref="refPartnerDialog" @callBackData="mappingPartner" />
    <GwLoading :visible="showLoading" />
  </v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",
  components: {
    PartnerDialog: () => import("@/components/dialog/PartnerDialog"),
    GwLoading: () => import("@/components/control/GwLoading")
  },
  data: () => ({
    selected: [],
    companyList: [],
    sizeList: [],
    selectedSize: null,
    fromDate: null,
    toDate: null,
    printTypeList: [],
    selectedPrintType: "",
    plantList: [],
    selectedPlant: "",
    searchDateList: [],
    selectedSearchDate: null,
    selectedCustomerNation: null,
    selectedPurchaserNation: null,
    customerNationList: [],
    purchaserNationList: [],
    txtCustomerName: "",
    txtPurchaserName: "",
    customerPK: "",
    purchaserPK: "",
    partnerType: "",
    txtPONo: "",
    txtItemCode: "",
    txtCColor: "",
    txtBColor: "",
    showLoading: false
  }),
  async mounted() {
    // this.companyList= await this._getCompanyByUser(this.user.PK);
    // this.selectedCompany = this.companyList[0]["PK"];
    this.getSize();
    this.getPrintType();
    this.getPlant();
    this.getNation();
    this.searchDateList = [
      { CODE: 1, NAME: this.$t("release_date") },
      { CODE: 2, NAME: this.$t("declaration_date") },
      { CODE: 3, NAME: this.$t("production_request_date") },
      { CODE: 4, NAME: this.$t("release_schedule") },
      { CODE: 5, NAME: this.$t("return_date") },
      { CODE: 6, NAME: this.$t("sample") },
      { CODE: 7, NAME: this.$t("compensation") },
      { CODE: 8, NAME: this.$t("release_pending") },
    ];
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return Math.floor((this.formContainerHeight*80)/100)
    },
  },
  methods: {
    async OnPrint() {
      try {
        this.showLoading = true;
        const myPlant = this.plantList.find(x => x.CODE === this.selectedPlant);
        const searchType = this.searchDateList.find(x => x.CODE === this.selectedSearchDate)
        const params_1 = [
          myPlant.NAME,
          searchType.NAME,
          this.fromDate,
          this.toDate
        ];
        const params_2 = [
          this.fromDate,
          this.toDate,
          this.selectedCustomerNation,
          this.customerPK,
          this.selectedSize,
          this.selectedPrintType,
          this.txtPONo,
          this.selectedSearchDate,
          this.txtItemCode,
          this.txtCColor,
          this.txtBColor,
          this.selectedPlant,
          this.selectedPurchaserNation,
          this.purchaserPK
        ];
        let report_name_ext = "xlsx";
        let report_path = "report/SH/20/rpt_SH20040.xlsx"; 
        let report_name = "rpt_SH20040." + report_name_ext; 
        let excel = [{
          sheet: 1,               
          insertRange: [
            { range: "A1:O3", proc: "SP_RPT_SH20040_0_NOCACHE", params: [...params_1] },
          ],
          insertRows: [
            {                      
              startRow: 10, 
              proc: "SP_RPT_SH20040_1_NOCACHE", 
              stringColumns: [ "NATION" ],
              sumColumns: [ "QTY", "AMOUNT", "AMOUNT_2", "SURCHARGE_AMT", "GROSS_AMT" ],
              total: [
                { 
                  column: null, 
                  isDisplay: true, 
                  type: "SUM", 
                  text: "Total Quantity ", 
                  isMerge: true, 
                  isGrandTotal: true, 
                  font: { size: 13, bold: true }, 
                  merge:{ from: 1, to: 6 }, 
                  fill: { type: 'pattern', pattern:'solid', fgColor:{ argb:'f9ffa8' }, bgColor:{ argb:'f9ffa8' }}
                }
              ],
              params: [...params_2]
            }
          ],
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
        this.showLoading = false
      } finally {
        this.showLoading = false
      }
    },
    mappingPartner(item) {
      if (this.partnerType == "customer") {
        this.txtCustomerName = item.PARTNER_ID + " - " + item.PARTNER_NAME;
        this.customerPK = item.PK;
      } else if (this.partnerType == "purchaser") {
        this.txtPurchaserName = item.PARTNER_ID + " - " + item.PARTNER_NAME;
        this.purchaserPK = item.PK;
      }
    },
    onGetCustomer() {
      this.partnerType = "customer";
      this.$refs.refPartnerDialog.dialogIsShow = true;
    },
    onGetPurchaser() {
      this.partnerType = "purchaser";
      this.$refs.refPartnerDialog.dialogIsShow = true;
    },
    async getSize() {
      const dso = {
        type: "list",
        selpro: "sys_sel_common_code_lg",
        para: ["", "LGMF0020"], //type array[]
      };
      const result = await this._dsoCall(dso, "select");
      this.sizeList.push({ CODE: "", NAME: this.$t("select_all") });
      this.sizeList = this.sizeList.concat(result);
    },
    async getPrintType() {
      const dso = {
        type: "list",
        selpro: "sys_sel_common_code_lg",
        para: ["", "LGMF0070"], //type array[]
      };
      const result = await this._dsoCall(dso, "select");
      this.printTypeList.push({ CODE: "", NAME: this.$t("select_all") });
      this.printTypeList = this.sizeList.concat(result);
    },
    async getPlant() {
      const dso = {
        type: "list",
        selpro: "lg_sel_tco_busplace_factory",
        para: ["", "F1,F2"], //type array[]
      };
      const result = await this._dsoCall(dso, "select");
      this.plantList = result ? result : [];
    },
    async getNation() {
      const dso = {
        type: "list",
        selpro: "sys_sel_nation",
        para: [""], //type array[]
      };
      const result = await this._dsoCall(dso, "select");
      if (result) {
        this.customerNationList.push({ CODE: "", NAME: this.$t("select_all") });
        this.customerNationList = this.customerNationList.concat(result);
        this.purchaserNationList.push({
          CODE: "",
          NAME: this.$t("select_all"),
        });
        this.purchaserNationList = this.purchaserNationList.concat(result);
      }
    },
    async OnSearch() {
      this.$refs.grdData.loadData();
    },
    async printBill() {},
  },
};
</script>
