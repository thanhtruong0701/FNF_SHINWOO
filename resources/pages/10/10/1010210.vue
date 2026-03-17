<template>
    <v-container fluid class="px-0 pt-0 font-weight-bold">

        <v-row no-gutters>
            <v-col cols="12">
                <v-btn-toggle dense
                              mandatory
                              :color="currentTheme"
                              v-model="selectedTab">
                    <v-btn value="tab1">{{ $t('management') }}</v-btn>
                    <!--<v-btn value="tab2">{{ $t('history') }}</v-btn>-->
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
                            <v-row no-gutters>
                                <v-col cols="12" lg="6" class="pr-1">
                                    <BaseSelect :outlined="true"
                                                item-value="CODE"
                                                item-text="NAME"
                                                :label="$t('test_type')"
                                                :lstData="testTypeList"
                                                v-model="selectedtestType">
                                    </BaseSelect>
                                </v-col>
                                <v-col cols="12" lg="6" class="pl-1">
                                    <BaseSelect :outlined="true"
                                                item-value="CODE"
                                                item-text="NAME"
                                                :label="$t('pcr_type')"
                                                :lstData="pcrTypeList"
                                                v-model="selectedpcrType">
                                    </BaseSelect>
                                </v-col>
                            </v-row>
                        </v-col>

                        <v-col cols='12' lg='3' class='pl-1 pr-1'>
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

                        <v-col cols="12" lg="3" class="text-right">
                            <v-row no-gutters justify="center" align="center">
                                <v-col cols="12" lg="5" class="pr-1">
                                    <BaseSelect :outlined="true"
                                                item-value="CODE"
                                                item-text="NAME"
                                                :label="$t('set_data')"
                                                :lstData="setColumnList"
                                                v-model="selectedSetColumn">
                                    </BaseSelect>
                                </v-col>

                                <!-- SET VALUE TEXT-->


                                <v-col cols="12" lg="6" class="pl-1" v-show="selectedSetColumn==='TEST_TYPE'">
                                    <BaseSelect :outlined="true"
                                                item-value="CODE"
                                                item-text="NAME"
                                                :label="$t('test_type_data')"
                                                :lstData="testTypeGridSet"
                                                v-model="setColumnValue">
                                    </BaseSelect>
                                </v-col>
                                <v-col cols="12" lg="6" class="pl-1" v-show="selectedSetColumn==='PCR_TYPE'">
                                    <BaseSelect :outlined="true"
                                                item-value="CODE"
                                                item-text="NAME"
                                                :label="$t('pcr_type_data')"
                                                :lstData="pcrTypeGridSet"
                                                v-model="setColumnValue">
                                    </BaseSelect>
                                </v-col>
                                <v-col cols="12" lg="6" class="pl-1" v-if="selectedSetColumn==='START_DT'">
                                    <BaseDatePicker v-model="setColumnValue"
                                                    outlined :label="$t('start_date')"
                                                    class="px-0">
                                    </BaseDatePicker>
                                </v-col>
                                <v-col cols="12" lg="6" class="pl-1 " v-show="selectedSetColumn==='CREATE_NEW'">
                                    <v-checkbox large v-model="setColumnValue" value="Y" hide-details></v-checkbox>
                                </v-col>

                                <v-col cols="12" lg="1" class="pl-1">
                                    <BaseButton btn_type="icon"
                                                icon_type="set"
                                                :btn_text="$t('Set')"
                                                @onclick="onSet" />

                                </v-col>
                            </v-row>
                        </v-col>
                        <v-col cols="12" lg="3" class="text-right">
                            <hr-import :label="$t('import')"
                                       :tempfile="'report/10/10/standard/tmp_1010210_import_qtest.xlsx'"
                                       :proc="'HR_IMP_1010210_IMPORT_TEST_CV'"
                                       :start_row="3"
                                       :add_param="imp_add_param"
                                       :validate="imp_validate"></hr-import>
                        </v-col>
                    </v-row>

                    <v-row align="center" no-gutters>
                        <v-col cols="12">
                            <v-card outlined tile>
                                <!--<hr-grid ref='idGrid'
                                         :editable="true" :multiselect='true'
                                         :gridfilter='false' :height="limitHeight" @cellClick="selectedEmp"
                                         :header="header1"
                                         :menu_context="true"
                                         @view-attach="onViewPCR"
                                         @onCellDblClick="cellDbClick"
                                         :isAttach="true">
                                </hr-grid>-->

                                <BaseGridView ref='idGrid' :headertype="1"
                                              :editable="true" :multiselect='true'
                                              :height="limitHeight"
                                              :header="header1"
                                              @row-updated="cellChanged"
                                              :selectionmode="'checkbox'"
                                              >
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
                                    <BaseSelect :outlined="true"
                                                item-value="CODE"
                                                item-text="NAME"
                                                :label="$t('test_type')"
                                                :lstData="testTypeList2"
                                                v-model="selectedtestType2">
                                    </BaseSelect>
                                </v-col>
                                <v-col cols="12" lg="6" class="pl-1">
                                    <BaseSelect :outlined="true"
                                                item-value="CODE"
                                                item-text="NAME"
                                                :label="$t('pcr_type')"
                                                :lstData="pcrTypeList2"
                                                v-model="selectedpcrType2">
                                    </BaseSelect>
                                </v-col>
                            </v-row>
                        </v-col>

                        <v-col cols='12' lg='3' class='pl-1 pr-1'>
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

                        <v-col cols="12" lg="3" class="text-right">

                        </v-col>
                    </v-row>
                    <v-row align="center" no-gutters>
                        <v-col cols="12">
                            <v-card outlined tile>
                                <!--<hr-grid ref='idGrid2'
                                         :editable="true" :multiselect='false'
                                         :gridfilter='false' :height="limitHeight"
                                         :header="header2"
                                         ::menu_context="true"
                                         @view-attach="onViewPCR"
                                         @onCellDblClick="cellDbClick"
                                         :isAttach="true">
                                </hr-grid>-->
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


        <v-dialog v-model="img_dialog" persistent max-width="800">
            <v-card>
                <v-card-title class="headline primary-gradient white--text py-2 px-2">
                    <span>{{ $t("View File", "common") }}</span>
                    <v-spacer></v-spacer>
                    <BaseButton :icon_color="'white'" btn_type="icon" icon_type="close_dialog" mdi-icon="mdi-close-thick" :btn_text="$t('close')" @onclick="img_dialog = false" />
                </v-card-title>
                <v-container fluid>
                    <v-row no-gutters align="center" justify="space-between">
                        <v-col cols="12">
                            <v-card flat height="700" class="overflow-y-overlay">
                                <v-container fluid="">
                                    <img :src="img_dialog_url" width="750" />
                                </v-container>
                            </v-card>
                        </v-col>
                    </v-row>
                </v-container>
            </v-card>
        </v-dialog>

        <v-file-input ref="refFilePCR"
                      prepend-icon="mdi-paperclip"
                      :label="$t('attach_file')"
                      @change="changeFilePCR"
                      v-model="photoPCRVal.file"
                      v-show="false"></v-file-input>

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

            pcrTypeList: [],
            pcrTypeGrid: [],
            pcrTypeGrid2: [],

            pcrTypeList2: [],

            testTypeList: [],
            testTypeList2: [],
            testTypeGrid: [],
            testTypeGrid2: [],

            testTypeGridSet: [],
            pcrTypeGridSet: [],
            selectedStartDateSet: '',

            selectedtestType: 'ALL',
            selectedtestType2: 'ALL',

            selectedpcrType: 'ALL',
            selectedpcrType2: 'ALL',

            selectedSetColumn: 'CREATE_NEW',
            setColumnValue: '',


            companyList: [],
            header1: [],
            header2: [],
            button1: ['search', 'save', 'delete'],
            button2: ['search'],

            img_dialog: false,
            img_dialog_url: "",
            isHidePCRHis: true,

            photoPCRVal: {
                file: null,
                proc: "SYS_UPD_FILE",
                folder: "File",
                tes_file_pk: 0,
                table_name: "THR_FILE_ATTACHMENT",
            },
            selectedImport: '01',
            import_template: '',
            importStatus: '',
            //import
            imp_validate: "",
            imp_add_param: []


        }),

        watch: {
            selectedSetColumn(value) {
                if (value) {
                    //this.setColumnValue = "";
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
                    { CODE: 'CREATE_NEW', NAME: this.$t('CREATE_NEW') },
                    { CODE: 'TEST_TYPE', NAME: this.$t('TEST_TYPE') },
                    { CODE: 'PCR_TYPE', NAME: this.$t('PCR_TYPE') },
                    { CODE: 'START_DT', NAME: this.$t('START_DT') },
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
                if (rowdata.STATUS == "EXPIRED") {
                    return "cellExpired";
                }
                if (rowdata.STATUS == "AVALABLE") {
                    return "cellAvalable";
                }
                if (rowdata.STATUS == "NOT_AVALABLE") {
                    return "cellNotAvalable";
                }
                return this.cellClassStatus(rowdata);
            },
            async prepareCommonData() {

                let parentCodes = ["HR0029", "HR0257", "HR0006", "HR0019"];
                let listCommonCode = await this._getCommonCode2(parentCodes, this.user.TCO_COMPANY_PK);

                this.pcrTypeGrid = listCommonCode[1];
                this.pcrTypeGrid2 = listCommonCode[1];
                this.salaryStandard = listCommonCode[2];
                this.allowanceList = listCommonCode[3];

                this.pcrTypeList = JSON.parse(JSON.stringify(this.pcrTypeGrid));
                this.pcrTypeList2 = JSON.parse(JSON.stringify(this.pcrTypeGrid2));

                this.pcrTypeList.unshift({ CODE: 'ALL', NAME: this.$t("select_all") });
                this.pcrTypeList2.unshift({ CODE: 'ALL', NAME: this.$t("select_all") });

                this.testTypeGrid = [
                    { CODE: "TEST", NAME: this.$t("QUICK_TEST") },
                    { CODE: "PCR", NAME: this.$t("PCR_TEST") },
                ];
                this.testTypeGrid2 = [
                    { CODE: "TEST", NAME: this.$t("QUICK_TEST") },
                    { CODE: "PCR", NAME: this.$t("PCR_TEST") },
                ];
                this.testTypeList = JSON.parse(JSON.stringify(this.testTypeGrid));
                this.testTypeList2 = JSON.parse(JSON.stringify(this.testTypeGrid2));

                this.testTypeGridSet = this.testTypeGrid;
                this.pcrTypeGridSet = this.pcrTypeGrid;

                this.testTypeList.unshift({ CODE: 'ALL', NAME: this.$t("select_all") });
                this.testTypeList2.unshift({ CODE: 'ALL', NAME: this.$t("select_all") });

            },
            cellChanged(args, rowData) {
                let data = { ...rowData };
                let col = args.datafield;
                //console.log(data);
                //console.log(data.CREATE_NEW);
                //debugger;
                if (data && data.CREATE_NEW == true && !data.checkCreate) {
                    //console.log(1);
                    data.checkCreate = true;
                    this.$refs.idGrid.onSet("checkCreate", true);
                    this.$refs.idGrid.onSet("TEST_TYPE", null);
                    this.$refs.idGrid.onSet("PCR_TYPE", null);
                    this.$refs.idGrid.onSet("START_DT", null)
                    this.$refs.idGrid.onSet("EXPIRED_DT", null);
                    this.$refs.idGrid.onSet("ATTACH_FILE", null);
                    this.$refs.idGrid.onSet("FILE_SIZE", null);
                    this.$refs.idGrid.onSet("UPLOAD_DATE", null);
                    this.$refs.idGrid.onSet("TIMES", null);
                    this.$refs.idGrid.onSet("REMARK", null);
                    this.$refs.idGrid.onSet("THR_FILE_ATTACHMENT_PK", null);
                }            
            },
            async selectedEmp(value) {
                console.log(value);
                if (value) {
                    if (value.data.CREATE_NEW == "true") {
                        console.log(1);
                        //this.$refs.idGrid.onSet("PCR_TYPE", null);
                        //this.$refs.idGrid.onSet("START_DT", null);
                        //this.$refs.idGrid.onSet("EXPIRED_DT", null);
                        //this.$refs.idGrid.onSet("ATTACH_FILE", null);
                        //this.$refs.idGrid.onSet("FILE_SIZE", null);
                        //this.$refs.idGrid.onSet("UPLOAD_DATE", null);
                        //this.$refs.idGrid.onSet("TIMES", null);
                        //this.$refs.idGrid.onSet("REMARK", null);
                        //this.$refs.idGrid.onSet("THR_FILE_ATTACHMENT_PK", null);
                        data.checkCreate = true;
                    }

                }
               

            },
            async createHeader() {
                await this.prepareCommonData();
                this.header1 = [
                    { title: ("checkCreate"), field: "checkCreate", type: "", width: 150, fixed: true, visible: false, cellclassname: this.cellClassName},
                    { title: ("org_nm"), field: "ORG_NM", type: "", width: 150, fixed: true, cellclassname: this.cellClassName},
                    { title: ("emp_id"), field: "EMP_ID", type: "", width: 100, fixed: true, cellclassname: this.cellClassName},
                    { title: ("full_name"), field: "FULL_NAME", type: "", width: 200, fixed: true, cellclassname: this.cellClassName },
                    { title: ("create_new"), field: "CREATE_NEW", type: "boolean", editable: true, fixed: true, cellclassname: this.cellClassName },
                    { title: ("test_type"), field: "TEST_TYPE", type: "list", editable: true, datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.testTypeGrid }, width: 150, cellclassname: this.cellClassName },
                    { title: ("pcr_type"), field: "PCR_TYPE", type: "list", editable: true, datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.pcrTypeGrid }, width: 150, cellclassname: this.cellClassName },
                    { title: ("start_dt"), field: "START_DT", type: "date", editable: true, width: 100, cellclassname: this.cellClassName },
                    { title: ("expired_dt"), field: "EXPIRED_DT", type: "date", editable: false, width: 100, cellclassname: this.cellClassName },
                    { title: ("ATTACH_FILE"), field: "ATTACH_FILE", editable: false, type: "", width: 200, visible: false, cellclassname: this.cellClassName },
                    { title: ("FILE_SIZE"), field: "FILE_SIZE", editable: false, type: "", width: 70, visible: false, cellclassname: this.cellClassName },
                    { title: ("UPLOAD_DATE"), field: "UPLOAD_DATE", editable: false, type: "", width: 120, visible: false, cellclassname: this.cellClassName},
                    { title: ("TIMES"), field: "TIMES", editable: false, type: "", width: 70, cellclassname: this.cellClassName },
                    { title: ("REMARK"), field: "REMARK", editable: true, type: "", width: 400, cellclassname: this.cellClassName },
                ];

                this.header2 = [
                    { title: ("org_nm"), field: "ORG_NM", type: "", width: 150, fixed: true },
                    { title: ("emp_id"), field: "EMP_ID", type: "", width: 100, fixed: true },
                    { title: ("full_name"), field: "FULL_NAME", type: "", width: 200, fixed: true },
                    { title: ("test_type"), field: "TEST_TYPE", type: "list", editable: true, datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.testTypeGrid2 }, width: 150 },
                    { title: ("pcr_type"), field: "PCR_TYPE", type: "list", editable: false, datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.pcrTypeGrid2 }, width: 150 },
                    { title: ("start_dt"), field: "START_DT", type: "date", editable: false, width: 100 },
                    { title: ("expired_dt"), field: "EXPIRED_DT", type: "date", editable: false, width: 100 },
                    { title: ("ATTACH_FILE"), field: "ATTACH_FILE", editable: false, type: "", width: 200 },
                    { title: ("FILE_SIZE"), field: "FILE_SIZE", editable: false, type: "", width: 70 },
                    { title: ("UPLOAD_DATE"), field: "UPLOAD_DATE", editable: false, type: "", width: 120 },
                    { title: ("TIMES"), field: "TIMES", editable: false, type: "", width: 70 },
                    { title: ("REMARK"), field: "REMARK", editable: false, type: "", width: 400 },
                ];
            },

            //tab 1 process===================================================================
            //================================================================================
            onSet() {
                let setValue = this.setColumnValue;
                //console.log(this.setColumnValue);
                //console.log(this.selectedSetColumn);
                this.$refs.idGrid.onSet(this.selectedSetColumn, setValue);
            },

            async onSearch(p_search) {
                let pa = p_search;
                pa.push(this.selectedtestType);
                pa.push(this.selectedpcrType);
                pa.push(this.selectedFromDate.replace(/[^0-9]/g, ''));
                pa.push(this.selectedToDate.replace(/[^0-9]/g, ''));
                const dso = {
                    type: 'grid',
                    selpro: 'HR_SEL_1010210_PCR_NOCACHE',
                    para: pa
                }

                this.$refs.idGrid.onSearch(dso);
            },


            onDelete(p_search) {
                let pa = p_search;
                pa.push(this.selectedtestType);
                pa.push(this.selectedpcrType);
                pa.push(this.selectedFromDate.replace(/[^0-9]/g, ''));
                pa.push(this.selectedToDate.replace(/[^0-9]/g, ''));

                const dso = {
                    type: 'grid',
                    selpro: 'HR_SEL_1010210_PCR_NOCACHE',
                    updpro: 'HR_UPD_1010210_PCR_NOCACHE',
                    para: pa,
                    elname: [
                        "_rowstatus", 'PK', "THR_EMP_PK", "THR_PCR_PK", "CREATE_NEW", "TEST_TYPE", "PCR_TYPE", "START_DT", "REMARK", "THR_FILE_ATTACHMENT_PK"
                    ]
                };

                this.$refs.idGrid.onDelete(dso);
            },

            async onSave(p_search) {

                let pa = p_search;
                pa.push(this.selectedtestType);
                pa.push(this.selectedpcrType);
                pa.push(this.selectedFromDate.replace(/[^0-9]/g, ''));
                pa.push(this.selectedToDate.replace(/[^0-9]/g, ''));

                const dso = {
                    type: 'grid',
                    selpro: 'HR_SEL_1010210_PCR_NOCACHE',
                    updpro: 'HR_UPD_1010210_PCR_NOCACHE',
                    para: pa,
                    elname: [
                        "_rowstatus", 'PK', "THR_EMP_PK", "THR_PCR_PK", "CREATE_NEW", "TEST_TYPE", "PCR_TYPE", "START_DT", "REMARK", "THR_FILE_ATTACHMENT_PK"
                    ],
                    requirecol: [
                        "PCR_TYPE", "START_DT"
                    ]
                };

                this.$refs.idGrid.onSave(dso);
            },

            //tab 2 process===================================================================
            //================================================================================

            async onSearch2(p_search) {
                let pa = p_search;
                pa.push(this.selectedtestType2);
                pa.push(this.selectedpcrType2);
                pa.push(this.selectedFromDate2.replace(/[^0-9]/g, ''));
                pa.push(this.selectedToDate2.replace(/[^0-9]/g, ''));
                const dso = {
                    type: 'grid',
                    selpro: 'HR_SEL_1010210_PCR_HIS_NOCACHE',
                    para: pa
                }

                this.$refs.idGrid2.onSearch(dso);
            },

            async onSave2(p_search) {
            },
            async onDelete2(p_search) {
            },


            async onViewPCR(e, data) {
                if (!!!data) {
                    this.showNotification("warning", this.$t("warning"), this.$t('please_select_row'));
                    return;
                }

                if (!!!data.THR_FILE_ATTACHMENT_PK) {
                    this.showNotification("warning", this.$t("warning"), this.$t('no_file_uploaded'));
                    return;
                }

                const dso = {
                    type: 'process',
                    updpro: 'sys_sel_file',
                    para: [data["THR_FILE_ATTACHMENT_PK"], "THR_FILE_ATTACHMENT", "", ""]
                };

                const result = await this._dsoCall(dso, 'process', false)
                if (result && result.length > 0) {
                    let _data = result[0];

                    console.log(_data);
                    if (_data.CONTENTTYPE == "image") {
                        let url = this._getImageUrlFromBuffer(_data.DATA);
                        this.img_dialog_url = url;//"https://i.imgur.com/ZKXdJQL.jpeg";
                        this.img_dialog = true;
                    } else {
                        try {
                            //debugger;
                            let _blob = new Blob([_data.DATA], {
                                type: "application/octet-stream",
                            });
                            let _url = window.URL.createObjectURL(_blob);
                            var tag_a = document.createElement("a");
                            document.body.appendChild(tag_a);
                            tag_a.style = "display: none";
                            tag_a.href = _url;
                            tag_a.download = _data.FILENAME;
                            tag_a.click();
                            window.URL.revokeObjectURL(_url);
                            tag_a.remove();
                        } catch (e) {
                            console.log('error when export file: ' + e.message);
                        }
                    }

                }
            },

            async changeFilePCR(file) {
                if (file == "" || file == "undefined") {
                    return;
                }
                this.file = file;
                const formData = new FormData();
                formData.append("file", this.photoPCRVal.file);
                formData.append("proc", this.photoPCRVal.proc);
                formData.append("folder", this.photoPCRVal.folder);
                formData.append("para", JSON.stringify([
                    this.photoPCRVal.tes_file_pk,
                    this.photoPCRVal.table_name,
                    this.photoPCRVal.master_table,
                    this.photoPCRVal.master_table_pk,
                ]));

                const res = await this.$axios({
                    method: "post",
                    url: "/dso/uploadfile",
                    data: formData,
                });

                if (res.data.data) {
                    let photo_pk = res.data.data.p_rtn_cur[0].PK;
                    const dso = {
                        type: 'process',
                        updpro: 'sys_sel_file',
                        para: [photo_pk, "THR_FILE_ATTACHMENT", "", ""]
                    };

                    const result = await this._dsoCall(dso, 'process', false)
                    if (result && result.length > 0) {
                        let data = result[0];

                        this.$refs.idGrid.onSet("ATTACH_FILE", data["FILENAME"]);
                        this.$refs.idGrid.onSet("THR_FILE_ATTACHMENT_PK", data["PK"]);
                    }
                }
            },
            cellDbClick(column, datas) {
                //console.log(column);
                try {
                    if (column["dataField"] == "ATTACH_FILE") {
                        this.$refs.refFilePCR.$refs.input.click();
                    }
                } catch { }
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
    .cellNotAvalable {
        background-color: #FF7089 !important;
    }
</style>
