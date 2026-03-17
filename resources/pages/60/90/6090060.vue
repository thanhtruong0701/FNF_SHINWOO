<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <v-row dense class="pt-1">
        <v-col cols="12">
            <v-card>
                <v-row dense class="pa-1">
                    <v-col cols="2">
                        <BaseSelect :label="$t('company')" v-model="sel_Company" :lstData="cbo_Company" item-text="TEXT" item-value="PK" />
                    </v-col>
                    <v-col cols="2">
                        <BaseSelect :label="$t('biz_place')" v-model="sel_BizPlace" :lstData="cbo_BizPlace" item-text="TEXT" item-value="PK" />
                    </v-col>
                    <v-col cols="1">
                        <BaseDatePicker default month :label="$t('month')" v-model="dt_Month" />
                    </v-col>
                    <v-col cols="2">
                        <BaseInput :label="$t('wip_progress_ratio')" v-model="txt_WipRatio" />
                    </v-col>
                    <v-col cols="2">
                        <BaseInput :label="$t('item')" v-model="txt_Item" />
                    </v-col>
                    <v-col cols="1">
                        <BaseSelect :label="$t('report_type')" v-model="sel_Report" :lstData="cbo_Report" item-text="TEXT" item-value="CODE" />
                    </v-col>
                    <v-col cols="2">
                        <div class="d-flex">
                            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick('SEARCH')" />
                            <BaseButton icon_type="excel" :btn_text="$t('excel')" :disabled="isProcessing" @onclick="onClick('PRINT')" />
                        </div>
                    </v-col>
                </v-row>
            </v-card>
        </v-col>
    </v-row>
    <v-row dense class="pa-1">
        <v-col cols="12" class="pa-1">
            <DataGridView ref="grdData" :header="grdHeader" select_mode="Single" :max_height="limitHeight" @is_process="isProcessing=$event" sel_procedure="AC_SEL_6090060" :filter_paras="[sel_Company, sel_BizPlace, dt_Month,  txt_Item]"   />
            <!-- <BaseGridView ref="grdData" :header="grdHeader" select_mode="Single" :max_height="limitHeight" @is_process="isProcessing=$event" 
            sel_procedure="AC_SEL_6090050_01_NOCACHE" :filter_paras="[sel_Company, sel_BizPlace, dt_Month,  txt_Item]"
            @cellDblClick="onCellDblClick" /> -->
        </v-col>
    </v-row>
    <alert-dialog ref="alertDialog"></alert-dialog>
</v-container>
</template>

<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>
import moment from "moment";
/*==================================================================== END IMPORT COMPONENT & BEGIN export default==================================================================*/
export default {
    /*############### DEFAULT #######################*/
    layout: "default",
    middleware: "user",
    /*############### components ####################*/
    components: {
        AlertDialog: () => import("@/components/dialog/AlertDialog"),
    },
    /*############### data ##########################*/
    data: () =>
        ({
            cbo_Company: [],
            sel_Company: "",
            dt_Month: "",
            txt_WipRatio: "",
            txt_Item: "",
            sel_Report: "",
            cbo_BizPlace: [],
            sel_BizPlace: "",
            grdHeader: [],
            header_grid: [],
        }),
    /*############### created #######################*/
    created() {
        this.getCompanyList();
        this.getCommonCode("HEADER");
    },
    /*############### watch ######################*/
    watch: {
        sel_Company(val) {
            if (val) {
                this.getCommonCode("BIZ_PLACE");
            }
        },
    },
    /*############### computed ######################*/
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        limitHeight() {
            return this.windowHeight - 220
        },
        cbo_Report() {
            return [{
                    CODE: "01",
                    TEXT: this.$t("Same Form")
                },
                {
                    CODE: "02",
                    TEXT: this.$t("COGM")
                },
            ];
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
                selpro: "SYS_SEL_LIST_COMPANY",
                para: [this.user.PK]
            };
            const result = await this._dsoCall(dso, "select", false);
            if (result) {
                this.cbo_Company = result;
            } else {
                this.cbo_Company = [];
            }
        },
        async getCommonCode(obj) {
            var Param = [],
                dso = {};;
            switch (obj) {
                case "BIZ_PLACE":
                    dso = {
                        type: 'list',
                        selpro: 'SYS_SEL_BIZ_PLACE_V2',
                        para: [this.sel_Company, this.user.PK]
                    };
                    break;
                case "HEADER":
                    dso = {
                        type: 'list',
                        selpro: 'AC_SEL_6090050_HEADER_NOCACHE',
                        para: [this.sel_Company]
                    };
                    // console.log('vng-154-dvg^_^: > file: 6090050.vue > line 191 > getCommonCode > dso', dso);
                    break;
            }
            const result = (obj == 'BIZ_PLACE' || obj == 'HEADER') ? await this._dsoCall(dso, "select", false) : await this._getCommonCode(this.Param, this.sel_Company);
            if (result.length > 0) {
                switch (obj) {
                    case "BIZ_PLACE":
                        this.cbo_BizPlace = result;
                        break;
                    case "HEADER":
                        // console.log('vng-154-dvg^_^: > file: 6090050.vue > line 212 > getCommonCode > result', result);
                        this.GetHeader(result)
                        this.header_grid = result;
                        break;

                }
            }
        },
        onClick(obj) {
            switch (obj) {
                case "SEARCH":
                    this.$refs.grdData.loadData();
                break;
                case "PRINT":
                    this.onReport();
                break;
            }
        },
        // async onReport(){
        //    // let pa = [this.sel_Company, this.sel_BizPlace, this.dt_TransFrom, this.dt_TransTo, this.txt_CusPk, this.txt_PLPk, this.txt_AccPk, this.txt_Seq, this.txt_Voucher, this.txt_InvoiceNo, this.sel_Type, this.txt_TransAmt];  
        //     //let pa1 = [this.sel_Company, this.sel_BizPlace, this.dt_TransFrom, this.dt_TransTo, this.txt_AccPk, this.txt_CusPk];  
        //     var BizPlace_info  = this.cbo_BizPlace.find(x => x.PK == this.sel_BizPlace); 
        //     var report_info = this.cbo_Report.find(x => x.PK == this.sel_Report);
        //     let l_company = BizPlace_info.TEXT; 
        //     let l_tax_cd = BizPlace_info.TAX_CD; 
        //     let excel = [];
        //     let report_path = "";
        //     let report_name = "";
        //     let report_no = this.sel_Report;   
        //     let l_date = "Month : " + moment(this.dt_Month).format("MM/YYYY");

        //     let headerRows = [ ];
        //     let header1 = ["Cost Center",	"Cost Center Name",	"Cost Group", "Account Code",	"Account Name", "Total"];
        //     for (let i = 0; i < this.header_grid.length; i++) {
        //         header1.push(this.header_grid[i].MON.trim())
        //     }
        //     headerRows[0]=header1;
        //     console.log(headerRows);
        //     // if(report_info.VAL2== "" || report_info.VAL2== "null" || report_info.VAL2 == null || report_info.VAL2 == undefined)
        //     // { 
        //     //     var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "ACRPT01";
        //     //     this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR );
        //     //     return;
        //     // }
        //     switch(report_no) { 
        //         case "01": {
        //                 report_path = "/report/"+  report_info.VAL2 + "/" + "rpt_6090060_ASForm.xlsx"; //"report/60/50/
        //                 report_name = "rpt_6090060_ASForm_"+this.user.USER_ID+".xlsx"; // rpt_605140_ASForm.xlsx
        //                 excel = [
        //                     {
        //                         sheet: 1,
        //                         insertRange: [
        //                             { range: "A1:BY5", data: { COMPANY : l_company, TAX_CD : l_tax_cd, DATE_PRINT : l_date, PARTNER : l_partner, ACCOUNT : l_account },},//header
        //                         ],
        //                         insertRows: [
        //                             {   
        //                                 startRow: 7, proc: "AC_RPT_6090060_01", params: [...pa],  
        //                                 dateColumns: [ "TR_DATE", "PAY_DATE" ] ,
        //                                 sumColumns: [ "TR_FAMT", "TR_AMT", "PAY_FAMT", "PAY_AMT"],
        //                                 total: [
        //                                     { 
        //                                         column: null, 
        //                                         isDisplay: true, 
        //                                         type: "SUM", 
        //                                         text: "Total: ", 
        //                                         isMerge: true, 
        //                                         isGrandTotal: true, 
        //                                         font: { size: 13, bold: true }, 
        //                                         merge:{ from: 1, to: 3 }, 
        //                                         fill: { type: 'pattern', pattern:'solid', fgColor:{ argb:'f9ffa8' }, bgColor:{ argb:'f9ffa8' }}
        //                                     }
        //                                 ],
        //                             },
        //                         ],
        //                     },
        //                 ];
        //                 break;
        //         }
        //         case "02": {
        //                 report_path = "/report/"+  report_info.VAL2 + "/" + "rpt_6090060_COGM.xlsx"; //"report/60/50/
        //                 report_name = "rpt_6090060_COGM_"+this.user.USER_ID+".xlsx"; // rpt_6050140_AgedPayble.xlsx
        //                 excel = [
        //                     {
        //                         sheet: 1,
        //                         stringColumns: ["TR_CCY", "PARTNER_ID"],
        //                         insertRange:  [
        //                             { range: "A1:BY5", proc: "AC_RPT_6050140_INFO", params: [this.sel_Company, this.sel_BizPlace, this.dt_TransFrom, this.dt_TransTo]  },//header
        //                         ],
        //                         insertRows: [
        //                             {   
        //                                 startRow: 7, proc: "AC_RPT_6090060_01", params: [...pa1],  
        //                                 subStyle: { font : {   bold: true   } } ,
        //                                 totalStyle: { font : {   bold: true   } }
        //                             },
        //                         ],
        //                     },
        //                 ];
        //                 break;
        //         }
        //     }

        //     this.isProcessing = true;

        //     const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel)  } }  );
        //     if(res && res.size > 0){
        //     this._ExcelSaveAs(res, report_name); 
        //     } else {
        //     this.showNotification( "danger", this.$t("fail_to_export_report"), "", 4000 );
        //     }
        //     this.isProcessing = false;
        // },
        GetHeader(arr = []) {
            var obj = [{
                    dataField: 'PRODUCT_TYPE',
                    caption: this.$t('prod_type'),
                    allowEditing: false,
                    width: 100
                },
                {
                    dataField: 'ITEM_CODE',
                    caption: this.$t('item_code'),
                    allowEditing: false,
                    width: 80
                },
                {
                    dataField: 'ITEM_NAME',
                    caption: this.$t('item_name'),
                    allowEditing: false,
                    width: 180
                },
                {
                    dataField: 'UOM',
                    caption: this.$t('uom'),
                    allowEditing: false,
                    width: 50
                },
                {
                    dataField: 'PROD_QTY',
                    caption: this.$t('prod_qty'),
                    dataType: 'number',
                    formatFloat: 0,
                    summaryType: 'sum',
                    allowEditing: false,
                    width: 100
                },
                {
                    dataField: 'LAST_PRICE',
                    caption: this.$t('prev_month_price'),
                    dataType: 'number',
                    formatFloat: 0,
                    summaryType: 'sum',
                    allowEditing: false,
                    width: 100
                },
                {
                    dataField: 'COST_A',
                    caption: this.$t('prev_cost_amt_(a)'),
                    dataType: 'number',
                    formatFloat: 2,
                    summaryType: 'sum',
                    allowEditing: false,
                    width: 100
                },
                {
                    dataField: 'QTY',
                    caption: this.$t('finish_goods'),
                    dataType: 'number',
                    formatFloat: 0,
                    summaryType: 'sum',
                    allowEditing: false,
                    width: 100
                },
                {
                    dataField: 'COST_B',
                    caption: this.$t('actual_cost_amt_(b)'),
                    dataType: 'number',
                    formatFloat: 2,
                    summaryType: 'sum',
                    allowEditing: false,
                    width: 100
                },
                {
                    dataField: 'GAP',
                    caption: this.$t('gap'),
                    dataType: 'number',
                    formatFloat: 3,
                    allowEditing: false,
                    width: 100
                },
                {
                    dataField: 'MAT_RATIO',
                    caption: this.$t('material_ration(%)'),
                    dataType: 'number',
                    formatFloat: 2,
                    allowEditing: false,
                    width: 100
                },
                {
                    dataField: 'RAW_MAT_AMT',
                    caption: this.$t('material_amt'),
                    dataType: 'number',
                    formatFloat: 2,
                    summaryType: 'sum',
                    allowEditing: false,
                    width: 100
                },
            ];
            var _bgColor ="#FFFFCC"; // "#f2e0b6" mau2 dang2 ; "#9cf2ff" xanh duong nhatj

            for (let i = 0; i < arr.length; i++) {
                var item = arr[i];
                if(i%2 == 0)
                {
                    _bgColor ="#FFFFCC";
                }
                else
                {
                    _bgColor ="#CCFFFF";
                }
                var child_mat = [{
                        dataField: 'PERCENT_' + item.NUM_SORT,
                        caption: item.CODE_TYPE_NM + '(%)',
                        dataType: 'number',
                        formatFloat: 3,
                        allowEditing: false,
                        width: 120,
                        bgColor: _bgColor
                    },
                    {
                        dataField: 'COST_' + item.NUM_SORT,
                        caption: item.CODE_TYPE_NM + ' AMT',
                        dataType: 'number',
                        formatFloat: 0,
                        summaryType: 'sum',
                        allowEditing: false,
                        width: 120,
                        bgColor: _bgColor
                    },
                ];
                obj = [...obj, ...child_mat];
            }

            this.grdHeader = obj;
            return this.grdHeader;
        },
    }
};
/*==================================================================== END export default  ========================================================================================*/
</script><!-- === vng-154 dvg ===-->
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
