<template>
<div id="frm6097030">
    <GwGridLayout dense colsPerRow="1" @callBackHeight="parentHeight = $event">
        <div colspan="4" class="d-flex justify-start ">
            <BaseButton :icon_type="btnIconType" :disabled="isProcessing" :btn_text="$t('show_detail_item')" @onclick="onClick('ShowItem')" />
            <BaseButton icon_type="flow" :btn_text="$t('send_flow')" :disabled="isProcessing" @onclick="onFlowsSendArticle" />
            <BaseButton :icon_type="btnIconTypeAcc" :btn_text="$t('set_account_invoice')" :disabled="isProcessing" @onclick="onClick('ShowAccount')" />
            <BaseButton :icon_type="btnIconTypeImp" :btn_text="$t('import_invoice')" :disabled="isProcessing" @onclick="onClick('ShowImp')" />
        </div>
        <!-- [B] Button  -->
        <div colspan="8" class="d-flex justify-end">
            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onSearch" />
            <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onSave" :disabled="isProcessing||lCheckProcess||selProcessYn=='ALL'" />
            <BaseButton icon_type="view" :btn_text="$t('view')" :disabled="isProcessing" @onclick="onView()" />
            <BaseButton icon_type="confirm" :btn_text="$t('process')" :disabled="isProcessing||(selProcessYn!='N'&&selProcessYn!='ALL')" @onclick="onProcess()" />
            <BaseButton icon_type="cancel" :btn_text="$t('reverse')" :disabled="isProcessing||(selProcessYn!='Y'&&selProcessYn!='ALL')" @onclick="onReplicate()" />
        </div>
        <!-- [B] Company   -->
        <BaseSelect colspan="2" :label="$t('company')" v-model="selCompany" :lstData="cboCompany" item-value="PK" item-text="TEXT" />
        <!-- [B] BizPlace  -->
        <BaseSelect colspan="2" :label="$t('biz_place')" v-model="selBizPlace" :lstData="cboBizPlace" item-value="PK" item-text="TEXT" />
        <!-- [B] Month  -->
        <BaseDatePicker colspan="1" month default :label="$t('month')" v-model="month" />
        <BaseDatePicker colspan="1" start :label="$t('trans_date_from')" v-model="transDateFrom" />
        <BaseDatePicker colspan="1" end :label="$t('trans_date_to')" v-model="transDateTo" />
        <!-- [B] Process Yes No  -->
        <BaseSelect colspan="1" :label="$t('process_yn')" v-model="selProcessYn" :lstData="cboProcessYn" item-value="CODE" item-text="NAME" />
        <!-- [B] Voicher I/O/1/2 AP/AR/AP Other/AR Other  -->
        <BaseSelect colspan="2" :label="$t('voucher_io')" v-model="selVoucherIO" :lstData="cboVoucherIO" item-value="CODE" item-text="NAME" @change="onChangVoucher" />
        <!-- [B] Purpose Account  -->
        <BaseSelect colspan="2" :label="$t('purpose_account')" v-model="selPurposeAcc" :lstData="cboPurposeAcc" item-value="CODE" item-text="NAME">
            <template v-slot:append>
                <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" @click="onFill">mdi-content-duplicate</v-icon>
                    </template>
                </v-tooltip>
            </template>
        </BaseSelect>
        <!-- [B] Customer  -->
        <BaseInput colspan="4" :label="$t('customer')" v-model="txtCustomer_CD" @dblClick="$refs.partnerDialog.dialogIsShow = true">
            <template v-slot:append>
                <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" @click="$refs.partnerDialog.dialogIsShow = true">mdi-window-restore</v-icon>
                    </template>
                </v-tooltip>
                <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" @click="txtCustomer_CD = ''">mdi-eraser</v-icon>
                    </template>
                </v-tooltip>
            </template>
        </BaseInput>
        <!-- [B] Invoice Type  -->
        <BaseSelect colspan="1" :label="$t('invoice_type')" v-model="selInvoiceType" :lstData="cboInvoiceType" item-value="CODE" item-text="NAME" :text_all="$t('all')" :key_all="'A'"></BaseSelect>
        <!-- [B] Form No  -->
        <BaseInput colspan="1" :label="$t('form_no')" v-model="txtForm_No" />
        <!-- [B] Serial No  -->
        <BaseInput colspan="1" :label="$t('serial_no')" v-model="txtSerial_No" />
        <!-- [B] Incoive No  -->
        <BaseInput colspan="2" :label="$t('invoice_no')" v-model="txtInvoice_No" />
        <!-- [B] Document No  -->
        <BaseInput colspan="2" :label="$t('document_no')" v-model="txtDocumentNo" />
        <!-- [B] Seq No  -->
        <BaseInput colspan="1" :label="$t('seq')" v-model="txtPurPose_Acount" />
        <!-- [B] Trans Type  -->
        <v-sheet colspan="3" :class="!ShowDetailAcc ? 'd-none' : 'd-flex'">
            <BaseSelect :label="$t('trans_type')" v-model="selTransType" :lstData="cboTransType" item-value="CODE" item-text="NAME" @change="onChangeTrans" />
            <template>
                <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" @click="onFillALL">mdi-eraser</v-icon>
                    </template>
                </v-tooltip>
                <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                        <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onFillTransType" v-on="on">
                            <v-icon>mdi-content-duplicate</v-icon>
                        </v-btn>
                    </template>
                    <span>{{ $t("fill") }}</span>
                </v-tooltip>
            </template>
        </v-sheet>
        <!-- [B] Account 1  -->
        <BaseInput v-show="ShowDetailAcc" colspan="3" :label="$t('account_ar')" v-model="txt_AccCd_DR" @dblClick="$refs.accountDialog1.dialogIsShow = true">
            <template v-slot:append>
                <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" @click="$refs.accountDialog1.dialogIsShow = true">mdi-window-restore</v-icon>
                    </template>
                </v-tooltip>
                <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" @click="txt_AccNm_DR = '', txt_AccCd_DR = '', txt_AccPk_DR = ''">mdi-eraser</v-icon>
                    </template>
                </v-tooltip>
                <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" @click="onFillDR">mdi-content-duplicate</v-icon>
                    </template>
                </v-tooltip>
            </template>
        </BaseInput>
        <!-- [B] Accout 2  -->
        <BaseInput v-show="ShowDetailAcc" colspan="3" :label="$t('account_cr_rev')" v-model="txt_AccCd_CR_REV" @dblClick="$refs.accountDialog2.dialogIsShow = true">
            <template v-slot:append>
                <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" @click="$refs.accountDialog2.dialogIsShow = true">mdi-window-restore</v-icon>
                    </template>
                </v-tooltip>
                <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" @click="txt_AccNm_CR_REV = '', txt_AccCd_CR_REV = '', txt_AccPk_CR_REV = ''">mdi-eraser</v-icon>
                    </template>
                </v-tooltip>
                <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" @click="onFillREV">mdi-content-duplicate</v-icon>
                    </template>
                </v-tooltip>
            </template>
        </BaseInput>
        <!-- [B] Account VAT  -->
        <BaseInput v-show="ShowDetailAcc" colspan="3" :label="$t('account_cr_vat')" v-model="txt_AccCd_CR_VAT" @dblClick="$refs.accountDialog3.dialogIsShow = true">
            <template v-slot:append>
                <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" @click="$refs.accountDialog3.dialogIsShow = true">mdi-window-restore</v-icon>
                    </template>
                </v-tooltip>
                <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" @click="txt_AccNm_CR_VAT = '', txt_AccCd_CR_VAT = '', txt_AccPk_CR_VAT = ''">mdi-eraser</v-icon>
                    </template>
                </v-tooltip>
                <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" @click="onFillVAT">mdi-content-duplicate</v-icon>
                    </template>
                </v-tooltip>
            </template>
        </BaseInput>
        <!-- [B] Import By List Commcode  -->
        <GwImportExcelFile colspan="5" v-show="ShowDetailImp" :label="$t('import_ar_invoice')" :impMultipleTemp="imp_MultipleTemp" :impCboTemp="cboTemplate" @onrtnseltemp="selTemplate=$event" :impAddParam="[this.selCompany, this.selBizPlace, this.selVoucherIO, this.selTransType]" @onAfterImport="onAfterImport" />

        <!-- [B] Tota Rows Data  -->
        <!-- <div colspan="1" class="error--text font-weight-bold">
            {{ $t("total_rows") }}: {{ total_rows }}
        </div> -->
        <!-- [B] Base Checkbox Show Item Detail -->
        <!-- <BaseCheckbox colspan="1" v-model="ShowDetailItem" :label="$t('show_detail_item')" true-value="Y" false-value="N" /> -->
        <!-- [B] Grid Data  -->
        <BaseGridView colspan="12" ref="gridSearch" :selectionmode="'multiplecellsextended'" :max_height="grdInitSHeight" :header="deInquiryHeaders" @setDataSource="onAfterLoad" :sel_procedure="proc.grdSSel" :upd_procedure="proc.grdSUpd" :filter_paras="gridSelPara" :update_paras="gridUpdPara" @onSelectionChanged="selectionGrid" @cellDblClick="selectInquiryRow" @cellClick="onCellClickItem" />
        <!-- [B] Grid Data Item -->
        <!-- [B] Account 1  -->
         <BaseInput colspan="3" v-show="ShowDetailItem" :label="$t('account_ar')" v-model="setAccountDetail.AC_DR_NM" @dblClick="ClickDAccount('DR')">
            <template v-slot:append>
                <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" @click="ClickDAccount('DR')">mdi-window-restore</v-icon>
                    </template>
                </v-tooltip>
                <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" @click="setAccountDetail.AC_DR_PK = '', setAccountDetail.AC_DR_NM = ''">mdi-eraser</v-icon>
                    </template>
                </v-tooltip>
                <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" @click="setDataGrdDetail1('DR')">mdi-content-duplicate</v-icon>
                    </template>
                </v-tooltip>
            </template>
        </BaseInput> 
        <!-- [B] Accout 2  -->
        <BaseInput colspan="3"  v-show="ShowDetailItem" :label="$t('account_cr_rev')" v-model="setAccountDetail.AC_CR_NM" @dblClick="ClickDAccount('CR')">
            <template v-slot:append>
                <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" @click="ClickDAccount('CR')">mdi-window-restore</v-icon>
                    </template>
                </v-tooltip>
                <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" @click="setAccountDetail.AC_CR_PK='',setAccountDetail.AC_CR_NM=''">mdi-eraser</v-icon>
                    </template>
                </v-tooltip>
                <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" @click="setDataGrdDetail2('CR')">mdi-content-duplicate</v-icon>
                    </template>
                </v-tooltip>
            </template>
        </BaseInput> 
        <!-- [B] Account 3  -->
        <BaseInput v-show="ShowDetailItem" colspan="3" :label="$t('account_cr_vat')" v-model="setAccountDetail.AC_VAT_NM" @dblClick="ClickDAccount('VAT')">
            <template v-slot:append>
                <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" @click="ClickDAccount('VAT')">mdi-window-restore</v-icon>
                    </template>
                </v-tooltip>
                <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" @click="setAccountDetail.AC_VAT_PK='',setAccountDetail.AC_VAT_NM=''">mdi-eraser</v-icon>
                    </template>
                </v-tooltip>
                <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" @click="setDataGrdDetail3('VAT')">mdi-content-duplicate</v-icon>
                    </template>
                </v-tooltip>
            </template>
        </BaseInput> 
        <div colspan="3" class="d-flex justify-end" v-show="ShowDetailItem">
            <BaseButton v-show="ShowDetailItem" icon_type="save" :btn_text="$t('update_account')" @onclick="onSaveDetail" :disabled="(isProcessing||!lCheckReMapping)&&lCheckProcess||selProcessYn=='ALL'" />
            <!-- <BaseButton v-show="ShowDetailItem" icon_type="confirm" :btn_text="$t('re_mapping')" :disabled="isProcessing||!lCheckReMapping" @onclick="onReProcess()" /> -->
        </div>
        <div colspan="12" v-show="ShowDetailItem">
            <BaseGridView colspan="12" ref="gridDetail" :selectionmode="'multiplecellsextended'"  :labelInfo="grdDLabelInfo" :max_height="grdInitDHeight" :header="grdDInitHeader" :sel_procedure="proc.grdDSel" :filter_paras="grdDSelPara" @cellDblClick="cellDblClickGridDetail" :upd_procedure="proc.grdDUpd" @setDataSource="setDataSourceGrdItem" :update_paras="gridDUpdPara" />
        </div>
    </GwGridLayout>

    <!-- [B] List Include Popup  -->
    <GwLoading :visible="gwLoading" />
    <partner-dialog ref="partnerDialog" @callBackData="mappingPartner" :companyPK="this.selCompany" :bizPlace="this.selBizPlace==''?0:this.selBizPlace"></partner-dialog>
    <account-dialog ref="accountDialog1" @returnAccountInfo="mappingAccountDR"></account-dialog>
    <account-dialog ref="accountDialog2" @returnAccountInfo="mappingAccountREV"></account-dialog>
    <account-dialog ref="accountDialog3" @returnAccountInfo="mappingAccountVAT"></account-dialog>
    <account-dialog ref="accountDDialog" @returnAccountInfo="mappingDAccount"></account-dialog>
    <account-slip-dialog ref="accountSlipDialog" :seqArray="seqArray" :currentSeq="currentSeq" :bizPlace="bizPlace" />
</div>
</template>

<script>
export default {
    layout: "default",
    middleware: "user",

    components: {
        AccountSlipDialog: () => import("@/components/dialog/AccountSlipDialog"),
        GwImportExcelFile: () => import("@/components/control/GwImportExcelFile.vue"),
        partnerDialog: () => import("@/components/dialog/PartnerEiDialog"),
        accountDialog: () => import("@/components/dialog/AccountDialog"),
    },

    data: () => ({
        gwLoading: false,
        btnPrint: true,
        parentHeight: 0,
        lCheckProcess: false,
        txtPurPose_Acount: "",
        txtDocumentNo: "",
        txtCustomer_CD: "",
        txtCustomer_NM: "",
        txtCustomer_Pk: "",
        txtPL_NM: "",
        seqArray: [],
        currentSeq: null,
        cboBizPlace: [],
        selBizPlace: 0,
        txtForm_No: "",
        txtSerial_No: "",
        txtInvoice_No: "",
        cboCompany: [],
        selCompany: null,
        voucherNo: "",
        seq: "",
        status: "2",
        transDateFrom: "",
        transDateTo: "",
        accCodeType: null,
        PK: "",
        inPK: "",
        in: "",
        selPurposeAcc: "",
        cboPurposeAcc: [],
        selTransType: "",
        cboTransType: [],
        dialogTitle: "",
        codeType: null,
        moreParas: [],
        dxg_gridSearch: [],
        reportTypeList: [],
        selectedReportType: "",
        tab: null,
        dailyEntryInquiryList: [],
        cashFlowAmtDirectList: [],
        cashFlowAmtIndirectList: [],
        dailyEntryACCDList: [],
        dailyEntryPartnerList: [],
        cboProcessYn: [],
        selProcessYn: "N",
        month: "",
        total_rows: 0,
        impEndCol: 15, // 18
        imp_template_file: 'report/60/97/rpt_6097030_TAX.xlsx', //'report/60/97/rpt_6097030_WB.xlsx'
        imp_store_prod: 'AC_IMP_6097030_UPLOAD_TAX', //AC_IMP_6097030_UPLOAD_WB
        arrGridData: [],
        txt_AccNm_DR: "",
        txt_AccPk_DR: "",
        txt_AccCd_DR: "",
        txt_AccNm_CR_REV: "",
        txt_AccCd_CR_REV: "",
        txt_AccPk_CR_REV: "",
        txt_AccNm_CR_VAT: '',
        txt_AccCd_CR_VAT: '',
        txt_AccPk_CR_VAT: '',
        cboVoucherIO: [],
        selVoucherIO: "",
        flowProjectId: "220993",
        flowTitle: 'gVas System Test report article for user',
        flowContent: 'A/R incoice, A/P invoice report',
        flowFileName: 'AR-AP-Invoice Convert Data.xlsx',
        flowFileBase64String: '',
        lstImportData: "",
        importDataList: [],
        imp_MultipleTemp: true,
        selTemplate: [],
        cboTemplate: [],
        selInvoiceType: "",
        cboInvoiceType: [],
        bizPlace: [{
            PK: ""
        }],
        ShowDetailImp: false,
        btnIconTypeImp: "eye_off",
        ShowDetailAcc: false,
        btnIconTypeAcc: "eye_off",
        ShowDetailItem: false,
        grdDLabelInfo: {
            Color: "",
            Class: "",
            Label: ""
        },
        p_tac_wa_tr_arap_pk: 0,
        btnIconType: "eye_off",
        proc: {
            grdDSel: "",
            grdSSel: "",
            grdSUpd: "",
            Company: "",
            BizPlace: "",
            TransType: "",
            AccountList: "",
            View: "",
            Process: "",
            Cancel: ""
        },
        _arrData: [],
        lCheckReMapping: false,
        setAccountDetail: {
            PK: 0,
            AC_CD: ""
        }
    }),
    watch: {
        month(val) {
            if (val) {
                this.transDateFrom = val + "01";
                this.transDateTo = val + this._maxDateOfMonth(val);
            }
        },
        selTemplate(val) {

        },
        ShowDetailItem(val) {
            if (val) {

            }
        },
        selCompany(val) {
            if (val) {
                this.getBizPlace();
                this.getTransType();
                this.initCboFrm(this._arrData, val)
            }
        },
        selProcessYn(val) {
            if (val) {
                this.lCheckProcess = val == 'N' ? false : true;
            }
        }
    },
    async created() {
        await this._getFrmSetting("6097030").then((data) => {
            this.initProcedureNm(data).then((res) => {
                this.getCompanyInfo();
            });
            this._arrData = data;
        });

    },
    computed: {
        user() {
            return this.$store.getters["auth/user"];
        },
        limitHeight() {
            if (this.$vuetify.breakpoint.smAndUp) {
                return this.windowHeight - this.windowHeight * 0.32;
            }
        }, // this.windowHeight },
        grdInitSHeight() {
            let _grdInitSHeight = 0;
            let showItem = this.ShowDetailItem ? 2.5 : 5;
            let showAcc = this.ShowDetailAcc ? 40 : 0;
            let showImp = this.ShowDetailImp ? 40 : 0;

            _grdInitSHeight = ((this.parentHeight - this.parentHeight * 0.2) / 5 * showItem) - (showAcc + showImp);

            return _grdInitSHeight;
        },
        grdInitDHeight() {
            let _grdInitSHeight = 0;
            let showItem = this.ShowDetailItem ? 2 : 0;
            let showAcc = this.ShowDetailAcc ? 40 : 10;
            let showImp = this.ShowDetailImp ? 40 : 10;

            _grdInitSHeight = (((this.parentHeight - this.parentHeight * 0.2) / 5 * showItem) - (showAcc + showImp));
            return _grdInitSHeight;
        },
        gridUpdPara() {
            let _gridUpdPara = ['PK', 'TCO_COMPANY_PK', 'TCO_BUSPLACE_PK', 'INVOICE_DATE',
                'VOUCHER_NO', 'BUYER_NAME', 'TOTAT_AMOUNT', 'INVOICE_STATUS', 'ACCOUNT_REMARK', 'VAT_AMOUNT', 'NET_AMOUNT', 'DIS_AMOUNT', 'CCY',
                'BUYER_TAXCODE', 'FORM_NO', 'SERIAL_NO', 'INVOICE_NO', 'JE_SOURCE', 'GROUP_KEY', 'IMP_SEQ', 'TAC_FILES_PK', 'TR_TIME', 'PROCESS_YN',
                'SELLER_NAME', 'SELLER_TAXCODE', 'TAC_ABACCTCODE_PK_DR', 'TAC_ABACCTCODE_PK_CR_REV', 'TAC_ABACCTCODE_PK_CR_VAT', 'PURPOSE'
            ];
            return _gridUpdPara
        },
        gridSelPara() {
            let _gridSelPara = [this.selCompany, this.selBizPlace, this.transDateFrom, this.transDateTo, this.txtForm_No, this.txtSerial_No, this.txtCustomer_CD,
                this.txtDocumentNo, this.txtPurPose_Acount, this.selProcessYn, this.selVoucherIO, this.selInvoiceType, this.txtInvoice_No
            ];
            return _gridSelPara;
        },
        gridDUpdPara() {
            let _gridUpdPara = ['PK', 'TAC_ABACCTCODE_PK_DR', 'TAC_ABACCTCODE_PK_CR_REV', 'TAC_ABACCTCODE_PK_CR_VAT', 'PURPOSE'];
            return _gridUpdPara
        },
        grdDSelPara() {
            let _grdDSelPara = [this.p_tac_wa_tr_arap_pk, '', '', ''];
            return _grdDSelPara;
        },
        grdDInitHeader() {
            let _grdDInitHeader = [{
                    dataField: "ITEM_ORD",
                    caption: this.$t("no"),
                    dataType: 'number',
                    formatFloat: 0,
                }, {
                    dataField: "ITEM_CODE",
                    caption: this.$t("item_code"),
                }, {
                    dataField: "ITEM_NAME",
                    caption: this.$t("item_name"),
                }, {
                    dataField: "ITEM_NATURE",
                    caption: this.$t("item_nature"),
                }, {
                    dataField: "UOM",
                    caption: this.$t("uom"),
                }, {
                    dataField: "QUANTITY",
                    caption: this.$t("quantity"),
                    dataType: 'number',
                    formatFloat: 2,
                }, {
                    dataField: "UNIT_PRICE",
                    caption: this.$t("unit_price"),
                    dataType: 'number',
                    formatFloat: 2,
                }, {
                    dataField: "LINE_AMOUNT",
                    caption: this.$t("line_amount"),
                    dataType: 'number',
                    formatFloat: 2,
                }, {
                    dataField: "DISCOUNT_RATIO",
                    caption: this.$t("discount_ratio"),
                    dataType: 'number',
                    formatFloat: 2,
                }, {
                    dataField: "DISCOUNT_AMOUNT",
                    caption: this.$t("discount_amount"),
                    dataType: 'number',
                    formatFloat: 2,
                }, {
                    dataField: "TAX_LINE_AMOUNT",
                    caption: this.$t("tax_line_amount"),
                    dataType: 'number',
                    formatFloat: 2,
                }, {
                    dataField: "TOTAL_LINE_AMOUNT",
                    caption: this.$t("total_line_amount"),
                    dataType: 'number',
                    formatFloat: 2,
                },
                {
                    dataField: "PURPOSE",
                    caption: this.$t("purpose"),
                    allowEditing: true,
                    lookup: {
                        displayExpr: "NAME",
                        valueExpr: "CODE",
                        dataSource: this.cboPurposeAcc,
                    },
                },
                {
                    dataField: "AC_CD_DR",
                    caption: this.$t("ac_cd_dr"),
                },
                {
                    dataField: "AC_CD_CR_REV",
                    caption: this.$t("ac_cd_cr_rev"),
                },
                {
                    dataField: "AC_CD_CR_VAT",
                    caption: this.$t("ac_cd_cr_vat"),
                },
                {
                    dataField: "CHK_STATUS",
                    caption: this.$t("check_status"),
                },
                {
                    dataField: "CHK_ITEM",
                    caption: this.$t("check_item_mapping"),
                }
            ];
            return _grdDInitHeader;
        },
        deInquiryHeaders() {
            const self = this;
            return [{
                    dataField: "NO",
                    caption: this.$t("no"),
                    editable: true
                },
                {
                    dataField: "INVOICE_DATE",
                    caption: this.$t("invoice_dt"),
                    editable: true
                },
                {
                    dataField: "VOUCHER_NO",
                    caption: this.$t("voucher_no"),
                    editable: true
                },
                {
                    dataField: "BUYER",
                    caption: this.$t("buyer"),
                    width: "250",
                    editable: true
                },
                {
                    dataField: "TOTAT_AMOUNT",
                    caption: this.$t("total_amount"),
                    dataType: 'number',
                    formatFloat: 2,
                    editable: true
                },
                {
                    dataField: "AMOUNT_BEFOR_TAX",
                    caption: this.$t("amount_befor_tax"),
                    dataType: 'number',
                    formatFloat: 2,
                    editable: true
                },
                {
                    dataField: "TAX_AMOUNT",
                    caption: this.$t("tax_amount"),
                    type: "number",
                    dataType: 'number',
                    formatFloat: 2,
                    editable: true
                },
                {
                    dataField: "DIS_AMOUNT",
                    caption: this.$t("dis_amount"),
                    type: "number",
                    dataType: 'number',
                    formatFloat: 2,
                    editable: true
                },
                {
                    dataField: "CCY",
                    caption: this.$t("ccy"),
                    editable: true
                },
                {
                    dataField: "TAXCODE",
                    caption: this.$t("taxcode"),
                    editable: true
                },
                {
                    dataField: "FORM_NO",
                    caption: this.$t("form_no"),
                    editable: true
                },
                {
                    dataField: "SERIAL_NO",
                    caption: this.$t("serial_no"),
                    editable: true
                },
                {
                    dataField: "INVOICE_NO",
                    caption: this.$t("invoice_no"),
                    editable: true
                },
                {
                    dataField: "VAT_RATE",
                    caption: this.$t("vat_rate"),
                    editable: true
                },
                {
                    dataField: "PAYMENT",
                    caption: this.$t("payment"),
                    editable: true
                },
                {
                    dataField: "PURPOSE",
                    caption: this.$t("purpose"),
                    editable: true
                },
                {
                    dataField: "MCODE",
                    caption: this.$t("mcode"),
                    editable: true,
                    visible: false
                },
                {
                    dataField: "MNAME",
                    caption: this.$t("mname"),
                    editable: true,
                    visible: false
                },
                {
                    dataField: "TAC_ABACCTCODE_PK_DR",
                    caption: this.$t("tac_abacctcode_pk_dr"),
                    visible: false,
                    editable: true
                },
                {
                    dataField: "AC_CD_DR",
                    caption: this.$t("ac_cd_dr"),
                    editable: true
                },
                {
                    dataField: "TAC_ABACCTCODE_PK_CR_REV",
                    caption: this.$t("tac_abacctcode_pk_cr_rev"),
                    visible: false,
                    editable: true
                },
                {
                    dataField: "AC_CD_CR_REV",
                    caption: this.$t("ac_cd_cr_rev"),
                    editable: true
                },
                {
                    dataField: "TAC_ABACCTCODE_PK_CR_VAT",
                    caption: this.$t("tac_abacctcode_pk_cr_vat"),
                    visible: false
                },
                {
                    dataField: "AC_CD_CR_VAT",
                    caption: this.$t("ac_cd_cr_vat"),
                    editable: true
                },
                // {
                //     dataField: "INVOICE_TYPE",
                //     caption: this.$t("invoice_type")
                // },
                {
                    dataField: "INVOICE_STATUS",
                    caption: this.$t("invoice_status"),
                    editable: true
                },
                {
                    dataField: "TRANS_TYPE",
                    caption: this.$t("trans_type"),
                    editable: true
                },
                {
                    dataField: "TAC_HGTRH_PK",
                    caption: this.$t("slip_seq"),
                    editable: false
                },
                {
                    dataField: "CHK_STATUS",
                    caption: this.$t("check_status"),
                    editable: false
                }
            ];
        },
    },

    methods: {
        async initProcedureNm(_arrayData) {
            this.proc.grdDSel = await this._getInitProc('grdDSel', _arrayData, 'AC_SEL_6097030_DITEM_NC');
            this.proc.grdDUpd = await this._getInitProc('grdDUpd', _arrayData, 'AC_UPD_6097030_DITEM');
            this.proc.grdSSel = await this._getInitProc('grdSSel', _arrayData, 'AC_SEL_6097030_1_NOCACHE');
            this.proc.grdSUpd = await this._getInitProc('grdSUpd', _arrayData, 'AC_UPD_6097030_5');
            this.proc.Company = await this._getInitProc('Company', _arrayData, 'SYS_SEL_LIST_COMPANY');
            this.proc.BizPlace = await this._getInitProc('BizPlace', _arrayData, 'SYS_SEL_BIZ_PLACE');
            this.proc.TransType = await this._getInitProc('TransType', _arrayData, 'AC_SEL_TRANS_TYPE_LIST');
            this.proc.AccountList = await this._getInitProc('AccountList', _arrayData, 'AC_SEL_ACCOUNT_LIST');
            this.proc.PurposeAcc = await this._getInitProc('PurposeAcc', _arrayData, 'SYS_SEL_LIST_MCODE');
            this.proc.View = await this._getInitProc('View', _arrayData, 'ACC_PRO_6097030_2');
            this.proc.Process = await this._getInitProc('Process', _arrayData, 'ACC_PRO_6097030_3');
            this.proc.ReProcess = await this._getInitProc('ReProcess', _arrayData, 'AC_PRO_6097030_03_D');
            this.proc.Cancel = await this._getInitProc('Cancel', _arrayData, 'ACC_PRO_6097030_4');
            return true;
        },
        async initCboFrm(_arrayData, _tco_compay_pk) {
            await this._getInitList('cboVoucherIO', _arrayData, 'ACJS0300', _tco_compay_pk).then((result) => {
                this.cboVoucherIO = result;
            });
            this.selVoucherIO = "O";
            await this._getInitList('cboProcessYn', _arrayData, 'ACJS0310', _tco_compay_pk).then((result) => {
                // console.log('[vng-154/dvg] > file: 6097030.vue:581 > awaitthis._getInitList > result:', result);
                return this.cboProcessYn = result;
            });
            this.selProcessYn = "N";
            await this._getInitList('cboInvoiceType', _arrayData, 'ACBG0181', _tco_compay_pk).then((result) => {
                this.cboInvoiceType = result
            });
            this.selInvoiceType = `A`;
            const dsoPurposeAcc = {
                type: "list",
                selpro: this.proc.PurposeAcc,
                para: [_tco_compay_pk],
            };
            this.cboPurposeAcc = await this._dsoCall(
                dsoPurposeAcc,
                "select",
                false
            );
            await this._getInitList('cboTemplate', _arrayData, 'ACJS0320', _tco_compay_pk).then((result) => {
                result.forEach(item => {
                    if (item.CODE.substr(0, 1) == this.selVoucherIO || item.CODE.substr(0, 1) == 'A') {
                        this.cboTemplate.push(item);
                    }
                });
            });
        },
        async getCompanyInfo() {
            const dso_company_list = {
                type: "list",
                selpro: this.proc.Company,
                para: [this.user.PK],
            };
            this.cboCompany = await this._dsoCall(dso_company_list, "select", false);
            this.selCompany = this.cboCompany[0].PK;
        },
        async getAccoutCodeList(data_searh) {
            const dso_acc_list = {
                type: "list",
                selpro: this.proc.AccountList,
                para: [data_searh],
            };
            let list_acc = await this._dsoCall(dso_acc_list, "select", false);
            if (list_acc.length > 0) {
                if (this.selVoucherIO == "I") { // 1-EXP  2-APC  3-VAT  
                    list_acc.forEach(e => {
                        if (e.AC_GRP.substr(0, 3) == "VAT") {
                            this.txt_AccCd_CR_VAT = e.NAME;
                            this.txt_AccPk_CR_VAT = e.CODE;
                        } else if (e.AC_GRP.substr(0, 3) == "EXP") {
                            this.txt_AccPk_DR = e.CODE;
                            this.txt_AccCd_DR = e.NAME;
                        } else {
                            this.txt_AccCd_CR_REV = e.NAME;
                            this.txt_AccPk_CR_REV = e.CODE;
                        }
                    });
                } else { // 1-ARD   2-REV    3-VAT 
                    list_acc.forEach(e => {
                        if (e.AC_GRP.substr(0, 3) == "VAT") {
                            this.txt_AccCd_CR_VAT = e.NAME;
                            this.txt_AccPk_CR_VAT = e.CODE;
                        } else if (e.AC_GRP.substr(0, 3) == "ARD") {
                            this.txt_AccPk_DR = e.CODE;
                            this.txt_AccCd_DR = e.NAME;

                        } else {
                            this.txt_AccCd_CR_REV = e.NAME;
                            this.txt_AccPk_CR_REV = e.CODE;
                        }
                    });
                }
            }
        },
        async getTransType() {
            const dso_trans_type = {
                type: "list",
                selpro: this.proc.TransType,
                para: [this.selCompany, this.selVoucherIO],
            };
            this.cboTransType = await this._dsoCall(dso_trans_type, "select", false);
            if (this.cboTransType.length > 0) {
                this.selTransType = this.cboTransType[0].CODE
                let data_searh = 0;
                this.cboTransType.forEach(item => {
                    if (item.CODE == this.selTransType) {
                        data_searh = item.PK;
                    }
                });
                this.getAccoutCodeList(data_searh);
            } else {
                this.cboTransType = [];
                this.txt_AccPk_DR = "";
                this.txt_AccCd_DR = "";
                this.txt_AccCd_CR_VAT = "";
                this.txt_AccPk_CR_VAT = "";
                this.txt_AccCd_CR_REV = "";
                this.txt_AccPk_CR_REV = "";
            }
        },
        async getBizPlace() {
            const dso_bizplace_list = {
                type: "list",
                selpro: this.proc.BizPlace,
                para: [this.selCompany],
            };
            this.cboBizPlace = await this._dsoCall(
                dso_bizplace_list,
                "select",
                false
            );
            this.selBizPlace = this.cboBizPlace[0] ? this.cboBizPlace[0].PK : "";
        },
        onSearch() {
            this.$refs.gridSearch.loadData();
        },
        mappingPartner(value) {
            (this.txtCustomer_Pk = value.PK),
            (this.txtCustomer_CD = value.PARTNER_ID),
            (this.txtCustomer_NM = value.PARTNER_NAME);
        },
        openPartnerDialog() {
            this.$refs.partnerDialog.dialogIsShow = true;
        },
        openPLUnitDialog() {
            this.$refs.refPLCenter.dialogIsShow = true;
        },
        /*---------------openItemDialog--------------------- */
        openGroupItemtDialog() {
            this.$refs.groupItemDialog.dialogIsShow = true;
        },
        // Click GridSearch Detail Item 
        onCellClickItem({
            rowType,
            data
        }) {
            this.lCheckReMapping = false;
            if (rowType === "data" && this.ShowDetailItem == true) {
                this.p_tac_wa_tr_arap_pk = data.PK;
                let grdLabel = this.$t("buyer") + ": " + data.BUYER + " --- " +
                    this.$t("invoice_date") + ": " + data.INVOICE_DATE + " " +
                    this.$t("invoice_no") + ": " + data.INVOICE_NO + " " +
                    this.$t("serial_no") + ": " + data.SERIAL_NO + " " +
                    this.$t("form_no") + ": " + data.FORM_NO;
                let _grdDLabelInfo = {
                    Color: "blue",
                    Class: "text-body-2",
                    Label: grdLabel
                };
                this.grdDLabelInfo = _grdDLabelInfo;
                this.$refs.gridDetail.loadData();
            } else {
                this.grdDLabelInfo = {
                    Color: "",
                    Class: "",
                    Label: ""
                };
            }
        },
        onClick(_type, obj = "") {
            switch (_type) {
                case 'ShowItem':
                    this.ShowDetailItem = !this.ShowDetailItem;
                    this.btnIconType = this.ShowDetailItem ? "eye_on" : "eye_off";
                    break;
                case 'ShowAccount':
                    this.ShowDetailAcc = !this.ShowDetailAcc;
                    this.btnIconTypeAcc = this.ShowDetailAcc ? "eye_on" : "eye_off";
                    break;
                case 'ShowImp':
                    this.ShowDetailImp = !this.ShowDetailImp;
                    this.btnIconTypeImp = this.ShowDetailImp ? "eye_on" : "eye_off";
                    break;
            }
        },
        async onAfterLoad() {},
        onAfterImport() {},
        async onView() {
            if (this.sale_taxcode == "") {
                this.showNotification("warning", this.$t("please_input_sale_taxcode"), '');
                return;
            }
            if (this.seller_name == "") {
                this.showNotification("warning", this.$t("please_input_seller_name"), '');
                return;
            }
            await this._clearCache("N");
            this.$axios
                .$post("dso/callproc", {
                    proc: this.proc.View,
                    para: [
                        this.selCompany,
                        this.selBizPlace,
                        this.transDateFrom,
                        this.transDateTo,
                        this.txtForm_No,
                        this.txtSerial_No,
                        this.txtCustomer_CD,
                        this.txtDocumentNo,
                        this.txtPurPose_Acount,
                        this.selProcessYn
                    ],
                })
                .then((res) => {
                    if (res) {
                        this.showNotification("success", this.$t("process_success"), "", 2000);
                    } else {
                        this.showNotification('danger', `${this.$t('process_failed_at_file')}`, res.data.message, 5000)
                    }
                });
        },
        async onReProcess() {

            this.gwLoading = true;
            await this._clearCache("N");
            this.$axios
                .$post("dso/callproc", {
                    proc: this.proc.ReProcess,
                    para: [
                        this.selCompany,
                        this.selBizPlace,
                        this.transDateFrom,
                        this.transDateTo,
                        this.txtForm_No,
                        this.txtSerial_No,
                        this.txtCustomer_CD,
                        this.txtDocumentNo,
                        this.txtPurPose_Acount,
                        this.selProcessYn
                    ],
                })
                .then((res) => {
                    if (res) {
                        this.showNotification("success", this.$t("process_success"), "", 5000);
                        this.onView();
                        this.onSearch();
                    } else {
                        this.showNotification('danger', `${this.$t('process_failed_at_file')}`, res.data.message, 5000)
                    }
                });

            this.gwLoading = false;
        },
        async onProcess() {
            this.gwLoading = true;
            await this._clearCache("N");
            this.$axios
                .$post("dso/callproc", {
                    proc: this.proc.Process,
                    para: [
                        this.selCompany,
                        this.selBizPlace,
                        this.transDateFrom,
                        this.transDateTo,
                        this.txtForm_No,
                        this.txtSerial_No,
                        this.txtCustomer_CD,
                        this.txtDocumentNo,
                        this.txtPurPose_Acount,
                        this.selProcessYn
                    ],
                })
                .then((res) => {
                    if (res) {
                        this.showNotification("success", this.$t("process_success"), "", 10000);
                        this.onView();
                        this.onSearch();
                    } else {
                        this.showNotification('danger', `${this.$t('process_failed_at_file')}`, res.data.message, 5000)
                    }
                });

            this.gwLoading = false;
        },

        async onReplicate() {

            this.gwLoading = true;
            await this._clearCache("N");
            this.$axios
                .$post("dso/callproc", {
                    proc: this.proc.Cancel,
                    para: [
                        this.selCompany,
                        this.selBizPlace,
                        this.transDateFrom,
                        this.transDateTo,
                        this.txtForm_No,
                        this.txtSerial_No,
                        this.txtCustomer_CD,
                        this.txtDocumentNo,
                        this.txtPurPose_Acount,
                        this.selProcessYn
                    ],
                })
                .then((res) => {
                    if (res) {
                        this.showNotification("success", this.$t("process_success"), "", 5000);
                        this.onSearch();
                    } else {
                        this.showNotification('danger', `${this.$t('process_failed_at_file')}`, res.data.message, 5000)
                    }
                });

            this.gwLoading = false;
        },
        onSave() {
            this.$refs.gridSearch.saveData();
        },
        onSaveDetail() {
            this.$refs.gridDetail.saveData();
        },
        selectionGrid({
            selectedRowsData
        }) {
            this.arrGridData = selectedRowsData.map(x => x.PK);
        },
        onFill() {
            this.$refs.gridSearch.setArrCellSelected([{
                datafield: "PURPOSE",
                value: this.selPurposeAcc
            }]);
            // for (let i = 0; i < this.$refs.gridSearch.getSelectedRows().length; i++) {
            //     this.$refs.gridSearch.setCellValue("PURPOSE", this.selPurposeAcc, this.$refs.gridSearch.getSelectedRows()[i].PK);
            // }
        },
        onFillTransType() {
            this.$refs.gridSearch.setArrCellSelected([{
                datafield: "TAC_ABACCTCODE_PK_DR",
                value: this.txt_AccPk_DR
            }, {
                datafield: "AC_CD_DR",
                value: this.txt_AccCd_DR
            }, {
                datafield: "TAC_ABACCTCODE_PK_CR_REV",
                value: this.txt_AccPk_CR_REV
            }, {
                datafield: "AC_CD_CR_REV",
                value: this.txt_AccCd_CR_REV
            }, {
                datafield: "TAC_ABACCTCODE_PK_CR_VAT",
                value: this.txt_AccPk_CR_VAT
            }, {
                datafield: "AC_CD_CR_VAT",
                value: this.txt_AccCd_CR_VAT
            }]);
            // for (let i = 0; i < this.$refs.gridSearch.getSelectedRows().length; i++) {
            //     this.$refs.gridSearch.setCellValue("TAC_ABACCTCODE_PK_DR", this.txt_AccPk_DR, this.$refs.gridSearch.getSelectedRows()[i].PK);
            //     this.$refs.gridSearch.setCellValue("AC_CD_DR", this.txt_AccCd_DR, this.$refs.gridSearch.getSelectedRows()[i].PK);
            //     this.$refs.gridSearch.setCellValue("TAC_ABACCTCODE_PK_CR_REV", this.txt_AccPk_CR_REV, this.$refs.gridSearch.getSelectedRows()[i].PK);
            //     this.$refs.gridSearch.setCellValue("AC_CD_CR_REV", this.txt_AccCd_CR_REV, this.$refs.gridSearch.getSelectedRows()[i].PK);
            //     this.$refs.gridSearch.setCellValue("TAC_ABACCTCODE_PK_CR_VAT", this.txt_AccPk_CR_VAT, this.$refs.gridSearch.getSelectedRows()[i].PK);
            //     this.$refs.gridSearch.setCellValue("AC_CD_CR_VAT", this.txt_AccCd_CR_VAT, this.$refs.gridSearch.getSelectedRows()[i].PK);
            // }
        },
        async onChangeTrans() {
            let data_searh = 0;

            this.cboTransType.forEach(item => {
                if (item.CODE == this.selTransType) {
                    data_searh = item.PK;
                }
            });

            const dso_acc_list = {
                type: "list",
                selpro: this.proc.AccountList,
                para: [data_searh],
            };

            let list_acc = await this._dsoCall(dso_acc_list, "select", false);

            if (list_acc.length > 0) {
                if (this.selVoucherIO == "I") { // 1-EXP  2-APC  3-VAT 

                    list_acc.forEach(e => {
                        if (e.AC_GRP.substr(0, 3) == "VAT") {

                            this.txt_AccCd_CR_VAT = e.NAME;
                            this.txt_AccPk_CR_VAT = e.CODE;

                        } else if (e.AC_GRP.substr(0, 3) == "EXP") {

                            this.txt_AccPk_DR = e.CODE;
                            this.txt_AccCd_DR = e.NAME;

                        } else {

                            this.txt_AccCd_CR_REV = e.NAME;
                            this.txt_AccPk_CR_REV = e.CODE;
                        }
                    });
                } else { // 1-ARD   2-REV    3-VAT

                    list_acc.forEach(e => {
                        if (e.AC_GRP.substr(0, 3) == "VAT") {

                            this.txt_AccCd_CR_VAT = e.NAME;
                            this.txt_AccPk_CR_VAT = e.CODE;

                        } else if (e.AC_GRP.substr(0, 3) == "ARD") {

                            this.txt_AccPk_DR = e.CODE;
                            this.txt_AccCd_DR = e.NAME;

                        } else {

                            this.txt_AccCd_CR_REV = e.NAME;
                            this.txt_AccPk_CR_REV = e.CODE;
                        }
                    });
                }
            } else {
                this.txt_AccPk_DR = "";
                this.txt_AccCd_DR = "";

                this.txt_AccCd_CR_REV = "";
                this.txt_AccPk_CR_REV = "";

                this.txt_AccCd_CR_VAT = "";
                this.txt_AccPk_CR_VAT = "";
            }
        },
        mappingAccountDR(item) {
            this.txt_AccPk_DR = item.PK;
            this.txt_AccCd_DR = item.AC_CD + "-" + item.AC_NM;
        },
        mappingAccountREV(item) {
            this.txt_AccPk_CR_REV = item.PK;
            this.txt_AccCd_CR_REV = item.AC_CD + "-" + item.AC_NM;
        },
        mappingAccountVAT(item) {
            this.txt_AccPk_CR_VAT = item.PK;
            this.txt_AccCd_CR_VAT = item.AC_CD + "-" + item.AC_NM;
        },
        onFillDR() {
            this.$refs.gridSearch.setArrCellSelected([{
                datafield: "TAC_ABACCTCODE_PK_DR",
                value: this.txt_AccPk_DR
            }, {
                datafield: "AC_CD_DR",
                value: this.txt_AccCd_DR
            }]);
            // for (let i = 0; i < this.$refs.gridSearch.getSelectedRows().length; i++) {
            //     this.$refs.gridSearch.setCellValue("TAC_ABACCTCODE_PK_DR", this.txt_AccPk_DR, this.$refs.gridSearch.getSelectedRows()[i].PK);
            //     this.$refs.gridSearch.setCellValue("AC_CD_DR", this.txt_AccCd_DR, this.$refs.gridSearch.getSelectedRows()[i].PK);
            // }
        },
        onFillREV() {
            this.$refs.gridSearch.setArrCellSelected([{
                datafield: "TAC_ABACCTCODE_PK_CR_REV",
                value: this.txt_AccPk_CR_REV
            }, {
                datafield: "AC_CD_CR_REV",
                value: this.txt_AccCd_CR_REV
            }]);
            // for (let i = 0; i < this.$refs.gridSearch.getSelectedRows().length; i++) {
            //     this.$refs.gridSearch.setCellValue("TAC_ABACCTCODE_PK_CR_REV", this.txt_AccPk_CR_REV, this.$refs.gridSearch.getSelectedRows()[i].PK);
            //     this.$refs.gridSearch.setCellValue("AC_CD_CR_REV", this.txt_AccCd_CR_REV, this.$refs.gridSearch.getSelectedRows()[i].PK);
            // }
        },
        onFillVAT() {
            this.$refs.gridSearch.setArrCellSelected([{
                datafield: "TAC_ABACCTCODE_PK_CR_VAT",
                value: this.txt_AccPk_CR_VAT
            }, {
                datafield: "AC_CD_CR_VAT",
                value: this.txt_AccCd_CR_VAT
            }]);
            // for (let i = 0; i < this.$refs.gridSearch.getSelectedRows().length; i++) {
            //     this.$refs.gridSearch.setCellValue("TAC_ABACCTCODE_PK_CR_VAT", this.txt_AccPk_CR_VAT, this.$refs.gridSearch.getSelectedRows()[i].PK);
            //     this.$refs.gridSearch.setCellValue("AC_CD_CR_VAT", this.txt_AccCd_CR_VAT, this.$refs.gridSearch.getSelectedRows()[i].PK);
            // }
        },
        async onChangVoucher() {
            this.getTransType();
        },

        async onFlowsSendArticle() {
            this.flowFileName = "Webcash Genuwin" + "AR-AP Invoice" + " vng-154" + ".xlsx";
            this.flowFileBase64String = "";
            const result = this._FlowsSendArticle(this.flowProjectId, this.flowTitle, this.flowContent, this.flowFileName, this.flowFileBase64String);
        },
        selectInquiryRow({
            rowType,
            data
        }) {
            if (rowType === "data") {

                this.currentSeq = data.TAC_HGTRH_PK
                this.bizPlace = [{
                    PK: data.TCO_BUSPLACE_PK
                }];
                this.seqArray = this.$refs.gridSearch.getDataSource().map(x => x.TAC_HGTRH_PK);
                this.$refs.accountSlipDialog.dialogIsShow = true;
            }
        },
        cellDblClickGridDetail({
            data,
            column,
            columnindex,
            rowindex,
            value,
            rowType,
            e
        }) {
            // console.log('[vng-154/dvg] > file: 6097030.vue:1127 > column:', column);
            if (rowType === "data") {
                if (column.datafield == "ITEM_NAME" || column.datafield == "ITEM_CODE") {
                    this.showNotification("info", this.$t("show_popup_mapping_item_invoice_with_item_lg"), "", 5000);
                }
                if (column.datafield == "AC_CD_DR" || column.datafield == "AC_CD_CR_VAT" || column.datafield == "AC_CD_CR_REV") {
                    // this.showNotification("info", this.$t("show_popup_choose_account"), "", 5000);
                    this.setAccountDetail.COL = column.datafield;
                    let l_pk_col = column.datafield == "AC_CD_DR" ? 'TAC_ABACCTCODE_PK_DR' : column.datafield == "AC_CD_CR_VAT" ? 'TAC_ABACCTCODE_PK_CR_VAT' : column.datafield == "AC_CD_CR_REV" ? 'TAC_ABACCTCODE_PK_CR_REV' : '';
                    this.setAccountDetail.COL_PK = l_pk_col;
                    this.setAccountDetail.rowPK = data.PK;
                    this.setAccountDetail.TYPE = 'POP_GRID';
                    this.$refs.accountDDialog.dialogIsShow = true;
                }
            }
        },
        ClickDAccount(obj) {
            // console.log('[vng-154/dvg] > file: 6097030.vue:1215 > ClickDAccount > obj:', obj);
            this.setAccountDetail.COL = obj;
            // console.log('[vng-154/dvg] > file: 6097030.vue:1130 > ClickDAccount > this.setAccountDetail.COL:', this.setAccountDetail.COL);
            this.setAccountDetail.TYPE = 'POP_CRT';
            this.$refs.accountDDialog.dialogIsShow = true;
        },
        mappingDAccount(e) {
            if (e) {
                this.setAccountDetail.PK = e.PK;
                this.setAccountDetail.AC_CD = e.AC_CD + ' - ' + e.AC_NM;

                if (this.setAccountDetail.TYPE == 'POP_GRID') {
                    this.$refs.gridDetail.setCellValue(this.setAccountDetail.COL_PK, this.setAccountDetail.PK, this.setAccountDetail.rowPK);
                    this.$refs.gridDetail.setCellValue(this.setAccountDetail.COL, this.setAccountDetail.AC_CD, this.setAccountDetail.rowPK);
                } else if (this.setAccountDetail.TYPE == 'POP_CRT') {
                    if (this.setAccountDetail.COL == 'DR') {
                        this.setAccountDetail.AC_DR_NM = e.AC_CD + ' - ' + e.AC_NM;
                        this.setAccountDetail.AC_DR_PK = e.PK;
                    } else if (this.setAccountDetail.COL == 'CR') {
                        this.setAccountDetail.AC_CR_NM = e.AC_CD + ' - ' + e.AC_NM;
                        this.setAccountDetail.AC_CR_PK = e.PK;
                    } else if (this.setAccountDetail.COL == 'VAT') {
                        this.setAccountDetail.AC_VAT_NM = e.AC_CD + ' - ' + e.AC_NM;
                        this.setAccountDetail.AC_VAT_PK = e.PK;
                    }
                }
            }
            // console.log('[vng-154/dvg] > file: 6097030.vue:1151 > mappingDAccount >  this.setAccountDetail:', this.setAccountDetail);
        },
        setDataGrdDetail1(obj) {
            // console.log('[vng-154/dvg] > file: 6097030.vue:1274 > setDataGrdDetail1 > obj:', obj);
            this.$refs.gridDetail.setArrCellSelected([{
                datafield: "AC_CD_DR",
                value: this.setAccountDetail.AC_DR_NM
            }, {
                datafield: "TAC_ABACCTCODE_PK_DR",
                value: this.setAccountDetail.AC_DR_PK
            }]);
        },
        setDataGrdDetail2(obj) {
            // console.log('[vng-154/dvg] > file: 6097030.vue:1284 > setDataGrdDetail2 > obj:', obj);
            this.$refs.gridDetail.setArrCellSelected([{
                datafield: "AC_CD_CR_REV",
                value: this.setAccountDetail.AC_CR_NM
            }, {
                datafield: "TAC_ABACCTCODE_PK_CR_REV",
                value: this.setAccountDetail.AC_CR_PK
            }]);
        },
        setDataGrdDetail3(obj) {
            // console.log('[vng-154/dvg] > file: 6097030.vue:1294 > setDataGrdDetail3 > obj:', obj);
            this.$refs.gridDetail.setArrCellSelected([{
                datafield: "AC_CD_CR_VAT",
                value: this.setAccountDetail.AC_VAT_NM
            }, {
                datafield: "TAC_ABACCTCODE_PK_CR_VAT",
                value: this.setAccountDetail.AC_VAT_PK
            }]);
        },
        setDataSourceGrdItem() {
            this.lCheckReMapping = false;
            setTimeout(() => {
                let cnt = this.$refs.gridDetail.getDataSource().length;
                if (cnt > 0) {
                    this.lCheckReMapping = true;
                }
            }, 2000);
        },
        onFillALL() {
            // console.log(this.$refs.gridSearch.getSelectedRows()); 
            this.$refs.gridSearch.setArrCellSelected({
                datafield: "TAC_ABACCTCODE_PK_DR",
                value: ""
            }, {
                datafield: "AC_CD_DR",
                value: ""
            }, {
                datafield: "TAC_ABACCTCODE_PK_CR_REV",
                value: ""
            }, {
                datafield: "AC_CD_CR_REV",
                value: ""
            }, {
                datafield: "TAC_ABACCTCODE_PK_CR_VAT",
                value: ""
            }, {
                datafield: "AC_CD_CR_VAT",
                value: ""
            });
            // for (let i = 0; i < this.$refs.gridSearch.getSelectedRows().length; i++) {

            //     this.$refs.gridSearch.setCellValue("TAC_ABACCTCODE_PK_DR", "", this.$refs.gridSearch.getSelectedRows()[i].PK);
            //     this.$refs.gridSearch.setCellValue("AC_CD_DR", "", this.$refs.gridSearch.getSelectedRows()[i].PK);

            //     this.$refs.gridSearch.setCellValue("TAC_ABACCTCODE_PK_CR_REV", "", this.$refs.gridSearch.getSelectedRows()[i].PK);
            //     this.$refs.gridSearch.setCellValue("AC_CD_CR_REV", "", this.$refs.gridSearch.getSelectedRows()[i].PK);

            //     this.$refs.gridSearch.setCellValue("TAC_ABACCTCODE_PK_CR_VAT", "", this.$refs.gridSearch.getSelectedRows()[i].PK);
            //     this.$refs.gridSearch.setCellValue("AC_CD_CR_VAT", "", this.$refs.gridSearch.getSelectedRows()[i].PK);
            // }
        }

    },
};
</script>
