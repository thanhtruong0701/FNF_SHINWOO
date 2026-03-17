<template>
  <v-container fluid class="px-0 pt-0" >
    <v-row align="center" justify="center" >
      <v-col cols="12" align="center">
        <v-card width="1000">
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
                  <v-select dense cache-items hide-details outlined   item-value="PK" item-text="TEXT" :label="$t('org')" :items="orgList" v-model="selectedOrg" :disabled="isInProcessing"> </v-select>
                </v-col>
                <v-col cols="12" lg="8" class="pl-2"> 
                  <v-row no-gutters>
                     <v-col cols="12" lg="11" class="pr-1">
                       <v-text-field  :disabled="isInProcessing"
                           dense hide-details outlined  class="light-blue lighten-4"
                          :label="$t('emp_id')" v-model="selectedEmp" readonly @click='selectEmployee'>
                        </v-text-field>
                     </v-col>
                     
                     <v-col cols="12" lg="1" class="pl-1" >
                        <v-tooltip top>
                          <template v-slot:activator="{ on, attrs }">
                            <v-btn small icon tile color="primary"  v-bind="attrs"  v-on="on" @click="selectedEmp = ''; selectedEmpPK=null;" :disabled="isInProcessing">
                              <v-icon medium>mdi-eraser</v-icon>
                            </v-btn>
                          </template>
                          <span>Clear</span>
                        </v-tooltip>
                        
                     </v-col>
                   </v-row>
                </v-col>
              </v-row>
            </v-col>
          </v-row>

          <v-divider ></v-divider>

          <v-row >
            <v-col cols="12" lg="3">{{ $t('salary_kind') }}</v-col>
            <v-divider  vertical  ></v-divider>
            <v-col cols="12" lg="8" align="left">
              <v-row no-gutters>
                <v-col cols="12" lg="4"> 
                  <v-select dense cache-items hide-details outlined   item-value="CODE" item-text="NAME" :label="$t('salary_type')" :items="salTypeList" v-model="selectedSalType" :disabled="isInProcessing" v-show="false"> </v-select>
                  <v-select dense cache-items hide-details outlined   item-value="CODE" item-text="NAME" :label="$t('employee_status')" :items="statusList" v-model="selectedStatus" :disabled="isInProcessing"> </v-select>
                </v-col>
                <v-col cols="12" lg="4" class="pl-2"> 
                  <v-select dense hide-details outlined   item-value="CODE" item-text="NAME" :label="$t('salary_period')" :items="salPeriodList" v-model="selectedPeriod" :disabled="isInProcessing"> </v-select>
                </v-col>
                <v-col cols="12" lg="4" class="pl-2"> 
                  <v-select dense cache-items hide-details outlined   item-value="CODE" item-text="NAME" :label="$t('money_kind')" :items="moneyList" v-model="selectedMoney" :disabled="isInProcessing"> </v-select>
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
                  <date-picker :outlined="true" :type="'month'" @returnValue="selectedMonth = $event" v-bind:disabled.sync="isInProcessing" ></date-picker>
                </v-col>
                <v-col cols="12" lg="4" class="pl-2">
                  <v-row align="center" no-gutters>
                    <v-col cols="12" lg="6" class="pr-1"> <date-picker  :outlined="true" :label="$t('from')" :inputValue="selectedFromDate" @returnValue="selectedFromDate = $event" :defaultType="'startOfMonth'" :isDisabled="true" ></date-picker> </v-col>
                    <v-col cols="12" lg="6" class="pl-1"> <date-picker :outlined="true" :label="$t('to')" :inputValue="selectedToDate" @returnValue="selectedToDate = $event" :defaultType="'endOfMonth'" :isDisabled="true"></date-picker> </v-col>
                  </v-row>
                  
                </v-col>
                <v-col cols="12" lg="4" class="pl-2 ">
                  <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('type')" :lstData="lstType" v-model="selectedType" :disabled="isInProcessing"> </BaseSelect>
                </v-col>
              </v-row>
              
            </v-col>
          </v-row>

          <v-divider ></v-divider>


          <v-row >
            <v-col cols="12" lg="3">{{ $t('report_list') }}</v-col>
            <v-divider  vertical  ></v-divider>
            <v-col cols="12" lg="8" align="left" class="py-0">
              <v-radio-group v-model="selectedReport" class="my-0 pt-2">

                <v-radio :label="$t('payroll')" value="01" color="red" ></v-radio>

                <!-- <v-divider class="pb-2"></v-divider>
                <v-radio :label="$t('payslip')" value="2" color="red" ></v-radio> -->

                <v-divider class="pb-2"></v-divider>
                <v-radio :label="$t('payroll_summary')" value="02" color="red" ></v-radio>

                <v-divider class="pb-2"></v-divider>
                <v-radio :label="$t('payroll_by_bank')" value="03" color="red"></v-radio>

                <v-divider class="pb-2"></v-divider>
                <v-radio :label="$t('payroll_by_cash')" value="04" color="red" ></v-radio>

                <v-divider class="pb-2"></v-divider>
                <v-radio :label="$t('insurance_payment')" value="05" color="red" ></v-radio>

                <v-divider class="pb-2"></v-divider>
                <v-radio :label="$t('personal_income_tax')" value="06" color="red" ></v-radio>

              </v-radio-group>
            </v-col>
          </v-row>

          <v-divider ></v-divider>


          <v-row >
            <v-col cols="12" lg="3"> </v-col>
            <v-divider  vertical  ></v-divider>
            <v-col cols="12" lg="8" align="left">
              <v-row no-gutters>
                <v-col cols="12" lg="6">
                  <v-btn  v-bind:disabled.sync="isDisabled"  small color="indigo darken-2" class='white--text mx-1' @click="onProcessConfirm('MAKE_REPORT')">
                    {{$t('make_report')}}
                  </v-btn>
                </v-col>
                <v-col cols="12" lg="4">
                  <span class="red--text"> {{ salaryStatus }}  </span>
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
    <employee-dialog ref="employeeDialog" @closeEmployeeDialog="employeeDialog = false" @callBackData="onReturnEmp" :multiSelectMode="false"></employee-dialog>
    <action-confirm v-if="actionDialog" @onCloseDialog="actionDialog = false" @onConfirm="onProcess" :action='actionProcess'></action-confirm>
    <FormReport ref='report'></FormReport>
  </v-container>  
</template> 






<script>

  import DateControlPicker from '@/components/control/DateControl';
  import DatePicker from '@/components/control/DatePicker';
  import NumberControl from '@/components/control/NumberControl.vue';
  import EmployeeDialog from '@/components/dialog/EmployeeDialog';
  import ActionConfirm from '@/components/dialog/ActionConfirmDialog';

  import FormReport from '@/report/10/30/standard/1030050_rpt.vue';

  import Swal from 'sweetalert2/dist/sweetalert2.js'
  import 'sweetalert2/src/sweetalert2.scss'

  
  export default {
    layout: 'default',
    middleware: 'user',

    components: { 
      'number-control': NumberControl,
      'date-picker': DatePicker,
      'date-control': DateControlPicker,
      'action-confirm' : ActionConfirm,
      'employee-dialog' :EmployeeDialog,
      FormReport
    },

    data: () => ({

      isDisabled:true,
      isNotProcessing:true,
      isInProcessing:false,
      firstLoad:false,

      selectedType:'>0',

     orgList:[],
     selectedOrg: '',

     selectedEmp:'',
     selectedEmpPK:null,

     salTypeList:[],
     selectedSalType:'',

     moneyList:[],
     selectedMoney:"01",

     salPeriodList:[],
     selectedPeriod:'',

      statusList:[],
     selectedStatus: 'A',

     allowance_include:'',

     selectedMonth: new Date().toISOString().substr(0, 7),
     selectedFromDate:'',
     selectedToDate:"",

     monthInfo:{},
     paramsMonthInfo:[],

     salaryStatus:"",
     exchangeRate: 1, 

     actionDialog:false,
     actionProcess:"",



      report1: [ ],
      selectedReport:"01",
      allowanceList:[],



    }),

    watch:{
      selectedOrg: function(value){
        if(value && this.selectedSalType){
          this.getSalaryPeriod();
        }
      },
      selectedSalType: function(value){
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
      this.selectedCompany = this.user.TCO_COMPANY_PK;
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

        this.salTypeList = [ 
          {CODE: 1, NAME: this.$t("active")},
          {CODE: 2, NAME: this.$t("resignation")},
        ];
        this.selectedSalType = 1;
        
        this.orgList = await this._getOrgByUser(this.user.PK);
        
        this.selectedOrg = this.orgList[0].PK;

        let parentCodes = [
            "HR0040", "HR0019", "HR0022"
        ] ;

        let listCommonCode = await this._getCommonCode2( parentCodes,  this.user.TCO_COMPANY_PK  );

        this.moneyList = listCommonCode[0];
        this.allowanceList = listCommonCode[1];
        this.statusList = listCommonCode[2];
        this.statusList.unshift({ CODE:'ALL', NAME:this.$t("select_all") });
        this.selectedStatus = "ALL";


        this.paramsMonthInfo = [ "FROM", "TO", "CLOSE_YN", "PROCESS_YN", "ACTIVE_YN", "ALLOWS", "ALLOW_COUNT", "COST_CENTER"];
        this.monthInfo =this._initObject(this.paramsMonthInfo);


        this.report1 = await this._getReportList('1030050', '', this.user.TCO_COMPANY_PK);
      },

      selectEmployee(){
        this.$refs.employeeDialog.dialogIsShow = true;
      },
      onReturnEmp(data){
        if(data)
        {
          this.selectedEmp = data.EMP_ID + " - " + data.FULL_NAME;
          this.selectedEmpPK = data.PK;
        }
      },



      async getSalaryPeriod(){
        this.salPeriodList = [];
        const dso = {
          type: 'grid',
          selpro: 'hr_sel_1030040_get_period',
          para: [this.selectedOrg, this.selectedSalType]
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
          para: [this.selectedMonth.replace(/[^0-9]/g,''), this.selectedOrg, this.selectedPeriod]
        }

        const result = await this._dsoCall(dso, 'select', false)
        if(result) {

          this.monthInfo = result;
          if(this.monthInfo){
            this.selectedFromDate = this.monthInfo["FROM"];
            this.selectedToDate = this.monthInfo["TO"];
            this.allowance_include = this.monthInfo["ALLOWS"];

            if(this.monthInfo["PROCESS_YN"]==='N')
            {
              this.salaryStatus= this.$t("month_salary_havent_create");
              this.isDisabled = true;
            }
            else
            {
              this.isDisabled = false;
              this.salaryStatus = "";

            }  

            this.firstLoad = true;


          }
        } 
      },




     async onProcessConfirm(action){

        this.actionProcess = action;
        //this.actionDialog = true;

        let promise = Swal.fire({
            icon: 'question',
            title: this.$t(`do_you_want_to_${action.toLowerCase()}`) ,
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

        let reportInfo = this.report1.find(x => x.CODE === this.selectedReport);

        let report_path = reportInfo.REPORT_PATH;
        let report_name = reportInfo.NAME+".xlsx";


        let excel = [];

        switch(this.selectedReport) {
          case "01": {
            excel = this.$refs.report.excelPayroll(this, this.selectedMonth.replace(/[^0-9]/g,'') ,p_param)
            break;
          }

          case "02": {
            excel = this.$refs.report.excelPayrollSummary(this, this.selectedMonth.replace(/[^0-9]/g,'') ,p_param)
            break;
          }
          case "03": {
            excel = this.$refs.report.excelPaymentByBank(this, this.selectedMonth.replace(/[^0-9]/g,'') ,p_param)
            break;
          }
          case "04": {
            excel = this.$refs.report.excelPaymentByCash(this, this.selectedMonth.replace(/[^0-9]/g,'') ,p_param)
            break;
          }

          case "05": {
            excel = this.$refs.report.excelInsurancePayment(this, this.selectedMonth.replace(/[^0-9]/g,'') ,p_param)
            break;
          }

          case "06": {
            excel = this.$refs.report.excelPersonalIncomeTax(this, this.selectedMonth.replace(/[^0-9]/g,'') ,p_param)
            break;
          }

        }

        if(!report_path) {
            this.salaryStatus = this.$t("template_not_available");
          this.showButton(false);
          return;
        }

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
