<template>
    <BaseTabs>
        <BaseTab :name="$t('Summary')" :eager="false">
            <v-container fluid class="px-0 pt-0 font-weight-bold">
                <v-row no-gutters align="center" justify="center">
                    <v-card width="70%" align="center" justify="center">

                        <v-row no-gutters align="center" justify="center">
                            <v-col cols="12" lg="2"></v-col>
                            <v-col cols="12" lg="4" class="px-1 py-1" align="center">
                                <span style="color:red; font-size:14px">{{ this.data.FULL_NAME }}</span>
                            </v-col>
                            <v-col cols="12" lg="3">
                                <span style="color:red; font-size:14px">{{ 'join_date' }}: {{ this.data.JOIN_DT }}</span>
                            </v-col>
                            <v-col cols="12" lg="3">
                                <span style="color:red; font-size:14px">{{ 'ale_unuse_in_year' }}: {{ this.data.ALE_UNUSE
                                }}</span>
                            </v-col>
                        </v-row>


                        <v-row no-gutters align="center" justify="center">
                            <v-col cols="12" lg="5"></v-col>
                            <v-col cols="12" lg="2" class="px-1 py-1" align="center" justify="center">
                                <BaseDatePicker today month v-model="selectedMonth" outlined :label="$t('Month')" />
                            </v-col>
                            <v-col cols="12" lg="5">
                                <!-- <span style="font-size: 16px;">{{'Work_days_in_month:'}} 27</span> -->
                            </v-col>

                        </v-row>
                        <v-divider></v-divider>
                        <v-row no-gutters align="center" justify="center">
                            <v-col cols="12" lg="12">
                                <v-card-title class="primary-gradient py-2">
                                    <v-row no-gutters align="center" justify="center">
                                        <v-col cols="12" lg="12" class="primary-gradient">
                                            <span style="font-size: 16px; color:red">{{ 'REPORT' }}</span>
                                        </v-col>
                                    </v-row>
                                </v-card-title>
                            </v-col>
                        </v-row>
                        <v-row no-gutters align="center" justify="center">
                            <v-col cols="12" lg="4" class="px-1 py-1"></v-col>
                            <v-col cols="12" lg="4" class="px-1 py-1">
                                <BaseSelect outlined item-value="CODE" item-text="NAME" :label="$t('report_list')"
                                    :lstData="report" v-model="selectedReport" />
                            </v-col>
                            <v-col cols="12" lg="4" class="px-1 py-1"></v-col>
                        </v-row>
                        <v-row no-gutters align="center" justify="center">
                            <v-col cols="12" lg="5" class="px-1 py-1"></v-col>
                            <v-col cols="12" lg="2" class="px-1 py-1">
                                <BaseButton btn_type="icon" icon_type="excel" :btn_text="$t('excel')" @onclick="onReport" />
                            </v-col>
                            <v-col cols="12" lg="5" class="px-1 py-1"></v-col>
                        </v-row>

                    </v-card>
                </v-row>
            </v-container>

        </BaseTab>
        <BaseTab :name="$t('Working Time')" :eager="false">
            <v-row no-gutters align="center" justify="center">
                <v-col cols="12" lg="4" class="px-1 py-1" align="center">
                    <span style="color:red; font-size:14px">{{ this.data.FULL_NAME }}</span>
                </v-col>
                <v-col cols="12" lg="2" class="px-1 py-1">
                    <BaseDatePicker today month v-model="selectedMonth2" outlined :label="$t('Month')" />
                </v-col>
            </v-row>
            <v-row no-gutters>
                <BaseGridView ref='idGrid' :editable="false" :headertype="1" :height="limitHeight" :header="header1"
                    :showaggregates="true" :showstatusbar="true">
                </BaseGridView>
            </v-row>
        </BaseTab>
        <BaseTab :name="$t('Payment Detail')" :eager="false">
            <v-row no-gutters align="center" justify="center">
                <v-col cols="12" lg="4" class="px-1 py-1" align="center">
                    <span style="color:red; font-size:14px">{{ this.data.FULL_NAME }}</span>
                </v-col>
                <v-col cols="12" lg="2" class="px-1 py-1">
                    <BaseDatePicker today month v-model="selectedMonth3" outlined :label="$t('Month')" />
                </v-col>
            </v-row>
            <v-row no-gutters>
                <BaseGridView ref='idGrid3' :editable="false" :headertype="1" :height="limitHeight" :header="header3">
                </BaseGridView>
            </v-row>

        </BaseTab>
    </BaseTabs>
</template>

<script>
import HRBasicGrid from '@/components/part/10/controls/hr_grid.vue';
import 'sweetalert2/src/sweetalert2.scss'
export default {
    layout: 'default',
    middleware: 'user',

    components: {
        'hr-grid': HRBasicGrid,
    },

    data: () => ({
        Monthdt: null,
        Total_salLv1: '',
        Total_salLv2: '',
        basicsal_lv1: '',
        basicsal_lv2: '',
        allowance1_lv1: '',
        allowance1_lv2: '',
        allowance2_lv1: '',
        allowance2_lv2: '',
        allowance3_lv1: '',
        allowance3_lv2: '',
        allowance4_lv1: '',
        allowance4_lv2: '',
        allowance5_lv1: '',
        allowance5_lv2: '',
        allowance6_lv1: '',
        allowance6_lv2: '',
        allowance7_lv1: '',
        allowance7_lv2: '',
        allowance8_lv1: '',
        allowance8_lv2: '',
        allowance9_lv1: '',
        allowance9_lv2: '',
        allowance10_lv1: '',
        allowance10_lv2: '',
        Total_Working_days_sal: '',
        Working_day_hours: '',
        working_day_sal: '',
        Ale_absence_hours: '',
        Ale_absence_sal: '',
        other_absence_hours: '',
        other_absence_sal: '',
        Total_overtime_sal: '',
        overtime1_5_hours: '',
        overtime1_5_sal: '',
        overtime2_0_hours: '',
        overtime2_0_sal: '',
        overtime3_4_hours: '',
        overtime3_4_sal: '',
        other_compen_sal: '',
        atten_allow_sal: '',
        meal_sal: '',
        park_fee_sal: '',
        sup_allow_sal: '',
        return_amount_sal: '',
        other_in_sal: '',
        total_gross_sal: '',
        total_deduction_sal: '',
        social_sal: '',
        health_sal: '',
        unemploy_sal: '',
        union_sal: '',
        incom_sal: '',
        other_dedu_sal: '',
        net_amount_sal: '',
        report: [],
        header1: [],
        header3: [],
        selectedReport: '',
        selectedMonth: '',
        selectedMonth2: '',
        selectedMonth3: '',
        ale: '',
        selectedCompany: '',
        showBasicsal: false,
        showtotalWorkingday: false,
        showtotalovertime: false,
        showothercompen: false,
        showdeduction: false,
        data: [],
        selectedOrg: '',

        dsoTab1: {
            type: 'control',
            selpro: 'hr_sel_1031180_tab1',
        },

        dsoTab2: {
            type: 'grid',
            selpro: 'HR_SEL_1031180_WORKING_TIME',
        },

        dsoTab3: {
            type: 'grid',
            selpro: 'HR_SEL_1031180_PAYSLIP',
        },

    }),

    created() {
        this.prepareCommonData();
        //this.getData();
        this.reportjs = require("./js/1031180.js");
        if (!!this.reportjs) {
            Object.assign(this, this.reportjs.default);
        }
    },

    watch: {
        selectedMonth(val) {
            if (val) {
                this.getData();
            }

        },

        selectedMonth2(val) {
            if (val) {
                this.getData2();
            }

        },
        selectedMonth3(val) {
            if (val) {
                this.getData3();
            }

        }
    },

    computed:
    {
        user: function () {
            return this.$store.getters["auth/user"];

        },
        limitHeight() { return this.windowHeight - 200 },

    },


    methods: {

        async createHeader() {
            this.prepareCommonData();
        },

        async prepareCommonData() {
            this.selectedCompany = this.user.TCO_COMPANY_PK;
            this.selectedOrg = this.user.TCO_ORG_PK;
            this.report = await this._getReportList('1031180', '', this.selectedCompany);

            this.header1 =
                [
                    { title: ("Date"), field: "WORK_DT", editable: false, type: "date", width: 120 },
                    { title: ("In_Time"), field: "TIME_IN", editable: false, type: "", width: 70 },
                    { title: ("Out_Time"), field: "TIME_OUT", editable: false, type: "", width: 70 },
                    { title: ("WT"), field: "WORK_TIME", editable: false, type: "number", format: "###,###.##", width: 90, summaryType: 'sum' },
                    { title: ("OT"), field: "OT_TIME", editable: false, type: "number", format: "###,###.##", width: 90, summaryType: 'sum' },
                    { title: ("HT"), field: "HOL_TYPE", editable: false, type: "", width: 90 },
                    { title: ("Absence_Type"), field: "ABSENCE_TYPE", editable: false, type: "", width: 150 },
                    { title: ("Absence_Time"), field: "ABSENCE_TIME", editable: false, type: "number", format: "###,###.##", width: 100, summaryType: 'sum' },
                    { title: ("Bussiness_Loc"), field: "BUSINESS_LOC", editable: false, type: "", width: 150 },
                    { title: ("Visit_By"), field: "VISIT_BY", editable: false, type: "", width: 150 },
                    { title: ("Visit_Fee"), field: "VISIT_FEE", editable: false, type: "number", format: "###,###,###.#", width: 150, summaryType: 'sum' },
                    { title: ("Visit_Pay"), field: "VISIT_PAY", editable: false, type: "", width: 100 },
                ];

            this.header3 =
                [
                    { title: ("Company_Name"), field: "COMPANY_NM", editable: false, width: 200, type: "" },
                    { title: ("Month"), field: "MONTH_", editable: false, width: 100, alignment: "center", type: "" },
                    { title: ("Emp_Id"), field: "EMP_ID", editable: false, width: 150, alignment: "center", type: "" },
                    { title: ("Full_Name"), field: "FULL_NAME", editable: false, width: 150, type: "" },
                    { title: ("Account"), field: "ACCOUNT", editable: false, width: 100, type: "" },
                    { title: ("Joint_Date"), field: "JOIN_DT", editable: false, width: 100, type: "date" },
                    { title: ("Days_In_Month"), field: "DAY_IN_MONTH", editable: false, width: 150, alignment: "center", type: "number", format: "###,###,###.##" },
                    { title: ("Salary_LV1"), field: "SALARY_LEVEL1", editable: false, width: 100, alignment: "center", type: "number", format: "###,###,###.##" },
                    { title: ("Salary_LV2"), field: "SALARY_LEVEL2", editable: false, width: 100, alignment: "center", type: "number", format: "###,###,###.##" },
                    { title: ("Position_ALLOW_LV1"), field: "ALLOW_AMT1_L1", editable: false, width: 150, type: "number", format: "###,###,###.##" },
                    { title: ("Position_ALLOW_LV2"), field: "ALLOW_AMT1_L2", editable: false, width: 150, type: "number", format: "###,###,###.##" },
                    { title: ("Site_Module_LV1"), field: "ALLOW_AMT2_L1", editable: false, width: 150, type: "number", format: "###,###,###.##" },
                    { title: ("Site_Module_LV2"), field: "ALLOW_AMT2_L2", editable: false, width: 150, type: "number", format: "###,###,###.##" },
                    { title: ("Evaluation_LV1"), field: "ALLOW_AMT3_L1", editable: false, width: 150, type: "number", format: "###,###,###.##" },
                    { title: ("Evaluation_LV2"), field: "ALLOW_AMT3_L2", editable: false, width: 150, type: "number", format: "###,###,###.##" },
                    { title: ("Housing_LV1"), field: "ALLOW_AMT4_L1", editable: false, width: 150, type: "number", format: "###,###,###.##" },
                    { title: ("Housing_LV2"), field: "ALLOW_AMT4_L2", editable: false, width: 150, type: "number", format: "###,###,###.##" },
                    { title: ("Working_Days_LV1"), field: "WD_L1", editable: false, width: 150, type: "number", format: "###,###,###.##" },
                    { title: ("Working_Days_LV2"), field: "WD_L2", editable: false, width: 150, type: "number", format: "###,###,###.##" },
                    { title: ("Working_Days_AMT"), field: "WD_AMT", editable: false, width: 150, type: "number", format: "###,###,###.##" },
                    { title: ("ALE_Absence_LV1"), field: "ABS_ALE_L1", editable: false, width: 150, type: "number", format: "###,###,###.##" },
                    { title: ("ALE_Absence_LV2"), field: "ABS_ALE_L2", editable: false, width: 150, type: "number", format: "###,###,###.##" },
                    { title: ("ALE_Absence_AMT"), field: "ABS_ALE_AMT", editable: false, width: 150, type: "number", format: "###,###,###.##" },
                    { title: ("Other_Absence_LV1"), field: "ABS_OTHER_L1", editable: false, width: 150, type: "number", format: "###,###,###.##" },
                    { title: ("Other_Absence_LV2"), field: "ABS_OTHER_L2", editable: false, width: 150, type: "number", format: "###,###,###.##" },
                    { title: ("Other_Absence_AMT"), field: "ABS_OTHER_AMT", editable: false, width: 150, type: "number", format: "###,###,###.##" },
                    { title: ("Overtime_1.5_LV1"), field: "OT150_L1", editable: false, width: 100, alignment: "center", type: "number", format: "###,###,###.##" },
                    { title: ("Overtime_1.5_LV2"), field: "OT150_L2", editable: false, width: 100, alignment: "center", type: "number", format: "###,###,###.##" },
                    { title: ("Overtime_1.5_AMT"), field: "OT150_AMT", editable: false, width: 100, alignment: "center", type: "number", format: "###,###,###.##" },
                    { title: ("Overtime_2.0_LV1"), field: "ST_L1", editable: false, width: 100, alignment: "center", type: "number", format: "###,###,###.##" },
                    { title: ("Overtime_2.0_LV2"), field: "ST_L2", editable: false, width: 100, alignment: "center", type: "number", format: "###,###,###.##" },
                    { title: ("Overtime_2.0_AMT"), field: "ST200_AMT", editable: false, width: 150, alignment: "center", type: "number", format: "###,###,###.##" },
                    { title: ("Overtime_3.0/4.0_LV1"), field: "HT_OHT_L1", editable: false, width: 100, alignment: "center", type: "number", format: "###,###,###.##" },
                    { title: ("Overtime_3.0/4.0_LV2"), field: "HT_OHT_L2", editable: false, width: 100, alignment: "center", type: "number", format: "###,###,###.##" },
                    { title: ("Overtime_3.0/4.0_AMT"), field: "HT_OHT_AMT", editable: false, width: 150, alignment: "center", type: "number", format: "###,###,###.##" },
                    { title: ("Meal_AMT"), field: "MEAL_AMT", editable: false, width: 150, type: "number", format: "###,###,###.##" },
                    { title: ("Parking_Fee_AMT"), field: "PARKING_FEE", editable: false, width: 150, type: "number", format: "###,###,###.##" },
                    { title: ("Bussiness_Fee_AMT"), field: "BUSSINESS_FEE", editable: false, width: 150, type: "number", format: "###,###,###.##" },
                    { title: ("Adj_Eva_AMT"), field: "ADJ_EVA", editable: false, width: 100, type: "number", format: "###,###,###.##" },
                    { title: ("Other_Compent_AMT"), field: "OTHER_COMPENSATION", editable: false, width: 150, type: "number", format: "###,###,###.##" },
                    { title: ("Incentive_AMT"), field: "INCENTIVE", editable: false, width: 150, type: "number", format: "###,###,###.##" },
                    { title: ("Remain_ALE_Days"), field: "ALE_STOP", editable: false, width: 100, type: "number", format: "###,###,###.##" },
                    { title: ("Remain_ALE_AMT"), field: "ALE_STOP_AMT", editable: false, width: 150, type: "number", format: "###,###,###.##" },
                    { title: ("Serverance_Month"), field: "SEVERANCE_MONTH", editable: false, width: 150, type: "number", format: "###,###,###.##" },
                    { title: ("Serverance_AMT"), field: "SEVERANCE_AMT", editable: false, width: 150, type: "number", format: "###,###,###.##" },
                    { title: ("Gross_Sal_AMT"), field: "GROSS_AMT", editable: false, width: 150, type: "number", format: "###,###,###.##" },
                    { title: ("Break_Contract_Days"), field: "BREAK_CONTRACT_DAYS", editable: false, width: 150, type: "number", format: "###,###,###.##" },
                    { title: ("Break_Contract_AMT"), field: "BREAK_CONTRACT_AMT", editable: false, width: 150, type: "number", format: "###,###,###.##" },
                    { title: ("Insurance_Sal_AMT"), field: "INS_SALARY", editable: false, width: 150, type: "number", format: "###,###,###.##" },
                    { title: ("Other_Deduct"), field: "OTHER_DEDUCT", editable: false, width: 150, type: "number", format: "###,###,###.##" },
                    { title: ("Total_OT_100_Hours"), field: "TOTALWT_HOURS", editable: false, width: 150, type: "number", format: "###,###,###.##" },
                    { title: ("Total_OT_100_AMT"), field: "TOTALWT_AMT", editable: false, width: 150, type: "number", format: "###,###,###.##" },
                    { title: ("Deduct_Pit"), field: "DEDUCT_PIT", editable: false, width: 150, type: "number", format: "###,###,###.##" },
                    { title: ("Payable_Income_AMT"), field: "INCOME_AMT", editable: false, width: 150, type: "number", format: "###,###,###.##" },
                    { title: ("Income_Tax"), field: "INCOME_TAX", editable: false, width: 150, type: "number", format: "###,###,###.##" },
                    { title: ("Union_AMT"), field: "UNION_AMT", editable: false, width: 150, type: "number", format: "###,###,###.##" },
                    { title: ("Other_Comp_No_Pit"), field: "RETURN_NO_PIT", editable: false, width: 150, type: "number", format: "###,###,###.##" },
                    { title: ("Other_Ded_No_Pit"), field: "ADVANCE_NO_PIT", editable: false, width: 150, type: "number", format: "###,###,###.##" },
                    { title: ("Pit_Final"), field: "PIT_FINAL", editable: false, width: 150, type: "number", format: "###,###,###.##" },
                    { title: ("Net_AMT"), field: "NET_AMT", editable: false, width: 150, type: "number", format: "###,###,###.##" },
                    { title: ("Total_ALE_Unised_Paid"), field: "TOTAL_ALE_UNUSED_PAID", editable: false, width: 150, type: "number", format: "###,###,###.##" },
                    { title: ("Total_ALE_Unised"), field: "TOTAL_ALE_UNUSED", editable: false, width: 150, type: "number", format: "###,###,###.##" },
                ];
        },



        async getData() {
            this.dsoTab1.para = [this.user.THR_ABEMP_PK, this.user.TCO_COMPANY_PK, this.selectedMonth];

            const result = await this._dsoCall(this.dsoTab1, 'select', false);
            if (result) {
                this.data = result;
                this.ale = this.data.ALE_DAY_IN_YEAR;
            }


        },
        async getData2() {
            this.dsoTab2.para = [this.user.THR_ABEMP_PK, this.selectedMonth2];
            const result = await this._dsoCall(this.dsoTab2, 'select', false);
            await this.$refs.idGrid.onSearch(this.dsoTab2);

        },

        async getData3() {
            this.dsoTab3.para = [this.user.THR_ABEMP_PK, this.selectedMonth3];
            const result = await this._dsoCall(this.dsoTab3, 'select', false);
            await this.$refs.idGrid3.onSearch(this.dsoTab3);

        },


        async onReport() {
            this.isPrinting = true;
            let reportInfo = this.report.find(q => q["CODE"] == this.selectedReport);
            let para = [this.user.THR_ABEMP_PK, this.selectedMonth]
            await this.print(this, reportInfo, para);
            this.isPrinting = false;
        },

    }
}
</script>


