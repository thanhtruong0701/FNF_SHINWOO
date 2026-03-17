<template>
  <v-container fluid class="pa-0">
    <v-row no-gutters>
      <v-col cols="12">
        <!-- Search Panel -->
        <v-row align="center" justify="center">
          <v-col cols="12">
            <v-card tile>
              <v-container fluid class="py-1">
                <v-row dense align="center" justify="space-between">
                  <!-- row 1 -->
                  <!-- Company -->
                  <v-col lg="3" sm="6" cols="12">
                    <v-select clearable dense hide-details item-value="PK" item-text="TEXT" :label="$t('company')"
                      :items="companyList" v-model="lstCompany" @change="OnChangeCompany"></v-select>
                  </v-col>
                  <!-- Biz Place -->
                  <v-col lg="3" cols="12">
                    <v-select dense hide-details item-value="PK" item-text="TEXT" :label="$t('biz_place')"
                      :items="bizPlaceList" v-model="lstBiz_Place"></v-select>
                  </v-col>
                  <v-col lg="3" cols="12">
                    <BaseInput :label="$t('kind_code')" v-model="txtKinCode"></BaseInput>
                  </v-col>
                  <v-col lg="3" cols="12">
                    <div class="d-flex justify-end">
                      <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="false" @onclick="onSearch" />
                    </div>
                  </v-col>
                </v-row>
              </v-container>
            </v-card>
          </v-col>
        </v-row>
        <!-- Grid Master -->
        <v-row align="center" justify="center">
          <v-col cols="12">
            <!-- <DataGridView  -->
            <BaseGridView column-resizing-mode="widget" ref="gridSearch" :auto_load="false" :multiselect="true"
              :selectionmode="'checkbox'" :max_height="limitHeight" :header="deInquiryHeaders"
              sel_procedure="AC_SEL_8015110_1_NOCACHE" :filter_paras="[
                this.lstCompany,
                this.lstBiz_Place,
                this.txtKinCode
              ]" :update_paras="[]" />
          </v-col>
        </v-row>
      </v-col>
    </v-row>
    <account-dialog ref="accountDialog" @returnAccountInfo="handleReturnedAccount"></account-dialog>
  </v-container>
</template>
<script>
import axios from 'axios';
export default {
  layout: 'default',
  middleware: 'user',
  components: {
    DatePicker: () => import("@/components/control/DatePicker"),
    AccountDialog: () => import("@/components/dialog/AccountDialog"),
    partnerDialog: () => import("@/components/dialog/PartnerEiDialog"),
    DynamicDialog: () => import("@/components/dialog/DynamicDialog"),
    CostCenterDialog: () => import("@/components/dialog/CostCenterDialog"),
    GwImportExcelFile: () => import("@/components/control/GwImportExcelFile.vue")
  },
  data: () => ({
    txtItem_NM: '',
    txtItem_PK: '',
    txtItem_CD: '',
    txtCount_Return: '',
    voucherTypeList: [],
    fromNoList: [],
    lstFrom_No: '',
    lstSerial_No: '',
    serialNoList: [],
    txtInvoice_No: '',
    lstReport_Type: '',
    txtPL_CD: '',
    txtPL_PK: '',
    txtPL_NM: '',
    lstCompany: null,
    lstTei_Company_PK: '',
    txtCustomerName: '',
    seq: '',
    languageList: [],
    selectedLang: '',
    status: '2',
    accCodeType: null,
    PK: '',
    inPK: '',
    in: '',
    dialogTitle: '',
    slipStatusList: [],
    btnPrint: true,
    codeType: null,
    moreParas: [],
    dxg_gridMaster: [],
    reportTypeList: [],
    selectedReportType: '',
    tab: null,
    dailyEntryInquiryList: [],
    cashFlowAmtDirectList: [],
    cashFlowAmtIndirectList: [],
    dailyEntryACCDList: [],
    dailyEntryPartnerList: [],
    objInvoice_M: null,
    objInvoice_D: null,
    multiSelectMode: true,
    objcustomer: null,
    txtPartnerPk: '',
    selectedRowKeys_Partner: [],
    txtTei_Customer_pk: '',
    txtReturn_Status: '',
    txtPartner_Pk: '',
    btnSend: true,
    btnUpdate: true,
    returnRows: 0,
    file: null,
    impEndCol: 10,
    imp_template_file: 'report/80/15/rpt_8015100_PARTNER.xlsx',
    imp_store_prod: 'AC_IMP_8015100_UPLOAD_NOCACHE',
    gridSetColText: [],
    gridSetColTextSelected: "",
    companyList: [],
    bizPlaceList: [],
    lstBiz_Place: "",
    txtKinCode: ""

  }),

  created() {
    this.getListCodes();
  },
  computed: {
    user() { return this.$store.getters["auth/user"] },
    limitHeight() {
      if (this.$vuetify.breakpoint.smAndUp) {
                return this.windowHeight - this.windowHeight * 0.22;
            }
    },
    deInquiryHeaders() {
      return [
      {
          dataField: "KIND_CD",width: 100,
          allowEditing: false,
          cssClass: "cell-align-center",
          caption: this.$t('kind_Code')
        },
        {
          dataField: "KIND_NM", allowEditing: false,
          width:300,
          caption: this.$t('kind_nm')
        },
        {
          dataField: "TAX_CODE", allowEditing: "false", width: 200,
          caption: this.$t('tax_code')
        },
        {
          dataField: "PARTNER_NAME", width: 0,
          width:500,
          caption: this.$t('partner_name'), allowEditing: true
        },
        {
          dataField: "REMARK",
          width:500,
          caption: this.$t('remark')
        }
      ]
    }
  },
  methods: {
    async getListCodes() {
      const dso_company_list = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: [this.user.PK],
      };
      this.companyList = await this._dsoCall(dso_company_list, "select", false);
      this.lstCompany = this.companyList[0].PK;

      const dso_bizplace_list = {
        type: "list",
        selpro: "SYS_SEL_BIZ_PLACE",
        para: [this.lstCompany],
      };
      this.bizPlaceList = await this._dsoCall(
        dso_bizplace_list,
        "select",
        false
      );
      this.lstBiz_Place = this.bizPlaceList[0] ? this.bizPlaceList[0].PK : "";


    },
    async OnChangeCompany() {
      const dso_bizplace_list = {
        type: "list",
        selpro: "SYS_SEL_BIZ_PLACE",
        para: [this.lstCompany],
      };
      this.bizPlaceList = await this._dsoCall(
        dso_bizplace_list,
        "select",
        false
      );
      this.lstBiz_Place = this.bizPlaceList[0] ? this.bizPlaceList[0].PK : "";


    },
    async onSearch() {
      this.$refs.gridSearch.loadData();
    },
    save() {

    },

    handleReturnedAccount(data) {

    },
    insertStatus() {
      this.insertStatusPartner();
    },
    async insertStatusPartner() {
      this.onSearch();
    },

  }
}
</script>
