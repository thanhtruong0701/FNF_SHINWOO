<!--===[B][template]============================================================ [B][template] =========================================================[B][template]===-->
<template>
    <v-container fluid class="pa-0" v-resize="onResize">
        <!--===[B][layout]===-->
        <v-row no-gutters>
            <!--right panel-->
            <v-col class="pa-1">
                <v-row dense>
                    <v-col cols="12">
                        <v-card>
                            <v-row dense class="pl-5 pt-2 pr-2">
                                <v-spacer></v-spacer>
                                <div class="d-flex">
                                    
                                    <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClick('grdDataSel')" :disabled="isProcessing" />
                                    <BaseButton icon_type="add" :btn_text="$t('addnew')" @onclick="onClick('grdDataNew')" :disabled="isProcessing" />
                                    <!-- <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClick('grdDataDel')"
                                        :disabled="isProcessing" /> -->
                                    <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClick('grdDataUpd')" :disabled="isProcessing" />
                                    <BaseButton icon_type="confirm" :btn_text="$t('process')" :disabled="false" @onclick="onClick('process')" />
                                    <BaseButton icon_type="confirm" :btn_text="$t('process_st_slip')" :disabled="false" @onclick="onClick('process_st_slip')" />
                                    <BaseButton icon_type="excel" :btn_text="$t('excel')" @onclick="onClick('grdDataExcel', 'xlsx')" :disabled="isProcessing" />
                                    <BaseButton icon_type="pdf" :btn_text="$t('pdf')" @onclick="onClick('grdDataExcel', 'pdf')" :disabled="isProcessing" />
                                </div>
                            </v-row>
                            <v-row dense class="pa-1">
                                <v-col cols="2">
                                    <BaseSelect :label="$t('company')" v-model="selCompany" :lstData="cboCompany"
                                        item-text="TEXT" item-value="PK" />
                                </v-col>
                                <v-col cols="2">
                                    <BaseSelect :label="$t('voucher_io')" v-model="lstVoucherIO" :lstData="voucherIOList" item-value="CODE" item-text="NAME" @change="onChangVoucher" />
                                </v-col>
                                <v-col cols="2">
                                    <BaseSelect :label="$t('trans_type')" v-model="lstTransType" :lstData="transTypeList" item-value="PK" item-text="NAME" @change="onChangeTrans">
                                        <template v-slot:append>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="onFillALL">mdi-credit-card-plus</v-icon>
                                                </template>
                                            </v-tooltip>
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
                                    </BaseSelect>
                                </v-col>
                                <v-col cols="2">
                                    <BaseInput :label="$t('account_ar')" v-model="txt_AccCd_DR" @dblClick="$refs.accountDialog1.dialogIsShow = true">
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
                                </v-col>
                                <v-col cols="2">
                                    <BaseInput :label="$t('account_cr_rev')" v-model="txt_AccCd_CR_REV" @dblClick="$refs.accountDialog2.dialogIsShow = true">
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
                                </v-col>
                                <v-col cols="2">
                                    <BaseInput :label="$t('account_cr_vat')" v-model="txt_AccCd_CR_VAT" @dblClick="$refs.accountDialog3.dialogIsShow = true">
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
                                </v-col>
                            </v-row>
                            <v-row dense class="pa-1">
                                <v-col cols="2">
                                    <BaseSelect :label="$t('biz_place')" v-model="selBizPlace" :lstData="cboBizPlace"
                                        item-text="TEXT" item-value="PK" />
                                </v-col>
                                <v-col cols="2">
                                    <BaseInput start :label="$t('acc_kind')" v-model="txtACC_KIND" />
                                </v-col>
                                <v-col cols="1">
                                    <BaseInput default :label="$t('acc_purpose')" v-model="txtACC_PURPOSE" />
                                </v-col>
                                <v-col cols="1">
                                    <BaseInput default :label="$t('acc_desc')" v-model="txtACC_DESC" />
                                </v-col>
                                <v-col cols="1">
                                    <BaseInput default :label="$t('comp_nation')" v-model="txtCOMP_NATION" />
                                </v-col>
                                <v-col cols="1">
                                    <BaseInput default :label="$t('comp_taxcode')" v-model="txtCOMP_TAXCODE" />
                                </v-col>
                                <v-col cols="4">
                                    <GwImportExcelFile :label="$t('import_acc_purpose')" 
                                    :impMultipleTemp="imp_MultipleTemp" :impCboTemp="cboTemplate" @onrtnseltemp="selTemplate=$event"
                                    :impAddParam="[this.selCompany, this.selBizPlace, this.lstVoucherIO, this.lstTransType]" @onAfterImport="onAfterImport" 
                                    />
                                </v-col>
                            </v-row>
                        </v-card>
                    </v-col>
                </v-row>
                <v-row no-gutters>
                    <v-col cols="12" class="pt-2">
                        <DataGridView ref="grdData" :filterRow="true" :max_height="grdInitDHeight" :header="grdInitDHeader"
                            :sel_procedure="grdProcDSel" :filter_paras="grdFilterDParas" :upd_procedure="grdProcDUpd"
                            :update_paras="grdUpdDParas" @cellDblClick="cellDblClickItem"  @cellClick="onClickData"/>
                    </v-col>
                </v-row>
            </v-col>
        </v-row>

        <!--===[E][layout]===-->

        <!--===[B][include component tag]===-->
        <partner-dialog ref="partnerDialog" @callBackData="mappingPartner" :AcntType="true"
            :companyPK="selCompany"></partner-dialog>
        <confirm-dialog ref="dlgConfirm" @onConfirm="onrtnConfirm"></confirm-dialog>
        <account-dialog ref="accountDialog1" @returnAccountInfo="mappingAccountDR"></account-dialog>
        <account-dialog ref="accountDialog2" @returnAccountInfo="mappingAccountREV"></account-dialog>
        <account-dialog ref="accountDialog3" @returnAccountInfo="mappingAccountVAT"></account-dialog>
        <account-dialog ref="accountDialogGrid" @returnAccountInfo="mappingAccountGrid"></account-dialog>
        <purpose-dialog ref="purposeDialog" @returnDataPurpose="getDataPurpose" :selCompany="selCompany"  :paramsData="paramData"></purpose-dialog>
        <!--===[E][include component tag]===-->
    </v-container>
</template>

<!--===[E][template]============================================================ [E][template] =========================================================[E][template]===-->
<!--===[B][script]============================================================== [B][script] ===========================================================[B][script]===-->

<script>
/*===[B][import components address]==================*/
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import GwImportExcelFile from '@/components/control/GwImportExcelFile.vue';
/*===[E][import components address]==================*/
export default {
    layout: "default",
    middleware: "user",
    /*===[B][components]===================*/
    components: {
        ConfirmDialog,
        GwImportExcelFile,
        partnerDialog: () => import("@/components/dialog/PartnerDialog"),
        accountDialog: () => import("@/components/dialog/AccountDialog"),
        purposeDialog: () => import("@/components/dialog/PurposeDialog")
    },
    /*===[B][data]=========================*/
    data: () =>
    ({
        actClick: 'Action CLick',
        actGrid: 'Action grid',
        btnIconType: "skip_prev",
        colsLeft: 0,
        showLeft: true,
        cboCompany: [],
        selCompany: "",
        cboBizPlace: [],
        itemClickRow: "",
        selBizPlace: "",
        txtFileNmCrtBy: "",
        dtFrom: "",
        dtTo: "",
        pFileInfo: "",
        cboCcy: [],
        txtACC_KIND: "",
        txtACC_PURPOSE: "",
        txtACC_DESC: "",
        txtCOMP_NATION: "",
        txtCOMP_TAXCODE: "",
        lstTransTypeAP: "",
        transTypeListAP: [],
        lstTransTypeAR: "",
        transTypeListAR: [],
        txt_AccNm_DR: "",
        txt_AccPk_DR: "",
        txt_AccCd_DR: "",
        txt_AccNm_CR_REV: "",
        txt_AccCd_CR_REV: "",
        txt_AccPk_CR_REV: "",
        txt_AccNm_CR_VAT: '',
        txt_AccCd_CR_VAT: '',
        txt_AccPk_CR_VAT: '',
        voucherIOList: [],
        lstVoucherIO: "",
        lstInvoiceType:"",
        invoiceTypeList:[],
        lstTransType:"",
        transTypeList:[],
        cboTemplate:[],
        paramData:[],
        imp_MultipleTemp:true,
        selTemplate:[],
        imp_template_file: 'report/60/97/rpt_6097030_TAX.xlsx', //'report/60/97/rpt_6097030_WB.xlsx'
        imp_store_prod: 'AC_IMP_6097030_UPLOAD_TAX',  //AC_IMP_6097030_UPLOAD_WB
        columnName: ""

    }),
    /*===[B][created]======================*/
    async created() {
        console.clear();
        this.toggleLeft();
        this.getCompanyList();
        this.selCompany = this.user.TCO_COMPANY_PK;
        const _resultCcy = await this._getCommonCode("ACAB0110", this.selCompany);
        this.cboCcy = _resultCcy;
        this.getTrans_Type();
    },
    /*===[B][watch]========================*/
    watch: {
        selCompany(val) {
            if (val) {
                this.getBiz_place();
            }
        }
    },
    /*===[B][computed]======================*/
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        grdInitDHeight() {
            return this._calculateHeight(this.formContainerHeight, 75)
        },
        grdProcDSel() {
            const _grdProcDSel = 'AC_SEL_6097150_01_NOCACHE';
            return _grdProcDSel;
        },
        grdProcDUpd() {
            const _grdProcDUpd = 'AC_UPD_6097150_02';
            return _grdProcDUpd;
        },
        grdUpdDParas() {
            const _grdUpdDParas = [ 'PK',
                                    'ACC_KIND', 
                                    'ACC_PURPOSE', 
                                    'ACC_DESC', 
                                    'ACC_TYPE', 
                                    'ACC_CATEGORY', 
                                    'USE_YN', 
                                    'ORD', 
                                    'CREATE_DATE', 
                                    'UPDATED_DATE', 
                                    'COMP_NATION', 
                                    'COMP_TAXCODE',
                                    'TAC_ABTRTYPE_PK_AP',
                                    'TAC_ABTRTYPE_PK_AR',
                                    'TABLE_NAME',
                                    'TAC_ABACCTCODE_PK_DR',
                                    'TAC_ABACCTCODE_PK_CR',
                                    'TAC_ABACCTCODE_PK_VAT',
                                    'TCO_COMPANY_PK',
                                    'ACC_PURPOSE_E',
                                    'ACC_PURPOSE_V',
                                    'ACC_PURPOSE_K'


                                ]
            return _grdUpdDParas;
        },
        grdFilterDParas() {
            const _grdFilterDParas = [this.selCompany, this.selBizPlace, this.txtACC_KIND, this.txtACC_PURPOSE, this.txtACC_DESC, this.txtCOMP_NATION, this.txtCOMP_TAXCODE];
            return _grdFilterDParas;
        },
        grdInitDHeader() {
            const _grdInitDHeader = [{
                dataField: "ACC_KIND",
                caption: this.$t("acc_kind"),
                width: "auto"
            }, {
                dataField: "ACC_PURPOSE",
                caption: this.$t("acc_purpose"),
                width: "auto"
            }, {
                dataField: "ACC_DESC",
                caption: this.$t("acc_desc"),
                width: "200"
            }, {
                dataField: "ACC_TYPE",
                caption: this.$t("acc_type"),
                width: "auto"
            }, {
                dataField: "ACC_CATEGORY",
                caption: this.$t("acc_category"),
                width: "auto",
            }, {
                dataField: "USE_YN",
                caption: this.$t("use_yn"),
                width: "auto",
                dataType: "checkbox"
            }, {
                dataField: "ORD",
                caption: this.$t("ord"),
                width: "auto"
            }, {
                dataField: "CREATE_DATE",
                caption: this.$t("create_date"),
                width: "auto",
                allowEditing: true,
                visible: false
            }, {
                dataField: "UPDATED_DATE",
                caption: this.$t("updated_date"),
                width: "auto",
                allowEditing: true,
                visible: false
            }, {
                
                dataField: "COMP_NATION",
                caption: this.$t("comp_nation"),
                width: "auto",
                allowEditing: false,
                visible:false
            }, {
                dataField: "COMP_TAXCODE",
                caption: this.$t("comp_taxcode"),
                width: "auto",
                allowEditing: false,
                visible:false
            },
            {
                dataField: "TAC_ABACCTCODE_PK_DR",
                caption: this.$t("tac_abacctcode_pk_dr"),
                visible: false,editable: true
            },
            {
                dataField: "AC_CD_DR",
                caption: this.$t("ac_cd_dr"),editable: true
            },
            {
                dataField: "TAC_ABACCTCODE_PK_CR",
                caption: this.$t("TAC_ABACCTCODE_PK_CR"),
                visible: false,editable: true
            },
            {
                dataField: "AC_CD_CR_REV",
                caption: this.$t("ac_cd_cr_rev"),editable: true
            },
            {
                dataField: "TAC_ABACCTCODE_PK_VAT",
                caption: this.$t("TAC_ABACCTCODE_PK_VAT"),
                visible: false
            },
            {
                dataField: "AC_CD_CR_VAT",
                caption: this.$t("ac_cd_cr_vat"),editable: true
            },
            {
                dataField: "TRANS_TYPE_AP_CODE",
                caption: this.$t("trans_type_ap_code"),
                width: "auto",
                allowEditing: false,
            },
            {
                dataField: "TRANS_TYPE_AR_CODE",
                caption: this.$t("trans_type_ar_code"),
                width: "auto",
                allowEditing: false,
            },
            {
                dataField: "ACC_PURPOSE_E",
                caption: this.$t("acc_purpose_e"),
                width: "auto",
                allowEditing: true,
            },
            {
                dataField: "ACC_PURPOSE_V",
                caption: this.$t("acc_purpose_v"),
                width: "auto",
                allowEditing: true,
            },
            {
                dataField: "ACC_PURPOSE_K",
                caption: this.$t("acc_purpose_k"),
                width: "auto",
                allowEditing: true,
            }
            
        ];
            return _grdInitDHeader;
        },
    },
    /*===[B][mounted]======================*/
    mounted() { },
    /*===[B][methods]======================*/
    methods: {
        /*===[show hidde] left search====== */
        toggleLeft() {
            if (this.show_left == true) {
                this.show_left = false;
                this.colsLeft = 0;
                this.btnIconType = "skip_next";
            } else {
                this.show_left = true;
                this.colsLeft = 4;
                this.btnIconType = "skip_prev";
            }
        },
        /*[get company] */
        async getCompanyList() {
            const dso = {
                type: "list",
                selpro: "SYS_SEL_LIST_COMPANY",
                para: [this.user.PK]
            };
            const result = await this._dsoCall(dso, "select", false);
            if (result) {
                this.cboCompany = result;
            } else {
                this.cboCompany = [];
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
        },
        async getTrans_Type() {

            // const dso_trans_type_ap = {
            //     type: "list",
            //     selpro: "AC_SEL_TRANS_TYPE_LIST",
            //     para: [this.selCompany, "I"],
            // };
            // this.transTypeListAP = await this._dsoCall(dso_trans_type_ap, "select", false);


            // const dso_trans_type_ar = {
            //     type: "list",
            //     selpro: "AC_SEL_TRANS_TYPE_LIST",
            //     para: [this.selCompany, "O"],
            // };
            // this.transTypeListAR = await this._dsoCall(dso_trans_type_ar, "select", false);

            const commoncode = await this._getCommonCode3(
                [
                    "ACJS0300",
                    "ACJS0320",
                    "ACBG0181"
                ],
                this.selCompany
            );
            this.voucherIOList = commoncode[0];
            this.lstVoucherIO = "I";

   
            // console.log("ACJS0320 ",commoncode[1]);
            commoncode[1].forEach(item => {
                    if (item.CODE === "PURPOSE") {
                        this.cboTemplate.push(item);
                    }

            });

            this.invoiceTypeList = commoncode[2];

            this.invoiceTypeList.push(
                { CODE : `A` , NAME: this.$t('a_select_all')}
            );

            this.lstInvoiceType = `A`;


            const dso_trans_type = {
                type: "list",
                selpro: "AC_SEL_TRANS_TYPE_LIST",
                para: [this.selCompany, this.lstVoucherIO],
            };
            this.transTypeList = await this._dsoCall(dso_trans_type, "select", false);

            if (this.transTypeList.length > 0) {
                this.lstTransType = this.transTypeList[0].CODE

                let data_searh = 0;

                this.transTypeList.forEach(item => {
                    if (item.PK == this.lstTransType) {
                        data_searh = item.PK;
                    }
                })

                const dso_acc_list = {
                    type: "list",
                    selpro: "AC_SEL_ACCOUNT_LIST",
                    para: [data_searh],
                };

                let list_acc = await this._dsoCall(dso_acc_list, "select", false);
                if (list_acc.length > 0) {
                    if (this.lstVoucherIO == "I") {   // 1-EXP  2-APC  3-VAT 
                      
                        list_acc.forEach(e => {
                            if (e.AC_GRP.substr(0,3) == "VAT") {

                                this.txt_AccCd_CR_VAT = e.NAME;
                                this.txt_AccPk_CR_VAT = e.CODE;

                            } else if (e.AC_GRP.substr(0,3) == "EXP") {

                                this.txt_AccPk_DR = e.CODE;
                                this.txt_AccCd_DR = e.NAME;

                            } else {

                                this.txt_AccCd_CR_REV = e.NAME;
                                this.txt_AccPk_CR_REV = e.CODE;
                            }
                        });
                    }
                    else{   // 1-ARD   2-REV    3-VAT

                        list_acc.forEach(e => {
                            if (e.AC_GRP.substr(0,3) == "VAT") {

                                this.txt_AccCd_CR_VAT = e.NAME;
                                this.txt_AccPk_CR_VAT = e.CODE;

                            } else if (e.AC_GRP.substr(0,3) == "ARD") {

                                this.txt_AccPk_DR = e.CODE;
                                this.txt_AccCd_DR = e.NAME;

                            } else {

                                this.txt_AccCd_CR_REV = e.NAME;
                                this.txt_AccPk_CR_REV = e.CODE;
                            }
                        });
                    }
                }
            } else {
                this.transTypeList = [];
                this.txt_AccPk_DR = "";
                this.txt_AccCd_DR = "";
                this.txt_AccCd_CR_VAT = "";
                this.txt_AccPk_CR_VAT = "";
                this.txt_AccCd_CR_REV = "";
                this.txt_AccPk_CR_REV = "";
            }

        },

        /*[Import]*/
        /*===[B][event click]==============*/
        async onClick(_action, _obj = "") {
            this.actClick = _action;
            switch (_action) {
                case 'grdDataSel':
                    this.onGrdAct('grdDataSel');
                    break;
                case 'grdDataNew':
                    this.onGrdDataNew();
                    break;
                case 'grdDataUpd':
                    this.$refs.grdData.saveData();
                    break;
                case 'grdDataDel':
                    this.$refs.dlgConfirm.showConfirm(this.$t("do_you_want_to_delete"), null, false);
                    break;
                case 'grdDataExcel':
                    // PK, TCO_COMPANY_PK, TCO_BUSPLACE_PK, TCO_BUSPARTNER_PK, ACCOUNT_NO, CCY, TR_DATE, TR_TIME, TR_IO, 
                    // TR_AMT, TR_AMT_BAL, DPST_PN_NM, RCV_NM, TRX_MEMO, FILE_NAME, GROUP_KEY, IMP_SEQ, DEL_IF, CRT_BY,
                    // CRT_DT, MOD_BY, MOD_DT, TAC_FILES_PK
                    let _fileName = "rpt_6093140_account_purporse_setting";
                    let _fileExt = _obj;
                    let _fileFullNm = _fileName + '.' + _fileExt;
                    let _filePath = "report/60/93/" + _fileName + '.xlsx';
                    let _fileContent = [{
                        sheet: 1,
                        insertRows: [{
                            startRow: 5,
                            proc: this.grdProcDSel,
                            params: [...this.grdFilterDParas],
                        }]
                    }];
                    if (!_filePath) {
                        this.showNotification("warning", this.$t("please_select_report"), "", 1000);
                        return;
                    }
                    const _returnBlobFile = await this.$axios.$get('/dso/makereport', {
                        responseType: "blob",
                        params: {
                            template: _filePath,
                            excel: JSON.stringify(_fileContent),
                            convert: _fileExt
                        }
                    });
                    if (_returnBlobFile) {
                        this._ExcelSaveAs(_returnBlobFile, _fileFullNm);
                    }
                    break;
                    case 'process_st_slip':
                        this.onProcessSTSlip();
                    break;
                    case 'process':
                        this.onProcess();
                    break;
                    
            }
        },
        /*===[B][return dlg]==============*/
        async onProcessSTSlip() {
            await this._clearCache("N");
            this.$axios
                .$post("dso/callproc", {
                    proc: "ACC_PRO_6097150_4",
                    para: [
                        this.selCompany,
                        this.selBizPlace,
                        this.lstVoucherIO,
                        this.lstTransType
                    ],
                })
                .then((res) => {
                    if (res) {
                        this.showNotification("success", this.$t("process_success"), "", 10000);
                        this.onView();
                    } else {
                        this.showNotification('danger', `${this.$t('process_failed_at_file')}`, res.data.message, 5000)
                    }
                });
        },
        async onProcess() {
            await this._clearCache("N");
            this.$axios
                .$post("dso/callproc", {
                    proc: "ACC_PRO_6097150_3",
                    para: [
                        this.selCompany,
                        this.selBizPlace,
                        this.lstVoucherIO,
                        this.lstTransType
                    ],
                })
                .then((res) => {
                    if (res) {
                        this.showNotification("success", this.$t("process_success"), "", 10000);
                        this.onView();
                    } else {
                        this.showNotification('danger', `${this.$t('process_failed_at_file')}`, res.data.message, 5000)
                    }
                });
        },
        onrtnConfirm() {
            switch (this.actClick) {
                case 'grdDataUpd':
                    this.onGrdAct('grdDataUpd');
                    break;
                case 'grdDataDel':
                    this.$refs.grdData.deleteRows();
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
                    break;
                case 'grdDataUpd':
                    this.$refs.grdData.saveData();
                    break;
            }
        },
        cellDblClickItem(row) {
            console.log(row);
            this.columnName = row.column.dataField;
            this.itemClickRow = row;
            this.$refs.accountDialogGrid.dialogIsShow = true
        },
        /*[grdData] add new row]*/
        onGrdDataNew() {
            this.$refs.purposeDialog.dialogIsShow = true

            
        },
        mappingPartner() {

        },
        onFillAP() {

            let trans_type_code = "";
            this.transTypeListAP.forEach((item) => {

                if (item.PK === this.lstTransTypeAP) {
                    trans_type_code = item.NAME;
                }

            });

            for (let i = 0; i < this.$refs.grdData.getSelectRowsData().length; i++) {
                this.$refs.grdData.setCellValue("TAC_ABTRTYPE_PK_AP", this.lstTransTypeAP, this.$refs.grdData.getSelectRowsData()[i].PK);
                this.$refs.grdData.setCellValue("TRANS_TYPE_AP_CODE", trans_type_code, this.$refs.grdData.getSelectRowsData()[i].PK);
            }
        },
        onFillAR() {

            let trans_type_code = "";
            this.transTypeListAR.forEach((item) => {

                if (item.PK === this.lstTransTypeAR) {
                    trans_type_code = item.NAME;
                }

            });
            for (let i = 0; i < this.$refs.grdData.getSelectRowsData().length; i++) {
                this.$refs.grdData.setCellValue("TAC_ABTRTYPE_PK_AR", this.lstTransTypeAR, this.$refs.grdData.getSelectRowsData()[i].PK);
                this.$refs.grdData.setCellValue("TRANS_TYPE_AR_CODE", trans_type_code, this.$refs.grdData.getSelectRowsData()[i].PK);
            }
        },
        onResetAP(){
            for (let i = 0; i < this.$refs.grdData.getSelectRowsData().length; i++) {
                this.$refs.grdData.setCellValue("TAC_ABTRTYPE_PK_AP", "", this.$refs.grdData.getSelectRowsData()[i].PK);
                this.$refs.grdData.setCellValue("TRANS_TYPE_AP_CODE", "", this.$refs.grdData.getSelectRowsData()[i].PK);
            }
        },
        onResetAR(){
            for (let i = 0; i < this.$refs.grdData.getSelectRowsData().length; i++) {
                this.$refs.grdData.setCellValue("TAC_ABTRTYPE_PK_AR", "", this.$refs.grdData.getSelectRowsData()[i].PK);
                this.$refs.grdData.setCellValue("TRANS_TYPE_AR_CODE", "", this.$refs.grdData.getSelectRowsData()[i].PK);
            }
        },
    
        onFillDR() {
            // console.log(this.$refs.grdData.getSelectRowsData());
            for (let i = 0; i < this.$refs.grdData.getSelectRowsData().length; i++) {
                this.$refs.grdData.setCellValue("TAC_ABACCTCODE_PK_DR", this.txt_AccPk_DR, this.$refs.grdData.getSelectRowsData()[i].PK);
                this.$refs.grdData.setCellValue("AC_CD_DR", this.txt_AccCd_DR, this.$refs.grdData.getSelectRowsData()[i].PK);
            }
        },
        onFillREV() {
            for (let i = 0; i < this.$refs.grdData.getSelectRowsData().length; i++) {
                this.$refs.grdData.setCellValue("TAC_ABACCTCODE_PK_CR", this.txt_AccPk_CR_REV, this.$refs.grdData.getSelectRowsData()[i].PK);
                this.$refs.grdData.setCellValue("AC_CD_CR_REV", this.txt_AccCd_CR_REV, this.$refs.grdData.getSelectRowsData()[i].PK);
            }
        },
        onFillVAT() {
            for (let i = 0; i < this.$refs.grdData.getSelectRowsData().length; i++) {
                this.$refs.grdData.setCellValue("TAC_ABACCTCODE_PK_VAT", this.txt_AccPk_CR_VAT, this.$refs.grdData.getSelectRowsData()[i].PK);
                this.$refs.grdData.setCellValue("AC_CD_CR_VAT", this.txt_AccCd_CR_VAT, this.$refs.grdData.getSelectRowsData()[i].PK);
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
        mappingAccountGrid(item) {
            for (let i = 0; i < this.$refs.grdData.getSelectRowsData().length; i++) {
                if(this.columnName == `AC_CD_DR`){
                    this.$refs.grdData.setCellValue("TAC_ABACCTCODE_PK_DR", item.PK, this.$refs.grdData.getSelectRowsData()[i].PK);
                    this.$refs.grdData.setCellValue("AC_CD_DR", item.AC_CD + "-" + item.AC_NM, this.$refs.grdData.getSelectRowsData()[i].PK);
                } else if (this.columnName == `AC_CD_CR_REV`){
                    this.$refs.grdData.setCellValue("TAC_ABACCTCODE_PK_CR", item.PK, this.$refs.grdData.getSelectRowsData()[i].PK);
                    this.$refs.grdData.setCellValue("AC_CD_CR_REV", item.AC_CD + "-" + item.AC_NM, this.$refs.grdData.getSelectRowsData()[i].PK);
                } else if  (this.columnName == `AC_CD_CR_VAT`){
                    this.$refs.grdData.setCellValue("TAC_ABACCTCODE_PK_VAT", item.PK, this.$refs.grdData.getSelectRowsData()[i].PK);
                    this.$refs.grdData.setCellValue("AC_CD_CR_VAT", item.AC_CD + "-" + item.AC_NM, this.$refs.grdData.getSelectRowsData()[i].PK);
                }
            }
        },  
        /*===[E]][event grid]==============*/
        onFillTransType(){
            let trans_type_code = "";
            this.transTypeList.forEach((item) => {

                if (item.PK === this.lstTransType) {
                    trans_type_code = item.NAME;
                }

            });

            // console.log("trans_type_code ", trans_type_code);
            // console.log("transTypeList ", this.transTypeList);
            // console.log("this.lstTransType ", this.lstTransType);
            if(this.lstVoucherIO == "I") {
                for (let i = 0; i < this.$refs.grdData.getSelectRowsData().length; i++) {

                    this.$refs.grdData.setCellValue("TAC_ABTRTYPE_PK_AP", this.lstTransType, this.$refs.grdData.getSelectRowsData()[i].PK);
                    this.$refs.grdData.setCellValue("TRANS_TYPE_AP_CODE", trans_type_code, this.$refs.grdData.getSelectRowsData()[i].PK);

                    this.$refs.grdData.setCellValue("TAC_ABACCTCODE_PK_DR", this.txt_AccPk_DR, this.$refs.grdData.getSelectRowsData()[i].PK);
                    this.$refs.grdData.setCellValue("AC_CD_DR", this.txt_AccCd_DR, this.$refs.grdData.getSelectRowsData()[i].PK);
                    this.$refs.grdData.setCellValue("TAC_ABACCTCODE_PK_CR", this.txt_AccPk_CR_REV, this.$refs.grdData.getSelectRowsData()[i].PK);
                    this.$refs.grdData.setCellValue("AC_CD_CR_REV", this.txt_AccCd_CR_REV, this.$refs.grdData.getSelectRowsData()[i].PK);
                    this.$refs.grdData.setCellValue("TAC_ABACCTCODE_PK_VAT", this.txt_AccPk_CR_VAT, this.$refs.grdData.getSelectRowsData()[i].PK);
                    this.$refs.grdData.setCellValue("AC_CD_CR_VAT", this.txt_AccCd_CR_VAT, this.$refs.grdData.getSelectRowsData()[i].PK);
                }
            }else
            {
                for (let i = 0; i < this.$refs.grdData.getSelectRowsData().length; i++) {

                    this.$refs.grdData.setCellValue("TAC_ABTRTYPE_PK_AR", this.lstTransType, this.$refs.grdData.getSelectRowsData()[i].PK);
                    this.$refs.grdData.setCellValue("TRANS_TYPE_AR_CODE", trans_type_code, this.$refs.grdData.getSelectRowsData()[i].PK);

                    this.$refs.grdData.setCellValue("TAC_ABACCTCODE_PK_DR", this.txt_AccPk_DR, this.$refs.grdData.getSelectRowsData()[i].PK);
                    this.$refs.grdData.setCellValue("AC_CD_DR", this.txt_AccCd_DR, this.$refs.grdData.getSelectRowsData()[i].PK);
                    this.$refs.grdData.setCellValue("TAC_ABACCTCODE_PK_CR", this.txt_AccPk_CR_REV, this.$refs.grdData.getSelectRowsData()[i].PK);
                    this.$refs.grdData.setCellValue("AC_CD_CR_REV", this.txt_AccCd_CR_REV, this.$refs.grdData.getSelectRowsData()[i].PK);
                    this.$refs.grdData.setCellValue("TAC_ABACCTCODE_PK_VAT", this.txt_AccPk_CR_VAT, this.$refs.grdData.getSelectRowsData()[i].PK);
                    this.$refs.grdData.setCellValue("AC_CD_CR_VAT", this.txt_AccCd_CR_VAT, this.$refs.grdData.getSelectRowsData()[i].PK);
                }
            }

           
        },
        async onChangVoucher(){
            const dso_trans_type = {
                type: "list",
                selpro: "AC_SEL_TRANS_TYPE_LIST",
                para: [this.selCompany, this.lstVoucherIO],
            };
            this.transTypeList = await this._dsoCall(dso_trans_type, "select", false);

            if (this.transTypeList.length > 0) {
                this.lstTransType = this.transTypeList[0].PK

                let data_searh = 0;

                this.transTypeList.forEach(item => {
                    if (item.PK == this.lstTransType) {
                        data_searh = item.PK;
                    }
                })

                const dso_acc_list = {
                    type: "list",
                    selpro: "AC_SEL_ACCOUNT_LIST",
                    para: [data_searh],
                };

                let list_acc = await this._dsoCall(dso_acc_list, "select", false);
                if (list_acc.length > 0) {
                    if (this.lstVoucherIO == "I") {   // 1-EXP  2-APC  3-VAT 
                      
                      list_acc.forEach(e => {
                          if (e.AC_GRP.substr(0,3) == "VAT") {

                              this.txt_AccCd_CR_VAT = e.NAME;
                              this.txt_AccPk_CR_VAT = e.CODE;

                          } else if (e.AC_GRP.substr(0,3) == "EXP") {

                              this.txt_AccPk_DR = e.CODE;
                              this.txt_AccCd_DR = e.NAME;

                          } else {

                              this.txt_AccCd_CR_REV = e.NAME;
                              this.txt_AccPk_CR_REV = e.CODE;
                          }
                      });
                  }
                  else{   // 1-ARD   2-REV    3-VAT

                      list_acc.forEach(e => {
                          if (e.AC_GRP.substr(0,3) == "VAT") {

                              this.txt_AccCd_CR_VAT = e.NAME;
                              this.txt_AccPk_CR_VAT = e.CODE;

                          } else if (e.AC_GRP.substr(0,3) == "ARD") {

                              this.txt_AccPk_DR = e.CODE;
                              this.txt_AccCd_DR = e.NAME;

                          } else {

                              this.txt_AccCd_CR_REV = e.NAME;
                              this.txt_AccPk_CR_REV = e.CODE;
                          }
                      });
                  }
                }
            } else {
                this.transTypeList = [];
                this.txt_AccPk_DR = "";
                this.txt_AccCd_DR = "";
                this.txt_AccCd_CR_VAT = "";
                this.txt_AccPk_CR_VAT = "";
                this.txt_AccCd_CR_REV = "";
                this.txt_AccPk_CR_REV = "";
            }
            // 
            const commoncode = await this._getCommonCode3(
                [
                    "ACJS0320"
                ],
                this.selCompany
            );
       
            this.cboTemplate = [];

            commoncode[0].forEach(item => {
                    if (item.CODE === "PURPOSE") {
                        //console.log(item.CODE.substr(0,1));
                        this.cboTemplate.push(item);
                    }

            });
        },
        async onChangeTrans(){
            let data_searh = 0;

            this.transTypeList.forEach(item => {
                if (item.PK == this.lstTransType) {
                    data_searh = item.PK;
                }
            });

            const dso_acc_list = {
                type: "list",
                selpro: "AC_SEL_ACCOUNT_LIST",
                para: [data_searh],
            };
            
            let list_acc = await this._dsoCall(dso_acc_list, "select", false);

            if (list_acc.length > 0) {
                if (this.lstVoucherIO == "I") {   // 1-EXP  2-APC  3-VAT 
                      
                      list_acc.forEach(e => {
                          if (e.AC_GRP.substr(0,3) == "VAT") {

                              this.txt_AccCd_CR_VAT = e.NAME;
                              this.txt_AccPk_CR_VAT = e.CODE;

                          } else if (e.AC_GRP.substr(0,3) == "EXP") {

                              this.txt_AccPk_DR = e.CODE;
                              this.txt_AccCd_DR = e.NAME;

                          } else {

                              this.txt_AccCd_CR_REV = e.NAME;
                              this.txt_AccPk_CR_REV = e.CODE;
                          }
                      });
                  }
                  else{   // 1-ARD   2-REV    3-VAT

                      list_acc.forEach(e => {
                          if (e.AC_GRP.substr(0,3) == "VAT") {

                              this.txt_AccCd_CR_VAT = e.NAME;
                              this.txt_AccPk_CR_VAT = e.CODE;

                          } else if (e.AC_GRP.substr(0,3) == "ARD") {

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
        onFillALL(){
            // console.log(this.$refs.grdData.getSelectRowsData());
            for (let i = 0; i < this.$refs.grdData.getSelectRowsData().length; i++) {

                this.$refs.grdData.setCellValue("TAC_ABTRTYPE_PK_AP", "", this.$refs.grdData.getSelectRowsData()[i].PK);
                this.$refs.grdData.setCellValue("TRANS_TYPE_AP_CODE", "", this.$refs.grdData.getSelectRowsData()[i].PK);

                this.$refs.grdData.setCellValue("TAC_ABTRTYPE_PK_AR", "", this.$refs.grdData.getSelectRowsData()[i].PK);
                this.$refs.grdData.setCellValue("TRANS_TYPE_AR_CODE", "", this.$refs.grdData.getSelectRowsData()[i].PK);

                this.$refs.grdData.setCellValue("TAC_ABACCTCODE_PK_DR", "", this.$refs.grdData.getSelectRowsData()[i].PK);
                this.$refs.grdData.setCellValue("AC_CD_DR", "", this.$refs.grdData.getSelectRowsData()[i].PK);
       
                this.$refs.grdData.setCellValue("TAC_ABACCTCODE_PK_CR", "", this.$refs.grdData.getSelectRowsData()[i].PK);
                this.$refs.grdData.setCellValue("AC_CD_CR_REV", "", this.$refs.grdData.getSelectRowsData()[i].PK);
       
                this.$refs.grdData.setCellValue("TAC_ABACCTCODE_PK_VAT", "", this.$refs.grdData.getSelectRowsData()[i].PK);
                this.$refs.grdData.setCellValue("AC_CD_CR_VAT", "", this.$refs.grdData.getSelectRowsData()[i].PK);
            }
        },
        getDataPurpose(data){
            console.log(data);
            let nation = "", taxcode = "";
            this.cboCompany.forEach(item => {
                    if (item.PK == this.selCompany) {
                        nation = item.NATION;
                        taxcode = item.TAX_CODE;
                    }

            });

            data.forEach(item => {
                const _newRow = {
                    ACC_KIND: item.KIND_CODE,
                    ACC_PURPOSE: item.PURPOSE,
                    ACC_DESC: item.DESCRIPTION,
                    ACC_TYPE: item.TYPE,
                    ACC_CATEGORY: item.CATEGORY,
                    USE_YN: 'Y',
                    ORD: '',
                    CREATE_DATE: '',
                    UPDATED_DATE: '',
                    COMP_NATION: nation,
                    COMP_TAXCODE: taxcode,
                    TAC_ABTRTYPE_PK_AP:'',
                    TAC_ABTRTYPE_PK_AR:'',
                    TABLE_NAME:'',
                    TCO_COMPANY_PK:this.selCompany
            };
            this.$refs.grdData.addRowStruct(_newRow);  
            });
            
        },
        onClickData(){
            this.paramData = this.$refs.grdData.selectedDatas;
        },
        onAfterImport() {},
    }
};
</script>
<!--===[E][script]============================================================== [E][script] ===========================================================[E][script]===-->
<!--=================================================================
[Form info: 6097150 Account/Purporse Setting]
[crate][vng-199/lvt 2023.02.25] 
*********************Modify info********************** 

******************************************************
Notes: 
=====================================================================-->
