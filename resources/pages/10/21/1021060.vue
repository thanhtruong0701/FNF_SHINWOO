<template>
    <v-container fluid class="px-0 pt-0">

        <BaseTabs>

            <BaseTab :name="$t('max_ot')" :eager="false">
                <v-row class="px-4 py-1" justify="center" align="center">
                    <v-col cols="12" lg="3" class="py-1 px-1">
                        <HROrg :lstData="orgList" v-model="selectedOrg2"></HROrg>
                    </v-col>

                    <v-col cols="12" lg="3" class="px-1 py-1">
                        <v-row no-gutters>
                            <v-col cols="12" lg="6" class="px-1 ">
                                <BaseDatePicker default month v-model="selectedMonth2" outlined :clearable="false" :label="$t('work_month')" class="px-0"></BaseDatePicker>

                            </v-col>
                            <v-col cols="12" lg="6" class="px-1 ">
                                <BaseDatePicker start v-model="selectedFromDate2" outlined :label="$t('from')" class="px-0" readonly></BaseDatePicker>

                            </v-col>
                        </v-row>
                    </v-col>
                    <v-col cols="12" lg="3" class="px-1 py-1">
                        <v-row no-gutters>
                            <v-col cols="12" lg="6" class="px-1 ">
                                <BaseDatePicker end v-model="selectedToDate2" outlined :label="$t('to')" class="px-0" readonly></BaseDatePicker>
                            </v-col>
                            <v-col cols="12" lg="6" class="px-1 ">
                            </v-col>
                        </v-row>
                    </v-col>

                    <v-col cols="12" lg="3" class="py-1 px-1">
                        <v-row no-gutters>
                            <v-spacer></v-spacer>
                            <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" @onclick="onSearch2" v-bind:disabled.sync="isProcessing" />
                            <BaseButton btn_type="icon" icon_type="save" :btn_text="$t('save')" @onclick="onSave2" v-bind:disabled.sync="isProcessing" />
                        </v-row>

                    </v-col>
                </v-row>

                <v-row class="px-4 py-1" justify="center" align="center">


                    <v-col cols="12" lg="3" class="px-1 py-1">

                        <v-row no-gutters>
                            <v-col cols="12" lg="6" class="px-1 ">
                                <BaseDatePicker v-model="selectedFromDateSet" outlined :label="$t('from')" class="px-0"></BaseDatePicker>
                            </v-col>
                            <v-col cols="12" lg="6" class="px-1 ">
                                <BaseDatePicker v-model="selectedToDateSet" outlined :label="$t('to')" class="px-0"></BaseDatePicker>
                            </v-col>
                        </v-row>
                    </v-col>

                    <v-col cols="12" lg="3" class="px-1 py-1">
                        <v-row no-gutters>
                            <v-col cols="12" lg="6" class="px-1 ">
                                <BaseInput :outlined="true" :label="$t('set_ot')" v-model="maxotValue" @keyPressEnter="" />
                            </v-col>
                            <v-col cols="12" lg="2" class="px-1 ">
                                <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" @onclick="onSet" />
                            </v-col>
                            <v-col cols="12" lg="4" class="px-1 ">
                            </v-col>
                        </v-row>
                    </v-col>
                    <v-col cols="12" lg="1" class="px-1 py-1">
                    </v-col>
                    <v-col cols="12" lg="2" class="py-1 px-1">
                    </v-col>
                    <v-col cols="12" lg="3" class="px-1 py-1">
                        <!-- <BaseSelect :outlined="true" item-value="PK" item-text="TEXT" :label="$t('period')" :lstData="periodList" v-model="selectPeriod2"> </BaseSelect>-->

                    </v-col>
                </v-row>

                <BaseGridView ref='idGrid2' :headertype="1"
                              :editable="true"
                              :height="limitHeight" :selectionmode="'checkbox'" :autocheckbox="false"
                              :header="header2"></BaseGridView>
            </BaseTab>

            <BaseTab :name="$t('max_ot_detail')" :eager="false">
                <v-row class="px-4 py-1" justify="center" align="center">
                    <v-col cols="12" lg="3" class="py-1 px-1">
                        <HROrg :lstData="orgList" v-model="selectedOrg3"></HROrg>
                    </v-col>
                    <v-col cols="12" lg="3" class="px-1 py-1">
                        <v-row no-gutters>
                            <v-col cols="12" lg="6" class="px-1 ">
                                <BaseDatePicker default month v-model="selectedMonth3" outlined :clearable="false" :label="$t('work_month')" class="px-0"></BaseDatePicker>

                            </v-col>
                            <v-col cols="12" lg="6" class="px-1 ">
                                <BaseDatePicker start v-model="selectedFromDate3" outlined :label="$t('from')" class="px-0" readonly></BaseDatePicker>

                            </v-col>
                        </v-row>
                    </v-col>
                    <v-col cols="12" lg="3" class="px-1 py-1">
                        <v-row no-gutters>
                            <v-col cols="12" lg="6" class="px-1 ">
                                <BaseDatePicker end v-model="selectedToDate3" outlined :label="$t('to')" class="px-0" readonly></BaseDatePicker>
                            </v-col>
                            <v-col cols="12" lg="6" class="px-1 ">
                               
                            </v-col>
                        </v-row>
                    </v-col>

                    <v-col cols="12" lg="3" class="py-1 px-1">
                        <v-row no-gutters>
                            <v-spacer></v-spacer>
                            <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" @onclick="onSearch3" v-bind:disabled.sync="isProcessing" />
                            <BaseButton btn_type="icon" icon_type="save" :btn_text="$t('save')" @onclick="acctionProcess='SAVE';onProcessConfirm('SAVE',onSave3)" v-bind:disabled.sync="isProcessing" />
                            <!--<BaseButton btn_type="icon" icon_type="delete" :btn_text="$t('delete')" @onclick="acctionProcess='DELETE';onProcessConfirm('DELETE',onDelete3)" v-bind:disabled.sync="isProcessing" />
                            <BaseButton btn_type="icon" icon_type="paste" :btn_text="$t('get_master')" @onclick="acctionProcess='GET_MASTER';onProcessConfirm('GET_MASTER',onGet3)" v-bind:disabled.sync="isProcessing" />-->

                        </v-row>

                    </v-col>
                </v-row>

                <v-row class="px-4 py-1" justify="center" align="center">

                    <v-col cols="12" lg="3" class="px-1 py-1">
                        
                        <BaseInput :outlined="true" 
                                   :clearable="true"
                                   :label="$t('emp_id')"  @keypress.enter="onSearch3"
                                   v-model="selectedEmp">

                        </BaseInput>
                    </v-col>

                    <v-col cols="12" lg="3" class="px-1 py-1">

                        <v-row no-gutters>
                            <v-col cols="12" lg="6" class="px-1 ">
                                <BaseDatePicker v-model="selectedFromDateSet3" outlined :label="$t('from')" class="px-0"></BaseDatePicker>
                            </v-col>
                            <v-col cols="12" lg="6" class="px-1 ">
                                <BaseDatePicker v-model="selectedToDateSet3" outlined :label="$t('to')" class="px-0"></BaseDatePicker>
                            </v-col>
                        </v-row>
                    </v-col>

                    <v-col cols="12" lg="3" class="px-1 py-1">
                        <v-row no-gutters>
                            <v-col cols="12" lg="6" class="px-1 ">
                                <BaseInput :outlined="true" :label="$t('set_ot')" v-model="maxotValue3" @keyPressEnter="" />
                            </v-col>
                            <v-col cols="12" lg="2" class="px-1 ">
                                <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" @onclick="onSet3" />
                            </v-col>
                            <v-col cols="12" lg="4" class="px-1 ">
                               
                            </v-col>
                        </v-row>
                    </v-col>

                    <v-col cols="12" lg="3" class="px-1 py-1">
                        <hr-import :label="$t('import')"
                                   :tempfile="'report/10/21/tmp_1021060_import_maxot_detail.xlsx'"
                                   :proc="'HR_IMP_1021060_MAXOT_DETAIL'"
                                   :start_row="3"
                                   :add_param="imp_add_param"
                                   :validate="imp_validate"></hr-import>
                    </v-col>
                </v-row>

                <BaseGridView ref='idGrid3' :headertype="1"
                              :editable="true" :autocheckbox="false"
                              :height="limitHeight" :selectionmode="'checkbox'"
                              :header="header3"></BaseGridView>
            </BaseTab>
        </BaseTabs>

        <ws-dialog ref="WsDialog" @closewsDialog="WsDialog = false" :multiSelectMode="false"></ws-dialog>
    </v-container>
</template>






<script>
    import WsDialog from '@/components/dialog/WorkshiftDialog';
    import HROrg from '@/components/part/10/controls/hr_organization.vue';
    import moment from "moment"
    import Swal from 'sweetalert2/dist/sweetalert2.js'
    import 'sweetalert2/src/sweetalert2.scss'
    import HRImport from '@/components/part/10/controls/hr_import.vue';

    export default {
        layout: 'default',
        middleware: 'user',

        components: {
            'ws-dialog': WsDialog,
            HROrg
            , 'hr-import': HRImport,
        },

        data: () => ({
            orgList: [],
            holTypeList: [],
            header3: [],
            header2: [],
            selectedEmp: null,
            selectedCompany2: null,
            selectedOrg2: null,
            selectedWg2: 'ALL',
            selectedSetHol: 'SUN',

            selectedMonth2: null,
            selectedFromDateSet: null,
            selectedToDateSet: null,

            selectedFromDate2: null,
            selectedToDate2: null,
            maxotValue: null,

            selectedOrg3: null,
            selectedWg3: 'ALL',
            selectedSetHol3: 'SUN',

            selectedMonth3: null,
            selectedFromDateSet3: null,
            selectedToDateSet3: null,

            selectedFromDate3: null,
            selectedToDate3: null,
            maxotValue3: null,

            selectedImport: '01',
            import_template: '',
            importStatus: '',
            //import
            imp_validate: "",
            imp_add_param: [],

            dso2 : {
                    type: 'grid',
                    selpro: 'HR_SEL_1021060_MAX_OT_NOCACHE',
                    updpro: 'HR_UPD_1021060_MAX_OT_NOCACHE',
                    elname: [
                        "_rowstatus", 'TCO_ORG_PK', "P_FROM", "P_TO",
                        "D1", "D2", "D3", "D4", "D5", "D6", "D7", "D8", "D9", "D10",
                        "D11", "D12", "D13", "D14", "D15", "D16", "D17", "D18", "D19", "D20",
                        "D21", "D22", "D23", "D24", "D25", "D26", "D27", "D28", "D29", "D30", "D31",
                        "STATUS"
                    ]
                },
            dso3 : {
                    type: 'grid',
                    selpro: 'HR_SEL_1021060_MAX_OT_D_NOCACHE',
                    updpro: 'HR_UPD_1021060_MAX_OT_D_NOCACHE',
                    elname: [
                        "_rowstatus", 'TCO_ORG_PK', "P_FROM", "P_TO", "THR_EMP_PK", 
                        "D1", "D2", "D3", "D4", "D5", "D6", "D7", "D8", "D9", "D10",
                        "D11", "D12", "D13", "D14", "D15", "D16", "D17", "D18", "D19", "D20",
                        "D21", "D22", "D23", "D24", "D25", "D26", "D27", "D28", "D29", "D30", "D31",
                        "STATUS"
                    ]
                }
        }),

        watch: {
            selectedOrg2: function (value) {
                if (value) {
                    let selOrg = this.orgList.find(q => q["PK"] == value);
                    if (this.selectedCompany2 == selOrg["TCO_COMPANY_PK"]) return;
                    this.selectedCompany2 = selOrg["TCO_COMPANY_PK"];
                    this.changeOrg2();
                }
            },
            selectedOrg3: function (value) {
                if (value) {
                    let selOrg = this.orgList.find(q => q["PK"] == value);
                    if (this.selectedCompany3 == selOrg["TCO_COMPANY_PK"]) return;
                    this.selectedCompany3 = selOrg["TCO_COMPANY_PK"];
                    this.changeOrg3();
                }
            },
            selectedMonth2(value) {
                if (value) {
                    this.getMonthInfo('MASTER');
                }
            },
            selectedMonth3(value) {
                if (value) {
                    this.getMonthInfo('DETAIL');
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
            this.prepareCommonData();
        },

        methods: {
            async prepareCommonData() {
                this.orgList = await this._getOrgByUser(this.user.PK);
            },

            async changeOrg2() {
                await this.getMonthInfo('MASTER');
                this.$refs.idGrid2.Clear();
            },
            async changeOrg3() {
                await this.getMonthInfo('DETAIL');
                this.$refs.idGrid3.Clear();
            },
            async getMonthInfo(value) {
                const dso = {
                    type: 'control',
                    selpro: 'HR_SEL_1021060_MONTH_NOCACHE',
                    para: [value == 'MASTER' ? this.selectedMonth2 : this.selectedMonth3]
                }

                const result = await this._dsoCall(dso, 'select', false)
                if (result) {
                   // debugger;
                    if (value == 'MASTER') {
                        this.selectedFromDate2 = result["FROM"];
                        this.selectedToDate2 = result["TO"];
                    }
                    else {
                        this.selectedFromDate3 = result["FROM"];
                        this.selectedToDate3 = result["TO"];

                    }
                }
                this.changeHeader2();
            },
            async changeHeader2() {
                this.header2 = [
                    { title: ("tco_org_pk"), field: "TCO_ORG_PK", editable: false, type: "list", datasource: { KEY: 'PK', VALUE: 'TEXT', data: this.orgList }, width: 200 },
                ];

                let startDate = moment(String(this.selectedFromDate2), "YYYYMMDD");
                let endDate = (moment(String(this.selectedToDate2), "YYYYMMDD")).add(1, 'days');
                let i = 1;

                for (let d = startDate; d.isBefore(endDate); d.add(1, 'days')) {
                    this.header2.push({ title: d.date() + "", field: "D" + i, editable: true, type: "", alignment: "center", width: 50, cellclassname: this.cellClassName2 });
                    i++;
                }

                this.header3 = [
                    { title: ("TCO_ORG_PK"), field: "TCO_ORG_PK", editable: false, type: "list", datasource: { KEY: 'PK', VALUE: 'TEXT', data: this.orgList }, width: 200 },
                    { title: ("EMP_ID"), field: "EMP_ID", editable: false, type: "", width: 200 },
                    { title: ("FULL_NAME"), field: "FULL_NAME", editable: false, type: "", width: 200 },
                    { title: ("STATUS"), field: "STATUS", editable: false, type: "", width: 200, visible: false },

                ];

                 startDate = moment(String(this.selectedFromDate3), "YYYYMMDD");
                 endDate = (moment(String(this.selectedToDate3), "YYYYMMDD")).add(1, 'days');
                 i = 1;

                for (let d = startDate; d.isBefore(endDate); d.add(1, 'days')) {
                    this.header3.push({ title: d.date() + "", field: "D" + i, editable: true, type: "", alignment: "center", width: 50, cellclassname: this.cellClassName2 });
                    i++;
                }
            },

            cellClassName2(row, columnfield, value, rowdata) {
                //console.log(columnfield);
                if (rowdata[columnfield + "_TYPE"] == "HOL") {
                    return "cellHolCar";
                }
                if (rowdata[columnfield + "_TYPE"] == "SUN") {
                    return "cellSunCar";
                }
                return this.cellClassStatus(rowdata);
            },

            onShowWS() {
                this.$refs.WsDialog.dialogIsShow = true;
            },

            onSet() {
                if (this.selectedFromDateSet && this.selectedToDateSet) {                  
                    let startDate = moment(String(this.selectedFromDateSet), "YYYYMMDD");
                    let endDate = (moment(String(this.selectedToDateSet), "YYYYMMDD")).add(1, 'days');
                    let i = startDate.format('D');
                    //console.log(startDate.format('D'));

                    let setValue = this.maxotValue;
                    //console.log(parseFloat(setValue));
                    if (parseFloat(setValue)>=0) {
                        for (let d = startDate; d.isBefore(endDate); d.add(1, 'days')) {
                            this.$refs.idGrid2.onSet("D" + i, setValue);
                            i++;
                        }
                    }
                    else {
                        this.showNotification("danger", this.$t("OT_must_be_number :)"), '', 3000);
                    }
                    
                } else {
                    this.showNotification("danger", this.$t("Please_choose_from_dt_and_to_dt :)"), '', 3000);
                }
            },
            onSet3() {
                if (this.selectedFromDateSet3 && this.selectedToDateSet3) {
                    let startDate = moment(String(this.selectedFromDateSet3), "YYYYMMDD");
                    let endDate = (moment(String(this.selectedToDateSet3), "YYYYMMDD")).add(1, 'days');
                    let i = startDate.format('D');
                    //console.log(startDate.format('D'));

                    let setValue = this.maxotValue3;
                    //console.log(parseFloat(setValue));
                    if (setValue.toUpperCase()==='N'||parseFloat(setValue) >= 0) {
                        for (let d = startDate; d.isBefore(endDate); d.add(1, 'days')) {
                            this.$refs.idGrid3.onSet("D" + i, setValue);
                            i++;
                        }
                    }
                    else {
                        this.showNotification("danger", this.$t("OT_must_be_number :)"), '', 3000);
                    }

                } else {
                    this.showNotification("danger", this.$t("Please_choose_from_dt_and_to_dt :)"), '', 3000);
                }
            },
            async onSearch2(p_search) {

                let pa = [this.selectedOrg2, this.selectedFromDate2, this.selectedToDate2];
                this.dso2.para = pa;
                this.$refs.idGrid2.onSearch(this.dso2);
            },

            async onSave2() {
                let pa = [this.selectedOrg2, this.selectedFromDate2, this.selectedToDate2];

                this.$refs.idGrid2.onSetAll("FROM", this.selectedFromDate2, false);
                this.$refs.idGrid2.onSetAll("TO", this.selectedToDate2, false);

                this.dso2.para = pa;
                this.$refs.idGrid2.onSave(this.dso2);
            },

            async onSearch3(p_search) {

                let pa = [this.selectedOrg3, this.selectedFromDate3, this.selectedToDate3, this.selectedEmp];
                const dso = {
                    type: 'grid',
                    selpro: 'HR_SEL_1021060_MAX_OT_D_NOCACHE',
                    para: pa
                }

                this.$refs.idGrid3.onSearch(dso);
            },

            async onSave3() {
                let pa = [this.selectedOrg3, this.selectedFromDate3, this.selectedToDate3, this.selectedEmp];

                this.$refs.idGrid3.onSetAll("FROM", this.selectedFromDate3, false);
                this.$refs.idGrid3.onSetAll("TO", this.selectedToDate3, false);

                this.dso3.para = pa;
                this.$refs.idGrid3.onSave(this.dso3);
            },
            async onDelete3() {
                let pa = [this.selectedOrg3, this.selectedFromDate3, this.selectedToDate3, this.selectedEmp];

                this.$refs.idGrid3.onSetAll("FROM", this.selectedFromDate3, false);
                this.$refs.idGrid3.onSetAll("TO", this.selectedToDate3, false);

                this.dso3.para = pa;
                this.$refs.idGrid3.onDelete( this.dso3);
            },
            async onGet3() {
                let pa = [this.selectedOrg3, this.selectedFromDate3, this.selectedToDate3, this.selectedEmp];
                let selectedIndex = this.$refs.idGrid3.onSelectedIndex();

                if (selectedIndex && !Array.isArray(selectedIndex)) {
                    selectedIndex = [selectedIndex];
                }
                for (let i = 0; i < selectedIndex.length; i++) {
                    this.$refs.idGrid3.onSet('STATUS','get', true, selectedIndex[i]);
                }

                this.dso3.para = pa;
                this.$refs.idGrid3.onSave(this.dso3);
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