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
                        <BaseSelect :outlined="true"   item-value="CODE" item-text="NAME" :label="$t('set_data')" :lstData="ynList" v-model="setColumnValue" > </BaseSelect>
                    </v-col>

                    <v-col cols="12" lg="2" class='px-2'>
                        <v-row no-gutters>
                            <BaseButton btn_type="icon"
                                icon_type="set"
                                :btn_text="$t('set')"
                                @onclick="onSet" v-show="selectedSet!='ALL'" />
                        </v-row>
                    </v-col>
                    <v-col cols="12" lg="3" class='text--right'>
                        <v-row no-gutters>
                             <v-col cols="12" lg="1" class=''>
                                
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
                <v-row align="center">
                    <v-col cols="12">
                        <BaseGridView ref='idGrid' :headertype="1"
                                      :height="limitHeight"
                                      :header="headerATT"
                                      :editable="true"
                                      :selectionMode="'singlerow'"
                                      :showaggregates="true" :showstatusbar="true"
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
            selectedSet: null,

            setList: [],
            wsList: [],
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
            selectedABS2: 'ALL',

            workingDataRow: '',
            parentCode: '',
            params: [],
            report1: [],
            selectedReport: '',
            ynList:[],

            dso: {
				type: 'grid',
				selpro: 'hr_sel_1021070_att_confirm',
				updpro: 'hr_upd_1021070_att_confirm',
				elname: [
					"_rowstatus", 'THR_EMP_PK', 'WORK_DT', 'CONFIRM'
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

            async prepareCommonData() {
                this.orgList = await this._getOrgByUser(this.user.PK);
                this.typeList = [
                    { CODE: 1, NAME: this.$t("date") },
                    { CODE: 3, NAME: this.$t("month") },
                    { CODE: 2, NAME: this.$t("period") },
                ];
                this.setList = [
                    { CODE: "CONFIRM", NAME: this.$t("confirm") },
                ];

                this.tempColumns = ["TEMP_IN1", "TEMP_OUT1", "TEMP_IN2", "TEMP_OUT2", "TEMP_WT", "TEMP_OT", "TEMP_NT", "TEMP_NT2", "TEMP_NT3", "TEMP_HT"];
                this.dateColumns = ["N1", "DATE_IN", "N2", "DATE_OUT"];
                this.absenceColumns = ["ABSENCE_TYPE_1", "H1", "ABSENCE_TYPE_2", "H2"];
                this.rateColumns = ["WORK_TIME_RATE", "OT_RATE", "NT_RATE", "NOT1_RATE", "NOT2_RATE"];

                this.ynList = [
                    {CODE: 'Y', NAME: this.$t('yes')},
                    {CODE: 'N', NAME: this.$t('no')},
                ]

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
                        { title: ("thr_ws_pk"), field: "THR_WS_PK", editable: false, type: "list", datasource: { KEY: 'PK', VALUE: 'TEXT', data: this.wsList }, width: 50 },
                        { title: ("work_dt"), field: "WORK_DT", editable: false, type: "date" },

                        { title: ("n1"), field: "N1", editable: false, type: "boolean", width: 50, visible: false },
                        { title: ("date_in"), field: "DATE_IN", editable: false, type: "date", width: 100, visible: false  },
                        { title: ("in_time"), field: "IN_TIME", editable: false, type: "time", width: 100 },
                        { title: ("n2"), field: "N2", editable: false, type: "boolean", width: 50, visible: false },
                        { title: ("date_out"), field: "DATE_OUT", editable: false, type: "date", width: 100, visible: false  },
                        { title: ("out_time"), field: "OUT_TIME", editable: false, type: "time", width: 100 },

                        
                        //{ title: ("absence_type_2"), field: "ABSENCE_TYPE_2", editable: false, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.absList }, width: 150, visible:false },
                        //{ title: ("h2"), field: "H2", editable: false, type: "number", width: 50, visible:false },

                        { title: ("ale"), field: "ALE", editable: false, type: "", width: 50, format: "###,###,###.##" },
                        { title: ("temp_out1"), field: "TEMP_OUT1", editable: false, type: "time", width: 100, visible: false },
                        { title: ("temp_in1"), field: "TEMP_IN1", editable: false, type: "time", width: 100, visible: false },
                        { title: ("temp_out2"), field: "TEMP_OUT2", editable: false, type: "time", width: 100, visible: false },
                        { title: ("temp_in2"), field: "TEMP_IN2", editable: false, type: "time", width: 100, visible: false },
                        { title: ("temp_wt"), field: "TEMP_WT", editable: false, type: "number", width: 100, visible: false, format: "###,###,###.##" },
                        { title: ("temp_ot"), field: "TEMP_OT", editable: false, type: "number", width: 100, visible: false, format: "###,###,###.##" },
                        { title: ("temp_nt"), field: "TEMP_NT", editable: false, type: "number", width: 100, visible: false, format: "###,###,###.##" },
                        { title: ("temp_nt2"), field: "TEMP_NT2", editable: false, type: "number", width: 100, visible: false, format: "###,###,###.##" },
                        { title: ("temp_nt3"), field: "TEMP_NT3", editable: false, type: "number", width: 100, visible: false, format: "###,###,###.##" },
                        //{ title: ("temp_ht"), field: "TEMP_HT", editable: false, type: "number", width: 100, visible:false },


                        { title: ("wt"), field: "WT", editable: false, type: "number", width: 50, format: "###,###,###.##", cellclassname: this.cellClassName, format: "###,###,###.##", summaryType:'sum' },
                        { title: ("work_time_rate"), field: "WORK_TIME_RATE", editable: false, type: "number", width: 150, visible: false },
                        { title: ("ot"), field: "OT", editable: false, type: "number", width: 50, format: "###,###,###.##" , summaryType:'sum' },
                        { title: ("ot_rate"), field: "OT_RATE", editable: false, type: "number", width: 100, visible: false },
                        { title: ("nt"), field: "NT", editable: false, type: "number", width: 50, format: "###,###,###.##", summaryType:'sum'  },
                        { title: ("nt_rate"), field: "NT_RATE", editable: false, type: "number", width: 100, visible: false },
                        { title: ("nt2"), field: "NOT1", editable: false, type: "number", width: 50, format: "###,###,###.##", summaryType:'sum'  },
                        { title: ("nt2_rate"), field: "NOT1_RATE", editable: false, type: "number", width: 100, visible: false },
                        { title: ("nt3"), field: "NOT2", editable: false, type: "number", width: 50, format: "###,###,###.##", summaryType:'sum'  },
                        { title: ("nt3_rate"), field: "NOT2_RATE", editable: false, type: "number", width: 100, visible: false },
                        //{ title: ("ht"), field: "HT", editable: false, type: "number", width: 50 },
                        { title: ("absence_type_1"), field: "ABSENCE_TYPE_1", editable: false, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.absList }, width: 150, visible: true },
                        { title: ("h1"), field: "H1", editable: false, type: "number", width: 50, visible: true , format: "###,###,###.#"},

                        { title: ("note"), field: "NOTE_ATT", editable: false, type: "", width: 150 },
                        { title: ("mod_case"), field: "MOD_CASE", editable: false, type: "", width: 100 },
                        { title: ("confirm"), field: "CONFIRM", editable: true, type: "boolean", width: 100 },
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
                let pa = [this.selectedOrg, this.selectedWg, this.selectedNation, this.selectedStatus, this.selectedType, this.selectedDate, this.selectedFromDate, this.selectedToDate, this.selectedWs, this.searchText, this.user.TCO_COMPANY_PK, this.selectedReport];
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

                let setValue = this.setColumnValue;
                this.$refs.idGrid.onSet(this.selectedSet, setValue, true);
            },

            async onReport() {
                let reportInfo = this.report1.find(x => x.CODE === this.selectedReport);
                await this.print(this, reportInfo);
            },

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