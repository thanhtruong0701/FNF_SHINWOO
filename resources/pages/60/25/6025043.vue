<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <v-row no-gutters>
        <v-col cols="12">
            <!-- Search Panel -->
            <v-row align="center" justify="center">
                <v-col cols="12">
                    <v-card tile>
                        <v-container fluid class="py-1">
                            <v-row dense align="center" justify="space-between">
                                <!-- row 1 -->
                                <!-- Company -->
                                <v-col lg="3" sm="6" cols="12">
                                    <v-select cache-items clearable dense hide-details item-value="PK" item-text="TEXT" :label="$t('company')" :items="companyList" v-model="lstCompany" @change="onChangeCompany"></v-select>
                                </v-col>
                                <!-- Biz Place -->
                                <v-col lg="3" cols="12">
                                    <v-select dense cache-items hide-details item-value="PK" item-text="TEXT" :label="$t('biz_place')" :items="bizPlaceList" v-model="lstBizPlace"></v-select>
                                </v-col>
                                <!-- Voucher Type -->
                                <v-col lg="2" sm="6" cols="12" class="d-flex align-center justify-space-between pb-lg-1 pb-2">
                                    <v-select clearable dense hide-details item-value="CODE" item-text="NAME" :label="$t('voucher_type')" :items="voucherTypeList" v-model="lstVoucher_Type"></v-select>
                                </v-col>
                                <!-- Voucher No -->
                                <v-col lg="2" sm="6" cols="12" class="d-flex align-center justify-space-between">
                                    <v-text-field clearable dense hide-details :label="$t('voucher_no')" v-model="txtVoucherNo"></v-text-field>
                                </v-col>
                                <!--Seq -->
                                <v-col lg="2" sm="12" cols="12" class="d-flex align-center">
                                    <v-text-field clearable dense hide-details :label="$t('seq')" v-model="txtSeq"></v-text-field>
                                </v-col>
                            </v-row>
                            <v-row dense align="center" justify="space-between">
                                <!-- Proposed From/To -->
                                <v-col lg="3" sm="12" cols="12" class="d-flex align-center">
                                    <date-picker :label="$t('proposed_from')" @returnValue="transDateFrom = $event"></date-picker>
                                    <div class="mx-1"></div>
                                    <date-picker :label="$t('proposed_to')" @returnValue="transDateTo = $event"></date-picker>
                                </v-col>
                                <!-- Slip status -->
                                <v-col lg="2" cols="12" class="py-1">
                                    <v-select dense cache-items hide-details item-value="CODE" item-text="NAME" :label="$t('slip_status')" :items="slipStatusList" v-model="lstSlip_Status"></v-select>
                                </v-col>
                                <!-- Customer -->
                                <v-col lg="2" cols="12">
                                    <v-text-field clearable dense hide-details :label="$t('partner_code')" v-model="txtCustomer_CD" @dblclick="openPartnerDialog('master')"></v-text-field>
                                    <v-text-field v-show="false" readonly :label="$t('partner_code')" v-model="txtCustomer_Pk"></v-text-field>
                                </v-col>
                                <v-col lg="3" cols="12">
                                    <v-text-field dense hide-details readonly :label="$t('partner_name')" v-model="txtCustomer_NM"  @dblclick="openPartnerDialog('master')"></v-text-field>
                                </v-col>
                                <v-col lg="2" cols="12">
                                </v-col>
                            </v-row>
                            <v-row dense align="center" justify="space-between">    
                                <v-col lg="3" sm="12" cols="12" class="d-flex align-center">
                                    <v-row dense align="center" justify="space-between"> 
                                        <v-col lg="6" cols="12" class="text-center">
                                            <v-btn depressed x-small class="white--text mr-2" :color="currentTheme"  v-show="btnCheckALL" @click="checkALL">{{ $t('Check_ALL') }}</v-btn>
                                            <v-btn depressed x-small class="white--text mr-2" :color="currentTheme"  v-show="!btnCheckALL" @click="unCheckALL">{{ $t('UnCheck_ALL') }}</v-btn>
                                        </v-col>
                                        <v-col lg="6" cols="12" class="text-center">
                                            <v-btn depressed x-small class="white--text mr-2" :color="currentTheme"  @click="onApprove">{{ $t('Approve') }}</v-btn>
                                        </v-col>
                                    </v-row>
                                </v-col>  
                                <v-col lg="3" cols="12">
                                    <v-select dense cache-items hide-details item-value="ACCOUNT_NO" item-text="BANK_ID" :label="$t('deposit_No')" :items="depositNoList" v-model="lstDepositNo"></v-select>
                                </v-col>  
                                <v-col lg="2" cols="12">
                                    <v-text-field clearable dense hide-details :label="$t('net_amount')" v-model="txtNet_Trans" format="###,###,###.##"></v-text-field>
                                </v-col>
                                <v-col lg="2" cols="12">
                                    <v-text-field clearable dense hide-details :label="$t('Cancel_Cause')" v-model="txtCancel_Cause" ></v-text-field>
                                </v-col>
                               <v-col lg="2" cols="12" class="text-center">
                                    <v-btn depressed x-small class="white--text mr-2" :color="currentTheme"  @click="onCancelCause">{{ $t('Cancel_Cause') }}</v-btn>
                                    <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onSearch">
                                        <v-icon >mdi-magnify</v-icon>
                                    </v-btn>
                                </v-col>
                            </v-row>
                        </v-container>
                    </v-card>
                </v-col>
            </v-row>
            <!-- Grid Master -->
            <v-row no-gutters align="center" justify="start" class="mb-2">
                <v-col cols="12">
                    <DataGirdView ref="gridMaster"
                        :header="this.headerGrid"
                        sel_procedure ="AC_SEL_6025043_GRD_DTL_RP_VC"
                        upd_procedure =""
                        :struct_obj ="['SEQ', 'VOUCHER_NO','TRS_DATE', 'PARTNER_ID', 'PARTNER_NAME', 'TOTAL', 'REMARK','REMARK2','PK','STATUS_ITF_YN','SCFMERRC','ORDER_DATE','APPROVE_ITF_BY','APPROVE_ITF_DT']"
                        select_mode ="Multiple"
                        :update_paras ="['SEQ', 'VOUCHER_NO','TRS_DATE', 'PARTNER_ID', 'PARTNER_NAME', 'TOTAL', 'REMARK','REMARK2','PK','STATUS_ITF_YN','SCFMERRC','ORDER_DATE','APPROVE_ITF_BY','APPROVE_ITF_DT']"
                        :paste_cols   ="['SEQ', 'VOUCHER_NO','TRS_DATE', 'PARTNER_ID', 'PARTNER_NAME', 'TOTAL', 'REMARK','REMARK2','PK','STATUS_ITF_YN','SCFMERRC','ORDER_DATE','APPROVE_ITF_BY','APPROVE_ITF_DT']"
                        :auto_load="false"
                        :default_value  ="{ TCO_COMPANY_PK:this.selectedCompany }"
                        :filter_paras="[this.lstCompany,
                                        this.transDateFrom,
                                        this.transDateTo,
                                        this.txtCustomer_CD,
                                        this.lstSlip_Status,
                                        this.txtVoucherNo,
                                        this.lstVoucher_Type,
                                        this.txtSeq,
                                        this.txtCustomer_Pk,
                                        this.lstDepositNo,
                                        this.lstBizPlace
                                        ]"
                        :max_height="limitHeight"
                        @onSelectionChanged ="selectionGrid"  
                        :filterRow="true"
                      /> 
                </v-col>
            </v-row>  
        </v-col>
    </v-row>
    <v-text-field v-model="txtTei_Einvoice_M_PK" v-show="false"></v-text-field>
    <v-text-field v-model="txtTac_Crca_PK" v-show="false"></v-text-field>
    <v-text-field v-model="txt_Pk_Arr" v-show="false"></v-text-field>
    <partner-dialog
      ref="partnerDialog"  :companyPK="this.lstCompany"
      @callBackData="mappingPartner"
    ></partner-dialog>
</v-container>
</template>

<script>
import DataGirdView from '@/components/control/DataGridView.vue';
export default {
    layout: "default",
    middleware: "user",

    components: {
        DatePicker: () => import("@/components/control/DatePicker"),
        DynamicDialog: () => import("@/components/dialog/DynamicDialog"),
        partnerDialog: () => import("@/components/dialog/PartnerDialog"),
        DataGirdView
    },

    data: () => ({
        btnCheckALL:true,
        btnApprove:true,
        txt_Pk_Arr:"",
        txtTotal_Trans: "",
        txtTotal_Book: "",
        txtTotal_Vat_Trans: "",
        txtTotal_Vat_Book: "",
        txtItem_NM: "",
        txtItem_PK: "",
        txtItem_CD: "",
        txtSeq: "",
        txtVoucherNo: "",
        txtCustomer_CD: "",
        txtCustomer_NM: "",
        txtCustomer_Pk: "",
        txtPL_NM: "",
        txtTac_Crca_PK: "",
        bizPlaceList: [],
        voucherTypeList: [],
        lstBizPlace: "",
        lstReport_Type: "",
        txtPL_CD: "",
        txtPL_PK: "",
        companyList: [],
        lstCompany: null,
        seq: "",
        languageList: [],
        selectedLang: "",
        status: "2",
        transDateFrom: "",
        transDateTo: "",
        accCodeType: null,
        PK: "",
        lstVoucher_Type: "",
        inPK: "",
        in: "",
        dialogTitle: "",
        slipStatusList: [],
        lstSlip_Status: "",
        btnPrint: true,
        codeType: null,
        moreParas: [],
        txtTei_Einvoice_M_PK: "",
        dxg_gridMaster: [],
        dxg_gridDetails: [],
        reportTypeList: [],
        selectedReportType: "",
        tab: null,
        dailyEntryInquiryList: [],
        cashFlowAmtDirectList: [],
        cashFlowAmtIndirectList: [],
        dailyEntryACCDList: [],
        dailyEntryPartnerList: [],
        txtNet_Trans: "",
        txtNet_Book: "",
        objInvoice_M: null,
        objInvoice_D: null,
        selectedRowKeys_Einvocie: [],
        multiSelectMode: true,
        txtEInvoice_NoS:'',
        lstDepositNo:'',
        depositNoList:[],
        txtCancel_Cause:'',
        headerGrid:[], 
        selectedCompany:'',
        selectedRowsData:[],
        partnerDialogType:''
    }),

    created() {
        this.getListCodes();
        this.itemInfoHeader();
    },

    computed: {
        user() {
            return this.$store.getters["auth/user"];
        },
        limitHeight() {
                 return this.windowHeight - 250;
        }, // this.windowHeight },
        deInquiryHeaders() {
            const self = this;
            return [{
                    dataField: "PK", width: 0,
                    caption: this.$t("pk", "common")
                },
                {
                    dataField: "VOUCHERNO",
                    caption: this.$t("voucher_no", "common"),
                },
                {
                    dataField: "VOUCHER_TYPE",
                    caption: this.$t("voucher_type", "common"),
                    cssClass: "cell-align-center",
                },
                {
                    dataField: "SEQ",
                    caption: this.$t("seq", "common")
                },
                {
                    dataField: "INVOICE_TYPE",
                    caption: this.$t("invoice_type", "common"),
                },
                {
                    dataField: "TYPE_INVOICE",
                    caption: this.$t("ei_type", "common"),
                },
                {
                    dataField: "INVOICE_STATUS",
                    caption: this.$t("ei_status", "common"),
                },
                {
                    dataField: "TR_DATE",
                    caption: this.$t("tr_date", "common"),
                    dataType: "date",
                    format: this.curLang.DATE_FORMAT,
                },
                {
                    dataField: "TR_TYPE",
                    caption: this.$t("tr_type", "common"),
                    dataType: "date",
                    visible: false,
                    format: this.curLang.DATE_FORMAT,
                },
                {
                    dataField: "FORM_NO",
                    caption: this.$t("form_no", "common")
                },
                {
                    dataField: "SERIAL_NO",
                    caption: this.$t("serial_no", "common"),
                },
                {
                    dataField: "INVOICE_DATE",
                    caption: this.$t("invoice_date", "common"),
                    dataType: "date",
                    format: this.curLang.DATE_FORMAT,
                },
                {
                    dataField: "INVOICE_NO",
                    caption: this.$t("invoice_no", "common"),
                },
                {
                    dataField: "TR_CCY",
                    caption: this.$t("currency", "common"),
                    cssClass: "cell-align-center",
                },
                {
                    dataField: "VAT_RATE",
                    caption: this.$t("ex_rate", "common")
                },
                {
                    dataField: "AMOUNT",
                    caption: this.$t("amount", "common"),
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 2)}`;
                    },
                },
                {
                    dataField: "TOT_VAT_BK_AMT",
                    caption: this.$t("tot_vat_bk_amt", "common"),
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 0)}`;
                    },
                },
                {
                    dataField: "TOT_VAT_TR_AMT",
                    caption: this.$t("tot_vat_tr_amt", "common"),
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 2)}`;
                    },
                },
                {
                    dataField: "TOT_NET_BK_AMT",
                    caption: this.$t("tot_net_bk_amt", "common"),
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 0)}`;
                    },
                },
                {
                    dataField: "TOT_NET_TR_AMT",
                    caption: this.$t("tot_net_tr_amt", "common"),
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 2)}`;
                    },
                },
                {
                    dataField: "COLLECTION_CD",
                    caption: this.$t("customer_id", "common"),
                },
                {
                    dataField: "COLLECTION_NM",
                    caption: this.$t("customer_name", "common"),
                },
                {
                    dataField: "COLLECTION_PK", width: 0,
                    caption: this.$t("customer_pk", "common"),
                },
                {
                    dataField: "REMARK",
                    caption: this.$t("description", "common"),
                },
                {
                    dataField: "REMARK2",
                    caption: this.$t("local_description", "common"),
                },
                {
                dataField: "BUYER_NAME",
                allowEditing: true,
                caption: this.$t("buyer_name"),
                },
                {
                    dataField: "DECLARE_DT",
                    caption: this.$t("declare_date", "common"),
                    dataType: "date",
                    format: this.curLang.DATE_FORMAT,
                },
                {
                    dataField: "DECLARE_NO",
                    caption: this.$t("declare_no", "common"),
                },
                {
                    dataField: "CI_DATE",
                    caption: this.$t("ci_date", "common"),
                    dataType: "date",
                    format: this.curLang.DATE_FORMAT,
                },
                {
                    dataField: "CI_NO",
                    caption: this.$t("ci_no", "common")
                },
                {
                    dataField: "CONTRAC_DATE",
                    caption: this.$t("contract_date", "common"),
                    cssClass: "cell-align-center",
                },
                {
                    dataField: "CONTRAC_NO",
                    caption: this.$t("contract_no", "common"),
                },
                {
                    dataField: "TEI_COMPANY_PK", width: 0,
                    caption: this.$t("tei_company_pk", "common"),
                },
                {
                    dataField: "COMPANY_TAXCODE",
                    caption: this.$t("tax_code", "common"),
                },
                {
                    dataField: "BK_RATE",
                    caption: this.$t("bk_rate", "common")
                },
                {
                    dataField: "TR_RATE",
                    caption: this.$t("tr_rate", "common")
                },
                {
                    dataField: "TAC_ABACCTCODE_PK", width: 0,
                    caption: this.$t("tac_abacctcode_pk", "common"),
                },
                {
                    dataField: "INVOICE_DESC",
                    caption: this.$t("invoice_desc", "common"),
                },
                {
                    dataField: "INVOICE_DESC_2",
                    caption: this.$t("invoice_desc_2", "common"),
                },
                
                {
                    dataField: "ADD1",
                    caption: this.$t("add_1", "common")
                },
                {
                    dataField: "ADD2",
                    caption: this.$t("add_2", "common")
                },
                {
                    dataField: "ADD3",
                    caption: this.$t("add_3", "common")
                },
                {
                    dataField: "TR_ENCLOSE",
                    caption: this.$t("tr_enclose", "common"),
                },
                {
                    dataField: "DUE_DATE",
                    caption: this.$t("due_date", "common"),
                    dataType: "date",
                    format: this.curLang.DATE_FORMAT,
                    cssClass: "cell-align-center",
                },
                {
                    dataField: "CUS_TAX_CODE",
                    caption: this.$t("customer tax code", "common"),
                },
                {
                    dataField: "RECV_PERSON",
                    caption: this.$t("recv_person", "common"),
                },
                {
                    dataField: "PAYMENT",
                    caption: this.$t("payment", "common"),
                    cssClass: "cell-align-center",
                },
                {
                    dataField: "AR_USE_E_INVOICE",
                    caption: this.$t("yn_invoice", "common"),
                },
                {
                    dataField: "TR_STATUS", width: 0,
                    caption: this.$t("tr_status", "common"),
                },
                {
                    dataField: "EI_STATUS", width: 0,
                    caption: this.$t("e_status", "common"),
                },
                {
                    dataField: "INVOICE_TYPE_S", width: 0,
                    caption: this.$t("inoivce_type_s", "common"),
                },
                {
                    dataField: "VAT_RATE_S", width: 0,
                    caption: this.$t("vat_rate_s", "common"),
                },
                {
                    dataField: "TEI_CUSTOMER_PK", width: 0,
                    caption: this.$t("tei_customer_pk", "common"),
                },
                {
                    dataField: "TEI_EINVOICE_M_PK", width: 0,
                    caption: this.$t("tei_einvoice_m_pk", "common"),
                },
                {
                    dataField: "ATTRIBUTE1", width: 0,
                    caption: this.$t("attribute1", "common"),
                },
                {
                    dataField: "ATTRIBUTE2", width: 0,
                    caption: this.$t("attribute2", "common"),
                },
                {
                    dataField: "ATTRIBUTE3", width: 0,
                    caption: this.$t("attribute3", "common"),
                },
                {
                    dataField: "ATTRIBUTE4", width: 0,
                    caption: this.$t("attribute4", "common"),
                },
                {
                    dataField: "ATTRIBUTE5", width: 0,
                    caption: this.$t("attribute5", "common"),
                },
                {
                    dataField: "ATTRIBUTE6", width: 0,
                    caption: this.$t("attribute6", "common"),
                },
                {
                    dataField: "ATTRIBUTE7", width: 0,
                    caption: this.$t("attribute7", "common"),
                },
                {
                    dataField: "ATTRIBUTE8", width: 0,
                    caption: this.$t("attribute8", "common"),
                },
                {
                    dataField: "ATTRIBUTE9", width: 0,
                    caption: this.$t("attribute9", "common"),
                },
                {
                    dataField: "ATTRIBUTE10",  width: 0,
                    caption: this.$t("attribute10", "common"),
                },
                {
                    dataField: "TEI_COMPANY_NM",
                    caption: this.$t("tei_company_nm", "common"),
                },
            ];
        },
    },

    methods: {
        async getListCodes() {
            const dso_company_list = {
                type: "list",
                selpro: "SYS_SEL_LIST_COMPANY",
                para: [this.user.PK],
            };
            this.companyList = await this._dsoCall(dso_company_list, "select", false);
            this.lstCompany = this.companyList[0].PK;
            this.languageList = await this._getCommonCode("COAB0070");

            const dso_bizplace_list = {
                type: "list",
                selpro: "SYS_SEL_BIZ_PLACE",
                para: [this.lstCompany],
            };
            this.bizPlaceList = await this._dsoCall(
                dso_bizplace_list,
                "select",
                false
            );
            this.lstBizPlace = this.bizPlaceList[0].PK;
            
            const dso_deposit_no = {
                type: "list",
                selpro: "AC_SEL_BANK_LIST_V2",
                para: [this.lstCompany, this.lstBizPlace],
            };
            this.depositNoList = await this._dsoCall(dso_deposit_no, "select", false);
            if(this.depositNoList.length > 0) {
                this.lstDepositNo = this.depositNoList[0].ACCOUNT_NO;
            }


            const parentCodes = ["ACEI0010","ACBG0130","ACEI0020","GFQC0026","ACBG0010","ACEI0090","EACAB080"]
                const results = await this._getCommonCode2(parentCodes, this.user.TCO_COMPANY_PK)
                if(results.length) {

                this.voucherTypeList = results[1].filter((d) => d.VAL3 == 'BN')  //ACBG0130 
                this.lstVoucher_Type = "NSV2"; 

                this.reportTypeList =  results[3] //GFQC0026
                this.lstReport_Type = this.reportTypeList[0].CODE;

                this.slipStatusList = results[4] //ACBG0010
                this.slipStatusList.unshift({ CODE: 'ALL', NAME: this.$t('all_select') }) 
                this.lstSlip_Status = "7"; 
                                   
            }
        },
        onSearch() {
           this.$refs.gridMaster.loadData();
        },
        onChange() {
            this.changeFormNo();
        },
        onChangeCompany()
        {
            this.getChangeCompany();
        },
        async getChangeCompany() {

            this.bizPlaceList = [];
            this.lstBizPlace = '';
            const dso_bizplace_list = {
                type: "list",
                selpro: "SYS_SEL_BIZ_PLACE",
                para: [this.lstCompany],
            };
            this.bizPlaceList = await this._dsoCall(
                dso_bizplace_list,
                "select",
                false
            );
            this.lstBizPlace = this.bizPlaceList[0].PK;

            const parentCodes = ["ACEI0010","ACBG0130","ACEI0020","GFQC0026","ACBG0010","ACEI0090","EACAB080"]
                const results = await this._getCommonCode2(parentCodes, this.user.TCO_COMPANY_PK)
                if(results.length) {

                this.voucherTypeList = results[1]  //ACBG0130
                this.lstVoucher_Type = "AR"; 

                this.reportTypeList =  results[3] //GFQC0026
                this.lstReport_Type = this.reportTypeList[0].CODE;

                this.slipStatusList = results[4] //ACBG0010
                this.slipStatusList.unshift({ CODE: 'ALL', NAME: this.$t('all_select') }) 
                this.lstSlip_Status = "ALL";
                                   
                }
        },   
        
        
        onCellPrepared({
            column,
            cellElement,
            rowType
        }) {
            if (
                (rowType === "data" && column.dataField === "VAT_RATE") ||
                column.dataField === "SERIAL_NO" ||
                column.dataField === "ACCD_DR" ||
                column.dataField === "ACCD_CR1" ||
                column.dataField === "ACCD_CR2" ||
                column.dataField === "ITEM_UOM"
            ) {
                cellElement.style.textAlign = "center";
            }
        },
        itemInfoHeader() {
            const self = this;
             this.headerGrid = 
                [{
                    dataField: "SEQ",
                    width: 100,
                    allowEditing: true,
                    caption: this.$t("SEQ"),
                },
                {
                    dataField: "VOUCHER_NO",
                    width: 150,
                    allowEditing: false,
                    caption: this.$t("VOUCHER_NO"),
                },
                {
                    dataField: "TRS_DATE",
                    width: 80,
                    allowEditing: true,
                    caption: this.$t("TRS_DATE"),
                },
                {
                    dataField: "PARTNER_ID",
                    width: 100,
                    allowEditing: false,
                    caption: this.$t("PARTNER_ID"),
                },
                {
                    dataField: "PARTNER_NAME",
                    allowEditing: false,
                    width: 250,
                    caption: this.$t("PARTNER_NAME"),
                },
                {
                    dataField: "TOTAL",
                    allowEditing: false,
                    width: 120,
                    caption: this.$t("TOTAL"),
                    customizeText: function({ value }) {
                    return `${self._formatNumber(value, 0)}`;
                    }
                },
                {
                    dataField: "REMARK",
                    width: 200,
                    caption: this.$t("REMARK"),
                    allowEditing: true,
                },
                {
                    dataField: "REMARK2",
                    width: 200,
                    caption: this.$t("REMARK2"),
                },
                
                {
                    dataField: "PK",
                    allowEditing: true,
                    width: 80,
                    caption: this.$t("PK"),
                    visible:true
                },
                {
                    dataField: "STATUS_ITF_YN",
                    allowEditing: true,
                    width: 120,
                    caption: this.$t("STATUS_ITF_YN"),
                    dataType: 'checkbox'
                },
                {
                    dataField: "SCFMERRC",
                    width: 0,
                    caption: this.$t("SCFMERRC"),
                },
                {
                    dataField: "ORDER_DATE",
                    allowEditing: true,
                    caption: this.$t("ORDER_DATE"),
                    width: 80,
                },
                {
                    dataField: "APPROVE_ITF_BY",
                    allowEditing: true,
                    caption: this.$t("APPROVE_ITF_BY"),
                    width: 80,
                },
                {
                    dataField: "APPROVE_ITF_DT",
                    allowEditing: true,
                    caption: this.$t("APPROVE_ITF_DT"),
                    width: 80,
                },
                {
                    dataField: "BENEFICIARY_NAME",
                    allowEditing: true,
                    caption: this.$t("BENEFICIARY_NAME"),
                    width: 200,
                }
            ];
            return this.headerGrid;
        },
        checkALL(){
            return;
        },
        unCheckALL()
        {
            return;
        },
        async onCancelCause()
        {
            this.txt_Pk_Arr = "";
            for(let i=0; i< this.selectedRowsData.length; i++)
            { 
                if(this.selectedRowsData[i].STATUS_ITF_YN == 'N')
                {
                    this.txt_Pk_Arr += this.selectedRowsData[i].SEQ + ",";  
                }
            }
            if(this.txt_Pk_Arr !=="")
            {			
                if(confirm("Are you sure to cancel ?"))
                {
                    const dso = {
                        type: "process",
                        updpro: "AC_PRO_6024043_CANCEL",
                        para: [
                            this.txt_Pk_Arr,
                            this.txtCancel_Cause
                        ]
                    };
                    const result = await this._dsoCall(dso, "process", false);
                    if (result.length > 0) {
                       this.showNotification(
                            "success",
                            this.$t("confirm_sucessfull"),
                            "",
                            5000
                        );
                    }
                }
            }
        },
        selectionGrid(e) {
            this.selectedRowsData = e.selectedRowsData;
            this.currentSelectedRowKeys = e.currentSelectedRowKeys;
        },
        async onApprove(){
            this.txt_Pk_Arr = "";
            for(let i= 0; i< this.selectedRowsData.length; i++)
            { 
                if(this.selectedRowsData[i].STATUS_ITF_YN == 'N')
                {
                    this.txt_Pk_Arr += this.selectedRowsData[i].SEQ + ",";  
                }
            }
            if(this.txt_Pk_Arr !=="")
            {			
                if(confirm("Are you sure to process ?"))
                {
                    const dso = {
                        type: "process",
                        updpro: "AC_PRO_6025043_PAYMENT_ITF",
                        para: [
                            this.txt_Pk_Arr
                        ]
                    };
                    const result = await this._dsoCall(dso, "process", false);
                    if (result.length > 0) {
                       this.showNotification(
                            "success",
                            this.$t("confirm_sucessfull"),
                            "",
                            5000
                        );
                    }
                }
            }
            
        },
        openPartnerDialog(type) {
            this.partnerDialogType = type;
            this.$refs.partnerDialog.dialogIsShow = true;
        },
        mappingPartner(item) {
            if (this.partnerDialogType == "master") {
                this.txtCustomer_NM = item.PARTNER_NAME;
                this.txtCustomer_CD = item.PARTNER_ID;
                this.txtCustomer_Pk = item.PK;

            } 
        },
         
    },
};
</script>
