<template>
    <v-container fluid class="px-0 pt-0 font-weight-bold">
        <v-row no-gutters class="px-1 py-1">
            <v-col cols="12" lg="3" class="px-1 py-0">
                <HROrg :lstData="orgList" v-model="selectedOrg" @orgchanged="orgchanged"></HROrg>
            </v-col>
            <v-col cols="12" lg="9">
                <v-row no-gutters>
                    <v-col cols="12" lg="3" class="px-1 py-0">
                        <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('nation')" :lstData="nationList" v-model="selectedNation" ></BaseSelect>
                    </v-col>
                    <v-col cols="12" lg="3" class="px-1 py-0">
                        <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('status')" :lstData="statusList" v-model="selectedStatus" ></BaseSelect>
                    </v-col>
                    <v-col cols="12" lg="3" class="px-1 py-0">
                        <BaseInput outlined="true" :label="$t('name_id')" v-model="selectEmployee"></BaseInput>
                    </v-col>

                    <v-col cols="12" lg="3" class="px-1 py-0">
                        <v-row no-gutters class="px-10">
                            <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" @onclick="onSearch"></BaseButton>
                            <BaseButton btn_type="icon" icon_type="excel" :btn_text="$t('report_summary')" @onclick="onReport"></BaseButton>
                            <!-- <BaseButton btn_type="icon" icon_type="save" :btn_text="$t('save')" @onclick="onSave"></BaseButton>
                            <BaseButton btn_type="icon" icon_type="delete" :btn_text="$t('delete')" @onclick="onDelete"></BaseButton> -->
                        </v-row>
                    </v-col>
                </v-row>
            </v-col>
        </v-row>
        
        <v-row no-gutters class="px-2 py-0" valign="center">
            <v-col cols="12" lg="3">
                <v-row no-gutters>
                    <v-col cols="6" class="px-1 py-1">
                            <BaseDatePicker default v-model="selectedFromDate" outlined :label="$t('from_date')"/>
                    </v-col>
                    <v-col cols="6" class="px-1 py-1">
                            <BaseDatePicker default v-model="selectedToDate" outlined :label="$t('to_date')"/>
                    </v-col>
                    
                </v-row>
            </v-col>
            <v-col cols="12" lg="9">
                <v-row no-gutters>
                    <v-col cols="12" lg="3" class="px-1 py-1">
                        <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('module')" :lstData="moduleList" v-model="selectedModule" ></BaseSelect>
                    </v-col>
                    <v-col cols="12" lg="3" class="px-1 py-1">
                        <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('main_service')" :lstData="serviceList" v-model="selectedService" ></BaseSelect>
                    </v-col>
                    <v-col cols="12" lg="3" class="px-1 py-1">
                        <BaseInput outlined="true" :label="$t('client')" v-model="selectClient"/>
                    </v-col>
                    <v-col cols="12" lg="3" class="px-1 py-1">
                        <BaseSelect outlined item-value="CODE" item-text="NAME" :label="$t('task_status')" :lstData="taskStatusList" v-model="selectedTaskStatus"  />
                    </v-col>
                    
                    
                </v-row>
            </v-col>
        </v-row>
        
        <BaseGridView ref='idGrid' :headertype="1"
                    :editable="true" @cellClick="onShowDetail" @cellDblClick="onShowPopUp"
                    :height="limitHeight"
                    :header="header1">
        </BaseGridView>
        <v-row no-gutters>
            <v-col cols="12" lg="12" class="px-1 py-1" > 
                <BaseTextarea style="font-weight: 500;" :outlined="true" :label="$t('task_details')" rows="10" v-model="selectTaskDetail" no-resize>  </BaseTextarea>
            </v-col>
        </v-row>
        <employee-dialog ref="employeeDialog" @closeEmployeeDialog="employeeDialog = false" @callBack="onReturnEmp" :multiSelectMode="false"></employee-dialog>
    </v-container>  
    
</template>

<script>
    import EmployeeDialog from '@/components/part/10/controls/hr_employee_dialog.vue';
    import HROrg from '@/components/part/10/controls/hr_organization.vue';
    import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';

    export default {
    layout: 'default',
    middleware: 'user',

    components: {
        'employee-dialog': EmployeeDialog,
        HROrg,
        HRBasicFilter,
    },

    data: () => ({
    selectClient:'',
    selectedFromDate:null,
    selectedToDate:null,
    reportList:[],
    selectedReport:'',
    selectedCompany: null,
    selectTaskDetail:'',
    header1:[],
    selectedColumn: null,
    selectedEmp: null,
    selectedEmpPK: null,

    nationList: [],
    statusList:[],
    moduleList: [],
    clientList: [],
    taskStatusList: [],
    serviceTypeList: [],
    requestByList: [],
    serviceList: [],
    
    dsoGrid: {
        type: 'grid',
        selpro: 'hr_sel_1061050_daily_sum',
        elname: [
                "_rowstatus", "PK", "PIC", "PLAN_ID", "REQUEST_ID", "MAIN_TASK", "CREATE_TIME", "PRIOTITY", "TASK_ACTIVITY", "MODULE_NM", "TASK_DETAIL", "WORK_DT", "CLIENT_CUS", "WORK_HOURS", "REMARK", 
                "THR_EMP_PK", "IN_PLAN", "STATUS", "FORM_ID", "MAIN_SERVICE", "SERVICE_TYPE", "REQUESTER", "REQUEST_DT", "REQUEST_BY", "CLIENT_PIC", "CONSULTANT_VN", "CONSULTANT_KOR", 
                "DEV_MANAGER", "CONSULTANT_MANAGER", "CONSULTANT_VN_PK", "CONSULTANT_KOR_PK", "DEV_MANAGER_PK", "CONSULTANT_MANAGER_PK"
            ],
        
    },
    
    dsoPro: {
        type: 'control',
        selpro: "hr_sel_1061010_get_info"
    },
   
    }),

    created(){
        //this.selectedCompany = this.user.TCO_COMPANY_PK;
        //this.getEmployeeInfo();
        this.prepareCommonData();
        let reportjs = require('./js/1061050.js');
        if (!!reportjs) {
            Object.assign(this, reportjs.default);
        }
    },

    computed:
    {
        user: function () {
        return this.$store.getters["auth/user"];
        },
        limitHeight() { return this.windowHeight - 500 },
     },

   
    methods: {
        
        async orgchanged(org_pk, org) {
            if(this.selectedCompany != org["TCO_COMPANY_PK"]) {
                this.selectedCompany = org["TCO_COMPANY_PK"];

                let parentCodes = ["HR0139", "HR0166", "HR0178", "HR0180", "HR0182", "HR0402", "HR0009", "HR0022"];

            let listCommonCode = await this._getCommonCode2(parentCodes, this.selectedCompany);

            this.moduleList = listCommonCode[1];
            this.clientList = listCommonCode[0];
            this.taskStatusList = listCommonCode[3];
            this.serviceTypeList = listCommonCode[2];
            this.requestByList = listCommonCode[4];
            this.serviceList = listCommonCode[5];
            this.nationList = listCommonCode[6];
            this.statusList = listCommonCode[7];

            this.moduleList.unshift({CODE: "ALL", NAME: this.$t('select_all')});
            this.taskStatusList.unshift({CODE: "ALL", NAME: this.$t('select_all')});
            this.serviceList.unshift({CODE: "ALL", NAME: this.$t('select_all')});
            this.nationList.unshift({CODE: "ALL", NAME: this.$t('select_all')});
            this.statusList.unshift({CODE: "ALL", NAME: this.$t('select_all')});
            this.selectedStatus = "A";
            
            
            }
        },
        
        async prepareCommonData(){
            this.orgList = await this._getOrgByUser(this.user.PK);

            this.header1=
                [
                    { title: ("PK")                 , field:"PK"    , fixed: true, editable: false  , type: "", visible: false },
                    { title: ("plan_id")             , field:"PLAN_ID"  , hidden: true  , fixed: true , editable: true  , type: "", width: 130 },
                    { title: ("p_i_c")             , field:"PIC"  , fixed: true , editable: true  , type: "", width: 130 },
                    { title: ("request_id")          , field:"REQUEST_ID" , fixed: true , editable: true  , type: "", width: 150 },
                    { title: ("main_task")          , field:"MAIN_TASK"    , fixed: true , editable: true  , type: "" , width: 200  },
                    { title: ("create_time")          , field:"CREATE_TIME"    , editable: true  , type: "" , width: 150  },
                    { title: ("priority")           , field:"PRIOTITY"               , editable: true  , type: ""                          },
                    { title: ("task_activity")      , field:"TASK_ACTIVITY"               , editable: true  , type: ""                          },
                    { title: ("module_name")        , field:"MODULE_NM"              , editable: true  , type: "" },
                    { title: ("work_date")            , field:"WORK_DT"                , editable: true  , type: "date" },
                    { title: ("client")             , field:"CLIENT_CUS"                 , editable: true  , type: "" },
                    { title: ("work_hours")         , field:"WORK_HOURS"                , editable: true  , type: "number", format: "###.##"  },
                    { title: ("remark")             , field:"REMARK"                , editable: true  , type: ""  },
                    { title: ("thr_emp_pk")         , field:"THR_EMP_PK"    , hidden: true        , editable: false  , type: "" },
                    { title: ("in_plan_yn")       , field:"IN_PLAN"                , editable: true  , type: "" },
                    { title: ("status")             , field:"STATUS"                 , editable: true  , type: "" },
                    { title: ("form_id")            , field:"FORM_ID"                , editable: true  , type: ""  },
                    { title: ("main_service")       , field:"MAIN_SERVICE"           , editable: true  , type: "" },
                    { title: ("service_type")      , field:"SERVICE_TYPE"           , editable: true  , type: "" },
                    { title: ("requester")          , field:"REQUESTER"              , editable: true  , type: ""  },
                    { title: ("request_date")         , field:"REQUEST_DT"             , editable: true   , type: "date" },
                    { title: ("request_by")         , field:"REQUEST_BY"             , editable: true  , type: "" },
                    { title: ("client_pic")         , field:"CLIENT_PIC"             , editable: true  , type: "" },
                    { title: ("consultant_vn")     , field:"CONSULTANT_VN"          , editable: false  , type: ""  , width: 180 },
                    { title: ("consultant_kor")    , field:"CONSULTANT_KOR"         , editable: false  , type: ""  , width: 180 },
                    { title: ("develop_manager")        , field:"DEV_MANAGER"            , editable: false  , type: "" , width: 180 },
                    { title: ("consultant_manager") , field:"CONSULTANT_MANAGER"     , editable: false  , type: "" , width: 180 },
                    { title: ("consultant_vn_pk")     , field:"CONSULTANT_VN_PK"      , hidden: true    , editable: true  , type: ""  , width: 180 },
                    { title: ("consultant_kor_pk")    , field:"CONSULTANT_KOR_PK"     , hidden: true    , editable: true  , type: ""  , width: 180 },
                    { title: ("dev_manager_pk")        , field:"DEV_MANAGER_PK"        , hidden: true    , editable: true  , type: "" , width: 180 },
                    { title: ("consultant_manager_pk") , field:"CONSULTANT_MANAGER_PK" , hidden: true    , editable: true  , type: "" , width: 180 },
                    { title: ("task_detail")        , field:"TASK_DETAIL"   , hidden: false, editable: false  , type: "" , width: 250},
                ];
        },

        
        getParameter() {
            let para = [this.selectedCompany, this.selectedOrg, this.selectedNation, this.selectedStatus, this.selectEmployee
                , this.selectedFromDate, this.selectedToDate, this.selectedModule, this.selectedService, this.selectClient, this.selectedTaskStatus];
            return para;
        },

        async onSearch(){
            this.dsoGrid.para = this.getParameter();
            this.$refs.idGrid.onSearch(this.dsoGrid);
            this.selectTaskDetail = "";
        },

        

        async onShowDetail(data) {
            //console.log('detail: ', data);
            if (data) {
                let dataDetail = data.data.TASK_DETAIL;
                this.selectTaskDetail = dataDetail;
            }
        },

        async onReport() {
            let reportInfo = '';
            let pa = [this.selectedCompany, this.selectedOrg, this.selectedNation, this.selectedStatus, this.selectEmployee
                , this.selectedFromDate, this.selectedToDate, this.selectedModule, this.selectedService, this.selectClient, this.selectedTaskStatus];
            await this.print(this, reportInfo, pa);
        },

    }
  }
</script>
