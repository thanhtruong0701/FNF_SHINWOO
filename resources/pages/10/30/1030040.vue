<template>
  <v-container fluid class="px-0 pt-0" >
    <v-row align="center" justify="center" >
      <v-col cols="12" align="center">
        <v-card width="1000">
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
                  <v-select dense cache-items hide-details outlined   item-value="CODE" item-text="NAME" :label="$t('salary_type')" :items="salTypeList" v-model="selectedSalType" :disabled="isInProcessing"> </v-select>
                </v-col>
                <v-col cols="12" lg="8" class="pl-2"> 
                  <v-select dense hide-details outlined   item-value="CODE" item-text="NAME" :label="$t('salary_period')" :items="salPeriodList" v-model="selectedPeriod" :disabled="isInProcessing"> </v-select>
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
                  <date-picker :outlined="true" :type="'month'" @returnValue="selectedMonth = $event" v-bind:disabled.sync="isInProcessing"></date-picker>
                </v-col>
                <v-col cols="12" lg="4" class="pl-2 ">
                  <date-picker :outlined="true"  :label="$t('from')" :inputValue="selectedFromDate" @returnValue="selectedFromDate = $event" :defaultType="'startOfMonth'" :isDisabled="true" ></date-picker>
                </v-col>
                <v-col cols="12" lg="4" class="pl-2 ">
                  <date-picker :outlined="true" :label="$t('to')" :inputValue="selectedToDate" @returnValue="selectedToDate = $event" :defaultType="'endOfMonth'" :isDisabled="true"></date-picker>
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
              <number-control :inputValue="exchangeRate" @returnValue="exchangeRate = $event" :label="$t('exchange_rate')" :disabled="isInProcessing"></number-control>
            </v-col>
          </v-row>

          <v-divider ></v-divider>

          <v-row >
            <v-col cols="12" lg="3"> </v-col>
            <v-divider  vertical  ></v-divider>
            <v-col cols="12" lg="8" align="left">
              <v-row no-gutters>
                <v-col cols="12" lg="6">
                  <v-btn  v-bind:disabled.sync="isDisabled"  small color="indigo darken-2" class='white--text mx-1' @click="onProcessConfirm('PROCESS')">
                    {{$t('process')}}
                  </v-btn>
                  <v-btn  v-bind:disabled.sync="isDisabled"  small color="indigo darken-2" class='white--text mx-1' @click="onProcessConfirm('DELETE')">
                    {{$t('delete')}}
                  </v-btn>
                  <v-btn  v-bind:disabled.sync="isNotProcessing"  small color="red" class='white--text mx-1' @click="onProcessConfirm('STOP')">
                    {{$t('stop')}}
                  </v-btn>
                </v-col>
                <v-col cols="12" lg="4">
                  <span class="red--text">{{ salaryStatus }}</span>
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
  </v-container>  
</template> 






<script>

  import DateControlPicker from '@/components/control/DateControl';
  import DatePicker from '@/components/control/DatePicker';
  import NumberControl from '@/components/control/NumberControl.vue';
  import EmployeeDialog from '@/components/dialog/EmployeeDialog';
  import ActionConfirm from '@/components/dialog/ActionConfirmDialog';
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
      'employee-dialog' :EmployeeDialog 
    },

    data: () => ({

      isDisabled:true,
      isNotProcessing:true,
      isInProcessing:false,
      firstLoad:false,

     orgList:[],
     selectedOrg: '',

     selectedEmp:'',
     selectedEmpPK:null,

     salTypeList:[],
     selectedSalType:'',

     salPeriodList:[],
     selectedPeriod:'',

     allowance_include:'',

     selectedMonth: new Date().toISOString().substr(0, 7),
     selectedFromDate:'',
     selectedToDate:"",

     monthInfo:{},
     paramsMonthInfo:[],

     salaryStatus:"",
     exchangeRate: 1, 

     actionDialog:false,
     actionProcess:""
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


        this.paramsMonthInfo = [ "FROM", "TO", "CLOSE_YN", "PROCESS_YN", "ACTIVE_YN", "ALLOWS", "ALLOW_COUNT", "COST_CENTER"];
        this.monthInfo =this._initObject(this.paramsMonthInfo);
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
