<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <v-row no-gutters class=" pl-2 pt-2">
        <v-col v-show="showLeft" :cols="leftCols" class="pa-1">
            <v-row no-gutters class="pb-2">
                <v-col cols="12">
                    <v-card>
                        <v-row no-gutters class="pl-2 pr-3 pb-3">
                            <v-col cols="12">
                                <BaseSelect outlined :label="$t('company')" v-model="selectedCompany" :lstData="companyList" item-value="PK" item-text="TEXT" @change="onChangeCompany" />
                            </v-col>
                        </v-row>
                        <v-row no-gutters class="pl-2 pr-3 pb-3">
                            <v-col cols="12">
                                <BaseSelect outlined :label="$t('biz_place')" v-model="lstBizPlace" :lstData="bizPlaceList" item-value="PK" item-text="TEXT" />
                            </v-col>
                        </v-row>
                        <v-row no-gutters class="pl-2 pr-3 pb-3">
                            <v-col cols="12">
                                <BaseInput outlined :label="$t('contact_no')" v-model="txtContract_No" />
                            </v-col>
                        </v-row>
                        <v-row no-gutters class="pl-2 pb-3">
                            <v-col cols="4" class="pl-1 ">
                                <BaseDatePicker outlined v-model="from_date" :label="$t('from_date')" start></BaseDatePicker>
                            </v-col>
                            <v-col cols="4" class="pl-1">
                                <BaseDatePicker outlined v-model="to_date" :label="$t('to_date')" default></BaseDatePicker>
                            </v-col>
                            <v-col cols="4" class="pl-5">
                                <div class="d-flex justify-end">
                                    <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onSearch()" :disabled="isProcessing" />
                                </div>
                            </v-col>
                        </v-row>
                    </v-card>
                </v-col>
            </v-row>
            <v-row>
                <BaseGridView ref="grdDataLeft" :max_height="limitHeight" :header="[
                            {
                                dataField: 'LOAN_NO',
                                caption: this.$t('contract_no'),
                                allowEditing: false
                            },
                            {
                                dataField: 'CCY',
                                caption: this.$t('ccy'),
                                allowEditing: false
                            },
                            {
                                dataField: 'LOAN_AMT',
                                caption: this.$t('amount'),
                                dataType: 'number',
                                formatFloat: 0,
                                allowEditing: false,
                            },
                            {
                                dataField: 'CONTRACT_DATE',
                                caption: this.$t('contract_date'),
                                dataType: 'date',
                                allowEditing: false,
                            }
                        ]" sel_procedure="AC_SEL_6027030_SEARCH" select_mode="MultipleHideBox" :auto_load="false" :filter_paras="[
                            this.selectedCompany,
                            this.lstBizPlace,
                            this.from_date,
                            this.to_date,
                            this.txtContract_No,
                        ]" @cellClickData="onCellClickGridLeft" @is_process="isProcessing = $event" />
            </v-row>
        </v-col>
        <v-col :cols="12 - leftCols" class="pl-5">
            <v-card class="pa-0">
                <v-row no-gutters class="pb-2">
                    <v-col cols="12">
                        <v-row no-gutters class="pl-5 pb-2">
                            <v-col cols="1" class="pl-2">
                                <div class="d-flex justify-start">
                                    <BaseButton :icon_type="btnIconType" :disabled="isProcessing" btn_type='icon' @onclick="toggleLeft" />
                                </div>
                            </v-col>
                            <v-col cols="5" class="pl-2">
                                <BaseSelect outlined :label="$t('company')" v-model="mstData.TCO_COMPANY_PK" :lstData="companyList" item-value="PK" item-text="TEXT" />
                            </v-col>
                            <v-col cols="5" class="pl-2">
                                <BaseSelect outlined :label="$t('biz_place')" v-model="mstData.TCO_BUSPLACE_PK" :lstData="bizPlaceList" item-value="PK" item-text="TEXT" />
                            </v-col>
                        </v-row>
                        <v-row no-gutters class="pl-5 pb-2">
                            <v-col cols="6" class="pl-2">
                                <BaseInput outlined :label="$t('suppiler')" v-model="mstData.SUPPLIER_NAME" />
                            </v-col>
                            <v-col cols="3" class="pl-2">
                                <BaseInput outlined :label="$t('loan_balance')" v-model="mstData.TXTLOANBALANCE" number="0" />
                            </v-col>
                            <v-col cols="2" class="pl-2">
                                <BaseSelect outlined :label="$t('ccy')" v-model="mstData.CCY" :lstData="ccyList" item-value="CODE" item-text="NAME" />
                            </v-col>
                        </v-row>
                        <v-row no-gutters class="pl-5 pb-2">
                            <v-col cols="4" class="pl-2">
                                <BaseInput outlined :label="$t('contract_no')" v-model="mstData.LOAN_NO" />
                            </v-col>
                            <v-col cols="2" class="pl-2">
                                <BaseDatePicker outlined :label="$t('contract_date')" v-model="mstData.CONTRACT_DATE" default></BaseDatePicker>
                            </v-col>
                            <v-col cols="3" class="pl-2">
                                <BaseInput outlined :label="$t('status')" v-model="mstData.STATUS" number="0" />
                            </v-col>
                            <v-col cols="2" class="pl-2">
                                <BaseInput outlined :label="$t('value')" v-model="mstData.TXTVALUE" number="0" />
                            </v-col>
                        </v-row>
                        <v-row no-gutters class="pl-5 pb-2">
                            <BaseGridView ref="grdDataMst" 
                                :max_height="limitHeight_MST" 
                                :header="GrdHeader_MST" 
                                sel_procedure="AC_SEL_6027030_MST_GRD" 
                                select_mode="MultipleHideBox" 
                                :auto_load="false" 
                                :filter_paras="[
                                    this.mstData.PK,
                                ]" @cellClickData="onCellClickGridMst" @is_process="isProcessing = $event" />
                        </v-row>
                    </v-col>
                </v-row>
                <v-row no-gutters class="pb-2">
                    <v-col cols="12">
                        <v-col cols="12" class="pb-2">
                            <div class="d-flex justify-end">
                                <BaseButton icon_type="new" :btn_text="$t('new')" @onclick="onClickButton('btnAddNew')" :disabled="isProcessing" />
                                <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClickButton('btnSave')" :disabled="isProcessing" />
                                <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClickButton('btnDelete')" :disabled="isProcessing" />
                            </div>
                        </v-col>
                        <v-row no-gutters class="pl-5 pb-2">
                            <BaseGridView ref="grdDataDtl" 
                                :height="limitHeight_DTL" 
                                :header="GrdHeader_DTL"
                                sel_procedure="AC_SEL_6027030_DTL_GRD" 
                                upd_procedure="AC_UPD_6027030_DTL_GRD" select_mode="MultipleHideBox" :auto_load="false" 
                                :filter_paras="[
                                    this.key_gridMst,
                                ]" 
                                :update_paras="[
                                    'PK', 'SEQ', 'TR_AMT', 'EXRATE', 'BOOK_AMT','REPAYMENT_DATE', 'PERIOD_YEAR', 'PERIOD_MONTH',
                                    'PERIOD_DAY', 'CLASSIFICATION','TR_BALANCE_AMT', 'BALANCE_AMT', 'TAC_LOAN_MST_PK',                      
                                    'TAC_LOAN_CTR_PK', 'TAC_ABDEPOMT_PK', 'TCO_BUSPARTNER_PK'            
                                ]" @cellDblClick="openDialog" @row-updated="cellChanged" :editable="true"/>
                        </v-row>
                    </v-col>
                </v-row>
            </v-card>
        </v-col>
    </v-row>
    <alert-dialog ref="alertDialog"></alert-dialog>
    <account-dialog ref="accountDialog" :multiSelectMode="multiSelectMode" @returnAccountInfo="mappingAccount"></account-dialog>
    <bank-dialog ref="bankDialog" @returnBankInfo="mappingBank" :company="selectedCompany"></bank-dialog>
    <transaction-type-dialog ref="transTypeDialog" @returnTransactionTypeInfo="mappingTransType" :companyPK="mstData.TCO_COMPANY_PK"></transaction-type-dialog>
</v-container>
</template>

<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>
/*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import AccountDialog from "@/components/dialog/AccountDialog";
import BankDialog from "@/components/dialog/BankDialog";
import transactionTypeDialog from "@/components/dialog/TransactionTypeDialog";
/*==================================================================== END IMPORT COMPONENT & BEGIN export default==================================================================*/
export default {
    /*############### DEFAULT #######################*/
    layout: "default",
    middleware: "user",
    /*############### components ####################*/
    components: {
        ConfirmDialog,
        AlertDialog,
        AccountDialog,
        BankDialog,
        transactionTypeDialog,
    },
    /*############### data ##########################*/
    data: () =>
        ({
            //Grid left
            selectedCompany: "",
            companyList: [],
            bizPlaceList: [],
            lstBizPlace: "",
            txtContract_No: "",
            from_date: "",
            to_date: "",

            //Grid right master
            companyList1: [],
            mstData: {},
            mstParas: [],
            ccyList: [],
            key_gridMst         : null,
            gM_tac_loan_ctr_pk  : null,
            gM_Amt              : 0,
            gM_tac_abdepomt_pk  : null,
            gM_tac_buspartner_pk  : null,
            gM_tr_rate          : "",
            //detail 
            txtBookCCY: "",
            interestTypeList: [],
            repaySheduleList: [],

            l_TAC_LOAN_CTR_PK: 0,
            multiSelectMode: false,
            action: '',
            parentCodeModify: null,
            objListModify: null,

            //
            leftCols: 3,
            showLeft: true,
            btnIconType: "skip_prev",
            isPopYN: false,
            _actionClick: "",
            txtPoin : "0",
        }),
    /*############### created #######################*/
    async created() {
        this.selectedCompany =
            this.user.TCO_COMPANY_PK > 0 ?
            this.user.TCO_COMPANY_PK :
            this.companyList[0].PK;
        this.getCompanyList();
        this.initPara();

        //TYPE
        const seft = this;

        const commoncode = await this._getCommonCode2(
            [
                "ACAB0110", // ccyList
                "LM0002", // interestTypeList 
                "LM0004", // repaySheduleList
            ],
            ""
        );
        this.ccyList = commoncode[0];

        //Ex.Rate
        this.mstData.TR_RATE = await this._getExchangeRate(
            this.to_date,
            this.selectedCompany,
            this.mstData.CCY
        );
        //Book Ex.Rate
        this.mstData.BOOK_RATE = await this._getExchangeRate(
            this.mstData.DATE_TO,
            this.selectedCompany,
            this.txtBookCCY
        );
        // this.interestTypeList   = commoncode[4];
        const result_interestTypeList = commoncode[1];
        this.interestTypeList = result_interestTypeList;
        if (this.interestTypeList.length > 0) {
            this.interestTypeList.forEach((e) => {
                if (e.DEF_YN == "Y") {
                    this.mstData.INTEREST_TYPE = e.CODE;
                }
            });
        }
        //LM0004
        this.repaySheduleList = commoncode[2];

    },
    /*############### watch ######################*/
    watch: {
        async "mstData.TCO_COMPANY_PK"(val) {
            this.getBizPlace();
        },
    },
    /*############### computed ######################*/
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        limitHeight() {
            return this.windowHeight - 350
        },
        limitHeight_MST() {
            return this.windowHeight - 550
        },
        limitHeight_DTL() {
            return 350;
        },
        GrdHeader_MST() {
            return [{
                    dataField: "LOAN_SEQ",
                    caption: this.$t("seq"),
                    width: "100"
                },
                {
                    dataField: "LOAN_NO",
                    caption: this.$t("ref_no"),
                    width: "100"
                },
                {
                    dataField: "TR_DATE",
                    caption: this.$t("tr_date"),
                    width: "100",
                    dataType: "date",
                    format: this.curLang.DATE_FORMAT
                },
                {
                    dataField: "CCY",
                    caption: this.$t("ccy"),
                    width: "100"
                },
                {
                    dataField: "TR_RATE",
                    caption: this.$t("trans_exrate"),
                    dataType: 'number',
                    formatFloat: 0,
                },
                {
                    dataField: "LOAN_AMT",
                    caption: this.$t("amount"),
                    dataType: 'number',
                    formatFloat: 2,
                },
                {
                    dataField: "LOAN_BOOKAMT",
                    caption: this.$t("book_amt"),
                    dataType: 'number',
                    formatFloat: this.txtPoin,
                },
                {
                    dataField: "INTEREST_PERIOD",
                    caption: this.$t("interest_period"),
                    dataType: 'number',
                    formatFloat: 0,
                },
                {
                    dataField: "REPAYMENT_AMT",
                    caption: this.$t("repayment_amt"),
                    dataType: 'number',
                    formatFloat: 2,
                },
                {
                    dataField: "BOOK_AMT",
                    caption: this.$t("book_amount"),
                    dataType: 'number',
                    formatFloat: this.txtPoin,
                },
                {
                    dataField: "FROM_DT",
                    caption: this.$t("from"),
                    dataType: "date",
                    format: this.curLang.DATE_FORMAT
                },
                {
                    dataField: "DATE_TO",
                    caption: this.$t("maturity_date"),
                    dataType: "date",
                    format: this.curLang.DATE_FORMAT
                },
                {
                    dataField: "DAY_OF_LOAN",
                    caption: this.$t("days_of_loan"),
                    dataType: 'number',
                    formatFloat: 0,
                },
                {
                    dataField: "INTEREST_RATE",
                    caption: this.$t("interest_rate"),
                    dataType: 'number',
                    formatFloat: 0,
                },
                {
                    dataField: "INTEREST_CAL_BASE",
                    caption: this.$t("interest_term"),
                },
                {
                    dataField: "DATE_FROM",
                    caption: this.$t("end_of_fiscal_year"),
                    dataType: "date",
                    format: this.curLang.DATE_FORMAT
                },
            ]
        },
        GrdHeader_DTL() {
            return [{
                    dataField: "SEQ",
                    caption: this.$t("seq"),
                    width: "100",
                    allowEditing: true,
                },
                {
                    dataField: "TR_AMT",
                    caption: this.$t("repayment_amt"),
                    allowEditing: true,
                    dataType: 'number',
                    formatFloat: 2,
                },
                {
                    dataField: "EXRATE",
                    caption: this.$t("ex_rate"),
                    allowEditing: true,
                    dataType: 'number',
                    formatFloat: 0,
                },
                {
                    dataField: "BOOK_AMT",
                    caption: this.$t("book_amt"),
                    dataType: 'number',
                    formatFloat: 0,
                    allowEditing: true,
                },
                {
                    dataField: "REPAYMENT_DATE",
                    caption: this.$t("repayment_date"),
                    width: "100",
                    dataType: "date",
                    format: this.curLang.DATE_FORMAT,
                    allowEditing: true,
                },
                {
                    dataField: "PERIOD_YEAR",
                    caption: this.$t("period(year)"),
                    dataType: 'number',
                    formatFloat: 0,
                    allowEditing: true,
                },
                {
                    dataField: "PERIOD_MONTH",
                    caption: this.$t("period(month)"),
                    dataType: 'number',
                    formatFloat: 0,
                    allowEditing: true,
                },
                {
                    dataField: "PERIOD_DAY",
                    caption: this.$t("period(day)"),
                    dataType: 'number',
                    formatFloat: 0,
                    allowEditing: true,
                },
                {
                    dataField: "INTEREST_CAL_BASE",
                    caption: this.$t("classification"),
                    lookup: {
                        displayExpr: "NAME",
                        valueExpr: "CODE",
                        dataSource: this.repaySheduleList,
                    },
                    allowEditing: true,
                },
                {
                    dataField: "BALANCE_AMT",
                    caption: this.$t("balance"),
                    dataType: 'number',
                    formatFloat: 0,
                    allowEditing: true,
                },
            ]
        },
    },
    /*############### mounted #######################*/
    mounted() {
        this.selectedCompany = this.user.TCO_COMPANY_PK;
        //this.mstData.TCO_COMPANY_PK = this.user.TCO_COMPANY_PK; 
    },
    /*############### methods #######################*/
    methods: {
        toggleLeft() {
            this.showLeft = this.showLeft ? false : true;
            this.leftCols = !this.showLeft ? 0 : 3;
            this.btnIconType = !this.showLeft ? "skip_next" : "skip_prev";
        },
        async onSearch() {
            this.$refs.grdDataLeft.loadData();
        },
        async onClickButton(obj) { 
            this._actionClick = obj;
            switch (obj) {
                case 'btnAddNew':
                    if (!this.key_gridMst || !this.mstData.PK) {
                        return this.showNotification("warning", this.$t("please_save_data_firstly"), "", 1000);
                    }

                    this.$refs.grdDataDtl.onAdd({
                        PK: "",
                        SEQ: this.$refs.grdDataDtl.getData().length + 1,
                        TR_AMT: this.gM_Amt,
                        EXRATE: this.gM_tr_rate,
                        BOOK_AMT: 0,
                        REPAYMENT_DATE: "",
                        PERIOD_YEAR: "",
                        PERIOD_MONTH: "",
                        PERIOD_DAY: "",
                        CLASSIFICATION: "",
                        TR_BALANCE_AMT:0,
                        BALANCE_AMT:0,
                        TAC_LOAN_MST_PK: this.key_gridMst,
                        TAC_LOAN_CTR_PK: this.gM_tac_loan_ctr_pk,
                        TAC_ABDEPOMT_PK: this.gM_tac_abdepomt_pk,
                        TCO_BUSPARTNER_PK: this.gM_tac_buspartner_pk,
                    });
                    break;
                case 'btnSave':
                    this.$refs.grdDataDtl.saveData();
                    break;
                case 'btnDelete':
                    this.$refs.grdDataDtl.deleteRows();
                    break;
            }
        },
        async onCellClickGridMst(item) {
            this.key_gridMst            = item.PK;
            this.gM_tac_loan_ctr_pk     = item.TAC_LOAN_CTR_PK;
            this.gM_tac_abdepomt_pk     = item.TAC_ABDEPOMT_PK;
            this.gM_tac_buspartner_pk   = item.TCO_BUSPARTNER_PK;
            this.gM_tr_rate             = item.CCY;
            let l_REPAYMENT_AMT         = item.REPAYMENT_AMT;
            let l_num1                  = item.NUM1;
            this.gM_Amt    = Number(l_REPAYMENT_AMT * l_num1);


            await this.$nextTick(() => {
                this.$refs.grdDataDtl.loadData();
            });
            console.log(this.key_gridMst);
        },
        async onCellClickGridLeft(item) {
            await this.$nextTick();
            this.txtPoin = item.CCY == 'VND' ? 0 : 2;
            await this.searchMaster(item.PK);
            this.$refs.grdDataMst.loadData();
        },
        async searchMaster(p_loan_ctr_pk) {
            const dso = {
                type: "control",
                selpro: "AC_SEL_6027030_MASTER",
                para: [p_loan_ctr_pk],
            };
            let row = await this._dsoCall(dso, "select", false);
            if (row) {
                this.mstData = {
                    ...row
                };
            }

        },
        openAccountDialog() {
            this.action = '';
            this.$refs.accountDialog.dialogIsShow = true;
        },
        mappingAccount(item) {
            if (this.action == 'popup_dlt') {
                this.$refs.grdDataDtl.setCellValue(
                    "AC_CD",
                    item.AC_CD,
                    this.itemClickRow.data.PK
                );
                this.$refs.grdDataDtl.setCellValue(
                    "AC_NM",
                    item.AC_NM,
                    this.itemClickRow.data.PK
                );
                this.$refs.grdDataDtl.setCellValue(
                    "TAC_ABACCTCODE_PK",
                    item.PK,
                    this.itemClickRow.data.PK
                );
                this.$refs.grdDataDtl.setValueColumnIfNull("TAC_ABACCTCODE_PK", item.PK);
                this.$refs.grdDataDtl.setValueColumnIfNull("AC_CD", item.AC_CD);
                this.$refs.grdDataDtl.setValueColumnIfNull("AC_NM", item.AC_NM);
            } else {
                this.mstData.ACCOUNT_NAME = item.AC_CD + " - " + item.AC_NM;
                this.mstData.TAC_ABACCTCODE_PK = item.PK;
            }
        },
        onClearACC() {
            this.mstData.ACCOUNT_NAME = "";
            this.mstData.TAC_ABACCTCODE_PK = "";
        },
        openTransactionTypeDialog() {
            this.$refs.transTypeDialog.dialogIsShow = true;
        },
        mappingTransType(item) {
            this.mstData.TRANS_TYPE = item.trans.TR_TYPE + " - " + item.trans.TR_TPNM;
            this.mstData.TAC_ABTRTYPE_PK = item.trans.PK;
            this.mstData.DESCRIPTION = item.trans.DESCRIPT;
            this.mstData.LDESCRIPTION = item.trans.DESCRIPTLOCAL;
        },
        onClearTrans() {
            this.TRANS_TYPE = '';
            this.TAC_ABTRTYPE_PK = '';
            this.DESCRIPTION = '';
            this.LDESCRIPTION = '';
        },
        mappingBank(item) {
            console.log(item);
            this.$refs.grdDataDtl.setCellValue(
                "ACCOUNT_NO",
                item.ACCOUNT_NO,
                this.itemClickRow.data.PK
            );
            this.$refs.grdDataDtl.setCellValue(
                "BANK_ID",
                item.BANK_ID,
                this.itemClickRow.data.PK
            );
            this.$refs.grdDataDtl.setCellValue(
                "TAC_ABDEPOMT_PK",
                item.PK,
                this.itemClickRow.data.PK
            );
            this.$refs.grdDataDtl.setCellValue(
                "PARTNER_ID",
                item.PARTNER_ID,
                this.itemClickRow.data.PK
            );
            this.$refs.grdDataDtl.setCellValue(
                "PARTNER_NAME",
                item.BANK_NAME,
                this.itemClickRow.data.PK
            );
            this.$refs.grdDataDtl.setCellValue(
                "TCO_BUSPARTNER_PK",
                item.TCO_BUSPARTNER_PK,
                this.itemClickRow.data.PK
            );
            this.$refs.grdDataDtl.setValueColumnIfNull("TAC_ABDEPOMT_PK", item.PK);
            this.$refs.grdDataDtl.setValueColumnIfNull("AC_CD", item.AC_CD);
            this.$refs.grdDataDtl.setValueColumnIfNull("AC_NM", item.AC_NM);
            this.$refs.grdDataDtl.setValueColumnIfNull("TCO_BUSPARTNER_PK", item.TCO_BUSPARTNER_PK);
            this.$refs.grdDataDtl.setValueColumnIfNull("PARTNER_ID", item.PARTNER_ID);
            this.$refs.grdDataDtl.setValueColumnIfNull("PARTNER_NAME", item.PARTNER_NAME);
        },
        openDialog(row) {
            // this.itemClickRow = row;
            // if (row.column.datafield == "AC_CD" || row.column.datafield == "AC_NM") {
            //     this.action = 'popup_dlt';
            //     this.$refs.accountDialog.dialogIsShow = true;
            //     this.selectedRow = {
            //         ...row
            //     };
            // }
            // if (row.column.datafield == "ACCOUNT_NO" || row.column.datafield == "BANK_ID" || row.column.datafield == "PARTNER_ID" || row.column.datafield == "PARTNER_NAME") {
            //     this.$refs.bankDialog.dialogIsShow = true;
            //     this.selectedRow = {
            //         ...row
            //     };
            // }
        },
        cellChanged(args, rowData) {
            let data = {
                ...rowData
            };
            let col = args.datafield; //header data
            let row = args.rowindex; //data
            if (col == "TR_AMT") {
                let l_bk_amt = Number(data.TR_AMT * data.EXRATE / this.mstData.BOOK_RATE); 
                this.$refs.grdDataDtl.onSet("TR_BOOKAMT", l_bk_amt , true);
            }
        },
        // async onChangeTotal(){
        //     this.$refs.grdDataDtl.getData();
        //     for(var i = 0; i <= this.$refs.grdDataDtl.getData().length; i++){

        //     }
        //     setTimeout(() => {
        //         let datas = this.$refs.grdDataDtl.getData();
        //         var l_trans = 0;
        //         var l_books = 0;
        //         this.mstData.LOAN_AMT = (l_trans);
        //         this.mstData.LOAN_BOOKAMT = (l_books);

        //         datas.forEach(item => {
        //             l_trans = l_trans + Number(item.TR_AMT);
        //             l_books = l_books + Number(item.TR_BOOKAMT);
        //         });
        //         console.log(l_trans);
        //         console.log(l_books);
        //         this.mstData.LOAN_AMT = (l_trans);
        //         this.mstData.LOAN_BOOKAMT = (l_books);
        //     }, 500);
        //     //console.log(this.$refs.grdDataDtl.getData());
        // },
        async onChangeCompany() {
            this.bizPlaceList = [];
            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_v2',
                para: [this.selectedCompany, this.user.PK]
            }
            this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false, 'acntStyle')
            if (this.bizPlaceList.length > 0) {
                this.lstBizPlace = this.bizPlaceList[0].PK;
            }
        },
        async getBizPlace() {
            this.bizPlaceList = [];
            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_v2',
                para: [this.mstData.TCO_COMPANY_PK, this.user.PK]
            }
            this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false, 'acntStyle')
            if (this.bizPlaceList.length > 0) {
                this.mstData.TCO_BUSPLACE_PK = this.bizPlaceList[0].PK;
            }
        },
        async getCompanyList() {
            const dso = {
                type: "list",
                selpro: "SYS_SEL_LIST_COMPANY_BY_USER",
                para: [this.user.PK]
            };
            const result = await this._dsoCall(dso, "select", false);
            if (result) {
                this.companyList = result;
                this.companyList1 = result;
                this.selectedCompany = this.companyList[0].PK;
            } else {
                this.companyList = [];
                this.companyList1 = [];
                this.selectedCompany = "";
            }
        },
        //Master
        initPara() {
            this.mstParas = [
                "_rowstatus",
                "PK",
                "TCO_COMPANY_PK",
                "TCO_BUSPLACE_PK",
                "SUPPLIER_ID",
                "TXTLOANBALANCE",
                "LOAN_NO",
                "CONTRACT_DATE",
                "STATUS",
                "TXTVALUE",
            ];
        },

    }
};
/*==================================================================== END export default  ========================================================================================*/
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
