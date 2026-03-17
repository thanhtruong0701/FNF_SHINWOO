<template>
    <v-container fluid class="px-0 pt-0 font-weight-bold">
        <v-row no-gutters>
        <v-card width="1200" >
                        <v-card-title class="primary-gradient white--text py-1">
                        <v-spacer></v-spacer>
                        <span style="font-size: 16px;">{{emdId}} {{username}}</span>
                        <BaseButton icon_type="popup" btn_type="icon" icon_color="white" :disabled="isProcessing" :btn_text="$t('employee')" @onclick="onSelectEmployee"/>
                        <v-spacer></v-spacer>
                        </v-card-title>
                        <v-divider ></v-divider>
        </v-card>
        </v-row>
        <v-row no-gutters >
            <v-spacer></v-spacer>
            <v-col cols="4" class="px-1 py-1">
                <BaseDatePicker null v-model="dtWorkdt" outlined :label="$t('Work_Date')"/>
            </v-col>
            <v-col cols="6" lg="5" class="px-1 py-1">
                <v-row no-gutters>
                    <v-spacer></v-spacer>
                    <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch')" />
                    <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onClickButton('btnSave')" />
                    <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onClickButton('btndelete')" />
                    <BaseButton icon_type="resend" :btn_text="$t('resend')" :disabled="isProcessing" @onclick="onClickButton('btnresend')" />
                    <BaseButton icon_type="view" :btn_text="$t('viewhistory')" :disabled="isProcessing" @onclick="onClickButton('btnview')" />
                    
                </v-row>
            </v-col>
        </v-row>
        <BaseGridView ref='idGrid' :headertype="1"
                    :editable="true" :multiselect='true'
                    :height="limitHeight"
                    :header="header1">
        </BaseGridView>
        <v-row align="center" justify="center" >
    <v-col cols="12" align="center">
        <v-card width="1200">
        <!-- <v-card-title class="primary-gradient white--text py-1">
        <v-spacer></v-spacer>
            <span class="px-1 py-1">{{ $t('task_detail') }}</span>
            <v-divider></v-divider>
            <span class="px-1 py-1">{{ $t('approver_details') }}</span>
        <v-spacer></v-spacer>
        </v-card-title> -->
     
        </v-card>
        <v-row no-gutters>
            <v-col cols="12" lg="6" class="px-2 py-2 " > 
                <BaseTextarea :outlined="true" :label="$t('task details')" rows="5" v-model="task_details" no-resize>  </BaseTextarea>
            </v-col>
            <v-divider></v-divider>
            <v-col cols="12" lg="6" class="px-2 py-2 " > 
                <BaseTextarea :outlined="true" :label="$t('approver respons')" rows="5" v-model="Approver" no-resize> </BaseTextarea>
            </v-col>
        </v-row>
    </v-col>
</v-row>
    <employee-dialog ref="employeeDialog" @closeEmployeeDialog="employeeDialog = false" @callBack="onAdd"></employee-dialog>
        
    </v-container>  
</template>

<script>
    import HRBasicGrid from '@/components/part/10/controls/hr_grid.vue';
    import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';
    import EmployeeDialog from '../../../components/dialog/EmployeeDialog.vue';
    import 'sweetalert2/src/sweetalert2.scss'
    export default {
    layout: 'default',
    middleware: 'user',

    components: {
        'hr-grid': HRBasicGrid,
        'hr-basic-filter': HRBasicFilter,
        'employee-dialog': EmployeeDialog,
    },

    data: () => ({
    dtWorkdt:null,
    selectedCompany:[],
    task_details:'',
    Approver:'',
    employeeDialog:'false',
    emdId:'',
    username:'',
    header1:[],
   
    }),

    created(){
        this.prepareCommonData();
        this.createdHeader();
        this.getUser();
    },

    computed:
    {
        user: function () {
        return this.$store.getters["auth/user"];
        },
        limitHeight() { return this.windowHeight - 370 },
     },

   
    methods: {
        
        async getUser()
        {
            this.emdId = this.user.EMP_ID;
            this.username = this.user.USER_NAME;
        },

        async prepareCommonData(){
            this.companyList = await this._getCompanyByUser(this.user.PK);
        },

        async createdHeader(){
                
                this.header1=
                [
                    { title: ("PK")                 , field:"PK"                     , editable: false  , type: "", width:0, visible: false },
                    { title: ("THR_EMP_PK|")        , field:"THR_EMP_PK"             , editable: false  , type: "", width:0, visible: false },
                    { title: ("Emp_ID")             , field:"EMP_ID"                 , editable: false  , type: ""                          },
                    { title: ("Full_Name")          , field:"FULL_NAME"              , editable: false  , type: ""                          },
                    { title: ("Work_Date")          , field:"WORK_DATE"              , editable: false  , type: "date"                      },
                    { title: ("OT_Time")            , field:"OT_TIME_"               , editable: false  , type: "text"                      },
                    { title: ("Module")             , field:"MODULE_"                , editable: false  , type: ""                          },
                    { title: ("Requester/Project")  , field:"REQUEST/PRO"            , editable: false  , type: ""                          },
                    { title: ("Reason")             , field:"REASON_"                , editable: false  , type: ""                          },
                    { title: ("Task_detail")        , field:"TASK_DETAIL"            , editable: false  , type: "", width:0, visible: false },
                    { title: ("Approval_Status")    , field:"APP_STATUS"             , editable: false  , type: ""                          },
                    { title: ("Approver_NAME")      , field:"APP_NM"                 , editable: false  , type: ""                          },
                    { title: ("approval_L1_code")   , field:"APP_L1_CODE"            , editable: false  , type: "", width:0, visible: false },
                    { title: ("APPROVAL_L1_PK")     , field:"APPROVAL_L1_PK"         , editable: false  , type: "", width:0, visible: false },
                    { title: ("PROCESS_YN")         , field:"PROCESS_YN"             , editable: false  , type: "", width:0, visible: false },
                    { title: ("GA_EMP_PK")          , field:"GA_EMP_PK"              , editable: false  , type: "", width:0, visible: false },
                    { title: ("NATION")             , field:"NATION_"                , editable: false  , type: "", width:0, visible: false },
                    { title: ("Hol_Type")           , field:"HOL_TYPE"               , editable: false  , type: ""                          },
                    { title: ("Send_Email (Y/N)")   , field:"SEND_MAIL"              , editable: false  , type: ""                          },
                    { title: ("Send_Note")          , field:"SEND_NOTE"              , editable: true   , type: ""                          },
                    { title: ("Send_Time")          , field:"SEND_TIME"              , editable: false  , type: ""                          },
                    { title: ("Response")           , field:"RESPONSE_"              , editable: false  , type: "", width:0, visible: false },
                    ]
            
        },

    onSelectEmployee() 
            {
                this.$refs.employeeDialog.dialogIsShow = true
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
        
    }
  }
</script>
