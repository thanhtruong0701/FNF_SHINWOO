<template>
    <v-container fluid class="px-0 pt-0" v-resize="onResize" >
        
         <BaseTabs>
        <!---------------TAB:   MANAGEMENT------------------->
        <!---------------TAB:   MANAGEMENT------------------->
        <!---------------TAB:   MANAGEMENT------------------->
        <!---------------TAB:   MANAGEMENT------------------->

            <BaseTab :name="$t('MANAGEMENT')" :eager="false">
              <v-row no-gutters class="px-2 py-1" justify="center" align="center">
                <v-col cols="12" lg="3" class="px-0 py-0">
                  <v-row no-gutters>
                    <v-col cols="12" md="10"  class="px-1 py-0">
                      <BaseSelect :outlined="true" null   item-value="PK" item-text="TEXT" :label="$t('organization')" :lstData="orgList1" v-model="selectedOrg1"  
                                 v-on:change="searchWorkGroupByOrg1" prepend-inner-icon="mdi-microsoft-xbox-controller-menu" 
                                  @click:prepend-inner="openOrgList1"> </BaseSelect>                      
                    </v-col>
                  </v-row>  
                </v-col>

                <v-col cols="12" lg="3" class="px-0 py-0">
                    <v-row no-gutters>
                      <v-col cols="12" md="10"  class="px-1 py-0">
                        <BaseSelect :outlined="true" null   item-value="PK" item-text="TEXT" :label="$t('Work group')"   :lstData="wgList1" v-model="selectedGroup1" ></BaseSelect>
                      </v-col>
                      
                    </v-row>   
                </v-col>

                <v-col cols="12" lg="3" class="px-0 py-0">
                    <v-row no-gutters>
                        <v-col cols="12" md="6"  class="px-1 py-0">
                            <BaseDatePicker null v-model="selectedBegin1" outlined  :label="$t('begin')"  ></BaseDatePicker>
                        </v-col>
                        <v-col cols="12" md="6"  class="px-1 py-0">
                            <BaseDatePicker null v-model="selectedEnd1" outlined  :label="$t('end')"  ></BaseDatePicker>
                        </v-col>
                    </v-row>  
                </v-col>
               
                <v-col cols="12" lg="3" class="px-0 py-0">
                  <v-row no-gutters>
                    <v-col cols="12" md="10"  class="px-1 py-0">
                      <v-row>
                        <v-spacer></v-spacer>
                        <table width="80%" height= "100%" cellspacing="0" cellspading="0">
                                        <tr>
                                            <td>
                                                <BaseButton btn_type="icon" large icon_type="search" :btn_text="$t('search')" @onclick="onSearch1" v-bind:disabled.sync="isProcessing"/>
                                            </td>
                                            <td>
                                                <BaseButton btn_type="icon" large icon_type="save" :btn_text="$t('save')"  @onclick="onProcessConfirm('SAVE_DATA',onSave1)" v-bind:disabled.sync="isProcessing" />
                                            </td>
                                            <td>
                                                <BaseButton btn_type="icon" large icon_type="delete" :btn_text="$t('delete')"  @onclick="onProcessConfirm('DELETE_DATA',onDelete1)" v-bind:disabled.sync="isProcessing" /> 
                                            </td>
                                        </tr>
                        </table>
                      </v-row>
                    </v-col>
                  </v-row>  
                </v-col>
              </v-row>

              <!------------>
              <v-row no-gutters class="px-2 py-1" justify="center" align="center">
                <v-col cols="12" lg="3" class="px-0 py-0">
                  <v-row no-gutters>
                    <v-col cols="12" md="10"  class="px-1 py-0">
                      <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('regulation')" :lstData="regulationList1" v-model="selectedRegulation1" > </BaseSelect>          
                    </v-col>
                  </v-row>  
                </v-col>

                <v-col cols="12" lg="3" class="px-0 py-0">
                    <v-row no-gutters>
                        <v-col cols="12" md="10"  class="px-1 py-0">
                            <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('status')" :lstData="statusList1" v-model="selectedStatus1"> </BaseSelect>          
                        </v-col>
                      
                    </v-row>   
                </v-col>

                <v-col cols="12" lg="3" class="px-0 py-0">
                    <v-row no-gutters>
                        <v-col cols="12" md="12" class="px-1 py-0" > 
                            <BaseInput :outlined="true" :clearable="false"  :label="$t('search_name_id')" v-model="searchText1"  ></BaseInput> 
                        </v-col>
                    </v-row>  
                </v-col>

                <v-col cols="12" lg="3" class="px-0 py-0">
                    <v-row no-gutters>
                      <v-spacer></v-spacer>
                      <v-col cols="12" md="9"  class="px-1 py-0">
                        <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('report_list')" :lstData="reportList1" v-model="selectedReport1"  > </BaseSelect>
                      </v-col>
                      <v-col cols="12" md="1"  class="px-1 py-0">                        
                        <BaseButton btn_type="icon" large icon_type="excel" setList:btn_text="$t('print')" @onclick="onReport1"  />
                      </v-col>
                    </v-row>  
                </v-col>
              </v-row>
              <!------------>

              <BaseGridView :headertype="1" ref='idGrid1' :height="limitHeight" :header="header1" :editable="true" ></BaseGridView>

            </BaseTab>



        <!---------------TAB:   HISTORY------------------->
        <!---------------TAB:   HISTORY------------------->
        <!---------------TAB:   HISTORY------------------->
        <!---------------TAB:   HISTORY------------------->

            <BaseTab :name="$t('HISTORY')" :eager="false">
                <v-row no-gutters class="px-2 py-1" justify="center" align="center">
                <v-col cols="12" lg="3" class="px-0 py-0">
                  <v-row no-gutters>
                    <v-col cols="12" md="10"  class="px-1 py-0">
                      <BaseSelect :outlined="true" null   item-value="PK" item-text="TEXT" :label="$t('organization')" :lstData="orgList2" v-model="selectedOrg2"  
                                 v-on:change="searchWorkGroupByOrg2" prepend-inner-icon="mdi-microsoft-xbox-controller-menu" 
                                  @click:prepend-inner="openOrgList1"> </BaseSelect>                      
                    </v-col>
                  </v-row>  
                </v-col>

                <v-col cols="12" lg="3" class="px-0 py-0">
                    <v-row no-gutters>
                      <v-col cols="12" md="10"  class="px-1 py-0">
                        <BaseSelect :outlined="true" null   item-value="PK" item-text="TEXT" :label="$t('Work group')"   :lstData="wgList2" v-model="selectedGroup2" ></BaseSelect>
                      </v-col>
                      
                    </v-row>   
                </v-col>

                <v-col cols="12" lg="3" class="px-0 py-0">
                    <v-row no-gutters>
                        <v-col cols="12" md="6"  class="px-1 py-0">
                            <BaseDatePicker null v-model="selectedBegin2" outlined  :label="$t('begin')"  ></BaseDatePicker>
                        </v-col>
                        <v-col cols="12" md="6"  class="px-1 py-0">
                            <BaseDatePicker null v-model="selectedEnd2" outlined  :label="$t('end')"  ></BaseDatePicker>
                        </v-col>
                    </v-row>  
                </v-col>
               
                <v-col cols="12" lg="3" class="px-0 py-0">
                  <v-row no-gutters>
                    <v-col cols="12" md="10"  class="px-1 py-0">
                      <v-row>
                        <v-spacer></v-spacer>
                        <table width="80%" height= "100%" cellspacing="0" cellspading="0">
                                        <tr>
                                            <td>
                                                <BaseButton btn_type="icon" large icon_type="search" :btn_text="$t('search')" @onclick="onSearch2" v-bind:disabled.sync="isProcessing"/>
                                            </td>
                                        </tr>
                        </table>
                      </v-row>
                    </v-col>
                  </v-row>  
                </v-col>
              </v-row>

              <!------------>
              <v-row no-gutters class="px-2 py-1" justify="center" align="center">
                <v-col cols="12" lg="3" class="px-0 py-0">
                  <v-row no-gutters>
                    <v-col cols="12" md="10"  class="px-1 py-0">
                      <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('regulation')" :lstData="regulationList2" v-model="selectedRegulation2" > </BaseSelect>          
                    </v-col>
                  </v-row>  
                </v-col>

                <v-col cols="12" lg="3" class="px-0 py-0">
                    <v-row no-gutters>
                        <v-col cols="12" md="10"  class="px-1 py-0">
                            <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('status')" :lstData="statusList2" v-model="selectedStatus2"> </BaseSelect>          
                        </v-col>
                      
                    </v-row>   
                </v-col>

                <v-col cols="12" lg="3" class="px-0 py-0">
                    <v-row no-gutters>
                        <v-col cols="12" md="12" class="px-1 py-0" > 
                            <BaseInput :outlined="true" :clearable="false"  :label="$t('search_name_id')" v-model="searchText2"  ></BaseInput> 
                        </v-col>
                    </v-row>  
                </v-col>

                <v-col cols="12" lg="3" class="px-0 py-0">
                    <v-row no-gutters>
                      <v-spacer></v-spacer>
                      <v-col cols="12" md="9"  class="px-1 py-0">
                        <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('report_list')" :lstData="reportList2" v-model="selectedReport2"  > </BaseSelect>
                      </v-col>
                      <v-col cols="12" md="1"  class="px-1 py-0">                        
                        <BaseButton btn_type="icon" large icon_type="excel" setList:btn_text="$t('print')" @onclick="onReport2"  />
                      </v-col>
                    </v-row>  
                </v-col>
              </v-row>
              <!------------>


              <BaseGridView :headertype="1" ref='idGrid2' :height="limitHeight" :header="header1" :editable="true" ></BaseGridView>
              
            </BaseTab>

     </BaseTabs>
    
   
    <OrganizationDialog ref="orgDialog1" :height="400" @callback="callbackOrg1"></OrganizationDialog>
    <OrganizationDialog ref="orgDialog2" :height="400" @callback="callbackOrg2"></OrganizationDialog>

   

    </v-container>  
</template> 



<!---------- ////////////////////////////   SCRIPT /////////////////////////////////---------------->
<!---------- ////////////////////////////   SCRIPT /////////////////////////////////---------------->
<!---------- ////////////////////////////   SCRIPT /////////////////////////////////---------------->
<!---------- ////////////////////////////   SCRIPT /////////////////////////////////---------------->
<!---------- ////////////////////////////   SCRIPT /////////////////////////////////---------------->
<!---------- ////////////////////////////   SCRIPT /////////////////////////////////---------------->


<script>

  import moment from "moment";
  import HRImport from '@/components/part/10/controls/hr_import.vue';
  import EmployeeDialog from '@/components/part/10/controls/hr_employee_dialog.vue';
  import ActionConfirm from '@/components/dialog/ActionConfirmDialog';
  import OrganizationDialog from '@/components/dialog/OrganizationDialog.vue';
  import Swal from "sweetalert2/dist/sweetalert2.js";
  import "sweetalert2/src/sweetalert2.scss";


  export default {
    layout: 'default',
    middleware: 'user',

/////////////////////    COMPONENT   ////////////////////////////
/////////////////////    COMPONENT   ////////////////////////////

    components: {
        'hr-import' :HRImport , 
        'employee-dialog' :EmployeeDialog ,
        'action-confirm' : ActionConfirm,
        OrganizationDialog
        },

//////////////////////          DATA    ///////////////////////////
//////////////////////          DATA    ///////////////////////////

    data: () => ({

      employeeDialog:false,
      disabled_panel: false,
      isInProcessing:false,
      isProcessing:false,

      selectedStatus1:'A',
      statusList1:[],
      selectedStatus2:'A',
      statusList2:[],

      selectedNation1:'01',
      nationList1:[],
      selectedNation2:'01',
      nationList2:[],

      selectedOrg1: "",
      orgList1: [],
      selectedOrg2: "",
      orgList2: [],

      selectedGroup1:'ALL',
      wgList1:[],
      selectedGroup2:'ALL',
      wgList2:[],

      selectedCompany:"",
      companyList: [],
      
      searchText1:"",
      searchText2:"",

      reportList1:[],
      selectedReport1:"",
      reportList2:[],
      selectedReport2:"",

      regulationList1:[],
      regulationList2:[],
      selectedRegulation1:'ALL',
      selectedRegulation2:'ALL',

      selectedBegin1:"",
      selectedBegin2:"",
      selectedEnd1:"",
      selectedEnd2:"",

      sexList:[],
      
      header1:[],

      dsoManagement:{
        type: 'grid',
        selpro: 'HR_SEL_1011082_REGULATION_nb',
        updpro: 'HR_UPD_1011082_REGULATION_nb',
        elname:[
          "_rowstatus", "THR_EMP_PK",'CREATE_NEW','KIND','REMARK','REG_HOURS','TEST_DAYS','TEST_WEEKS','TEST_DATE','START_DT',
          'END_DT','REGULATION_PK','BIRTH_NO','SEX','HEALTHY_STATUS','CHILD_NO','PREGNANCY_DT','MISCARRIAGE_DT','OT_YN'
        ],
      },


    }),

///////////////////////////////     CREATE   //////////////////////////////
///////////////////////////////     CREATE   //////////////////////////////

     async created() {
          this.selectedCompany = this.user.TCO_COMPANY_PK;
          
        //   await this.getOrgList() ;
        this.prepareCommonData();
        // this.prepareCommonData2();
        let reportjs = require("./js/1011080_nb.js");
          if(!!reportjs) {
                Object.assign(this, reportjs.default);
          }
          // this.prepareCommonData1();
    },

////////////////////////////           COMPUTE       /////////////////////////////////
////////////////////////////           COMPUTE       /////////////////////////////////

    computed:
    {
      user: function()
      {
        return this.$store.getters["auth/user"];
      },

      limitHeight() { return this.windowHeight - 400 },

  
    },

////////////////////           MOUNTED      //////////////////////
////////////////////           MOUNTED      //////////////////////

    mounted() {
        // this.createHeader();
    },

///////////////////    WATCH  ///////////////////////
///////////////////    WATCH  ///////////////////////

    watch: {

    },

////////////////////////////           METHODS      /////////////////////////////////
////////////////////////////           METHODS      /////////////////////////////////

    methods: {

      async prepareCommonData(){
            
            this.getOrgList();

            this.selectedCompany = this.user.TCO_COMPANY_PK;
            let parentCodes = ["HR0009", "HR0022", "HR0017","HR0008","HR0010","HR0252","HR0029", "HR0007"] ;

            let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompany );
            // let listCommonCode = await this._getCommonCode2( parentCodes,  0 );

            this.nationList1 = listCommonCode[0];
            this.nationList1.unshift({ CODE:'ALL', NAME:this.$t("select_all") });

            this.nationList2 = listCommonCode[0];
            this.nationList2.unshift({ CODE:'ALL', NAME:this.$t("select_all") });

            this.statusList1 = listCommonCode[1];
            this.statusList1.unshift({ CODE:'ALL', NAME:this.$t("select_all") });  

            this.statusList2 = listCommonCode[1];
            this.statusList2.unshift({ CODE:'ALL', NAME:this.$t("select_all") });  

            this.employeeTypeList1 = listCommonCode[2];
            this.employeeTypeList1.unshift({ CODE:'ALL', NAME:this.$t("select_all") });  

            this.employeeTypeList2 = listCommonCode[2];
            this.employeeTypeList2.unshift({ CODE:'ALL', NAME:this.$t("select_all") });  

            this.positionList1 = listCommonCode[3];
            this.positionList1.unshift({ CODE:'ALL', NAME:this.$t("select_all") });  

            this.positionList2 = listCommonCode[3];
            this.positionList2.unshift({ CODE:'ALL', NAME:this.$t("select_all") });  

             this.positionList2 = listCommonCode[3];
            this.positionList2.unshift({ CODE:'ALL', NAME:this.$t("select_all") });  

            this.jobList1 = listCommonCode[4];
            this.jobList1.unshift({ CODE:'ALL', NAME:this.$t("select_all") });  

            this.jobList2 = listCommonCode[4];
            this.jobList2.unshift({ CODE:'ALL', NAME:this.$t("select_all") });  

            this.workingtypeList = listCommonCode[5];

            this.regulationList1 = listCommonCode[6];
            this.regulationList1.unshift({ CODE:'ALL', NAME:this.$t("select_all") });  

            this.regulationList2 = listCommonCode[6];
            this.regulationList2.unshift({ CODE:'ALL', NAME:this.$t("select_all") });  

            this.sexList = listCommonCode[7];

            this.wgList1 = await this._getWorkGroupByOrg(this.selectedOrg1);
            // this.wgList1 = await this._getWorkGroup(this.selectedCompany);
            this.wgList1.push({ PK: "ALL", TEXT: this.$t("select_all") });
            this.selectedGroup1 = this.wgList1.length > 0 ?  this.wgList1[0].PK : this.selectedGroup1;

             this.wgList2 = await this._getWorkGroupByOrg(this.selectedOrg2);
            // this.wgList2 = await this._getWorkGroup(this.selectedCompany);
            this.wgList2.push({ PK: "ALL", TEXT: this.$t("select_all") });
            this.selectedGroup2 = this.wgList2.length > 0 ?  this.wgList2[0].PK : this.selectedGroup2;

           

            // this.lineArray1 = await this._getOrgByUser(this.user.PK);
            // this.lineArray2 = this.lineArray1.map (a => {return {CODE: a.PK, NAME: a.TEXT}});

            // this.mapList =[{CODE:'Y', NAME:this.$t("Yes")},{CODE:'N', NAME:this.$t("No")},{CODE:'ALL', NAME:this.$t("select_all")}];
            
            // this.handleList =[{CODE:'Y', NAME:this.$t("Yes")},{CODE:'N', NAME:this.$t("No")},{CODE:'ALL', NAME:this.$t("select_all")}];

            this.reportList1 = await this._getReportList( "1011082",  "MANAGEMENT", this.selectedCompany );
            this.reportList2 = await this._getReportList( "1011082",  "HISTORY", this.selectedCompany );

            // this.reportList1 = await this._getReportList( "1011082",  "MANAGEMENT", 'ALL' );
            // this.reportList2 = await this._getReportList( "1011082",  "HISTORY", 'ALL' );
            
            this.createHeader1();
      },

      async getOrgList() 
      {
        this.orgList1 = await this._getOrgByUser(this.user.PK);
        this.selectedOrg1 = this.orgList1.length > 0 ?  this.orgList1[0].PK : this.selectedOrg1;

        this.orgList2 = await this._getOrgByUser(this.user.PK);
        this.selectedOrg2 = this.orgList2.length > 0 ?  this.orgList2[0].PK : this.selectedOrg2;

  
      },

        async _getWorkGroupByOrg(p_tco_org_pk) {
            this._setSecondDBStstus();
            let res = await this.$axios.$post("dso/callproc", {
                // proc: "SEL_LIST_WG_BY_ORG",
                // para: [p_tco_company_pk, p_tco_org_pk],
                 proc: "HR_SEL_WG_BY_ORG", // nobland
                para: [p_tco_org_pk],
                _db2: this.SECOND_DB_YN
            });
            return res.data ? res.data : [];
        },

      async searchWorkGroupByOrg1 () {
            this.wgList1= [];
            this.wgList1 = await this._getWorkGroupByOrg( this.selectedOrg1);
            this.wgList1.push({ PK: "ALL", TEXT: this.$t("select_all") });
            this.selectedGroup1 = this.wgList1.length > 0 ?  this.wgList1[0].PK : this.selectedGroup1;
            
            console.log(this.wgList1.length);
            console.log(this.wgList1[0].PK);
        },

        async searchWorkGroupByOrg2 () {
            this.wgList2= [];
            this.wgList2 = await this._getWorkGroupByOrg(this.selectedOrg2);
            this.wgList2.push({ PK: "ALL", TEXT: this.$t("select_all") });
            this.selectedGroup2 = this.wgList2.length > 0 ?  this.wgList2[0].PK : this.selectedGroup2;
            
        },

      
      openOrgList1(){
          this.$refs.orgDialog1.dialogIsShow = true;
         },

      openOrgList2(){
          this.$refs.orgDialog2.dialogIsShow = true;
        },

      callbackOrg1(data) {
          if(data) {
              this.selectedOrg1 = data.PK;
          }
        },

      callbackOrg2(data) {
          if(data) {
              this.selectedOrg2 = data.PK;

          }
        },

      createHeader1(){
          
          this.header1 =
              [
                  { title: ("dept"), field: "DEPT", editable: false, type: "", width: 140 },
                  { title: ("emp_id"), field: "EMP_ID", editable: false, type: "", width: 140 },
                  { title: ("full_name"), field: "FULL_NAME", editable: false, type: "", width: 240 },
                  { title: ("create"), field: "CREATE_NEW", editable: true, type: "boolean", width: 100 },
                  { title: ("regulation_kind"), field: "KIND", editable: true, type: "list", width: 140, 
                                            datasource: { KEY: 'CODE', VALUE:'NAME', data: this.regulationList1} },
                  { title: ("remark"), field: "REMARK", editable: true, type: "", width: 200 },
                  { title: ("times_H"), field: "REG_HOURS", editable: true, type: "", width: 140 },
                  { title: ("test_days"), field: "TEST_DAYS", editable: true, type: "", width: 140 },
                  { title: ("test_weeks"), field: "TEST_WEEKS", editable: true, type: "", width: 140 },
                  { title: ("test date/child birth"), field: "TEST_DATE", editable: true, type: "date", width: 140 },
                  { title: ("from_date"), field: "START_DT", editable: true, type: "date", width: 150 },
                  { title: ("to_date"), field: "END_DT", editable: true, type: "date", width: 150 },
                  { title: ("birth_no"), field: "BIRTH_NO", editable: true, type: "date", width: 150 },
                  { title: ("sex"), field: "SEX", editable: true, type: "list", width: 140, 
                                            datasource: { KEY: 'CODE', VALUE:'NAME', data: this.sexList} },
                  { title: ("healthy_status"), field: "HEALTHY_STATUS", editable: true, type: "", width: 140 },
                  { title: ("child_num"), field: "CHILD_NO", editable: true, type: "", width: 140 },
                  { title: ("pregnancy_dt"), field: "PREGNANCY_DT", editable: true, type: "date", width: 150 },
                  { title: ("miscarriage_dt"), field: "MISCARRIAGE_DT", editable: true, type: "date", width: 150 },
                  { title: ("ot_yn"), field: "OT_YN", editable: true, type: "boolean", width: 100 },
                  { title: ("start ot"), field: "OT_START", editable: true, type: "date", width: 150 },
                  { title: ("end ot"), field: "OT_END", editable: true, type: "date", width: 150 },

              ];
      },

     

      




/////////////////////   TAB: MANAGEMENT      -----SEARCH1 ------ SAVE1 -------  DELETE1   /////////////////////////
/////////////////////   TAB: MANAGEMENT      -----SEARCH1 ------ SAVE1 -------  DELETE1   /////////////////////////
/////////////////////   TAB: MANAGEMENT      -----SEARCH1 ------ SAVE1 -------  DELETE1   /////////////////////////

     
   

       onSearch1() {
         let paramSearch1 = [this.selectedCompany, this.selectedOrg1,this.selectedGroup1, 
                                this.selectedBegin1, this.selectedEnd1, this.searchText1,
                                this.selectedRegulation1,this.selectedStatus1
                            ];
    
        this.dsoManagement.para = paramSearch1;
        this.$refs.idGrid1.onSearch(this.dsoManagement);
        this.$refs.idGrid1.resizeColumns();
        
       },

/////////////////////////////////////////////////////////////////   

      onSave1() {
        let paramSearch1 = [this.selectedCompany, this.selectedOrg1,this.selectedGroup1, 
                                this.selectedBegin1, this.selectedEnd1, this.searchText1,
                                this.selectedRegulation1,this.selectedStatus1
                            ];
    
        this.dsoManagement.para = paramSearch1;
        this.$refs.idGrid1.onSave(this.dsoManagement);
        this.$refs.idGrid1.resizeColumns();
        

      },

/////////////////////////////////////////////////////////////////   

       onDelete1(){
        let paramSearch1 = [this.selectedCompany, this.selectedOrg1,this.selectedGroup1, 
                                this.selectedBegin1, this.selectedEnd1, this.searchText1,
                                this.selectedRegulation1,this.selectedStatus1
                            ];
    
        this.dsoManagement.para = paramSearch1;
        this.$refs.idGrid1.onDelete(this.dsoManagement);
        this.$refs.idGrid1.resizeColumns();
      },





/////////////////////   TAB: MON    -----SEARCH2 ------ SAVE2 -------    /////////////////////////
/////////////////////   TAB: MON     -----SEARCH2 ------ SAVE2 -------     /////////////////////////
/////////////////////   TAB: MON     -----SEARCH2 ------ SAVE2 -------    /////////////////////////

      onSearch2() {
        let paramSearch2 = [this.selectedCompany, this.selectedOrg2,this.selectedGroup2, 
                                this.selectedBegin2, this.selectedEnd2, this.searchText2,
                                this.selectedRegulation2,this.selectedStatus2
                            ];
    
        this.dsoManagement.para = paramSearch2;
        this.$refs.idGrid2.onSearch(this.dsoManagement);
        this.$refs.idGrid2.resizeColumns();

       },

/////////////////////////////////////////////////////////////////  

      
      

/////////////////////////-----------REPORT----------//////////////////////////////////
/////////////////////////-----------REPORT----------//////////////////////////////////
/////////////////////////-----------REPORT----------//////////////////////////////////


      async onReport1(){
       let report_no = this.selectedReport1;
        let reportInfo = this.reportList1.find(x => x.CODE === report_no);
        let begin_dt = this.selectedBegin1.replace(/[^0-9]/g, "");
        let end_dt = this.selectedEnd1.replace(/[^0-9]/g, "");

         let paramSearch1 = [this.selectedCompany, this.selectedOrg1, this.selectedGroup1, this.selectedStatus1,
                              this.searchText1, begin_dt, end_dt, this.selectedRegulation1
                            ];
        
        await this.print(this, reportInfo, paramSearch1 );
 
      },

///////////////////////////////////////////////////

      async onReport2(){
        let report_no = this.selectedReport2;
        let reportInfo = this.reportList2.find(x => x.CODE === report_no);
        let begin_dt = this.selectedBegin2.replace(/[^0-9]/g, "");
        let end_dt = this.selectedEnd1.replace(/[^0-9]/g, "");

        let paramSearch2 = [this.selectedCompany, this.selectedOrg2, this.selectedGroup2, this.selectedStatus2,
                              this.searchText2, begin_dt, end_dt, this.selectedRegulation2
                            ];
        
        await this.print(this, reportInfo, paramSearch2 );

      },

////////////////////////////////////////////////////////////////////////

        
    }
  }
</script>





