<template>
    <v-container fluid class="px-0 pt-0 font-weight-bold" v-resize="onResize">


        <v-row no-gutters class="pt-2">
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
                            <BaseButton btn_type="default" icon_type="search" :btn_text="$t('search')" @onclick="onSearch" v-bind:disabled.sync="isProcessing" />
                            <BaseButton btn_type="default" icon_type="save" :btn_text="$t('save')" @onclick="acctionProcess='SAVE';onProcessConfirm('SAVE',onSave)" v-bind:disabled.sync="processing"/>
                            <BaseButton btn_type="default" icon_type="delete" :btn_text="$t('delete')" @onclick="acctionProcess='DELETE';onProcessConfirm('DELETE',onDelete)" v-bind:disabled.sync="processing"/>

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
                    <v-col cols="12" lg="3" class='px-1' v-if="report1.length > 0">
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
                                           v-show="selectedSet=='IN_TIME_ORG'||selectedSet=='OUT_TIME_ORG'"></BaseInput>

                            </v-col>
                            <v-col cols="12" lg="6" class="text--left">
                                <BaseInput :outlined="true" number
                                           :clearable="true"
                                           :label="$t('MM2')"
                                           v-model="setColumnValueMM2"
                                           v-show="selectedSet=='IN_TIME_ORG'||selectedSet=='OUT_TIME_ORG'"></BaseInput>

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
                            <v-col cols="12" lg="5" class=''>

                            </v-col>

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

                            <!--<v-col cols="12" lg="2" class='pb-2'>
                    <v-tooltip top>
                        <template v-slot:activator="{ on, attrs }">
                            <div v-bind="attrs" v-on="on">
                                <v-switch v-model="showAbsence" inset hide-details></v-switch>
                            </div>

                        </template>
                        <span>{{$t('show_absence')}}</span>
                    </v-tooltip>
                </v-col>-->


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
                <v-row no-gutters>
                    <v-col cols="12" class="text-right pr-2">
                        <span style="color: red !important; font-weight: 700; font-size: 14px">{{ `${shift_text} ` }}</span>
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
                                      @cellClickData="onShowInfoShift"
                                      @cellDblClick="onShowInfo"
                                        @cellClick="selectedEmp"
                                      >
                        </BaseGridView>
                    </v-col>
                </v-row>
                <v-card>
                </v-card>
            </v-col>
        </v-row>

        <common-code-dialog ref="commoncode" @returnData="callbackGridDialog" :multiSelectMode="false" :parentcode='parentCode' :clearable="true"></common-code-dialog>
        <emp-time-dialog ref="emptime" :emp-id="selectedEmpID" :work-date="selectedWorkDate" @callback="callbackTime"></emp-time-dialog>
    </v-container>
</template>

<script>
    import HRBasicGrid from '@/components/part/10/controls/hr_grid.vue';
    import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';
    import EmployeeDialog from '@/components/dialog/EmployeeDialog';
    import commonDialog from '@/components/dialog/CommonCodeDialog';
    import DatePicker from '@/components/control/DatePicker';
    import moment from "moment";
    import emptime from '@/components/part/10/10/1021020_EmployeeTimeDialog.vue';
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
            shift_text: '',

            setList: [],
            wsList: [],
            wsListGrid: [],
            lstStatus2: {},

            selectedType: null,
            typeList: [],
            statusList: [],
            nationList: [],
            isDisplay1: false,
            isDisplay2: true,
            isDisplay3: true,
            isDisplay4: false,
            isDisplay5: false,

            selectedStatus: '',
            selectedNation: '01',
            selectedWg: '',
            selectedWs: '',
            selectedOrg: null,

            selectedDate: '',

            isInProcessing: false,
            showTemp: false,
            showDate: false,
            showAbsence: false,
            showRate: false,

            selectedEmpID:null,
            selectedWorkDate: null,

            tempColumns: [],
            dateColumns: [],
            absenceColumns: [],
            rateColumns: [],

            //TAB1----------------
            rowNum: 0,
            header1: [],
            selectedCompany: null,
            selectedFromDate: '',
            selectedToDate: '',
            selectedMonth:null,
            otherInfo: [],
            setColumnValue: '',
            setColumnValueMM1: '',
            setColumnValueMM2: '',
            recordWT: 0,
            recordOT: 0,
            recordNT: 0,
            recordNT2: 0,
            recordNT3: 0,
            recordAbs: 0,
            recordT2WT: 0,
            recordT2OT: 0,
            recordT2NT: 0,
            recordT2NT2: 0,
            recordT2NT3: 0,
            disSaDe2:  true,
            //TAB2-----------------
            rowNum2: 0,
            header2: [],
            selectedFromDate2: '',
            selectedToDate2: '',
            selectedABS2: 'ALL',

            workingDataRow: null,
            parentCode: '',
            params: [],
            report1: [],
            selectedReport: '',
            dso: {
                type: 'grid',
                selpro: 'hr_sel_1021021_att_abs',
                updpro: 'hr_upd_1021021_att_abs',
                elname: [
                    "_rowstatus", 'PK', 'THR_EMP_PK', 'THR_WS_PK', 'DATE_IN', 'IN_TIME', 'DATE_OUT', 'OUT_TIME', 'WORK_DT'
                    , 'WT', 'OT', 'NT', 'NOT1', 'NOT2', 'HT', 'ABSENCE_TYPE_1', 'H1', 'ABSENCE_TYPE_2', 'H2', 'ABSENCE_PK', 'ABSENCE_PK2'
                    , 'NOTE_ATT', 'TEMP_IN1', 'TEMP_OUT1', 'TEMP_IN2', 'TEMP_OUT2', 'TEMP_WT', 'TEMP_OT', 'TEMP_NT', 'TEMP_NT2', 'TEMP_NT3', 'TEMP_HT', 'CONFIRM'
                    , 'THR_WORK_TIME_PK', 'NO_CAN_FLAG', 'DAY_TYPE'
                    , 'T2_WORK_TIME', 'T2_OT_TIME', 'T2_NT_TIME', 'T2_NOT1_TIME', 'T2_NOT2_TIME'
                    , 'C_OT_TIME','C_OT_RATE', 'T2_C_OT_TIME', 'IN_TIME_ORG', 'OUT_TIME_ORG'
                    , '_rowstatus2'
                ],
            },
        }),

        computed:
        {
            user: function () {
                return this.$store.getters["auth/user"];
            },
            limitHeight() { return this.windowHeight - 300 },
            processing() { return this.isProcessing || this.disSaDe2 },

        },

        created() {
            this.createHeader();
        },
        watch: {
            showTemp(value) {
                this.$refs.idGrid.setColumnsHidden(this.tempColumns, !value);
            },
            showDate(value) {
                this.$refs.idGrid.setColumnsHidden(this.dateColumns, !value);
            },
            //showAbsence(value) {
            //    this.$refs.idGrid.setColumnsHidden(this.absenceColumns, !value);
            //},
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
                        

                        //this.selectedFromDate = moment().startOf('month').format('YYYYMMDD');
                        //this.selectedToDate   = moment().endOf('month').format('YYYYMMDD');
                    }

                    if (value == 3) {
                        this.isDisplay1 = true;
                        this.isDisplay2 = true;
                        this.isDisplay3 = false;

                        this.selectedFromDate = moment(this.selectedMonth+"01", 'YYYYMMDD').startOf('month').format('YYYYMMDD');
                        this.selectedToDate = moment(this.selectedMonth+"01", 'YYYYMMDD').endOf('month').format('YYYYMMDD');
                    }
                }
            },

            selectedMonth(value) {
                if(this.selectedType == 3) {
                    this.selectedFromDate = moment(value+"01", 'YYYYMMDD').startOf('month').format('YYYYMMDD');
                    this.selectedToDate = moment(value+"01", 'YYYYMMDD').endOf('month').format('YYYYMMDD');
                }
            }
        },



        methods: {
            async prepareCommonData() {
                this.orgList = await this._getOrgByUser(this.user.PK);
                this.typeList = [
                    { CODE: 1, NAME: this.$t("date") },
                    { CODE: 3, NAME: this.$t("month") },
                    { CODE: 2, NAME: this.$t("period") },
                ];
                this.setList = [
                    { CODE: "IN_TIME_ORG", NAME: this.$t("random_in_time") },
                    { CODE: "OUT_TIME_ORG", NAME: this.$t("random_out_time") },
                    { CODE: "WT", NAME: this.$t("wt") },
                    { CODE: "OT", NAME: this.$t("ot") },
                    { CODE: "NT", NAME: this.$t("nt") },
                    { CODE: "NOT1", NAME: this.$t("nt2") },
                    { CODE: "NOT2", NAME: this.$t("nt3") },
                    { CODE: "T2_WORK_TIME", NAME: this.$t("T2_WORK_TIME") },
                    { CODE: "T2_OT_TIME", NAME: this.$t("T2_OT_TIME") },
                    { CODE: "T2_C_OT_TIME", NAME: this.$t("T2_C_OT_TIME") },
                    { CODE: "T2_NT_TIME", NAME: this.$t("T2_NT_TIME") },
                    { CODE: "T2_NOT1_TIME", NAME: this.$t("T2_NOT1_TIME") },
                    { CODE: "T2_NOT2_TIME", NAME: this.$t("T2_NOT2_TIME") },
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

                    , "T2_WORK_TIME": 1
                    , "T2_OT_TIME": 1
                    , "T2_C_OT_TIME": 1
                    , "T2_NT_TIME": 1
                    , "T2_NOT1_TIME": 1
                    , "T2_NOT2_TIME": 1
                    , "C_OT": 1
                    , "C_OT_RATE": 1
                    , "IN_TIME_ORG": 1
                    , "OUT_TIME_ORG": 1
                }
                    ;

                this.tempColumns = ["TEMP_IN1", "TEMP_OUT1", "TEMP_IN2", "TEMP_OUT2", "TEMP_WT", "TEMP_OT", "TEMP_NT", "TEMP_NT2", "TEMP_NT3", "TEMP_HT"];
                this.dateColumns = ["N1", "DATE_IN", "N2", "DATE_OUT"];
                //this.absenceColumns = ["ABSENCE_TYPE_1", "H1", "ABSENCE_TYPE_2", "H2"];
                this.rateColumns = ["WORK_TIME_RATE", "OT_RATE","C_OT_RATE", "NT_RATE", "NOT1_RATE", "NOT2_RATE"];



            },

            async selectedEmp(data){
                if (data.data.CLOSE_YN ==="Y" || data.data.CLOSE_M_YN === "Y") {
                    this.disSaDe2= true;
                    
                }else{
                    this.disSaDe2= false;
                }

            },

            async orgchanged(org_pk, org) {
                if (this.selectedCompany != org["TCO_COMPANY_PK"]) {
                    this.selectedCompany = org["TCO_COMPANY_PK"];

                    this.wgList = await this._getWorkGroup(this.selectedCompany);
                    this.wsList = await this._getWorkShift(this.selectedCompany);

                    this.wsListGrid = [...this.wsList];

                    this.nationList = await this._getCommonCode('HR0009', this.selectedCompany);
                    this.statusList = await this._getCommonCode('HR0022', this.selectedCompany);
                    this.absList = await this._getCommonCode('HR0003', this.selectedCompany);
                    this.report1 = await this._getReportList('1020020', 'ATTENDENCE & ABSENCE', this.selectedCompany);


                    this.nationList.unshift({ CODE: "ALL", NAME: this.$t("select_all") });
                    this.wgList.unshift({ PK: "ALL", TEXT: this.$t("select_all") });
                    this.wsList.unshift({ PK: "ALL", TEXT: this.$t("select_all") });
                    this.statusList.push({ CODE: "ALL", NAME: this.$t("select_all") });

                    this.selectedWg = 'ALL';
                    this.selectedWs = 'ALL';
                    this.selectedNation = '01';
                    this.selectedStatus = 'A';



                    this.headerATT = [
                        { title: ("org_nm"), field: "ORG_NM", editable: false, type: "", width: 150, fixed: true, cellclassname: this.cellClassName },
                        { title: ("wg_nm"), field: "WG_NM", editable: false, type: "", width: 150, fixed: true, cellclassname: this.cellClassName },
                        { title: ("emp_id"), field: "EMP_ID", editable: false, type: "", width: 100, fixed: true, cellclassname: this.cellClassName },
                        { title: ("full_name"), field: "FULL_NAME", editable: false, type: "", width: 150, cellclassname: this.cellClassName },
                        { title: ("thr_ws_pk"), field: "THR_WS_PK", editable: true, type: "list", cellclassname: this.cellClassName, datasource: { KEY: 'PK', VALUE: 'SHIFT', data: this.wsListGrid }, width: 50 },
                        { title: ("work_dt"), field: "WORK_DT", editable: false, type: "date", cellclassname: this.cellClassName },

                        { title: ("in_time_org"), field: "IN_TIME_ORG", editable: true, type: "time", width: 100, cellclassname: this.cellClassName },
                        { title: ("out_time_org"), field: "OUT_TIME_ORG", editable: true, type: "time", width: 100, cellclassname: this.cellClassName },

                        { title: ("n1"), field: "N1", editable: true, type: "boolean", width: 50, visible: false , cellclassname: this.cellClassName},
                        { title: ("date_in"), field: "DATE_IN", editable: false, type: "date", width: 100, visible: false, cellclassname: this.cellClassName },
                        { title: ("in_time"), field: "IN_TIME", editable: false, type: "time", width: 100 , cellclassname: this.cellClassName},
                        { title: ("n2"), field: "N2", editable: true, type: "boolean", width: 50, visible: false , cellclassname: this.cellClassName},
                        { title: ("date_out"), field: "DATE_OUT", editable: false, type: "date", width: 100, visible: false , cellclassname: this.cellClassName},
                        { title: ("out_time"), field: "OUT_TIME", editable: false, type: "time", width: 100, cellclassname: this.cellClassName },

                        
                        { title: ("temp_out1"), field: "TEMP_OUT1", editable: true, type: "time", width: 100, visible: false, cellclassname: this.cellClassName },
                        { title: ("temp_in1"), field: "TEMP_IN1", editable: true, type: "time", width: 100, visible: false , cellclassname: this.cellClassName},
                        { title: ("temp_out2"), field: "TEMP_OUT2", editable: true, type: "time", width: 100, visible: false , cellclassname: this.cellClassName},
                        { title: ("temp_in2"), field: "TEMP_IN2", editable: true, type: "time", width: 100, visible: false , cellclassname: this.cellClassName},
                        { title: ("temp_wt"), field: "TEMP_WT", editable: true, type: "number", width: 100, visible: false, format: "###,###,###.##" , summaryType:'sum', cellclassname: this.cellClassName},
                        { title: ("temp_ot"), field: "TEMP_OT", editable: true, type: "number", width: 100, visible: false, format: "###,###,###.##", summaryType:'sum', cellclassname: this.cellClassName },
                        { title: ("temp_nt"), field: "TEMP_NT", editable: true, type: "number", width: 100, visible: false, format: "###,###,###.##", summaryType:'sum', cellclassname: this.cellClassName },
                        { title: ("temp_nt2"), field: "TEMP_NT2", editable: true, type: "number", width: 100, visible: false, format: "###,###,###.##", summaryType:'sum' , cellclassname: this.cellClassName},
                        { title: ("temp_nt3"), field: "TEMP_NT3", editable: true, type: "number", width: 100, visible: false, format: "###,###,###.##", summaryType:'sum' , cellclassname: this.cellClassName},
                        //{ title: ("temp_ht"), field: "TEMP_HT", editable: true, type: "number", width: 100, visible:false },


                        { title: ("wt"), field: "WT", editable: true, type: "number", width: 50, format: "###,###,###.##", cellclassname: this.cellClassName, summaryType:'sum'},
                        { title: ("work_time_rate"), field: "WORK_TIME_RATE", editable: true, type: "number", width: 150, visible: false , cellclassname: this.cellClassName},
                        { title: ("ot"), field: "OT", editable: true, type: "number", width: 50, format: "###,###,###.##", summaryType:'sum' , cellclassname: this.cellClassName},
                        
                        { title: ("ot_rate"), field: "OT_RATE", editable: true, type: "number", width: 100, visible: false, cellclassname: this.cellClassName },
                        { title: ("c_ot"), field: "C_OT_TIME", editable: true, type: "number", width: 50, format: "###,###,###.##" , summaryType:'sum', cellclassname: this.cellClassName},
                        { title: ("c_ot_rate"), field: "C_OT_RATE", editable: true, type: "number", width: 100, visible: false , cellclassname: this.cellClassName},
                        { title: ("nt"), field: "NT", editable: true, type: "number", width: 50, format: "###,###,###.##", summaryType:'sum', cellclassname: this.cellClassName },
                        { title: ("nt_rate"), field: "NT_RATE", editable: true, type: "number", width: 100, visible: false, cellclassname: this.cellClassName },
                        { title: ("nt2"), field: "NOT1", editable: true, type: "number", width: 50, format: "###,###,###.##", summaryType:'sum' , cellclassname: this.cellClassName},
                        { title: ("nt2_rate"), field: "NOT1_RATE", editable: true, type: "number", width: 100, visible: false, cellclassname: this.cellClassName },
                        { title: ("nt3"), field: "NOT2", editable: true, type: "number", width: 50, format: "###,###,###.##", summaryType:'sum', cellclassname: this.cellClassName },
                        { title: ("nt3_rate"), field: "NOT2_RATE", editable: true, type: "number", width: 100, visible: false, cellclassname: this.cellClassName },
                        //{ title: ("ht"), field: "HT", editable: false, type: "number", width: 50 },

                        { title: ("absence_type_1"), field: "ABSENCE_TYPE_1", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.absList }, width: 150 , cellclassname: this.cellClassName},
                        { title: ("h1"), field: "H1", editable: true, type: "number", width: 50, cellclassname: this.cellClassName },
                        //{ title: ("absence_type_2"), field: "ABSENCE_TYPE_2", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.absList }, width: 150, visible:false },
                        //{ title: ("h2"), field: "H2", editable: true, type: "number", width: 50, visible:false },

                        { title: ("ale"), field: "ALE", editable: false, type: "", width: 50, format: "###,###,###.##", cellclassname: this.cellClassName },

                        { title: ("note"), field: "NOTE_ATT", editable: true, type: "", width: 150, cellclassname: this.cellClassName },
                        { title: ("mod_case"), field: "MOD_CASE", editable: false, type: "", width: 100, cellclassname: this.cellClassName  },
                        { title: ("confirm"), field: "CONFIRM", editable: false, type: "", width: 100, cellclassname: this.cellClassName},



                        { title: ("t2_wt"), field: "T2_WORK_TIME", editable: true, type: "number", width: 50, format: "###,###,###.##", format: "###,###,###.##", summaryType:'sum', cellclassname: this.cellClassName },
                        { title: ("t2_ot"), field: "T2_OT_TIME", editable: true, type: "number", width: 50, format: "###,###,###.##", summaryType:'sum', cellclassname: this.cellClassName },
                        { title: ("t2_c_ot"), field: "T2_C_OT_TIME", editable: true, type: "number", width: 50, format: "###,###,###.##", summaryType:'sum', cellclassname: this.cellClassName },
                        { title: ("t2_nt"), field: "T2_NT_TIME", editable: true, type: "number", width: 50, format: "###,###,###.##" , summaryType:'sum', cellclassname: this.cellClassName},
                        { title: ("t2_nt2"), field: "T2_NOT1_TIME", editable: true, type: "number", width: 50, format: "###,###,###.##" , summaryType:'sum', cellclassname: this.cellClassName},
                        { title: ("t2_nt3"), field: "T2_NOT2_TIME", editable: true, type: "number", width: 50, format: "###,###,###.##" , summaryType:'sum', cellclassname: this.cellClassName},
                        


                    ];
                    console.log(this.wsListGrid)

                }
            },

            async createHeader() {
                await this.prepareCommonData();
            },



            callbackGridDialog(data) {
                // this.$refs.idGrid.changeValue(data === null || data === undefined ? '' : data.CODE, this.workingDataRow.column.dataField, this.workingDataRow.data.PK, true);
            },
            async onSearch() {
                let pa = [this.selectedOrg, this.selectedWg, this.selectedNation, this.selectedStatus,
                this.selectedType, this.selectedDate, this.selectedFromDate, this.selectedToDate, this.selectedWs, this.searchText, this.user.TCO_COMPANY_PK];
                this.dso.para = pa;

                this.$refs.idGrid.onSearch(this.dso, true);
                this.onShowrecords();
                this.disSaDe2=false;
            },

            async onSave() {
                //console.log(this.lstStatus2);
                let pa = [this.selectedOrg, this.selectedWg, this.selectedNation, this.selectedStatus,
                this.selectedType, this.selectedDate, this.selectedFromDate, this.selectedToDate, this.selectedWs, this.searchText, this.user.TCO_COMPANY_PK];
                this.dso.para = pa;


                this.$refs.idGrid.onSave(this.dso);
                this.onShowrecords();

            },

            onDelete() {
                let pa = [this.selectedOrg, this.selectedWg, this.selectedNation, this.selectedStatus,
                this.selectedType, this.selectedDate, this.selectedFromDate, this.selectedToDate, this.selectedWs, this.searchText, this.user.TCO_COMPANY_PK];
                this.dso.para = pa;

                this.$refs.idGrid.onDelete(this.dso);
                this.onShowrecords();
            },

            callbackTime({setIn, setOut}) {
                if(setIn) {
                    this.$refs.idGrid.onSet("DATE_IN", setIn.WORK_DT, true, this.workingDataRow.row );
                    this.$refs.idGrid.onSet("IN_TIME_ORG", setIn.TIME, true, this.workingDataRow.row );
                    this.$refs.idGrid.onSet("WT", null, true, this.workingDataRow.row );
                }

                if(setOut) {
                    this.$refs.idGrid.onSet("DATE_OUT", setOut.WORK_DT, true, this.workingDataRow.row );
                    this.$refs.idGrid.onSet("OUT_TIME_ORG", setOut.TIME, true, this.workingDataRow.row );
                    this.$refs.idGrid.onSet("WT", null, true, this.workingDataRow.row );
                }
            },

            cellChanged(args, rowData, isUpdated) {
                if(!isUpdated) return;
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

            onSet() {
                let selectedIndex = this.$refs.idGrid.onSelectedIndex();

                if ( !Array.isArray(selectedIndex)) {
                    selectedIndex = [selectedIndex];
                }
                if (this.selectedSet == "IN_TIME_ORG" || this.selectedSet == "OUT_TIME_ORG") {
                    if (this.setColumnValue >= 24 || this.setColumnValue < 0
                        || this.setColumnValueMM2 >= 60 || this.setColumnValueMM2 < 0
                        || this.setColumnValueMM1 >= 60 || this.setColumnValueMM1 < 0
                    ) {
                        this.showNotification("danger", this.$t("Please choose data set again :)"), '', 3000);
                    }
                    else {

                        for (let i = 0; i < selectedIndex.length; i++) {
                            let setValueHH = this.setColumnValue;
                            let setValueMM = Math.floor(Math.random()
                                * (this.setColumnValueMM2 - this.setColumnValueMM1 + 1)) + this.setColumnValueMM1;
                            this.$refs.idGrid.onSet(this.selectedSet
                                , (setValueHH + "").padStart(2, '0') + ":" + (setValueMM + "").padStart(2, '0')
                                , true
                                , selectedIndex[i]);
                            //console.log(setValueMM);
                        }
                    }
                }
                else {
                    let setValue = this.setColumnValue;
                    this.$refs.idGrid.onSet(this.selectedSet, setValue, true);
                }
            },



            setRowNum(value) {
                this.rowNum = value;
            },


          cellClassName(row, columnfield, value, rowdata) {
                if (rowdata.DAY_TYPE == "HOL" && columnfield == "WT") {
                    return "cellHol1020020";
                }else if (rowdata.DAY_TYPE == "SUN"&& columnfield == "WT") {
                    return "cellSun1020020";
                } else if (rowdata.CLOSE_YN =="Y" || rowdata.CLOSE_M_YN == 'Y') {
                    return "cellClose1020020";
                }
                return this.cellClassStatus(rowdata);
            },


            async onShowInfo(data) {
                this.workingDataRow = data;
                if (data.column.datafield === 'EMP_ID') {
                    let datas = data.data;

                    this.selectedEmpID = datas.EMP_ID;
                    this.selectedWorkDate = this._formatDateToSave(datas.WORK_DT);
                    this.$refs.emptime.dialogIsShow = true;
                }

            },
            async onShowInfoShift(data) {
                this.shift_text = this.wsList.find(x => x.PK == data.THR_WS_PK).TEXT;

            },
            async onShowrecords() {
                //try {
                //    await this.$nextTick(() => {
                //        let dataList = [...this.$refs.idGrid.getData()];
                //        this.recordWT = dataList.map(x => x.WT).reduce((prev, curr) => prev + curr, 0);
                //        this.recordOT = dataList.map(x => x.OT).reduce((prev, curr) => prev + curr, 0);
                //        this.recordNT = dataList.map(x => x.NT).reduce((prev, curr) => prev + curr, 0);
                //        this.recordNT2 = dataList.map(x => x.NOT1).reduce((prev, curr) => prev + curr, 0);
                //        this.recordNT3 = dataList.map(x => x.NOT2).reduce((prev, curr) => prev + curr, 0);
                //        this.recordAbs = dataList.map(x => x.H1).reduce((prev, curr) => prev + curr, 0);
                //    }, 2000);
                //} catch (e) {
                //    //console.log(this.$refs.idGrid);
                //    //console.log(e);
                //}
                const dso = {
                    type: 'control',
                    selpro: 'HR_SEL_1021021_ATT_SUM_NOCACHE',
                    para: [this.selectedOrg, this.selectedWg, this.selectedNation, this.selectedStatus,
                        this.selectedType, this.selectedDate, this.selectedFromDate, this.selectedToDate, this.selectedWs, this.searchText, this.user.TCO_COMPANY_PK]
                }
                const result = await this._dsoCall(dso, 'select', false)
                if (result) {
                    // debugger;
                    this.recordWT = parseFloat(result["WT"]).toFixed(2);
                    this.recordOT = parseFloat(result["OT"]).toFixed(2);
                    this.recordNT = parseFloat(result["NT"]).toFixed(2);
                    this.recordNT2 = parseFloat(result["NOT1"]).toFixed(2);
                    this.recordNT3 = parseFloat(result["NOT2"]).toFixed(2);
                    this.recordAbs = parseFloat(result["H1"]).toFixed(2);
                    this.recordT2WT = parseFloat(result["T2_WT"]).toFixed(2);
                    this.recordT2OT = parseFloat(result["T2_OT"]).toFixed(2);
                    this.recordT2NT = parseFloat(result["T2_NT"]).toFixed(2);
                    this.recordT2NT2 = parseFloat(result["T2_NOT1"]).toFixed(2);
                    this.recordT2NT3 = parseFloat(result["T2_NOT2"]).toFixed(2);
                }
            },
            async onReport() {
                let excel = [];
                let reportInfo = this.report1.find(x => x.CODE === this.selectedReport);
                let report_path = reportInfo.REPORT_PATH;
                let report_name = reportInfo.NAME + ".xlsx";
                let pa = [this.selectedOrg, this.selectedWg, this.selectedNation, this.selectedStatus,
                this.selectedType, this.selectedDate, this.selectedFromDate, this.selectedToDate, this.selectedWs, this.searchText, this.user.TCO_COMPANY_PK];
                //console.log(pa);
                var today = new Date();
                let reportHeader = {
                    USER_NAME: this.user.USER_NAME,
                    FROM_DT: this.selectedType == 1 ? this.convertdate(this.selectedDate) : this.convertdate(this.selectedFromDate),
                    TO_DT: this.selectedType == 1 ? this.convertdate(this.selectedDate) : this.convertdate(this.selectedToDate),
                    REPORT_DT: String(today.getDate()).padStart(2, '0') + '/' + String(today.getMonth() + 1).padStart(2, '0') + '/' + today.getFullYear()

                };
                switch (this.selectedReport) {
                    case "01"://working time
                        {
                            excel =
                                [
                                    {
                                        sheet: 1,
                                        insertRange: [
                                            { range: "A2:Z3", data: reportHeader },//header
                                        ],
                                        insertRows: [
                                            {
                                                startRow: 7
                                                , proc: "hr_rpt_1020020_wt_nocache"
                                                , params: pa
                                                , dateColumns: ["JOIN_DT"]
                                                , stringColumns: ["EMP_ID"],
                                                total:
                                                    [
                                                        {
                                                            column: null
                                                            , isDisplay: true
                                                            , type: "SUM"
                                                            , text: this.$t("Grand_Total:$[1] record(s)")
                                                            , isMerge: true
                                                            , isGrandTotal: true
                                                            , font: { size: 15, bold: true }
                                                            , merge: { from: 1, to: 9 }
                                                        },
                                                    ]
                                            }
                                        ],

                                    },
                                ];

                            break;
                        }
                    case "02"://incorrect time
                        {
                            excel =
                                [
                                    {
                                        sheet: 1,
                                        insertRange: [
                                            { range: "A2:Z3", data: reportHeader },//header
                                        ],
                                        insertRows: [
                                            {
                                                startRow: 7
                                                , proc: "hr_rpt_1020020_inc_nocache"
                                                , params: pa
                                                , dateColumns: ["JOIN_DT"]
                                                , stringColumns: ["EMP_ID"],
                                                total:
                                                    [
                                                        {
                                                            column: null
                                                            , isDisplay: true
                                                            , type: "SUM"
                                                            , text: this.$t("Grand_Total:$[1] record(s)")
                                                            , isMerge: true
                                                            , isGrandTotal: true
                                                            , font: { size: 15, bold: true }
                                                            , merge: { from: 1, to: 10 }
                                                        },
                                                    ]
                                            }
                                        ],

                                    },
                                ];

                            break;
                        }
                    case "03"://absence time
                        {
                            excel =
                                [
                                    {
                                        sheet: 1,
                                        insertRange: [
                                            { range: "A2:Z3", data: reportHeader },//header
                                        ],
                                        insertRows: [
                                            {
                                                startRow: 7
                                                , proc: "hr_rpt_1020020_abs_nocache"
                                                , params: pa
                                                , dateColumns: ["JOIN_DT", "ABSENCE_DT"]
                                                , stringColumns: ["EMP_ID"],
                                                total:
                                                    [
                                                        {
                                                            column: null
                                                            , isDisplay: true
                                                            , type: "SUM"
                                                            , text: this.$t("Grand_Total:$[1] record(s)")
                                                            , isMerge: true
                                                            , isGrandTotal: true
                                                            , font: { size: 15, bold: true }
                                                            , merge: { from: 1, to: 9 }
                                                        },
                                                    ]
                                            }
                                        ],

                                    },
                                ];

                            break;
                        }
                    default: report_path = ""; break;
                }


                const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params: { template: report_path, excel: JSON.stringify(excel) } });

                if (res && res.size > 0) {
                    this._ExcelSaveAs(res, report_name);
                } else {
                    this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
                }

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
    .cellClose1020020 {
        background-color: #f8dcdcc9 !important;
    }


</style>