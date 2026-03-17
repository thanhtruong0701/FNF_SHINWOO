<template>
    <v-container fluid class="px-0 pt-0" v-resize="onResize" >
        
                <v-row no-gutters class="px-2 pt-3" justify="center" align="center">
                     <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                            <v-col cols="12" md="6"  class="px-1 py-0">
                                <BaseSelect :outlined="true" null   item-value="PK" item-text="TEXT" :label="$t('organization')" :lstData="orgList1" v-model="selectedOrg1"  
                                        v-on:change="searchWorkGroupByOrg1" prepend-inner-icon="mdi-microsoft-xbox-controller-menu" 
                                        @click:prepend-inner="openOrgList1"> </BaseSelect>                      
                            </v-col>

                            <v-col cols="12" md="6"  class="px-1 py-0">
                                <BaseSelect :outlined="true" null   item-value="PK" item-text="TEXT" :label="$t('Work group')"   :lstData="wgList1" v-model="selectedGroup1" ></BaseSelect>                
                            </v-col>

                        </v-row>  
                    </v-col>
                    
                    <v-col cols="12" lg="3" class="px-0 py-1">
                        <v-row no-gutters>
                            <v-col cols="12" md="6"  class="px-1 py-0">
                                <BaseSelect :outlined="true" null  item-value="CODE" item-text="NAME" :label="$t('nation')"  :lstData="nationList1" v-model="selectedNation1"> </BaseSelect>
                            </v-col>

                            <v-col cols="12" md="6"  class="px-1 py-0">
                                    <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('status')" :lstData="statusList1" v-model="selectedStatus1"> </BaseSelect>          
                            </v-col>

                        </v-row>  
                    </v-col>


                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                                <v-col cols="12" md="6"  class="px-1 py-0">
                                    <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('job')" :lstData="jobList1" v-model="selectedJob1" > </BaseSelect>          
                                </v-col>

                                <v-col cols="12" md="6"  class="px-1 py-0">
                                    <BaseSelect :outlined="true" null  item-value="CODE" item-text="NAME" :label="$t('contract_type')"  :lstData="contractTypeList" v-model="selectedContractType"> </BaseSelect>
                                </v-col>

                        </v-row>
                    </v-col>

                    <v-col cols="12" lg="3" class="px-0 py-0">
                    <v-row no-gutters>
                        <v-col cols="12" md="12"  class="px-1 py-0">
                            <v-row>
                                <table width="80%" height= "100%" cellspacing="0" cellspading="0">
                                         <tr>
                                            <td>
                                                <BaseButton btn_type="icon" large icon_type="search" :btn_text="$t('search')" @onclick="onSearch1" v-bind:disabled.sync="isProcessing"/>
                                            </td>
                                            <td >
                                                <BaseButton btn_type="icon" large icon_type="add" :btn_text="$t('add_new')"  @onclick="onselectEmployee" v-bind:disabled.sync="isProcessing"  />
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
                            <v-col cols="12" md="6"  class="px-1 py-0">
                                <BaseDatePicker null v-model="selectedJoinFrom1" outlined  :label="$t('join_dt_from')"  ></BaseDatePicker>
                            </v-col>
                            <v-col cols="12" md="6"  class="px-1 py-0">
                                <BaseDatePicker null v-model="selectedJoinTo1" outlined  :label="$t('join_dt_to')"  ></BaseDatePicker>
                            </v-col>
                        </v-row>  
                    </v-col>

                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>    
                            <v-col cols="12" md="6" class="px-1 py-0" > 
                                <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('in_family_book')" :lstData="inFamBookList" v-model="selectedInFamBook"> </BaseSelect>          
                            </v-col>

                             <v-col cols="12" md="6" class="px-1 py-0" > 
                                <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('main_family_book')" :lstData="mainFamBookList" v-model="selectedMainFamBook"> </BaseSelect>          
                            </v-col>
                        </v-row>

                    </v-col>

                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>    
                            <v-col cols="12" md="6"  class="px-1 py-0">
                                <BaseSelect :outlined="true" null  item-value="CODE" item-text="NAME" :label="$t('relation (E)')"  :lstData="relationEList" v-model="selectedRelationE"> </BaseSelect>
                            </v-col>

                            <v-col cols="12" md="6"  class="px-1 py-0">
                                <BaseSelect :outlined="true" null  item-value="CODE" item-text="NAME" :label="$t('relation')"  :lstData="relationList" v-model="selectedRelation"> </BaseSelect>
                            </v-col>
                        </v-row>
                    </v-col>

                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                        <v-spacer></v-spacer>
                            <v-col cols="12" md="10"  class="px-1 py-0">
                                <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('report_type')" :lstData="reportTypeList" v-model="selectedReportType"  > </BaseSelect>
                            </v-col>

                            <v-col cols="12" md="2"  class="px-1 py-0">                        
                                <BaseButton btn_type="icon" medium icon_type="excel" setList:btn_text="$t('print')" @onclick="onReport1"  />
                            </v-col>
                        </v-row>  
                    </v-col>
                </v-row>

            <!------------>
                <v-row no-gutters class="px-2 py-1" justify="center" align="center">
                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                            <v-col cols="12" md="6"  class="px-1 py-0">
                                <BaseDatePicker null v-model="selectedContractFrom1" outlined  :label="$t('begin_contract_dt_from')"  ></BaseDatePicker>
                            </v-col>
                            <v-col cols="12" md="6"  class="px-1 py-0">
                                <BaseDatePicker null v-model="selectedContractTo1" outlined  :label="$t('begin_contract_dt_to')"  ></BaseDatePicker>
                            </v-col>
                        </v-row>  
                    </v-col>

                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>   
                            <v-col cols="12" md="6"  class="px-1 py-0">
                                <BaseDatePicker month v-model="selectedSocialFrom" outlined  :label="$t('social_from')"  class="px-0" :readonly="isInProcessing" :clearable="false"></BaseDatePicker>
                            </v-col> 
                            <v-col cols="12" md="6"  class="px-1 py-0">
                                <BaseDatePicker month v-model="selectedSocialTo" outlined  :label="$t('social_to')"  class="px-0" :readonly="isInProcessing" :clearable="false"></BaseDatePicker>
                            </v-col> 
                        </v-row>

                    </v-col>

                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>    
                            <v-col cols="12" md="12"  class="px-1 py-0">
                                    <BaseInput :outlined="true" :clearable="false"  :label="$t('search_name_id')" v-model="searchText1"  ></BaseInput> 
                            </v-col>
                        </v-row>
                    </v-col>

                    <v-col cols="12" lg="3" class="px-0 py-0">
                    </v-col>
                </v-row>
            <!------------>
               
              <BaseGridView :headertype="1" ref='idGrid1' :height="limitHeight" :header="header1" :editable="true" 
                    @cellClick="openGridDialog"></BaseGridView>


    <OrganizationDialog ref="orgDialog1" :height="400" @callback="callbackOrg1"></OrganizationDialog>
    <employee-dialog ref="employeeDialog" @closeEmployeeDialog="employeeDialog = false" @callBack="onAdd" :multiSelectMode="false"></employee-dialog>   
    <common-code-dialog ref="commoncode"  @returnData="callbackGridDialog" :multiSelectMode="false" :parentcode='parentCode' :filterDatas='filterCommon' :clearable="true"></common-code-dialog>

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
//  import commonDialog from '@/components/dialog/CommonCodeModifyDialog';
 import commonDialog from '@/components/dialog/CommonCodeDialog';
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
        'common-code-dialog' : commonDialog,
        OrganizationDialog
        },

//////////////////////          DATA    ///////////////////////////
//////////////////////          DATA    ///////////////////////////

    data: () => ({

      parentCode: "HR0203",
    //   filterDatas:[],
      filterCommon:[],
      workingDataRow:'',
      colAddress:'BIRTH_ADDR_CITY_NAME',
      

    //   parentCode: '',

      employeeDialog:false,
      commonCodeDialog:false,
      isInProcessing:false,
      isProcessing:false,

      selectedNation1:'01',
      nationList1:[],

      selectedStatus1:'ALL',
      statusList1:[],

      selectedOrg1: "",
      orgList1: [],

      selectedGroup1:'ALL',
      wgList1:[],

      jobList1: [],
      selectedJob1: 'ALL',

      selectedCompany:"",
      companyList: [],
      
      searchText1:"",

      reportList1:[],
    //   selectedReport1:"",

      
      selectedReportType:'Y',

      employeeTypeList1:[],
      selectedEmployeeType1:'ALL',

      typeList1:[],
      selectedType1:'ALL',

      selectedRelationE:'ALL',
      relationEList:[],

      selectedRelation:'ALL',
      relationList:[],

      inFamBookList:[],
      selectedInFamBook:'ALL',

      mainFamBookList:[],
      selectedMainFamBook:'ALL',

      selectedJoinFrom1:"",
      selectedJoinTo1:"",

      selectedSocialFrom:"",
      selectedSocialTo:"",

      salaryPeriodList:[],
      selectedSalaryPeriod:"",

      selectedContractFrom1:"",
      selectedContractTo1:"",

      contractTypeList:[],
      selectedContractType:'ALL',

      selectedReset:'ALL',

       relationListGrid:[],

       sexList1:[],

      header1:[],

      dsoFamilyBook:{
        type: 'grid',
        selpro: 'HR_SEL_1011150_RELATIVE',
        updpro: 'HR_UPD_1011150_RELATIVE',
        elname:[
          "_rowstatus","THR_FAMILY_PK", "THR_EMP_PK", 'FAMILY_BOOK_RELATION_EMP','FULL_NAME_RELATIVE','SEX','PERSON_ID','FAMILY_BOOK_RELATION_FAM',
          'IN_FAMILY_BOOK','FAMILY_BOOK_MAIN','SOCIAL_NO','SOCIAL_YN','BIRTH_DT','BIRTH_PLACE','BIRTH_ADDR_CITY_CODE','BIRTH_ADDR_CITY_NAME',
          'BIRTH_ADDR_DISTRICT_CODE','BIRTH_ADDR_DISTRICT_NAME','BIRTH_ADDR_WARD_CODE','BIRTH_ADDR_WARD_NAME','ADDRESS','TELEPHONE','FAMILY_BOOK_NOTE',
          'STATUS','FAMILY_BOOK_SEQ'
        ],
      },

    }),
    

///////////////////////////////     CREATE   //////////////////////////////
///////////////////////////////     CREATE   //////////////////////////////

     async created() {
          this.selectedCompany = this.user.TCO_COMPANY_PK;
          
          await this.getOrgList() ;
          this.prepareCommonData();
        // this.prepareCommonData2();
          let reportjs = require("./js/1011210.js");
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

    //   resetList() {
    //   return [
    //     { CODE: "BIRTH_CITY", NAME: this.$t("BIRTH_CITY") },
    //     { CODE: "BIRTH_DISTRICT", NAME: this.$t("BIRTH_DISTRICT") },
    //     { CODE: "BIRTH_WARD", NAME: this.$t("BIRTH_WARD") },
    //     { CODE: "ALL", NAME: this.$t("select_all") },
        
    //     ];
    //   },

        reportTypeList() {
            return [
                { CODE: "Y", NAME: this.$t("RELATIVE YES") },
                { CODE: "N", NAME: this.$t("RELATIVE NO") },
                { CODE: "ALL", NAME: this.$t("EXPORT ALL") },
                ];
            },
    },

////////////////////           MOUNTED      //////////////////////
////////////////////           MOUNTED      //////////////////////

    mounted() {
        // this.createHeader();
    },

///////////////////    WATCH  ///////////////////////
///////////////////    WATCH  ///////////////////////

    watch: {
    //     selectedApplyMonth1(value){

    //         this.imp_validate2 = "";
    //         this.imp_add_param2 = [value];

    //     // console.log("selectedApplyMonth1", this.selectedApplyMonth1);
    //   },
        selectedOrg1: function(value) {
            if(value) {
                this.prepareCommonData();
                
            }
        },

    },

////////////////////////////           METHODS      /////////////////////////////////
////////////////////////////           METHODS      /////////////////////////////////

    methods: {

      async prepareCommonData(){
            
            // this.getOrgList();

            this.selectedCompany = this.user.TCO_COMPANY_PK;
            let parentCodes = ["HR0009", "HR0022", "HR0017","HR0008","HR0010","HR0252","HR0029", 
                                "HR0007", "HR0030","HR0040","HR0023" ,"HR0024" ,"HR0001","HR0203","HR0204" ,"HR0205"] ;

            let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompany );
            // let listCommonCode = await this._getCommonCode2( parentCodes,  0 );
            // console.log("listCommonCode",listCommonCode);

            this.nationList1 = listCommonCode[0];
            this.nationList1.push({ CODE:'ALL', NAME:this.$t("select_all") });  

            this.statusList1 = listCommonCode[1];
            this.statusList1.push({ CODE:'ALL', NAME:this.$t("select_all") });  

            this.jobList1 = listCommonCode[4];
            this.jobList1.unshift({ CODE:'ALL', NAME:this.$t("select_all") }); 

            this.sexList1 = listCommonCode[7];

            this.relationEList = listCommonCode[11];
            this.relationEList.unshift({ CODE:'ALL', NAME:this.$t("select_all") }); 

            this.relationList = listCommonCode[11];
            this.relationList.unshift({ CODE:'ALL', NAME:this.$t("select_all") }); 

            this.relationListGrid = listCommonCode[11];

            this.contractTypeList = listCommonCode[12];
            this.contractTypeList.unshift({ CODE:'ALL', NAME:this.$t("select_all") });

            this.wgList1 = await this._getWorkGroupByOrg(this.selectedOrg1);
            // this.wgList1 = await this._getWorkGroup(this.selectedCompany);
            this.wgList1.push({ PK: "ALL", TEXT: this.$t("select_all") });
            this.selectedGroup1 = this.wgList1.length > 0 ?  this.wgList1[0].PK : this.selectedGroup1;

            this.inFamBookList =[{CODE:'Y', NAME:this.$t("Yes")},{CODE:'N', NAME:this.$t("No")},{CODE:'ALL', NAME:this.$t("select_all")}];
            this.mainFamBookList =[{CODE:'Y', NAME:this.$t("Yes")},{CODE:'N', NAME:this.$t("No")},{CODE:'ALL', NAME:this.$t("select_all")}];

            this.reportList1 = await this._getReportList( "1011210",  "", this.selectedCompany );
            // this.reportList1 = await this._getReportList( "1011210",  "", "ALL" );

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
            
            // console.log(this.wgList1.length);
            // console.log(this.wgList1[0].PK);
        },

      
      openOrgList1(){
          this.$refs.orgDialog1.dialogIsShow = true;
         },


      callbackOrg1(data) {
          if(data) {
              this.selectedOrg1 = data.PK;
          }
        },


      createHeader1(){
          this.header1 =
              [
                  { title: ("organization"), field: "ORG_NM", editable: false, type: "", width: 140 },
                  { title: ("emp_id"), field: "EMP_ID", editable: false, type: "", width: 140 },
                  { title: ("fullname_Emp"), field: "FULL_NAME_EMP", editable: false, type: "", width: 150 },
                  { title: ("relation_Emp"), field: "FAMILY_BOOK_RELATION", editable: true, type: "list", width: 150 ,datasource: { KEY: 'CODE', VALUE:'NAME', data: this.relationListGrid} },
                  { title: ("relative_name"), field: "FULL_NAME_RELATIVE", editable: true, type: "", width: 150 },
                 { title: ("sex"), field: "SEX", editable: true, type: "list", width: 100 ,datasource: { KEY: 'CODE', VALUE:'NAME', data: this.sexList1} },
                  { title: ("person_id"), field: "PERSON_ID", editable: true, type: "", width: 150 },
                  { title: ("relation_householder"), field: "FAMILY_BOOK_RELATION_FAM", editable: true, type: "list", width: 150, datasource: { KEY: 'CODE', VALUE:'NAME', data: this.relationListGrid} },
                  //{ title: ("relation"),  field: "RELATION",  type: "list", editable: true, width: 200, datasource: { KEY: 'CODE', VALUE:'NAME', data: this.relationListGrid}},
                  { title: ("relation_form_yn"), field: "RELATIVE_FORM_YN", editable: true, type: "boolean", width: 150 },
                  { title: ("in_family_book"), field: "IN_FAMILY_BOOK", editable: true, type: "boolean", width: 150 },
                  { title: ("householder"), field: "FAMILY_BOOK_MAIN", editable: true, type: "boolean", width: 150 },
                  { title: ("social_no"), field: "SOCIAL_NO", editable: true, type: "", width: 150 },
                  { title: ("social_yn"), field: "SOCIAL_YN", editable: true, type: "boolean", width: 150 },
                  { title: ("birth_date"), field: "BIRTH_DT", editable: true, type: "date", width: 150 },
                  { title: ("birth_place"), field: "BIRTH_PLACE", editable: true, type: "", width: 350 },
                   { title: ("city_code"), field: "BIRTH_ADDR_CITY_CODE", editable: true, type: "", width: 150, hidden:true },
                  { title: ("birth_city"), field: "BIRTH_ADDR_CITY_NAME", editable: true, type: "", width: 150 },
                   { title: ("district_code"), field: "BIRTH_ADDR_DISTRICT_CODE", editable: true, type: "", width: 150 , hidden:true},
                  { title: ("birth_district"), field: "BIRTH_ADDR_DISTRICT_NAME", editable: true, type: "", width: 150 },
                  { title: ("ward_code"), field: "BIRTH_ADDR_WARD_CODE", editable: true, type: "", width: 150 , hidden:true},
                  { title: ("birth_ward"), field: "BIRTH_ADDR_WARD_NAME", editable: true, type: "", width: 150 },
                  { title: ("address"), field: "ADDRESS", editable: true, type: "", width: 150 },
                  { title: ("telephone"), field: "TELEPHONE", editable: true, type: "", width: 150 },
                  { title: ("note"), field: "FAMILY_BOOK_NOTE", editable: true, type: "", width: 150 },
                  { title: ("status"), field: "STATUS", editable: true, type: "", width: 150 },
                  { title: ("seQ"), field: "FAMILY_BOOK_SEQ", editable: true, type: "", width: 150 },
              ];

      },


       onSearch1() {
        let paramSearch1 = [this.selectedCompany,this.selectedOrg1,this.selectedGroup1,this.searchText1 ,'',
                            this.selectedNation1, this.selectedStatus1, this.selectedJob1, this.selectedRelationE,
                            this.selectedInFamBook, this.selectedMainFamBook, this.selectedRelation, this.selectedJoinFrom1,
                            this.selectedJoinTo1, this.selectedContractFrom1, this.selectedContractTo1, this.selectedContractType,
                            this.selectedSocialFrom, this.selectedSocialTo
                            ];

        this.dsoFamilyBook.para = paramSearch1;
        this.$refs.idGrid1.onSearch(this.dsoFamilyBook);
        this.$refs.idGrid1.resizeColumns();

       },

       /////////////////////////////////////////////////////////////////   

      onSave1() {
        let paramSearch1 = [this.selectedCompany,this.selectedOrg1,this.selectedGroup1,this.searchText1 ,'',
                            this.selectedNation1, this.selectedStatus1, this.selectedJob1, this.selectedRelationE,
                            this.selectedInFamBook, this.selectedMainFamBook, this.selectedRelation, this.selectedJoinFrom1,
                            this.selectedJoinTo1, this.selectedContractFrom1, this.selectedContractTo1, this.selectedContractType,
                            this.selectedSocialFrom, this.selectedSocialTo
                            ];
        
        this.dsoFamilyBook.para = paramSearch1;
        this.$refs.idGrid1.onSave(this.dsoFamilyBook);
        this.$refs.idGrid1.resizeColumns();

      },

       /////////////////////////////////////////////////////////////////  

       onDelete1(){
        let paramSearch1 = [this.selectedCompany,this.selectedOrg1,this.selectedGroup1,this.searchText1 ,'',
                            this.selectedNation1, this.selectedStatus1, this.selectedJob1, this.selectedRelationE,
                            this.selectedInFamBook, this.selectedMainFamBook, this.selectedRelation, this.selectedJoinFrom1,
                            this.selectedJoinTo1, this.selectedContractFrom1, this.selectedContractTo1, this.selectedContractType,
                            this.selectedSocialFrom, this.selectedSocialTo
                            ];
        
        this.dsoFamilyBook.para = paramSearch1;
        this.$refs.idGrid1.onDelete(this.dsoFamilyBook);
        this.$refs.idGrid1.resizeColumns();
  
      },  

      /////////////////////////////////////////////////////////////////  

       onselectEmployee(){
        this.$refs.employeeDialog.dialogIsShow = true;
      },

      /////////////////////////////////////////////////////////////////  
       openGridDialog(data){
        this.workingDataRow = data;
        
        if(data.column.datafield == 'BIRTH_ADDR_CITY_NAME') {
          this.parentCode = "HR0203";
          this.filterCommon = null;
          this.workingDataRow = data.rowindex;
          this.colAddress = 'BIRTH_ADDR_CITY_NAME',
          this.$refs.commoncode.dialogIsShow = true;
        }

        if(data.column.datafield == 'BIRTH_ADDR_DISTRICT_NAME') {
          this.parentCode = "HR0204";
          this.filterCommon = [{  col:"VAL5", val: this.workingDataRow.data.BIRTH_ADDR_CITY_CODE   }];
          this.workingDataRow = data.rowindex;
          this.colAddress = 'BIRTH_ADDR_DISTRICT_NAME',
          this.$refs.commoncode.dialogIsShow = true;
        }

         if(data.column.datafield == 'BIRTH_ADDR_WARD_NAME') {
          this.parentCode = "HR0205";
          this.filterCommon = [{  col:"VAL5", val: this.workingDataRow.data.BIRTH_ADDR_DISTRICT_CODE   }];
          this.workingDataRow = data.rowindex;
          this.colAddress = 'BIRTH_ADDR_WARD_NAME',
          this.$refs.commoncode.dialogIsShow = true;
        }

      },

      /////////////////////////////////////////////////////////////////  

    //   callbackGridDialog(data){
    //     this.$refs.idGrid1.changeValue(data === null || data === undefined ? '' : data.CODE, this.workingDataRow.column.dataField, this.workingDataRow.data.PK, true);
    //   },

      /////////////////////////////////////////////////////////////////  


      callbackGridDialog(data){
       
            if (this.colAddress =='BIRTH_ADDR_CITY_NAME'){
                this.$refs.idGrid1.onSet("BIRTH_ADDR_CITY_NAME", data.NAME, true, this.workingDataRow);
                this.$refs.idGrid1.onSet("BIRTH_ADDR_CITY_CODE", data.CODE, true, this.workingDataRow);     
                }

            if (this.colAddress =='BIRTH_ADDR_DISTRICT_NAME'){
                this.$refs.idGrid1.onSet("BIRTH_ADDR_DISTRICT_NAME", data.NAME, true, this.workingDataRow);
                this.$refs.idGrid1.onSet("BIRTH_ADDR_DISTRICT_CODE", data.CODE, true, this.workingDataRow);    
            }

            if (this.colAddress =='BIRTH_ADDR_WARD_NAME'){
                this.$refs.idGrid1.onSet("BIRTH_ADDR_WARD_NAME", data.NAME, true, this.workingDataRow);
                this.$refs.idGrid1.onSet("BIRTH_ADDR_WARD_CODE", data.CODE, true, this.workingDataRow);    
            }

            // this.$refs.idGrid1.onSet("BIRTH_ADDR_CITY_NAME", data.NAME, true, this.workingDataRow);
            // this.$refs.idGrid1.onSet("BIRTH_ADDR_CITY_CODE", data.PK, true, this.workingDataRow);
            // this.$refs.idGrid1.onSet("BIRTH_ADDR_DISTRICT_NAME", data.NAME, true, this.workingDataRow);
            // this.$refs.idGrid1.onSet("BIRTH_ADDR_DISTRICT_CODE", data.PK, true, this.workingDataRow);
            // this.$refs.idGrid1.onSet("BIRTH_ADDR_WARD_NAME", data.NAME, true, this.workingDataRow);
            // this.$refs.idGrid1.onSet("BIRTH_ADDR_WARD_CODE", data.PK, true, this.workingDataRow);
      },

      /////////////////////////////////////////////////////////////////  

      onAdd(datas){
        if(datas && !Array.isArray(datas))
        {
          const selectedData = datas;
          
          let newRow = {
            PK: 0,
            THR_EMP_PK: selectedData.PK,
            ORG_NM: selectedData.ORG_NM,
            EMP_ID: selectedData.EMP_ID,
            // EMP_NAME: selectedData.FULL_NAME,
            FULL_NAME_EMP: selectedData.FULL_NAME,
            WORKGROUP_NM: selectedData.GROUP_NM,

            TCO_COMPANY_PK: this.selectedCompany,
            
            _rowstatus: 'i'
          };

          this.$refs.idGrid1.onAdd(newRow);
          
        }
        else
        {
          // xu ly array
          datas.forEach(x => {
            const selectedData = x;

            let newRow = {
              PK: 0,
              THR_EMP_PK: selectedData.PK,
              ORG_NM: selectedData.ORG_NM,
              EMP_ID: selectedData.EMP_ID,
              // EMP_NAME: selectedData.FULL_NAME,
              FULL_NAME_EMP: selectedData.FULL_NAME,
              WORKGROUP_NM: selectedData.GROUP_NM, 
              TCO_COMPANY_PK: this.selectedCompany,
            
              _rowstatus: 'i'
            };

            this.$refs.idGridFD.onAdd(newRow);
            
          });
        }
      },



/////////////////////////-----------REPORT----------//////////////////////////////////
/////////////////////////-----------REPORT----------//////////////////////////////////
/////////////////////////-----------REPORT----------//////////////////////////////////


      async onReport1(){
        // let report_no = this.selectedReport1;
        // let reportInfo = this.reportList1.find(x => x.CODE === report_no);

        let report_type = this.selectedReportType;
        let reportInfo = this.reportList1.find(x => x.CODE === '01');
        let join_from = this.selectedJoinFrom1.replace(/[^0-9]/g, "");
        let join_to = this.selectedJoinTo1.replace(/[^0-9]/g, "");
        let contract_dt_from = this.selectedContractFrom1.replace(/[^0-9]/g, "");
        let contract_dt_to = this.selectedContractTo1.replace(/[^0-9]/g, "");
        
        let paramSearch1 = [this.selectedCompany,this.selectedOrg1,this.selectedGroup1,this.searchText1 ,
                            this.selectedNation1, this.selectedStatus1, this.selectedJob1, this.selectedRelationE,
                            this.selectedInFamBook, this.selectedMainFamBook, this.selectedRelation, join_from,
                            join_to, contract_dt_from, contract_dt_to, this.selectedContractType,
                            this.selectedSocialFrom, this.selectedSocialTo, report_type
                            ];

        await this.print(this, reportInfo, paramSearch1 );

      },
        
    }
  }
</script>







