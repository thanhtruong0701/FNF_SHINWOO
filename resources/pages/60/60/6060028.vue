<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <v-row dense class="pa-1">
        <v-col cols="12">
            <v-card class="pa-2">
                <v-row dense>
                    <v-col cols="3">
                        <BaseSelect :label="$t('company')" v-model="sel_Company" :lstData="cbo_Company" item-text="TEXT" item-value="PK" />
                    </v-col>
                    <v-col cols="2">
                        <BaseSelect :label="$t('bizplace')" v-model="sel_Bizplace" :lstData="cbo_Bizplace" item-text="TEXT" item-value="PK" />
                    </v-col>
                    <v-col cols="1">
                        <BaseDatePicker :label="$t('tr_date')" v-model="dt_TrDate" default></BaseDatePicker>
                    </v-col>
                    <v-col cols="1">
                        <BaseSelect :label="$t('status')" v-model="sel_Status" :lstData="cbo_Status" item-text="NAME" item-value="CODE" />
                    </v-col>
                    <v-col cols="1">
                        <BaseInput :label="$t('seq')" v-model="txt_Seq"></BaseInput>
                    </v-col>
                    <v-col cols="2">
                        <BaseInput :label="$t('voucher')" v-model="txt_Voucher"></BaseInput>
                    </v-col>
                    <v-spacer />
                    <div class="d-flex">
                        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick('SEARCH')" />
                        <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onClick('SAVE')" />
                    </div>
                </v-row>
                <v-row dense>
                    <v-col cols="1">
                        <BaseDatePicker :label="$t('recv_due_fr')" v-model="dt_RecvDueFr"></BaseDatePicker>
                    </v-col>
                    <v-col cols="1">
                        <BaseDatePicker :label="$t('recv_due_to')" v-model="dt_RecvDueTo" default></BaseDatePicker>
                    </v-col>
                    <v-col cols="3">
                        <BaseInput :label="$t('customer')" v-model="txt_Customer" @dblClick="onClick('CUST')" readonly>
                            <template v-slot:append>
                                <div class="d-flex">
                                    <BaseIcon icon_size icon_type="popup" @click="onClick('CUST')" class="mr-2" />
                                    <BaseIcon icon_size icon_type="reset" @click="txt_Customer='', txt_CustomerPk = ''" />
                                </div>
                            </template>
                        </BaseInput>
                    </v-col>
                    <v-col cols="2">
                        <BaseInput :label="$t('profit_loss')" v-model="txt_Pl" @dblClick="onClick('PL')" readonly>
                            <template v-slot:append>
                                <div class="d-flex">
                                    <BaseIcon icon_size icon_type="popup" @click="onClick('PL')" class="mr-2" />
                                    <BaseIcon icon_size icon_type="reset" @click="txt_Pl='', txt_PlPk=''" />
                                </div>
                            </template>
                        </BaseInput>
                    </v-col>
                    <v-col cols="2">
                        <BaseInput :label="$t('style_no')" v-model="txt_Style" @dblClick="onClick('STYLE')">
                            <template v-slot:append>
                                <div class="d-flex">
                                    <BaseIcon icon_size icon_type="popup" @click="onClick('STYLE')" class="mr-2" />
                                    <BaseIcon icon_size icon_type="reset" @click="txt_Style=''" />
                                </div>
                            </template>
                        </BaseInput>
                    </v-col>
                    <v-col cols="2">
                        <BaseSelect :label="$t('bal_opt')" v-model="sel_BalOpt" :lstData="cbo_BalOpt" item-text="NAME" item-value="CODE" />
                    </v-col>
                </v-row>
                <v-row dense>
                    <v-col cols="1">
                        <BaseDatePicker :label="$t('recv_fr')" v-model="dt_RecvFr"></BaseDatePicker>
                    </v-col>
                    <v-col cols="1">
                        <BaseDatePicker :label="$t('recv_to')" v-model="dt_RecvTo" default></BaseDatePicker>
                    </v-col>

                    <v-col cols="2">
                        <BaseSelect :label="$t('type')" v-model="sel_Type" :lstData="cbo_Type" item-text="NAME" item-value="CODE" />
                    </v-col>
                    <v-col cols="2">
                        <BaseInput :label="$t('ci_invoice')" v-model="txt_CiInvoice"></BaseInput>
                    </v-col>
                    <v-col cols="2">
                        <BaseInput :label="$t('quantity')" v-model="txt_Quantity"></BaseInput>
                    </v-col>
                    <v-col cols="2">
                        <BaseInput :label="$t('po_no')" v-model="txt_PoNo"></BaseInput>
                    </v-col>
                    <v-col cols="2">
                        {{lbl_Recore}}
                    </v-col>
                </v-row>
            </v-card>
        </v-col>
    </v-row>
    <v-row dense>
        <v-col cols="12" class="pa-1">
            <DataGridView ref="gridData" :max_height="gridHeight" select_mode="Single" :header="[ 
                            { dataField: 'SEQ'           , caption: this.$t('seq')       	 , allowEditing: false },
{ dataField: 'VOUCHERNO'     , caption: this.$t('voucherno') 	 , allowEditing: false },
{ dataField: 'TR_DATE'       , caption: this.$t('tr_date')   	 , allowEditing: false, dataType: 'date' },
{ dataField: 'AC_CD'         , caption: this.$t('ac_cd')	 	 , allowEditing: false },
{ dataField: 'AC_NM'         , caption: this.$t('ac_nm')	 	 , allowEditing: false, width : 200 },
{ dataField: 'CUST_CD'       , caption: this.$t('cust_cd')	 	 , allowEditing: false },
{ dataField: 'CUST_NM'       , caption: this.$t('cust_nm')	 	 , allowEditing: false, width : 250 },
{ dataField: 'TR_FAMT'	 	 , caption: this.$t('tr_famt')	 	 , allowEditing: true, dataType: 'number', ormatFloat: 0 },
{ dataField: 'TR_AMT'	 	 , caption: this.$t('tr_amt')	 	 , allowEditing: true, dataType: 'number' },
{ dataField: 'INVOICE_NO'	 , caption: this.$t('invoice_no')	 , allowEditing: false },
{ dataField: 'SERIAL_NO' 	 , caption: this.$t('serial_no') 	 , allowEditing: false },
{ dataField: 'INVOICE_DATE'	 , caption: this.$t('invoice_date')	 , allowEditing: false, dataType: 'date' },
{ dataField: 'ORDER_NO'		 , caption: this.$t('order_no')		 , allowEditing: false },
{ dataField: 'STYLE_NAME'	 , caption: this.$t('style_name')	 , allowEditing: false },
{ dataField: 'RECEIVED_YN'	 , caption: this.$t('received_yn')	 , allowEditing: true, dataType: 'checkbox' },
{ dataField: 'TR_REMARK2'	 , caption: this.$t('tr_remark2')	 , allowEditing: true, width : 300 },
{ dataField: 'ANNEX_DATE'	 , caption: this.$t('annex_date')	 , allowEditing: false, dataType: 'date' },
{ dataField: 'ANNEX_NO'		 , caption: this.$t('annex_no')		 , allowEditing: false },
                        ]" upd_procedure="AC_UPD_6060028_COLLEC" :update_paras="['TR_FAMT', 'TR_AMT', 'TAC_CARECV_PK', 'RECEIVED_YN', 'TR_REMARK2']" sel_procedure="AC_SEL_6060028_COLLEC" @setDataSource="Grd_AfterLoad" :filter_paras="[sel_Company, sel_Bizplace, sel_Status, txt_Seq, dt_RecvDueFr, dt_RecvDueTo, dt_RecvFr, dt_RecvTo, txt_CustomerPk, txt_Voucher, txt_PlPk, sel_Type, txt_Style, txt_CiInvoice, txt_PoNo, txt_Quantity, sel_BalOpt ]" />
        </v-col>
    </v-row>

    <alert-dialog ref="alertDialog"></alert-dialog>
    <pl-unit-dialog ref="dlg_pl" @returnPlUnitInfo="CallBack_DLG" />
    <partner-dialog ref="dlg_partner" @callBackData="CallBack_DLG" :companyPK="sel_Company" />
    <get-one-item-dialog ref="dlg_getOneItem" @returnData="CallBack_DLG" :customer="{ PK: txt_CustomerPk, NAME: txt_Customer }" />
    <dynamic-dialog ref="dlg_pop" :companyPK="sel_Company" :header="dynamicHeader" :codeLabel="codeLabel" :nameLabel="nameLabel" :listLabel="listLabel" :listData="listData" :dialogTitle="dialogTitle" :procedure="procedure" :moreParas="moreParas" :autoSearch="autoSearch" @returnData="CallBack_DLG"></dynamic-dialog>
</v-container>
</template>

<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>
/*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
import AlertDialog from "@/components/dialog/AlertDialog";
import DynamicDialog from "@/components/dialog/DynamicDialog";
import PartnerDialog from "@/components/dialog/PartnerDialog";
import PlUnitDialog from "@/components/dialog/PlUnitDialog";
import GetOneItemDialog from "@/components/dialog/GetOneItemDialog";
/*==================================================================== END IMPORT COMPONENT & BEGIN export default==================================================================*/
export default {
    /*############### DEFAULT #######################*/
    layout: "default",
    middleware: "user",
    /*############### components ####################*/
    components: {
        AlertDialog,
        DynamicDialog,
        PartnerDialog,
        PlUnitDialog,
        GetOneItemDialog
    },
    /*############### data ##########################*/
    data: () =>
        ({
            dynamicHeader: [],
            listLabel: "",
            listData: [],
            codeLabel: "",
            nameLabel: "",
            dialogTitle: "",
            procedure: "",
            moreParas: null,
            autoSearch: false,
            action_dlg: "",

            btnSearch: false,

            cbo_Company: [],
            sel_Company: 0,
            sel_Bizplace: "",
            cbo_Bizplace: [],
            dt_TrDate: "",
            sel_Status: "",
            cbo_Status: "",
            txt_Seq: "",
            dt_RecvDueFr: "",
            dt_RecvDueTo: "",
            txt_Customer: "",
            txt_CustomerPk: "",
            txt_Voucher: "",
            dt_RecvFr: "",
            dt_RecvTo: "",
            txt_Pl: "",
            txt_PlPk: "",
            cbo_Type: [],
            sel_Type: "",
            txt_Style: "",
            txt_CiInvoice: "",
            txt_Quantity: "",
            txt_PoNo: "",
            sel_BalOpt: "",
            cbo_BalOpt: [],
            lbl_Recore: "Total 0 vouchers",

        }),
    /*############### created #######################*/
    created() {
        this.getCompanyList();
        this.dt_RecvDueFr = this._CurrentYMD('SY')
        this.dt_RecvFr = this._CurrentYMD('SY')
    },
    /*############### watch ######################*/
    watch: {
        sel_Company(val) {
            if (val) {
                this.getCommonCode('BIZ_PLACE');
                this.getCommonCode('STATUS');
                this.getCommonCode('TYPE');
                this.getCommonCode('TYPEA');
            }
        },
        dt_RecvDueFr(val) {
            if (val) {
                if (val > this.dt_RecvDueTo) {
                    this.dt_RecvDueFr = this.dt_RecvDueTo
                }
            }
        },
        dt_RecvDueTo(val) {
            if (val) {
                if (val < this.dt_RecvDueFr) {
                    this.dt_RecvDueFr = val
                }
            }
        },
        dt_RecvFr(val) {
            if (val) {
                if (val > this.dt_RecvTo) {
                    this.dt_RecvFr = this.dt_RecvTo
                }
            }
        },
        dt_RecvTo(val) {
            if (val) {
                if (val < this.dt_RecvFr) {
                    this.dt_RecvFr = val
                }
            }
        },
    },
    /*############### computed ######################*/
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        gridHeight() {
            return this.windowHeight - 280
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
            } else {
                this.cbo_Company = [];
            }
        },
        async getCommonCode(obj) {
            var dso, Param;
            switch (obj) {
                case "BIZ_PLACE":
                    dso = {
                        type: 'list',
                        selpro: 'SYS_SEL_BIZ_PLACE_V2',
                        para: [this.sel_Company, this.user.PK]
                    };
                    break;
                case "STATUS":

                    break;
                case "TYPE":
                    Param = 'EACAB002';
                    break;
                case "TYPEA":

                    break;
            }
            const result = (obj == 'STATUS' || obj == 'TYPEA') ? [] : (obj == 'BIZ_PLACE') ? await this._dsoCall(dso, "select", false) : await this._getCommonCode(Param, this.sel_Company);
            if (result != undefined && result) {
                switch (obj) {
                    case "BIZ_PLACE":
                        this.cbo_Bizplace = result;
                        break;
                    case "STATUS":
                        this.cbo_Status = [{
                            CODE: "N",
                            NAME: this.$t("unconfirm")
                        }, {
                            CODE: "Y",
                            NAME: this.$t("confirm")
                        }];
                        break;
                    case "TYPE":
                        this.cbo_Type = result;
                        this.sel_Type = 'ALL';
                        break;
                    case "TYPEA":
                        this.cbo_BalOpt = [{
                            CODE: "0",
                            NAME: this.$t(">0")
                        }, {
                            CODE: "1",
                            NAME: this.$t("=0")
                        }];
                        break;
                }
            }

        },
        onClick(obj) {
            this.action_dlg = obj;
            switch (obj) {
                case "SEARCH":
                    this.$refs.gridData.loadData();
                    break;
                case "SAVE":
                    this.$refs.gridData.saveData();
                    break;
                case "CUST":
                    this.$refs.dlg_partner.dialogIsShow = true;
                    break;
                case "PL":
                    this.$refs.dlg_pl.dialogIsShow = true;
                    break;
                case "STYLE":
                    this.$refs.dlg_getOneItem.dialogIsShow = true;
                    break;
            }
        },
        DLG_POP(obj) {
            var header = [];
            this.action_dlg = obj;
            this.dialogTitle = "";
            this.codeLabel = "";
            this.nameLabel = "";
            this.dynamicHeader = header;
            this.procedure = "";
            this.moreParas = null;
            this.listLabel = "";
            this.listData = [];
            switch (obj) {
                case "":
                    this.procedure = "";
                    break;
            }
            this.autoSearch = true;
            this.$refs.dlg_pop.dialogIsShow = true;
        },
        CallBack_DLG(item) {
            switch (this.action_dlg) {
                case "CUST":
                    this.txt_CustomerPk = `${item.PK}`;
                    // `${data.BILL_TO_ID}`;
                    this.txt_Customer = `${item.PARTNER_ID} - ${item.PARTNER_NAME}`;
                    break;
                case "PL":
                    this.txt_PlPk = item.PK;
                    this.txt_Pl = `${item.PL_CD} - ${item.PL_NM}`;
                    break;
                case "STYLE":
                    this.txt_StylePK = data.PK;
                    // this.txt_Style = `${data.ITEM_CODE} - ${data.ITEM_NAME}`;
                    break;
            }
        },
        Grd_AfterLoad(e) {
            this.lbl_Recore = "Total " + this.$refs.gridData.getDataSource().length + " vouchers";
        },
        // async onReport() { 
        //     var company_info = this.cbo_Company.find(x => x.PK == this.sel_Company);
        //     var report_info  =  this.cbo_Report.find(x => x.CODE == this.sel_Report);
        //     if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
        //         var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "ACRPT01/rpt6021050";
        //         this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
        //         return;
        //     }
        //     var NHUAN_YN = this.nam_nhuan(this.dt_Year)==true?'Y':'N';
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
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
