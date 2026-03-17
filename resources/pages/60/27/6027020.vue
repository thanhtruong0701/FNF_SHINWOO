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
                        ]" sel_procedure="AC_SEL_6027020_SEARCH" select_mode="MultipleHideBox" :auto_load="false" :filter_paras="[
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
                                <BaseSelect outlined :label="$t('company')" v-model="ctrData.TCO_COMPANY_PK" :lstData="companyList" item-value="PK" item-text="TEXT" />
                            </v-col>
                            <v-col cols="5" class="pl-2">
                                <BaseSelect outlined :label="$t('biz_place')" v-model="ctrData.TCO_BUSPLACE_PK" :lstData="bizPlaceList" item-value="PK" item-text="TEXT" />
                            </v-col>
                        </v-row>
                        <v-row no-gutters class="pl-5 pb-2">
                            <v-col cols="6" class="pl-2">
                                <BaseInput outlined :label="$t('suppiler')" v-model="ctrData.SUPPLIER_NAME" />
                            </v-col>
                            <v-col cols="3" class="pl-2">
                                <BaseInput outlined :label="$t('loan_balance')" v-model="ctrData.TXTLOANBALANCE" number="0" />
                            </v-col>
                            <v-col cols="2" class="pl-2">
                                <BaseSelect outlined :label="$t('ccy')" v-model="ctrData.CCY" :lstData="ccyList" item-value="CODE" item-text="NAME" />
                            </v-col>
                        </v-row>
                        <v-row no-gutters class="pl-5 pb-2">
                            <v-col cols="4" class="pl-2">
                                <BaseInput outlined :label="$t('contract_no')" v-model="ctrData.LOAN_NO" />
                            </v-col>
                            <v-col cols="2" class="pl-2">
                                <BaseDatePicker outlined :label="$t('contract_date')" v-model="ctrData.CONTRACT_DATE" default></BaseDatePicker>
                            </v-col>
                            <v-col cols="3" class="pl-2">
                                <BaseInput outlined :label="$t('status')" v-model="ctrData.STATUS" number="0" />
                            </v-col>
                            <v-col cols="2" class="pl-2">
                                <BaseInput outlined :label="$t('value')" v-model="ctrData.TXTVALUE" number="0" />
                            </v-col>
                        </v-row>
                        <v-row no-gutters class="pl-5 pb-2">
                            <BaseGridView ref="grdDataMst" :max_height="limitHeight_MST" :header="GrdHeader_MST" sel_procedure="AC_SEL_6027020_CTR_GRD" select_mode="MultipleHideBox" :auto_load="false" :filter_paras="[
                                    this.ctrData.PK,
                                ]" @cellClickData="onCellClickGridMst" @is_process="isProcessing = $event" />
                        </v-row>
                    </v-col>
                </v-row>
                <v-row no-gutters class="pb-2">
                    <v-col cols="12" class="pb-2 pr-5">
                        <div class="d-flex justify-end">
                            <BaseButton icon_type="new" :btn_text="$t('new')" @onclick="onClickButton('btnAddNew_M')" :disabled="isProcessing" />
                            <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClickButton('btnSave_M')" :disabled="(mstData.STATUS != '1' && mstData.STATUS != 'N') || isProcessing" />
                            <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClickButton('btnDelete_M')" :disabled="isProcessing" />
                            <BaseButton icon_type="confirm" :btn_text="$t('confirm')" @onclick="onClickButton('btnConfirm')" :disabled="isProcessing" />
                            <BaseButton icon_type="cancel" :btn_text="$t('cancel')" @onclick="onClickButton('btnCancel')" :disabled="(mstData.STATUS != '2')|| isProcessing" />
                            <BaseButton icon_type="replicate" :btn_text="$t('replicate')" @onclick="onClickButton('btnReplicate')" :disabled="(mstData.STATUS != '3') || isProcessing" />
                            <BaseButton icon_type="copy" :btn_text="$t('copy')" @onclick="onClickButton('btnCopy')" :disabled="(mstData.STATUS != '0')|| isProcessing" />
                        </div>
                    </v-col>
                    <v-col cols="12">
                        <v-row no-gutters class="pl-5 pb-2">
                            <v-col cols="2" class="pl-2">
                                <BaseInput outlined :label="$t('no')" v-model="mstData.LOAN_SEQ" number="0" mandatory/>
                            </v-col>
                            <v-col cols="2" class="pl-2">
                                <BaseInput outlined :label="$t('loan_no')" v-model="mstData.LOAN_NO" number="0" mandatory/>
                            </v-col>
                            <v-col cols="2" class="pl-2">
                                <BaseCheckbox :label="$t('voucher_no')" v-model="mstData.AUTO_YN" true-value="Y" false-value="N" />
                            </v-col>
                            <v-col cols="4" class="pl-2">
                                <BaseSelect outlined :label="$t('voucher_type')" v-model="mstData.VOUCHER_TYPE" :lstData="voucherTypeList" item-value="CODE" item-text="NAME" />
                            </v-col>
                            <v-col cols="2" class="pl-2 pr-5">
                                <BaseInput outlined v-model="mstData.VOUCHER_NO" />
                            </v-col>
                        </v-row>
                        <v-row no-gutters class="pl-5 pb-2">
                            <v-col cols="2" class="pl-2">
                                <BaseDatePicker outlined start :label="$t('tr_date')" v-model="mstData.TR_DATE" />
                            </v-col>
                            <v-col cols="2" class="pl-2">
                                <BaseSelect outlined :label="$t('tr_ccy')" v-model="mstData.CCY" :lstData="ccyList" item-value="CODE" item-text="NAME" />
                            </v-col>
                            <v-col cols="2" class="pl-2">
                                <BaseInput outlined :label="$t('tr_rate')" v-model="mstData.TR_RATE" number />
                            </v-col>
                            <v-col cols="2" class="pl-2">
                                <BaseSelect outlined :label="$t('book_ccy')" v-model="mstData.BOOK_CCY" :lstData="bookCcyList" item-value="CODE" item-text="CODE" />
                            </v-col>
                            <v-col cols="2" class="pl-2">
                                <BaseInput outlined :label="$t('book_rate')" v-model="mstData.BOOK_RATE" number />
                            </v-col>
                            <v-col cols="2" class="pl-2 pr-5">
                                <BaseInput outlined :label="$t('seq')" v-model="mstData.SEQ" />
                            </v-col>
                        </v-row>
                        <v-row no-gutters class="pl-5 pb-2">
                            <v-col cols="4">
                                <v-row align="center" justify="space-between" no-gutters>
                                    <v-col md="6" class="pl-2">
                                        <BaseDatePicker outlined :label="$t('date_from')" v-model="mstData.DATE_FROM" start />
                                    </v-col>
                                    <v-col md="6" class="pl-2">
                                        <BaseDatePicker outlined :label="$t('date_to')" v-model="mstData.DATE_TO" default />
                                    </v-col>
                                </v-row>
                            </v-col>
                            <v-col cols="2" class="pl-2">
                                <BaseInput outlined :label="$t('day_of_loan')" v-model="mstData.DAY_OF_LOAN" number="0" />
                            </v-col>
                            <v-col cols="2" class="pl-2">
                                <BaseInput outlined :label="$t('interest_rate')" v-model="mstData.INTEREST_RATE" number="0" />
                            </v-col>
                            <v-col cols="2" class="pl-2">
                                <BaseInput outlined ref="status" :label="$t('status')" disabled :value="_formatSlipStatus(mstData.STATUS)" />
                            </v-col>
                            <v-col cols="2" class="pl-2 pr-5">
                                <BaseSelect outlined :label="$t('interest_type')" v-model="mstData.LOAN_TR_TYPE" :lstData="interestTypeList" item-value="CODE" item-text="NAME" />
                            </v-col>
                        </v-row>
                        <v-row no-gutters class="pl-5 pb-2">
                            <v-col cols="4" class="pl-2">
                                <BaseInput outlined :label="$t('account_name')" :placeholder="$t('doubleclick_to_get_data')" v-model="mstData.ACCOUNT_NAME" @dblClick="openAccountDialog" mandatory>
                                    <template v-slot:append>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on=" on" :color="currentTheme" @click="openAccountDialog">mdi-window-restore</v-icon>
                                            </template>
                                            <span>{{ $t('show_account') }}</span>
                                        </v-tooltip>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="onClearACC">mdi-eraser</v-icon>
                                            </template>
                                            <span>{{ $t('reset') }}</span>
                                        </v-tooltip>
                                    </template>
                                </BaseInput>
                            </v-col>
                            <v-col cols="4" class="pl-2">
                                <BaseInput outlined :label="$t('trans_amt')" v-model="mstData.LOAN_AMT" number="2" mandatory @keyPressEnter="onChangeAmt()"/>
                            </v-col>
                            <v-col cols="4" class="pl-2 pr-5">
                                <BaseInput outlined :label="$t('book_amt')" v-model="mstData.LOAN_BOOKAMT" number="0" mandatory/>
                            </v-col>
                        </v-row>
                        <v-row no-gutters class="pl-5 pb-2">
                            <v-col cols="4" class="pl-2">
                                <BaseInput outlined :label="$t('trans_type')" :placeholder="$t('doubleclick_to_get_data')" v-model="mstData.TRANS_TYPE" @dblClick="openTransactionTypeDialog" mandatory>
                                    <template v-slot:append>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="openTransactionTypeDialog">mdi-window-restore</v-icon>
                                            </template>
                                            <span>{{ $t('show_account') }}</span>
                                        </v-tooltip>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="onClearTrans">mdi-eraser</v-icon>
                                            </template>
                                            <span>{{ $t('reset') }}</span>
                                        </v-tooltip>
                                    </template>
                                </BaseInput>
                            </v-col>
                            <v-col cols="4" class="pl-2">
                                <BaseInput outlined :label="$t('description')" v-model="mstData.DESCRIPTION" />
                            </v-col>
                            <v-col cols="4" class="pl-2 pr-5">
                                <BaseInput outlined :label="$t('local_description')" v-model="mstData.LDESCRIPTION" />
                            </v-col>
                        </v-row>
                        <v-col cols="12" class="pb-2">
                            <div class="d-flex justify-end">
                                <BaseButton icon_type="new" :btn_text="$t('new')" @onclick="onClickButton('btnAddNew_D')" :disabled="isProcessing" />
                                <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClickButton('btnSave_D')" :disabled="isProcessing" />
                                <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClickButton('btnDelete_D')" :disabled="isProcessing" />
                            </div>
                        </v-col>
                        <v-row no-gutters class="pl-5 pb-2">
                            <BaseGridView ref="grdDataDtl" :height="limitHeight_DTL" :header="GrdHeader_DTL" sel_procedure="AC_SEL_6027020_DTL_GRD" upd_procedure="AC_UPD_6027020_DTL_GRD" select_mode="MultipleHideBox" :auto_load="false" 
                                :filter_paras="[
                                    this.mstData.PK,
                                ]" 
                                :update_paras="[
                                    'PK', 'AC_CD', 'AC_NM', 'CCY', 'TR_AMT','EXRATE', 'TR_BOOKAMT',
                                    'ACCOUNT_NO', 'BANK_ID','PARTNER_ID', 'PARTNER_NAME', 'TAC_LOAN_H_PK',                      
                                    'TAC_ABACCTCODE_PK', 'TAC_ABDEPOMT_PK', 'TCO_BUSPARTNER_PK', 'DRCR_TYPE'            
                                ]" @cellDblClick="openDialog" @row-updated="cellChanged" :editable="true"/>
                        </v-row>
                    </v-col>
                </v-row>
            </v-card>
        </v-col>
    </v-row>
    <alert-dialog ref="alertDialog"></alert-dialog>
    <confirm-dialog ref="refConfirmDialog" @onConfirm="confirmMaster"></confirm-dialog>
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
            ctrData: {},
            ctrParas: [],
            ccyList: [],
            //detail 
            voucherTypeList: [],
            bookCcyList: [],
            txtBookCCY: "",
            statusList: [],
            interestTypeList: [],
            mstData: {},
            mstParas: [],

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
        }),
    /*############### created #######################*/
    async created() {
        this.selectedCompany =
            this.user.TCO_COMPANY_PK > 0 ?
            this.user.TCO_COMPANY_PK :
            this.companyList[0].PK;
        this.getCompanyList();
        this.initPara();
        this.initParaMst();
        // this.initMasterData();
        this.initMasterData();

        //TYPE
        const seft = this;

        const commoncode = await this._getCommonCode2(
            [
                "ACAB0110", // ccyList
                "ACBG0130", // voucherTypeList
                "ACBG0010", //statusList
                "ACBG0040", //bookCcyList
                "LM0002", // interestTypeList
            ],
            ""
        );
        this.ccyList = commoncode[0];
        this.voucherTypeList = commoncode[1];
        this.statusList = commoncode[2];
        this.bookCcyList = commoncode[3];
        const result = commoncode[3];
        result.forEach((e) => {
            if (e.DEF_YN == "Y") {
                seft.txtBookCCY = e.CODE;
                seft.precision = e.VAL3;
                seft.mstData.CCY = e.CODE;
            }
        });

        //Ex.Rate
        this.mstData.TR_RATE = await this._getExchangeRate(
            this.to_date,
            this.selectedCompany,
            this.ctrData.CCY
        );
        //Book Ex.Rate
        this.mstData.BOOK_RATE = await this._getExchangeRate(
            this.mstData.DATE_TO,
            this.selectedCompany,
            this.txtBookCCY
        );
        // this.interestTypeList   = commoncode[4];
        const result_interestTypeList = commoncode[4];
        this.interestTypeList = result_interestTypeList;
        if (this.interestTypeList.length > 0) {
            this.interestTypeList.forEach((e) => {
                if (e.DEF_YN == "Y") {
                    this.mstData.INTEREST_TYPE = e.CODE;
                }
            });
        }

    },
    /*############### watch ######################*/
    watch: {
        async "ctrData.TCO_COMPANY_PK"(val) {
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
            return this.windowHeight - 750
        },
        limitHeight_DTL() {
            return 200;
        },
        GrdHeader_MST() {
            return [{
                    dataField: "LOAN_SEQ",
                    caption: this.$t("seq"),
                    width: "100"
                },
                {
                    dataField: "LOAN_NO",
                    caption: this.$t("LOAN_NO"),
                    width: "100"
                },
                {
                    dataField: "TR_DATE",
                    caption: this.$t("TR_DATE"),
                    width: "100"
                },
                {
                    dataField: "CCY",
                    caption: this.$t("ccy"),
                    width: "100"
                },
                {
                    dataField: "LOAN_AMT",
                    caption: this.$t("amount"),
                    dataType: 'number',
                    formatFloat: 2,
                },
                {
                    dataField: "TR_RATE",
                    caption: this.$t("TR_RATE"),
                    dataType: 'number',
                    formatFloat: 2,
                },
                {
                    dataField: "LOAN_BOOKAMT",
                    caption: this.$t("book_amt"),
                    dataType: 'number',
                    formatFloat: 2,
                },
                {
                    dataField: "DATE_FROM",
                    caption: this.$t("from_date"),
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
            ]
        },
        GrdHeader_DTL() {
            return [{
                    dataField: "AC_CD",
                    caption: this.$t("ac_code"),
                    width: "100"
                },
                {
                    dataField: "AC_NM",
                    caption: this.$t("ac_name"),
                    width: "100"
                },
                {
                    dataField: "CCY",
                    caption: this.$t("ccy"),
                    width: "100"
                },
                {
                    dataField: "TR_AMT",
                    caption: this.$t("tr_amt"),
                    dataType: 'number',
                    formatFloat: 2,
                    allowEditing: true,
                },
                {
                    dataField: "EXRATE",
                    caption: this.$t("ex_rate"),
                    width: "100"
                },
                {
                    dataField: "TR_BOOKAMT",
                    caption: this.$t("book_amt"),
                    dataType: 'number',
                    formatFloat: 0,
                    allowEditing: true,
                },
                {
                    dataField: "ACCOUNT_NO",
                    caption: this.$t("banke_acc_no"),
                },
                {
                    dataField: "BANK_ID",
                    caption: this.$t("bank_id"),
                },
                {
                    dataField: "PARTNER_ID",
                    caption: this.$t("supplier_id"),
                },
                {
                    dataField: "PARTNER_NAME",
                    caption: this.$t("supplier_nm"),
                },
                {
                    dataField: "DRCR_TYPE",
                    caption: this.$t("dr_cr_type"),
                    allowEditing: true,
                },
            ]
        },
    },
    /*############### mounted #######################*/
    mounted() {
        this.selectedCompany = this.user.TCO_COMPANY_PK;
        //this.ctrData.TCO_COMPANY_PK = this.user.TCO_COMPANY_PK; 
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
                case 'btnAddNew_M':
                    this.initMasterData();
                    await this.$refs.grdDataDtl.Clear();
                    break;
                case 'btnSave_M':
                    if (this.mstData._rowstatus != "i" && this.mstData._rowstatus != "d") {
                        this.mstData._rowstatus = "u";
                    }
                    if(this.mstData.LOAN_SEQ == "" || this.mstData.LOAN_SEQ == null)
                    {
                        return this.showNotification("warning",this.$t("input_no_please!"), "",5000);
                    }
                    if(this.mstData.LOAN_NO == "" || this.mstData.LOAN_NO == null)
                    {
                        return this.showNotification("warning",this.$t("input_ref_no_please!"), "",5000);
                    }
                    if(this.mstData.TAC_ABACCTCODE_PK == "" || this.mstData.TAC_ABACCTCODE_PK == null)
                    {
                        return this.showNotification("warning",this.$t("input_account_code_please!"), "",5000);
                    }
                    if(this.mstData.TAC_ABTRTYPE_PK == "" || this.mstData.TAC_ABTRTYPE_PK == null)
                    {
                        return this.showNotification("warning",this.$t("input_trans_type_please!"), "",5000);
                    }
                    if(this.mstData.LOAN_AMT == "" || this.mstData.LOAN_AMT == 0 || this.mstData.LOAN_AMT == null)
                    {
                        return this.showNotification("warning",this.$t("input_trans_amt_please!"), "",5000);
                    }
                    if(this.mstData.LOAN_BOOKAMT == "" || this.mstData.LOAN_BOOKAMT == 0 || this.mstData.LOAN_BOOKAMT == null)
                    {
                        return this.showNotification("warning",this.$t("input_book_amt_please!"), "",5000);
                    }
                    if(this.mstData.DESCRIPTION == "" || this.mstData.DESCRIPTION == null)
                    {
                        return this.showNotification("warning",this.$t("input_description_please!"), "",5000);
                    }
                    if(this.mstData.LDESCRIPTION == "" || this.mstData.LDESCRIPTION == null)
                    {
                        return this.showNotification("warning",this.$t("input_local_description_please!"), "",5000);
                    }
                    const dso = {
                        type: "control",
                        selpro: "AC_SEL_6027020_MASTER",
                        updpro: "AC_UPD_6027020_MASTER",
                        para: [this.mstData.PK],
                        elname: this.mstParas,
                        data: this.mstData,
                    };
                    let row = await this._dsoCall(dso, "update", true);
                    if (row) {
                        this.showNotification("success", this.$t("Save_success"), "");
                        this.mstData = {
                            ...row,
                        };
                        console.log(this.mstData);
                        await this.$refs.grdDataMst.loadData();
                    }
                    break;
                case 'btnDelete_M':
                    if (!this.mstData.PK) {
                        return this.showNotification(
                            "warning",
                            this.$t("please_save_data_firstly"),
                            "",
                            5000
                        );
                    }
                    this.action = "delete_mst";
                    this.$refs.refConfirmDialog.showConfirm(this.$t("do_you_want_delete_this_slip"));
                    break;
                case 'btnConfirm':
                    if (!this.mstData.PK) {
                        return this.showNotification("warning", this.$t("please_save_data_firstly"), "", 1000);
                    }
                    this.$refs.refConfirmDialog.showConfirm(this.$t("do_you_want_confirm_this_slip"));
                    break;
                case 'btnCancel':
                    if (!this.ctrData.PK) {
                        return this.showNotification("warning", this.$t("please_save_data_firstly"), "", 1000);
                    }
                    this.$refs.refConfirmDialog.showConfirm(this.$t("do_you_want_cancel_this_slip"));
                    break;
                case 'btnReplicate':
                    if (!this.ctrData.PK) {
                        return this.showNotification("warning", this.$t("please_save_data_firstly"), "", 1000);
                    }
                    this.$refs.refConfirmDialog.showConfirm(this.$t("do_you_want_replicate_this_slip"));
                    break;
                case 'btnCopy':
                    if (!this.ctrData.PK) {
                        return this.showNotification("warning", this.$t("please_save_data_firstly"), "", 1000);
                    }
                    this.$refs.refConfirmDialog.showConfirm(this.$t("do_you_want_copy_this_slip"));
                    break;
                case 'btnAddNew_D':
                    if (!this.mstData.PK || !this.ctrData.PK) {
                        return this.showNotification("warning", this.$t("please_save_data_firstly"), "", 1000);
                    }
                    if (this.mstData.STATUS == "N") {
                        this.onClickButton("btnSave_M");
                    }
                    this.$refs.grdDataDtl.onAdd({
                        PK: "",
                        AC_CD: "",
                        AC_NM: "",
                        CCY: this.mstData.CCY,
                        TR_AMT: 0,
                        EXRATE: this.mstData.TR_RATE,
                        TR_BOOKAMT: 0,
                        ACCOUNT_NO: "",
                        BANK_ID: "",
                        PARTNER_ID: "",
                        PARTNER_NAME: "",
                        TAC_LOAN_H_PK: this.mstData.PK,
                        TAC_ABACCTCODE_PK: null,
                        TAC_ABDEPOMT_PK: null,
                        TCO_BUSPARTNER_PK: null,
                        DRCR_TYPE: "D",
                    });
                    break;
                case 'btnSave_D':
                    this.$refs.grdDataDtl.saveData();
                    break;
                case 'btnDelete_D':
                    this.$refs.grdDataDtl.deleteRows();
                    break;
            }
        },
        async confirmMaster(p_item) {
            switch (this._actionClick) {
                case "btnDelete_M":
                    this.mstData._rowstatus = "d";
                    const dso_mdelete = {
                        type: "control",
                        selpro: "AC_SEL_6027020_MASTER",
                        updpro: "AC_UPD_6027020_MASTER",
                        para1: [this.mstData.PK],
                        elname: this.mstParas,
                        data: this.mstData,
                    };
                    let result_mdelete = await this._dsoCall(dso_mdelete, "update", false);
                    if (result_mdelete) {
                        this.initMasterData();
                        this.onSearch();
                        await this.$refs.grdDataDtl.Clear();
                    }
                    break;
                case "btnConfirm":
                    const dso_mconfirm = {
                        type: "process",
                        updpro: "AC_PRO_6027020_CONFIRM",
                        para: [this.mstData.PK, this.mstData.TCO_COMPANY_PK, this.mstData.TCO_BUSPLACE_PK],
                    };
                    const result_mconfirm = await this._dsoCall(dso_mconfirm, "process", false);
                    if (result_mconfirm) {
                        this.onSearch();
                    }
                    break;
                case "btnCancel":
                    const dso_mcancel = {
                        type: "process",
                        updpro: "AC_PRO_6027020_CANCEL",
                        para: [this.mstData.PK, this.mstData.TCO_COMPANY_PK, this.mstData.TCO_BUSPLACE_PK],
                    };
                    const result_mcancel = await this._dsoCall(dso_mcancel, "process", false);
                    if (result_mcancel) {
                        this.onSearch();
                    }
                    break;
                case "btnReplicate":
                    const dso_mcopy = {
                        type: "process",
                        updpro: "AC_PRO_6027020_COPY_MASTER",
                        para: [this.mstData.PK],
                    };
                    const result_mcopy = await this._dsoCall(dso_mcopy, "process", false);
                    if (result_mcopy) {
                        this.mstData.PK = result_mcopy[0].PK;
                        this.onSearch();
                    }
                    break;
                case "btnCopy":
                    const dso_mcreplicate = {
                        type: "process",
                        updpro: "AC_PRO_6027020_REPLICATE",
                        para: [this.mstData.PK, this.mstData.TCO_COMPANY_PK, this.mstData.TCO_BUSPLACE_PK],
                    };
                    const result_mcreplicate = await this._dsoCall(dso_mcreplicate, "process", false);
                    if (result_mcreplicate) {
                        this.mstData.PK = result_mcreplicate[0].PK;
                        this.onSearch();
                    }
                    break;
            }
        },
        async onCellClickGridMst(item) {
            await this.$nextTick();
            await this.searchMaster(item.PK);
            this.$refs.grdDataDtl.loadData();  
           // this.l_TAC_LOAN_CTR_PK = item.PK;
        },
        async onCellClickGridLeft(item) {
            await this.$nextTick();
            await this.searchCtr(item.PK);
            //this.l_TAC_LOAN_CTR_PK = item.PK;
            this.$refs.grdDataMst.loadData();
        },

        async searchMaster(p_loan_mst_pk) {
            const dso = {
                type: "control",
                selpro: "AC_SEL_6027020_MASTER",
                para: [p_loan_mst_pk],
            };
            let row = await this._dsoCall(dso, "select", false);
            if (row) {
                this.mstData = {
                    ...row
                };
                console.log(this.mstData);
            }

        },
        async searchCtr(p_loan_ctr_pk) {
            const dso = {
                type: "control",
                selpro: "AC_SEL_6027020_CTR",
                para: [p_loan_ctr_pk],
            };
            let row = await this._dsoCall(dso, "select", false);
            if (row) {
                this.ctrData = {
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
            this.itemClickRow = row;
            if (row.column.datafield == "AC_CD" || row.column.datafield == "AC_NM") {
                this.action = 'popup_dlt';
                this.$refs.accountDialog.dialogIsShow = true;
                this.selectedRow = {
                    ...row
                };
            }
            if (row.column.datafield == "ACCOUNT_NO" || row.column.datafield == "BANK_ID" || row.column.datafield == "PARTNER_ID" || row.column.datafield == "PARTNER_NAME") {
                this.$refs.bankDialog.dialogIsShow = true;
                this.selectedRow = {
                    ...row
                };
            }
        },
        cellChanged(args, rowData) {
            let data = {
                ...rowData
            };
            let col = args.datafield; //header data
            let row = args.rowindex; //data
            if (col == "TR_AMT") {
                let l_bk_amt = Number(data.TR_AMT * data.EXRATE / this.mstData.BOOK_RATE); 
                this.$refs.grdDataDtl.onSet("TR_BOOKAMT", l_bk_amt , true, row);
            }
            this.onChangeTotal();
        },
        async onChangeAmt(){
            if(this.mstData.TR_RATE !=0){
                this.mstData.LOAN_BOOKAMT = Number(this.mstData.LOAN_AMT * this.mstData.TR_RATE / this.mstData.BOOK_RATE); 
            }
        },
        async onChangeTotal(){
            this.$refs.grdDataDtl.getData();
            setTimeout(() => {
                let datas = this.$refs.grdDataDtl.getData();
                var l_trans = 0;
                var l_books = 0;
                this.mstData.LOAN_AMT = (l_trans);
                this.mstData.LOAN_BOOKAMT = (l_books);

                datas.forEach(item => {
                    l_trans = l_trans + Number(item.TR_AMT);
                    l_books = l_books + Number(item.TR_BOOKAMT);
                });
                console.log(l_trans);
                console.log(l_books);
                this.mstData.LOAN_AMT = (l_trans);
                this.mstData.LOAN_BOOKAMT = (l_books);
            }, 500);
            //console.log(this.$refs.grdDataDtl.getData());
        },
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
                para: [this.ctrData.TCO_COMPANY_PK, this.user.PK]
            }
            this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false, 'acntStyle')
            if (this.bizPlaceList.length > 0) {
                this.ctrData.TCO_BUSPLACE_PK = this.bizPlaceList[0].PK;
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
        //Detail
        initParaMst() {
            this.mstParas = [
                "_rowstatus",
                "PK",
                "TAC_LOAN_CTR_PK",
                "TCO_COMPANY_PK",
                "LOAN_SEQ",
                "LOAN_NO",
                "AUTO_YN",
                "VOUCHER_TYPE",
                "VOUCHER_NO",
                "TR_DATE",
                "CCY",
                "TR_RATE",
                "BOOK_CCY",
                "BOOK_RATE",
                "SEQ",
                "LOAN_AMT",
                "LOAN_BOOKAMT",
                "LOAN_TR_TYPE",
                "DATE_FROM",
                "DATE_TO",
                "DAY_OF_LOAN",
                "INTEREST_RATE",
                "TAC_ABACCTCODE_PK",
                "ACCOUNT_NAME",
                "TAC_ABTRTYPE_PK",
                "TRANS_TYPE",
                "DESCRIPTION",
                "LDESCRIPTION",
                "TAC_ABDEPOMT_PK",
                "STATUS",
                "TCO_BUSPLACE_PK"
            ];
        },
        initMasterData() {
            this.mstData = {
                _rowstatus: "i",
                PK: "",
                TAC_LOAN_CTR_PK: this.ctrData.PK,
                TCO_COMPANY_PK: this.ctrData.TCO_COMPANY_PK,
                LOAN_SEQ: "",
                LOAN_NO: "",
                AUTO_YN: "Y",
                VOUCHER_TYPE: this.mstData.VOUCHER_TYPE,
                VOUCHER_NO: "",
                TR_DATE: this.mstData.TR_DATE,
                CCY: this.mstData.CCY,
                TR_RATE: this.mstData.TR_RATE,
                BOOK_CCY: this.mstData.BOOK_CCY,
                BOOK_RATE: this.mstData.BOOK_RATE,
                SEQ: "",
                DATE_FROM: this.mstData.DATE_FROM,
                DATE_TO: this.mstData.DATE_TO,
                DAY_OF_LOAN: 0,
                INTEREST_RATE: 0,
                LOAN_AMT: 0,
                LOAN_BOOKAMT: 0,
                LOAN_TR_TYPE: this.mstData.LOAN_TR_TYPE,
                TAC_ABACCTCODE_PK: "",
                ACCOUNT_NAME: "",
                TAC_ABTRTYPE_PK: "",
                TRANS_TYPE: "",
                DESCRIPTION: this.mstData.DESCRIPTION,
                LDESCRIPTION: this.mstData.LDESCRIPTION,
                TAC_ABDEPOMT_PK: this.ctrData.TAC_ABDEPOMT_PK,
                STATUS: "N",
                TCO_BUSPLACE_PK: this.ctrData.TCO_BUSPLACE_PK,
            };
            
        },
        //Master
        initPara() {
            this.ctrParas = [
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
