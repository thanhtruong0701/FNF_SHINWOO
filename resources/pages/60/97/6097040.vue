<!--===[B][template]============================================================ [B][template] =========================================================[B][template]===-->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <!--===[B][layout]===-->
    <v-row no-gutters class="pl-1 pr-1">
        <v-col cols="12">
            <v-card>
                <v-row no-gutters>
                    <BaseButton :icon_type="btnIconType" :disabled="isProcessing" :btn_text="$t('show_detail_mapping_slip')" @onclick="onClick('ARShowDetail')" />
                    <v-spacer></v-spacer>
                    <div class="d-flex">
                        <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClick('grdDataSel')" :disabled="isProcessing" />
                        <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClick('grdDataUpd')" :disabled="isProcessing" />
                        <BaseButton icon_type="confirm" :btn_text="$t('make_slip')" @onclick="onClick('grdDataConfirm','CONFIRM')" :disabled="isProcessing" />
                        <BaseButton icon_type="cancel" :btn_text="$t('cancel')" @onclick="onClick('grdDataCancel','CANCEL')" :disabled="isProcessing" />

                        <BaseButton icon_type="sync" :btn_text="$t('remake_slip')" @onclick="onClick('grdDataReConfirm','RECONFIRM')" :disabled="isProcessing" />
                        <BaseButton icon_type="excel" :btn_text="$t('excel')" @onclick="onClick('grdDataExcel','xlsx')" :disabled="isProcessing" />
                    </div>
                </v-row>
                <v-row dense class="pl-1 pt-1">
                    <v-col cols="2">
                        <BaseSelect :label="$t('company')" v-model="selCompany" :lstData="cboCompany" item-text="TEXT" item-value="PK" />
                    </v-col>
                    <v-col cols="2">
                        <BaseSelect :label="$t('biz_place')" v-model="selBizPlace" :lstData="cboBizPlace" item-text="TEXT" item-value="PK" />
                    </v-col>
                    <v-col cols="3">
                        <BaseInput :label="$t('partner')" v-model="txtBuspartnerNM" @dblClick="$refs.partnerlstDialog.dialogIsShow = true" readonly>
                            <template v-slot:append>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="$refs.partnerlstDialog.dialogIsShow = true">mdi-window-restore</v-icon>
                                    </template>
                                </v-tooltip>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="txtBuspartnerPK = '', txtBuspartnerID = '', txtBuspartnerNM = '' ">mdi-eraser</v-icon>
                                    </template>
                                </v-tooltip>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="onSetPartner">mdi-arrow-down-bold-circle</v-icon>
                                    </template>
                                </v-tooltip>
                            </template>
                        </BaseInput>
                    </v-col>
                    <v-col cols="3">
                        <BaseSelect :label="$t('tr_type')" v-model="selTrType" :lstData="cboTrType" item-text="TEXT" item-value="PK" @change="onChangeTrType">
                            <template v-slot:append>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="onSetTrType">mdi-arrow-down-bold-circle</v-icon>
                                    </template>
                                </v-tooltip>
                            </template>
                        </BaseSelect>
                    </v-col>
                    <v-col cols="2">
                        <BaseInput :label="$t('account_cd')" v-model="cboAccount.AC_CDNM" @dblClick="$refs.accountDialog.dialogIsShow = true,typeCboAccount='dr'">
                            <template v-slot:append>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="$refs.accountDialog.dialogIsShow = true,typeCboAccount='dr'">mdi-window-restore</v-icon>
                                    </template>
                                </v-tooltip>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="cboAccount={}">mdi-eraser</v-icon>
                                    </template>
                                </v-tooltip>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="onSetAccCD('dr')">mdi-arrow-down-bold-circle</v-icon>
                                    </template>
                                </v-tooltip>
                            </template>
                        </BaseInput>
                    </v-col>
                </v-row>
                <v-row dense class="pl-1">
                    <v-col cols="1">
                        <BaseDatePicker month default :label="$t('month')" v-model="dtMonth" />
                    </v-col>
                    <v-col cols="1">
                        <BaseDatePicker start :label="$t('from')" v-model="dtFrom" />
                    </v-col>
                    <v-col cols="1">
                        <BaseDatePicker end :label="$t('to')" v-model="dtTo" />
                    </v-col>
                    <v-col cols="2">
                        <BaseInput :label="$t('account_no')" v-model="txtAccountNo" />
                    </v-col>
                    <v-col cols="3">
                        <BaseInput :label="$t('dpst_pn_nm')" v-model="txtDpstPnNm" />
                    </v-col>
                    <v-col cols="2">
                        <BaseSelect dense hide-details item-value="CODE" item-text="NAME" :label="$t('process_yn')" :lstData="cboProcess" v-model="selProcess"></BaseSelect>
                    </v-col>
                    <v-col cols="2">
                        <BaseInput :label="$t('account_offset')" v-model="cboAccountOffset.AC_CDNM" @dblClick="$refs.accountDialog.dialogIsShow = true,typeCboAccount='cr'">
                            <template v-slot:append>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="$refs.accountDialog.dialogIsShow = true,typeCboAccount='cr'">mdi-window-restore</v-icon>
                                    </template>
                                </v-tooltip>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="cboAccountOffset={}">mdi-eraser</v-icon>
                                    </template>
                                </v-tooltip>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="onSetAccCD('cr')">mdi-arrow-down-bold-circle</v-icon>
                                    </template>
                                </v-tooltip>
                            </template>
                        </BaseInput>

                    </v-col>
                </v-row>
            </v-card>
        </v-col>
        <v-col cols="12" class="pt-2">
            <BaseGridView ref="grdData" :autoselectallrows="true" @onSelectionChanged="selectionMGrid" :auto_load="false" :multiselect="true" :selectionmode="'singlecell'" @cellClick="cellClickMGrid" :filterRow="true" :max_height="grdInitMHeight" :header="grdInitMHeader" :sel_procedure="grdProcMSel" :filter_paras="grdFilterMParas" :upd_procedure="grdProcMUpd" :update_paras="grdUpdMParas" @cellDblClick="cellDblClickMGrid" />
        </v-col>
    </v-row>
    <div v-show="showDetailAr">
        <v-row no-gutters>
            <v-col cols="2">
                <v-btn x-small dark> {{$t('ar_received')}}</v-btn>
            </v-col>
            <v-spacer></v-spacer>
            <div class="d-flex">
                <BaseButton icon_type="add" :btn_text="$t('mapping_detail_ar')" @onclick="onClick('grdDataAdd')" :disabled="isProcessing||!data.PARTNER_INFO!=''" />
                <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClick('grddDataUpd')" :disabled="isProcessing||!data.PARTNER_INFO!=''" />
                <BaseButton icon_type="confirm" :btn_text="$t('mapping_slip')" @onclick="onClick('grddDataConfirm','CONFIRM')" :disabled="isProcessing||!chkBtn" />
                <BaseButton icon_type="cancel" :btn_text="$t('cancel')" @onclick="onClick('grddDataCancel','CANCEL')" :disabled="isProcessing||!chkBtn" />
            </div>
        </v-row>
        <v-row dense>
            <v-col cols="1">
                <BaseInput outlined :label="$t('date')" v-model="data.TR_DATE" readonly />
            </v-col>
            <v-col cols="1">
                <BaseInput outlined :label="$t('time')" v-model="data.TR_TIME" readonly />
            </v-col>
            <v-col cols="2">
                <BaseInput outlined :label="$t('account_no')" v-model="data.ACCOUNT_NO" readonly />
            </v-col>
            <v-col cols="1">
                <BaseInput outlined :label="$t('currency')" v-model="data.CCY" readonly />
            </v-col>
            <v-col cols="1">
                <BaseInput outlined :label="$t('credit_amt')" v-model="data.DEPOSIT_AMT" number readonly />
            </v-col>
            <v-col cols="3">
                <BaseInput outlined :label="$t('Supplier')" v-model="data.PARTNER_INFO" readonly />
            </v-col>
        </v-row>
        <v-row dense>
            <v-col cols="12" class="pt-2">
                <BaseGridView ref="grddData" @rowCount="griddDataCount" selectionmode="checkbox" :filterRow="true" :max_height="grdInitDHeight" :header="grdInitDHeader" :sel_procedure="grdProcDSel" :filter_paras="grdFilterDParas" :upd_procedure="grdProcDUpd" :update_paras="grdUpdDParas" />
            </v-col>
        </v-row>
    </div>
    <!--===[E][layout]===-->

    <!--===[B][include component tag]===-->
    <partner-dialog ref="partnerlstDialog" @callBackData="mappingPartnerlst" :AcntType="true" :companyPK="selCompany"></partner-dialog>
    <partner-dialog ref="partnerDialog" @callBackData="mappingPartnerMGrid" :AcntType="true" :companyPK="selCompany"></partner-dialog>
    <account-dialog ref="accountDialog" @returnAccountInfo="mappingAccount"></account-dialog>
    <confirm-dialog ref="dlgConfirm" @onConfirm="onrtnConfirm"></confirm-dialog>
    <account-slip-dialog ref="accountSlipDialog" :seqArray="seqArray" :currentSeq="currentSeq" :bizPlace="[{ PK : Number(selBizPlace)}]" />
    <GwLoading :visible="gwLoading" />
    <!--===[E][include component tag]===-->
</v-container>
</template>

<!--===[E][template]============================================================ [E][template] =========================================================[E][template]===-->
<!--===[B][script]============================================================== [B][script] ===========================================================[B][script]===-->

<script>
/*===[B][import components address]==================*/
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import GwImportExcelFile from '@/components/control/GwImportExcelFile.vue';
import accountDialog from '@/components/dialog/AccountDialog';
import partnerDialog from '@/components/dialog/PartnerDialog';
import AccountSlipDialog from '@/components/dialog/AccountSlipDialog';
/*===[E][import components address]==================*/
export default {
    layout: "default",
    middleware: "user",
    /*===[B][components]===================*/
    components: {
        ConfirmDialog,
        GwImportExcelFile,
        accountDialog,
        partnerDialog,
        AccountSlipDialog
    },
    /*===[B][data]=========================*/
    data: () =>
        ({
            actClick: 'Action CLick',
            actGrid: 'Action grid',
            btnIconType: "eye_on",
            seqArray: [],
            currentSeq: null,
            gwLoading: false,
            showDetailAr: true,
            cboCompany: [],
            selCompany: "",
            cboBizPlace: [],
            itemClickRow: "",
            selBizPlace: "",
            txtFileNmCrtBy: "",
            dtFrom: "",
            dtTo: "",
            pImpPk: 0,
            pImpNm: "",
            pFileInfo: "",
            cboCcy: [],
            rdTypeAmt: 1,
            txtBuspartnerPK: "",
            txtBuspartnerNM: "",
            txtBuspartnerID: "",
            txtAccountNo: "",
            arrGridData: [],
            data: null,
            dataParam: ["SEQ", "PK", "TCO_COMPANY_PK", "TCO_BUSPLACE_PK", "TCO_BUSPARTNER_PK", "ACCOUNT_NO", "CCY", "TR_DATE", "TR_TIME", "TR_IO", "TR_AMT",
                "TR_AMT_BAL", "DPST_PN_NM", "RCV_NM", "TRX_MEMO", "FILE_NAME", "GROUP_KEY", "IMP_SEQ", "DEL_IF", "CRT_BY", "CRT_DT", "MOD_BY", "MOD_DT",
                "TAC_FILES_PK", "ACCOUNT_TYPE", "PARTNER_INFO", "DEPOSIT_AMT", "WITHDRAWAL_AMT", "FEE", "TAX_CODE", "DEDUCT_AMT", "TR_DATE_AR", "TAC_ABTRTYPE_PK"
            ],
            cboTrType: [],
            selTrType: "",

            cboProcess: [],
            selProcess: 'N',
            cboAccountOffset: {
                PK: '',
                AC_CD: '',
                AC_NM: '',
                AC_CDNM: ''
            },
            cboAccount: {
                PK: '',
                AC_CD: '',
                AC_NM: '',
                AC_CDNM: ''
            },
            typeCboAccount: '',
            txtDpstPnNm: "",
            chkBtn: false,
            dtMonth: ""

        }),
    /*===[B][created]======================*/
    async created() {
        console.clear();
        this.data = this._initArray(this.dataParam);
        this.getCompanyList();
        this.selCompany = this.user.TCO_COMPANY_PK;
        const _resultCcy = await this._getCommonCode("ACAB0110", this.selCompany);
        this.cboCcy = _resultCcy;
    },
    /*===[B][watch]========================*/
    watch: {
        selCompany(val) {
            if (val) {
                this.getBiz_place();
            }
        },
        dtMonth(val) {
            if (val) {
                this.dtFrom = this._startMonth(val);
                this.dtTo = this._endMonth(val);
            }
        }
    },
    /*===[B][computed]======================*/
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        lstRdTypeAmt() {
            return [{
                value: 0,
                text: this.$t("all")
            }, {
                value: 1,
                text: this.$t("deposit")
            }, {
                value: 2,
                text: this.$t("withdrawal")
            }];
        },
        grdInitMHeight() {
            let _grdInitMHeight = this._calculateHeight(this.formContainerHeight, 80) / 2;
            return (!this.showDetailAr ? _grdInitMHeight * 2 : _grdInitMHeight * 1 - 50);
        },
        grdProcMSel() {
            const _grdProcMSel = 'AC_SEL_6097040_02_NOCACHE';
            return _grdProcMSel;
        },
        grdProcMUpd() {
            const _grdProcMUpd = 'AC_UPD_6097040_02';
            return _grdProcMUpd;
        },
        grdUpdMParas() {
            const _grdUpdMParas = ['PK', 'TCO_BUSPARTNER_PK', 'TAC_ABTRTYPE_PK', 'TAC_ABACCTCODE_PK', 'TAC_ABACCTCODE_PK_OFFSET', 'REF_VOUCHER_NO'];
            return _grdUpdMParas;
        },
        grdFilterMParas() {
            const _grdFilterMParas = [this.selCompany, this.selBizPlace, this.txtBuspartnerPK, this.txtDpstPnNm, this.txtAccountNo, this.rdTypeAmt, this.dtFrom, this.dtTo, this.selProcess];
            return _grdFilterMParas;
        },
        grdInitMHeader() {
            let seft = this;
            const _grdInitMHeader = [{
                    dataField: "TR_DATE",
                    caption: this.$t("date"),
                    width: "100",
                    dataType: "date",
                    fixed: true,
                    allowEditing: false,
                }, {
                    dataField: "TR_TIME",
                    caption: this.$t("time"),
                    width: "80",
                    fixed: true,
                    allowEditing: false,
                }, {
                    dataField: "DPST_PN_NM",
                    caption: this.$t("bank"),
                    width: "200",
                    fixed: true,
                    allowEditing: false,
                }, {
                    dataField: "ACCOUNT_NO",
                    caption: this.$t("account_no"),
                    width: "200",
                    fixed: true,
                    allowEditing: false,
                }, {
                    dataField: "ACCOUNT_TYPE",
                    caption: this.$t("account_type"),
                    width: "100",
                    allowEditing: false,
                }, {
                    dataField: "CCY",
                    caption: this.$t("ccy"),
                    width: "100",
                    lookup: {
                        displayExpr: "CODE",
                        valueExpr: "CODE",
                        dataSource: this.cboCcy
                    },
                    allowEditing: false,
                }, {
                    dataField: "DEPOSIT_AMT",
                    caption: this.$t("credit_amt"),
                    width: "200",
                    dataType: "number",
                    formatFloat: 2,
                    allowEditing: false,
                },
                /* {
                                dataField: "TR_AMT_BAL",
                                caption: this.$t("balance"),
                                width: "200",
                                dataType: "number",
                                formatFloat: 2,
                                allowEditing: false,
                            },*/
                {
                    dataField: "RCV_NM",
                    caption: this.$t("remark"),
                    width: "200",
                    allowEditing: false,
                }, {
                    dataField: "PARTNER_INFO",
                    caption: this.$t("partner"),
                    width: "200",
                    allowEditing: false,
                }, {
                    dataField: "TAC_ABTRTYPE_PK",
                    caption: this.$t("trans_type"),
                    width: "200",
                    allowEditing: true,
                    lookup: {
                        displayExpr: "TEXT",
                        valueExpr: "PK",
                        dataSource: this.cboTrType
                    },
                    setCellValue: function (newData, value, currentRowData) {
                        let _cboTrType = seft.cboTrType.filter(x => x.PK == value);
                        // console.log('[vng-154/dvg] > file: 6097040.vue:316 > grdInitMHeader > _cboTrType', _cboTrType);
                        newData.TAC_ABACCTCODE_PK_OFFSET = _cboTrType ? _cboTrType[0].TAC_ABACCTCODE_PK_OFFSET : '';
                        newData.TAC_ABACCTCODE_PK = _cboTrType ? _cboTrType[0].TAC_ABACCTCODE_PK : '';
                        newData.TAC_ABTRTYPE_PK = value;
                        newData.ACC_CODE_OFFSET = _cboTrType ? _cboTrType[0].ACC_CODE_OFFSET : '';
                        newData.ACC_CODE = _cboTrType ? _cboTrType[0].ACC_CODE : '';
                    },
                }, {
                    dataField: "ACC_CODE",
                    caption: this.$t("account_code"),
                    width: "100",
                    allowEditing: false,
                }, {
                    dataField: "ACC_CODE_OFFSET",
                    caption: this.$t("account_offset"),
                    width: "150",
                    allowEditing: false,
                }, {
                    dataField: "REF_VOUCHER_NO",
                    caption: this.$t("ref_voucher_no"),
                    width: "100",
                    allowEditing: true,
                }, {
                    dataField: "TAC_HGTRH_PK",
                    caption: this.$t("ref_seq"),
                    width: "100",
                    allowEditing: false,
                }, {
                    dataField: "TR_STATUS",
                    caption: this.$t("status"),
                    width: "80",
                    allowEditing: false,
                }, {
                    dataField: "TRX_MEMO",
                    caption: this.$t("memo"),
                    width: "200",
                    allowEditing: false,
                }, {
                    dataField: "FILE_NAME",
                    caption: this.$t("file_name"),
                    width: "100",
                    allowEditing: false,
                }
            ];
            return _grdInitMHeader;
        },
        grdInitDHeight() {
            return this._calculateHeight(this.formContainerHeight, 65) / 2 + 50;
        },
        grdProcDSel() {
            const _grdProcDSel = "AC_SEL_6097040_MAPPING_NOCACHE";
            return _grdProcDSel;
        },
        grdFilterDParas() {
            const _grdFilterDParas = [this.data.PK];
            return _grdFilterDParas;
        },
        grdProcDUpd() {
            const _grdProcDUpd = 'AC_UPD_6097040_MAPPING';
            return _grdProcDUpd;
        },
        grdUpdDParas() {
            const _grdUpdDParas = ['TAC_WA_TRBANK', 'VOUCHER_NO_REF', 'INVOICE_DATE_REF', 'INVOICE_NO_REF', 'SERIAL_NO_REF', 'FORM_NO_REF', 'SALES_AMOUNT', 'AMOUNT_DEDUCT', 'BALANCE_AMOUNT'];
            return _grdUpdDParas;
        },
        grdInitDHeader() {
            const _grdInitDHeader = [{
                    dataField: "VOUCHER_NO_REF",
                    caption: this.$t("voucher_no_ref"),
                    width: "auto",
                    editable: false
                }, {
                    dataField: "INVOICE_DATE_REF",
                    caption: this.$t("invoice_date_ref"),
                    width: "auto",
                    editable: false
                }, {
                    dataField: "INVOICE_NO_REF",
                    caption: this.$t("invoice_no_ref"),
                    width: "auto",
                    editable: false
                }, {
                    dataField: "SERIAL_NO_REF",
                    caption: this.$t("serial_no_ref"),
                    width: "auto",
                    editable: false
                }, {
                    dataField: "FORM_NO_REF",
                    caption: this.$t("form_no_ref"),
                    width: "auto",
                    editable: false
                }, {
                    dataField: "SALES_AMOUNT",
                    caption: this.$t("sales_amount"),
                    width: "auto",
                    dataType: "number",
                    formatFloat: 2,
                    editable: false
                }, {
                    dataField: "AMOUNT_DEDUCT",
                    caption: this.$t("amount_deduct"),
                    width: "auto",
                    dataType: "number",
                    formatFloat: 2,
                    editable: false
                }, {
                    dataField: "BALANCE_AMOUNT",
                    caption: this.$t("balance_amount"),
                    width: "auto",
                    dataType: "number",
                    formatFloat: 2,
                    editable: false
                },
                {
                    dataField: "MAPPING_YN",
                    caption: this.$t("mapping_yn"),
                    width: "auto",
                    dataType: "checkbox",
                    editable: false
                }, {
                    dataField: "PROCESS_YN",
                    caption: this.$t("make_slip"),
                    width: "auto",
                    dataType: "checkbox",
                    editable: false
                },

            ];
            return _grdInitDHeader;
        },
    },
    /*===[B][mounted]======================*/
    mounted() {},
    /*===[B][methods]======================*/
    methods: {
        /*[get company] */
        async getCompanyList() {
            const dso = {
                type: "list",
                selpro: "sys_sel_list_company",
                para: [this.user.PK]
            };
            const result = await this._dsoCall(dso, "select", false);
            if (result) {
                this.cboCompany = result;
                this.selCompany = this.cboCompany[0].PK
            } else {
                this.cboCompany = [];
                this.selCompany = "";
            }
        },
        /*[get bizplace] */
        async getBiz_place() {
            this.cboBizPlace = [];
            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_V2',
                para: [this.selCompany, this.user.PK]
            }
            this.cboBizPlace = await this._dsoCall(dso_bizplace_list, 'select', false)
            if (this.cboBizPlace.length > 0) {
                this.selBizPlace = this.cboBizPlace[0].PK;
            }

            this.cboTrType = [];
            const dsoTrType = {
                type: 'list',
                selpro: 'AC_SEL_6097040_TYPE_NOCACHE',
                para: [this.selCompany, this.user.PK]
            }
            var rtncboTrType = await this._dsoCall(dsoTrType, 'select', false)
            if (rtncboTrType.length > 0) {
                rtncboTrType.forEach(x => {
                    if (x.TR_TYPE && x.TR_TYPE.substring(0, 2) == 'WI') {
                        this.cboTrType.push(x);
                    }
                });
                this.selTrType = this.cboTrType[0].PK;
            }

            const commoncode = await this._getCommonCode3(
                [
                    "ACJS0310",
                ],
                ''
            );

            this.cboProcess = commoncode[0];
            this.selProcess = "N";

        },
        /*[Import]*/
        /*===[B][event click]==============*/
        async onClick(_action, _obj = "") {
            this.actClick = _action;
            this.actGrid = _action;
            switch (_action) {
                case 'grdDataSel':
                case 'grdDataUpd':
                case 'grddDataSel':
                case 'grddDataUpd':
                case 'grddDataAdd':
                    this.onGrdAct(_action);
                    break;
                case 'grdDataConfirm':
                case 'grdDataCancel':
                    const dsoConfirmCancel = {
                        type: "process",
                        updpro: _obj == 'CONFIRM' ? "AC_PRO_6097040_01" : "AC_PRO_6097040_02",
                        para: [...this.grdFilterMParas],
                    };
                    const rtnConfirmCancel = await this._dsoCall(dsoConfirmCancel, "process", false);
                    if (rtnConfirmCancel) {
                        this.showNotification("success", this.$t("confirm_sucessfull"), "", 2000);
                        this.onClick('grdDataSel')
                        this.data = this._initArray(this.dataParam);
                        this.onClick('grddDataSel');
                    }
                    break;
                case 'grdDataReConfirm':
                    const dsoReConfirm = {
                        type: "process",
                        updpro: "AC_PRO_6097040_05",
                        para: [...this.grdFilterMParas],
                    };
                    const rtnReConfirm = await this._dsoCall(dsoReConfirm, "process", false);
                    if (rtnReConfirm) {
                        this.showNotification("success", this.$t("confirm_sucessfull"), "", 2000);
                        this.onClick('grdDataSel')
                        this.data = this._initArray(this.dataParam);
                        this.onClick('grddDataSel')
                    }
                    break;
                case 'grddDataConfirm':
                case 'grddDataCancel':
                    const dsodConfirmCancel = {
                        type: "process",
                        updpro: _obj == 'CONFIRM' ? "AC_PRO_6097040_03" : "AC_PRO_6097040_04",
                        para: [this.data.TCO_COMPANY_PK, this.data.TCO_BUSPLACE_PK, this.data.TCO_BUSPARTNER_PK, this.data.ACCOUNT_NO, this.rdTypeAmt, this.data.PK],
                    };
                    const rtndConfirmCancel = await this._dsoCall(dsodConfirmCancel, "process", false);
                    if (rtndConfirmCancel) {
                        this.showNotification("success", this.$t("confirm_sucessfull"), "", 2000);
                        this.onClick('grdDataSel')
                        this.data = this._initArray(this.dataParam);
                        this.onClick('grddDataSel')
                    }
                    break;
                case 'grdDataExcel':
                    break;
                case "ARShowDetail":
                    this.showDetailAr = !this.showDetailAr;
                    this.btnIconType = this.showDetailAr ? "eye_on" : "eye_off";
                    break;
            }
        },
        /*===[B][return dlg]==============*/
        onrtnConfirm() {
            switch (this.actClick) {
                case 'grdDataUpd':
                    this.onGrdAct('grdDataUpd');
                    break;
            }
        },
        /*===[B][event grid]==============*/
        onGrdAct(_action) {
            this.actGrid = _action;
            switch (_action) {
                case 'grdDataSel':
                    this.$refs.grdData.loadData();
                    this.data = this._initArray(this.dataParam);
                    this.$refs.grddData.loadData();
                    break;
                case 'grdDataUpd':
                    this.$refs.grdData.saveData();
                    break;
                case 'grddDataSel':
                    this.$refs.grddData.loadData();
                    break;
                case 'grddDataUpd':
                    this.$refs.grddData.setCellSelected("TAC_WA_TRBANK", this.data.PK);
                    this.$refs.grddData.saveData();
                    break;
                case 'grddDataAdd':
                    if (this.data.PK == "") {
                        return this.showNotification("success", this.$t("pls_choose_one_row_master"), "", 2000);
                    }
                    this.$refs.grddData.addRowStruct({
                        TAC_WA_TRBANK: this.data.PK,
                        VOUCHER_NO_REF: '',
                        INVOICE_DATE_REF: '',
                        INVOICE_NO_REF: '',
                        SERIAL_NO_REF: '',
                        FORM_NO_REF: '',
                        SALES_AMOUNT: '',
                        AMOUNT_DEDUCT: '',
                        BALANCE_AMOUNT: ''
                    });
                    break;
            }
        },
        /*[cell click][grdSearch]*/
        cellDblClickMGrid({
            rowType,
            data,
            column
        }) {
            if (rowType === "data") {
                if (column.datafield == 'PARTNER_INFO') {
                    this.itemClickRow = data;
                    this.$refs.partnerDialog.dialogIsShow = true;
                } else {
                    this.currentSeq = data.TAC_HGTRH_PK
                    this.seqArray = this.$refs.grdData.getDataSource().map(x => x.TAC_HGTRH_PK);
                    this.$refs.accountSlipDialog.dialogIsShow = Number(this.currentSeq) > 0 ? true : false;
                }

            }

        },
        onSetPartner() {
            this.$refs.grdData.setCellSelected("PARTNER_INFO", this.txtBuspartnerNM);
            this.$refs.grdData.setCellSelected("TCO_BUSPARTNER_PK", this.txtBuspartnerPK);
            // this.$refs.grdData.setCellSelected("TCO_BUSPARTNER_PK",this.cboAccountOffset.AC_CDNM);
            // for (let i = 0; i < this.$refs.grdData.getSelectedRows().length; i++) {
            //     this.arrGridData = this.$refs.grdData.getSelectedRows()[i];
            //     this.$refs.grdData.setCellValue("PARTNER_INFO", this.txtBuspartnerNM, this.arrGridData.PK);
            //     this.$refs.grdData.setCellValue("TCO_BUSPARTNER_PK", this.txtBuspartnerPK, this.arrGridData.PK);
            // }
        },
        mappingAccount(item) {
            if (this.typeCboAccount == 'cr') {
                this.cboAccountOffset = {
                    PK: item.PK,
                    AC_CD: item.AC_CD,
                    AC_NM: item.AC_NM,
                    AC_CDNM: item.AC_CD + "-" + item.AC_NM
                }
            }
            if (this.typeCboAccount == 'dr') {
                this.cboAccount = {
                    PK: item.PK,
                    AC_CD: item.AC_CD,
                    AC_NM: item.AC_NM,
                    AC_CDNM: item.AC_CD + "-" + item.AC_NM
                }
            }
        },
        async onChangeTrType() {

            let _cboTrType = this.cboTrType.filter(x => x.PK == this.selTrType);
            // console.log('[vng-154/dvg] > file: 6097040.vue:659 > onChangeTrType > _cboTrType:', _cboTrType);
            if (_cboTrType) {
                let item = _cboTrType[0];
                this.cboAccountOffset = {
                    PK: item.TAC_ABACCTCODE_PK_OFFSET,
                    AC_CD: item.ACC_CODE_OFFSET_CD,
                    AC_NM: item.ACC_CODE_OFFSET_NM,
                    AC_CDNM: item.ACC_CODE_OFFSET
                };
                this.cboAccount = {
                    PK: item.TAC_ABACCTCODE_PK,
                    AC_CD: item.ACC_CODE_CD,
                    AC_NM: item.ACC_CODE_NM,
                    AC_CDNM: item.ACC_CODE
                }
            }

        },
        mappingPartnerMGrid(item) {
            this.$refs.grdData.setCellValue("PARTNER_INFO", item.PARTNER_ID + " - " + item.PARTNER_NAME, this.itemClickRow.PK);
            this.$refs.grdData.setCellValue("TCO_BUSPARTNER_PK", item.PK, this.itemClickRow.PK);
        },
        onSetTrType() {
            let arrSetValData = [{
                datafield: "TAC_ABTRTYPE_PK",
                value: this.selTrType
            }, {
                datafield: "TAC_ABACCTCODE_PK",
                value: this.cboAccount.PK
            }, {
                datafield: "ACC_CODE",
                value: this.cboAccount.AC_CDNM
            }, {
                datafield: "TAC_ABACCTCODE_PK_OFFSET",
                value: this.cboAccountOffset.PK
            }, {
                datafield: "ACC_CODE_OFFSET",
                value: this.cboAccountOffset.AC_CDNM
            }];

            this.$refs.grdData.setArrCellSelected(arrSetValData);
            // this.$refs.grdData.setCellSelected("TAC_ABTRTYPE_PK",this.selTrType);

            // this.$refs.grdData.setCellSelected("TAC_ABACCTCODE_PK",this.cboAccount.PK);
            // this.$refs.grdData.setCellSelected("ACC_CODE",this.cboAccount.AC_CDNM);

            // this.$refs.grdData.setCellSelected("TAC_ABACCTCODE_PK_OFFSET",this.cboAccountOffset.PK);
            // this.$refs.grdData.setCellSelected("ACC_CODE_OFFSET",this.cboAccountOffset.AC_CDNM);
            // for (let i = 0; i < this.$refs.grdData.getSelectedRows().length; i++) {
            //     this.arrGridData = this.$refs.grdData.getSelectedRows()[i];
            //     this.$refs.grdData.setCellValue("TAC_ABTRTYPE_PK", this.selTrType, this.arrGridData.PK);
            // }
            //this.onSetAccCD('dr');
            //this.onSetAccCD('cr')
        },
        onSetAccCD(_obj) {
            let _arrAccInfo = {};
            if (_obj == 'dr') {
                _arrAccInfo = this.cboAccount;
                this.$refs.grdData.setCellSelected("TAC_ABACCTCODE_PK", _arrAccInfo.PK);
                this.$refs.grdData.setCellSelected("ACC_CODE", _arrAccInfo.AC_CDNM);
            }
            if (_obj == 'cr') {
                _arrAccInfo = this.cboAccountOffset;
                this.$refs.grdData.setCellSelected("TAC_ABACCTCODE_PK_OFFSET", _arrAccInfo.PK);
                this.$refs.grdData.setCellSelected("ACC_CODE_OFFSET", _arrAccInfo.AC_CDNM);
            }

            // for (let i = 0; i < this.$refs.grdData.getSelectedRows().length; i++) {
            //     this.arrGridData = this.$refs.grdData.getSelectedRows()[i];
            //     if (_obj == 'dr') {
            //         _arrAccInfo = this.cboAccount;
            //         this.$refs.grdData.setCellValue("TAC_ABACCTCODE_PK", _arrAccInfo.PK, this.arrGridData.PK);
            //         this.$refs.grdData.setCellValue("ACC_CODE", _arrAccInfo.AC_CDNM, this.arrGridData.PK);
            //     }
            //     if (_obj == 'cr') {
            //         _arrAccInfo = this.cboAccountOffset;
            //         this.$refs.grdData.setCellValue("TAC_ABACCTCODE_PK_OFFSET", _arrAccInfo.PK, this.arrGridData.PK);
            //         this.$refs.grdData.setCellValue("ACC_CODE_OFFSET", _arrAccInfo.AC_CDNM, this.arrGridData.PK);
            //     }

            // }
        },
        selectionMGrid({
            selectedRowsData
        }) {
            this.arrGridData = selectedRowsData.map(x => x.PK);
        },

        cellClickMGrid({
            rowType,
            data,
            column
        }) {
            if (rowType === "data") {
                this.data = (data && data != undefined) ? data : this._initArray(this.dataParam);
                // console.log('[vng-154/dvg] > file: 6097040.vue:745 > data:', data);
                // console.log('[vng-154/dvg] > file: 6097040.vue:745 > this.data:', this.data);
                this.onClick('grddDataSel')
            }
        },
        griddDataCount(val) {

            this.chkBtn = false;
            if (Number(val) > 0) {
                this.chkBtn = true;
            }
        },
        mappingPartnerlst(item) {
            this.txtBuspartnerPK = item.PK;
            this.txtBuspartnerID = item.PARTNER_ID;
            this.txtBuspartnerNM = item.PARTNER_ID + " - " + item.PARTNER_NAME;
        },
        /*===[E]][event grid]==============*/
    }
};
</script>
<!--===[E][script]============================================================== [E][script] ===========================================================[E][script]===-->
<!--=================================================================
[Form info: 6097040 Credit Confirm]
[crate][vng-154/dvg 2023.01.09] 
*********************Modify info**********************  

******************************************************
Notes: 
=====================================================================-->
