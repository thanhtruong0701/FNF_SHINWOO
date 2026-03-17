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
                    <v-select clearable dense hide-details outlined item-value="PK" item-text="TEXT" :label="$t('company')" 
                      :items="companyList" v-model="lstCompany" @change="onBizPlace"></v-select>
                  </v-col>
                   <!-- Biz Place -->
                   <v-col lg="3" cols="12">
                    <v-select dense hide-details outlined item-value="PK" item-text="TEXT" :label="$t('biz_place')"
                      :items="bizPlaceList" v-model="lstBiz_Place" ></v-select>
                  </v-col>
                  <v-col lg="2" cols="12">
                      <GwImportExcelFile  :label="$t('import_file')" 
                                          :impTempFile="imp_template_file" 
                                          :impProc="imp_store_prod" 
                                          :impStartRow="2" 
                                          :impEndCol="impEndCol" 
                                          :impAddParam="[ 
                                                          this.lstCompany, 
                                                          this.lstBiz_Place
                                                        ]" 
                                          @onAfterImport="onAfterImport" ></GwImportExcelFile>
                  </v-col>
                  <!-- Customer  -->
                  <v-col lg="2" sm="6" cols="12" class="d-flex align-center justify-space-between">
                    <v-text-field clearable dense outlined hide-details :label="$t('customer_nm')"
                      v-model="txtCustomerName"></v-text-field>
                  </v-col>
                  <v-col lg="1" cols="12">
                    <!-- Search -->
                    <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onSearch">
                      <v-icon>mdi-magnify</v-icon>
                    </v-btn>
                  </v-col>
                  <v-col lg="1" cols="12">
                    <i style="color:red; ">{{ $t('rows') }} : {{ this.returnRows }} </i>
                   
                    <v-text-field clearable dense hide-details v-model="txtPartner_Pk" v-show="false"></v-text-field>
                    <v-text-field clearable dense hide-details v-model="txtTei_Customer_pk"
                      v-show="false"></v-text-field>
                    <v-text-field clearable dense hide-details v-model="txtReturn_Status" v-show="false"></v-text-field>
                    <v-text-field clearable dense hide-details v-model="txtCount_Return" v-show="false"></v-text-field>
                  </v-col>
                </v-row>
              </v-container>
            </v-card>
          </v-col>
        </v-row>
        <!-- Grid Master -->
        <v-row no-gutters align="center" justify="start" class="mb-2">
          <v-col cols="12">
            <DxDataGrid column-resizing-mode="widget" ref="gridMaster" :data-source="dxg_gridMaster"
              :allow-column-resizing="true" :cache-enabled="false" :column-auto-width="true" :columns="deInquiryHeaders"
              :height="limitHeight" :loadPanel="{ enabled: isProcessing, text: $t('is_loading', 'common') }"
              :no-data-text="$t('no_data', 'common')" :paging="{ pageSize: dxg_gridMaster.length }"
              :selection="{ mode: 'single', showCheckBoxesMode: 'none' }" :show-borders="true" :show-column-lines="true"
              :onCellPrepared="onCellPrepared" :hoverStateEnabled="true" :show-row-lines="true"
              :onSelectionChanged="onSelectionChanged">
              <DxEditing mode="cell" start-edit-action="dblClick" :allow-updating="true" />
              <DxSelection mode="multiple" v-if="multiSelectMode" />
              <DxSelection mode="single" v-if="!multiSelectMode" />
            </DxDataGrid>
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
    bizPlaceList: [],
    lstBiz_Place: '',
    companyList: [],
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
  }),

  created() {
    this.getListCodes();
  },
  computed: {
    user() { return this.$store.getters["auth/user"] },
    limitHeight() {
      if (this.$vuetify.breakpoint.smAndUp) {
        return 500;
      }
    },
    deInquiryHeaders() {
      return [
        {
          dataField: "PK", width: 0,
          allowEditing: false,
          caption: this.$t('pk')
        },
        {
          dataField: "TCO_BUSPARTNER_ITF_YN",
          allowEditing: true, width: 0,
          cssClass: "cell-align-center",
          caption: this.$t('tco_buspartner_itf_yn')
        },
        {
          dataField: "PARTNER_ID",
          allowEditing: false,
          caption: this.$t('partner_id')
        },
        {
          dataField: "PARTNER_NAME", allowEditing: false,
          caption: this.$t('partner_name')
        },
        {
          dataField: "PARTNER_LNAME", allowEditing: "false", width: 0,
          caption: this.$t('partner_lname')
        },
        {
          dataField: "PARTNER_FNAME", width: 0,
          caption: this.$t('partner_fname'), allowEditing: true
        },
        {
          dataField: "PARTNER_TYPE",
          caption: this.$t('partner_type')
        },
        {
          dataField: "TAX_CODE", allowEditing: true,
          caption: this.$t('tax_code')
        },
        {
          dataField: "ADDR1", allowEditing: true,
          width: 120,
          caption: this.$t('addr1')
        },
        {
          dataField: "ADDR2", width: 0,
          caption: this.$t('addr2')
        },
        {
          dataField: "ADDR3", allowEditing: true,
          width: 0,
          caption: this.$t('addr3')
        },
        {
          dataField: "PHONE_NO", allowEditing: true,
          caption: this.$t('phone_no')

        },
        {
          dataField: "EMAIL_ADDRESS", allowEditing: true,
          caption: this.$t('email_address')

        },
        {
          dataField: "FAX_NO", allowEditing: true,
          caption: this.$t('fax_no')
        },
        {
          dataField: "TEI_CUSTOMER_PK",
          allowEditing: true,  
          caption: this.$t('tei_customer_pk')
        },
        {
          dataField: "DESCRIPTION",
          caption: this.$t('description')
        },
        {
          dataField: "WEB_SITE",
          caption: this.$t('web_site'), allowEditing: true
        },
        {
          dataField: "TEI_COMPANY_PK",
          caption: this.$t('tei_company_pk'), allowEditing: true
        },
        {
          dataField: "TAX_CODE_TO_USERID",
          caption: this.$t('tax_code_to_userid')

        },
        {
          dataField: "TAX_CODE_COMPANY", allowEditing: true,
          width: 120
        },
        {
          dataField: "PASSWORD",
          caption: this.$t('password')
        },
        {
          dataField: "PASSWORDSEND",
          caption: this.$t('passwordsend')
        }
      ]
    }
  },
  methods: {
    async getListCodes() {
      const dso_company_list = { type: 'list', selpro: 'SYS_SEL_LIST_COMPANY', para: [this.user.PK] }
      this.companyList = await this._dsoCall(dso_company_list, 'select', false)
      this.lstCompany = this.companyList[0].PK
      this.languageList = await this._getCommonCode('COAB0070')

      const dso_bizplace_list = { type: 'list', selpro: 'SYS_SEL_BIZ_PLACE_V2', para: [this.lstCompany, this.user.PK] }
      this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
      if (this.bizPlaceList.length > 0) {
        this.lstBiz_Place = this.bizPlaceList[0].PK
      }


    },
    onSearch() {
      this.search();
    },
 
    async search() {
      let pa = [
        this.lstCompany,
        this.lstBiz_Place,
        this.txtCustomerName
      ];
      const dso = {
        type: "grid",
        selpro: "SP_SEL_8015100_1_NOCACHE",  
        para: pa
      };
      this.dxg_gridMaster = await this._dsoCall(dso, "select", false);
      this.returnRows = this.dxg_gridMaster.length;
    },

    onAfterImport(obj) {
        this.search()
    },
    onBizPlace() {
      this.getBizPlace();
    },
    async getBizPlace() {
      const dso_bizplace_list = { type: 'list', selpro: 'SYS_SEL_BIZ_PLACE_V2', para: [this.lstCompany, this.user.PK] }
      this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
      this.lstBiz_Place = this.bizPlaceList.length > 0 ? this.bizPlaceList[0].PK : '';
    },
    save() {

    },

    handleReturnedAccount(data) {

    },

    openPartnerDialog() {
      this.$refs.partnerDialog.dialogIsShow = true;
    },
    openPLUnitDialog() {
      this.$refs.refPLCenter.dialogIsShow = true;
    },
    openCodeDialog(type) {
      this.$refs.directInDialog.dialogIsShow = true
      this.codeType = type
      if (type === 'direct') {
        this.dialogTitle = this.$t('direct_code', 'common')
        this.moreParas = ['EACAB022']
      } else {
        this.dialogTitle = this.$t('indirect_code', 'common')
        this.moreParas = ['EACAB026']
      }
    },
    onCellPrepared({ column, cellElement, rowType }) {

      if (rowType === "data" && column.dataField === "VAT_RATE" || column.dataField === "SERIAL_NO" || column.dataField === "ACCD_DR" || column.dataField === "ACCD_CR1" || column.dataField === "ACCD_CR2" || column.dataField === "ITEM_UOM") {
        cellElement.style.textAlign = 'center';
      }
    },
    async changeFile(file) {
      // console.log("file",file)
      if (file == "" || file == "undefined" || file == null) {
        return;
      }
      this.file = file;
      if (!this.lstCompany) {
        return this.showNotification(
          "warning",
          ("please_select_your_company_firstly"),
          "",
          5000
        );
      }
      if (this.file.type == "application/pdf") {
        if (!this.tei_einvoice_cloud_pk) {
          return this.showNotification(
            "warning",
            ("please_upload_file_xml_firstly"),
            "",
            5000
          );
        }
      }
      const formData = new FormData();
      formData.append("file", file);
      formData.append("tei_company_pk", this.lstCompany);
      formData.append("tei_einvoice_cloud_pk", this.tei_einvoice_cloud_pk);
      const res = await this.$axios({
        method: "post",
        url: "/dso/importexcelpartner",
        data: formData,
      });
      // console.log(res.data)
      if (res.data.success) {
        if (res.data.data && res.data.data.tei_einvoice_cloud_pk > 0) {
          this.tei_einvoice_cloud_pk = res.data.data.tei_einvoice_cloud_pk;
        }
        if (this.file.type == "application/pdf") {
          this.tei_einvoice_cloud_pk = null;
        }
        this.onSearch();
        //console.log(this.tei_einvoice_cloud_pk)
        return this.showNotification(
          "success",
          ("upload_file_successfull"),
          "",
          5000
        );
      }

      return this.showNotification("error", res.message, "", 5000);
    },
    onSelectionChanged({ selectedRowKeys }) {
      this.selectedRowKeys_Partner = selectedRowKeys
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
