<!--===[B][template]============================================================ [B][template]=========================================================[B][template]===-->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <!--===[B][layout]===-->
    <div :height="initHeight" class="d-flex flex-column flex-wrap">
        <v-sheet width="100%" height="10%" class="mx-auto pa-2">
            <v-slide-group show-arrows active-class="success while--text">
                <v-slide-item v-for="(item,n) in rdListType" :key="n">
                    <v-card v-model="item.value" outlined class="mx-2" :color="selectedCard&&selectedCardNm==item.value? '#EEEEEE': ''" :width="windowWidth/9" @click="onActiveCard(item.value,true)">
                        <v-container fluid class="pa-1">
                            <v-row dense align="start" justify="space-between">
                                <v-col lg="3" cols="12">
                                    <v-img contain :src="item.images"></v-img>
                                </v-col>
                                <v-col lg="9" cols="12">
                                    <v-sheet color="transparent" tile width="100%" height="100%" class="d-flex flex-column flex-wrap">
                                        <span class="font-weight-bold text-body-1 mb-2">{{item.title}}</span>
                                        <span class="text-body-2">{{item.content}}</span>
                                    </v-sheet>
                                </v-col>
                            </v-row>
                        </v-container>
                        <!-- <v-card-text class="pa-1 d-flex flex-column align-center justify-space-between fill-height">
                            <v-img contain height="30%" :src="item.images"></v-img>
                            <v-sheet color="transparent" width="100%" height="70%" class="d-flex flex-column pt-2">
                                <span class="font-weight-bold text-body-1 text-truncate">{{item.title}}</span>
                                <span class="text-body-2 text-truncate">{{item.content}}</span>
                            </v-sheet>
                        </v-card-text> -->
                    </v-card>
                </v-slide-item>
            </v-slide-group>
        </v-sheet>
        <v-sheet width="100%" class="mx-auto pt-2" height="90%" v-show="sheet">
            <div class="d-flex">
                <v-card>
                    <v-row dense class="pa-2">
                        <v-col cols="2">
                            <BaseSelect :label="$t('company')" v-model="selCompany" :lstData="cboCompany" item-text="TEXT" item-value="PK" />
                        </v-col>
                        <v-col cols="2">
                            <BaseSelect :label="$t('biz_place')" v-model="selBizPlace" :lstData="cboBizPlace" item-text="TEXT" item-value="PK" />
                        </v-col>
                        <v-col cols="1">
                            <BaseSelect :label="$t('option_view')" v-model="selOption" :lstData="cboOption" item-text="NAME" item-value="CODE" />
                        </v-col>
                        <v-col cols="1">
                            <BaseSelect :label="$t('option')" v-model="selOptionCRDR" :lstData="cboOptionCRDR" item-text="NAME" item-value="CODE" />
                        </v-col>
                        <v-col cols="1">
                            <BaseSelect :label="$t('amount_type')" v-model="selAmountType" :lstData="cboAmountType" item-text="NAME" item-value="CODE" />
                        </v-col>
                        <v-col cols="1">
                            <BaseSelect :label="$t('language')" v-model="selLanguage" :lstData="cboLanguage" item-text="NAME" item-value="CODE" />
                        </v-col>
                        <v-col cols="2">
                            <BaseSelect :label="$t('report')" v-model="selReport" :lstData="cboReport" item-text="NAME" item-value="CODE" readonly />
                        </v-col>
                        <v-spacer></v-spacer>
                        <v-col cols="2">
                            <div class="d-flex">
                                <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClick('SEARCH')" :disabled="isProcessing" />
                                <BaseButton icon_type="excel" :btn_text="$t('excel')" @onclick="onClick('EXCEL')" :disabled="isProcessing || this.flag_rpt==true || this.selReport ==''" />
                            </div>
                        </v-col>
                    </v-row>
                    <v-row dense v-show="false">
                        <v-col />
                        <v-col cols="11">
                            <div class="d-flex no-wrap">
                                <GwRadioGroup slot="12" row :items="rdListType" v-model="rdType" />
                            </div>
                        </v-col>
                    </v-row>
                    <v-row dense class="pl-3">
                        <v-col cols="2">
                            <BaseSelect :label="$t('option')" v-model="selOptionAcc" :lstData="cboOptionAcc" item-text="NAME" item-value="CODE" />
                        </v-col>
                        <v-col cols="1">
                            <BaseDatePicker :label="$t('month')" v-model="dtMonth" month default />
                        </v-col>
                        <v-col cols="1">
                            <BaseDatePicker :label="$t('from')" v-model="dtFrom" start />
                        </v-col>
                        <v-col cols="1">
                            <BaseDatePicker :label="$t('to')" v-model="dtTo" default />
                        </v-col>
                        <v-col cols="2">
                            <BaseInput ref="txtAccountCode" readonly :label="$t('account_name')" :placeholder="$t('doubleclick_to_get_data')" v-model="txtAccountName" @dblClick="openAccountDialog" @keyPressEnter="onClick">
                                <template v-slot:append>
                                    <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                            <v-icon v-on="on" :color="currentTheme" @click="openAccountDialog">mdi-window-restore</v-icon>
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
                        <v-col cols="2">
                            <BaseInput :label="$t('partner_name')" readonly :placeholder="$t('doubleclick_to_get_data')" v-model="txtPartnerName" @dblClick="openPartnerDialog" @keyPressEnter="onClick">
                                <template v-slot:append>
                                    <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                            <v-icon v-on="on" :color="currentTheme" @click="openPartnerDialog">mdi-window-restore</v-icon>
                                        </template>
                                        <span>{{ $t('partner_name') }}</span>
                                    </v-tooltip>
                                    <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                            <v-icon v-on="on" :color="currentTheme" @click="onClearPart">mdi-eraser</v-icon>
                                        </template>
                                        <span>{{ $t('reset') }}</span>
                                    </v-tooltip>
                                </template>
                            </BaseInput>
                        </v-col>
                        <v-col>
                            <BaseSelect v-show="rdType=='DETAILED_RECEIVABLE' || rdType=='DETAILED_ACCOUNT'" :label="$t('grid_type')" v-model="selShowGrid" :lstData="[{CODE:'normal',NAME:$t('normal')},{CODE:'group',NAME:$t('group_partner')}]" item-text="NAME" item-value="CODE" />
                        </v-col>
                    </v-row>
                </v-card>
            </div>
            <div>
                <v-row dense>
                    <v-col cols="12" class="pa-2">
                        <DataGridView ref="grdAccBookData" v-show="rdType=='ACCOUNTING_BOOK'" @onRowPrepared="onRowPrepared" @cellDblClick="selectInquiryRow" :editable="false" :filterRow="true" :max_height="grdHeight" :header="grdAccBookHeader" :sel_procedure="grdAccBookProcSel" :filter_paras="grdAccBookParasSel" />
                        <!-- get data from form  daily entry unquiry-->
                        <DataGridView ref="grdGJData" v-show="rdType=='GENERAL_JOURNAL'" @cellDblClick="selectInquiryRow" :editable="false" :filterRow="true" :max_height="grdHeight" :header="grdGJHeader" :sel_procedure="grdGJProcSel" :filter_paras="grdGJParasSel" />
                        <!-- get data from form montly partner  6045045 get account RECEIVABLE -->
                        <DataGridView ref="grdSORecData" v-show="rdType=='SUMMARY_OF_RECEIVABLE'" @cellDblClick="selectInquiryRow" :editable="false" :filterRow="true" :max_height="grdHeight" :header="grdSORecHeader" :sel_procedure="grdSORecProcSel" :filter_paras="grdSORecParasSel" />
                        <DataGridView ref="grdSOPayData" v-show="rdType=='SUMMARY_OF_PAYABLE'" @cellDblClick="selectInquiryRow" :editable="false" :filterRow="true" :max_height="grdHeight" :header="grdSOPayHeader" :sel_procedure="grdSOPayProcSel" :filter_paras="grdSOPayParasSel" />
                        <!-- get data from form S/L partner 6045040 -->
                        <DataGridView ref="grdDRecData" v-show="rdType=='DETAILED_RECEIVABLE'" @onRowPrepared="onRowPrepared" @cellDblClick="selectInquiryRow" :editable="false" :filterRow="true" :max_height="grdHeight" :header="grdDRecHeader" :sel_procedure="grdDRecProcSel" :filter_paras="grdDRecParasSel" />
                        <DataGridView ref="grdDPayData" v-show="rdType=='DETAILED_ACCOUNT'" @onRowPrepared="onRowPrepared" @cellDblClick="selectInquiryRow" :editable="false" :filterRow="true" :max_height="grdHeight" :header="grdDPayHeader" :sel_procedure="grdDPayProcSel" :filter_paras="grdDPayParasSel" />
                    </v-col>
                </v-row>
            </div>
        </v-sheet>

        <v-overlay :value="overlay" :absolute="true" opacity=0.3>
            <v-progress-circular indeterminate size="50"></v-progress-circular>
        </v-overlay>
    </div>
    <!--===[B][include component tag]===-->
    <account-dialog ref="accountDialog" @returnAccountInfo="mappingAccount" :acc_type="selSumPos" />
    <partner-dialog ref="partnerDialog" @callBackData="mappingPartner" :companyPK="selCompany" :AcntType="true" />
    <account-slip-dialog ref="accountSlipDialog" :seqArray="seqArray" :currentSeq="currentSeq" />
    <alert-dialog ref="alertDialog"></alert-dialog>
    <GwLoading :visible="flag_rpt" />
    <!--===[E][include component tag]===-->
</v-container>
<!--===[E][layout]===-->
</template>

<!--===[E][template]============================================================ [E][template] =========================================================[E][template]===-->
<!--===[B][script]============================================================== [B][script] ===========================================================[B][script]===-->

<script>
/*===[B][import components address]==================*/
import AccountDialog from "@/components/dialog/AccountDialog";
import PartnerDialog from "@/components/dialog/PartnerDialog";
import AccountSlipDialog from "@/components/dialog/AccountSlipDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
/*===[E][import components address]==================*/
export default {
    props: {
        customHeight: {
            type: Number,
            default: 0
        },
    },
    /*===[B][components]===================*/
    components: {
        AccountDialog,
        PartnerDialog,
        AccountSlipDialog,
        AlertDialog,
    },
    /*===[B][data]=========================*/
    data: () =>
        ({
            actClick: "",
            actGrid: "",
            txtKOSTL: "",
            txtFUNC_AREA: "",
            txtKTEXT: "",
            lblTotal: "0",
            selCompany: "",
            cboCompany: [],
            selBizPlace: "",
            cboBizPlace: [],
            selAmountType: "",
            cboAmountType: [],
            selCcy: "",
            cboCcy: [],
            selLanguage: "",
            cboLanguage: [],
            selOption: "",
            cboOption: [],
            dtMonth: "",
            dtFrom: "",
            dtTo: "",
            txtAccountName: "",
            txtPartnerName: "",
            selPBCompany: "",
            cboBPCompany: [],
            selBPBizPlace: "",
            cboBPBizPlace: [],
            selSumPos: "%",
            currentSeq: null,
            seqArray: [],
            txtBookCcy: "",
            precision: "",
            rdType: "GENERAL_JOURNAL",
            selOptionAcc: "",
            cboOptionAcc: [],
            selReport: "",
            cboReport: [],
            txtAccountCode: "",
            txtAccountName: "",
            txtAccountPK: "",
            txtPartnerID: "",
            txtPartnerName: "",
            txtPartnerPK: "",
            rdListType: [],
            cboOptionCRDR: [],
            selOptionCRDR: "",
            selShowGrid: 'normal',
            CIRCULARS_info: null,
            flag_rpt: false,
            _tabIdx: "1",
            sheet: false,
            overlay: false,
            rdListTypeImages1: require("@/assets/images/accounting/daily_cash.png"),
            rdListTypeImages2: require("@/assets/images/accounting/expense_ledger.png"),
            rdListTypeImages3: require("@/assets/images/accounting/account_receivables.png"),
            rdListTypeImages4: require("@/assets/images/accounting/account_receivables.png"),
            rdListTypeImages5: require("@/assets/images/accounting/account_plyables.png"),
            rdListTypeImages6: require("@/assets/images/accounting/account_plyables.png"),
            selectedCard: false,
            selectedCardNm: ""
        }),
    /*===[B][created]======================*/
    async created() {
        console.clear();
        this.flag_rpt = true;
        this.getCommonCode("LIST_OPTION");

        setTimeout(() => {
            this.selectedCard = true
            this.selectedCardNm = "ACCOUNTING_BOOK"
            this.rdType = "ACCOUNTING_BOOK";
            this.setDefaultTab(500);
            setTimeout(() => {
                this.overlay = true;
                this.sheet = true;
            }, 510);
        }, 5000);
    },
    /*===[B][watch]========================*/
    watch: {
        overlay(val) {
            val && setTimeout(() => {
                this.overlay = false;
            }, 500)
        },
        selCompany(val) {
            if (val) {
                this.getCommonCode("BIZ_SEARCH");
            }
        },
        dtMonth(val) {
            if (val) {
                this.dtFrom = this._startMonth(val); // moment(this.dt_month, 'YYYYMM').startOf('month').format('YYYYMMDD');
                this.dtTo = this._endMonth(val); //moment(this.dt_month, 'YYYYMM').endOf('month').format('YYYYMMDD');
            }
        },
        selReport(val) {},
        rdType(val) {
            switch (val) {
                case "ACCOUNTING_BOOK":
                    this._tabIdx = "1";
                    break;
                case "GENERAL_JOURNAL":
                    this._tabIdx = "2";
                    break;
                case "SUMMARY_OF_RECEIVABLE":
                    this._tabIdx = "3";
                    break;
                case "DETAILED_RECEIVABLE":
                    this._tabIdx = "4";
                    break;
                case "SUMMARY_OF_PAYABLE":
                    this._tabIdx = "5";
                    break;
                case "DETAILED_ACCOUNT":
                    this._tabIdx = "6";
                    break;
            }
        },
        selOptionCRDR(val) {
            switch (this.rdType) {
                case "ACCOUNTING_BOOK":
                    this.$refs.grdAccBookData.reFresh();
                    break;
                case "GENERAL_JOURNAL":
                    this.$refs.grdGJData.setDataSource([]);
                    break;
                case "SUMMARY_OF_RECEIVABLE":
                    this.$refs.grdSORecData.reFresh();
                    break;
                case "DETAILED_RECEIVABLE":
                    this.$refs.grdDRecData.reFresh();
                    break;
                case "SUMMARY_OF_PAYABLE":
                    this.$refs.grdSOPayData.reFresh();
                    break;
                case "DETAILED_ACCOUNT":
                    this.$refs.grdDPayData.reFresh();
                    break;
            }
        },
        selShowGrid(val) {
            switch (this.rdType) {
                case "ACCOUNTING_BOOK":
                    // this.$refs.grdAccBookData.reFresh();
                    break;
                case "GENERAL_JOURNAL":
                    // this.$refs.grdGJData.setDataSource([]);
                    break;
                case "SUMMARY_OF_RECEIVABLE":
                    // this.$refs.grdSORecData.reFresh();
                    break;
                case "DETAILED_RECEIVABLE":
                    this.$refs.grdDRecData.setDataSource([]);
                    this.$refs.grdDRecData.reFresh();
                    break;
                case "SUMMARY_OF_PAYABLE":
                    // this.$refs.grdSOPayData.reFresh();
                    break;
                case "DETAILED_ACCOUNT":
                    this.$refs.grdDPayData.setDataSource([]);
                    this.$refs.grdDPayData.reFresh();
                    break;
            }
        },
        selAmountType(val) {
            if (val) {
                switch (this.rdType) {
                    case "ACCOUNTING_BOOK":
                        this.$refs.grdAccBookData.reFresh();
                        break;
                    case "GENERAL_JOURNAL":
                        this.$refs.grdGJData.reFresh();
                        break;
                    case "SUMMARY_OF_RECEIVABLE":
                        this.$refs.grdSORecData.reFresh();
                        break;
                    case "DETAILED_RECEIVABLE":
                        this.$refs.grdDRecData.reFresh();
                        break;
                    case "SUMMARY_OF_PAYABLE":
                        this.$refs.grdSOPayData.reFresh();
                        break;
                    case "DETAILED_ACCOUNT":
                        this.$refs.grdDPayData.reFresh();
                        break;
                }
            }
        }
    },
    /*===[B][computed]======================*/
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        initHeightP() {

            let _initHeightP = this.customHeight;
            if (_initHeightP == 0) {
                _initHeightP = this._calculateHeight(this.formContainerHeight, 95);
            }
            return _initHeightP
        },
        initHeight() {

            let _initHeight = this.customHeight;
            if (_initHeight == 0) {
                _initHeight = this._calculateHeight(this.formContainerHeight, 80);
            }
            return _initHeight
        },
        grdHeight() {
            return this.initHeight / 8 * 7;
        },
        grdAccBookProcSel() {
            const _grdAccBookProcSel = 'AC_SEL_6045220_AB_NOCACHE';
            return _grdAccBookProcSel;
        },
        grdAccBookParasSel() {
            const _grdAccBookParasSel = [this.selCompany, this.selBizPlace, this.dtFrom, this.dtTo, this.selOptionAcc, this.selOptionCRDR, this.txtAccountPK, this.txtPartnerPK, this.selOption];
            return _grdAccBookParasSel;
        },
        grdAccBookHeader() {
            var format_num = this.precision;
            var format_num2 = 2;
            let _grdAccBookHeader = [{
                    dataField: 'TR_DATE',
                    caption: this.$t('tr_date'),
                    allowEditing: false,
                    dataType: 'date',
                    width: 130
                }, {
                    dataField: 'VOUCHERNO',
                    caption: this.$t('voucherno'),
                    allowEditing: false,
                    width: 150
                },
                {
                    dataField: 'DESCRIPTION',
                    caption: this.$t('description'),
                    allowEditing: false,
                    width: '200'
                },
                {
                    dataField: 'DESCRIPTION_LOCAL',
                    caption: this.$t('description_local'),
                    allowEditing: false,
                    width: '200'
                },
                {
                    dataField: 'CODES_OF_ACC',
                    caption: this.$t('codes_of_acc'),
                    allowEditing: false,
                    width: 130
                },
                {
                    dataField: 'NAME_OF_ACC',
                    caption: this.$t('name_of_acc'),
                    allowEditing: false,
                    width: 200
                },
                {
                    dataField: 'ACC_CD',
                    caption: this.$t('acc_cd'),
                    allowEditing: false,
                    width: 130
                },
                {
                    dataField: 'ACC_NM',
                    caption: this.$t('acc_nm'),
                    allowEditing: false,
                    width: 200
                },
                {
                    dataField: 'DEBIT_AMT',
                    caption: this.$t('debit_amt'),
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: format_num,
                    width: '130'
                },
                {
                    dataField: 'CREDIT_AMT',
                    caption: this.$t('credit_amt'),
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: format_num,
                    width: '130'
                },
                {
                    dataField: 'DEBIT_BAL_AMT',
                    caption: this.$t('debit_bal_amt'),
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: format_num,
                    width: '130'
                },
                {
                    dataField: 'CREDIT_BAL_AMT',
                    caption: this.$t('credit_bal_amt'),
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: format_num,
                    width: '130'
                },
                {
                    dataField: 'DEBIT_FC_AMT',
                    caption: this.$t('debit_fc_amt'),
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: format_num2,
                    width: '130',
                    visible: (this.selAmountType == "BOOKS" ? false : true)
                }, {
                    dataField: 'CREDIT_FC_AMT',
                    caption: this.$t('credit_fc_amt'),
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: format_num2,
                    width: '130',
                    visible: (this.selAmountType == "BOOKS" ? false : true)
                }, {
                    dataField: 'DEBIT_FC_BAL_AMT',
                    caption: this.$t('debit_fc_bal_amt'),
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: format_num2,
                    width: '130',
                    visible: (this.selAmountType == "BOOKS" ? false : true)
                }, {
                    dataField: 'CREDIT_FC_BAL_AMT',
                    caption: this.$t('credit_fc_bal_amt'),
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: format_num2,
                    width: '130',
                    visible: (this.selAmountType == "BOOKS" ? false : true)
                }, {
                    dataField: 'SEQ',
                    caption: this.$t('seq'),
                    allowEditing: false,
                    width: '130'
                }, {
                    dataField: 'SERIAL_NO',
                    caption: this.$t('serial_no'),
                    allowEditing: false,
                    width: '130'
                }, {
                    dataField: 'INVOICE_NO',
                    caption: this.$t('invoice_no'),
                    allowEditing: false,
                    width: 'auto'
                }, {
                    dataField: 'INVOICE_DATE',
                    caption: this.$t('invoice_date'),
                    allowEditing: false,
                    width: '130',
                    dataType: "date"
                }, {
                    dataField: 'DEBIT_PARTNER',
                    caption: this.$t('debit_partner'),
                    allowEditing: false,
                    width: '200'
                }, {
                    dataField: 'CREDIT_PARTNER',
                    caption: this.$t('credit_partner'),
                    allowEditing: false,
                    width: '130'
                }, {
                    dataField: 'BANK_ID',
                    caption: this.$t('bank_id'),
                    allowEditing: false,
                    width: '130'
                }, {
                    dataField: 'TR_ENCLOSE',
                    caption: this.$t('tr_enclose'),
                    allowEditing: false,
                    width: '130'
                }, {
                    dataField: 'VAS_CODE',
                    caption: this.$t('vas_code'),
                    allowEditing: false,
                    width: '130',
                    // visible: (this.selOptionAcc == "IFRS-IAS" ? false : true)
                }, {
                    dataField: 'VAS_NAME',
                    caption: this.$t('vas_name'),
                    allowEditing: false,
                    width: '200',
                    // visible: (this.selOptionAcc == "IFRS-IAS" ? false : true)
                }, {
                    dataField: 'IFRS_CODE',
                    caption: this.$t('ifrs_code'),
                    allowEditing: false,
                    width: '130',
                    // visible: (this.selOptionAcc == "VAS-VAS" ? false : true)
                }, {
                    dataField: 'IFRS_NAME',
                    caption: this.$t('ifrs_name'),
                    allowEditing: false,
                    width: '200',
                    // visible: (this.selOptionAcc == "VAS-VAS" ? false : true)
                }, {
                    dataField: 'SUB_CODE',
                    caption: this.$t('sub_code'),
                    allowEditing: false,
                    width: '130',
                    // visible: (this.selOptionAcc == "IFRS-IAS" ? true : false)
                }, {
                    dataField: 'SUB_NAME',
                    caption: this.$t('sub_name'),
                    allowEditing: false,
                    width: '200',
                    // visible: (this.selOptionAcc == "IFRS-IAS" ? true : false)
                }
            ];
            // console.log('[vng-154/dvg] > file: 6045220.vue > line 415 > grdAccBookHeader > _grdAccBookHeader', _grdAccBookHeader);
            return _grdAccBookHeader;
        },
        grdGJProcSel() {
            const _grdGJProcSel = 'AC_SEL_6045220_GJ_NOCACHE';
            return _grdGJProcSel;
        },
        grdGJParasSel() {
            const _grdGJParasSel = [this.selCompany, this.selBizPlace, this.dtFrom, this.dtTo, this.selOptionAcc, this.txtAccountPK, this.txtPartnerPK, this.selOption, this.selOptionCRDR];
            return _grdGJParasSel;
        },
        grdGJHeader() {
            // PK, TR_DATE, VOUCHERNO, AC_CD, AC_NM, TR_AMTD, TR_AMTC, TR_BOOKD, TR_BOOKC, 
            // REMARK, REMARK2, DRCR_ORD, TR_STATUS, PARTNER_ID, PARTNER_LNAME, PL_CD, PL_NM, 
            // TCO_BUSPARTNER_PK, TAC_ABPL_PK
            let _grdGJHeaderType1 = [{
                    dataField: 'TR_DATE',
                    caption: this.$t('gl_date'),
                    dataType: "Date",
                    allowEditing: false,
                    width: '100'
                },
                {
                    dataField: 'VOUCHERNO',
                    caption: this.$t('voucher_no'),
                    allowEditing: false,
                    width: '100'
                },
                {
                    dataField: 'REMARK',
                    caption: this.$t('description'),
                    allowEditing: false,
                    width: '100'
                },
                {
                    dataField: 'REMARK2',
                    caption: this.$t('local_description'),
                    allowEditing: false,
                    width: '100'
                },
                {
                    dataField: 'AC_CD',
                    caption: this.$t('ac_code'),
                    allowEditing: false,
                    width: '100'
                },
                {
                    dataField: 'AC_NM',
                    caption: this.$t('ac_name'),
                    allowEditing: false,
                    width: '200'
                },
                {
                    dataField: 'TR_AMTD',
                    caption: this.$t('debit_amount_tr'),
                    allowEditing: false,
                    width: '130',
                    dataType: 'number',
                    formatFloat: 2,
                    visible: (this.selAmountType == "BOOKS" ? false : true)
                },
                {
                    dataField: 'TR_BOOKD',
                    caption: this.$t('debit_amount'),
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: this.precision,
                    width: '130'
                },
                {
                    dataField: 'TR_AMTC',
                    caption: this.$t('credit_amount_tr'),
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: 2,
                    width: '130',
                    visible: (this.selAmountType == "BOOKS" ? false : true)
                },
                {
                    dataField: 'TR_BOOKC',
                    caption: this.$t('credit_amount'),
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: this.precision,
                    width: '130'
                },
                {
                    dataField: 'PARTNER_ID',
                    caption: this.$t('partner_id'),
                    allowEditing: false,
                    width: '100'
                },
                {
                    dataField: 'PARTNER_LNAME',
                    caption: this.$t('partner_name'),
                    allowEditing: false,
                    width: '200'
                },
                {
                    dataField: 'PL_CD',
                    caption: this.$t('pl_code'),
                    allowEditing: false,
                    width: '100'
                },
                {
                    dataField: 'PL_NM',
                    caption: this.$t('pl_name'),
                    allowEditing: false,
                    width: '200'
                },
                {
                    dataField: 'PK',
                    caption: this.$t('seq'),
                    allowEditing: false,
                    width: '100'
                },
                {
                    dataField: 'SERIAL_NO',
                    caption: this.$t('serial_no'),
                    allowEditing: false,
                    width: '100'
                },
                {
                    dataField: 'INVOICE_DATE',
                    caption: this.$t('invoice_date'),
                    allowEditing: false,
                    width: '100'
                },
                {
                    dataField: 'INVOICE_NO',
                    caption: this.$t('invoice_no'),
                    allowEditing: false,
                    width: '100'
                },
                {
                    dataField: 'VAS_CODE',
                    caption: this.$t('vas_code'),
                    allowEditing: false,
                    width: '130',
                    // visible: (this.selOptionAcc == "IFRS-IAS" ? false : true)
                },
                {
                    dataField: 'VAS_NAME',
                    caption: this.$t('vas_name'),
                    allowEditing: false,
                    width: '200',
                    // visible: (this.selOptionAcc == "IFRS-IAS" ? false : true)
                },
                {
                    dataField: 'IFRS_CODE',
                    caption: this.$t('ifrs_code'),
                    allowEditing: false,
                    width: '130',
                    // visible: (this.selOptionAcc == "VAS-VAS" ? false : true)
                },
                {
                    dataField: 'IFRS_NAME',
                    caption: this.$t('ifrs_name'),
                    allowEditing: false,
                    width: '200',
                    // visible: (this.selOptionAcc == "VAS-VAS" ? false : true)
                },
                {
                    dataField: 'SUB_CODE',
                    caption: this.$t('sub_code'),
                    allowEditing: false,
                    width: '130',
                    // visible: (this.selOptionAcc == "IFRS-IAS" ? true : false)
                },
                {
                    dataField: 'SUB_NAME',
                    caption: this.$t('sub_name'),
                    allowEditing: false,
                    width: '200',
                    // visible: (this.selOptionAcc == "IFRS-IAS" ? true : false)
                },
                {
                    dataField: "AC_CODE_OFFSET",
                    caption: this.$t("ac_code_offset"),
                    allowEditing: false,
                    width: 100,
                },
                {
                    dataField: "AC_NM_OFFSET",
                    caption: this.$t("ac_nm_offset"),
                    allowEditing: false,
                    width: 200
                },
            ];
            // TR_DATE, VOUCHERNO, TR_DATE_NO, REMARK, REMARK2, SC, DR, CR, 
            // TR_BOOKAMT, PK, PARTNER_CD, PARTNER_NM, PL_CD, PL_NM, TR_AMT_C0, 
            // TR_AMT, TR_CCY, TR_RATE, INVOICE_NO, DECLARE_NO, DR_NAME, CR_NAME, 
            // INVOICE_DATE, DEBIT_BANK_ACC, CREDIT_BANK_ACC, DEBIT_PARTNER_CODE,
            // DEBIT_PARTNER_NAME, CREDIT_PARTNER_CODE, CREDIT_PARTNER_NAME, EXPENSE_TYPE, 
            // EXPENSE_NAME, LOC_ID, LOC_NM, LEDGER_ID, TCO_BUSPLACE_PK, CONTROL_ITEM
            let _grdGJHeaderType2 = [{
                    dataField: 'TR_DATE',
                    caption: this.$t('gl_date'),
                    allowEditing: false,
                    width: '100',
                    dataType: "Date"
                }, {
                    dataField: 'VOUCHERNO',
                    caption: this.$t('voucher_no'),
                    allowEditing: false,
                    width: '100'
                },
                {
                    dataField: 'REMARK',
                    caption: this.$t('description'),
                    allowEditing: false,
                    width: '100'
                },
                {
                    dataField: 'REMARK2',
                    caption: this.$t('local_description'),
                    allowEditing: false,
                    width: '100'
                },
                {
                    dataField: 'DR',
                    caption: this.$t('ac_code_dr'),
                    allowEditing: false,
                    width: '130'
                },
                {
                    dataField: 'DR_NAME',
                    caption: this.$t('ac_name_dr'),
                    allowEditing: false,
                    width: '130'
                },
                {
                    dataField: 'CR',
                    caption: this.$t('ac_code_cr'),
                    allowEditing: false,
                    width: '130'
                },
                {
                    dataField: 'CR_NAME',
                    caption: this.$t('ac_name_cr'),
                    allowEditing: false,
                    width: '130'
                },
                {
                    dataField: 'TR_AMT',
                    caption: this.$t('amount_tr'),
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: 2,
                    width: '130',
                    visible: (this.selAmountType == "BOOKS" ? false : true)
                },
                {
                    dataField: 'TR_BOOKAMT',
                    caption: this.$t('amount'),
                    allowEditing: false,
                    dataType: 'number',
                    formatFloat: 2,
                    width: '130'
                },
                {
                    dataField: 'PARTNER_CD',
                    caption: this.$t('partner_id'),
                    allowEditing: false,
                    width: '100'
                },
                {
                    dataField: 'PARTNER_NM',
                    caption: this.$t('partner_name'),
                    allowEditing: false,
                    width: '200'
                },
                {
                    dataField: 'PL_CD',
                    caption: this.$t('pl_code'),
                    allowEditing: false,
                    width: '100'
                },
                {
                    dataField: 'PL_NM',
                    caption: this.$t('pl_name'),
                    allowEditing: false,
                    width: '100'
                },
                {
                    dataField: 'PK',
                    caption: this.$t('seq'),
                    allowEditing: false,
                    width: '100'
                },
                {
                    dataField: 'SERIAL_NO',
                    caption: this.$t('serial_no'),
                    allowEditing: false,
                    width: '100'
                },
                {
                    dataField: 'INVOICE_DATE',
                    caption: this.$t('invoice_date'),
                    allowEditing: false,
                    width: '100'
                },
                {
                    dataField: 'INVOICE_NO',
                    caption: this.$t('invoice_no'),
                    allowEditing: false,
                    width: '100'
                },
                {
                    dataField: 'VAS_CODE',
                    caption: this.$t('vas_code'),
                    allowEditing: false,
                    width: '130',
                    // visible: (this.selOptionAcc == "IFRS-IAS" ? false : true)
                },
                {
                    dataField: 'VAS_NAME',
                    caption: this.$t('vas_name'),
                    allowEditing: false,
                    width: '200',
                    // visible: (this.selOptionAcc == "IFRS-IAS" ? false : true)
                },
                {
                    dataField: 'IFRS_CODE',
                    caption: this.$t('ifrs_code'),
                    allowEditing: false,
                    width: '130',
                    // visible: (this.selOptionAcc == "VAS-VAS" ? false : true)
                },
                {
                    dataField: 'IFRS_NAME',
                    caption: this.$t('ifrs_name'),
                    allowEditing: false,
                    width: '200',
                    // visible: (this.selOptionAcc == "VAS-VAS" ? false : true)
                },
                {
                    dataField: 'SUB_CODE',
                    caption: this.$t('sub_code'),
                    allowEditing: false,
                    width: '130',
                    // visible: (this.selOptionAcc == "IFRS-IAS" ? true : false)
                },
                {
                    dataField: 'SUB_NAME',
                    caption: this.$t('sub_name'),
                    allowEditing: false,
                    width: '200',
                    // visible: (this.selOptionAcc == "IFRS-IAS" ? true : false)
                },
                {
                    dataField: "AC_CODE_OFFSET",
                    caption: this.$t("ac_code_offset"),
                    allowEditing: false,
                    width: 100,
                },
                {
                    dataField: "AC_NM_OFFSET",
                    caption: this.$t("ac_nm_offset"),
                    allowEditing: false,
                    width: 200
                },
            ];
            // console.log('[vng-154/dvg] > file: 6045220.vue > line 396 > grdGJHeader > _grdGJHeader', _grdGJHeader);
            let _grdGJHeader = (this.selOptionCRDR == '1' ? _grdGJHeaderType1 : _grdGJHeaderType2);
            return _grdGJHeader;
        },
        grdSOPayProcSel() {
            const _grdSOPayProcSel = 'AC_SEL_6045220_SOPAY_NOCACHE';
            return _grdSOPayProcSel;
        },
        grdSOPayParasSel() {
            const _grdSOPayParasSel = [this.selCompany, this.selBizPlace, this.dtFrom, this.dtTo, this.selOptionAcc, this.selOptionCRDR, this.txtAccountPK, this.txtPartnerPK, this.selOption];
            return _grdSOPayParasSel;
        },
        grdSOPayHeader() {
            let _grdSOPayHeader = [{
                    dataField: "PARTNER_ID",
                    caption: this.$t("partner_id"),
                    width: '150',
                },
                {
                    dataField: "PARTNER_NAME",
                    caption: this.$t("partner_name"),
                    width: '200',
                },
                {
                    dataField: "AC_CD",
                    caption: this.$t("ac_code"),
                    width: '130',
                },
                {
                    dataField: "AC_NM",
                    caption: this.$t("ac_name"),
                    width: '200',
                }, {
                    dataField: "DR_OPEN",
                    caption: this.$t("debit_open"),
                    dataType: 'number',
                    formatFloat: this.precision,
                    summaryType: 'sum',
                    width: '130',
                },
                {
                    dataField: "CR_OPEN",
                    caption: this.$t("credit_open"),
                    dataType: 'number',
                    formatFloat: this.precision,
                    summaryType: 'sum',
                    width: '130',
                }, {
                    dataField: "DR_SUM",
                    caption: this.$t("debit_sum"),
                    dataType: 'number',
                    formatFloat: this.precision,
                    summaryType: 'sum',
                    width: '130',
                },
                {
                    dataField: "CR_SUM",
                    caption: this.$t("credit_sum"),
                    dataType: 'number',
                    formatFloat: this.precision,
                    summaryType: 'sum',
                    width: '130',
                }, {
                    dataField: "ACC_DR",
                    caption: this.$t("debit_accumulate"),
                    dataType: 'number',
                    formatFloat: this.precision,
                    summaryType: 'sum',
                    width: '130',
                },
                {
                    dataField: "ACC_CR",
                    caption: this.$t("credit_accumulate"),
                    dataType: 'number',
                    formatFloat: this.precision,
                    summaryType: 'sum',
                    width: '130',
                }, {
                    dataField: "DR_END",
                    caption: this.$t("debit_end"),
                    dataType: 'number',
                    formatFloat: this.precision,
                    summaryType: 'sum',
                    width: '130',
                },
                {
                    dataField: "CR_END",
                    caption: this.$t("credit_end"),
                    dataType: 'number',
                    formatFloat: this.precision,
                    summaryType: 'sum',
                    width: '130',
                }, {
                    dataField: "DR_OPEN_TR",
                    caption: this.$t("fc_debit_open"),
                    dataType: 'number',
                    formatFloat: 2,
                    summaryType: 'sum',
                    visible: (this.selAmountType == "BOOKS" ? false : true),
                    width: '130',
                },
                {
                    dataField: "CR_OPEN_TR",
                    caption: this.$t("fc_credit_open"),
                    dataType: 'number',
                    formatFloat: 2,
                    summaryType: 'sum',
                    visible: (this.selAmountType == "BOOKS" ? false : true),
                    width: '130',
                }, {
                    dataField: "DR_SUM_TR",
                    caption: this.$t("fc_debit_sum"),
                    dataType: 'number',
                    formatFloat: 2,
                    summaryType: 'sum',
                    visible: (this.selAmountType == "BOOKS" ? false : true),
                    width: '130',
                },
                {
                    dataField: "CR_SUM_TR",
                    caption: this.$t("fc_credit_sum"),
                    dataType: 'number',
                    formatFloat: 2,
                    summaryType: 'sum',
                    visible: (this.selAmountType == "BOOKS" ? false : true),
                    width: '130',
                }, {
                    dataField: "ACC_DR_TR",
                    caption: this.$t("fc_debit_accumulate"),
                    dataType: 'number',
                    formatFloat: 2,
                    summaryType: 'sum',
                    visible: (this.selAmountType == "BOOKS" ? false : true),
                    width: '130',
                },
                {
                    dataField: "ACC_CR_TR",
                    caption: this.$t("fc_credit_accumulate"),
                    dataType: 'number',
                    formatFloat: 2,
                    summaryType: 'sum',
                    visible: (this.selAmountType == "BOOKS" ? false : true),
                    width: '130',
                }, {
                    dataField: "DR_END_TR",
                    caption: this.$t("fc_debit_end"),
                    dataType: 'number',
                    formatFloat: 2,
                    summaryType: 'sum',
                    visible: (this.selAmountType == "BOOKS" ? false : true),
                    width: '130',
                },
                {
                    dataField: "CR_END_TR",
                    caption: this.$t("fc_credit_end"),
                    dataType: 'number',
                    formatFloat: 2,
                    summaryType: 'sum',
                    visible: (this.selAmountType == "BOOKS" ? false : true),
                    width: '130',
                },
                {
                    dataField: 'VAS_CODE',
                    caption: this.$t('vas_code'),
                    allowEditing: false,
                    width: '130',
                    // visible: (this.selOptionAcc == "IFRS-IAS" ? false : true)
                },
                {
                    dataField: 'VAS_NAME',
                    caption: this.$t('vas_name'),
                    allowEditing: false,
                    width: '200',
                    // visible: (this.selOptionAcc == "IFRS-IAS" ? false : true)
                },
                {
                    dataField: 'IFRS_CODE',
                    caption: this.$t('ifrs_code'),
                    allowEditing: false,
                    width: '130',
                    // visible: (this.selOptionAcc == "VAS-VAS" ? false : true)
                },
                {
                    dataField: 'IFRS_NAME',
                    caption: this.$t('ifrs_name'),
                    allowEditing: false,
                    width: '200',
                    // visible: (this.selOptionAcc == "VAS-VAS" ? false : true)
                },
                {
                    dataField: 'SUB_CODE',
                    caption: this.$t('sub_code'),
                    allowEditing: false,
                    width: '130',
                    // visible: (this.selOptionAcc == "IFRS-IAS" ? true : false)
                },
                {
                    dataField: 'SUB_NAME',
                    caption: this.$t('sub_name'),
                    allowEditing: false,
                    width: '200',
                    // visible: (this.selOptionAcc == "IFRS-IAS" ? true : false)
                }
            ];
            return _grdSOPayHeader;
        },
        grdDPayProcSel() {
            const _grdDPayProcSel = 'AC_SEL_6045220_DPAY_NOCACHE';
            return _grdDPayProcSel;
        },
        grdDPayParasSel() {
            const _grdDPayParasSel = [this.selCompany, this.selBizPlace, this.dtFrom, this.dtTo, this.selOptionAcc, this.selOptionCRDR, this.txtAccountPK, this.txtPartnerPK, this.selOption, this.selShowGrid];
            return _grdDPayParasSel;
        },
        grdDPayHeader() {
            let _grdDPayHeaderGroup = [{
                    dataField: "PARTNER_ID",
                    caption: this.$t("partner_id"),
                    width: '150',
                }, {
                    dataField: "PARTNER_NAME",
                    caption: this.$t("partner_name"),
                    width: '230',
                }, {
                    dataField: "DESCRIPTION_ENG",
                    caption: this.$t("foreign"),
                    width: '200',
                }, {
                    dataField: "DESCRIPTION_LOCAL",
                    caption: this.$t("local"),
                    width: '200',
                }, {
                    dataField: "STD_YMD",
                    caption: this.$t("trans_date"),
                    dataType: "date",
                    format: this.curLang.DATE_FORMAT,
                    width: '100',
                },
                {
                    dataField: "VOUCHER_NO",
                    caption: this.$t("voucher_no"),
                    width: '200',
                },
                {
                    dataField: "AC_CD",
                    caption: this.$t("code"),
                    width: '100',
                },
                {
                    dataField: "AC_NM",
                    caption: this.$t("name"),
                    width: '200',
                },
                {
                    dataField: "AC_CODE_OFFSET",
                    caption: this.$t("code_offset"),
                    width: '100',
                },
                {
                    dataField: "AC_NM_OFFSET",
                    caption: this.$t("name_offset"),
                    width: '200',
                },
                {
                    dataField: "CCY",
                    caption: this.$t("ccy"),
                    width: '80',
                },
                {
                    dataField: "EX_RATE",
                    caption: this.$t("ex_rate"),
                    dataType: 'number',
                    formatFloat: 2,
                    width: '100',
                },
                {
                    dataField: "BK_AMT_DR",
                    caption: this.$t("debit"),
                    dataType: 'number',
                    formatFloat: this.precision,
                    // summaryType: 'sum',
                    width: '130',
                }, {
                    dataField: "BK_AMT_CR",
                    caption: this.$t("credit"),
                    dataType: 'number',
                    formatFloat: this.precision,
                    // summaryType: 'sum',
                    width: '130',
                }, {
                    dataField: "END_DR_BAL",
                    caption: this.$t("end_dr_bal"),
                    dataType: 'number',
                    formatFloat: this.precision,
                    // summaryType: 'sum',
                    width: '130',
                }, {
                    dataField: "END_CR_BAL",
                    caption: this.$t("end_cr_bal"),
                    dataType: 'number',
                    formatFloat: this.precision,
                    // summaryType: 'sum',
                    width: '130',
                }, {
                    dataField: "TR_AMT_DR",
                    caption: this.$t("fc_debit"),
                    dataType: 'number',
                    formatFloat: 2,
                    // summaryType: 'sum',
                    visible: (this.selAmountType == "BOOKS" ? false : true),
                    width: '130',
                },
                {
                    dataField: "TR_AMT_CR",
                    caption: this.$t("fc_credit"),
                    dataType: 'number',
                    formatFloat: 2,
                    // summaryType: 'sum',
                    visible: (this.selAmountType == "BOOKS" ? false : true),
                    width: '130',
                }, {
                    dataField: "END_DR_TRBAL",
                    caption: this.$t("fc_end_dr_bal"),
                    dataType: 'number',
                    formatFloat: 2,
                    // summaryType: 'sum',
                    visible: (this.selAmountType == "BOOKS" ? false : true),
                    width: '130',
                }, {
                    dataField: "END_CR_TRBAL",
                    caption: this.$t("fc_end_cr_bal"),
                    dataType: 'number',
                    formatFloat: 2,
                    // summaryType: 'sum',
                    visible: (this.selAmountType == "BOOKS" ? false : true),
                    width: '130',
                }, {
                    dataField: "PK",
                    caption: this.$t("seq"),
                    width: '150',
                }, {
                    dataField: "SERIAL_NO",
                    caption: this.$t("serial_no"),
                    width: '100',
                }, {
                    dataField: "INVOICE_NO",
                    caption: this.$t("invoice_no"),
                    width: '150',
                }, {
                    dataField: "INVOICE_DATE",
                    caption: this.$t("invoice_date"),
                    width: '150',
                }, {
                    dataField: "DUE_DATE",
                    caption: this.$t("due_date"),
                    width: '150',
                }, {
                    dataField: "C_INVOICE_NO",
                    caption: this.$t("c_invoice_no"),
                    width: '150',
                }, {
                    dataField: "C_INVOICE_DATE",
                    caption: this.$t("c_invoice_date"),
                    width: '150',
                }, {
                    dataField: 'VAS_CODE',
                    caption: this.$t('vas_code'),
                    allowEditing: false,
                    width: '130',
                    // visible: (this.selOptionAcc == "IFRS-IAS" ? false : true)
                },
                {
                    dataField: 'VAS_NAME',
                    caption: this.$t('vas_name'),
                    allowEditing: false,
                    width: '200',
                    // visible: (this.selOptionAcc == "IFRS-IAS" ? false : true)
                }, {
                    dataField: 'IFRS_CODE',
                    caption: this.$t('ifrs_code'),
                    allowEditing: false,
                    width: '130',
                    // visible: (this.selOptionAcc == "VAS-VAS" ? false : true)
                }, {
                    dataField: 'IFRS_NAME',
                    caption: this.$t('ifrs_name'),
                    allowEditing: false,
                    width: '200',
                    // visible: (this.selOptionAcc == "VAS-VAS" ? false : true)
                }, {
                    dataField: 'SUB_CODE',
                    caption: this.$t('sub_code'),
                    allowEditing: false,
                    width: '130',
                    // visible: (this.selOptionAcc == "IFRS-IAS" ? true : false)
                }, {
                    dataField: 'SUB_NAME',
                    caption: this.$t('sub_name'),
                    allowEditing: false,
                    width: '200',
                    // visible: (this.selOptionAcc == "IFRS-IAS" ? true : false)
                }
            ];
            let _grdDPayHeaderNormal = [{
                    dataField: "STD_YMD",
                    caption: this.$t("trans_date"),
                    dataType: "date",
                    format: this.curLang.DATE_FORMAT,
                    width: '100',
                },
                {
                    dataField: "VOUCHER_NO",
                    caption: this.$t("voucher_no"),
                    width: '200',
                },
                {
                    dataField: "AC_CD",
                    caption: this.$t("code"),
                    width: '100',
                },
                {
                    dataField: "AC_NM",
                    caption: this.$t("name"),
                    width: '200',
                },
                {
                    dataField: "AC_CODE_OFFSET",
                    caption: this.$t("code_offset"),
                    width: '100',
                },
                {
                    dataField: "AC_NM_OFFSET",
                    caption: this.$t("name_offset"),
                    width: '200',
                },
                {
                    dataField: "CCY",
                    caption: this.$t("ccy"),
                    width: '80',
                },
                {
                    dataField: "OPEN_BAL",
                    caption: this.$t("open_bal"),
                    dataType: 'number',
                    formatFloat: this.precision,
                    // summaryType: 'sum',
                    width: '130',
                },
                {
                    dataField: "BK_AMT_DR",
                    caption: this.$t("debit"),
                    dataType: 'number',
                    formatFloat: this.precision,
                    // summaryType: 'sum',
                    width: '130',
                }, {
                    dataField: "BK_AMT_CR",
                    caption: this.$t("credit"),
                    dataType: 'number',
                    formatFloat: this.precision,
                    // summaryType: 'sum',
                    width: '130',
                }, {
                    dataField: "END_BAL",
                    caption: this.$t("end_bal"),
                    dataType: 'number',
                    formatFloat: this.precision,
                    // summaryType: 'sum',
                    width: '130',
                },
                {
                    dataField: "OPEN_TRBAL",
                    caption: this.$t("fc_open_bal"),
                    dataType: 'number',
                    formatFloat: 2,
                    // summaryType: 'sum',
                    visible: (this.selAmountType == "BOOKS" ? false : true),
                    width: '130',
                }, {
                    dataField: "TR_AMT_DR",
                    caption: this.$t("fc_debit"),
                    dataType: 'number',
                    formatFloat: 2,
                    // summaryType: 'sum',
                    visible: (this.selAmountType == "BOOKS" ? false : true),
                    width: '130',
                },
                {
                    dataField: "TR_AMT_CR",
                    caption: this.$t("fc_credit"),
                    dataType: 'number',
                    formatFloat: 2,
                    // summaryType: 'sum',
                    visible: (this.selAmountType == "BOOKS" ? false : true),
                    width: '130',
                }, {
                    dataField: "END_TRBAL",
                    caption: this.$t("fc_end_bal"),
                    dataType: 'number',
                    formatFloat: 2,
                    // summaryType: 'sum',
                    visible: (this.selAmountType == "BOOKS" ? false : true),
                    width: '130',
                }, {
                    dataField: "PK",
                    caption: this.$t("seq"),
                    width: '150',
                }, {
                    dataField: "PARTNER_ID",
                    caption: this.$t("partner_id"),
                    width: '150',
                }, {
                    dataField: "PARTNER_NAME",
                    caption: this.$t("partner_name"),
                    width: '230',
                }, {
                    dataField: "DESCRIPTION_ENG",
                    caption: this.$t("foreign"),
                    width: '200',
                }, {
                    dataField: "DESCRIPTION_LOCAL",
                    caption: this.$t("local"),
                    width: '200',
                }, {
                    dataField: "CTRL_ITEM",
                    caption: this.$t("control_item"),
                    width: '200',
                },
                {
                    dataField: 'VAS_CODE',
                    caption: this.$t('vas_code'),
                    allowEditing: false,
                    width: '130',
                    // visible: (this.selOptionAcc == "IFRS-IAS" ? false : true)
                },
                {
                    dataField: 'VAS_NAME',
                    caption: this.$t('vas_name'),
                    allowEditing: false,
                    width: '200',
                    // visible: (this.selOptionAcc == "IFRS-IAS" ? false : true)
                },
                {
                    dataField: 'IFRS_CODE',
                    caption: this.$t('ifrs_code'),
                    allowEditing: false,
                    width: '130',
                    // visible: (this.selOptionAcc == "VAS-VAS" ? false : true)
                },
                {
                    dataField: 'IFRS_NAME',
                    caption: this.$t('ifrs_name'),
                    allowEditing: false,
                    width: '200',
                    // visible: (this.selOptionAcc == "VAS-VAS" ? false : true)
                },
                {
                    dataField: 'SUB_CODE',
                    caption: this.$t('sub_code'),
                    allowEditing: false,
                    width: '130',
                    // visible: (this.selOptionAcc == "IFRS-IAS" ? true : false)
                },
                {
                    dataField: 'SUB_NAME',
                    caption: this.$t('sub_name'),
                    allowEditing: false,
                    width: '200',
                    // visible: (this.selOptionAcc == "IFRS-IAS" ? true : false)
                }
            ];
            let _grdDPayHeader = (this.selShowGrid == 'normal' ? _grdDPayHeaderNormal : _grdDPayHeaderGroup);
            return _grdDPayHeader;
        },
        grdSORecProcSel() {
            const _grdSORecProcSel = 'AC_SEL_6045220_SORECE_NOCACHE';
            return _grdSORecProcSel;
        },
        grdSORecParasSel() {
            const _grdSORecParasSel = [this.selCompany, this.selBizPlace, this.dtFrom, this.dtTo, this.selOptionAcc, this.selOptionCRDR, this.txtAccountPK, this.txtPartnerPK, this.selOption];
            return _grdSORecParasSel;
        },
        grdSORecHeader() {
            let _grdSORecHeader = [{
                    dataField: "PARTNER_ID",
                    caption: this.$t("partner_id"),
                    width: '150',
                },
                {
                    dataField: "PARTNER_NAME",
                    caption: this.$t("partner_name"),
                    width: '200',
                },
                {
                    dataField: "AC_CD",
                    caption: this.$t("ac_code"),
                    width: '130',
                },
                {
                    dataField: "AC_NM",
                    caption: this.$t("ac_name"),
                    width: '200',
                }, {
                    dataField: "DR_OPEN",
                    caption: this.$t("debit_open"),
                    dataType: 'number',
                    formatFloat: this.precision,
                    summaryType: 'sum',
                    width: '130',
                },
                {
                    dataField: "CR_OPEN",
                    caption: this.$t("credit_open"),
                    dataType: 'number',
                    formatFloat: this.precision,
                    summaryType: 'sum',
                    width: '130',
                }, {
                    dataField: "DR_SUM",
                    caption: this.$t("debit_sum"),
                    dataType: 'number',
                    formatFloat: this.precision,
                    summaryType: 'sum',
                    width: '130',
                },
                {
                    dataField: "CR_SUM",
                    caption: this.$t("credit_sum"),
                    dataType: 'number',
                    formatFloat: this.precision,
                    summaryType: 'sum',
                    width: '130',
                }, {
                    dataField: "ACC_DR",
                    caption: this.$t("debit_accumulate"),
                    dataType: 'number',
                    formatFloat: this.precision,
                    summaryType: 'sum',
                    width: '130',
                },
                {
                    dataField: "ACC_CR",
                    caption: this.$t("credit_accumulate"),
                    dataType: 'number',
                    formatFloat: this.precision,
                    summaryType: 'sum',
                    width: '130',
                }, {
                    dataField: "DR_END",
                    caption: this.$t("debit_end"),
                    dataType: 'number',
                    formatFloat: this.precision,
                    summaryType: 'sum',
                    width: '130',
                },
                {
                    dataField: "CR_END",
                    caption: this.$t("credit_end"),
                    dataType: 'number',
                    formatFloat: this.precision,
                    summaryType: 'sum',
                    width: '130',
                }, {
                    dataField: "DR_OPEN_TR",
                    caption: this.$t("fc_debit_open"),
                    dataType: 'number',
                    formatFloat: 2,
                    summaryType: 'sum',
                    visible: (this.selAmountType == "BOOKS" ? false : true),
                    width: '130',
                },
                {
                    dataField: "CR_OPEN_TR",
                    caption: this.$t("fc_credit_open"),
                    dataType: 'number',
                    formatFloat: 2,
                    summaryType: 'sum',
                    visible: (this.selAmountType == "BOOKS" ? false : true),
                    width: '130',
                }, {
                    dataField: "DR_SUM_TR",
                    caption: this.$t("fc_debit_sum"),
                    dataType: 'number',
                    formatFloat: 2,
                    summaryType: 'sum',
                    visible: (this.selAmountType == "BOOKS" ? false : true),
                    width: '130',
                },
                {
                    dataField: "CR_SUM_TR",
                    caption: this.$t("fc_credit_sum"),
                    dataType: 'number',
                    formatFloat: 2,
                    summaryType: 'sum',
                    visible: (this.selAmountType == "BOOKS" ? false : true),
                    width: '130',
                }, {
                    dataField: "ACC_DR_TR",
                    caption: this.$t("fc_debit_accumulate"),
                    dataType: 'number',
                    formatFloat: 2,
                    summaryType: 'sum',
                    visible: (this.selAmountType == "BOOKS" ? false : true),
                    width: '130',
                },
                {
                    dataField: "ACC_CR_TR",
                    caption: this.$t("fc_credit_accumulate"),
                    dataType: 'number',
                    formatFloat: 2,
                    summaryType: 'sum',
                    visible: (this.selAmountType == "BOOKS" ? false : true),
                    width: '130',
                }, {
                    dataField: "DR_END_TR",
                    caption: this.$t("fc_debit_end"),
                    dataType: 'number',
                    formatFloat: 2,
                    summaryType: 'sum',
                    visible: (this.selAmountType == "BOOKS" ? false : true),
                    width: '130',
                },
                {
                    dataField: "CR_END_TR",
                    caption: this.$t("fc_credit_end"),
                    dataType: 'number',
                    formatFloat: 2,
                    summaryType: 'sum',
                    visible: (this.selAmountType == "BOOKS" ? false : true),
                    width: '130',
                },
                {
                    dataField: 'VAS_CODE',
                    caption: this.$t('vas_code'),
                    allowEditing: false,
                    width: '130',
                    // visible: (this.selOptionAcc == "IFRS-IAS" ? false : true)
                },
                {
                    dataField: 'VAS_NAME',
                    caption: this.$t('vas_name'),
                    allowEditing: false,
                    width: '200',
                    // visible: (this.selOptionAcc == "IFRS-IAS" ? false : true)
                },
                {
                    dataField: 'IFRS_CODE',
                    caption: this.$t('ifrs_code'),
                    allowEditing: false,
                    width: '130',
                    // visible: (this.selOptionAcc == "VAS-VAS" ? false : true)
                },
                {
                    dataField: 'IFRS_NAME',
                    caption: this.$t('ifrs_name'),
                    allowEditing: false,
                    width: '200',
                    // visible: (this.selOptionAcc == "VAS-VAS" ? false : true)
                },
                {
                    dataField: 'SUB_CODE',
                    caption: this.$t('sub_code'),
                    allowEditing: false,
                    width: '130',
                    // visible: (this.selOptionAcc == "IFRS-IAS" ? true : false)
                },
                {
                    dataField: 'SUB_NAME',
                    caption: this.$t('sub_name'),
                    allowEditing: false,
                    width: '200',
                    // visible: (this.selOptionAcc == "IFRS-IAS" ? true : false)
                }
            ];
            return _grdSORecHeader;
        },
        grdDRecProcSel() {
            const _grdDRecProcSel = 'AC_SEL_6045220_DREC_NOCACHE';
            return _grdDRecProcSel;
        },
        grdDRecParasSel() {
            const _grdDRecParasSel = [this.selCompany, this.selBizPlace, this.dtFrom, this.dtTo, this.selOptionAcc, this.selOptionCRDR, this.txtAccountPK, this.txtPartnerPK, this.selOption, this.selShowGrid];
            return _grdDRecParasSel;
        },
        grdDRecHeader() {
            // TCO_BUSPARTNER_PK, PARTNER_ID, PARTNER_NAME, POST_DATE, STD_YMD, VOUCHER_NO,
            //  DESCRIPTION_ENG, DESCRIPTION_LOCAL, TAC_ABACCTCODE_PK, AC_CD, AC_NM, CCY, 
            //  EX_RATE, OPEN_TRBAL, TR_AMT_DR, TR_AMT_CR, END_TRBAL, OPEN_BAL, 
            //  BK_AMT_DR, BK_AMT_CR, END_BAL, PK, SERIAL_NO, INVOICE_NO, 
            //  INVOICE_DATE, DUE_DATE, C_INVOICE_NO, C_INVOICE_DATE, VAS_CODE, VAS_NAME, 
            //  IFRS_CODE, IFRS_NAME, SUB_CODE, SUB_NAME
            let _grdDRecHeaderNormal = [{
                    dataField: "STD_YMD",
                    caption: this.$t("trans_date"),
                    dataType: "date",
                    format: this.curLang.DATE_FORMAT,
                    width: '100',
                },
                {
                    dataField: "VOUCHER_NO",
                    caption: this.$t("voucher_no"),
                    width: '200',
                },
                {
                    dataField: "AC_CD",
                    caption: this.$t("code"),
                    width: '100',
                },
                {
                    dataField: "AC_NM",
                    caption: this.$t("name"),
                    width: '200',
                },
                {
                    dataField: "CCY",
                    caption: this.$t("ccy"),
                    width: '80',
                },
                {
                    dataField: "OPEN_BAL",
                    caption: this.$t("open_bal"),
                    dataType: 'number',
                    formatFloat: this.precision,
                    summaryType: 'sum',
                    width: '130',
                },
                {
                    dataField: "BK_AMT_DR",
                    caption: this.$t("debit"),
                    dataType: 'number',
                    formatFloat: this.precision,
                    summaryType: 'sum',
                    width: '130',
                }, {
                    dataField: "BK_AMT_CR",
                    caption: this.$t("credit"),
                    dataType: 'number',
                    formatFloat: this.precision,
                    summaryType: 'sum',
                    width: '130',
                }, {
                    dataField: "END_BAL",
                    caption: this.$t("end_bal"),
                    dataType: 'number',
                    formatFloat: this.precision,
                    // summaryType: 'sum',
                    width: '130',
                },
                {
                    dataField: "OPEN_TRBAL",
                    caption: this.$t("fc_open_bal"),
                    dataType: 'number',
                    formatFloat: 2,
                    // summaryType: 'sum',
                    visible: (this.selAmountType == "BOOKS" ? false : true),
                    width: '130',
                }, {
                    dataField: "TR_AMT_DR",
                    caption: this.$t("fc_debit"),
                    dataType: 'number',
                    formatFloat: 2,
                    // summaryType: 'sum',
                    visible: (this.selAmountType == "BOOKS" ? false : true),
                    width: '130',
                },
                {
                    dataField: "TR_AMT_CR",
                    caption: this.$t("fc_credit"),
                    dataType: 'number',
                    formatFloat: 2,
                    // summaryType: 'sum',
                    visible: (this.selAmountType == "BOOKS" ? false : true),
                    width: '130',
                }, {
                    dataField: "END_TRBAL",
                    caption: this.$t("fc_end_bal"),
                    dataType: 'number',
                    formatFloat: 2,
                    // summaryType: 'sum',
                    visible: (this.selAmountType == "BOOKS" ? false : true),
                    width: '130',
                }, {
                    dataField: "PK",
                    caption: this.$t("seq"),
                    width: '150',
                }, {
                    dataField: "PARTNER_ID",
                    caption: this.$t("partner_id"),
                    width: '150',
                }, {
                    dataField: "PARTNER_NAME",
                    caption: this.$t("partner_name"),
                    width: '230',
                }, {
                    dataField: "DESCRIPTION_ENG",
                    caption: this.$t("foreign"),
                    width: '200',
                }, {
                    dataField: "DESCRIPTION_LOCAL",
                    caption: this.$t("local"),
                    width: '200',
                }, {
                    dataField: "CTRL_ITEM",
                    caption: this.$t("control_item"),
                    width: '200',
                },
                {
                    dataField: 'VAS_CODE',
                    caption: this.$t('vas_code'),
                    allowEditing: false,
                    width: '130',
                    // visible: (this.selOptionAcc == "IFRS-IAS" ? false : true)
                },
                {
                    dataField: 'VAS_NAME',
                    caption: this.$t('vas_name'),
                    allowEditing: false,
                    width: '200',
                    // visible: (this.selOptionAcc == "IFRS-IAS" ? false : true)
                },
                {
                    dataField: 'IFRS_CODE',
                    caption: this.$t('ifrs_code'),
                    allowEditing: false,
                    width: '130',
                    // visible: (this.selOptionAcc == "VAS-VAS" ? false : true)
                },
                {
                    dataField: 'IFRS_NAME',
                    caption: this.$t('ifrs_name'),
                    allowEditing: false,
                    width: '200',
                    // visible: (this.selOptionAcc == "VAS-VAS" ? false : true)
                },
                {
                    dataField: 'SUB_CODE',
                    caption: this.$t('sub_code'),
                    allowEditing: false,
                    width: '130',
                    // visible: (this.selOptionAcc == "IFRS-IAS" ? true : false)
                },
                {
                    dataField: 'SUB_NAME',
                    caption: this.$t('sub_name'),
                    allowEditing: false,
                    width: '200',
                    // visible: (this.selOptionAcc == "IFRS-IAS" ? true : false)
                }
            ];
            let _grdDRecHeaderGroup = [{
                    dataField: "PARTNER_ID",
                    caption: this.$t("partner_id"),
                    width: '150',
                }, {
                    dataField: "PARTNER_NAME",
                    caption: this.$t("partner_name"),
                    width: '230',
                }, {
                    dataField: "DESCRIPTION_ENG",
                    caption: this.$t("foreign"),
                    width: '200',
                }, {
                    dataField: "DESCRIPTION_LOCAL",
                    caption: this.$t("local"),
                    width: '200',
                }, {
                    dataField: "STD_YMD",
                    caption: this.$t("trans_date"),
                    dataType: "date",
                    format: this.curLang.DATE_FORMAT,
                    width: '100',
                },
                {
                    dataField: "VOUCHER_NO",
                    caption: this.$t("voucher_no"),
                    width: '200',
                },
                {
                    dataField: "AC_CD",
                    caption: this.$t("code"),
                    width: '100',
                },
                {
                    dataField: "AC_NM",
                    caption: this.$t("name"),
                    width: '200',
                },
                {
                    dataField: "CCY",
                    caption: this.$t("ccy"),
                    width: '80',
                },
                {
                    dataField: "EX_RATE",
                    caption: this.$t("ex_rate"),
                    dataType: 'number',
                    formatFloat: 2,
                    width: '100',
                },
                {
                    dataField: "BK_AMT_DR",
                    caption: this.$t("debit"),
                    dataType: 'number',
                    formatFloat: this.precision,
                    // summaryType: 'sum',
                    width: '130',
                }, {
                    dataField: "BK_AMT_CR",
                    caption: this.$t("credit"),
                    dataType: 'number',
                    formatFloat: this.precision,
                    // summaryType: 'sum',
                    width: '130',
                }, {
                    dataField: "END_DR_BAL",
                    caption: this.$t("end_dr_bal"),
                    dataType: 'number',
                    formatFloat: this.precision,
                    // summaryType: 'sum',
                    width: '130',
                }, {
                    dataField: "END_CR_BAL",
                    caption: this.$t("end_cr_bal"),
                    dataType: 'number',
                    formatFloat: this.precision,
                    // summaryType: 'sum',
                    width: '130',
                }, {
                    dataField: "TR_AMT_DR",
                    caption: this.$t("fc_debit"),
                    dataType: 'number',
                    formatFloat: 2,
                    // summaryType: 'sum',
                    visible: (this.selAmountType == "BOOKS" ? false : true),
                    width: '130',
                },
                {
                    dataField: "TR_AMT_CR",
                    caption: this.$t("fc_credit"),
                    dataType: 'number',
                    formatFloat: 2,
                    // summaryType: 'sum',
                    visible: (this.selAmountType == "BOOKS" ? false : true),
                    width: '130',
                }, {
                    dataField: "END_DR_TRBAL",
                    caption: this.$t("fc_end_dr_bal"),
                    dataType: 'number',
                    formatFloat: 2,
                    // summaryType: 'sum',
                    visible: (this.selAmountType == "BOOKS" ? false : true),
                    width: '130',
                }, {
                    dataField: "END_CR_TRBAL",
                    caption: this.$t("fc_end_cr_bal"),
                    dataType: 'number',
                    formatFloat: 2,
                    // summaryType: 'sum',
                    visible: (this.selAmountType == "BOOKS" ? false : true),
                    width: '130',
                }, {
                    dataField: "PK",
                    caption: this.$t("seq"),
                    width: '150',
                }, {
                    dataField: "SERIAL_NO",
                    caption: this.$t("serial_no"),
                    width: '100',
                }, {
                    dataField: "INVOICE_NO",
                    caption: this.$t("invoice_no"),
                    width: '150',
                }, {
                    dataField: "INVOICE_DATE",
                    caption: this.$t("invoice_date"),
                    width: '150',
                }, {
                    dataField: "DUE_DATE",
                    caption: this.$t("due_date"),
                    width: '150',
                }, {
                    dataField: "C_INVOICE_NO",
                    caption: this.$t("c_invoice_no"),
                    width: '150',
                }, {
                    dataField: "C_INVOICE_DATE",
                    caption: this.$t("c_invoice_date"),
                    width: '150',
                }, {
                    dataField: 'VAS_CODE',
                    caption: this.$t('vas_code'),
                    allowEditing: false,
                    width: '130',
                    // visible: (this.selOptionAcc == "IFRS-IAS" ? false : true)
                },
                {
                    dataField: 'VAS_NAME',
                    caption: this.$t('vas_name'),
                    allowEditing: false,
                    width: '200',
                    // visible: (this.selOptionAcc == "IFRS-IAS" ? false : true)
                }, {
                    dataField: 'IFRS_CODE',
                    caption: this.$t('ifrs_code'),
                    allowEditing: false,
                    width: '130',
                    // visible: (this.selOptionAcc == "VAS-VAS" ? false : true)
                }, {
                    dataField: 'IFRS_NAME',
                    caption: this.$t('ifrs_name'),
                    allowEditing: false,
                    width: '200',
                    // visible: (this.selOptionAcc == "VAS-VAS" ? false : true)
                }, {
                    dataField: 'SUB_CODE',
                    caption: this.$t('sub_code'),
                    allowEditing: false,
                    width: '130',
                    // visible: (this.selOptionAcc == "IFRS-IAS" ? true : false)
                }, {
                    dataField: 'SUB_NAME',
                    caption: this.$t('sub_name'),
                    allowEditing: false,
                    width: '200',
                    // visible: (this.selOptionAcc == "IFRS-IAS" ? true : false)
                }
            ];
            let _grdDRecHeader = (this.selShowGrid == 'normal' ? _grdDRecHeaderNormal : _grdDRecHeaderGroup);
            return _grdDRecHeader;
        }
    },
    /*===[B][mounted]======================*/
    mounted() {
        //this.setDefaultTab(9000);
    },
    /*===[B][methods]======================*/
    methods: {
        /*===[B][initControl]==============*/
        initControl() {
            //this.getCommonCode("BIZ_SEARCH");
            this.getCommonCode("STATUS");
            this.getCommonCode("REPORT");
            this.getCommonCode("BOOK_INFO");
            this.getCommonCode("CCY");
            this.getCommonCode("LANGUAGE");
            this.getCommonCode("OPTION");
            this.getCommonCode("OPTIONACC");
            this.getCommonCode("AMOUNT_TYPE");
            this.getCommonCode("OPTIONCRDR");
            this.getCommonCode("CIRCULARS");
            this.flag_rpt = false;
        },
        onActiveCard(ptabVal, pselectedCard) {

            this.sheet = false;
            if (this.rdType == ptabVal) {
                if (this.selectedCard == pselectedCard) {
                    this.overlay = true;
                    this.sheet = false;
                    this.selectedCard = false;
                } else if (this.selectedCard != pselectedCard) {
                    this.overlay = true;
                    this.selectedCard = true
                    this.selectedCardNm = ptabVal
                    this.rdType = ptabVal;
                    this.sheet = true;
                }
            } else if (this.rdType != ptabVal) {
                this.selectedCard = true
                this.selectedCardNm = ptabVal
                this.rdType = ptabVal;
                this.setDefaultTab(500);
                setTimeout(() => {
                    this.overlay = true;
                    this.sheet = true;
                }, 510);
            }
        },
        setDefaultTab(tt = 500) {
            setTimeout(() => {
                this.selReport = "";
                this.txtAccountPK = '';
                this.txtAccountCode = '';
                this.txtAccountName = '';
                var lstData = this.cboReport;
                let _selReport1 = [];
                for (let i = 0; i < lstData.length; i++) {
                    let e = lstData[i];
                    let _val10 = e.VAL10 + '' + '0';
                    // console.log('[vng-154/dvg] > file: 6045220.vue:2139 > setTimeout > _val10:', _val10); 
                    // console.log('[vng-154/dvg] > file: 6045220.vue:2141 > setTimeout > this._tabIdx:', this._tabIdx);
                    if (_val10.search(this._tabIdx) > -1) {
                        _selReport1.push(e);
                        // console.log('[vng-154/dvg] > file: 6045220.vue > line 2019 > setTimeout > _selReport1', e);
                        break;
                    }
                }

                let _selReport2 = _selReport1.filter(x => x.DEF_YN == 'Y');
                var _data;
                if (_selReport2.length == 0) {
                    _data = _selReport1[0];
                } else {
                    _data = _selReport2[0];
                }
                // console.log('[vng-154/dvg] > file: 6045220.vue:2154 > setTimeout > _data:', _data);

                //  console.log('[vng-154/dvg] > file: 6045220.vue:2076 > setTimeout > _data', _data);
                if (_data == undefined || _data.CODE == undefined) {
                    return;
                }
                this.selReport = _data.CODE;
                if ((_data.VAL5 != null || _data.VAL5 != '') && (_data.TAC_ABACCTCODE_PK == undefined || _data.TAC_ABACCTCODE_PK == '' || _data.TAC_ABACCTCODE_PK == null)) {
                    this.getAccountCode(_data.VAL5);
                } else {
                    // console.log('[vng-154/dvg] > file: 6045220.vue > line 2028 > setTimeout > _data.TAC_ABACCTCODE_PK', _data.TAC_ABACCTCODE_PK);
                    if (_data.TAC_ABACCTCODE_PK == undefined || _data.TAC_ABACCTCODE_PK == '' || _data.TAC_ABACCTCODE_PK == null || _data.VAL5 == null || _data.VAL5 == 'null') {
                        this.txtAccountPK = '';
                        this.txtAccountCode = '';
                        this.txtAccountName = '';
                    } else {
                        this.txtAccountPK = _data.TAC_ABACCTCODE_PK;
                        this.txtAccountCode = _data.VAL5;
                        this.txtAccountName = _data.VAL5 + ' - ' + _data.VAL6;
                    }
                    this.cboReport.forEach(e => {
                        if (e.CODE == this.selReport && _data.TAC_ABACCTCODE_PK == undefined) {
                            e.TAC_ABACCTCODE_PK = '';
                        }
                    });
                }
            }, tt);
        },
        async getAccountCode(_p_Account_CD) {
            const dso = {
                type: "list",
                selpro: "SYS_SEL_ACCOUNT_CODE",
                para: [_p_Account_CD, this.dtMonth, '', '', '%']
            };
            const result = await this._dsoCall(dso, "select", false);
            if (result.length > 0) {
                this.txtAccountCode = result[0].AC_CD;
                this.txtAccountName = result[0].AC_CD + ' - ' + result[0].AC_NM;
                this.txtAccountPK = result[0].PK;
                this.cboReport.forEach(e => {
                    if (e.CODE == this.selReport) {
                        e.TAC_ABACCTCODE_PK = result[0].PK;
                    }
                });
            }
        },
        async getCommonCode(obj, type = '') {
            var Param = [];
            var dso = {};
            switch (obj) {
                case "COMPANY":
                    dso = {
                        type: "list",
                        selpro: "SYS_SEL_LIST_COMPANY_BY_USER",
                        para: [this.user.PK]
                    };
                    break;
                case "BIZ_SEARCH":
                    dso = {
                        type: "list",
                        selpro: "SYS_SEL_BIZ_PLACE_V2",
                        para: [this.selCompany, this.user.PK]
                    };
                    break;
                case "REPORT":
                    Param = "ACJS0270";
                    break;
                case "BOOK_INFO":
                    Param = "ACBG0040";
                    break;
                case "CCY":
                    Param = "ACAB0110";
                    break;
                case "LANGUAGE":
                    Param = "COAB0070";
                    break;
                case "OPTION":
                    // Param = ["ACJS0280", "ACJS0250"];
                    Param = "ACJS0250";
                    // this.cboOption = [{
                    //     CODE: 'TYPE1',
                    //     NAME: this.$t('type1')
                    // }, {
                    //     CODE: 'TYPE2',
                    //     NAME: this.$t('type2')
                    // }];
                    break;
                case "OPTIONCRDR":
                    Param = "ACJS0280";
                    break;
                case "OPTIONACC":
                    Param = "EACAB039";
                    break;
                case "AMOUNT_TYPE":
                    Param = "";
                    this.cboAmountType = [
                        /*{
                                                    CODE: "TRANS",
                                                    NAME: this.$t("transaction")
                                                },*/
                        {
                            CODE: "BOOKS",
                            NAME: this.$t("book")
                        },
                        {
                            CODE: "TRANS_BOOKS",
                            NAME: this.$t("trans_book")
                        }
                    ];
                    break;
                case "LIST_OPTION":
                    this.rdListType = [{
                            value: "ACCOUNTING_BOOK",
                            title: this.$t('1_accounting_book'),
                            content: this.$t('accounting_book'),
                            images: this.rdListTypeImages1
                        },
                        {
                            value: "GENERAL_JOURNAL",
                            title: this.$t('2_general_journal'),
                            content: this.$t('general_journal'),
                            images: this.rdListTypeImages2
                        },
                        {
                            value: "SUMMARY_OF_RECEIVABLE",
                            title: this.$t('3_summary_of_receivable'),
                            content: this.$t('receivable_master'),
                            images: this.rdListTypeImages3
                        }, {
                            value: "DETAILED_RECEIVABLE",
                            title: this.$t('4_detailed_receivable'),
                            content: this.$t('receivable_detail'),
                            images: this.rdListTypeImages4
                        },
                        {
                            value: "SUMMARY_OF_PAYABLE",
                            title: this.$t('5_summary_of_payable'),
                            content: this.$t('pay_master'),
                            images: this.rdListTypeImages5
                        },
                        {
                            value: "DETAILED_ACCOUNT",
                            title: this.$t('6_detailed_payable'),
                            content: this.$t('paid_detail'),
                            images: this.rdListTypeImages6
                        },
                    ];
                    this.getCommonCode("COMPANY");
                    break;
                case "CIRCULARS":
                    Param = "AC150001";
                    break;
            }
            var _type = (obj == "COMPANY" || obj == "BIZ_SEARCH") ? 'dso' : (obj == "AMOUNT_TYPE" || obj == "LIST_OPTION") ? '' /*: (obj == "OPTION") ? 'multi'*/ : 'com';
            const result = (_type == 'dso') ? await this._dsoCall(dso, "select", false, 'acntStyle') : (_type == 'com') ? await this._getCommonCode(Param, this.sel_Company) : (_type == 'multi') ? await this._getCommonCode2(Param, this.sel_Company) : [];
            if (result && result.length > 0) {
                switch (obj) {
                    case "COMPANY":
                        this.cboCompany = result;
                        this.selCompany = this.cboCompany[0].PK;
                        setTimeout(() => {
                            this.initControl();
                        }, 500);
                        break;
                    case "BIZ_SEARCH":
                        this.cboBizPlace = result;
                        if (this.cboBizPlace.length > 0) {
                            this.selBizPlace = this.cboBizPlace[0].PK
                        }
                        break;
                    case "REPORT":
                        this.cboReport = [...result];
                        //this.setDefaultTab(1000)
                        // var copy_report = [...result];
                        // copy_report = copy_report.filter(x => x.DESCRIPTION == "RB" || x.DESCRIPTION == "ALL" || x.DESCRIPTION == "R" || x.DESCRIPTION == "P" || x.DESCRIPTION == "PB")
                        // this.cboReportType = copy_report.sort(function (a, b) {
                        //     return b.ORD - a.ORD;
                        // });
                        break;
                    case "BOOK_INFO":
                        result.forEach(e => {
                            if (e.DEF_YN == "Y") {
                                this.txtBookCcy = e.CODE;
                                this.precision = e.VAL3;
                            }
                        });
                        break;
                    case "CCY":
                        this.cboCcy = [...result];
                        break;
                    case "LANGUAGE":
                        this.cboLanguage = [...result];
                        break;
                    case 'OPTIONACC':
                        this.cboOptionAcc = [...result];
                        break;
                    case 'OPTION':
                        this.cboOption = [...result];
                        break;
                    case 'OPTIONCRDR':
                        this.cboOptionCRDR = [...result];
                        break;
                    case 'CIRCULARS':
                        this.CIRCULARS_info = result[0].CODE;
                        break;

                }
            }
        },
        /*===[B][event click]==============*/
        async onClick(_action, _obj = "") {
            this.actClick = _action;
            switch (_action) {
                case 'SEARCH':
                    switch (this.rdType) {
                        case "ACCOUNTING_BOOK":
                            if (this.txtAccountPK == '') {
                                this.showNotification('info', 'warning', 'pls_select_account_code_first', 500);
                                return;
                            }
                            this.$refs.grdAccBookData.loadData();
                            break;
                        case "GENERAL_JOURNAL":
                            this.$refs.grdGJData.loadData();
                            break;
                        case "SUMMARY_OF_RECEIVABLE":
                            this.$refs.grdSORecData.loadData();
                            break;
                        case "DETAILED_RECEIVABLE":
                            this.$refs.grdDRecData.loadData();
                            break;
                        case "SUMMARY_OF_PAYABLE":
                            this.$refs.grdSOPayData.loadData();
                            break;
                        case "DETAILED_ACCOUNT":
                            this.$refs.grdDPayData.loadData();
                            break;
                    }
                    break;
                case 'EXCEL':
                    this.OnPrint();
                    break;
            }
        },
        openAccountDialog() {
            this.$refs.accountDialog.dialogIsShow = true;
        },
        mappingAccount(item) {
            this.txtAccountCode = item.AC_CD;
            this.txtAccountName = item.AC_CD + " - " + item.AC_NM;
            this.txtAccountPK = item.PK;
        },
        onClearACC() {
            this.txtAccountCode = '';
            this.txtAccountName = '';
            this.txtAccountPK = '';
        },
        openPartnerDialog() {
            this.$refs.partnerDialog.dialogIsShow = true;
        },
        mappingPartner(item) {
            this.txtPartnerID = item.PARTNER_ID;
            this.txtPartnerName = item.PARTNER_ID + " - " + item.PARTNER_NAME;
            this.txtPartnerPK = item.PK;
        },
        onClearPart() {
            this.txtPartnerID = '';
            this.txtPartnerName = '';
            this.txtPartnerPK = '';
        },
        selectInquiryRow({
            rowType,
            data
        }) {
            if (rowType === "data") {
                switch (this.rdType) {
                    case "ACCOUNTING_BOOK":
                        this.currentSeq = data.SEQ;
                        if (this.currentSeq == "" || this.currentSeq == undefined || this.currentSeq == null) {
                            return;
                        }
                        //this.seqArray = this.dataList.map(x => x.PK) 
                        this.seqArray = this.$refs.grdAccBookData.getDataSource().map(x => x.SEQ)
                        this.$refs.accountSlipDialog.dialogIsShow = true
                        break;
                    case "GENERAL_JOURNAL":
                        this.currentSeq = data.PK;
                        if (this.currentSeq == "" || this.currentSeq == undefined || this.currentSeq == null) {
                            return;
                        }
                        //this.seqArray = this.dataList.map(x => x.PK) 
                        this.seqArray = this.$refs.grdGJData.getDataSource().map(x => x.PK)
                        this.$refs.accountSlipDialog.dialogIsShow = true
                        break;
                    case "SUMMARY_OF_RECEIVABLE":

                        break;
                    case "DETAILED_RECEIVABLE":
                        this.currentSeq = data.PK;
                        if (this.currentSeq == "" || this.currentSeq == undefined || this.currentSeq == null) {
                            return;
                        }
                        //this.seqArray = this.dataList.map(x => x.PK) 
                        this.seqArray = this.$refs.grdDRecData.getDataSource().map(x => x.PK)
                        this.$refs.accountSlipDialog.dialogIsShow = true
                        break;
                    case "SUMMARY_OF_PAYABLE":

                        break;
                    case "DETAILED_ACCOUNT":
                        this.currentSeq = data.PK;
                        if (this.currentSeq == "" || this.currentSeq == undefined || this.currentSeq == null) {
                            return;
                        }
                        //this.seqArray = this.dataList.map(x => x.PK) 
                        this.seqArray = this.$refs.grdDPayData.getDataSource().map(x => x.PK)
                        this.$refs.accountSlipDialog.dialogIsShow = true
                        break;
                }
            }
        },
        onRowPrepared(e) {
            if (e.rowType == "data") {
                if (e.data.ORD != "1") {
                    e.rowElement.style.fontWeight = "bold";
                }

                if (e.data.ORD == "4") {
                    var prn_color = 'RED';
                    e.rowElement.style.color = prn_color;
                }

                if (e.data.ORD == "0") {
                    var prn_color = '#e6f2ff';
                    e.rowElement.style.backgroundColor = prn_color;
                    e.rowElement.style.color = '#0080ff';
                }
            }
        },
        async OnPrint() {
            this.flag_rpt = true;
            if (this.selReport == "") {
                this.showNotification("warning", this.$t("PLS_REGISTER_REPORT_ID_WITH_COMONCODE_ACJS0270"), "", 1000);
                this.flag_rpt = false;
                return;
            }

            var report_info = this.cboReport.find(x => x.CODE == this.selReport);
            // console.log('[vng-154/dvg] > file: 6045220.vue > line 2219 > OnPrint > report_info', report_info);
            var company_info = this.cboCompany.find(x => x.PK == this.selCompany);
            var BizPlace_info = this.cboBizPlace.find(x => x.PK == this.selBizPlace);
            if (this.txtAccountPK == '' && this._tabIdx != "2" && report_info.VAL10 != '2') {
                this.flag_rpt = false;
                this.showNotification("warning", this.$t("please_select_account_code"), "", 1000);
                return;
            }
            if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
                this.flag_rpt = false;
                var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "ACJS0270";
                // return this.showNotification("warning", this.$t("pls_register_report_id_with_comoncode_acjs0270"), "", 1000);
                this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
                this.flag_rpt = false;
                return;
            }
            var param = [{
                P_RPT_ID: report_info.VAL1,
                P_RPT_URL: report_info.VAL2,
                P_RPT_FILE: report_info.VAL3,
                P_RPT_TYPE: report_info.VAL4,
                P_COMP_ID: company_info.PARTNER_ID,
                P_COMP_NM: company_info.TEXT,
                P_COMP_TAX: company_info.TAX_CODE,
                P_COMP_ADD: company_info.ADDR1,
                P_COMPANY: this.selCompany,
                P_FR_DATE: this.dtFrom,
                P_FR_TO: this.dtTo,
                P_ACC_PK: this.txtAccountPK,
                P_PARTNER_PK: this.txtPartnerPK,
                P_STATUS: '2',
                P_VOUCHER_NO: '',
                P_SEQ: '',
                P_BOOK_CCY: this.txtBookCcy,
                P_VOUCHER_TYPE: 'ALL',
                P_CIRCULARS: this.CIRCULARS_info,
                P_LANG: this.selLanguage,
                P_DATE_NOW: this._CurrentYMD(),
                P_PL: '',
                P_DESCRIPTION: '',
                P_TITLE: report_info.FNAME,
                P_TCO_BUSPLACE_PK: this.selBizPlace,
                P_BIZ_ID: BizPlace_info.NAME,
                P_BIZ_NM: BizPlace_info.LOC_NM,
                P_BIZ_TAX: BizPlace_info.TAX_CD,
                P_BIZ_ADD: BizPlace_info.ADDR_NM1,
                P_POST_SUM: '',
                P_CCY: 'ALL',
                P_AMT_TYPE: this.selAmountType,
                P_ACC_CD: this.txtAccountCode,
                P_CUST_PK: this.txtPartnerPK,
                P_PARTNER_TYPE: '',
                P_OPTIONACC: this.selOptionAcc,
                P_COMBINE_YN: this.selOption,
                P_OPTION_CRDR: this.selOptionCRDR,
                P_SELSHOWGRID: this.selShowGrid,
                P_FORM_ID: '6045220'
            }];

            // if((report_info.CODE == "S31-DN2_sheet" || report_info.CODE == "S32-DN2_sheet") && this.txtAccountPK == '' ){
            //     this.flag_rpt = false;
            //         this.$refs.alertDialog.showAlert("error", "Error", "PLS_SELECT_ACCOUNT");
            //         return;
            // }

            var file_nm = report_info.VAL1 + "_" + report_info.NAME + "_" + this.user.USER_ID + ".xlsx";
            var url_path = "/report/" + report_info.VAL1 + "/" + report_info.VAL3;
            // console.log('[vng-154/dvg] > file: 6045220.vue > line 2383 > OnPrint > url_path', url_path);
            //alert(url_path+'tes');
            try {
                this.flag_rpt = true;
                const result = await this.$axios.$get(url_path, {
                    responseType: "blob",
                    params: {
                        para: param
                    }
                });
                if (result) {
                    this.flag_rpt = false;
                    this._ExcelSaveAs(result, file_nm);
                } else {
                    this.flag_rpt = false;
                    this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
                }
            } catch (e) {
                this.flag_rpt = false;
                this.showNotification("danger", e.message, "", 4000);
            }
        }
    }
};
</script>
<!--===[E][script]============================================================== [E][script] ===========================================================[E][script]===-->
<!--=================================================================
[Form info: 6045220 ]
[create][vng-154/dvg 2022.08.22 
*********************Modify info********************** 

****************************************************** 
=====================================================================-->
