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
        <v-col md="3">
          <BaseSelect
            :label="$t('plant')"
            :lstData="plantList"
            item-text="NAME"
            item-value="CODE"
            v-model="selectedPlant"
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
          <BaseDatePicker v-model="fromDate" :label="$t('from_date')" default />
        </v-col>
        <v-col md="2">
          <BaseDatePicker v-model="toDate" :label="$t('to_date')" default />
        </v-col>
        <v-col md="2">
          <BaseInput
            :label="$t('request_no')"
            v-model="txtRequestNo"
            @keyPressEnter="OnSearch"
          />
        </v-col>
        <v-col md="2">
          <BaseSelect
            :label="$t('payment_date')"
            :lstData="paymentList"
            item-text="NAME"
            item-value="CODE"
            v-model="selectedPayment"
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
            sel_procedure="lg_sel_sh20060"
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
              this.selectedPayment,
              this.selectedPlant,
            ]"
            :header="[
              {
                dataField: 'NATION',
                caption: this.$t('nation_of_purchaser'),
                allowEditing: false,
                allowMerge: true,
              },
              {
                dataField: 'CUSTOMER',
                caption: this.$t('purchaser'),
                allowEditing: false,
                allowMerge: true,
              },
              {
                dataField: 'NATION_END_CUSTOMER',
                caption: this.$t('nation_of_end_customer'),
                allowEditing: false,
                allowMerge: true,
              },
              {
                dataField: 'END_CUSTOMER',
                caption: this.$t('end_customer'),
                allowEditing: false,
                allowMerge: true,
                fixed: true,
              },
              {
                dataField: 'PO_NO',
                caption: this.$t('po_no'),
                allowEditing: false,
                dataType: 'date',
                allowMerge: true,
              },
              {
                dataField: 'RELEASE_DATE',
                caption: this.$t('release_date'),
                allowEditing: false,
                dataType: 'date',
                allowMerge: true,
              },
              {
                dataField: 'ITEM_ETD',
                caption: this.$t('shipment_date'),
                allowEditing: false,
                dataType: 'date',
                allowMerge: true,
              },
              {
                dataField: 'SUM_AMOUNT',
                caption: this.$t('sum'),
                allowEditing: false,
                formatFloat: '2',
                allowMerge: true,
              },
              {
                dataField: 'DOC_DATE',
                caption: this.$t('doc_date'),
                allowEditing: false,
                allowMerge: true,
              },
              {
                dataField: 'NEGO_DATE',
                caption: this.$t('nego_date'),
                allowEditing: false,
                allowMerge: true,
              },
              {
                dataField: 'REF_BANK_NO',
                caption: this.$t('bank_ref_no'),
                allowEditing: false,
                allowMerge: true,
              },
              {
                dataField: 'DUE_DATE',
                caption: this.$t('due_date'),
                allowEditing: false,
                allowMerge: true,
              },
              {
                dataField: 'PAY_TERM',
                caption: this.$t('payment_term'),
                allowEditing: false,
                allowMerge: true,
              },
              {
                dataField: 'PAID_DATE',
                caption: this.$t('paid_date'),
                allowEditing: false,
              },
              {
                dataField: 'DESCRIPTION',
                caption: this.$t('remark'),
                allowEditing: false,
              },
              {
                dataField: 'SEQ_NUMBER',
                caption: this.$t('req_prod_no_detail'),
                allowEditing: false,
              },
              {
                dataField: 'ITEM_CODE',
                caption: this.$t('ITEM_CODE'),
                allowEditing: false,
              },
              {
                dataField: 'DELI_METHOD',
                caption: this.$t('transport_by'),
                allowEditing: false,
              },
              {
                dataField: 'AMOUNT_2',
                caption: this.$t('amount'),
                allowEditing: false,
                summaryType: 'sum',
                formatFloat: '2',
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
    showLoading: false
  }),
  async mounted() {
    // this.companyList= await this._getCompanyByUser(this.user.PK);
    // this.selectedCompany = this.companyList[0]["PK"];
    this.getSize();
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
      return Math.floor((this.formContainerHeight*80)/100)
    },
  },
  methods: {
    async OnPrint(type) {
      try {
        this.showLoading = true;
        const params= [
          this.fromDate,
          this.toDate,
          this.selectedCustomerNation,
          this.customerPK,
          this.txtRequestNo,
          this.txtPONo,
          this.selectedPayment,
          this.selectedPlant
        ]
        let report_name_ext = type;
        let report_path = "report/SH/20/rpt_SH20060.xlsx"; 
        let report_name = "rpt_SH20060." + report_name_ext; 
        let excel = [{
          sheet: 1,               
          insertRange: [
            { range: "A2:O3", proc: "SP_RPT_SH20060_1", params: [...params] },
          ],
          insertRows: [
            {                      
              startRow: 6, 
              proc: "SP_RPT_SH20060_2", 
              stringColumns: [ "NATION", "PO_NO" ],
              sumColumns: [ "SUM_AMOUNT" ],
              total: [
                //{ column: "RELEASE_DT", isDisplay: false, type: "SUM", text: "USD", isMerge: true },
                { 
                  column: null, 
                  isDisplay: true, 
                  type: "SUM", 
                  text: "Total", 
                  isMerge: true, 
                  isGrandTotal: true, 
                  font: { size: 13, bold: true }, 
                  merge:{ from: 1, to: 6 }, 
                  fill: { type: 'pattern', pattern:'solid', fgColor:{ argb:'f9ffa8' }, bgColor:{ argb:'f9ffa8' }}
                }
              ],
              params: [...params]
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
