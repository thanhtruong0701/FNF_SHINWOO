<!--===[B][template]============================================================ [B][template] =========================================================[B][template]===-->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <!--===[B][layout]===-->
    <v-row no-gutters class="pl-1 pr-1">
        <v-col cols="12">
            <v-card>
                <v-row no-gutters>
                    <v-spacer></v-spacer>
                    <div class="d-flex">
                        <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClick('grdDataSel')" :disabled="isProcessing" />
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
                            </template>
                        </BaseInput>
                    </v-col>
                    <v-col cols="3">
                        <BaseSelect :label="$t('tr_type')" v-model="selTrType" :lstData="cboTrType" item-text="TEXT" item-value="PK" />
                    </v-col>
                </v-row>
                <v-row dense class="pl-1">
                    <v-col cols="1">
                        <BaseDatePicker start :label="$t('from')" v-model="dtFrom" />
                    </v-col>
                    <v-col cols="1">
                        <BaseDatePicker default :label="$t('to')" v-model="dtTo" />
                    </v-col>
                    <v-col cols="2">
                        <BaseInput :label="$t('account_no')" v-model="txtAccountNo" />
                    </v-col>
                    <v-col cols="2">
                        <BaseInput :label="$t('dpst_pn_nm')" v-model="txtDpstPnNm" />
                    </v-col>
                    <v-col cols="4">
                        <GwImportExcelFile :label="$t('import_ar_invoice')" 
                                    :impMultipleTemp="imp_MultipleTemp" :impCboTemp="cboTemplate" @onrtnseltemp="selTemplate=$event"
                                    :impAddParam="[this.selCompany, this.selBizPlace]" @onAfterImport="onAfterImport" 
                                    />
                    </v-col>
                </v-row>
            </v-card>
        </v-col>
        <v-col cols="12" class="pt-2">
            <BaseGridView ref="grdData" select_mode="singlecell" :filterRow="true" :max_height="grdInitMHeight*3" :header="grdInitMHeader" :sel_procedure="grdProcMSel" :filter_paras="grdFilterMParas" :upd_procedure="grdProcMUpd" :update_paras="grdUpdMParas" />
        </v-col>
    </v-row>

    <!--===[E][layout]===-->

    <!--===[B][include component tag]===-->
    <partner-dialog ref="partnerlstDialog" @callBackData="mappingPartnerlst" :AcntType="true" :companyPK="selCompany"></partner-dialog>
    <GwLoading :visible="gwLoading" />
    <!--===[E][include component tag]===-->
</v-container>
</template>

<!--===[E][template]============================================================ [E][template] =========================================================[E][template]===-->
<!--===[B][script]============================================================== [B][script] ===========================================================[B][script]===-->

<script>
/*===[B][import components address]==================*/
import partnerDialog from '@/components/dialog/PartnerDialog';
/*===[E][import components address]==================*/
export default {
    layout: "default",
    middleware: "user",
    /*===[B][components]===================*/
    components: {
        partnerDialog,
        GwImportExcelFile: () => import("@/components/control/GwImportExcelFile.vue"),
    },
    /*===[B][data]=========================*/
    data: () =>
        ({
            actClick: 'Action CLick',
            actGrid: 'Action grid',
            gwLoading: false,
            cboCompany: [],
            selCompany: "",
            cboBizPlace: [],
            selBizPlace: "",
            dtFrom: "",
            dtTo: "",
            cboCcy: [],
            rdTypeAmt: 1,
            txtBuspartnerPK: "",
            txtBuspartnerNM: "",
            txtBuspartnerID: "",
            txtAccountNo: "",
            txtDpstPnNm: "",
            arrGridData: [],
            cboTrType: [],
            selTrType: "",
            selTemplate:[],
            cboTemplate:[],
            imp_MultipleTemp:true,
        }),
    /*===[B][created]======================*/
    async created() {
        // console.clear();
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
                text: this.$t("ar_collection")
            }, {
                value: 2,
                text: this.$t("payment")
            }];
        },
        grdInitMHeight() {
            let _grdInitMHeight = this._calculateHeight(this.formContainerHeight, 80) / 3;
            return _grdInitMHeight;
        },
        grdProcMSel() {
            const _grdProcMSel = 'AC_SEL_6093190_01_NC';
            return _grdProcMSel;
        },
        grdProcMUpd() {
            const _grdProcMUpd = '';
            return _grdProcMUpd;
        },
        grdUpdMParas() {
            const _grdUpdMParas = [];
            return _grdUpdMParas;
        },
        grdFilterMParas() {
            const _grdFilterMParas = [this.selCompany, this.selBizPlace, this.txtBuspartnerPK, this.txtDpstPnNm, this.txtAccountNo, this.rdTypeAmt, this.dtFrom, this.dtTo];
            return _grdFilterMParas;
        },
        grdInitMHeader() {
            let seft = this;
            const _grdInitMHeader = [{
                    dataField: "SEQ",
                    caption: this.$t("seq"),
                    width: "50",
                    allowEditing: false,
                },
                {
                    dataField: "TR_DATE",
                    caption: this.$t("tr_date"),
                    width: "100",
                    dataType: "date",
                    allowEditing: false,
                },
                {
                    dataField: "TR_TIME",
                    caption: this.$t("tr_time"),
                    width: "80",
                    allowEditing: false,
                },
                {
                    dataField: "BANK",
                    caption: this.$t("bank"),
                    width: "200",
                    allowEditing: false,
                },
                {
                    dataField: "ACCOUNT_NO",
                    caption: this.$t("account_no"),
                    width: "200",
                    allowEditing: false,
                },
                {
                    dataField: "ACCOUNT_TYPE",
                    caption: this.$t("account_type"),
                    width: "80",
                    allowEditing: false,
                },
                {
                    dataField: "DEPOSIT",
                    caption: this.$t("deposit"),
                    width: "200",
                    allowEditing: false,
                    dataType: "number",
                    formatFloat: 2,
                },
                // {
                //     dataField: "WITHDRAWAL",
                //     caption: this.$t("withdrawal"),
                //     width: "200",
                //     allowEditing: false,
                //     dataType: "number",
                //     formatFloat: 2,
                // },
                {
                    dataField: "BALANCE",
                    caption: this.$t("balance"),
                    width: "200",
                    allowEditing: false,
                    dataType: "number",
                    formatFloat: 2,
                },
                {
                    dataField: "REMARKS",
                    caption: this.$t("remarks"),
                    width: "200",
                    allowEditing: false,
                },
                {
                    dataField: "MEMO",
                    caption: this.$t("memo"),
                    width: "100",
                    allowEditing: false,
                },
                {
                    dataField: "SUPPLIER ",
                    caption: this.$t("supplier "),
                    width: "100",
                    allowEditing: false,
                },
                {
                    dataField: "PURPOSE_ACCOUNT",
                    caption: this.$t("purpose_account"),
                    width: "100",
                    allowEditing: false,
                },
                {
                    dataField: "PROJECT_SITE",
                    caption: this.$t("project_site"),
                    width: "100",
                    allowEditing: false,
                },
                {
                    dataField: "RECEIVED_AMT",
                    caption: this.$t("received_amt"),
                    width: "200",
                    allowEditing: false,
                    dataType: "number",
                    formatFloat: 2,
                },
                {
                    dataField: "TAX_CODE",
                    caption: this.$t("tax_code "),
                    width: "200",
                    allowEditing: false,
                },
                {
                    dataField: "VOUCHER_NO_REF",
                    caption: this.$t("voucher_no_ref "),
                    width: "200",
                    allowEditing: false,
                },
                {
                    dataField: "VOUCHER_NO",
                    caption: this.$t("voucher_no"),
                    width: "200",
                    allowEditing: false,
                },
                {
                    dataField: "VOUCHER_TYPE",
                    caption: this.$t("voucher_type"),
                    width: "100",
                    allowEditing: false,
                },
                {
                    dataField: "SALES_AMOUNT",
                    caption: this.$t("sales_amount"),
                    width: "200",
                    allowEditing: false,
                    dataType: "number",
                    formatFloat: 2,
                },
                {
                    dataField: "BALANCE_AMOUNT",
                    caption: this.$t("balance_amount "),
                    width: "200",
                    allowEditing: false,
                    dataType: "number",
                    formatFloat: 2,
                },
                {
                    dataField: "AMOUNT_DEDUCT",
                    caption: this.$t("amount_deduct"),
                    width: "200",
                    allowEditing: false,
                    dataType: "number",
                    formatFloat: 2,
                },
                {
                    dataField: "FEE",
                    caption: this.$t("fee"),
                    width: "200",
                    allowEditing: false,
                    dataType: "number",
                    formatFloat: 2,
                },
                {
                    dataField: "DISCOUNT",
                    caption: this.$t("discount"),
                    width: "200",
                    allowEditing: false,
                    dataType: "number",
                    formatFloat: 2,
                },
                {
                    dataField: "LOAN_TITLE",
                    caption: this.$t("loan_title"),
                    width: "100",
                    allowEditing: false,
                },
                {
                    dataField: "ACCOUNT_NOS",
                    caption: this.$t("account_nos "),
                    width: "100",
                    allowEditing: false,
                },
                {
                    dataField: "LOAN_COMMITMENT",
                    caption: this.$t("loan_commitment"),
                    width: "100",
                    allowEditing: false,
                },
                {
                    dataField: "DEPOSIT_TITLE",
                    caption: this.$t("deposit_title"),
                    width: "100",
                    allowEditing: false,
                },
                {
                    dataField: "DESCRIPTION",
                    caption: this.$t("description "),
                    width: "100",
                    allowEditing: false,
                },
                {
                    dataField: "CREATE_DATE",
                    caption: this.$t("create_date "),
                    width: "100",
                    allowEditing: false,
                },
                {
                    dataField: "UPDATED_DATE",
                    caption: this.$t("updated_date"),
                    width: "100",
                    allowEditing: false,
                },
                {
                    dataField: "COMP_TAXCODE",
                    caption: this.$t("comp_taxcode"),
                    width: "100",
                    allowEditing: false,
                },
                {
                    dataField: "FILE_NAME",
                    caption: this.$t("file_name"),
                    width: "100",
                    allowEditing: false,
                }, {
                    dataField: "TAC_FILES_PK",
                    caption: this.$t("tac_files_pk"),
                    width: "auto",
                    allowEditing: false,
                },
                {
                    dataField: "PROCESS_YN",
                    caption: this.$t("process_yn"),
                    width: "auto",
                    allowEditing: false,
                }
            ];
            return _grdInitMHeader;
        }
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
                this.selCompany = this.cboCompany[0].PK;
            } else {
                this.cboCompany = [];
                this.selCompany = "";
            }

            // const commoncode = await this._getCommonCode3(
            //     [
            //         "ACJS0320",
            //     ],
            //     this.lstCompany
            // );

            // commoncode[0].forEach(item => {
            //         if (item.CODE == 'CREDIT') {
            //             this.cboTemplate.push(item);
            //         }
            // });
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
                    "ACJS0320",
                ],
                this.lstCompany
            );

            commoncode[0].forEach(item => {
                    if (item.DESCRIPTION == 'CREDIT') {
                        this.cboTemplate.push(item);
                    }

            });
        },
        /*[Import]*/
        /*===[B][event click]==============*/
        async onClick(_action, _obj = "") {
            this.actClick = _action;
            switch (_action) {
                case 'grdDataSel':
                    this.onGrdAct('grdDataSel');
                    break;
                case 'grdDataUpd':
                    this.onGrdAct('grdDataUpd');
                    break;
                case 'grdDataExcel':
                    return;
                    // this.gwLoading = true;
                    // let _fileName = "rpt_6097010_bank_transaction";
                    // let _fileExt = _obj;
                    // let _fileFullNm = _fileName + '.' + _fileExt;
                    // let _filePath = "report/60/97/" + _fileName + '.xlsx';
                    // let _fileContent = [{
                    //     sheet: 1,
                    //     insertRows: [{
                    //         startRow: 5,
                    //         proc: this.grdProcDSel,
                    //         params: [...this.grdFilterDParas],
                    //     }]
                    // }];
                    // if (!_filePath) {
                    //     this.gwLoading = false;
                    //     this.showNotification("warning", this.$t("please_select_report"), "", 1000);
                    //     return;
                    // }
                    // const _returnBlobFile = await this.$axios.$get('/dso/makereport', {
                    //     responseType: "blob",
                    //     params: {
                    //         template: _filePath,
                    //         excel: JSON.stringify(_fileContent),
                    //         convert: _fileExt
                    //     }
                    // });
                    // if (_returnBlobFile) {
                    //     this.gwLoading = false;
                    //     this._ExcelSaveAs(_returnBlobFile, _fileFullNm);
                    // }
                    break;
            }
        },
        /*===[B][return dlg]==============*/
        /*===[B][event grid]==============*/
        onGrdAct(_action) {
            this.actGrid = _action;
            switch (_action) {
                case 'grdDataSel':
                    this.$refs.grdData.loadData();
                    break;
            }
        },
        mappingPartnerlst(item) {
            this.txtBuspartnerPK = item.PK;
            this.txtBuspartnerID = item.PARTNER_ID;
            this.txtBuspartnerNM = item.PARTNER_ID + " - " + item.PARTNER_NAME;
        },
        onAfterImport(){

        }
        /*[cell click][grdSearch]*/

        /*===[E]][event grid]==============*/
    }
};
</script>
<!--===[E][script]============================================================== [E][script] ===========================================================[E][script]===-->
<!--=================================================================
[Form info: 6093190 Credit Confirm(AR Collection)]
[crate][vng-154/dvg 2023.03.22] 
*********************Modify info**********************  

******************************************************
Notes: 
=====================================================================-->
