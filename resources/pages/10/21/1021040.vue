<template>
    <v-container fluid class="px-0 py-0">
        <BaseTabs>
            <BaseTab :name="$t('annual_leave')" class="px-0 py-0">

                <GwGridLayout dense colsPerRow="4" @callBackHeight="gridHeight = _calculateHeight($event, 75)"
                    :percentHeight="95">
                    <HROrg colspan="3" :lstData="lstOrg" v-model="selectedOrg" @orgchanged="orgchanged"></HROrg>
                    <BaseSelect colspan="3" :outlined="true" :label="$t('nation')" v-model="selectedNation"
                        :lstData="lstNation" item-text="NAME" item-value="CODE" />
                    <BaseSelect colspan="3" :outlined="true" :label="$t('status')" v-model="selectedStatus"
                        :lstData="lstStatus" item-text="NAME" item-value="CODE" />
                    <GwFlexBox colspan="3" class="py-1" justify="end">
                        <BaseButton btn_type="default" icon_type="close" :btn_text="$t('close')"
                            :disabled="isProcessing || isDisabledClose"
                            @onclick=" actionOpenClose = 'CLOSE'; onProcessConfirm('CLOSE', onProcess)" />
                        <BaseButton btn_type="default" icon_type="open" :btn_text="$t('open')"
                            :disabled="isProcessing || isDisabledOpen"
                            @onclick=" actionOpenClose = 'OPEN'; onProcessConfirm('OPEN', onProcess)" />
                        <v-spacer></v-spacer>

                        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing"
                            @onclick="onSearch" />
                        <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing || isDisabledSave"
                            @onclick="onProcessConfirm('SAVE', onSave)" />
                    </GwFlexBox>

                    <BaseSelect colspan="3" :outlined="true" :label="$t('employee_type')" v-model="selectedEmpType"
                        :lstData="lstEmpType" item-text="NAME" item-value="CODE" />
                    <BaseInput colspan="6" :outlined="true" :clearable="false" :label="$t('name_id')" v-model="searchText"
                        @keyPressEnter="onSearch"></BaseInput>
                    <GwFlexBox colspan="3" class="py-1" justify="end" v-if="lstReport.length > 0">
                        <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('report_list')"
                            :lstData="lstReport" v-model="selectedReport"> </BaseSelect>
                        <v-progress-circular color="blue darken-1" indeterminate v-if="isPrinting"></v-progress-circular>
                        <BaseButton btn_type="icon" icon_type="excel" :btn_text="$t('print')"
                            @onclick="onProcessConfirm('EXPORT', onPrint)" v-bind:disabled.sync="isPrinting"
                            v-show="!isPrinting" />
                    </GwFlexBox>

                    <GwFlexBox colspan="3" class="py-1" justify="end" v-else>
                       
                    </GwFlexBox>


                    <BaseDatePicker colspan="3" default month :clearable="false" v-model="selectedMonth" outlined
                        :label="$t('work_mon')" class="px-0"></BaseDatePicker>

                    <GwFlexBox colspan="3" justify="end" :noWrap="true">
                        <v-sheet class="mx-1" width="50%">
                            <BaseDatePicker null outlined :label="$t('join_dt_from')" v-model="selectedJoinFrom" />
                        </v-sheet>
                        <v-sheet class="mx-1" width="50%">
                            <BaseDatePicker null outlined :label="$t('join_dt_to')" v-model="selectedJoinTo" />
                        </v-sheet>
                    </GwFlexBox>

                    <GwFlexBox colspan="3" justify="end" :noWrap="true">
                        <v-sheet class="mr-1" width="50%">
                            <BaseDatePicker null outlined :label="$t('join_dt_from')" v-model="selectedLeftFrom" />
                        </v-sheet>
                        <v-sheet class="ml-1" width="50%">
                            <BaseDatePicker null outlined :label="$t('join_dt_to')" v-model="selectedLeftTo" />
                        </v-sheet>
                    </GwFlexBox>

                    <GwFlexBox colspan="3" justify="end" :noWrap="true" align="center">
                        <v-sheet class="mr-1" width="50%">
                            <GwFlexBox justify="start" colspan="3" :noWrap="true">
                                <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('set_pay_yn')"
                                    :lstData="ynList" v-model="selectedPay"> </BaseSelect>
                                <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" @onclick="onSet"
                                    v-bind:disabled.sync="isProcessing" />
                            </GwFlexBox>
                        </v-sheet>
                        <v-sheet class="ml-1" width="50%">
                            <GwFlexBox justify="end" colspan="3" :noWrap="true" align="center">
                                <span style="font-weight: bold; color: red; font-size:large">{{ $t(msgOpenClose) }}</span>
                            </GwFlexBox>
                        </v-sheet>
                    </GwFlexBox>


                    <BaseGridView :headertype="1" ref='idGrid' colspan="12" :height="gridHeight" :header="header"
                        :editable="true" :id="'idGrid'" @cellDblClick="onShowPopup"></BaseGridView>
                    <ale_used_popup ref="popupaleused" :params="params"></ale_used_popup>
                    <ale_deduct_popup ref="popupalededuct" :params="params"></ale_deduct_popup>
                </GwGridLayout>

            </BaseTab>

            <BaseTab :name="$t('yearly_payment')" class="px-0 py-0">

                <GwGridLayout dense colsPerRow="4" @callBackHeight="gridHeight2 = _calculateHeight($event, 75)"
                    :percentHeight="95">


                    <HROrg colspan="3" :lstData="lstOrg" v-model="selectedOrg2" @orgchanged="orgchanged2"></HROrg>
                    <GwFlexBox justify="start" colspan="3" :noWrap="true">
                        <BaseSelect :outlined="true" :label="$t('nation')" v-model="selectedNation2" :lstData="lstNation2"
                            item-text="NAME" item-value="CODE" class="px-1" />
                        <BaseSelect :outlined="true" :label="$t('status')" v-model="selectedStatus2" :lstData="lstStatus2"
                            item-text="NAME" item-value="CODE" class="px-1" />
                    </GwFlexBox>

                    <GwFlexBox justify="start" colspan="3" :noWrap="true">
                        <v-sheet class="mx-1" width="50%">
                            <BaseDatePicker :clearable="false" year default outlined :label="$t('year')"
                                v-model="selectedYear2" />
                        </v-sheet>
                        <v-sheet class="mx-1" width="50%">
                            <BaseDatePicker :clearable="false" month default outlined :label="$t('calculate_until_month')"
                                v-model="selectedUntilMonth2" />
                        </v-sheet>
                    </GwFlexBox>

                    <GwFlexBox colspan="3" class="py-1" justify="end">
                        <BaseButton btn_type="icon" icon_type="process" :btn_text="$t('process')"
                            :disabled="isProcessing || isDisabledProcess2"
                            @onclick="onProcessConfirm('PROCESS', onProcessLending)" />
                        <BaseButton btn_type="icon" icon_type="cancel" :btn_text="$t('cancel')" :disabled="isProcessing"
                            @onclick="onProcessConfirm('CANCEL', onCancelLending)" />

                        <BaseButton btn_type="icon" icon_type="close" :btn_text="$t('close')"
                            :disabled="isProcessing || isDisabledClose2"
                            @onclick=" actionOpenClose2 = 'CLOSE'; onProcessConfirm('CLOSE', onProcess2)" />
                        <BaseButton btn_type="icon" icon_type="open" :btn_text="$t('open')"
                            :disabled="isProcessing || isDisabledOpen2"
                            @onclick=" actionOpenClose2 = 'OPEN'; onProcessConfirm('OPEN', onProcess2)" />
                        <v-spacer></v-spacer>

                        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing"
                            @onclick="onSearch2" />
                        <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing || isDisabledSave2"
                            @onclick="onProcessConfirm('SAVE', onSave2)" />
                    </GwFlexBox>

                    <BaseSelect colspan="3" :outlined="true" :label="$t('employee_type')" v-model="selectedEmpType2"
                        :lstData="lstEmpType2" item-text="NAME" item-value="CODE" />
                    <BaseInput colspan="3" :outlined="true" :clearable="false" :label="$t('name_id')" v-model="searchText2"
                        @keyPressEnter="onSearch2"></BaseInput>
                    <GwFlexBox colspan="3" class="py-1" justify="end" :noWrap="true">
                        <v-sheet class="mx-1" width="50%">
                            <GwFlexBox justify="start" colspan="3" :noWrap="true">
                                <BaseInput :outlined="true" :label="$t('ale_pay')" v-model="alePaySetVal" number>
                                </BaseInput>
                                <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')"
                                    @onclick="onSet2('ALE_PAY')" v-bind:disabled.sync="isProcessing" />
                            </GwFlexBox>
                        </v-sheet>
                        <v-sheet class="mx-1" width="50%">
                            <GwFlexBox justify="start" colspan="3" :noWrap="true">
                                <BaseInput :outlined="true" :label="$t('emp_pay')" v-model="empPaySetVal" number>
                                </BaseInput>
                                <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')"
                                    @onclick="onSet2('EMPLOYEE_PAY')" v-bind:disabled.sync="isProcessing" />
                            </GwFlexBox>
                        </v-sheet>
                    </GwFlexBox>

                    <GwFlexBox colspan="3" class="py-1" justify="end">
                        <span style="font-weight: bold; color: red; font-size:large">{{ $t(msgOpenClose2) }}</span>
                    </GwFlexBox>

                    <BaseGridView :headertype="1" ref='idGrid2' colspan="12" :height="gridHeight2" :header="header2"
                        :editable="true" :id="'idGrid2'"></BaseGridView>

                </GwGridLayout>

            </BaseTab>
        </BaseTabs>

    </v-container>
</template>


<script>
import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';
import EmployeeDialog from '@/components/part/10/controls/hr_employee_dialog.vue';
import HROrg from '@/components/part/10/controls/hr_organization.vue';
import AleUsedPopup from '@/components/part/10/10/1021040_ale_used_popup.vue';
import AleDeductPopup from '@/components/part/10/10/1021040_ale_deduct.vue';
export default {
    layout: 'default',
    middleware: 'user',
    components: {
        'hr-basic-filter': HRBasicFilter,
        'employee-dialog': EmployeeDialog,
        HROrg,
        'ale_used_popup': AleUsedPopup,
        'ale_deduct_popup': AleDeductPopup,
    },


    data: () => ({
        header: [],
        header2: [],
        lstOrg: [],
        lstOrg2: [],
        lstNation: [],
        lstNation2: [],
        lstStatus: [],
        lstStatus2: [],
        lstEmpType: [],
        lstEmpType2: [],
        lstReport: [],
        ynList: [],

        gridHeight: 0,
        gridHeight2: 0,
        isPrinting: false,
        selectedCompany: null,
        selectedCompany2: null,
        selectedOrg: null,
        selectedOrg2: null,
        selectedNation: null,
        selectedNation2: null,
        selectedStatus: null,
        selectedStatus2: null,
        selectedEmpType: null,
        selectedEmpType2: null,
        searchText: '',
        searchText2: '',
        selectedReport: null,
        selectedMonth: null,
        selectedToDate: null,
        selectedJoinFrom: null,
        selectedJoinTo: null,
        selectedLeftFrom: null,
        selectedLeftTo: null,
        selectedPay: null,
        msgOpenClose: null,
        msgOpenClose2: null,

        isDisabledSave: false,
        isDisabledSave2: false,
        isDisabledProcess2: false,
        isDisabledOpen: false,
        isDisabledOpen2: false,
        isDisabledClose: false,
        isDisabledClose2: false,
        actionOpenClose: null,
        actionOpenClose2: null,
        alePaySetVal: null,
        empPaySetVal: null,
        selectedYear2: null,
        selectedUntilMonth2: null,
        params: [],

        dso: {
            type: 'grid',
            selpro: 'hr_sel_1021040_ale',
            updpro: 'hr_upd_1021040_ale',
            elname: [
                "_rowstatus", 'THR_EMP_PK', 'PAY_YN', 'ANNUAL_LEAVE_DAYS_IN_YEAR', 'ALE_ADJUST', 'MONTH'
            ],
        },
        dsoProcess: {
            type: 'process',
            updpro: 'hr_pro_1021040_ale',
        },

        dsoCheckYear: {
            type: 'process',
            updpro: 'HR_PRO_1021040_CHECK_YEAR',
        },


        dso2: {
            type: 'grid',
            selpro: 'hr_sel_1021040_ale_year_amt_v2',
            updpro: 'hr_upd_1021040_ale_year_amt_v2',
            elname: [
                "_rowstatus", 'THR_EMP_PK', 'ALE_PAY', 'EMPLOYEE_PAY', 'ALE_PAY_AMT', 'EMPLOYEE_PAY_AMT', 'BYHAND_YN', 'YEAR'
            ],
        },

        dsoProcessLending: {
            type: 'process',
            updpro: 'HR_PRO_1021040_ale_lending',
        },

        dsoCancelLending: {
            type: 'process',
            updpro: 'HR_pro_1021040_del_lending',
        },

        dsoOpenClose2: {
            type: 'process',
            updpro: 'HR_PRO_1021040_open_close_2',
        },

        dsoCheckYear2: {
            type: 'process',
            updpro: 'hr_pro_1021040_check_pro',
        },
    }),
    watch: {

    },

    computed: {
        user: function () {
            return this.$store.getters["auth/user"];
        },
        limitHeight() {
            return this.windowHeight * 2 / 3
        },
    },

    async created() {
        this.reportjs = require("./js/1021040.js");
        if (!!this.reportjs) {
            Object.assign(this, this.reportjs.default);
        }

        this.lstOrg = await this._getOrgByUser(this.user.PK);
        this.lstOrg2 = await this._getOrgByUser(this.user.PK);
        this.prepareCommonData();
    },
    watch: {
        selectedMonth: function (value) {
            this.onCheckYear();
        },
        selectedYear2: function (value) {
            this.onCheckYear2();
        },
    },

    methods: {
        async prepareCommonData() {
            this.ynList = [
                { CODE: 'Y', NAME: this.$t('yes') },
                { CODE: 'N', NAME: this.$t('no') },
            ];

            this.header = [
                { title: ("pay_yn"), field: "PAY_YN", type: "boolean", editable: true, width: 70, fixed: true },
                { title: ("tco_org_pk"), field: "TCO_ORG_PK", editable: false, type: "list", datasource: { KEY: 'PK', VALUE: 'TEXT', data: this.lstOrg }, fixed: true },
                { title: ("emp_id"), field: "EMP_ID", type: "", fixed: true },
                { title: ("full_name"), field: "FULL_NAME", type: "", fixed: true, width: 250 },
                { title: ("join_dt"), field: "JOIN_DT", type: "date" },

                { title: ("ale_last_year"), field: "ALE_LAST_YEAR", editable: false, type: "number", format: "###,###,###.##" },
                { title: ("annual_leave_days_in_year"), field: "ANNUAL_LEAVE_DAYS_IN_YEAR", editable: true, type: "number", format: "###,###,###.##" },
                { title: ("ale_adjust"), field: "ALE_ADJUST", editable: true, type: "number", format: "###,###,###.##" },
                { title: ("ale_deduct"), field: "ALE_DEDUCT", editable: true, type: "number", format: "###,###,###.##" },
                { title: ("al_real_in_year"), field: "AL_REAL_IN_YEAR", editable: false, type: "number", format: "###,###,###.##" },
                { title: ("al_real"), field: "AL_REAL", editable: false, width: 80, type: "number", format: "###,###,###.##" },
                { title: ("used"), field: "USED", editable: false, width: 80, type: "number", format: "###,###,###.##" },
                { title: ("unused"), field: "UNUSED", editable: false, width: 80, type: "number", format: "###,###,###.##" },
                { title: ("unused_in_year"), field: "UNUSED_IN_YEAR", editable: false, width: 120, type: "number", format: "###,###,###.##" },
                { title: ("unpay"), field: "UNPAY", editable: false, width: 80, type: "number", format: "###,###,###.##" },
                { title: ("mon01"), field: "MON01", editable: false, width: 80, type: "number", format: "###,###,###.##" },
                { title: ("mon02"), field: "MON02", editable: false, width: 80, type: "number", format: "###,###,###.##" },
                { title: ("mon03"), field: "MON03", editable: false, width: 80, type: "number", format: "###,###,###.##" },
                { title: ("mon04"), field: "MON04", editable: false, width: 80, type: "number", format: "###,###,###.##" },
                { title: ("mon05"), field: "MON05", editable: false, width: 80, type: "number", format: "###,###,###.##" },
                { title: ("mon06"), field: "MON06", editable: false, width: 80, type: "number", format: "###,###,###.##" },
                { title: ("mon07"), field: "MON07", editable: false, width: 80, type: "number", format: "###,###,###.##" },
                { title: ("mon08"), field: "MON08", editable: false, width: 80, type: "number", format: "###,###,###.##" },
                { title: ("mon09"), field: "MON09", editable: false, width: 80, type: "number", format: "###,###,###.##" },
                { title: ("mon10"), field: "MON10", editable: false, width: 80, type: "number", format: "###,###,###.##" },
                { title: ("mon11"), field: "MON11", editable: false, width: 80, type: "number", format: "###,###,###.##" },
                { title: ("mon12"), field: "MON12", editable: false, width: 80, type: "number", format: "###,###,###.##" },
            ];

            this.header2 = [
                { title: ("pay_yn"), field: "PAY_YN", type: "boolean", editable: true, width: 70, fixed: true },
                { title: ("tco_org_pk"), field: "TCO_ORG_PK", editable: false, type: "list", datasource: { KEY: 'PK', VALUE: 'TEXT', data: this.lstOrg }, fixed: true },
                { title: ("emp_id"), field: "EMP_ID", type: "", fixed: true },
                { title: ("full_name"), field: "FULL_NAME", type: "", width: 250 },
                { title: ("join_dt"), field: "JOIN_DT", type: "date" },

                { title: ("ale_last_year"), field: "ALE_LAST_YEAR", editable: false, type: "number", format: "###,###,###.##" },
                { title: ("annual_leave_days_in_year"), field: "ANNUAL_LEAVE_DAYS_IN_YEAR", editable: false, type: "number", format: "###,###,###.##" },
                { title: ("ale_adjust"), field: "ALE_ADJUST", editable: false, type: "number", format: "###,###,###.##" },
                { title: ("al_real"), field: "AL_REAL", editable: false, type: "number", format: "###,###,###.##" },
                { title: ("used"), field: "USED", editable: false, type: "number", format: "###,###,###.##" },
                { title: ("last_year_lend"), field: "ALE_FOR_NEXT_YEAR", editable: false, type: "number", format: "###,###,###.##" },
                { title: ("in_year_lend"), field: "ALE_FOR_NEXT_YEAR2", editable: false, type: "number", format: "###,###,###.##" },
                { title: ("unused"), field: "UNUSED", editable: false, type: "number", format: "###,###,###.##" },
                { title: ("ale_pay"), field: "ALE_PAY", editable: true, type: "number", format: "###,###,###.##" },
                { title: ("employee_pay"), field: "EMPLOYEE_PAY", editable: true, type: "number", format: "###,###,###.##" },

                { title: ("salary"), field: "SALARY", editable: false, type: "number", format: "###,###,###.##" },
                { title: ("ale_pay_amt"), field: "ALE_PAY_AMT", editable: true, type: "number", format: "###,###,###.#" },
                { title: ("employee_pay_amt"), field: "EMPLOYEE_PAY_AMT", editable: true, type: "number", format: "###,###,###.#" },
                { title: ("ale_unpay"), field: "ALE_UNPAY", editable: false, type: "number", format: "###,###,###.##" },

                { title: ("byhand_yn"), field: "BYHAND_YN", editable: true, type: "boolean" },

                { title: ("."), field: "THR_EMP_PK", type: "", visible: false },
                { title: ("."), field: "YEAR", type: "", visible: false },
            ];


        },

        async orgchanged(org_pk, org) {
            if (this.selectedCompany != org["TCO_COMPANY_PK"]) {
                this.selectedCompany = org["TCO_COMPANY_PK"];

                this.lstReport = await this._getReportList('1021040', 'ANNUAL', this.selectedCompany);

                let parentCodes = [
                    "HR0009", "HR0022", "HR0017"
                ];
                let listCommonCode = await this._getCommonCode2(parentCodes, this.selectedCompany);

                this.lstNation = [{ CODE: 'ALL', NAME: this.$t("select_all") }, ...listCommonCode[0],];
                this.lstStatus = [{ CODE: 'ALL', NAME: this.$t("select_all") }, ...listCommonCode[1],];
                this.lstEmpType = [{ CODE: 'ALL', NAME: this.$t("select_all") }, ...listCommonCode[2],];

                this.selectedStatus = 'A';
            }
        },

        async orgchanged2(org_pk, org) {
            if (this.selectedCompany2 != org["TCO_COMPANY_PK"]) {
                this.selectedCompany2 = org["TCO_COMPANY_PK"];

                let parentCodes = [
                    "HR0009", "HR0022", "HR0017"
                ];
                let listCommonCode = await this._getCommonCode2(parentCodes, this.selectedCompany2);

                this.lstNation2 = [{ CODE: 'ALL', NAME: this.$t("select_all") }, ...listCommonCode[0],];
                this.lstStatus2 = [{ CODE: 'ALL', NAME: this.$t("select_all") }, ...listCommonCode[1],];
                this.lstEmpType2 = [{ CODE: 'ALL', NAME: this.$t("select_all") }, ...listCommonCode[2],];

                this.selectedStatus2 = 'A';
            }
        },

        async onCheckYear() {
            let loop = 0;
            while (this.selectedOrg == null && loop < 100) {
                loop++;
                await this.wait(100);
            }

            this.dsoCheckYear.para = [this.selectedMonth, this.selectedOrg];

            const result = await this._dsoCall(this.dsoCheckYear, 'process', false);
            if (result) {
                let checkYear = result[0].CHECK_YEAR;
                let checkMonth = result[0].CHECK_MONTH;

                if (checkMonth == 1) {
                    this.msgOpenClose = 'data_closed';
                    this.isDisabledSave = true;
                    this.isDisabledOpen = true;
                    this.isDisabledClose = true;
                } else if (checkYear == 1) {
                    this.msgOpenClose = 'data_closed';
                    this.isDisabledSave = true;
                    this.isDisabledOpen = false;
                    this.isDisabledClose = true;
                }

                if (checkYear != 1 && checkMonth != 1) {
                    this.msgOpenClose = 'data_open';
                    this.isDisabledSave = false;
                    this.isDisabledOpen = true;
                    this.isDisabledClose = false;
                }
            }
        },

        async onCheckYear2() {
            let loop = 0;
            while (this.selectedOrg2 == null && loop < 100) {
                loop++;
                await this.wait(100);
            }

            this.dsoCheckYear2.para = [this.selectedYear2, this.selectedUntilMonth2, this.selectedOrg2];

            const result = await this._dsoCall(this.dsoCheckYear2, 'process', false);
            if (result) {
                let closeYN = result[0].CLOSE_YN;
                let existsYN = result[0].EXISTS_YN;
                let closeALYN = result[0].CLOSE_AL_YN;

                if (closeYN == 1) {
                    this.msgOpenClose2 = 'data_closed';
                    this.isDisabledSave2 = true;
                    this.isDisabledProcess2 = true;
                } else {
                    this.msgOpenClose2 = 'data_open';
                    this.isDisabledSave2 = false;
                    this.isDisabledProcess2 = false;
                }

                if (existsYN == 0) {
                    this.isDisabledOpen2 = true;
                    this.isDisabledClose2 = true;
                    this.isDisabledProcess2 = true;
                } else {

                    if (closeALYN == 1) {
                        this.isDisabledOpen2 = false;
                        this.isDisabledClose2 = true;
                        this.isDisabledProcess2 = true;
                    } else {
                        this.isDisabledOpen2 = true;
                        this.isDisabledClose2 = false;
                        this.isDisabledProcess2 = false;
                    }
                }
            }
        },

        getParameter() {
            let pa = [
                this.selectedOrg, this.selectedNation, this.selectedStatus, this.selectedEmpType, this.searchText
            ];

            pa.push(this.selectedMonth);
            pa.push(this.selectedJoinFrom);
            pa.push(this.selectedJoinTo);
            pa.push(this.selectedLeftFrom);
            pa.push(this.selectedLeftTo);

            return pa;
        },

        getParameter2() {
            let pa = [
                this.selectedOrg2, this.selectedNation2, this.selectedStatus2, this.selectedEmpType2, this.searchText2, this.selectedYear2
            ];

            return pa;
        },

        onSet() {
            let setValue = this.selectedPay;
            this.$refs.idGrid.onSet("PAY_YN", setValue);
        },

        onSet2(col) {

        },

        async onSearch() {
            this.dso.para = this.getParameter();
            await this.$refs.idGrid.onSearch(this.dso);
        },

        async onSave() {
            this.dso.para = this.getParameter();
            await this.$refs.idGrid.onSave(this.dso);
        },

        async onProcess() {
            let pa = [this.selectedMonth, this.selectedOrg, this.actionOpenClose];
            this.dsoProcess.para = pa;

            const result = await this._dsoCall(this.dsoProcess, 'process', true);
            if (result) {
                this.onCheckYear();
                this.onSearch();
            }
        },

        async onPrint() {
            try {
                let pa = this.getParameter();
                let reportInfo = this.lstReport.find(q => q.CODE == this.selectedReport);
                await this.print(this, reportInfo, pa);
            } catch { }
        },

        async onSearch2() {
            this.dso2.para = this.getParameter2();
            await this.$refs.idGrid2.onSearch(this.dso2);
        },

        async onSave2() {
            this.dso2.para = this.getParameter2();
            await this.$refs.idGrid2.onSave(this.dso2);
        },

        async onProcessLending() {
            this.dsoProcessLending.para = [this.selectedYear2, this.selectedUntilMonth2, this.selectedOrg2];
            const result = await this._dsoCall(this.dsoProcessLending, 'process', true);
            if (result) {
                this.onCheckYear2();
                this.onSearch2();
            }
        },

        async onCancelLending() {
            this.dsoCancelLending.para = [this.selectedYear2, this.selectedUntilMonth2, this.selectedOrg2];
            const result = await this._dsoCall(this.dsoCancelLending, 'process', true);
            if (result) {
                this.onCheckYear2();
                this.onSearch2();
            }
        },

        async onProcess2() {
            let pa = [this.selectedYear2, this.selectedUntilMonth2, this.selectedOrg2, this.actionOpenClose2];
            this.dsoOpenClose2.para = pa;

            const result = await this._dsoCall(this.dsoOpenClose2, 'process', true);
            if (result) {
                this.onCheckYear2();
                this.onSearch2();
            }
        },
        onShowPopup(data) {
            if (data.columnindex >= 15) {
                let col = data.columnindex - 14;
                if (col < 10) {
                    col = '0' + col;
                }
                let datas = data.data;
                this.$refs.popupaleused.dialogIsShow = true;
                this.params = [{ EMP_ID: datas.EMP_ID, MON: this.selectedMonth, FLAG: col }];
            }

            if (data.column.datafield === "ALE_DEDUCT") {
                let datas = data.data;
                this.$refs.popupalededuct.dialogIsShow = true;
                this.params = [{ EMP_ID: datas.EMP_ID, WORK_MON: this.selectedMonth }]
            }
        },
    },
}
</script>