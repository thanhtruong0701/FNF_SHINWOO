
<template>
    <v-container fluid class="px-0 pt-0 font-weight-bold">

        <v-row no-gutters>
            <v-col cols="12">
                <v-btn-toggle dense
                              mandatory
                              :color="currentTheme"
                              v-model="selectedTab">
                    <v-btn value="tab1">{{ $t('management') }}</v-btn>
                    <v-btn value="tab2">{{ $t('history') }}</v-btn>
                </v-btn-toggle>
            </v-col>
        </v-row>

        <v-row no-gutters>
            <v-col cols='12'>
                <v-card outlined tile v-resize="onResize" v-show="selectedTab == undefined || selectedTab == 'tab1'">
                    <v-row align="center" class="px-2">
                        <hr-basic-filter :buttons='button1'
                                         @onsearch="onSearch"
                                         @onsave="onSave"
                                         @ondelete="onDelete"
                                         @onadd="onAdd">

                        </hr-basic-filter>
                    </v-row>
                    <v-row align="center" class="px-2">
                        <v-col cols='12' lg='3' class='pr-1'>
                            <v-row no-gutters>
                                <v-col cols="12" lg="6" class="pr-1">
                                    <BaseDatePicker v-model="selectedFromDate"
                                                    outlined :label="$t('from_date')"
                                                    class="px-0">
                                    </BaseDatePicker>
                                </v-col>
                                <v-col cols="12" lg="6" class="pl-1">
                                    <BaseDatePicker v-model="selectedToDate"
                                                    outlined :label="$t('to_date')"
                                                    class="px-0">
                                    </BaseDatePicker>
                                </v-col>
                            </v-row>
                        </v-col>
                        <v-col cols='12' lg='6' class='pl-2 pr-1'>
                            <v-row no-gutters>
                                <v-col cols="12" lg="3" class="pr-1">
                                    <BaseSelect :outlined="true"
                                                item-value="CODE"
                                                item-text="NAME"
                                                :label="$t('set_data')"
                                                :lstData="setColumnList"
                                                v-model="selectedSetColumn">
                                    </BaseSelect>
                                </v-col>

                                <!-- SET VALUE TEXT-->


                                <v-col cols="12" lg="3" class="pl-1 pr-1" v-show="selectedSetColumn==='START_TIME'">
                                    <HRTimePicker :outlined="true"
                                                  v-model="setColumnValue"
                                                  :label="$t('START_TIME')"
                                                  :x="65"></HRTimePicker>

                                </v-col>
                                <v-col cols="12" lg="3" class="pl-1 pr-1" v-show="selectedSetColumn==='END_TIME'">
                                    <HRTimePicker :outlined="true"
                                                  v-model="setColumnValue"
                                                  :label="$t('END_TIME')"
                                                  :x="65"></HRTimePicker>
                                </v-col>
                                <v-col cols="12" lg="8" class="pl-1 pr-1" v-show="selectedSetColumn==='REMARK'">
                                    <BaseInput :outlined="true"
                                               :clearable="true"
                                               :label="$t('REMARK')"
                                               v-model="setColumnValue"></BaseInput>
                                </v-col>
                                <v-col cols="12" lg="3" class="pl-1 pr-1" v-if="selectedSetColumn==='WORK_DT'">
                                    <BaseDatePicker v-model="setColumnValue"
                                                    outlined :label="$t('WORK_DT')"
                                                    class="px-0">
                                    </BaseDatePicker>
                                </v-col>
                                <v-col cols="12" lg="3" class="pl-1 pr-1" v-if="selectedSetColumn==='FROM_DT'">
                                    <BaseDatePicker v-model="setColumnValue"
                                                    outlined :label="$t('FROM_DT')"
                                                    class="px-0">
                                    </BaseDatePicker>
                                </v-col>
                                <v-col cols="12" lg="3" class="pl-1 pr-1" v-if="selectedSetColumn==='TO_DT'">
                                    <BaseDatePicker v-model="setColumnValue"
                                                    outlined :label="$t('TO_DT')"
                                                    class="px-0">
                                    </BaseDatePicker>
                                </v-col>
                                <v-col cols="12" lg="8" class="pl-1 pr-1" v-if="selectedSetColumn==='TERMINAL_ID'">
                                    <BaseSelect :outlined="true" multiple
                                                item-value="CODE"
                                                item-text="NAME"
                                                :label="$t('TERMINAL')"
                                                :lstData="setColumnListTerminal"
                                                v-model="setColumnValueTerminal">
                                    </BaseSelect>
                                </v-col>
                                <v-col cols="12" lg="1" class="pl-1">
                                    <BaseButton btn_type="icon"
                                                icon_type="set"
                                                :btn_text="$t('Set')"
                                                @onclick="onSet" />
                                </v-col>
                            </v-row>
                        </v-col>

                        <v-col cols="2">

                        </v-col>
                        <v-col cols='1'class='pr-1'>
                            <v-row no-gutters>
                                <v-col cols="2"  class="pr-1">
                                    <v-tooltip top>
                                        <template v-slot:activator="{ on, attrs }">
                                            <div v-bind="attrs" v-on="on">
                                                <v-switch v-model="showTemp" inset hide-details>
                                                </v-switch>
                                            </div>
                                        </template>
                                        <span>{{$t('show_more')}}</span>
                                    </v-tooltip>
                                </v-col>
                            </v-row>
                        </v-col>
                    </v-row>
                    <v-row align="center" no-gutters>
                        <v-col cols="12">
                            <v-card outlined tile>
                                <BaseGridView ref='idGrid' :headertype="1"
                                              :editable="true" :multiselect='true'
                                              :height="limitHeight"
                                              :header="header1"
                                              :selectionmode="'checkbox'">
                                </BaseGridView>
                            </v-card>
                        </v-col>
                    </v-row>
                </v-card>

                <v-card outlined tile v-resize="onResize" v-show="selectedTab == 'tab2'">
                    <v-row align="center" class="px-2">
                        <hr-basic-filter :buttons='button2'
                                         @onsearch="onSearch2" @onsave="onSave2" @ondelete="onDelete2"></hr-basic-filter>
                    </v-row>
                    <v-row align="center" class="px-2">
                        <v-col cols='12' lg='3' class='pr-1'>
                            <v-row no-gutters>
                                <v-col cols="12" lg="6" class="pr-1">
                                    <BaseDatePicker v-model="selectedFromDate2"
                                                    outlined :label="$t('from_date')"
                                                    class="px-0">
                                    </BaseDatePicker>
                                </v-col>
                                <v-col cols="12" lg="6" class="pl-1">
                                    <BaseDatePicker v-model="selectedToDate2"
                                                    outlined :label="$t('to_date')"
                                                    class="px-0">
                                    </BaseDatePicker>
                                </v-col>
                            </v-row>
                        </v-col>
                    </v-row>
                        <v-row align="center" no-gutters class="pt-0">
                            <v-col cols="12">
                                <v-card outlined tile>

                                    <BaseGridView ref='idGrid2' :headertype="1"
                                                  :editable="true" :multiselect='true'
                                                  :height="limitHeight"
                                                  :header="header2"
                                                  @cellDblClick="">
                                    </BaseGridView>
                                </v-card>
                            </v-col>
                        </v-row>
                </v-card>
            </v-col>
        </v-row>
        <employee-dialog ref="employeeDialog" @callBack="onAddCallBack" :multiSelectMode="true" :selectionmode="'checkbox'"></employee-dialog>

    </v-container>
</template>

<script>
    import HRBasicGrid from '@/components/part/10/controls/hr_grid.vue';
    import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';
    import DatePicker from '@/components/control/DatePicker';
    import HRImport from '@/components/part/10/controls/hr_import.vue';
    import EmployeeDialog from '@/components/part/10/controls/hr_employee_dialog.vue';
    import HRTimePicker from '@/components/part/10/controls/hr_time_picker.vue';


    export default {
        layout: 'default',
        middleware: 'user',

        components: {
            'hr-grid': HRBasicGrid,
            'hr-basic-filter': HRBasicFilter,
            'date-picker': DatePicker,
            'hr-import': HRImport,
            'employee-dialog': EmployeeDialog,
            HRTimePicker
        },

        data: () => ({
            selectedTab: undefined,
            companyList: [],
            header1: [],
            header2: [],
            button1: ['search', 'save', 'delete', 'add'],
            button2: ['search'],
            selectedSetColumn: 'WORK_DT',
            setColumnValue: '',
            tempColumns: [],
            showTemp: false,
            setColumnListTerminal: [],
            setColumnValueTerminal: [],
            selectedFromDate: '',
            selectedToDate: '',
            selectedFromDate2: '',
            selectedToDate2: '',


        }),

        watch: {
            selectedSetColumn(value) {
                if (value) {
                }
            },
            showTemp(value) {
                this.$refs.idGrid.setColumnsHidden(this.tempColumns, !value);
            },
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
            limitHeight() { return this.windowHeight - 310 },
            setColumnList() {
                return [
                    { CODE: 'WORK_DT', NAME: this.$t('WORK_DT') },
                    { CODE: 'FROM_DT', NAME: this.$t('FROM_DT') },
                    { CODE: 'TO_DT', NAME: this.$t('TO_DT') },
                    { CODE: 'START_TIME', NAME: this.$t('START_TIME') },
                    { CODE: 'END_TIME', NAME: this.$t('END_TIME') },
                    { CODE: 'REMARK', NAME: this.$t('REMARK') },
                    { CODE: 'TERMINAL_ID', NAME: this.$t('TERMINAL_ID') },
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
            cellClassName(row, columnfield, value, rowdata) {
                if (rowdata) {
                    return "cellAvalable";
                }
                return this.cellClassStatus(rowdata);
            },
            async prepareCommonData() {

                let parentCodes = ["HR0029", "HR0257", "HR0006", "HR0019", "HR0215"];
                let listCommonCode = await this._getCommonCode2(parentCodes, this.user.TCO_COMPANY_PK, true);
                this.setColumnListTerminal = listCommonCode[4];
            },
            async createHeader() {
                await this.prepareCommonData();

                this.tempColumns = ["FROM_DT", "TO_DT", "CRT_BY", "CRT_DT", "MOD_BY", "MOD_DT"];

                this.header1 = [
                    { title: ("organization"), field: "ORG_NM", editable: false, type: "", width: 200, fixed: true },
                    { title: ("emp_id"), field: "EMP_ID", editable: false, type: "", fixed: true },
                    { title: ("id_num"), field: "ID_NUM", editable: false, type: "", fixed: true },
                    { title: ("full_name"), field: "FULL_NAME", editable: false, type: "", width: 200, fixed: true },
                    { title: ("work_dt"), field: "WORK_DT", editable: true, type: "date", cellclassname: this.cellClassName },
                    { title: ("from_dt"), field: "FROM_DT", editable: true, type: "date", cellclassname: this.cellClassName, visible: false },
                    { title: ("start_time"), field: "START_TIME", editable: true, type: "time", width: 100, cellclassname: this.cellClassName },
                    { title: ("to_dt"), field: "TO_DT", editable: true, type: "date", cellclassname: this.cellClassName, visible: false },
                    { title: ("end_time"), field: "END_TIME", editable: true, type: "time", width: 100, cellclassname: this.cellClassName },
                    { title: ("terminal_id"), field: "TERMINAL_ID", editable: false, type: "", width: 100, cellclassname: this.cellClassName },
                    { title: ("remark"), field: "REMARK", editable: true, type: "", width: 170 },
                    { title: ("times"), field: "TIMES", editable: false, type: "", },
                    { title: ("crt_by"), field: "CRT_BY", editable: false, type: "", width: 100, visible: false },
                    { title: ("crt_dt"), field: "CRT_DT", editable: false, type: "", width: 200, visible: false },
                    { title: ("mod_by"), field: "MOD_BY", editable: false, type: "", width: 100, visible: false },
                    { title: ("mod_dt"), field: "MOD_DT", editable: false, type: "", width: 200, visible: false },



                ];

                this.header2 = [
                    { title: ("organization"), field: "ORG_NM", editable: false, type: "", width: 200, fixed: true },
                    { title: ("emp_id"), field: "EMP_ID", editable: false, type: "", fixed: true },
                    { title: ("id_num"), field: "ID_NUM", editable: false, type: "", fixed: true },
                    { title: ("full_name"), field: "FULL_NAME", editable: false, type: "", width: 200, fixed: true },
                    { title: ("work_dt"), field: "WORK_DT", editable: false, type: "date", cellclassname: this.cellClassName },
                    { title: ("from_dt"), field: "FROM_DT", editable: false, type: "date", cellclassname: this.cellClassName },
                    { title: ("start_time"), field: "START_TIME", editable: false, type: "time", width: 100, cellclassname: this.cellClassName },
                    { title: ("to_dt"), field: "TO_DT", editable: false, type: "date", cellclassname: this.cellClassName },
                    { title: ("end_time"), field: "END_TIME", editable: false, type: "time", width: 100, cellclassname: this.cellClassName },
                    { title: ("terminal_id"), field: "TERMINAL_ID", editable: false, type: "", width: 100, cellclassname: this.cellClassName },
                    { title: ("remark"), field: "REMARK", editable: true, type: "", width: 170 },
                    { title: ("times"), field: "TIMES", editable: false, type: "", },
                    { title: ("crt_by"), field: "CRT_BY", editable: false, type: "", width: 100 },
                    { title: ("crt_dt"), field: "CRT_DT", editable: false, type: "", width: 200 },
                    { title: ("mod_by"), field: "MOD_BY", editable: false, type: "", width: 100, visible: false },
                    { title: ("mod_dt"), field: "MOD_DT", editable: false, type: "", width: 200, visible: false },

                ];
            },

            //tab 1 process===================================================================
            //================================================================================
            onSet() {
                if (this.selectedSetColumn != 'TERMINAL_ID') {
                    let setValue = this.setColumnValue;
                    this.$refs.idGrid.onSet(this.selectedSetColumn, setValue);
                }
                else {
                    let setValue = this.setColumnValueTerminal.join(',');
                    this.$refs.idGrid.onSet(this.selectedSetColumn, setValue);
                    //console.log(value);
                }
            },
            onAdd() {
                this.$refs.employeeDialog.dialogIsShow = true;
            },
            async onAddCallBack(data) {
                let datas = [];
                if (!!!data) return;

                if (!Array.isArray(data)) {
                    datas = [data];
                } else {
                    datas = data;
                }

                if (datas && datas.length <= 0) return;

                let pks = datas.map(q => q["PK"]);
                let dsoAddEmp = {
                    type: "grid",
                    selpro: "HR_SEL_1111060_ADD_EMP",
                    para: [pks.join(',')]
                }

                const result = await this._dsoCall(dsoAddEmp, 'select', false);
                if (result && result.length > 0) {
                    result.forEach(q => {
                        this.$refs.idGrid.onAdd(q);
                    });
                }
            },
            async onSearch(p_search) {
                let pa = p_search;
                pa.push(this.selectedFromDate.replace(/[^0-9]/g, ''));
                pa.push(this.selectedToDate.replace(/[^0-9]/g, ''));

                const dso = {
                    type: 'grid',
                    selpro: 'HR_SEL_1111060_REQUEST_NOCACHE',
                    para: pa
                }

                this.$refs.idGrid.onSearch(dso);
            },


            onDelete(p_search) {
                let pa = p_search;
                pa.push(this.selectedFromDate.replace(/[^0-9]/g, ''));
                pa.push(this.selectedToDate.replace(/[^0-9]/g, ''));

                const dso = {
                    type: 'grid',
                    selpro: 'HR_SEL_1111060_REQUEST_NOCACHE',
                    updpro: 'HR_UPD_1111060_REQUEST_NOCACHE',
                    para: pa,
                    elname: [
                        "_rowstatus", 'PK', "THR_EMP_PK", "THR_RQ_PK", "WORK_DT", "FROM_DT", "START_TIME", "TO_DT", "END_TIME", "TERMINAL_ID", "REMARK"
                    ]
                };

                this.$refs.idGrid.onDelete(dso);
            },

            async onSave(p_search) {

                let pa = p_search;
                pa.push(this.selectedFromDate.replace(/[^0-9]/g, ''));
                pa.push(this.selectedToDate.replace(/[^0-9]/g, ''));

                const dso = {
                    type: 'grid',
                    selpro: 'HR_SEL_1111060_REQUEST_NOCACHE',
                    updpro: 'HR_UPD_1111060_REQUEST_NOCACHE',
                    para: pa,
                    elname: [
                        "_rowstatus", 'PK', "THR_EMP_PK", "THR_RQ_PK", "WORK_DT", "FROM_DT", "START_TIME", "TO_DT", "END_TIME", "TERMINAL_ID", "REMARK"
                    ],
                    requirecol: [
                        "WORK_DT", "START_TIME", "END_TIME", "TERMINAL_ID"
                    ]
                };

                this.$refs.idGrid.onSave(dso);
            },

            //tab 2 process===================================================================
            //================================================================================

            async onSearch2(p_search) {
                let pa = p_search;
                pa.push(this.selectedFromDate2.replace(/[^0-9]/g, ''));
                pa.push(this.selectedToDate2.replace(/[^0-9]/g, ''));

                const dso = {
                    type: 'grid',
                    selpro: 'HR_SEL_1111060_RQ_HIS_NOCACHE',
                    para: pa
                }

                this.$refs.idGrid2.onSearch(dso);
            },

            async onSave2(p_search) {
            },
            async onDelete2(p_search) {
            },


        }
    }
</script>
<style>
    .cellExpired {
        background-color: #fc4e03 !important;
    }

    .cellIsprocess {
        background-color: #ff5050 !important;
    }

    .cellAvalable {
        background-color: #34eb64 !important;
    }
</style>
