<template>
    <v-container fluid class="px-0 pt-0 font-weight-bold"  v-resize="onResize">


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
                    <!--
                    <v-col cols="12" lg="2" class='px-1'>
                      <v-select dense cache-items hide-details outlined
                                item-value="CODE"
                                item-text="NAME"
                                :label="$t('set')"
                                :items="setList"
                                v-model="selectedSet">
                      </v-select>
                    </v-col>

                    <v-col cols="12" lg="1" class='px-1'>
                      <v-text-field clearable dense hide-details outlined
                                    :label="$t(this.selectedSet=='1'?'HH':this.selectedSet==2?'HH':'TIME')"
                                    v-model="setHH">
                      </v-text-field>
                    </v-col>

                    <v-col cols="12" lg="1" class='px-1'>
                      <v-text-field clearable dense hide-details outlined
                                    :label="$t('mm')"
                                    v-model="setMM" v-if="this.selectedSet==2||this.selectedSet==1">
                      </v-text-field>
                    </v-col>

                    <v-col cols="12" lg="1" class='px-1'>
                      <v-text-field clearable dense hide-details outlined
                                    :label="$t('mm')"
                                    v-model="setMM2" v-if="this.selectedSet==2||this.selectedSet==1">
                      </v-text-field>
                    </v-col>
                    -->

                    <v-col cols="12" lg="3" class='px-1'>
                        <v-row>
                            <!--
                             <v-col cols="12" lg="1" class='px-1'>
                               <v-tooltip top>
                                 <template v-slot:activator="{ on, attrs }">
                                   <v-btn icon tile color="#375875" large v-bind="attrs" v-on="on" @click=''>
                                     <v-icon large>mdi-arrow-down-box</v-icon>
                                   </v-btn>
                                 </template>
                                 <span>{{$t('set')}}</span>
                               </v-tooltip>
                             </v-col>
                            -->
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
                    <v-col cols="12" lg="2" class='px-1 pr-1' v-if="selectedSet==='APPROVE_YN'">
                        <BaseCheckbox v-model="setColumnValueApp"  true-value="Y" false-value="N" />
                    </v-col>
                    <v-col cols="12" lg="2" class='px-1 pr-1' v-else-if="selectedSet === 'NOTE_ATT' || selectedSet === 'APPROVE_NOTE'" >
                        <BaseInput :outlined="true" 
                                   :clearable="true"
                                   :label="$t('note')"
                                   v-model="setColumnValueNote"
                                   ></BaseInput>
                    </v-col>
                    <v-col cols="12" lg="2" class='px-1 pr-1' v-else-if="selectedSet!='ALL' && selectedSet != 'APPROVE_YN' && selectedSet != 'NOTE_ATT' && selectedSet != 'APPROVE_NOTE'">
                        <BaseInput :outlined="true" :number="true"
                                   :clearable="true"
                                   :label="$t('Hours')"
                                   v-model="setColumnValue"
                                   ></BaseInput>
                       
                    </v-col>
                    <v-col cols="12" lg="2" class='px-1 pr-1' v-else >
                        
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
                    <v-col lg="6"></v-col>
                    <v-col lg="6" class="text-right pr-2">
                        <span style="color: red !important; font-weight: 800; font-size: 13px"> {{ `${shift_text}` }} </span>        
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
                                      @cellClickData="onShowInfoShift"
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
    import Swal from 'sweetalert2/dist/sweetalert2.js';
    import 'sweetalert2/src/sweetalert2.scss';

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
            selectedNation: '',
            selectedWg: '',
            selectedWs: '',
            selectedOrg: null,

            selectedDate: '',

            isInProcessing: false,
            showTemp: false,
            showDate: false,
            showRate: false,

            tempColumns: [],
            dateColumns: [],
            absenceColumns: [],
            rateColumns: [],

            selectedEmpID:null,
            selectedWorkDate: null,
            approveYN: null,
            hrLevelSecurity: [],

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
            setColumnValueApp: '',
            setColumnValueNote: '',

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
            companyList:[],
            dso: {
				type: 'grid',
				selpro: 'hr_sel_1021020_att_abs',
				updpro: 'hr_upd_1021020_att_abs',
				elname: [
					"_rowstatus", 'PK', 'THR_EMP_PK', 'THR_WS_PK', 'DATE_IN', 'IN_TIME', 'DATE_OUT', 'OUT_TIME', 'WORK_DT'
					, 'WT', 'OT', 'NT', 'NOT1', 'NOT2', 'HT', 'ABSENCE_TYPE_1', 'H1', 'ABSENCE_TYPE_2', 'H2', 'ABSENCE_PK', 'ABSENCE_PK2'
					, 'NOTE_ATT', 'TEMP_IN1', 'TEMP_OUT1', 'TEMP_IN2', 'TEMP_OUT2', 'TEMP_WT', 'TEMP_OT', 'TEMP_NT', 'TEMP_NT2', 'TEMP_NT3', 'TEMP_HT', 'APPROVE_YN'
					, 'THR_WORK_TIME_PK', 'APPROVE_NOTE', 'DAY_TYPE'
                    , 'WORK_TIME_RATE', 'OT_RATE', 'NT_RATE', 'NOT1_RATE', 'NOT2_RATE'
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
            let reportjs = require("./js/1021020.js");
            if(!!reportjs) {
                Object.assign(this, reportjs.default);
            }
            this.createHeader();
            this.getCompany();
            this.prepareCommonData();
            //this.selectedCompany = this.user.TCO_COMPANY_PK;
        },
        watch: {
            showTemp(value) {
                this.$refs.idGrid.setColumnsHidden(this.tempColumns, !value);
            },
            showDate(value) {
                this.$refs.idGrid.setColumnsHidden(this.dateColumns, !value);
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
            async getCompany() {
                this.companyList = await this._getCompanyByUser(this.user.PK);
            },
            
            async prepareCommonData() {
                this.orgList = await this._getOrgByUser(this.user.PK);
                this.hrLevelSecurity = await this._getHRLevel(this.user.PK);
                this.approveYN = this.hrLevelSecurity[0].APPROVE_YN;

                this.typeList = [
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
                    { CODE: "NOTE_ATT", NAME: this.$t("note") },
                ];

                this.setList.unshift({ CODE: "ALL", NAME: this.$t("choose...") });
                if (this.approveYN == "Y") {
                    this.setList.push({ CODE: "APPROVE_YN", NAME: this.$t('approve_yn')});
                    this.setList.push({ CODE: "APPROVE_NOTE", NAME: this.$t('approve_note')});
                }
                

                this.lstStatus2 =
                {
                    "ABSENCE_TYPE_1": 2,
                    "ABSENCE_TYPE_2": 2,
                    "H1": 2,
                    "H2": 2,
                    "THR_WS_PK": 1,
                    "DATE_IN": 1,
                    "IN_TIME": 1,
                    "DATE_OUT": 1,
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
                    "APPROVE_YN": 1
                }
                    ;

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
                    
                    
                    this.wsListGrid = [...this.wsList];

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

                    await this.createHeader();
                    
                    //console.log(this.wsListGrid);
                }
            },

            async createHeader() {
                this.headerATT = [
                        { title: ("org_nm"), field: "ORG_NM", editable: false, type: "", width: 150, fixed: true , cellclassname: this.cellClassName},
                        { title: ("wg_nm"), field: "WG_NM", editable: false, type: "", width: 150, fixed: true, cellclassname: this.cellClassName },
                        { title: ("emp_id"), field: "EMP_ID", editable: false, type: "", width: 100, fixed: true , cellclassname: this.cellClassName},
                        { title: ("full_name"), field: "FULL_NAME", editable: false, type: "", width: 150, cellclassname: this.cellClassName },
                        { title: ("thr_ws_pk"), field: "THR_WS_PK", editable: true, type: "list", datasource: { KEY: 'PK', VALUE: 'SHIFT', data: this.wsListGrid }, width: 50, cellclassname: this.cellClassName },
                        { title: ("work_dt"), field: "WORK_DT", editable: false, type: "date", cellclassname: this.cellClassName },

                        { title: ("n1"), field: "N1", editable: true, type: "boolean", width: 50, visible: false, cellclassname: this.cellClassName },
                        { title: ("date_in"), field: "DATE_IN", editable: false, type: "date", width: 100, visible: false, cellclassname: this.cellClassName  },
                        { title: ("in_time"), field: "IN_TIME", editable: true, type: "time", width: 100, cellclassname: this.cellClassName },
                        { title: ("n2"), field: "N2", editable: true, type: "boolean", width: 50, visible: false, cellclassname: this.cellClassName },
                        { title: ("date_out"), field: "DATE_OUT", editable: false, type: "date", width: 100, visible: false, cellclassname: this.cellClassName  },
                        { title: ("out_time"), field: "OUT_TIME", editable: true, type: "time", width: 100, cellclassname: this.cellClassName },

                        
                        //{ title: ("absence_type_2"), field: "ABSENCE_TYPE_2", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.absList }, width: 150, visible:false },
                        //{ title: ("h2"), field: "H2", editable: true, type: "number", width: 50, visible:false },

                        
                        { title: ("temp_out1"), field: "TEMP_OUT1", editable: true, type: "time", width: 100, visible: false, cellclassname: this.cellClassName },
                        { title: ("temp_in1"), field: "TEMP_IN1", editable: true, type: "time", width: 100, visible: false, cellclassname: this.cellClassName },
                        { title: ("temp_out2"), field: "TEMP_OUT2", editable: true, type: "time", width: 100, visible: false, cellclassname: this.cellClassName },
                        { title: ("temp_in2"), field: "TEMP_IN2", editable: true, type: "time", width: 100, visible: false, cellclassname: this.cellClassName },
                        { title: ("temp_wt"), field: "TEMP_WT", editable: true, type: "number", width: 100, visible: false, format: "###,###,###.##", cellclassname: this.cellClassName },
                        { title: ("temp_ot"), field: "TEMP_OT", editable: true, type: "number", width: 100, visible: false, format: "###,###,###.##", cellclassname: this.cellClassName },
                        { title: ("temp_nt"), field: "TEMP_NT", editable: true, type: "number", width: 100, visible: false, format: "###,###,###.##", cellclassname: this.cellClassName },
                        { title: ("temp_nt2"), field: "TEMP_NT2", editable: true, type: "number", width: 100, visible: false, format: "###,###,###.##", cellclassname: this.cellClassName },
                        { title: ("temp_nt3"), field: "TEMP_NT3", editable: true, type: "number", width: 100, visible: false, format: "###,###,###.##", cellclassname: this.cellClassName },
                        //{ title: ("temp_ht"), field: "TEMP_HT", editable: true, type: "number", width: 100, visible:false },


                        { title: ("wt"), field: "WT", editable: true, type: "number", width: 50, format: "###,###,###.##", cellclassname: this.cellClassName, format: "###,###,###.##", summaryType:'sum' },
                        { title: ("work_time_rate"), field: "WORK_TIME_RATE", editable: true, type: "number", width: 150, visible: false, cellclassname: this.cellClassName },
                        { title: ("ot"), field: "OT", editable: true, type: "number", width: 50, format: "###,###,###.##" , summaryType:'sum', cellclassname: this.cellClassName },
                        { title: ("ot_rate"), field: "OT_RATE", editable: true, type: "number", width: 100, visible: false , cellclassname: this.cellClassName},
                        { title: ("nt"), field: "NT", editable: true, type: "number", width: 50, format: "###,###,###.##", summaryType:'sum', cellclassname: this.cellClassName  },
                        { title: ("nt_rate"), field: "NT_RATE", editable: true, type: "number", width: 100, visible: false, cellclassname: this.cellClassName },
                        { title: ("nt2"), field: "NOT1", editable: true, type: "number", width: 50, format: "###,###,###.##", summaryType:'sum', cellclassname: this.cellClassName  },
                        { title: ("nt2_rate"), field: "NOT1_RATE", editable: true, type: "number", width: 100, visible: false, cellclassname: this.cellClassName },
                        { title: ("nt3"), field: "NOT2", editable: true, type: "number", width: 50, format: "###,###,###.##", summaryType:'sum', cellclassname: this.cellClassName  },
                        { title: ("nt3_rate"), field: "NOT2_RATE", editable: true, type: "number", width: 100, visible: false , cellclassname: this.cellClassName},
                        //{ title: ("ht"), field: "HT", editable: false, type: "number", width: 50 },
                        { title: ("absence_type_1"), field: "ABSENCE_TYPE_1", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.absList }, width: 150, visible: true, cellclassname: this.cellClassName },
                        { title: ("h1"), field: "H1", editable: true, type: "number", width: 50, visible: true , format: "###,###,###.##" , cellclassname: this.cellClassName},
                        { title: ("ale"), field: "ALE", editable: false, type: "", width: 50, format: "###,###,###.##", cellclassname: this.cellClassName },
                        { title: ("note"), field: "NOTE_ATT", editable: true, type: "", width: 150, cellclassname: this.cellClassName },
                        { title: ("mod_case"), field: "MOD_CASE", editable: false, type: "", width: 100, cellclassname: this.cellClassName },
                        

                    ];

                    if (this.approveYN === "Y") {
                        this.headerATT.push({ title: ("approved_yn"), field: "APPROVE_YN", editable: true, type: "boolean", width: 100, cellclassname: this.cellClassName });
                        this.headerATT.push({ title: ("approve_note"), field: "APPROVE_NOTE", editable: true, type: "", width: 100, cellclassname: this.cellClassName });
                    }
                
                    //await this.prepareCommonData();
            },



            callbackGridDialog(data) {
                // this.$refs.idGrid.changeValue(data === null || data === undefined ? '' : data.CODE, this.workingDataRow.column.dataField, this.workingDataRow.data.PK, true);
            },

            getParameter(){
                let pa = [this.selectedOrg, this.selectedWg, this.selectedNation, this.selectedStatus, this.selectedType, this.selectedDate, this.selectedFromDate, this.selectedToDate, this.selectedWs, this.searchText, this.user.TCO_COMPANY_PK, this.selectedReport];
                return pa;
            },

            async onSearch() {
                this.dso.para = this.getParameter();
                this.$refs.idGrid.onSearch(this.dso, false);
            },

            async onDelete() {
                let promise = Swal.fire({
                    icon: 'question',
                    title: this.$t(`do_you_want_to_delete`) ,
                    showCancelButton: true,
                    confirmButtonText: this.$t("yes"),
                    cancelButtonText: this.$t("no")
                }).then((result) => {
                    if (result.isConfirmed) {
                        this.dso.para = this.getParameter();
                        this.$refs.idGrid.onDelete(this.dso);
                    } 
                });

                await promise;
                
            },

            callbackTime({setIn, setOut}) {
                if(setIn) {
                    this.$refs.idGrid.onSet("DATE_IN", setIn.WORK_DT, true, this.workingDataRow.row );
                    this.$refs.idGrid.onSet("IN_TIME", setIn.TIME, true, this.workingDataRow.row );
                    this.$refs.idGrid.onSet("WT", null, true, this.workingDataRow.row );
                }

                if(setOut) {
                    this.$refs.idGrid.onSet("DATE_OUT", setOut.WORK_DT, true, this.workingDataRow.row );
                    this.$refs.idGrid.onSet("OUT_TIME", setOut.TIME, true, this.workingDataRow.row );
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
                //console.log(dateNext);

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

                let save = Swal.fire({
                    icon: 'question',
                    title: this.$t(`do_you_want_to_save`) ,
                    showCancelButton: true,
                    confirmButtonText: this.$t("yes"),
                    cancelButtonText: this.$t("no")
                }).then((result) => {
                    if (result.isConfirmed) {
                    this.dso.para = this.getParameter();
                    this.$refs.idGrid.onSave(this.dso);
                    } 
                });

                await save;
            },

            setRowNum(value) {
                this.rowNum = value;
            },


            cellClassName(row, columnfield, value, rowdata) {
                if (rowdata.DAY_TYPE == "HOL" && columnfield == "WT") {
                    return "cellHol1020020";
                }else  if ((rowdata.DAY_TYPE + "").includes("SUN") && columnfield == "WT") {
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
                        /*let control = this.$refs.idGrid.getControl();
                        control.beginupdate();
                        for (let i = 0; i < selectedIndex.length; i++) {
                            let setValueHH = this.setColumnValue;
                            let setValueMM = Math.floor(Math.random() * (this.setColumnValueMM2 - this.setColumnValueMM1 + 1)) + this.setColumnValueMM1;
                            control.setcellvalue(selectedIndex[i],this.selectedSet , (setValueHH + "").padStart(2, '0') + ":" + (setValueMM + "").padStart(2, '0') );
                            control.setcellvalue(selectedIndex[i],"_rowstatus" , 'u' );
                        }
                        control.endupdate();
                        */
                        for (let i = 0; i < selectedIndex.length; i++) {
                            let setValueHH = this.setColumnValue;
                            let setValueMM = Math.floor(Math.random() * (this.setColumnValueMM2 - this.setColumnValueMM1 + 1)) + this.setColumnValueMM1;
                            this.$refs.idGrid.onSet(this.selectedSet , (setValueHH + "").padStart(2, '0') + ":" + (setValueMM + "").padStart(2, '0')  , true , selectedIndex[i]);
                        }
                    }
                }
                else if (this.selectedSet == "APPROVE_YN") {
                    let setValue = this.setColumnValueApp;
                    this.$refs.idGrid.onSet(this.selectedSet, setValue, true);
                }
                else if (this.selectedSet == "NOTE_ATT" || this.selectedSet == "APPROVE_NOTE") {
                    let setValue = this.setColumnValueNote;
                    this.$refs.idGrid.onSet(this.selectedSet, setValue, true);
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
            },

            async onShowInfoShift(data) {
                this.shift_text = this.wsList.find(x => x.PK == data.THR_WS_PK).TEXT;
            },

        }


    }
</script>
<style>
    .cellHol1020020 {
        background-color: #eb8c34 ;
    }

    .cellSun1020020 {
        background-color: #3bb7ff ;
    }

    .cellClose1020020 {
        background-color: #f8dcdcc9 ;
    }
</style>