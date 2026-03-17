<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-card class="px-1 pt-2">
      <v-row dense align="center">
        <v-col md="4">
          <BaseInput
            :label="$t('customer')"
            readonly
            v-model="txtCustomerName"
            @dblClick="onGetCustomer"
          />
        </v-col>
        <v-col md="4">
          <BaseInput
            :label="$t('req_prod_no')"
            v-model="txtReqProdNo"
            @keyPressEnter="OnSearch"
          />
        </v-col>
        <v-col md="4">
          <div class="d-flex align-center justify-end">
            <BaseButton
              btn_type="icon"
              icon_type="search"
              :btn_text="$t('search')"
              @onclick="OnSearch"
            />
            <BaseButton
              btn_type="icon"
              icon_type="print"
              :btn_text="$t('print')"
              @onclick="onPrint('pdf')"
            />
            <BaseButton
              btn_type="icon"
              icon_type="excel"
              :btn_text="$t('print_excel')"
              @onclick="onPrint('xlsx')"
            />
          </div>
        </v-col>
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
        <v-col md="3">
          <BaseSelect
            :label="$t('payment')"
            :lstData="paymentTypeList"
            item-text="NAME"
            item-value="CODE"
            v-model="selectedPaymentType"
          />
        </v-col>
        <v-col md="12">
          <DataGridView
            column-resizing-mode="widget"
            ref="grdData"
            sel_procedure="LG_SEL_SH10100"
            select_mode="MultipleHideBox"
            :auto_load="false"
            :max_height="limitHeight"
            :filter_paras="[
              this.fromDate,
              this.toDate,
              this.customerPK,
              this.txtReqProdNo,
              this.selectedSearchDate,
              this.selectedPlant,
              this.selectedPaymentType,
            ]"
            :header="headers"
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
    partnerDialog: () => import("@/components/dialog/PartnerDialog"),
    GwLoading: () => import("@/components/control/GwLoading")
  },
  data: () => ({
    companyList: [],
    fromDate: null,
    toDate: null,
    plantList: [],
    selectedPlant: "",
    paymentTypeList: [],
    selectedPaymentType: null,
    txtCustomerName: "",
    customerPK: "",
    searchDateList: [],
    selectedSearchDate: null,
    txtReqProdNo: "",
    showLoading: false
  }),
  async mounted() {
    // this.companyList= await this._getCompanyByUser(this.user.PK);
    // this.selectedCompany = this.companyList[0]["PK"];
    this.getPlant();
    this.searchDateList = [
      { CODE: "1", NAME: this.$t("release_date") },
      { CODE: "2", NAME: this.$t("paid_date") },
      { CODE: "3", NAME: this.$t("due_date") },
    ];
    this.paymentTypeList = [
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
      return Math.floor((this.formContainerHeight*85)/100);
    },
    headers() {
      return [
        {
          dataField: 'CUSTOMER',
          caption: this.$t('customer'),
          allowEditing: false,
          allowMerge: true
        },
        {
          dataField: 'PO_NO',
          caption: this.$t('po_no'),
          allowEditing: false,
          allowMerge: true
        },
        {
          dataField: 'RELEASE_DATE',
          caption: this.$t('release_date'),
          allowEditing: false,
          dataType: 'date',
          allowMerge: true
        },
        {
          dataField: 'ITEM_ETA',
          caption: this.$t('eta'),
          allowEditing: false,
          dataType: 'date',
          allowMerge: true
        },
        {
          dataField: 'SUM_AMOUNT',
          caption: this.$t('sum'),
          allowEditing: false,
          formatFloat: '2',
          allowMerge: true
        },
        {
          dataField: 'DOC_DATE',
          caption: this.$t('doc_date'),
          allowEditing: false,
          dataType: 'date',
          allowMerge: true
        },
        {
          dataField: 'NEGO_DATE',
          caption: this.$t('nego_date'),
          allowEditing: false,
          dataType: 'date',
          allowMerge: true
        },
        {
          dataField: 'REF_BANK_NO',
          caption: this.$t('bank_ref_no'),
          allowEditing: false,
          allowMerge: true
        },
        {
          dataField: 'DUE_DATE',
          caption: this.$t('due_date'),
          allowEditing: false,
          dataType: 'date',
          allowMerge: true
        },
        {
          dataField: 'PAY_TERM',
          caption: this.$t('payment_term'),
          allowEditing: false,
          allowMerge: true
        },
        {
          dataField: 'PAID_DATE',
          caption: this.$t('paid_date'),
          allowEditing: false,
          dataType: 'date',
          allowMerge: true
        },
        {
          dataField: 'DESCRIPTION',
          caption: this.$t('remark'),
          allowEditing: false,
          allowMerge: true
        },
        {
          dataField: 'SLIP_NO',
          caption: this.$t('req_prod_no'),
          allowEditing: false,
          allowMerge: true
        },
        {
          dataField: 'ITEM_CODE',
          caption: this.$t('item_code'),
          allowEditing: false,
        },
        {
          dataField: 'DELI_METHOD',
          caption: this.$t('transport_by'),
          allowEditing: false,
        },
        {
          dataField: 'AMOUNT',
          caption: this.$t('amount'),
          allowEditing: false,
          summaryType: 'sum',
          formatFloat: '2',
        },
        {
          dataField: 'VAT_RATE',
          caption: this.$t('vat_rate'),
          allowEditing: false,
          formatFloat: '2',
        },
        {
          dataField: 'TOTAL_AMOUNT',
          caption: this.$t('total_amount'),
          allowEditing: false,
          summaryType: 'sum',
          formatFloat: '2',
        },
        {
          dataField: 'PLANT',
          caption: this.$t('plant'),
          allowEditing: false,
        },
      ]
    }
  },
  methods: {
    onGetCustomer() {
      this.$refs.refPartnerDialog.dialogIsShow = true;
    },
    mappingPartner(item) {
      this.txtCustomerName = item.PARTNER_ID + " - " + item.PARTNER_NAME;
      this.customerPK = item.PK;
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
    async OnSearch() {
      this.$refs.grdData.loadData();
    },
    async onPrint(type) {
      try {
        this.showLoading = true;
        const params_1 = [
          this.fromDate,
          this.toDate,
          this.customerPK,
          this.txtReqProdNo,
          this.selectedSearchDate
        ];
        const params_2 = [
          this.fromDate,
          this.toDate,
          this.customerPK,
          this.txtReqProdNo,
          this.selectedSearchDate,
          this.selectedPaymentType
        ];
        let report_name_ext = type;
        let report_path = ""; 
        let report_name = "";
        let excel = [];
        switch (type) {
          case "pdf":
            report_path = "report/SH/10/rpt_SH10100.xlsx"; 
            report_name = "rpt_SH10100." + report_name_ext;
            excel = [{
              sheet: 1,               
              insertRange: [
                { range: "A2:J3", proc: "SP_RPT_SH10100", params: [...params_1] },
              ],
              insertRows: [
                {                      
                  startRow: 5, 
                  proc: "SP_RPT_SH10100", 
                  stringColumns: [ "CUSTOMER", "PO_NO" ],
                  sumColumns: [ "SUM_AMOUNT" ],
                  total: [
                    { 
                      column: null, 
                      isDisplay: true, 
                      type: "SUM", 
                      text: "Total", 
                      isMerge: true, 
                      isGrandTotal: true, 
                      font: { size: 13, bold: true }, 
                      merge:{ from: 1, to: 2 }, 
                      //fill: { type: 'pattern', pattern:'solid', fgColor:{ argb:'f9ffa8' }, bgColor:{ argb:'f9ffa8' }}
                    }
                  ],
                  params: [...params_1]
                }
              ],
            }];
            break;
          case "xlsx":
            report_path = "report/SH/10/rpt_SH10100_XLS.xlsx"; 
            report_name = "rpt_SH10100_XLS." + report_name_ext;
            excel = [{
              sheet: 1,               
              insertRange: [
                { range: "A2:N3", proc: "SP_RPT_SH10100_XLS", params: [...params_2] },
              ],
              insertRows: [
                {                      
                  startRow: 5, 
                  proc: "SP_RPT_SH10100_XLS", 
                  stringColumns: [ "CUSTOMER", "PO_NO" ],
                  params: [...params_2]
                }
              ],
            }];
            break;
          default:
            break;
        }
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
          this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
        }
      } catch (error) {
        this.showLoading = false;
      } finally {
        this.showLoading = false;
      }
    }
  },
};
</script>
