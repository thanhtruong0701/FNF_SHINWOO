<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize" >
  <BaseTabs>
    <BaseTab :name="$t('management')">
        <v-row class="px-4 py-1" align="center" justify="center">

            <v-col cols="12" lg="3" class="px-1 py-1">
                <HROrg :lstData="orgList" v-model="selectedOrg" :label="$t('current_organization')" ></HROrg>
            </v-col>
            
            <v-col cols="12" lg="3" class="px-1 py-1">
                <BaseSelect  :outlined="true" item-value="PK" item-text="TEXT" :label="$t('current_work_group')" :lstData="wgList" v-model="selectedWg" > </BaseSelect>
            </v-col>

            <v-col cols="12" lg="3" class="px-1 py-1">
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
                <v-row no-gutters >
                    <!-- <v-spacer></v-spacer> -->
                    <BaseButton btn_type="default" icon_type="search" :btn_text="$t('search')" @onclick="onSearch"  />
                    <BaseButton btn_type="default" icon_type="add" :btn_text="$t('add')" @onclick="onAdd"  />
                    <BaseButton btn_type="default" icon_type="save" :btn_text="$t('save')" @onclick="onProcessConfirm('SAVE', onSave) "  />
                    <BaseButton btn_type="default" icon_type="delete" :btn_text="$t('delete')" @onclick="onProcessConfirm('DELETE', onDelete)"  /> 
                </v-row>
            </v-col>

        </v-row>

        <v-row class="px-4 py-0" align="center" justify="center" v-show="showAdvanceFilter">

            <v-col cols="12" lg="3" class="px-1 py-1">
                <HROrg :lstData="orgListOld" v-model="selectedOrgOld" :label="$t('old_organization')" ></HROrg>
            </v-col>

            <v-col cols="12" lg="3" class="px-1 py-1">
                <BaseSelect  :outlined="true" item-value="PK" item-text="TEXT" :label="$t('old_work_group')" :lstData="wgListOld" v-model="selectedWgOld" > </BaseSelect>
            </v-col>

            <v-col cols="12" lg="3" class="px-1 py-1">
                <BaseInput :outlined="true" :clearable="false"  :label="$t('name_id')" v-model="searchText" @keyPressEnter="onSearch"  ></BaseInput>
            </v-col>

            <v-col  cols="12" lg="3" class="px-1 py-1 " v-show="report1 && report1.length > 0">
                        <table width="100%" cellspacing="0" cellspading="0">
                            <tr>
                                <td> <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('report_list')" :lstData="report1" v-model="selectedReport"> </BaseSelect></td>
                                <td width="25px"><BaseButton btn_type="icon" icon_type="excel" :btn_text="$t('print')" @onclick="onReport1" v-bind:disabled.sync="isProcessing" /></td>
                            </tr>
                        </table>
            </v-col>

        </v-row>


        <v-row class="px-4 py-0" align="center" justify="center">
            <v-col cols="12" lg="3" class="px-1 py-1">
                <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('select')" :lstData="selectList1" v-model="selectedList1" > </BaseSelect>
            </v-col>

            <v-col cols="12" lg="6" class="px-1 py-1" v-if="selectedList1 === 'EMPLOYEE_TYPE'">
                <v-row no-gutters > 
                    <v-col cols="12" lg="6" class="px-1 py-1">
                        <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('current_employee_type')" :lstData="employeeTypeList" v-model="selectedEmployeeType" > </BaseSelect>
                    </v-col>
                    <v-col cols="12" lg="6" class="px-1 py-1 ">
                         <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('old_employee_type')" :lstData="employeeTypeListOld" v-model="selectedEmployeeTypeOld" > </BaseSelect>
                    </v-col>
                </v-row>
            </v-col>

            <v-col cols="12" lg="6" class="px-1 py-1" v-if="selectedList1 === 'JOB'">
                <v-row no-gutters > 
                    <v-col cols="12" lg="6" class="px-1 py-1">
                        <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('current_job')" :lstData="jobList" v-model="selectedJob" > </BaseSelect>
                    </v-col>
                    <v-col cols="12" lg="6" class="px-1 py-1 ">
                         <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('old_job')" :lstData="jobListOld" v-model="selectedJobOld" > </BaseSelect>
                    </v-col>
                </v-row>
            </v-col>

            <v-col cols="12" lg="6" class="px-1 py-1" v-if="selectedList1 === 'POSITION'">
                <v-row no-gutters > 
                    <v-col cols="12" lg="6" class="px-1 py-1">
                        <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('current_position')" :lstData="positionList" v-model="selectedPosition" > </BaseSelect>
                    </v-col>
                    <v-col cols="12" lg="6" class="px-1 py-1 ">
                         <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('old_position')" :lstData="positionListOld" v-model="selectedPositionOld" > </BaseSelect>
                    </v-col>
                </v-row>
            </v-col>

            <v-col cols="12" lg="6" class="px-1 py-1" v-if="selectedList1 === 'EDUCATION'">
                <v-row no-gutters > 
                    <v-col cols="12" lg="6" class="px-1 py-1">
                        <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('current_education')" :lstData="eduList" v-model="selectedEdu" > </BaseSelect>
                    </v-col>
                    <v-col cols="12" lg="6" class="px-1 py-1 ">
                         <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('old_education')" :lstData="eduListOld" v-model="selectedEduOld" > </BaseSelect>
                    </v-col>
                </v-row>
            </v-col>

            <v-col cols="12" lg="6" class="px-1 py-1" v-if="selectedList1 === 'APPLY'">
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
            </v-col>

        </v-row>

        <BaseGridView :headertype="1" ref='idGrid' :height="limitHeight" :header="header1" :editable="true" :selectionmode="'singlecell'"></BaseGridView>
    </BaseTab>

    <!---------TAB     HISTORY---------------->

    <BaseTab :name="$t('history')" :eager="false">

        <v-row class="px-4 py-1" align="center" justify="center">


            <v-col cols="12" lg="3" class="px-1 py-1">
                <HROrg :lstData="orgList2" v-model="selectedOrg2" :label="$t('current_organization')" ></HROrg>
            </v-col>

            <v-col cols="12" lg="3" class="px-1 py-1">
                <BaseSelect  :outlined="true" item-value="PK" item-text="TEXT" :label="$t('current_work_group')" :lstData="wgList2" v-model="selectedWg2" > </BaseSelect>
            </v-col>

            <v-col cols="12" lg="3" class="px-1 py-1">
                <v-row no-gutters >
                    <v-col cols="12" lg="6" class="px-1 py-1">
                        <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('nation')" :lstData="nationList2" v-model="selectedNation2" > </BaseSelect>
                    </v-col>
                    <v-col cols="12" lg="6" class="px-1 py-1 ">
                        <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('status')" :lstData="statusList2" v-model="selectedStatus2" > </BaseSelect>
                    </v-col>
                </v-row>
            </v-col>

            <v-col cols="12" lg="1" class="px-1 py-1">
               <v-row no-gutters>
                   <!-- <v-spacer></v-spacer> -->
                    <BaseButton btn_type="default" icon_type="search" :btn_text="$t('search')" @onclick="onSearch2"  />
               </v-row>
            </v-col>


        </v-row>


        <v-row class="px-4 py-0" align="center" justify="center" v-show="showAdvanceFilter2">


            <v-col cols="12" lg="3" class="px-1 py-1">
                <HROrg :lstData="orgListOld2" v-model="selectedOrgOld2" :label="$t('old_organization')" ></HROrg>
            </v-col>

            <v-col cols="12" lg="3" class="px-1 py-1">
                <BaseSelect  :outlined="true" item-value="PK" item-text="TEXT" :label="$t('old_work_group')" :lstData="wgListOld2" v-model="selectedWgOld2" > </BaseSelect>
            </v-col>

             <v-col cols="12" lg="3" class="px-1 py-1">
                <BaseInput :outlined="true" :clearable="false"  :label="$t('name_id')" v-model="searchText2" @keyPressEnter="onSearch2"  ></BaseInput>
            </v-col>

            <v-col cols="12" lg="1" class="px-1 py-1">
               <v-row no-gutters>
               </v-row>
            </v-col>

        </v-row>


        <v-row class="px-4 py-0" align="center" justify="center">

            <v-col cols="12" lg="3" class="px-1 py-1">
                <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('select')" :lstData="selectList2" v-model="selectedList2" > </BaseSelect>
            </v-col>

            <v-col cols="12" lg="6" class="px-1 py-1" v-if="selectedList2 === 'EMPLOYEE_TYPE'">
                <v-row no-gutters > 
                    <v-col cols="12" lg="6" class="px-1 py-1">
                        <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('current_employee_type')" :lstData="employeeTypeList2" v-model="selectedEmployeeType2" > </BaseSelect>
                    </v-col>
                    <v-col cols="12" lg="6" class="px-1 py-1 ">
                         <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('old_employee_type')" :lstData="employeeTypeListOld2" v-model="selectedEmployeeTypeOld2" > </BaseSelect>
                    </v-col>
                </v-row>
            </v-col>

             <v-col cols="12" lg="6" class="px-1 py-1" v-if="selectedList2 === 'JOB'">
                <v-row no-gutters > 
                    <v-col cols="12" lg="6" class="px-1 py-1">
                        <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('current_job')" :lstData="jobList2" v-model="selectedJob2" > </BaseSelect>
                    </v-col>
                    <v-col cols="12" lg="6" class="px-1 py-1 ">
                         <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('old_job')" :lstData="jobListOld2" v-model="selectedJobOld2" > </BaseSelect>
                    </v-col>
                </v-row>
            </v-col>

            <v-col cols="12" lg="6" class="px-1 py-1" v-if="selectedList2 === 'POSITION'">
                <v-row no-gutters > 
                    <v-col cols="12" lg="6" class="px-1 py-1">
                        <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('current_position')" :lstData="positionList2" v-model="selectedPosition2" > </BaseSelect>
                    </v-col>
                    <v-col cols="12" lg="6" class="px-1 py-1 ">
                         <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('old_position')" :lstData="positionListOld2" v-model="selectedPositionOld2" > </BaseSelect>
                    </v-col>
                </v-row>
            </v-col>

             <v-col cols="12" lg="6" class="px-1 py-1" v-if="selectedList2 === 'EDUCATION'">
                <v-row no-gutters > 
                    <v-col cols="12" lg="6" class="px-1 py-1">
                        <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('current_education')" :lstData="eduList2" v-model="selectedEdu2" > </BaseSelect>
                    </v-col>
                    <v-col cols="12" lg="6" class="px-1 py-1 ">
                         <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('old_education')" :lstData="eduListOld2" v-model="selectedEduOld2" > </BaseSelect>
                    </v-col>
                </v-row>
            </v-col>

            <v-col cols="12" lg="6" class="px-1 py-1" v-if="selectedList2 === 'APPLY'">
                <v-row no-gutters > 
                    <v-col cols="12" lg="6" class="px-1 py-1">
                        <BaseDatePicker null v-model="selectedAppFrom2" outlined  :label="$t('app_from')"  :clearable="false"></BaseDatePicker>
                    </v-col>
                    <v-col cols="12" lg="6" class="px-1 py-1 ">
                         <BaseDatePicker null v-model="selectedAppTo2" outlined  :label="$t('app_to')"  :clearable="false"></BaseDatePicker>
                    </v-col>
                </v-row>
            </v-col>

            <v-col cols="12" lg="1" class="px-1 py-1">
               <v-row no-gutters>
               </v-row>
            </v-col>


        </v-row>

        <BaseGridView :headertype="1" ref='idGrid2' :height="limitHeight" :header="header2" :editable="true" :selectionmode="'singlecell'"></BaseGridView>


    </BaseTab>
  </BaseTabs>

  <employee-dialog ref="employeeDialog"  @callBack="onAddCallBack" :multiSelectMode="true"></employee-dialog>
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
        showAdvanceFilter:true,
        showAdvanceFilter2:true,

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
       employeeTypeListGrid2: [],
       jobListGrid: [],
       jobListGrid2: [],
       positionListGrid:[],
       positionListGrid2:[],
       eduListGrid:[],
       eduListGrid2:[],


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
       wgListGrid2:[],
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

        report1: [],
        selectedReport: '',
        report2: [],
        selectedReport2: '',

        selectedList1:'EMPLOYEE_TYPE',
        selectedList2:'EMPLOYEE_TYPE',

        dsoApp: {
            type: "grid",
            selpro: "hr_sel_1011060_app_emp",
            updpro: "hr_upd_1011060_app_emp",
            elname: [
                '_rowstatus', 'PK', 'THR_EMP_PK'
                , 'OLD_TCO_ORG_PK' , 'OLD_THR_WG_PK', 'OLD_EMPLOYEE_TYPE', 'OLD_JOB_TYPE', 'OLD_POS_TYPE', 'OLD_EDU_TYPE', 'OLD_MANAGER_PK'	
                , 'NEW_TCO_ORG_PK', 'NEW_THR_WG_PK', 'NEW_EMPLOYEE_TYPE', 'NEW_JOB_TYPE', 'NEW_POS_TYPE', 'NEW_EDU_TYPE', 'NEW_MANAGER_PK'	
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
        this.prepareCommonData();
        this.reportjs = require("./js/1011060.js");
            if(!!this.reportjs) {
                Object.assign(this, this.reportjs.default);
        }
      
    },



    computed:
    {
      user: function()
      {
        return this.$store.getters["auth/user"];
      },

      limitHeight() { return 600 },

      selectList1() {
      return [
        { CODE: "EMPLOYEE_TYPE", NAME: this.$t("employee_type") },
        { CODE: "JOB", NAME: this.$t("job") },
        { CODE: "POSITION", NAME: this.$t("position") },
        { CODE: "EDUCATION", NAME: this.$t("education") },
        { CODE: "APPLY", NAME: this.$t("apply") },

      ];
    },

    selectList2() {
      return [
        { CODE: "EMPLOYEE_TYPE", NAME: this.$t("employee_type") },
        { CODE: "JOB", NAME: this.$t("job") },
        { CODE: "POSITION", NAME: this.$t("position") },
        { CODE: "EDUCATION", NAME: this.$t("education") },
        { CODE: "APPLY", NAME: this.$t("apply") },

      ];
    },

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

         selectedList1: function(value){
            switch(value) {
                case 'EMPLOYEE_TYPE' :
                    this.selectedJob = 'ALL';
                    this.selectedJobOld ='ALL';
                    this.selectedPosition = 'ALL';
                    this.selectedPositionOld = 'ALL';
                    this.selectedEdu = 'ALL';
                    this.selectedEduOld = 'ALL';
                    this.selectedAppFrom = null;
                    this.selectedAppTo =  null ;
                    break;
                case 'JOB':
                    this.selectedEmployeeType = 'ALL';
                    this.selectedEmployeeTypeOld = 'ALL';
                    this.selectedPosition = 'ALL';
                    this.selectedPositionOld = 'ALL';
                    this.selectedEdu = 'ALL';
                    this.selectedEduOld = 'ALL';
                    this.selectedAppFrom = null;
                    this.selectedAppTo =  null ;
                    break;

                case 'POSITION':
                    this.selectedEmployeeType = 'ALL';
                    this.selectedEmployeeTypeOld = 'ALL';
                    this.selectedJob = 'ALL';
                    this.selectedJobOld ='ALL';
                    this.selectedEdu = 'ALL';
                    this.selectedEduOld = 'ALL';
                    this.selectedAppFrom = null;
                    this.selectedAppTo =  null ;
                    break;

                case 'EDUCATION':
                    this.selectedEmployeeType = 'ALL';
                    this.selectedEmployeeTypeOld = 'ALL';
                    this.selectedJob = 'ALL';
                    this.selectedJobOld ='ALL';
                    this.selectedPosition = 'ALL';
                    this.selectedPositionOld = 'ALL';
                    this.selectedAppFrom = null;
                    this.selectedAppTo =  null ;
                    break;

                default:
                    this.selectedEmployeeType = 'ALL';
                    this.selectedEmployeeTypeOld = 'ALL';
                    this.selectedJob = 'ALL';
                    this.selectedJobOld ='ALL';
                    this.selectedPosition = 'ALL';
                    this.selectedPositionOld = 'ALL';
                    this.selectedEdu = 'ALL';
                    this.selectedEduOld = 'ALL';
                    
                }
                
        },

        selectedList2: function(value){
            switch(value) {
                case 'EMPLOYEE_TYPE' :
                    this.selectedJob2 = 'ALL';
                    this.selectedJobOld2 ='ALL';
                    this.selectedPosition2 = 'ALL';
                    this.selectedPositionOld2 = 'ALL';
                    this.selectedEdu2 = 'ALL';
                    this.selectedEduOld2 = 'ALL';
                    this.selectedAppFrom2 = null;
                    this.selectedAppTo2 =  null ;
                    break;
                case 'JOB':
                    this.selectedEmployeeType2 = 'ALL';
                    this.selectedEmployeeTypeOld2 = 'ALL';
                    this.selectedPosition2 = 'ALL';
                    this.selectedPositionOld2 = 'ALL';
                    this.selectedEdu2 = 'ALL';
                    this.selectedEduOld2 = 'ALL';
                    this.selectedAppFrom2 = null;
                    this.selectedAppTo2 =  null ;
                    break;

                case 'POSITION':
                    this.selectedEmployeeType2 = 'ALL';
                    this.selectedEmployeeTypeOld2 = 'ALL';
                    this.selectedJob2 = 'ALL';
                    this.selectedJobOld2 ='ALL';
                    this.selectedEdu2 = 'ALL';
                    this.selectedEduOld2 = 'ALL';
                    this.selectedAppFrom2 = null;
                    this.selectedAppTo2 =  null ;
                    break;

                case 'EDUCATION':
                    this.selectedEmployeeType2 = 'ALL';
                    this.selectedEmployeeTypeOld2 = 'ALL';
                    this.selectedJob2 = 'ALL';
                    this.selectedJobOld2 ='ALL';
                    this.selectedPosition2 = 'ALL';
                    this.selectedPositionOld2 = 'ALL';
                    this.selectedAppFrom2 = null;
                    this.selectedAppTo2 =  null ;
                    break;

                default:
                    this.selectedEmployeeType2 = 'ALL';
                    this.selectedEmployeeTypeOld2 = 'ALL';
                    this.selectedJob2 = 'ALL';
                    this.selectedJobOld2 ='ALL';
                    this.selectedPosition2 = 'ALL';
                    this.selectedPositionOld2 = 'ALL';
                    this.selectedEdu2 = 'ALL';
                    this.selectedEduOld2 = 'ALL';
                    
                }
                
        }

    },

    
    methods: {
        async prepareCommonData(){
            this.orgList = await this._getOrgByUser(this.user.PK);
            this.orgListOld = await this._getOrgByUser(this.user.PK);

            this.orgList2 = await this._getOrgByUser(this.user.PK);
            this.orgListOld2 = await this._getOrgByUser(this.user.PK);

            this.orgListGrid = await this._getOrgByUser(this.user.PK);
            this.wgListGrid = await this._getWorkGroup(this.selectedCompany);

            this.report1 = await this._getReportList('1011060','MANAGEMENT', this.selectedCompany);
            this.report2 = await this._getReportList('1011060','HISTORY', this.selectedCompany);
            

            await this.getDynamicData();
            await this.getDynamicDataOld() ;
            await this.getDynamicData2();
            await this.getDynamicDataOld2() ;

            this.selectedStatus ='A';
            this.selectedStatus2 ='A';
        },

        async getDynamicData() {
            this.wgList = await this._getWorkGroup(this.dataOrgCompany);
            this.wgListGrid = JSON.parse(JSON.stringify(this.wgList));
            
            let parentCodes = [
                "HR0017", 'HR0010', 'HR0008', 'HR0011', "HR0009", 'HR0022'
            ] ;
            let listCommonCode = await this._getCommonCode2( parentCodes,  this.dataOrgCompany  );

            this.employeeTypeListGrid = [...listCommonCode[0]];
            this.jobListGrid = [...listCommonCode[1]];
            this.positionListGrid = [...listCommonCode[2]];
            this.eduListGrid = [...listCommonCode[3]];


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

            this.createHeader();
        },

        async getDynamicData2() {
            this.wgList2 = await this._getWorkGroup(this.dataOrgCompany2);
            this.wgListGrid2 = JSON.parse(JSON.stringify(this.wgList2));
            
            let parentCodes = [
                "HR0017", 'HR0010', 'HR0008', 'HR0011', "HR0009", 'HR0022'
            ] ;

            let listCommonCode = await this._getCommonCode2( parentCodes,  this.dataOrgCompany2  );

            this.employeeTypeListGrid2 = [...listCommonCode[0]];
            this.jobListGrid2 = [...listCommonCode[1]];
            this.positionListGrid2 = [...listCommonCode[2]];
            this.eduListGrid2 = [...listCommonCode[3]];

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

            this.createHeader2();
        },

        async getDynamicDataOld() {
            this.wgListOld = await this._getWorkGroup(this.dataOrgCompanyOld);
            
            
            let parentCodes = [
                "HR0017", 'HR0010', 'HR0008', 'HR0011'
            ] ;

            let listCommonCode = await this._getCommonCode2( parentCodes,  this.dataOrgCompanyOld  );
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
            this.wgListOld2 = await this._getWorkGroup(this.dataOrgCompanyOld2);
            
            let parentCodes = [
                "HR0017", 'HR0010', 'HR0008', 'HR0011'
            ] ;

            let listCommonCode = await this._getCommonCode2( parentCodes,  this.dataOrgCompanyOld2  );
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
            //await this.prepareCommonData();

            this.header1 = [
                { title: ("emp_id")         , field: "EMP_ID"       , editable: false, type: "", fixed:true},
                { title: ("full_name")      , field: "FULL_NAME"    , editable: false, type: "",  width: 200, fixed:true},

                { title: ("old_organization")      , field: "OLD_TCO_ORG_PK"    , editable: false, type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.orgListGrid},  width: 200, group1: "from" },
                { title: ("old_work_group")      , field: "OLD_THR_WG_PK"    , editable: false, type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.wgListGrid},  width: 200, group1: "from" },
                { title: ("old_employee_type")      , field: "OLD_EMPLOYEE_TYPE"    , editable: false, type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.employeeTypeListGrid},  width: 200, group1: "from" },
                { title: ("old_job_type")      , field: "OLD_JOB_TYPE"    , editable: false, type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.jobListGrid},  width: 200, group1: "from" },
                { title: ("old_pos_type")      , field: "OLD_POS_TYPE"    , editable: false, type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.positionListGrid},  width: 200, group1: "from" },
                { title: ("old_edu_type")      , field: "OLD_EDU_TYPE"    , editable: false, type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.eduListGrid},  width: 200, group1: "from" },

                { title: ("new_organization")      , field: "NEW_TCO_ORG_PK"    , editable: true, type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.orgListGrid},  width: 200, group1: "to" , cellclassname: this.cellClassName},
                { title: ("new_work_group")      , field: "NEW_THR_WG_PK"    , editable: true, type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.wgListGrid},  width: 200, group1: "to" , cellclassname: this.cellClassName},
                { title: ("new_employee_type")      , field: "NEW_EMPLOYEE_TYPE"    , editable: true, type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.employeeTypeListGrid},  width: 200, group1: "to" , cellclassname: this.cellClassName},
                { title: ("new_job_type")      , field: "NEW_JOB_TYPE"    , editable: true, type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.jobListGrid},  width: 200, group1: "to" , cellclassname: this.cellClassName},
                { title: ("new_pos_type")      , field: "NEW_POS_TYPE"    , editable: true, type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.positionListGrid},  width: 200, group1: "to" , cellclassname: this.cellClassName},
                { title: ("new_edu_type")      , field: "NEW_EDU_TYPE"    , editable: true, type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.eduListGrid},  width: 200, group1: "to" , cellclassname: this.cellClassName},

                { title: ("appoint_date")      , field: "APPOINT_DATE"    , editable: true, type: "date",  },
                { title: ("appoint_status")      , field: "UPDATE_STATUS"    , editable: false, type: "",   width: 150 },
                { title: ("approve_date")      , field: "APPROVE_DT"    , editable: true, type: "date",  },
                { title: ("description")      , field: "DESCRIPTION"    , editable: true, type: "",   width: 300 },
                
                { title: ("times")      , field: "TIMES"    , editable: false, type: "",  },
            ];
        },

        async createHeader2(){
            this.header2 =  [
                { title: ("emp_id")         , field: "EMP_ID"       , editable: false, type: "", fixed:true},
                { title: ("full_name")      , field: "FULL_NAME"    , editable: false, type: "",  width: 200, fixed:true},

                { title: ("old_organization")      , field: "OLD_TCO_ORG_PK"    , editable: false, type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.orgListGrid},  width: 200, group1: "from" },
                { title: ("old_work_group")      , field: "OLD_THR_WG_PK"    , editable: false, type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.wgListGrid2},  width: 200, group1: "from" },
                { title: ("old_employee_type")      , field: "OLD_EMPLOYEE_TYPE"    , editable: false, type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.employeeTypeListGrid},  width: 200, group1: "from" },
                { title: ("old_job_type")      , field: "OLD_JOB_TYPE"    , editable: false, type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.jobListGrid2},  width: 200, group1: "from" },
                { title: ("old_pos_type")      , field: "OLD_POS_TYPE"    , editable: false, type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.positionListGrid2},  width: 200, group1: "from" },
                { title: ("old_edu_type")      , field: "OLD_EDU_TYPE"    , editable: false, type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.eduListGrid2},  width: 200, group1: "from" },

                { title: ("new_organization")      , field: "NEW_TCO_ORG_PK"    , editable: false, type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.orgListGrid},  width: 200, group1: "to" , cellclassname: this.cellClassName},
                { title: ("new_work_group")      , field: "NEW_THR_WG_PK"    , editable: false, type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.wgListGrid2},  width: 200, group1: "to" , cellclassname: this.cellClassName},
                { title: ("new_employee_type")      , field: "NEW_EMPLOYEE_TYPE"    , editable: false, type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.employeeTypeListGrid2},  width: 200, group1: "to" , cellclassname: this.cellClassName},
                { title: ("new_job_type")      , field: "NEW_JOB_TYPE"    , editable: false, type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.jobListGrid2},  width: 200, group1: "to" , cellclassname: this.cellClassName},
                { title: ("new_pos_type")      , field: "NEW_POS_TYPE"    , editable: false, type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.positionListGrid2},  width: 200, group1: "to" , cellclassname: this.cellClassName},
                { title: ("new_edu_type")      , field: "NEW_EDU_TYPE"    , editable: false, type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.eduListGrid2},  width: 200, group1: "to" , cellclassname: this.cellClassName},

                { title: ("appoint_date")      , field: "APPOINT_DATE"    , editable: false, type: "date",  },
                { title: ("appoint_status")      , field: "UPDATE_STATUS"    , editable: false, type: "",   width: 150 },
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

            return this.cellClassStatus(rowdata);
        },

        getParameter(){
            let para = [ 
                this.selectedOrg, this.selectedWg, this.selectedEmployeeType, this.selectedJob, this.selectedPosition, this.selectedEdu,
                this.selectedOrgOld, this.selectedWgOld, this.selectedEmployeeTypeOld, this.selectedJobOld, this.selectedPositionOld, this.selectedEduOld,
                this.selectedNation, this.selectedStatus, this.searchText, this.selectedAppFrom, this.selectedAppTo
            ];

            return para;
        },

        getParameter2(){
            let para = [ 
                this.selectedOrg2, this.selectedWg2, this.selectedEmployeeType2, this.selectedJob2, this.selectedPosition2, this.selectedEdu2,
                this.selectedOrgOld2, this.selectedWgOld2, this.selectedEmployeeTypeOld2, this.selectedJobOld2, this.selectedPositionOld2, this.selectedEduOld2,
                this.selectedNation2, this.selectedStatus2, this.searchText2, this.selectedAppFrom2, this.selectedAppTo2
            ];

            return para;
        },

        async onSearch(){
            this.dsoApp.para = this.getParameter();

            this.$refs.idGrid.onSearch(this.dsoApp);
        },

        async onSave(){
            this.dsoApp.para = this.getParameter();

            this.$refs.idGrid.onSave(this.dsoApp);
        },

        async onDelete(){
            this.dsoApp.para = this.getParameter();

            this.$refs.idGrid.onDelete(this.dsoApp);
        },

        async onSearch2(){
            this.dsoApp2.para = this.getParameter2();

            this.$refs.idGrid2.onSearch(this.dsoApp2);
        },

        onAdd() {
            this.$refs.employeeDialog.dialogIsShow = true;
        },

        async onReport1() {
            this.isPrinting = true;
            let reportInfo = this.report1.find((x) => x.CODE === this.selectedReport);
            await this.print(this, reportInfo);
            this.isPrinting = false;
        },
        async onReport2() {
            this.isPrinting = true;
            let reportInfo = this.report2.find((x) => x.CODE === this.selectedReport2);
            await this.print2(this, reportInfo);
            this.isPrinting = false;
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
                selpro: "hr_sel_1011060_add_emp",
                para : [pks.join(',')]
            }

            const result = await this._dsoCall(dsoAddEmp, 'select', false);
            if(result && result.length > 0) {
                result.forEach(q => {
                    this.$refs.idGrid.onAdd(q);
                });
            }
        },
    }
  }
</script>
<style >
    .cellChanged1011060{
        background-color: #eb8c34 !important;
    }
</style>