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
                            <HROrg :lstData="orgList" v-model="selectedOrg" :disabled="isProcessing" @orgchanged="orgchanged"></HROrg>
                        </v-col>
                        <v-col cols="12" lg="4" class="py-1 px-1">
                            <BaseSelect :outlined="true" item-value="PK" item-text="TEXT" :label="$t('work_group')" :lstData="wgList" v-model="selectedWg" :disabled="isProcessing"> </BaseSelect>
                        </v-col>
                        <v-col cols="12" lg="4" class="py-1 px-1">
                            <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('period')" :lstData="periodList" v-model="selectedPeriod" :disabled="isProcessing"> </BaseSelect>
                        </v-col>

                    </v-row>

                    <v-row class="px-4 py-1" justify="center" align="center">
                        <v-col cols="12" lg="4" class="py-1 px-1">
                            <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('type')" :lstData="typeList" v-model="selectedList" :disabled="isProcessing"> </BaseSelect>
                        </v-col>
                        <v-col cols="12" lg="4" class="py-1 px-1" v-show="selectedList=='1'">
                            <BaseDatePicker default v-model="selectedDate" outlined :label="$t('date')" class="px-0" :clearable="false">  </BaseDatePicker>
                        </v-col>
                        <v-col cols="12" lg="2" class="py-1 px-1" v-show="selectedList=='2'">
                            <BaseDatePicker default v-model="selectedFromDate" outlined :label="$t('from_date')" class="px-0" :clearable="false">   </BaseDatePicker>
                        </v-col>
                        <v-col cols="12" lg="2" class="py-1 px-1" v-show="selectedList=='2'">
                            <BaseDatePicker default v-model="selectedToDate" outlined :label="$t('to_date')" class="px-0"  :clearable="false"> </BaseDatePicker>
                        </v-col>
                        <v-col cols="12" lg="4" class="py-1 px-1">
                           <BaseSelect :outlined="true" item-value="PK" item-text="TEXT" :label="$t('work_shift')" :lstData="wsList" v-model="selectedWs"> </BaseSelect>
                        </v-col>
                    </v-row>

                    <v-row class="px-4 py-1" justify="center" align="center">
                        <v-col cols="12" lg="12" class="py-1 px-1">
                            <v-row no-gutters>
                                <table width="100%" cellspacing="0" cellspading="0">
                                    <tr>
                                        <td>
                                            <BaseInput :outlined="true" :clearable="false" :label="$t('emp_id')" v-model="selectedEmp" @click='selectEmployee' readonly></BaseInput>
                                        </td>
                                        <td width="25px">
                                            <BaseButton btn_type="icon" icon_type="clear" :btn_text="$t('clear')" @onclick="selectedEmp = ''; selectedEmpPK=null;" :disabled="isProcessing" />
                                        </td>
                                    </tr>
                                </table>
                            </v-row>
                        </v-col>
                    </v-row>

                    <v-row class="px-4 py-1" justify="center" >
                        <v-radio-group v-model="selectedProcess" class="my-0">
                            <GwFlexBox :noWrap="true" justify="space-between">
                                <v-radio :label="$t('process_data')" value="1" color="red" class="px-4 py-1 my-0"></v-radio>

                                <v-radio :label="$t('delete_data')" value="2" color="red" class="px-4 py-1 my-0"></v-radio>

                                <v-radio :label="$t('full_time')" value="3" color="red" class="px-4 py-1 my-0"></v-radio>
                            </GwFlexBox>

                        </v-radio-group>
                    </v-row>

                    <v-row class="px-4 py-1">

                        <v-col cols="12" lg="4" class="py-1 px-1" >
                            <v-row no-gutters v-if="isImportRawData">
                                <BaseButton btn_type="default" icon_type="hide_search_panel" :btn_text="$t('hide_import_raw_data')" v-if="showHideImport" mdi-icon="mdi-arrow-expand-up"  @onclick="showHideImport = !showHideImport"/>
                                <BaseButton btn_type="default" icon_type="show_search_panel" :btn_text="$t('show_import_raw_data')"   v-else mdi-icon="mdi-arrow-expand-down" @onclick="showHideImport = !showHideImport" />
                            </v-row>
                        </v-col>
                        <v-col cols="12" lg="4" class="py-1 px-0">
                            <v-row no-gutters justify="center" align="center">
                                <BaseButton btn_type="default" medium icon_type="process" :btn_text="$t('process')" @onclick="actionProcess = 'PROCESS'; onProcessConfirm('PROCESS', onProcess)" v-bind:disabled.sync="isProcessing" />
                            </v-row>
                        </v-col>
                        <v-col cols="12" lg="2" class="py-1 px-1">
                            <span class="red--text">{{ processStatus }}</span>
                        </v-col>
                        <v-col cols="12" lg="2" class=" pr-5">
                            <v-progress-linear color="red darken-2" indeterminate rounded height="15" v-if="!isNotProcessing||!isStop"></v-progress-linear>
                        </v-col>
                    </v-row>
                </v-card>
            </v-col>
        </v-row>
        
        <v-row no-gutters justify="center" align="center" v-show="showHideImport">
            <v-col cols="12" justify="center" align="center">
                <v-card color="transparent"  :width="1000">
                    <v-card-title class="headline primary-gradient white--text py-2 px-2">
                        {{ $t("import_data") }}
                        <v-spacer></v-spacer>
                    </v-card-title>
                    <v-card-text>
                        <v-row no-gutters justify="center" align="center" >
                            <v-col cols="12" lg="3" class="px-1 py-1">
                                <BaseDatePicker default v-model="importFromDate" outlined :label="$t('from_date')" class="px-0" :clearable="false" >   </BaseDatePicker>
                            </v-col>
                            <v-col cols="12" lg="3" class="px-1 py-1">
                                <BaseDatePicker default v-model="importToDate" outlined :label="$t('to_date')" class="px-0" :clearable="false" >   </BaseDatePicker>
                            </v-col>
                            <v-col cols="12" lg="3" class="px-1 py-1">
                                <BaseInput outlined :label="$t('name_id')" v-model="importNameID" ></BaseInput>
                            </v-col>
                            <v-col cols="12" lg="3">
                                <v-row no-gutters>
                                    <v-spacer></v-spacer>
                                    <BaseButton btn_type="default" icon_type="search" :btn_text="$t('search')"   @onclick="onSearchImport" v-bind:disabled.sync="isProcessing"/>
                                    <BaseButton btn_type="default" icon_type="delete" :btn_text="$t('delete')"   @onclick="onProcessConfirm('PROCESS', onDeleteImport) " v-bind:disabled.sync="isProcessing"/>
                                </v-row>
                            </v-col>
                        </v-row>
                    </v-card-text>
                </v-card>
            </v-col>
            <v-col cols="12" justify="center" align="center">
                <HRImportPanel ref="importData" :width="1000" :height="500"
                    import-pro="HR_PRO_1021011_IMPORT_TIME" :import-para="['INDEX', 'ID_NUM','DATE','TIME']"
                    validate-pro="HR_PRO_1021011_IMPORT_VALIDATE" :validate-para="['INDEX', 'ID_NUM','DATE','TIME']"
                    :duplicate-para="['ID_NUM','DATE','TIME']"
                    field-row="3" start-row="4" sequence-yn="Y"
                    template="report/10/21/tmp_1021011_import_time_temp.xlsx"
                    :prepareCommonData="prepareCommonDataImport"
                    @callback="callbackImport" @importing="isProcessing = true" @imported="isProcessing = false"
                ></HRImportPanel>
            </v-col>
        </v-row>

        <employee-dialog ref="employeeDialog" @closeEmployeeDialog="employeeDialog = false" @callBack="onReturnEmp" :selectionmode="'checkbox'"></employee-dialog>
    </v-container>
</template>

<script>

    import EmployeeDialog from '@/components/part/10/controls/hr_employee_dialog.vue';
    import HROrg from '@/components/part/10/controls/hr_organization.vue';
    import HRImportPanel from '@/components/part/10/controls/hr_import_panel.vue';
    import moment from "moment";


    export default {
        layout: 'default',
        middleware: 'user',

        components: {
            'employee-dialog': EmployeeDialog,
            HROrg,
            HRImportPanel,
        },

        data: () => ({
            employeeDialog: false,

            isNotProcessing: true,
            isInProcessing: false,
            isDisplay1: true,
            isDisplay2: true,
            isStop: true,
            actionProcess: '',
            processStatus: '',
            selectedEmp: '',
            selectedEmpPK: null,
            selectedCompany: null,
            selectedOrg: null,
            selectedWg: null,
            selectedDate: null,
            selectedFromDate: null,
            selectedToDate: null,
            selectedList: 1,
            selectedPeriod: "",
            selectedProcess: '1',
            selectedWs:null,


            companyList: [],
            orgList: [],
            wgList: [],
            typeList: [],
            periodList: [],
            wsList:[],


            //vng-207 20231010 import
            attendanceSetting:[],
            isImportRawData:false,
            showHideImport:false,
            importFromDate:null,
            importToDate: null,
            importNameID: null,
            dsoImport:{
                type: 'grid',
                selpro: 'hr_sel_1021011_import_data',
                updpro: 'hr_upd_1021011_import_data',
                elname:[
                    "_rowstatus", 'PK'
                ],
            },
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
        },
        mounted() {
            this.getCompanyList();
            this.getOrgList();

        },

        watch: {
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


            async orgchanged(org_pk, org) {
                if (this.selectedCompany != org["TCO_COMPANY_PK"]) {
                    this.selectedCompany = org["TCO_COMPANY_PK"];

                    this.periodList = await this._getCommonCode('HR0030', this.selectedCompany);
                    this.periodList = this.periodList.filter(q => q.NUM1 == 1);
                    this.periodList.unshift({ CODE: 'ALL', NAME: this.$t("select_all") });
                    try{ this.selectedPeriod =  "ALL"; }catch{}

                    this.wsList = await this._getWorkShift(this.selectedCompany);
                    this.wsList.unshift({ PK: 'ALL', TEXT: this.$t("select_all") });

                    try{ this.selectedWs =  "ALL"; }catch{}

                    this.wgList = await this._getWorkGroup(this.selectedCompany);
                    this.wgList.unshift({ PK: 'ALL', TEXT: this.$t("select_all") });
                    this.selectedWg = this.wgList[0].PK;

                    this.attendanceSetting = await this._getCommonCode('HR0006', this.selectedCompany);
                    this.isImportRawData = this.attendanceSetting.find(q=> q.CODE == "26" && q.NUM1 == "Y" ) ? true : false;

                    this.$refs.importData.panelIsShow = true;
                }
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
                                let params = [x, this.selectedOrg, this.selectedCompany, this.selectedEmpPK, this.selectedPeriod, this.selectedWg, this.selectedWs];
                                inProcessing = true;
                                rtn = await this.onProcessTask('hr_pro_1021011_1', `${this.$t("step_1")} - ${x}`, params);

                                if (rtn <= 0) {
                                    this.processStatus = this.$t("process_fail_step_1");
                                    next = false;
                                    break;
                                }

                                if (rtn = 10) {
                                    rtn = await this.onProcessTask('hr_pro_1021011_2', `${this.$t("step_2")} - ${x}`, params);
                                } else {
                                    this.processStatus = this.$t("process_fail_step_2");
                                    next = false;
                                    break;
                                }

                                if (rtn = 20) {
                                    rtn = await this.onProcessTask('hr_pro_1021011_3', `${this.$t("step_3")} - ${x}`, params);
                                }
                                else {
                                    this.processStatus = this.$t("process_fail_step_3");
                                    next = false;
                                    break;
                                }

                                if (rtn = 30) {
                                    rtn = await this.onProcessTask('hr_pro_1021011_4', `${this.$t("step_4")} - ${x}`, params);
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
                                let params = [x, this.selectedOrg, this.selectedCompany, this.selectedEmpPK, this.selectedPeriod, this.selectedWg, this.selectedWs];
                                inProcessing = true;
                                rtn = await this.onProcessTask('HR_pro_1021011_del', `${this.$t("delete_data")} - ${x}`, params);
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
                                let params = [x, this.selectedOrg, this.selectedCompany, this.selectedEmpPK, this.selectedPeriod, this.selectedWg, this.selectedWs];
                                inProcessing = true;
                                rtn = await this.onProcessTask('HR_pro_1021011_full_time', `${this.$t("full_time_data")} - ${x}`, params);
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
                    this.selectedEmpPK = data.PK+"";
                } else {
                    let empNames = data.map(q => {  return q.EMP_ID + " - " + q.FULL_NAME;  }).join('; ');
                    let empPKs = data.map(q => {  return q.PK;  }).join(',');
                    console.log(empNames);
                    console.log(empPKs);

                    this.selectedEmp = empNames;
                    this.selectedEmpPK = empPKs;
                }
            },

            selectEmployee() {
                this.$refs.employeeDialog.dialogIsShow = true;
            },





            prepareCommonDataImport(){
                let _header = [
                    { title: ("id_no"),  field: "ID_NUM",  type: "", fixed: true},
                    { title: ("emp_id"),  field: "EMP_ID",  type: "", fixed: true},
                    { title: ("full_name"),  field: "FULL_NAME",  type: "", width: 200},
                    { title: ("date"),  field: "DATE",  type: "date"},
                    { title: ("time"),  field: "TIME",  type: "time"},
                    { title: ("crt_by"),  field: "CRT_BY",  type: ""},
                    { title: ("crt_dt"),  field: "CRT_DT",  type: ""},

                    { title: ("_"),  field: "PK",  type: "", visible: false},
                ];

                return {
                    header: _header
                };
            },

            callbackImport(data){

            },


            onSearchImport(){
                this.dsoImport.para = [this.importFromDate, this.importToDate, this.importNameID];
                this.$refs.importData.onSearch(this.dsoImport);
            },

            onDeleteImport(){
                this.dsoImport.para = [this.importFromDate, this.importToDate, this.importNameID];
                this.$refs.importData.onDelete(this.dsoImport);
            },


        }

    }



</script>
