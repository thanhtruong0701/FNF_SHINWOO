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
                                         @onsearch="onSearch" @onsave="onSave" @ondelete="onDelete"></hr-basic-filter>
                    </v-row>

                    <v-row align="center" class="px-2">
                        <v-col cols='12' lg='3' class='pr-1'>
                            <v-select dense cache-items
                                      hide-details outlined
                                      item-value="CODE"
                                      item-text="NAME"
                                      :label="$t('vaccine')"
                                      :items="vaccineStatusList"
                                      v-model="selectedvaccineStatus"></v-select>
                        </v-col>

                        <v-col cols='12' lg='3' class='pl-1 pr-1'>
                            <v-row no-gutters>
                                <v-col cols="12" lg="6" class="pr-1">
                                    <BaseDatePicker null
                                                    v-model="selectedFromDate"
                                                    outlined :label="$t('from_date')"
                                                    class="px-0">
                                    </BaseDatePicker>
                                </v-col>
                                <v-col cols="12" lg="6" class="pl-1">
                                    <BaseDatePicker null
                                                    v-model="selectedToDate"
                                                    outlined :label="$t('to_date')"
                                                    class="px-0">
                                    </BaseDatePicker>
                                </v-col>
                            </v-row>
                        </v-col>

                        <v-col cols="12" lg="3" class="text-right">
                            <v-row no-gutters justify="center" align="center">
                                <v-col cols="12" lg="6" class="pr-1">
                                    <v-select dense cache-items
                                              hide-details outlined
                                              item-value="CODE"
                                              item-text="NAME"
                                              :label="$t('set_data')"
                                              :items="setColumnList" v-model="selectedSetColumn">
                                    </v-select>
                                </v-col>

                                <!-- SET VALUE TEXT-->
                                <v-col cols="12" lg="5" class="pl-1" v-if="selectedSetColumn==='CONTRACT_TYPE'">
                                    <v-select dense cache-items
                                              hide-details outlined
                                              item-value="CODE"
                                              item-text="NAME"
                                              :label="$t('set_data')"
                                              :items="contractTypeGrid"
                                              v-model="setColumnValue"></v-select>
                                </v-col>

                                <v-col cols="12" lg="5" class="pl-1 " v-else>
                                    <v-checkbox large v-model="setColumnValue" value="Y" hide-details></v-checkbox>
                                </v-col>

                                <v-col cols="12" lg="1" class="pl-1">
                                    <v-tooltip top>
                                        <template v-slot:activator="{ on, attrs }">
                                            <v-btn icon tile color="success" large v-bind="attrs" v-on="on" @click='onSet'>
                                                <v-icon large>mdi-arrow-down-box</v-icon>
                                            </v-btn>
                                        </template>
                                        <span>Set</span>
                                    </v-tooltip>

                                </v-col>
                                
                            </v-row>
                        </v-col>
                        <v-col cols="12" lg="3" class="text-right">
                                <hr-import :label="$t('import_vaccine_status')"
                                           :tempfile="'report/10/10/standard/tmp_1010220_import_vaccine.xlsx'"
                                           :proc="'HR_IMP_1010220_VACCINE_STATUS'"
                                           :start_row="3"
                                           :add_param="imp_add_param"
                                           :validate="imp_validate"></hr-import>
                        </v-col>
                    </v-row>

                    <v-row align="center" no-gutters>
                        <v-col cols="12">
                            <v-card outlined tile>
                                <hr-grid ref='idGrid'
                                         :editable="true" :multiselect='true'
                                         :gridfilter='false' :height="limitHeight" @cellClick="selectedEmp"
                                         :header="header1"
                                         :menu_context="true"
                                         @onRowPrepared="changeBackground"
                                         :isAttach="true">
                                </hr-grid>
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
                            <v-select dense cache-items
                                      hide-details outlined
                                      item-value="CODE"
                                      item-text="NAME"
                                      :label="$t('vaccine')"
                                      :items="vaccineStatusList2"
                                      v-model="selectedvaccineStatus2"></v-select>
                        </v-col>

                        <v-col cols='12' lg='3' class='pl-1 pr-1'>
                            <v-row no-gutters>
                                <v-col cols="12" lg="6" class="pr-1">
                                    <BaseDatePicker null
                                                    v-model="selectedFromDate2"
                                                    outlined :label="$t('from_date')"
                                                    class="px-0">
                                    </BaseDatePicker>
                                </v-col>
                                <v-col cols="12" lg="6" class="pl-1">
                                    <BaseDatePicker null
                                                    v-model="selectedToDate2"
                                                    outlined :label="$t('to_date')"
                                                    class="px-0">
                                    </BaseDatePicker>
                                </v-col>
                            </v-row>
                        </v-col>

                        <v-col cols="12" lg="3" class="text-right">

                        </v-col>
                    </v-row>
                    <v-row align="center" no-gutters>
                        <v-col cols="12">
                            <v-card outlined tile>
                                <hr-grid ref='idGrid2'
                                         :editable="true" :multiselect='false'
                                         :gridfilter='false' :height="limitHeight"
                                         :header="header2"
                                         ::menu_context="true"
                                         @onRowPrepared="changeBackground"
                                         :isAttach="true">
                                </hr-grid>
                            </v-card>
                        </v-col>
                    </v-row>
                </v-card>


            </v-col>
        </v-row>

    </v-container>
</template>






<script>


    import HRBasicGrid from '@/components/part/10/controls/hr_grid.vue';
    import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';
    import DatePicker from '@/components/control/DatePicker';
    import HRImport from '@/components/part/10/controls/hr_import.vue';
    export default {
        layout: 'default',
        middleware: 'user',

        components: {
            'hr-grid': HRBasicGrid,
            'hr-basic-filter': HRBasicFilter,
            'date-picker': DatePicker,
            'hr-import': HRImport,

        },

        data: () => ({
            selectedTab: undefined,
            selectedFromDate: '',
            selectedToDate: '',
            selectedFromDate2: '',
            selectedToDate2: '',

            vaccineStatusList: [],
            vaccineStatusGrid: [],

            vaccineStatusList2: [],
            vaccineStatusGrid2: [],

            vaccineType1Grid1: [],
            vaccineType2Grid1: [],
            vaccineType3Grid1: [],
            vaccineType4Grid1: [],

            vaccineType1Grid2: [],
            vaccineType2Grid2: [],
            vaccineType3Grid2: [],
            vaccineType4Grid2: [],

            selectedvaccineStatus: 'ALL',
            selectedvaccineStatus2: 'ALL',

            selectedSetColumn: 'CREATE_NEW',
            setColumnValue: '',


            companyList: [],
            header1: [],
            header2: [],
            button1: ['search', 'save', 'delete'],
            button2: ['search'],

            img_dialog: false,
            img_dialog_url: "",
            isHideVACCINEHis: true,
            //import
            imp_validate: "",
            imp_add_param: []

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

                let parentCodes = ["HR0029", "HR0255", "HR0006", "HR0019", "HR0256"];
                let listCommonCode = await this._getCommonCode2(parentCodes, this.user.TCO_COMPANY_PK);

                this.vaccineStatusGrid = listCommonCode[1];
                this.vaccineStatusGrid2 = listCommonCode[1];
                this.salaryStandard = listCommonCode[2];
                this.allowanceList = listCommonCode[3];

                this.vaccineType1Grid1 = listCommonCode[4];
                this.vaccineType2Grid1 = listCommonCode[4];
                this.vaccineType3Grid1 = listCommonCode[4];
                this.vaccineType4Grid1 = listCommonCode[4];
                this.vaccineType1Grid2 = listCommonCode[4];
                this.vaccineType2Grid2 = listCommonCode[4];
                this.vaccineType3Grid2 = listCommonCode[4];
                this.vaccineType4Grid2 = listCommonCode[4];

                this.vaccineStatusList = JSON.parse(JSON.stringify(this.vaccineStatusGrid));
                this.vaccineStatusList2 = JSON.parse(JSON.stringify(this.vaccineStatusGrid2));

                this.vaccineStatusList.unshift({ CODE: 'ALL', NAME: this.$t("select_all") });
                this.vaccineStatusList2.unshift({ CODE: 'ALL', NAME: this.$t("select_all") });

                //console.log(this.vaccineStatusGrid);

              // this.$refs.idGrid.setColumnsHidden(["VACCINE_TYPE1", "VACCINE_DT1"], this.vaccineStatusGrid[0].CODE == '01' ? false : true);
              // this.$refs.idGrid.setColumnsHidden(["VACCINE_TYPE2", "VACCINE_DT2"], this.vaccineStatusGrid[1].CODE == '02' ? false : true);
              // this.$refs.idGrid.setColumnsHidden(["VACCINE_TYPE3", "VACCINE_DT3"], this.vaccineStatusGrid[2].CODE == '03' ? false : true);
              // this.$refs.idGrid.setColumnsHidden(["VACCINE_TYPE4", "VACCINE_DT4"], this.vaccineStatusGrid[3].CODE == '04' ? false : true);
              //
              // this.$refs.idGrid2.setColumnsHidden(["VACCINE_TYPE1", "VACCINE_DT1"], this.vaccineStatusGrid[0].CODE == '01' ? false : true);
              // this.$refs.idGrid2.setColumnsHidden(["VACCINE_TYPE2", "VACCINE_DT2"], this.vaccineStatusGrid[1].CODE == '02' ? false : true);
              // this.$refs.idGrid2.setColumnsHidden(["VACCINE_TYPE3", "VACCINE_DT3"], this.vaccineStatusGrid[2].CODE == '03' ? false : true);
              // this.$refs.idGrid2.setColumnsHidden(["VACCINE_TYPE4", "VACCINE_DT4"], this.vaccineStatusGrid[3].CODE == '04' ? false : true);



            },

            async selectedEmp(data) {
                if (data) {
                    //console.log(data);
                    if (data.CREATE_NEW == "Y" && !data.checkCreate) {
                        this.$refs.idGrid.changeValue(null, "VACCINE_STATUS", data.PK, true);
                        this.$refs.idGrid.changeValue(null, "CURED_DT", data.PK, true);
                        this.$refs.idGrid.changeValue(null, "VACCINE_TYPE1", data.PK, true);
                        this.$refs.idGrid.changeValue(null, "VACCINE_DT1", data.PK, true);
                        this.$refs.idGrid.changeValue(null, "VACCINE_TYPE2", data.PK, true);
                        this.$refs.idGrid.changeValue(null, "VACCINE_DT2", data.PK, true);
                        this.$refs.idGrid.changeValue(null, "VACCINE_TYPE3", data.PK, true);
                        this.$refs.idGrid.changeValue(null, "VACCINE_DT3", data.PK, true);
                        this.$refs.idGrid.changeValue(null, "VACCINE_TYPE4", data.PK, true);
                        this.$refs.idGrid.changeValue(null, "VACCINE_DT4", data.PK, true);
                        this.$refs.idGrid.changeValue(null, "TIMES", data.PK, true);
                        this.$refs.idGrid.changeValue(null, "REMARK", data.PK, true);
                        data.checkCreate = true;
                    }

                }
            },

            async createHeader() {
                await this.prepareCommonData();
                this.header1 = [
                    { title: this.$t("COLOR"), field: "COLOR", type: "", width: 50, fixed: true },
                    { title: this.$t("org_nm"), field: "ORG_NM", type: "", width: 150, fixed: true },
                    { title: this.$t("emp_id"), field: "EMP_ID", type: "", width: 100, fixed: true },
                    { title: this.$t("full_name"), field: "FULL_NAME", type: "", width: 150, fixed: true },
                    { title: this.$t("create_new"), field: "CREATE_NEW", type: "boolean", editable: true, fixed: true },
                    { title: this.$t("VACCINE_STATUS"), field: "VACCINE_STATUS", type: "list", editable: false, datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.vaccineStatusGrid }, width: 150 },
                    { title: this.$t("CURED_DT"), field: "CURED_DT", type: "date", editable: true, width: 100 },

                    { title: this.$t("VACCINE_TYPE1"), field: "VACCINE_TYPE1", type: "list", editable: true, datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.vaccineType1Grid1 }, width: 150 },
                    { title: this.$t("VACCINE_DT1"), field: "VACCINE_DT1", type: "date", editable: true, width: 100 },
                    { title: this.$t("VACCINE_TYPE2"), field: "VACCINE_TYPE2", type: "list", editable: true, datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.vaccineType2Grid1 }, width: 150 },
                    { title: this.$t("VACCINE_DT2"), field: "VACCINE_DT2", type: "date", editable: true, width: 100 },
                    { title: this.$t("VACCINE_TYPE3"), field: "VACCINE_TYPE3", type: "list", editable: true, datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.vaccineType3Grid1 }, width: 150 },
                    { title: this.$t("VACCINE_DT3"), field: "VACCINE_DT3", type: "date", editable: true, width: 100 },
                    { title: this.$t("VACCINE_TYPE4"), field: "VACCINE_TYPE4", type: "list", editable: true, datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.vaccineType4Grid1 }, width: 150 },
                    { title: this.$t("VACCINE_DT4"), field: "VACCINE_DT4", type: "date", editable: true, width: 100 },

                    { title: this.$t("TIMES"), field: "TIMES", editable: false, type: "", width: 70 },
                    { title: this.$t("REMARK"), field: "REMARK", editable: true, type: "", width: 150 },
                ];

                this.header2 = [
                    { title: this.$t("COLOR"), field: "COLOR", type: "", width: 50, fixed: true },
                    { title: this.$t("org_nm"), field: "ORG_NM", type: "", width: 150, fixed: true },
                    { title: this.$t("emp_id"), field: "EMP_ID", type: "", width: 100, fixed: true },
                    { title: this.$t("full_name"), field: "FULL_NAME", type: "", width: 150, fixed: true },
                    { title: this.$t("VACCINE_STATUS"), field: "VACCINE_STATUS", type: "list", editable: false, datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.vaccineStatusGrid2 }, width: 150 },
                    { title: this.$t("CURED_DT"), field: "CURED_DT", type: "date", editable: true, width: 100 },

                    { title: this.$t("VACCINE_TYPE1"), field: "VACCINE_TYPE1", type: "list", editable: true, datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.vaccineType1Grid2 }, width: 150 },
                    { title: this.$t("VACCINE_DT1"), field: "VACCINE_DT1", type: "date", editable: true, width: 100 },
                    { title: this.$t("VACCINE_TYPE2"), field: "VACCINE_TYPE2", type: "list", editable: true, datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.vaccineType2Grid2 }, width: 150 },
                    { title: this.$t("VACCINE_DT2"), field: "VACCINE_DT2", type: "date", editable: true, width: 100 },
                    { title: this.$t("VACCINE_TYPE3"), field: "VACCINE_TYPE3", type: "list", editable: true, datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.vaccineType3Grid2 }, width: 150 },
                    { title: this.$t("VACCINE_DT3"), field: "VACCINE_DT3", type: "date", editable: true, width: 100 },
                    { title: this.$t("VACCINE_TYPE4"), field: "VACCINE_TYPE4", type: "list", editable: true, datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.vaccineType4Grid2 }, width: 150 },
                    { title: this.$t("VACCINE_DT4"), field: "VACCINE_DT4", type: "date", editable: true, width: 100 },

                    { title: this.$t("TIMES"), field: "TIMES", editable: false, type: "", width: 70 },
                    { title: this.$t("REMARK"), field: "REMARK", editable: false, type: "", width: 150 },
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
                pa.push(this.selectedvaccineStatus);
                pa.push(this.selectedFromDate.replace(/[^0-9]/g, ''));
                pa.push(this.selectedToDate.replace(/[^0-9]/g, ''));
                const dso = {
                    type: 'grid',
                    selpro: 'HR_SEL_1010220_VACCINE_NOCACHE',
                    para: pa
                }

                this.$refs.idGrid.onSearch(dso);
            },


            onDelete(p_search) {
                let pa = p_search;
                pa.push(this.selectedvaccineStatus);
                pa.push(this.selectedFromDate.replace(/[^0-9]/g, ''));
                pa.push(this.selectedToDate.replace(/[^0-9]/g, ''));

                const dso = {
                    type: 'grid',
                    selpro: 'HR_SEL_1010220_VACCINE_NOCACHE',
                    updpro: 'HR_UPD_1010220_VACCINE_NOCACHE',
                    para: pa,
                    elname: [
                        "_rowstatus", 'PK', "THR_EMP_PK", "THR_VACCINE_PK", "CREATE_NEW", "VACCINE_STATUS", "CURED_DT", "VACCINE_TYPE1", "VACCINE_DT1", "VACCINE_TYPE2", "VACCINE_DT2", "VACCINE_TYPE3", "VACCINE_DT3", "VACCINE_TYPE4", "VACCINE_DT4", "REMARK"
                    ]
                };

                this.$refs.idGrid.onDelete(dso);
            },

            async onSave(p_search) {

                let pa = p_search;
                pa.push(this.selectedvaccineStatus);
                pa.push(this.selectedFromDate.replace(/[^0-9]/g, ''));
                pa.push(this.selectedToDate.replace(/[^0-9]/g, ''));

                const dso = {
                    type: 'grid',
                    selpro: 'HR_SEL_1010220_VACCINE_NOCACHE',
                    updpro: 'HR_UPD_1010220_VACCINE_NOCACHE',
                    para: pa,
                    elname: [
                        "_rowstatus", 'PK', "THR_EMP_PK", "THR_VACCINE_PK", "CREATE_NEW", "VACCINE_STATUS", "CURED_DT", "VACCINE_TYPE1", "VACCINE_DT1", "VACCINE_TYPE2", "VACCINE_DT2", "VACCINE_TYPE3", "VACCINE_DT3", "VACCINE_TYPE4", "VACCINE_DT4", "REMARK"
                    ],
                };

                this.$refs.idGrid.onSave(dso);
            },

            //tab 2 process===================================================================
            //================================================================================

            async onSearch2(p_search) {
                let pa = p_search;
                pa.push(this.selectedvaccineStatus2);
                pa.push(this.selectedFromDate2.replace(/[^0-9]/g, ''));
                pa.push(this.selectedToDate2.replace(/[^0-9]/g, ''));
                const dso = {
                    type: 'grid',
                    selpro: 'HR_SEL_1010220_VACCINE_HIS_NOCACHE',
                    para: pa
                }

                this.$refs.idGrid2.onSearch(dso);
            },

            async onSave2(p_search) {
            },
            async onDelete2(p_search) {
            },

            changeBackground(e) {
                if (e.rowType === "data") {
                    let cells = e.cells;
                    cells.forEach(x => {
                        try {
                            let colName = x.column.name;
                            if (colName == "COLOR") {
                                x.cellElement.style.backgroundColor = e.data.COLOR_ == "0" ? "red" : e.data.COLOR_ == "1" ? "yellow" : "#05f268"
                            }
                        } catch { }


                    })
                }
            
        },


    }
    }
</script>
