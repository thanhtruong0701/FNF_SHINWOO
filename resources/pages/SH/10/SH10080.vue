<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-card>
      <v-row>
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
            :label="$t('size')"
            :lstData="sizeList"
            item-text="NAME"
            item-value="CODE"
            :text_all="$t('select_all')"
            v-model="selectedSize"
          />
        </v-col>
        <v-col md="3">
          <BaseSelect
            :label="$t('print_type')"
            :lstData="printTypeList"
            item-text="NAME"
            item-value="CODE"
            :text_all="$t('select_all')"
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
        <v-col md="3">
          <BaseInput
            :label="$t('po_no')"
            v-model="txtPONo"
            @keyPressEnter="OnSearch"
          />
        </v-col>
        <v-col md="3">
          <BaseInput
            :label="$t('item_code')"
            v-model="txtItemCode"
            @keyPressEnter="OnSearch"
          />
        </v-col>
        <v-col md="3">
          <BaseInput
            :label="$t('c_color')"
            v-model="txtCColor"
            @keyPressEnter="OnSearch"
          />
        </v-col>
        <v-col md="3">
          <BaseInput
            :label="$t('b_color')"
            v-model="txtBColor"
            @keyPressEnter="OnSearch"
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
          <BaseSelect
            :label="$t('galetin_type')"
            :lstData="galetinTypeList"
            item-text="NAME"
            item-value="CODE"
            :text_all="$t('select_all')"
            v-model="selectedGaletinType"
          />
        </v-col>
      </v-row>
      <v-row no-gutters>
        <v-col md="12">
          <DataGridView
            column-resizing-mode="widget"
            ref="grdData"
            sel_procedure="lg_sel_sh10080"
            select_mode="MultipleHideBox"
            :auto_load="false"
            :max_height="limitHeight"
            :filter_paras="[
              this.fromDate,
              this.toDate,
              this.selectedPlant,
              this.customerPK,
              this.selectedSize,
              this.selectedPrintType,
              this.txtPONo,
              this.txtItemCode,
              this.txtCColor,
              this.txtBColor,
              this.selectedGaletinType,
            ]"
            :header="[
              {
                dataField: 'BILL_TO_NAME',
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
                dataField: 'DELI_DATE',
                caption: this.$t('release_date'),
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
                caption: this.$t('cap_color_code'),
                allowEditing: false,
              },
              {
                dataField: 'BODY_COLOR_CODE',
                caption: this.$t('body_color_code'),
                allowEditing: false,
              },
              {
                dataField: 'CAP_COLOR_NM',
                caption: this.$t('cap_color_name'),
                allowEditing: false,
              },
              {
                dataField: 'BODY_COLOR_NM',
                caption: this.$t('body_color_name'),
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
                caption: this.$t('unit_price'),
                allowEditing: false,
                formatFloat: '2',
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
                dataField: 'TOTAL_AMT',
                caption: this.$t('total_amt'),
                allowEditing: false,
                summaryType: 'sum',
                formatFloat: '2',
              },
              {
                dataField: 'PAY_TERM',
                caption: this.$t('payment_term'),
                allowEditing: false,
              },
              {
                dataField: 'PLANT',
                caption: this.$t('plant'),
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
    companyList: [],
    sizeList: [],
    selectedSize: null,
    fromDate: null,
    toDate: null,
    printTypeList: [],
    selectedPrintType: "",
    plantList: [],
    selectedPlant: "",
    galetinTypeList: [],
    selectedGaletinType: null,
    txtCustomerName: "",
    customerPK: "",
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
    this.getGaletinType();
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
        const params = [
          this.fromDate,
          this.toDate,
          this.selectedPlant,
          this.customerPK,
          this.selectedSize,
          this.selectedPrintType,
          this.txtPONo,
          this.txtItemCode,
          this.txtCColor,
          this.txtBColor,
          this.selectedGaletinType
        ];
        let report_name_ext = "xlsx";
        let report_path = "report/SH/10/rpt_SH10080.xlsx"; 
        let report_name = "rpt_SH10080." + report_name_ext; 
        let excel = [{
          sheet: 1,               
          insertRange: [
            { range: "A1:U4", proc: "SP_RPT_SH10080_0_NOCACHE", params: [...params] },
          ],
          insertRows: [
            {                      
              startRow: 8, 
              proc: "SP_RPT_SH10080_1_NOCACHE", 
              params: [...params], 
              stringColumns: [ "BILL_TO_NAME", "PO_NO" ],
              sumColumns: [ "QTY", "AMOUNT", "TOTAL_AMT" ],
              total: [
                { 
                  column: null, 
                  isDisplay: true, 
                  type: "SUM", 
                  text: "Total:", 
                  isMerge: true, 
                  isGrandTotal: true, 
                  font: { size: 13, bold: true }, 
                  merge:{ from: 1, to: 14 }, 
                  fill: { type: 'pattern', pattern:'solid', fgColor:{ argb:'f9ffa8' }, bgColor:{ argb:'f9ffa8' }}
                }
              ],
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
      this.txtCustomerName = item.PARTNER_ID + " - " + item.PARTNER_NAME;
      this.customerPK = item.PK;
    },
    onGetCustomer() {
      this.$refs.refPartnerDialog.dialogIsShow = true;
    },
    async getSize() {
      const dso = {
        type: "list",
        selpro: "sys_sel_common_code_lg",
        para: ["", "LGMF0020"], //type array[]
      };
      const result = await this._dsoCall(dso, "select");
      //this.sizeList.push({ CODE: "", NAME: this.$t("select_all") });
      this.sizeList = [...result]; //this.sizeList.concat(result);
    },
    async getPrintType() {
      const dso = {
        type: "list",
        selpro: "sys_sel_common_code_lg",
        para: ["", "LGMF0070"], //type array[]
      };
      const result = await this._dsoCall(dso, "select");
      //this.printTypeList.push({ CODE: "", NAME: this.$t("select_all") });
      this.printTypeList = [...result]; //this.sizeList.concat(result);
    },
    async getGaletinType() {
      const dso = {
        type: "list",
        selpro: "sys_sel_common_code_lg",
        para: ["", "LGMF0030"], //type array[]
      };
      const result = await this._dsoCall(dso, "select");
      // this.galetinTypeList.push({ CODE: "", NAME: this.$t("select_all") });
      this.galetinTypeList = [...result]; //this.galetinTypeList.concat(result);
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
    async printBill() {},
  },
};
</script>
