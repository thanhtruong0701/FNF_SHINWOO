<template>
    <v-container fluid class="px-0 pt-0 font-weight-bold">

        <v-row align="center" justify="center">
            <v-col cols="12" align="center">

                <v-card width="1000">
                    <v-card-title class="primary-gradient white--text py-1">
                        <v-spacer></v-spacer>
                        <span>{{ $t('process_data') }}</span>
                        <v-spacer></v-spacer>
                    </v-card-title>

                    <v-row class="px-4 py-1" justify="center" align="center">
                        <v-col cols="12" lg="4" class="py-1 px-1">
                            <HROrg :lstData="orgList" v-model="selectedOrg" :disabled="isInProcessing" @orgchanged="orgchanged"></HROrg>
                        </v-col>
                        <v-col cols="12" lg="4" class="py-1 px-1">
                            <BaseSelect :outlined="true" item-value="PK" item-text="TEXT" :label="$t('work_group')" :lstData="wgList" v-model="selectedWg" :disabled="isInProcessing"> </BaseSelect>
                        </v-col>
                        <v-col cols="12" lg="4" class="py-1 px-1">
                            <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('period')" :lstData="periodList" v-model="selectedPeriod" :disabled="isInProcessing"> </BaseSelect>
                        </v-col>

                    </v-row>

                    <v-row class="px-4 py-1" justify="center" align="center">
                        <v-col cols="12" lg="4" class="py-1 px-1">
                            <v-row no-gutters>
                                <table width="100%" cellspacing="0" cellspading="0">
                                    <tr>
                                        <td width="25px">
                                            <BaseButton btn_type="icon" icon_type="clear" :btn_text="$t('clear')" @onclick="selectedEmp = ''; selectedEmpPK=null;" :disabled="isInProcessing" />
                                        </td>
                                        <td>
                                            <BaseInput :outlined="true" :clearable="false" :label="$t('emp_id')" v-model="selectedEmp" @click='selectEmployee' readonly></BaseInput>
                                        </td>
                                    </tr>
                                </table>
                            </v-row>
                        </v-col>
                        <v-col cols="12" lg="4" class="py-1 px-1">
                            <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('type')" :lstData="typeList" v-model="selectedList" :disabled="isInProcessing"> </BaseSelect>
                        </v-col>
                        <v-col cols="12" lg="4" class="py-1 px-1" v-show="selectedList=='1'">
                            <BaseDatePicker default v-model="selectedDate" outlined :label="$t('date')" class="px-0" :clearable="false">  </BaseDatePicker>
                        </v-col>
                        <v-col cols="12" lg="2" class="py-1 px-1" v-show="selectedList=='2'">
                            <BaseDatePicker default v-model="selectedFromDate" outlined :label="$t('from_date')" class="px-0" :clearable="false">   </BaseDatePicker>
                        </v-col>
                        <v-col cols="12" lg="2" class="py-1 px-1">
                            <BaseDatePicker default v-model="selectedToDate" outlined :label="$t('to_date')" class="px-0" v-show="selectedList=='2'" :clearable="false"> </BaseDatePicker>
                        </v-col>

                    </v-row>

                    <v-row class="px-4 py-1" justify="center" align="center">

                        <v-col cols="12" lg="4" class="py-1 px-1">
                            <v-radio-group v-model="selectedProcess" class="my-0 pt-2">

                                <v-radio :label="$t('process_data')" value="1" color="red" class="pt-20"></v-radio>

                                <v-divider class="pb-5"></v-divider>
                                <v-radio :label="$t('delete_data')" value="2" color="red"></v-radio>

                                <v-divider class="pb-5"></v-divider>
                                <v-radio :label="$t('full_time')" value="3" color="red"></v-radio>

                            </v-radio-group>
                        </v-col>

                    </v-row>

                    <v-row class="px-4 py-1">

                        <v-col cols="12" lg="4" class="py-1 px-1"></v-col>
                        <v-col cols="12" lg="2" class="py-1 px-0">
                            <v-row no-gutters>
                                <BaseButton btn_type="default" medium icon_type="process" :btn_text="$t('process')" @onclick="onProcessConfirm('PROCESS')" v-bind:disabled.sync="isInProcessing" />
                                <v-spacer></v-spacer>

                            </v-row>

                        </v-col>
                        <v-col cols="12" lg="2" class="py-1 px-1">
                            <span class="red--text">{{ processStatus }}</span>
                        </v-col>
                        <v-col cols="12" lg="4" class=" pr-5">
                            <v-progress-linear color="red darken-2" indeterminate rounded height="15" v-if="!isNotProcessing||!isStop"></v-progress-linear>
                        </v-col>
                    </v-row>



                </v-card>
            </v-col>
        </v-row>
        <!--
            <v-row no-gutters align="center" justify="center" class="pt-4 font-weight-bold">
              <v-col cols='12' align="center">
                <v-card outlined tile v-resize="onResize" v-show="selectedTab == undefined || selectedTab == 'tab1'" width="1000">
                </v-card>
                <v-card outlined tile v-resize="onResize" v-show="selectedTab == 'tab2'" width="1000">

                  <v-card width="1000">
                    <v-card-title class="subtitle-1 primary-gradient white--text py-1">
                      <v-spacer></v-spacer>
                      <span>{{ $t('import data') }}</span>
                      <v-spacer></v-spacer>
                    </v-card-title>

                    <v-row>

                      <v-col cols="12" lg="12" align="left">

                        <v-row no-gutters>
                          <v-col cols="12" lg="12">
                            <v-row no-gutters>
                              <v-col cols="12" lg="8" class='pl-2 pr-2'>

                              </v-col>
                              <v-col cols="12" lg="4" class='pl-2 pr-2'>

                              </v-col>
                              <v-col cols="12" lg="4" class='pl-2 pr-2'>

                              </v-col>
                            </v-row>
                          </v-col>
                        </v-row>
                      </v-col>
                    </v-row>


                    <v-row align="center" no-gutters>
                      <v-col cols="12" lg="12" class='pl-2 pr-2'>
                        <v-card outlined tile>
                          <hr-grid ref='idGrid'
                                         :editable="true" :multiselect='false'
                                         :gridfilter='false' :height="limitHeight"
                                         :header="header" @rownum="setRowNum"></hr-grid>
                        </v-card>
                      </v-col>
                    </v-row>

                  </v-card>
                </v-card>

              </v-col>
            </v-row> -->
        <employee-dialog ref="employeeDialog" @closeEmployeeDialog="employeeDialog = false" @callBack="onReturnEmp" :multiSelectMode="false"></employee-dialog>
        <action-confirm v-if="actionDialog" @onCloseDialog="actionDialog = false" @onConfirm="onProcess" :action='actionProcess'></action-confirm>
    </v-container>
</template>

<script>

      import EmployeeDialog from '@/components/part/10/controls/hr_employee_dialog.vue';
    import HROrg from '@/components/part/10/controls/hr_organization.vue';
    import moment from "moment";
    import Swal from 'sweetalert2/dist/sweetalert2.js'
    import 'sweetalert2/src/sweetalert2.scss'


    export default {
        layout: 'default',
        middleware: 'user',

        components: {
            'employee-dialog': EmployeeDialog,
            HROrg,
        },

        data: () => ({
            selectedTab: 'tab1',
            employeeDialog: false,
            commonCodeDialog: false,

            isDisabled: true,
            isNotProcessing: true,
            isInProcessing: false,
            firstLoad: false,
            isDisplay1: true,
            isDisplay2: true,

            isStop: true,

            actionProcess: '',
            actionDialog: false,

            processStatus: '',

            selectedEmp: '',
            selectedEmpPK: null,

            //TAB1----------------
            rowNum: 0,
            header1: [],
            selectedCompany: null,

            companyList: [],

            orgList: [],
            selectedOrg: null,

            wgList: [],
            selectedWg: null,

            selectedDate: null,
            selectedFromDate: null,
            selectedToDate: null,

            typeList: [],
            selectedList: 1,
            periodList: [],
            selectedPeriod: "",

            selectedProcess: '1',

            //TAB2-----------------
            rowNum2: 0,
            header: [],
            rowNum: 0,
            parentCode: '',




        }),

        computed:
        {
            user: function () {
                return this.$store.getters["auth/user"];
            },
            limitHeight() { return this.windowHeight - 300 },

        },

        created() {
            this.prepareCommonData();
            this.createHeader();
        },
        mounted() {
            //this.getMenuList()
            //this.initOject();
            this.getCompanyList();
            this.getOrgList();
            //this.prepareCommonData();

        },

        watch: {
            selectedCompany(value) {
                if (value && this.isProcess == false) {
                    this.isProcess = true;
                }
            },

            selectedList(value) {
                if (value) {
                    console.log(value);
                    if (this.selectedList == '2') {
                        ////console.log'ádasdasd');
                        this.isDisplay2 = false;
                        this.isDisplay1 = true;
                    }
                    else {
                        this.isDisplay2 = true;
                        this.isDisplay1 = false;
                    }
                }
            },
           


        },

        methods: {

            async prepareCommonData() {
                this.typeList = [
                    { CODE: 1, NAME: this.$t("date") },
                    { CODE: 2, NAME: this.$t("period") },
                ];

            },
            async getCompanyList() {
                this.companyList = await this._getCompanyByUser(this.user.PK);
            },

            async getOrgList() {

                this.orgList = await this._getOrgByUser(this.user.PK);
                this.selectedOrg = this.orgList[0].PK;
            },

            //onProcessConfirm(action) {

            //  this.actionProcess = action;
            //  this.actionDialog = true;

            //},

            async orgchanged(org_pk, org) {
               // console.log("123",org);
                if (this.selectedCompany != org["TCO_COMPANY_PK"]) {
                    this.selectedCompany = org["TCO_COMPANY_PK"];

                    this.periodList = await this._getCommonCode('HR0030', this.selectedCompany);
                    this.wgList = await this._getWorkGroup(this.selectedCompany);
                    this.wgList.unshift({ PK: 'ALL', TEXT: this.$t("select_all") });
                    this.selectedWg = this.wgList[0].PK;
                }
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
                if (this.actionProcess === 'PROCESS') {
                    this.processStatus = this.$t("processing_data");
                    this.showButton(true);
                    ////console.logthis.selectedProcess);
                    var startDate;
                    var endDate;
                    let a;
                    let listProcess = [];
                    let next = true;
                    let idx = 0;
                    let inProcessing = false;

                    //debugger;
                    if (this.selectedList == "2") {
                        startDate = moment(String(this.selectedFromDate), "YYYYMMDD");
                        endDate = (moment(String(this.selectedToDate), "YYYYMMDD")).add(1, 'days');
                    }
                    else {
                        startDate = moment(String(this.selectedDate), "YYYYMMDD");
                        endDate = (moment(String(this.selectedDate), "YYYYMMDD")).add(1, 'days');
                    }
                    ////console.logthis.selectedList);
                    for (let d = startDate; d.isBefore(endDate); d.add(1, 'days')) {
                        listProcess.push(d.format('YYYYMMDD'));
                    }
                    //debugger;


                    if (this.selectedProcess == "1")//PROCESS DATA
                    {
                        while (next) {
                            let rtn = 0;
                            if (!inProcessing && idx < listProcess.length) {
                                let x = listProcess[idx];
                                let params = [x, this.selectedOrg, this.selectedCompany, this.selectedEmpPK, this.selectedPeriod, this.selectedWg];
                                inProcessing = true;
                                rtn = await this.onProcessTask('hr_pro_1020010_1', `${this.$t("step_1")} - ${x}`, params);

                                if (rtn <= 0) {
                                    this.processStatus = this.$t("process_fail_step_1");
                                    next = false;
                                    break;
                                }

                                if (rtn = 10) {
                                    rtn = await this.onProcessTask('hr_pro_1020010_2', `${this.$t("step_2")} - ${x}`, params);
                                } else {
                                    this.processStatus = this.$t("process_fail_step_2");
                                    next = false;
                                    break;
                                }

                                if (rtn = 20) {
                                    rtn = await this.onProcessTask('hr_pro_1020010_3', `${this.$t("step_3")} - ${x}`, params);
                                }
                                else {
                                    this.processStatus = this.$t("process_fail_step_3");
                                    next = false;
                                    break;
                                }

                                if (rtn = 30) {
                                    rtn = await this.onProcessTask('hr_pro_1020010_4', `${this.$t("step_4")} - ${x}`, params);
                                }
                                else {
                                    this.processStatus = this.$t("process_fail_step_4");
                                    next = false;
                                    break;
                                }

                                if (rtn = 40) {
                                    this.processStatus = this.$t("process_sucess");

                                }

                                idx++;
                                inProcessing = false;

                                if (idx >= listProcess.length) {
                                    next = false;
                                    break;
                                }

                            }
                        }

                        this.showButton(false);


                    }

                    else if (this.selectedProcess == "2")//DELETE DATA
                    {


                        while (next) {
                            let rtn = 0;
                            if (!inProcessing && idx < listProcess.length) {
                                let x = listProcess[idx];
                                let params = [x, this.selectedOrg, this.selectedCompany, this.selectedEmpPK, this.selectedPeriod, this.selectedWg];
                                inProcessing = true;
                                rtn = await this.onProcessTask('HR_pro_1020010_del', `${this.$t("delete_data")} - ${x}`, params);
                                if (rtn = 100) {
                                    this.processStatus = this.$t("delete_data_sucess");
                                    //console.logrtn + "--" + x);
                                } else {
                                    this.processStatus = this.$t("delete_data_fail");

                                    next = false;
                                    break;
                                }
                                idx++;
                                inProcessing = false;

                                if (idx >= listProcess.length) {
                                    next = false;
                                    break;
                                }
                            }
                        }
                        this.showButton(false);

                    }
                    else if (this.selectedProcess == "3")//FULL TIME
                    {

                        while (next) {
                            let rtn = 0;
                            if (!inProcessing && idx < listProcess.length) {
                                let x = listProcess[idx];
                                let params = [x, this.selectedOrg, this.selectedCompany, this.selectedEmpPK, this.selectedPeriod, this.selectedWg];
                                inProcessing = true;
                                rtn = await this.onProcessTask('HR_pro_1020010_full_time', `${this.$t("full_time_data")} - ${x}`, params);
                                if (rtn = 100) {
                                    this.processStatus = this.$t("process_full_time_sucess");

                                    //console.logrtn + "--" + x);
                                } else {
                                    this.processStatus = this.$t("process_full_time_fail");
                                    next = false;
                                    break;
                                }
                                idx++;
                                inProcessing = false;

                                if (idx >= listProcess.length) {
                                    next = false;
                                    break;
                                }

                            }
                        }
                        this.showButton(false);
                    }



                }
                if (this.actionProcess === 'STOP') {
                    this.processStatus = this.$t("stop_process");
                    this.showButton(false);
                    this.isStop = true;
                }
            },

            async showButton(isInprocess) {

                this.isNotProcessing = !isInprocess;
                this.isInProcessing = isInprocess;
                this.isDisabled = isInprocess;
                if (this.selectedList == '2') {
                    this.isDisplay2 = false;
                    this.isDisplay1 = true;
                }
                else {
                    this.isDisplay2 = true;
                    this.isDisplay1 = false;
                }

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

            onReturnEmp(data) {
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

            selectEmployee() {
                this.$refs.employeeDialog.dialogIsShow = true;
            },

            //TAB 2
            async createHeader() {

                //await this.prepareCommonData();

                this.header = [
                    { title: "ID", field: "ID", type: "", width: 200 },
                    { title: "FULL_NAME", field: "FULL_NAME", type: "", width: 200 },
                    { title: "WORK_DT", field: "WORK_DT", type: "date", width: 200 },
                    { title: "TIME", field: "TIME", type: "", width: 200 },
                    { title: "REMARK", field: "REMARK", type: "", width: 200 },
                ];

            },

            setRowNum(value) {
                this.rowNum = value;
            },

        }

    }



</script>
