<template>
    <v-container fluid class="px-0 pt-0" v-resize="onResize">
        <v-row class="px-6 py-2">
                <v-col cols='12' lg='3' class="px-2 py-0">
                       <BaseSelect :outlined="true"  item-value="PK" item-text="TEXT" :label="$t('organization')" :lstData="orgList" v-model="selectedOrg" 
                            prepend-inner-icon="mdi-microsoft-xbox-controller-menu" 
                                  @click:prepend-inner="openOrgList"> </BaseSelect>  
                </v-col>

                <v-col cols="12" lg="3" class="px-2 py-0">
                    <v-row no-gutters>
                      <v-col cols="12" md="6"  class="px-1 py-0">
                        <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('positon')" :lstData="posList" v-model="selectedPos"  > </BaseSelect>  
                      </v-col>
                      <v-col cols="12" md="6"  class="px-1 py-0">
                        <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('emp_type')" :lstData="emp_typeList" v-model="selectedEmp_type"  > </BaseSelect>  
                      </v-col>
                    </v-row>   
                </v-col>

                  <v-col cols="12" lg="3" class="px-2 py-0">
                    <v-row no-gutters>
                      <v-col cols="12" md="6"  class="px-1 py-0">
                        <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('result_by')" :lstData="resultList" v-model="selectedResult"  > </BaseSelect>  
                      </v-col>
                      <v-col cols="12" md="6"  class="px-1 py-0">
                        <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('status')" :lstData="statusList" v-model="selectedStatus"  > </BaseSelect>  
                      </v-col>
                    </v-row>   
                </v-col>

                <v-col cols='12' lg='3' class="px-2 py-0">
                    <v-row>
                        <v-spacer></v-spacer>
                            <BaseButton btn_type="default" icon_type="search" :btn_text="$t('search')"     @onclick="onSearch" v-bind:disabled.sync="isProcessing" />
                            <BaseButton btn_type="default" icon_type="save" :btn_text="$t('save')"       @onclick="actionProcess='SAVE'; onProcessConfirm('SAVE',onSave)" v-bind:disabled.sync="isProcessing" />
                            <BaseButton btn_type="default" icon_type="delete" :btn_text="$t('delete')"       @onclick="actionProcess='DELETE'; onProcessConfirm('DELETE',onDelete)" v-bind:disabled.sync="isProcessing" />
                    </v-row>
                </v-col>
         </v-row>

         <v-row class="px-6 py-0">
                <v-col cols='12' lg='3' class="px-2 py-0">
                       <BaseInput :outlined="true"  :clearable="false"  :label="$t('search_name_id')" v-model="selectedSearchText" ></BaseInput>
                </v-col>

                <v-col cols="12" lg="3" class="px-2 py-0">
                    <v-row no-gutters>
                      <v-col cols="12" md="6"  class="px-1 py-0">
                          <BaseDatePicker null v-model="selectedReceive_dt_from" outlined  :label="$t('recieve_dt_from')"  ></BaseDatePicker>
                      </v-col>
                      <v-col cols="12" md="6"  class="px-1 py-0">
                          <BaseDatePicker null v-model="selectedReceive_dt_to" outlined  :label="$t('recieve_dt_to')"  ></BaseDatePicker>
                      </v-col>
                    </v-row>   
                </v-col>

                  <v-col cols="12" lg="3" class="px-2 py-0">
                    <v-row no-gutters>
                      <v-col cols="12" md="6"  class="px-1 py-0">
                        <BaseDatePicker null v-model="selectedExpire_dt_from" outlined  :label="$t('expiry_dt_from')"  ></BaseDatePicker>
                      </v-col>
                      <v-col cols="12" md="6"  class="px-1 py-0">
                        <BaseDatePicker null v-model="selectedExpire_dt_to" outlined  :label="$t('expiry_dt_to')"  ></BaseDatePicker>
                      </v-col>
                    </v-row>   
                </v-col>

                <v-col cols='12' lg='3' class="px-2 py-0">
                    <v-row no-gutters>
                      <v-col cols="12" md="11"  class="px-1 py-0">
                        <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('report_list')" :lstData="reportList" v-model="selectedReport"  > </BaseSelect>
                      </v-col>
                      <v-col cols="12" md="1"  class="px-1 py-0">                        
                        <BaseButton btn_type="icon" icon_type="excel" setList:btn_text="$t('print')" @onclick="onReport"  />
                      </v-col>
                    </v-row>  
                </v-col>
         </v-row>

        <v-row class="px-6 py-2">
                <v-col cols='12' lg='3' class="px-2 py-0">
                    <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('request')" :lstData="requestList" v-model="selectedRequest"  > </BaseSelect>    
                </v-col>

                <v-col cols="12" lg="3" class="px-2 py-0">
                    <v-row no-gutters>
                      <v-col cols="12" md="6"  class="px-1 py-0">
                          <BaseDatePicker null v-model="selectedInterview_dt1_from" outlined  :label="$t('interview_dt1_from')"  ></BaseDatePicker>
                      </v-col>
                      <v-col cols="12" md="6"  class="px-1 py-0">
                          <BaseDatePicker null v-model="selectedInterview_dt1_to" outlined  :label="$t('interview_dt1_to')"  ></BaseDatePicker>
                      </v-col>
                    </v-row>   
                </v-col>

                  <v-col cols="12" lg="3" class="px-2 py-0">
                    <v-row no-gutters>
                      <v-col cols="12" md="6"  class="px-1 py-0">
                        <BaseDatePicker null v-model="selectedInterview_dt2_from" outlined  :label="$t('interview_dt2_from')"  ></BaseDatePicker>
                      </v-col>
                      <v-col cols="12" md="6"  class="px-1 py-0">
                        <BaseDatePicker null v-model="selectedInterview_dt2_to" outlined  :label="$t('interview_dt2_to')"  ></BaseDatePicker>
                      </v-col>
                    </v-row>   
                </v-col>

                <v-col cols='12' lg='3' class="px-2 py-0">
                    <v-row no-gutters>
                      <v-col cols="12" md="6"  class="px-1 py-0">
                        <BaseDatePicker null v-model="selectedInterview_dt3_from" outlined  :label="$t('interview_dt3_from')"  ></BaseDatePicker>
                      </v-col>
                      <v-col cols="12" md="6"  class="px-1 py-0">
                        <BaseDatePicker null v-model="selectedInterview_dt3_to" outlined  :label="$t('interview_dt3_to')"  ></BaseDatePicker>
                      </v-col>
                    </v-row>   
                </v-col>
         </v-row>

         <v-row class="px-6 py-0">
                <v-col cols='12' lg='3' class="px-2 py-0">
                     <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('request_detail')" :lstData="request_detailList" v-model="selectedRequest_detail"  > </BaseSelect>    
                </v-col>

                <v-col cols="12" lg="3" class="px-2 py-0">
                    <v-row no-gutters>
                      <v-col cols="12" md="6"  class="px-1 py-0">
                          <BaseDatePicker null v-model="selectedPeriod_from" outlined  :label="$t('period_from')"  ></BaseDatePicker>
                      </v-col>
                      <v-col cols="12" md="6"  class="px-1 py-0">
                          <BaseDatePicker null v-model="selectedPeriod_to" outlined  :label="$t('period_to')"  ></BaseDatePicker>
                      </v-col>
                    </v-row>   
                </v-col>

                  <v-col cols="12" lg="3" class="px-2 py-0">
                    <v-row no-gutters>
                      <v-col cols="12" md="6"  class="px-1 py-0">
                        <BaseDatePicker null v-model="selectedWorking_dt_from" outlined  :label="$t('working_dt_from')"  ></BaseDatePicker>
                      </v-col>
                      <v-col cols="12" md="6"  class="px-1 py-0">
                        <BaseDatePicker null v-model="selectedWorking_dt_to" outlined  :label="$t('working_dt_to')"  ></BaseDatePicker>
                      </v-col>
                    </v-row>   
                </v-col>

                <!-- <v-col cols='12' lg='3' class="px-2 py-0">
                    
                </v-col> -->
         </v-row>

        


    <BaseGridView ref='idGrid' :headertype="1" :editable="true" :height="limitHeight" :header="header1" ></BaseGridView>   
    <OrganizationDialog ref="orgDialog" :height="400" @callback="callbackOrg"></OrganizationDialog>

    </v-container>
</template>






<script>
   
import OrganizationDialog from '@/components/dialog/OrganizationDialog.vue';
import { defaults } from 'chart.js';
   
   

    export default {
        layout: 'default',
        middleware: 'user',

        components: {
             OrganizationDialog
        },

        data: () => ({

            companyList: [],
            selectedCompany:'',
            
            orgList:[],
            selectedOrg:'',

            posList:[],
            selectedPos:'',

            emp_typeList:[],
            selectedEmp_type:'',

            resultList:[],
            selectedResult:'',

            statusList:[],
            selectedStatus:'',

            selectedSearchText:'',
            selectedReceive_dt_from:'',
            selectedReceive_dt_to:'',
            selectedExpire_dt_from:'',
            selectedExpire_dt_to:'',

            reportList:[],
            selectedReport:'',

            selectedRequest:'',
            requestList:[],
            request_detailList:[],
            selectedRequest_detail:'',

            selectedInterview_dt1_from:'',
            selectedInterview_dt1_to:'',
            selectedInterview_dt2_from:'',
            selectedInterview_dt2_to:'',
            selectedInterview_dt3_from:'',
            selectedInterview_dt3_to:'',

            selectedPeriod_from:'',
            selectedPeriod_to:'',

            selectedWorking_dt_from:'',
            selectedWorking_dt_to:'',

            sexList:[],

            gradSchooltList:[],
            majorList:[],

            header1:[],

            dsoManage: {
                type: 'grid',
                selpro: 'HR_1510030_SEL_REC_MANAGE',
                updpro: 'HR_1510030_UPD_REC_MANAGE',
                elname: [
                    "_rowstatus", "PK","SEX","BIRTH_PLACE","ISSUE_DT","PLACE_PER_ID","ETHNIC_TYPE","PRESENT_ADDR","PERMANENT_ADDR",
                    "HAND_PHONE","HOME_PHONE","OTHER_CONTACT","EMAIL","HEIGHT","WEIGHT","HEALTH","MARIAL_STATUS","EDU_TYPE","GRA_SCHOOL","MAJOR",
                    "GRA_RESULT","OTHER_DEGREE","LANG_TYPE","LANG_RESULT","OTHER_LANGUAGE","COMPUTER_SKILL","EXPERIENCE_YEAR","REMARK",
                    "REC_POS_TYPE","REC_JOB_TYPE","EMP_TYPE","REC_SALARY","OTHER_REQUEST","CV_RECIEVE_DT","EXPIRY_DT","INF_FULL_YN",
                    "PRO_MINUS_NM","PRO_MINUS_CODE","INF_NOTE","INTERVIEW_DT1","ITV1_HOURS","INTERVIEW_1","INTERVIEWER1_PK","RESULT_T1","REMARK_1",
                   "INTERVIEW_DT2","ITV2_HOURS","INTERVIEW_2","INTERVIEWER2_PK","RESULT_T2","REMARK_2",
                   "INTERVIEW_DT3","ITV3_HOURS","INTERVIEW_3","INTERVIEWER3_PK","RESULT_T3","REMARK_3","PASS_YN","PASS_DT","WORKING_DT","INT_PK",
                   "RETURN_PRO_DT","REASON_RETURN","THR_REC_REQUEST_DT_PK","REC_ORG_PK"
                ],
            },     


        }),

        computed:
        {
            user: function () {
                return this.$store.getters["auth/user"];
            },
            limitHeight() { return this.windowHeight - 260 },

        },

        created() {
            this.selectedCompany = this.user.TCO_COMPANY_PK;
            this.getOrgList() ;
            this.prepareCommonData();

            let reportjs = require("./js/1510030.js");
            if(!!reportjs) {
                    Object.assign(this, reportjs.default);
            }
            
        },



        methods: {

            async prepareCommonData() {
                
                this.selectedCompany = this.user.TCO_COMPANY_PK;

                this.orgList = await this._getOrgByUser(this.user.PK);

                let parentCodes = ["HR0008","HR0017","HR0159","HR0007","HR0021","HR0014","HR0015","HR0235",
                                    "HR0011", "HR0147","HR0143","HR0144","HR0010", "HR0146" , "HR0148"] ;


                let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompany );

                this.posList = listCommonCode[0];
                this.posList.unshift({ CODE:'ALL', NAME:this.$t("Select_All") });

                this.emp_typeList = listCommonCode[1];
                this.emp_typeList.unshift({ CODE:'ALL', NAME:this.$t("Select_All") });

                this.resultList.unshift({ CODE:'4', NAME:this.$t("final_result") });
                this.resultList.unshift({ CODE:'3', NAME:this.$t("result_3") });
                this.resultList.unshift({ CODE:'2', NAME:this.$t("result_2") });
                this.resultList.unshift({ CODE:'1', NAME:this.$t("result_1") });
                this.resultList.unshift({ CODE:'ALL', NAME:this.$t("Select_All") });

                this.statusList = listCommonCode[2];
                this.statusList.unshift({ CODE:'ALL', NAME:this.$t("Select_All") });

                let dso =  {type: 'grid', selpro: 'HR_1510030_REQUEST'};
                const result = await this._dsoCall(dso, 'select', true);
                if(result) {
                     this.requestList = result;
                     }
                this.requestList.unshift({ CODE:'NON', NAME:this.$t("None_request") });
                this.requestList.unshift({ CODE:'ALL', NAME:this.$t("Select_All") });


                let dso2 =  {type: 'grid', selpro: 'HR_1510030_REQUEST_DETAIL'};
                const result2 = await this._dsoCall(dso2, 'select', true);
                if(result2) {
                     this.request_detailList = result2;
                     }
                this.request_detailList.unshift({ CODE:'ALL', NAME:this.$t("Select_All") });

                this.sexList=listCommonCode[3];
                this.birth_placeList =listCommonCode[4];
                this.place_idList =listCommonCode[5];
                this.ethnicList =listCommonCode[6];
                this.marial_statusList =listCommonCode[7];
                this.eduList = listCommonCode[8];
                this.gra_resultList = listCommonCode[9];
                this.lang_typeList = listCommonCode[10];
                this.lang_resultList = listCommonCode[11];
                this.jobList = listCommonCode[12];
                this.gradSchooltList = listCommonCode[13];
                this.majorList = listCommonCode[14];

                this.reportList = await this._getReportList('1510030', '', this.selectedCompany);

                this.createHeader();

            },

            async getOrgList() 
                {
                    this.orgList = await this._getOrgByUser(this.user.PK); 
                    this.selectedOrg = this.orgList.length > 0 ?  this.orgList[0].PK : this.selectedOrg;

                },


            async createHeader() {

                this.header1 = [
                    { title: ("organization"), field: "REC_ORG_PK", editable: false, type: "list" ,  datasource: { KEY: 'PK', VALUE: 'TEXT', data: this.orgList }, fixed: true},
                    { title: ("ID"), field: "REC_ID", editable: false, type: "" , fixed: true},
                    { title: ("full_name"), field: "REC_NM", editable: false, type: "" , fixed: true},
                    { title: ("sex"), field: "SEX", editable: true, type: "list" ,  datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.sexList }, fixed: true},
                    { title: ("birth_dt"), field: "BIRTH_DT", editable: true, type: "date", format: this.curLang.DATE_FORMAT },
                    { title: ("birth_place"), field: "BIRTH_PLACE", editable: true, type: "list" ,datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.birth_placeList }},
                    { title: ("personal_ID"), field: "PER_ID", editable: true, type: "" },
                    { title: ("issue_dt"), field: "ISSUE_DT", editable: true, type: "date" , format: this.curLang.DATE_FORMAT   },
                    { title: ("issue_place"), field: "PLACE_PER_ID", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.place_idList } },
                    { title: ("ethnic"), field: "ETHNIC_TYPE", editable: true, type: "list" , datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.ethnicList }},
                    { title: ("current_address"), field: "PRESENT_ADDR", editable: true, type: "" },
                    { title: ("permanent_address"), field: "PERMANENT_ADDR", editable: true, type: "" },
                    { title: ("hand_phone"), field: "HAND_PHONE", editable: true, type: ""},
                    { title: ("home_phone"), field: "HOME_PHONE", editable: true, type: "" },
                    { title: ("other_contact"), field: "OTHER_CONTACT", editable: true, type: "" },
                    { title: ("email"), field: "EMAIL", editable: true, type: "" },
                    { title: ("height(m)"), field: "HEIGHT", editable: true, type: "" },
                    { title: ("weight(Kg)"), field: "WEIGHT", editable: true, type: "" },
                    { title: ("state_of_health"), field: "HEALTH", editable: true, type: "" },
                    { title: ("marital_status"), field: "MARIAL_STATUS", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.marial_statusList } },
                   { title: ("education"), field: "EDU_TYPE", editable: true, type: "list",datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.eduList } },
                   { title: ("graduation_school"), field: "GRA_SCHOOL", editable: true, type: "list" ,datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.gradSchooltList } },
                   { title: ("major"), field: "MAJOR", editable: true, type: "list"   ,datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.majorList }},
                    { title: ("graduation_kind"), field: "GRA_RESULT", editable: true, type: "list" ,datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.gra_resultList } },
                    { title: ("other_certificate"), field: "OTHER_DEGREE", editable: true, type: "" },
                      { title: ("foreign_language"), field: "LANG_TYPE", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.lang_typeList } },
                    { title: ("language_certificate"), field: "LANG_RESULT", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.lang_resultList } },
                    { title: ("other_language"), field: "OTHER_LANGUAGE", editable: true, type: "" },
                   { title: ("computer_skill"), field: "COMPUTER_SKILL", editable: true, type: "" },
                   { title: ("experience"), field: "EXPERIENCE_YEAR", editable: true, type: "" },
                   { title: ("other_description"), field: "REMARK", editable: true, type: ""},
                    { title: ("position"), field: "REC_POS_TYPE", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.posList } },
                       { title: ("job"), field: "REC_JOB_TYPE", editable: true, type: "list" , datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.jobList } },
                      { title: ("emp_type"), field: "EMP_TYPE", editable: true, type: "list" , datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.emp_typeList } },
                    { title: ("salary"), field: "REC_SALARY", editable: true, type: "" },
                    { title: ("other_request"), field: "OTHER_REQUEST", editable: true, type: "" },
                   { title: ("receive_dt"), field: "CV_RECIEVE_DT", editable: true, type: "date", format: this.curLang.DATE_FORMAT  },
                   { title: ("introduction"), field: "INTRODUCITON", editable: true, type: "" },
                   { title: ("expiry_dt"), field: "EXPIRY_DT", editable: true, type: ""},
                    { title: ("full_profile"), field: "INF_FULL_YN", editable: true, type: "boolean" },
                   { title: ("minus_profiles"), field: "PRO_MINUS_NM", editable: true, type: "" },
                      { title: ("_code_pk"), field: "PRO_MINUS_CODE", editable: true, type: "" },
                    { title: ("profile_note"), field: "INF_NOTE", editable: true, type: "" },
                    { title: ("interview_dt1"), field: "INTERVIEW_DT1", editable: true, type: "date", format: this.curLang.DATE_FORMAT  },
                   { title: ("itv1_hours"), field: "ITV1_HOURS", editable: true, type: "" },
                   { title: ("interviewer1"), field: "INTERVIEW_1", editable: true, type: "" },
                   { title: ("result_1"), field: "RESULT_T1", editable: true, type: ""},
                    { title: ("remark_1"), field: "REMARK_1", editable: true, type: "" }, 
                    { title: ("interview_dt2"), field: "INTERVIEW_DT2", editable: true, type: "date", format: this.curLang.DATE_FORMAT  },
                   { title: ("itv2_hours"), field: "ITV2_HOURS", editable: true, type: "" },
                   { title: ("interviewer2"), field: "INTERVIEW_2", editable: true, type: "" },
                   { title: ("result_2"), field: "RESULT_T2", editable: true, type: ""},
                    { title: ("remark_3"), field: "REMARK_2", editable: true, type: "" }, 
                    { title: ("interview_dt3"), field: "INTERVIEW_DT3", editable: true, type: "date", format: this.curLang.DATE_FORMAT  },
                   { title: ("itv3_hours"), field: "ITV3_HOURS", editable: true, type: "" },
                   { title: ("interviewer3"), field: "INTERVIEW_3", editable: true, type: "" },
                   { title: ("result_3"), field: "RESULT_T3", editable: true, type: ""},
                    { title: ("remark_3"), field: "REMARK_3", editable: true, type: "" }, 
                      { title: ("pass"), field: "PASS_YN", editable: true, type: "boolean" },
                   { title: ("pass_dt"), field: "PASS_DT", editable: true, type: "date", format: this.curLang.DATE_FORMAT  },
                   { title: ("working_expect_dt"), field: "WORKING_DT", editable: true, type: "date", format: this.curLang.DATE_FORMAT  },
                   { title: ("return_profile_dt"), field: "RETURN_PRO_DT", editable: true, type: "date", format: this.curLang.DATE_FORMAT },
                    { title: ("reason_return"), field: "REASON_RETURN", editable: true, type: "" }, 
                       { title: ("request_detail"), field: "REQUEST_DETAIL", editable: true, type: "" },
                 
                ];
            },


            async onSearch() {
               
                let pa = [this.selectedOrg, this.selectedPos,this.selectedSearchText,this.selectedResult, 
                            this.selectedStatus, this.selectedRequest,this.selectedRequest_detail,
                            this.selectedPeriod_from, this.selectedPeriod_to, this.selectedReceive_dt_from, this.selectedReceive_dt_to,
                            this.selectedExpire_dt_from, this.selectedExpire_dt_to, this.selectedInterview_dt1_from, this.selectedInterview_dt1_to,
                            this.selectedInterview_dt2_from, this.selectedInterview_dt2_to,this.selectedInterview_dt3_from, this.selectedInterview_dt3_to,
                            this.selectedEmp_type, this.selectedWorking_dt_from, this.selectedWorking_dt_to
                        ];

                this.dsoManage.para = pa;    
                
                this.$refs.idGrid.onSearch(this.dsoManage);
            },

            async onSave() {

                  let pa = [this.selectedOrg, this.selectedPos,this.selectedSearchText,this.selectedResult, 
                            this.selectedStatus, this.selectedRequest,this.selectedRequest_detail,
                            this.selectedPeriod_from, this.selectedPeriod_to, this.selectedReceive_dt_from, this.selectedReceive_dt_to,
                            this.selectedExpire_dt_from, this.selectedExpire_dt_to, this.selectedInterview_dt1_from, this.selectedInterview_dt1_to,
                            this.selectedInterview_dt2_from, this.selectedInterview_dt2_to,this.selectedInterview_dt3_from, this.selectedInterview_dt3_to,
                            this.selectedEmp_type, this.selectedWorking_dt_from, this.selectedWorking_dt_to
                        ];

                this.dsoManage.para = pa;
                this.$refs.idGrid.onSave(this.dsoManage);
                
            },


             async onDelete() {

                 let pa = [this.selectedOrg, this.selectedPos,this.selectedSearchText,this.selectedResult, 
                            this.selectedStatus, this.selectedRequest,this.selectedRequest_detail,
                            this.selectedPeriod_from, this.selectedPeriod_to, this.selectedReceive_dt_from, this.selectedReceive_dt_to,
                            this.selectedExpire_dt_from, this.selectedExpire_dt_to, this.selectedInterview_dt1_from, this.selectedInterview_dt1_to,
                            this.selectedInterview_dt2_from, this.selectedInterview_dt2_to,this.selectedInterview_dt3_from, this.selectedInterview_dt3_to,
                            this.selectedEmp_type, this.selectedWorking_dt_from, this.selectedWorking_dt_to
                        ];

                this.dsoManage.para = pa;
                this.$refs.idGrid.onDelete(this.dsoManage);

             },


             openOrgList(){
                    this.$refs.orgDialog.dialogIsShow = true;
                },

             callbackOrg(data) {
                if(data) {
                    this.selectedOrg = data.PK;
                }
            },

           async onReport(){
                let report_no = this.selectedReport;
                let reportInfo = this.reportList.find(x => x.CODE === report_no);
                // let join_from = this.selectedJoinFrom1.replace(/[^0-9]/g, "");
                // let join_to = this.selectedJoinTo1.replace(/[^0-9]/g, "");
                let paramSearch=[];

                switch (report_no){
                  case "01":{
                          let selectedDataGrid = this.$refs.idGrid.onSelectedData();
                          let result=[];

                          if (!!selectedDataGrid)
                          {
                            let selectedDataGrids = [];
                            
                            if( !Array.isArray(selectedDataGrid))
                                {
                                    selectedDataGrids = [selectedDataGrid];
                                } 
                            else {
                                    selectedDataGrids = selectedDataGrid;
                                }

                            let selectedEmp = selectedDataGrids.map((q) => q["PK"]);
                            let p_thr_emp_pk = [selectedEmp.join(",")];
                            paramSearch = [p_thr_emp_pk ];

                            await this.print(this, reportInfo, paramSearch );
                          
                          }

                          else{
                            this.showNotification( "danger", this.$t("please_choose_emp"), "", 4000 );
                          }
                          break;
                      }     

                  default:{
                    paramSearch = [this.selectedOrg, this.selectedPos, this.selectedSearchText, this.selectedResult,
                                    this.selectedStatus, this.selectedRequest, this.selectedRequest_detail, 
                                    this.selectedPeriod_from, this.selectedPeriod_to, this.selectedReceive_dt_from, this.selectedReceive_dt_to, 
                                    this.selectedExpire_dt_from, this.selectedExpire_dt_to, this.selectedInterview_dt1_from, this.selectedInterview_dt1_to,
                                    this.selectedInterview_dt2_from, this.selectedInterview_dt2_to, this.selectedInterview_dt3_from, this.selectedInterview_dt3_to,
                                    this.selectedWorking_dt_from, this.selectedWorking_dt_to];
                    await this.print(this, reportInfo, paramSearch );
                    break;
                  }  
                }
        
            },

        }

    }
</script>


