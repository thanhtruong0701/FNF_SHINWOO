<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
      <v-row align="center" justify="center" >
        <v-col cols="12" align="center">
            <v-card width="1000">
                <BaseTabs ref="tabs">

                    <BaseTab  :name="$t('insurance')">
                        <v-row >
                            <v-col cols="12" lg="3">{{ $t('location') }}</v-col>
                            <v-divider  vertical  ></v-divider>
                            <v-col cols="12" lg="8" align="left">
                            <v-row no-gutters>
                                <v-col cols="12" lg="4"> 
                                   <HROrg :lstData="orgList" v-model="selectedOrg" @orgchanged="orgchanged" :disabled="isInProcessing"></HROrg>
                                </v-col>
                                <v-col cols="12" lg="4" class="pl-2" v-if="false"> 
                                    
                                    <BaseSelect :outlined="true" null  item-value="CODE" item-text="NAME" :label="$t('nation')"  :lstData="nationList" v-model="selectedNation" :disabled="isInProcessing"> </BaseSelect>
                                </v-col>
                                <v-col cols="12" lg="8" class="pl-2"> 
                                    <v-row no-gutters>
                                        <v-col cols="12" lg="11" class="pr-1">
                                       
                                            <BaseInput :outlined="true" :clearable="false"  :label="$t('emp_id')" v-model="selectedEmp" @click='selectEmployee' readonly :disabled="isInProcessing"></BaseInput>
                                        </v-col>
                                        
                                        <v-col cols="12" lg="1" class="pl-1" >
                                           
                                            <BaseButton btn_type="icon" icon_type="clear" :btn_text="$t('clear')"  @onclick="selectedEmp = ''; selectedEmpPK=null;"  :disabled="isInProcessing" />
                                        </v-col>
                                    </v-row>
                                </v-col>
                            </v-row>
                            </v-col>
                        </v-row>

                        <v-divider ></v-divider>

                        <v-row >
                            <v-col cols="12" lg="3">{{ $t('times') }}</v-col>
                            <v-divider  vertical  ></v-divider>
                            <v-col cols="12" lg="8" align="left">
                                <v-row no-gutters>
                                    <v-col cols="12" lg="4"> 
                                        
                                         <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('times')" :lstData="insTimeList" v-model="selectedInsTime" > </BaseSelect>
                                    </v-col>

                                    <v-col cols="12" lg="8" class="pl-2"> 
                                       
                                        <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('kind')" :lstData="insKindList" v-model="selectedInsKind" > </BaseSelect>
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
                                        <BaseDatePicker v-model="selectedMonth" month outlined default :label="$t('month')" ></BaseDatePicker>
                                    </v-col>
                                    <v-col cols="12" lg="4" class="pl-2 ">
                                        <BaseDatePicker v-model="selectedFromDate" outlined start :label="$t('from')" readonly></BaseDatePicker>
                                    </v-col>
                                    <v-col cols="12" lg="4" class="pl-2 ">
                                        <BaseDatePicker v-model="selectedToDate" outlined end :label="$t('to')" readonly></BaseDatePicker>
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
                                    <v-col cols="12" lg="6">
                                    <v-row no-gutters> 
                                        <BaseButton btn_type="default" medium icon_type="process" :btn_text="$t('process')" @onclick="onProcessConfirm('PROCESS_DATA')" :disabled="isDisabledIns" />
                                        <BaseButton btn_type="default" medium icon_type="delete" :btn_text="$t('delete')" @onclick="onProcessConfirm('DELETE_DATA')"  :disabled="isDisabledIns"/>
                                    </v-row>
                                    </v-col>
                                    <v-col cols="12" lg="4">
                                        <span class="red--text">{{ insStatus }}</span>
                                    </v-col>
                                    <v-col cols="12" lg="2">
                                        <v-progress-linear  color="red darken-2"  indeterminate  rounded height="15" v-if="!isNotProcessing" ></v-progress-linear>
                                    </v-col>
                                </v-row>
                            </v-col>


                            
                        </v-row>
                    
                    </BaseTab>

                    <BaseTab  :name="$t('regulation')">
                        <v-row >
                            <v-col cols="12" lg="3">{{ $t('location') }}</v-col>
                            <v-divider  vertical  ></v-divider>
                            <v-col cols="12" lg="8" align="left">
                            <v-row no-gutters>
                                <v-col cols="12" lg="4"> 
                                    
                                    <BaseSelect :outlined="true" null   item-value="PK" item-text="TEXT" :label="$t('org')" :lstData="orgList" v-model="selectedOrg2"  
                                        prepend-inner-icon="mdi-microsoft-xbox-controller-menu" 
                                        @click:prepend-inner="openOrgList2" :disabled="isInProcessing"> </BaseSelect>  
                                </v-col>
                                <v-col cols="12" lg="8" class="pl-2"> 
                                <v-row no-gutters>
                                    <v-col cols="12" lg="11" class="pr-1">
                                       
                                        <BaseInput :outlined="true" :clearable="false"  :label="$t('emp_id')" v-model="selectedEmp2" @click='selectEmployee' readonly :disabled="isInProcessing"></BaseInput>
                                    </v-col>
                                    
                                    <v-col cols="12" lg="1" class="pl-1" >
                                        
                                        <BaseButton btn_type="icon" icon_type="clear" :btn_text="$t('clear')"  @onclick="selectedEmp2 = ''; selectedEmpPK2=null;"  :disabled="isInProcessing" />
                                    </v-col>
                                </v-row>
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
                                        <BaseDatePicker v-model="selectedMonth2" month outlined default :label="$t('month')" ></BaseDatePicker>
                                    </v-col>
                                    <v-col cols="12" lg="4" class="pl-2 ">
                                        <BaseDatePicker v-model="selectedFromDate2" outlined start :label="$t('from')" readonly></BaseDatePicker>
                                    </v-col>
                                    <v-col cols="12" lg="4" class="pl-2 ">
                                        <BaseDatePicker v-model="selectedToDate2" outlined end :label="$t('to')" readonly></BaseDatePicker>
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
                                    <v-col cols="12" lg="6">
                                    <v-row no-gutters> 
                                        <BaseButton btn_type="default" medium icon_type="process" :btn_text="$t('process')" @onclick="onProcessConfirm('PROCESS_DATA')" :disabled="isDisabledReg" />
                                        <BaseButton btn_type="default" medium icon_type="delete" :btn_text="$t('delete')" @onclick="onProcessConfirm('DELETE_DATA')" :disabled="isDisabledReg" />
                                    </v-row>
                                    </v-col>
                                    <v-col cols="12" lg="4">
                                        <span class="red--text">{{ regStatus }}</span>
                                    </v-col>
                                    <v-col cols="12" lg="2">
                                        <v-progress-linear  color="red darken-2"  indeterminate  rounded height="15" v-if="!isNotProcessing" ></v-progress-linear>
                                    </v-col>
                                </v-row>
                            </v-col>

                        </v-row>
                    </BaseTab>

                </BaseTabs>
            </v-card>
        </v-col>
      </v-row>
       
        <employee-dialog ref="employeeDialog" @closeEmployeeDialog="employeeDialog = false" @callBack="onReturnEmp" :multiSelectMode="false"></employee-dialog>
        <OrganizationDialog ref="orgDialog1" :height="400" @callback="callbackOrg1"></OrganizationDialog>
        <OrganizationDialog ref="orgDialog2" :height="400" @callback="callbackOrg2"></OrganizationDialog>
  
  </v-container>  
</template> 

<script>
import HROrg from '@/components/part/10/controls/hr_organization.vue';
import EmployeeDialog from '@/components/part/10/controls/hr_employee_dialog.vue';
import OrganizationDialog from '@/components/dialog/OrganizationDialog.vue';
import Swal from 'sweetalert2/dist/sweetalert2.js'
import 'sweetalert2/src/sweetalert2.scss'
import moment from "moment";

  export default {
    layout: 'default',
    middleware: 'user',

    components: { 
        'employee-dialog' :EmployeeDialog ,
        OrganizationDialog, HROrg,
    },

    data: () => ({
        selectedCompany: null,
        isDisabledIns:false,
        isDisabledReg:false,
        isNotProcessing:true,
        isInProcessing:false,
        firstLoad:false,
        insStatus:"",
        regStatus:"",

        orgList:[],
        insTimeList:[],
        insKindList:[],
        nationList:[],
        selectedOrg: '',
        selectedOrg2: '',
        selectedInsTime: null,
        selectedInsKind:null,
        selectedNation:'01',

        selectedEmp:'',
        selectedEmpPK:null,

        selectedEmp2:'',
        selectedEmpPK2:null,

        selectedMonth: null,
        selectedFromDate:'',
        selectedToDate:"",

        selectedMonth2: null,
        selectedFromDate2:'',
        selectedToDate2:"",

        actionProcess:""
    }),

    computed:
    {
      user: function()
      {
          return this.$store.getters["auth/user"];
      },
      limitHeight() { return this.windowHeight - 300 },
     
    },

    created() {
      this.selectedCompany = this.user.TCO_COMPANY_PK;
      this.prepareCommonData();
    },

    watch:{
        selectedInsTime : function(value) {
            this.getInsKindList();
            this.getInsPeriod();
        },
        selectedMonth : function(value) {
            this.getInsPeriod();
        },
        selectedInsKind : function(value) {
            this.getInsPeriod();
        },
        selectedMonth2 : function(value) {
            this.getRegPeriod();
        }
    },
   
    methods: {
        async prepareCommonData(){
            
            this.orgList = await this._getOrgByUser(this.user.PK);
            this.selectedOrg = this.orgList[0].PK;
            this.selectedOrg2 = this.orgList[0].PK; 
            await this.getDynamicData();          
        },
        async getDynamicData() {                

                let parentCodes = ["HR0042", "HR0009"];
                
                let listCommonCode = await this._getCommonCode2(parentCodes, this.user.TCO_COMPANY_PK);                

                this.insTimeList = listCommonCode[0];
                this.selectedInsTime = !!this.insTimeList  && this.insTimeList.length > 0 ? this.insTimeList[0].CODE : null;
                this.nationList = listCommonCode2[1];
                await this.getInsKindList();
                await this.getInsPeriod();
            },
       async orgchanged(org_pk, org) {
            if (this.selectedCompany != org["TCO_COMPANY_PK"]) {
                this.selectedCompany = org["TCO_COMPANY_PK"];
                await this.getDynamicData();                
            }
        },        

        openOrgList1(){
          this.$refs.orgDialog1.dialogIsShow = true;
         },

        callbackOrg1(data) {
          if(data) {
              this.selectedOrg = data.PK;
          }
        },

         openOrgList2(){
          this.$refs.orgDialog2.dialogIsShow = true;
         },

        callbackOrg2(data) {
          if(data) {
              this.selectedOrg2 = data.PK;
          }
        },

        async getInsKindList() {
            const dso = {
                type: 'list',
                selpro: 'hr_pro_1040010_ins_kind_list',
                para: [this.selectedCompany, this.selectedInsTime]
            }
            const result = await this._dsoCall(dso, 'select', false)
            if (result) {
                this.insKindList = result;
                this.selectedInsKind = 'ALL';
            } else {
                this.insKindList = []
            }
        },

        async getInsPeriod() {
            const dso = {
                type: 'process',
                selpro: 'hr_pro_1040010_ins_from_to',
                para: [this.selectedCompany, 'INSURANCE PROCESS' , this.selectedInsTime, this.selectedMonth, this.selectedInsKind]
            }
            const result = await this._dsoCall(dso, 'select', false)
            if (result) {
                let data = result[0];

                this.selectedFromDate = data["FROM_DT"];
                this.selectedToDate = data["TO_DT"];
                this.showButtonIns(data["FLAG"]);
            } 
        },

        async getRegPeriod() {
            const dso = {
                type: 'process',
                selpro: 'hr_pro_1040010_reg_from_to',
                para: [this.selectedCompany, this.selectedMonth2]
            }
            const result = await this._dsoCall(dso, 'select', false)
            if (result) {
                let data = result[0];

                this.selectedFromDate2 = data["FROM_DT"];
                this.selectedToDate2 = data["TO_DT"];
                this.showButtonReg(data["FLAG"]);
            } 
        },

        showButtonIns(flag){
            switch(flag) {
                case 'C': {
                    this.isDisabledIns =true;
                    this.insStatus = this.$t('period_closed');
                    break;
                }
                case 'Y': {
                    this.isDisabledIns =false;
                    this.insStatus = this.$t('period_open');
                    break;
                }
                case 'S': {
                    this.isDisabledIns =true;
                    this.insStatus = this.$t('month_salary_have_not_created');
                    break;
                }
                default: {
                    this.isDisabledIns =true;
                    this.insStatus = this.$t('period_not_register');
                    break;
                }

            }
        },

        showButtonReg(flag){
            switch(flag) {
                case '2': {
                    this.isDisabledReg =true;
                    this.regStatus = this.$t('period_closed');
                    break;
                }
                case '1': {
                    this.isDisabledReg =false;
                    this.regStatus = this.$t('period_open');
                    break;
                }
                case '3': {
                    this.isDisabledReg =true;
                    this.regStatus = this.$t('month_salary_have_not_created');
                    break;
                }
                default: {
                    this.isDisabledReg =true;
                    this.regStatus = this.$t('period_not_register');
                    break;
                }

            }
        },


        selectEmployee(){
            this.$refs.employeeDialog.dialogIsShow = true;
        },


        onReturnEmp(data){
            if(data)
            {
                let selectedTab= this.$refs.tabs.getActiveTabIndex();
                if(selectedTab === 0) {
                    this.selectedEmp = data.EMP_ID + " - " + data.FULL_NAME;
                    this.selectedEmpPK = data.PK;
                } else {
                    this.selectedEmp2 = data.EMP_ID + " - " + data.FULL_NAME;
                    this.selectedEmpPK2 = data.PK;
                }
                
            }
        },


        async onProcessConfirm(action){
            this.actionProcess = action;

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
            
            //this.actionDialog = true;
        },


        onProcess(){
            let selectedTab= this.$refs.tabs.getActiveTabIndex();
            this.isNotProcessing = false;
            if(selectedTab === 0) {
                switch(this.actionProcess) { // TAB INS
                    case "PROCESS_DATA":{
                        this.onProcessData();
                        break;
                    }
                    case "DELETE_DATA":{
                        this.onDelete();
                        break;
                    }
                    
                }
            } else if(selectedTab === 1) { // TAB REG
                switch(this.actionProcess) {
                    case "PROCESS_DATA":{
                        this.onProcessData2();
                        break;
                    }
                    case "DELETE_DATA":{
                        this.onDelete2();
                        break;
                    }
                }
            }
        },

        async onProcessTask(inProcess, dso, type = 0)
        {
            let rtn =-1;
            if(type === 0)
                this.insStatus = inProcess;
            else 
                this.regStatus = inProcess;

            const result = await this._dsoCall(dso, 'process', false)
            if(result) {
                const rtn = result[0].RTN;
                return rtn;
            } else {
                return rtn;
            }
            
        },
        //=====================TAB INSURANCE==================================

        async onProcessData(){
            let rtn = -1;
            this.isDisabledIns =true;

            const dso = {
                type: 'process',
                updpro: 'hr_pro_1040020_insurance',
                para: [this.selectedCompany, this.selectedOrg, this.selectedEmpPK, this.selectedInsTime, this.selectedInsKind, this.selectedMonth]
            }

            rtn = await this.onProcessTask(this.$t("proccessing_insurance"), dso);

            if(rtn <= 0) {  
                await this.getInsPeriod();
                this.insStatus = this.$t("process_insurance_fail");
                return
            } else {
                await this.getInsPeriod();
                this.insStatus = this.$t("process_insurance_success");
            }
            this.isNotProcessing = true;
        },

        async onDelete(){
            let rtn = -1;
            this.isDisabledIns =true;

            const dso = {
                type: 'process',
                updpro: 'hr_pro_1040020_del_insurance',
                para: [this.selectedCompany, this.selectedOrg, this.selectedEmpPK, this.selectedInsTime, this.selectedInsKind, this.selectedMonth]
            }

            rtn = await this.onProcessTask( this.$t("delete_insurance"), dso);

            if(rtn <= 0) {  
                await this.getInsPeriod();
                this.insStatus = this.$t("delete_insurance_fail");
                return
            } else {
                await this.getInsPeriod();
                this.insStatus = this.$t("delete_insurance_success");
            }
            
            this.isNotProcessing = true;
        },

        //=====================END TAB INSURANCE==================================


        //=====================TAB REG==================================

        async onProcessData2(){
            let rtn = -1;
            this.isDisabledReg =true;

            const dso = {
                type: 'process',
                updpro: 'hr_pro_1040020_regulation',
                para: [this.selectedCompany, this.selectedOrg2, this.selectedEmpPK2, this.selectedMonth2, this.selectedFromDate2, this.selectedToDate2]
            }

            rtn = await this.onProcessTask(this.$t("proccessing_regulation"), dso, 1);

            if(rtn <= 0) {  
                await this.getRegPeriod();
                this.regStatus = this.$t("process_regulation_fail");
            } else {
                await this.getRegPeriod();
                this.regStatus = this.$t("process_regulation_success");
            }
            
            this.isNotProcessing = true;
        },

        async onDelete2(){
            let rtn = -1;
            this.isDisabledReg =true;

            const dso = {
                type: 'process',
                updpro: 'hr_pro_1040020_del_regulation',
                para: [this.selectedCompany, this.selectedOrg2, this.selectedEmpPK2, this.selectedMonth2, this.selectedFromDate2, this.selectedToDate2]
            }

            rtn = await this.onProcessTask(this.$t("delete_regulation"), dso, 1);

            if(rtn <= 0) {  
                await this.getRegPeriod();
                this.regStatus = this.$t("delete_regulation_fail");
            } else {
                await this.getRegPeriod();
                this.regStatus = this.$t("delete_regulation_success");
            }
            
            this.isNotProcessing = true;
        }

        //=====================END TAB REG==================================


    } 


  }
</script>
