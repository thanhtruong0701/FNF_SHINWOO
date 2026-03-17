<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize" >
    <v-row no-gutters align="center">
      <v-col cols="12" lg="3" >
        <v-row no-gutters align="center">
          <v-col cols="12" lg="12">
            <BaseSelect outlined item-value="PK" item-text="TEXT" :label="$t('company')" :lstData="companyList" v-model="selectedCompany" class="px-1 py-1"></BaseSelect>
          </v-col>
          <v-col cols="12" lg="6" style="display:none" >
            <BaseDatePicker year default outlined  :label="$t('year')" v-model="selectedYear" :clearable="false" class="px-1 py-1"></BaseDatePicker>
          </v-col>
        </v-row>
      </v-col>

      <v-col cols="12" lg="3" >
        <v-row no-gutters align="center">
          <v-col cols="12" lg="6">
            <BaseSelect outlined item-value="CODE" item-text="NAME" :label="$t('invoice_type')" :lstData="lstInvoiceType" v-model="selectedInvoiceType" class="px-1 py-1"></BaseSelect>
          </v-col>
          <!-- <v-col cols="12" lg="6">
            <BaseSelect outlined item-value="CODE" item-text="NAME" :label="$t('invoice_kind')" :lstData="lstInvoiceKind" v-model="selectedInvoiceKind" class="px-1 py-1"></BaseSelect>
          </v-col> -->
          <v-col cols="12" lg="6" >
            <BaseSelect outlined item-value="CODE" item-text="NAME" :label="$t('invoice_status')" :lstData="lstInvoiceStatus" v-model="selectedInvoiceStatus" class="px-1 py-1"></BaseSelect>
          </v-col>
        </v-row>
      </v-col>

      <v-col cols="12" lg="6" >
        <v-row no-gutters align="center">
          <v-col cols="12" lg="3" >
            <BaseSelect outlined item-value="CODE" item-text="NAME" :label="$t('document_type')" :lstData="lstDocumentType" v-model="selectedDocumentType" class="px-1 py-1"></BaseSelect>
          </v-col>
          <v-col cols="12" lg="9" >
            <GwFlexBox justify="end" >
                <BaseButton btn_type="default" icon_type="search" :btn_text="$t('search')"      @onclick="onSearch" v-bind:disabled.sync="isProcessing" />

                <BaseButton btn_type="default" mdi-icon="mdi-file-xml-box" :btn_text="$t('download_xml')"      @onclick="onDownloadXML" v-bind:disabled.sync="isProcessing" />

                <BaseButton btn_type="default" icon_type="preview" :btn_text="$t('preview')"      @onclick="onPreview" v-bind:disabled.sync="isProcessing" />
                <BaseButton btn_type="default" icon_type="filesign" :btn_text="$t('sign')"      @onclick="onProcessConfirm('SIGN_SELECTED_ROW',onSign)" :disabled="isProcessing||isSigning" />
                <BaseButton btn_type="default" icon_type="cancel" :btn_text="$t('cancel')"      @onclick="onProcessConfirm('UNSIGN_SELECTED_ROW',onUnsign)" :disabled="isProcessing||isSigning" />
            </GwFlexBox>
          </v-col>
        </v-row>
      </v-col>

      



      
    </v-row>

    <v-row no-gutters align="center">

      <v-col cols="12" lg="3" >
        <v-row no-gutters align="center">
          <v-col cols="12" lg="6">
            <BaseInput :outlined="true"   :label="$t('id_name')" v-model="searchText" @keyPressEnter="onSearch" class="px-1 py-1"></BaseInput>
          </v-col>
          <v-col cols="12" lg="6" >
            <BaseInput :outlined="true"   :label="$t('pit_tax_no')" v-model="selectedTaxNo" @keyPressEnter="onSearch" class="px-1 py-1"></BaseInput>
          </v-col>
        </v-row>
      </v-col>

      <v-col cols="12" lg="3" >
        <v-row no-gutters align="center">
          <v-col cols="12" lg="6">
            <BaseDatePicker date default v-model="selectedIssueFrom" outlined  :label="$t('issue_date_from')" class="px-1 py-1" ></BaseDatePicker>
          </v-col>
          <v-col cols="12" lg="6" >
            <BaseDatePicker date default v-model="selectedIssueTo" outlined  :label="$t('issue_date_to')" class="px-1 py-1" ></BaseDatePicker>
          </v-col>
        </v-row>
      </v-col>


      <v-col cols="12" lg="3" >
        <v-row no-gutters align="center">
          <v-col cols="12" lg="6">
            <BaseDatePicker  v-model="selectedInvoiceDateFrom" outlined  :label="$t('invoice_date_from')" class="px-1 py-1" ></BaseDatePicker>
          </v-col>
          <v-col cols="12" lg="6" >
            <BaseDatePicker  v-model="selectedInvoiceDateTo" outlined  :label="$t('invoice_date_to')" class="px-1 py-1" ></BaseDatePicker>
          </v-col>
        </v-row>
      </v-col>


      <v-col cols="12" lg="3" >
        <v-row no-gutters align="center">
          <v-col cols="12" lg="4">
            <BaseInput :outlined="true" class="px-1 py-1" :label="$t('invoice_no_from')" v-model="selectedInvNoFrom" style="width: 100% !important" number></BaseInput>
          </v-col>
          <v-col cols="12" lg="8" >
            <GwFlexBox justify="end" :noWrap="true">
              <BaseInput :outlined="true" class="px-1 py-1" :label="$t('invoice_no_to')" v-model="selectedInvNoTo" style="width: 100% !important" number></BaseInput>
              <BaseButton btn_type="default" icon_type="download" :btn_text="$t('Token-App')"  @onclick="onProcessConfirm('DOWNLOAD_TOKEN_APP', onDowloadApp)"     v-bind:disabled.sync="isProcessing"  class="px-1 py-1" />
            </GwFlexBox>
          </v-col>
        </v-row>
      </v-col>

    </v-row>


    <BaseGridView ref="idGrid" :label-right="$t('Select the check column and press SIGN/CANCEL to sign or cancel the selected row. Click on any cell and press PREVIEW to preview the selected row.')"
          :editable="true" :headertype="1"
          :height="limitHeight"
          :header="header"
    ></BaseGridView>

    <v-dialog v-model="dialogNote" max-width="400">
        <v-card>
            <v-card-title class="headline primary-gradient white--text py-2 px-2">
                <span>{{ $t("unsign_note") }}</span>
                <v-spacer></v-spacer>
                <BaseButton :icon_color="'white'" btn_type="icon" icon_type="close_dialog" mdi-icon="mdi-close-thick" :btn_text="$t('close')" @onclick="dialogNote = false" />
            </v-card-title>
            <v-container fluid>
                <v-row no-gutters align="center" justify="center">
                    <v-textarea class="px-1 py-1" :outlined="true"  rows="6" v-model="unsignNote" no-resize style="width: 100%" :hint="$t('input_at_least_10_character')">  </v-textarea>
                </v-row>
                <v-row no-gutters>
                  <GwFlexBox justify="end" :noWrap="true">
                    <BaseButton btn_type="default" icon_type="confirm" :btn_text="$t('confirm')"  @onclick="onConfirmUnsign"     v-bind:disabled.sync="isProcessing"  class="px-1 py-1" />
                    <BaseButton btn_type="default" icon_type="cancel" :btn_text="$t('cancel')"  @onclick="() => {unsignNote= null; dialogNote=false;  }"    v-bind:disabled.sync="isProcessing" class="px-1 py-1"/>
                </GwFlexBox>
                </v-row>
            </v-container>
        </v-card>
    </v-dialog>

    <img id="imageSign" :src="require('@/assets/images/einvoices_logo/signCertificate.png')" v-show="false">
    <img id="imageUnsign" :src="require('@/assets/images/einvoices_logo/cancelCertificate.png')" v-show="false">
    <GwLoading :visible="showLoading" />
    <ViewPDFDialog :urlPDF="urlPDF" ref="viewPdf" sFile :sFileNm="sFileNm"></ViewPDFDialog>
  </v-container>  
</template>
  
<script>
import ViewPDFDialog from '@/components/dialog/ViewPDFDialog.vue';
import moment from "moment";
export default {
  layout: 'default',
  middleware: 'user',

  components: {
    ViewPDFDialog,
  },

  data: () => ({
    isSigning:false,
    isWaiting:false,
    isError: false,
    signedXML: null,
    signedXMLError: null,
    dialogNote:false,
    unsignNote:"",
    showLoading:false,


    selectedCompany:null,
    selectedStatus:null,
    selectedIssueFrom :null,
    selectedIssueTo :null,
    selectedInvoiceType:null,
    selectedDocumentType:null,
    selectedInvoiceKind:null,
    selectedInvoiceStatus:null,
    searchText:null,
    selectedTaxNo:null,
    selectedInvoiceDateFrom:null,
    selectedInvoiceDateTo:null,
    selectedInvNoFrom:null,
    selectedInvNoTo:null,
    selectedYear:null,

    urlPDF:null,
    sFileNm:'invoice.pdf',




    header:[],
    companyList:[],
    lstInvoiceType:[],
    lstDocumentType:[],
    lstInvoiceKind:[],
    lstIncomeType:[],
    lstInvoiceStatus:[],
    lstYn:[],

    dsoSearch: {
      type: 'grid',
      selpro: 'hr_sel_1031500_sign_list',
    },

    dsoGetInvoiceNo:{
      type: 'process',
      updpro: 'hr_pro_1031500_get_inv_no',
    },

    dsoSignedInvoiceNo:{
      type: 'process',
      updpro: 'hr_pro_1031500_signed_inv',
    },

    dsoUnSignInvoiceNo:{
      type: 'process',
      updpro: 'hr_pro_1031500_unsign_inv',
    },

    dsoValidateInvoiceList:{
      type: 'process',
      updpro: 'hr_pro_1031500_get_inv_list',
    },



    xml:{
      CTu: {
        DLCTu: {
          TTChung: {PBan:"", THDon:"", MSCTu:"", KHCTu:"", SCTu:"", NLap:"" },
          NDCTu:{
            TCTTNhap:{Ten:"", MST: "", DChi:"" },
            NNT: { Ten:"", MST:"", QTich:"", CNCTru:"", CMND:"", NgCCMND:"", NCCMND:"" },
            TTNCNKTru:{ KTNhap:"", TThang:"", DThang:"", Nam:"", BHiem:"", TTNCThue:"", TTNTThue:"", SoThue:"", STNCDNhan:"" }
          }
        },
        DSCKS:{
          TCTTNhap:{ }
        }
      }
    }
  }),

  watch:{
      selectedCompany: function(value){
        this.prepareCommonData();
      },
  },

  async created() {    
    this.companyList = await this._getCompanyByUser(this.user.PK);
  },

  computed:
  {
      user: function () {
          return this.$store.getters["auth/user"];
      },
      limitHeight() { return this.windowHeight*2/3 < 400 ? 400 : this.windowHeight*3/4; },
  },

  methods: {
    async prepareCommonData() {
      let parentCodes = ["HR0309", "HR0310", "HR0311", "HR0312", "HR0313", "HR0314", "HR0315"];
      let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompany  );

      this.lstDocumentType = [{CODE: 'ALL', NAME: this.$t("select_all")}, ...listCommonCode[0]] ;
      this.lstInvoiceKind =[{CODE: 'ALL', NAME: this.$t("select_all")}, ...listCommonCode[2]] ; 
      this.lstInvoiceType =[{CODE: 'ALL', NAME: this.$t("select_all")}, ...listCommonCode[3]] ; 
      this.lstInvoiceStatus =[{CODE: 'ALL', NAME: this.$t("select_all")}, ...listCommonCode[4]] ; 

      this.lstYn = [
        { CODE: 'ALL', NAME: this.$t("select_all")},
        { CODE: 'Y', NAME: this.$t("yes")} ,
        { CODE: 'N', NAME: this.$t("no")} ,
      ];

      this.lstIncomeType = listCommonCode[6];


      this.header = [
        { title: ("check"), field: "CHECK_YN", editable: true, type: "checkbox",  width:50, fixed: true, cellClassName: this.cellClassName },
        { title: ("issue_dt"), field: "ISSUE_DT", editable: false, type: "date", fixed: true, cellClassName: this.cellClassName },
        { title: ("emp_id"), field: "EMP_ID", editable: false, type: "", fixed: true, cellClassName: this.cellClassName },
        { title: ("full_name"), field: "FULL_NAME", editable: false, type: "", width:200, fixed: true, cellClassName: this.cellClassName },

        { title: ("invoice_type"), field: "INVOICE_TYPE", editable: false, type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.lstInvoiceType}, cellClassName: this.cellClassName },
        { title: ("document_type"), field: "DOCUMENT_TYPE", editable: false, type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.lstDocumentType}, cellClassName: this.cellClassName },
        { title: ("invoice_kind"), field: "INVOICE_KIND", editable: false, type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.lstInvoiceKind}, cellClassName: this.cellClassName },

        { title: ("form_no"), field: "FORM_NO", editable: false, type: "", cellClassName: this.cellClassName},
        { title: ("serial_no"), field: "SERIAL_NO", editable: false, type: "" , cellClassName: this.cellClassName},
        { title: ("invoice_dt"), field: "INVOICE_DT", editable: false, type: "date", cellClassName: this.cellClassName},
        { title: ("invoice_no"), field: "INVOICE_NO", editable: false, type: "" , cellClassName: this.cellClassName},
        { title: ("type_of_income"), field: "TYPE_OF_INCOME", editable: false, type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.lstIncomeType} , cellClassName: this.cellClassName},
        { title: ("time_of_payment_month"), field: "MONTH_STRING", editable: false, type: "", cellClassName: this.cellClassName },
        { title: ("time_of_payment_year"), field: "YEAR", editable: false, type: "", cellClassName: this.cellClassName },

        { title: ("final_insurance_amt"), field: "FINAL_INSURANCE_AMT", editable: false, type: "number" , cellClassName: this.cellClassName},
        { title: ("final_deduct_pit"), field: "FINAL_DEDUCT_PIT", editable: false, type: "number", cellClassName: this.cellClassName },
        
        { title: ("FINAL_INCOME_AMT"), field: "FINAL_INCOME_AMT", editable: false, type: "number", cellClassName: this.cellClassName },
        { title: ("FINAL_INCOME_BEFORE_TAX"), field: "FINAL_INCOME_BEFORE_TAX", editable: false, type: "number" , cellClassName: this.cellClassName},
        { title: ("FINAL_INCOME_TAX"), field: "FINAL_INCOME_TAX", editable: false, type: "number", cellClassName: this.cellClassName },

        { title: ("status"), field: "STATUS", editable: false, type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.lstInvoiceStatus}, cellClassName: this.cellClassName },
        
        { title: ("sign_by"), field: "SIGN_BY", editable: false, type: "", cellClassName: this.cellClassName },
        { title: ("sign_time"), field: "SIGN_TIME", editable: false, type: "" , cellClassName: this.cellClassName},

        { title: ("trade_code"), field: "TRADE_CODE", editable: false, type: "", cellClassName: this.cellClassName },
        { title: ("tax_authority_code"), field: "TAX_AUTHORITY_CODE", editable: false, type: "", cellClassName: this.cellClassName },
        { title: ("tax_authority_err_code"), field: "TAX_AUTHORITY_ERR_CODE", editable: false, type: "", cellClassName: this.cellClassName },
        { title: ("tax_authority_notification"), field: "TAX_AUTHORITY_NOTIFICATION", editable: false, type: "", cellClassName: this.cellClassName },

        { title: ("file_path_template"), field: "FILE_PATH_TEMPLATE", editable: false, type: "" , visible: false},
        { title: ("cancel_reason"), field: "UNSIGN_NOTE", editable: false, type: "" },
        { title: ("_"), field: "PK", editable: false, type: "" , visible: false},
        { title: ("_"), field: "THR_PIT_CERTIFICATE_PK", editable: false, type: "" , visible: false},
        { title: ("_"), field: "INVOICE_DT_STR", editable: false, type: "" , visible: false},
        { title: ("_"), field: "ORG_NM", editable: false, type: "" , visible: false},
        { title: ("_"), field: "COMP_NM", editable: false, type: "" , visible: false},
        { title: ("_"), field: "COMP_TAX", editable: false, type: "" , visible: false},
        { title: ("_"), field: "COMP_ADDRESS", editable: false, type: "" , visible: false},
        { title: ("_"), field: "COMP_TEL", editable: false, type: "" , visible: false},
        { title: ("_"), field: "PIT_TAX_NO", editable: false, type: "" , visible: false},
        { title: ("_"), field: "NATION_NM", editable: false, type: "" , visible: false},
        { title: ("_"), field: "RESIDENT_YN", editable: false, type: "" , visible: false},
        { title: ("_"), field: "CITIZEN_ID", editable: false, type: "" , visible: false},
        { title: ("_"), field: "CITIZEN_DT", editable: false, type: "" , visible: false},
        { title: ("_"), field: "CITIZEN_PLACE_NM", editable: false, type: "" , visible: false},
        { title: ("_"), field: "TYPE_OF_INCOME_STR", editable: false, type: "" , visible: false},
        { title: ("_"), field: "FROM_MONTH", editable: false, type: "" , visible: false},
        { title: ("_"), field: "TO_MONTH", editable: false, type: "" , visible: false},
        { title: ("_"), field: "UNSIGN_TIME", editable: false, type: "" , visible: false},
        { title: ("_"), field: "SIGN_YN", editable: false, type: "boolean" , visible: false},
        { title: ("_"), field: "XML", editable: false, type: "" , visible: false},
        
        
        // { title: ("_"), field: "FINAL_INSURANCE_AMT", editable: false, type: "" , visible: false},
        // { title: ("_"), field: "FINAL_INCOME_AMT", editable: false, type: "" , visible: false},
        // { title: ("_"), field: "FINAL_INCOME_BEFORE_TAX", editable: false, type: "" , visible: false},
        // { title: ("_"), field: "FINAL_INCOME_TAX", editable: false, type: "" , visible: false},
        
      ];
      
    },

    cellClassName  (row, columnfield, value,rowdata) {
      if( rowdata.UNSIGN_TIME != null && rowdata.UNSIGN_TIME !="") {
          return "cell1031500UnSigned";
      }
      if(rowdata.SIGN_YN == "Y" || rowdata.SIGN_YN == true) {
          return "cell1031500Signed";
      }
    },

    getParamenters() {
      let para = [this.selectedCompany, this.selectedYear, this.selectedInvoiceType, this.selectedDocumentType, this.selectedInvoiceKind, this.selectedInvoiceStatus, this.searchText, this.selectedTaxNo
                , this.selectedIssueFrom, this.selectedIssueTo, this.selectedInvoiceDateFrom, this.selectedInvoiceDateTo, this.selectedInvNoFrom, this.selectedInvNoTo
      ];
      return para;
    },

    async onSearch(){
      this.dsoSearch.para = this.getParamenters();
      this.$refs.idGrid.onSearch(this.dsoSearch);
    },

    async onPreview(){
      let selectedRow = this.$refs.idGrid.onSelectedData();
      
      
      if(!selectedRow) {
        this.showNotification("warning",this.$t("please_select_row"));
        return;
      }
      else {
        if(Array.isArray(selectedRow)) {
          selectedRow = selectedRow[0];
        }
      }

      this.showLoading = true;

      this.isProcessing = true;
      try {

        let p_param = [selectedRow.PK];
        let report_path = selectedRow.FILE_PATH_TEMPLATE;
        let report_name = selectedRow.DOCUMENT_TYPE == "01" ? "certificate.pdf" : "letter.pdf";
        

        let dso = {type: 'grid', selpro: 'hr_pro_1031500_preview_sign', para:  [...p_param] };
        let datas = await this._dsoCall(dso, 'select', false);
        datas = datas[0];

        this.sFileNm = datas.EMP_ID+"_"+ datas.YEAR + "_" +report_name;

        if(datas.PDF_PATH) {
          let _file = await this.$axios.$get( "/dso/getpublicfile",  { responseType: "blob", params: {path: datas.PDF_PATH } } );
          this.urlPDF = await this.blobToArray(_file);
          this.$refs.viewPdf.dialogIsShow = true;
        } else {
          let exceljs =  require("@/plugins/exceljs.js");
          if(!!exceljs) {
              exceljs = exceljs.default;
          }
          await exceljs.createWorkbook(this, report_path);

          let worksheet = exceljs.worksheet();

          exceljs.insertRange(this, datas.TEMPLATE_RANGE, datas);

          if (datas.SIGN_YN == "Y") {
            let signIcon = this.getBase64Image( document.getElementById("imageSign") );
            let signImageId = exceljs.insertImageBase64(this, signIcon);

            try {
              let signPos = datas.TEMPLATE_SIGN_POS.split(";");
              let _tl = signPos[0].split('-');
              let _br = signPos[1].split('-');

              let _t = Number(_tl[0]);
              let _l = Number(_tl[1]);
              let _b = Number(_br[0]);
              let _r = Number(_br[1]);

              worksheet.addImage(signImageId, {
                tl: { col: _t, row: _l },
                br: { col: _b, row: _r }
              });
            } catch (e) {
              console.log(e.message)
            }
            
          }

          if (datas.UNSIGN_YN == "Y") {
            let unSignIcon = this.getBase64Image( document.getElementById("imageUnsign") );
            let unSignImageId = exceljs.insertImageBase64(this, unSignIcon);

            try {
              let signPos = datas.TEMPLATE_CANCEL_POS.split(";");
              let _tl = signPos[0].split('-');
              let _br = signPos[1].split('-');

              let _t = Number(_tl[0]);
              let _l = Number(_tl[1]);
              let _b = Number(_br[0]);
              let _r = Number(_br[1]);

              worksheet.addImage(unSignImageId, {
                tl: { col: _t, row: _l },
                br: { col: _b, row: _r }
              });
            } catch (e) {
              console.log(e.message)
            }
          }

          //exceljs.dowloadWorkbook(this, report_name + ".xlsx");
          let pdf = await exceljs.convertToPdfAndDownload(this, report_name);
          this.urlPDF = pdf.data;
          this.$refs.viewPdf.dialogIsShow = true;

        }


      } catch(e) { console.log(e.message)}
      finally {
        this.isProcessing = false;
        this.showLoading = false;
      }

    },

    getBase64Image(img) {
      var canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      var ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0);
      var dataURL = canvas.toDataURL("image/png");
      return dataURL;//.replace(/^data:image\/?[A-z]*;base64,/);
    },

    async onUnsign() {

      let datas = this.$refs.idGrid.getData();
      datas = datas?.filter(q => q["CHECK_YN"] == true && (q["SIGN_YN"] == true || q["SIGN_YN"] == 'Y') && q["STATUS"] == "50"); //check row da ky 

      if(datas?.length == 0 ) {
        this.showNotification("warning",this.$t("please_select_signed_row"));
        return;
      }

      if(!await this.validateSign(datas)) return ;

      this.unsignNote = "";
      this.dialogNote = true;
    },

    async onConfirmUnsign() {
      
      if(this.unsignNote?.length <= 10) {
        this.showNotification("warning",this.$t("please_input_reason_at_least_10_characters"));
        return;
      }

      this.dialogNote = false;

      let datas = this.$refs.idGrid.getData();
      datas = datas?.filter(q => q["CHECK_YN"] == true && (q["SIGN_YN"] == true || q["SIGN_YN"] == 'Y') && q["STATUS"] == "50"); //check row da ky 

      if(datas?.length == 0 ) {
        this.showNotification("warning",this.$t("please_select_signed_row"));
        return;
      }

      //this.dsoUnSignInvoiceNo.para = []
      let idx = 0;
      while(idx < datas.length) {
        let d = datas[idx];
        this.dsoUnSignInvoiceNo.para = [d.PK, this.unsignNote, (new Date()).toISOString()];

        const result = await this._dsoCall(this.dsoUnSignInvoiceNo, 'process', false);
        idx++;
      }

      this.showNotification("success",this.$t("update_success"));

      this.onSearch();
    },

    async onSign(){
      this.isSigning = true;
      jQuery.support.cors = true;
      var convert = require("xml-js");

      let json_xmlList = [];
      let datas = this.$refs.idGrid.getData();
      datas = datas?.filter(q => q["CHECK_YN"] == true && (q["SIGN_YN"] == false || q["SIGN_YN"] == 'N'));

      if(datas?.length == 0 ) {
        this.isSigning =  false;
        this.showNotification("warning",this.$t("please_select_row"));
        return;
      }

      if(!await this.validateSign(datas)) {
        this.isSigning =  false;
        return ;
      }
      

      let pks = datas.map( q=> {return q.PK}).join(',');
      this.dsoGetInvoiceNo.para = [pks];
      const result = await this._dsoCall(this.dsoGetInvoiceNo, 'process', false);

      
      if(result?.length > 0) {
        let idx = 0;
        //=======================================================
        //GENERATE LIST JSON
        //=======================================================
        while( idx < datas.length) {
          let d = datas[idx];
          let res = result.find( q => q.PK ==d.PK);
          let inv_no = res.INVOICE_NO_TEMP;

          let invoice = {...this.xml};
          invoice.CTu.DLCTu.TTChung= {
            PBan: d.ORG_NM, 
            THDon: "Chứng từ khấu trừ thuế TNCN", 
            MSCTu: d.FORM_NO, 
            KHCTu: d.SERIAL_NO, 
            SCTu: inv_no,//d.INVOICE_NO, 
            NLap: d.INVOICE_DT_STR
          };

          invoice.CTu.DLCTu.NDCTu = {
            TCTTNhap:{
              Ten: d.COMP_NM,
              MST: d.COMP_TAX,
              DChi: d.COMP_ADDRESS
            },
            NNT: { 
              Ten:d.FULL_NAME,  
              MST:d.PIT_TAX_NO ,
              QTich:d.NATION_NM,
              CNCTru:d.RESIDENT_YN, 
              CMND:d.CITIZEN_ID,
              NgCCMND:d.CITIZEN_DT,
              NCCMND: d.CITIZEN_PLACE_NM
            },
            TTNCNKTru:{ 
              KTNhap:d.TYPE_OF_INCOME_STR,
              TThang:d.FROM_MONTH,
              DThang:d.TO_MONTH,
              Nam:d.YEAR,
              BHiem:d.FINAL_INSURANCE_AMT,
              TTNCThue:d.FINAL_INCOME_AMT,
              TTNTThue:d.FINAL_INCOME_BEFORE_TAX,
              SoThue:d.FINAL_INCOME_TAX,
              STNCDNhan: ""
            }
          }

          let arg_XmlStr="";
          let options = { compact: true, ignoreComment: true, spaces: 4 };
          let json2xml = convert.json2xml(invoice, options);
          arg_XmlStr = json2xml.toString().replace("<DLCTu>", "<DLCTu Id='ID1'>") ;

          let json_xml = {
                master_pk: d.PK,
                xml: arg_XmlStr
              };
          json_xmlList.push(json_xml);

          idx++;
        }

        //=======================================================
        // END ---GENERATE LIST JSON
        //=======================================================


        //=======================================================
        //SIGN XML
        //=======================================================
        this.isWaiting = true;

        $.ajax({
          url: "http://localhost:1080/issueDeclaration",
          dataType: "json",
          method: "POST",
          data: {
              crt_by: this.user.USER_ID,
              type:"PIT",
              xml: JSON.stringify(json_xmlList)//JSON.stringify(arg_XmlStr)
          },
          error: this.onErrorissueXmlList,
          success: this.onSuccessissueXmlList,
        });

        //chờ ajax xử lý xong
        while(this.isWaiting) {
          await this.wait(100);
        }

        //=======================================================
        //END ---SIGN XML
        //=======================================================



        //=======================================================
        //UPDATE LOG - XML
        //=======================================================
        idx= 0;
        while( idx < datas.length) {
          let d = datas[idx];
          let res = result.find( q => q.PK ==d.PK);
          let inv_no = res.INVOICE_NO_TEMP;
          let sign_time = (new Date()).toISOString();

          if(this.isError) {
            this.dsoSignedInvoiceNo.para = [d.PK, inv_no, sign_time, 'Y', this.signedXMLError, null];
          } else {
            let invSigned = this.signedXML.result.find(q => q.master_pk == String(d.PK));
            sign_time = this.signedXML.sign_dt;
            this.dsoSignedInvoiceNo.para = [d.PK, inv_no, sign_time, 'N', null, invSigned.xml];
          }

          let resUpd = await this.$axios.$post("dso/apiproclob", {
            proc: this.dsoSignedInvoiceNo.updpro,
            para: this.dsoSignedInvoiceNo.para
          });
          idx++;
        }

        //=======================================================
        //END ---UPDATE LOG - XML
        //=======================================================
        if(this.isError) {
          this.showNotification("warning",this.$t("please_insert_token"));
        } else {
          this.showNotification("success",this.$t("update_success"));
        }
        
      } else {
        this.isSigning =  false;
        this.showNotification("warning",this.$t("cannot_get_invoice_no"));
        return;
      }

      this.isSigning =  false;
      this.onSearch();
    },

    async onErrorissueXmlList(error) {
      this.showNotification("warning", this.$t("warning"), this.$t("please_install_application_or_open_application"));
      this.isWaiting = false;
      this.isError = true;
      this.signedXMLError = error.toString();
    },

    async onSuccessissueXmlList(data) {
      this.isWaiting = false;
      this.isError = false;
      if(data.hasOwnProperty("mess")){ //lỗi
        this.isError = true;
        this.signedXML = null;
        this.signedXMLError = data.mess;
      } else {
        this.signedXML = data;
        this.signedXMLError = null;
      }
    },

    async validateSign(selectedDatas) {
      let certificatePks = selectedDatas.map( q => {
        return q.THR_PIT_CERTIFICATE_PK;
      });
      this.dsoValidateInvoiceList.para = [certificatePks.join(',')];

      const result = await this._dsoCall(this.dsoValidateInvoiceList, 'process', false);
      if(result) {
        for(let q of result) {
          let idx = selectedDatas.findIndex(a => a.PK == q.PK);
          console.log(idx);
          if(idx == -1) {
            this.showNotification("warning", this.$t("warning"), `${q.EMP_ID} - ${q.FULL_NAME}: ${this.$t("please_select_all_invoice")}` );
            return false;
          }
        }
      }
      
      return true;
    },

    async onDownloadXML(){
      let _downloadXML = (xml, fileName) => {
        var element = document.createElement('a');
        element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(xml));
        element.setAttribute('download', fileName);
        element.style.display = 'none';
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
      };

      let data = this.$refs.idGrid.onSelectedData();
      data = data ? ( Array.isArray(data) ? data[0] : data  ) : null;

      if(data == null) return;

      if(data.XML == null ) {
        this.showNotification("warning", this.$t("warning"), this.$t("xml_does_not_generated"));
        return;
      }

      data.XML =  this._formatStringToXML(data.XML);
      let fileName = `${data.DOCUMENT_TYPE == "01" ? "certificate" : "letter"}_${data.EMP_ID}_${data.INVOICE_DT_STR}${data.INVOICE_NO? "_"+ data.INVOICE_NO : ""}.xml`;

      _downloadXML(data.XML, fileName);
    },

    async onDowloadApp(){
      let _fileName = "EI-Issue-Token-v1.7.5.rar";
      let filePath = "applications/"+ _fileName;
      const res = await this.$axios.$get( "/dso/getpublicfile",  { responseType: "blob", params: {path: filePath } } );
      if(res) {
        let _blob = new Blob([res], {
            type: "application/x-rar-compressed",
        });

        let _url = window.URL.createObjectURL(_blob);
        var tag_a = document.createElement("a");
        document.body.appendChild(tag_a);
        tag_a.style = "display: none";
        tag_a.href = _url;
        tag_a.download = _fileName;
        tag_a.click();
        window.URL.revokeObjectURL(_url);
        tag_a.remove();

      }
    },
  },
          
}
  
</script>
<style >
    .cell1031500Signed{
        background-color: #bbfcd1;
    }
    .cell1031500UnSigned{
        background-color: #e3e6e4;
    }
</style>