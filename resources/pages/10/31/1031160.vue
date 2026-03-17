<template>
    <v-container fluid class="px-0 pt-0" v-resize="onResize" >
        
                <v-row no-gutters class="px-2 pt-3" justify="center" align="center">
                     <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                            <v-col cols="12" md="6"  class="px-1 py-0">
                                <BaseDatePicker default month v-model="selectedMonth1" outlined  :label="$t('month')"  class="px-0" :readonly="isInProcessing" :clearable="false"></BaseDatePicker>
                            </v-col>

                            <v-col cols="12" md="6"  class="px-1 py-0">
                                <BaseSelect :outlined="true" null   item-value="PK" item-text="TEXT" :label="$t('organization')" :lstData="orgList1" v-model="selectedOrg1"  
                                        v-on:change="searchWorkGroupByOrg1" prepend-inner-icon="mdi-microsoft-xbox-controller-menu" 
                                        @click:prepend-inner="openOrgList1"> </BaseSelect>                      
                            </v-col>

                        </v-row>  
                    </v-col>
                    
                    <v-col cols="12" lg="3" class="px-0 py-1">
                        <v-row no-gutters>
                            <v-col cols="12" md="6"  class="px-1 py-0">
                                <BaseSelect :outlined="true" null   item-value="PK" item-text="TEXT" :label="$t('Work group')"   :lstData="wgList1" v-model="selectedGroup1" ></BaseSelect>                
                            </v-col>

                            <v-col cols="12" md="6"  class="px-1 py-0">
                                    <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('status')" :lstData="statusList1" v-model="selectedStatus1"> </BaseSelect>          
                            </v-col>

                        </v-row>  
                    </v-col>


                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                                <v-col cols="12" md="6"  class="px-1 py-0">
                                    <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('employee_type')" :lstData="employeeTypeList1" v-model="selectedEmployeeType1" > </BaseSelect>
                                </v-col>

                                <v-col cols="12" md="6"  class="px-1 py-0">
                                    <BaseInput :outlined="true" :clearable="false"  :label="$t('search_name_id')" v-model="searchText1"  ></BaseInput> 
                                </v-col>
                        </v-row>
                    </v-col>

                    <v-col cols="12" lg="3" class="px-0 py-0">
                    <v-row no-gutters>
                         <v-col cols="12" md="6"  class="px-1 py-0">
                            <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('style')" :lstData="styleList" v-model="selectedStyle"> </BaseSelect>          
                         </v-col>
                        
                        <v-col cols="12" md="6"  class="px-1 py-0">
                            <v-row>
                                <table width="80%" height= "100%" cellspacing="0" cellspading="0">
                                                <tr>
                                                    <td>
                                                            <span style="font-weight: bold; color:Tomato " >&nbsp; &nbsp; &nbsp;
                                                                    {{selectedCloseYN  == 'Y' ?  $t('CLOSE') :  (selectedCloseYN  == 'N' ? $t('OPEN') : $t('not_exists' ) )  }}
                                                                    &nbsp; &nbsp; &nbsp; 
                                                            </span> 
                                                    </td>
                                                    
                                                    <td>
                                                        <BaseButton btn_type="icon" large icon_type="search" :btn_text="$t('search')" @onclick="onSearch1" v-bind:disabled.sync="isProcessing"/>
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
                            <v-col cols="12" md="6" class="px-1 py-0" > 
                                <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('money_type')" :lstData="moneyTypeList" v-model="selectedMoneyType"> </BaseSelect>          
                            </v-col>

                             <v-col cols="12" md="6" class="px-1 py-0" > 
                                <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('pay_type')" :lstData="payTypeList" v-model="selectedPayType"> </BaseSelect>          
                            </v-col>
                        </v-row>
                    </v-col>

                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                            <v-col cols="12" md="6"  class="px-1 py-0">
                                <BaseDatePicker null v-model="selectedLeftFrom1" outlined  :label="$t('left_from')"  ></BaseDatePicker>
                            </v-col>
                            <v-col cols="12" md="6"  class="px-1 py-0">
                                <BaseDatePicker null v-model="selectedLeftTo1" outlined  :label="$t('left_to')" ></BaseDatePicker>
                            </v-col>
                        </v-row>   
                    </v-col>

                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>    
                            <v-col cols="12" md="6" class="px-1 py-0" > 
                                <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('type')" :lstData="typeList1" v-model="selectedType1"> </BaseSelect>          
                            </v-col>

                            <v-col cols="12" md="6" class="px-1 py-0" > 
                                <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('payment_yn')" :lstData="paymentList" v-model="selectedPayment"> </BaseSelect>          
                            </v-col>
                        </v-row>
                    </v-col>

                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                        <v-spacer></v-spacer>
                            <v-col cols="12" md="10"  class="px-1 py-0">
                                <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('report_list')" :lstData="reportList1" v-model="selectedReport1"  > </BaseSelect>
                            </v-col>

                            <v-col cols="12" md="2"  class="px-1 py-0">                        
                                <BaseButton btn_type="icon" medium icon_type="excel" setList:btn_text="$t('print')" @onclick="onReport1"  />
                            </v-col>
                        </v-row>  
                    </v-col>
                </v-row>
            <!------------>
               
              <BaseGridView :headertype="1" ref='idGrid1' :height="limitHeight" :header="header1" :editable="true" ></BaseGridView>


    <OrganizationDialog ref="orgDialog1" :height="400" @callback="callbackOrg1"></OrganizationDialog>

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
      isInProcessing:false,
      isProcessing:false,

      selectedStatus1:'A',
      statusList1:[],

      selectedOrg1: "",
      orgList1: [],

      selectedGroup1:'ALL',
      wgList1:[],

      selectedCompany:"",
      companyList: [],
      
      searchText1:"",

      reportList1:[],
      selectedReport1:"",

      selectedLeftFrom1:"",
      selectedLeftTo1:"",

      employeeTypeList1:[],
      selectedEmployeeType1:'ALL',

      employeeTypeList2:[],
      selectedEmployeeType2:'ALL',

      typeList1:[],
      selectedType1:'ALL',

      paymentList:[],
      selectedPayment:'ALL',

      moneyTypeList:[],
      selectedMoneyType:'ALL',

      payTypeList:[],
      selectedPayType:'ALL',

      styleList:[],
      selectedStyle:'ALL',

       selectedCloseYN:null,

      selectedMonth1:"",

      salaryPeriodList:[],
      selectedSalaryPeriod:"",
      
      period_salary_from:"",
      period_salary_to:"",

      header1:[],

      dsoProdSal:{
        type: 'grid',
        selpro: 'HR_SEL_1031160_MON_SAL_NB',
        // updpro: 'HR_UPD_1031150_PROD_SAL_CUR',
        // elname:[
        //   "_rowstatus", "THR_EMP_PK", 'PROD_BASIC_SAL', 'PROD_INCENTIVE_AMT','PROD_COEFFICIENT','PROD_LEVEL_ABC',
        //   'PROD_NO_OF_LINES','INCENT_YN','PROD_NOTE_SAL','PROD_PAYMENT'
        // ],
      },

       dsoCheckOpenClose:{
            type: 'process',
            updpro: 'HR_SP_PRO_1031160_CHECK_MONTH',
      },

       
    }),
    
///////////////////////////////     CREATE   //////////////////////////////
///////////////////////////////     CREATE   //////////////////////////////

     async created() {
          this.selectedCompany = this.user.TCO_COMPANY_PK;
          
          await this.getOrgList() ;
        this.prepareCommonData();
        // this.prepareCommonData2();
        let reportjs = require("./js/1031160.js");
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
   
        selectedOrg1: function(value) {
            if(value) {
                this.prepareCommonData();
                this.onCheckOpenClose();
            }
        },

        selectedMonth1: function(value) {
            if(value) {
                this.onCheckOpenClose();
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
                                "HR0007", "HR0030","HR0040","HR0023"] ;

            let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompany );
            // let listCommonCode = await this._getCommonCode2( parentCodes,  0 );
            // console.log("listCommonCode",listCommonCode);

            this.statusList1 = listCommonCode[1];
            this.statusList1.push({ CODE:'ALL', NAME:this.$t("select_all") });  

            this.employeeTypeList1 = listCommonCode[2];
            this.employeeTypeList1.push({ CODE:'0201', NAME:this.$t("Factory + Office") });  
            this.employeeTypeList1.push({ CODE:'0403', NAME:this.$t("Temp + Out") });  
            this.employeeTypeList1.push({ CODE:'040302', NAME:this.$t("Fact+Temp+Out") });  
            this.employeeTypeList1.push({ CODE:'ALL', NAME:this.$t("select_all") }); 

            this.moneyTypeList = listCommonCode[9];
            this.moneyTypeList.push({ CODE: "ALL", NAME: this.$t("select_all") });

            this.payTypeList = listCommonCode[10];
            this.payTypeList.push({ CODE: "ALL", NAME: this.$t("select_all") });

            this.wgList1 = await this._getWorkGroupByOrg(this.selectedOrg1);
            // this.wgList1 = await this._getWorkGroup(this.selectedCompany);
            this.wgList1.push({ PK: "ALL", TEXT: this.$t("select_all") });
            this.selectedGroup1 = this.wgList1.length > 0 ?  this.wgList1[0].PK : this.selectedGroup1;

             this.wgList2 = await this._getWorkGroupByOrg(this.selectedOrg2);
            // this.wgList2 = await this._getWorkGroup(this.selectedCompany);
            this.wgList2.push({ PK: "ALL", TEXT: this.$t("select_all") });
            this.selectedGroup2 = this.wgList2.length > 0 ?  this.wgList2[0].PK : this.selectedGroup2;

            this.typeList1 =[{CODE:'>0', NAME:this.$t(">0")},{CODE:'=0', NAME:this.$t("=0")},
                                {CODE:'<0', NAME:this.$t("<0")}, {CODE:'>=0', NAME:this.$t(">=0")}, {CODE:'ALL', NAME:this.$t("ALL")}];
            
            this.paymentList =[{CODE:'Y', NAME:this.$t("Yes")},{CODE:'N', NAME:this.$t("No")},{CODE:'ALL', NAME:this.$t("select_all")}];

             this.styleList =[{CODE:'I-style', NAME:this.$t("I-style")},{CODE:'T-style', NAME:this.$t("T-style")},{CODE:'ALL', NAME:this.$t("select_all")}];

            this.reportList1 = await this._getReportList( "1031160",  "", this.selectedCompany );
            // this.reportList1 = await this._getReportList( "1031160",  "", "ALL" );
           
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
                  { title: ("style"), field: "STYLE", editable: false, type: "", width: 100 },
                  { title: ("emp_id"), field: "EMP_ID", editable: false, type: "", width: 140 },
                  { title: ("emp_id_org"), field: "EMP_ID_ORG", editable: false, type: "", width: 140 },
                  { title: ("fullname"), field: "FULL_NAME", editable: false, type: "", width: 150 },
                  { title: ("work_mon"), field: "WORK_MON", editable: false, type: "month", width: 150 },
                  { title: ("bc"), field: "PLC_CD", editable: false, type: "", width: 140 },
                  { title: ("cc"), field: "PL_CD", editable: false, type: "", width: 140 },
                  { title: ("fac"), field: "FAC", editable: false, type: "", width: 140 },
                  { title: ("department"), field: "DEPARTMENT", editable: false, type: "", width: 140 },
                  { title: ("section"), field: "SECTION", editable: false, type: "", width: 140 },
                  { title: ("team"), field: "TEAM", editable: false, type: "", width: 140 },
                { title: ("new_section"), field: "NEW_SECTION", editable: false, type: "", width: 140 },
                { title: ("position"), field: "POSITION", editable: false, type: "", width: 140 },
                { title: ("job"), field: "JOB", editable: false, type: "", width: 140 },
                { title: ("join_dt"), field: "JOIN_DT", editable: false, type: "date", width: 150 },
                { title: ("period_year_month"), field: "PERIOD_YM", editable: false, type: "", width: 140 },
                { title: ("pit_tax_no"), field: "PIT_TAX_NO", editable: false, type: "", width: 140 },
                { title: ("depend_persons"), field: "FAMILY_DEPEND", editable: false, type: "", width: 140 },
                { title: ("basic_salary"), field: "SALARY_LEVEL2", editable: false, type: "", width: 140 },
                { title: ("environ_allow"), field: "ENVIRON_ALLOW", editable: false, type: "", width: 140 },
                { title: ("senior"), field: "SENIOR", editable: false, type: "", width: 140 },
                { title: ("pccc_allow"), field: "PCCC_ALLOW", editable: false, type: "", width: 140 },
                { title: ("osh_allow"), field: "OSH_ALLLOW", editable: false, type: "", width: 140 },
                { title: ("innova_incent"), field: "INNOVA_INCENT", editable: false, type: "", width: 140 },
                { title: ("total"), field: "TOTAL", editable: false, type: "", width: 140 },
                { title: ("coefficent"), field: "COEFFICIENT", editable: false, type: "", width: 140 },
                { title: ("level_abc"), field: "LEVEL_ABC", editable: false, type: "", width: 140 },
                { title: ("no_of_lines"), field: "NO_OF_LINES", editable: false, type: "", width: 140 },
                { title: ("basic_salary(old)"), field: "OLD_SALARY", editable: false, type: "", width: 140 },
                { title: ("change"), field: "BALANCE_SAL", editable: false, type: "", width: 140 },
                { title: ("status"), field: "CHANGE_SAL_STATUS", editable: false, type: "", width: 140 },
                { title: ("w.day"), field: "WT_L2", editable: false, type: "", width: 140 },
                { title: ("w.day_paid"), field: "WT_L2_AMT", editable: false, type: "", width: 140 },
                { title: ("work.supension.day"), field: "ABS_35_L2", editable: false, type: "", width: 140 },
                { title: ("work.supension.paid"), field: "ABS_35_L2_AMT", editable: false, type: "", width: 140 },
                { title: ("bal.minimun.wages"), field: "ALLOW_K6_AMT", editable: false, type: "", width: 140 },
                { title: ("warantine.100.day"), field: "ABS_36_L2", editable: false, type: "", width: 140 },
                { title: ("warantine.100.paid"), field: "ABS_36_L2_AMT", editable: false, type: "", width: 140 },
                { title: ("warantine.80.day"), field: "ABS_39_L2", editable: false, type: "", width: 140 },
                { title: ("warantine.80.paid"), field: "ABS_39_L2_AMT", editable: false, type: "", width: 140 },
                { title: ("warantine.70.day"), field: "ABS_37_L2", editable: false, type: "", width: 140 },
                { title: ("warantine.70.paid"), field: "ABS_37_L2_AMT", editable: false, type: "", width: 140 },
                { title: ("warantine.50.day"), field: "ABS_38_L2", editable: false, type: "", width: 140 },
                { title: ("warantine.50.paid"), field: "ABS_38_L2_AMT", editable: false, type: "", width: 140 },
                { title: ("hl_day"), field: "HOL_DAY_L2_HOURS", editable: false, type: "", width: 140 },
                { title: ("p_hl_day"), field: "HOL_DAY_L2_AMT", editable: false, type: "", width: 140 },
                { title: ("ann_leave"), field: "ABS_ALE_L2", editable: false, type: "", width: 140 },
                { title: ("ann_leave_paid"), field: "ABS_ALE_L2_AMT", editable: false, type: "", width: 140 },
                { title: ("no_job_day"), field: "ABS_TMP_L2", editable: false, type: "", width: 140 },
                { title: ("no_job_paid"), field: "ABS_TMP_L2_AMT", editable: false, type: "", width: 140 },
                { title: ("ot"), field: "OT_L2", editable: false, type: "", width: 140 },
                { title: ("ot_paid"), field: "OT_L2_AMT", editable: false, type: "", width: 140 },
                { title: ("sun"), field: "ST_L2", editable: false, type: "", width: 140 },
                { title: ("sun_paid"), field: "ST_L2_AMT", editable: false, type: "", width: 140 },
                { title: ("ot_300%"), field: "OT_300", editable: false, type: "", width: 140 },
                { title: ("ot_300%_paid"), field: "OT_300_AMT", editable: false, type: "", width: 140 },
                { title: ("nt_30"), field: "NT_30", editable: false, type: "", width: 140 },
                { title: ("nt_30_paid"), field: "NT_30_AMT", editable: false, type: "", width: 140 },
                { title: ("nt_65"), field: "NT_45_L2", editable: false, type: "", width: 140 },
                { title: ("nt_65_paid"), field: "NT_45_L2_AMT", editable: false, type: "", width: 140 },
                { title: ("nt_80_sun"), field: "NT_60_L2", editable: false, type: "", width: 140 },
                { title: ("nt_80_sun_paid"), field: "NT_60_L2_AMT", editable: false, type: "", width: 140 },
                { title: ("nt_80_hol"), field: "NT_90_L2", editable: false, type: "", width: 140 },
                { title: ("nt_80_hol_paid"), field: "NT_90_L2_AMT", editable: false, type: "", width: 140 },
                { title: ("total_nt_paid"), field: "TOTAL_NT_PAID", editable: false, type: "", width: 140 },
                { title: ("baby_no"), field: "BABY_COUNT", editable: false, type: "", width: 140 },
                { title: ("baby_paid"), field: "ALLOW_K1_AMT", editable: false, type: "", width: 140 },
                { title: ("abs.other.pay_day"), field: "ABS_OTHER_PAY_L2", editable: false, type: "", width: 140 },
                { title: ("abs.other.pay_paid"), field: "ABS_OTHER_PAY_L2_AMT", editable: false, type: "", width: 140 },
                { title: ("petrol"), field: "PETROL", editable: false, type: "", width: 140 },
                { title: ("female_support"), field: "FEMALE_SUPPORT", editable: false, type: "", width: 140 },
                { title: ("prod_ins_day"), field: "PROB_INS_DAYS", editable: false, type: "", width: 140 },
                { title: ("observe"), field: "OBSERVE", editable: false, type: "", width: 140 },
                { title: ("total_earning"), field: "GROSS_AMT", editable: false, type: "", width: 140 },
                { title: ("ss"), field: "SOCIAL_AMT", editable: false, type: "", width: 140 },
                { title: ("hi"), field: "HEALTH_AMT", editable: false, type: "", width: 140 },
                { title: ("ui"), field: "UNEMP_INS", editable: false, type: "", width: 140 },
                { title: ("pit"), field: "INCOME_TAX", editable: false, type: "", width: 140 },
                { title: ("union"), field: "UNION_AMT", editable: false, type: "", width: 140 },
                { title: ("advance"), field: "ADVANCE_NO_PIT", editable: false, type: "", width: 140 },
                { title: ("sub_tt"), field: "SUB_TT", editable: false, type: "", width: 140 },
                { title: ("total_salary"), field: "TOTAL_SALARY", editable: false, type: "", width: 140 },
                { title: ("lucky_money"), field: "LUCKY_MONEY", editable: false, type: "", width: 140 },
                { title: ("monthly_bank"), field: "ADJ_ATM", editable: false, type: "", width: 140 },
                { title: ("yearly_bank"), field: "YEARLY_ATM_AMT", editable: false, type: "", width: 140 },
                { title: ("incentive_paid"), field: "PRODUCTIVITY_INC", editable: false, type: "", width: 140 },
                { title: ("p.a.c.e.support"), field: "P_A_C_E_SUPPORT", editable: false, type: "", width: 140 },
                { title: ("pccc_support"), field: "PCCC_SUPPORT", editable: false, type: "", width: 140 },
                { title: ("covid_support"), field: "COVID_SUPPORT", editable: false, type: "", width: 140 },
                { title: ("adj_paid"), field: "RETURN_NO_PIT", editable: false, type: "", width: 140 },
                { title: ("total_amount"), field: "NET_AMT_NOT_ROUND", editable: false, type: "", width: 140 },
                { title: ("actualy_paid"), field: "NET_AMT", editable: false, type: "", width: 140 },
                { title: ("status"), field: "RESIGN_TYPE", editable: false, type: "", width: 140 },
                { title: ("from_to"), field: "LEFT_DT", editable: false, type: "", width: 140 },
                { title: ("payment_yn"), field: "PROD_PAYMENT", editable: false, type: "", width: 140 },
              ];

      },

        async onCheckOpenClose(){
            this.dsoCheckOpenClose.para = [this.selectedCompany, this.selectedMonth1, this.selectedOrg1];
            const result = await this._dsoCall(this.dsoCheckOpenClose, 'process', false)
            if(result) {
                const rtn = result[0];
                this.selectedCloseYN = rtn.CLOSE_YN;
                this.period_salary_from=rtn.FROM_DT;
                this.period_salary_to=rtn.TO_DT;

            } 
        },


       onSearch1() {
        let paramSearch1 = [this.selectedCompany,this.selectedMonth1 ,this.selectedOrg1,this.selectedGroup1,
                            this.selectedMoneyType,  this.selectedStatus1, this.selectedLeftFrom1, this.selectedLeftTo1,
                            this.selectedPayType, this.selectedType1, this.searchText1 ,this.selectedStyle, this.selectedPayment, this.selectedEmployeeType1
                            ];

        this.dsoProdSal.para = paramSearch1;
        this.$refs.idGrid1.onSearch(this.dsoProdSal);
        this.$refs.idGrid1.resizeColumns();


        
       },



/////////////////////////-----------REPORT----------//////////////////////////////////
/////////////////////////-----------REPORT----------//////////////////////////////////
/////////////////////////-----------REPORT----------//////////////////////////////////


      async onReport1(){
        let report_no = this.selectedReport1;
        let reportInfo = this.reportList1.find(x => x.CODE === report_no);
        let left_from = this.selectedLeftFrom1.replace(/[^0-9]/g, "");
        let left_to = this.selectedLeftTo1.replace(/[^0-9]/g, "");

       

        let paramSearch1 = [this.selectedCompany, this.selectedOrg1,this.selectedGroup1, 
                            this.selectedStatus1, this.selectedType1, this.selectedPayType,
                            this.searchText1, this.selectedMonth1,'ALL', 'ALL', this.selectedMoneyType,
                            left_from, left_to,'F',this.selectedStyle,
                            this.selectedEmployeeType1,this.selectedPayment
                            ];
         let paramSearch2 = [this.selectedCompany, this.selectedOrg1,this.selectedGroup1, 
                            this.selectedStatus1, this.selectedType1, this.selectedPayType,
                            this.searchText1, this.selectedMonth1,'ALL', 'ALL', this.selectedMoneyType,
                            left_from, left_to,this.selectedStyle, this.selectedEmployeeType1,this.selectedPayment, 'ALL'
                            ];

        let salary_period =[this.period_salary_from,this.period_salary_to];                             
        
        switch (report_no){
            case "01":{
                await this.print(this, reportInfo, paramSearch1,salary_period );
                break;
            }
            case "02":{
                await this.print1(this, reportInfo, paramSearch2,salary_period );
                break;
            }
            case "03":{
                await this.print1(this, reportInfo, paramSearch2,salary_period );
                break;
            }

        }
        
 
      },

        
    }
  }
</script>






