<template>
  <v-container fluid class="px-0 pt-0 font-weight-bold" v-resize="onResize" >
     <v-row no-gutters class="py-2">
        <v-col cols="12" lg="4" class="px-2">
            <v-row no-gutters class="py-1 px-1">
                <v-col cols="12">
                    <HROrg :lstData="lstOrg" v-model="selectedOrg" @orgchanged="orgchanged"></HROrg>
                </v-col>
            </v-row>
            <v-row no-gutters class="py-1">
                <v-col cols="6" class="px-1">
                    <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('nation')" :lstData="nationList" v-model="selectedNation" > </BaseSelect>
                </v-col>
                <v-col cols="6" class="px-1">
                    <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('status')" :lstData="statusList" v-model="selectedStatus" > </BaseSelect>
                </v-col>
            </v-row>
            <v-row no-gutters class="py-1">
                <v-col cols="6" class="px-1">
                    <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('employee_type')" :lstData="employeeTypeList" v-model="selectedEmployeeType"> </BaseSelect>
                </v-col>
                <v-col cols="6" class="px-1">
                    <table width="100%" cellspacing="0" cellspading="0" >
                        <tr>
                            <td><BaseInput :outlined="true" :clearable="false"  :label="$t('name_id')" v-model="searchText" @keyPressEnter="onSearch"  ></BaseInput></td>
                            <td width="25px"><BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')"  @onclick="onSearch" /></td>
                        </tr>
                    </table>
                    
                </v-col>
            </v-row>
            <v-row no-gutters class="py-1">
                <BaseGridView :headertype="1" ref='idGrid'   :height="limitHeight - 45 " :header="header" :editable="false" :multiselect="false" @cellClick="cellClick" 
                    :id="'idGrid'"  :customTables="['THR_EMPLOYEE']" :menu_cd="'1011140'"  
                ></BaseGridView>
            </v-row>
        </v-col>
        <v-col cols="12" lg="8" class="px-2">
            <BaseTabs @tabchanged="tabchanged">
            
                <BaseTab :name="$t('labour_contract')" :eager="false">
                    <BaseGridView :headertype="1" ref='idGrid2'  :height="limitHeight2 - 45" :header="header2" :editable="false" :multiselect="false" 
                        :id="'idGrid2'"  :customTables="['THR_EMPLOYEE', 'THR_LABOUR_CONTRACT']" :menu_cd="'1011140'"  
                    ></BaseGridView>
                </BaseTab>
                <BaseTab :name="$t('discipline')" :eager="false">
                    <BaseGridView :headertype="1" ref='idGrid3'  :height="limitHeight2 - 45 " :header="header3" :editable="false" :multiselect="false" 
                        :id="'idGrid3'"  :customTables="['THR_EMPLOYEE', 'THR_DISCIPLINE']" :menu_cd="'1011140'"  
                    ></BaseGridView>
                </BaseTab>
                <BaseTab :name="$t('salary')" v-if="salary_security === 'Y'"  :eager="false">
                    <BaseGridView :headertype="1" ref='idGrid4'  :height="limitHeight2 - 45 " :header="header4" :editable="false" :multiselect="false" 
                        :id="'idGrid4'"  :customTables="['THR_EMPLOYEE', 'THR_SALARY_MANAGE']" :menu_cd="'1011140'"  
                    ></BaseGridView>
                </BaseTab>
                <BaseTab :name="$t('salary_change')" v-if="salary_security === 'Y'" :eager="false" >
                    <BaseGridView :headertype="1" ref='idGrid5'  :height="limitHeight2 - 45 " :header="header5" :editable="false" :multiselect="false" 
                        :id="'idGrid5'"  :customTables="['THR_EMPLOYEE', 'THR_SALARY_MANAGE']" :menu_cd="'1011140'"  
                    ></BaseGridView>
                </BaseTab>
                <BaseTab :name="$t('modify_history')" v-if=" user.SYSADMIN_YN == 'Y'" :eager="false">
                    <v-row> 
                        <v-spacer></v-spacer>
                        <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')"  @onclick="onSearchModify" />
                    </v-row>
                    <BaseGridView :headertype="1" ref='idGrid6'  :height="limitHeight2 - 80 " :header="header6" :editable="false" :multiselect="false" 
                        :id="'idGrid6'"  :customTables="['THR_EMPLOYEE_HIS']" :menu_cd="'1011140'" :onRowPrepared="changeBackground6"
                    ></BaseGridView>
                </BaseTab>
            
            
            
            </BaseTabs>
        </v-col>
     </v-row>
  </v-container>  
</template>

<script>
    import HROrg from '@/components/part/10/controls/hr_organization.vue';
    export default {
        layout: 'default',
        middleware: 'user',

        components: {
            HROrg,
        },

        data: () => ({
            selectedCompany:null,
            salary_security:false,
            selectedOrg:null,
            selectedEmployeeType: 'ALL',
            selectedNation: 'ALL',
            searchText:'',
            selectedStatus: 'A',
            allow2Level: 'N',
            selectedEmpPk:null,


            lstOrg:[], 
            nationList:[],
            statusList:[],
            employeeTypeList: [],
            salaryStandard: [], // HR0006
            allowanceList: [], // HR0019
            header:[], // employee
            header2:[], // labour contract
            header3:[], //discipline
            header4:[], // salary
            header5:[], // salary change
            header6:[], // modify his
            
        

            dsoEmp:{
                type: 'grid',
                selpro: 'hr_sel_1011140_grid_manage',
            },
            dsoContract:{
                type: 'grid',
                selpro: 'hr_sel_1011140_grid_contract',
            },
            dsoDiscipline:{
                type: 'grid',
                selpro: 'hr_sel_1011140_grid_discipline',
            },
            dsoSalary:{
                type: 'grid',
                selpro: 'hr_sel_1011140_grid_salary',
            },
            dsoSalaryChange:{
                type: 'grid',
                selpro: 'hr_sel_1011140_grid_sal_change',
            },
            dsoModify:{
                type: 'grid',
                selpro: 'hr_sel_1011140_grid_modify_his',
            },
            
        }),

        watch:{
            selectedEmpPk: function(value){
                if(value){
                    try {this.onSearchContract();} catch {}
                    try {this.onSearchDiscipline();} catch {}
                    
                    if(this.salary_security == 'Y') {
                        try {this.onSearchSalary();} catch {}
                        try {this.onSearchSalaryChange();} catch {}
                    }
                    try{
                        this.$refs.idGrid6.Clear();
                    } catch{}
                
                }
            },
        },

        created() {
            //this.selectedCompany = this.user.TCO_COMPANY_PK;
            this.prepareCommonData();
            this.createHeader();
        },

        computed:
        {
            user: function () {
                return this.$store.getters["auth/user"];
            },
            limitHeight() { return this.windowHeight*2/3 < 400 ? 400 : this.windowHeight*2/3; },
            limitHeight2() { return this.windowHeight*2/3 + 100 < 500 ? 500 : this.windowHeight*2/3 + 100; },
        },

        methods: {

            tabchanged(e) {
                setTimeout(() => {
                    try {this.onSearchContract();} catch {}
                    try {this.onSearchDiscipline();} catch {}
                    
                    if(this.salary_security == 'Y') {
                        try {this.onSearchSalary();} catch {}
                        try {this.onSearchSalaryChange();} catch {}
                    }
                }, 1000);
            },

            async createHeader() {
                this.header = [
                        { title: ("tco_org_pk"     ) , field:"TCO_ORG_PK"       , editable: false  , type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.lstOrg}},
                        { title: ("emp_id"         ) , field:"EMP_ID"           , editable: false  , type: ""},
                        { title: ("full_name"      ) , field:"FULL_NAME"        , editable: false  , type: ""},
                        { title: ("join_dt"        ) , field:"JOIN_DT"          , editable: false  , type: "date"},
                    ];

                        //============================HEADER LABOUR CONTRACT==============================================
                    this.header2 = [
                            { title: ("contract_times")  ,  field: "CONTRACT_TIMES"  ,  type: "", alignment:"center"},
                            { title: ("contract_no")     ,  field: "CONTRACT_NO"     ,  type: "", width: 150},
                            { title: ("contract_type")   ,  field: "CONTRACT_TYPE"   ,  type: "list"},
                            { title: ("begin_probation") ,  field: "BEGIN_PROBATION" ,  type: "date", editable: false},
                            { title: ("end_probation")   ,  field: "END_PROBATION"   ,  type: "date", editable: false},
                            { title: ("begin_contract")  ,  field: "BEGIN_CONTRACT"  ,  type: "date", editable: false},
                            { title: ("end_contract")    ,  field: "END_CONTRACT"    ,  type: "date", editable: false},
                            { title: ("basic_sal"),  field: "BASIC_SAL",  type: "", editable: false, format:"###,###,###.##", visible: this.salary_security === 'Y'},
                    ];

                    let loopAllow= 1;
                    if( this.allow2Level == 'Y') loopAllow =2;

                    for(let i = 0; i< loopAllow; i++)
                    {
                        let level = (i==0 && this.allow2Level== 'Y') ? ' LV1' : ( (i==1 && this.allow2Level== 'Y')  ? ' LV2' : '');
                        this.allowanceList.forEach( (x, idx) => {
                            if( x.NUM1 === '1' )
                            {
                            this.header2.push( { title: x.NAME + level ,  field: "ALLOW_AMT"+ (idx+1) + (this.allow2Level == 'Y' && i==0 ? '_L1' :''),  type: "number", editable: false , format:"###,###,###.##", visible: this.salary_security === 'Y', isAdditionColumn: true},  )
                            }
                        });
                    }
                    //================================================================================================
            
                    //============================HEADER DISCIPLINE===================================================

                    this.header3 = [
                        { title: ("times")           ,  field: "TIMES"  ,  type: "", alignment:"center"},
                        { title: ("dis_dt")            ,  field: "DIS_DT"     ,  type: "date"},
                        { title: ("dis_level")       ,  field: "DIS_LEVEL"   ,  type: ""},
                        { title: ("reason")          ,  field: "REASON" ,  type: "", editable: false},
                        { title: ("start_dt")        ,  field: "START_DT"   ,  type: "date", editable: false},
                        { title: ("end_dt")          ,  field: "END_DT"  ,  type: "date", editable: false},
                        { title: ("treat_disc")      ,  field: "TREAT_DISC"    ,  type: "", editable: false},
                    ];
                    
                    //================================================================================================


                    //============================HEADER SALARY=======================================================

                    this.header4 = [
                        { title: ("work_mon")     ,  field: "WORK_MON"     ,  type: "month", width: 150},
                        { title: ("level_1"),  field: "SALARY_LEVEL1",  type: "", editable: false, format:"###,###,###.##"},
                        { title: ("level_2"),  field: "SALARY_LEVEL2",  type: "", editable: false, format:"###,###,###.##"},
                        { title: ("confirm_dt"),  field: "CONFIRM_DT",  type: "date", editable: false},
                    ];

                    for(let i = 0; i< loopAllow; i++)
                    {
                        let level = (i==0 && this.allow2Level== 'Y') ? ' LV1' : ( (i==1 && this.allow2Level== 'Y')  ? ' LV2' : '');
                        this.allowanceList.forEach( (x, idx) => {
                            if( x.NUM1 === '1' )
                            {
                                this.header4.push( { title: x.NAME + level ,  field: "ALLOW_AMT"+ (idx+1) + (this.allow2Level == 'Y' && i==0 ? '_L1' :''),  type: "", editable: false, format:"###,###,###.##", isAdditionColumn: true}, )
                            }
                        });
                    }
                
                    //================================================================================================

                    //============================HEADER SALARY CHANGE================================================

                    this.header5 = [
                        { title: ("month_change")        ,  field: "WORK_MON"        ,  type: "month" },
                        { title: ("pos_type")        ,  field: "POS_TYPE"        ,  type: "", group1: ("old_salary_allowance") , cellclassname: this.changeBackground5},
                        { title: ("level_1")         ,  field: "LEVEL1_SAL"      ,  type: ""    , format:"###,###,###.##" , group1: ("old_salary_allowance"), cellclassname: this.changeBackground5},
                        { title: ("level_2")         ,  field: "BASIC_SAL"       ,  type: ""     , format:"###,###,###.##", group1: ("old_salary_allowance"), cellclassname: this.changeBackground5},
                        { title: ("confirm_dt")      ,  field: "CONFIRM_DT"      ,  type: "date"                          , group1: ("old_salary_allowance"), cellclassname: this.changeBackground5 },
                        { title: ("allow_1")         ,  field: "ALLOW_1"         ,  type: ""     , format:"###,###,###.##", group1: ("old_salary_allowance"), cellclassname: this.changeBackground5},
                        { title: ("allow_2")         ,  field: "ALLOW_2"         ,  type: ""     , format:"###,###,###.##", group1: ("old_salary_allowance"), cellclassname: this.changeBackground5},
                        { title: ("allow_3")         ,  field: "ALLOW_3"         ,  type: ""     , format:"###,###,###.##", group1: ("old_salary_allowance"), cellclassname: this.changeBackground5},
                        { title: ("allow_4")         ,  field: "ALLOW_4"         ,  type: ""     , format:"###,###,###.##", group1: ("old_salary_allowance"), cellclassname: this.changeBackground5},
                        { title: ("allow_5")         ,  field: "ALLOW_5"         ,  type: ""     , format:"###,###,###.##", group1: ("old_salary_allowance"), cellclassname: this.changeBackground5},
                        { title: ("allow_6")         ,  field: "ALLOW_6"         ,  type: ""     , format:"###,###,###.##", group1: ("old_salary_allowance"), cellclassname: this.changeBackground5},
                        { title: ("allow_7")         ,  field: "ALLOW_7"         ,  type: ""     , format:"###,###,###.##", group1: ("old_salary_allowance"), cellclassname: this.changeBackground5},
                        { title: ("allow_8")         ,  field: "ALLOW_8"         ,  type: ""     , format:"###,###,###.##", group1: ("old_salary_allowance"), cellclassname: this.changeBackground5},
                        { title: ("allow_9")         ,  field: "ALLOW_9"         ,  type: ""     , format:"###,###,###.##", group1: ("old_salary_allowance"), cellclassname: this.changeBackground5},
                        { title: ("allow_10")        ,  field: "ALLOW_10"        ,  type: ""     , format:"###,###,###.##", group1: ("old_salary_allowance"), cellclassname: this.changeBackground5},

                        { title: ("pos_type")        ,  field: "M_POS_TYPE"        ,  type: "", group1: ("new_salary_allowance"), cellclassname: this.changeBackground5 },
                        { title: ("level_1")         ,  field: "M_LEVEL1_SAL"      ,  type: ""    , format:"###,###,###.##" , group1: ("new_salary_allowance"), cellclassname: this.changeBackground5},
                        { title: ("level_2")         ,  field: "M_BASIC_SAL"       ,  type: ""     , format:"###,###,###.##", group1: ("new_salary_allowance"), cellclassname: this.changeBackground5},
                        { title: ("confirm_dt")      ,  field: "M_CONFIRM_DT"      ,  type: "date"                          , group1: ("new_salary_allowance") , cellclassname: this.changeBackground5},
                        { title: ("allow_1")         ,  field: "M_ALLOW_1"         ,  type: ""     , format:"###,###,###.##", group1: ("new_salary_allowance"), cellclassname: this.changeBackground5},
                        { title: ("allow_2")         ,  field: "M_ALLOW_2"         ,  type: ""     , format:"###,###,###.##", group1: ("new_salary_allowance"), cellclassname: this.changeBackground5},
                        { title: ("allow_3")         ,  field: "M_ALLOW_3"         ,  type: ""     , format:"###,###,###.##", group1: ("new_salary_allowance"), cellclassname: this.changeBackground5},
                        { title: ("allow_4")         ,  field: "M_ALLOW_4"         ,  type: ""     , format:"###,###,###.##", group1: ("new_salary_allowance"), cellclassname: this.changeBackground5},
                        { title: ("allow_5")         ,  field: "M_ALLOW_5"         ,  type: ""     , format:"###,###,###.##", group1: ("new_salary_allowance"), cellclassname: this.changeBackground5},
                        { title: ("allow_6")         ,  field: "M_ALLOW_6"         ,  type: ""     , format:"###,###,###.##", group1: ("new_salary_allowance"), cellclassname: this.changeBackground5},
                        { title: ("allow_7")         ,  field: "M_ALLOW_7"         ,  type: ""     , format:"###,###,###.##", group1: ("new_salary_allowance"), cellclassname: this.changeBackground5},
                        { title: ("allow_8")         ,  field: "M_ALLOW_8"         ,  type: ""     , format:"###,###,###.##", group1: ("new_salary_allowance"), cellclassname: this.changeBackground5},
                        { title: ("allow_9")         ,  field: "M_ALLOW_9"         ,  type: ""     , format:"###,###,###.##", group1: ("new_salary_allowance"), cellclassname: this.changeBackground5},
                        { title: ("allow_10")        ,  field: "M_ALLOW_10"        ,  type: ""     , format:"###,###,###.##", group1: ("new_salary_allowance"), cellclassname: this.changeBackground5},
                        
                    ];
                    await this.headerAllowance5() ;
                
                    //================================================================================================

                    //============================HEADER MODIFY HIS===================================================
                    this.header6 = [
                        { title: ("mod_dt")        ,  field: "MOD_DT"        ,  type: "", fixed: true },
                        { title: ("mod_by")        ,  field: "MOD_BY"        ,  type: "", fixed: true },
                    ];
            },

            async prepareCommonData(){
                this.lstOrg = await this._getOrgByUser(this.user.PK);
                //await this.getDynamicData();
            },
            async getDynamicData() {
                this.lstOrg = await this._getOrgByUser(this.user.PK);
                this.salary_security = await this._getSalarySecurity(this.user.PK);
                let parentCodes = ["HR0009", "HR0022", "HR0017", 'HR0019', "HR0006"] ;                                            

                let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompany  );                

                
                this.nationList = listCommonCode[0];
                this.statusList = listCommonCode[1]; 
                this.employeeTypeList = listCommonCode[2];
                this.allowanceList = listCommonCode[3];
                this.salaryStandard = listCommonCode[4]; 

                this.nationList.unshift({ CODE:'ALL', NAME:this.$t("select_all") });
                this.employeeTypeList.unshift({ CODE:'ALL', NAME:this.$t("select_all") });
                this.statusList.unshift({ CODE:'ALL', NAME:this.$t("select_all") }); 

                let idx = this.salaryStandard.findIndex(x => x.CODE == '22');
                this.allow2Level = this.salaryStandard[idx].VAL1;            
            },

            async orgchanged(org_pk, org){
                if( this.selectedCompany != org["TCO_COMPANY_PK"] ) {
                    this.selectedCompany = org["TCO_COMPANY_PK"];
                    await this.getDynamicData();
                    
                    await this.createHeader();

                    // this.header = [
                    //     { title: ("tco_org_pk"     ) , field:"TCO_ORG_PK"       , editable: false  , type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.lstOrg}},
                    //     { title: ("emp_id"         ) , field:"EMP_ID"           , editable: false  , type: ""},
                    //     { title: ("full_name"      ) , field:"FULL_NAME"        , editable: false  , type: ""},
                    //     { title: ("join_dt"        ) , field:"JOIN_DT"          , editable: false  , type: "date"},
                    // ];

                    //     //============================HEADER LABOUR CONTRACT==============================================
                    // this.header2 = [
                    //         { title: ("contract_times")  ,  field: "CONTRACT_TIMES"  ,  type: "", alignment:"center"},
                    //         { title: ("contract_no")     ,  field: "CONTRACT_NO"     ,  type: "", width: 150},
                    //         { title: ("contract_type")   ,  field: "CONTRACT_TYPE"   ,  type: "list"},
                    //         { title: ("begin_probation") ,  field: "BEGIN_PROBATION" ,  type: "date", editable: false},
                    //         { title: ("end_probation")   ,  field: "END_PROBATION"   ,  type: "date", editable: false},
                    //         { title: ("begin_contract")  ,  field: "BEGIN_CONTRACT"  ,  type: "date", editable: false},
                    //         { title: ("end_contract")    ,  field: "END_CONTRACT"    ,  type: "date", editable: false},
                    //         { title: ("basic_sal"),  field: "BASIC_SAL",  type: "", editable: false, format:"###,###,###.##", visible: this.salary_security === 'Y'},
                    // ];

                    // let loopAllow= 1;
                    // if( this.allow2Level == 'Y') loopAllow =2;

                    // for(let i = 0; i< loopAllow; i++)
                    // {
                    //     let level = (i==0 && this.allow2Level== 'Y') ? ' LV1' : ( (i==1 && this.allow2Level== 'Y')  ? ' LV2' : '');
                    //     this.allowanceList.forEach( (x, idx) => {
                    //         if( x.NUM1 === '1' )
                    //         {
                    //         this.header2.push( { title: x.NAME + level ,  field: "ALLOW_AMT"+ (idx+1) + (this.allow2Level == 'Y' && i==0 ? '_L1' :''),  type: "number", editable: false , format:"###,###,###.##", visible: this.salary_security === 'Y', isAdditionColumn: true},  )
                    //         }
                    //     });
                    // }
                    // //================================================================================================
            
                    // //============================HEADER DISCIPLINE===================================================

                    // this.header3 = [
                    //     { title: ("times")           ,  field: "TIMES"  ,  type: "", alignment:"center"},
                    //     { title: ("dis_dt")            ,  field: "DIS_DT"     ,  type: "date"},
                    //     { title: ("dis_level")       ,  field: "DIS_LEVEL"   ,  type: ""},
                    //     { title: ("reason")          ,  field: "REASON" ,  type: "", editable: false},
                    //     { title: ("start_dt")        ,  field: "START_DT"   ,  type: "date", editable: false},
                    //     { title: ("end_dt")          ,  field: "END_DT"  ,  type: "date", editable: false},
                    //     { title: ("treat_disc")      ,  field: "TREAT_DISC"    ,  type: "", editable: false},
                    // ];
                    
                    // //================================================================================================


                    // //============================HEADER SALARY=======================================================

                    // this.header4 = [
                    //     { title: ("work_mon")     ,  field: "WORK_MON"     ,  type: "month", width: 150},
                    //     { title: ("level_1"),  field: "SALARY_LEVEL1",  type: "", editable: false, format:"###,###,###.##"},
                    //     { title: ("level_2"),  field: "SALARY_LEVEL2",  type: "", editable: false, format:"###,###,###.##"},
                    //     { title: ("confirm_dt"),  field: "CONFIRM_DT",  type: "date", editable: false},
                    // ];

                    // for(let i = 0; i< loopAllow; i++)
                    // {
                    //     let level = (i==0 && this.allow2Level== 'Y') ? ' LV1' : ( (i==1 && this.allow2Level== 'Y')  ? ' LV2' : '');
                    //     this.allowanceList.forEach( (x, idx) => {
                    //         if( x.NUM1 === '1' )
                    //         {
                    //             this.header4.push( { title: x.NAME + level ,  field: "ALLOW_AMT"+ (idx+1) + (this.allow2Level == 'Y' && i==0 ? '_L1' :''),  type: "", editable: false, format:"###,###,###.##", isAdditionColumn: true}, )
                    //         }
                    //     });
                    // }
                
                    // //================================================================================================

                    // //============================HEADER SALARY CHANGE================================================

                    // this.header5 = [
                    //     { title: ("month_change")        ,  field: "WORK_MON"        ,  type: "month" },
                    //     { title: ("pos_type")        ,  field: "POS_TYPE"        ,  type: "", group1: ("old_salary_allowance") , cellclassname: this.changeBackground5},
                    //     { title: ("level_1")         ,  field: "LEVEL1_SAL"      ,  type: ""    , format:"###,###,###.##" , group1: ("old_salary_allowance"), cellclassname: this.changeBackground5},
                    //     { title: ("level_2")         ,  field: "BASIC_SAL"       ,  type: ""     , format:"###,###,###.##", group1: ("old_salary_allowance"), cellclassname: this.changeBackground5},
                    //     { title: ("confirm_dt")      ,  field: "CONFIRM_DT"      ,  type: "date"                          , group1: ("old_salary_allowance"), cellclassname: this.changeBackground5 },
                    //     { title: ("allow_1")         ,  field: "ALLOW_1"         ,  type: ""     , format:"###,###,###.##", group1: ("old_salary_allowance"), cellclassname: this.changeBackground5},
                    //     { title: ("allow_2")         ,  field: "ALLOW_2"         ,  type: ""     , format:"###,###,###.##", group1: ("old_salary_allowance"), cellclassname: this.changeBackground5},
                    //     { title: ("allow_3")         ,  field: "ALLOW_3"         ,  type: ""     , format:"###,###,###.##", group1: ("old_salary_allowance"), cellclassname: this.changeBackground5},
                    //     { title: ("allow_4")         ,  field: "ALLOW_4"         ,  type: ""     , format:"###,###,###.##", group1: ("old_salary_allowance"), cellclassname: this.changeBackground5},
                    //     { title: ("allow_5")         ,  field: "ALLOW_5"         ,  type: ""     , format:"###,###,###.##", group1: ("old_salary_allowance"), cellclassname: this.changeBackground5},
                    //     { title: ("allow_6")         ,  field: "ALLOW_6"         ,  type: ""     , format:"###,###,###.##", group1: ("old_salary_allowance"), cellclassname: this.changeBackground5},
                    //     { title: ("allow_7")         ,  field: "ALLOW_7"         ,  type: ""     , format:"###,###,###.##", group1: ("old_salary_allowance"), cellclassname: this.changeBackground5},
                    //     { title: ("allow_8")         ,  field: "ALLOW_8"         ,  type: ""     , format:"###,###,###.##", group1: ("old_salary_allowance"), cellclassname: this.changeBackground5},
                    //     { title: ("allow_9")         ,  field: "ALLOW_9"         ,  type: ""     , format:"###,###,###.##", group1: ("old_salary_allowance"), cellclassname: this.changeBackground5},
                    //     { title: ("allow_10")        ,  field: "ALLOW_10"        ,  type: ""     , format:"###,###,###.##", group1: ("old_salary_allowance"), cellclassname: this.changeBackground5},

                    //     { title: ("pos_type")        ,  field: "M_POS_TYPE"        ,  type: "", group1: ("new_salary_allowance"), cellclassname: this.changeBackground5 },
                    //     { title: ("level_1")         ,  field: "M_LEVEL1_SAL"      ,  type: ""    , format:"###,###,###.##" , group1: ("new_salary_allowance"), cellclassname: this.changeBackground5},
                    //     { title: ("level_2")         ,  field: "M_BASIC_SAL"       ,  type: ""     , format:"###,###,###.##", group1: ("new_salary_allowance"), cellclassname: this.changeBackground5},
                    //     { title: ("confirm_dt")      ,  field: "M_CONFIRM_DT"      ,  type: "date"                          , group1: ("new_salary_allowance") , cellclassname: this.changeBackground5},
                    //     { title: ("allow_1")         ,  field: "M_ALLOW_1"         ,  type: ""     , format:"###,###,###.##", group1: ("new_salary_allowance"), cellclassname: this.changeBackground5},
                    //     { title: ("allow_2")         ,  field: "M_ALLOW_2"         ,  type: ""     , format:"###,###,###.##", group1: ("new_salary_allowance"), cellclassname: this.changeBackground5},
                    //     { title: ("allow_3")         ,  field: "M_ALLOW_3"         ,  type: ""     , format:"###,###,###.##", group1: ("new_salary_allowance"), cellclassname: this.changeBackground5},
                    //     { title: ("allow_4")         ,  field: "M_ALLOW_4"         ,  type: ""     , format:"###,###,###.##", group1: ("new_salary_allowance"), cellclassname: this.changeBackground5},
                    //     { title: ("allow_5")         ,  field: "M_ALLOW_5"         ,  type: ""     , format:"###,###,###.##", group1: ("new_salary_allowance"), cellclassname: this.changeBackground5},
                    //     { title: ("allow_6")         ,  field: "M_ALLOW_6"         ,  type: ""     , format:"###,###,###.##", group1: ("new_salary_allowance"), cellclassname: this.changeBackground5},
                    //     { title: ("allow_7")         ,  field: "M_ALLOW_7"         ,  type: ""     , format:"###,###,###.##", group1: ("new_salary_allowance"), cellclassname: this.changeBackground5},
                    //     { title: ("allow_8")         ,  field: "M_ALLOW_8"         ,  type: ""     , format:"###,###,###.##", group1: ("new_salary_allowance"), cellclassname: this.changeBackground5},
                    //     { title: ("allow_9")         ,  field: "M_ALLOW_9"         ,  type: ""     , format:"###,###,###.##", group1: ("new_salary_allowance"), cellclassname: this.changeBackground5},
                    //     { title: ("allow_10")        ,  field: "M_ALLOW_10"        ,  type: ""     , format:"###,###,###.##", group1: ("new_salary_allowance"), cellclassname: this.changeBackground5},
                        
                    // ];
                    // await this.headerAllowance5() ;
                
                    // //================================================================================================

                    // //============================HEADER MODIFY HIS===================================================
                    // this.header6 = [
                    //     { title: ("mod_dt")        ,  field: "MOD_DT"        ,  type: "" },
                    //     { title: ("mod_by")        ,  field: "MOD_BY"        ,  type: "" },
                    // ];
                    // //================================================================================================
                }
            }, 
            
            async headerAllowance5() {
                let currAllow = this.header5.filter( q => q.field.startsWith("ALLOW") );
                let monthAllow = this.header5.filter( q => q.field.startsWith("M_ALLOW") );

                let hiddenCols = [];
                
                currAllow.forEach( q => {
                    let num = Number(q.field.replace("ALLOW_","")) ;
                    let allow = this.allowanceList.find(w => w.CODE === ("A"+num) );
                    if(allow && allow["NUM1"] === '1') {
                        q["title"] = allow.NAME
                    } else {
                        hiddenCols.push(q.field);
                    }
                } );

                monthAllow.forEach( q => {
                    let num = Number(q.field.replace("M_ALLOW_","")) ;
                    let allow = this.allowanceList.find(w => w.CODE === ("A"+num) );
                    if(allow && allow["NUM1"] === '1') {
                        q["title"] = allow.NAME
                    } else {
                        hiddenCols.push(q.field);
                    }
                } );

                //xoa luon cac cot bi hidden di do ko can thiet hide (hide su dung await nen ko dc muot lam)
                this.header5 = this.header5.filter( q => {
                    return !hiddenCols.includes(q.field);
                })
                
                //await this.$refs.idGrid.setColumnsHidden(hiddenCols, true);
            },

            cellClick(data){
                if(data.data) {
                    this.selectedEmpPk = data.data.PK;
                }
            },

            async onSearch(){
                this.selectedEmpPk = null;
                let para = [this.selectedOrg, this.selectedNation, this.selectedStatus, this.selectedEmployeeType, this.searchText];
                this.dsoEmp.para = para;
                
                this.$refs.idGrid.onSearch(this.dsoEmp);
            },


            async onSearchContract(){
                let para = [this.selectedEmpPk];
                this.dsoContract.para = para;
                try {this.$refs.idGrid2.onSearch(this.dsoContract);} catch{}
            },

            async onSearchDiscipline(){
                let para = [this.selectedEmpPk];
                this.dsoDiscipline.para = para;
                try {this.$refs.idGrid3.onSearch(this.dsoDiscipline);} catch{}
            },


            async onSearchSalary(){
                let para = [this.selectedEmpPk];
                this.dsoSalary.para = para;
                try {this.$refs.idGrid4.onSearch(this.dsoSalary);} catch{}
            },

            async onSearchSalaryChange(){
                let para = [this.selectedEmpPk];
                this.dsoSalaryChange.para = para;
                try {this.$refs.idGrid5.onSearch(this.dsoSalaryChange);} catch{}
            },

            async onSearchModify(){
                let para = [this.selectedEmpPk];
                this.dsoModify.para = para;
                try {this.$refs.idGrid6.onSearch(this.dsoModify);} catch{}
            },

            changeBackground5(row, columnfield, value,rowdata) {
                try {
                    let colName = columnfield;
                    let compareCol = null;
                    if(colName.startsWith("M_")) compareCol = columnfield.replace("M_","");
                    else compareCol = "M_" + columnfield;

                    if( compareCol && rowdata[colName] && rowdata[colName] !== rowdata[compareCol]  ) {
                        return "cellChanged1011140";
                    }
                    return this.cellClassStatus(rowdata);
                } catch {}
            },

            changeBackground6(row, columnfield, value,rowdata) {
                try {
                    let colName = columnfield;
                    let compareCol = "LEAD_" + colName;

                    if( (colName == "MOD_DT" || colName == "MOD_BY") || row == (this.$refs.idGrid6.getData().length - 1)) return this.cellClassStatus(rowdata);
                    let data = this.$refs.idGrid6._buildDataSaveDb(rowdata);

                    if( compareCol && data[colName] && data[colName] !== data[compareCol]  ) {
                        return "cellChanged1011140";
                    }
                    return this.cellClassStatus(data);
                } catch {}
            },

        }

    }

</script>
<style>
    .cellChanged1011140 {
        background-color: #ffb640 !important;
    }
</style>