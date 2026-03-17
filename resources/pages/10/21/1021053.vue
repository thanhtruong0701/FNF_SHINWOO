<template>
    <v-container fluid class="px-0 pt-0" v-resize="onResize">
        <v-row align="center" justify="center">
            <v-col cols="12" align="center">
                <v-card width="1200">
                    <v-card-title class="primary-gradient white--text py-1">
                        <v-spacer></v-spacer>
                        <span>{{ $t('working_time_report') }}</span>
                        <v-spacer></v-spacer>
                    </v-card-title>
                     
                    <v-row>
                        <v-col cols="12" lg="2">{{ $t('filters') }}</v-col>
                        <v-divider vertical></v-divider>
                        <v-col cols="12" lg="9" align="left">
                            <v-row no-gutters>
                                <v-col cols="12" lg="3" class=" py-1">
                                    <HROrg :lstData="orgList" v-model="selectedOrg" @orgchanged="orgchanged" :disabled="isInProcessing"></HROrg>
                                </v-col>
                                <v-col cols="12" lg="3" class="pl-2 py-1">
                                    <BaseSelect :outlined="true"  item-value="PK" item-text="TEXT" :label="$t('work_group')" :lstData="wgList" v-model="selectedWg" :disabled="isInProcessing"> </BaseSelect>
                                </v-col>
                                <v-col cols="12" lg="3" class="pl-2 py-1">
                                    <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('nation')" :lstData="nationList" v-model="selectedNation" :disabled="isInProcessing"> </BaseSelect>
                                </v-col>
                                <v-col cols="12" lg="3" class="pl-2 py-1">
                                    <v-row no-gutters>
                                        <BaseInput :outlined="true" :clearable="false"  :label="$t('emp_id')" v-model="selectedEmp" @click='selectEmployee' readonly ></BaseInput>
                                        <BaseButton btn_type="icon" icon_type="clear" :btn_text="$t('clear')"  @onclick="selectedEmp = ''; selectedEmpPK=null;"  :disabled="isInProcessing" />
                                    </v-row>
                                </v-col>
                            </v-row>
                        </v-col>
                    </v-row>
                    <v-divider ></v-divider>
                    <v-row>
                        <v-col cols="12" lg="2">{{ $t('salary_period') }}</v-col>
                        <v-divider vertical></v-divider>
                        <v-col cols="12" lg="9" align="left">
                            <v-row no-gutters>
                                <v-col cols="12" lg="3" class="py-1">
                                    <BaseDatePicker default month v-model="selectedMonth" outlined  :label="$t('work_mon')"  class="px-0" :clearable="false"></BaseDatePicker>
                                </v-col>
                                <v-col cols="12" lg="6" class="pl-2 py-1">
                                    <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('period')" :lstData="salPeriodList" v-model="selectedPeriod" :disabled="isInProcessing"> </BaseSelect>
                                </v-col>
                                <v-col cols="12" lg="3" class="pl-2 py-1">
                                    <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('status')" :lstData="statusList" v-model="selectedStatus" :disabled="isInProcessing"></BaseSelect>
                                </v-col>
                            </v-row>
                        </v-col>
                    </v-row>
                    
                    <v-divider></v-divider>
                    <v-row>
                        <v-col cols="12" lg="2">{{ $t('report_list') }}</v-col>
                        <v-divider vertical></v-divider>
                        <v-col cols="12" lg="9" align="left" >
                            <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('report_list')" :lstData="report1" v-model="selectedReport" :disabled="isInProcessing"> </BaseSelect>
                        </v-col>
                    </v-row>

                    <v-divider></v-divider>

                    <v-row>
                        <v-col cols="12" lg="2"> </v-col>
                        <v-divider vertical></v-divider>
                        <v-col cols="12" lg="9" align="left">
                            <v-row no-gutters>
                                <v-col cols="12" lg="4">
                                    <v-row no-gutters>
                                        <BaseButton btn_type="default" medium icon_type="excel" :btn_text="$t('make_report')" @onclick="makeReport" v-bind:disabled.sync="isInProcessing" />
                                    </v-row>
                                </v-col>
                               
                                <v-col cols="12" lg="4">
                                    <span class="red--text text-h6"> {{ processStatus }}  </span>
                                </v-col>
                                <v-col cols="12" lg="4">
                                    <v-progress-linear color="red darken-2" indeterminate rounded height="15" v-if="!isNotProcessing"></v-progress-linear>
                                </v-col>
                            </v-row>
                        </v-col>
                    </v-row>
                </v-card>
            </v-col>
        </v-row>

        <employee-dialog ref="employeeDialog" @closeEmployeeDialog="employeeDialog = false" @callBack="onReturnEmp" :multiSelectMode="false"></employee-dialog>
    </v-container>
</template>

<script>
import EmployeeDialog from '@/components/part/10/controls/hr_employee_dialog.vue';
import moment from "moment";
import HROrg from '@/components/part/10/controls/hr_organization.vue';

export default {
    layout: 'default',
    middleware: 'user',

    components: {
        'employee-dialog': EmployeeDialog,
        HROrg,
    },

    data: () => ({
        menu_id:'1021052',
        company:null,
        selectedCompany: null,
        selectedOrg: null,
        selectedWg: null,
        selectedNation:null,
        selectedEmp: null,
        selectedEmpPK:null,
        selectedSalType: null,
        selectedPeriod: null,
        selectedMonth: null,
        selectedFromDate: null,
        selectedFromDateA: null,
        selectedToDate: null,
        selectedToDateA: null,
        selectedReport: null,
        selectedStatus: null,
        //isNotProcessing: true,
        isInProcessing: false,
        isStopProcessing: false,
        isCloseYN: 'N',
        processStatus: null,
        actionProcess: null,
        reportjs:null,
        

        orgList: [],
        wgList:[],
        nationList:[],
        salPeriodList: [],
        report1:[],
        companyList:[],
        statusList: [],
        
        
        dsoGetMonth:{
            type: 'grid',
            selpro: 'hr_sel_1021053_get_month_info',
        },

        dsoGetSalaryPeriod: {
            type: 'grid',
            selpro: 'hr_sel_1021053_sal_period_by_mon',
        }
    }),

    watch: {
        selectedCompany: function (value) {
            if (value) {
                //this.getPeriodByMonth();
                this.getSalaryPeriodByMonth();
            }
        },
        selectedPeriod(value) {
            if (value) {
                this.getMonthInfo();
            }
        },
        selectedMonth(value) {
            if (value) {
                //this.getPeriodByMonth();
                this.getSalaryPeriodByMonth();
            }
        },
    },

    created() {
        try {
            this.reportjs = require("@/report/10/21/1021053.js");
            this.reportjs = this.reportjs.default;
        } catch(e) { }
        
        this.prepareCommonData();
    },

    computed:  {
        user: function () {
            return this.$store.getters["auth/user"];
        },
        isDisabled: function(){
            return this.isCloseYN=='Y' || this.isInProcessing;
        },
        isNotProcessing: function(){
            return !this.isInProcessing;
        }
    },

    methods: {
        async orgchanged(org_pk, org) {
            if (this.selectedCompany != org["TCO_COMPANY_PK"]) {
                this.selectedCompany = org["TCO_COMPANY_PK"];

                this.wgList = await this._getWorkGroup(this.selectedCompany);
                let parentCodes = [
                    "HR0009", "HR0040", "HR0022"
                ];

                let listCommonCode = await this._getCommonCode2(parentCodes,this.selectedCompany);
                this.nationList = listCommonCode[0];
                this.statusList = listCommonCode[2];

                this.nationList.unshift( {CODE:'ALL', NAME: this.$t('select_all')} );
                this.wgList.unshift( {PK:'ALL', TEXT:  this.$t('select_all')} );
                this.statusList.unshift({CODE: 'ALL', NAME: this.$t('select_all')});

                this.selectedNation = "ALL";
                this.selectedWg = "ALL";
                
            }
        },

        async prepareCommonData() 
        { 
            this.companyList = await this._getCompany();
            this.orgList = await this._getOrgByUser(this.user.PK);

            try { this.report1 =await this.reportjs.getReportList(this); } catch{}
            
        },

        async getPeriodByMonth(){
           this.salPeriodList = await this._getSalaryPeriodByMonth(this.selectedCompany, this.selectedMonth)
           //this.salPeriodList.unshift({CODE: 'ALL', NAME: $t('select_all') });
            try {
                
                this.selectedPeriod = this.salPeriodList[0].CODE;
            } catch {}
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

        async getMonthInfo(){
            //if (this.selectedPeriod != 'ALL') {

                this.dsoGetMonth.para = [this.selectedPeriod, this.selectedCompany, this.selectedMonth];
                const result = await this._dsoCall(this.dsoGetMonth, 'select', false);

                if (result && result.length>0) {
                    let res = result[0];
                    this.selectedFromDate = res["FROM_DT"];
                    this.selectedToDate = res["TO_DT"];
                    this.isCloseYN = res["CLOSE_YN"];
                    this.selectedFromDateA = res["FROM_A"];
                    this.selectedToDate_A = res["TO_DT_A"];

                } 
            //}
        },

        async getSalaryPeriodByMonth() {
            this.dsoGetSalaryPeriod.para = [this.selectedCompany, this.selectedMonth];
            const result = await this._dsoCall(this.dsoGetSalaryPeriod, 'select', false);
            if (result && result.length > 0) {
                this.salPeriodList = result;
                this.selectedPeriod = this.salPeriodList[0].CODE;
            }
        },

        async makeReport(){
            try {
                await this.reportjs.print(this, this.selectedReport);
            } catch(e) {
                console.log(e.message);
            }
        },

    },

}
</script>