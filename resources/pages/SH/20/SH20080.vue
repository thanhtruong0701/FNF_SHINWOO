<template>
  <v-container fluid class="pa-1" v-resize="onResize">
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
        <BaseInput
          :label="$t('request_no')"
          v-model="txtRequestNo"
          @keyPressEnter="OnSearch"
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
          icon_type="excel"
          :btn_text="$t('print_excel')"
          @onclick="OnPrint('xlsx')"
        />
      </v-col>
      <v-col md="1">
        <BaseButton
          btn_type="icon"
          icon_type="pdf"
          :btn_text="$t('print_pdf')"
          @onclick="OnPrint('pdf')"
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
      <v-col md="3">
        <BaseSelect
          :label="$t('plant')"
          :lstData="plantList"
          item-text="NAME"
          item-value="CODE"
          v-model="selectedPlant"
        />
      </v-col>
      <v-col md="2">
        <BaseInput
          :label="$t('po_no')"
          v-model="txtPONo"
          @keyPressEnter="OnSearch"
        />
      </v-col>
    </v-row>
    <v-row no-gutters>
      <v-col md="12">
        <DataGridView
          column-resizing-mode="widget"
          ref="grdData"
          sel_procedure="lg_sel_sh20080"
          select_mode="MultipleHideBox"
          :auto_load="false"
          :max_height="limitHeight"
          :filter_paras="[
            this.fromDate,
            this.toDate,
            this.selectedCustomerNation,
            this.customerPK,
            this.txtRequestNo,
            this.txtPONo,
            this.selectedSearchDate,
            this.selectedPlant,
          ]"
          :header="headers"
        />
      </v-col>
    </v-row>
    <partner-dialog ref="refPartnerDialog" @callBackData="mappingPartner" />
    <GwLoading :visible="showLoading" />
  </v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",
  components: {
    partnerDialog: () => import("@/components/dialog/PartnerDialog"),
    GwLoading: () => import("@/components/control/GwLoading")
  },
  data: () => ({
    companyList: [],
    fromDate: null,
    toDate: null,
    plantList: [],
    selectedPlant: "",
    paymentList: [],
    selectedPayment: null,
    selectedCustomerNation: null,
    customerNationList: [],
    txtCustomerName: "",
    customerPK: "",
    txtPONo: "",
    txtRequestNo: "",
    searchDateList: [
      { CODE: 2, NAME: "Paid Date" },
      { CODE: 1, NAME: "Release Date" },
      { CODE: 3, NAME: "Date of T/T" },
      { CODE: 4, NAME: "Nego Date" },
    ],
    selectedSearchDate: null,
    showLoading: false
  }),
  async mounted() {
    // this.companyList= await this._getCompanyByUser(this.user.PK);
    // this.selectedCompany = this.companyList[0]["PK"];
    this.getPrintType();
    this.getPlant();
    this.getNation();
    this.paymentList = [
      { CODE: "", NAME: this.$t("select_all") },
      { CODE: "Y", NAME: this.$t("paid") },
      { CODE: "N", NAME: this.$t("unpaid") },
    ];
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return Math.floor((this.formContainerHeight*80)/100);
    },
    headers() {
      return [
        {
          dataField: 'NATION',
          caption: this.$t('nation_of_end_customer'),
          allowEditing: false,
        },
        {
          dataField: 'CUSTOMER',
          caption: this.$t('end_customer'),
          allowEditing: false,
        },
        {
          dataField: 'PO_NO',
          caption: this.$t('po_no'),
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
          dataField: 'SEQ_NUMBER',
          caption: this.$t('req_prod_no_detail'),
          allowEditing: false,
        },
        /* {
          dataField: 'ITEM_CODE',
          caption: this.$t('item_code'),
          allowEditing: false,
        },
        {
          dataField: 'PRODUCT_NAME',
          caption: this.$t('product_name'),
          allowEditing: false,
        }, */
        {
          dataField: 'SIZE_NAME',
          caption: this.$t('size'),
          allowEditing: false,
        },
        {
          dataField: 'DELI_METHOD',
          caption: this.$t('transport_by'),
          allowEditing: false,
        },
        {
          dataField: 'PAY_TERM',
          caption: this.$t('payment_term'),
          allowEditing: false,
        },
        {
          dataField: 'NEGO_DATE',
          caption: this.$t('nego_date'),
          allowEditing: false,
          dataType: "date"
        },
        {
          dataField: 'DUE_DATE',
          caption: this.$t('due_date'),
          allowEditing: false,
          dataType: "date"
        },
        {
          dataField: 'PAID_DATE',
          caption: this.$t('paid_date'),
          allowEditing: false,
          dataType: "date"
        },
        {
          dataField: 'TT_DATE',
          caption: this.$t('date_of_tt'),
          allowEditing: false,
          dataType: 'date',
        },
        {
          dataField: 'ORD_QTY',
          caption: this.$t('ord_qty_1000'),
          allowEditing: false,
          formatFloat: '0',
          summaryType: 'sum',
        },
        {
          dataField: 'UNIT_PRICE',
          caption: this.$t('unit_price1'),
          allowEditing: false,
          formatFloat: '3',
        },
        {
          dataField: 'UNIT_PRICE_2',
          caption: this.$t('unit_price2'),
          allowEditing: false,
          formatFloat: '3',
        },
        {
          dataField: 'AMOUNT',
          caption: this.$t('amount1'),
          allowEditing: false,
          formatFloat: '3',
          summaryType: 'sum',
        },
        {
          dataField: 'AMOUNT_2',
          caption: this.$t('amount2'),
          allowEditing: false,
          formatFloat: '3',
          summaryType: 'sum',
        },
        {
          dataField: 'COMM_RATE',
          caption: this.$t('comm_rate'),
          allowEditing: false,
        },
        {
          dataField: 'COMM_AMOUNT',
          caption: this.$t('comm_amount'),
          allowEditing: false,
          summaryType: 'sum',
          dataType: "number",
          formatFloat: '3'
        },
      ]
    }
  },
  methods: {
    async OnPrint(type) {
      try {
        this.showLoading = true;
        const searchType = this.searchDateList.find(x => x.CODE === this.selectedSearchDate)
        const params_1 = [
          searchType.NAME,
          this.fromDate,
          this.toDate
        ]
        const params_2 = [
          this.fromDate,
          this.toDate,
          this.selectedCustomerNation,
          this.customerPK,
          this.txtRequestNo,
          this.txtPONo,
          this.selectedSearchDate,
          this.selectedPlant,
        ]
        let report_name_ext = type;
        let report_path = "report/SH/20/rpt_SH20080.xlsx"; 
        let report_name = "rpt_SH20080." + report_name_ext; 
        let excel = [{
          sheet: 1,               
          insertRange: [
            { range: "A02:O03", proc: "SP_RPT_SH20080_0_NOCACHE", params: [...params_1] },
          ],
          insertRows: [
            {                      
              startRow: 6, 
              proc: "SP_RPT_SH20080_1_NOCACHE", 
              stringColumns: [ "NATION", "PO_NO" ],
              sumColumns: [ "ORD_QTY", "AMOUNT", "AMOUNT_2", "COMM_AMOUNT" ],
              total: [
                { 
                  column: null, 
                  isDisplay: true, 
                  type: "SUM", 
                  text: "Total", 
                  isMerge: true, 
                  isGrandTotal: true, 
                  font: { size: 13, bold: true }, 
                  merge:{ from: 1, to: 5 }, 
                  //fill: { type: 'pattern', pattern:'solid', fgColor:{ argb:'f9ffa8' }, bgColor:{ argb:'f9ffa8' }}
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
        this.showLoading = false;
      } finally {
        this.showLoading = false;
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
    }
  },
};
</script>
