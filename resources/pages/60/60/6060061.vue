<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <v-row dense class="pt-1">
        <v-col cols="12">
            <v-card>
                <v-row dense class="pa-2">
                    <v-col cols="3">
                        <BaseSelect :label="$t('company')" v-model="sel_Company" :lstData="cbo_Company" item-text="TEXT" item-value="PK" />
                    </v-col>
                    <v-col cols="3">
                        <BaseSelect :label="$t('biz_place')" v-model="sel_BizPlace" :lstData="cbo_BizPlace" item-text="TEXT" item-value="PK" />
                    </v-col>
                    <v-col cols="2">
                        <BaseSelect :label="$t('amt_type')" v-model="sel_AmountType" :lstData="cbo_AmountType" item-text="NAME" item-value="CODE" />
                    </v-col>
                    <v-col cols="2">
                        <BaseDatePicker default v-model="dt_Month" month :label="$t('month')" />
                    </v-col>
                    <v-col cols="2">
                        <BaseSelect :label="$t('type')" v-model="sel_MonthType" :lstData="cbo_MonthType" item-text="NAME" item-value="CODE" />
                    </v-col>
                    <v-col cols="3">
                        <BaseInput :label="$t('partner')" v-model="txt_CusNm" @dblClick="$refs.partnerDialog.dialogIsShow = true" readonly  >
                            <template v-slot:append>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="$refs.partnerDialog.dialogIsShow = true"  >mdi-window-restore</v-icon>
                                    </template>
                                </v-tooltip>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="txt_CusNm='',txt_CusCd='',txt_CusPk=''"  >mdi-eraser</v-icon>
                                    </template>
                                </v-tooltip>
                            </template>
                        </BaseInput>
                    </v-col>
                    <v-col cols="3">
                        <BaseInput :label="$t('Account')" v-model="txt_AccNm" @dblClick="$refs.accountDialog.dialogIsShow = true" readonly  >
                            <template v-slot:append>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="$refs.accountDialog.dialogIsShow = true"  >mdi-window-restore</v-icon>
                                    </template>
                                </v-tooltip>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="txt_AccNm='',txt_AccCd='',txt_AccPk=''"  >mdi-eraser</v-icon>
                                    </template>
                                </v-tooltip>
                            </template>
                        </BaseInput>
                    </v-col>
                    <v-col cols="2">
                        <BaseSelect :label="$t('ccy')" v-model="sel_Ccy" :lstData="cbo_Ccy" item-text="NAME" item-value="CODE" />
                    </v-col>
                    <v-col cols="2">
                        <BaseSelect :label="$t('report')" v-model="sel_Report" :lstData="cbo_Report" item-text="NAME" item-value="CODE" />
                    </v-col>
                    <v-col cols="2">
                        <div class="d-flex justify-end">
                            <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClick('SEARCH')" />
                            <BaseButton icon_type="excel" :btn_text="$t('Excel')" @onclick="onClick('PRINT')" />
                        </div>
                    </v-col>
                </v-row>
            </v-card>
        </v-col>
    </v-row>
    <v-row dense>
        <v-col cols="12" class="pa-1">
            <DataGridView ref="gridMethod" :header="getHeader" :max_height="limitHeight" select_mode="Single" 
            sel_procedure="AC_SEL_6060061_NO_CACHE" :filter_paras="[ sel_Company, sel_BizPlace, sel_AmountType, dt_Month, sel_MonthType, txt_CusPk, txt_AccPk, sel_Ccy ]" />
        </v-col>
    </v-row>

    <alert-dialog ref="alertDialog"></alert-dialog>
    <partner-dialog ref="partnerDialog" @callBackData="rtnPartner" />
    <account-dialog ref="accountDialog" @returnAccountInfo="rtnAccount" :acc_type="sel_SumPos" />
</v-container>
</template>

<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>
/*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
import AlertDialog from "@/components/dialog/AlertDialog";
import PartnerDialog from "@/components/dialog/PartnerDialog";
import AccountDialog from '@/components/dialog/AccountDialog';
/*==================================================================== END IMPORT COMPONENT & BEGIN export default==================================================================*/
export default {
    /*############### DEFAULT #######################*/
    layout: "default",
    middleware: "user",
    /*############### components ####################*/
    components: {
        AlertDialog,
        PartnerDialog,
        AccountDialog,
    },
    /*############### data ##########################*/
    data: () => ({

        btnSearch: false,
        btnPrint: true,

        cbo_Company: [],
        sel_Company: 0,

        cbo_BizPlace: [],
        sel_BizPlace: "",
        cbo_Report: [],
        sel_Report: "",
        sel_MonthType: "12M",
        dt_Month: "",
        sel_AmountType: "",
        txt_CusNm: "",
        txt_CusCd: "",
        txt_CusPk: "",
        txt_AccNm: "",
        txt_AccCd: "",
        txt_AccPk: "",
        cbo_Ccy: [],
        sel_Ccy: "",
        sel_SumPos: "%",
        cbo_AmountType:[],
        cbo_MonthType:[],

    }),
    /*############### created #######################*/
    created() {
        this.getCompanyList(); 
    },
    /*############### computed ######################*/
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        limitHeight() {
            return this.windowHeight - 220
        },
        
        getHeader() {
            const self = this;
            let head1 = [];
            var d = new Date();
            var yy, mm;
            if (this.dt_Month === "") {
                var d = new Date();
                yy = d.getFullYear();
                mm = d.getMonth() + 1;
            } else {
                yy = this.dt_Month.substr(0, 4);  
                mm = this.dt_Month.substr(4, 2);  
            }

            if (this.sel_MonthType == "3M" || this.sel_MonthType == "") {
                head1 = [  
                            {  dataField: 'M1_AR',  caption: this.$t(this.onCheckMonth(mm, yy, 2)) , allowEditing: false, dataType: 'number' , summaryType: 'sum',  },  
                            {  dataField: 'M2_AR',  caption: this.$t(this.onCheckMonth(mm, yy, 1)) , allowEditing: false, dataType: 'number' , summaryType: 'sum',  },  
                            {  dataField: 'M3_AR',  caption: this.$t(this.onCheckMonth(mm, yy, 0)) , allowEditing: false, dataType: 'number' , summaryType: 'sum',  },  
                        ];
            } else if (this.sel_MonthType == "6M") {
                 head1 = [  
                            {  dataField: 'M1_AR',  caption: this.$t(this.onCheckMonth(mm, yy, 5)) , allowEditing: false, dataType: 'number'  , summaryType: 'sum', },  
                            {  dataField: 'M2_AR',  caption: this.$t(this.onCheckMonth(mm, yy, 4)) , allowEditing: false, dataType: 'number'  , summaryType: 'sum', },  
                            {  dataField: 'M3_AR',  caption: this.$t(this.onCheckMonth(mm, yy, 3)) , allowEditing: false, dataType: 'number'  , summaryType: 'sum', },  
                            {  dataField: 'M4_AR',  caption: this.$t(this.onCheckMonth(mm, yy, 2)) , allowEditing: false, dataType: 'number'  , summaryType: 'sum', },  
                            {  dataField: 'M5_AR',  caption: this.$t(this.onCheckMonth(mm, yy, 1)) , allowEditing: false, dataType: 'number'  , summaryType: 'sum', },  
                            {  dataField: 'M6_AR',  caption: this.$t(this.onCheckMonth(mm, yy, 0)) , allowEditing: false, dataType: 'number'  , summaryType: 'sum', },  
                        ]; 
            } else if (this.sel_MonthType == "9M") {
                 head1 = [  
                            {  dataField: 'M1_AR',  caption: this.$t(this.onCheckMonth(mm, yy, 8)) , allowEditing: false, dataType: 'number' , summaryType: 'sum',  },  
                            {  dataField: 'M2_AR',  caption: this.$t(this.onCheckMonth(mm, yy, 7)) , allowEditing: false, dataType: 'number' , summaryType: 'sum',  },  
                            {  dataField: 'M3_AR',  caption: this.$t(this.onCheckMonth(mm, yy, 6)) , allowEditing: false, dataType: 'number' , summaryType: 'sum',  },  
                            {  dataField: 'M4_AR',  caption: this.$t(this.onCheckMonth(mm, yy, 5)) , allowEditing: false, dataType: 'number' , summaryType: 'sum',  },  
                            {  dataField: 'M5_AR',  caption: this.$t(this.onCheckMonth(mm, yy, 4)) , allowEditing: false, dataType: 'number' , summaryType: 'sum',  },  
                            {  dataField: 'M6_AR',  caption: this.$t(this.onCheckMonth(mm, yy, 3)) , allowEditing: false, dataType: 'number' , summaryType: 'sum',  },  
                            {  dataField: 'M7_AR',  caption: this.$t(this.onCheckMonth(mm, yy, 2)) , allowEditing: false, dataType: 'number' , summaryType: 'sum',  },  
                            {  dataField: 'M8_AR',  caption: this.$t(this.onCheckMonth(mm, yy, 1)) , allowEditing: false, dataType: 'number' , summaryType: 'sum',  },  
                            {  dataField: 'M9_AR',  caption: this.$t(this.onCheckMonth(mm, yy, 0)) , allowEditing: false, dataType: 'number' , summaryType: 'sum',  },  
                        ]; 
            }  else if (this.sel_MonthType == "12M") {
                 head1 = [  
                            {  dataField: 'M1_AR',   caption: this.$t(this.onCheckMonth(mm, yy, 11)) , allowEditing: false, dataType: 'number' , summaryType: 'sum',  },  
                            {  dataField: 'M2_AR',   caption: this.$t(this.onCheckMonth(mm, yy, 10)) , allowEditing: false, dataType: 'number' , summaryType: 'sum',  },  
                            {  dataField: 'M3_AR',   caption: this.$t(this.onCheckMonth(mm, yy, 9)) ,  allowEditing: false, dataType: 'number' , summaryType: 'sum',  },  
                            {  dataField: 'M4_AR',   caption: this.$t(this.onCheckMonth(mm, yy, 8)) ,  allowEditing: false, dataType: 'number' , summaryType: 'sum',  },  
                            {  dataField: 'M5_AR',   caption: this.$t(this.onCheckMonth(mm, yy, 7)) ,  allowEditing: false, dataType: 'number' , summaryType: 'sum',  },  
                            {  dataField: 'M6_AR',   caption: this.$t(this.onCheckMonth(mm, yy, 6)) ,  allowEditing: false, dataType: 'number' , summaryType: 'sum',  },  
                            {  dataField: 'M7_AR',   caption: this.$t(this.onCheckMonth(mm, yy, 5)) ,  allowEditing: false, dataType: 'number' , summaryType: 'sum',  },  
                            {  dataField: 'M8_AR',   caption: this.$t(this.onCheckMonth(mm, yy, 4)) ,  allowEditing: false, dataType: 'number' , summaryType: 'sum',  },  
                            {  dataField: 'M9_AR',   caption: this.$t(this.onCheckMonth(mm, yy, 3)) ,  allowEditing: false, dataType: 'number' , summaryType: 'sum',  }, 
                            {  dataField: 'M10_AR',  caption: this.$t(this.onCheckMonth(mm, yy, 2)) ,  allowEditing: false, dataType: 'number' , summaryType: 'sum',  },  
                            {  dataField: 'M11_AR',  caption: this.$t(this.onCheckMonth(mm, yy, 1)) ,  allowEditing: false, dataType: 'number' , summaryType: 'sum',  },  
                            {  dataField: 'M12_AR',  caption: this.$t(this.onCheckMonth(mm, yy, 0)) ,  allowEditing: false, dataType: 'number' , summaryType: 'sum',  },    
                        ]; 
            } 
            
            var obj =   [
                            {  dataField: 'NO',                 caption: this.$t('no')              , allowEditing: false, width: 50  , fixed:"true" },
                            {  dataField: 'CONSIGNOR_ID',       caption: this.$t('consignor_id')    , allowEditing: false, width: 120 , fixed:"true" }, 
                            {  dataField: 'CONSIGNOR_NAME',     caption: this.$t('consignor_name')  , allowEditing: false, width: 400 , fixed:"true" },
                            {  dataField: 'BIZ_PLACE',          caption: this.$t('biz_place')       , allowEditing: false, width: 250 , fixed:"true" },
                            {  dataField: 'SUM_AR',             caption: this.$t('summary')        , allowEditing: false, width: 120 , fixed:"true" , dataType: 'number' , summaryType: 'sum', },
                        ];
            var rtnHeader = obj.concat(head1);
            return rtnHeader 
        },
    },
    /*############### watch ######################*/
    watch: {
        sel_Company(val) {
            if (val) {
                this.getCommonCode("REPORT");
                this.getCommonCode("BIZ_PLACE");
                this.getCommonCode("CCY");
                this.getCommonCode("DEF_ACC"); 
                this.getCommonCode("AMOUNT_TYPE");
                this.getCommonCode("MONTH_TYPE");
            }
        },
        sel_MonthType(val)
        {
             if (val) {
                this.onClick("SEARCH")
            }
        }
    },
    /*############### mounted #######################*/
    mounted() {
        this.sel_Company = this.user.TCO_COMPANY_PK;
    },
    /*############### methods #######################*/
    methods: {
        async getCompanyList() {
            const result = await this._getCompanyByUser(this.user.PK);
            if (result) {
                this.cbo_Company = result;
                this.sel_Company = this.cbo_Company[0].PK;
            }
        },
        async getCommonCode(obj) {
            var Param = [], dso;
            switch (obj) {
                case "REPORT":
                    this.Param = 'ACRPT01';
                    break;
                case "BIZ_PLACE":
                    dso = {
                        type: 'list',
                        selpro: 'SYS_SEL_BIZ_PLACE_V2',
                        para: [this.sel_Company, this.user.PK]
                    };
                    break;
                case "DEF_ACC":
                    dso = {
                        type: 'list',
                        selpro: 'ac_sel_6060010_acnt_code_ar',
                        para: [this.sel_Company, 'DO']
                    };
                    break;
                case "CCY":
                    this.Param = 'ACAB0110';
                    break;
                case "AMOUNT_TYPE":
                    this.cbo_AmountType=[{ CODE: "BOOK",  NAME: this.$t("book") }, { CODE: "TRANS-BOOK", NAME: this.$t("trans_book") }]; 
                    this.sel_AmountType = "BOOK";
                    // console.log()
                    break;
                case "MONTH_TYPE":
                    this.cbo_MonthType= [{  CODE: "3M",  NAME: this.$t("lbl_3m") }, { CODE: "6M",   NAME: this.$t("lbl_6m") },
                                         { CODE: "9M",   NAME: this.$t("lbl_9m") }, { CODE: "12M",  NAME: this.$t("lbl_12m") } ]; 
                    this.sel_MonthType = "12M";                        
                    break;

            }
            const result = (obj == 'BIZ_PLACE' || obj == 'DEF_ACC') ? await this._dsoCall(dso, "select", false) : (obj == 'AMOUNT_TYPE' || obj == 'MONTH_TYPE') ?[]:await this._getCommonCode(this.Param, this.sel_Company);
            if (result.length > 0) {
                switch (obj) {
                    case "REPORT":
                        var copy_report = [...result];
                        copy_report = copy_report.filter(x => x.VAL1 == "rpt6060061")
                        this.cbo_Report = copy_report.sort(function (a, b) {
                            return a.ORD - b.ORD;
                        });
                        if (this.cbo_Report.length > 0) {
                            this.sel_Report = this.cbo_Report[0].CODE;
                        }
                        break;
                    case "BIZ_PLACE":
                        this.cbo_BizPlace = result;
                        break;
                    case "DEF_ACC":
                        this.txt_AccPk = result[0].ACCOUNT_PK;
                        this.txt_AccNm = `${result[0].ACCOUNT_CD} - ${result[0].ACCOUNT_NM}`;
                        this.txt_AccCd = `${result[0].ACCOUNT_CD}`;
                        break;
                    case "CCY":
                        this.cbo_Ccy = result;
                        break; 
                }
            }
        },
        rtnPartner(data) {
            this.txt_CusPk = `${data.PK}`;
            this.txt_CusNm = `${data.PARTNER_ID} - ${data.PARTNER_NAME}`;
            this.txt_CusCd = `${data.PARTNER_ID}`;
        },
        rtnAccount(data) {
            this.txt_AccPk = data.PK;
            this.txt_AccNm = `${data.AC_CD} - ${data.AC_NM}`;
            this.txt_AccCd = `${data.AC_CD}`;
        },
        onClick(obj) {
            this.txt_Action = obj;
            switch (obj) {
                case "SEARCH":
                    this.$refs.gridMethod.loadData();
                    break;
                case "PRINT":
                    this.OnPrint();
                    break;

            }
        },
        onCheckMonth(month, year, value) {
            var d = new Date();
            var yy = Number(year); //   d.getFullYear();
            var mm = Number(month); //d.getMonth();

            var result;
            var monthMax = 12;
            var count = Number(mm) - value;
            if (count < 0) {
                for (let i = 0; i < Math.abs(count); i++) {
                    monthMax--;
                }
                result = this.addZero(monthMax, 2) + "-" + (yy - 1);
            } else if (count == 0) {
                result = monthMax + "-" + (yy - 1);
            } else {
                result = this.addZero(mm - value, 2) + "-" + yy;
            }
            return result;
        },
        addZero(x, n) {
            while (x.toString().length < n) {
                x = "0" + x;
            }
            return x;
        }, 
        async OnPrint() {
               
              var company_info = this.cbo_Company.find(x => x.PK == this.sel_Company); 
              var report_info  = this.cbo_Report.find(x => x.CODE == this.sel_Report);
              if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
                  var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "ACRPT01/rpt6060061";
                  this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
                  return;
              }
              var param = [{
                     P_RPT_ID: report_info.VAL1
                    ,P_RPT_URL: report_info.VAL2
                    ,P_RPT_FILE: report_info.VAL3
                    ,P_COMP_ID: company_info.PARTNER_ID
                    ,P_COMP_NM: company_info.TEXT
                    ,P_COMP_TAX: company_info.TAX_CODE
                    ,P_COMP_ADD: company_info.ADDR2 
                    ,P_COMPANY_PK: this.sel_Company
                    ,P_BUSPLACE_PK: this.sel_BizPlace
                    ,P_AMT_TYPE: this.sel_AmountType
                    ,P_MONTH_FR: this.dt_Month
                    ,P_PERIOD_TYPE: "12M" //this.sel_MonthType
                    ,P_CUST_PK: this.txt_CusPk
                    ,P_ACC_PK: this.txt_AccPk
                    ,P_CCY: this.sel_Ccy

              }];
              var file_nm = report_info.VAL3 + "_" + this.user.USER_ID + ".xlsx";
              var url_path = "/report/" + report_info.VAL1 + "/" + report_info.VAL3;
              try {
                  const result = await this.$axios.$get(url_path, {  responseType: "blob", params: { para: param } });
                  if (result) { 
                      this._ExcelSaveAs(result, file_nm);
                  } else {
                      this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
                  }
              } catch (e) {
                  this.showNotification("danger", e.message, "", 4000);
              } 
        },
    }
}
/*==================================================================== END export default  ========================================================================================*/
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
