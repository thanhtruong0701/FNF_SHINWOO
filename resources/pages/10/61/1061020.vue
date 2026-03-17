<template>
    <v-container fluid class="px-0 pt-0">   
        <v-row no-gutters  align="center" justify="center">
            <v-col cols="3">
                <v-row no-gutters>
                    <v-col cols="6" class="px-1 py-1">
                        <BaseDatePicker v-model="dtFromDate" month null :label="$t('From_Dt')" :outlined="true"></BaseDatePicker>
                    </v-col>
                    <v-col cols="6" class="px-1 py-1">
                        <BaseDatePicker v-model="dtToDate" month null :label="$t('To_Dt')" :outlined="true"></BaseDatePicker>
                    </v-col>
                </v-row>
            </v-col>
            <v-col cols="3" class="px-1 py-1">
                <BaseDatePicker v-model="Register_Dt" month null :label="$t('Register_Dt')" :outlined="true"></BaseDatePicker>
            </v-col>
            <v-col cols="4" lg="4" class="px-1 py-1">
              <v-row no-gutters>
                <v-spacer></v-spacer>
                  <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch')" />
                  
                  <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onClickButton('btnSave')" />
                  <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onClickButton('btnDelete')" />
                  <BaseButton icon_type="resend" :btn_text="$t('resend')" :disabled="isProcessing" @onclick="onClickButton('btnSendMail')" />
              </v-row>
            </v-col>
        </v-row>
        <BaseGridView ref='idGrid' :headertype="1"
                    :editable="true" :multiselect='true'
                    :height="limitHeight"
                    :header="header1">
        </BaseGridView>
    </v-container>  
  </template> 
              
  <script>
  
      import 'sweetalert2/src/sweetalert2.scss'
      import moment from "moment";
  
    export default {
      layout: 'default',
      middleware: 'user',
  
      components: { 
      },
  
      data: () => ({
        selectedCompany: [],
        dtFromDate:null,
        dtToDate:null,
        Register_Dt:null,
        header1:[]     
      }),
  
      computed:
      {
        user: function()
        {
            return this.$store.getters["auth/user"];
        },
        limitHeight() { return this.windowHeight - 150 },
       
      },
  
      created() {
        this.prepareCommonData();
        this.createdHeader();
      },
     methods: {
  
          
        async prepareCommonData(){
            this.companyList = await this._getCompanyByUser(this.user.PK);
          },

          async createdHeader(){
            this.header1=
            [
              { title: ("PK")                 , field:"PK"                     , editable: false  , type: "", width:0, visible: false },
              { title: ("Thr_Emp_Pk")         , field:"THR_EMP_PK"             , editable: false  , type: "", width:0, visible: false },
              { title: ("Organization")       , field:"ORG_NM"                 , editable: false  , type: ""                          },
              { title: ("Work_Group")         , field:"WORK_GRP"               , editable: false  , type: "", width:0, visible: false },
              { title: ("Emp_ID")             , field:"EMP_ID"                 , editable: false  , type: ""                          },
              { title: ("Full_Name")          , field:"FULL_NM"                , editable: false  , type: ""                          },
              { title: ("Work_Shift")         , field:"WORK_SHIFT"             , editable: false  , type: "", width:0, visible: false },
              { title: ("Remain Ale")         , field:"REMAIN_ALE"             , editable: false  , type: ""                          },
              { title: ("Absence_Type")       , field:"ABSENCE_TYPE"           , editable: true   , type: "list"                      },
              { title: ("Absence_Date")       , field:"ABSENCE_DATE"           , editable: false  , type: "date"                      },
              { title: ("Absence_Time")       , field:"ABSENCE_TIME"           , editable: true   , type: "text"                      },
              { title: ("Reason_Of_Absence")  , field:"REASON_OF_AB"           , editable: false  , type: "text"                      },
              { title: ("Approval_L1_Status") , field:"APP_L1_STATUS"          , editable: false  , type: "", width:0, visible: false },
              { title: ("Approval_L1")        , field:"APP_L1"                 , editable: false  , type: "", width:0, visible: false },
              { title: ("Approval_L2_Status") , field:"APP_L2_STATUS"          , editable: false  , type: "", width:0, visible: false },
              { title: ("Approval_L1")        , field:"APP_L2"                 , editable: false  , type: "", width:0, visible: false },
              { title: ("Approval_L1_code")   , field:"APP_L1_CODE"            , editable: false  , type: "", width:0, visible: false },
              { title: ("APPROVAL_L1_PK")     , field:"APPROVAL_L1_PK"         , editable: false  , type: "", width:0, visible: false },
              { title: ("Approval_L2_code")   , field:"APP_L2_CODE"            , editable: false  , type: "", width:0, visible: false },
              { title: ("APPROVAL_L2_PK")     , field:"APPROVAL_L2_PK"         , editable: true   , type: "", width:0, visible: false },
              { title: ("PROCESS_YN")         , field:"PROCESS_YN"             , editable: false  , type: "", width:0, visible: false },
              { title: ("GA_EMP_PK")          , field:"GA_EMP_PK"              , editable: false  , type: "", width:0, visible: false },
              { title: ("NATION")             , field:"NATION_"                , editable: false  , type: "", width:0, visible: false },
              { title: ("DAY_TYPE")           , field:"DAY TYPE"               , editable: false  , type: "text"                      },
              { title: ("Send_Email(Y/N)")    , field:"SEND_MAIL"              , editable: false  , type: "text"                      },
              { title: ("Send_Note")          , field:"SEND_NOTE"              , editable: false  , type: "text"                      },
              { title: ("Send_Time")          , field:"SEND_TIME"              , editable: false  , type: "text"                      },
              { title: ("From")               , field:"FROM_"                  , editable: false  , type: "", width:0, visible: false },
              { title: ("TO_")                , field:"TO_"                    , editable: false  , type: "", width:0, visible: false },
            ]
          },
          
          async onSearch()
          {
              
          },

          async onSave()
          {
              
          },

          async onDelete()
          {
              
          },
  
              
    },
  } 
  
  
    
  </script>