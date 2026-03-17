<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize" >
  <BaseTabs>
    <BaseTab :name="$t('management')">
        <v-row class="px-4 py-1" align="center" justify="center">

            <v-col cols="12" lg="3" class="px-1 py-1">
                <HROrg :lstData="orgList" v-model="selectedOrg" :label="$t('current_organization')" ></HROrg>
            </v-col>

            <v-col cols="12" lg="3" class="px-0 py-0">
                <v-row no-gutters >
                    <v-col cols="12" lg="6" class="px-1 py-1">
                        <BaseSelect  :outlined="true" item-value="PK" item-text="TEXT" :label="$t('current_work_group')" :lstData="wgList" v-model="selectedWg" > </BaseSelect>
                    </v-col>
                    <v-col cols="12" lg="6" class="px-1 py-1">
                        <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('current_employee_type')" :lstData="employeeTypeList" v-model="selectedEmployeeType" > </BaseSelect>
                    </v-col>
                </v-row>
            </v-col>

            <v-col cols="12" lg="3" class="px-0 py-0">
                <v-row no-gutters >
                    <v-col cols="12" lg="6" class="px-1 py-1">
                        <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('current_job')" :lstData="jobList" v-model="selectedJob" > </BaseSelect>
                    </v-col>
                    <v-col cols="12" lg="6" class="px-1 py-1">
                        <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('current_position')" :lstData="positionList" v-model="selectedPosition" > </BaseSelect>
                    </v-col>
                </v-row>
            </v-col>

            <v-col cols="12" lg="3" class="px-0 py-1">
                <v-row no-gutters align="center" justify="center">
                    <v-col cols="12" lg="6" class="px-1 ">
                        <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('current_education')" :lstData="eduList" v-model="selectedEdu" > </BaseSelect>
                    </v-col>
                    <v-col cols="12" lg="6" class="px-1 ">
                        <v-row no-gutters align="center" justify="center">
                            <v-spacer></v-spacer>
                            <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" @onclick="onSearch"  />
                            <BaseButton btn_type="icon" icon_type="add" :btn_text="$t('add')" @onclick="onAdd"  />
                            <BaseButton btn_type="icon" icon_type="save" :btn_text="$t('save')" @onclick="onProcessConfirm('SAVE', onSave) "  />
                            <BaseButton btn_type="icon" icon_type="delete" :btn_text="$t('delete')" @onclick="onProcessConfirm('DELETE', onDelete)"  />
                        </v-row>
                    </v-col>
                </v-row>
            </v-col>
        </v-row>

        <v-row class="px-4 py-0" align="center" justify="center" v-show="showAdvanceFilter">

            <v-col cols="12" lg="3" class="px-1 py-1">
                <HROrg :lstData="orgListOld" v-model="selectedOrgOld" :label="$t('old_organization')" ></HROrg>
            </v-col>

            <v-col cols="12" lg="3" class="px-0 py-0">
                <v-row no-gutters >
                    <v-col cols="12" lg="6" class="px-1 py-1">
                        <BaseSelect  :outlined="true" item-value="PK" item-text="TEXT" :label="$t('old_work_group')" :lstData="wgListOld" v-model="selectedWgOld" > </BaseSelect>
                    </v-col>
                    <v-col cols="12" lg="6" class="px-1 py-1 ">
                        <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('old_employee_type')" :lstData="employeeTypeListOld" v-model="selectedEmployeeTypeOld" > </BaseSelect>
                    </v-col>
                </v-row>
            </v-col>

            <v-col cols="12" lg="3" class="px-0 py-0">
                <v-row no-gutters >
                    <v-col cols="12" lg="6" class="px-1 py-1 ">
                        <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('old_job')" :lstData="jobListOld" v-model="selectedJobOld" > </BaseSelect>
                    </v-col>
                    <v-col cols="12" lg="6" class="px-1 py-1 ">
                        <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('old_position')" :lstData="positionListOld" v-model="selectedPositionOld" > </BaseSelect>
                    </v-col>
                </v-row>
            </v-col>

            <v-col cols="12" lg="3" class="px-1 py-1">
                <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('old_education')" :lstData="eduListOld" v-model="selectedEduOld" > </BaseSelect>
            </v-col>
        </v-row>


        <v-row class="px-4 py-0" align="center" justify="center">
            <v-col cols="12" lg="3" class="px-0 py-0">
                <v-row no-gutters >
                    <v-col cols="12" lg="6" class="px-1 py-1">
                        <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('nation')" :lstData="nationList" v-model="selectedNation" > </BaseSelect>
                    </v-col>
                    <v-col cols="12" lg="6" class="px-1 py-1 ">
                        <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('status')" :lstData="statusList" v-model="selectedStatus" > </BaseSelect>
                    </v-col>
                </v-row>
            </v-col>

            <v-col cols="12" lg="3" class="px-1 py-1">
                <BaseInput :outlined="true" :clearable="false"  :label="$t('name_id')" v-model="searchText" @keyPressEnter="onSearch"  ></BaseInput>
            </v-col>

            <v-col cols="12" lg="3" class="px-0 py-0">
                <v-row no-gutters >
                    <v-col cols="12" lg="6" class="px-1 py-1">
                        <BaseDatePicker null v-model="selectedAppFrom" outlined  :label="$t('app_from')"  :clearable="false"></BaseDatePicker>
                    </v-col>
                    <v-col cols="12" lg="6" class="px-1 py-1 ">
                        <BaseDatePicker null v-model="selectedAppTo" outlined  :label="$t('app_to')"  :clearable="false"></BaseDatePicker>
                    </v-col>
                </v-row>
            </v-col>

            <v-col cols="12" lg="3" class="px-1 py-1">
                <v-row no-gutters >
                    <v-spacer></v-spacer>
                    <v-tooltip top hide-details>
                        <template v-slot:activator="{ on, attrs }">
                        <div  v-bind="attrs" v-on="on">
                            <v-switch v-model="showAdvanceFilter" inset hide-details ></v-switch> 
                        </div>
                        
                        </template>
                        <span>{{$t('more_filter')}}</span>
                    </v-tooltip>

                </v-row>
            </v-col>
        </v-row>

        <BaseGridView :headertype="1" ref='idGrid' :height="limitHeight" :header="header1" :editable="true" :selectionmode="'checkbox'"></BaseGridView>
    </BaseTab>

    <BaseTab :name="$t('history')">
        <v-row class="px-4 py-1" align="center" justify="center">

            <v-col cols="12" lg="3" class="px-1 py-1">
                <HROrg :lstData="orgList2" v-model="selectedOrg2" :label="$t('current_organization')" ></HROrg>
            </v-col>

            <v-col cols="12" lg="3" class="px-0 py-0">
                <v-row no-gutters >
                    <v-col cols="12" lg="6" class="px-1 py-1">
                        <BaseSelect  :outlined="true" item-value="PK" item-text="TEXT" :label="$t('current_work_group')" :lstData="wgList2" v-model="selectedWg2" > </BaseSelect>
                    </v-col>
                    <v-col cols="12" lg="6" class="px-1 py-1">
                        <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('current_employee_type')" :lstData="employeeTypeList2" v-model="selectedEmployeeType2" > </BaseSelect>
                    </v-col>
                </v-row>
            </v-col>

            <v-col cols="12" lg="3" class="px-0 py-0">
                <v-row no-gutters >
                    <v-col cols="12" lg="6" class="px-1 py-1">
                        <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('current_job')" :lstData="jobList2" v-model="selectedJob2" > </BaseSelect>
                    </v-col>
                    <v-col cols="12" lg="6" class="px-1 py-1">
                        <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('current_position')" :lstData="positionList2" v-model="selectedPosition2" > </BaseSelect>
                    </v-col>
                </v-row>
            </v-col>

            <v-col cols="12" lg="3" class="px-0 py-1">
                <v-row no-gutters align="center" justify="center">
                    <v-col cols="12" lg="6" class="px-1 ">
                        <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('current_education')" :lstData="eduList2" v-model="selectedEdu2" > </BaseSelect>
                    </v-col>
                    <v-col cols="12" lg="6" class="px-1 ">
                        <v-row no-gutters align="center" justify="center">
                            <v-spacer></v-spacer>
                            <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" @onclick="onSearch2"  />
                        </v-row>
                    </v-col>
                </v-row>
            </v-col>
        </v-row>

        <v-row class="px-4 py-0" align="center" justify="center" v-show="showAdvanceFilter2">

            <v-col cols="12" lg="3" class="px-1 py-1">
                <HROrg :lstData="orgListOld2" v-model="selectedOrgOld2" :label="$t('old_organization')" ></HROrg>
            </v-col>

            <v-col cols="12" lg="3" class="px-0 py-0">
                <v-row no-gutters >
                    <v-col cols="12" lg="6" class="px-1 py-1">
                        <BaseSelect  :outlined="true" item-value="PK" item-text="TEXT" :label="$t('old_work_group')" :lstData="wgListOld2" v-model="selectedWgOld2" > </BaseSelect>
                    </v-col>
                    <v-col cols="12" lg="6" class="px-1 py-1 ">
                        <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('old_employee_type')" :lstData="employeeTypeListOld2" v-model="selectedEmployeeTypeOld2" > </BaseSelect>
                    </v-col>
                </v-row>
            </v-col>

            <v-col cols="12" lg="3" class="px-0 py-0">
                <v-row no-gutters >
                    <v-col cols="12" lg="6" class="px-1 py-1 ">
                        <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('old_job')" :lstData="jobListOld2" v-model="selectedJobOld2" > </BaseSelect>
                    </v-col>
                    <v-col cols="12" lg="6" class="px-1 py-1 ">
                        <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('old_position')" :lstData="positionListOld2" v-model="selectedPositionOld2" > </BaseSelect>
                    </v-col>
                </v-row>
            </v-col>

            <v-col cols="12" lg="3" class="px-1 py-1">
                <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('old_education')" :lstData="eduListOld2" v-model="selectedEduOld2" > </BaseSelect>
            </v-col>
        </v-row>


        <v-row class="px-4 py-0" align="center" justify="center">
            <v-col cols="12" lg="3" class="px-0 py-0">
                <v-row no-gutters >
                    <v-col cols="12" lg="6" class="px-1 py-1">
                        <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('nation')" :lstData="nationList2" v-model="selectedNation2" > </BaseSelect>
                    </v-col>
                    <v-col cols="12" lg="6" class="px-1 py-1 ">
                        <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('status')" :lstData="statusList2" v-model="selectedStatus2" > </BaseSelect>
                    </v-col>
                </v-row>
            </v-col>

            <v-col cols="12" lg="3" class="px-1 py-1">
                <BaseInput :outlined="true" :clearable="false"  :label="$t('name_id')" v-model="searchText2" @keyPressEnter="onSearch2"  ></BaseInput>
            </v-col>

            <v-col cols="12" lg="3" class="px-0 py-0">
                <v-row no-gutters >
                    <v-col cols="12" lg="6" class="px-1 py-1">
                        <BaseDatePicker null v-model="selectedAppFrom2" outlined  :label="$t('app_from')"  :clearable="false"></BaseDatePicker>
                    </v-col>
                    <v-col cols="12" lg="6" class="px-1 py-1 ">
                        <BaseDatePicker null v-model="selectedAppTo2" outlined  :label="$t('app_to')"  :clearable="false"></BaseDatePicker>
                    </v-col>
                </v-row>
            </v-col>

            <v-col cols="12" lg="3" class="px-1 py-1">
                <v-row no-gutters >
                    <v-spacer></v-spacer>
                    <v-tooltip top hide-details>
                        <template v-slot:activator="{ on, attrs }">
                        <div  v-bind="attrs" v-on="on">
                            <v-switch v-model="showAdvanceFilter2" inset hide-details ></v-switch> 
                        </div>
                        
                        </template>
                        <span>{{$t('more_filter')}}</span>
                    </v-tooltip>

                </v-row>
            </v-col>
        </v-row>

        <BaseGridView :headertype="1" ref='idGrid2' :height="limitHeight" :header="header2" :editable="true" :selectionmode="'checkbox'"></BaseGridView>


    </BaseTab>
  </BaseTabs>

  <employee-dialog ref="employeeDialog"  @callBack="onAddCallBack" :multiSelectMode="true" :selectionmode="'checkbox'"></employee-dialog>
</v-container>  
</template> 






<script>
  import moment from "moment";
  import HROrg from '@/components/part/10/controls/hr_organization.vue';
  import EmployeeDialog from '@/components/part/10/controls/hr_employee_dialog.vue';

  export default {
    layout: 'default',
    middleware: 'user',

    components: {HROrg,  
        'employee-dialog':EmployeeDialog,
    },

    data: () => ({
        showAdvanceFilter:false,
        showAdvanceFilter2:false,

       selectedOrgOld:null,
       selectedWgOld:null,
       dataOrgCompanyOld:null,
       selectedEmployeeTypeOld: null,
       selectedJobOld:null,
       selectedPositionOld:null,
       selectedEduOld:null,

       selectedOrgOld2:null,
       selectedWgOld2:null,
       dataOrgCompanyOld2:null,
       selectedEmployeeTypeOld2: null,
       selectedJobOld2:null,
       selectedPositionOld2:null,
       selectedEduOld2:null,

       selectedOrg:null,
       selectedWg:null,
       dataOrgCompany:null,
       selectedEmployeeType: null,
       selectedJob:null,
       selectedPosition:null,
       selectedEdu:null,
       selectedStatus: 'A',
       selectedNation: 'ALL',
       searchText:'',
       selectedAppFrom:null,
       selectedAppTo: null,

       selectedOrg2:null,
       selectedWg2:null,
       dataOrgCompany2:null,
       selectedEmployeeType2: null,
       selectedJob2:null,
       selectedPosition2:null,
       selectedEdu2:null,
       selectedStatus2: 'A',
       selectedNation2: 'ALL',
       searchText2:'',
       selectedAppFrom2:null,
       selectedAppTo2: null,

       orgListGrid:[],
       wgListGrid:[],
       employeeTypeListGrid: [],
       jobListGrid: [],
       positionListGrid:[],
       eduListGrid:[],


       orgList:[],
       wgList:[],
       employeeTypeList: [],
       jobList: [],
       positionList:[],
       eduList:[],
       statusList:[],
       nationList:[],

       orgList2:[],
       wgList2:[],
       employeeTypeList2: [],
       jobList2: [],
       positionList2:[],
       eduList2:[],
       statusList2:[],
       nationList2:[],


       orgListOld:[],
       wgListOld:[],
       employeeTypeListOld: [],
       jobListOld: [],
       positionListOld:[],
       eduListOld:[],

       orgListOld2:[],
       wgListOld2:[],
       employeeTypeListOld2: [],
       jobListOld2: [],
       positionListOld2:[],
       eduListOld2:[],


        header1:[],
        header2:[],


        dsoApp: {
            type: "grid",
            selpro: "hr_sel_1011060_app_emp_wg",
            updpro: "hr_upd_1011060_app_emp_wg",
            elname: [
                '_rowstatus', 'PK', 'THR_EMP_PK'
                , 'OLD_TCO_ORG_PK', 'OLD_THR_WG_PK', 'OLD_EMPLOYEE_TYPE', 'OLD_JOB_TYPE', 'OLD_POS_TYPE', 'OLD_EDU_TYPE', 'OLD_EMP_ID', 'OLD_MANAGER_PK'
                , 'NEW_TCO_ORG_PK', 'NEW_THR_WG_PK', 'NEW_EMPLOYEE_TYPE', 'NEW_JOB_TYPE', 'NEW_POS_TYPE', 'NEW_EDU_TYPE', 'NEW_EMP_ID', 'NEW_MANAGER_PK'
                , 'APPOINT_DATE', 'APPROVE_DT', 'DESCRIPTION'
            ],
          requirecol:[
            'APPOINT_DATE'
          ]
        },

        dsoApp2: {
            type: "grid",
            selpro: "hr_sel_1011060_app_his",
        },

    }),

    created() {
        this.selectedCompany = this.user.TCO_COMPANY_PK;
        this.dataOrgCompany = this.user.TCO_COMPANY_PK;
        this.selectedCompany2 = this.user.TCO_COMPANY_PK;
        this.dataOrgCompany2 = this.user.TCO_COMPANY_PK;
        this.createHeader();
      
    },



    computed:
    {
      user: function()
      {
        return this.$store.getters["auth/user"];
      },
        limitHeight() { return this.windowHeight - 245 },
    },

    mounted() {
      
    },

    watch: {
        selectedOrg: function(value){
            let org = this.orgList.find( q => q["PK"] == value);
            if(org) {
                let company_pk = org['TCO_COMPANY_PK'];
                if(this.dataOrgCompany != company_pk) {
                    this.dataOrgCompany = company_pk;
                    this.getDynamicData();
                }
            }
        },

        selectedOrgOld: function(value){
            let org = this.orgList.find( q => q["PK"] == value);
            if(org) {
                let company_pk = org['TCO_COMPANY_PK'];
                if(this.dataOrgCompanyOld != company_pk) {
                    this.dataOrgCompanyOld = company_pk;
                    this.getDynamicDataOld();
                }
            }
        },

        selectedOrg2: function(value){
            let org = this.orgList2.find( q => q["PK"] == value);
            if(org) {
                let company_pk = org['TCO_COMPANY_PK'];
                if(this.dataOrgCompany2 != company_pk) {
                    this.dataOrgCompany2 = company_pk;
                    this.getDynamicData2();
                }
            }
        },

        selectedOrgOld2: function(value){
            let org = this.orgList2.find( q => q["PK"] == value);
            if(org) {
                let company_pk = org['TCO_COMPANY_PK'];
                if(this.dataOrgCompanyOld2 != company_pk) {
                    this.dataOrgCompanyOld2 = company_pk;
                    this.getDynamicDataOld2();
                }
            }
        },
    },

    
    methods: {
        async prepareCommonData(){
            this.orgList = await this._getOrgByUser(this.user.PK);
            this.orgListOld = await this._getOrgByUser(this.user.PK);

            this.orgList2 = await this._getOrgByUser(this.user.PK);
            this.orgListOld2 = await this._getOrgByUser(this.user.PK);

            this.orgListGrid = await this._getOrgByUser(this.user.PK);
            this.wgListGrid = await this._getWorkGroup(this.selectedCompany);

            let parentCodes = [
                "HR0017", 'HR0010', 'HR0008', 'HR0011', "HR0009", 'HR0022'
            ] ;



            let listCommonCode = await this._getCommonCode2( parentCodes,  this.dataOrgCompany  );
            this.employeeTypeListGrid = listCommonCode[0];
            this.jobListGrid = listCommonCode[1];
            this.positionListGrid = listCommonCode[2];
            this.eduListGrid = listCommonCode[3];

            await this.getDynamicData();
            await this.getDynamicDataOld() ;
            await this.getDynamicData2();
            await this.getDynamicDataOld2() ;

            this.selectedStatus ='A';
            this.selectedStatus2 ='A';
        },

        async getDynamicData() {
            this.wgList = await this._getWorkGroup(this.dataOrgCompany);
            
            let parentCodes = [
                "HR0017", 'HR0010', 'HR0008', 'HR0011', "HR0009", 'HR0022'
            ] ;

            let listCommonCode = await this._getCommonCode2( parentCodes,  this.dataOrgCompany  );
            this.employeeTypeList = listCommonCode[0];
            this.jobList = listCommonCode[1];
            this.positionList = listCommonCode[2];
            this.eduList = listCommonCode[3];
            this.nationList = listCommonCode[4];
            this.statusList = listCommonCode[5];

            this.wgList.unshift({ PK: "ALL", TEXT: this.$t("select_all") });
            this.employeeTypeList.unshift({ CODE: "ALL", NAME: this.$t("select_all") });
            this.jobList.unshift({ CODE: "ALL", NAME: this.$t("select_all") });
            this.positionList.unshift({ CODE: "ALL", NAME: this.$t("select_all") });
            this.eduList.unshift({ CODE: "ALL", NAME: this.$t("select_all") });
            this.nationList.unshift({ CODE: "ALL", NAME: this.$t("select_all") });
            this.statusList.unshift({ CODE: "ALL", NAME: this.$t("select_all") });
            
            this.selectedWg="ALL";
            this.selectedEmployeeType = 'ALL';
            this.selectedJob = 'ALL';
            this.selectedPosition = 'ALL';
            this.selectedEdu = 'ALL';
        },

        async getDynamicData2() {
            this.wgList2 = await this._getWorkGroup(this.dataOrgCompany);
            
            let parentCodes = [
                "HR0017", 'HR0010', 'HR0008', 'HR0011', "HR0009", 'HR0022'
            ] ;

            let listCommonCode = await this._getCommonCode2( parentCodes,  this.dataOrgCompany  );
            this.employeeTypeList2 = listCommonCode[0];
            this.jobList2 = listCommonCode[1];
            this.positionList2 = listCommonCode[2];
            this.eduList2 = listCommonCode[3];
            this.nationList2 = listCommonCode[4];
            this.statusList2 = listCommonCode[5];

            this.wgList2.unshift({ PK: "ALL", TEXT: this.$t("select_all") });
            this.employeeTypeList2.unshift({ CODE: "ALL", NAME: this.$t("select_all") });
            this.jobList2.unshift({ CODE: "ALL", NAME: this.$t("select_all") });
            this.positionList2.unshift({ CODE: "ALL", NAME: this.$t("select_all") });
            this.eduList2.unshift({ CODE: "ALL", NAME: this.$t("select_all") });
            this.nationList2.unshift({ CODE: "ALL", NAME: this.$t("select_all") });
            this.statusList2.unshift({ CODE: "ALL", NAME: this.$t("select_all") });
            
            this.selectedWg2="ALL";
            this.selectedEmployeeType2 = 'ALL';
            this.selectedJob2 = 'ALL';
            this.selectedPosition2 = 'ALL';
            this.selectedEdu2 = 'ALL';
        },

        async getDynamicDataOld() {
            this.wgListOld = await this._getWorkGroup(this.dataOrgCompanyOld);
            
            let parentCodes = [
                "HR0017", 'HR0010', 'HR0008', 'HR0011'
            ] ;

            let listCommonCode = await this._getCommonCode2( parentCodes,  this.dataOrgCompany  );
            this.employeeTypeListOld = listCommonCode[0];
            this.jobListOld = listCommonCode[1];
            this.positionListOld = listCommonCode[2];
            this.eduListOld = listCommonCode[3];

            this.wgListOld.unshift({ PK: "ALL", TEXT: this.$t("select_all") });
            this.employeeTypeListOld.unshift({ CODE: "ALL", NAME: this.$t("select_all") });
            this.jobListOld.unshift({ CODE: "ALL", NAME: this.$t("select_all") });
            this.positionListOld.unshift({ CODE: "ALL", NAME: this.$t("select_all") });
            this.eduListOld.unshift({ CODE: "ALL", NAME: this.$t("select_all") });
            
            this.selectedWgOld="ALL";
            this.selectedEmployeeTypeOld = 'ALL';
            this.selectedJobOld = 'ALL';
            this.selectedPositionOld = 'ALL';
            this.selectedEduOld = 'ALL';
        },

        async getDynamicDataOld2() {
            this.wgListOld2 = await this._getWorkGroup(this.dataOrgCompanyOld);
            
            let parentCodes = [
                "HR0017", 'HR0010', 'HR0008', 'HR0011'
            ] ;

            let listCommonCode = await this._getCommonCode2( parentCodes,  this.dataOrgCompany  );
            this.employeeTypeListOld2 = listCommonCode[0];
            this.jobListOld2 = listCommonCode[1];
            this.positionListOld2 = listCommonCode[2];
            this.eduListOld2 = listCommonCode[3];

            this.wgListOld2.unshift({ PK: "ALL", TEXT: this.$t("select_all") });
            this.employeeTypeListOld2.unshift({ CODE: "ALL", NAME: this.$t("select_all") });
            this.jobListOld2.unshift({ CODE: "ALL", NAME: this.$t("select_all") });
            this.positionListOld2.unshift({ CODE: "ALL", NAME: this.$t("select_all") });
            this.eduListOld2.unshift({ CODE: "ALL", NAME: this.$t("select_all") });
            
            this.selectedWgOld2="ALL";
            this.selectedEmployeeTypeOld2 = 'ALL';
            this.selectedJobOld2 = 'ALL';
            this.selectedPositionOld2 = 'ALL';
            this.selectedEduOld2 = 'ALL';
        },

        async createHeader(){
            await this.prepareCommonData();

            this.header1 = [
                { title: ("emp_id")         , field: "EMP_ID"       , editable: false, type: "", fixed:true},
                { title: ("full_name")      , field: "FULL_NAME"    , editable: false, type: "",  width: 200, fixed:true},

                { title: ("old_organization")      , field: "OLD_TCO_ORG_PK"    , editable: false, type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.orgListGrid},  width: 200, group1: "from" },
                { title: ("old_work_group"), visible: false  , field: "OLD_THR_WG_PK"    , editable: false, type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.wgListGrid},  width: 200, group1: "from" },
                { title: ("old_employee_type")   ,visible: false   , field: "OLD_EMPLOYEE_TYPE"    , editable: false, type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.employeeTypeListGrid},  width: 200, group1: "from" },
                { title: ("old_job_type"), visible: false, field: "OLD_JOB_TYPE"    , editable: false, type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.jobListGrid},  width: 200, group1: "from" },
                { title: ("old_pos_type"), visible: false, field: "OLD_POS_TYPE"    , editable: false, type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.positionListGrid},  width: 200, group1: "from" },
                { title: ("old_edu_type"), visible: false , field: "OLD_EDU_TYPE"    , editable: false, type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.eduListGrid},  width: 200, group1: "from" },
                { title: ("old_emp_id") , field: "OLD_EMP_ID", editable: false, type: "", width: 200, group1: "from" },


                { title: ("new_organization")      , field: "NEW_TCO_ORG_PK"    , editable: true, type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.orgListGrid},  width: 200, group1: "to" , cellclassname: this.cellClassName},
                { title: ("new_work_group"), visible: false, field: "NEW_THR_WG_PK"    , editable: true, type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.wgListGrid},  width: 200, group1: "to" , cellclassname: this.cellClassName},
                { title: ("new_employee_type"), visible: false, field: "NEW_EMPLOYEE_TYPE"    , editable: true, type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.employeeTypeListGrid},  width: 200, group1: "to" , cellclassname: this.cellClassName},
                { title: ("new_job_type"), visible: false, field: "NEW_JOB_TYPE"    , editable: true, type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.jobListGrid},  width: 200, group1: "to" , cellclassname: this.cellClassName},
                { title: ("new_pos_type"), visible: false, field: "NEW_POS_TYPE"    , editable: true, type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.positionListGrid},  width: 200, group1: "to" , cellclassname: this.cellClassName},
                { title: ("new_edu_type"), visible: false, field: "NEW_EDU_TYPE"    , editable: true, type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.eduListGrid},  width: 200, group1: "to" , cellclassname: this.cellClassName},
                { title: ("new_emp_id"), field: "NEW_EMP_ID", editable: true, type: "", width: 200, group1: "to", cellclassname: this.cellClassName },


                { title: ("appoint_date")      , field: "APPOINT_DATE"    , editable: true, type: "date",  },
                { title: ("approve_date")      , field: "APPROVE_DT"    , editable: true, type: "date",  },
                { title: ("description")      , field: "DESCRIPTION"    , editable: true, type: "",   width: 300 },
                { title: ("times")      , field: "TIMES"    , editable: false, type: "",  },
            ];

            this.header2 =  [
                { title: ("emp_id")         , field: "EMP_ID"       , editable: false, type: "", fixed:true},
                { title: ("full_name")      , field: "FULL_NAME"    , editable: false, type: "",  width: 200, fixed:true},

                { title: ("old_organization")      , field: "OLD_TCO_ORG_PK"    , editable: false, type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.orgListGrid},  width: 200, group1: "from" },
                { title: ("old_work_group"), visible: false, field: "OLD_THR_WG_PK"    , editable: false, type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.wgListGrid},  width: 200, group1: "from" },
                { title: ("old_employee_type"), visible: false, field: "OLD_EMPLOYEE_TYPE"    , editable: false, type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.employeeTypeListGrid},  width: 200, group1: "from" },
                { title: ("old_job_type"), visible: false, field: "OLD_JOB_TYPE"    , editable: false, type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.jobListGrid},  width: 200, group1: "from" },
                { title: ("old_pos_type"), visible: false, field: "OLD_POS_TYPE"    , editable: false, type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.positionListGrid},  width: 200, group1: "from" },
                { title: ("old_edu_type"), visible: false, field: "OLD_EDU_TYPE"    , editable: false, type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.eduListGrid},  width: 200, group1: "from" },
                { title: ("old_emp_id"), field: "OLD_EMP_ID", editable: false, type: "", width: 200, group1: "from" },

                { title: ("new_organization")      , field: "NEW_TCO_ORG_PK"    , editable: false, type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.orgListGrid},  width: 200, group1: "to" , cellclassname: this.cellClassName},
                { title: ("new_work_group"), visible: false, field: "NEW_THR_WG_PK"    , editable: false, type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.wgListGrid},  width: 200, group1: "to" , cellclassname: this.cellClassName},
                { title: ("new_employee_type"), visible: false, field: "NEW_EMPLOYEE_TYPE"    , editable: false, type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.employeeTypeListGrid},  width: 200, group1: "to" , cellclassname: this.cellClassName},
                { title: ("new_job_type"), visible: false, field: "NEW_JOB_TYPE"    , editable: false, type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.jobListGrid},  width: 200, group1: "to" , cellclassname: this.cellClassName},
                { title: ("new_pos_type"), visible: false , field: "NEW_POS_TYPE"    , editable: false, type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.positionListGrid},  width: 200, group1: "to" , cellclassname: this.cellClassName},
                { title: ("new_edu_type"), visible: false , field: "NEW_EDU_TYPE"    , editable: false, type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.eduListGrid},  width: 200, group1: "to" , cellclassname: this.cellClassName},
                { title: ("new_emp_id"), field: "NEW_EMP_ID", editable: true, type: "", width: 200, group1: "to", cellclassname: this.cellClassName },

                { title: ("appoint_date")      , field: "APPOINT_DATE"    , editable: false, type: "date",  },
                { title: ("approve_date")      , field: "APPROVE_DT"    , editable: false, type: "date",  },
                { title: ("description")      , field: "DESCRIPTION"    , editable: false, type: "",   width: 300 },
                { title: ("times")      , field: "TIMES"    , editable: false, type: "",  },
            ];


        },

        cellClassName  (row, columnfield, value,rowdata) {
            if(columnfield == "NEW_TCO_ORG_PK" && rowdata.NEW_TCO_ORG_PK != rowdata.OLD_TCO_ORG_PK) {
                return "cellChanged1011060";
            }
            
            if(columnfield == "NEW_THR_WG_PK" && rowdata.NEW_THR_WG_PK != rowdata.OLD_THR_WG_PK) {
                return "cellChanged1011060";
            }

            if(columnfield == "NEW_EMPLOYEE_TYPE" && rowdata.NEW_EMPLOYEE_TYPE != rowdata.OLD_EMPLOYEE_TYPE) {
                return "cellChanged1011060";
            }

            if(columnfield == "NEW_JOB_TYPE" && rowdata.NEW_JOB_TYPE != rowdata.OLD_JOB_TYPE) {
                return "cellChanged1011060";
            }

            if(columnfield == "NEW_POS_TYPE" && rowdata.NEW_POS_TYPE != rowdata.OLD_POS_TYPE) {
                return "cellChanged1011060";
            }

            if(columnfield == "NEW_EDU_TYPE" && rowdata.NEW_EDU_TYPE != rowdata.OLD_EDU_TYPE) {
                return "cellChanged1011060";
            }

            if (columnfield == "NEW_EMP_ID" && rowdata.NEW_EMP_ID != rowdata.OLD_EMP_ID) {
                return "cellChanged1011060";
            }

            return this.cellClassStatus(rowdata);
        },

        async onSearch(){
            this.dsoApp.para = [ 
                this.selectedOrg, this.selectedWg, this.selectedEmployeeType, this.selectedJob, this.selectedPosition, this.selectedEdu,
                this.selectedOrgOld, this.selectedWgOld, this.selectedEmployeeTypeOld, this.selectedJobOld, this.selectedPositionOld, this.selectedEduOld,
                this.selectedNation, this.selectedStatus, this.searchText, this.selectedAppFrom, this.selectedAppTo
            ];

            this.$refs.idGrid.onSearch(this.dsoApp);
        },

        async onSearch2(){
            this.dsoApp2.para = [ 
                this.selectedOrg2, this.selectedWg2, this.selectedEmployeeType2, this.selectedJob2, this.selectedPosition2, this.selectedEdu2,
                this.selectedOrgOld2, this.selectedWgOld2, this.selectedEmployeeTypeOld2, this.selectedJobOld2, this.selectedPositionOld2, this.selectedEduOld2,
                this.selectedNation2, this.selectedStatus2, this.searchText2, this.selectedAppFrom2, this.selectedAppTo2
            ];

            this.$refs.idGrid2.onSearch(this.dsoApp2);
        },

        onAdd() {
            this.$refs.employeeDialog.dialogIsShow = true;
        },

        async onAddCallBack(data){
            let datas = [];
            if(!!!data) return;
        
            if( !Array.isArray(data))
            {
                datas = [data];
            } else {
                datas = data;
            }

            if(datas && datas.length <= 0) return;

            let pks = datas.map( q => q["PK"]);
            let dsoAddEmp = {
                type: "grid",
                selpro: "hr_sel_1011060_add_emp_wg",
                para : [pks.join(',')]
            }

            const result = await this._dsoCall(dsoAddEmp, 'select', false);
            if(result && result.length > 0) {
                result.forEach(q => {
                    this.$refs.idGrid.onAdd(q);
                });
            }


        },

        async onSave(){
            this.dsoApp.para = [ 
                this.selectedOrg, this.selectedWg, this.selectedEmployeeType, this.selectedJob, this.selectedPosition, this.selectedEdu,
                this.selectedOrgOld, this.selectedWgOld, this.selectedEmployeeTypeOld, this.selectedJobOld, this.selectedPositionOld, this.selectedEduOld,
                this.selectedNation, this.selectedStatus, this.searchText, this.selectedAppFrom, this.selectedAppTo
            ];

            this.$refs.idGrid.onSave(this.dsoApp);
        },

        async onDelete(){
            this.dsoApp.para = [ 
                this.selectedOrg, this.selectedWg, this.selectedEmployeeType, this.selectedJob, this.selectedPosition, this.selectedEdu,
                this.selectedOrgOld, this.selectedWgOld, this.selectedEmployeeTypeOld, this.selectedJobOld, this.selectedPositionOld, this.selectedEduOld,
                this.selectedNation, this.selectedStatus, this.searchText, this.selectedAppFrom, this.selectedAppTo
            ];

            this.$refs.idGrid.onDelete(this.dsoApp);
        },
       
        
    }
  }
</script>
<style >
    .cellChanged1011060{
        background-color: #eb8c34 !important;
    }
</style>