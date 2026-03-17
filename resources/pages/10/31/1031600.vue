<template>
    <v-container fluid class="px-0 pt-0 font-weight-bold" v-resize="onResize" >
       <v-row no-gutters class="py-2">
          <v-col cols="12" lg="12" class="px-1" v-show="search_yn">
              <v-row no-gutters class="py-1 px-1">
                  <v-col cols="12" lg="3" class="px-1 py-1">
                    <BaseInput :outlined="true"   :label="$t('company')" v-model="selCompany" ></BaseInput>
                  </v-col>
                  <v-col cols="12" lg="3" class="px-1 py-1">
                    <v-row no-gutters>
                      <v-col cols="12" lg="6" class="px-1 ">
                        <BaseDatePicker  v-model="selectedIssuedTo_Date" outlined  :label="$t('issued_to_date')"  ></BaseDatePicker>
                      </v-col>
                      <v-col cols="12" lg="6" class="px-1 ">
                        <BaseDatePicker  v-model="selectedIssuedFrom_Date" outlined  :label="$t('issued_from_date')"  ></BaseDatePicker>
                      </v-col>
                    </v-row>
                  </v-col>
                  <v-col cols="12" lg="2" class="px-1 py-1">
                    <BaseSelect outlined item-value="CODE" item-text="NAME" :label="$t('invoice_status')" :lstData="LstInv_Status" v-model="selInv_Status"></BaseSelect>
                  </v-col>
                  <v-col cols="12" lg="2" class="px-1 py-1">
                    <BaseSelect outlined item-value="CODE" item-text="NAME" :label="$t('invoice_type')" :lstData="LstInv_Type" v-model="selInv_Type"></BaseSelect>
                  </v-col>
                  <v-col cols="12" lg="2" class="px-1 py-1">
                    <BaseInput :outlined="true"   :label="$t('serial_no')" v-model="selSerial_No" ></BaseInput>
                  </v-col>
              </v-row>

              <v-row no-gutters class="py-1 px-1">
                  <v-col cols="12" lg="3" class="px-1 py-1">
                    <BaseInput :outlined="true"   :label="$t('emp_id')" v-model="selEmp_Id" ></BaseInput>
                  </v-col>
                  <v-col cols="12" lg="3" class="px-1 py-1">
                    <v-row no-gutters>
                      <v-col cols="12" lg="6" class="px-1 " >
                        <BaseDatePicker  v-model="selectedInvTo_Date" outlined  :label="$t('invoice_to_date')"  ></BaseDatePicker>
                      </v-col>
                      <v-col cols="12" lg="6" class="px-1 ">
                        <BaseDatePicker  v-model="selectedInvFrom_Date" outlined  :label="$t('invoice_from_date')"  ></BaseDatePicker>
                      </v-col>
                    </v-row>
                  </v-col>
                  <v-col cols="12" lg="2" class="px-1 py-1">
                    <BaseSelect outlined item-value="CODE" item-text="NAME"   :label="$t('document_type')" :lstData="LstDoc_Type" v-model="selDoc_Type" ></BaseSelect>
                  </v-col>
                  <v-col cols="12" lg="3" class="px-1 py-1">
                    <v-row no-gutters>
                      <v-col cols="12" lg="6" class="px-1 ">
                        <BaseDatePicker  v-model="selectedInvNoTo_Date" outlined  :label="$t('invoice_no_to_date')"  ></BaseDatePicker>
                      </v-col>
                      <v-col cols="12" lg="6" class="px-1 ">
                        <BaseDatePicker  v-model="selectedInvNoFrom_Date" outlined  :label="$t('invoice_no_from_date')"  ></BaseDatePicker>
                      </v-col>
                    </v-row>
                  </v-col>
              </v-row>
              <v-row no-gutters class="py-1 px-1 ">
                <v-spacer></v-spacer>
                <v-col cols="12" lg="6" class="py-1 px-1">
                  <v-row no-gutters>
                      <v-spacer></v-spacer>
                      <BaseButton btn_type="default" icon_type="search" :btn_text="$t('search')"      @onclick="onSearch" v-bind:disabled.sync="isProcessing" />
                      <BaseButton btn_type="default"  :btn_text="$t('preview_cer')"          @onclick="onPreview_Cer" v-bind:disabled.sync="isProcessing"/>
                      <BaseButton btn_type="default"  :btn_text="$t('preview_letter')"    @onclick="onPreview_Letter" v-bind:disabled.sync="isProcessing" />
                      <BaseButton btn_type="default"  :btn_text="$t('send_mail')"    @onclick="onSend_Mail" v-bind:disabled.sync="isProcessing" />
                  </v-row>
              </v-col>
              </v-row> 
            <v-row no-gutters>
                <BaseGridView ref="idGrid"
                :editable="false" :headertype="1"
                :height="limitHeight"
                :header="header"
                ></BaseGridView>
            </v-row>
          </v-col>
        
       </v-row>
    </v-container>  
  </template>
  
  <script>
     
      export default {
          layout: 'default',
          middleware: 'user',
  
          components: {
          },
  
          data: () => ({
            selectedCompany:null,
            search_yn: true,
            selCompany:null,
            selectedIssuedTo_Date:null,
            selectedIssuedFrom_Date:null,
            selInv_Status:null,
            selInv_Type:null,
            selSerial_No:null,
            selEmp_Id:null,
            selectedInvTo_Date:null,
            selectedInvFrom_Date:null,
            selDoc_Type:null,
            selectedInvNoTo_Date:null,
            selectedInvNoFrom_Date:null,

            LstInv_Status:[],
            LstInv_Type:[],
            LstDoc_Type:[],
            header:[],
            header1:[]
          }),
  
          watch:{
              
          },
  
          created() {
              this.createHeader();
             
          },
  
          computed:
          {
              user: function () {
                  return this.$store.getters["auth/user"];
              },
              limitHeight() { return this.windowHeight*2/3 < 400 ? 400 : this.windowHeight*2/3; },
          },
  
          methods: {
              async createHeader() {
                  this.prepareCommonData();
              },
              async prepareCommonData(){
                  this.orgchanged();
              },
            async orgchanged(org_pk, org){
                //    if( this.selectedCompany != org["TCO_COMPANY_PK"] ) {
                //    this.selectedCompany = org["TCO_COMPANY_PK"];
                      
                      
                this.header = [
                { title: ("_PK"),                       field: "PK",                editable: false,       hidden:true,           type: "" },
                { title: ("check"),                     field: "CHEK_YN",           editable: true,                               type: "checkbox",  width:100 },
                { title: ("serial_no"),                 field: "SERIAL_NO",         editable: true,                               type: "",          width:150 },
                { title: ("inv_date"),                  field: "INV_DATE",          editable: true,                               type: "",          width:150 },
                { title: ("inv_no"),                    field: "INV_NO",            editable: true,                               type: "",          width:150 },
                { title: ("emp_id"),                    field: "EMP_ID",            editable: true,                               type: "",          width:150 },
                { title: ("full_name"),                 field: "FULL_NAME",         editable: true,                               type: "",          width:150 },
                { title: ("pit_no"),                    field: "PIT_NO",            editable: true,                               type: "",          width:150 },
                { title: ("nation"),                    field: "NATION",            editable: true,                               type: "",          width:150 },
                { title: ("resident_yn"),               field: "RESIDENT_YN",       editable: true,                               type: "",          width:150 },
                { title: ("tel"),                       field: "TEL",               editable: true,                               type: "",          width:150 },
                { title: ("person_id"),                 field: "PERSON_ID",         editable: true,                               type: "",          width:150 },
                { title: ("issued_date"),               field: "ISSUED_DT",         editable: true,                               type: "",          width:150 },
                { title: ("place_per_id"),              field: "PLACE_PER_ID",      editable: true,                               type: "",          width:150 },
                { title: ("passport_no"),               field: "PASSPORT_NO",       editable: true,                               type: "",          width:150 },
                { title: ("issued_date"),               field: "ISSUED_DT1",        editable: true,                               type: "",          width:150 },
                { title: ("passport_place"),            field: "PASSPORT_PLACE",    editable: true,                               type: "",          width:200 },
                { title: ("present_address"),           field: "PRE_ADDR",          editable: true,                               type: "",          width:200 },
                { title: ("email"),                     field: "EMAIL",             editable: true,                               type: "",          width:150 },
                { title: ("email_cc"),                  field: "EMAIL_CC",          editable: true,                               type: "",          width:150 },
                { title: ("type_of_income"),            field: "TYPE_OF_INCOME",    editable: true,                               type: "",          width:200 },
                { title: ("inssurance_premium"),        field: "INS_PRE",           editable: true,                               type: "",          width:200 },
                { title: ("deduction"),                 field: "DEDUCTION",         editable: true,                               type: "",          width:150 },
                { title: ("pit_deduction"),             field: "PIT_DEDUCTION",     editable: true,                               type: "",          width:150 },
                { title: ("time_of_payment"),           field: "TIME_PAY",          editable: true,                               type: "",          width:200 },
                { title: ("total_taxable_income"),      field: "TOTAL_TAX_INC",     editable: true,                               type: "",          width:200 },
                { title: ("total_accessable"),          field: "TOTAL_ACCES",       editable: true,                               type: "",          width:200 },
                { title: ("final_pit"),                 field: "FINAL_PIT",         editable: true,                               type: "",          width:150 },
                { title: ("issued_date"),               field: "ISSUED_DT2",        editable: true,                               type: "",          width:150 },
                { title: ("invoice_type"),              field: "INV_TYPE",          editable: true,                               type: "",          width:150 },
                { title: ("document_type"),             field: "DOC_TYPE",          editable: true,                               type: "",          width:150 },
                { title: ("contract_no"),               field: "CONTRACT_NO",       editable: true,                               type: "",          width:150 },
                { title: ("contract_date"),             field: "CONTRACT_DT",       editable: true,                               type: "",          width:150 },
                { title: ("status"),                    field: "STATUS",            editable: true,                               type: "",          width:150 },
                { title: ("send_mail_yn"),              field: "SEND_MAIL_YN",      editable: true,                               type: "checkbox",  width:150 },
                { title: ("sign_by"),                   field: "SIGN_BY",           editable: true,                               type: "",          width:150 },
                { title: ("sign_date"),                 field: "SIGN_DATE",         editable: true,                               type: "",          width:150 },
                { title: ("trade_code"),                field: "TRADE_CODE",        editable: true,                               type: "",          width:150 },
                { title: ("cqt_code"),                  field: "CQT_CODE",          editable: true,                               type: "",          width:150 },
                { title: ("cqt_error_code"),            field: "CQT_ERR_CODE",      editable: true,                               type: "",          width:200 },
                { title: ("cqt_notification"),          field: "CQT_NOTIFICATION",  editable: true,                               type: "",          width:200 },

                ];

                    
                    
              }, 
              async onSearch()
              {

              },

              async onPreview_Cer()
              {

              },

              async onPreview_Letter()
              {

              },

              async onSend_Mail()
              {

              },

              async onConfirm()
              {

              },

              async onCancel()
              {

              },

              async onReport()
              {

              },
              
              async onPreview()
              {

              },
            
        },
              
    }
  
  </script>
  <style scoped>
      div[null] :deep() div.v-input__slot {
          background-color: rgb(236, 231, 231) !important;
      }
      div[readonly="readonly"] :deep() div.v-input__slot {
          background-color: rgb(236, 231, 231) !important;
      }
  </style>
  