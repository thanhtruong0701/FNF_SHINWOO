<template>
    <v-container fluid class="px-0 pt-0" v-resize="onResize" >
      <v-form lazy-validation ref="entryForm" v-model="formIsValid">
      <v-row no-gutters>
        <v-col cols="12" :lg="search_yn ? 4 : 0" class="px-1 py-1" v-show="search_yn">
         <v-card outlined tile class="h-100">
          <v-row no-gutters align="center">
            <v-col cols="12" lg="6" class="px-1 py-1">
              <BaseSelect outlined item-value="PK" item-text="TEXT" :label="$t('company')" :lstData="companyList" v-model="selectedCompany"></BaseSelect>
            </v-col>
            <v-col cols="12" lg="6" class="px-1 py-1">
              <GwFlexBox justify="end" :noWrap="true">
                  <BaseSelect outlined item-value="CODE" item-text="NAME" :label="$t('status')" :lstData="lstStatusLeft" v-model="selectedStatus"></BaseSelect>
                  <BaseButton btn_type="default" icon_type="search" :btn_text="$t('search')"      @onclick="onSearch" v-bind:disabled.sync="isProcessing" />
              </GwFlexBox>
            </v-col>
          </v-row>

          <v-row no-gutters align="center">
            <v-col cols="12" lg="6" class="px-1 py-1">
              <BaseInput :outlined="true"   :label="$t('id_name')" v-model="searchText" ></BaseInput>
            </v-col>
            <v-col cols="12" lg="6" class="px-1 py-1">
             <BaseInput :outlined="true"   :label="$t('per_id_pit_no')" v-model="sel_per_id_pit_no" ></BaseInput>
            </v-col>
          </v-row>

          <v-row no-gutters align="center">
            <v-col cols="12" lg="3">
              <BaseDatePicker  v-model="selectedInvFromDate" outlined  :label="$t('inv_from_date')" class="px-1 py-1" ></BaseDatePicker>
            </v-col>
            <v-col cols="12" lg="3" >
              <BaseDatePicker  v-model="selectedInvToDate" outlined  :label="$t('inv_to_date')" class="px-1 py-1" ></BaseDatePicker>
            </v-col>
            <v-col cols="12" lg="3">
              <BaseInput :outlined="true" class="px-1 py-1" :label="$t('inv_no_from')" v-model="selectedInvNoFrom" style="width: 100% !important" number></BaseInput>
            </v-col>
            <v-col cols="12" lg="3">
              <BaseInput :outlined="true" class="px-1 py-1" :label="$t('inv_no_to')" v-model="selectedInvNoTo" style="width: 100% !important" number></BaseInput>
            </v-col>
          </v-row>

          <BaseGridView ref="idGrid" @cellDblClick="cellDblClick"
                :editable="false" :headertype="1"
                :height="limitHeight"
                :header="header" :label-right="$t('double_click_to_show_detail')"
          ></BaseGridView>


         </v-card>
        </v-col>
        
        <v-col cols="12" :lg="search_yn ? 8 : 12" class="px-1 py-1">
          <v-card outlined tile class="h-100">
            <v-row no-gutters align="center">
              <v-col cols="12" lg="2" class="px-1 py-1">
                <GwFlexBox justify="space-between" :noWrap="true">
                    <BaseButton btn_type="icon" icon_type="hide_search_panel" :btn_text="$t('hide_search_panel')" v-if="search_yn" mdi-icon="mdi-backburger" @onclick="search_yn=!search_yn" />
                    <BaseButton btn_type="icon" icon_type="show_search_panel" :btn_text="$t('show_search_panel')"   v-else mdi-icon="mdi-forwardburger" @onclick="search_yn=!search_yn" />

                    <BaseDatePicker  v-model="data.ISSUE_DT" outlined  :label="$t('issued_date')" :readonly="data.PIT_FINALIZE_YN == 'Y' || isReadonly" :rules="validationRule.nameRules"></BaseDatePicker>
                </GwFlexBox>
              </v-col>
              <v-col cols="12" lg="2" class="px-1 py-1">
                <BaseSelect outlined item-value="CODE" item-text="NAME" :label="$t('invoice_type')" :lstData="lstInvoiceType" v-model="data.INVOICE_TYPE" :readonly="isReadonly"></BaseSelect>
              </v-col>
              <v-col cols="12" lg="2" class="px-1 py-1">
                <BaseInput :outlined="true" class="px-1 py-1"  :label="$t('voucher_no')" v-model="data.PK" style="width: 100% !important" readonly ></BaseInput>
              </v-col>
              <v-col cols="12" lg="6" class="px-1 py-1">
                <GwFlexBox justify="end" :noWrap="true">
                  <BaseButton btn_type="icon"  icon_type="add" :btn_text="$t('add')"      @onclick="onProcessConfirm('ADD_NEW', onAdd)" v-bind:disabled.sync="isDisableAdd" />
                  <BaseButton btn_type="icon"  icon_type="save" :btn_text="$t('save')"          @onclick="onProcessConfirm('SAVE', onSave)" v-bind:disabled.sync="isDisableSave"/>
                  <BaseButton btn_type="icon"  icon_type="delete" :btn_text="$t('delete')"          @onclick="onProcessConfirm('DELETE', onDelete)" v-bind:disabled.sync="isDisableDelete"/>
                  <BaseButton btn_type="icon"  icon_type="confirm" :btn_text="$t('confirm')"          @onclick="confirmFlag='CONFIRM'; onProcessConfirm('CONFIRM', onConfirm)" v-bind:disabled.sync="isDisableConfirm"/>
                  <BaseButton btn_type="icon"  icon_type="cancel" :btn_text="$t('unconfirm')"          @onclick="confirmFlag='UNCONFIRM'; onProcessConfirm('UNCONFIRM', onConfirm)" v-bind:disabled.sync="isDisableUnConfirm"/>
            
                  <BaseButton btn_type="icon"  icon_type="preview" :btn_text="$t('preview_letter')"          @onclick="onPreviewLetter" v-bind:disabled.sync="isDisablePreviewLetter"/>
                  <BaseButton btn_type="icon"  mdi-icon="mdi-file-sign" :btn_text="$t('preview_certificate')"          @onclick="onPreviewCertificate" v-bind:disabled.sync="isDisablePreviewCertificate"/>
                  
                  <!-- <BaseButton btn_type="default"  icon_type="excel" :btn_text="$t('excel')"          @onclick="onReport" v-bind:disabled.sync="isProcessing"/> -->
                </GwFlexBox>
              </v-col>
            </v-row>

            <v-row no-gutters align="center">
              <v-col cols="12" lg="2" class="px-1 py-1">
                <BaseSelect outlined null item-value="CODE" item-text="NAME" :label="$t('document_print_type')" :lstData="lstDocumentPrintType" v-model="data.DOCUMENT_PRINT_TYPE" readonly></BaseSelect>
              </v-col>
              <v-col cols="12" lg="4" class="px-1 py-1">
                <BaseSelect outlined null item-value="CODE" item-text="NAME" :label="$t('invoice_kind')" :lstData="lstInvoiceKind" v-model="data.INVOICE_KIND" :readonly="isReadonly"></BaseSelect>
              </v-col>
              <v-col cols="12" lg="2" class="px-1 py-1">
                <BaseSelect outlined null item-value="CODE" item-text="NAME" :label="$t('status')" :lstData="lstStatus" v-model="data.STATUS" readonly></BaseSelect>
              </v-col>
              <v-col cols="12" lg="2" class="px-1 py-1">
                <BaseSelect outlined null item-value="CODE" item-text="NAME" :label="$t('send_mail')" :lstData="lstYn" v-model="data.SEND_MAIL_YN" readonly></BaseSelect>
              </v-col>
              <v-col cols="12" lg="2" class="px-1 py-1">
                <BaseSelect outlined null item-value="CODE" item-text="NAME" :label="$t('sign_yn')" :lstData="lstYn" v-model="data.SIGN_YN" readonly></BaseSelect>
              </v-col>
              
            </v-row>

            <v-row no-gutters class=" px-1">
                <v-col cols="12" lg="12" class="px-1 py-1">
                  <span class="text-h6 font-weight-bold">{{ $t('i.information_of_the_income_paying_organization') }}</span>
                </v-col>
            </v-row>

            <v-row no-gutters align="center">
              <v-col cols="12" lg="6" >
                <GwFlexBox justify="end" :noWrap="false">
                  <BaseInput :outlined="true" class="px-1 py-1"  :readonly="isReadonly" :label="$t('company_name')" v-model="data.COMPANY_NAME" style="width: 100% !important" ></BaseInput>
                  <BaseInput :outlined="true" class="px-1 py-1"  :readonly="isReadonly" :label="$t('company_tax_no')" v-model="data.COMPANY_TAX_NO"  style="width: 100% !important" ></BaseInput>
                  <BaseInput :outlined="true" class="px-1 py-1"  :readonly="isReadonly"  :label="$t('company_address')" v-model="data.COMPANY_ADDRESS"  style="width: 100% !important" ></BaseInput>
                  <BaseInput :outlined="true" class="px-1 py-1"  :readonly="isReadonly"  :label="$t('company_tel_no')" v-model="data.COMPANY_TEL"  style="width: 100% !important" ></BaseInput>
                </GwFlexBox>
              </v-col>
              <v-col cols="12" lg="3">
                <GwFlexBox justify="end" :noWrap="false">
                  <BaseDatePicker class="px-1 py-1" v-model="data.INVOICE_DT" outlined  :label="$t('invoice_date')"  style="width: 100% !important" :readonly="isReadonly" :rules="validationRule.nameRules"></BaseDatePicker>
                  <BaseInput :outlined="true" class="px-1 py-1"  :label="$t('invoice_no')" v-model="data.INVOICE_NO" style="width: 100% !important" readonly ></BaseInput>
                  <BaseInput :outlined="true" class="px-1 py-1"  :label="$t('form_no')" v-model="data.FORM_NO" style="width: 100% !important" readonly ></BaseInput>
                  <BaseInput :outlined="true" class="px-1 py-1"  :label="$t('serial_no')" v-model="data.SERIAL_NO"  style="width: 100% !important" readonly ></BaseInput>
                </GwFlexBox>
              </v-col>
              <v-col cols="12" lg="3" >
                <GwFlexBox justify="end" :noWrap="false">
                  <GwFlexBox justify="end" :noWrap="true">
                    <BaseDatePicker class="px-1 py-1" v-model="data.REF_INVOICE_DT" outlined  :label="$t('ref_invoice_date')"  style="width: 100% !important" readonly ></BaseDatePicker>
                    <BaseButton btn_type="icon"  icon_type="popup" :btn_text="$t('unconfirmed_invoice')"      @onclick="unconfirmedDialog" v-bind:disabled.sync="isDisableUnconfirmed" />
                  </GwFlexBox>
                  
                  <BaseInput :outlined="true" class="px-1 py-1"  :label="$t('ref_invoice_no')" v-model="data.REF_INVOICE_NO" style="width: 100% !important" readonly ></BaseInput>
                  <BaseInput :outlined="true" class="px-1 py-1"  :label="$t('ref_form_no')" v-model="data.REF_FORM_NO" style="width: 100% !important" readonly ></BaseInput>
                  <BaseInput :outlined="true" class="px-1 py-1"  :label="$t('ref_serial_no')" v-model="data.REF_SERIAL_NO"  style="width: 100% !important" readonly></BaseInput>
                </GwFlexBox>
              </v-col>
            </v-row>


            <v-row no-gutters class=" px-1">
                <v-col cols="12" lg="12" class="px-1 py-1">
                  <span class="text-h6 font-weight-bold">{{ $t('ii.information_of_tax_payer') }}</span>
                </v-col>
            </v-row>

            <v-row no-gutters align="center">
              <v-col cols="12" lg="3" >
               <BaseInput :outlined="true"   class="px-1 py-1" :label="$t('emp_id')" mandatory v-model="data.EMP_ID"  @dblClick="onShowPopup" :readonly="data.PIT_FINALIZE_YN == 'Y' || isReadonly" :rules="validationRule.nameRules"></BaseInput>
              </v-col>
              <v-col cols="12" lg="3">
                <BaseInput :outlined="true"  class="px-1 py-1" mandatory :label="$t('full_name')" v-model="data.FULL_NAME"  :readonly="data.PIT_FINALIZE_YN == 'Y' || isReadonly" :rules="validationRule.nameRules"></BaseInput>
              </v-col>
              <v-col cols="12" lg="3" >
               <BaseInput mandatory class="px-1 py-1" v-model="data.PIT_TAX_NO" :outlined="true"  :label="$t('pit_no')"   :readonly="data.PIT_FINALIZE_YN == 'Y' || isReadonly" ></BaseInput>
              </v-col>
              <v-col cols="12" lg="3" >
               <BaseInput mandatory class="px-1 py-1" v-model="data.NATION_NM" :outlined="true"  :label="$t('nation')"   :readonly="data.PIT_FINALIZE_YN == 'Y' || isReadonly" ></BaseInput>
              </v-col>
            </v-row>

            <v-row no-gutters align="center">
              <v-col cols="12" lg="3" >
               <BaseInput :outlined="true" class="px-1 py-1"   :label="$t('tel')" mandatory v-model="data.TEL"  :readonly="/*data.PIT_FINALIZE_YN == 'Y' || */isReadonly" ></BaseInput>
              </v-col>
              <v-col cols="12" lg="3">
                <BaseInput  :outlined="true" class="px-1 py-1"   :label="$t('person_id_passport_no')" mandatory v-model="data.CITIZEN_ID"  :readonly="/*data.PIT_FINALIZE_YN == 'Y' || */ isReadonly" ></BaseInput>
              </v-col>
              <v-col cols="12" lg="3" >
                <BaseDatePicker class="px-1 py-1" v-model="data.CITIZEN_DT" outlined  :label="$t('issued_date')"  style="width: 100% !important" :readonly="/*data.PIT_FINALIZE_YN == 'Y' || */ isReadonly"  ></BaseDatePicker>
              </v-col>
              <v-col cols="12" lg="3" >
               <BaseInput mandatory class="px-1 py-1" v-model="data.CITIZEN_PLACE_NM" :outlined="true"  :label="$t('place_per_id')"  :readonly="/*data.PIT_FINALIZE_YN == 'Y' || */ isReadonly"  ></BaseInput>
              </v-col>
            </v-row>

            <v-row no-gutters align="center">
              <v-col cols="12" lg="3" >
               <BaseInput :outlined="true" class="px-1 py-1"  :label="$t('email')" mandatory v-model="data.EMAIL"  :readonly="/*data.PIT_FINALIZE_YN == 'Y' || */ isReadonly"  ></BaseInput>
              </v-col>
              <v-col cols="12" lg="9">
                <BaseInput :outlined="true" class="px-1 py-1"  :label="$t('email_cc')" mandatory v-model="data.EMAIL_CC" :readonly="isReadonly"></BaseInput>
              </v-col>
            </v-row>

            <v-row no-gutters align="center">
              <v-col cols="12" lg="9">
                <BaseInput :outlined="true" class="px-1 py-1"   :label="$t('present_address')" mandatory v-model="data.PRESENT_ADDR"  :readonly="/*data.PIT_FINALIZE_YN == 'Y' || */ isReadonly" ></BaseInput>
              </v-col>
              <v-col cols="12" lg="3" >
                <BaseSelect outlined mandatory  class="px-1 py-1" item-value="CODE" item-text="NAME" :label="$t('resident_yn')" :lstData="lstYn" v-model="data.RESIDENT_YN"  :readonly="data.PIT_FINALIZE_YN == 'Y' || isReadonly" ></BaseSelect>
              </v-col>
              
            </v-row>


            <v-row no-gutters class=" px-1">
                <v-col cols="12" lg="12" class="px-1 py-1">
                  <span class="text-h6 font-weight-bold">{{ $t('iii.information_of_personal_income_tax_with_holding') }}</span>
                </v-col>
            </v-row>

            <v-row no-gutters align="center">
              <v-col cols="12" lg="3">
                <BaseSelect outlined mandatory null  class="px-1 py-1" item-value="CODE" item-text="NAME" :label="$t('type_of_income')" :lstData="lstIncomeType" v-model="data.TYPE_OF_INCOME" :readonly="isReadonly" :rules="validationRule.selectRules"></BaseSelect>
              </v-col>
              <v-col cols="12" lg="3" >
               <BaseInput class="px-1 py-1" :outlined="true"   :label="$t('insurance')" mandatory v-model="data.FINAL_INSURANCE_AMT" number  :readonly="data.PIT_FINALIZE_YN == 'Y' || isReadonly"></BaseInput>
              </v-col>
              <v-col cols="12" lg="3" >
                <BaseInput class="px-1 py-1" mandatory v-model="data.FINAL_INCOME_AMT" :outlined="true"  :label="$t('taxable_income')" number  :readonly="data.PIT_FINALIZE_YN == 'Y' || isReadonly" ></BaseInput>
              </v-col>
              <v-col cols="12" lg="3" >
                <BaseInput class="px-1 py-1" mandatory v-model="data.FINAL_INCOME_BEFORE_TAX" :outlined="true"  :label="$t('tax_calc_income')" number :readonly="data.PIT_FINALIZE_YN == 'Y' || isReadonly" ></BaseInput>
              </v-col>
              
            </v-row>

            <v-row no-gutters align="center">
              <v-col cols="12" lg="6">
                <BaseInput :outlined="true" class="px-1 py-1"   :label="$t('time_of_payment_month')" mandatory v-model="data.MONTH_STRING"  :readonly="data.PIT_FINALIZE_YN == 'Y' || isReadonly" ></BaseInput>
              </v-col>
              <v-col cols="12" lg="3" >
               <BaseInput :outlined="true" class="px-1 py-1"  :label="$t('year')" mandatory v-model="data.YEAR"  :readonly="data.PIT_FINALIZE_YN == 'Y' || isReadonly" ></BaseInput>
              </v-col>
              <v-col cols="12" lg="3" >
                <BaseInput mandatory class="px-1 py-1" v-model="data.FINAL_INCOME_TAX" :outlined="true"  :label="$t('pit_with_held')" number :readonly="data.PIT_FINALIZE_YN == 'Y' || isReadonly" ></BaseInput>
              </v-col>
              
            </v-row>

          </v-card>
        </v-col>
        
      </v-row>
      </v-form>
      <employee-dialog ref="popupEmpId"   @closeEmployeeDialog="employeeDialog = false" @callBack="callBackEmpId" :multiSelectMode="true" ></employee-dialog>
      <RefInvoiceDialog ref="popupUnconfirmedDialog" @callback="callbackUnconfirmedDialog" :selectedCompany="selectedCompany"></RefInvoiceDialog>


      <img id="imageSign" :src="require('@/assets/images/einvoices_logo/signCertificate.png')" v-show="false">
      <img id="imageUnsign" :src="require('@/assets/images/einvoices_logo/cancelCertificate.png')" v-show="false">
      <GwLoading :visible="showLoading" />
      <ViewPDFDialog :urlPDF="urlPDF" ref="viewPdf" sFile :sFileNm="sFileNm"></ViewPDFDialog>
  </v-container>  
</template>
  
<script>
    import EmployeeDialog from '@/components/part/10/controls/hr_employee_dialog.vue';
    import RefInvoiceDialog from '@/components/part/10/31/1031200_ref_invoice_dialog.vue';
    import ViewPDFDialog from '@/components/dialog/ViewPDFDialog.vue';
    import moment from "moment";
    export default {
      layout: 'default',
      middleware: 'user',

      components: {
        'employee-dialog': EmployeeDialog,
        RefInvoiceDialog,
        ViewPDFDialog
      },

      data: () => ({
        showLoading:false,
        urlPDF:null,
        sFileNm:'invoice.pdf',
        selectedCompany: null,
        search_yn: true,
        formIsValid: undefined,

        selCompany: null,
        selectedStatus: null,

        searchText: null,
        sel_per_id_pit_no: null,

        selectedInvToDate: null,
        selectedInvFromDate: null,
        selectedInvNoTo: null,
        selectedInvNoFrom: null,
        confirmFlag: null,

        
        header: [],
        companyList:[],
        lstInvoiceType:[],
        lstInvoiceKind: [],
        lstDocumentPrintType:[],
        lstYn: [],
        lstStatusLeft:[],
        lstStatus:[],
        lstIncomeType:[],

        data:{},

        isDisableAdd:false,
        isDisableSave:false,
        isDisableDelete:false,
        isDisableConfirm:false,
        isDisableUnConfirm:false,
        isDisableUnconfirmed:true,


        dsoSearch: {
          type: 'grid',
          selpro: 'hr_sel_1031200_cert_list',
        },

        dsoCertificate:{
          type: 'control',
          selpro: 'hr_sel_1031200_certificate',
          updpro: 'hr_upd_1031200_certificate',
          elname: [
            '_rowstatus', 'PK', 'THR_EMP_PK', 'EMP_ID', 'JOIN_DT', 'LEFT_DT', 'FULL_NAME', 'NATION', 'POS_TYPE', 'JOB_TYPE', 'TEL', 'PIT_TAX_NO', 'CITIZEN_ID', 'CITIZEN_DT', 'CITIZEN_PLACE'
            , 'PERMANENT_ADDR', 'PRESENT_ADDR', 'RESIDENT_YN', 'TCO_COMPANY_PK', 'TEI_COMPANY_PK', 'YEAR', 'FROM_MONTH', 'TO_MONTH', 'MONTH_STRING', 'TYPE_OF_INCOME', 'FINAL_DEDUCT_PIT'
            , 'FINAL_INCOME_AMT', 'FINAL_INCOME_BEFORE_TAX', 'FINAL_INCOME_TAX', 'FINAL_INSURANCE_AMT', 'COMPANY_ID', 'COMPANY_NAME', 'COMPANY_TAX_NO', 'COMPANY_ADDRESS', 'COMPANY_TEL', 'COMPANY_FAX', 'COMPANY_EMAIL'
            , 'INVOICE_DT', 'INVOICE_NO', 'FORM_NO', 'SERIAL_NO', 'REF_INVOICE_DT', 'REF_INVOICE_NO', 'REF_FORM_NO', 'REF_SERIAL_NO', 'REF_INVOICE_PK', 'STATUS', 'SIGN_YN', 'SIGN_DT', 'SIGN_BY'
            , 'SEND_MAIL_YN', 'SEND_MAIL_DT', 'SEND_MAIL_BY', 'EMAIL', 'EMAIL_CC', 'ISSUE_DT', 'INVOICE_TYPE', 'INVOICE_KIND', 'DOCUMENT_TYPE', 'DOCUMENT_PRINT_TYPE', 'NATION_NM'
            , 'POS_TYPE_NM', 'JOB_TYPE_NM', 'CITIZEN_PLACE_NM', 'PIT_FINALIZE_YN', 'THR_PIT_TEMPLATE_PK', 'THR_PIT_TEMPLATE_DETAIL_PK', 'LETTER_TEMPLATE_PK', 'LETTER_TEMPLATE_DETAIL_PK'
          ]
        },

        dsoGetInvoiceTemplate:{
          type: 'process',
          updpro: 'hr_pro_1031200_get_template',
        },

        dsoConfirm:{
          type: 'process',
          updpro: 'hr_pro_1031200_cert_confirm',
        },

        dsoGetPreviewTemplate:{
          type: 'process',
          updpro: 'hr_pro_1031200_get_template_d',
        },

      }),

      watch: {
        selectedCompany: function(value){
          this.prepareCommonData();
        },
        'data.DOCUMENT_PRINT_TYPE' : function(){
          this.getInvoiceTemplate();
        },
        'data.INVOICE_KIND' : function(){
          this.getInvoiceTemplate();
        },
        'data.INVOICE_TYPE' : function(value){
          this.isDisableUnconfirmed = true;
          if(value == "02") {
            this.isDisableUnconfirmed = false;
          } else {
            try {
              this.data.REF_INVOICE_DT = null;
              this.data.REF_INVOICE_NO = null;
              this.data.REF_FORM_NO = null;
              this.data.REF_SERIAL_NO = null;
              this.data.REF_INVOICE_PK = null;
            } catch {}
          }
        },
        'data.FINAL_INCOME_TAX' :function(data) {
          if(data > 0 ) {
            this.data.DOCUMENT_PRINT_TYPE = '01';
          } else {
            this.data.DOCUMENT_PRINT_TYPE = '02';
          }
        }
      },

      beforeMount(){
        
      },

      async created() {
        this.initOject();

        
        this.companyList = await this._getCompanyByUser(this.user.PK);
      },

      computed: {
        user: function () {
          return this.$store.getters["auth/user"];
        },
        limitHeight() {
          return this.windowHeight * 2 / 3 < 400 ? 400 : this.windowHeight * 2 / 3;
        },
        isReadonly(){
          let lstStatusAllow = ['00', '20'];//save // unconfirm //cancel
          return !(lstStatusAllow.includes(this.data.STATUS) && this.data.SIGN_YN == "N" );
        },
        isDisablePreviewLetter() {
          return !(this.data && this.data.LETTER_TEMPLATE_DETAIL_PK);
        },
        isDisablePreviewCertificate() {
          return !(this.data && this.data.THR_PIT_TEMPLATE_DETAIL_PK);
        },

        templateCertificatePK(){

        },

        templateLetterPK(){

        },

      },

      methods: {
        initOject(){
          this.data = this._initObject(this.dsoCertificate.elname);
          this.data.PK = null;
          this.data.STATUS = '00' //save
          this.data.SIGN_YN = 'N';
          this.data.SEND_MAIL_YN = 'N';
          this.data.INVOICE_TYPE = '01'
          this.data.ISSUE_DT = moment().format('YYYYMMDD');
          this.data.PIT_FINALIZE_YN = "N";
          this.data.TCO_COMPANY_PK = this.user.TCO_COMPANY_PK ? this.user.TCO_COMPANY_PK  : this.selectedCompany;

          this.showButton();
        },

        async prepareCommonData() {
          let parentCodes = ["HR0309", "HR0310", "HR0311", "HR0312", "HR0313", "HR0314", "HR0315"];
          let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompany  );

          this.lstDocumentPrintType = listCommonCode[1];
          this.lstInvoiceKind = listCommonCode[2];
          this.lstInvoiceType = listCommonCode[3];
          this.lstStatus = listCommonCode[4];
          this.lstIncomeType = listCommonCode[6];

          this.lstStatusLeft = [
            {CODE: 'ALL', NAME: this.$t("select_all")}
            ,...this.lstStatus
          ];

          this.lstYn = [
            { CODE: 'Y', NAME: this.$t("yes")} ,
            { CODE: 'N', NAME: this.$t("no")} ,
          ];

          this.selectedStatus = '00';


          this.header = [
            { title: ("_PK"),                 field: "PK",                editable: false,       hidden:true,           type: "" },
            //{ title: ("check"),               field: "CHECK_YN",          editable: true,                               type: "checkbox",  width:100, fixed: true },
            { title: ("serial_no"),           field: "SERIAL_NO",         editable: true,                               type: "",          width:100, fixed: true, cellClassName: this.cellClassName },
            { title: ("inv_date"),            field: "INVOICE_DT",          editable: true,                               type: "date",          width:100, cellClassName: this.cellClassName},
            { title: ("inv_no"),              field: "INVOICE_NO",            editable: true,                               type: "",          width:100, cellClassName: this.cellClassName },
            { title: ("emp_id"),              field: "EMP_ID",            editable: true,                               type: "",          width:150 , cellClassName: this.cellClassName},
            { title: ("full_name"),           field: "FULL_NAME",         editable: true,                               type: "",          width:200 },
            { title: ("pit_no"),              field: "PIT_TAX_NO",            editable: true,                               type: "",          width:150 , cellClassName: this.cellClassName},
            { title: ("person_id"),           field: "CITIZEN_ID",         editable: true,                               type: "",          width:150 , cellClassName: this.cellClassName},
            { title: ("status"), field: "STATUS", editable: false, type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.lstStatus} , cellClassName: this.cellClassName},
          ];
        },

        cellClassName  (row, columnfield, value,rowdata) {
          if( rowdata.STATUS == '40') { //CANCEL
              return "cell1031200UnSigned";
          }
          if(rowdata.STATUS == '50') { //SIGNED
              return "cell1031200Signed";
          }
        },

        getParameters(){
          let para = [this.selectedCompany, this.selectedStatus, this.searchText, this.sel_per_id_pit_no, this.selectedInvFromDate, this.selectedInvToDate, this.selectedInvNoFrom, this.selectedInvNoTo];
          return para;
        },
       
        async onSearch() {
          this.dsoSearch.para = this.getParameters();
          this.$refs.idGrid.onSearch(this.dsoSearch);
        },

        async cellDblClick(data) {
          this.dsoCertificate.para = [data.data.PK];
          await this.getInvoice();
        },

        async getInvoice(){
          const result = await this._dsoCall(this.dsoCertificate, 'select', false)
          if(result) {
            this.data = result;
            this.showButton();
          } 
        },

        async getInvoiceTemplate(){
          if(this.data.DOCUMENT_PRINT_TYPE && this.data.INVOICE_KIND && (this.data.STATUS == '00' || this.data.STATUS == '20' )) { //save hoặc unconfirm thi cho get lai template
            this.dsoGetInvoiceTemplate.para = [this.data.TCO_COMPANY_PK, this.data.DOCUMENT_PRINT_TYPE, this.data.INVOICE_KIND];

            const result = await this._dsoCall(this.dsoGetInvoiceTemplate, 'process', false);
            if(result?.length > 0) {
              let temp = result[0];
              this.data.FORM_NO = temp.FORM_NO;
              this.data.SERIAL_NO = temp.SERIAL_NO;
              this.data.COMPANY_NAME = temp.COMPANY_NAME;
              this.data.COMPANY_TAX_NO = temp.COMPANY_TAX_NO;
              this.data.COMPANY_TEL = temp.COMPANY_TEL;
              this.data.COMPANY_ADDRESS = temp.COMPANY_ADDRESS;
              this.data.COMPANY_FAX = temp.COMPANY_FAX;
              this.data.COMPANY_EMAIL = temp.COMPANY_EMAIL;
              this.data.THR_PIT_TEMPLATE_PK = temp.THR_PIT_TEMPLATE_PK;
              this.data.THR_PIT_TEMPLATE_DETAIL_PK = temp.THR_PIT_TEMPLATE_DETAIL_PK;
              this.data.LETTER_TEMPLATE_PK = temp.LETTER_TEMPLATE_PK;
              this.data.LETTER_TEMPLATE_DETAIL_PK = temp.LETTER_TEMPLATE_DETAIL_PK;
            } else {
              this.data.FORM_NO = null;
              this.data.SERIAL_NO = null;
              this.data.COMPANY_NAME = null;
              this.data.COMPANY_TAX_NO = null;
              this.data.COMPANY_TEL = null;
              this.data.COMPANY_ADDRESS = null;
              this.data.COMPANY_FAX = null;
              this.data.COMPANY_EMAIL = null;
              this.data.THR_PIT_TEMPLATE_PK = null;
              this.data.THR_PIT_TEMPLATE_DETAIL_PK = null;
              this.data.LETTER_TEMPLATE_PK = null;
              this.data.LETTER_TEMPLATE_DETAIL_PK = null;
            }
          }
        },

        onAdd() {
          this.initOject();
        },

        async onSave() {
          if(this.data) {
            if(this.validateData()) {
              if(this.data.PK != null) {
                this.data._rowstatus = 'u';
              } else {
                this.data._rowstatus = 'i';
              }

              this.formIsValid = true;

              this.dsoCertificate.para = [this.data.PK];
              this.dsoCertificate.data = this.data;

              const result = await this._dsoCall(this.dsoCertificate, 'update', true)
              if(result) {
                this.data = result;
                this.showButton();
                this.onSearch();
              }
            }
          }
        },

        validateData(){
          let isValid = true;
          this.$refs.entryForm.validate();

          if( Number(this.data.INVOICE_DT) > Number(moment().format('YYYYMMDD')) ) {
            this.showNotification("danger", this.$t("invoice_date_cannot_be_larger_then_current_date"), '');

            isValid = false;
          } 

          if(this.isNullOrEmpty(this.data?.INVOICE_DT) ) {
            this.showNotification("danger", this.$t("invoice_date_cannot_be_blank"), '');

            isValid = false;
          } 

          if( this.isNullOrEmpty(this.data?.EMP_ID) || this.isNullOrEmpty(this.data?.FULL_NAME)  ) {
            this.showNotification("danger", this.$t("employee_cannot_be_blank"), '');

            isValid = false;
          }

          if(this.isNullOrEmpty(this.data?.TYPE_OF_INCOME) ) {
            this.showNotification("danger", this.$t("type_of_income_cannot_be_blank"), '');

            isValid = false;
          } 

          return isValid;
        },

        async onDelete() {
          this.data._rowstatus ='d';
          this.dsoCertificate.para = [this.data.PK];
          this.dsoCertificate.data = this.data;

          const result = await this._dsoCall(this.dsoCertificate, 'update', true)
          if(result) {
            this.initOject();
            this.onSearch();
          }
        },

        async onConfirm() {
          this.dsoConfirm.para = [this.data.PK, this.confirmFlag];
          const result = await this._dsoCall(this.dsoConfirm, 'process', true);

          if(result) {
            this.dsoCertificate.para = [this.data.PK];
            await this.getInvoice();
          }
        },

        unconfirmedDialog(){
          this.$refs.popupUnconfirmedDialog.dialogIsShow = true;
        },

        callbackUnconfirmedDialog(data){
          if(data.EMP_ID != this.data.EMP_ID) {
            this.showNotification("danger", this.$t("reference_invoice_does_not_match_employee"), '');
            return;
          }


          this.data.REF_INVOICE_DT = data.INVOICE_DT ;
          this.data.REF_INVOICE_NO =  data.INVOICE_NO ;
          this.data.REF_FORM_NO =  data.FORM_NO ;
          this.data.REF_SERIAL_NO =  data.SERIAL_NO ;
          this.data.REF_INVOICE_PK =  data.PK ;
            
        },

        async onCancel() {

        },

        async onReport() {

        },

        async onPreviewLetter() {
          if(this.data && this.data.LETTER_TEMPLATE_DETAIL_PK) {
            this.sFileNm = `${this.data.EMP_ID}_${this.data.YEAR}_letter.pdf`;
            this.dsoGetPreviewTemplate.para = [this.data.LETTER_TEMPLATE_DETAIL_PK];
            const result = await this._dsoCall(this.dsoGetPreviewTemplate, 'process', false);

            try {
              this.onPreviewFillData(result[0], '02');
            } catch (e) {
              console.log(e.message)
            }
          } else {
            this.showNotification("warning", this.$t("template_not_found"), '');
          }
        },

        async onPreviewCertificate() {
          if(this.data && this.data.THR_PIT_TEMPLATE_DETAIL_PK) {
            this.sFileNm = `${this.data.EMP_ID}_${this.data.YEAR}_certificate.pdf`;
            this.dsoGetPreviewTemplate.para = [this.data.THR_PIT_TEMPLATE_DETAIL_PK];
            const result = await this._dsoCall(this.dsoGetPreviewTemplate, 'process', false);

            try {
              this.onPreviewFillData(result[0], '01');
            } catch (e) {
              console.log(e.message)
            }
          } else {
            this.showNotification("warning", this.$t("template_not_found"), '');
          }
        },


        async onPreviewFillData(template, documentType){
          this.showLoading = true;
          this.isProcessing = true;
          try {

            let p_param = [this.data.PK, documentType];
            let report_path = template.FILE_PATH_TEMPLATE;
            let report_name = documentType == "01" ? "certificate.pdf" : "letter.pdf";

            let dso = {type: 'grid', selpro: 'hr_pro_1031200_preview_sign', para:  [...p_param] };
            let datas = await this._dsoCall(dso, 'select', false);
            datas = datas[0];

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

              exceljs.insertRange(this, template.TEMPLATE_RANGE, datas);

              if (datas.SIGN_YN == "Y") {
                let signIcon = this.getBase64Image( document.getElementById("imageSign") );
                let signImageId = exceljs.insertImageBase64(this, signIcon);

                try {
                  let signPos = template.TEMPLATE_SIGN_POS.split(";");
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
                  let signPos = template.TEMPLATE_CANCEL_POS.split(";");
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
          } catch(e) { 
            console.log(e.message)
          } finally {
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
        
        async onShowPopup() {
          // this.workingDataRow = data;
          this.$refs.popupEmpId.dialogIsShow = true;
        },

        callBackEmpId(data) {},

        isNullOrEmpty(str) {
          return str == null || str == "";
        },

        showButton(){
          if(this.data?.PK == null) {
            this.isDisableAdd = false;
            this.isDisableSave = false; 
            this.isDisableDelete = true;
            this.isDisableConfirm = true;
            this.isDisableUnConfirm = true;
          } else {
            if(this.data.STATUS == "00") { //save
              this.isDisableAdd = false;
              this.isDisableSave = false; 
              this.isDisableDelete = false;
              this.isDisableConfirm = false;
              this.isDisableUnConfirm = true;
            }

            if(this.data.STATUS == "10") { // confirm
              this.isDisableAdd = false;
              this.isDisableSave = true; 
              this.isDisableDelete = true;
              this.isDisableConfirm = true;
              this.isDisableUnConfirm = false;
            }

            if(this.data.STATUS == "20") {// unconfirm
              this.isDisableAdd = false;
              this.isDisableSave = false; 
              this.isDisableDelete = false;
              this.isDisableConfirm = false;
              this.isDisableUnConfirm = true;
            }

            if(this.data.STATUS == "50") { //signed
              this.isDisableAdd = false;
              this.isDisableSave = true; 
              this.isDisableDelete = true;
              this.isDisableConfirm = true;
              this.isDisableUnConfirm = true;
            }
          }
        }

      },

    }

</script>
<style scoped>
    div[readonly="readonly"] :deep() div.v-input__slot {
        background-color: rgb(255, 255, 255) !important;
    }

    .cell1031200Signed{
        background-color: #bbfcd1;
    }
    .cell1031200UnSigned{
        background-color: #e3e6e4;
    }
</style>

<style>
    .cell1031200Signed{
        background-color: #bbfcd1;
    }
    .cell1031200UnSigned{
        background-color: #e3e6e4;
    }
</style>
