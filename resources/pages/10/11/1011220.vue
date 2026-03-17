<template>
    <v-container fluid class="px-0 pt-0 font-weight-bold">
        <BaseTabs>
            <BaseTab :name="$t('management')" >
                <v-row no-gutters>
                    <v-col cols='12'>
                        <v-card outlined tile v-resize="onResize">
                            <v-row align="center" class="px-2">
                                <hr-basic-filter :buttons='button1'
                                                @onsearch="onSearch"
                                                @onsave="onSave"
                                                @ondelete="onDelete"
                                                :reports="report1"
                                                @onReport="onReport1"></hr-basic-filter>
                            </v-row>
                            <v-row class="px-4 py-1" justify="center" align="center">
                                <v-col cols="12" lg="3" class="px-0 py-1">
                                    <v-row no-gutters>
                                        <v-col cols="12" lg="6" class="px-1 ">
                                            <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('LEVEL')" :lstData="levelList" v-model="selectedLevel"> </BaseSelect>
                                        </v-col>
                                        <v-col cols="12" lg="6" class="px-1 ">
                                            <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('TREAT_DISC')" :lstData="treatList" v-model="selectedTreat"> </BaseSelect>
                                        </v-col>
                                    </v-row>
                                </v-col>

                                <v-col cols="12" lg="3" class="px-0 py-1">
                                    <v-row no-gutters>
                                        <v-col cols="12" lg="6" class="px-1 ">
                                            <BaseDatePicker null v-model="selectedFromDate" outlined :label="$t('from_dt')" class="px-0"></BaseDatePicker>
                                        </v-col>
                                        <v-col cols="12" lg="6" class="px-1 ">
                                            <BaseDatePicker null v-model="selectedToDate" outlined :label="$t('to_dt')" class="px-0"></BaseDatePicker>
                                        </v-col>
                                    </v-row>
                                </v-col>

                                <v-col cols="12" lg="3" class="px-0 py-1">
                                    <v-row no-gutters justify="center" align="center">
                                        <v-col cols="12" lg="6" class="px-1 ">
                                            <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('set_data')" :lstData="setColumnList" v-model="selectedSetColumn"> </BaseSelect>
                                        </v-col>
                                        <v-col cols="12" lg="3" class="px-1 ">
                                            <v-checkbox large v-model="setColumnValue" value="Y" hide-details></v-checkbox>
                                        </v-col>
                                        <v-col cols="12" lg="3" class="px-1 ">
                                            <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" @onclick="onSet" v-bind:disabled.sync="isProcessing" />
                                        </v-col>
                                    </v-row>
                                </v-col>
                                <v-col cols="12" lg="3" class="px-0 py-1">
                                    <v-row no-gutters>
                                    </v-row>
                                </v-col>
                            </v-row>

                            <v-row align="center" no-gutters>
                                <v-col cols="12">
                                    <v-card outlined tile>
                                        <!-- <hr-grid ref='idGrid'
                                                :editable="true" :multiselect='true'
                                                :gridfilter='false' :height="limitHeight" @cellClick="selectedEmp"
                                                :header="limitHeight"
                                                :menu_context="true">
                                        </hr-grid> -->
                                        <BaseGridView :headertype="1" ref='idGrid' 
                                        :height="limitHeight" :header="header1" :editable="true" @cellClick="selectedEmp" :menu_context="true"
                                        ></BaseGridView>
                                    </v-card>
                                </v-col>
                            </v-row>
                        </v-card>
                    </v-col>
                </v-row>
            </BaseTab>
            <BaseTab :name="$t('history')" >
                <v-row no-gutters>
                    <v-col cols='12'>
                        <v-card outlined tile v-resize="onResize" >
                            <v-row align="center" class="px-2">
                                <hr-basic-filter :buttons='button2'
                                                @onsearch="onSearch2"
                                                :reports="report2"
                                                @onReport="onReport2"></hr-basic-filter>
                            </v-row>
                            <v-row class="px-4 py-1" justify="center" align="center">
                                <v-col cols="12" lg="3" class="px-0 py-1">
                                    <v-row no-gutters>
                                        <v-col cols="12" lg="6" class="px-1 ">
                                            <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('LEVEL')" :lstData="levelList2" v-model="selectedLevel2"> </BaseSelect>
                                        </v-col>
                                        <v-col cols="12" lg="6" class="px-1 ">
                                            <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('TREAT_DISC')" :lstData="treatList2" v-model="selectedTreat2"> </BaseSelect>
                                        </v-col>
                                    </v-row>
                                </v-col>

                                <v-col cols="12" lg="3" class="px-0 py-1">
                                    <v-row no-gutters>
                                        <v-col cols="12" lg="6" class="px-1 ">
                                            <BaseDatePicker null v-model="selectedFromDate2" outlined :label="$t('from_dt')" class="px-0"></BaseDatePicker>
                                        </v-col>
                                        <v-col cols="12" lg="6" class="px-1 ">
                                            <BaseDatePicker null v-model="selectedToDate2" outlined :label="$t('to_dt')" class="px-0"></BaseDatePicker>
                                        </v-col>
                                    </v-row>
                                </v-col>

                                <v-col cols="12" lg="3" class="px-0 py-1"></v-col>
                                <v-col cols="12" lg="3" class="px-0 py-1"></v-col>
                            </v-row>
                            <v-row align="center" no-gutters>
                                <v-col cols="12">
                                    <v-card outlined tile>
                                        <BaseGridView :headertype="1" ref='idGrid2' 
                                        :height="limitHeight" :header="header2" :editable="true" :menu_context="true"
                                        ></BaseGridView>
                                    </v-card>
                                </v-col>
                            </v-row>
                        </v-card>
                    </v-col>
                </v-row>
             </BaseTab>
        </BaseTabs> 
    </v-container>
</template>






<script>


    import HRBasicGrid from '@/components/part/10/controls/hr_grid.vue';
    import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';
    import DatePicker from '@/components/control/DatePicker';
    import moment from "moment";
    export default {
        layout: 'default',
        middleware: 'user',

        components: {
            'hr-grid': HRBasicGrid,
            'hr-basic-filter': HRBasicFilter,
            'date-picker': DatePicker,

        },

        data: () => ({
            selectedTab: undefined,
            selectedFromDate: '',
            selectedToDate: '',
            selectedFromDate2: '',
            selectedToDate2: '',

            levelList: [],
            levelGrid: [],
            selectedLevel: 'ALL',

            levelList2: [],
            levelGrid2: [],
            selectedLevel2: 'ALL',

            treatList: [],
            treatGrid: [],
            selectedTreat: 'ALL',

            treatList2: [],
            treatGrid2: [],
            selectedTreat2: 'ALL',


            selectedSetColumn: 'CREATE_NEW',
            setColumnValue: '',

            report1: [],
            report2: [],

            companyList: [],
            header1: [],
            header2: [],
            button1: ['search', 'save', 'delete', 'export'],
            button2: ['search'],
        }),

        watch: {
            selectedSetColumn(value) {
                if (value) {
                    this.setColumnValue = "";
                }
            }
        },

        created() {
            this.selectedCompany = this.user.TCO_COMPANY_PK;
            this.createHeader();
        },

        computed:
        {
            user: function () {
                return this.$store.getters["auth/user"];
            },
            limitHeight() { return this.windowHeight - 300 },

            setColumnList() {
                return [
                    { CODE: 'CREATE_NEW', NAME: this.$t('create_new') },
                ]
            },
        },

        filters: {
            formatOrg(value, orgList) {
                let text = ''
                const found = orgList.find(item => item.PK === value)
                if (found) {
                    text = found.TEXT.replace(/\./g, '')
                }
                return text
            }
        },

        methods: {

            async prepareCommonData() {

                let parentCodes = ["HR0025", "HR0149"];
                let listCommonCode = await this._getCommonCode2(parentCodes, this.user.TCO_COMPANY_PK);

                this.levelGrid = listCommonCode[0];
                this.levelGrid2 = listCommonCode[0];
                this.levelList = JSON.parse(JSON.stringify(this.levelGrid));
                this.levelList2 = JSON.parse(JSON.stringify(this.levelGrid2));
                this.levelList.unshift({ CODE: 'ALL', NAME: this.$t("select_all") });
                this.levelList2.unshift({ CODE: 'ALL', NAME: this.$t("select_all") });

                this.treatGrid = listCommonCode[1];
                this.treatGrid2 = listCommonCode[1];
                this.treatList = JSON.parse(JSON.stringify(this.treatGrid));
                this.treatList2 = JSON.parse(JSON.stringify(this.treatGrid2));
                this.treatList.unshift({ CODE: 'ALL', NAME: this.$t("select_all") });
                this.treatList2.unshift({ CODE: 'ALL', NAME: this.$t("select_all") });

                this.report1 = await this._getReportList('1011220', 'MANAGEMENT', this.user.TCO_COMPANY_PK);
                this.report2 = await this._getReportList('1011220', 'HISTORY', this.user.TCO_COMPANY_PK);
            },

            async selectedEmp(data) {
                if (data) {
                    //console.log(data);
                    if (data.CREATE_NEW == "Y" && !data.checkCreate) {
                        this.$refs.idGrid.changeValue(null, "DIS_DT", data.PK, true);
                        this.$refs.idGrid.changeValue(null, "DIS_LEVEL", data.PK, true);
                        this.$refs.idGrid.changeValue(null, "TREAT_DISC", data.PK, true);
                        this.$refs.idGrid.changeValue(null, "REASON", data.PK, true);
                        this.$refs.idGrid.changeValue(null, "PERIOD", data.PK, true);
                        this.$refs.idGrid.changeValue(null, "START_DT", data.PK, true);
                        this.$refs.idGrid.changeValue(null, "END_DT", data.PK, true);
                        this.$refs.idGrid.changeValue(null, "TIMES", data.PK, true);
                        this.$refs.idGrid.changeValue(null, "REMARK", data.PK, true);
                        data.checkCreate = true;
                    }

                }
            },
            async createHeader() {
                await this.prepareCommonData();
                this.header1 = [
                    { title: ("org_nm"), field: "ORG_NM", type: "", width: 150, fixed: true },
                    { title: ("emp_id"), field: "EMP_ID", type: "", width: 100, fixed: true },
                    { title: ("full_name"), field: "FULL_NAME", type: "", width: 150, fixed: true },
                    { title: ("create_new"), field: "CREATE_NEW", type: "boolean", editable: true, fixed: true },
                    { title: ("date"), field: "DIS_DT", type: "date", editable: true, width: 100 },
                    { title: ("level"), field: "DIS_LEVEL", type: "list", editable: true, datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.levelGrid }, width: 150 },
                    { title: ("treat_disc"), field: "TREAT_DISC", type: "list", editable: true, datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.treatGrid }, width: 150 },
                    { title: ("reason"), field: "REASON", editable: true, type: "", width: 150 },
                    { title: ("period"), field: "PERIOD", editable: false, type: "", width: 150 },
                    { title: ("start_date"), field: "START_DT", type: "date", editable: true, width: 100 },
                    { title: ("end_date"), field: "END_DT", type: "date", editable: false, width: 100 },
                    { title: ("times"), field: "TIMES", editable: false, type: "", width: 70 },
                    { title: ("remark"), field: "REMARK", editable: true, type: "", width: 400 },
                ];

                this.header2 = [
                    { title: ("org_nm"), field: "ORG_NM", type: "", width: 150, fixed: true },
                    { title: ("emp_id"), field: "EMP_ID", type: "", width: 100, fixed: true },
                    { title: ("full_name"), field: "FULL_NAME", type: "", width: 150, fixed: true },
                    { title: ("date"), field: "DIS_DT", type: "date", editable: true, width: 100 },
                    { title: ("level"), field: "DIS_LEVEL", type: "list", editable: true, datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.levelGrid }, width: 150 },
                    { title: ("treat_disc"), field: "TREAT_DISC", type: "list", editable: true, datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.treatGrid }, width: 150 },
                    { title: ("reason"), field: "REASON", editable: true, type: "", width: 150 },
                    { title: ("period"), field: "PERIOD", editable: true, type: "", width: 150 },
                    { title: ("start_date"), field: "START_DT", type: "date", editable: true, width: 100 },
                    { title: ("end_date"), field: "END_DT", type: "date", editable: true, width: 100 },
                    { title: ("times"), field: "TIMES", editable: false, type: "", width: 70 },
                    { title: ("remark"), field: "REMARK", editable: true, type: "", width: 400 },
                ];
            },

            //tab 1 process===================================================================
            //================================================================================
            onSet() {
                let setValue = this.setColumnValue;
                this.$refs.idGrid.onSet(this.selectedSetColumn, setValue);
            },

            async onSearch(p_search) {
                let pa = p_search;
                pa.push(this.selectedLevel);
                pa.push(this.selectedTreat);
                pa.push(this.selectedFromDate.replace(/[^0-9]/g, ''));
                pa.push(this.selectedToDate.replace(/[^0-9]/g, ''));
                const dso = {
                    type: 'grid',
                    selpro: 'HR_SEL_1011220_DIS_NOCACHE',
                    para: pa
                }

                this.$refs.idGrid.onSearch(dso);
            },


            async onDelete(p_search) {
                let pa = p_search;
                pa.push(this.selectedLevel);
                pa.push(this.selectedTreat);
                pa.push(this.selectedFromDate.replace(/[^0-9]/g, ''));
                pa.push(this.selectedToDate.replace(/[^0-9]/g, ''));

                const dso = {
                    type: 'grid',
                    selpro: 'HR_SEL_1011220_DIS_NOCACHE',
                    updpro: 'HR_UPD_1011220_DIS_NOCACHE',
                    para: pa,
                    elname: [
                        "_rowstatus", 'PK', "THR_EMP_PK", "THR_DIS_PK", "CREATE_NEW", "DIS_DT", "DIS_LEVEL", "TREAT_DISC", "REASON", "PERIOD", "START_DT", "END_DT", "REMARK"
                    ]
                };

                await this.$refs.idGrid.onDelete(dso);

                 setTimeout(() => {
                     this.$refs.idGrid.onSearch(dso);
                }, 1000);
            },

            async onSave(p_search) {

                let pa = p_search;
                pa.push(this.selectedLevel);
                pa.push(this.selectedTreat);
                pa.push(this.selectedFromDate.replace(/[^0-9]/g, ''));
                pa.push(this.selectedToDate.replace(/[^0-9]/g, ''));

                const dso = {
                    type: 'grid',
                    selpro: 'HR_SEL_1011220_DIS_NOCACHE',
                    updpro: 'HR_UPD_1011220_DIS_NOCACHE',
                    para: pa,
                    elname: [
                        "_rowstatus", 'PK', "THR_EMP_PK", "THR_DIS_PK", "CREATE_NEW", "DIS_DT", "DIS_LEVEL", "TREAT_DISC", "REASON", "PERIOD", "START_DT", "END_DT", "REMARK"
                    ],
                    requirecol: [
                        "DIS_DT", "DIS_LEVEL", "TREAT_DISC", "START_DT"
                    ]
                };

                await this.$refs.idGrid.onSave(dso);

                setTimeout(() => {
                    this.$refs.idGrid.onSearch(dso);
                }, 1000);
            },

            //tab 2 process===================================================================
            //================================================================================

            async onSearch2(p_search) {
                let pa = p_search;
                pa.push(this.selectedLevel2);
                pa.push(this.selectedTreat2);
                pa.push(this.selectedFromDate2.replace(/[^0-9]/g, ''));
                pa.push(this.selectedToDate2.replace(/[^0-9]/g, ''));
                const dso = {
                    type: 'grid',
                    selpro: 'HR_SEL_1011220_DIS_HIS_NOCACHE',
                    para: pa
                }

                this.$refs.idGrid2.onSearch(dso);
            },

            async onSave2(p_search) {
            },
            async onDelete2(p_search) {
            },
            async onReport1(report_no, p_search) {
                let excel = [];
                let reportInfo = this.report1.find(x => x.CODE === report_no);
                let report_path = reportInfo.REPORT_PATH;
                let report_name = reportInfo.NAME + ".xlsx";

                //console.log(this.convertdate(this.selectedFromDate));
                let pa = [...p_search];
                pa.push(this.selectedLevel);
                pa.push(this.selectedTreat);
                pa.push(this.selectedFromDate);
                pa.push(this.selectedToDate);

                var today = new Date();
                let reportHeader = {
                    USER_NAME: this.user.USER_NAME,
                    FROM_DT: this.convertdate(this.selectedFromDate) ,
                    TO_DT: this.convertdate(this.selectedToDate) ,
                    REPORT_DT: String(today.getDate()).padStart(2, '0') + '/' + String(today.getMonth() + 1).padStart(2, '0') + '/' + today.getFullYear()
                };
                switch (report_no) {
                    case "01"://template 1
                        {
                            excel = [
                                {
                                    sheet: 1,
                                    insertRange: [
                                        { range: "A1:Z5", data: reportHeader },//header
                                    ],
                                    insertRows: [
                                        {
                                            startRow: 9
                                            , proc: "HR_RPT_1011220_DIS_SUM_NOCACHE"
                                            , params: pa
                                            , dateColumns: ["JOIN_DT","DIS_DT","START_DT","END_DT"]
                                            , stringColumns: ["EMP_ID"],
                                            total:
                                                [
                                                    {
                                                        column: null
                                                        , isDisplay: true
                                                        , type: "SUM"
                                                        , text: this.$t("Total:$[1] CASE(S)")
                                                        , isMerge: true
                                                        , isGrandTotal: true
                                                        , font: { size: 15, bold: true }
                                                        , merge: { from: 1, to: 14 }
                                                    },
                                                ]
                                        }
                                    ],
                                },
                            ];

                            break;
                        }
                    case "03"://template 3
                        {
                            excel = [
                                {
                                    sheet: 1,
                                    insertRange: [
                                        { range: "A1:Z5", data: reportHeader },//header
                                    ],
                                    insertRows: [
                                        {
                                            startRow: 9
                                            , proc: "HR_RPT_1011220_DIS_DETAIL_NC"
                                            , params: pa
                                            , dateColumns: ["JOIN_DT", "DIS_DT", "START_DT", "END_DT"]
                                            , stringColumns: ["EMP_ID"],
                                            total:
                                                [
                                                    {
                                                        column: null
                                                        , isDisplay: true
                                                        , type: "SUM"
                                                        , text: this.$t("Total:$[1] CASE(S)")
                                                        , isMerge: true
                                                        , isGrandTotal: true
                                                        , font: { size: 15, bold: true }
                                                        , merge: { from: 1, to: 14 }
                                                    },
                                                ]
                                        }
                                    ],
                                },
                            ];

                            break;
                        }
                    case "02"://template 2
                        {
                            let selectedEmp = this.$refs.idGrid.onSelectedData();

                            if (selectedEmp && selectedEmp.length <= 0) {
                                this.showNotification("warning", this.$t("warning"), this.$t('please_select_row'));
                                return;
                            }

                            let pk_list = selectedEmp.map(q => q["THR_DIS_PK"]).join(',');
                            //console.log(pk_list);
                            //return;

                            excel = [
                                {
                                    sheet: 1,
                                    insertRange2: [
                                        {
                                            range: "A1:M54"
                                            , proc: "HR_RPT_1011220_DIS_EMP_NOCACHE"
                                            , params: [pk_list]                                           
                                        },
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
            async onReport2(report_no, p_search) {
                let excel = [];
                let reportInfo = this.report2.find(x => x.CODE === report_no);
                let report_path = reportInfo.REPORT_PATH;
                let report_name = reportInfo.NAME + ".xlsx";

                //console.log(this.convertdate(this.selectedFromDate));
                let pa = [...p_search];
                pa.push(this.selectedLevel2);
                pa.push(this.selectedTreat2);
                pa.push(this.selectedFromDate2.replace(/[^0-9]/g, ''));
                pa.push(this.selectedToDate2.replace(/[^0-9]/g, ''));

                var today = new Date();
                let reportHeader = {
                    USER_NAME: this.user.USER_NAME,
                    FROM_DT: this.convertdate(this.selectedFromDate2),
                    TO_DT: this.convertdate(this.selectedToDate2),
                    REPORT_DT: String(today.getDate()).padStart(2, '0') + '/' + String(today.getMonth() + 1).padStart(2, '0') + '/' + today.getFullYear()
                };
                switch (report_no) {
                    case "01"://template 1
                        {
                            excel = [
                                {
                                    sheet: 1,
                                    insertRange: [
                                        { range: "A1:Z5", data: reportHeader },//header
                                    ],
                                    insertRows: [
                                        {
                                            startRow: 9
                                            , proc: "HR_RPT_1011220_DIS_HIS_NOCACHE"
                                            , params: pa
                                            , dateColumns: ["JOIN_DT", "DIS_DT", "START_DT", "END_DT"]
                                            , stringColumns: ["EMP_ID"],
                                            total:
                                                [
                                                    {
                                                        column: null
                                                        , isDisplay: true
                                                        , type: "SUM"
                                                        , text: this.$t("Total:$[1] CASE(S)")
                                                        , isMerge: true
                                                        , isGrandTotal: true
                                                        , font: { size: 15, bold: true }
                                                        , merge: { from: 1, to: 14 }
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
            convertdate(value) {
                if (value) {
                    const d = moment(value, "YYYYMMDD");
                    const newval = d.format("DD/MM/YYYY");
                    return newval;
                }
                else {
                    return null;
                }
               
            }
        }
    }
</script>
