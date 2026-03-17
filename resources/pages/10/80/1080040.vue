<template>
  <v-container fluid class="px-0 pt-0" >
    <v-row align="center" justify="center" >
      <v-col cols="12" align="center">
        <v-card width="1200">
          <v-card-title class="primary-gradient white--text py-1">
            <v-spacer></v-spacer>
            <span>{{ $t('salary_report') }}</span>
            <v-spacer></v-spacer>
          </v-card-title>
          <v-row >
            <v-col cols="12" lg="3">{{ $t('location') }}</v-col>
            <v-divider  vertical  ></v-divider>
            <v-col cols="12" lg="8" align="left">
              <v-row no-gutters>
                <v-col cols="12" lg="4"> 
                  <HROrg :lstData="orgList" v-model="selectedOrg" :disabled="isInProcessing" ></HROrg>
                </v-col>
                <v-col cols="12" lg="8" class="pl-2"> 
                  <v-row no-gutters>
                     <v-col cols="12" lg="10" class="pr-1">
                       <BaseInput :outlined="true" :clearable="false"  :label="$t('emp_id')" v-model="selectedEmp" @click='selectEmployee' readonly ></BaseInput>
                     </v-col>
                     <v-col cols="12" lg="2" class="pl-1" >
                       <v-row no-gutters>
                         <BaseButton btn_type="icon" icon_type="clear" :btn_text="$t('clear')"  @onclick="selectedEmp = ''; selectedEmpPK=null;"  :disabled="isInProcessing" />
                       </v-row>
                       
                     </v-col>
                   </v-row>
                </v-col>
              </v-row>
            </v-col>
          </v-row>

          <v-divider ></v-divider>

          <v-row >
            <v-col cols="12" lg="3">{{ $t('salary_period') }}</v-col>
            <v-divider  vertical  ></v-divider>
            <v-col cols="12" lg="8" align="left">
              <v-row no-gutters>
                <v-col cols="12" lg="4"> 
                  <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('status')" :lstData="statusList" v-model="selectedStatus" :disabled="isInProcessing"> </BaseSelect>
                  <!-- <v-select dense cache-items hide-details outlined   item-value="CODE" item-text="NAME" :label="$t('salary_type')" :items="salTypeList" v-model="selectedSalType" :disabled="isInProcessing"> </v-select> -->
                </v-col>
                <v-col cols="12" lg="4" class="pl-2"> 
                  <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('salary_period')" :lstData="salPeriodList" v-model="selectedPeriod" :disabled="isInProcessing"> </BaseSelect>
                </v-col>
                <v-col cols="12" lg="4" class="pl-2"> 
                  <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('money_kind')" :lstData="moneyList" v-model="selectedMoney" :disabled="isInProcessing"> </BaseSelect>
                </v-col>
              </v-row>
            </v-col>
          </v-row>

          <v-divider ></v-divider>

          

          <v-row >
            <v-col cols="12" lg="3">{{ $t('work_mon') }}</v-col>
            <v-divider  vertical  ></v-divider>
            <v-col cols="12" lg="8" align="left">
              <v-row no-gutters>
                <v-col cols="12" lg="4" > 
                  <BaseDatePicker default month v-model="selectedMonth" outlined  :label="$t('month')"  class="px-0" :readonly="isInProcessing" :clearable="false"></BaseDatePicker>
                </v-col>
                <v-col cols="12" lg="4" class="pl-2 ">
                  <BaseDatePicker v-model="selectedFromDate" outlined  :label="$t('from')"  class="px-0" :readonly="true" :clearable="false"></BaseDatePicker>
                </v-col>
                <v-col cols="12" lg="4" class="pl-2 ">
                  <BaseDatePicker v-model="selectedToDate" outlined  :label="$t('to')"  class="px-0" :readonly="true" :clearable="false"></BaseDatePicker>
                </v-col>
              </v-row>
              
            </v-col>
          </v-row>

          <v-divider ></v-divider>

          <v-row >
            <v-col cols="12" lg="3">{{ $t('report_list') }}</v-col>
            <v-divider  vertical  ></v-divider>
            <v-col cols="12" lg="8" align="left">
              <v-row no-gutters>
                <v-col cols="12" lg="8" > 
                  <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('report_list')" :lstData="report1" v-model="selectedReport" :disabled="isInProcessing"> </BaseSelect>
                </v-col>
                <v-col cols="12" lg="4" class="pl-2 ">
                  <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('type')" :lstData="lstType" v-model="selectedType" :disabled="isInProcessing"> </BaseSelect>
                </v-col>
              </v-row>

              
            
            </v-col>
          </v-row>

          <v-divider ></v-divider>

          <v-row >
            <v-col cols="12" lg="3"> </v-col>
            <v-divider  vertical  ></v-divider>
            <v-col cols="12" lg="8" align="left">
              <v-row no-gutters>
                <v-col cols="12" lg="2">
                  <v-row no-gutters>
                    <BaseButton btn_type="default" icon_type="excel" :btn_text="$t('make_report')" @onclick="onProcessConfirm('MAKE_REPORT')" v-bind:disabled.sync="isDisabled"/>
                  </v-row>
                </v-col>
                <v-col cols="12" lg="4">
                  <span class="red--text">{{ salaryStatus }}</span>
                </v-col>
                <v-col cols="12" lg="4">
                  <span class="red--text">{{ dataStatus }}</span>
                </v-col>
                <v-col cols="12" lg="2">
                  <v-progress-linear  color="red darken-2"  indeterminate  rounded height="15" v-if="!isNotProcessing" ></v-progress-linear>
                </v-col>
              </v-row>
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>
    <employee-dialog ref="employeeDialog" @closeEmployeeDialog="employeeDialog = false" @callBack="onReturnEmp" :multiSelectMode="false"></employee-dialog>
    <FormReport ref='report' :tco_company_pk="selectedCompany"></FormReport>
  </v-container>  
</template> 






<script>

  import EmployeeDialog from '@/components/part/10/controls/hr_employee_dialog.vue';
  import Swal from 'sweetalert2/dist/sweetalert2.js'
  import 'sweetalert2/src/sweetalert2.scss'
  import HROrg from '@/components/part/10/controls/hr_organization.vue';
  import FormReport from '@/report/10/80/standard/1080040_rpt.vue';

  
  export default {
    layout: 'default',
    middleware: 'user',

    components: { 
      'employee-dialog' :EmployeeDialog ,
      HROrg,
      FormReport
    },

    data: () => ({
      selectedCompany:null,
      isDisabled:true,
      isNotProcessing:true,
      isInProcessing:false,
      firstLoad:false,

     orgList:[],
     selectedOrg: null,

     selectedEmp:'',
     selectedEmpPK:null,

     statusList:[],
     selectedStatus:'A',


     salPeriodList:[],
     selectedPeriod:'',

      moneyList:[],
     selectedMoney:"01",

     allowance_include:'',

     selectedMonth: null,
     selectedFromDate:'',
     selectedToDate:"",

     selectedType: ">0",

     monthInfo:{},
     paramsMonthInfo:[],

     salaryStatus:"",
     dataStatus:"",
     allowProcess:false,
     exchangeRate: 1, 

     actionDialog:false,
     actionProcess:"",

      report1: [ ],
      selectedReport:null,
      allowanceList:[],

      reportInfo:null,
    }),

    watch:{
      selectedOrg: function(value){
        if(!!value) {
          let selOrg = this.orgList.find( q=> q["PK"]  == value );
          this.selectedCompany = selOrg["TCO_COMPANY_PK"];
          this.getDynamicData();
        }
      },
      selectedStatus: function(value){
        if(value && this.selectedOrg){
          this.getSalaryPeriod();
        }
      },
      selectedMonth(value){
        if(value){
          this.getMonthInfo();
        }
      },
      selectedPeriod(value){
        if(value){
          this.getMonthInfo();
        }
      }

    },

    created() {
      this.prepareCommonData();
    },

    computed:
    {
      user: function()
      {
        return this.$store.getters["auth/user"];
      },
      lstType: function() {
        return [
          { CODE: 'ALL', NAME: this.$t("select_all")} ,
          { CODE: ">0", NAME: "> 0" } ,
          { CODE: ">=0", NAME: ">= 0" } ,
          { CODE: "=0", NAME: "= 0" } ,
          { CODE: "<0", NAME: "< 0" } ,
        ];
      }
    },
   
    methods: {
      async prepareCommonData(){
        this.orgList = await this._getOrgByUser(this.user.PK);

        this.paramsMonthInfo = [ "FROM", "TO", "CLOSE_YN", "PROCESS_YN", "ACTIVE_YN", "ALLOWS", "ALLOW_COUNT", "COST_CENTER"];
        this.monthInfo =this._initObject(this.paramsMonthInfo);

        //await this.getDynamicData();
      },

     async getDynamicData(){
        let parentCodes = [
            "HR0009", "HR0022", "HR0017", 'HR0040'
        ] ;
        let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompany  );
        this.statusList = listCommonCode[1];
        this.moneyList = listCommonCode[3];
        this.getSalaryPeriod();
        this.report1 = await this._getReportList('1080040', '', this.selectedCompany);
        this.selectedType = ">0";

        console.log(this.report1);
      },

      selectEmployee(){
        this.$refs.employeeDialog.dialogIsShow = true;
      },
      onReturnEmp(data){
        if(!!!data) return;
        
        if( !Array.isArray(data))
        {
          this.selectedEmp = data.EMP_ID + " - " + data.FULL_NAME;
          this.selectedEmpPK = data.PK;
        } else {
          data = data[0];

          this.selectedEmp = data.EMP_ID + " - " + data.FULL_NAME;
          this.selectedEmpPK = data.PK;
        }
      },



      async getSalaryPeriod(){
        this.salPeriodList = [];
        const dso = {
          type: 'grid',
          selpro: 'hr_sel_1030040_get_period_v2',
          para: [this.selectedOrg, this.selectedStatus]
        }

        const result = await this._dsoCall(dso, 'select', false)
        if(result) {
          this.salPeriodList = result;
          if(this.salPeriodList[0].CODE)
          {
            this.selectedPeriod = this.salPeriodList[0].CODE;
            if(!this.firstLoad )
              this.getMonthInfo();
          }

        } else {
          this.salPeriodList = [];
        }
      },

      async getMonthInfo(){
        const dso = {
          type: 'control',
          selpro: 'hr_sel_1030040_get_info',
          para: [this.selectedMonth, this.selectedOrg, this.selectedPeriod]
        }

        const dso2 = {
          type: 'process',
          updpro: 'hr_pro_1080030_check_exists_ur',
          para: [this.selectedMonth, this.selectedOrg, this.selectedPeriod]
        }

        const result = await this._dsoCall(dso, 'select', false);
        const result2 = await this._dsoCall(dso2, 'process', false);

        if(result) {

          this.monthInfo = result;
          if(this.monthInfo){
            this.selectedFromDate = this.monthInfo["FROM"];
            this.selectedToDate = this.monthInfo["TO"];
            this.allowance_include = this.monthInfo["ALLOWS"];

            if(this.monthInfo["CLOSE_YN"]==='Y'){
              this.salaryStatus =  this.$t("this_month_closed");
              this.isDisabled = true;
            }else if(this.monthInfo["CLOSE_YN"]===""){
              this.salaryStatus = this.$t("this_month_not_register");
              this.isDisabled = true;
            }else if(this.monthInfo["PROCESS_YN"]==='N'){
              this.salaryStatus= this.$t("month_salary_havent_create");
              this.isDisabled = true;
            }else if(this.monthInfo["PROCESS_YN"]){
              this.salaryStatus = this.$t("month_salary_have_new_data");
              this.isDisabled = false;
            }else{
              this.isDisabled = false;
              this.salaryStatus = "";

            }  

            this.firstLoad = true;


          }
        } 


        if(result2 && result2.length >0 ) {
          let data = result2[0];
          let have_data = data["HAVE_DATA"];

          if(have_data > 0 ) {
            this.salaryStatus = this.$t('data_exists') ;
            this.isDisabled = false;
          } else {
            this.salaryStatus = this.$t('no_data') ;
            this.isDisabled = true;
          }
        }


      },




      async onProcessConfirm(action){

        this.actionProcess = action;
        //this.actionDialog = true;

        let promise = Swal.fire({
            icon: 'question', 
            title: this.$t('do_you_want_to'+'_'+action.toLowerCase()) ,
            showCancelButton: true,
            confirmButtonText: this.$t("yes"),
            cancelButtonText: this.$t("no")
        }).then((result) => {
            if (result.isConfirmed) {
              this.onProcess();
            } 
        });

        await promise;
        
      },

      async onProcess(){

        if(this.actionProcess === 'MAKE_REPORT')
        {
          this.salaryStatus = this.$t("making_report");
          this.showButton(true);
        }
        let p_param = [this.selectedOrg, /* this.selectedSalType === 1 ? 'A' : 'R' */ this.selectedStatus, this.selectedType, this.selectedEmpPK, this.selectedMonth.replace(/[^0-9]/g,''), this.selectedPeriod, this.selectedMoney];
        let p_param_extra = [];//[this.selectedType];

        this.reportInfo = this.report1.find(x => x.CODE === this.selectedReport);

        let report_path = this.reportInfo.REPORT_PATH;
        let report_name = this.reportInfo.NAME+".xlsx";


        let excel = [];

        switch(this.selectedReport) {
          case "01": {
            excel = this.$refs.report.excelPayroll( this.selectedMonth.replace(/[^0-9]/g,'') ,p_param, p_param_extra)
            break;
          }

          case "02": {
            excel = this.$refs.report.excelPayrollSummary( this.selectedMonth.replace(/[^0-9]/g,'') ,p_param, p_param_extra)
            break;
          }
          case "03": {
            excel = this.$refs.report.excelPaymentByBank( this.selectedMonth.replace(/[^0-9]/g,'') ,p_param, p_param_extra)
            break;
          }
          case "04": {
            excel = this.$refs.report.excelPaymentByCash( this.selectedMonth.replace(/[^0-9]/g,'') ,p_param, p_param_extra)
            break;
          }

          case "05": {
            excel = this.$refs.report.excelInsurancePayment( this.selectedMonth.replace(/[^0-9]/g,'') ,p_param, p_param_extra)
            break;
          }

          case "06": {
            excel = this.$refs.report.excelPersonalIncomeTax( this.selectedMonth.replace(/[^0-9]/g,'') ,p_param, p_param_extra)
            break;
          }

          default: {
            excel = await this.$refs.report.excel_company(this,  this.selectedMonth.replace(/[^0-9]/g,'') ,p_param, p_param_extra, this.selectedReport, this.selectedCompany, this.selectedFromDate, this.selectedToDate);
          }
        }


        if(!report_path) {
            this.salaryStatus = this.$t("template_not_available");
          this.showButton(false);
          return;
        }

        if(excel == null) return ;

        const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel)  } }  );

        if(res && res.size > 0){
          this._ExcelSaveAs(res, report_name); 
          this.salaryStatus = this.$t("complete");
        } else {
          this.showNotification( "danger", this.$t("fail_to_export_report"), "", 4000 );
          this.salaryStatus = this.$t("fail_to_export_report");
        }

        this.showButton(false);

      },

      async showButton(isInprocess){

        this.isNotProcessing = !isInprocess;
        this.isInProcessing = isInprocess;
        this.isDisabled =isInprocess;

      },

    }
  }
</script>
