<template>
    <v-container fluid class="px-0 pt-0 font-weight-bold">
        <v-row no-gutters class="px-1 py-1" v-show="false">
            <v-col cols="12" lg="4" class="px-1 py-0" align="right">
                <span class="font-weight-bold red--text text-h6">{{ dataEmployee.ORG_NAME  }}</span>
            </v-col>
            <v-col cols="12" lg="4" class="px-1 py-0" align="center">
                <span class="font-weight-bold red--text text-h6">{{ dataEmployee.FULL_NAME }} </span>
            </v-col>
            <v-col cols="12" lg="4" class="px-1 py-0" align="left">
                <span class="font-weight-bold red--text text-h6">{{ dataEmployee.JOIN_DT  }}</span>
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
            <v-col cols="12" lg="6" class="px-1 py-1">
                <BaseInput outlined="true" :label="$t('client')" v-model="selectClient"/>
            </v-col>
            <!-- <v-col cols="12" lg="3" class="px-1 py-1">
                <BaseSelect outlined item-value="CODE" item-text="NAME" :label="$t('RPT')" :lstData="reportList" v-model="selectedReport"  />
            </v-col> -->
            
            <v-col cols="12" lg="3" class="px-1 py-2">
                <v-row no-gutters class="px-10">
                    <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" @onclick="onSearch"></BaseButton>
                    <BaseButton btn_type="icon" icon_type="add" :btn_text="$t('add')" @onclick="onAdd"></BaseButton>
                    <BaseButton btn_type="icon" icon_type="save" :btn_text="$t('save')" @onclick="onSave"></BaseButton>
                    <BaseButton btn_type="icon" icon_type="delete" :btn_text="$t('delete')" @onclick="onDelete"></BaseButton>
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

    export default {
    layout: 'default',
    middleware: 'user',

    components: {
        'employee-dialog': EmployeeDialog,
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

    moduleList: [],
    clientList: [],
    statusList: [],
    serviceTypeList: [],
    requestByList: [],
    mainServiceList: [],
    planYNList: [],
    dataEmployee: [],

    dsoGrid: {
        type: 'grid',
        selpro: 'hr_sel_1061010_daily_task',
        updpro: 'hr_upd_1061010_daily_task',
        elname: [
                "_rowstatus", "PK", "PLAN_ID", "REQUEST_ID", "MAIN_TASK", "PRIOTITY", "TASK_ACTIVITY", "MODULE_NM", "TASK_DETAIL", "WORK_DT", "CLIENT_CUS", "WORK_HOURS", "REMARK", 
                "THR_EMP_PK", "IN_PLAN", "STATUS", "FORM_ID", "MAIN_SERVICE", "SERVICE_TYPE", "REQUESTER", "REQUEST_DT", "REQUEST_BY", "CLIENT_PIC", "CONSULTANT_VN", "CONSULTANT_KOR", 
                "DEV_MANAGER", "CONSULTANT_MANAGER", "CONSULTANT_VN_PK", "CONSULTANT_KOR_PK", "DEV_MANAGER_PK", "CONSULTANT_MANAGER_PK"
            ],
        requirecol: ["MAIN_TASK", "TASK_ACTIVITY", "MODULE_NM", "CLIENT_CUS", "WORK_HOURS", "MAIN_SERVICE", "CONSULTANT_MANAGER_PK"]    
    },
    
    dsoPro: {
        type: 'control',
        selpro: "hr_sel_1061010_get_info"
    },
   
    }),

    created(){
        this.selectedCompany = this.user.TCO_COMPANY_PK;
        this.getEmployeeInfo();
        this.prepareCommonData();
    },

    computed:
    {
        user: function () {
        return this.$store.getters["auth/user"];
        },
        limitHeight() { return this.windowHeight - 500 },
     },

   
    methods: {
        
        
        async prepareCommonData(){
            this.companyList = await this._getCompanyByUser(this.user.PK);

            let parentCodes = ["HR0139", "HR0166", "HR0178", "HR0180", "HR0182", "HR0402"];

            let listCommonCode = await this._getCommonCode2(parentCodes, this.selectedCompany);

            this.moduleList = listCommonCode[1];
            this.clientList = listCommonCode[0];
            this.statusList = listCommonCode[3];
            this.serviceTypeList = listCommonCode[2];
            this.requestByList = listCommonCode[4];
            this.mainServiceList = listCommonCode[5];
            this.planYNList = [
                {CODE: 'Y', NAME: this.$t('yes') },
                {CODE: 'N', NAME: this.$t('no') },
            ];
            

            this.header1=
                [
                    { title: ("PK")                 , field:"PK"    , fixed: true, editable: false  , type: "", visible: false },
                    { title: ("plan_id")             , field:"PLAN_ID"  , hidden: true  , fixed: true , editable: true  , type: "", width: 130 },
                    { title: ("request_id")          , field:"REQUEST_ID" , fixed: true , editable: true  , type: "", width: 150 },
                    { title: ("main_task")          , field:"MAIN_TASK"    , fixed: true , editable: true  , type: "" , width: 200  },
                    { title: ("priority")           , field:"PRIOTITY"               , editable: true  , type: ""                          },
                    { title: ("task_activity")      , field:"TASK_ACTIVITY"               , editable: true  , type: ""                          },
                    { title: "module_name"        , field:"MODULE_NM"              , editable: true  , type: "list", datasource: {KEY: "CODE", VALUE: "NAME", data: this.moduleList, } },
                    { title: ("task_detail")        , field:"TASK_DETAIL"   , hidden: true, editable: false  , type: "" , width: 50},
                    { title: ("work_date")            , field:"WORK_DT"                , editable: true  , type: "date" },
                    { title: ("client")             , field:"CLIENT_CUS"                 , editable: true  , type: "list", datasource: {KEY: "CODE", VALUE: "NAME", data: this.clientList, } },
                    { title: ("work_hours")         , field:"WORK_HOURS"                , editable: true  , type: "number", format: "###,###.#"  },
                    { title: ("remark")             , field:"REMARK"                , editable: true  , type: ""  },
                    { title: ("thr_emp_pk")         , field:"THR_EMP_PK"    , hidden: true        , editable: false  , type: "" },
                    { title: ("in_plan_yn")       , field:"IN_PLAN"                , editable: true  , type: "list", datasource :{KEY: 'CODE', VALUE: 'NAME', data: this.planYNList, } },
                    { title: ("status")             , field:"STATUS"                 , editable: true  , type: "list", datasource: {KEY: "CODE", VALUE: "NAME", data: this.statusList, } },
                    { title: ("form_id")            , field:"FORM_ID"                , editable: true  , type: ""  },
                    { title: ("main_service")       , field:"MAIN_SERVICE"           , editable: true  , type: "list", datasource: {KEY: "CODE", VALUE: "NAME", data: this.mainServiceList, } },
                    { title: ("service_type")      , field:"SERVICE_TYPE"           , editable: true  , type: "list", datasource: {KEY: "CODE", VALUE: "NAME", data: this.serviceTypeList, } },
                    { title: ("requester")          , field:"REQUESTER"              , editable: true  , type: ""  },
                    { title: ("request_date")         , field:"REQUEST_DT"             , editable: true   , type: "date" },
                    { title: ("request_by")         , field:"REQUEST_BY"             , editable: true  , type: "list", datasource: {KEY: "CODE", VALUE: "NAME", data: this.requestByList, } },
                    { title: ("client_pic")         , field:"CLIENT_PIC"             , editable: true  , type: "" },
                    { title: ("consultant_vn")     , field:"CONSULTANT_VN"          , editable: false  , type: ""  , width: 180 },
                    { title: ("consultant_kor")    , field:"CONSULTANT_KOR"         , editable: false  , type: ""  , width: 180 },
                    { title: ("develop_manager")        , field:"DEV_MANAGER"            , editable: false  , type: "" , width: 180 },
                    { title: ("consultant_manager") , field:"CONSULTANT_MANAGER"     , editable: false  , type: "" , width: 180 },
                    { title: ("consultant_vn_pk")     , field:"CONSULTANT_VN_PK"      , hidden: true    , editable: true  , type: ""  , width: 180 },
                    { title: ("consultant_kor_pk")    , field:"CONSULTANT_KOR_PK"     , hidden: true    , editable: true  , type: ""  , width: 180 },
                    { title: ("dev_manager_pk")        , field:"DEV_MANAGER_PK"        , hidden: true    , editable: true  , type: "" , width: 180 },
                    { title: ("consultant_manager_pk") , field:"CONSULTANT_MANAGER_PK" , hidden: true    , editable: true  , type: "" , width: 180 },
                    
                ];

               

        },

        
        getParameter() {
            let para = [this.user.EMP_ID, this.selectedFromDate, this.selectedToDate, this.selectClient, this.selectedCompany];
            return para;
        },

        async onSearch(){
            this.dsoGrid.para = this.getParameter();
            this.$refs.idGrid.onSearch(this.dsoGrid);
            this.selectTaskDetail = "";
        },

        async onSave() {
            let selectedIndex = this.$refs.idGrid.onSelectedIndex();
            this.$refs.idGrid.onSet("TASK_DETAIL", this.selectTaskDetail, true, selectedIndex);
           
            let para = this.getParameter();
            this.dsoGrid.para = para;
            this.$refs.idGrid.onSave(this.dsoGrid);
        },

        async onDelete() {
            let para = this.getParameter();
            this.dsoGrid.para = para;
            this.$refs.idGrid.onDelete(this.dsoGrid);
        },

        async onAdd() {
            let newData = {PK: new Date(), _rowStatus: 'i', USEYN: 'Y', THR_EMP_PK: this.dataEmployee.THR_EMP_PK, WORK_DT: this.selectedToDate};

            this.$refs.idGrid.onAdd(newData);
        },

        async onShowDetail(data) {
            //console.log('detail: ', data);
            if (data) {
                let dataDetail = data.data.TASK_DETAIL;
                this.selectTaskDetail = dataDetail;
            }
        },

        async getEmployeeInfo() {
            let para = [this.user.EMP_ID, this.selectedCompany];
            this.dsoPro.para = para;

            const result = await this._dsoCall(this.dsoPro, 'select', false);

            if (result) {
                this.dataEmployee = result;
            }
        },
       
        async onShowPopUp(data) {
            if (data.column.datafield === "CONSULTANT_VN" || data.column.datafield === "CONSULTANT_KOR" 
                || data.column.datafield === "DEV_MANAGER" || data.column.datafield === "CONSULTANT_MANAGER") {
                this.selectedColumn = data.column.datafield;
                this.$refs.employeeDialog.dialogIsShow = true;
            }

        },

        onReturnEmp(data) {
            if(!!!data) return;
    
            if( !Array.isArray(data)) {
                this.selectedEmp = data.EMP_ID + " - " + data.FULL_NAME;
                this.selectedEmpPK = data.PK;
            } else {
                data = data[0];

                this.selectedEmp = data.EMP_ID + " - " + data.FULL_NAME;
                this.selectedEmpPK = data.PK;
            }

            if (this.selectedColumn == "CONSULTANT_VN") {
                this.$refs.idGrid.onSet("CONSULTANT_VN", this.selectedEmp, false);
                this.$refs.idGrid.onSet("CONSULTANT_VN_PK", this.selectedEmpPK, false);
                return;
            }

            if (this.selectedColumn == "CONSULTANT_KOR") {
                this.$refs.idGrid.onSet("CONSULTANT_KOR", this.selectedEmp, false);
                this.$refs.idGrid.onSet("CONSULTANT_KOR_PK", this.selectedEmpPK, false);
                return;
            }

            if (this.selectedColumn == "DEV_MANAGER") {
                this.$refs.idGrid.onSet("DEV_MANAGER", this.selectedEmp, false);
                this.$refs.idGrid.onSet("DEV_MANAGER_PK", this.selectedEmpPK, false);
                return;
            }

            if (this.selectedColumn == "CONSULTANT_MANAGER") {
                this.$refs.idGrid.onSet("CONSULTANT_MANAGER", this.selectedEmp, false);
                this.$refs.idGrid.onSet("CONSULTANT_MANAGER_PK", this.selectedEmpPK, false);
                return;
            }
        },

    }
  }
</script>

