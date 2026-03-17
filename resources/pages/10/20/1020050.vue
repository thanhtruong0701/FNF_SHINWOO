<template>
    <v-container fluid class="px-0 pt-0">
        <v-row align="center" justify="center">
            <v-col cols="12" align="center">
                <v-card width="1000">
                    <v-card-title class="primary-gradient white--text py-1">
                        <v-spacer></v-spacer>
                        <span>{{ $t('working_time_report') }}</span>
                        <v-spacer></v-spacer>
                    </v-card-title>
                    <v-row>
                        <v-col cols="12" lg="3">{{ $t('filters') }}</v-col>
                        <v-divider vertical></v-divider>
                        <v-col cols="12" lg="8" align="left">
                            <v-row no-gutters>

                                <v-col cols="12" lg="12">
                                    <v-row no-gutters>
                                        <v-col cols="12" lg="4">
                                            <!--<v-select dense
                                                      cache-items
                                                      hide-details
                                                      outlined
                                                      item-value="PK"
                                                      item-text="TEXT"
                                                      :label="$t('org')"
                                                      :items="orgList"
                                                      v-model="selectedOrg"
                                                      :disabled="isInProcessing">
                                            </v-select>-->
                                            <HROrg :lstData="orgList" v-model="selectedOrg" @orgchanged="orgchanged" :disabled="isInProcessing"></HROrg>
                                        </v-col>
                                        <v-col cols="12" lg="4" class="pl-2">
                                            <v-select dense cache-items hide-details outlined item-value="PK" item-text="TEXT" :label="$t('work_group')" :items="wgList" v-model="selectedWg" :disabled="isInProcessing"> </v-select>
                                        </v-col>
                                        <v-col cols="12" lg="4" class="pl-2">
                                            <v-select dense hide-details outlined item-value="CODE" item-text="NAME" :label="$t('nation')" :items="nationList" v-model="selectedNation" :disabled="isInProcessing"> </v-select>
                                        </v-col>
                                    </v-row>

                                </v-col>
                            </v-row>
                        </v-col>
                    </v-row>

                    <!--<v-row >
                      <v-col cols="12" lg="3"></v-col>
                      <v-divider  vertical  ></v-divider>
                      <v-col cols="12" lg="8" align="left">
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
                    </v-row>-->


                    <v-row>
                        <v-col cols="12" lg="3"></v-col>
                        <v-divider vertical></v-divider>
                        <v-col cols="12" lg="8" align="left">
                            <v-row no-gutters>
                                <v-col cols="12" lg="4">
                                    <v-select dense cache-items hide-details outlined item-value="CODE" item-text="NAME" :label="$t('type')" :items="salTypeList" v-model="selectedSalType" :disabled="isInProcessing"> </v-select>
                                </v-col>
                                <v-col cols="12" lg="8" class="pl-2">
                                    <v-select dense hide-details outlined item-value="CODE" item-text="NAME" :label="$t('period')" :items="salPeriodList" v-model="selectedPeriod" :disabled="isInProcessing"> </v-select>
                                </v-col>
                            </v-row>
                        </v-col>
                    </v-row>

                    <v-divider></v-divider>



                    <v-row>
                        <v-col cols="12" lg="3">{{ $t('work_mon') }}</v-col>
                        <v-divider vertical></v-divider>
                        <v-col cols="12" lg="8" align="left">
                            <v-row no-gutters>
                                <v-col cols="12" lg="4"> <date-picker :outlined="true" :type="'month'" @returnValue="selectedMonth = $event" v-bind:disabled.sync="isInProcessing"></date-picker> </v-col>
                                <v-col cols="12" lg="4" class="pl-2">
                                    <date-picker :outlined="true" :label="$t('from')" :inputValue="selectedFromDate" @returnValue="selectedFromDate = $event" :defaultType="'startOfMonth'" :isDisabled="true"></date-picker>
                                </v-col>
                                <v-col cols="12" lg="4" class="pl-2">
                                    <date-picker :outlined="true" :label="$t('to')" :inputValue="selectedToDate" @returnValue="selectedToDate = $event" :defaultType="'endOfMonth'" :isDisabled="true"></date-picker>
                                </v-col>
                            </v-row>

                            <v-row no-gutters class="pt-2">
                                <BaseButton btn_type="default" medium icon_type="process" :btn_text="$t('process')" @onclick="onProcessConfirm('PROCESS')" v-if="isCloseYN=='N'" v-bind:disabled.sync="isDisabled" />

                                <BaseButton btn_type="default" medium icon_type="delete" :btn_text="$t('delete')" @onclick="onProcessConfirm('DELETE')" v-if="isCloseYN=='N'" v-bind:disabled.sync="isDisabled" />

                                <BaseButton btn_type="default" medium icon_type="open" :btn_text="$t('open')" @onclick="onProcessConfirm('OPEN')" v-if="isCloseYN=='Y'" v-bind:disabled.sync="isDisabled" />

                                <BaseButton btn_type="default" medium icon_type="close" :btn_text="$t('close')" @onclick="onProcessConfirm('CLOSE')" v-if="isCloseYN=='N'" v-bind:disabled.sync="isDisabled" />
                            </v-row>

                            <v-row no-gutters class="pt-2">
                                <v-col cols="12" lg="6" align="left">
                                    <span class="red--text"> {{ dataStatus }}  </span>
                                </v-col>
                            </v-row>

                            <v-row no-gutters class="pt-2">
                                <v-col cols="12" lg="6" align="left">
                                    <span class="red--text"> {{ closeStatus }}  </span>
                                </v-col>
                            </v-row>


                        </v-col>
                    </v-row>

                    <v-divider></v-divider>


                    <v-row>
                        <v-col cols="12" lg="3">{{ $t('report_list') }}</v-col>
                        <v-divider vertical></v-divider>
                        <v-col cols="12" lg="8" align="left" class="py-0">
                            <v-radio-group v-model="selectedReport" class="my-0 pt-2">

                                <v-radio :label="$t('working_summary')" value="01" color="red"></v-radio>

                                <v-divider class="pb-2"></v-divider>
                                <v-radio :label="$t('working_detail')" value="02" color="red"></v-radio>

                                <v-divider class="pb-2"></v-divider>
                                <v-radio :label="$t('absence_summary')" value="03" color="red"></v-radio>

                                <!-- <v-divider class="pb-2"></v-divider>
                                <v-radio :label="$t('woring_detail2')" value="4" color="red"></v-radio> -->

                                <v-divider class="pb-2"></v-divider>
                                <v-row no-gutters>
                                    <v-radio label="" value="10" color="red"></v-radio>
                                    <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('extend_report')" :lstData="reportExtend" v-model="selectedReport2"> </BaseSelect>
                                </v-row>


                            </v-radio-group>
                        </v-col>
                    </v-row>

                    <v-divider></v-divider>

                    <v-row>
                        <v-col cols="12" lg="3"> </v-col>
                        <v-divider vertical></v-divider>
                        <v-col cols="12" lg="8" align="left">
                            <v-row no-gutters>
                                <v-col cols="12" lg="6">
                                    <v-row no-gutters>
                                        <BaseButton btn_type="default" medium icon_type="excel" :btn_text="$t('make_report')" @onclick="onProcessConfirm('MAKE_REPORT')" v-bind:disabled.sync="isDisabled" />
                                    </v-row>
                                </v-col>
                                <v-col cols="12" lg="4">
                                    <span class="red--text"> {{ processStatus }}  </span>
                                </v-col>
                                <v-col cols="12" lg="2">
                                    <v-progress-linear color="red darken-2" indeterminate rounded height="15" v-if="!isNotProcessing"></v-progress-linear>
                                </v-col>
                            </v-row>
                        </v-col>
                    </v-row>


                </v-card>
            </v-col>
        </v-row>
        <employee-dialog ref="employeeDialog" @closeEmployeeDialog="employeeDialog = false" @callBackData="onReturnEmp" :multiSelectMode="false"></employee-dialog>
        <action-confirm v-if="actionDialog" @onCloseDialog="actionDialog = false" @onConfirm="onProcess" :action='actionProcess'></action-confirm>

        <rpt-1020050 ref='report' :tco_company_pk="selectedCompany"></rpt-1020050>
    </v-container>
</template>






<script>

    import DateControlPicker from '@/components/control/DateControl';
    import DatePicker from '@/components/control/DatePicker';
    import NumberControl from '@/components/control/NumberControl.vue';
    import EmployeeDialog from '@/components/dialog/EmployeeDialog';
    import ActionConfirm from '@/components/dialog/ActionConfirmDialog';
    import moment from "moment";
    import Swal from 'sweetalert2/dist/sweetalert2.js'
    import 'sweetalert2/src/sweetalert2.scss'
    import HROrg from '@/components/part/10/controls/hr_organization.vue';
    import FormReport1020050 from '@/report/10/20/standard/1020050_rpt.vue';


    export default {
        layout: 'default',
        middleware: 'user',

        components: {
            'number-control': NumberControl,
            'date-picker': DatePicker,
            'date-control': DateControlPicker,
            'action-confirm': ActionConfirm,
            'employee-dialog': EmployeeDialog,
            'rpt-1020050': FormReport1020050, HROrg,
        },

        data: () => ({
            selectedCompany: null,
            isDisabled: true,
            isNotProcessing: true,
            isInProcessing: false,
            firstLoad: false,
            isCloseYN: 'N',

            orgList: [],
            selectedOrg: null,

            wgList: [],
            selectedWg: '',

            nationList: [],
            selectedNation: "",

            selectedEmp: '',
            selectedEmpPK: null,

            salTypeList: [],
            selectedSalType: '',

            moneyList: [],
            selectedMoney: "01",

            salPeriodList: [],
            selectedPeriod: '',

            allowance_include: '',

            selectedMonth: new Date().toISOString().substr(0, 7),
            selectedFromDate: '',
            selectedToDate: "",

            monthInfo: {},
            paramsMonthInfo: [],

            processStatus: "",
            dataStatus: "",
            closeStatus: "",
            exchangeRate: 1,

            actionDialog: false,
            actionProcess: "",



            report1: [],
            reportExtend: [],
            selectedReport: "01",
            selectedReport2: null,
            close_yn: "N",




        }),

        watch: {
            selectedOrg: function (value) {
                if (value && this.selectedSalType) {
                    this.getSalaryPeriod();
                }
            },
            selectedSalType: function (value) {
                if (value && this.selectedOrg) {
                    this.getSalaryPeriod();
                }
            },
            selectedMonth(value) {
                if (value) {
                    this.getMonthInfo();
                }
            },
            selectedPeriod(value) {
                if (value) {
                    this.getMonthInfo();
                }
            }
        },



        created() {

            this.prepareCommonData();
            this.selectedCompany = this.user.TCO_COMPANY_PK;
        },



        computed:
        {
            user: function () {
                return this.$store.getters["auth/user"];
            },
        },

        methods: {
            async prepareCommonData() {

                

                this.salTypeList = [
                    { CODE: 1, NAME: this.$t("active") },
                    { CODE: 2, NAME: this.$t("resignation") },
                ];
                this.selectedSalType = 1;

                this.orgList = await this._getOrgByUser(this.user.PK);

                //this.selectedOrg = this.orgList[0].PK;

                this.paramsMonthInfo = ["FROM", "TO", "CLOSE_YN", "PROCESS_YN", "ACTIVE_YN", "ALLOWS", "ALLOW_COUNT", "COST_CENTER"];
                this.monthInfo = this._initObject(this.paramsMonthInfo);

                await this.getDynamicData();
                
            },

            async getDynamicData(){
                this.wgList = await this._getWorkGroup(this.selectedCompany);

                let parentCodes = [
                    "HR0009", "HR0040"
                ];

                let listCommonCode = await this._getCommonCode2(parentCodes,this.selectedCompany);
                this.nationList = listCommonCode[0];
                this.moneyList = listCommonCode[1];
                this.report1 = await this._getReportList('1020050', '', this.selectedCompany);
                this.reportExtend = await this._getReportList('1020050', 'EXTEND', this.selectedCompany);
            },

            selectEmployee() {
                this.$refs.employeeDialog.dialogIsShow = true;
            },
            onReturnEmp(data) {
                if (data) {
                    this.selectedEmp = data.EMP_ID + " - " + data.FULL_NAME;
                    this.selectedEmpPK = data.PK;
                }
            },
            async orgchanged(org_pk, org) {
                if (this.selectedCompany != org["TCO_COMPANY_PK"]) {
                    this.selectedCompany = org["TCO_COMPANY_PK"];

                    await this.getDynamicData();
                }
            },

            async getSalaryPeriod() {
                this.salPeriodList = [];
                const dso = {
                    type: 'grid',
                    selpro: 'hr_sel_1030040_get_period',
                    para: [this.selectedOrg, this.selectedSalType]
                }

                const result = await this._dsoCall(dso, 'select', false)
                if (result) {
                    this.salPeriodList = result;
                    if (this.salPeriodList[0].CODE) {
                        this.selectedPeriod = this.salPeriodList[0].CODE;
                        if (!this.firstLoad)
                            this.getMonthInfo();
                    }

                } else {
                    this.salPeriodList = [];
                }
            },

            async getMonthInfo() {
                const dso = {
                    type: 'control',
                    selpro: 'hr_sel_1020050_get_info',
                    para: [this.selectedMonth.replace(/[^0-9]/g, ''), this.selectedOrg, this.selectedPeriod]
                }

                const result = await this._dsoCall(dso, 'select', false)
                if (result) {

                    this.monthInfo = result;
                    if (this.monthInfo) {
                        this.selectedFromDate = this.monthInfo["FROM"];
                        this.selectedToDate = this.monthInfo["TO"];
                        this.allowance_include = this.monthInfo["ALLOWS"];
                        //this.isCloseYN = this.monthInfo["CLOSE_YN"];

                        if (this.monthInfo["CLOSE_YN"] == "Y" || this.monthInfo["CLOSE_MONTH"] == "Y") {
                            this.isCloseYN = "Y";

                        }
                        else {
                            this.isCloseYN = "N";
                        }

                        if (this.monthInfo["CLOSE_MONTH"] == "Y") {
                            this.closeStatus = this.$t('this_month_is_close');
                        }
                        else {
                            this.closeStatus = "";
                        }


                        this.isDisabled = false;
                        this.processStatus = "";

                        this.firstLoad = true;

                        if (this.monthInfo["P_DATA"] > 0) {
                            this.dataStatus = "";
                        }
                        else {
                            this.dataStatus = "";
                        }


                    }
                }
                //console.log(this.monthInfo["CLOSE_YN"] + "----------" + this.monthInfo["CLOSE_MONTH"] + "------------------" + this.monthInfo["P_DATA"]);
            },




            async onProcessConfirm(action) {

                this.actionProcess = action;
                //this.actionDialog = true;

                let promise = Swal.fire({
                    icon: 'question',
                    title: this.$t('do_you_want_to' + '_' + action.toLowerCase()),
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

            async onProcess() {

                if (this.actionProcess === 'MAKE_REPORT') {
                    this.processStatus = this.$t("making_report");
                    this.showButton(true);
                    this.onReport();
                }

                if (this.actionProcess === 'DELETE') {
                    this.processStatus = this.$t("processing");
                    this.showButton(true);

                    let rtn = 0;
                    let params = [this.selectedMonth, this.selectedFromDate, this.selectedToDate, '', this.selectedSalType, this.user.TCO_COMPANY_PK, this.selectedPeriod];
                    rtn = await this.onProcessTask('hr_pro_1020050_month_del', this.$t("delete-" + this.selectedmonth), params);
                    //console.log(rtn + "--1");
                    if (rtn = 100) {
                        this.processStatus = this.$t("delete_sucess");
                        this.showButton(false);
                    } else {
                        this.processStatus = this.$t("delete_fail");
                        return;
                    }
                    //this.getMonthInfo();
                }

                if (this.actionProcess === 'CLOSE') {
                    this.processStatus = this.$t("processing");
                    this.showButton(true);

                    let rtn = 0;
                    let params = [this.selectedMonth, this.selectedFromDate, this.selectedToDate, 'Y', this.selectedSalType, this.selectedOrg, this.selectedPeriod];
                    rtn = await this.onProcessTask('hr_pro_1020050_month_close', this.$t("process_close-" + this.selectedmonth), params);
                    //console.log(rtn + "--1");
                    if (rtn = 100) {
                        this.processStatus = this.$t("close_sucess");
                        this.showButton(false);
                    } else {
                        this.processStatus = this.$t("close_fail");
                        return;
                    }
                    this.getMonthInfo();
                }

                if (this.actionProcess === 'OPEN') {
                    this.processStatus = this.$t("processing");
                    this.showButton(true);

                    let rtn = 0;
                    let params = [this.selectedMonth, this.selectedFromDate, this.selectedToDate, 'N', this.selectedSalType, this.selectedOrg, this.selectedPeriod];
                    rtn = await this.onProcessTask('hr_pro_1020050_month_close', this.$t("process_open-" + this.selectedmonth), params);
                    //console.log(rtn + "--1");
                    if (rtn = 100) {
                        this.processStatus = this.$t("open_sucess");
                        this.showButton(false);
                    } else {
                        this.processStatus = this.$t("open_fail");
                        return;
                    }
                    this.getMonthInfo();
                }

                if (this.actionProcess === 'PROCESS') {
                    this.processStatus = this.$t("processing");
                    this.showButton(true);
                    let rtn = 0;
                    let params = [this.selectedMonth, this.selectedFromDate, this.selectedToDate, this.selectedOrg, this.selectedPeriod];
                    rtn = await this.onProcessTask('hr_pro_1020050_month_wt', this.$t("process_wt-" + this.selectedmonth), params);
                    //console.log(rtn + "--1");
                    if (rtn <= 0) {
                        this.processStatus = this.$t("process_wt_fail");
                        return;
                    }
                    if (rtn = 100) {
                        rtn = await this.onProcessTask('hr_pro_1020050_month_ot', this.$t("process_ot-" + this.selectedmonth), params);
                    }
                    else {
                        this.processStatus = this.$t("process_ot_fail");
                        return;
                    }
                    //console.log(rtn + "--2");
                    if (rtn = 100) {
                        rtn = await this.onProcessTask('hr_pro_1020050_month_abs', this.$t("process_abs-" + this.selectedmonth), params);
                    }
                    else {
                        this.processStatus = this.$t("process_abs_fail");
                        return;
                    }
                    //console.log(rtn + "--3");
                    if (rtn = 100) {
                        this.processStatus = this.$t("process_sucess");
                        this.showButton(false);
                    }
                    //this.getMonthInfo();
                }
            },

            //setTimeout(() => {
            //  this.processStatus = this.$t("complete");
            //  this.showButton(false);
            //}, 5000);


            // },

            async showButton(isInprocess) {

                this.isNotProcessing = !isInprocess;
                this.isInProcessing = isInprocess;
                this.isDisabled = isInprocess;

            },

            async onProcessTask(proc, inProcess, params) {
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


            async onReport() {
                //let params = [this.selectedMonth, this.selectedFromDate, this.selectedToDate, '', this.selectedSalType, this.user.TCO_COMPANY_PK, this.selectedPeriod];
                let p_param = [this.selectedOrg, this.selectedWg ? this.selectedWg : 'ALL', this.selectedNation ? this.selectedNation : 'ALL', this.selectedSalType === 1 ? 'A' : 'R', this.selectedPeriod, this.selectedMonth.replace(/[^0-9]/g, '')];


                if (this.selectedReport == '10') { //extended report
                    this.onReportExtend();
                    return;
                }

                let reportInfo = this.report1.find(x => x.CODE === this.selectedReport);

                let report_path = reportInfo.REPORT_PATH;
                let report_name = reportInfo.NAME + ".xlsx";
                let excel = [];

                //console.log(p_param);

                switch (this.selectedReport) {
                    case "01": {

                        let startColDate = 8;
                        //let maxDateOfMonth = this._maxDateOfMonth(this.selectedMonth.replace(/[^0-9]/g, '')) * 1;
                        let startDate = moment(String(this.selectedFromDate), "YYYYMMDD");
                        let endDate = (moment(String(this.selectedToDate), "YYYYMMDD")).add(1, 'days');
                        //let totalDays = Math.abs(moment.duration(startDate.diff(endDate)).asDays()); // get number of days between startDate and endDate
                        let i=1;
                        let hiddenCols = [];  
                        let reportHeader = {};

                        //header: update column name
                        for (let d = startDate; d.isBefore(endDate); d.add(1, 'days')) {
                            reportHeader["A"+ i] = d.format("D");
                            ++i;
                        }
                        //header : hide columns
                        for (let j = i-1; j < 31; j++) {
                            hiddenCols.push(j + startColDate);
                        }

                        excel = [
                            //sheet1
                            {
                                sheet: 1,
                                insertRange: [
                                    { range: "A6:AZ7", data: reportHeader },//header
                                    { range: "A1:AZ3", proc: "HR_RPT_1020050_COMPANY_INFO", params: [this.selectedOrg, this.selectedMonth.replace(/[^0-9]/g, '')] },//header
                                ],
                                insertRange2: [
                                    { range: "B8:BB9", proc: "HR_RPT_1020050_WORKING_SUMMARY", params: p_param, dateColumns: ["JOIN_DT", "LEFT_DT"] }
                                ],
                                hideColumns: hiddenCols
                            },
                        ];

                        break;
                    }
                    case "02": {

                        p_param = [this.selectedOrg, this.selectedWg ? this.selectedWg : 'ALL', this.selectedNation ? this.selectedNation : 'ALL', this.selectedSalType === 1 ? 'A' : 'R', this.selectedPeriod, this.selectedMonth.replace(/[^0-9]/g, ''), this.selectedFromDate, this.selectedToDate];
                       // let maxDateOfMonth = this._maxDateOfMonth(this.selectedMonth.replace(/[^0-9]/g, '')) * 1;
                        let startColDate = 8;
                        let startDate = moment(String(this.selectedFromDate), "YYYYMMDD");
                        let endDate = (moment(String(this.selectedToDate), "YYYYMMDD")).add(1, 'days');
                        //let totalDays = Math.abs(moment.duration(startDate.diff(endDate)).asDays()); // get number of days between startDate and endDate
                        let i=1;
                        let hiddenCols = [];  
                        let reportHeader = {};

                        //header: update column name
                        for (let d = startDate; d.isBefore(endDate); d.add(1, 'days')) {
                            reportHeader["A"+ i] = d.format("D");
                            ++i;
                        }
                        //header : hide columns
                        for (let j = i-1; j < 31; j++) {
                            hiddenCols.push(j + startColDate);
                        }

                        excel = [
                            //sheet1
                            {
                                sheet: 1,
                                insertRange: [
                                    { range: "A6:AT7", data: reportHeader },//header
                                    { range: "A1:AY3", proc: "HR_RPT_1020050_COMPANY_INFO", params: [this.selectedOrg, this.selectedMonth.replace(/[^0-9]/g, '')] },//header
                                ],
                                insertRange2: [
                                    { range: "B8:AY9", proc: "HR_RPT_1020050_WORKING_DETAIL", params: p_param, dateColumns: ["JOIN_DT", "LEFT_DT"], procStyle: "HR_RPT_1020050_WORK_DTL_STYLE" }
                                ],

                                hideColumns: hiddenCols
                            },
                        ];

                        break;
                    }
                    case "03": {


                        p_param = [this.selectedOrg, this.selectedWg ? this.selectedWg : 'ALL', this.selectedNation ? this.selectedNation : 'ALL', this.selectedSalType === 1 ? 'A' : 'R', this.selectedPeriod, this.selectedMonth.replace(/[^0-9]/g, ''), this.selectedFromDate, this.selectedToDate];
                        let startColDate = 7;
                        let maxDateOfMonth = this._maxDateOfMonth(this.selectedMonth.replace(/[^0-9]/g, '')) * 1;
                        let hiddenCols = [];

                        for (let i = maxDateOfMonth; i < 31; i++) {
                            hiddenCols.push(i + startColDate);
                        }

                        excel = [
                            //sheet1
                            {
                                sheet: 1,
                                insertRange: [
                                    { range: "A1:AY3", proc: "HR_RPT_1020050_COMPANY_INFO", params: [this.selectedOrg, this.selectedMonth.replace(/[^0-9]/g, '')] },//header
                                ],
                                insertRows: [
                                    { startRow: 8, proc: "HR_RPT_1020050_ABSENCE_SUMMARY", params: [...p_param], dateColumns: ["JOIN_DT", "LEFT_DT"] }
                                ],
                                hideColumns: hiddenCols
                            },
                        ];

                        break;
                    }
                }

                const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params: { template: report_path, excel: JSON.stringify(excel) } });

                if (res && res.size > 0) {
                    this._ExcelSaveAs(res, report_name);
                } else {
                    this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
                }

                this.showButton(false);

            },

            async onReportExtend() {
                let p_param = [this.selectedOrg, this.selectedWg ? this.selectedWg : 'ALL', this.selectedNation ? this.selectedNation : 'ALL', this.selectedSalType === 1 ? 'A' : 'R', this.selectedPeriod, this.selectedMonth.replace(/[^0-9]/g, '')];

                let reportInfo = this.reportExtend.find(x => x.CODE === this.selectedReport2);
                let report_path = reportInfo.REPORT_PATH;
                let report_name = reportInfo.NAME + ".xlsx";
                let excel = await this.$refs.report.getExcel(this,reportInfo, p_param, this.selectedFromDate, this.selectedToDate);
                
                if(excel == null)  {
                    this.showButton(false);
                    return;
                }

                const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params: { template: report_path, excel: JSON.stringify(excel) } });

                if (res && res.size > 0) {
                    this._ExcelSaveAs(res, report_name);
                } else {
                    this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
                }

                this.showButton(false);

            },


        }
    }
</script>
