<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <v-row no-gutters class="pl-1 pr-1 pb-2 pt-2">
        <v-col cols="12">
            <v-row no-gutters class="pb-2">
                <v-col cols="12">
                    <v-card>
                        <v-row dense class="pl-5 pr-5">
                            <v-col cols="9">
                            </v-col>
                            <v-col cols="3" class="pl-10">
                                <div class="d-flex">
                                    <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="On_Click('SEARCH')" />
                                    <BaseButton icon_type="print" :btn_text="$t('print')" @onclick="On_Click('PRINT')" />
                                </div>
                            </v-col>
                        </v-row>
                        <v-row dense class="pl-5 pr-5 pt-3">
                            <v-col cols="4">
                                <BaseSelect :label="$t('company')" v-model="sel_Company" :lstData="cbo_Company" item-text="TEXT" item-value="PK" />
                            </v-col>
                            <v-col cols="2">
                                <BaseSelect :label="$t('bus_place')" v-model="sel_bus_place" :lstData="cbo_bus_place" item-text="NAME" item-value="PK" />
                            </v-col>
                            <v-col cols="2">
                                <BaseSelect :label="$t('biz_center')" v-model="sel_Biz" :lstData="cbo_Biz" item-text="TEXT" item-value="PK" />
                            </v-col>
                            <v-col cols="2">
                                <v-text-field clearable dense hide-details :label="$t('contract_no')" v-model="txt_contract_no" @keypress.enter="On_Click('SEARCH')" ></v-text-field>
                            </v-col>
                            <v-col cols="2">
                                <v-text-field clearable dense hide-details :label="$t('service_id')" v-model="txt_service_id" @keypress.enter="On_Click('SEARCH')"  ></v-text-field>    
                            </v-col>
                        </v-row>
                        <v-row dense class="pl-5 pr-5 pt-1 pb-2">
                            <v-col cols="4">
                                <v-text-field dense :readonly="true" hide-details :label="$t('consignor')" v-model="txt_consignor" @keypress.enter="On_Click('SEARCH')" >
                                    <template v-slot:append>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="On_Click('CONSIGNOR')">mdi-window-restore</v-icon>
                                            </template>
                                        </v-tooltip>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="txt_consignor = '', txt_consignor_id = '', txt_consignor_pk = ''">mdi-eraser</v-icon>
                                            </template>
                                        </v-tooltip>
                                    </template>
                                </v-text-field>
                            </v-col>
                            <v-col cols="2">
                                <BaseSelect :label="$t('partner_type')" v-model="sel_partner" :lstData="cbo_partner" item-text="NAME" item-value="CODE" :text_all="$t('select_all')" />
                            </v-col>
                            <v-col cols="2">
                                <BaseSelect :label="$t('status')" v-model="sel_status" :lstData="cbo_status" item-text="NAME" item-value="CODE" :text_all="$t('select_all')" />
                            </v-col>
                            <v-col cols="2">
                                <date-picker :defaultType="''" :isClearable="true" :isDisabled="false" :label="$t('contract_from')" @returnValue="dt_from = $event"></date-picker>
                            </v-col>
                            <v-col cols="2">
                                <date-picker :defaultType="''" :isClearable="true" :isDisabled="false" :label="$t('contract_to')" @returnValue="dt_from = $event"></date-picker>
                            </v-col>
                        </v-row>
                    </v-card>
                </v-col>
            </v-row>
            <v-row dense>
                <v-col cols="12" class=" pt-1">
                    <DataGridView ref="gridData" :header="[  
                                    {  dataField: 'SEQ',            caption: this.$t('seq') , allowEditing: false },
                                    {  dataField: 'STATUS',            caption: this.$t('status') , allowEditing: false }, 
                                    {  dataField: 'STORAGE_TYPE',       caption: this.$t('storage_type') , allowEditing: false },
                                    {  dataField: 'CONTRACT_NO',        caption: this.$t('contract_no') , allowEditing: false  },
                                    {  dataField: 'CONTRACT_DATE',  caption: this.$t('contract_date') , allowEditing: false, dataType: 'date' },
                                    {  dataField: 'PARTNER_ID', caption: this.$t('partner_id') , allowEditing: false },
                                    {  dataField: 'PARTNER_NAME',          caption: this.$t('partner_name') , allowEditing: false }, 
                                    {  dataField: 'SERVICE_CODE',  caption: this.$t('service_code') , allowEditing: false, },
                                    {  dataField: 'U_PRICE',  caption: this.$t('u_price') , allowEditing: false, dataType:'number', formatFloat: 0,},
                                    {  dataField: 'UOM',  caption: this.$t('uom') , allowEditing: false,  },
                                    {  dataField: 'SERVICE_NAME',  caption: this.$t('service_name') , allowEditing: false,  },
                                    {  dataField: 'SERVICE_LNAME',  caption: this.$t('service_lname') , allowEditing: false,  },
                                    {  dataField: 'CONTRACT_START_DT',  caption: this.$t('contract_start_dt') , allowEditing: false, dataType: 'date' },
                                    {  dataField: 'CONTRACT_END_DT',  caption: this.$t('contract_end_dt') , allowEditing: false, dataType: 'date' },
                                    {  dataField: 'REVIEW_DATE',  caption: this.$t('review_date') , allowEditing: false, dataType: 'date' },
                                    {  dataField: 'GRP_NM',  caption: this.$t('grp_nm') , allowEditing: false,  },
                                    {  dataField: 'MIN_QTY',  caption: this.$t('min_qty') , allowEditing: false, dataType:'number', formatFloat: 0  },
                                    {  dataField: 'MAX_QTY',  caption: this.$t('max_qty') , allowEditing: false, dataType:'number', formatFloat: 0 },
                                    {  dataField: 'APPLY_FROM_DT',  caption: this.$t('apply_from_dt') , allowEditing: false, dataType: 'date' },
                                    {  dataField: 'APPLY_TO_DT',  caption: this.$t('apply_to_dt') , allowEditing: false, dataType: 'date' },
                                    {  dataField: 'DESCRIPTION',          caption: this.$t('description') , allowEditing: false }, 
                                 ]" sel_procedure="CW_SEL_CS20030_SVITEM_NOCACHE" 
                                 :filter_paras="[this.sel_Company, this.sel_bus_place, this.sel_Biz, this.txt_contract_no,   this.txt_consignor_pk, this.sel_partner, this.dt_from, this.dt_from, this.sel_status, this.txt_service_id ]" 
                                 :max_height="limitHeight" @is_process="isProcessing=$event"  />

                </v-col>
            </v-row>
        </v-col>
    </v-row>
    <alert-dialog ref="alertDialog"></alert-dialog>
    <partner-dialog ref="partnerDialog" @callBackData="CallBackPartner" />
    
    <alert-dialog ref="alertDialog"></alert-dialog>
    <upd-infor ref="refUpdInfor"></upd-infor>
</v-container>
</template>

<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>
/*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
import DynamicDialog from "@/components/dialog/DynamicDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import DatePicker from '@/components/control/DatePicker';
import PartnerDialog from "@/components/dialog/CWPartnerDialog";
import BeneficiaryDialog from "@/components/dialog/BeneficiaryDialog";
import UpdInfor from '@/pages/CS/20/CS20020_POP01';
import ConfirmDialog from "@/components/dialog/ConfirmDialog";

/*==================================================================== END IMPORT COMPONENT & BEGIN export default==================================================================*/
export default {
    /*############### DEFAULT #######################*/
    layout: "default",
    middleware: "user",
    /*############### components ####################*/
    components: {
        AlertDialog,
        DynamicDialog,
        DatePicker,
        PartnerDialog,
        BeneficiaryDialog,
        UpdInfor
    },
    /*############### data ####################*/
    data: () =>
        ({
            dynamicHeader: [],
            codeLabel: "",
            nameLabel: "",
            dialogTitle: "",
            procedure: "",
            moreParas: null,
            autoSearch: false,
            action_dlg: "",
            sel_Company: "",
            cbo_Company: [],

            cbo_partner: [],
            sel_partner: "",

            sel_Biz: "",
            cbo_Biz: [],

            txt_consignor: "",
            txt_consignor_id: "",
            txt_consignor_pk: "",

            dlg_new_update: false,

            btn_revision: true,
            btn_save: true,
            btn_confirm: true,
            btn_cancel: true,
            btn_delete: true,
            btn_upload: true,
            btn_print_p: true,
            btn_print_pdf: true,
            btn_print_word: true,
            btn_print_word_en: true,
            cbo_version: [],
            sel_version: "",
            pop_tab_idx: 0,
            scrollInvoked: 0,

            cbo_partner: [],
            sel_partner: "",

            POP_PARAM: ["_rowstatus", "PK", "TCO_COMPANY_PK", "TAC_ABPL_PK", "TCO_BUSPARTNER_PK", "CONSIGNOR_ID", "CONSIGNOR_NM", "CONSIGNOR_SNM", "CONTRACT_NO", "CONTRACT_DATE", "STATUS",
                "CONTRACT_START_DT", "CONTRACT_END_DT", "CONTACT_NO", "DESCRIPTION", "REVISION", "PARTNER_TYPE", "TLG_CONTRACT_M_PK",
                "TCO_BUSPLACE_PK", "CHARGER_PK", "CHARGER_ID", "CHARGER_NM", "BUSSINESS_TYPE", "LIQUI_DATE", "BUSINESS_CONDITION", "ADDRESS", "PRODUCT",
                "FAX_NO", "EMAIL", "ACCOUNT_HOLDER", "TRADING_BANK", "ACCOUNT_NUMBER", "TAX_CLASSIFICATION", "BILLING_FEE",
                "STICKER_CHARGED_YN", "DECIMAL_POINT", "CONFIRM_BY", "CONFIRM_DT", "CANCEL_BY", "CANCEL_DT", "CCY", "EX_RATE", "CORPORATION_NO", "REPRESENTATIVE",
                "DATE_CAL", "CLOSING_STANDARD", "PHONE_NUM", "CONFIRM_YN", "TOTAL_NET_AMT", "TOTAL_VAT_AMT","STORAGE_TYPE"
            ],
            POP_DATA: null,
            cbo_status: [],
            cbo_bus_place: [],
            cbo_bus_condition: [],
            cbo_product: [],
            cbo_bus_type: [],
            cbo_sticker: [],
            cbo_storage_type: [],
            sel_grid: [],
            sel_bus_place: "",
            sel_status: "",
            txt_contract_no: "",
            dt_contract: "",
            dt_from: "",
            dt_to: "",
            cbo_uom: [],
            dlg_item: false,
            dlg_service_from_contract:false,
            txt_copy_contract_no:"",
            txt_copy_item:"",
            sel_item_group: "",
            cbo_item_group: [],
            txt_item: "",
            item_rows: "",
            txt_item_search:"",
            apply_from_dt:"",
            apply_to_dt:"",
            review_dt:"",
            TLG_IT_ITEMGRP_PK:"",
            TLG_IT_ITEMGRP_NM:"",
            btn_copy_detail: true,
            btn_new_detail: true,
            btn_save_detail: true,
            btn_delete_detail: true,
            btn_new_cycle: true,
            btn_find_grp: true,
            btn_reset_grp: true,
            btn_set_grp: true,
            btn_set_from_dt: true,
            btn_set_to_dt: true,
            dlg_comm_policy: false,
            f_lag0: true,
            f_lag1: true,
            f_lag2: true,
            f_lag3: true,
            f_lag4: true,
            f_lag5: true,
            cbo_ccy: [],
            cbo_vat_rate: [],
            cbo_service_type: [],
            txtFile: [],
            fileSave: null,
            P_AUTO_CYCLE:"N",
            selectedAccount: "",
            cellDblClickgrdDetail: {},
            multiSelectMode: false,
            listLabel: "",
            listData: [],
            objClick: "",
            txt_service_id:""

        }),
    /*############### created #######################*/
    created() {
        this.getCompanyList();
        this.POP_DATA = this._initArray(this.POP_PARAM);
    },
    /*############### watch ######################*/
    watch: {

        async "POP_DATA.CCY"(val) {
            if (val) {
                this.getExrate()
            }
        },
        async "POP_DATA.CONTRACT_DATE"(val) {
            if (val) {
                this.getExrate()
            }
        },
        async "POP_DATA.TCO_COMPANY_PK"(val) {
            if (val) {
                this.getCommonCode("PARTNER_TYPE");
                this.getCommonCode("STATUS");
                this.getCommonCode("BUS_CONDITION");
                this.getCommonCode("PRODUCT");
                this.getCommonCode("BUS_TYPE");
                this.getCommonCode("STICKER");
                this.getCommonCode("CCY");
                this.getCommonCode("VAT_RATE");
                this.getCommonCode("SERVICE_TYPE");
                this.getCommonCode("STORAGE_TYPE");
                this.getBizCenter();
                this.getBusPlace();
                this.getUom();
                this.getItemGroup();
            }
        },
        dlg_new_update(val) {

            if (val == false) {
                if (this.action_dlg == 'SAVE' || this.action_dlg == 'DELETE' || this.action_dlg == 'CANCEL' || this.action_dlg == 'CONFIRM' || this.action_dlg == 'REVISION') {
                    this.On_GridSearch();
                }

                this.f_lag0 = true;
                this.f_lag1 = true;
                this.f_lag2 = true;
                this.f_lag3 = true;
                this.f_lag4 = true;
                this.f_lag5 = true;

            } else {
                this.pop_tab_idx = 0;
                // this.On_SetButton();
            }

        },
        dlg_item(val) {
            setTimeout(() => {
                this.$refs.gridItem.Clear();
            }, 100);
        },
        dlg_comm_policy(val) {},
        pop_tab_idx(val) {
            setTimeout(() => {

                switch (val) {
                    case 0:
                         this.$refs.gridServiceItem.loadData();
                       
                    break;
                    case 1:
                      
                    break;
                    case 2:
                         this.$refs.gridPolicy.loadData();
                       
                    break;
                    case 3:
                         this.$refs.gridCycle.loadData();
                        
                    break;
                    case 4:
                         this.$refs.gridAttachedFile.loadData();
                       
                        break;
                    case 5:
                       this.$refs.gridBankAcount.loadData();
                      
                   break;
                }
            }, 500);
        }
    },
    /*############### computed ######################*/
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        limitHeight() {
            return (this.windowHeight - 370)
        },
        scroll_height() {
            return (this.windowHeight / 2) + 20
        },
        limitHeightp() {
            return (this.windowHeight - 400)
        },
        limitHeight3() {
            return (this.windowHeight - 650)
        },
    },
    /*############### mounted #######################*/
    mounted() {
        this.sel_Company = this.user.TCO_COMPANY_PK;
        this.POP_DATA.TCO_COMPANY_PK = this.user.TCO_COMPANY_PK;
    },
    /*############### methods #######################*/
    methods: {
        onScroll() {
            this.scrollInvoked++;
        },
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
        async getItemGroup() {
            const dso = {
                type: 'list',
                selpro: 'LG_LST_FREEITEM_DIALOG',
                para: ["ITEMGRP", this.POP_DATA.TCO_COMPANY_PK, this.user.PK, '']
            }
            const result = await this._dsoCall(dso, 'select', false);
            if (result) {
                this.cbo_item_group = result;
            }
        },
        async getBizCenter() {
            const dso = {
                type: "list",
                selpro: "LG_SEL_WMS_BIZ",
                para: [this.POP_DATA.TCO_COMPANY_PK],
            };

            const result = await this._dsoCall(dso, "select", false);

            if (result) {
                this.cbo_Biz = result;
                if (result.length > 0) {
                    this.POP_DATA.TAC_ABPL_PK = result[0][0];
                }

            }

        },
        async getBusPlace() {
            const dso = {
                type: "list",
                selpro: "SYS_SEL_BIZ_PLACE",
                para: [this.POP_DATA.TCO_COMPANY_PK],
            };

            const result = await this._dsoCall(dso, "select", false);

            if (result) {
                this.cbo_bus_place = result;
                if (result.length > 0) {
                    this.POP_DATA.TCO_BUSPLACE_PK = result[0][0];
                }
            }

        },
        async getExrate() {
            this.POP_DATA.EX_RATE = await this._getExchangeRate(this.POP_DATA.CONTRACT_DATE, this.POP_DATA.TCO_COMPANY_PK, this.POP_DATA.CCY);
        },
        async getUom() {
            const dso_uom = {
                type: 'list',
                selpro: 'LG_LST_UOM_C',
                para: [this.POP_DATA.TCO_COMPANY_PK]
            }
            this.cbo_uom = await this._dsoCall(dso_uom, 'select', false);
        },
       
        async getCommonCode(obj) {
            var Param = [];
            switch (obj) {
                case "PARTNER_TYPE":
                    this.Param = "CODC0010";
                    break;
                case "STATUS":
                    this.Param = "CS0006";
                    break;
                case "BUS_CONDITION":
                    this.Param = "CS0008";
                    break;
                case "PRODUCT":
                    this.Param = "CS0009";
                    break;
                case "BUS_TYPE":
                    this.Param = "CS0010";
                    break;
                case "STICKER":
                    this.Param = "CS0007";
                    break;
                case "CCY":
                    this.Param = "ACAB0110";
                    break;
                case "VAT_RATE":
                    this.Param = "ACCR0110";
                    break;
                case "SERVICE_TYPE":
                    this.Param = "CS0018";
                    break;
                case "STORAGE_TYPE":
                    this.Param = "CS0019";
                    break;    

            }
            const result = await this._getCommonCode(this.Param, this.POP_DATA.TCO_COMPANY_PK);
            if (result.length > 0) {
                switch (obj) {
                    case "PARTNER_TYPE":
                        this.cbo_partner = result;
                        break;
                    case "STATUS":
                        this.cbo_status = result;
                        break;
                    case "BUS_CONDITION":
                        this.cbo_bus_condition = result;
                        break;
                    case "PRODUCT":
                        this.cbo_product = result;
                        break;
                    case "BUS_TYPE":
                        this.cbo_bus_type = result;
                        break;
                    case "STICKER":
                        this.cbo_sticker = result;
                        break;
                    case "CCY":
                        this.cbo_ccy = result;
                        break;
                    case "VAT_RATE":
                        this.cbo_vat_rate = result;
                        break;
                   case "SERVICE_TYPE":
                        this.cbo_service_type = result;
                        break;
                    case "STORAGE_TYPE":
                        this.cbo_storage_type = result;
                        break;    
                        

                }
            }
        },

        CallBackPartner(data) {
            switch (this.action_dlg) {
                case "CONSIGNOR":
                    this.txt_consignor_pk = `${data.PK}`;
                    this.txt_consignor_id = `${data.PARTNER_ID}`;
                    this.txt_consignor = `${data.PARTNER_ID} - ${data.PARTNER_NAME}`;
                    this.sel_partner = `${data.PARTNER_TYPE}`;
                    break;
                case "CONSIGNOR_POP":

                    this.POP_DATA.TCO_BUSPARTNER_PK = data.PK;
                    this.POP_DATA.CONSIGNOR_ID = data.PARTNER_ID;
                    this.POP_DATA.CONSIGNOR_NM = data.PARTNER_NAME;
                    this.POP_DATA.CONSIGNOR_SNM = data.PARTNER_NAME;
                    this.POP_DATA.CONTACT_NO = data.PK;
                    this.POP_DATA.DESCRIPTION = data.DESCRIPTION;
                    this.POP_DATA.PARTNER_TYPE = data.PARTNER_TYPE;
                    this.POP_DATA.BUSSINESS_TYPE = data.BUSINESS;
                    this.POP_DATA.BUSINESS_CONDITION = data.BUSINESS_CONDITION;
                    this.POP_DATA.ADDRESS = data.ADDR1;
                    this.POP_DATA.FAX_NO = data.FAX_NO;
                    this.POP_DATA.EMAIL = data.EMAIL_ADDRESS;
                    this.POP_DATA.ACCOUNT_HOLDER = data.PK;
                    this.POP_DATA.TRADING_BANK = data.PK;
                    this.POP_DATA.ACCOUNT_NUMBER = data.PK;
                    this.POP_DATA.TAX_CLASSIFICATION = data.TAX_CLASSIFICATION;
                    this.POP_DATA.BILLING_FEE = "";
                    this.POP_DATA.STICKER_CHARGED_YN = "";
                    this.POP_DATA.DECIMAL_POINT = "";
                    this.POP_DATA.CORPORATION_NO = data.CORP_NUMBER;
                    this.POP_DATA.REPRESENTATIVE = data.REPRESENTATIVE;
                    this.POP_DATA.DATE_CAL = "";
                    this.POP_DATA.CLOSING_STANDARD = "";
                    this.POP_DATA.PHONE_NUM = data.PHONE_NO;
                   // this.POP_DATA.TCO_COMPANY_PK = data.TCO_COMPANY_PK ;
                    this.POP_DATA.TCO_BUSPLACE_PK = data.TCO_BUSPLACE_PK ;

                    break;
            }
        },
        On_change_Tab() {},
        On_Click(obj) {
            console.log('On_Click');
            this.action_dlg = obj;
            switch (obj) {
                case "CONSIGNOR":
                case "CONSIGNOR_POP":
                    this.$refs.partnerDialog.dialogIsShow = true
                    break;
                case "SEARCH":
                    this.On_GridSearch();
                    break;
                
                case "PRINT":
                    this.onReport(); 
                break;
            }
        },
        async On_GridSearch() {
            this.$refs.gridData.loadData();
        },
        
        /* REPORT EXCEL*/
        async onReport() 
        {
            let p_param = [this.sel_Company, this.sel_bus_place, this.sel_Biz, this.txt_contract_no,   this.txt_consignor_pk, this.sel_partner, this.dt_from, this.dt_from, this.sel_status, this.txt_service_id ];
            //let report_no =this.fReports;
            let report_path = "";
            let report_name = "";
            let excel = [];
            let report_name_ext = "pdf";
             report_path = "report/CS/20/rpt_CS20030_01.xlsx";
             report_name = "rpt_CS20030_01." + report_name_ext;

            excel = [
                //sheet1
                {
                sheet: 1,
                insertRange: [
                    {
                    range: "C1:H3",
                    proc: "CW_RPT_BUSPLACE_INFO",
                    params: [this.sel_bus_place],
                    }, //header
                   
                ],
                 insertRows: [
                     {
                     startRow: 7,
                     proc: "CW_RPT_CS20030_SVITEM_NOCACHE",
                     params: [...p_param],
                     stringColumns: ["ITEM_CODE", "ITEM_NAME"],
                     subStyle: { font: { bold: true, size: 12  } },
                     },
                 ],
                },
            ];

            if (!report_path) {
            this.showNotification(
            "danger",
            this.$t("please_select_report"),
            "",
            4000
            );
            return;
        }

        const res = await this.$axios.$get("/dso/makereport", {
            responseType: "blob",
            params: { template: report_path, excel: JSON.stringify(excel), convert: report_name_ext },
        });
        if (res) {
            this._ExcelSaveAs(res, report_name);
        } else {
            this.showNotification(
            "danger",
            this.$t("fail_to_export_report"),
            "",
            4000
            );
        }

         
        },
        /* End report */
        
    }
};
/*==================================================================== END export default  ========================================================================================*/
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
