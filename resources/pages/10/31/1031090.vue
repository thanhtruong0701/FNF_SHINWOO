<template>
    <v-container fluid class="px-0 pt-0" v-resize="onResize">
        <BaseTabs>
            <BaseTab :name="$t('formula')">
                <v-row no-gutters class="px-0 py-0" align="center" justify="center">
                    <v-col cols="8">
                        <v-row no-gutters>
                            <v-spacer></v-spacer>
                            <font style="font-weight: bold !important" class="red--text">{{ selectedCloseYN == 'Y' ?
                                $t('bonus_closed') : (selectedCloseYN == 'N' ? $t('bonus_open') : $t('not_exists')) }}
                            </font>

                            <BaseButton btn_type="default" icon_type="open" :btn_text="$t('open')"
                                @onclick="onProcessConfirm('OPEN', onOpenBonus)"
                                :disabled="selectedCloseYN == 'N' || selectedCloseYN == null || isProcessing" />
                            <BaseButton btn_type="default" icon_type="close" :btn_text="$t('close')"
                                @onclick="onProcessConfirm('CLOSE', onCloseBonus)"
                                :disabled="selectedCloseYN == 'Y' || selectedCloseYN == null || isProcessing" />
                            <BaseButton btn_type="default" icon_type="save" :btn_text="$t('save')"
                                @onclick="onProcessConfirm('SAVE', onSaveBonus)"
                                :disabled="selectedCloseYN == 'Y' || isProcessing" />
                        </v-row>


                        <v-row no-gutters>
                            <v-col cols="12" md="3" class="px-1 py-1">
                                <BaseSelect :outlined="true" item-value="PK" item-text="TEXT" :label="$t('company')"
                                    :lstData="companyList" v-model="selectedCompany"> </BaseSelect>
                            </v-col>
                            <v-col cols="12" md="3" class="px-1 py-1">
                                <BaseDatePicker year default v-model="selectedYear" outlined :label="$t('year')"
                                    :clearable="false"></BaseDatePicker>
                            </v-col>
                            <v-col cols="12" md="6" class="px-1 py-1">
                                <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('times')"
                                    :lstData="lstTimes" v-model="selectedTimes"> </BaseSelect>
                            </v-col>
                        </v-row>

                        <v-row no-gutters>
                            <v-col cols="12" md="3" class="px-1 py-1">
                                <BaseDatePicker default v-model="data.TO_DT" outlined :label="$t('seniority_until_date')"
                                    :clearable="false"></BaseDatePicker>
                            </v-col>
                            <v-col cols="12" md="3" class="px-1 py-1">
                                <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('unit')"
                                    :lstData="lstUnit" v-model="data.UNIT"> </BaseSelect>
                            </v-col>
                            <v-col cols="12" md="3" class="px-1 py-1">
                                <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('option')"
                                    :lstData="lstOption" v-model="data.INCLUDE_OPTION"> </BaseSelect>
                            </v-col>
                            <v-col cols="12" md="3" class="px-1 py-1">
                                <BaseDatePicker month null v-model="data.INCLUDE_MONTH" outlined :label="$t('salary_month')"
                                    :clearable="false"></BaseDatePicker>
                            </v-col>
                        </v-row>

                        <v-row no-gutters>
                            <v-col cols="12" md="12" class="px-1 py-1">
                                <BaseTextarea outlined v-model="data.REMARK" :label="$t('remark')" rows="2" no-resize>
                                </BaseTextarea>
                            </v-col>
                        </v-row>

                        <v-row class='my-0 py-0'>
                            <v-col cols='12' class='my-0 py-0'>
                                <v-card-title class="subtitle-1 primary-gradient white--text py-1">
                                    <span>{{ $t('condition') }}</span>
                                </v-card-title>
                            </v-col>
                        </v-row>

                        <v-row no-gutters align="center" justify="center">
                            <v-col cols="12" md="3" class="px-1 py-1 black--text subtitle-1"
                                style="font-weight: bold !important" align="center">
                                {{ $t('join_dt') }}
                            </v-col>
                            <v-col cols="12" md="3" class="px-1 py-1">
                                <BaseDatePicker default v-model="data.JOIN_FROM" outlined :label="$t('from_dt')"
                                    :clearable="false"></BaseDatePicker>
                            </v-col>
                            <v-col cols="12" md="3" class="px-1 py-1">
                                <BaseDatePicker default v-model="data.JOIN_TO" outlined :label="$t('to_dt')"
                                    :clearable="false"></BaseDatePicker>
                            </v-col>
                            <v-col cols="12" md="3" class="px-1 py-1">
                                <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('pay_yn')"
                                    :lstData="lstPayYn" v-model="data.JOIN_DT_YN"> </BaseSelect>
                            </v-col>
                        </v-row>

                        <v-row no-gutters align="center" justify="center">
                            <v-col cols="12" md="3" class="px-1 py-1 black--text subtitle-1"
                                style="font-weight: bold !important" align="center">
                                {{ $t('left_dt') }}
                            </v-col>
                            <v-col cols="12" md="3" class="px-1 py-1">
                                <BaseDatePicker default v-model="data.LEFT_FROM" outlined :label="$t('from_dt')"
                                    :clearable="false"></BaseDatePicker>
                            </v-col>
                            <v-col cols="12" md="3" class="px-1 py-1">
                                <BaseDatePicker default v-model="data.LEFT_TO" outlined :label="$t('to_dt')"
                                    :clearable="false"></BaseDatePicker>
                            </v-col>
                            <v-col cols="12" md="3" class="px-1 py-1">
                                <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('pay_yn')"
                                    :lstData="lstPayYn" v-model="data.LEFT_DT_YN"> </BaseSelect>
                            </v-col>
                        </v-row>

                        <v-row no-gutters align="center" justify="center">
                            <v-col cols="12" md="3" class="px-1 py-1 black--text subtitle-1"
                                style="font-weight: bold !important" align="center">
                                {{ $t('contract_type') }}
                            </v-col>
                            <v-col cols="12" md="6" class="px-1 py-1">
                                <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('contract_type')"
                                    :lstData="lstContractType" v-model="data.CONTRACT_KIND" null> </BaseSelect>
                            </v-col>
                            <v-col cols="12" md="3" class="px-1 py-1">
                                <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('pay_yn')"
                                    :lstData="lstPayYn" v-model="data.CONTRACT_YN"> </BaseSelect>
                            </v-col>

                        </v-row>
                    </v-col>
                </v-row>

                <v-row class='my-0 py-0'>
                    <v-col cols='12' class='my-0 py-0'>
                        <v-card-title class="subtitle-1 primary-gradient white--text py-1">
                            <span>{{ $t('detail') }}</span>
                        </v-card-title>
                    </v-col>
                </v-row>

                <v-row no-gutters>
                    <v-spacer></v-spacer>
                    <BaseButton btn_type="default" icon_type="add" :btn_text="$t('add')" @onclick="onAddFormulaDetail" />
                    <BaseButton btn_type="default" icon_type="delete" :btn_text="$t('delete')"
                        @onclick="onDeleteFormulaDetail(true)" />
                    <BaseButton btn_type="default" icon_type="undelete" :btn_text="$t('undelete')"
                        @onclick="onDeleteFormulaDetail(false)" />
                </v-row>

                <BaseGridView :headertype="1" ref='gridFormulaDetail' :height="limitHeight - 60"
                    :header="headerFormulaDetail" :editable="true" :selectionmode="'singlecell'"></BaseGridView>


            </BaseTab>

            <BaseTab :name="$t('process')">
                <v-row class="px-4 " justify="center" align="center">
                    <v-col cols="12" lg="3" class="py-1 px-1">
                        <BaseSelect :outlined="true" item-value="PK" item-text="TEXT" :label="$t('company')"
                            :lstData="companyList" v-model="selectedCompany2"> </BaseSelect>
                    </v-col>
                    <v-col cols="12" lg="3" class="px-1 py-1">
                        <BaseDatePicker year default v-model="selectedYear2" outlined :label="$t('year')"
                            :clearable="false"></BaseDatePicker>
                    </v-col>
                    <v-col cols="12" lg="3" class="px-1 py-1">
                        <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('times')"
                            :lstData="lstTimes" v-model="selectedTimes2"> </BaseSelect>
                    </v-col>

                    <v-col cols="12" lg="3" class="px-1 py-1">
                        <table cellspacing="0" cellspading="0" style="width: 100%; height: 100%">
                            <tr>
                                <td style="width:50%">
                                    <BaseInput :outlined="true" :label="$t('exchange_rate')" v-model="selectedExchangeRate"
                                        number />
                                </td>
                                <td align="right">
                                    <font style="font-weight: bold !important" class="red--text">{{ selectedCloseYN2 == 'Y'
                                        ?
                                        $t('bonus_closed') : (selectedCloseYN2 == 'N' ? $t('bonus_open') : $t('not_exists')
                                        ) }}</font>
                                </td>
                                <td style="width:10px">
                                    <v-row no-gutters>
                                        <BaseButton btn_type="default" icon_type="process" :btn_text="$t('process')"
                                            :disabled="selectedCloseYN2 == 'Y' || selectedCloseYN2 == null || isProcessing"
                                            @onclick="onProcessConfirm('PROCESS_BONUS', onProcessBonus)" />
                                    </v-row>

                                </td>
                                <td style="width:10px">
                                    <v-row no-gutters>
                                        <BaseButton btn_type="default" icon_type="clear" :btn_text="$t('clear')"
                                            :disabled="selectedCloseYN2 == 'Y' || selectedCloseYN2 == null || isProcessing"
                                            @onclick="onProcessConfirm('CLEAR_BONUS', onClearBonus)" />
                                    </v-row>

                                </td>
                            </tr>
                        </table>
                    </v-col>
                </v-row>

                <v-row class="px-4">
                    <v-col cols="12" lg="3" class="py-1 px-1">
                        <HROrg :lstData="orgList" v-model="selectedOrg2"></HROrg>
                    </v-col>
                    <v-col cols="12" lg="3" class="py-1 px-1">
                        <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('nation')"
                            :lstData="nationList" v-model="selectedNation2"> </BaseSelect>
                    </v-col>

                    <v-col cols="12" lg="3" class="px-1 py-1">
                        <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('status')"
                            :lstData="statusList" v-model="selectedStatus2"> </BaseSelect>
                    </v-col>

                    <v-col cols="12" lg="3" class="px-1 py-1">
                        <table cellspacing="0" cellspading="0" style="width: 100%; height: 100%">
                            <tr>
                                <td style="width:50%">
                                    <BaseSelect :outlined="true" item-value="CODE" item-text="NAME"
                                        :label="$t('money_kind')" :lstData="moneyList" v-model="selectedMoneyKind2">
                                    </BaseSelect>
                                </td>
                                <td> &nbsp; </td>
                                <td style="width:10px">
                                    <v-row no-gutters>
                                        <BaseButton btn_type="default" icon_type="search" :btn_text="$t('search')"
                                            @onclick="onSearch" />
                                    </v-row>

                                </td>
                                <td style="width:10px">
                                    <v-row no-gutters>
                                        <BaseButton btn_type="default" icon_type="save" :btn_text="$t('save')"
                                            @onclick="onProcessConfirm('SAVE_BONUS', onSave)" />
                                    </v-row>

                                </td>
                                <td style="width:10px">
                                    <v-row no-gutters>
                                        <BaseButton btn_type="default" icon_type="delete" :btn_text="$t('delete')"
                                            @onclick="onProcessConfirm('DELETE_BONUS', onDelete)" />
                                    </v-row>

                                </td>
                            </tr>
                        </table>
                    </v-col>


                </v-row>

                <v-row class="px-4" justify="center" align="center">
                    <v-col cols="12" lg="3" class="py-1 px-1">
                        <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('employee_type')"
                            :lstData="employeeTypeList" v-model="selectedEmployeeType2"> </BaseSelect>
                    </v-col>
                    <v-col cols="12" lg="6" class="py-1 px-1">
                        <BaseInput :outlined="true" :label="$t('name_id')" v-model="searchText2" @keyPressEnter="onSearch">
                        </BaseInput>
                    </v-col>

                    <v-col cols="12" lg="3" class="px-1 py-1">
                        <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('contract_type')"
                            :lstData="contractList" v-model="selectedContract2"> </BaseSelect>
                    </v-col>
                </v-row>

                <BaseGridView :headertype="1" ref='gridBonus' :height="limitHeight2 - 45" :header="headerBonus"
                    :editable="true" :selectionmode="'singlecell'"></BaseGridView>

            </BaseTab>
        </BaseTabs>
    </v-container>
</template> 






<script>
import moment from "moment";
import HROrg from '@/components/part/10/controls/hr_organization.vue';

export default {
    layout: 'default',
    middleware: 'user',

    components: { HROrg, },

    data: () => ({
        selectedCompany: null,
        selectedCompany2: null,
        selectedOrg2: null,
        selectedYear: null,
        selectedTimes: null,
        selectedYear2: null,
        selectedTimes2: null,
        selectedCloseYN: null,
        selectedCloseYN2: null,
        selectedBonus2: null,
        selectedExchangeRate: 1,
        selectedNation2: 'ALL',
        selectedStatus2: 'A',
        selectedContract2: 'ALL',
        selectedEmployeeType2: 'ALL',
        searchText2: '',
        selectedMoneyKind2: 'ALL',



        data: {},
        dsoMaster: {
            type: 'control',
            selpro: 'hr_sel_1031090_bonus_master',
            updpro: 'hr_upd_1031090_bonus_master',
        },
        dsoDetail: {
            type: 'grid',
            selpro: 'hr_sel_1031090_bonus_detail',
            updpro: 'hr_upd_1031090_bonus_detail',
            elname: [
                "_rowstatus", "PK", 'THR_BONUS_MASTER_PK', 'FROM_NUM', 'TO_NUM', 'RATE', 'RATIO_YN', 'AMOUNT'
                , 'EMP_TYPE', 'MONTH_SALARY', 'SEQ', 'ORG_PK', 'MIN_AMT', 'MAX_AMT', 'DIVISOR' //, "TCO_COMPANY_PK"  
            ]
        },
        dsoBonusData: {
            type: 'grid',
            selpro: 'hr_sel_1031090_bonus_data',
            updpro: 'hr_upd_1031090_bonus_data',
            elname: [
                "_rowstatus", "PK", "SALARY", "BN_AMT", 'BY_HAND_YN', 'REMARK'
            ]
        },

        dsoCheckOpenClose: {
            type: 'process',
            updpro: 'hr_pro_1031090_check_close',
        },
        dsoCheckOpenClose2: {
            type: 'process',
            updpro: 'hr_pro_1031090_check_close2',
        },
        dsoProcessBonus: {
            type: 'process',
            updpro: 'hr_pro_1031090_process_bonus',
        },
        dsoClearBonus: {
            type: 'process',
            updpro: 'hr_pro_1031090_clear_bonus',
        },

        dsoCloseOpenBonus: {
            type: 'process',
            updpro: 'hr_pro_1031090_close_open',
        },

        companyList: [],
        lstBonusTimes: [],
        lstTimes: [],
        lstUnit: [],
        lstOption: [],
        lstContractType: [],
        lstPayYn: [],
        lstEmployeeType: [],
        orgList: [],
        nationList: [],
        statusList: [],
        contractList: [],
        employeeTypeList: [],
        moneyList: [],
        headerFormulaDetail: [],
        headerBonus: [],
        paramFormula: [
            "_rowstatus", 'PK', 'TCO_COMPANY_PK', 'YEAR', 'TIMES', 'TO_DT', 'UNIT', 'INCLUDE_OPTION', 'INCLUDE_MONTH', 'REMARK',
            'JOIN_FROM', 'JOIN_TO', 'JOIN_DT_YN', 'LEFT_FROM', 'LEFT_TO', 'LEFT_DT_YN', 'CONTRACT_KIND', 'CONTRACT_YN'
        ],
    }),

    created() {
        this.selectedCompany = this.user.TCO_COMPANY_PK;
        this.selectedCompany2 = this.user.TCO_COMPANY_PK;

        this.createHeader();

    },



    computed:
    {
        user: function () {
            return this.$store.getters["auth/user"];
        },
        limitHeight() { return this.windowHeight - 260 },
        limitHeight2() { return this.windowHeight - 260 },
    },

    watch: {
        selectedCompany(value) {
            if (value && !!this.selectedYear && !!this.selectedTimes) {
                this.onSearchBonus();
            }
        },
        selectedYear(value) {
            if (value && !!this.selectedTimes && !!this.selectedCompany) {
                this.onSearchBonus();
            }
        },
        selectedTimes(value) {
            if (!!value && !!this.selectedYear && !!this.selectedCompany) {
                this.onSearchBonus();
            }
        },

        selectedCompany2(value) {
            if (value && !!this.selectedYear2 && !!this.selectedTimes2) {
                this.onCheckOpenClose2();
            }
        },
        selectedYear2(value) {
            if (value && !!this.selectedTimes2 && !!this.selectedCompany2) {
                this.onCheckOpenClose2();
            }
        },
        selectedTimes2(value) {
            if (!!value && !!this.selectedYear2 && !!this.selectedCompany2) {
                this.onCheckOpenClose2();
            }
        },
    },


    mounted() {

    },


    methods: {
        initObject() {
            this.selectedCloseYN = null;
            this.data = this._initObject(this.paramFormula);
            //this.data["TCO_COMPANY_PK"] = this.user.TCO_COMPANY_PK;
            //this.data.YEAR = (new Date()).getFullYear() + "";
            this.data.JOIN_DT_YN = 'N';
            this.data.LEFT_DT_YN = 'N';
            this.data.CONTRACT_YN = 'N';


            this.dsoMaster.elname = this.paramFormula;
        },

        async prepareCommonData() {
            this.companyList = await this._getCompanyByUser(this.user.PK);
            this.orgList = await this._getOrgByUser(this.user.PK);
            let parentCodes = [
                "HR0057", "HR0300", "HR0301", "HR0001", "HR0017", 'HR0009', 'HR0022', 'HR0001', 'HR0040'
            ];

            let listCommonCode = await this._getCommonCode2(parentCodes, this.user.TCO_COMPANY_PK);

            this.lstTimes = listCommonCode[0];
            this.lstUnit = listCommonCode[1];
            this.lstOption = listCommonCode[2];
            this.lstContractType = listCommonCode[3];
            this.lstEmployeeType = listCommonCode[4];
            this.employeeTypeList = [...this.lstEmployeeType];

            this.nationList = listCommonCode[5];
            this.statusList = listCommonCode[6];
            this.contractList = listCommonCode[7];
            this.moneyList = listCommonCode[8];

            this.nationList.unshift({ CODE: 'ALL', NAME: this.$t("select_all") });
            this.employeeTypeList.unshift({ CODE: 'ALL', NAME: this.$t("select_all") });
            this.statusList.unshift({ CODE: 'ALL', NAME: this.$t("select_all") });
            this.contractList.unshift({ CODE: 'ALL', NAME: this.$t("select_all") });
            this.moneyList.unshift({ CODE: 'ALL', NAME: this.$t("select_all") });

            this.lstPayYn = [
                { CODE: 'Y', NAME: this.$t('pay') },
                { CODE: 'N', NAME: this.$t('no_pay') },
            ]

            this.selectedTimes = !!this.lstTimes && this.lstTimes.length > 0 ? this.lstTimes[0].CODE : null;

            this.initObject();
        },

        async createHeader() {
            await this.prepareCommonData();

            this.headerFormulaDetail =
                [
                    { title: ("seq"), field: "SEQ", editable: false, type: "", alignment: "center" },
                    { title: ("from"), field: "FROM_NUM", editable: true, type: "number" },
                    { title: ("to"), field: "TO_NUM", editable: true, type: "number" },
                    { title: ("month_salary"), field: "MONTH_SALARY", editable: true, type: "month", width: 150 },
                    { title: ("amount"), field: "AMOUNT", editable: true, type: "number" },
                    { title: ("rate"), field: "RATE", editable: true, type: "number" },
                    { title: ("seniority_ratio"), field: "RATIO_YN", editable: true, type: "boolean", width: 200 },
                    { title: ("divisor"), field: "DIVISOR", editable: true, type: "number" },
                    { title: ("min_amount"), field: "MIN_AMT", editable: true, type: "number" },
                    { title: ("max_amount"), field: "MAX_AMT", editable: true, type: "number" },
                    { title: ("employee_type"), field: "EMP_TYPE", editable: true, width: 200, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.lstEmployeeType } },
                    { title: ("organization"), field: "ORG_PK", editable: true, width: 200, type: "list", datasource: { KEY: 'PK', VALUE: 'TEXT', data: this.orgList } },

                ];

            this.headerBonus =
                [
                    { title: ("organization"), field: "TCO_ORG_PK", editable: false, width: 200, type: "list", datasource: { KEY: 'PK', VALUE: 'TEXT', data: this.orgList }, fixed: true },
                    { title: ("emp_id"), field: "EMP_ID", editable: false, type: "", fixed: true },
                    { title: ("full_name"), field: "FULL_NAME", editable: false, type: "", width: 200 },
                    { title: ("join_dt"), field: "JOIN_DT", editable: false, type: "date" },
                    { title: ("left_dt"), field: "LEFT_DT", editable: false, type: "date" },
                    { title: ("seniority"), field: "SENIORITY", editable: false, type: "number" },
                    { title: ("ratio"), field: "RATIO", editable: false, type: "number" },
                    { title: ("salary"), field: "SALARY", editable: true, type: "number", width: 200 },
                    { title: ("bonus_amt"), field: "BN_AMT", editable: true, type: "number", width: 200 },
                    { title: ("exchange_rate"), field: "BN_EXT_RATE", editable: false, type: "number", width: 200 },
                    { title: ("bonus_amt_local"), field: "BN_AMT_LOCAL", editable: false, type: "number", width: 200 },
                    { title: ("by_hand"), field: "BY_HAND_YN", editable: true, type: "boolean" },
                    { title: ("remark"), field: "REMARK", editable: true, type: "", width: 400 },


                ];



            //this.onSearchBonus();

        },

        async onCheckOpenClose() {
            this.dsoCheckOpenClose.para = [this.data.PK];
            const result = await this._dsoCall(this.dsoCheckOpenClose, 'process', false)
            if (result) {
                const rtn = result[0];
                this.selectedCloseYN = rtn.CLOSE_YN;
            }
        },

        async onCheckOpenClose2() {
            this.dsoCheckOpenClose2.para = [this.selectedCompany2, this.selectedYear2, this.selectedTimes2];
            const result = await this._dsoCall(this.dsoCheckOpenClose2, 'process', false)
            if (result) {
                const rtn = result[0];
                this.selectedCloseYN2 = rtn.CLOSE_YN;
                this.selectedExchangeRate = rtn.EXCHANGE_RATE;
            }
        },

        onAddFormulaDetail() {
            let datas = this.$refs.gridFormulaDetail.getData();
            let seqs = [];
            let maxSeq = 0;
            if (datas && datas.length > 0) {
                seqs = datas.map(q => { return q["SEQ"]; });
                maxSeq = Math.max(...seqs);
            }



            this.$refs.gridFormulaDetail.onAdd({ SEQ: maxSeq + 1 }, true);
        },

        onDeleteFormulaDetail(isDelete) {
            this.$refs.gridFormulaDetail.onSetMarkedDelete(isDelete);
        },

        async onSearchBonus() {

            this.dsoMaster.para = [this.selectedCompany, this.selectedYear, this.selectedTimes];
            this.dsoMaster.para1 = [this.selectedCompany, this.selectedYear, this.selectedTimes];

            const result = await this._dsoCall(this.dsoMaster, 'select', false)
            if (result && !Array.isArray(result)) {
                this.data = result;
                setTimeout(() => {
                    this.onSearchBonusDetail();
                    this.onCheckOpenClose();
                }, 500);
            } else {
                this.initObject();
                this.$refs.gridFormulaDetail.Clear();
            }
        },

        async onSearchBonusDetail() {
            this.dsoDetail.para = [this.data.PK];
            this.$refs.gridFormulaDetail.onSearch(this.dsoDetail);
        },

        async onSaveBonus() {
            this.data["TCO_COMPANY_PK"] = this.selectedCompany;
            this.data["YEAR"] = this.selectedYear;
            this.data["TIMES"] = this.selectedTimes;
            if (this.data._rowstatus !== 'i' && this.data._rowstatus !== 'd') {
                this.data._rowstatus = 'u';
            }

            this.dsoMaster.para = [this.selectedCompany, this.selectedYear, this.selectedTimes];
            this.dsoMaster.para1 = [this.selectedCompany, this.selectedYear, this.selectedTimes];
            this.dsoMaster.data = this.data;

            const result = await this._dsoCall(this.dsoMaster, 'update', true)
            if (result) {
                this.data = result;
                setTimeout(() => {
                    this.onSaveBonusDetail();
                }, 500);
            }

        },

        async onSaveBonusDetail() {
            this.$refs.gridFormulaDetail.onSetAll("THR_BONUS_MASTER_PK", this.data.PK, false);
            this.dsoDetail.para = [this.data.PK];

            this.$refs.gridFormulaDetail.onSave(this.dsoDetail, false);
        },

        async onProcessBonus() {
            this.dsoProcessBonus.para = [this.selectedCompany2, this.selectedYear2, this.selectedTimes2, this.selectedExchangeRate];

            const result = await this._dsoCall(this.dsoProcessBonus, 'process', true)
            if (result) {
                this.onSearch();
                //this.data = result;
                // setTimeout(() => {
                //     this.onSearch();
                // }, 500);
            }
        },

        async onClearBonus() {
            this.dsoClearBonus.para = [this.selectedCompany2, this.selectedYear2, this.selectedTimes2, this.selectedExchangeRate];

            const result = await this._dsoCall(this.dsoClearBonus, 'process', true)
            if (result) {
                this.onSearch();
            }
        },

        async onSearch() {
            this.dsoBonusData.para = [
                this.selectedCompany2, this.selectedYear2, this.selectedTimes2, this.selectedOrg2, this.selectedNation2
                , this.selectedStatus2, this.selectedEmployeeType2, this.searchText2, this.selectedMoneyKind2, this.selectedContract2
            ]

            this.$refs.gridBonus.onSearch(this.dsoBonusData);

        },

        async onSave() {
            this.dsoBonusData.para = [
                this.selectedCompany2, this.selectedYear2, this.selectedTimes2, this.selectedOrg2, this.selectedNation2
                , this.selectedStatus2, this.selectedEmployeeType2, this.searchText2, this.selectedMoneyKind2, this.selectedContract2
            ];

            this.$refs.gridBonus.onSave(this.dsoBonusData, true);
        },

        onDelete() {
            this.dsoBonusData.para = [
                this.selectedCompany2, this.selectedYear2, this.selectedTimes2, this.selectedOrg2, this.selectedNation2
                , this.selectedStatus2, this.selectedEmployeeType2, this.searchText2, this.selectedMoneyKind2, this.selectedContract2
            ];

            this.$refs.gridBonus.onDelete(this.dsoBonusData, true);
        },

        async onCloseBonus() {
            this.dsoCloseOpenBonus.para = [this.data.PK, "CLOSE"];
            const result = await this._dsoCall(this.dsoCloseOpenBonus, 'process', false)
            if (result) {
                const rtn = result[0];
                this.selectedCloseYN = rtn.CLOSE_YN;
                this.onCheckOpenClose();
            }
        },

        async onOpenBonus() {
            this.dsoCloseOpenBonus.para = [this.data.PK, "OPEN"];
            const result = await this._dsoCall(this.dsoCloseOpenBonus, 'process', false)
            if (result) {
                const rtn = result[0];
                this.selectedCloseYN = rtn.CLOSE_YN;
                this.onCheckOpenClose();
            }
        },

    }
}
</script>
