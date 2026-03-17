<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
 <<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <v-row dense class="pa-1">
        <v-col v-show="show_left" :cols="cols_left">
            <v-row dense>
                <v-col cols="12">
                    <v-card>
                        <v-row dense class="pa-1">
                            <v-col cols="9">
                                <BaseSelect :label="$t('company')" v-model="sel_Company" :lstData="cbo_Company" item-text="TEXT" item-value="PK" acntoutline />
                            </v-col>
                            <v-spacer />
                            <v-col cols="3">
                                <div class='d-flex'>
                                    <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="OnClick('LEFT_SEARCH')" />
                                </div>
                            </v-col>
                        </v-row>
                        <v-row dense class='pl-1 pr-1'>
                            <v-col cols="9">
                                <BaseSelect :label="$t('biz_place')" v-model="sel_BizPlace" :lstData="cbo_BizPlace" item-text="TEXT" item-value="PK" acntoutline />
                            </v-col>
                            <v-col cols="3">
                                <BaseInput :label="$t('seq')" v-model="txt_Seq" @keyPressEnter="OnClick('LEFT_SEARCH')" acntoutline />
                            </v-col>
                        </v-row>
                        <v-row dense class='pl-1 pr-1'>
                            <v-col cols="4">
                                <BaseDatePicker start :label="$t('from')" v-model="dt_FromDate" acntoutline />
                            </v-col>
                            <v-col cols="4">
                                <BaseDatePicker default :label="$t('to')" v-model="dt_ToDate" acntoutline />
                            </v-col>
                            <v-col cols="4">
                                <BaseInput :label="$t('crt_by')" v-model="txt_SearchByUser" @keyPressEnter="OnClick('LEFT_SEARCH')" acntoutline />
                            </v-col>
                        </v-row>
                        <v-row dense class='pl-1 pr-1'>
                            <v-col cols="6">
                                <BaseSelect :label="$t('voucher_type')" v-model="sel_Voucher" :lstData="cbo_Voucher" item-text="NAME" item-value="CODE" acntoutline />
                            </v-col>
                            <v-col cols="6">
                                <BaseInput :label="$t('voucher_no')" v-model="txt_VoucherNo" @keyPressEnter="OnClick('LEFT_SEARCH')" acntoutline />
                            </v-col>
                        </v-row>
                        <v-row dense class='pl-1 pr-1'>
                            <v-col cols="4">
                                <BaseSelect :label="$t('status')" v-model="sel_Status" :lstData="cbo_Status" item-text="NAME" item-value="CODE" :text-all="$t('all')" />
                            </v-col>
                            <v-col cols="8">
                                <BaseInput :label="$t('description')" v-model="txt_Description" @keyPressEnter="OnClick('LEFT_SEARCH')" acntoutline />
                            </v-col>
                        </v-row>
                    </v-card>
                    <!--left table-->
                    <v-row dense class="pa-1">
                        <v-col cols="12">
                            <DataGridView ref="gridDataLeft" :max_height="limitHeightLeft" select_mode="Single" :header="BuildDynamicHeader('GRID_LEFT')" @cellClick="OnClickgridDataLeft" sel_procedure="AC_SEL_6030016_SEARCH" :filter_paras="[sel_Company, dt_FromDate, dt_ToDate, sel_Status, txt_Seq, txt_VoucherNo, sel_Voucher, txt_SearchByUser, txt_Description, sel_BizPlace  ]" />
                        </v-col>
                    </v-row>
                </v-col>
            </v-row>
        </v-col>
        <!--right panel-->
        <v-col class="pa-1" :cols="12 - cols_left">
            <v-row dense>
                <v-col cols="12">
                    <v-card>
                        <v-row dense class="pa-1">
                            <BaseButton :icon_type="btnIconType" :disabled="isProcessing" btn_type='icon' @onclick="OnClick('TOGGLELEFT')" />
                            <v-spacer />
                            <div class="d-flex">
                                <BaseButton icon_type="new" :btn_text="$t('addnew')" :disabled="isProcessing" @onclick="OnClick('ADDNEW')" />
                                <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="btn_Status || isProcessing" @onclick="OnClick('SAVE')" />
                                <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="(mstData.TR_STATUS != '1' && mstData.TR_STATUS != '3')|| isProcessing " @onclick="OnClick('DELETE')" />
                                <BaseButton icon_type="copy" :btn_text="$t('copy')" :disabled="mstData.PK == '' || isProcessing" @onclick="OnClick('COPY')" />

                                <BaseButton icon_type="confirm" :btn_text="$t('confirm')" :disabled="mstData.TR_STATUS != '1' || isProcessing" @onclick="OnClick('CONFIRM')" />
                                <BaseButton icon_type="cancel" :btn_text="$t('cancel')" :disabled="mstData.TR_STATUS != '2' || isProcessing" @onclick="OnClick('CANCEL')" />
                                <BaseButton icon_type="replicate" :btn_text="$t('replicate')" :disabled="mstData.TR_STATUS != '3' ||isProcessing" @onclick="OnClick('REPLICATE')" />
                                <BaseButton :icon_type="btnReportIco" :btn_text="btnReportNM" :disabled="mstData.PK == '' || isProcessing" @onclick="OnClick('EXCEL')" />
                                <BaseButton icon_type="print" :btn_text="'print'" :v-show="txtPrintYN" :disabled="mstData.PK == '' || isProcessing" @onclick="OnClick('EXCEL')" />
                            </div>
                        </v-row>
                        <v-row dense class="pl-1 pr-1 ">
                            <v-col cols="3">
                                <BaseSelect :label="$t('company')" v-model="mstData.TCO_COMPANY_PK" :lstData="cbo_Company" item-text="TEXT" item-value="PK" acntoutline mandatory :rules="validationRule.require" />
                            </v-col>
                            <v-col cols="2">
                                <BaseSelect :label="$t('biz_place')" v-model="mstData.TCO_BUSPLACE_PK" :lstData="cbo_BizPlaceData" item-text="TEXT" item-value="PK" acntoutline mandatory validate-on-blur :rules="validationRule.require" />
                            </v-col>
                            <v-col cols="1" align="bottom">
                                <BaseCheckbox v-model="mstData.AUTO_YN" :label="$t('auto')" true-value="Y" false-value="N" />
                            </v-col>
                            <v-col cols="2">
                                <BaseSelect :label="$t('voucher_type')" v-model="mstData.VOUCHER_TYPE" :lstData="cbo_Voucher" item-text="NAME" item-value="CODE" acntoutline />
                            </v-col>
                            <v-col cols="2">
                                <BaseInput :label="$t('voucher_no')" :readonly="mstData.AUTO_YN == 'Y'" v-model="mstData.VOUCHER_NO" acntoutline />
                            </v-col>
                            <v-col cols="2">
                                <BaseInput :label="$t('seq')" v-model="mstData.PK" @keyPressEnter="OnClick('MASTER')" acntoutline />
                            </v-col>
                        </v-row>
                        <v-row dense class="pl-1 pr-1 ">
                            <v-col cols="3">
                                <BaseInput :label="$t('trans_type')" readonly v-model="mstData.TRANS_NAME" acntoutline mandatory validate-on-blur :rules="validationRule.require" @dblClick="OnDialog('TRANSTYPE')" />
                            </v-col>
                            <v-col cols="2">
                                <BaseDatePicker start :label="$t('transaction_date')" v-model="mstData.TR_DATE" acntoutline :rules="validationRule.require" mandatory :clearable="false" />
                            </v-col>
                            <v-col cols="1">
                                <BaseInput ref="status" :label="$t('status')" readonly :value="_formatSlipStatus(mstData.TR_STATUS)" acntoutline />
                            </v-col>
                            <v-col cols="2">
                                <BaseSelect :label="$t('organization')" v-model="mstData.TCO_ORG_PK" :lstData="cbo_Org" item-text="TEXT" item-value="PK" acntoutline mandatory validate-on-blur :rules="validationRule.require" />
                            </v-col>
                            <v-col cols="2">
                                <BaseInput :label="$t('enclose')" v-model="mstData.TR_ENCLOSE" acntoutline />
                            </v-col>
                            <v-col cols="2">
                                <BaseSelect :label="$t('report_type')" v-model="sel_ReportType" :lstData="cbo_ReportType" item-text="NAME" item-value="CODE" acntoutline />
                            </v-col>
                        </v-row>
                        <v-row dense class="pl-1 pr-1 pb-1">
                            <v-col cols="4">
                                <BaseInput :label="$t('partner_name')" v-model="mstData.PARTNER_NAME" readonly acntoutline @dblClick="OnDialog('PARTNER_NAME')" />
                            </v-col>
                            <v-col cols="4">
                                <BaseInput :label="$t('description')" v-model="mstData.DESCRIPTION" acntoutline />
                            </v-col>
                            <v-col cols="4">
                                <BaseInput :label="$t('description_local')" v-model="mstData.DESCRIPTION_LOCAL" acntoutline />
                            </v-col>
                        </v-row>
                        <v-row dense class="pl-1 pr-1 pb-1">
                            <v-col>
                                <div class="d-flex">
                                    <BaseButton :icon_type="btnOtherInfor" :btn_text="$t('other_infor')" :disabled="isProcessing" @onclick="OnClick('PERSONAL')" />
                                </div>
                            </v-col>
                            <v-spacer />
                            <v-col cols="11">
                                <span v-show="showPersonal">
                                    <v-row dense>
                                        <v-col cols="2">
                                            <BaseInput :label="$t('emp_name')" @dblClick="OnDialog('EMP')" v-model="mstData.TR_PERSON" acntoutline />
                                        </v-col>
                                        <v-col cols="2">
                                            <BaseInput :label="$t('description_foreign')" v-model="mstData.DESCRIPTION_FOREIGN" acntoutline />
                                        </v-col>
                                        <v-col cols="1">
                                            <BaseInput :label="$t('crt_by')" readonly v-model="mstData.CRT_BY" acntoutline />
                                        </v-col>
                                        <v-col cols="2">
                                            <BaseInput :label="$t('crt_dt')" readonly v-model="mstData.CRT_DT" acntoutline />
                                        </v-col>
                                        <v-col cols="1">
                                            <BaseInput :label="$t('mod_by')" readonly v-model="mstData.MOD_BY" acntoutline />
                                        </v-col>
                                        <v-col cols="2">
                                            <BaseInput :label="$t('mod_dt')" readonly v-model="mstData.MOD_DT" acntoutline />
                                        </v-col>
                                        <v-col cols="1">
                                            <BaseInput :label="$t('book_ccy')" readonly v-model="txt_BookCCY" acntoutline />
                                        </v-col>
                                        <v-col cols="1">
                                            <BaseInput :label="$t('book_ex_rate')" readonly v-model="txt_BookExRate" acntoutline />
                                        </v-col>
                                    </v-row>
                                </span>
                            </v-col>
                        </v-row>
                    </v-card>
                </v-col>
            </v-row>
            <v-row dense class="pt-1">
                <v-col cols="12">
                    <v-sheet class="d-flex justify-space-between" width="100%">
                        <v-spacer />
                        <div class="d-flex justify-end">
                            <BaseButton icon_type="new" :btn_text="$t('addnew')" :disabled="btn_Status || isProcessing" @onclick="OnClick('ADD_DETAIL')" />
                            <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="btn_Status || isProcessing" @onclick="OnClick('SAVE')" />
                            <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="btn_Status || isProcessing" @onclick="OnClick('DELETE_DETAIL')" />
                            <BaseButton icon_type="copy" :btn_text="$t('copy')" :disabled="btn_Status || isProcessing" @onclick="OnClick('COPY_DETAIL')" />
                        </div>
                    </v-sheet>
                </v-col>
            </v-row>
            <v-row dense class="pt-1">
                <v-col cols="12">
                    <v-sheet class="d-flex justify-space-between" width="100%">
                        <v-sheet width="12%" class="pl-1 pr-1">
                            <BaseInput :label="$t('transaction_debit')" readonly v-model="txt_SumTransD" acntoutline />
                        </v-sheet>
                        <v-sheet width="12%" class="pr-1">
                            <BaseInput :label="$t('book_debit')" readonly v-model="txt_SumBooksD" acntoutline />
                        </v-sheet>
                        <v-sheet width="12%" class="pr-1">
                            <BaseInput :label="$t('total_transaction_debit')" readonly v-model="txt_SumTotalTransD" acntoutline />
                        </v-sheet>
                        <v-sheet width="12%" class="pr-1">
                            <BaseInput :label="$t('total_book_debit')" readonly v-model="txt_SumTotalBooksD" acntoutline />
                        </v-sheet>
                        <v-sheet width="12%" class="pl-1 pr-1">
                            <BaseInput :label="$t('transaction_credit')" readonly v-model="txt_SumTransC" acntoutline />
                        </v-sheet>
                        <v-sheet width="12%" class="pr-1">
                            <BaseInput :label="$t('book_credit')" readonly v-model="txt_SumBooksC" acntoutline />
                        </v-sheet>
                        <v-sheet width="12%" class="pr-1">
                            <BaseInput :label="$t('total_transaction_credit')" readonly v-model="txt_SumTotalTransC" acntoutline />
                        </v-sheet>
                        <v-sheet width="12%" class="pr-1">
                            <BaseInput :label="$t('total_book_credit')" readonly v-model="txt_SumTotalBooksC" acntoutline />
                        </v-sheet>
                    </v-sheet>
                </v-col>
            </v-row>
            <v-row dense class="pa-1">
                <v-col cols='12'>
                    <DataGridView ref="gridDetail" :max_height="limitHeightDetail" :header="BuildDynamicHeader('GRID_DETAIL')" @cellClick="onRowClickDrCr" @cellDblClick="onRowDblClickDrCr" @onSelectionChanged="onSelectionChangeDrCr" @setDataSource="onSumDrCrAmt" @onCellPrepared="onCellPreparedDrCr" select_mode="Multiple" sel_procedure="AC_SEL_6030016_DETAIL" :filter_paras="[mstData.PK]" upd_procedure="AC_UPD_6030016_DETAIL" :update_paras="['PK', 'TAC_HGTRH_PK','TAC_ABACCTCODE_PK','TYPE_REF','CCY','TR_RATE','TR_AMT','BK_AMT','BK_EX_RATE',
                        'ACTUAL_EX_RATE','DESCRIPTION','DESCRIPTION_LOCAL','DESCRIPTION_FOREIGN','DRCR_TYPE','DRCR_ORD', 'TAC_ABPL_PK',
                        'TCO_BUSPARTNER_PK', 'BUSPARTNER_ID', 'BUSPARTNER_LNM', 'INVOICE_DT', 'INVOICE_NO', 'SERIAL_NO', 'DECLARE_NO', 
                        'DECLARE_DT','LC_NO', 'FORM_NO', 'TAX_DESCRIPTION','NET_AMOUNT','TAC_ABACCTCODE_PK_OFFSET'
                        ]" />
                </v-col>
            </v-row>
        </v-col>
    </v-row>
    <accountOffsetDialog ref="accountoffsetdialog" :multiSelectMode="multiSelectMode" @returnAccountInfo="rtnAccountDetail" :sel_pro="'SYS_SEL_ACCOUNT_CODE_BY_INPUT'"
    :group_code=" mstData.TAC_ABTRTYPE_PK == '' || mstData.TAC_ABTRTYPE_PK == null ? 0 : mstData.TAC_ABTRTYPE_PK"></accountOffsetDialog> 
    <account-dialog ref="accountDialog" :multiSelectMode="multiSelectMode" @returnAccountInfo="rtnAccountDetail"></account-dialog>
    <partner-dialog ref="partnerDialog" @callBackData="rtnPartner" :AcntType="true" :companyPK="mstData.TCO_COMPANY_PK"></partner-dialog>
    <transaction-type-dialog ref="transTypeDialog" @returnTransactionTypeInfo="rtnTransType"></transaction-type-dialog>
    <cost-center-n-dialog ref="refPLCenter" :companyPK="mstData.TCO_COMPANY_PK" :bizPlace="mstData.TCO_BUSPLACE_PK" @returnData="rtnPLCenter"></cost-center-n-dialog>
    <dynamic-dialog ref="refDynamicDialog" :companyPK="mstData.TCO_COMPANY_PK" :header="dynamicHeader" :codeLabel="codeLabel" :nameLabel="nameLabel" :dialogTitle="dialogTitle" :procedure="procedure" :from_date="dynamicFromDate" :moreParas="moreParas" :autoSearch="autoSearch" @returnData="rtnDynamicDialog"></dynamic-dialog>
    <dynamic-dialog ref="refEmployeeAdvDialog" :companyPK="mstData.TCO_COMPANY_PK" :header="dynamicHeader" :codeLabel="codeLabel" :nameLabel="nameLabel" :dialogTitle="dialogTitle" :procedure="procedure" :moreParas="moreParas" :autoSearch="autoSearch" @returnData="rtnEmployeeAdvDialog"></dynamic-dialog>
    <confirm-dialog ref="refConfirmDialog" @onConfirm="rtnConfirm"></confirm-dialog>
    <alert-dialog ref="alertDialog"></alert-dialog>
    <ctrl-apply-invoice-dialog ref="ctrlapplyinvoice" @returnApplyInvoiceInfo="rtnApplyInvoiceInfo" :company="mstData.TCO_COMPANY_PK" :accountItem="accountItem" :partnerItem="PartnerItem" :date="mstData.TR_DATE" :ccy="getCcy"></ctrl-apply-invoice-dialog>

</v-container>
</template>

<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>
/*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import DynamicDialog from "@/components/dialog/DynamicDialog";
import CostCenterNDialog from '@/components/dialog/CostCenterNDialog';
import AccountDialog from '@/components/dialog/AccountDialog';
import PartnerDialog from '@/components/dialog/PartnerDialog';
import TransactionTypeDialog from "@/components/dialog/TransactionTypeDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import CtrlApplyInvoiceDialog from "@/components/dialog/CtrlApplyInvoiceDialog"; 
import accountOffsetDialog from "@/components/dialog/AccountOffsetDialog";
/*==================================================================== END IMPORT COMPONENT & BEGIN export default==================================================================*/
export default {
    /*############### DEFAULT #######################*/
    layout: "default",
    middleware: "user",
    /*############### components ####################*/
    components: {
        ConfirmDialog,
        DynamicDialog,
        CostCenterNDialog,
        AccountDialog,
        PartnerDialog,
        TransactionTypeDialog,
        AlertDialog,
        CtrlApplyInvoiceDialog,
        accountOffsetDialog
    },
    /*############### data ##########################*/
    data: () => ({

        dynamicHeader: [],
        codeLabel: "",
        nameLabel: "",
        dialogTitle: "",
        procedure: "",
        moreParas: null,
        autoSearch: false,
        dynamicFromDate: "",

        accountItem: {},
        PartnerItem: {},
        getCcy: "",

        mstData: [],
        mstPara: "",

        btn_Status: false,
        sel_Company: 0,
        cbo_Company: [],
        sel_BizPlace: '',
        cbo_BizPlace: [],
        txt_Seq: '',
        dt_FromDate: '',
        dt_ToDate: '',
        txt_SearchByUser: '',
        sel_Voucher: '%',
        cbo_Voucher: [],
        txt_VoucherNo: '',
        sel_Status: '1',
        cbo_Status: [],
        txt_Description: '',

        cbo_BizPlaceData: [],
        cbo_Org: [],
        sel_ReportType: "",
        cbo_ReportType: [],
        txt_BookCCY: "",
        txt_BookExRate: "",

        cbo_exChangeRate: [],
        show_left: true,
        cols_left: 3,
        btnIconType: "skip_prev",

        cbo_Ccy: [],
        precision: 0,
        _getAutoYn: "N",
        cbo_TransType: [],

        btnOtherInfor: 'skip_next',
        showPersonal: false,

        multiSelectMode: true,
        selectedGridDetail: null,
        selectedGridType: "D",

        txt_SumTransD: 0,
        txt_SumBooksD: 0,
        txt_SumTotalTransD: 0,
        txt_SumTotalBooksD: 0,

        txt_SumTransC: 0,
        txt_SumBooksC: 0,
        txt_SumTotalTransC: 0,
        txt_SumTotalBooksC: 0,

        AliasControl: "",
        btnReportIco: "excel",
        btnReportNM: "excel",
        txtPrintYN: false

    }),
    /*############### created #######################*/
    created() {
        this.BodyInit();
    },
    /*############### watch ######################*/
    watch: {
        sel_ReportType(val) {
            if (val) {
                const reportInfo = this.cbo_ReportType.find(x => x.CODE == this.sel_ReportType);
                let reportType = (reportInfo.VAL8 == '' || reportInfo.VAL8 == 'null' || reportInfo.VAL8 == null ? '.xlsx' : reportInfo.VAL8); // report type
                this.btnReportIco = reportType == '.pdf' ? 'pdf' : 'excel';
                this.btnReportNM = reportType == '.pdf' ? this.$t('pdf') : this.$t('excel');
                this.txtPrintYN = (reportInfo.VAL9 == '' || reportInfo.VAL9 == 'null' || reportInfo.VAL9 == null ? 'N' : reportInfo.VAL8); //print yn
            }
        },
        async "mstData.TR_DATE"(val) {
            if (val) {
                this.cbo_exChangeRate = await this._getExChangRateList(this.mstData.TCO_COMPANY_PK, this.mstData.TR_DATE);
            }
        },
        "mstData.AUTO_YN"(val) {
            if (val == "Y") {
                if (this.mstData.TR_STATUS == "N") {
                    this.mstData.VOUCHER_NO = "";
                }
            }
        },
        async "mstData.TCO_COMPANY_PK"(val) {
            if (val) {
                this.cbo_Org = await this._getOrg(val);
            }
            this.getCommonCode("BIZ_DATA");
            this.getCommonCode('VOUCHER', 'data');
        },
        "mstData.PARTNER_NAME"(val) {
            if (!val) {
                this.mstData.TCO_BUSPARTNER_PK = "";
            }
        },
        "mstData.TR_PERSON"(val) {
            if (!val) {
                this.mstData.TAC_EMPLOYEE_ADV_PK = "";
            }
        },
        "mstData.TR_STATUS"(val) {
            if (val == "0" || val == "2" || val == "3") {
                this.btn_Status = true;
            } else {
                this.btn_Status = false;
            }
        },
        async sel_Company(val) {
            if (val) {
                this.getCommonCode('BIZ_SEARCH');
                this.getCommonCode('VOUCHER');
                this.getCommonCode('STATUS');
                this.getCommonCode('REPORT');
                this.getCommonCode('VOUCHER_AUTO');
                this.getCommonCode('BOOK_INFO');
                this.getCommonCode('TRANSTYPE');
                this.getCommonCode('CCY');
                this.cbo_Org = await this._getOrg(val);
            }
        }
    },
    /*############### mounted #######################*/
    mounted() {
        this.sel_Company = this.user.TCO_COMPANY_PK;
    },
    /*############### computed ######################*/
    computed: {
        user() {
            return this.$store.getters["auth/user"];
        },
        limitHeight() {
            return this.formContainerHeight;
        },
        limitHeightLeft() {
            return Math.floor(this.limitHeight * 0.7);
        },
        limitHeightDetail() {
            return Math.floor(this.limitHeight * 0.7) - 100;
        },
    },
    methods: {
        BodyInit() {
            this.getCommonCode('COMPANY');
            this.initPara();
            this.initMasterData();
        },
        toggleLeft() {
            if (this.show_left == true) {
                this.show_left = false;
                this.cols_left = 0;
                this.btnIconType = "skip_next";
            } else {
                this.show_left = true;
                this.cols_left = 3;
                this.btnIconType = "skip_prev";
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
                case "BIZ_DATA":
                    dso = {
                        type: "list",
                        selpro: "SYS_SEL_BIZ_PLACE_V2",
                        para: [this.mstData.TCO_COMPANY_PK, this.user.PK]
                    };
                    break;
                case "BIZ_SEARCH":
                    dso = {
                        type: "list",
                        selpro: "SYS_SEL_BIZ_PLACE_V2",
                        para: [this.sel_Company, this.user.PK]
                    };
                    break;
                case "VOUCHER":
                    Param = 'ACBG0130';
                    break;
                case "STATUS":
                    Param = 'ACBG0010';
                    break;
                case "REPORT":
                    Param = "GFQC0016";
                    break;
                case "VOUCHER_AUTO":
                    Param = "EACAB004";
                    break;
                case "BOOK_INFO":
                    Param = "ACBG0040";
                    break;
                case "TRANSTYPE":
                    dso = {
                        type: "list",
                        selpro: "ac_sel_6025030_trans_type",
                        para: [this.sel_Company, "EACAB011", "6030010"]
                    };
                    break;
                case "CCY":
                    Param = "ACAB0110";
                    break;
            }
            var _type = (obj == "COMPANY" || obj == "TRANSTYPE" || obj == "BIZ_SEARCH" || obj == "BIZ_DATA") ? 'dso' : 'com';
            const result = (_type == 'dso') ? await this._dsoCall(dso, "select", false, 'acntStyle') : await this._getCommonCode(Param, (type == 'data') ? this.mstData.TCO_COMPANY_PK : this.sel_Company);
            if (result && result.length > 0) {
                switch (obj) {
                    case "COMPANY":
                        this.cbo_Company = result;
                        break;
                    case "BIZ_SEARCH":
                        this.cbo_BizPlace = result;
                        break;
                    case "BIZ_DATA":
                        this.cbo_BizPlaceData = result;
                        break;
                    case "VOUCHER":
                        var copy_voucher = [...result];
                        copy_voucher.push({
                            CODE: "%",
                            NAME: this.$t("all")
                        });
                        this.cbo_Voucher = copy_voucher;
                        this.mstData.VOUCHER_TYPE = this.cbo_Voucher[0].CODE;
                        break;
                    case "STATUS":
                        this.cbo_Status = result;
                        this.sel_Status = '1';
                        break;
                    case "REPORT":
                        var copy_report = [...result];
                        copy_report = copy_report.filter(x => x.DESCRIPTION == "RB" || x.DESCRIPTION == "ALL" || x.DESCRIPTION == "R" || x.DESCRIPTION == "P" || x.DESCRIPTION == "PB")
                        this.cbo_ReportType = copy_report.sort(function (a, b) {
                            return b.ORD - a.ORD;
                        });
                        break;
                    case "VOUCHER_AUTO":
                        var get_auto = "",
                            arr_auto = [...result];
                        for (var i = 0; i < arr_auto.length; i++) {

                            if (arr_auto[i].DEF_YN == 'Y') {
                                get_auto = arr_auto[i].CODE;
                                this.mstData.AUTO_YN = arr_auto[i].CODE;
                                this._getAutoYn = arr_auto[i].CODE;
                            }
                        }
                        if (get_auto == "") {
                            this.mstData.AUTO_YN = "N";
                            this._getAutoYn = "N";
                        }
                        break;
                    case "BOOK_INFO":
                        result.forEach(e => {
                            if (e.DEF_YN == "Y") {
                                this.txt_BookCCY = e.CODE;
                                this.precision = e.VAL3;
                            }
                        });
                        this.txt_BookExRate = await this._getExchangeRate(
                            this.dt_ToDate,
                            this.sel_Company,
                            this.txt_BookCCY
                        );
                        break;
                    case "TRANSTYPE":
                        this.cbo_TransType = [...result];
                        const transTypeList = [...result];
                        this.mstData.TRANS_NAME = transTypeList[0].TR_TYPE + " - " + transTypeList[0].TR_TPNM;
                        this.mstData.TAC_ABTRTYPE_PK = transTypeList[0].PK;
                        this.mstData.DESCRIPTION = transTypeList[0].DESCRIPT;
                        this.mstData.DESCRIPTION_LOCAL = transTypeList[0].DESCRIPTLOCAL;
                        this.mstData.DESCRIPTION_FOREIGN = transTypeList[0].DESCRIPTKOR;
                        break;
                    case "CCY":
                        this.cbo_Ccy = [...result];
                        break;

                }
            }
        },
        initPara() {
            this.mstPara = [
                "_rowstatus",
                "PK",
                "TCO_COMPANY_PK",
                "AUTO_YN",
                "VOUCHER_TYPE",
                "VOUCHER_NO",
                "TR_DATE",
                "TCO_ORG_PK",
                "TAC_ABTRTYPE_PK",
                "DESCRIPTION",
                "DESCRIPTION_LOCAL",
                "DESCRIPTION_FOREIGN",
                "TR_ENCLOSE",
                "TCO_BUSPARTNER_PK",
                "TAC_EMPLOYEE_ADV_PK",
                "TCO_BUSPLACE_PK"
            ];
        },
        initMasterData() {
            this.mstData = {
                _rowstatus: "i",
                PK: "",
                CRT_BY: "",
                CRT_DT: "",
                MOD_BY: "",
                MOD_DT: "",
                DESCRIPTION: this.cbo_TransType.length ? this.cbo_TransType[0].DESCRIPT : "",
                DESCRIPTION_LOCAL: this.cbo_TransType.length ? this.cbo_TransType[0].DESCRIPTLOCAL : "",
                DESCRIPTION_FOREIGN: this.cbo_TransType.length ? this.cbo_TransType[0].DESCRIPTKOR : "",
                TR_ENCLOSE: "",
                TCO_ORG_PK: this.mstData.TCO_ORG_PK ? this.mstData.TCO_ORG_PK : this.user.TCO_ORG_PK,
                PARTNER_ID: "",
                PARTNER_NAME: "",
                TCO_BUSPARTNER_PK: "",
                TAC_EMPLOYEE_ADV_PK: "",
                TR_PERSON: "",
                TCO_COMPANY_PK: this.sel_Company,
                AUTO_YN: this._getAutoYn,
                TRANS_NAME: this.mstData.TRANS_NAME ? this.mstData.TRANS_NAME : "",
                TAC_ABTRTYPE_PK: this.mstData.TAC_ABTRTYPE_PK ? this.mstData.TAC_ABTRTYPE_PK : "",
                TR_STATUS: "N",
                VOUCHER_NO: "",
                VOUCHER_TYPE: this.mstData.VOUCHER_TYPE ? this.mstData.VOUCHER_TYPE : "",
                TR_DATE: this._formatDateToSave(new Date()),
                TCO_BUSPLACE_PK: this.sel_BizPlace
            };
        },
        OnClickgridDataLeft(row) {
            this.mstData.PK = row.data.PK;
            this.OnClick('MASTER');
        },
        async OnClick(obj) {
            this.ActionClick = obj;
            var dso = {};
            var result = null;
            switch (obj) {
                case "LEFT_SEARCH":
                    this.$refs.gridDataLeft.loadData();
                    break;
                case "MASTER":
                    dso = {
                        type: "control",
                        selpro: "AC_SEL_6030016_MASTER",
                        para: [this.mstData.PK]
                    };
                    result = await this._dsoCall(dso, "select", false, 'acntStyle');
                    if (result) {
                        this.mstData = {
                            ...result
                        };
                        this.OnClick("DETAIL");
                    }
                    break;
                case "DETAIL":
                    this.$refs.gridDetail.loadData();
                    break;
                case "PERSONAL":
                    this.btnOtherInfor = this.showPersonal ? 'skip_prev' : 'skip_next';
                    this.showPersonal = !this.showPersonal;
                    break;
                case "TOGGLELEFT":
                    this.toggleLeft();
                    break;
                case "ADDNEW":
                    this.initMasterData();
                    break;
                case "SAVE":
                    this.onValidMaster('save');
                    if (this.mstData._rowstatus !== "i" && this.mstData._rowstatus !== "d") {
                        this.mstData._rowstatus = "u";
                    }
                    dso = {
                        type: "control",
                        selpro: "AC_SEL_6030016_MASTER",
                        updpro: "AC_UPD_6030016_MASTER",
                        para: [this.mstData.PK],
                        elname: this.mstPara,
                        data: this.mstData
                    };
                    result = await this._dsoCall(dso, "update", false, 'acntStyle');
                    if (result) {
                        this.mstData = {
                            ...result
                        };
                        this.$refs.gridDetail.getDataSource().forEach(e => {
                            if (e.TAC_HGTRH_PK == null || e.TAC_HGTRH_PK == 'null' || e.TAC_HGTRH_PK == '') {
                                e.TAC_HGTRH_PK = this.mstData.PK;
                            }
                        });
                        this.$refs.gridDetail.saveData();
                    }
                    break;
                case "DELETE":
                    if (this.onValidMaster('approve')) return;
                    this.$refs.refConfirmDialog.showConfirm(this.$t("do_you_want_cancel_this_slip"), null, true);
                    break;
                case "COPY":
                    if (this.onValidMaster('check')) return;
                    this.$refs.refConfirmDialog.showConfirm(this.$t("do_you_want_copy_this_slip"));
                    break;
                case "CONFIRM":
                    if (this.onValidMaster('check')) return;
                    this.$refs.refConfirmDialog.showConfirm(this.$t("do_you_want_confirm_this_slip"));
                    break;
                case "CANCEL":
                    if (this.onValidMaster('approve')) return;
                    this.$refs.refConfirmDialog.showCancel(this.$t("do_you_want_cancel_this_slip"), null, true);
                    break;
                case "REPLICATE":
                    if (this.onValidMaster('check')) return;
                    this.$refs.refConfirmDialog.showConfirm(this.$t("do_you_want_replicate_this_slip"));
                    break;
                case "EXCEL":
                    this.OnPrint();
                    break;
                case "ADD_DETAIL":
                    if (this.onValidMaster('add_detail')) return;
                    this.multiSelectMode = true;
                    this.selectedGridType = "D";
                    this.OnDialog("ACCOUNT");
                    break;
                case "DELETE_DETAIL":
                    if (this.onValidMaster('delete_detail')) return;
                    this.$refs.gridDetail.deleteRows();
                    break;
                case "COPY_DETAIL":
                    if (this.onValidMaster('copy_detail')) return;
                    this.$refs.refConfirmDialog.showConfirm(this.$t("do_you_want_copy"));
                    break;

            }
        },
        onValidMaster(obj) {
            if (obj == 'approve') {
                if (this.mstData.TR_STATUS == "0") {
                    this.showNotification("warning", this.$t("cannot_cancel_slip_approved"), "", 2000);
                    return true;
                }
            } else if (obj == 'save') {
                if (this.mstData.AUTO_YN == "N" && this.mstData.VOUCHER_NO == '') {
                    this.showNotification("warning", this.$t("please_input_voucher_no"), "", 2000);
                    return true;
                }
                if (this.mstData.TR_STATUS != "1" && this.mstData.TR_STATUS != "N") {
                    this.showNotification("warning", this.$t("slip_was_confirmed_or_approved_cannot_change"), "", 2000);
                    return true;
                }
            } else if (obj == 'add_detail') {
                if (this.mstData.TR_STATUS != "1" && this.mstData.TR_STATUS != "N") {
                    this.showNotification("warning", this.$t("cannot_modify_this_slip"), "", 2000);
                    return true;
                }
            } else if (obj == 'delete_detail') {
                if (this.mstData.TR_STATUS != "1" && this.mstData.TR_STATUS != "N") {
                    this.showNotification("warning", this.$t("cannot_modify_this_slip"), "", 2000);
                    return true;
                }
                if (this.selectedGridDetail.rowIndex == undefined) {
                    this.showNotification("warning", this.$t("please_select_row_to_delete"), "", 2000);
                    return true;
                }
            } else if (obj == 'copy_detail') {
                if (this.selectedGridDetail.rowIndex == undefined) {
                    this.showNotification("warning", this.$t("please_select_row_to_copy"), "", 2000);
                    return true;
                }
            } else {
                if (!this.mstData.PK) {
                    this.showNotification("warning", this.$t("please_save_data_firstly"), "", 2000);
                    return true;
                }
            }
            return false;
        },
        async rtnConfirm(p_item) {
            var dso = {};
            switch (this.ActionClick) {
                case "CONFIRM":
                    dso = {
                        type: "process",
                        updpro: "AC_PRO_6030010_MST_CONFIRM",
                        para: [this.mstData.PK]
                    };
                    break;
                case "DELETE":
                case "CANCEL":
                    dso = {
                        type: "process",
                        updpro: "AC_PRO_6030016_CANCEL_CONFIRM",
                        para: [this.mstData.PK, p_item.MSGTEXT, "TAC_HGTRH"]
                    };
                    if (p_item.TYPE == 'R') {
                        dso = {
                            type: "process",
                            updpro: "AC_PRO_6030016_REVERSE_CONFIRM",
                            para: [this.mstData.PK, p_item.MSGTEXT, p_item.MSGDATE, "TAC_HGTRH"]
                        };
                    }
                    break;
                case "REPLICATE":
                    dso = {
                        type: "process",
                        updpro: "AC_PRO_6030016_REPLICATE_SLIP",
                        para: [this.mstData.PK, this.mstData.TCO_COMPANY_PK]
                    };
                    break;
                case "COPY":
                    dso = {
                        type: "process",
                        updpro: "AC_PRO_6030016_COPY_SLIP",
                        para: [this.mstData.PK]
                    };
                    break;
                case "COPY_DETAIL":
                    dso = {
                        type: "process",
                        updpro: "AC_PRO_6030016_DTL_COPY",
                        para: [this.selectedGridDetail.data.PK]
                    };
                    break;
            }
            const result = await this._dsoCall(dso, "process", false, 'acntStyle');
            if (result != undefined && result) {
                switch (this.ActionClick) {
                    case "CONFIRM":
                        this.showNotification("success", this.$t("confirm_sucessfull"), "", 2000);
                        this.OnClick('MASTER');
                        break;
                    case "DELETE":
                    case "CANCEL":
                        if (result[0].STATUS) {
                            this.showNotification("success", this.$t(result[0].STATUS), "", 2000);
                            this.OnClick('MASTER');
                        }
                        break;
                    case "REPLICATE":
                        if (result[0].PK > 0) {
                            this.showNotification("success", this.$t("eplicate_sucessfull"), "", 2000);
                            this.mstData.PK = result[0].PK;
                            this.mstData.TCO_BUSPLACE_PK = result[0].TCO_BUSPLACE_PK;
                            this.OnClick('MASTER');
                        }
                        break;
                    case "COPY":
                        if (result[0].PK > 0) {
                            this.showNotification("success", this.$t("copy_sucessfull"), "", 2000);
                            this.mstData.PK = result[0].PK;
                            this.mstData.TCO_BUSPLACE_PK = result[0].TCO_BUSPLACE_PK;
                            this.OnClick('MASTER');
                        }
                        break;
                    case "COPY_DETAIL":
                        if (result[0].STATUS) {
                            this.showNotification("success", this.$t(result[0].STATUS), "", 2000);
                            this.OnClick("DETAIL");
                        }
                        break;
                }
            }
        },
        OnDialog(obj) {
            this.ActionClick = obj;
            switch (obj) {
                case "PARTNER_NAME":
                case "BUSPARTNER_ID":
                    if (this.mstData.TR_STATUS != "1" && this.mstData.TR_STATUS != "N") {
                        return this.showNotification("warning", this.$t("cannot_modify_this_slip"), "", 2000);
                    }
                    this.$refs.partnerDialog.dialogIsShow = true;
                    break;
                case "TRANSTYPE":
                    if (this.mstData.TR_STATUS != "1" && this.mstData.TR_STATUS != "N") {
                        return this.showNotification("warning", this.$t("cannot_modify_this_slip"), "", 2000);
                    }
                    this.$refs.transTypeDialog.dialogIsShow = true;
                    break;
                case "EMP":
                    if (this.mstData.TR_STATUS != "1" && this.mstData.TR_STATUS != "N") {
                        return this.showNotification("warning", this.$t("cannot_modify_this_slip"), "", 2000);
                    }
                    this.dialogTitle = this.$t("employee_list");
                    this.codeLabel = this.$t("employee_id");
                    this.nameLabel = this.$t("employee_name");
                    this.dynamicHeader = this.BuildDynamicHeader("TAC_EMPLOYEE_ADV");
                    this.procedure = "ac_sel_employee_adv";
                    this.autoSearch = false;
                    this.$refs.refEmployeeAdvDialog.dialogIsShow = true;
                    break;
                case "ACCOUNT":
                    this.$refs.accountoffsetdialog.dialogIsShow = true;
                    //this.$refs.accountDialog.dialogIsShow = true;
                    break;
                case "PL":
                    this.$refs.refPLCenter.dialogIsShow = true;
                    break;
                case "DEPOSIT_ACCOUNT":
                    this.dynamicHeader = this.BuildDynamicHeader("TAC_ABDEPOMT");
                    this.dialogTitle = this.$t("bank_deposit_list");
                    this.codeLabel = this.$t("bank_id");
                    this.nameLabel = this.$t("bank_name");
                    this.procedure = "AC_SEL_TAC_ABDEPOMT_DIALOG";
                    this.moreParas = [
                        this.selectedGridDetail.data.TAC_ABACCTCODE_PK,
                        this.selectedGridDetail.data.CCY
                    ];
                    this.autoSearch = true;
                    this.$refs.refDynamicDialog.dialogIsShow = true;
                    break;
                case "BENEFICIARY_BANK":
                    this.dynamicHeader = this.BuildDynamicHeader("TAC_BFBENEFICIARY");
                    this.dialogTitle = this.$t("bank_beneficiary_list");
                    this.codeLabel = this.$t("account_no");
                    this.nameLabel = this.$t("bank_name");
                    this.procedure = "AC_SEL_BFBENEFICIARY_DIALOG";
                    this.moreParas = [this.mstData.TCO_BUSPARTNER_PK];
                    this.autoSearch = true;
                    this.$refs.refDynamicDialog.dialogIsShow = true;
                    break;
                case "BIZ_PLACE":
                    this.dynamicHeader = this.BuildDynamicHeader("TCO_BUSPLACE");
                    this.dialogTitle = this.$t("biz_place_list");
                    this.codeLabel = this.$t("location_id");
                    this.nameLabel = this.$t("location_name");
                    this.procedure = "AC_SEL_BIZPLACE_DIALOG";
                    this.moreParas = null;
                    this.autoSearch = true;
                    this.$refs.refDynamicDialog.dialogIsShow = true;
                    break;
                case "OTHER":
                    this.dialogTitle = this.AliasControl + " List";
                    const temp = this.AliasControl.split(" ");
                    this.codeLabel = temp[0] + " CODE";
                    this.nameLabel = temp[0] + " NAME";
                    this.dynamicHeader = this.BuildDynamicHeader("TAC_ABITEMCODE");
                    this.procedure = "AC_SEL_TAC_ABITEMCODE_DIALOG";
                    this.moreParas = [this.AliasControl];
                    this.autoSearch = true;
                    this.$refs.refDynamicDialog.dialogIsShow = true;
                    break;
                case "EMPLOYEE_NAME":
                    this.dialogTitle = this.$t("employee_list");
                    this.codeLabel = " ID";
                    this.nameLabel = " NAME";
                    this.dynamicHeader = this.BuildDynamicHeader("TAC_EMPLOYEE_ADV");
                    this.procedure = "AC_SEL_EMPLOYEE_ADV";
                    this.autoSearch = false;
                    this.$refs.refDynamicDialog.dialogIsShow = true;
                    break;
                case "NOTE_MASTER":
                    this.dialogTitle = this.$t("note_master_list");
                    this.codeLabel = this.$t("note_no");
                    this.nameLabel = this.$t("publisher");
                    this.dynamicHeader = this.BuildDynamicHeader("TAC_NOTE_MST");
                    this.procedure = "AC_SEL_NOTE_MASTER";
                    this.dynamicFromDate = "20200101";
                    this.moreParas = [this.mstData.TCO_BUSPARTNER_PK];
                    this.autoSearch = false;
                    this.$refs.refDynamicDialog.dialogIsShow = true;
                    break;
                case "APPLY_INVOICE":
                    this.accountItem = {
                        PK: this.selectedGridDetail.data.TAC_ABACCTCODE_PK,
                        CODE: this.selectedGridDetail.data.AC_CODE,
                        NAME: this.selectedGridDetail.data.AC_NM
                    };
                    this.PartnerItem = {
                        PK: this.mstData.TCO_BUSPARTNER_PK,
                        CODE: this.mstData.PARTNER_ID,
                        NAME: this.mstData.PARTNER_NAME
                    };
                    this.getCcy = this.selectedGridDetail.data.CCY;
                    this.$refs.ctrlapplyinvoice.dialogIsShow = true;
                    break;
                case "BUDGET_TYPE":
                    this.dynamicHeader = this.BuildDynamicHeader("BUDGET_TYPE");
                    this.dialogTitle = this.$t("budget_type");
                    this.codeLabel = this.$t("budget_nm");
                    this.nameLabel = this.$t("budget_cd");
                    this.procedure = "AC_SEL_BUDGETTYPE_POP";
                    this.moreParas = [this.mstData.TAC_ABTRTYPE_PK, this.selectedGridDetail.data.TAC_ABACCTCODE_PK];
                    this.autoSearch = true;
                    this.$refs.refDynamicDialog.dialogIsShow = true;
                    break;
            }
        },
        onRowDblClickDrCr(row) {
            this.selectedGridType = row.data.DRCR_TYPE;
            this.selectedGridDetail = row;
            if (row.column.dataField === "AC_CODE" || row.column.dataField === "AC_NM") {
                this.multiSelectMode = false;
                this.OnDialog("ACCOUNT");
            }
            if (row.column.dataField === "PL_CD" || row.column.dataField === "PL_NM") { //TAC_ABACCTITEM_PK == "-2"
                this.OnDialog("PL");
            }
            if (row.column.dataField === "BUSPARTNER_ID" || row.column.dataField === "BUSPARTNER_LNAME") { //TAC_ABACCTITEM_PK == "-1")
                this.OnDialog("BUSPARTNER_ID");
            }
            if (row.column.dataField === "DEPOSIT_ACCOUNT") { //ITEM_ALIAS == "DEPOSIT ACCOUNT NO"
                this.OnDialog("DEPOSIT_ACCOUNT");
            }
            if (row.column.dataField === "BANK_ID") { //ITEM_ALIAS == "BENEFICIARY BANK"
                this.OnDialog("BENEFICIARY_BANK");
            }
            if (row.column.dataField === "BIZ_PLACE") { //ITEM_ALIAS == "BIZ PLACE"
                this.OnDialog("BIZ_PLACE");
            }
            // if (row.column.dataField === "C" ) { //IN_TYPE == "C"
            //     this.OnDialog("C");
            // }
            if (row.column.dataField === "TAX_RATE") { //IN_TYPE == "C"
                this.AliasControl = "TAX RATE";
                this.OnDialog("OTHER");
            }
            if (row.column.dataField === "EMPLOYEE_NAME") { //ITEM_ALIAS == "EMPLOYEE NAME"
                this.OnDialog("EMPLOYEE_NAME");
            }
            if (row.column.dataField === "NOTE_MASTER") { // ITEM_ALIAS == 'NOTE MASTER'
                this.OnDialog("NOTE_MASTER");
            }
            if (row.column.dataField === "APPLY_INVOICE") { // ITEM_ALIAS == 'APPLY INVOICE'
                this.OnDialog("APPLY_INVOICE");
            }
            if (row.column.dataField === "BUDGET_TYPE") { // ITEM_ALIAS == 'BUDGET TYPE'
                this.OnDialog("BUDGET_TYPE");
            }
        },
        onCellPreparedDrCr(e) {
            // console.log('vng-154-dvg^_^: > file: 6030016.vue > line 1018 > e', e);
            if (e.rowType == "data") {
                if (e.data.MANDATORY == "Y") {
                    if (e.column.dataField == "TAX_RATE") {
                        e.cellElement.style.backgroundColor = "#ADFF2F";
                        e.cellElement.style.fontWeight = 'bold';
                    }
                    if (e.column.dataField == "TAX_RATE") {
                        e.cellElement.style.backgroundColor = "#ADFF2F";
                        e.cellElement.style.fontWeight = 'bold';
                    }
                    if (e.column.dataField == "TAX_RATE") {
                        e.cellElement.style.backgroundColor = "#ADFF2F";
                        e.cellElement.style.fontWeight = 'bold';
                    }
                }
            }
        },
        onRowClickDrCr(row) {
            this.selectedGridDetail = {
                ...row
            };
            this.selectedGridType = row.data.DRCR_TYPE;
        },
        onSelectionChangeDrCr({
            selectedRowsData
        }) {
            let SumTransD = 0,
                SumBooksD = 0,
                SumTransC = 0,
                SumBooksC = 0;

            this.selectedGridDetail = selectedRowsData;

            const ListD = this.selectedGridDetail.filter(x => x.DRCR_TYPE == 'D');
            SumTransD = ListD.reduce((n, {
                TR_AMT
            }) => n + TR_AMT, 0);
            SumBooksD = ListD.reduce((n, {
                BK_AMT
            }) => n + BK_AMT, 0);
            this.txt_SumBooksD = this._formatNumber(SumBooksD, this.precision);
            this.txt_SumTransD = this._formatNumber(SumTransD, 2);

            const ListC = this.selectedGridDetail.filter(x => x.DRCR_TYPE == 'C');
            SumTransC = ListC.reduce((n, {
                TR_AMT
            }) => n + TR_AMT, 0);
            SumBooksC = ListC.reduce((n, {
                BK_AMT
            }) => n + BK_AMT, 0);
            this.txt_SumBooksC = this._formatNumber(SumBooksC, this.precision);
            this.txt_SumTransC = this._formatNumber(SumTransC, 2);
        },
        onSumDrCrAmt() {
            let totalTransD = 0,
                totalBooksD = 0,
                totalTransC = 0,
                totalBooksC = 0;

            const ListD = this.$refs.gridDetail.getDataSource().filter(x => x.DRCR_TYPE == 'D');
            totalTransD = ListD.reduce((n, {
                TR_AMT
            }) => n + TR_AMT, 0);
            totalBooksD = ListD.reduce((n, {
                BK_AMT
            }) => n + BK_AMT, 0);
            this.txt_SumTotalBooksD = this._formatNumber(totalBooksD, this.precision);
            this.txt_SumTotalTransD = this._formatNumber(totalTransD, 2);

            const ListC = this.$refs.gridDetail.getDataSource().filter(x => x.DRCR_TYPE == 'C');
            totalTransC = ListC.reduce((n, {
                TR_AMT
            }) => n + TR_AMT, 0);
            totalBooksC = ListC.reduce((n, {
                BK_AMT
            }) => n + BK_AMT, 0);
            this.txt_SumTotalBooksC = this._formatNumber(totalBooksC, this.precision);
            this.txt_SumTotalTransC = this._formatNumber(totalTransC, 2);
        },
        OnUpdateDetail(item) {
            const gridData = this.$refs.gridDetail.getDataSource();
            const userIdx = gridData.findIndex(x => x.PK === this.selectedGridDetail.data.PK);
            if (userIdx > -1) {
                switch (this.ActionClick) {
                    case 'ACCOUNT':

                        gridData[userIdx].AC_CODE = item.AC_CODE;
                        gridData[userIdx].AC_NM = item.AC_NM;
                        gridData[userIdx].TAC_ABACCTCODE_PK = item.PK;
                        if (this.mstData.DESCRIPTION != "" && gridData[userIdx].DESCRIPTION == "") {
                            gridData[userIdx].DESCRIPTION = this.mstData.DESCRIPTION;
                            gridData[userIdx].DESCRIPTION_LOCAL = this.mstData.DESCRIPTION_LOCAL;
                            gridData[userIdx].DESCRIPTION_FOREIGN = this.mstData.DESCRIPTION_FOREIGN;
                        }
                        break;
                    case "PL":
                        gridData[userIdx].TAC_ABPL_PK = item.PK;
                        gridData[userIdx].PL_CD = item.CODE;
                        gridData[userIdx].PL_NM = item.NAME;
                        break;
                    case "BUSPARTNER_ID":
                        gridData[userIdx].TCO_BUSPARTNER_PK = item.PK;
                        gridData[userIdx].BUSPARTNER_ID = item.PARTNER_ID;
                        gridData[userIdx].BUSPARTNER_LNM = item.PARTNER_NAME;
                        break;
                    case "OTHER":
                        switch (this.AliasControl) {
                            case "TAX RATE":
                                gridData[userIdx].TAX_RATE = item.CODE;
                                break;
                            case "TAXRATE":
                                gridData[userIdx].TAX_RATE = item.CODE;
                                break;
                        }
                        break;
                    case "BENEFICIARY_BANK":
                        gridData[userIdx].TAC_BFDEPOMT_PK = item.PK;
                        gridData[userIdx].BANK_ID = item.CODE;
                        break;
                }
                if (gridData[userIdx]._rowstatus !== "i" && gridData[userIdx]._rowstatus !== "d") {
                    gridData[userIdx]._rowstatus = "u";
                }
            }
        },
        OnAddDetail(_item, _drcrtype) {
            let ord = 0,
                ref = 0;
            const _gridDetail = this.$refs.gridDetail.getDataSource();

            var _sortgridDetail = _gridDetail.filter(x => x.DRCR_TYPE == _drcrtype).sort((a, b) => a.DRCR_ORD - b.DRCR_ORD);
            if (_sortgridDetail.length > 0) {

                ord = _sortgridDetail[_sortgridDetail.length - 1].DRCR_ORD;
                ref = _sortgridDetail[_sortgridDetail.length - 1].TYPE_REF;
            }
            ref = (ref == 0) ? 1 : ref;
            _item.forEach(e => {
                ord++;
                this.$refs.gridDetail.addRowStruct({
                    PK: '',
                    TAC_HGTRH_PK: this.mstData.PK,
                    AC_CODE: e.AC_CODE,
                    AC_NM: e.AC_NM,
                    TAC_ABACCTCODE_PK: e.PK,
                    TYPE_REF: ref,
                    DRCR_TYPE: _drcrtype,
                    DRCR_ORD: ord,
                    CCY: e.CCY,
                    TR_AMT: 0,
                    BK_AMT: 0,
                    TR_RATE: this.getExchangeRate(e.CCY),
                    BK_EX_RATE: this.txt_BookExRate,
                    DESCRIPTION: this.mstData.DESCRIPTION,
                    DESCRIPTION_LOCAL: this.mstData.DESCRIPTION_LOCAL,
                    DESCRIPTION_FOREIGN: this.mstData.DESCRIPTION_FOREIGN,
                    TCO_BUSPARTNER_PK: this.mstData.PK,
                    BUSPARTNER_ID: this.mstData.PARTNER_ID,
                    BUSPARTNER_LNM: this.mstData.PARTNER_NAME,
                    CUSTOMER_NM: this.mstData.PARTNER_ID + '-' + this.mstData.PARTNER_NAME,
                });
            });
        },
        rtnAccountDetail(item) {
            console.log('[vng-154/dvg] > file: 6030016.vue > line 1196 > rtnAccountDetail > item', item);
            // if (!this.multiSelectMode) {
            //     this.OnUpdateDetail(item);
            // } else {
            //     this.OnAddDetail(item, this.selectedGridType)
            // }
        },
        rtnPartner(item) {
            if (this.ActionClick == "PARTNER_NAME") {
                this.mstData.PARTNER_NAME = item.PARTNER_ID + " - " + item.PARTNER_NAME;
                this.mstData.PARTNER_ID = item.PARTNER_ID;
                this.mstData.TCO_BUSPARTNER_PK = item.PK;
                this.$refs.gridDetail.getDataSource().forEach(e => {
                    if ((e.TCO_BUSPARTNER_PK == undefined || e.TCO_BUSPARTNER_PK == null || e.TCO_BUSPARTNER_PK == 'null' || e.TCO_BUSPARTNER_PK == '') && e._rowstatus != 'd') {
                        e.TCO_BUSPARTNER_PK = item.PK;
                        e.BUSPARTNER_ID = item.PARTNER_ID;
                        e.BUSPARTNER_LNM = item.PARTNER_NAME;
                        e.CUSTOMER_NM = item.PARTNER_ID + '-' + item.PARTNER_NAME;
                        e._rowstatus = (e._rowstatus != 'i') ? 'u' : 'i';
                    }
                });
            }
            if (this.ActionClick == "BUSPARTNER_ID") {
                this.OnUpdateDetail(item);
            }
        },
        rtnTransType(item) {
            if (item) {
                if (this.mstData.TR_STATUS != "1" && this.mstData.TR_STATUS != "N") {
                    return this.showNotification("warning", this.$t("slip_was_confirmed_or_approved_cannot_change"), "", 4000);
                }

                this.mstData.TRANS_NAME = item.trans.TR_TYPE + " - " + item.trans.TR_TPNM;
                this.mstData.TAC_ABTRTYPE_PK = item.trans.PK;
                this.mstData.DESCRIPTION = item.trans.DESCRIPT;
                this.mstData.DESCRIPTION_LOCAL = item.trans.DESCRIPTLOCAL;
                this.mstData.DESCRIPTION_FOREIGN = item.trans.DESCRIPTKOR;
                this.OnAddDetail(item.debit, 'D');
                this.OnAddDetail(item.credit, 'C');
            }
        },
        rtnPLCenter(item) {
            this.OnUpdateDetail(item);
        },
        rtnDynamicDialog(item) {
            this.OnUpdateDetail(item);
        },
        rtnEmployeeAdvDialog(item) {
            this.mstData.TR_PERSON = item.CODE + " - " + item.NAME;
            this.mstData.TAC_EMPLOYEE_ADV_PK = item.PK;
        },
        rtnApplyInvoiceInfo(item) {
            // this.ctlList = this.$refs.grdControl.getDataSource();
            // for (let i = 0; i < this.ctlList.length; i++) {
            //     var ctlList_ITEM_ALIAS = this.ctlList[i].ITEM_ALIAS;
            //     if (ctlList_ITEM_ALIAS == 'INVOICE DATE') {
            //         this.ctlList[i].ITEM_CODE = item.INVOICE_DATE2;
            //     } else if (ctlList_ITEM_ALIAS == 'INVOICE NO') {
            //         this.ctlList[i].ITEM_CODE = item.INVOICE_NO;
            //     } else if (ctlList_ITEM_ALIAS == 'SERIAL NO') {
            //         this.ctlList[i].ITEM_CODE = SERIAL_NO;
            //     } else if (ctlList_ITEM_ALIAS == 'APPLY INVOICE') {
            //         this.ctlList[i].ITEM_CODE = item.INVOICE_NO + ' [ ' + item.CCY + ' ][ ' + item.END_TRANS_AMT2 + ' ]';
            //     } else if (this.ctlList[i].TAC_ABACCTITEM_PK == "-1") {
            //         this.ctlList[i].ITEM_CODE = item.PARTNER_ID;
            //         this.ctlList[i].ITEM_NAME = item.PARTNER_NAME;
            //         this.ctlList[i].TABLE_NM = "TCO_BUSPARTNER";
            //         this.ctlList[i].TABLE_PK = item.PK;
            //     }
            //     if (this.ctlList[i]._rowstatus !== "i") {
            //         this.ctlList[i]._rowstatus = "u";
            //     }
            // }
        },
        getExchangeRate(p_ccy) {
            for (let i = 0; i < this.cbo_exChangeRate.length; i++) {
                if (this.cbo_exChangeRate[i].CCY == p_ccy) {
                    return this.cbo_exChangeRate[i].TTM_RATE;
                }
            }
        },
        OnCheckOrdDrCr(newData, value, currentRowData) {
            newData.DRCR_TYPE = value
            var _sortgridDetail = this.$refs.gridDetail.getDataSource().filter(x => x.DRCR_TYPE == value).sort((a, b) => a.DRCR_ORD - b.DRCR_ORD);
            var ord = 1;
            if (_sortgridDetail.length > 0) {
                ord = _sortgridDetail[_sortgridDetail.length - 1].DRCR_ORD;
                ord++;
            }
            newData.DRCR_ORD = ord;

            _sortgridDetail = this.$refs.gridDetail.getDataSource().filter(x => x.DRCR_TYPE != value).sort((a, b) => a.DRCR_ORD - b.DRCR_ORD);
            var ord1 = 0;
            _sortgridDetail.forEach((e) => {
                ord1++;
                e.DRCR_ORD = ord1;
            });
        },
        onChangeCCY(newData, value, currentRowData) {
            const ex_rate = this.getExchangeRate(value);
            if (ex_rate > 0 && ex_rate != undefined) {
                newData.CCY = value;
                newData.TR_RATE = ex_rate;
                newData.BK_AMT = Math.round((currentRowData.TR_AMT * newData.TR_RATE) / currentRowData.BK_EX_RATE, 2);
            } else {
                this.showNotification("danger", this.$t("not_found_ex_rate") + "[" + value + "]", "", 3000);
            }
        },
        BuildDynamicHeader(p_table_nm) {
            self = this;
            let header = [];
            if (p_table_nm == "TAC_BFBENEFICIARY") {
                header = [{
                        dataField: "CODE",
                        caption: this.$t("account_no")
                    },
                    {
                        dataField: "NAME",
                        caption: this.$t("bank_name")
                    },
                    {
                        dataField: "PARTNER_NAME",
                        caption: this.$t("partner_name")
                    },
                    {
                        dataField: "CCY",
                        caption: this.$t("ccy")
                    },
                    {
                        dataField: "BRANCH",
                        caption: this.$t("branch")
                    }
                ];
                return header;
            } else if (p_table_nm == "TCO_BUSPLACE") {
                header = [{
                        dataField: "CODE",
                        caption: this.$t("location_id")
                    },
                    {
                        dataField: "NAME",
                        caption: this.$t("location_name")
                    }
                ];
                return header;
            } else if (p_table_nm == "TAC_ABITEMCODE") {
                header = [{
                        dataField: "CODE",
                        caption: this.codeLabel
                    },
                    {
                        dataField: "NAME",
                        caption: this.nameLabel
                    }
                ];
                return header;
            } else if (p_table_nm == "TAC_EMPLOYEE_ADV") {
                header = [{
                        dataField: "ORG_NM",
                        caption: this.$t("organization_name")
                    },
                    {
                        dataField: "CODE",
                        caption: this.$t("employee_id")
                    },
                    {
                        dataField: "NAME",
                        caption: this.$t("full_name")
                    },
                    {
                        dataField: "FULL_FNAME",
                        caption: this.$t("full_fname")
                    },
                    {
                        dataField: "JOIN_DT",
                        caption: this.$t("join_date")
                    },
                    {
                        dataField: "PL_NM",
                        caption: this.$t("pl_name")
                    }
                ];
                return header;
            } else if (p_table_nm == "TAC_ABDEPOMT") {
                header = [{
                        dataField: "CODE",
                        caption: this.codeLabel
                    },
                    {
                        dataField: "NAME",
                        caption: this.nameLabel
                    },
                    {
                        dataField: "ACCOUNT_NO",
                        caption: this.$t("account_no")
                    },
                    {
                        dataField: "CCY",
                        caption: this.$t("ccy")
                    },
                    {
                        dataField: "BRANCH",
                        caption: this.$t("branch")
                    }
                ];
                return header;
            } else if (p_table_nm == "TAC_NOTE_MST") {
                header = [{
                        dataField: "CODE",
                        caption: this.$t("note_no")
                    },
                    {
                        dataField: "TR_DATE",
                        caption: this.$t("trans_date"),
                        dataType: "date",
                        format: this.curLang.DATE_FORMAT
                    },
                    {
                        dataField: "TR_BOOKAMT",
                        caption: this.$t("amount"),
                        customizeText: function ({
                            value
                        }) {
                            return `${self._formatNumber(value, 0)}`;
                        }
                    },
                    {
                        dataField: "PARTNER_ID",
                        caption: this.$t("partner_id")
                    },
                    {
                        dataField: "PARTNER_NAME",
                        caption: this.$t("partner_name")
                    },
                    {
                        dataField: "PUBLISHER",
                        caption: this.$t("publisher")
                    },
                    {
                        dataField: "NAME",
                        caption: this.$t("issue_date"),
                        dataType: "date",
                        format: this.curLang.DATE_FORMAT
                    },
                    {
                        dataField: "EXPIRATION_DATE",
                        caption: this.$t("expired_date"),
                        dataType: "date",
                        format: this.curLang.DATE_FORMAT
                    }
                ];
                return header;
            } else if (p_table_nm == "BUDGET_TYPE") {
                header = [{
                        dataField: "INOUT_NAME",
                        caption: this.$t("inout_nm")
                    },
                    {
                        dataField: "BUDGET_CODE",
                        caption: this.$t("budget_cd")
                    },
                    {
                        dataField: "BUDGET_NM",
                        caption: this.$t("budget_nm")
                    },
                    {
                        dataField: "DESCRIPTION_NM",
                        caption: this.$t("description")
                    }
                ];
                return header;
            } else if (p_table_nm == "GRID_LEFT") {
                const head1 = [{
                        dataField: "PK",
                        caption: this.$t("seq"),
                        width: "auto"
                    },
                    {
                        dataField: "VOUCHER_NO",
                        caption: this.$t("voucher_no"),
                        width: "auto"
                    },
                    {
                        dataField: "TR_DATE",
                        caption: this.$t("tr_date"),
                        width: "auto",
                        dataType: "date",
                        format: this.curLang.DATE_FORMAT
                    },
                    {
                        dataField: "TR_TYPE",
                        caption: this.$t("tr_type"),
                        width: "auto"
                    },
                    {
                        dataField: "TR_TPNM",
                        caption: this.$t("tr_tpnm"),
                        width: "auto"
                    },
                    {
                        dataField: "BK_TOTAL_AMT",
                        caption: this.$t("bk_total_amt"),
                        width: "auto",
                        alignment: "right"
                    },
                    {
                        dataField: "DESCRIPTION",
                        caption: this.$t("description"),
                        width: "auto"
                    },
                    {
                        dataField: "TR_STATUS",
                        caption: this.$t("status"),
                        width: "auto"
                    },
                    {
                        dataField: "CRT_BY",
                        caption: this.$t("crt_by"),
                        width: "auto"
                    },
                    {
                        dataField: "CANCEL_CAUSE",
                        caption: this.$t("cancel_cause"),
                        width: "auto"
                    }
                ];
                return head1;

            } else if (p_table_nm == "GRID_DETAIL") {
                const self = this;
                const head1 = [{
                        dataField: "SEQ",
                        caption: this.$t("no"),
                        allowEditing: false,
                        width: 30,
                        fixed: 'true'
                    }, {
                        dataField: "DRCR_TYPE",
                        caption: this.$t("drcr_type"),
                        allowEditing: true,
                        width: 70,
                        lookup: {
                            displayExpr: "NAME",
                            valueExpr: "CODE",
                            dataSource: [{
                                CODE: 'D',
                                NAME: self.$t('debit')
                            }, {
                                CODE: 'C',
                                NAME: self.$t('credit')
                            }]
                        },
                        setCellValue: function (newData, value, currentRowData) {
                            self.OnCheckOrdDrCr(newData, value, currentRowData);
                        },
                        fixed: 'true'
                    },
                    {
                        dataField: "TYPE_REF",
                        caption: this.$t("ref"),
                        allowEditing: true,
                        width: 50,
                        fixed: 'true'
                    },
                    {
                        dataField: "AC_CODE",
                        caption: this.$t("account_code"),
                        allowEditing: false,
                        width: 90,
                        fixed: 'true'
                    },
                    {
                        dataField: "AC_NM",
                        caption: this.$t("account_name"),
                        allowEditing: false,
                        width: 80
                    },
                    {
                        dataField: "AC_CODE_OFFSET",
                        caption: this.$t("account_code"),
                        allowEditing: false,
                        width: 90,
                        fixed: 'true'
                    },
                    {
                        dataField: "AC_NM_OFFSET",
                        caption: this.$t("account_name"),
                        allowEditing: false,
                        width: 80
                    },
                    {
                        dataField: "CCY",
                        caption: this.$t("ccy"),
                        setCellValue: function (newData, value, currentRowData) {
                            self.onChangeCCY(newData, value, currentRowData);
                        },
                        lookup: {
                            displayExpr: "CODE",
                            valueExpr: "CODE",
                            dataSource: this.cbo_Ccy
                        },
                        width: 80
                    },
                    {
                        dataField: "TR_RATE",
                        caption: this.$t("ex_rate"),
                        width: 80,
                        setCellValue: function (newData, value, currentRowData) {
                            if (value > 0) {
                                newData.TR_RATE = value;
                                newData.BK_AMT = (
                                    (currentRowData.TR_AMT * newData.TR_RATE) /
                                    currentRowData.BK_EX_RATE
                                ).toFixed(self.precision);
                                if (newData.TR_AMT == 0 || newData.TR_AMT == null) {
                                    newData.ACTUAL_EX_RATE = 0;
                                } else {
                                    newData.ACTUAL_EX_RATE = (
                                        newData.BK_AMT / currentRowData.TR_AMT
                                    ).toFixed(2);
                                }
                                self.onSumDrCrAmt();
                            }
                        }
                    },
                    {
                        dataField: "TR_AMT",
                        caption: this.$t("trans_amt"),
                        width: 130,
                        customizeText: function ({
                            value
                        }) {
                            return `${self._formatNumber(value, 2)}`;
                        },
                        setCellValue: function (newData, value, currentRowData) {
                            //if (value >= 0) 
                            {
                                newData.TR_AMT = value;
                                newData.BK_AMT = ((newData.TR_AMT * currentRowData.TR_RATE) / currentRowData.BK_EX_RATE).toFixed(self.precision);

                                if (newData.TR_AMT == 0 || newData.TR_AMT == null) {
                                    newData.ACTUAL_EX_RATE = 0;
                                } else {
                                    newData.ACTUAL_EX_RATE = (newData.BK_AMT / newData.TR_AMT).toFixed(2);
                                }
                                self.onSumDrCrAmt();
                            }
                        }
                    },
                    {
                        dataField: "BK_AMT",
                        caption: this.$t("book_amt"),
                        width: 130,
                        customizeText: function ({
                            value
                        }) {
                            return `${self._formatNumber(value, self.precision)}`;
                        },
                        setCellValue: function (newData, value, currentRowData) {
                            //if (value >= 0) 
                            {
                                newData.BK_AMT = value;
                                if (newData.TR_AMT == 0 || newData.TR_AMT == null) {
                                    newData.ACTUAL_EX_RATE = 0;
                                } else {
                                    newData.ACTUAL_EX_RATE = (
                                        newData.BK_AMT / currentRowData.TR_AMT
                                    ).toFixed(2);
                                }
                                self.onSumDrCrAmt();
                            }
                        }
                    },
                    {
                        dataField: "DESCRIPTION",
                        caption: this.$t("description"),
                        width: 200
                    },
                    {
                        dataField: "DESCRIPTION_LOCAL",
                        caption: this.$t("description_local"),
                        width: 200
                    },
                    {
                        dataField: "BUSPARTNER_ID",
                        caption: this.$t("partner_id"),
                        width: 80,
                        allowEditing: false,
                    },
                    {
                        dataField: "BUSPARTNER_LNM",
                        caption: this.$t("partner_nm"),
                        width: 100,
                        allowEditing: false,
                    },
                    {
                        dataField: "PL_CD",
                        caption: this.$t("pl_cd"),
                        width: 80,
                        allowEditing: false,
                    },
                    {
                        dataField: "PL_NM",
                        caption: this.$t("pl_nm"),
                        width: 100,
                        allowEditing: false,
                    },
                    {
                        dataField: "BANK_ID",
                        caption: this.$t("bank_acc_no"),
                        width: 80,
                        allowEditing: false,
                    },
                    {
                        dataField: "FORM_NO",
                        caption: this.$t("form_no"),
                        width: 80,
                        allowEditing: true,
                    },
                    {
                        dataField: "SERIAL_NO",
                        caption: this.$t("serial_no"),
                        width: 80,
                        allowEditing: true,
                    },
                    {
                        dataField: "INVOICE_DT",
                        caption: this.$t("invoice_dt"),
                        width: 80,
                        dataType: 'date',
                        allowEditing: true,
                    },
                    {
                        dataField: "INVOICE_NO",
                        caption: this.$t("invoice_no"),
                        width: 80,
                        allowEditing: true,
                    },
                    {
                        dataField: "TAX_DESCRIPTION",
                        caption: this.$t("tax_description"),
                        width: 80,
                        allowEditing: true,
                    },
                    {
                        dataField: "TAX_RATE",
                        caption: this.$t("tax_rate"),
                        width: 80,
                        allowEditing: false,
                    },
                    {
                        dataField: "NET_AMOUNT",
                        caption: this.$t("net_amount"),
                        width: 80,
                        allowEditing: true,
                        dataType: 'number'
                    },
                    {
                        dataField: "DECLARE_NO",
                        caption: this.$t("declare_no"),
                        width: 80
                    },
                    {
                        dataField: "DECLARE_DT",
                        caption: this.$t("declare_dt"),
                        width: 80,
                        dataType: 'date'
                    },
                    {
                        dataField: "LC_NO",
                        caption: this.$t("lc_no"),
                        width: 80
                    },
                    {
                        dataField: "BK_EX_RATE",
                        caption: this.$t("book_ex_rate"),
                        width: 80
                    },
                    {
                        dataField: "ACTUAL_EX_RATE",
                        caption: this.$t("actual_ex_rate"),
                        width: 80,
                        allowEditing: true
                    },
                    {
                        dataField: "DESCRIPTION_FOREIGN",
                        caption: this.$t("description_foreign")
                    }, {
                        dataField: "DRCR_ORD",
                        caption: this.$t("ord"),
                        allowEditing: false,
                        width: 30
                    },
                ];
                return head1;
            }
        },
        async OnPrint() {
            const lst_print_amt_info = await this._getCommonCode("TPS0055", "0");
            const print_amt_info = lst_print_amt_info.find(x => x.DEF_YN == "Y");
            const lst_CIRCULARS = await this._getCommonCode("AC150001", "0");
            const CIRCULARS_info = lst_CIRCULARS[0].CODE;
            var company_info = this.cbo_Company.find(x => x.PK == this.sel_Company);
            var report_info = this.cbo_ReportType.find(x => x.CODE == this.sel_ReportType);
            if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
                var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "GFQC0016";
                this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
                return;
            }
            var R_FILE_TYPE = (report_info.VAL8 == '' || report_info.VAL8 == 'null' || report_info.VAL8 == null ? '.xlsx' : report_info.VAL8); // report type
            var PrintYN = (reportInfo.VAL9 == '' || reportInfo.VAL9 == 'null' || reportInfo.VAL9 == null ? 'N' : reportInfo.VAL8); //print yn
            var param = [{
                P_RPT_ID: report_info.VAL1,
                P_RPT_URL: report_info.VAL2,
                P_RPT_FILE: report_info.VAL3,
                P_FILE_TYPE: R_FILE_TYPE,
                P_COMP_ID: company_info.PARTNER_ID,
                P_COMP_NM: company_info.TEXT,
                P_COMP_TAX: company_info.TAX_CODE,
                P_COMP_ADD: company_info.ADDR2,
                P_COMPANY: this.mstData.TCO_COMPANY_PK,
                P_SEQ: this.mstData.PK,
                P_BOOK_CCY: this.txtBookCCY,
                P_CIRCULARS: CIRCULARS_info,
                P_PRINT_AMOUNT: print_amt_info.CODE,
            }];

            var file_nm = report_info.VAL1 + "_" + report_info.NAME + "_" + this.user.USER_ID + R_FILE_TYPE;
            var url_path = "/report/" + report_info.VAL1 + "/" + report_info.VAL3;
            try {
                const result = await this.$axios.$get(url_path, {
                    responseType: "blob",
                    params: {
                        para: param
                    }
                });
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
};
/*==================================================================== END export default  ========================================================================================*/
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
<!-- VNG-154 dvg -->
