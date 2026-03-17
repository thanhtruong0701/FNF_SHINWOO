<template>
  <v-container fluid class="px-0 pt-1">
        <v-row dense>
          <v-col md="1" sm="6">
            <DatePicker
              dense
              hide-details
              :label="$t('from')"
              :defaultType="'startOfMonth'"
              @returnValue="modelVal.dtFrom = $event"
              :inputValue="modelVal.dtFrom"
              :disabled="isProcessing"
              :loading="isProcessing"
            >
            </DatePicker>
          </v-col>
          <v-col md="1" sm="6">
            <DatePicker
              dense
              hide-details
              :label="$t('to')"
              :defaultType="'today'"
              @returnValue="modelVal.dtTo = $event"
              :inputValue="modelVal.dtTo"
              :disabled="isProcessing"
              :loading="isProcessing"
            >
            </DatePicker>
          </v-col>
          <v-col md="2" sm="12">
            <v-select
              dense
              hide-details
              :label="$t('company')"
              item-value="PK"
              item-text="NM"
              :items="dataList.companyList"
              v-model="modelVal.lstCompany"
              :disabled="isProcessing"
              :loading="isProcessing"
            ></v-select>
          </v-col>
          <v-col md="2" sm="12">
            <v-text-field
              dense
              hide-details
              clearable
              :disabled="isProcessing"
              :loading="isProcessing"
              :label="$t('customer')"
              v-model="modelVal.txtCustomer"
            >
            </v-text-field>
          </v-col>
          <v-col md="1" sm="12">
            <v-text-field
              dense
              hide-details
              clearable
              :disabled="isProcessing"
              :loading="isProcessing"
              :label="$t('item')"
              v-model="modelVal.txtItem"
            >
            </v-text-field>
          </v-col>
          <v-col md="1" sm="12">
            <v-text-field
              dense
              hide-details
              clearable
              :disabled="isProcessing"
              :loading="isProcessing"
              :label="$t('ci_no')"
              v-model="modelVal.txtCINo"
            >
            </v-text-field>
          </v-col>
          <v-col md="1" sm="12">
            <v-text-field
              dense
              hide-details
              clearable
              :disabled="isProcessing"
              :loading="isProcessing"
              :label="$t('po_no')"
              v-model="modelVal.txtPONo"
            >
            </v-text-field>
          </v-col>
          <v-col md="1" sm="12">
            <v-text-field
              dense
              hide-details
              clearable
              :disabled="isProcessing"
              :loading="isProcessing"
              :label="$t('invoice_no')"
              v-model="modelVal.txtInvoiceNo"
            >
            </v-text-field>
          </v-col>
          <v-col md="1" sm="12">
            <!-- <v-checkbox dense hide-details class="my-0" true-value="Y" false-value="N" :label="$t('outstanding')" v-model="modelVal.CBOutstanding"></v-checkbox> -->
            <v-select
              dense
              hide-details
              :label="$t('outstanding')"
              item-value="CODE"
              item-text="NM"
              :items="dataList.outstandingList"
              v-model="modelVal.lstOutstanding"
              :disabled="isProcessing"
              :loading="isProcessing"
            ></v-select>
          </v-col>
          <v-col md="1" sm="12" class="text-center">
            <v-tooltip bottom>
              <template v-slot:activator="{ on }">
                <v-btn
                  dense
                  icon
                  tile
                  :color="currentTheme"
                  :loading="isProcessing"
                  @click="onClick('search')"
                  v-on="on"
                >
                  <v-icon>mdi-magnify</v-icon>
                </v-btn>
              </template>
              <span>{{ $t("search") }}</span>
            </v-tooltip>
            <v-tooltip bottom>
              <template v-slot:activator="{ on }">
                <v-btn
                  dense
                  icon
                  tile
                  :color="currentTheme"
                  :loading="isProcessing"
                  @click="onClick('Print')"
                  v-on="on"
                >
                  <v-icon>mdi-printer</v-icon>
                </v-btn>
              </template>
              <span>{{ $t("print") }}</span>
            </v-tooltip>
          </v-col>
          <v-col md="12" sm="12">
            <DataGridView
              ref="dataGrid"
              :auto_load="false"
              @is_process="isProcessing = $event"
              select_mode="Single"
              :max_height="this.windowHeight + 785"
              :header="this.dataList.headerGrid"
              @cellDblClick="onCellDbClick"
              sel_procedure="LG_SEL_9560010"
              upd_procedure="LG_UPD_9560010"
              :filter_paras="[
                this.modelVal.lstCompany,
                this.modelVal.dtFrom,
                this.modelVal.dtTo,
                this.modelVal.txtCustomer,
                this.modelVal.txtItem,
                this.modelVal.txtCINo,
                this.modelVal.txtPONo,
                this.modelVal.txtInvoiceNo,
                this.modelVal.lstOutstanding
              ]"
              :update_paras="[
                  'PK',
                  'TOOLING_ITEM_PK',
                ]"
            />
          </v-col>
        </v-row>
    <GetBusinessPartnerItem ref="getBusinessPartnerItem" @callBackData="mappingGetBusinessPartnerItem"/>
    <Detail ref="detail" @callBackData="mappingDetail"/>
  </v-container>
</template>
<script>
export default {
  layout: "default",
  middleware: "user",
  components: {
    DataGridView: () => import("@/components/control/DataGridView"),
    DatePicker: () => import("@/components/control/DatePicker"),
    GetBusinessPartnerItem: () => import("@/components/dialog/GetBusinessPartnerItem"),
    Detail: () => import("@/components/part/95/60/9560010_detail"),
  },

  data: () => ({
    dataList: {
      outstandingList: [
        {
          CODE: null,
          NM: "All",
        },
        {
          CODE: "Y",
          NM: "Yes",
        },
        {
          CODE: "N",
          NM: "No",
        },
      ],
      companyList: [],
      headerGrid: [],
    },
    modelVal: {
      dtFrom: null,
      dtTo: null,
      lstCompany: null,
      lstOutstanding: null,
      txtCustomer: null,
      txtItem: null,
      txtCINo: null,
      txtPONo: null,
      txtInvoiceNo: null,
    },
  }),

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
  },

  async created() {
    this.onSetHeader();
    this.dataList.companyList = await this._getCompanyByUser(this.user.PK);
    this.modelVal.lstCompany =
      this.user.TCO_COMPANY_PK > 0
        ? this.user.TCO_COMPANY_PK
        : this.dataList.companyList[0].PK;
  },

  methods: {
    async onClick(obj) {
      switch (obj) {
        case "search":
          this.$refs.dataGrid.loadData();
          break;
        case "Print":
          this.onReport();
          break;  
      }
    },

    onCellDbClick(row) {
      if(row.column.dataField == "ITEM_CODE" || row.column.dataField == "PARTNER_ITEM_CODE" || row.column.dataField == "PARTNER_ITEM_NAME"){
          this.$refs.getBusinessPartnerItem.modelVal.lstItemGroup = 108;
          this.$refs.getBusinessPartnerItem.dialogIsShow = true;
      }else{
          this.$refs.detail.modelVal.TLG_OTM_TOOLING_M_PK = row.data.PK;
          this.$refs.detail.modelVal.TLG_CO_SALEORDER_D_PK = row.data.TLG_CO_SALEORDER_D_PK;
          this.$refs.detail.dialogIsShow = true;
      }
    },

    mappingGetBusinessPartnerItem(data){
      this.$refs.dataGrid.selectedDatas[0]["_rowstatus"] = "u";
      this.$refs.dataGrid.selectedDatas[0]["TOOLING_ITEM_PK"] = data.PK;
      this.$refs.dataGrid.selectedDatas[0]["ITEM_CODE"] = data.ITEM_CODE;
      this.$refs.dataGrid.selectedDatas[0]["PARTNER_ITEM_CODE"] = data.PARTNER_ITEM_CODE;
      this.$refs.dataGrid.selectedDatas[0]["PARTNER_ITEM_NAME"] = data.PARTNER_ITEM_NAME;
      this.$refs.dataGrid.saveData();
    },

    mappingDetail(data){
    },

     async onReport() {
        let p_param = [ 
                this.modelVal.lstCompany,
                this.modelVal.dtFrom,
                this.modelVal.dtTo,
                this.modelVal.txtCustomer,
                this.modelVal.txtItem,
                this.modelVal.txtCINo,
                this.modelVal.txtPONo,
                this.modelVal.txtInvoiceNo,
                this.modelVal.lstOutstanding     
                ];
        let report_no = "01";
        let report_path = "";
        let report_name = "";      
        let excel = [];


        switch(report_no) { 
          case "01": {
            report_path = "report/95/60/rpt_9560010_01.xlsx"; 
            report_name = "rpt_9560010_01.xlsx"; 

   
            excel = [
              //sheet1
              {
                sheet: 1,
                insertRange: [
                 { range: "A1:W3", proc: "LG_RPT_9560010_01_0", params: [this.modelVal.lstCompany]  }//header
                ],
                insertRows: [
                  {                      
                    startRow: 8, proc: "LG_RPT_9560010_01", params: [...p_param], stringColumns: [ "ITEM_CODE"],  subStyle: { font : {   bold: true, size: 14  } }       ,        
                  }
                ],
              },
            ];

            break;
          }

          default: report_path=""; break;
        }

        if(!report_path) {
          this.showNotification(
              "danger",
              this.$t("please_select_report"),
              "",
              4000
            );
          return;
        }

        const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel)  } }  );
        if(res){
          this._ExcelSaveAs(res, report_name);         
        } else {
          
          this.showNotification(
            "danger",
            this.$t("fail_to_export_report"),
            "",
            4000
          );
        }
      },
    onSetHeader() {
      this.dataList.headerGrid = [
        {
          dataField: "CI_NO",
          caption: this.$t("ci_no"),
          allowEditing: false,
        },
        {
          dataField: "REGISTERATION_DT",
          caption: this.$t("registeration_date"),
          allowEditing: false,
          dataType: "date",
        },
        {
          dataField: "CUSTOMER",
          caption: this.$t("customer"),
          allowEditing: false,
        },
        {
          dataField: "ITEM_CODE",
          caption: this.$t("item_code"),
          allowEditing: false,
        },
        {
          dataField: "PARTNER_ITEM_CODE",
          caption: this.$t("partner_item_code"),
          allowEditing: false,
        },
        {
          dataField: "PARTNER_ITEM_NAME",
          caption: this.$t("partner_item_name"),
          allowEditing: false,
        },
        {
          dataField: "MOLD_SEQ",
          caption: this.$t("mold_seq"),
          allowEditing: false,
        },
        {
          dataField: "CAVITY_CODE",
          caption: this.$t("cavity_code"),
          allowEditing: false,
        },
        {
          dataField: "PO_NO",
          caption: this.$t("po_no"),
          allowEditing: false,
        },
        {
          dataField: "PO_DATE",
          caption: this.$t("po_date"),
          allowEditing: false,
          dataType: "date",
          fixed: true
        },
        {
          dataField: "DESCRIPTION",
          caption: this.$t("description"),
          allowEditing: false,
        },
        {
          dataField: "AMT_DETAIL",
          caption: this.$t("amount_detail"),
          allowEditing: false,
          dataType: "number",
          formatFloat: 2,
        },
        {
          dataField: "AMT_VND",
          caption: this.$t("amount_vnd"),
          allowEditing: false,
          dataType: "number",
          formatFloat: 2,
        },
        {
          dataField: "OUTSTANDING_PAYMENT",
          caption: this.$t("outstanding_payment"),
          allowEditing: false,
          dataType: "number",
          formatFloat: 2,
        },
        {
          dataField: "PAYMENT_TERMS",
          caption: this.$t("payment_terms"),
          allowEditing: true,
          dataType: "number",
          formatFloat: 2,
        },
        {
          caption: this.$t("invoice_issue_plan_and_status"),
          columns: [
            {
              dataField: "SEQ",
              caption: this.$t("no"),
              allowEditing: false,
            },
            {
              dataField: "INVOICE_NO",
              caption: this.$t("invoice_no"),
              allowEditing: false,
            },
            {
              dataField: "INVOICE_DATE",
              caption: this.$t("invoice_date"),
              allowEditing: false,
              dataType: "date",
            },
            {
              dataField: "AMOUNT",
              caption: this.$t("amount"),
              allowEditing: false,
              dataType: "number",
              formatFloat: 2,
            },
            {
              dataField: "ACCUMULATE",
              caption: this.$t("accumulate"),
              allowEditing: false,
              dataType: "number",
              formatFloat: 2,
            },
          ],
        },
        {
          caption: this.$t("payment"),
          columns: [
            {
              dataField: "PAID_DATE",
              caption: this.$t("paid_date"),
              allowEditing: true,
              dataType: "date",
            },
            {
              dataField: "PAID_AMOUNT",
              caption: this.$t("paid_amount"),
              allowEditing: true,
              dataType: "number",
              formatFloat: 2,
            },
          ],
        },
      ];
    },
  },
};
</script>
