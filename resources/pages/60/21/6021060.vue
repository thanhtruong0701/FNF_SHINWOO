<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <v-row dense class="pa-1">
        <v-col cols="12">
            <v-card>
                <v-row dense class="pa-2">
                    <v-col cols="3">
                        <BaseSelect :label="$t('company')" v-model="sel_Company" :lstData="cbo_Company" item-text="TEXT" item-value="PK" />
                    </v-col>
                    <v-col cols="1">
                        <!-- <BaseDatePicker default :label="$t('year')" v-model="dt_Year" year /> -->
                    </v-col>
                    <v-col cols="3">
                        <!-- <BaseSelect :label="$t('report_type')" v-model="sel_Report" :lstData="cbo_Report" item-text="NAME" item-value="CODE" /> -->
                    </v-col>
                    <v-spacer />
                    <div class="d-flex">
                        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="false" @onclick="onClick('SEARCH')" />
                        <!-- <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="btnPrint" @onclick="onClick('PRINT')" /> -->
                    </div>
                </v-row>
            </v-card>
        </v-col>
    </v-row>
    <v-row dense>
        <v-col cols="12" class="pa-1">
            <DataGridView ref="gridBudget" :max_height="gridHeight" select_mode="Single" 
            :header="[ 
                { dataField: 'RPT_ID', caption: this.$t('no'), allowEditing: false },
                { dataField: 'RPT_NM', caption: this.$t('name'), allowEditing: false },
                { dataField: 'RPT_TYPE', caption: this.$t('type'), allowEditing: false }, 
                { dataField: 'RPT_CCY', caption: this.$t('report_ccy'), allowEditing: false }, 
                { dataField: 'AMT_CCY', caption: this.$t('amt_ccy'), allowEditing: false },
                { dataField: 'TAC_BG_INFORH_PK_ID', caption: this.$t('budget_id'), allowEditing: false },
                { dataField: 'TAC_BG_INFORH_PK_NM', caption: this.$t('budget_nm'), allowEditing: false },
                { dataField: 'TAC_ABDEPOMT_PK_ACCOUNT_NO', caption: this.$t('account_no'), allowEditing: false },
                { dataField: 'TAC_ABDEPOMT_PK_BANK_ID', caption: this.$t('bank_id'), allowEditing: false },
            ]" 
            sel_procedure="AC_SEL_6021060_01" :filter_paras="[sel_Company]" />
        </v-col>
    </v-row>

    <alert-dialog ref="alertDialog"></alert-dialog>
</v-container>
</template>

<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>
/*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
import AlertDialog from "@/components/dialog/AlertDialog";
/*==================================================================== END IMPORT COMPONENT & BEGIN export default==================================================================*/
export default {
    /*############### DEFAULT #######################*/
    layout: "default",
    middleware: "user",
    /*############### components ####################*/
    components: {
        AlertDialog,
    },
    /*############### data ##########################*/
    data: () =>
        ({
            btnSearch: false,
            // btnPrint: false,

            _Action: '',

            cbo_Company: [],
            sel_Company: '',
            // cbo_Report: [],
            // sel_Report: '',
            // dt_Year: '',
            // gridHeader: [],

        }),
    /*############### created #######################*/
    created() {
        this.getCompanyList();
        // this.create_header();
    },
    /*############### watch ######################*/
    watch: {
        sel_Company(val) {
            if (val) {
                // this.getCommonCode("REPORT");
            }
        },
        dt_Year(val) {
            this.create_header();
        }
    },
    /*############### computed ######################*/
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        gridHeight() {
            return this.windowHeight - 200
        },
    },
    /*############### mounted #######################*/
    mounted() {
        this.sel_Company = this.user.TCO_COMPANY_PK;
    },
    /*############### methods #######################*/
    methods: {
        async getCompanyList() {
            const dso = {
                type: "list",
                selpro: "sys_sel_list_company",
                para: [this.user.PK]
            };
            const result = await this._dsoCall(dso, "select", false);
            if (result) {
                this.cbo_Company = result;
                this.sel_Company = this.cbo_Company[0].PK;
            } else {
                this.cbo_Company = [];
                this.sel_Company = "";
            }
        },
        async getCommonCode(obj) {
            var Param = [];
            switch (obj) {
                case "REPORT":
                    this.Param = 'ACRPT01';
                    break;
            }
            const result = await this._getCommonCode(this.Param, this.sel_Company);
            if (result.length > 0) {
                switch (obj) {
                    case "REPORT":
                        // var copy_report = [...result];
                        // copy_report = copy_report.filter(x => x.VAL1 == "rpt6021060")
                        // this.cbo_Report = copy_report.sort(function (a, b) {
                        //     return a.ORD - b.ORD;
                        // });
                        // if (this.cbo_Report.length > 0) {
                        //     this.sel_Report = this.cbo_Report[0].CODE;
                        // }
                        break;
                }
            }
        },
        onClick(obj) {
            this._Action = obj;
            switch (obj) {
                case "SEARCH":
                    this.$refs.gridBudget.loadData();
                    break;
                case "PRINT":
                    // this.onReport();
                    break;
            }
        },
        create_header() { 
        }, 
        // async onReport() {
        //     var company_info = this.cbo_Company.find(x => x.PK == this.sel_Company);
        //     var report_info = this.cbo_Report.find(x => x.CODE == this.sel_Report);
        //     if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
        //         var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "ACRPT01/rpt6021060";
        //         this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
        //         return;
        //     }
        //     var NHUAN_YN = this.nam_nhuan(this.dt_Year) == true ? 'Y' : 'N';
        //     var param = [{
        //         P_RPT_ID: report_info.VAL1,
        //         P_RPT_URL: report_info.VAL2,
        //         P_RPT_FILE: report_info.VAL3,
        //         P_COMP_ID: company_info.PARTNER_ID,
        //         P_COMP_NM: company_info.TEXT,
        //         P_COMP_TAX: company_info.TAX_CODE,
        //         P_COMP_ADD: company_info.ADDR1,
        //         P_COMPANY: this.sel_Company,
        //         P_YEAR: this.dt_Year,
        //         P_NHUAN_YN: NHUAN_YN
        //     }];
        //     var file_nm = report_info.VAL3 + "_" + this.user.USER_ID + ".xlsx";
        //     var url_path = "/report/" + report_info.VAL1 + "/" + report_info.VAL3;

        //     try {
        //         const result = await this.$axios.$get(url_path, {
        //             responseType: "blob",
        //             params: {
        //                 para: param
        //             }
        //         });
        //         if (result) {
        //             this._ExcelSaveAs(result, file_nm);
        //         }
        //     } catch (e) {
        //         this.showNotification("danger", e.message, "", 4000);
        //     }
        // }

    }
};
/*==================================================================== END export default  ========================================================================================*/
</script><!-- === vng-154 dvg ===-->
<!-- ================================================================= END SCRIPT  ============================================================================================== -->