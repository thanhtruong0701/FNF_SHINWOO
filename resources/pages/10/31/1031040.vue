<template>
  <v-container fluid class="px-0 pt-0" >
    <v-row align="center" justify="center" >
      <v-col cols="12" align="center">
        <v-card width="1200">
          <v-card-title class="primary-gradient white--text py-1">
            <v-spacer></v-spacer>
            <span>{{ $t('process_salary') }}</span>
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
                       <v-row no-gutters><BaseButton btn_type="icon" icon_type="clear" :btn_text="$t('clear')"  @onclick="selectedEmp = ''; selectedEmpPK=null;"  :disabled="isInProcessing" /></v-row>
                       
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
                <v-col cols="12" lg="8" class="pl-2"> 
                  <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('salary_period')" :lstData="salPeriodList" v-model="selectedPeriod" :disabled="isInProcessing"> </BaseSelect>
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
            <v-col cols="12" lg="3">{{ $t('allowance_include') }}</v-col>
            <v-divider  vertical  ></v-divider>
            <v-col cols="12" lg="8" align="left">{{ allowance_include }}</v-col>
          </v-row>

          <v-divider ></v-divider>

          <v-row >
            <v-col cols="12" lg="3">{{ $t('exchange_rate') }}</v-col>
            <v-divider  vertical  ></v-divider>
            <v-col cols="12" lg="8" align="left">
              <BaseInput :outlined="true" :clearable="false"  :label="$t('exchange_rate')" v-model="exchangeRate" number :disabled="isInProcessing" ></BaseInput>
            </v-col>
          </v-row>

          <v-divider ></v-divider>

          <v-row >
            <v-col cols="12" lg="3"> </v-col>
            <v-divider  vertical  ></v-divider>
            <v-col cols="12" lg="8" align="left">
              <v-row>
                <v-col cols="12" lg="4">
                  <span class="red--text">{{ salaryStatus }}</span>
                </v-col>
                <v-col cols="2" lg="5">
                  <span class="red--text">{{ crtDate }}</span>
                </v-col>
                <v-col cols="12" lg="3">
                  <span class="red--text">{{ workingStatus }}</span>
                </v-col>
              </v-row>

              <v-row>
                <v-col cols="12" lg="6">
                  <v-row no-gutters>
                    <BaseButton btn_type="default" medium icon_type="process" :btn_text="$t('process')" @onclick="onProcessConfirm('PROCESS')"  v-bind:disabled.sync="isDisabled" />
                    <BaseButton btn_type="default" medium icon_type="delete" :btn_text="$t('delete')" @onclick="onProcessConfirm('DELETE')"  v-bind:disabled.sync="isDisabled" />
                    <BaseButton btn_type="default" medium icon_type="stop" :btn_text="$t('stop')" @onclick="onProcessConfirm('STOP')"  v-bind:disabled.sync="isNotProcessing" mdi-icon="mdi-cog-stop" />
                  </v-row>
                </v-col>
                <v-col cols="12" lg="6">
                  <v-progress-linear  color="red darken-2"  indeterminate  rounded height="15" v-if="!isNotProcessing" ></v-progress-linear>
                </v-col>
              </v-row>

              
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>
    <employee-dialog ref="employeeDialog" @closeEmployeeDialog="employeeDialog = false" @callBack="onReturnEmp" :multiSelectMode="false"></employee-dialog>
    <action-confirm v-if="actionDialog" @onCloseDialog="actionDialog = false" @onConfirm="onProcess" :action='actionProcess'></action-confirm>
  </v-container>  
</template> 






<script>

  import EmployeeDialog from '@/components/part/10/controls/hr_employee_dialog.vue';
  import Swal from 'sweetalert2/dist/sweetalert2.js'
  import 'sweetalert2/src/sweetalert2.scss'
  import HROrg from '@/components/part/10/controls/hr_organization.vue';

  
  export default {
    layout: 'default',
    middleware: 'user',

    components: { 
      'employee-dialog' :EmployeeDialog ,
      HROrg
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

     allowance_include:'',

     selectedMonth: null,
     selectedFromDate:'',
     selectedToDate:"",

     monthInfo:{},
     paramsMonthInfo:[],

     salaryStatus:"",
     workingStatus:"",
     allowProcess:false,
     exchangeRate: 1, 

     actionDialog:false,
     actionProcess:"",

     crtDate:'',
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
      this.posDate();
    },

    computed:
    {
      user: function()
      {
        return this.$store.getters["auth/user"];
      },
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
            "HR0009", "HR0022", "HR0017"
        ] ;
        let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompany  );
        this.statusList = listCommonCode[1];
        this.getSalaryPeriod();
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
      async posDate(){
          let checkMonth='';
          if (this.monthInfo["CLOSE_YN"] === 'Y') {
              checkMonth = 'Y';               
          }else{
              checkMonth = 'N';
          }
          const dso = {
              type: 'process',
              updpro: 'hr_pro_1031040_Get_PostDate',
              para: [this.selectedOrg, this.selectedStatus, this.selectedEmp, this.selectedMonth, this.selectedPeriod, checkMonth]
          }
      
          const result = await this._dsoCall(dso, 'process', false);
          if(result) {
              this.crtDate = result[0].CRT_DT;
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
          updpro: 'hr_pro_1030040_check_close',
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

            if(this.monthInfo["CLOSE_YN"]==='Y')
            {
              this.salaryStatus =  this.$t("this_month_closed");
              this.isDisabled = true;
            }
            else if(this.monthInfo["CLOSE_YN"]==="")
            {
              this.salaryStatus = this.$t("this_month_not_register");
              this.isDisabled = true;
            }
            else if(this.monthInfo["PROCESS_YN"]==='N')
            {
              this.salaryStatus= this.$t("month_salary_havent_create");
              this.isDisabled = true;
            }
            else if(this.monthInfo["PROCESS_YN"])
            {
              this.salaryStatus = this.$t("month_salary_have_new_data");
              this.isDisabled = false;
            }
            else
            {
              this.isDisabled = false;
              this.salaryStatus = "";

            }  

            this.firstLoad = true;


          }
        } 


        if(result2 && result2.length >0 ) {
          let data = result2[0];
          let have_data = data["HAVE_DATA"];
          let active_close = data["CLOSE_ACTIVE"];
          let resign_close = data["CLOSE_RESIGN"];

          if(this.selectedStatus == 'A' ) {
            if(active_close == 'Y') {
              this.workingStatus = this.$t('working_time_closed') ;
              this.allowProcess = true;
              this.isDisabled = false;
            } else {
              this.allowProcess = false;
              this.isDisabled = true;
              if(have_data > 0 ) {
                this.workingStatus = this.$t('working_time_opened') ;
              } else {
                this.workingStatus = this.$t('working_time_havent_create') ;
              }
            }
          } else if(this.selectedStatus == 'R' ) { 
            if(resign_close == 'Y') {
              this.workingStatus = this.$t('working_time_closed') ;
              this.allowProcess = true;
              this.isDisabled = false;
            } else {
              this.allowProcess = false;
              this.isDisabled = true;
              if(have_data > 0 ) {
                this.workingStatus = this.$t('working_time_opened') ;
              } else {
                this.workingStatus = this.$t('working_time_havent_create') ;
              }
            }
          }
        }
        this.posDate();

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

        if(this.actionProcess === 'PROCESS')
        {
          this.salaryStatus = this.$t("processing_salary");
          this.showButton(true);

          let rtn = -1;

          rtn = await this.onProcessTask('hr_pro_1030040_allowance', this.$t("process_allowance"));

          if(rtn <= 0) {  
            this.salaryStatus = this.$t("process_allowance_fail");
            this.showButton(false);
            return
          }


          rtn = await this.onProcessTask('hr_pro_1030040_s1', this.$t("process_salary_task_1"));

          if(rtn <= 0) {  
            this.salaryStatus = this.$t("process_salary_fail_task_1");
            this.showButton(false);
            return
          }
          rtn = await this.onProcessTask('hr_pro_1030040_s2', this.$t("process_salary_task_2"));

          if(rtn <= 0) {  
            this.salaryStatus = this.$t("process_salary_fail_task_2");
            this.showButton(false);
            return
          }
          rtn = await this.onProcessTask('hr_pro_1030040_s3', this.$t("process_salary_task_3"));

          if(rtn <= 0) {  
            this.salaryStatus = this.$t("process_salary_fail_task_3");
            this.showButton(false);
            return
          }

          if(rtn > 0)  
            this.salaryStatus = this.$t("process_salary_sucess");

          this.showButton(false);
        }

        if(this.actionProcess === 'DELETE')
        {
          this.salaryStatus = this.$t("processing_salary");
          this.showButton(true);

          let rtn = -1;
          rtn = await this.onProcessTask( 'hr_pro_1030040_del', this.$t("delete_salary"));

          this.salaryStatus = this.$t( rtn > 0 ? "DELETE_SUCCESS" : "DELETE_FAIL");
          this.showButton(false);

        }

        if(this.actionProcess === 'STOP')
        {
          this.salaryStatus = this.$t("stop_process_salary");
          this.showButton(false);
        }

      },

      async showButton(isInprocess){

        this.isNotProcessing = !isInprocess;
        this.isInProcessing = isInprocess;
        this.isDisabled =isInprocess;

      },

      async onProcessTask(proc, inProcess)
      {
        let rtn =-1;
        this.salaryStatus = inProcess;
        const dso = {
          type: 'process',
          updpro: proc,
          para: [this.selectedMonth, this.selectedFromDate, this.selectedToDate, this.selectedOrg, this.exchangeRate, this.selectedPeriod, this.selectedEmpPK]
        }

        const result = await this._dsoCall(dso, 'process', false)
        if(result) {
          const rtn = result[0].RTN;
          return rtn;
        } else {
          return rtn;
        }

        
      },

    }
  }
</script>
