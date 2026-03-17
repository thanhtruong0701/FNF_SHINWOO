<template>
    <v-container fluid class="px-0 pt-0">

        <BaseTabs>
            <BaseTab :name="$t('schedule')" :eager="false">
                <v-row no-gutters align="center">
                    <v-col cols="12" lg="3" class="py-1 px-1">
                        <HROrg :lstData="orgList" v-model="selectedOrg"></HROrg>
                    </v-col>
                    <v-col cols="12" lg="2" class="py-1 px-1">
                        <BaseSelect :outlined="true" item-value="PK" item-text="TEXT" :label="$t('work_group')" :lstData="wgList" v-model="selectedWg"> </BaseSelect>
                    </v-col>
                    <v-col cols="12" lg="2" class="py-1 px-1">
                        <BaseInput :outlined="true" :label="$t('name_id')" v-model="searchText" @keyPressEnter="onSearch" />
                    </v-col>
                    <v-col cols="12" lg="3" class="py-1 px-1">
                        
                        <v-radio-group v-model="selectedType" class="py-0 my-0" hide-details>
                            <v-row no-gutters>
                                <v-radio :label="$t('schedule')" value="1" color="blue" class="py-1 my-0"></v-radio>
                                <v-radio :label="$t('not_schedule')" value="2" color="blue" class="py-1 my-0"></v-radio>
                            </v-row>
                        </v-radio-group>
                        
                    </v-col>
                    <v-col cols="12" lg="2" class="py-1 px-1">
                        <GwFlexBox class="px-1 py-1" justify="start" :noWrap="true">
                            
                            <v-spacer></v-spacer>
                            <BaseButton btn_type="default" icon_type="search" :btn_text="$t('search')" @onclick="onSearch" v-bind:disabled.sync="isProcessing" />
                            <BaseButton btn_type="default" icon_type="save" :btn_text="$t('save')" @onclick="onProcessConfirm('SAVE', onSave)" v-bind:disabled.sync="isProcessing" />
                        </GwFlexBox>
                    </v-col>
                </v-row>

                <v-row no-gutters align="center">
                    <v-col cols="12" lg="3">
                        <v-row no-gutters>
                            <v-col cols="12" lg="6" class="px-1 ">
                                <BaseDatePicker default :clearable="false" v-model="selectedFromDate" outlined :label="$t('from')" class="px-0"></BaseDatePicker>
                            </v-col>
                            <v-col cols="12" lg="6" class="px-1 ">
                                <BaseDatePicker default :clearable="false" v-model="selectedToDate" outlined :label="$t('to')" class="px-0"></BaseDatePicker>
                            </v-col>
                        </v-row>
                    </v-col>

                    <v-col cols="12" lg="4" class="py-1 px-1">
                        <GwFlexBox class="px-1 py-1" justify="start" :noWrap="true" align="center">
                            <v-badge  offset-x='55'  color="green" :content="$t('show_all')" style="font-size: 0.35rem">
                            <v-checkbox  v-model="selectAllShiftYN"   color="red darken-3" true-value="Y" false-value="N"  hide-details  class='my-0 py-0'></v-checkbox>
                            </v-badge>
                            <BaseSelect outlined item-value="PK" item-text="TEXT" :label="$t('set_work_shift')" :lstData="shiftList" v-model="selectedSetShift" style="width:80%"> </BaseSelect>
                            <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" @onclick="onSetShift" v-bind:disabled.sync="isProcessing" />
                        </GwFlexBox>
                    </v-col>

                    <v-col cols="12" lg="2" class="px-1 py-1">
                        <GwFlexBox class="px-1 py-1" justify="start" :noWrap="true" align="center">
                            <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('set_holiday')" :lstData="holTypeList" v-model="selectedSetHol"> </BaseSelect>
                            <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" @onclick="onSet" v-bind:disabled.sync="isProcessing" />
                        </GwFlexBox>
                    </v-col>

                    <v-col cols="12" lg="3" class="px-1 py-1">
                        <v-row no-gutters>
                            <v-spacer></v-spacer>
                            <BaseButton btn_type="default" icon_type="attachment"  :btn_text="$t('import_from_excel')" @onclick="onImport" v-bind:disabled.sync="isProcessing"/>
                        </v-row>
                    </v-col>
                </v-row>


                <BaseGridView ref='idGrid' :headertype="1"
                              :editable="true"
                              :height="limitHeight"
                              :header="header1"></BaseGridView>

            </BaseTab>

            <BaseTab :name="$t('month_schedule')" :eager="false">
                <v-row class="px-4 py-1" justify="center" align="center">
                    <v-col cols="12" lg="3" class="py-1 px-1">
                        <HROrg :lstData="orgList" v-model="selectedOrg2"></HROrg>
                    </v-col>

                    <v-col cols="12" lg="3" class="px-1 py-1">
                        <BaseSelect :outlined="true" item-value="PK" item-text="TEXT" :label="$t('work_group')" :lstData="wgList2" v-model="selectedWg2"> </BaseSelect>
                    </v-col>

                    <v-col cols="12" lg="3" class="px-1 py-1">
                        <BaseSelect :outlined="true" item-value="PK" item-text="TEXT" :label="$t('period')" :lstData="periodList" v-model="selectPeriod2"> </BaseSelect>
                    </v-col>

                    <v-col cols="12" lg="3" class="py-1 px-1">
                        <v-row no-gutters>
                            <v-spacer></v-spacer>
                            <BaseButton btn_type="default" icon_type="search" :btn_text="$t('search')" @onclick="onSearch2" v-bind:disabled.sync="isProcessing" />
                            <BaseButton btn_type="default" icon_type="save" :btn_text="$t('save')" @onclick="onProcessConfirm('SAVE', onSave2)" v-bind:disabled.sync="isProcessing" />
                        </v-row>

                    </v-col>
                </v-row>

                <v-row class="px-4 py-1" justify="center" align="center">
                    <v-col cols="12" lg="3" class="py-1 px-1">
                        <BaseInput :outlined="true" :label="$t('name_id')" v-model="searchText2" @keyPressEnter="onSearch2" />
                    </v-col>

                    <v-col cols="12" lg="3" class="px-1 py-1">
                        <BaseDatePicker default month v-model="selectedMonth2" outlined :clearable="false" :label="$t('work_month')" class="px-0"></BaseDatePicker>
                    </v-col>

                    <v-col cols="12" lg="3" class="px-1 py-1">
                        <v-row no-gutters>
                            <v-col cols="12" lg="6" class="px-1 ">
                                <BaseDatePicker start v-model="selectedFromDate2" outlined :label="$t('from')" class="px-0" readonly></BaseDatePicker>
                            </v-col>
                            <v-col cols="12" lg="6" class="px-1 ">
                                <BaseDatePicker end v-model="selectedToDate2" outlined :label="$t('to')" class="px-0" readonly></BaseDatePicker>
                            </v-col>
                        </v-row>
                    </v-col>

                    <v-col cols="12" lg="3" class="py-1 px-1">
                        <v-row no-gutters>
                            <BaseButton btn_type="default" icon_type="popup" :btn_text="$t('work_shift_info')" @onclick="onShowWS" v-bind:disabled.sync="isProcessing" />
                        </v-row>
                    </v-col>
                </v-row>

                <BaseGridView ref='idGrid2' :headertype="1"
                              :editable="true"
                              :height="limitHeight"
                              :header="header2"></BaseGridView>


            </BaseTab>
        </BaseTabs>

        <ws-dialog ref="WsDialog" @closewsDialog="WsDialog = false" :multiSelectMode="false"></ws-dialog>

        <HRImportDialog ref="popupImport" :title="'import_schedule_detail'" search-by="month" :salary-period="periodListImport"
            search-pro="HR_PRO_8011060_IMP_SEARCH" 
            import-pro="HR_PRO_8011060_IMPORT" :import-para="['INDEX','EMP_ID', 'FULL_NAME', 'ORG_NM', 'WORK_MON', 'D1', 'D2', 'D3', 'D4', 'D5', 'D6', 'D7', 'D8', 'D9', 'D10', 'D11', 'D12', 'D13', 'D14', 'D15', 'D16', 'D17', 'D18', 'D19', 'D20', 'D21', 'D22', 'D23', 'D24', 'D25', 'D26', 'D27', 'D28', 'D29', 'D30', 'D31']"
            validate-pro="HR_PRO_8011060_IMP_VALIDATE" :validate-para="['INDEX','EMP_ID', 'FULL_NAME', 'ORG_NM', 'WORK_MON', 'D1', 'D2', 'D3', 'D4', 'D5', 'D6', 'D7', 'D8', 'D9', 'D10', 'D11', 'D12', 'D13', 'D14', 'D15', 'D16', 'D17', 'D18', 'D19', 'D20', 'D21', 'D22', 'D23', 'D24', 'D25', 'D26', 'D27', 'D28', 'D29', 'D30', 'D31']"
            :duplicate-para="['EMP_ID','WORK_MON']"
            field-row="3" start-row="4" sequence-yn="Y"
            :template="importTemplate"
            :prepareCommonData="prepareCommonDataImport" :reloadHeader="reloadHeader" :modifyTemplate="modifyTemplate"
            @callback="callbackImport"
        ></HRImportDialog>
    </v-container>
</template>






<script>
    import WsDialog from '@/components/dialog/WorkshiftDialog';
    import HROrg from '@/components/part/10/controls/hr_organization.vue';
    import moment from "moment"
    import Swal from 'sweetalert2/dist/sweetalert2.js'
    import 'sweetalert2/src/sweetalert2.scss'
    import HRImport from '@/components/part/10/controls/hr_import.vue';
    import HRImportDialog from '@/components/part/10/controls/hr_import_dialog.vue';

    export default {
        layout: 'default',
        middleware: 'user',

        components: {
            'ws-dialog': WsDialog,
            HROrg
            , 'hr-import': HRImport
            , HRImportDialog
        },

        data: () => ({
            orgList: [],
            wgList: [],
            wgList2: [],
            holTypeList: [],
            shiftList: [],
            shiftListALL: [],
            header1: [],
            header2: [],
            periodList: [],

            periodListImport: [],

            selectedCompany: null,
            selectedCompany2: null,
            selectedOrg: null,
            selectedOrg2: null,
            selectedWg: 'ALL',
            selectedWg2: 'ALL',
            selectedType: "1",
            searchText: '',
            searchText2: '',
            selectedSetHol: 'SUN',
            selectedSetShift: null,
            selectAllShiftYN: 'N',
            selectPeriod2: null,

            selectedMonth2: null,
            selectedFromDate: null,
            selectedToDate: null,

            selectedFromDate2: null,
            selectedToDate2: null,
            selectedImport: '01',
            import_template: '',
            importStatus: '',
            //import
            imp_validate: "",
            imp_add_param: [],
            importTemplate: "report/80/11/tmp_8011060_import_workshift.xlsx"
        }),

        watch: {
            selectedOrg: function (value) {
                if (value) {
                    let selOrg = this.orgList.find(q => q["PK"] == value);
                    if (this.selectedCompany == selOrg["TCO_COMPANY_PK"]) return;
                    this.selectedCompany = selOrg["TCO_COMPANY_PK"];
                    this.changeOrg1();
                }
            },
            selectedOrg2: function (value) {
                if (value) {
                    let selOrg = this.orgList.find(q => q["PK"] == value);
                    if (this.selectedCompany2 == selOrg["TCO_COMPANY_PK"]) return;
                    this.selectedCompany2 = selOrg["TCO_COMPANY_PK"];
                    this.changeOrg2();
                }
            },
            selectPeriod2(value) {
                if (value && this.selectedMonth2) {
                    this.getMonthInfo();
                }
            },
            selectedMonth2(value) {
                if (value && this.selectPeriod2) {
                    this.getMonthInfo();
                }
            },
            selectAllShiftYN(value) {
                if(value == 'Y')  {
                this.shiftList = [...this.shiftListALL]
                } else {
                this.shiftList = this.shiftListALL.filter(q => q.USE_YN == 'Y');
                }
            },
        },


        computed:
        {
            user: function () {
                return this.$store.getters["auth/user"];
            },
            limitHeight() { return this.windowHeight - 310 },

        },

        created() {
            //this.selectedCompany = this.user.TCO_COMPANY_PK;
            //this.selectedCompany2 = this.user.TCO_COMPANY_PK;
            //this.createHeader1();
            //this.createHeader2();
            this.prepareCommonData();
        },



        methods: {
            async prepareCommonData() {
                this.orgList = await this._getOrgByUser(this.user.PK);
            },

            async createHeader1 () {
                this.header1 = [
                    { title: ("organization"), field: "TCO_ORG_PK", editable: false, type: "list", datasource: { KEY: 'PK', VALUE: 'TEXT', data: this.orgList }, width: 200 },
                    { title: ("work_group"), field: "THR_WG_PK", editable: true, type: "list", datasource: { KEY: 'PK', VALUE: 'TEXT', data: this.wgList }, width: 200 },
                    { title: ("emp_id"), field: "EMP_ID", editable: false, type: "" },
                    { title: ("full_name"), field: "FULL_NAME", editable: false, type: "", width: 200 },
                    { title: ("work_dt"), field: "WORK_DT", editable: false, type: "date" },
                    { title: ("hol_type"), field: "HOL_TYPE", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.holTypeList }, cellclassname: this.cellClassName },
                    { title: ("work_shift"), field: "THR_WS_PK", editable: true, type: "list", datasource: { KEY: 'PK', VALUE: 'TEXT', data: this.shiftListALL }, width: 400 },
                ];
            },

            async createHeader2() {
                this.header2 = [
                    { title: ("tco_org_pk"), field: "TCO_ORG_PK", editable: false, type: "list", datasource: { KEY: 'PK', VALUE: 'TEXT', data: this.orgList }, width: 200 },
                    { title: ("thr_wg_pk"), field: "THR_WG_PK", editable: false, type: "list", datasource: { KEY: 'PK', VALUE: 'TEXT', data: this.wgList2 }, width: 200 },
                    { title: ("emp_id"), field: "EMP_ID", editable: false, type: "" },
                    { title: ("full_name"), field: "FULL_NAME", editable: false, type: "", width: 200 },
                ];
            },

            async changeOrg1() {
                this.wgList = await this._getWorkGroup(this.selectedCompany);
                this.wgList.unshift({ PK: "ALL", TEXT: this.$t("select_all") });
                this.shiftListALL = await this._getWorkShift(this.selectedCompany);
                this.shiftList = this.shiftListALL.filter(q => this.selectAllShiftYN == 'Y' || ( this.selectAllShiftYN == 'N' && q.USE_YN == 'Y'));
                this.holTypeList = await this._getCommonCode('COAB0140', this.selectedCompany);

                this.periodListImport = await this._getCommonCode('HR0030', this.selectedCompany);
                this.periodListImport = this.periodListImport.filter(q => q.NUM1 == 1);

                await this.createHeader1();

                this.$refs.idGrid.Clear();

            },

            async changeOrg2() {
                this.wgList2 = await this._getWorkGroup(this.selectedCompany2);
                this.wgList2.unshift({ PK: "ALL", TEXT: this.$t("select_all") });

                await this.getSalaryPeriod();
                await this.getMonthInfo();

                this.$refs.idGrid2.Clear();

            },

            prepareCommonDataImport(){
                let _header = [
                    { title: ("emp_id"),  field: "EMP_ID",  type: ""},
                    { title: ("full_name"),  field: "FULL_NAME",  type: "", width: 250},
                    { title: ("work_mon"),  field: "WORK_MON",  type: "month"},

                    { title: ("d1"),  field: "D1",  type: "", width: 50},
                    { title: ("d2"),  field: "D2",  type: "", width: 50},
                    { title: ("d3"),  field: "D3",  type: "", width: 50},
                    { title: ("d4"),  field: "D4",  type: "", width: 50},
                    { title: ("d5"),  field: "D5",  type: "", width: 50},
                    { title: ("d6"),  field: "D6",  type: "", width: 50},
                    { title: ("d7"),  field: "D7",  type: "", width: 50},
                    { title: ("d8"),  field: "D8",  type: "", width: 50},
                    { title: ("d9"),  field: "D9",  type: "", width: 50},
                    { title: ("d10"),  field: "D10",  type: "", width: 50},
                    { title: ("d11"),  field: "D11",  type: "", width: 50},
                    { title: ("d12"),  field: "D12",  type: "", width: 50},
                    { title: ("d13"),  field: "D13",  type: "", width: 50},
                    { title: ("d14"),  field: "D14",  type: "", width: 50},
                    { title: ("d15"),  field: "D15",  type: "", width: 50},
                    { title: ("d16"),  field: "D16",  type: "", width: 50},
                    { title: ("d17"),  field: "D17",  type: "", width: 50},
                    { title: ("d18"),  field: "D18",  type: "", width: 50},
                    { title: ("d19"),  field: "D19",  type: "", width: 50},
                    { title: ("d20"),  field: "D20",  type: "", width: 50},
                    { title: ("d21"),  field: "D21",  type: "", width: 50},
                    { title: ("d22"),  field: "D22",  type: "", width: 50},
                    { title: ("d23"),  field: "D23",  type: "", width: 50},
                    { title: ("d24"),  field: "D24",  type: "", width: 50},
                    { title: ("d25"),  field: "D25",  type: "", width: 50},
                    { title: ("d26"),  field: "D26",  type: "", width: 50},
                    { title: ("d27"),  field: "D27",  type: "", width: 50},
                    { title: ("d28"),  field: "D28",  type: "", width: 50},
                    { title: ("d29"),  field: "D29",  type: "", width: 50},
                    { title: ("d30"),  field: "D30",  type: "", width: 50},
                    { title: ("d31"),  field: "D31",  type: "", width: 50},

                    { title: ("_"), field: "THR_EMP_PK", visible: false, type: "" , editable: false },
                ];

                return {
                    header: _header
                };
            },

            callbackImport(seq) {
                
            },

            onImport(){
                this.$refs.popupImport.dialogIsShow = true;
            },

            async getSalaryPeriod() {
                const dso = {
                    type: 'list',
                    selpro: 'hr_sel_1030010_sal_period',
                    para: [this.selectedCompany2]
                }
                const result = await this._dsoCall(dso, 'select', false)
                if (result) {
                    this.periodList = result;
                } else {
                    this.periodList = []
                }
            },

            async getMonthInfo() {
                const dso = {
                    type: 'control',
                    selpro: 'hr_sel_8011050_month_info',
                    para: [this.selectedCompany2, this.selectPeriod2, this.selectedMonth2]
                }

                const result = await this._dsoCall(dso, 'select', false)
                if (result) {
                    //debugger;
                    this.selectedFromDate2 = result["FROM"];
                    this.selectedToDate2 = result["TO"];
                }
                this.changeHeader2();
            },

            async changeHeader2() {
                await this.createHeader2();

                let startDate = moment(String(this.selectedFromDate2), "YYYYMMDD");
                let endDate = (moment(String(this.selectedToDate2), "YYYYMMDD")).add(1, 'days');
                let i = 1;

                for (let d = startDate; d.isBefore(endDate); d.add(1, 'days')) {
                    this.header2.push({ title: d.date() + "", field: "D" + i, editable: true, type: "", alignment: "center", width: 50, cellclassname: this.cellClassName2 });
                    i++;
                }
            },

            cellClassName(row, columnfield, value, rowdata) {
                if (rowdata.HOL_TYPE == "HOL") {
                    return "cellHolCar";
                }
                if((rowdata.HOL_TYPE+"").includes("SUN")) {
                    return "cellSunCar";
                }
                return this.cellClassStatus(rowdata);
            },

            cellClassName2(row, columnfield, value, rowdata) {
                //console.log(columnfield);
                if (rowdata[columnfield + "_TYPE"] == "HOL") {
                    return "cellHolCar";
                }
                if((rowdata[columnfield+"_TYPE"] +"").includes("SUN")) {
                    return "cellSunCar";
                }
                return this.cellClassStatus(rowdata);
            },

            onShowWS() {
                this.$refs.WsDialog.dialogIsShow = true;
            },

            onSet() {
                let setValue = this.selectedSetHol;
                this.$refs.idGrid.onSet('HOL_TYPE', setValue);
            },

            onSetShift(){
                let setValue = this.selectedSetShift ;
                let shiftInfo = this.shiftListALL.find( q => q.PK == this.selectedSetShift);

                let datas = this.$refs.idGrid.onSelectedData(false);
                if(datas == undefined || datas == null) {
                return;
                }

                datas = Array.isArray(datas) ? datas : [datas];
                datas = datas.map(q => this.$refs.idGrid._buildDataSaveDb(q));
                
                let errorData = datas.find(q => shiftInfo.UNUSE_FROM_DT != null && Number(q.WORK_DT) >= Number(shiftInfo.UNUSE_FROM_DT) );
                if(errorData != null) {
                this.showNotification("warning", this.$t("selected_workshift_cannot_be_applied_from") + shiftInfo.UNUSE_FROM_DT_FORMAT, '');
                return;
                }

                
                this.$refs.idGrid.onSet('THR_WS_PK', setValue);
            },

            async onSearch(p_search) {

                let pa = [this.selectedOrg, this.selectedWg, this.selectedFromDate, this.selectedToDate, this.searchText, this.selectedType];
                const dso = {
                    type: 'grid',
                    selpro: 'hr_sel_8010060_emp_shift',
                    para: pa
                }

                this.$refs.idGrid.onSearch(dso);
            },

            async onSave() {
                let pa = [this.selectedOrg, this.selectedWg, this.selectedFromDate, this.selectedToDate, this.searchText, this.selectedType];

                const dso = {
                    type: 'grid',
                    selpro: 'hr_sel_8010060_emp_shift',
                    updpro: 'hr_upd_8010060_emp_shift',
                    para: pa,
                    elname: [
                        "_rowstatus", 'PK', 'THR_WG_PK', 'OLD_THR_WG_PK', 'WORK_DT', 'HOL_TYPE', 'THR_WS_PK', 'THR_EMP_PK'
                    ],
                    requirecol: [
                        'THR_WG_PK', 'THR_WS_PK'
                    ]
                }
                this.$refs.idGrid.onSave(dso);
            },

            async onSearch2(p_search) {

                let pa = [this.selectedOrg2, this.selectedWg2, this.selectedMonth2.replace(/[^0-9]/g, ''), this.selectedFromDate2, this.selectedToDate2, this.searchText2];
                const dso = {
                    type: 'grid',
                    selpro: 'HR_sel_8010060_mon_sch',
                    para: pa
                }

                this.$refs.idGrid2.onSearch(dso);
            },

            async onSave2() {
                let pa = [this.selectedOrg2, this.selectedWg2, this.selectedMonth2.replace(/[^0-9]/g, ''), this.selectedFromDate2, this.selectedToDate2, this.searchText2];

                this.$refs.idGrid2.onSetAll("FROM", this.selectedFromDate2, false);
                this.$refs.idGrid2.onSetAll("TO", this.selectedToDate2, false);


                const dso = {
                    type: 'grid',
                    selpro: 'hr_sel_8010060_mon_sch',
                    updpro: 'hr_upd_8010060_mon_sch',
                    para: pa,
                    elname: [
                        "_rowstatus", 'THR_EMP_PK',
                        "D1", "D2", "D3", "D4", "D5", "D6", "D7", "D8", "D9", "D10",
                        "D11", "D12", "D13", "D14", "D15", "D16", "D17", "D18", "D19", "D20",
                        "D21", "D22", "D23", "D24", "D25", "D26", "D27", "D28", "D29", "D30", "D31",
                        "FROM", "TO"
                    ]
                }
                this.$refs.idGrid2.onSave(dso);
            },

            async reloadHeader(obj) {
                let startDate = null;
                let endDate = null;
                let dates = [];
                let _header = [
                    { title: ("emp_id"),  field: "EMP_ID",  type: ""},
                    { title: ("full_name"),  field: "FULL_NAME",  type: "", width: 250},
                    { title: ("work_mon"),  field: "WORK_MON",  type: ""}
                ];

                const dso = { type: 'control', selpro: 'hr_sel_8011050_month_info',  para: [this.selectedCompany, obj.PERIOD, obj.MONTH] };

                const result = await this._dsoCall(dso, 'select', false)
                if (result) {
                    startDate = moment(String(result["FROM"]), "YYYYMMDD");
                    endDate = (moment(String(result["TO"]), "YYYYMMDD")).add(1, 'days');
                }

                let idx = 1;
                if(startDate != null && endDate != null) {
                    
                    for (let d = startDate; d.isBefore(endDate); d.add(1, 'days')) {
                        dates.push(d.date());
                        idx++;
                    }
                }

                for(let i = 1; i<= 31; i++) {
                    _header.push({ title: dates[i-1] ? (dates[i-1] + "") : ("d"+i)  , field: "D"+i, visible: i<idx , type: "" , editable: false, width: 50 });
                }

                _header.push({ title: ("_"), field: "THR_EMP_PK", visible: false, type: "" , editable: false });

                return {header:_header};

            },

            async modifyTemplate(obj){
                let exceljs =  require("@/plugins/exceljs.js");
                if(!!exceljs) {
                    exceljs = exceljs.default;
                }
                await exceljs.createWorkbook(this, this.importTemplate);

                let startDate = null;
                let endDate = null;
                let colStartDate = 4;
                let dates = [];

                let cellMonth = exceljs.getCellByAddress(this, "D4");
                cellMonth.value =  obj.MONTH;

                const dso = { type: 'control', selpro: 'hr_sel_8011050_month_info',  para: [this.selectedCompany, obj.PERIOD, obj.MONTH] };

                const result = await this._dsoCall(dso, 'select', false)
                if (result) {
                    startDate = moment(String(result["FROM"]), "YYYYMMDD");
                    endDate = (moment(String(result["TO"]), "YYYYMMDD")).add(1, 'days');
                }

                let idx = 1;
                if(startDate != null && endDate != null) {
                    for (let d = startDate; d.isBefore(endDate); d.add(1, 'days')) {
                        dates.push(d.date());
                        idx++;
                    }
                }

                for(let i = 1; i<= 31; i++) {
                    let cell = exceljs.getCellByIndex(this, 2, colStartDate + i);
                    cell.value = dates[i-1] ? (dates[i-1] + "") : ("d"+i);

                    if(i >= idx) {
                        exceljs.setHideColumns(this, [colStartDate+i], true);
                        let cellData = exceljs.getCellByIndex(this, 4, colStartDate + i);
                        cellData.value = "";
                    }
                }

                await exceljs.dowloadWorkbook(this, this.importTemplate.split("/").pop());
            },
        },


    


    }
</script>
<style>
    .cellHolCar {
        background-color: #eb8c34 !important;
    }

    .cellSunCar {
        background-color: #3bb7ff !important;
    }
</style>