<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <v-row no-gutters>
        <v-col cols="12">
            <v-card>
                <v-row dense>
                    <v-row dense class="pl-5 pt-2 pr-2">
                        <v-col cols="3">
                            <BaseSelect :label="$t('company')" v-model="sel_Company" :lstData="cbo_Company" item-value="PK" item-text="TEXT" />
                        </v-col>
                        <v-col cols="2">
                            <BaseSelect :label="$t('Statement')" v-model="sel_FormType" :lstData="cbo_FormType" item-value="CODE" item-text="NAME" />
                        </v-col>
                        <v-col cols="1">
                            <BaseSelect :label="$t('Balance')" v-model="sel_Banlance" :lstData="cbo_Balance" item-value="CODE" item-text="NAME" />
                        </v-col>
                        <v-col cols="1">
                            <BaseSelect :label="$t('Quater')" v-model="sel_Quater" :lstData="cbo_Quater" item-value="CODE" item-text="NAME" v-show="vshow_quater" />
                        </v-col>
                        <v-col cols="1">
                            <date-control :type='type_dt_mmyy' @returnValue="dt_mmyy = $event"></date-control>
                        </v-col>
                        <v-col cols="1">
                            <BaseDatePicker :label="$t('Fr_date')" v-model=" dt_from" />
                        </v-col>
                        <v-col cols="1">
                            <BaseDatePicker :label="$t('To_date')" v-model="dt_to" />
                        </v-col>
                        <v-spacer></v-spacer>
                        <div class="d-flex">
                            <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="DXG_GridData('SEARCH')" :disabled="isProcessing" />
                            <BaseButton icon_type="excel" :btn_text="$t('Print')" @onclick="On_Print" :disabled="isProcessing" />
                        </div>
                    </v-row>
                    <v-row dense class="pl-5 pb-2 pt-2 pr-2">
                        <v-col cols="3">
                            <BaseSelect :label="$t('Biz_place')" v-model="sel_Bizplace" :lstData="cbo_Bizplace" item-value="PK" item-text="TEXT" />
                        </v-col>
                        <v-col cols="1">
                            <BaseSelect :label="$t('Status')" v-model="sel_Status" :lstData="cbo_Status" item-value="CODE" item-text="NAME" />
                        </v-col>
                        <v-col cols="1">
                            <BaseInput disabled :label="$t('Book_ccy')" v-model="txt_Bookccy" />
                        </v-col>
                        <v-col cols="1">
                            <BaseInput disabled :label="$t('Book_rate')" v-model="txt_BookRate" />
                        </v-col>
                        <v-col cols="1">
                            <BaseSelect :label="$t('Convert_ccy')" v-model="sel_ConvertCcy" :lstData="cbo_ConvertCcy" item-value="CODE" item-text="NAME" />
                        </v-col>
                        <v-col cols="1">
                            <BaseInput :label="$t('Convert_rate')" v-model="txt_convertRate" />
                        </v-col>
                        <v-col cols="1">
                            <BaseInput :label="$t('Unit')" v-model="txt_Unit" />
                        </v-col>
                        <v-col cols="1">
                            <BaseSelect :label="$t('Language')" v-model="sel_Language" :lstData="cbo_Language" item-value="CODE" item-text="NAME" />
                        </v-col>
                        <v-col cols="2">
                            <BaseSelect :label="$t('Type')" v-model="sel_ReportExcel" :lstData="cbo_ReportExcel" item-value="CODE" item-text="NAME" />
                        </v-col>
                    </v-row>
                </v-row>
            </v-card>
        </v-col>
    </v-row>
    <v-row no-gutters>
        <v-col cols="12" class="pt-2">
            <DataGridView ref="gridData" :max_height="limitHeight" :header="gridDataHeader" 
                  @onRowPrepared="onRowPrepared" sel_procedure="AC_SEL_6092010_DOWN_NOCACHE" :filter_paras="[sel_Company, sel_Bizplace, sel_FormType, sel_Status, dt_from, dt_to, txt_Bookccy, txt_BookRate, sel_ConvertCcy, txt_convertRate, txt_Unit]" />
        </v-col>
    </v-row>

</v-container>
</template>

<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>
/*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
import moment from "moment"

import DateControl from '@/components/control/DateControl';
/*==================================================================== END IMPORT COMPONENT & BEGIN export default==================================================================*/
export default {
    /*############### DEFAULT #######################*/
    layout: "default",
    middleware: "user",
    /*############### components ####################*/
    components: {
        moment,
        DateControl
    },
    /*############### data ##########################*/
    data: () =>
        ({ 
            cbo_Company: [],
            sel_Company: "",
            sel_Banlance: 2,
            sel_Quater: 1,
            type_dt_mmyy: 'years',
            dt_mmyy: "",
            cbo_Bizplace: [],
            sel_Bizplace: "",
            sel_Status: "2",
            cbo_ConvertCcy: [],
            sel_ConvertCcy: "",
            txt_convertRate: 1,
            txt_BookRate: 1,
            txt_Unit: 1,
            cbo_Language: [],
            sel_Language: "",
            cbo_ReportExcel: [],
            sel_ReportExcel: "", 
            txt_Bookccy: 1,
            vshow_quater: false,
            defaultType_dtfr: "today",
            defaultType_dtto: "today",
            dt_from: "",
            dt_to: "",
            cbo_FormType: [],
            sel_FormType: "",
            gridDataHeader: [],
        }),
    /*############### created #######################*/
    created() {
        this.getCompanyList(); 
    },
    /*############### watch ######################*/
    watch: {
        sel_Company(val) {
            if (val) {

                this.getCommonCode("LANG");
                this.getCommonCode("CCY");
                this.getCommonCode("REPORT_EXCEL");
                this.getCommonCode("BOOK_CCY");
                this.getCommonCode("FISTATEMENT");
                this.getBiz_place();
            }
        },
        sel_ConvertCcy(val) {
            if (val) {
                this.GET_EX_RATE(this._CurrentDate(), val)
                this.GET_BOOK_RATE(this._CurrentDate(), this.txt_Bookccy);
            }
        },
        dt_mmyy(val) {
            if (val) {
                this.On_change_date();
            }
        },
        sel_Banlance(val) { 
            if (val) {
               
                this.On_change_date();
            }
        },
        sel_Quater(val) {
            if (val) {
                this.On_change_date();
            }
        }
    },
    /*############### computed ######################*/
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        limitHeight() {
            return this.windowHeight - 230
        },
        cbo_Balance() {
            return [{
                CODE: 1,
                NAME: this.$t('Monthly')
            }, {
                CODE: 2,
                NAME: this.$t('Quater')
            }, {
                CODE: 3,
                NAME: this.$t('Year')
            }];
        },
        cbo_Quater() {
            return [{
                CODE: 1,
                NAME: this.$t('I')
            }, {
                CODE: 2,
                NAME: this.$t('II')
            }, {
                CODE: 3,
                NAME: this.$t('III')
            }, {
                CODE: 4,
                NAME: this.$t('IV')
            }];
        },
        cbo_Status() {
            return [{
                CODE: "2",
                NAME: this.$t('Confirmed')
            }, {
                CODE: "0",
                NAME: this.$t('Approved')
            }];
        },
    },
    /*############### mounted #######################*/
    mounted() {
        setTimeout(() => {
            this.sel_Company = this.user.TCO_COMPANY_PK;
            this.sel_Status = "2";
            this.sel_Banlance = 2;  
        }, 2000); 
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
            }
        },
        async getBiz_place() {
            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_V2',
                para: [this.sel_Company, this.user.PK]
            }
            this.cbo_Bizplace = await this._dsoCall(dso_bizplace_list, 'select', false);
        },
        async getCommonCode(obj) {
            var Param = [];
            switch (obj) {
                case "LANG":
                    this.Param = 'COAB0070';
                    break;
                case "CCY":
                    this.Param = 'ACAB0110';
                    break;
                case "REPORT_EXCEL":
                    this.Param = "ACRPT01";
                    break;
                case "BOOK_CCY":
                    this.Param = "ACBG0040";
                    break;
                case "FISTATEMENT":
                    this.Param = "ACBG0020";
                    break;
            }
            const result = await this._getCommonCode(this.Param, this.sel_Company);
            //console.log(result)
            if (result.length > 0) {
                switch (obj) {
                    case "LANG":
                        this.cbo_Language = result;
                        break;
                    case "CCY":
                        this.cbo_ConvertCcy = result;
                        break;
                    case "REPORT_EXCEL": 
                        this.cbo_ReportExcel = [...result.filter(x => x.VAL6 == "6092010")]; //6090010
                        break;
                    case "BOOK_CCY":
                        for (var i = 0; i < result.length; i++) {
                            if (result[i].DEF_YN == 'Y') {
                                this.txt_Bookccy = result[i].CODE;
                            }
                        }
                        break;
                    case "FISTATEMENT":
                        this.cbo_FormType = [...result.filter(x => (x.VAL5 == 'Y'))];
                        break;
                }
            }
        },
        On_change_date() {
            //1:Month, 2:Quater, 3:Year 
            this.vshow_quater = false;
            //month
            if (this.sel_Banlance == 1) {
                this.type_dt_mmyy = 'months';
                this.dt_from = moment(this.dt_mmyy, 'YYYYMM').startOf('month').format('YYYYMMDD');
                this.dt_to = moment(this.dt_mmyy, 'YYYYMM').endOf('month').format('YYYYMMDD');
            }
            if (this.sel_Banlance == 3) {
                this.type_dt_mmyy = 'years';
                this.dt_from = moment(this.dt_mmyy, 'YYYYMM').startOf('year').format('YYYYMMDD');
                this.dt_to = moment(this.dt_mmyy, 'YYYYMM').endOf('year').format('YYYYMMDD');
            }
            if (this.sel_Banlance == 2) {
                this.vshow_quater = true;
                this.type_dt_mmyy = 'years';

                if (this.sel_Quater == 1) {
                    this.dt_from = this.dt_mmyy.substr(0, 4) + "0101";
                    this.dt_to = this.dt_mmyy.substr(0, 4) + "0331";
                }
                if (this.sel_Quater == 2) {
                    this.dt_from = this.dt_mmyy.substr(0, 4) + "0401";
                    this.dt_to = this.dt_mmyy.substr(0, 4) + "0630";
                }
                if (this.sel_Quater == 3) {
                    this.dt_from = this.dt_mmyy.substr(0, 4) + "0701";
                    this.dt_to = this.dt_mmyy.substr(0, 4) + "0930";
                }
                if (this.sel_Quater == 4) {
                    this.dt_from = this.dt_mmyy.substr(0, 4) + "1001";
                    this.dt_to = this.dt_mmyy.substr(0, 4) + "1231";
                }

            }
        },
        async GET_EX_RATE(p_date, p_ccy_trans) {
            if (p_ccy_trans != 'null' && p_ccy_trans != '') {
                var _rate_trans = await this._getExchangeRate(p_date, this.sel_Company, p_ccy_trans);
                this.txt_convertRate = this._formatCurrency(Number(_rate_trans), '', '2');
            }
        },
        async GET_BOOK_RATE(p_date, p_ccy_book) {
            if (p_ccy_book != 'null' && p_ccy_book != '') {
                var _rate_book = await this._getExchangeRate(p_date, this.sel_Company, p_ccy_book);
                this.txt_BookRate = this._formatCurrency(Number(_rate_book), '', '0');
            }
        },

        async DXG_GridData(obj) {
            switch (obj) {
                case 'SEARCH': 
                var format_num = 2;
                if(this.sel_ConvertCcy == 'VND')
                {
                    format_num = 0;
                }
                var FY_YEAR = this.$t('fy') + " " + this.dt_mmyy;
                var FY_Q3 = this.$t('fy') + " " + this.dt_mmyy + ". Q3" ;
                var FY_Q2 = this.$t('fy') + " " + this.dt_mmyy + ". Q2" ;
                var FY_Q1 = this.$t('fy') + " " + this.dt_mmyy + ". Q1" ;
                var FY_YEAR_PR = this.$t('fy') + " " + (Number(this.dt_mmyy) -1);
                var header = [
                    {  dataField: 'CODE',              caption: this.$t('code') , allowEditing: false  },
                    {  dataField: 'PRN_ACNM',          caption: this.$t('prn_acnm') , allowEditing: false  },
                    {  dataField: 'PRN_LACNM',         caption: this.$t('prn_lacnm') , allowEditing: false  },
                    {  dataField: 'PRN_KACNM',         caption: this.$t('prn_kacnm') , allowEditing: false  },
                   
                    {  dataField: 'FY_YEAR',           caption: FY_YEAR , allowEditing: false , dataType: 'number', formatFloat: format_num},
                    {  dataField: 'FY_Q3',             caption: FY_Q3 , allowEditing: false , dataType: 'number', formatFloat: format_num},
                    {  dataField: 'FY_Q2',             caption: FY_Q2 , allowEditing: false , dataType: 'number', formatFloat: format_num},
                    {  dataField: 'FY_Q1',             caption: FY_Q1 , allowEditing: false , dataType: 'number', formatFloat: format_num},
                    {  dataField: 'FY_YEAR_PR',        caption: FY_YEAR_PR, allowEditing: false , dataType: 'number', formatFloat: format_num} 

                    // CODE, PRN_ACNM, PRN_LACNM, PRN_KACNM, PRN_LR, FONT_STYPE, PRN_COLOR, FORMULAR, FY_YEAR, FY_Q3, FY_Q2, FY_Q1, FY_YEAR_PR, PK, L_MM_BETWEEN, NULL
                ]
               this.gridDataHeader = header;
               
               
                    this.$refs.gridData.loadData(); 
                    break;
            }

        },
        onRowPrepared(e) { 
                if (e.rowType == "data") {
                    if (e.data.FONT_STYPE === "B") {
                    e.rowElement.style.fontWeight = "bold";
                    } 
                    // else if (e.data.FONT_STYPE === "R") {
                    //   e.rowElement.style.fontStyle = "italic"
                    // } // 0XFFFFFF
                   if(e.data.PRN_COLOR != "")
                   {
                        var prn_color = '#'+ e.data.PRN_COLOR.substr(2,8); 
                        e.rowElement.style.backgroundColor = prn_color;
                   }
                }
        },
        onRowDblClick({
            rowType,
            data
        }) {
            if (rowType === "data") {
                console.log(data)
                this.currentSeq = data.SEQ
                this.seqArray = this.dxg_data.map(x => x.SEQ)
                this.$refs.accountSlipDialog.dialogIsShow = true
            }
        },
        async On_Print() {
            var report_info = this.cbo_ReportExcel.find(x => x.CODE == this.sel_ReportExcel);
            var company_info = this.cbo_Company.find(x => x.PK == this.sel_Company);
            var BizPlace_info = this.cbo_Bizplace.find(x => x.PK == this.sel_Bizplace);

            var file_nm = report_info.VAL3 + "_" + report_info.NAME + "_" + this.user.USER_ID + ".xlsx";
            var url_path = "/report/" + report_info.VAL1 + "/" + report_info.VAL3;
            var _P_RPT_FILE = report_info.VAL3;
            
            var param = [{
                P_RPT_ID: report_info.VAL1,
                P_RPT_URL: report_info.VAL2,
                P_RPT_FILE: _P_RPT_FILE,
                P_RPT_NAME: report_info.NAME,
                P_COMP_ID: company_info.PARTNER_ID,
                P_COMP_NM: company_info.TEXT,
                P_COMP_TAX: company_info.TAX_CODE,
                P_COMP_ADD: company_info.ADDR1,
                P_COMPANY: this.sel_Company, 
                P_BIZ: this.sel_Bizplace,
                P_BIZ_ID: BizPlace_info.NAME,
                P_BIZ_NM: BizPlace_info.LOC_NM,
                P_BIZ_TAX: BizPlace_info.TAX_CD,
                P_BIZ_ADD: BizPlace_info.ADDR_NM1,
                P_FORM_TYPE: this.sel_FormType, 
                P_STATUS: this.sel_Status, 
                P_DT_FROM: this.dt_from, 
                P_DT_TO: this.dt_to, 
                P_BOOK_CCY: this.txt_Bookccy, 
                P_BOOK_RATE: this.txt_BookRate, 
                P_CONVERT_CCY: this.sel_ConvertCcy, 
                P_CONVERT_RATE: this.txt_convertRate, 
                P_UNIT: this.txt_Unit,
                P_YEAR: this.dt_mmyy
            }];
            try {
                const result = await this.$axios.$get(url_path, {
                    responseType: "blob",
                    params: {
                        para: param
                    }
                });
                this._ExcelSaveAs(result, file_nm);

            } catch (e) {
                this.showNotification("danger", e.message, "", 4000);
            }
        }

    }
};
/*==================================================================== END export default  ========================================================================================*/
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
