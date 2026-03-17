<template>
  <v-container fluid class="px-0 pt-0 font-weight-bold" v-resize="onResize">
    <v-row no-gutters class="py-2">
      <v-col cols="12" lg="5" class="px-1" v-show="search_yn">
        <v-row no-gutters class="py-1 px-1">
          <v-col cols="12" lg="4" class="px-1 py-1">
            <BaseSelect outlined item-value="PK" item-text="TEXT" :label="$t('company')" :lstData="companyList"
              v-model="selectedCompany"></BaseSelect>
          </v-col>

          <v-col cols="12" lg="3" class="px-1 py-1">
            <BaseSelect outlined item-value="CODE" item-text="NAME" :label="$t('document_type')"
              :lstData="documentTypeList" v-model="selectedDocumentType"></BaseSelect>
          </v-col>

          <v-col cols="12" lg="3" class="px-1 py-1">
            <BaseSelect outlined item-value="CODE" item-text="NAME" :label="$t('invoice_kind')" :lstData="invoiceKindList"
              v-model="selectedInvoiceKind"></BaseSelect>
          </v-col>

          <v-col cols="12" lg="2" class="px-1 py-1">
            <BaseInput :outlined="true" :label="$t('serial_no')" v-model="selectSerialNo"></BaseInput>
          </v-col>
        </v-row>

        <v-row no-gutters class="py-1 px-1">
          <v-col cols="12" lg="4" class="px-1 py-1">
            <BaseInput :outlined="true" :label="$t('form_no')" v-model="selectFormNo"></BaseInput>
          </v-col>

          <v-col cols="12" lg="2" class="px-1 py-1">
            <BaseSelect outlined item-value="CODE" item-text="NAME" :label="$t('status')" :lstData="invoiceStatusList"
              v-model="selectedInvoiceStatus"></BaseSelect>
          </v-col>

          <v-col cols="12" lg="6" class="px-1 py-1">
            <v-row no-gutters>
              <v-col cols="12" lg="6" class="px-1">
                <BaseDatePicker v-model="selectedPeriodTo" outlined :label="$t('period_to')">
                </BaseDatePicker>
              </v-col>

              <v-col cols="12" lg="6" class="px-1">
                <BaseDatePicker v-model="selectedPeriodFrom" outlined :label="$t('period_from')">
                </BaseDatePicker>
              </v-col>
            </v-row>
          </v-col>
        </v-row>

        <v-row no-gutters class="py-1 px-1">
          <v-spacer></v-spacer>

          <v-col cols="12" lg="12" class="py-1 px-1">
            <v-row no-gutters>
              <v-spacer></v-spacer>
              <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" @onclick="onSearch" v-bind:disabled.sync="isProcessing" />
              <BaseButton btn_type="icon" icon_type="add" :btn_text="$t('add_new')" @onclick="onAdd" v-bind:disabled.sync="isProcessing" />
              <BaseButton btn_type="icon" icon_type="save" :btn_text="$t('save')" @onclick="onSave" v-bind:disabled.sync="isProcessing" />
              <BaseButton btn_type="icon" icon_type="delete" :btn_text="$t('delete')" @onclick="onDelete" v-bind:disabled.sync="isProcessing" />
            </v-row>
          </v-col>
        </v-row>

        <v-row no-gutters>
          <BaseGridView ref="idGrid" :editable="true" :headertype="1" :height="limitHeight" :header="header"
            @cellClick="onClickDetail"></BaseGridView>
        </v-row>
      </v-col>

      <v-col cols="12" :lg="search_yn ? 7 : 12" class="px-2">
        <v-row no-gutters class="px-2 py-3">
          <BaseButton btn_type="default" icon_type="hide_search_panel" :btn_text="$t('hide_search_panel')"
            v-if="search_yn" mdi-icon="mdi-backburger" @onclick="search_yn = !search_yn" />

          <BaseButton btn_type="default" icon_type="show_search_panel" :btn_text="$t('show_search_panel')" v-else
            mdi-icon="mdi-forwardburger" @onclick="search_yn = !search_yn" />
        </v-row>

        <v-row no-gutters class="py-4 px-1">
          <v-spacer></v-spacer>

          <v-col cols="12" lg="12" class="py-3 px-1">
            <v-row no-gutters>
              <v-spacer></v-spacer>

              <BaseButton btn_type="icon" icon_type="add" :btn_text="$t('add_new')" @onclick="onAdd_Detail" v-bind:disabled.sync="isProcessing" />
              <BaseButton btn_type="icon" icon_type="save" :btn_text="$t('save')" @onclick="onSave_Detail" v-bind:disabled.sync="isProcessing" />
              <BaseButton btn_type="icon" icon_type="delete" :btn_text="$t('delete')" @onclick="onDelete_Detail" v-bind:disabled.sync="isProcessing" />

              <!-- <BaseButton btn_type="default"  :btn_text="$t('choose_files')"          @onclick="onChoose_Files" v-bind:disabled.sync="isProcessing"/> -->

              <!-- <BaseButton btn_type="default"  :btn_text="$t('upload')"              @onclick="onUpload" v-bind:disabled.sync="isProcessing"/> -->
              <BaseButton btn_type="default" icon_type="attachment"  :btn_text="$t('upload')" @onclick="onUpload" v-bind:disabled.sync="isDisableUpload"/>
              <BaseButton btn_type="default" icon_type="preview" :btn_text="$t('preview')" @onclick="onPreview_Detail" v-bind:disabled.sync="isDisablePreview" />
              
            </v-row>
          </v-col>
        </v-row>

        <v-row no-gutters class="py-5 px-1">
          <BaseGridView ref="idGridDetail" :editable="true" :headertype="1" 
            :height="limitHeight" @cellClick="onCellClickTemplate"
            :header="headerDetail">
          </BaseGridView>
        </v-row>
      </v-col>
    </v-row>

    <input type="file" accept="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" v-show="false" ref="file" @change="selectedFile" /> 
    <ViewPDFDialog :urlPDF="pdfUrl" ref="viewPdf" sFile :sFileNm="sFileNm"></ViewPDFDialog>
  </v-container>
</template>

<script>
import ViewPDFDialog from "@/components/dialog/ViewPDFDialog.vue";

export default {
  layout: "default",
  middleware: "user",

  components: {
    ViewPDFDialog,
  },

  data: () => ({
    selectedCompany: null,
    search_yn: true,
    selectedDocumentType: null,
    selectedInvoiceKind: null,

    selectSerialNo: null,
    selectFormNo: null,
    selectedInvoiceStatus: null,
    selectedPeriodTo: null,
    selectedPeriodFrom: null,

    sFileNm:'template.pdf',

    companyList: [],
    documentTypeList: [],
    invoiceKindList: [],
    invoiceStatusList: [],
    header: [],
    headerDetail: [],
    masterPK: null,

    file: null,
    fileSave: null,
    fileName:"",
    pk: 0,
    selectedVersion: null,

    pdfUrl: "",

    dsoMaster: {
      type: "grid",
      selpro: "HR_SEL_1031400_TEMPLATE_MASTER",
      updpro: "HR_UPD_1031400_TEMPLATE_MASTER",
      elname: [
        "_rowstatus",
        "PK",
        "DOCUMENT_TYPE",
        "INVOICE_KIND",
        "FORM_NO",
        "SERIAL_NO",
        "INVOICE_QTY",
        "FROM_NO",
        "TO_NO",
        "ISSUED",
        "REMAIN_QTY",
        "FROM_DATE",
        "TO_DATE",
        "STATUS",
        "REMARK",
        "TCO_COMPANY_PK",
      ],
      requirecol: ["DOCUMENT_TYPE", "INVOICE_KIND", "FORM_NO", "SERIAL_NO"],
    },

    dsoDetail: {
      type: "grid",
      selpro: "HR_SEL_1031400_DETAIL",
      updpro: "HR_UPD_1031400_DETAIL",
      elname: [
        "_rowstatus",
        "MASTER_PK",
        "PK",
        "CODE",
        "NAME",
        "LNAME",
        "FNAME",
        "FORM_NO",
        "REMARK",
        "INVOICE_CONTENT",
        "USE_YN",
        "TEI_COMPANY_PK",
        "VALID_FROM",
        "VALID_TO",
        "TEMP_NAME",
        "TEMP",
        "COMPANY_TEL",
        "COMPANY_FAX",
        "BANK_ACCOUNT",
        "CCY",
        "HOLDER",
        "BANK_NM",
        "CONTACT_PERSON",
        "REP_PERSON",
        "TAX_NAME",
        "REMARKS",
        "ERP_COMPANY_PK",
        "COMPANY_NAME",
        "COMPANY_USE_YN",
        "WEBSITE",
        "TAX_CODE",
        "COMPANY_PHONE",
        "BRIEF_COMPANY",
        "COMPANY_ADDR",
        "COMPANY_EMAIL",
        "CONTACT_MOBILE",
        "WEBSITE_EI",
        "TEI_EINVOICE_ISSUED_PK", "REPORT_TYPE", "TEMPLATE_RANGE", "TEMPLATE_SIGN_POS", "TEMPLATE_CANCEL_POS"
      ],
    },
  }),

  watch: {
    selectedCompany(value) {
      if (value) {
        this.createHeader();
      }
    },
  },

  created() {
    this.selectedCompany = this.user.TCO_COMPANY_PK;
    this.getCompanyList();
    this.createHeader();
  },

  computed: {
    user: function () {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      if (this.isMaximized) {
        return this.windowHeight - 150;
      }
      return (this.windowHeight * 2) / 3 < 400
        ? 400
        : (this.windowHeight * 2) / 3;
    },
    // isDisableAdd() {
    //   if (this.isProcessing) return true;
    //   //return this.data.PK ? false : true;
    // },
    // isDisableSave() {
    //   if (this.isProcessing) return true;
    //   //return this.data.PK ? false : true;
    // },
    // isDisableDelete() {
    //   if (this.isProcessing) return true;
    //   //return this.data.PK ? false : true;
    // },
    isDisableUpload() {
      if (this.isProcessing) return true;
      //return this.data.PK ? false : true;
    },
    isDisablePreview() {
      if (this.isProcessing) return true;
      return this.selectedVersion?.TEMP_FILE_NAME ? false : true;
    }
  },

  methods: {
    async createHeader() {
      this.prepareCommonData();
    },

    async prepareCommonData() {
      //if( this.selectedCompany != org["TCO_COMPANY_PK"] ) {
      //this.selectedCompany = org["TCO_COMPANY_PK"];

      let parentCodes = ["HR0309", "HR0311", "HR0314"];

      let listCommonCode = await this._getCommonCode2(
        parentCodes,
        this.selectedCompany
      );

      this.documentTypeList = listCommonCode[0];
      this.invoiceKindList = listCommonCode[1];
      this.invoiceStatusList = listCommonCode[2];

      this.documentTypeList.unshift({ CODE: "ALL", NAME: this.$t("select_all"), });
      this.invoiceKindList.unshift({ CODE: "ALL", NAME: this.$t("select_all"), });
      this.invoiceStatusList.unshift({ CODE: "ALL", NAME: this.$t("select_all"), });

      this.header = [
        { title: "pk", field: "PK", editable: false, hidden: true, type: "" },
        { title: "document_type", field: "DOCUMENT_TYPE", editable: true, type: "list", width: 100, datasource: { KEY: "CODE", VALUE: "NAME", data: this.documentTypeList, }, },
        { title: "invoice_kind", field: "INVOICE_KIND", editable: true, type: "list", width: 150, datasource: { KEY: "CODE", VALUE: "NAME", data: this.invoiceKindList, }, },
        { title: "form_no", field: "FORM_NO", editable: true, type: "", width: 150, },
        { title: "serial_no", field: "SERIAL_NO", editable: true, type: "", width: 150, },
        { title: "invoice_quantity", field: "INVOICE_QTY", editable: true, type: "", width: 150, },
        { title: "from_no", field: "FROM_NO", editable: true, type: "", width: 150, },
        { title: "to_no", field: "TO_NO", editable: true, type: "", width: 150, },
        { title: "issued", field: "ISSUED", editable: true, type: "", width: 150, },
        { title: "remain_quantity", field: "REMAIN_QTY", editable: true, type: "", width: 150, },
        { title: "from_date", field: "FROM_DATE", editable: true, type: "date", width: 150, },
        { title: "to_date", field: "TO_DATE", editable: true, type: "date", width: 150, },
        { title: "status", field: "STATUS", editable: true, type: "list", width: 150, datasource: { KEY: "CODE", VALUE: "NAME", data: this.invoiceStatusList, }, },
        { title: "remark", field: "REMARK", editable: true, type: "", width: 150, },
      ];

      this.headerDetail = [
        { title: "pk", field: "PK", editable: false, hidden: true, type: "" },
        { title: "template_code", field: "CODE", editable: true, type: "", width: 100, },
        { title: "template_name", field: "NAME", editable: true, type: "", width: 150, },
        { title: "template_lname", field: "LNAME", editable: true, type: "", width: 150, },
        { title: "template_fname", field: "FNAME", editable: true, type: "", width: 150, },
        { title: "form_no", field: "FORM_NO", editable: true, type: "", width: 150, },
        { title: "remark", field: "REMARK", editable: true, type: "", width: 150, },
        { title: "invoice_content", field: "INVOICE_CONTENT", editable: true, type: "", width: 150, },
        { title: "use_yn", field: "USE_YN", editable: true, type: "boolean", width: 150, },
        { title: "tei_company_pk", field: "TEI_COMPANY_PK", editable: true, type: "", width: 150, },
        { title: "valid_from", field: "VALID_FROM", editable: true, type: "date", width: 150, },
        { title: "valid_to", field: "VALID_TO", editable: true, type: "date", width: 150, },
        { title: "template_file_name", field: "TEMP_FILE_NAME", editable: false, type: "", width: 150, },
        { title: "template_file", field: "TEMP_FILE", editable: false, type: "file", width: 150, alignment: "right", hidden: true},
        { title: "company_tel", field: "COMPANY_TEL", editable: true, type: "", width: 150, },
        { title: "company_fax", field: "COMPANY_FAX", editable: true, type: "", width: 150, },
        { title: "bank_acc", field: "BANK_ACCOUNT", editable: true, type: "", width: 150, },
        { title: "ccy", field: "CCY", editable: true, type: "", width: 150 },
        { title: "holder", field: "HOLDER", editable: true, type: "", width: 150, },
        { title: "bank_name", field: "BANK_NM", editable: true, type: "", width: 150, },
        { title: "contact_person", field: "CONTACT_PERON", editable: true, type: "", width: 150, },
        { title: "rep_person", field: "REP_PERSON", editable: true, type: "", width: 150, },
        { title: "tax_name", field: "TAX_NAME", editable: true, type: "", width: 150, },
        { title: "remarks", field: "REMARKS", editable: true, type: "", width: 150, },
        { title: "erp_company_pk", field: "ERP_COMPANY_PK", editable: true, type: "", width: 150, },
        { title: "company_name", field: "COMPANY_NAME", editable: true, type: "", width: 150, },
        { title: "company_use_yn", field: "COMPANY_USE_YN", editable: true, type: "boolean", width: 100, },
        { title: "website", field: "WEBSITE", editable: true, type: "", width: 150, },
        { title: "tax_code", field: "TAX_CODE", editable: true, type: "", width: 150, },
        { title: "contact_company", field: "COMPANY_PHONE", editable: true, type: "", width: 150, },
        { title: "brief_company", field: "BRIEF_COMPANY", editable: true, type: "", width: 150, },
        { title: "contact_address", field: "COMPANY_ADDR", editable: true, type: "", width: 150, },
        { title: "contact_email", field: "COMPANY_EMAIL", editable: true, type: "", width: 150, },
        { title: "contact_mobile", field: "CONTACT_MOBILE", editable: true, type: "", width: 150, },
        { title: "website_ei", field: "WEBSITE_EI", editable: true, type: "", width: 150, },
        { title: "tei_einvoice_issue_pk", field: "TEI_EINVOICE_ISSUED_PK", editable: true, hidden: true, type: "", width: 150, },
        { title: "report_type", field: "REPORT_TYPE", editable: true, type: "", width: 150, },
        { title: "template_range", field: "TEMPLATE_RANGE", editable: true, type: "", width: 150, },
        { title: "template_sign_pos", field: "TEMPLATE_SIGN_POS", editable: true, type: "", width: 150, },
        { title: "template_cancel_pos", field: "TEMPLATE_CANCEL_POS", editable: true, type: "", width: 150, },
      ];

      //console.log(this.headerDetail);
      //}
    },

    async getCompanyList() {
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: [this.user.PK],
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.companyList = result;
      } else this.companyList = [];
    },

    async onCopy_All() { },

    async onCopy() { },

    async onSearch() {
      let para = [
        this.selectedCompany,
        this.selectedDocumentType,
        this.selectedInvoiceKind,
        this.selectSerialNo,
        this.selectFormNo,
        this.selectedInvoiceStatus,
        this.selectedPeriodFrom,
        this.selectedPeriodTo,
      ];
      this.dsoMaster.para = para;
      this.$refs.idGrid.onSearch(this.dsoMaster);
    },

    async onAdd() {
      let newData = { PK: new Date(), _rowStatus: "i", USEYN: "Y" };
      this.$refs.idGrid.onAdd(newData);
    },

    async onSave() {
      this.$refs.idGrid.onSetAll("TCO_COMPANY_PK", this.selectedCompany, false);
      this.dsoMaster.para = [
        this.selectedCompany,
        this.selectedDocumentType,
        this.selectedInvoiceKind,
        this.selectSerialNo,
        this.selectFormNo,
        this.selectedInvoiceStatus,
        this.selectedPeriodFrom,
        this.selectedPeriodTo,
      ];
      this.$refs.idGrid.onSave(this.dsoMaster);
    },

    async onDelete() {
      this.$refs.idGrid.onSetAll("TCO_COMPANY_PK", this.selectedCompany, false);
      this.dsoMaster.para = [
        this.selectedCompany,
        this.selectedDocumentType,
        this.selectedInvoiceKind,
        this.selectSerialNo,
        this.selectFormNo,
        this.selectedInvoiceStatus,
        this.selectedPeriodFrom,
        this.selectedPeriodTo,
      ];
      this.$refs.idGrid.onDelete(this.dsoMaster);
    },

    async onAdd_Detail() {
      let masterDatas = this.$refs.idGrid.onSelectedData(false);

      if (masterDatas && !Array.isArray(masterDatas)) {
        masterDatas = [masterDatas];
      }

      if (masterDatas && masterDatas.length > 0) {
        //let companypk = masterDatas[0].TCO_COMPANY_PK;
        this.data = {
          MASTER_PK: masterDatas[0].PK,
        };
        this.$refs.idGridDetail.onAdd(this.data);
      } else {
        this.showNotification("warning", this.$t("please_select_template_master"), "" );
        return;
      }
    },

    async onSave_Detail() {
      this.$refs.idGridDetail.onSave(this.dsoDetail);
    },

    async onDelete_Detail() {
      this.$refs.idGridDetail.onDelete(this.dsoDetail);
    },

    onPreview_Detail() {
      let data = this.$refs.idGridDetail.onSelectedData(false);

      if (data) {
        let file = data.TEMP_FILE;
        let _blob = this._base64ToBlob(file.base64, 'application/octet-stream'); //new Blob([fileInfo.buffer], { type: 'application/octet-stream' });
        this._ExcelSaveAs(_blob, file.name)
      }

      
      /*this.isProcessing = true;
      //try {
        let data = this.$refs.idGridDetail.onSelectedData(false);
        
        if (data) {
          let file = data.TEMP_FILE;
          //console.log("preview file: " , file);
          let base64String = "data:application/octet-stream;base64," + this._arrayBufferToBase64(file.data);
          //console.log("base64String file: ", base64String);
          let _blob = this._base64ToBlob(base64String);
          //console.log("res file: ", _blob);
          let _url = window.URL.createObjectURL(_blob);

          this.pdfUrl = _url;

          //console.log("preview pdf: " , this.pdfUrl);
          //this.selectedFile = ''
          this.$refs.viewPdf.dialogIsShow = true;

          
        }*/
      // } catch {
      //   this.isProcessing = false;
      // } finally {
      //   this.isProcessing = false;
      // }
    },

    onCellClickTemplate(data) {
      this.selectedVersion = data.data;
      this.isProcessing = false;
    },

    async onClickDetail(data) {
      if (data) {
        this.selectedVersion = null;
        this.isProcessing = true;
        //this.data.PK = data.data.PK;
        let para = [data.data.PK];
        this.dsoDetail.para = para;
        this.$refs.idGridDetail.onSearch(this.dsoDetail);
      }
    },

    async onUpload() { 
      if (this.selectedVersion?.PK != null) {
          this.$refs.file.click();
      } else {
        this.showNotification("warning", this.$t("please_input_data_before_upload_template_file."))
      }
    },

    

    selectedFile(event) {
      const files = event.target.files;
      if (files !== undefined) {
        const fr = new FileReader();
        fr.readAsDataURL(files[0]);
        fr.addEventListener('load', () => {
          this.file = fr.result;
          this.fileSave = files[0];
          this.fileName = this.fileSave.name;

          this.onPushFile();
        })
      }
    },

    async onPushFile() {
      //let data = this.$refs.idGridDetail.onSelectedData(false);
      
      let params = [
        this.selectedVersion.PK,
        'thr_pit_template_detail', //p_table_name
        '', //p_master_table
        '' //p_master_table_pk
      ];

      const fd = new FormData();
      fd.append('file', this.fileSave);
      fd.append('proc', 'HR_PRO_1031400_UPLOAD');
      fd.append('para', JSON.stringify(params));

      const res = await this.$axios({
        method: 'post',
        url: 'dso/uploadfile',
        data: fd
      });
      console.log(res);
      //console.log('data pk:' , this.selectedVersion.PK);
      if (res) {
        //this.dsoDetail.para = data.PK;
        if(res.data.success) {
          this.$refs.idGridDetail.onSearch(this.dsoDetail);
        } else {
          this.showNotification("warning",res.data.message);
        }
        
      }
    }
  },
};
</script>
<style scoped>
div[null] :deep() div.v-input__slot {
  background-color: rgb(236, 231, 231) !important;
}

div[readonly="readonly"] :deep() div.v-input__slot {
  background-color: rgb(236, 231, 231) !important;
}
</style>
