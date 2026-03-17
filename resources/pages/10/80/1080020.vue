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
                                <v-col cols="12" lg="4" class=" py-1">
                                    <HROrg :lstData="orgList" v-model="selectedOrg" @orgchanged="orgchanged" :disabled="isInProcessing"></HROrg>
                                </v-col>
                                <v-col cols="12" lg="4" class="pl-2 py-1">
                                    <BaseSelect :outlined="true"  item-value="PK" item-text="TEXT" :label="$t('work_group')" :lstData="wgList" v-model="selectedWg" :disabled="isInProcessing"> </BaseSelect>
                                </v-col>
                                <v-col cols="12" lg="4" class="pl-2 py-1">
                                    <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('nation')" :lstData="nationList" v-model="selectedNation" :disabled="isInProcessing"> </BaseSelect>
                                </v-col>
                            </v-row>

                            <v-row no-gutters>
                                <v-col cols="12" lg="11" class="pr-1 py-1">
                                <BaseInput :outlined="true" :clearable="false"  :label="$t('emp_id')" v-model="selectedEmp" @click='selectEmployee' readonly ></BaseInput>
                                </v-col>
                                <v-col cols="12" lg="1" class="pl-1 py-1" >
                                <v-row no-gutters><BaseButton btn_type="icon" icon_type="clear" :btn_text="$t('clear')"  @onclick="selectedEmp = ''; selectedEmpPK=null;"  :disabled="isInProcessing" /></v-row>
                                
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
                                <v-col cols="12" lg="4" class="py-1">
                                    <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('type')" :lstData="salTypeList" v-model="selectedSalType" :disabled="isInProcessing"> </BaseSelect>
                                </v-col>
                                <v-col cols="12" lg="8" class="pl-2 py-1">
                                    <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('period')" :lstData="salPeriodList" v-model="selectedPeriod" :disabled="isInProcessing"> </BaseSelect>
                                </v-col>
                            </v-row>
                        </v-col>
                    </v-row>
                    <v-divider ></v-divider>
                    <v-row>
                        <v-col cols="12" lg="2">{{ $t('work_mon') }}</v-col>
                        <v-divider vertical></v-divider>
                        <v-col cols="12" lg="9" align="left">
                            <v-row no-gutters>
                                <v-col cols="12" lg="4" class="py-1">
                                    <BaseDatePicker default month v-model="selectedMonth" outlined  :label="$t('work_mon')"  class="px-0" :clearable="false"></BaseDatePicker>
                                </v-col>
                                <v-col cols="12" lg="4" class="pl-2 py-1">
                                    <BaseDatePicker start v-model="selectedFromDate" outlined  :label="$t('from')"  class="px-0" readonly></BaseDatePicker>
                                </v-col>
                                <v-col cols="12" lg="4" class="pl-2 py-1">
                                    <BaseDatePicker end v-model="selectedToDate" outlined  :label="$t('to')"  class="px-0" readonly></BaseDatePicker>
                                </v-col>
                            </v-row>
                            <v-row no-gutters>
                                <v-col cols="12"   class="py-1">
                                    <v-row no-gutters>
                                        <BaseButton btn_type="default"  icon_type="process" :btn_text="$t('process')" @onclick="actionProcess = 'PROCESS'; onProcessConfirm('PROCESS', onProcess)"  v-bind:disabled.sync="isDisabled" />
                                        <BaseButton btn_type="default"  icon_type="delete" :btn_text="$t('delete')" @onclick="actionProcess = 'DELETE'; onProcessConfirm('DELETE', onProcess)"  v-bind:disabled.sync="isDisabled" />
                                        <BaseButton btn_type="default" medium icon_type="stop" :btn_text="$t('stop')" @onclick="actionProcess = 'STOP';  onProcessConfirm('STOP', onProcess)"  v-bind:disabled.sync="isNotProcessing" mdi-icon="mdi-cog-stop" />
                                        <span class="red--text text-h6 mx-2">{{ isCloseYN == "Y" ? $t("period_close") : $t("period_open") }}</span>
                                    </v-row>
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
        <rpt-1020050 ref='report' :tco_company_pk="selectedCompany"></rpt-1020050>
    </v-container>
</template>

<script>
import EmployeeDialog from '@/components/part/10/controls/hr_employee_dialog.vue';
import moment from "moment";
import HROrg from '@/components/part/10/controls/hr_organization.vue';
import FormReport1020050 from '@/report/10/20/standard/1020050_rpt.vue';

export default {
    layout: 'default',
    middleware: 'user',

    components: {
        'employee-dialog': EmployeeDialog,
        'rpt-1020050': FormReport1020050, HROrg,
    },

    data: () => ({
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
        selectedReport: null,
        //isNotProcessing: true,
        isInProcessing: false,
        isStopProcessing: false,
        isCloseYN: 'N',
        processStatus: null,
        actionProcess: null,
        

        orgList: [],
        wgList:[],
        nationList:[],
        salTypeList: [],
        salPeriodList: [],
        report1:[],
        companyList:[],
        

        dsoGetPeriod: {
            type: 'grid',
            selpro: 'hr_sel_1030040_get_period',
        },
        
        dsoGetMonth:{
            type: 'grid',
            selpro: 'hr_sel_1021051_get_month_info',
        }
    }),

    watch: {
        selectedSalType: function (value) {
            if (value && this.selectedOrg) {
                this.selectedPeriod = null;
                this.getPeriod();
            }
        },
        selectedPeriod(value) {
            if (value) {
                this.getMonthInfo();
            }
        },
        selectedMonth(value) {
            if (value) {
                this.getMonthInfo();
            }
        },
    },

    created() {
        let reportjs = require("./js/1080020.js");
        if(!!reportjs) {
            Object.assign(this, reportjs.default);
        }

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
                    "HR0009", "HR0040"
                ];

                let listCommonCode = await this._getCommonCode2(parentCodes,this.selectedCompany);
                this.nationList = listCommonCode[0];

                this.nationList.unshift( {CODE:'ALL', NAME: this.$t('select_all')} );
                this.wgList.unshift( {PK:'ALL', TEXT:  this.$t('select_all')} );

                this.selectedNation = "ALL";
                this.selectedWg = "ALL";

                this.report1 = await this._getReportList('1080020', '', this.selectedCompany);
                let reportExtend = await this._getReportList('1080020', 'EXTEND', this.selectedCompany);
                
                if(reportExtend && reportExtend.length > 0) {
                    this.report1 = this.report1.concat(reportExtend);
                }
 
                this.getPeriod();
            }
        },

        async prepareCommonData() {
            this.companyList = await this._getCompany();
            this.orgList = await this._getOrgByUser(this.user.PK);

            this.salTypeList = [
                { CODE: 1, NAME: this.$t("active") },
                { CODE: 2, NAME: this.$t("resignation") },
            ];
            this.selectedSalType = 1;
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

                this.selectedEmp = data.EMP_ID + " - " + data.FULL_N
                this.selectedEmpPK = data.PK;
            }

        },

        async getPeriod(){
            this.salPeriodList = [];
            this.dsoGetPeriod.para = [this.selectedOrg, this.selectedSalType];
            const result = await this._dsoCall(this.dsoGetPeriod, 'select', false)

            if (result) {
                this.salPeriodList = result;
                await this.getMonthInfo();
            } else {
                this.salPeriodList = [];
            }
        },

        async getMonthInfo(){
            this.dsoGetMonth.para = [this.selectedCompany, this.selectedMonth, this.selectedPeriod];
            const result = await this._dsoCall(this.dsoGetMonth, 'select', false);

            if (result && result.length>0) {
                let res = result[0];
                this.selectedFromDate = res["FROM_DT"];
                this.selectedToDate = res["TO_DT"];
                this.isCloseYN = res["CLOSE_YN"]; 
                this.selectedFromDateA = res["FROM_A"];
            } 
        },

        async onProcess(){
            this.isInProcessing = true;
            this.processStatus = this.$t("processing");
            let params = [this.selectedMonth, this.selectedFromDate, this.selectedToDate, this.selectedOrg, this.selectedPeriod, this.selectedEmpPK];
            let rtn = -1;
            this.isStopProcessing = false;

            if(this.actionProcess == "PROCESS") {
                rtn = await this.onProcessTask('HR_PRO_1080020_MONTH_WT_UR', `${this.$t("process_wt")} ${this.selectedMonth}`  , params);
                
                if (rtn <= 0) {
                    this.processStatus = this.$t("process_wt_fail");
                }
                
                if(rtn == 100) await this.onProcessTask('HR_PRO_1080020_MONTH_OT_UR', `${this.$t("process_ot")} ${this.selectedMonth}`  , params);

                if (rtn <= 0) {
                    this.processStatus = this.$t("process_ot_fail");
                }

                if(rtn == 100) await this.onProcessTask('HR_PRO_1080020_MONTH_RESIGN_ABS_UR', `${this.$t("process_abs")} ${this.selectedMonth}`  , params);

                if (rtn <= 0) {
                    this.processStatus = this.$t("process_abs_fail");
                } else {
                    this.processStatus = this.$t("process_working_complete");
                }
            }
             if(this.actionProcess == "DELETE") {
                rtn = await this.onProcessTask('hr_pro_1080020_month_del_ur', `${this.$t("delete_working")} ${this.selectedMonth}`  , params);
                if (rtn <= 0) {
                    this.processStatus = this.$t("delete_working_fail");
                } else {
                    this.processStatus = this.$t("delete_working_complete");
                }
            }


            if(this.actionProcess == "STOP") {
                this.processStatus=this.$t("stop_processing");
                this.isStopProcessing = true;
            }


            this.isInProcessing = false;
        },

        async onProcessTask(proc, inProcess, params) {
            if( this.isStopProcessing ) return;
            let rtn = -1;
            this.processStatus = inProcess;
            const dso = {
                type: 'process',
                updpro: proc,
                para: params
            }

            const result = await this._dsoCall(dso, 'process', false)
            if (result) {
                const rtn = result[0].RTN;
                return rtn;
            }
        },

        async makeReport(){
            this.isInProcessing = true;
            this.processStatus = this.$t("make_report");
            this.isStopProcessing = false;

            this.company = this.companyList.find(x => x["PK"] == this.selectedCompany );
            let reportInfo = this.report1.find(q => q["CODE"] == this.selectedReport);
            let report_path = reportInfo.REPORT_PATH;
            let report_name = reportInfo.NAME + ".xlsx";
            let excel = null;

            if(reportInfo["TAB"] == "EXTEND") {
                excel = await this.getExcel(this, reportInfo);
            } else {
                excel = await this.print(this, reportInfo);
            }

            if(excel) {
                const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params: { template: report_path, excel: JSON.stringify(excel) } });

                if (res && res.size > 0) {
                    this._ExcelSaveAs(res, report_name);
                } else {
                    this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
                }
            }

            this.processStatus = this.$t("make_report_complete");
            this.isInProcessing = false;
        },

    },

}
</script>