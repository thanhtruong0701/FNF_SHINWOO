<template>
    <v-container fluid class="px-0 pt-0 font-weight-bold"  v-resize="onResize">
        <v-row no-gutters>
            <BaseButton btn_type="default" icon_type="hide_search_panel" :btn_text="$t('hide_search_panel')" v-if="searchYn" mdi-icon="mdi-backburger" @onclick="openSearch" />
            <BaseButton btn_type="default" icon_type="show_search_panel" :btn_text="$t('show_search_panel')"   v-else mdi-icon="mdi-forwardburger" @onclick="openSearch" /> 
        </v-row>
        <v-row no-gutters class="pt-4" v-show="!searchYn">
            <v-col cols="12" lg="3" class="pl-2 py-1">
                <HROrg :lstData="orgList" v-model="selectedOrg2"  @orgchanged="orgchanged"></HROrg>
            </v-col>
            <v-col cols="12" lg="1" class="pl-2 py-1">
                <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('type')" :lstData="typeList2" v-model="selectedType2" :disabled="isInProcessing"></BaseSelect>
            </v-col>
            <v-col cols="12" lg="2" >
              <v-row no-gutters> 
                <v-col cols="12" lg="6" class="pl-2 py-1">
                    <BaseDatePicker v-model="selectedDate2" default outlined :label="$t('date')" class="px-0" :clearable="false" v-bind:readonly.sync="isDisplay4"></BaseDatePicker>
                </v-col>
                 <v-col cols="12" lg="6" class="pl-2 py-1">
                    <BaseDatePicker default month v-model="selectedMonth2" outlined  :label="$t('month')"  class="px-0" :clearable="false" v-bind:readonly.sync="isDisplay6" ></BaseDatePicker>
                </v-col>
              </v-row>
            </v-col>
            <v-col cols="12" lg="3">
               <v-row no-gutters>
                    <v-col cols="12" lg="6" class="pl-2 py-1">
                        <BaseDatePicker v-model="selectedFromDate2" start outlined  :label="$t('from')"  class="px-0" :clearable="false" v-bind:readonly.sync="isDisplay5"></BaseDatePicker>
                    </v-col>
                    <v-col cols="12" lg="6" class="pl-2 py-1">
                        <BaseDatePicker v-model="selectedToDate2" end outlined  :label="$t('to')"  class="px-0" :clearable="false" v-bind:readonly.sync="isDisplay5"></BaseDatePicker>
                    </v-col>
               </v-row>
            </v-col>
            <v-col cols="12" lg="3" class="pl-2 py-1">
                <v-row no-gutters>
                    <v-spacer></v-spacer>
                    <BaseButton btn_type="default" medium icon_type="process" :btn_text="$t('process')" @onclick="onProcessConfirm('PROCESS')"   />
                    <BaseButton btn_type="default" medium icon_type="delete" :btn_text="$t('delete')" @onclick="onProcessConfirm('DELETE')"  v-bind:disabled.sync="isDisabled" />
                </v-row>
            </v-col>
        </v-row>

        <v-row no-gutters class="pt-2" v-show="searchYn">
            <v-col cols='12'>
                <v-row align="center" class="px-2 pt-2" no-gutters>

                    <v-col cols="12" lg="3" class='px-1'>
                        <HROrg :lstData="orgList" v-model="selectedOrg" @orgchanged="orgchanged"></HROrg>
                    </v-col>

                    <v-col cols="12" lg="2" class='px-1'>
                        <BaseSelect :outlined="true" item-value="PK" item-text="TEXT" :label="$t('workgroup')" :lstData="wgList" v-model="selectedWg"> </BaseSelect>
                    </v-col>

                    <v-col cols="12" lg="2" class='px-1'>
                        <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('nation')" :lstData="nationList" v-model="selectedNation"> </BaseSelect>
                    </v-col>

                    <v-col cols="12" lg="2" class='px-1'>
                        <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('status')" :lstData="statusList" v-model="selectedStatus"> </BaseSelect>
                    </v-col>

                    <v-col lg="3" cols="12" class="text-right pr-1 pt-0">
                        <v-row no-gutters>
                            <v-spacer></v-spacer>
                            <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" @onclick="onSearch" v-bind:disabled.sync="isProcessing" />
                            <BaseButton btn_type="icon" icon_type="save" :btn_text="$t('save')" @onclick="onSave" v-bind:disabled.sync="isProcessing" />
                            <BaseButton btn_type="icon" icon_type="delete" :btn_text="$t('delete')" @onclick="onDelete" v-bind:disabled.sync="isProcessing" />

                        </v-row>
                    </v-col>

                </v-row>

                <v-row align="center" class="px-2 pt-2" no-gutters>
                    <v-col cols="12" lg="1" class='px-1'>
                        <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('type')" :lstData="typeList" v-model="selectedType"> </BaseSelect>
                    </v-col>

                    <v-col cols="12" lg="2" class='px-1'>
                        <v-row no-gutters>
                            <v-col cols="12" lg="6" class="pr-1">
                                <BaseDatePicker v-model="selectedDate" default outlined :label="$t('date')" class="px-0" :clearable="false" v-bind:readonly.sync="isDisplay1"></BaseDatePicker>
                            </v-col>
                            <v-col cols="12" lg="6" class="pl-1">
                                <BaseDatePicker v-model="selectedMonth" month default outlined :label="$t('month')" class="px-0" :clearable="false" v-bind:readonly.sync="isDisplay3"></BaseDatePicker>
                            </v-col>
                        </v-row>
                    </v-col>

                    <v-col cols="12" lg="2" class='px-1'>
                        <BaseDatePicker v-model="selectedFromDate" default outlined :label="$t('from_date')" class="px-0" :clearable="false" v-bind:readonly.sync="isDisplay2"></BaseDatePicker>
                    </v-col>

                    <v-col cols="12" lg="2" class='px-1'>
                        <BaseDatePicker v-model="selectedToDate" default outlined :label="$t('to_date')" class="px-0" :clearable="false" v-bind:readonly.sync="isDisplay2"></BaseDatePicker>
                    </v-col>

                    <v-col cols="12" lg="2" class='px-1'>
                        <BaseSelect :outlined="true" item-value="PK" item-text="TEXT" :label="$t('work_shift')" :lstData="wsList" v-model="selectedWs"> </BaseSelect>
                    </v-col>
                    <v-col cols="12" lg="3" class='px-1'>
                        <table width="100%" cellspacing="0" cellspading="0">
                            <tr>
                                <td> <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('report_list')" :lstData="report1" v-model="selectedReport"> </BaseSelect></td>
                                <td width="25px"><BaseButton btn_type="icon" icon_type="excel" :btn_text="$t('print')" @onclick="onReport" v-bind:disabled.sync="isProcessing" /></td>
                            </tr>
                        </table>
                    </v-col>
                </v-row>

                <v-row align="center" class="pl-2" no-gutters>
                  

                    <v-col cols="12" lg="3" class='px-1'>
                        <v-row>
                            <v-col cols="12" lg="12" class="text--left">
                                <BaseInput :outlined="true" :clearable="false" :label="$t('name_id')" v-model="searchText" @keyPressEnter="onSearch"></BaseInput>
                            </v-col>
                        </v-row>
                    </v-col>

                   <v-col cols="12" lg="2" class='px-1'>
                        <BaseSelect :outlined="true"
                                    item-value="CODE"
                                    item-text="NAME"
                                    :label="$t('set_data')"
                                    :lstData="setList"
                                    v-model="selectedSet">
                        </BaseSelect>
                    </v-col>
                    <v-col cols="12" lg="2" class='px-1 pr-1'>
                        <BaseInput :outlined="true" number
                                   :clearable="true"
                                   :label="$t('Hours')"
                                   v-model="setColumnValue"
                                   v-show="selectedSet!='ALL'"></BaseInput>
                    </v-col>

                    <v-col cols="12" lg="2" class='px-2'>
                        <v-row>
                            <v-col cols="12" lg="6" class="text--left">
                                <BaseInput :outlined="true" number
                                           :clearable="true"
                                           :label="$t('MM1')"
                                           v-model="setColumnValueMM1"
                                           v-show="selectedSet=='IN_TIME'||selectedSet=='OUT_TIME'"></BaseInput>

                            </v-col>
                            <v-col cols="12" lg="6" class="text--left">
                                <BaseInput :outlined="true" number
                                           :clearable="true"
                                           :label="$t('MM2')"
                                           v-model="setColumnValueMM2"
                                           v-show="selectedSet=='IN_TIME'||selectedSet=='OUT_TIME'"></BaseInput>

                            </v-col>
                        </v-row>
                    </v-col>
                    <v-col cols="12" lg="3" class='text--right'>
                        <v-row no-gutters>
                             <v-col cols="12" lg="1" class=''>
                                <BaseButton btn_type="icon"
                                            icon_type="set"
                                            :btn_text="$t('Set')"
                                            @onclick="onSet" v-show="selectedSet!='ALL'" />
                            </v-col>
                            <v-col cols="12" lg="3" class=''></v-col>

                            <v-col cols="12" lg="2" class='pb-2'>
                                <v-tooltip top>
                                    <template v-slot:activator="{ on, attrs }">
                                        <div v-bind="attrs" v-on="on">
                                            <v-switch v-model="showDate" inset hide-details></v-switch>
                                        </div>

                                    </template>
                                    <span>{{$t('show_date')}}</span>
                                </v-tooltip>
                            </v-col>

                            <v-col cols="12" lg="2" class='pb-2'>
                                <v-tooltip top>
                                    <template v-slot:activator="{ on, attrs }">
                                        <div v-bind="attrs" v-on="on">
                                            <v-switch v-model="showAbsence" inset hide-details></v-switch>
                                        </div>

                                    </template>
                                    <span>{{$t('show_absence')}}</span>
                                </v-tooltip>
                            </v-col>

                            <v-col cols="12" lg="2" class='pb-2'>
                                <v-tooltip top>
                                    <template v-slot:activator="{ on, attrs }">
                                        <div v-bind="attrs" v-on="on">
                                            <!--<v-icon>mdi-file</v-icon>-->
                                            <v-switch v-model="showTemp" inset hide-details>
                                            </v-switch>

                                        </div>

                                    </template>
                                    <span>{{$t('show_temp')}}</span>
                                </v-tooltip>
                            </v-col>

                            <v-col cols="12" lg="2" class='pb-2'>
                                <v-tooltip top>
                                    <template v-slot:activator="{ on, attrs }">
                                        <div v-bind="attrs" v-on="on">
                                            <v-switch v-model="showRate" inset hide-details></v-switch>
                                        </div>

                                    </template>
                                    <span>{{$t('show_rate')}}</span>
                                </v-tooltip>
                            </v-col>


                        </v-row>
                    </v-col>

                </v-row>
                <v-row align="center">
                    <v-col cols="12">
                        <BaseGridView ref='idGrid' :headertype="1"
                                      :height="limitHeight"
                                      :header="headerATT"
                                      :editable="true"
                                      :status2="lstStatus2"
                                      :selectionMode="'singlerow'"
                                      :showaggregates="true" :showstatusbar="true"
                                      @row-updated="cellChanged"
                                      @cellDblClick="onShowInfo"
                        >
                        </BaseGridView>
                    </v-col>
                </v-row>
                <v-card>
                </v-card>
            </v-col>
        
        </v-row>

        <common-code-dialog ref="commoncode" @returnData="callbackGridDialog" :multiSelectMode="false" :parentcode='parentCode' :clearable="true"></common-code-dialog>
        <emp-time-dialog ref="emptime" :params="params"></emp-time-dialog>
    </v-container>
</template>

<script>
    import HRBasicGrid from '@/components/part/10/controls/hr_grid.vue';
    import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';
    import EmployeeDialog from '@/components/dialog/EmployeeDialog';
    import commonDialog from '@/components/dialog/CommonCodeDialog';
    import DatePicker from '@/components/control/DatePicker';
    import moment from "moment";
    import Swal from 'sweetalert2/dist/sweetalert2.js'
    import 'sweetalert2/src/sweetalert2.scss'
    import emptime from '@/components/dialog/EmployeeTimeDialog.vue';
    import HROrg from '@/components/part/10/controls/hr_organization.vue';

    export default {
        layout: 'default',
        middleware: 'user',

        components: {
            'hr-grid': HRBasicGrid,
            'hr-basic-filter': HRBasicFilter,
            'employee-dialog': EmployeeDialog,
            'common-code-dialog': commonDialog,
            'date-picker': DatePicker,
            'emp-time-dialog': emptime,
            HROrg,
        },

        data: () => ({
            active1: false,
            selectedTab: 'tab1',
            employeeDialog: false,
            commonCodeDialog: false,
            orgList: [],
            wgList: [],
            shiftList: [],
            absGrid: [],
            absList: [],
            selectedABS: 'ALL',
            searchText: '',
            setHH: '',
            setMM: '',
            setMM2: '',
            headerATT: [],
            selectedSet: '',

            setList: [],
            wsList: [],
            lstStatus2: {},

            selectedType: null,
            typeList: [],
            selectedType2: null,
            typeList2: [],
            statusList: [],
            nationList: [],
            isDisplay1: false,
            isDisplay2: true,
            isDisplay3: true,
            isDisplay4: false,
            isDisplay5: false,

            selectedStatus: '',
            selectedNation: '',
            selectedWg: '',
            selectedWs: '',
            selectedOrg: null,
            selectedOrg2: null,

            selectedDate: '',

            isInProcessing: false,
            showTemp: false,
            showDate: false,
            showAbsence: false,
            showRate: false,

            tempColumns: [],
            dateColumns: [],
            absenceColumns: [],
            rateColumns: [],
            searchYn : false,
            //TAB1----------------
            rowNum: 0,
            header1: [],
            selectedCompany: null,
            selectedFromDate: '',
            selectedToDate: '',
            selectedMonth:null,
            otherInfo: [],
            setColumnValueMM1:'',
            setColumnValueMM2: '',
            setColumnValue:'',

            //TAB2-----------------
            rowNum2: 0,
            header2: [],
            selectedFromDate2: '',
            selectedToDate2: '',
           

            workingDataRow: '',
            parentCode: '',
            params: [],
            report1: [],
            selectedReport: '',
            actionProcess:'',
            dso: {
				type: 'grid',
				selpro: 'HR_SEL_1080010_ATT_ENTRY',
				updpro: 'HR_UPD_1080010_ATT_ENTRY',
				elname: [
					"_rowstatus", 'PK', 'THR_EMP_PK', 'THR_WS_PK', 'DATE_IN', 'IN_TIME', 'DATE_OUT', 'OUT_TIME', 'WORK_DT'
					, 'WT', 'OT', 'NT', 'NOT1', 'NOT2', 'HT', 'ABSENCE_TYPE_1', 'H1', 'ABSENCE_TYPE_2', 'H2', 'ABSENCE_PK', 'ABSENCE_PK2'
					, 'NOTE_ATT', 'TEMP_IN1', 'TEMP_OUT1', 'TEMP_IN2', 'TEMP_OUT2', 'TEMP_WT', 'TEMP_OT', 'TEMP_NT', 'TEMP_NT2', 'TEMP_NT3', 'TEMP_HT', 'CONFIRM'
					, 'THR_WORK_TIME_PK', 'NO_CAN_FLAG', 'DAY_TYPE'
					, '_rowstatus2'
				],
			}

        }), 

        computed:
        {
            user: function () {
                return this.$store.getters["auth/user"];
            },
            limitHeight() { return this.windowHeight - 280 },

        },

        created() {
            // let reportjs = require("./js/1021020.js");
            // if(!!reportjs) {
            //     Object.assign(this, reportjs.default);
            // }
            this.createHeader();
        },
        watch: {
            showTemp(value) {
                this.$refs.idGrid.setColumnsHidden(this.tempColumns, !value);
            },
            showDate(value) {
                this.$refs.idGrid.setColumnsHidden(this.dateColumns, !value);
            },
            showAbsence(value) {
                this.$refs.idGrid.setColumnsHidden(this.absenceColumns, !value);
            },
            showRate(value) {
                this.$refs.idGrid.setColumnsHidden(this.rateColumns, !value);
            },
            selectedType(value) {
                //console.log(value)
                if (value) {
                    if (value == 1) {
                        this.isDisplay1 = false;
                        this.isDisplay2 = true;
                        this.isDisplay3 = true;
                       
                    }
                    if (value == 2) {
                        this.isDisplay1 = true;
                        this.isDisplay2 = false;
                        this.isDisplay3 = true;
                    }
                    if (value == 3) {
                        this.isDisplay1 = true; 
                        this.isDisplay2 = true;
                        this.isDisplay3 = false;

                        this.selectedFromDate = moment(this.selectedMonth+"01", 'YYYYMMDD').startOf('month').format('YYYYMMDD');
                        this.selectedToDate   = moment(this.selectedMonth+"01", 'YYYYMMDD').startOf('month').format('YYYYMMDD');
                    }
                }
            },
            selectedType2(value) {
                //console.log(value)
                if (value) {
                    if (value == 1) { 
                        this.isDisplay4 = false;
                        this.isDisplay5 = true;
                        this.isDisplay6 = true;
                         this.selectedFromDate = moment(this.selectedDate+"01", 'YYYYMMDD').startOf('month').format('YYYYMMDD');
                        this.selectedToDate = moment(this.selectedDate+"01", 'YYYYMMDD').endOf('month').format('YYYYMMDD');
                    }

                    if (value == 2) {
                        this.isDisplay4 = true;
                        this.isDisplay5 = false;
                        this.isDisplay6 = true;
                    }

                    if (value == 3) {
                        this.isDisplay4 = true;
                        this.isDisplay5 = true;
                        this.isDisplay6 = false;

                        this.selectedFromDate2 = moment(this.selectedMonth2+"01", 'YYYYMMDD').startOf('month').format('YYYYMMDD');
                        this.selectedToDate2 = moment(this.selectedMonth2+"01", 'YYYYMMDD').endOf('month').format('YYYYMMDD');
                    }
                }
            },    
            selectedMonth(value) {
                if(this.selectedType == 3) {
                    this.selectedFromDate = moment(value+"01", 'YYYYMMDD').startOf('month').format('YYYYMMDD');
                    this.selectedToDate = moment(value+"01", 'YYYYMMDD').endOf('month').format('YYYYMMDD');
                }
            },
            selectedMonth2(value) {
                if(this.selectedType == 3) {
                    this.selectedFromDate = moment(value+"01", 'YYYYMMDD').startOf('month').format('YYYYMMDD');
                    this.selectedToDate = moment(value+"01", 'YYYYMMDD').endOf('month').format('YYYYMMDD');
                }
            }
        },



        methods: {
            async openSearch(){
                this.searchYn = ! this.searchYn
            },

            async onProcessConfirm(action){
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

            async onProcess(){
                
                const dso = {
                    type: "process",
                    updpro: "HR_PRO_1080010_MAGIC",
                    para: [this.actionProcess, this.selectedCompany, this.selectedFromDate2, this.selectedToDate2]
                };
                const result = await this._dsoCall(dso, "process", false );
            },

            async prepareCommonData() {
                this.orgList = await this._getOrgByUser(this.user.PK);
                this.typeList = [
                    { CODE: 1, NAME: this.$t("date") },
                    { CODE: 3, NAME: this.$t("month") },
                    { CODE: 2, NAME: this.$t("period") },
                ];
                this.typeList2 = [
                    { CODE: 1, NAME: this.$t("date") },
                    { CODE: 3, NAME: this.$t("month") },
                    { CODE: 2, NAME: this.$t("period") },
                ];
                this.setList = [
                    { CODE: "IN_TIME", NAME: this.$t("random_in_time") },
                    { CODE: "OUT_TIME", NAME: this.$t("random_out_time") },
                    { CODE: "WT", NAME: this.$t("wt") },
                    { CODE: "OT", NAME: this.$t("ot") },
                    { CODE: "NT", NAME: this.$t("nt") },
                    { CODE: "NOT1", NAME: this.$t("nt2") },
                    { CODE: "NOT2", NAME: this.$t("nt3") },
                ];

                this.setList.unshift({ CODE: "ALL", NAME: this.$t("choose...") });


                this.lstStatus2 =
                {
                    "ABSENCE_TYPE_1": 2,
                    "ABSENCE_TYPE_2": 2,
                    "H1": 2,
                    "H2": 2,
                    "THR_WS_PK": 1,
                    "IN_TIME": 1,
                    "OUT_TIME": 1,
                    "TEMP_IN1": 1,
                    "TEMP_OUT1": 1,
                    "TEMP_IN2": 1,
                    "TEMP_OUT2": 1,
                    "TEMP_WT": 1,
                    "TEMP_OT": 1,
                    "TEMP_NT": 1,
                    "TEMP_NT2": 1,
                    "TEMP_NT3": 1,
                    "TEMP_HT": 1,
                    "WT": 1,
                    "WORK_TIME_RATE": 1,
                    "OT": 1,
                    "OT_RATE": 1,
                    "NT": 1,
                    "NT_RATE": 1,
                    "NOT1": 1,
                    "NOT1_RATE": 1,
                    "NOT2": 1,
                    "NOT2_RATE": 1,
                    "HT": 1,
                    "NOTE_ATT": 1,
                    "MOD_CASE": 1,
                    "CONFIRM": 1
                };

                this.tempColumns = ["TEMP_IN1", "TEMP_OUT1", "TEMP_IN2", "TEMP_OUT2", "TEMP_WT", "TEMP_OT", "TEMP_NT", "TEMP_NT2", "TEMP_NT3", "TEMP_HT"];
                this.dateColumns = ["N1", "DATE_IN", "N2", "DATE_OUT"];
                this.absenceColumns = ["ABSENCE_TYPE_1", "H1", "ABSENCE_TYPE_2", "H2"];
                this.rateColumns = ["WORK_TIME_RATE", "OT_RATE", "NT_RATE", "NOT1_RATE", "NOT2_RATE"];
            },

            async orgchanged(org_pk, org) {
                if (this.selectedCompany != org["TCO_COMPANY_PK"]) {
                    this.selectedCompany = org["TCO_COMPANY_PK"];

                    this.wgList = await this._getWorkGroup(this.selectedCompany);
                    this.wsList = await this._getWorkShift(this.selectedCompany);

                    this.nationList = await this._getCommonCode('HR0009', this.selectedCompany);
                    this.statusList = await this._getCommonCode('HR0022', this.selectedCompany);
                    this.absList = await this._getCommonCode('HR0003', this.selectedCompany);
                    this.report1 = await this._getReportList('1020020', 'ATTENDENCE & ABSENCE', this.selectedCompany);
                    
                    this.nationList.unshift({ CODE: "ALL", NAME: this.$t("select_all") });
                    this.wgList.unshift({ PK: "ALL", TEXT: this.$t("select_all") });
                    this.absList.unshift({ CODE: null, NAME: "" })
                    this.wsList.unshift({ PK: "ALL", TEXT: this.$t("select_all") });
                    this.statusList.push({ CODE: "ALL", NAME: this.$t("select_all") });
                    this.report1.unshift({ CODE: "ALL", NAME: this.$t("select_all") });

                    this.selectedWg = 'ALL';
                    this.selectedWs = 'ALL';
                    this.selectedNation = 'ALL';
                    this.selectedStatus = 'A';
                    this.selectedReport = 'ALL'


                    this.headerATT = [
                        { title: ("org_nm"), field: "ORG_NM", editable: false, type: "", width: 150, fixed: true },
                        { title: ("wg_nm"), field: "WG_NM", editable: false, type: "", width: 150, fixed: true },
                        { title: ("emp_id"), field: "EMP_ID", editable: false, type: "", width: 100, fixed: true },
                        { title: ("full_name"), field: "FULL_NAME", editable: false, type: "", width: 150 },
                        { title: ("thr_ws_pk"), field: "THR_WS_PK", editable: true, type: "list", datasource: { KEY: 'PK', VALUE: 'TEXT', data: this.wsList }, width: 50 },
                        { title: ("work_dt"), field: "WORK_DT", editable: false, type: "date" },

                        { title: ("n1"), field: "N1", editable: true, type: "boolean", width: 50, visible: false },
                        { title: ("date_in"), field: "DATE_IN", editable: false, type: "date", width: 100, visible: false  },
                        { title: ("in_time"), field: "IN_TIME", editable: true, type: "time", width: 100 },
                        { title: ("n2"), field: "N2", editable: true, type: "boolean", width: 50, visible: false },
                        { title: ("date_out"), field: "DATE_OUT", editable: false, type: "date", width: 100, visible: false  },
                        { title: ("out_time"), field: "OUT_TIME", editable: true, type: "time", width: 100 },

                        { title: ("absence_type_1"), field: "ABSENCE_TYPE_1", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.absList }, width: 150, visible: false },
                        { title: ("h1"), field: "H1", editable: true, type: "number", width: 50, visible: false , format: "###,###,###.#"},
                        //{ title: ("absence_type_2"), field: "ABSENCE_TYPE_2", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.absList }, width: 150, visible:false },
                        //{ title: ("h2"), field: "H2", editable: true, type: "number", width: 50, visible:false },

                        { title: ("ale"), field: "ALE", editable: false, type: "", width: 50, format: "###,###,###.##" },
                        { title: ("temp_out1"), field: "TEMP_OUT1", editable: true, type: "time", width: 100, visible: false },
                        { title: ("temp_in1"), field: "TEMP_IN1", editable: true, type: "time", width: 100, visible: false },
                        { title: ("temp_out2"), field: "TEMP_OUT2", editable: true, type: "time", width: 100, visible: false },
                        { title: ("temp_in2"), field: "TEMP_IN2", editable: true, type: "time", width: 100, visible: false },
                        { title: ("temp_wt"), field: "TEMP_WT", editable: true, type: "number", width: 100, visible: false, format: "###,###,###.##" },
                        { title: ("temp_ot"), field: "TEMP_OT", editable: true, type: "number", width: 100, visible: false, format: "###,###,###.##" },
                        { title: ("temp_nt"), field: "TEMP_NT", editable: true, type: "number", width: 100, visible: false, format: "###,###,###.##" },
                        { title: ("temp_nt2"), field: "TEMP_NT2", editable: true, type: "number", width: 100, visible: false, format: "###,###,###.##" },
                        { title: ("temp_nt3"), field: "TEMP_NT3", editable: true, type: "number", width: 100, visible: false, format: "###,###,###.##" },
                        //{ title: ("temp_ht"), field: "TEMP_HT", editable: true, type: "number", width: 100, visible:false },


                        { title: ("wt"), field: "WT", editable: true, type: "number", width: 50, format: "###,###,###.##", cellclassname: this.cellClassName, format: "###,###,###.##", summaryType:'sum' },
                        { title: ("work_time_rate"), field: "WORK_TIME_RATE", editable: true, type: "number", width: 150, visible: false },
                        { title: ("ot"), field: "OT", editable: true, type: "number", width: 50, format: "###,###,###.##" , summaryType:'sum' },
                        { title: ("ot_rate"), field: "OT_RATE", editable: true, type: "number", width: 100, visible: false },
                        { title: ("nt"), field: "NT", editable: true, type: "number", width: 50, format: "###,###,###.##", summaryType:'sum'  },
                        { title: ("nt_rate"), field: "NT_RATE", editable: true, type: "number", width: 100, visible: false },
                        { title: ("nt2"), field: "NOT1", editable: true, type: "number", width: 50, format: "###,###,###.##", summaryType:'sum'  },
                        { title: ("nt2_rate"), field: "NOT1_RATE", editable: true, type: "number", width: 100, visible: false },
                        { title: ("nt3"), field: "NOT2", editable: true, type: "number", width: 50, format: "###,###,###.##", summaryType:'sum'  },
                        { title: ("nt3_rate"), field: "NOT2_RATE", editable: true, type: "number", width: 100, visible: false },
                        //{ title: ("ht"), field: "HT", editable: false, type: "number", width: 50 },

                        { title: ("note"), field: "NOTE_ATT", editable: true, type: "", width: 150 },
                        { title: ("mod_case"), field: "MOD_CASE", editable: false, type: "", width: 100 },
                        { title: ("confirm"), field: "CONFIRM", editable: false, type: "", width: 100 },


                    ];

                }
            },

            async createHeader() {
                await this.prepareCommonData();
            },



            callbackGridDialog(data) {
                // this.$refs.idGrid.changeValue(data === null || data === undefined ? '' : data.CODE, this.workingDataRow.column.dataField, this.workingDataRow.data.PK, true);
            },

            getParameter(){
                let pa = [this.selectedOrg, this.selectedWg, this.selectedNation, this.selectedStatus, this.selectedType, this.selectedDate, this.selectedFromDate, this.selectedToDate, this.selectedWs, this.searchText];
                return pa;
            },

            async onSearch() {
                this.dso.para = this.getParameter();
                this.$refs.idGrid.onSearch(this.dso, false);
            },

            onDelete() {    
                this.dso.para = this.getParameter();
                this.$refs.idGrid.onDelete(this.dso);
            },

            cellChanged(args, rowData) {
                let data = { ...rowData };
                let col = args.datafield;
                let row = args.rowindex;
                let dateFormatGrid = 'YYYY-MM-DD' //this.curLang.DATE_FORMAT.toUpperCase();
                let currentDate = moment(data.WORK_DT, 'YYYYMMDD');
                let dateNext = (moment(data.WORK_DT, 'YYYYMMDD')).utcOffset(0, true).add(1, 'days');
                //let currentDate = moment(data.DATE_CURR, 'YYYYMMDD');
                //let dateNext =moment(data.DATE_NEXT, 'YYYYMMDD');
              
                if (data && col == "N1") {
                    if (data.N1 == "Y") {
                        this.$refs.idGrid.onSet("DATE_IN", this._formatDateForPicker(dateNext), true, row);
                    }
                    else {
                        this.$refs.idGrid.onSet("DATE_IN",  this._formatDateForPicker(currentDate)   , true, row);
                    }
                }

                if (data && col == "N2") {
                    if (data.N2 == "Y") {
                        this.$refs.idGrid.onSet("DATE_OUT", this._formatDateForPicker(dateNext), true, row);
                    }
                    else {
                        this.$refs.idGrid.onSet("DATE_OUT", this._formatDateForPicker(currentDate), true, row);
                    }
                }

                if (col === "IN_TIME" || col === "OUT_TIME" || col === "IN_TIME_ORG" || col === "OUT_TIME_ORG") {
                    data.WT = null;
                    this.$refs.idGrid.onSet("WT", null, true, row);
                }

            },


            async onSave() {
                this.dso.para = this.getParameter();
                this.$refs.idGrid.onSave(this.dso);
            },

            setRowNum(value) {
                this.rowNum = value;
            },

            cellClassName(row, columnfield, value, rowdata) {
                if (rowdata.DAY_TYPE == "HOL") {
                    return "cellHol1020020";
                }
                if (rowdata.DAY_TYPE == "SUN") {
                    return "cellSun1020020";
                }

                return this.cellClassStatus(rowdata);
            },

            async onShowInfo(data) {
                if (data.column.datafield === 'EMP_ID') {
                    let datas = data.data;
                    this.params = [{ EMP_ID: datas.EMP_ID, WORK_DT: this._formatDateToSave(datas.WORK_DT) }];
                    //console.log(this.params);
                    if (this.params.length > 0) {
                        this.$refs.emptime.dialogIsShow = true;
                    }

                }
            },
            onSet() {
                let selectedIndex = this.$refs.idGrid.onSelectedIndex();

                if ( !Array.isArray(selectedIndex)) {
                    selectedIndex = [selectedIndex];
                }
                if (this.selectedSet == "IN_TIME" || this.selectedSet == "OUT_TIME") {
                    if (this.setColumnValue >= 24 || this.setColumnValue < 0
                        || this.setColumnValueMM2 >= 60 || this.setColumnValueMM2 < 0
                        || this.setColumnValueMM1 >= 60 || this.setColumnValueMM1 < 0
                    ) {
                        this.showNotification("danger", this.$t("Please choose data set again :)"), '', 3000);
                    }
                    else {
                        for (let i = 0; i < selectedIndex.length; i++) {
                            let setValueHH = this.setColumnValue;
                            let setValueMM = Math.floor(Math.random() * (this.setColumnValueMM2 - this.setColumnValueMM1 + 1)) + this.setColumnValueMM1;
                            this.$refs.idGrid.onSet(this.selectedSet , (setValueHH + "").padStart(2, '0') + ":" + (setValueMM + "").padStart(2, '0')  , true , selectedIndex[i]);
                        }
                    }
                }
                else {
                    let setValue = this.setColumnValue;
                    this.$refs.idGrid.onSet(this.selectedSet, setValue, true);
                }
            },

            async onReport() {
                let reportInfo = this.report1.find(x => x.CODE === this.selectedReport);
                await this.print(this, reportInfo);
            },

            convertdate(str) {
                let d = new Date(str.substr(0, 4), str.substr(4, 2), str.substr(6, 2));
                let ye = new Intl.DateTimeFormat('en', { year: 'numeric' }).format(d);
                let mo = new Intl.DateTimeFormat('en', { month: 'numeric' }).format(d) - 1;
                let da = new Intl.DateTimeFormat('en', { day: 'numeric' }).format(d);
                return da + "/" + mo + "/" + ye;
            }

        }


    }
</script>
<style>
    .cellHol1020020 {
        background-color: #eb8c34 !important;
    }

    .cellSun1020020 {
        background-color: #3bb7ff !important;
    }
</style>