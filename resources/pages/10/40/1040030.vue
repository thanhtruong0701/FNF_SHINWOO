<template>
    <v-container fluid class="px-0 pt-0 font-weight-bold">
        <v-row no-gutters class="pt-2">
            <v-col cols='12'>
                <v-card outlined tile v-resize="onResize" v-show="selectedTab == undefined || selectedTab == 'tab1'">
                    <v-row align="center" class="px-2 pt-2" no-gutters>

                        <v-col cols="12" lg="4" class='px-1'>
                            <v-select dense cache-items hide-details outlined
                                      item-value="PK"
                                      item-text="TEXT"
                                      :label="$t('org_nm')"
                                      :items="orgList"
                                      v-model="selectedOrg">
                            </v-select>
                        </v-col>

                        <v-col cols="12" lg="2" class='px-1'>
                            <v-select dense cache-items hide-details outlined
                                      item-value="PK"
                                      item-text="TEXT"
                                      :label="$t('workgroup')"
                                      :items="wgList"
                                      v-model="selectedWg">
                            </v-select>
                        </v-col>

                        <v-col cols="12" lg="2" class='px-1'>
                            <v-select dense cache-items hide-details outlined
                                      item-value="CODE"
                                      item-text="NAME"
                                      :label="$t('nation')"
                                      :items="nationList"
                                      v-model="selectedNation">
                            </v-select>
                        </v-col>

                        <v-col cols="12" lg="2" class='px-1'>
                            <v-select dense cache-items hide-details outlined
                                      item-value="CODE"
                                      item-text="NAME"
                                      :label="$t('status')"
                                      :items="statusList"
                                      v-model="selectedStatus">
                            </v-select>
                        </v-col>

                        <v-col lg="2" cols="12" class="px-1 py-1 text-right">
                            <v-row no-gutters>
                                <v-spacer></v-spacer>
                                <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" @onclick="onSearch()" />
                                <BaseButton btn_type="icon" icon_type="add" :btn_text="$t('add')"  @onclick='onAdd()'/>
                                <BaseButton btn_type="icon" icon_type="save" :btn_text="$t('save')" @onclick="onSave()" />
                                <BaseButton btn_type="icon" icon_type="delete" :btn_text="$t('delete')" @onclick="onDelete()" />

                            </v-row>
                        </v-col>

                    </v-row>

                    <v-row align="center" class="px-2 pt-2" no-gutters>
                        <v-col cols="12" lg="2" class='px-1'>
                            <v-select dense cache-items hide-details outlined
                                      item-value="CODE"
                                      item-text="NAME"
                                      :label="$t('times')"
                                      :items="timesList"
                                      v-model="selectedTimes">
                            </v-select>
                        </v-col>

                        <v-col cols="12" lg="2" class='px-1'>
                            <v-select dense cache-items
                                      hide-details outlined
                                      item-value="CODE"
                                      item-text="NAME"
                                      :label="$t('form')"
                                      :items="formList"
                                      v-model="selectedForm"></v-select>
                        </v-col>

                        <v-col cols="12" lg="2" class='px-1'>
                            <v-select dense cache-items hide-details outlined
                                      item-value="CODE"
                                      item-text="NAME"
                                      :label="$t('report_yn')"
                                      :items="reportList"
                                      v-model="selectedReport">
                            </v-select>
                        </v-col>

                        <v-col cols="12" lg="2" class='px-1'>
                            <BaseDatePicker v-model="selectedFromDate"
                                            :label="$t('report_from')"
                                            date outlined default>
                            </BaseDatePicker>
                        </v-col>

                        <v-col cols="12" lg="2" class='px-1'>
                            <BaseDatePicker v-model="selectedToDate"
                                            :label="$t('report_to')"
                                            date outlined default>
                            </BaseDatePicker>
                        </v-col>
                    </v-row>
                    <v-row align="center" class="px-2 pt-2" no-gutters>
                        <v-col cols="12" lg="4" class='px-1'>
                            <v-select dense cache-items
                                      hide-details outlined
                                      item-value="CODE"
                                      item-text="NAME"
                                      :label="$t('kind')"
                                      :items="kindList"
                                      v-model="selectedKind">
                            </v-select>
                        </v-col>
                        <v-col cols="12" lg="2" class='px-1'>
                            <BaseDatePicker v-model="selectedMonth"
                                            :label="$t('Month')"
                                            month outlined default>
                            </BaseDatePicker>
                        </v-col>

                        <v-col cols="12" lg="2" class='px-1'>
                            <v-text-field clearable dense hide-details outlined
                                          :label="$t('name/id')"
                                          v-model="searchText"
                                          @keypress.enter="">
                            </v-text-field>
                        </v-col>
                        <v-col cols="12" lg="2" class='px-1'>
                            <v-row align="center" no-gutters>
                                <v-col cols="12" lg="10">
                                    <BaseDatePicker v-model="selectedSetDate"
                                                    :label="$t('set_report_dt')"
                                                    date outlined default>
                                    </BaseDatePicker>
                                </v-col>
                                <v-col cols="12" lg="2" class='px-1'>
                                    <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" @onclick="onSet()" />
                                </v-col>

                            </v-row>
                        </v-col>


                        <v-col cols="12" lg="2" class='px-1'>
                            <v-row align="center" class="px-2 " no-gutters>
                                <v-col cols="12" lg="4" class='px-1 pb--4'>
                                </v-col>
                                <v-col cols="12" lg="4" class='px-1 pb-2'>
                                    <v-tooltip top>
                                        <template v-slot:activator="{ on, attrs }">
                                            <div v-bind="attrs" v-on="on">
                                                <v-switch v-model="showlv1Columns" inset hide-details></v-switch>
                                            </div>
                                        </template>
                                        <span>{{$t('show_change_1')}}</span>
                                    </v-tooltip>
                                </v-col>
                                <v-col cols="12" lg="4" class='px-1 pb-2'>
                                    <v-tooltip top>
                                        <template v-slot:activator="{ on, attrs }">
                                            <div v-bind="attrs" v-on="on">
                                                <v-switch v-model="showlv2Columns" inset hide-details></v-switch>
                                            </div>
                                        </template>
                                        <span>{{$t('show_change_2')}}</span>
                                    </v-tooltip>
                                </v-col>
                            </v-row>
                        </v-col>
                    </v-row>


                </v-card>
                <v-row align="center">
                    <v-col cols="12">
                        <hr-grid ref='idGrid'
                                 :height="limitHeight"
                                 :header="header1"
                                 :editable="true"
                                 :multiselect="true"
                                 >

                        </hr-grid>
                    </v-col>
                </v-row>
                <v-card>
                </v-card>
            </v-col>
        </v-row>
        <employee-dialog ref="employeeDialog" :params="params" @closeEmployeeDialog="employeeDialog = false" @callBackData="onReturnEmp" :multiSelectMode="true"></employee-dialog>
        <common-code-dialog ref="commoncode" @returnData="callbackGridDialog" :multiSelectMode="false" :parentcode='parentCode' :clearable="true"></common-code-dialog>
    </v-container>
</template>

<script>
    import HRBasicGrid from '@/components/part/10/controls/hr_grid.vue';
    import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';
    import EmployeeDialog from '@/components/dialog/EmployeeInsuranceDialog';
    import commonDialog from '@/components/dialog/CommonCodeDialog';
    import DatePicker from '@/components/control/DatePicker';
    import moment from "moment";


    export default {
        layout: 'default',
        middleware: 'user',

        components: {
            'hr-grid': HRBasicGrid,
            'hr-basic-filter': HRBasicFilter,
            'employee-dialog': EmployeeDialog,
            'common-code-dialog': commonDialog,
            'date-picker': DatePicker,

        },

        data: () => ({
            active1: false,
            selectedTab: 'tab1',
            employeeDialog: false,
            commonCodeDialog: false,
            orgList: [],
            wgList: [],
            shiftList: [],
            setList: [],
            wsList: [],
            timesList: [],
            statusList: [],
            nationList: [],
            formList: [],
            reportList: [],
            kindList: [],
            kindGrid: [],

            selectedStatus: '',
            selectedNation: '',
            selectedWg: '',
            selectedWs: '',
            selectedOrg: '',
            selectedForm: '',
            selectedTimes: '',
            selectedReport: '',
            selectedKind: '',
            selectedMonth: '',
            selectedSetDate: '',

            searchText: '',
            selectedSet: '',
            selectedEmp: '',

            showlv1Columns: false,
            showlv2Columns: false,

            params: [],
            //TAB1----------------
            rowNum: 0,
            header1: [],
            selectedCompany: '',
            selectedFromDate: '',
            selectedToDate: '',
            otherInfo: [],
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
            this.selectedCompany = this.user.TCO_COMPANY_PK;
            this.createHeader();
        },
        watch: {
            selectedType(value) {
                //console.log(value)
                if (value) {
                    if (this.selectedType == '2') {
                        this.isDisplay2 = false;
                        this.isDisplay1 = true;
                    }
                    else {
                        this.isDisplay2 = true;
                        this.isDisplay1 = false;
                    }
                }
            },
            showlv1Columns(value) {
                this.$refs.idGrid.setColumnsHidden(this.lv1Columns, !value);
            },
            showlv2Columns(value) {
                this.$refs.idGrid.setColumnsHidden(this.lv2Columns, !value);
            },
        },



        methods: {

            async prepareCommonData() {
                this.orgList = await this._getOrgByUser(this.user.PK);
                this.wgList = await this._getWorkGroup(this.selectedCompany);

                let parentCodes = ["HR0041", "HR0042", "HR0009", "HR0022", "HR0257", "HR0258"];
                let listCommonCode = await this._getCommonCode2(parentCodes, this.user.TCO_COMPANY_PK);

                this.kindGrid = listCommonCode[0];
                this.timesList = listCommonCode[1];
                this.nationList = listCommonCode[2];
                this.statusList = listCommonCode[3];
                this.reportList = listCommonCode[4];
                this.formList = listCommonCode[5];

                this.kindList = JSON.parse(JSON.stringify(this.kindGrid));

                this.nationList.unshift({ CODE: "ALL", NAME: this.$t("select_all") });
                this.wgList.unshift({ PK: "ALL", TEXT: this.$t("select_all") });
                this.statusList.unshift({ CODE: "ALL", NAME: this.$t("select_all") });
                this.setList.unshift({ CODE: "ALL", NAME: this.$t("choose...") });
                this.formList.unshift({ CODE: "ALL", NAME: this.$t("select_all") });
                this.reportList.unshift({ CODE: "ALL", NAME: this.$t("select_all") });
                this.kindList.unshift({ CODE: "ALL", NAME: this.$t("select_all") });
                this.timesList.unshift({ CODE: "ALL", NAME: this.$t("select_all") });


                this.selectedOrg = this.orgList[0].PK;
                this.selectedWg = this.wgList[0].PK;
                this.selectedNation = this.nationList[0].CODE;
                this.selectedStatus = this.statusList[0].CODE;
                this.selectedSet = this.setList[0].CODE;
                this.selectedForm = this.formList[0].CODE;
                this.selectedReport = this.reportList[0].CODE;
                this.selectedKind = this.kindList[0].CODE;
                this.selectedTimes = this.timesList[0].CODE;

            },

            async createHeader() {

                await this.prepareCommonData();


                this.header1 = [
                    { title: this.$t("org_nm"), field: "ORG_NM", editable: false, type: "", width: 150, fixed: true },
                    { title: this.$t("wg_nm"), field: "WG_NM", editable: false, type: "", width: 150, fixed: true },
                    { title: this.$t("emp_id"), field: "EMP_ID", editable: false, type: "", width: 100, fixed: true },
                    { title: this.$t("full_name"), field: "FULL_NAME", editable: false, type: "", width: 150, fixed: true },
                    { title: this.$t("social_no"), field: "SOCIAL_NO", editable: true, type: "", width: 100 },
                    { title: this.$t("kind"), field: "KIND", editable: true, type: "", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.kindGrid }, width: 150 },
                    { title: this.$t("old_sal"), field: "OLD_SAL", editable: true, type: "number", width: 100 },
                    { title: this.$t("new_sal"), field: "NEW_SAL", editable: true, type: "number", width: 100 },

                    { title: this.$t("inc_social"), field: "INC_SOCIAL", editable: true, type: "", width: 100 },
                    { title: this.$t("inc_health"), field: "INC_HEALTH", editable: true, type: "", width: 100 },
                    { title: this.$t("inc_unemp"), field: "INC_UNEMP", editable: true, type: "", width: 100 },
                    { title: this.$t("dec_social"), field: "DEC_SOCIAL", editable: true, type: "", width: 100 },
                    { title: this.$t("dec_health"), field: "DEC_HEALTH", editable: true, type: "", width: 100 },
                    { title: this.$t("dec_unemp"), field: "DEC_UNEMP", editable: true, type: "", width: 100 },

                    { title: this.$t("from_month"), field: "FROM_MONTH", editable: true, type: "", width: 100 },
                    { title: this.$t("to_month"), field: "TO_MONTH", editable: true, type: "", width: 100 },
                    { title: this.$t("num_month"), field: "NUM_MONTH", editable: true, type: "", width: 100 },
                    { title: this.$t("rate(%)"), field: "RATE", editable: true, type: "", width: 100 },
                    { title: this.$t("book_yn"), field: "BOOK_YN", editable: true, type: "boolean", width: 100 },
                    { title: this.$t("mod_by_hand"), field: "MOD_BY_HAND", editable: true, type: "boolean", width: 100 },
                    { title: this.$t("report_date"), field: "REPORT_DATE", editable: true, type: "date", width: 100 },

                    { title: this.$t("inc_social2"), field: "INC_SOCIAL2", editable: true, type: "", width: 100 },
                    { title: this.$t("inc_health2"), field: "INC_HEALTH2", editable: true, type: "", width: 100 },
                    { title: this.$t("inc_unemp2"), field: "INC_UNEMP2", editable: true, type: "", width: 100 },
                    { title: this.$t("dec_social2"), field: "DEC_SOCIAL2", editable: true, type: "", width: 100 },
                    { title: this.$t("dec_health2"), field: "DEC_HEALTH2", editable: true, type: "", width: 100 },
                    { title: this.$t("dec_unemp2"), field: "DEC_UNEMP2", editable: true, type: "", width: 100 },



                ];

                this.lv1Columns = ["inc_social", "inc_health", "inc_unemp", "dec_social", "dec_health", "dec_unemp"];
                this.lv2Columns = ["inc_social2", "inc_health2", "inc_unemp2", "dec_social2", "dec_health2", "dec_unemp2"];

                await this.$nextTick();
                this.$refs.idGrid.setColumnsHidden(this.lv1Columns, !this.showlv1Columns);
                await this.$nextTick();
                this.$refs.idGrid.setColumnsHidden(this.lv2Columns, !this.showlv2Columns);


            },

            callbackGridDialog(data) {
                // this.$refs.idGrid.changeValue(data === null || data === undefined ? '' : data.CODE, this.workingDataRow.column.dataField, this.workingDataRow.data.PK, true);
            },
            async onSearch() {
                let pa = [this.selectedOrg, this.selectedWg, this.selectedNation, this.selectedStatus,
                this.selectedTimes, this.selectedForm, this.selectedReport, this.selectedFromDate, this.selectedToDate,
                    this.selectedKind, this.selectedMonth, this.searchText];
                const dso = {
                    type: 'grid',
                    selpro: 'HR_SEL_1040030_FORM_NOCACHE',
                    para: pa
                }

                this.$refs.idGrid.onSearch(dso);
            },

            onCellChanged(colName, data) {
                if (colName === "IN_TIME" || colName === "OUT_TIME") {
                    this.$refs.idGrid.changeValue(null, "WT", data.PK, true);
                }
            },

            async onSave() {
                //console.log(this.lstStatus2);
                let pa = [this.selectedOrg, this.selectedWg, this.selectedNation, this.selectedStatus,
                this.selectedTimes, this.selectedForm, this.selectedReport, this.selectedFromDate, this.selectedToDate,
                this.selectedKind, this.selectedMonth, this.searchText];
                const dso = {
                    type: 'grid',
                    selpro: 'HR_SEL_1040030_FORM_NOCACHE',
                    updpro: 'HR_UPD_1040030_FORM_LIST',
                    para: pa,
                    elname: [
                        "_rowstatus", 'THR_EMP_PK', 'SOCICAL_NO', 'KIND', 'OLD_SAL', 'NEW_SAL', 'FROM_MONTH'
                        , 'TO_MONTH', 'NUM_MONTH', 'RATE', 'BOOK_YN', 'MOD_BY_HAND', 'MONTH', 'TIMES', 'P_PK', 'OLD_KIND'
                        , 'REPORT_DATE'

                    ],
                }

                this.$refs.idGrid.onSave(dso);

            },
            async onDelete() {
                //console.log(this.lstStatus2);
                let pa = [this.selectedOrg, this.selectedWg, this.selectedNation, this.selectedStatus,
                this.selectedTimes, this.selectedForm, this.selectedReport, this.selectedFromDate, this.selectedToDate,
                this.selectedKind, this.selectedMonth, this.searchText];
                const dso = {
                    type: 'grid',
                    selpro: 'HR_SEL_1040030_FORM_NOCACHE',
                    updpro: 'HR_UPD_1040030_FORM_LIST',
                    para: pa,
                    elname: [
                        "_rowstatus", 'THR_EMP_PK', 'SOCICAL_NO', 'KIND', 'OLD_SAL', 'NEW_SAL', 'FROM_MONTH'
                        , 'TO_MONTH', 'NUM_MONTH', 'RATE', 'BOOK_YN', 'MOD_BY_HAND', 'MONTH', 'TIMES', 'P_PK', 'OLD_KIND'
                        , 'REPORT_DATE'

                    ],
                }

                this.$refs.idGrid.onDelete(dso);

            },

            async onAdd(data) {
                this.params = [{ MONTH: this.selectedMonth }];
                this.$refs.employeeDialog.dialogIsShow = true;
            },

            onReturnEmp(datas) {
                if (datas && !Array.isArray(datas))
                {
                    //console.log(datas);
                    this.$refs.idGrid.onClear();
                    const selectedData = datas;

                    let newRow = {
                        PK: 0,
                        THR_EMP_PK: selectedData.PK,
                        ORG_NM: selectedData.ORG_NM,
                        WG_NM: selectedData.WORKGROUP_NM,
                        EMP_ID: selectedData.EMP_ID,
                        FULL_NAME: selectedData.FULL_NAME,
                        JOIN_DT: selectedData.JOIN_DT,
                        BIRTH_DT: selectedData.BIRTH_DT,
                        TEL: selectedData.TEL,
                        NEW_SAL: selectedData.NEW_SAL,
                        MONTH: this.selectedMonth,
                        TIMES: this.selectedTimes,

                        _rowstatus: 'i'
                    };

                    this.$refs.idGrid.onAdd(newRow);
                }
                else {
                    // xu ly array
                    this.$refs.idGrid.onClear();
                    datas.forEach(x => {
                        const selectedData = x;

                        let newRow = {
                            PK: 0,
                            THR_EMP_PK: selectedData.PK,
                            ORG_NM: selectedData.ORG_NM,
                            WG_NM: selectedData.WORKGROUP_NM,
                            EMP_ID: selectedData.EMP_ID,
                            FULL_NAME: selectedData.FULL_NAME,
                            JOIN_DT: selectedData.JOIN_DT,
                            BIRTH_DT: selectedData.BIRTH_DT,
                            TEL: selectedData.TEL,
                            NEW_SAL: selectedData.NEW_SAL,
                            MONTH: this.selectedMonth,
                            TIMES: this.selectedTimes,

                            _rowstatus: 'i'
                        };

                        this.$refs.idGrid.onAdd(newRow);
                    });
                }
            },
            onSet() {
                let setValue = this.selectedSetDate;
                this.$refs.idGrid.onSet("REPORT_DATE", setValue);
            },

        }


    }
</script>
