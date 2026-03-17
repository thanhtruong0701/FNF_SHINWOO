<template>
    <v-container fluid class="px-0 pt-0" v-resize="onResize">
        <BaseTabs>
            <BaseTab :name="$t('labour_contract')">
                <hr-basic-filter :buttons='button1' :isProcess="isProcessing" @onsearch="onSearch" @onsave="onSave"
                    @ondelete="onDelete" @onReport2="onReport1" @orgchanged="orgchanged" @bizchanged="bizchanged"
                    :menu_cd="'1011030'" :tab_id="'CONTRACT'"></hr-basic-filter>

                <v-row no-gutters class="px-2 py-0" justify="center" align="center">
                    <v-col cols="12" lg="3" class="px-1 py-1">
                        <BaseSelect outlined item-value="CODE" item-text="NAME" :label="$t('contract_type')"
                            :lstData="contractTypeList" v-model="selectedContractType"></BaseSelect>
                    </v-col>
                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                            <v-col cols="12" md="6" class="px-1 py-1">
                                <BaseDatePicker null v-model="selectedFromDate" outlined
                                    :label="$t('end_contract_from')" class="px-0"></BaseDatePicker>
                            </v-col>
                            <v-col cols="12" md="6" class="px-1 py-1">
                                <BaseDatePicker null v-model="selectedToDate" outlined :label="$t('end_contract_to')"
                                    class="px-0"></BaseDatePicker>
                            </v-col>
                        </v-row>
                    </v-col>
                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters justify="start" align="center">
                            <v-col cols="12" md="5" class="px-1 py-1">
                                <BaseSelect outlined item-value="CODE" item-text="NAME" :label="$t('set_data')"
                                    :lstData="setColumnList" v-model="selectedSetColumn"></BaseSelect>
                            </v-col>
                            <!-- SET VALUE TEXT-->
                            <v-col cols="12" md="6" class="px-1 py-1" v-if="selectedSetColumn === 'CONTRACT_TYPE'">
                                <BaseSelect outlined item-value="CODE" item-text="NAME" :label="$t('set_data')"
                                    :lstData="contractTypeGrid" v-model="setColumnValue"></BaseSelect>
                            </v-col>

                            <v-col cols="12" md="1" class="px-1 py-1" v-else>
                                <BaseCheckbox v-model="setColumnValue" true-value="Y" false-value="N" />
                            </v-col>

                            <v-col cols="12" md="1" class="px-1 py-1">
                                <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" @onclick="onSet"
                                    v-bind:disabled.sync="isProcessing" />
                            </v-col>

                        </v-row>
                    </v-col>
                    <v-col cols="12" lg="3" class="px-1 py-1">
                        <v-row no-gutters
                            v-show="selectedSetColumn == 'CONTRACT_TYPE' && contractTypeGrid.findIndex(q => q.CODE == setColumnValue && q.NUM6 == 1) >= 0"
                            align="center" justify="center">
                            <v-col cols="12" lg="6" class="px-1 py-1">
                                <BaseSelect outlined item-value="CODE" item-text="NAME" :label="$t('unit')"
                                    :lstData="lstUnit" v-model="selectedUnit"></BaseSelect>
                            </v-col>
                            <v-col cols="12" lg="6" class="px-1 py-1">
                                <GwFlexBox :noWrap="true">
                                    <BaseInput :outlined="true" :clearable="false" :label="$t('set_data')"
                                        v-model="setColumnDateValue"
                                        v-if="selectedUnit == 'MONTH' || selectedUnit == 'DAY'"></BaseInput>
                                    <BaseDatePicker v-model="setColumnDateValue" outlined :label="$t('set_data')"
                                        class="px-1 py-1" v-else></BaseDatePicker>

                                    <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')"
                                        @onclick="onSetDate" v-bind:disabled.sync="isProcessing" />
                                </GwFlexBox>
                            </v-col>
                        </v-row>
                    </v-col>
                </v-row>

                <BaseGridView :headertype="1" ref='idGrid' :editable="true" :height="limitHeight - 45" :header="header1"
                    :id="'idGrid'" :menu_cd="'1011030'" :tco_company_pk="dataOrgCompany" allow-cookie></BaseGridView>
            </BaseTab>
            <BaseTab :name="$t('appendix')" :eager="false">
                <hr-basic-filter :buttons='button2' :isProcess="isProcessing" @onsearch="onSearch2" @onsave="onSave2"
                    @ondelete="onDelete2" @orgchanged="orgchanged2" @bizchanged="bizchanged2" @onReport2="onReport2"
                    :menu_cd="'1011030'" :tab_id="'APPENDIX'"></hr-basic-filter>

                <v-row no-gutters class="px-2 py-0" justify="center" align="center">
                    <v-col cols="12" lg="3">
                        <v-row no-gutters>
                            <v-col cols="12" lg="6" class="px-1 py-1">
                                <BaseSelect outlined item-value="CODE" item-text="NAME" :label="$t('have_appendix')"
                                    :lstData="ynList" v-model="selectedYN2"></BaseSelect>
                            </v-col>
                            <v-col cols="12" lg="6" class="px-1 py-1">
                                <BaseSelect outlined item-value="CODE" item-text="NAME" :label="$t('contract_type')"
                                    :lstData="contractTypeList2" v-model="selectedContractType2"></BaseSelect>
                            </v-col>
                        </v-row>
                    </v-col>
                    <v-col cols="12" lg="3">
                        <v-row no-gutters>
                            <v-col cols="12" md="6" class="px-1 py-1">
                                <BaseDatePicker null v-model="selectedFromDate2" outlined
                                    :label="$t('end_contract_from')" class="px-0"></BaseDatePicker>
                            </v-col>
                            <v-col cols="12" md="6" class="px-1 py-1">
                                <BaseDatePicker null v-model="selectedToDate2" outlined :label="$t('end_contract_to')"
                                    class="px-0"></BaseDatePicker>
                            </v-col>
                        </v-row>
                    </v-col>
                    <v-col cols="12" lg="3">
                        <v-row no-gutters>
                            <v-col cols="12" :lg="selectedAppendixType2 == 'ALL' ? 12 : 6" class="px-1 py-1">
                                <BaseSelect outlined item-value="CODE" item-text="NAME" :label="$t('appendix_type')"
                                    :lstData="appendixTypeList" v-model="selectedAppendixType2"></BaseSelect>
                            </v-col>
                            <v-col cols="12" lg="6" class="px-1 py-1" v-show="selectedAppendixType2 != 'ALL'">
                                <BaseDatePicker default month v-model="selectedIncreaseMonth2" outlined
                                    :label="$t('work_month')" class="px-0"></BaseDatePicker>
                            </v-col>
                        </v-row>
                    </v-col>
                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters justify="center" align="center">
                            <v-col cols="12" md="5" class="px-1 py-1">
                                <BaseSelect outlined item-value="CODE" item-text="NAME" :label="$t('set_data')"
                                    :lstData="setColumnList2" v-model="selectedSetColumn2"></BaseSelect>
                            </v-col>
                            <!-- SET VALUE TEXT-->
                            <v-col cols="12" md="6" class="px-1 py-1" v-if="selectedSetColumn2 === 'SIGNATURE_DT'">
                                <BaseDatePicker null v-model="setColumnValue2" outlined :label="$t('signature_dt')"
                                    class="px-0"></BaseDatePicker>
                            </v-col>

                            <v-col cols="12" md="6" class="px-1 py-1" v-else>
                                <BaseCheckbox v-model="setColumnValue2" true-value="Y" false-value="N" />
                            </v-col>

                            <v-col cols="12" md="1" class="px-1 py-1">
                                <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" @onclick="onSet2"
                                    v-bind:disabled.sync="isProcessing" />
                            </v-col>
                        </v-row>
                    </v-col>

                </v-row>

                <BaseGridView :headertype="1" ref='idGrid2' :editable="true" :height="limitHeight - 45"
                    :header="header2" :id="'idGrid2'" :menu_cd="'1011030_SW'" :tco_company_pk="dataOrgCompany2"
                    allow-cookie></BaseGridView>
            </BaseTab>


            <BaseTab :name="$t('contract_history')">
                <hr-basic-filter :buttons='["search"]' :isProcess="isProcessing" @onsearch="onSearch3"
                    @orgchanged="orgchanged3" @bizchanged="bizchanged3" @onReport2="onReport3" :menu_cd="'1011030'"
                    :tab_id="'CONTRACT_HIS'"></hr-basic-filter>

                <v-row no-gutters class="px-2 py-0" justify="center" align="center">
                    <v-col cols="12" lg="3" class="px-1 py-1">
                        <BaseSelect outlined item-value="CODE" item-text="NAME" :label="$t('contract_type')"
                            :lstData="contractTypeList3" v-model="selectedContractType3"></BaseSelect>
                    </v-col>
                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                            <v-col cols="12" md="6" class="px-1 py-1">
                                <BaseDatePicker null v-model="selectedFromDate3" outlined
                                    :label="$t('end_contract_from')" class="px-0"></BaseDatePicker>
                            </v-col>
                            <v-col cols="12" md="6" class="px-1 py-1">
                                <BaseDatePicker null v-model="selectedToDate3" outlined :label="$t('end_contract_to')"
                                    class="px-0"></BaseDatePicker>
                            </v-col>
                        </v-row>
                    </v-col>
                    <v-col cols="12" lg="3" class="px-0 py-0">

                    </v-col>
                    <v-col cols="12" lg="3" class="px-1 py-1">
                        <v-row no-gutters>
                            <v-spacer></v-spacer>
                            <BaseButton btn_type="default" icon_type="print" :btn_text="$t('print')"
                                @onclick="onPrintLabourHis" v-bind:disabled.sync="isProcessing" />
                        </v-row>
                    </v-col>
                </v-row>

                <BaseGridView :headertype="1" ref='idGrid3' :editable="false" :height="limitHeight - 40"
                    :header="header3" :id="'idGrid3'" :menu_cd="'1011030'" :tco_company_pk="dataOrgCompany3"
                    allow-cookie></BaseGridView>
            </BaseTab>


            <BaseTab :name="$t('appendix_his')" :eager="false">
                <hr-basic-filter :buttons='["search"]' :isProcess="isProcessing" @onsearch="onSearch4"
                    @orgchanged="orgchanged4" @bizchanged="bizchanged4" @onReport2="onReport4" :menu_cd="'1011030'"
                    :tab_id="'APPENDIX_HIS'"></hr-basic-filter>

                <v-row no-gutters class="px-2 py-0">
                    <v-col cols="12" lg="3" class="px-1 py-1" v-show="false">
                        <BaseSelect outlined item-value="CODE" item-text="NAME" :label="$t('have_appendix')"
                            :lstData="ynList" v-model="selectedYN4"></BaseSelect>
                    </v-col>
                    <v-col cols="12" lg="3" class="px-1 py-1">
                        <BaseSelect outlined item-value="CODE" item-text="NAME" :label="$t('contract_type')"
                            :lstData="contractTypeList4" v-model="selectedContractType4"></BaseSelect>
                    </v-col>
                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                            <v-col cols="12" md="6" class="px-1 py-1">
                                <BaseDatePicker null v-model="selectedFromDate4" outlined
                                    :label="$t('end_contract_from')" class="px-0"></BaseDatePicker>
                            </v-col>
                            <v-col cols="12" md="6" class="px-1 py-1">
                                <BaseDatePicker null v-model="selectedToDate4" outlined :label="$t('end_contract_to')"
                                    class="px-0"></BaseDatePicker>
                            </v-col>
                        </v-row>
                    </v-col>

                    <v-col cols="12" lg="6" class="px-0 py-0">
                        <v-row no-gutters>
                            <v-spacer></v-spacer>
                            <BaseButton btn_type="default" icon_type="print" :btn_text="$t('print')"
                                @onclick="onPrintAppendHis" v-bind:disabled.sync="isProcessing" />
                        </v-row>
                    </v-col>

                </v-row>

                <BaseGridView :headertype="1" ref='idGrid4' :editable="false" :height="limitHeight - 40"
                    :header="header4" :id="'idGrid4'" :menu_cd="'1011030'" :tco_company_pk="dataOrgCompany4"
                    allow-cookie></BaseGridView>
            </BaseTab>


            <BaseTab :name="$t('preparation')" :eager="false">
                <hr-basic-filter :buttons='["search"]' :isProcess="isProcessing" @onsearch="onSearch5"
                    @orgchanged="orgchanged5" @bizchanged="bizchanged5" @onReport2="onReport5" :menu_cd="'1011030'"
                    :tab_id="'PREPARATION'"></hr-basic-filter>

                <v-row no-gutters class="px-2 py-0" align="center">
                    <v-col cols="12" lg="3" class="px-1 py-1">
                        <span class="red--text text-h6"> {{ $t("period_of_signing_labour_contract") }} </span>
                    </v-col>
                    <v-col cols="12" lg="3" class="px-1 py-1">
                        <BaseSelect outlined item-value="CODE" item-text="NAME" :label="$t('current_contract')"
                            :lstData="contractTypeList5" v-model="selectedContractType5"></BaseSelect>
                    </v-col>
                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                            <v-col cols="12" md="6" class="px-1 py-1">
                                <BaseDatePicker null v-model="selectedFromDate5" outlined :label="$t('from_dt')"
                                    class="px-0"></BaseDatePicker>
                            </v-col>
                            <v-col cols="12" md="6" class="px-1 py-1">
                                <BaseDatePicker null v-model="selectedToDate5" outlined :label="$t('to_dt')"
                                    class="px-0"></BaseDatePicker>
                            </v-col>
                        </v-row>
                    </v-col>
                </v-row>

                <BaseGridView :headertype="1" ref='idGrid5' :editable="false" :height="limitHeight - 45"
                    :header="header5" :id="'idGrid5'" :menu_cd="'1011030'" :tco_company_pk="dataOrgCompany5"
                    allow-cookie></BaseGridView>
            </BaseTab>

        </BaseTabs>
    </v-container>
</template>






<script>


import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';
import moment from "moment"
export default {
    layout: 'default',
    middleware: 'user',

    components: {
        'hr-basic-filter': HRBasicFilter,
    },

    data: () => ({
        dataOrgCompany: null,
        dataOrgCompany2: null,
        dataOrgCompany3: null,
        dataOrgCompany4: null,
        dataOrgCompany5: null,
        selectedBizPLace: [],
        selectedBizPLace2: [],
        selectedBizPLace3: [],
        selectedBizPLace4: [],
        selectedBizPLace5: [],

        selectedFromDate: null,
        selectedToDate: null,
        selectedFromDate2: null,
        selectedToDate2: null,
        selectedFromDate3: null,
        selectedToDate3: null,
        selectedFromDate4: null,
        selectedToDate4: null,
        selectedFromDate5: null,
        selectedToDate5: null,
        selectedAppendixType2: null,
        selectedIncreaseMonth2: null,

        salaryStandard: [], // HR0006
        salaryStandard2: [], // HR0006
        salaryStandard3: [], // HR0006
        salaryStandard4: [], // HR0006
        salaryStandard5: [], // HR0006
        allowanceList: [], // HR0019
        allowanceList2: [], // HR0019
        allowanceList3: [], // HR0019
        allowanceList4: [], // HR0019
        allowanceList5: [], // HR0019
        allow2Level: 'N',
        allow2Level2: 'N',
        allow2Level3: 'N',
        allow2Level4: 'N',
        allow2Level5: 'N',

        contractTypeList: [], //HR0001
        contractTypeList2: [], //HR0001
        contractTypeList3: [], //HR0001
        contractTypeList4: [], //HR0001
        contractTypeList5: [], //HR0001
        contractTypeGrid: [], //HR0001
        contractTypeGrid2: [], //HR0001
        contractTypeGrid3: [], //HR0001
        contractTypeGrid4: [], //HR0001
        contractTypeGrid5: [], //HR0001
        probationTypeGrid: [], //HR0002
        probationTypeGrid2: [], //HR0002
        probationTypeGrid3: [], //HR0002
        probationTypeGrid4: [], //HR0002
        probationTypeGrid5: [], //HR0002
        selectedContractType: 'ALL',
        selectedContractType2: 'ALL',
        selectedContractType3: 'ALL',
        selectedContractType4: 'ALL',
        selectedContractType5: null,

        selectedSetColumn: 'CONTRACT_TYPE',
        setColumnValue: '',
        setColumnDateValue: null,

        selectedSetColumn2: 'CREATE_NEW',
        setColumnValue2: '',
        selectedYN2: 'ALL',
        selectedYN4: 'Y',

        header1: [],
        header2: [],
        header3: [],
        header4: [],
        header5: [],
        button1: ['search', 'save', 'delete'],
        button2: ['search', 'save', 'delete'],

        report2: [],
        report3: [],
        report4: [],

        selectedUnit: null,

        dsoLabourContract: {
            type: 'grid',
            selpro: 'hr_sel_1011030_labour_contract',
            updpro: 'hr_upd_1011030_labour_contract',
            elname: [
                "_rowstatus", 'PK', "THR_EMP_PK", "EMP_ID", "JOIN_DT", "CREATE_NEW", "PROB_TYPE", "OLD_CONTRACT_TYPE", "CONTRACT_TYPE",
                "BEGIN_PROBATION", "END_PROBATION", "BEGIN_CONTRACT", "END_CONTRACT", "GET_SALARY", "BASIC_SAL",
                "ALLOW_AMT1", "ALLOW_AMT2", "ALLOW_AMT3", "ALLOW_AMT4", "ALLOW_AMT5", "ALLOW_AMT6", "ALLOW_AMT7", "ALLOW_AMT8", "ALLOW_AMT9", "ALLOW_AMT10",
                "ALLOW_AMT11", "ALLOW_AMT12", "ALLOW_AMT13", "ALLOW_AMT14", "ALLOW_AMT15", "ALLOW_AMT16", "ALLOW_AMT17", "ALLOW_AMT18", "ALLOW_AMT19", "ALLOW_AMT20",
                "CONTRACT_TIMES", "NOTE", "APPROVED_YN"
            ]
        },

        dsoAppendix: {
            type: 'grid',
            selpro: 'hr_sel_1011030_appdx_sw',
            updpro: 'hr_upd_1011030_appdx_sw',
            elname: [
                "_rowstatus", "THR_EMP_PK", "EMP_ID", "THR_LABOUR_CONTRACT_PK", "APPENDIX_TIMES", "CONTRACT_NO", "CONTRACT_TYPE",
                "APPENDIX_NO", "CREATE_NEW", "SIGNATURE_DT", "GET_SALARY", "GET_CONTRACT_DT", "BASIC_SAL",
                "ALLOW_AMT1", "ALLOW_AMT2", "ALLOW_AMT3", "ALLOW_AMT4", "ALLOW_AMT5", "ALLOW_AMT6", "ALLOW_AMT7", "ALLOW_AMT8", "ALLOW_AMT9", "ALLOW_AMT10",
                "ALLOW_AMT11", "ALLOW_AMT12", "ALLOW_AMT13", "ALLOW_AMT14", "ALLOW_AMT15", "ALLOW_AMT16", "ALLOW_AMT17", "ALLOW_AMT18", "ALLOW_AMT19", "ALLOW_AMT20"
            ]
        },

        dsoLabourContractHis: {
            type: 'grid',
            selpro: 'hr_sel_1011030_labour_contract_his',
        },

        dsoAppendixHis: {
            type: 'grid',
            selpro: 'hr_sel_1011030_appdx_contract_his',
        },

        dsoPreparation: {
            type: 'grid',
            selpro: 'hr_sel_1011030_preparation',
        },

        reportjs: null
    }),

    watch: {
        selectedSetColumn(value) {
            if (value) {
                this.setColumnValue = "";
            }
        },

        selectedSetColumn2(value) {
            if (value) {
                this.setColumnValue2 = "";
            }
        },
    },

    created() {
        this.selectedCompany = this.user.TCO_COMPANY_PK;

        this.createHeader();
        this.reportjs = require("./js/1011030.js");
        if (!!this.reportjs) {
            Object.assign(this, this.reportjs.default);
        }
    },

    computed:
    {
        user: function () {
            return this.$store.getters["auth/user"];
        },
        limitHeight() { return this.windowHeight - 260 },
        lstUnit() {
            return [
                { CODE: 'MONTH', NAME: this.$t('month') },
                { CODE: 'DAY', NAME: this.$t('day') },
                { CODE: 'DATE', NAME: this.$t('date') },
            ]
        },
        ynList() {
            return [
                { CODE: 'Y', NAME: this.$t('have_appendix') },
                { CODE: 'N', NAME: this.$t('not_yet') },
                { CODE: 'ALL', NAME: this.$t('select_all') },
            ]
        },
        appendixTypeList() {
            return [
                { CODE: 'ALL', NAME: this.$t('select_all') },
                { CODE: '01', NAME: this.$t('month_salary_increase') },
            ]
        },
        setColumnList() {
            return [
                { CODE: 'CREATE_NEW', NAME: this.$t('create_new') },
                { CODE: 'CONTRACT_TYPE', NAME: this.$t('contract_type') },
                { CODE: 'GET_SALARY', NAME: this.$t('get_salary') },
                { CODE: 'APPROVED_YN', NAME: this.$t('approved_yn') },
            ]
        },
        setColumnList2() {
            return [
                { CODE: 'CREATE_NEW', NAME: this.$t('create_new') },
                { CODE: 'GET_SALARY', NAME: this.$t('get_salary') },
                { CODE: 'GET_CONTRACT_DT', NAME: this.$t('get_contract_dt') },
                { CODE: 'SIGNATURE_DT', NAME: this.$t('signature_dt') },
            ]
        },
    },


    methods: {
        async prepareCommonData() { },
        async orgchanged(org_pk, org) {
            if (this.dataOrgCompany != org["TCO_COMPANY_PK"]) {
                this.dataOrgCompany = org["TCO_COMPANY_PK"];
                await this.getDynamicData();
                this.createHeader();
                this.$refs.idGrid.Clear();
            }
            this.report5 = await this._getReportList('1011030', 'LABOURCONTRACT', this.selectedCompany);
        },

        async bizchanged(biz) {
            this.selectedBizPLace = [...biz];
            try {
                await this.getDynamicData();
                this.createHeader();
                this.$refs.idGrid.Clear();
            } catch { }
        },



        async orgchanged2(org_pk, org) {
            if (this.dataOrgCompany2 != org["TCO_COMPANY_PK"]) {
                this.dataOrgCompany2 = org["TCO_COMPANY_PK"];
                await this.getDynamicData2();
                await this.createHeader2();
                this.$refs.idGrid2.Clear();
            }
        },

        async bizchanged2(biz) {
            this.selectedBizPLace2 = [...biz];
            try {
                await this.getDynamicData2();
                await this.createHeader2();
                this.$refs.idGrid2.Clear();
            } catch { }
        },

        async orgchanged3(org_pk, org) {
            if (this.dataOrgCompany3 != org["TCO_COMPANY_PK"]) {
                this.dataOrgCompany3 = org["TCO_COMPANY_PK"];
                await this.getDynamicData3();
                this.createHeader3();
                this.$refs.idGrid3.Clear();
            }
        },

        async bizchanged3(biz) {
            this.selectedBizPLace3 = [...biz];
            try {
                await this.getDynamicData3();
                this.createHeader3();
                this.$refs.idGrid3.Clear();
            } catch { }
        },

        async orgchanged4(org_pk, org) {
            if (this.dataOrgCompany4 != org["TCO_COMPANY_PK"]) {
                this.dataOrgCompany4 = org["TCO_COMPANY_PK"];
                await this.getDynamicData4();
                await this.createHeader4();
                this.$refs.idGrid4.Clear();
            }
        },

        async bizchanged4(biz) {
            this.selectedBizPLace4 = [...biz];
            try {
                await this.getDynamicData4();
                await this.createHeader4();
                this.$refs.idGrid4.Clear();
            } catch { }
        },

        async orgchanged5(org_pk, org) {
            if (this.dataOrgCompany5 != org["TCO_COMPANY_PK"]) {
                this.dataOrgCompany5 = org["TCO_COMPANY_PK"];
                await this.getDynamicData5();
                await this.createHeader5();
                this.$refs.idGrid5.Clear();
            }
        },

        async bizchanged5(biz) {
            this.selectedBizPLace5 = [...biz];
            try {
                await this.getDynamicData5();
                await this.createHeader5();
                this.$refs.idGrid5.Clear();
            } catch { }
        },

        async getDynamicData() {
            let parentCodes = [
                "HR0001", "HR0002", "HR0006", "HR0019"
            ];
            let listCommonCode = await this._getCommonCode2(parentCodes, this.dataOrgCompany);

            this.contractTypeList = listCommonCode[0];
            this.probationTypeGrid = listCommonCode[1];
            this.salaryStandard = listCommonCode[2];
            this.allowanceList = listCommonCode[3];

            this.contractTypeGrid = JSON.parse(JSON.stringify(this.contractTypeList));
            this.contractTypeList.unshift({ CODE: 'ALL', NAME: this.$t("select_all") });
            let idx = this.salaryStandard.findIndex(x => x.CODE == '22');
            this.allow2Level = 'N';
        },

        async getDynamicData2() {
            let parentCodes = [
                "HR0001", "HR0002", "HR0006", "HR0019"
            ];
            let listCommonCode = await this._getCommonCode2(parentCodes, this.dataOrgCompany2);

            this.contractTypeList2 = listCommonCode[0];
            this.probationTypeGrid2 = listCommonCode[1];
            this.salaryStandard2 = listCommonCode[2];
            this.allowanceList2 = listCommonCode[3];

            this.contractTypeGrid2 = JSON.parse(JSON.stringify(this.contractTypeList2));
            this.contractTypeList2.unshift({ CODE: 'ALL', NAME: this.$t("select_all") });
            let idx = this.salaryStandard2.findIndex(x => x.CODE == '22');
            this.allow2Level2 = 'N';
        },

        async getDynamicData3() {
            let parentCodes = [
                "HR0001", "HR0002", "HR0006", "HR0019"
            ];
            let listCommonCode = await this._getCommonCode2(parentCodes, this.dataOrgCompany3);

            this.contractTypeList3 = listCommonCode[0];
            this.probationTypeGrid3 = listCommonCode[1];
            this.salaryStandard3 = listCommonCode[2];
            this.allowanceList3 = listCommonCode[3];

            this.contractTypeGrid3 = JSON.parse(JSON.stringify(this.contractTypeList3));
            this.contractTypeList3.unshift({ CODE: 'ALL', NAME: this.$t("select_all") });
            let idx = this.salaryStandard3.findIndex(x => x.CODE == '22');
            this.allow2Level3 = 'N';
        },

        async getDynamicData4() {
            let parentCodes = [
                "HR0001", "HR0002", "HR0006", "HR0019"
            ];
            let listCommonCode = await this._getCommonCode2(parentCodes, this.dataOrgCompany4);

            this.contractTypeList4 = listCommonCode[0];
            this.probationTypeGrid4 = listCommonCode[1];
            this.salaryStandard4 = listCommonCode[2];
            this.allowanceList4 = listCommonCode[3];

            this.contractTypeGrid4 = JSON.parse(JSON.stringify(this.contractTypeList4));
            this.contractTypeList4.unshift({ CODE: 'ALL', NAME: this.$t("select_all") });
            let idx = this.salaryStandard4.findIndex(x => x.CODE == '22');
            this.allow2Level4 = 'N';
        },

        async getDynamicData5() {
            let parentCodes = [
                "HR0001", "HR0002", "HR0006", "HR0019"
            ];
            let listCommonCode = await this._getCommonCode2(parentCodes, this.dataOrgCompany5, false, this.selectedBizPLace5 ? this.selectedBizPLace5.join(',') : '');

            this.contractTypeList5 = [{ CODE: 'ALL', NAME: this.$t("select_all") }, ...listCommonCode[0]];
            this.probationTypeGrid5 = listCommonCode[1];
            this.salaryStandard5 = listCommonCode[2];
            this.allowanceList5 = listCommonCode[3];

            this.contractTypeGrid5 = JSON.parse(JSON.stringify(this.contractTypeList));

            let idx = this.salaryStandard5.findIndex(x => x.CODE == '22');
            this.allow2Level5 = 'N';
        },

        createHeader() {
            this.header1 = [
                { title: ("org"), field: "ORG_NM", type: "", width: 200, fixed: true },
                { title: ("emp_id"), field: "EMP_ID", type: "", fixed: true },
                { title: ("full_name"), field: "FULL_NAME", type: "", width: 250 },
                { title: ("join_dt"), field: "JOIN_DT", type: "date", editable: false },
                { title: ("contract_no"), field: "CONTRACT_NO", type: "", width: 150 },
                { title: ("create_new"), field: "CREATE_NEW", type: "boolean", editable: true },
                { title: ("prob_type"), field: "PROB_TYPE", type: "list", editable: true, datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.probationTypeGrid } },
                { title: ("begin_probation"), field: "BEGIN_PROBATION", type: "date", editable: false },
                { title: ("end_probation"), field: "END_PROBATION", type: "date", editable: true },
                { title: ("contract_type"), field: "CONTRACT_TYPE", type: "list", editable: true, datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.contractTypeGrid } },
                { title: ("begin_contract"), field: "BEGIN_CONTRACT", type: "date", editable: false },
                { title: ("end_contract"), field: "END_CONTRACT", type: "date", editable: true },
                { title: ("get_salary"), field: "GET_SALARY", type: "boolean", editable: true },
                { title: ("basic_sal"), field: "BASIC_SAL", type: "", editable: true, format: "###,###,###.##" },
            ];

            let loopAllow = 1;
            if (this.allow2Level == 'Y') loopAllow = 2;

            for (let i = 0; i < loopAllow; i++) {
                let level = (i == 0 && this.allow2Level == 'Y') ? ' LV1' : ((i == 1 && this.allow2Level == 'Y') ? ' LV2' : '');
                this.allowanceList.forEach((x, idx) => {
                    if (x.NUM1 === '1') {
                        this.header1.push({ title: x.NAME + level, field: "ALLOW_AMT" + (idx + 1) + (this.allow2Level == 'Y' && i == 0 ? '_L1' : ''), type: "number", editable: true, format: "###,###,###.##", isAdditionColumn: true },)
                    }
                });
            }

            this.header1.push({ title: ("contract_times"), field: "CONTRACT_TIMES", type: "", editable: false },)
            this.header1.push({ title: ("note"), field: "NOTE", type: "", editable: true },)
        },

        async createHeader2() {
            let loopAllow = 1;
            if (this.allow2Level2 == 'Y') loopAllow = 2;

            this.header2 = [
                { title: ("org"), field: "ORG_NM", type: "", width: 200, fixed: true },
                { title: ("emp_id"), field: "EMP_ID", type: "", fixed: true },
                { title: ("full_name"), field: "FULL_NAME", type: "", width: 250 },
                { title: ("join_dt"), field: "JOIN_DT", type: "date", editable: false },
                { title: ("contract_no"), field: "CONTRACT_NO", type: "", width: 150 },
                { title: ("contract_type"), field: "CONTRACT_TYPE", type: "list", editable: true, datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.contractTypeGrid2 } },
                { title: ("appendix_no"), field: "APPENDIX_NO", type: "" },
                { title: ("create_new"), field: "CREATE_NEW", type: "boolean", editable: true },
                { title: ("signature_dt"), field: "SIGNATURE_DT", type: "date", editable: true },
                { title: ("get_salary"), field: "GET_SALARY", type: "boolean", editable: true },
                { title: ("get_contract_dt"), field: "GET_CONTRACT_DT", type: "boolean", editable: true },
                { title: ("basic_sal"), field: "BASIC_SAL", type: "", editable: true, format: "###,###,###.##" },
            ];

            for (let i = 0; i < loopAllow; i++) {
                let level = (i == 0 && this.allow2Level2 == 'Y') ? ' LV1' : ((i == 1 && this.allow2Level2 == 'Y') ? ' LV2' : '');
                this.allowanceList2.forEach((x, idx) => {
                    if (x.NUM1 === '1') {
                        this.header2.push({ title: x.NAME + level, field: "ALLOW_AMT" + (idx + 1) + (this.allow2Level2 == 'Y' && i == 0 ? '_L1' : ''), type: "number", editable: true, format: "###,###,###.##", isAdditionColumn: true },)
                    }
                });
            }

            this.header2.push({ title: ("appendix_times"), field: "APPENDIX_TIMES", type: "", editable: false },)
        },

        createHeader3() {
            this.header3 = [
                { title: ("org"), field: "ORG_NM", type: "", width: 200, fixed: true },
                { title: ("emp_id"), field: "EMP_ID", type: "", fixed: true },
                { title: ("full_name"), field: "FULL_NAME", type: "", width: 250 },
                { title: ("join_dt"), field: "JOIN_DT", type: "date", editable: false },
                { title: ("contract_no"), field: "CONTRACT_NO", type: "", width: 150 },
                { title: ("prob_type"), field: "PROB_TYPE", type: "list", editable: false, datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.probationTypeGrid3 } },
                { title: ("begin_probation"), field: "BEGIN_PROBATION", type: "date", editable: false },
                { title: ("end_probation"), field: "END_PROBATION", type: "date", editable: false },
                { title: ("contract_type"), field: "CONTRACT_TYPE", type: "list", editable: false, datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.contractTypeGrid3 } },
                { title: ("begin_contract"), field: "BEGIN_CONTRACT", type: "date", editable: false },
                { title: ("end_contract"), field: "END_CONTRACT", type: "date", editable: false },
                { title: ("basic_sal"), field: "BASIC_SAL", type: "", editable: false, format: "###,###,###.##" },
            ];

            let loopAllow = 1;
            if (this.allow2Level3 == 'Y') loopAllow = 2;

            for (let i = 0; i < loopAllow; i++) {
                let level = (i == 0 && this.allow2Level3 == 'Y') ? ' LV1' : ((i == 1 && this.allow2Level3 == 'Y') ? ' LV2' : '');
                this.allowanceList3.forEach((x, idx) => {
                    if (x.NUM1 === '1') {
                        this.header3.push({ title: x.NAME + level, field: "ALLOW_AMT" + (idx + 1) + (this.allow2Level3 == 'Y' && i == 0 ? '_L1' : ''), type: "number", editable: false, format: "###,###,###.##", isAdditionColumn: true },)
                    }
                });
            }

            this.header3.push({ title: ("contract_times"), field: "CONTRACT_TIMES", type: "", editable: false },)
            this.header3.push({ title: ("note"), field: "NOTE", type: "", editable: false },)
        },

        async createHeader4() {
            let loopAllow = 1;
            if (this.allow2Level4 == 'Y') loopAllow = 2;

            this.header4 = [
                { title: ("org"), field: "ORG_NM", type: "", width: 200, fixed: true },
                { title: ("emp_id"), field: "EMP_ID", type: "", fixed: true },
                { title: ("full_name"), field: "FULL_NAME", type: "", width: 250 },
                { title: ("join_dt"), field: "JOIN_DT", type: "date", editable: false },
                { title: ("contract_no"), field: "CONTRACT_NO", type: "", width: 150 },
                { title: ("contract_type"), field: "CONTRACT_TYPE", type: "list", editable: true, datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.contractTypeGrid4 } },
                { title: ("appendix_no"), field: "APPENDIX_NO", type: "" },
                { title: ("signature_dt"), field: "SIGNATURE_DT", type: "date", editable: true },
                { title: ("basic_sal"), field: "BASIC_SAL", type: "", editable: true, format: "###,###,###.##" },
            ];

            for (let i = 0; i < loopAllow; i++) {
                let level = (i == 0 && this.allow2Level4 == 'Y') ? ' LV1' : ((i == 1 && this.allow2Level4 == 'Y') ? ' LV2' : '');
                this.allowanceList4.forEach((x, idx) => {
                    if (x.NUM1 === '1') {
                        this.header4.push({ title: x.NAME + level, field: "ALLOW_AMT" + (idx + 1) + (this.allow2Level4 == 'Y' && i == 0 ? '_L1' : ''), type: "number", editable: true, format: "###,###,###.##", isAdditionColumn: true },)
                    }
                });
            }

            this.header4.push({ title: ("appendix_times"), field: "APPENDIX_TIMES", type: "", editable: false },)
        },

        createHeader5() {
            let loopAllow = 1;
            if (this.allow2Level5 == 'Y') loopAllow = 2;
            this.header5 = [
                { title: ("org"), field: "ORG_NM", type: "", width: 200, fixed: true },
                { title: ("emp_id"), field: "EMP_ID", type: "", fixed: true },
                { title: ("full_name"), field: "FULL_NAME", type: "", width: 250 },
                { title: ("join_dt"), field: "JOIN_DT", type: "date", editable: false },
                { title: ("contract_no"), field: "CONTRACT_NO", type: "", width: 150 },
                { title: ("prob_type"), field: "PROB_TYPE", type: "list", editable: false, datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.probationTypeGrid5 } },
                { title: ("begin_probation"), field: "BEGIN_PROBATION", type: "date", editable: false },
                { title: ("end_probation"), field: "END_PROBATION", type: "date", editable: false },
                { title: ("contract_type"), field: "CONTRACT_TYPE", type: "list", editable: false, datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.contractTypeGrid5 } },
                { title: ("begin_contract"), field: "BEGIN_CONTRACT", type: "date", editable: false },
                { title: ("end_contract"), field: "END_CONTRACT", type: "date", editable: false },
                { title: ("next_contract_type"), field: "NEXT_CONTRACT_TYPE", type: "list", editable: false, datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.contractTypeGrid5 } },
                { title: ("basic_sal"), field: "BASIC_SAL", type: "", editable: false, format: "###,###,###.##" },
            ];

            for (let i = 0; i < loopAllow; i++) {
                let level = (i == 0 && this.allow2Level5 == 'Y') ? ' LV1' : ((i == 1 && this.allow2Level5 == 'Y') ? ' LV2' : '');
                this.allowanceList5.forEach((x, idx) => {
                    if (x.NUM1 === '1') {
                        this.header5.push({ title: x.NAME + level, field: "ALLOW_AMT" + (idx + 1) + (this.allow2Level5 == 'Y' && i == 0 ? '_L1' : ''), type: "number", editable: false, format: "###,###,###.##", isAdditionColumn: true },)
                    }
                });
            }

            this.header5.push({ title: ("contract_times"), field: "CONTRACT_TIMES", type: "", editable: false },)
            this.header5.push({ title: ("note"), field: "NOTE", type: "", editable: false },)
        },

        isNullOrEmpty(str) {
            return str == null || str == "";
        },

        //tab 1 process===================================================================
        //================================================================================
        onSet() {
            let setValue = this.setColumnValue;
            this.$refs.idGrid.onSet(this.selectedSetColumn, setValue);
        },

        onSetDate() {
            if (this.setColumnDateValue != null && this.setColumnDateValue != "") {
                //let datas = this.$refs.idGrid.getData();
                let selectedIndex = this.$refs.idGrid.onSelectedIndex();
                let control = this.$refs.idGrid.getControl();
                let contractType = this.contractTypeGrid.find(q => q.CODE == this.setColumnValue);

                if (selectedIndex) {
                    if (!Array.isArray(selectedIndex)) {
                        selectedIndex = [selectedIndex];
                    }
                } else {
                    selectedIndex = [];
                }

                control.beginupdate();

                selectedIndex.forEach(idx => {
                    let rowData = control.getrowdata(idx);
                    if (rowData.CONTRACT_TYPE == contractType.CODE) {
                        let startDate = null;
                        let endDate = null;

                        if (this.isNullOrEmpty(rowData.BEGIN_CONTRACT)) {
                            if (rowData.PROB_TYPE == "00") { //no probation
                                startDate = moment(rowData.BEGIN_PROBATION, "YYYYMMDD");
                            } else {
                                startDate = moment(rowData.END_PROBATION, "YYYYMMDD").add(1, 'days');
                            }
                        } else {
                            startDate = moment(rowData.BEGIN_CONTRACT, "YYYYMMDD");
                        }

                        switch (this.selectedUnit) {
                            case "MONTH": {
                                endDate = startDate.add(this.setColumnDateValue, 'months').format("YYYYMMDD");
                                break;
                            }
                            case "DAY": {
                                endDate = startDate.add(this.setColumnDateValue, 'days').format("YYYYMMDD");
                                break;
                            }
                            case "DATE": {
                                endDate = this.setColumnDateValue;
                                break;
                            }
                        }
                        control.setcellvalue(idx, "END_CONTRACT", endDate);
                    }
                })


                control.endupdate();

            } else {
                this.showNotification("warning", this.$t("set_data_cannot_be_empty"), "");
            }
        },

        getParameters(p_search) {
            let pa = p_search;
            pa.push(this.selectedContractType);
            pa.push(this.selectedFromDate);
            pa.push(this.selectedToDate);
            return pa;
        },

        async onSearch(p_search) {
            this.dsoLabourContract.para = this.getParameters(p_search);
            this.$refs.idGrid.onSearch(this.dsoLabourContract);
        },

        async onSearch3(p_search) {
            let pa = p_search;
            pa.push(this.selectedContractType3);
            pa.push(this.selectedFromDate3);
            pa.push(this.selectedToDate3);

            this.dsoLabourContractHis.para = pa;
            this.$refs.idGrid3.onSearch(this.dsoLabourContractHis);
        },

        onDelete(p_search) {
            this.dsoLabourContract.para = this.getParameters(p_search);
            this.$refs.idGrid.onDelete(this.dsoLabourContract);
        },

        async onSave(p_search) {
            this.dsoLabourContract.para = this.getParameters(p_search);
            if (this.validateLabour()) {
                this.$refs.idGrid.onSave(this.dsoLabourContract);
            }
        },

        validateLabour() {

            let lstTermContracts = this.contractTypeGrid.filter(q => q.NUM6 == 1).map(q => { return q.CODE });

            let dataLabours = this.$refs.idGrid.getData();
            let b = true;
            for (let i = 0; i < dataLabours.length; i++) {
                let x = dataLabours[i];
                if (x._rowstatus == 'u') {
                    if ((x.CREATE_NEW == 'Y' || x.CREATE_NEW == true) && x.OLD_CONTRACT_TYPE == x.CONTRACT_TYPE) {
                        this.showNotification("danger", this.$t("select_new_contract_row") + " " + (i + 1), "", 3000);
                        b = false;
                        break;
                    }

                    //check contract fixed term ko dc quá 36 tháng
                    if (lstTermContracts.includes(x.CONTRACT_TYPE)) {
                        if (this.isNullOrEmpty(x.END_CONTRACT)) {
                            this.showNotification("danger", `${x.EMP_ID} - ${x.FULL_NAME}: ${this.$t("end_contract_for_fix_term_cannot_be_empty")}`, "", 3000);
                            b = false;
                            break;
                        }

                        let startDate = null;
                        let endDate = moment(x.END_CONTRACT, "YYYYMMDD");

                        if (this.isNullOrEmpty(x.BEGIN_CONTRACT)) {
                            if (x.PROB_TYPE == "00") { //no probation
                                startDate = moment(x.BEGIN_PROBATION, "YYYYMMDD");
                            } else {
                                startDate = moment(x.END_PROBATION, "YYYYMMDD").add(1, 'days');
                            }
                        } else {
                            startDate = moment(x.BEGIN_CONTRACT, "YYYYMMDD");
                        }

                        let months = endDate.diff(startDate, 'months', true);
                        if (months > 36) {
                            this.showNotification("danger", `${x.EMP_ID} - ${x.FULL_NAME}: ${this.$t("contract_exceed_36_months")}`, "", 3000);
                            b = false;
                            break;
                        } else if (months < 0) {
                            this.showNotification("danger", `${x.EMP_ID} - ${x.FULL_NAME}: ${this.$t("start_date_larger_then_end_date")}`, "", 3000);
                            b = false;
                            break;
                        }
                    }
                }
            }
            return b;
        },

        //tab 2 process===================================================================
        //================================================================================
        onSet2() {
            let setValue = this.selectedSetColumn2 === 'SIGNATURE_DT' ? this.setColumnValue2.replace(/[^0-9]/g, '') : this.setColumnValue2;
            this.$refs.idGrid2.onSet(this.selectedSetColumn2, setValue);
        },

        getParameters2(p_search) {
            let pa = p_search;
            pa.push(this.selectedYN2);
            pa.push(this.selectedContractType2);
            pa.push(this.selectedFromDate2);
            pa.push(this.selectedToDate2);
            pa.push(this.selectedAppendixType2);
            pa.push(this.selectedIncreaseMonth2);
            return pa
        },

        async onSearch2(p_search) {
            this.dsoAppendix.para = this.getParameters2(p_search);
            this.$refs.idGrid2.onSearch(this.dsoAppendix);

        },

        async onSearch4(p_search) {
            let pa = p_search;
            pa.push(this.selectedYN4);
            pa.push(this.selectedContractType4);
            pa.push(this.selectedFromDate4);
            pa.push(this.selectedToDate4);

            this.dsoAppendixHis.para = pa;
            this.$refs.idGrid4.onSearch(this.dsoAppendixHis);
        },

        onDelete2(p_search) {
            this.dsoAppendix.para = this.getParameters2(p_search);
            this.$refs.idGrid2.onDelete(this.dsoAppendix);
        },

        async onSave2(p_search) {
            this.dsoAppendix.para = this.getParameters2(p_search);
            this.$refs.idGrid2.onSave(this.dsoAppendix);
        },

        onSearch5(p_search) {
            if (!(this.selectedFromDate5 && this.selectedToDate5)) {
                this.showNotification("warning", this.$t("please_select_period"), "", 3000);
                return;
            }

            let pa = p_search;
            pa.push(this.selectedContractType5);
            pa.push(this.selectedFromDate5);
            pa.push(this.selectedToDate5);


            this.dsoPreparation.para = pa;
            this.$refs.idGrid5.onSearch(this.dsoPreparation);

        },

        async onReport1(reportInfo, p_search) {
            await this.print(this, reportInfo, p_search);
        },

        async onReport2(reportInfo, p_search) {
            await this.print2(this, reportInfo, p_search);
        },

        async onReport3(reportInfo, p_search) {
            await this.print3(this, reportInfo, p_search);
        },

        async onReport4(reportInfo, p_search) {
            await this.print4(this, reportInfo, p_search);
        },

        async onReport5(reportInfo, p_search) {
            await this.print5(this, reportInfo, p_search);
        },

        async onPrintLabourHis() {
            await this._clearCache("N");
            this.isProcessing = true;
            let datas = [];
            let reportList = [];
            let selectedData = this.$refs.idGrid3.onSelectedData();

            if (selectedData == undefined) {
                this.isProcessing = false;
                return;
            }

            let dsoReportList = {
                type: 'grid',
                selpro: 'sys_sel_report_mng_list_v2',
                para: ['1011030', 'idGrid', this.dataOrgCompany3],
            };

            const result = await this._dsoCall(dsoReportList, 'select', false);
            if (result) {
                reportList = result;
            }

            if (Array.isArray(selectedData)) {
                datas = [...selectedData];
            } else {
                datas = [selectedData];
            }

            let contractTypes = Array.from(new Set(Array.from(datas, (x) => x["CONTRACT_TYPE"])));

            if (contractTypes.length != 1) {
                this.showNotification("warning", this.$t("please_select_1_kind_contract"), "");
                this.isProcessing = false;
                return;
            }

            let reportInfo = this.contractTypeList3.find((x) => x.CODE == contractTypes[0]);
            let NUM10 = reportInfo.NUM10
            let report = reportList.find((x) => x.TEMPLATE_TYPE == NUM10);
            let selectedPK = [];

            if (report["TABLE_COLUMN_PK"]) {
                datas.forEach(q => {
                    selectedPK.push(q[report["TABLE_COLUMN_PK"]]);
                })
            }


            let model = {
                PK: report.PK,
                para: [null, null, null, null, null, null, null, null],
                data: null,
                selected: selectedPK.join(",")
            };

            const res = await this.$axios.$post("/dso/makereport2", { responseType: "blob", model: model, rtnURL: 'Y' });


            var tag_a = document.createElement("a");
            document.body.appendChild(tag_a);
            tag_a.style = "display: none";
            tag_a.href = res;
            tag_a.download = "contract." + report["FILE_TYPE"];
            tag_a.click();
            tag_a.remove();


            this.isProcessing = false;
        },



        async onPrintAppendHis() {
            await this._clearCache("N");
            this.isProcessing = true;
            let datas = [];
            let reportList = [];
            let selectedData = this.$refs.idGrid4.onSelectedData();

            if (selectedData == undefined) {
                this.isProcessing = false;
                return;
            }

            let dsoReportList = {
                type: 'grid',
                selpro: 'sys_sel_report_mng_list_v2',
                para: ['1011030_SW', 'idGrid2', this.dataOrgCompany4],
            };

            const result = await this._dsoCall(dsoReportList, 'select', false);
            if (result) {
                reportList = result;
            }

            if (Array.isArray(selectedData)) {
                datas = [...selectedData];
            } else {
                datas = [selectedData];
            }

            let report = reportList.find((x) => x.TEMPLATE_TYPE == "03"); //appendix
            let selectedPK = [];

            if (report["TABLE_COLUMN_PK"]) {
                datas.forEach(q => {
                    selectedPK.push(q[report["TABLE_COLUMN_PK"]]);
                })
            }


            let model = {
                PK: report.PK,
                para: [null, null, null, null, null, null, null, null, null, null, null],
                data: null,
                selected: selectedPK.join(",")
            };

            const res = await this.$axios.$post("/dso/makereport2", { responseType: "blob", model: model, rtnURL: 'Y' });


            var tag_a = document.createElement("a");
            document.body.appendChild(tag_a);
            tag_a.style = "display: none";
            tag_a.href = res;
            tag_a.download = "appendix." + report["FILE_TYPE"];
            tag_a.click();
            tag_a.remove();


            this.isProcessing = false;
        },


    }
}
</script>
