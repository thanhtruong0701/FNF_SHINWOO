<template>
<v-container fluid class="pa-0">
    <v-row no-gutters>
        <v-col cols="12">
            <!-- Search Panel -->
            <v-row align="center" justify="center">
                <v-col cols="12">
                    <v-card outlined tile>
                        <v-container fluid class="pb-0">
                            <v-row dense align="center" justify="space-between">
                                <v-col cols="3">
                                    <BaseSelect outlined :label="$t('company')" v-model="selectedCompany" :lstData="companyList" item-text="TEXT" item-value="PK" @change="onChangeCompany"/>
                                </v-col>
                                <v-col cols="3" class="pb-2">
                                    <v-row dense align="center" justify="space-between">
                                        <v-col md="6" cols="12">
                                            <BaseSelect outlined :label="$t('status')" v-model="selStatus" :lstData="statusList" item-text="TEXT" item-value="VALUE" />
                                        </v-col>
                                        <v-col md="6" cols="12">
                                            <BaseInput outlined :label="$t('seq')" v-model="txtSeq" />
                                        </v-col>
                                    </v-row>
                                </v-col>
                                <v-col cols="3" class="pb-2">
                                    <v-row dense align="center" justify="space-between">
                                        <v-col md="6" cols="12">
                                            <BaseSelect outlined :label="$t('voucher_type')" v-model="selVoucherType" :lstData="voucherTypeList" item-text="NAME" item-value="CODE" :text_all="$t('all')" />
                                        </v-col>
                                        <v-col md="6" cols="12">
                                            <BaseInput outlined :label="$t('voucher_no')" v-model="txtVoucherNo" />
                                        </v-col>
                                    </v-row>
                                </v-col>
                                <v-col cols="3">
                                    <BaseInput outlined :label="$t('partner')" v-model="txtPartner" @dblClick="openPartnerDialog">
                                        <template v-slot:append>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="openPartnerDialog">mdi-window-restore</v-icon>
                                                </template>
                                                <span>{{ $t('show_partner') }}</span>
                                            </v-tooltip>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="txtPartnerPK = '', txtPartner = ''">mdi-eraser</v-icon>
                                                </template>
                                                <span>{{ $t('reset_partner') }}</span>
                                            </v-tooltip>
                                        </template>
                                    </BaseInput>
                                </v-col>
                            </v-row>
                            <v-row dense align="center" justify="space-between">
                                <v-col cols="2">
                                    <BaseSelect outlined :label="$t('biz_place')" v-model="lstBizPlace" :lstData="bizPlaceList" item-text="TEXT" item-value="PK" />
                                </v-col>
                                <v-col cols="1">
                                    <BaseDatePicker outlined v-model="month" month default :label="$t('month')"></BaseDatePicker>
                                </v-col>
                                <v-col cols="3">
                                    <v-row dense>
                                        <v-col md="6" cols="12">
                                            <BaseDatePicker outlined :label="$t('proposed_from')" v-model="proposedFrom" start />
                                        </v-col>
                                        <v-col md="6" cols="12">
                                            <BaseDatePicker outlined :label="$t('proposed_to')" v-model="proposedTo" start />
                                        </v-col>
                                    </v-row>
                                </v-col>
                                <v-col cols="3">
                                    <BaseInput outlined :label="$t('acc_code')" v-model="txtAccCode" @dblClick="openAccountDialog">
                                        <template v-slot:append>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="openAccountDialog">mdi-window-restore</v-icon>
                                                </template>
                                                <span>{{ $t('show_acc') }}</span>
                                            </v-tooltip>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="txtAccCodePK = '', txtAccCode = ''">mdi-eraser</v-icon>
                                                </template>
                                                <span>{{ $t('reset_acc') }}</span>
                                            </v-tooltip>
                                        </template>
                                    </BaseInput>
                                </v-col>
                                <v-col cols="3">
                                    <BaseInput outlined :label="$t('pl_unit')" v-model="txtPlUnit" @dblClick="openPlUnitDialog">
                                        <template v-slot:append>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="openPlUnitDialog">mdi-window-restore</v-icon>
                                                </template>
                                                <span>{{ $t('show_pl') }}</span>
                                            </v-tooltip>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="txtPlUnitPK = '', txtPlUnit = ''">mdi-eraser</v-icon>
                                                </template>
                                                <span>{{ $t('reset_pl') }}</span>
                                            </v-tooltip>
                                        </template>
                                    </BaseInput>
                                </v-col>
                            </v-row>
                            <v-row dense align="center" justify="space-between">
                                <v-col cols="3">
                                    <v-row dense>
                                        <v-col md="6" cols="12">
                                            <BaseSelect outlined :label="$t('amount')" v-model="selectedAmount" :lstData="amountList" item-text="NAME" item-value="CODE" @change="search" />
                                        </v-col>
                                        <v-col md="6" cols="12">
                                            <BaseInput outlined :label="$t('description')" v-model="txtDescription" />
                                        </v-col>
                                    </v-row>
                                </v-col>
                                <v-col cols="3">
                                    <v-row dense>
                                        <v-col md="6" cols="12">
                                            <BaseSelect outlined :label="$t('language')" v-model="selLang" :lstData="languageList" item-text="NAME" item-value="CODE" />
                                        </v-col>
                                        <v-col md="6" cols="12">
                                            <BaseSelect outlined :label="$t('option_drcr')" v-model="selOptionDRCR" :lstData="optionDRCRList" item-text="NAME" item-value="CODE" />
                                        </v-col>
                                    </v-row>
                                </v-col>
                                <v-col cols="3">
                                    <v-row dense>
                                        <v-col md="6" cols="12">
                                            <BaseSelect outlined :label="$t('circulars')" v-model="selCircular" :lstData="circularList" item-text="NAME" item-value="CODE" />
                                        </v-col>
                                        <v-col md="6" cols="12">
                                            <BaseSelect outlined :label="$t('close_yn')" v-model="selCloseYN" :lstData="closeYNList" item-text="NAME" item-value="CODE" />
                                        </v-col>
                                    </v-row>
                                </v-col>
                                <v-col cols="2">
                                    <BaseSelect outlined :label="$t('report_type')" v-model="selReportType" :lstData="reportTypeList" item-text="NAME" item-value="CODE" />
                                </v-col>
                                <v-col cols="1">
                                    <div class='d-flex'>
                                        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="search" />
                                        <BaseButton icon_type="excel" :btn_text="$t('excel')" :disabled="isProcessing" @onclick="onPrint" />
                                    </div>
                                </v-col>
                            </v-row>
                        </v-container>
                    </v-card>
                </v-col>
            </v-row>
            <!-- Tabs & Tab Contents -->
            <v-row no-gutters align="center" justify="start" class="mb-2">
                <v-col cols="12">
                    <!-- Tabs -->
                    <!-- <v-tabs background-color="#EEEEEE" class="mb-2" height="35" next-icon="mdi-arrow-right-bold-box-outline" prev-icon="mdi-arrow-left-bold-box-outline" :color="currentTheme" :show-arrows="$vuetify.breakpoint.xsOnly" v-model="tab">
                        <v-tab>{{ $t('daily_entry_inquiry') }}</v-tab>
                        <v-tab>{{ $t('daily_entry_inquiry_sum_by_txtSeq') }}</v-tab>
                    </v-tabs> -->
                    <!-- Tab Contents -->
                    <BaseTabs @tabchanged="On_change_Tab" ref="tabs">
                        <!-- <v-tabs-items v-model="tab" v-resize="onResize"> -->
                        <!-- <v-tab-item transition="fade-transition" reverse-transition="fade-transition"> -->
                        <BaseTab :name="$t('daily_entry_inquiry')">
                            <DataGridView ref="inquiryGrid" :header="inquiryHeaders" sel_procedure="AC_SEL_6030070_DAILY_INQUIRY" select_mode="Single" :filter_paras="[
                                this.selectedCompany, 
                                this.proposedFrom, 
                                this.proposedTo, 
                                this.txtAccCodePK, 
                                this.txtPartnerPK, 
                                this.txtPlUnitPK, 
                                this.selStatus, 
                                this.txtVoucherNo, 
                                this.txtSeq, 
                                this.txtDescription, 
                                this.selLang, 
                                this.selVoucherType,
                                this.selCloseYN,
                                this.selOptionDRCR,
                                this.lstBizPlace,
                                ]" :is_allow_paste="false" :max_height="limitHeight-50" @cellDblClick="selectInquiryRow" :filterRow="true" />
                            <!-- </v-tab-item> -->
                        </BaseTab>
                        <!-- <v-tab-item transition="fade-transition" reverse-transition="fade-transition"> -->
                        <BaseTab :name="$t('daily_entry_inquiry_sum_by_txtSeq')">
                            <DataGridView ref="inquirySumGrid" :header="inquirySumHeaders" sel_procedure="AC_SEL_6030070_D_INQUIRY_SUM" select_mode="Single" :filter_paras="[
                                this.selectedCompany, 
                                this.proposedFrom, 
                                this.proposedTo, 
                                this.selStatus, 
                                this.txtVoucherNo, 
                                this.txtSeq, 
                                this.selLang, 
                                this.selVoucherType,
                                this.selCloseYN,
                                this.selOptionDRCR,
                                this.lstBizPlace,
                                ]" :is_allow_paste="false" :max_height="limitHeight" @cellDblClick="selectInquirySumRow" :filterRow="true" />
                            <!-- </v-tab-item> -->
                        </BaseTab>
                        <!-- </v-tabs-items> -->
                    </BaseTabs>
                </v-col>
            </v-row>
        </v-col>
    </v-row>

    <account-dialog ref="accountDialog" @returnAccountInfo="handleReturnedAccount" :acc_type="sel_SumPos"></account-dialog>
    <partner-dialog ref="partnerDialog" @callBackData="handleReturnedPartner"></partner-dialog>
    <pl-unit-dialog ref="plUnitDialog" @returnPlUnitInfo="handleReturnedPlUnit"></pl-unit-dialog>
    <account-slip-dialog ref="accountSlipDialog" :seqArray="txtSeqArray" :currentSeq="currenttxtSeq" />
    <alert-dialog ref="alertDialog"></alert-dialog>
</v-container>
</template>

<script>
import moment from "moment";
export default {
    layout: 'default',
    middleware: 'user',

    components: {
        DatePicker: () => import("@/components/control/DatePicker"),
        AccountDialog: () => import("@/components/dialog/AccountDialog"),
        PartnerDialog: () => import("@/components/dialog/PartnerDialog"),
        PlUnitDialog: () => import("@/components/dialog/PlUnitDialog"),
        AccountSlipDialog: () => import("@/components/dialog/AccountSlipDialog"),
        AlertDialog: () => import("@/components/dialog/AlertDialog")
    },

    data: () => ({
        companyList: [],
        selectedCompany: null,
        txtAccCodePK: '',
        txtAccCode: '',
        txtVoucherNo: '',
        txtSeq: '',
        proposedFrom: '',
        proposedTo: '',
        txtPartnerPK: '',
        txtPartner: '',
        amountList: [],
        selectedAmount: '',
        languageList: [],
        selLang: '',
        optionDRCRList: [],
        selOptionDRCR: '',
        selStatus: '2',
        txtPlUnitPK: '',
        txtPlUnit: '',
        reportTypeList: [],
        selReportType: '',
        txtDescription: '',
        voucherTypeList: [],
        selVoucherType: '',
        circularList: [],
        selCircular: '',
        selCloseYN: '',
        closeYNList: [],

        //tab: null,
        tab_control: 0,
        inquiryList: [],
        totalDC: [],
        //totalDebit: 0,
        //totalCredit: 0,
        inquirySumList: [],
        txtSeqArray: [],
        currenttxtSeq: null,
        txtBookCCY: "",
        txtBookExRate: "",
        datetime: "",
        month: "",
        dateType: "month",
        bizPlaceList: [],
        lstBizPlace: "",
        sel_SumPos: "%",
        flag_rpt: false,
        inquiryHeaders : [],
        inquirySumHeaders : [],
    }),
    watch: {
        month(val) {
            if (val) {
                this.proposedFrom = val + "01";
                this.proposedTo = val + this._maxDateOfMonth(val);
            }
        },
        selectedAmount(val) {
            if(val)
                this.headers_inqHeader();
        }
    },
    async created() {
        this.getListCodes();
        await this.headers_inqHeader();
        await this.headers_sumHeader();
    },
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        limitHeight() {
            if (this.$vuetify.breakpoint.lgAndUp) {
                return this.windowHeight - 350
            }
            return this.windowHeight - 450
        },
        statusList() {
            return [{
                    VALUE: '3',
                    TEXT: this.$t('all')
                },
                {
                    VALUE: '1',
                    TEXT: this.$t('saved')
                },
                {
                    VALUE: '2',
                    TEXT: this.$t('confirmed')
                },
                {
                    VALUE: '0',
                    TEXT: this.$t('approved')
                }
            ]
        },

        // inquiryHeaders() {
        //     return [{
        //             dataField: "PK",
        //             caption: this.$t('seq')
        //         },
        //         {
        //             dataField: "TR_DATE",
        //             caption: this.$t('trans_date'),
        //             dataType: "date",
        //             format: this.curLang.DATE_FOMAT
        //         },
        //         {
        //             dataField: "VOUCHERNO",
        //             caption: this.$t('voucher_no')
        //         },
        //         {
        //             caption: this.$t('account'),
        //             alignment: 'center',
        //             columns: [{
        //                     dataField: "AC_CD",
        //                     caption: this.$t('code')
        //                 },
        //                 {
        //                     dataField: "AC_NM",
        //                     caption: this.$t('name')
        //                 }
        //             ]
        //         },
        //         {
        //             caption: this.$t('account_offset'),
        //             alignment: 'center',
        //             columns: [{
        //                     dataField: "AC_CD_OFFSET",
        //                     caption: this.$t('code')
        //                 },
        //                 {
        //                     dataField: "AC_NM_OFFSET",
        //                     caption: this.$t('name')
        //                 }
        //             ]
        //         },
        //         {
        //             caption: this.$t('trans_amt'),
        //             alignment: 'center',
        //             columns: [{
        //                     dataField: "TR_AMTD",
        //                     caption: this.$t('debit'),
        //                     dataType: "number",
        //                     formatFloat: this.txtBookCCY == 'VND' ? 0 : 2,
        //                     summaryType: "sum",
        //                 },
        //                 {
        //                     dataField: "TR_AMTC",
        //                     caption: this.$t('credit'),
        //                     dataType: "number",
        //                     formatFloat: this.txtBookCCY == 'VND' ? 0 : 2,
        //                     summaryType: "sum",
        //                 }
        //             ]
        //         },
        //         {
        //             caption: this.$t('books_amt'),
        //             alignment: 'center',
        //             columns: [{
        //                     dataField: "TR_BOOKD",
        //                     caption: this.$t('debit'),
        //                     dataType: "number",
        //                     formatFloat: this.txtBookCCY == 'VND' ? 0 : 2,
        //                     summaryType: "sum",
        //                 },
        //                 {
        //                     dataField: "TR_BOOKC",
        //                     caption: this.$t('credit'),
        //                     dataType: "number",
        //                     formatFloat: this.txtBookCCY == 'VND' ? 0 : 2,
        //                     summaryType: "sum",
        //                 }
        //             ]
        //         },
        //         {
        //             caption: this.$t('description'),
        //             alignment: 'center',
        //             columns: [{
        //                     dataField: "REMARK",
        //                     caption: this.$t('foreign')
        //                 },
        //                 {
        //                     dataField: "REMARK2",
        //                     caption: this.$t('local')
        //                 }
        //             ]
        //         },
        //         {
        //             caption: this.$t('partner'),
        //             alignment: 'center',
        //             columns: [{
        //                     dataField: "PARTNER_ID",
        //                     caption: this.$t('code')
        //                 },
        //                 {
        //                     dataField: "PARTNER_LNAME",
        //                     caption: this.$t('name')
        //                 }
        //             ]
        //         },
        //         {
        //             caption: this.$t('partner_offset'),
        //             alignment: 'center',
        //             columns: [{
        //                     dataField: "PARTNER_ID_OFFSET",
        //                     caption: this.$t('code')
        //                 },
        //                 {
        //                     dataField: "PARTNER_NM_OFFSET",
        //                     caption: this.$t('name')
        //                 }
        //             ]
        //         },
        //         {
        //             caption: this.$t('pl_center'),
        //             alignment: 'center',
        //             columns: [{
        //                     dataField: "PL_CD",
        //                     caption: this.$t('code')
        //                 },
        //                 {
        //                     dataField: "PL_NM",
        //                     caption: this.$t('name')
        //                 }
        //             ]
        //         },
        //         {
        //             dataField: "VOUCHERNO_RVS",
        //             caption: this.$t('voucher_no_ref'),
        //         },
        //         // {
        //         //   caption: this.$t('employee'), alignment: 'center',
        //         //   columns: [
        //         //     { dataField: "EMPLOYEE_ID", caption: this.$t('code') },
        //         //     { dataField: "EMPLOYEE_LNM", caption: this.$t('name') }
        //         //   ]
        //         // },
        //     ]
        // },
        // inquirySumHeaders() {
        //     return [{
        //             dataField: "PK",
        //             caption: this.$t('txtSeq')
        //         },
        //         {
        //             dataField: "TR_DATE",
        //             caption: this.$t('trans_date'),
        //             dataType: "date",
        //             format: this.curLang.DATE_FOMAT
        //         },
        //         {
        //             dataField: "VOUCHERNO",
        //             caption: this.$t('voucher_no')
        //         },
        //         {
        //             dataField: "TR_BOOKD",
        //             caption: this.$t('total_books_amt_credit'),
        //             dataType: "number",
        //             formatFloat: this.txtBookCCY == 'VND' ? 0 : 2,
        //             summaryType: "sum",
        //         },
        //         {
        //             dataField: "TR_BOOKC",
        //             caption: this.$t('total_books_amt_debit'),
        //             dataType: "number",
        //             formatFloat: this.txtBookCCY == 'VND' ? 0 : 2,
        //             summaryType: "sum",
        //         },
        //         {
        //             dataField: "DIFF",
        //             caption: this.$t('diff_amt'),
        //             dataType: "number",
        //             formatFloat: this.txtBookCCY == 'VND' ? 0 : 2,
        //             summaryType: "sum",
        //         }
        //     ]
        // }
    },
    methods: {
        async getListCodes() {
            const dso_company_list = {
                type: 'list',
                selpro: 'SYS_SEL_LIST_COMPANY_ALL',
                para: [this.user.PK]
            }
            this.companyList = await this._dsoCall(dso_company_list, 'select', false)
            this.selectedCompany = this.companyList[0].PK
            const parentCodes = ["ACBG0170", //result_amountList
                "COAB0070", //languageList
                "EACBK005", //reportTypeList
                "ACBG0130", //voucherTypeList
                "AC150001", //circularList
                "ACBG0040", //txtBookCCY
            ]
            const results = await this._getCommonCode2(parentCodes, this.user.TCO_COMPANY_PK)
            if (results.length) {
                //this.amountList = results[0];
                const result_amountList = await this._getCommonCode('ACBG0170', '');
                this.amountList = result_amountList;
                this.selectedAmount = this.amountList[0].CODE;
                // this.languageList = results[1];
                const result_languageList = await this._getCommonCode('COAB0070', '');
                this.languageList = result_languageList;
                this.selLang = this.curLang.CODE; //this.languageList[0].CODE

                //EACBK005 [4]
                //this.reportTypeList = results[2]
                const result_reportTypeList = await this._getCommonCode('EACBK005', '');
                this.reportTypeList = result_reportTypeList;
                if (this.reportTypeList.length > 0) {
                    this.reportTypeList.forEach((e) => {
                        if (e.DEF_YN == "Y") {
                            this.selReportType = e.CODE;
                        }
                    });
                }
                //this.circularList = results[4]
                //this.selCircular = this.circularList[0].CODE;
                //AC150001 [4]
                const result_circularList = await this._getCommonCode('AC150001', '');
                this.circularList = result_circularList;
                this.circularList.forEach((e) => {
                    if (e.DEF_YN == "Y") {
                        this.selCircular = e.CODE;
                    }
                });
                const result_voucherTypeList = await this._getCommonCode('ACBG0130', '');
                this.voucherTypeList = result_voucherTypeList;
            }
            //ACBG0040 [5]
            const result_bookccy = results[5];
            result_bookccy.forEach(e => {
                if (e.DEF_YN == "Y") {
                    this.txtBookCCY = e.CODE;
                    //seft.precision = e.VAL3;
                }
            });
            this.txtBookExRate = await this._getExchangeRate(
                this.to_date,
                this.selectedCompany,
                this.txtBookCCY
            );
            this.datetime = moment().format("DDMMYYYY") // Date.now();
            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_V2',
                para: [this.selectedCompany, this.user.PK]
            }
            this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
            if (this.bizPlaceList.length > 0) {
                this.lstBizPlace = this.bizPlaceList[0].PK;
            }
            //ACJS0240 
            const result_closeYNList = await this._getCommonCode('ACJS0240', '');
            this.closeYNList = result_closeYNList;

            //ACJS0280 [6]
            const result_optionDRCR = await this._getCommonCode('ACJS0280', '');
            this.optionDRCRList = result_optionDRCR;

        },
        On_change_Tab(val) {
            this.tab_control = this.$refs.tabs.getActiveTabIndex();
        },
        async search() {
            if (this.tab_control === 0) {
                this.$refs.inquiryGrid.loadData();
            } else {
                this.$refs.inquirySumGrid.loadData();
            }
        },
        async onPrint() {
            this.flag_rpt = true;
            var report_info = this.reportTypeList.find(x => x.CODE == this.selReportType);
            var company_info = this.companyList.find(x => x.PK == this.selectedCompany);
            var BizPlace_info = this.bizPlaceList.find(x => x.PK == this.lstBizPlace);
            if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
                this.flag_rpt = false;
                var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "EACBK005";
                this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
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
                P_COMPANY: this.selectedCompany,
                P_FR_DATE: this.proposedFrom,
                P_FR_TO: this.proposedTo,
                P_ACC_PK: this.txtAccCodePK,
                P_PARTNER_PK: this.txtPartnerPK,
                P_STATUS: this.selStatus,
                P_VOUCHER_NO: this.txtVoucherNo,
                P_SEQ: this.txtSeq,
                P_BOOK_CCY: this.txtBookCCY,
                P_VOUCHER_TYPE: this.selVoucherType,
                P_CIRCULARS: this.selCircular,
                P_LANG: this.selLang,
                P_DATE_NOW: this.datetime,
                P_PL: this.txtPlUnitPK,
                P_DESCRIPTION: this.txtDescription,
                P_TITLE: this.selReportType,
                P_TITLE: report_info.FNAME,
                P_TCO_BUSPLACE_PK: this.lstBizPlace,
                P_BIZ_ID: BizPlace_info.NAME,
                P_BIZ_NM: BizPlace_info.LOC_NM,
                P_BIZ_TAX: BizPlace_info.TAX_CD,
                P_BIZ_ADD: BizPlace_info.ADDR_NM1
            }];
            var file_nm = report_info.VAL1 + "_" + report_info.NAME + "_" + this.user.USER_ID + ".xlsx";
            var url_path = "/report/" + report_info.VAL1 + "/" + report_info.VAL3;

            try {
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
                this.showNotification("danger", e.message, "", 4000);
            }
        },
        async onChangeCompany() {
            this.bizPlaceList = [];
            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_v2',
                para: [this.selectedCompany, this.user.PK]
            }
            this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
            if (this.bizPlaceList.length > 0) {
                this.lstBizPlace = this.bizPlaceList[0].PK;
            }
            this.search();
        },
        openAccountDialog() {
            this.$refs.accountDialog.dialogIsShow = true;
        },
        handleReturnedAccount(data) {
            this.txtAccCodePK = data.PK
            this.txtAccCode = `${data.AC_CD} - ${data.AC_NM}`
        },
        openPartnerDialog() {
            this.$refs.partnerDialog.dialogIsShow = true;
        },
        handleReturnedPartner(data) {
            this.txtPartnerPK = data.PK
            this.txtPartner = `${data.txtPartner_ID} - ${data.txtPartner_NAME}`
        },
        openPlUnitDialog() {
            this.$refs.plUnitDialog.dialogIsShow = true;
        },
        handleReturnedPlUnit(data) {
            this.txtPlUnitPK = data.PK
            this.txtPlUnit = `${data.PL_CD} - ${data.PL_NM}`
        },

        selectInquiryRow({
            rowType,
            data
        }) {
            if (rowType === "data") {
                this.currenttxtSeq = data.PK
                this.txtSeqArray = this.$refs.inquiryGrid.getDataSource().map(x => x.PK)
                //this.txtSeqArray = this.inquiryList.map(x => x.PK)
                this.$refs.accountSlipDialog.dialogIsShow = true
            }
        },

        selectInquirySumRow({
            rowType,
            data
        }) {
            if (rowType === "data") {
                this.currenttxtSeq = data.PK
                this.txtSeqArray = this.inquirySumList.map(x => x.PK)
                this.$refs.accountSlipDialog.dialogIsShow = true
            }
        },
        async headers_inqHeader() {
            const self = this;
            this.inquiryHeaders = [
            {
                    dataField: "PK",
                    caption: this.$t("seq")
                },
                {
                    dataField: "TR_DATE",
                    caption: this.$t("trans_date"),
                    dataType: "date",
                    format: this.curLang.DATE_FOMAT
                },
                {
                    dataField: "VOUCHERNO",
                    caption: this.$t("voucher_no")
                },
                {
                    caption: this.$t("account"),
                    alignment: "center",
                    columns: [{
                            dataField: "AC_CD",
                            caption: this.$t("code")
                        },
                        {
                            dataField: "AC_NM",
                            caption: this.$t("name")
                        }
                    ]
                },
                {
                    caption: this.$t("account_offset"),
                    alignment: "center",
                    columns: [{
                            dataField: "AC_CD_OFFSET",
                            caption: this.$t("code")
                        },
                        {
                            dataField: "AC_NM_OFFSET",
                            caption: this.$t("name")
                        }
                    ]
                },
                {
                    caption: this.$t("trans_amt"),
                    alignment: "center",
                    visible: (self.selectedAmount == "2" ? false : true),
                    columns: [{
                            dataField: "TR_AMTD",
                            caption: this.$t("debit"),
                            dataType: "number",
                            formatFloat: this.txtBookCCY == "VND" ? 0 : 2,
                            summaryType: "sum",
                        },
                        {
                            dataField: "TR_AMTC",
                            caption: this.$t("credit"),
                            dataType: "number",
                            formatFloat: this.txtBookCCY == "VND" ? 0 : 2,
                            summaryType: "sum",
                        }
                    ]
                },
                {
                    caption: this.$t("books_amt"),
                    alignment: "center",
                    visible: (self.selectedAmount == "3" ? false : true),
                    columns: [{
                            dataField: "TR_BOOKD",
                            caption: this.$t("debit"),
                            dataType: "number",
                            formatFloat: this.txtBookCCY == "VND" ? 0 : 2,
                            summaryType: "sum",
                        },
                        {
                            dataField: "TR_BOOKC",
                            caption: this.$t("credit"),
                            dataType: "number",
                            formatFloat: this.txtBookCCY == "VND" ? 0 : 2,
                            summaryType: "sum",
                        }
                    ]
                },
                {
                    caption: this.$t("description"),
                    alignment: "center",
                    columns: [{
                            dataField: "REMARK",
                            caption: this.$t("foreign")
                        },
                        {
                            dataField: "REMARK2",
                            caption: this.$t("local")
                        }
                    ]
                },
                {
                    caption: this.$t("partner"),
                    alignment: "center",
                    columns: [{
                            dataField: "PARTNER_ID",
                            caption: this.$t("code")
                        },
                        {
                            dataField: "PARTNER_LNAME",
                            caption: this.$t("name")
                        }
                    ]
                },
                {
                    caption: this.$t("partner_offset"),
                    alignment: "center",
                    columns: [{
                            dataField: "PARTNER_ID_OFFSET",
                            caption: this.$t("code")
                        },
                        {
                            dataField: "PARTNER_NM_OFFSET",
                            caption: this.$t("name")
                        }
                    ]
                },
                {
                    caption: this.$t("pl_center"),
                    alignment: "center",
                    columns: [{
                            dataField: "PL_CD",
                            caption: this.$t("code")
                        },
                        {
                            dataField: "PL_NM",
                            caption: this.$t("name")
                        }
                    ]
                },
                {
                    dataField: "VOUCHERNO_RVS",
                    caption: this.$t("voucher_no_ref"),
                },
                // {
                //   caption: this.$t("employee"), alignment: "center",
                //   columns: [
                //     { dataField: "EMPLOYEE_ID", caption: this.$t("code") },
                //     { dataField: "EMPLOYEE_LNM", caption: this.$t("name") }
                //   ]
                // },
            ];
        },
        
        async headers_sumHeader() {
            const self = this;
            this.inquirySumHeaders = [
                {
                    dataField: "PK",
                    caption: this.$t("txtSeq")
                },
                {
                    dataField: "TR_DATE",
                    caption: this.$t("trans_date"),
                    dataType: "date",
                    format: this.curLang.DATE_FOMAT
                },
                {
                    dataField: "VOUCHERNO",
                    caption: this.$t("voucher_no")
                },
                {
                    dataField: "TR_BOOKD",
                    caption: this.$t("total_books_amt_credit"),
                    dataType: "number",
                    formatFloat: this.txtBookCCY == "VND" ? 0 : 2,
                    summaryType: "sum",
                },
                {
                    dataField: "TR_BOOKC",
                    caption: this.$t("total_books_amt_debit"),
                    dataType: "number",
                    formatFloat: this.txtBookCCY == "VND" ? 0 : 2,
                    summaryType: "sum",
                },
                {
                    dataField: "DIFF",
                    caption: this.$t("diff_amt"),
                    dataType: "number",
                    formatFloat: this.txtBookCCY == "VND" ? 0 : 2,
                    summaryType: "sum",
                }
            ];
        },
    }
}
</script>
