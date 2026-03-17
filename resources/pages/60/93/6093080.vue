<!--===[B][template]============================================================ [B][template] =========================================================[B][template]===-->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <!--===[B][layout]===-->
    <v-row no-gutters>
        <v-col v-show="show_left" :cols="colsLeft">
            <v-row dense>
                <v-col cols="12">
                    <v-card>
                        <v-row dense class="pa-1">
                            <v-col cols="9">
                                <BaseSelect :label="$t('company')" v-model="selCompany" :lstData="cboCompany" item-text="TEXT" item-value="PK" />
                            </v-col>
                            <v-spacer />
                            <v-col cols="3">
                                <div class='d-flex'>
                                    <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClick('grdSearchSel')" :disabled="isProcessing" />
                                </div>
                            </v-col>
                        </v-row>
                        <v-row dense class='pl-1 pr-1'>
                            <v-col cols="12">
                                <BaseSelect :label="$t('biz_place')" v-model="selBizPlace" :lstData="cboBizPlace" item-text="TEXT" item-value="PK" />
                            </v-col>
                        </v-row>
                        <v-row dense class='pl-1 pr-1'>
                            <v-col cols="4">
                                <BaseDatePicker start :label="$t('from')" v-model="dtFrom" />
                            </v-col>
                            <v-col cols="4">
                                <BaseDatePicker default :label="$t('to')" v-model="dtTo" />
                            </v-col>
                        </v-row>
                        <v-row dense class='pl-1 pr-1'>
                            <v-col cols="12">
                                <BaseInput :label="$t('filename_crtby')" v-model="txtFileNmCrtBy" @keyPressEnter="onClick('grdSearchSel')" />
                            </v-col>
                        </v-row>
                        <v-row dense class='pl-1 pr-1'>
                            <v-col cols="12">
                                <GwImportExcelFile :label="$t('imp_bank_transaction')" :impTempFile="pImpTempFile" :impProc="pImpProc" :impTable="'TAC_FILES'" :impStartRow="5" :impEndCol="10" :impAddParam="[selCompany, selBizPlace]" @onAfterImport="onAfterImport" />
                            </v-col>
                        </v-row>
                    </v-card>

                    <!--left table-->
                    <v-row dense class="pa-1">
                        <v-col cols="12">
                            <DataGridView  ref="grdSearch" :max_height="grdInitSHeight" select_mode="Single" :header="grdInitSHeader" @cellClick="onGrdSCellClick" :sel_procedure="grdProcSSel" :filter_paras="grdFilterSParas" />
                        </v-col>
                    </v-row>
                </v-col>
            </v-row>
        </v-col>
        <!--right panel-->
        <v-col class="pa-1" :cols="12 - colsLeft">
            <v-row dense>
                <v-col cols="12">
                    <v-card>
                        <v-row dense class="pl-5 pt-2 pr-2">
                            <BaseButton :icon_type="btnIconType" :disabled="isProcessing" btn_type='icon' @onclick="toggleLeft" />
                            <v-spacer></v-spacer>
                            <div class="d-flex">
                                <BaseButton icon_type="add" :btn_text="$t('addnew')" @onclick="onClick('grdDataNew')" :disabled="isProcessing" v-show='false'/>
                                <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClick('grdDataDel')" :disabled="isProcessing"  v-show='false'/>
                                <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClick('grdDataUpd')" :disabled="isProcessing"  v-show='false'/>
                                <BaseButton icon_type="excel" :btn_text="$t('excel')" @onclick="onClick('grdDataExcel','xlsx')" :disabled="isProcessing" />
                                <BaseButton icon_type="pdf" :btn_text="$t('pdf')" @onclick="onClick('grdDataExcel','pdf')" :disabled="isProcessing" />
                                <BaseButton icon_type="down" :btn_text="$t('dowload')" @onclick="onClick('grdDataDown')" :disabled="isProcessing" />
                            </div>
                        </v-row>
                    </v-card>
                </v-col>
            </v-row>
            <v-row no-gutters>
                <v-col cols="1" class="pt-2" />
                <v-col cols="6" class="pt-2">
                    <span>
                        <b>{{$t('file_info')}}</b>
                    </span>
                    <span>
                        <b>{{pFileInfo}}</b>
                    </span>
                </v-col>
                <v-col cols="1" class="pt-2" />
            </v-row>
            <v-row no-gutters>
                <v-col cols="12" class="pt-2">
                    <DataGridView ref="grdData" :filterRow="true" :max_height="grdInitDHeight" :header="grdInitDHeader" :sel_procedure="grdProcDSel" :filter_paras="grdFilterDParas" :upd_procedure="grdProcDUpd" :update_paras="grdUpdDParas" @cellDblClick=" cellDblClickItem" />
                </v-col>
            </v-row>
        </v-col>
    </v-row>

    <!--===[E][layout]===-->

    <!--===[B][include component tag]===-->
    <partner-dialog ref="partnerDialog" @callBackData="mappingPartner" :AcntType="true" :companyPK="selCompany"></partner-dialog>
    <confirm-dialog ref="dlgConfirm" @onConfirm="onrtnConfirm"></confirm-dialog>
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
    },
    /*===[B][data]=========================*/
    data: () =>
        ({
            actClick: 'Action CLick',
            actGrid: 'Action grid',
            btnIconType: "skip_prev",
            colsLeft: 4,
            showLeft: true,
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
            cboTrIO: [{
                CODE: "1",
                NAME: "Deposit"
            }, {
                CODE: "2",
                NAME: "Withdrawal"
            }]
        }),
    /*===[B][created]======================*/
    async created() {
        console.clear();
        this.toggleLeft();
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
        grdInitDHeight() {
            return this._calculateHeight(this.formContainerHeight, 85)
        },
        grdProcDSel() {
            const _grdProcDSel = 'AC_SEL_6093080_02_NOCACHE';
            return _grdProcDSel;
        },
        grdProcDUpd() {
            const _grdProcDUpd = 'AC_UPD_6093080_02';
            return _grdProcDUpd;
        },
        grdUpdDParas() {
            const _grdUpdDParas = ['SEQ', 'TR_DATE', 'TR_TIME', 'BANK', 'ACCOUNT_NO', 'ACCOUNT_TYPE', 'DEPOSIT', 'WITHDRAWAL', 'BALANCE', 'REMARKS', 'MEMO', 'CREATE_DATE', 'UPDATED_DATE', 'COMP_TAXCODE', 'FILE_NAME', 'GROUP_KEY', 'IMP_SEQ', 'TAC_FILES_PK', 'PROCESS_YN']
            return _grdUpdDParas;
        },
        grdFilterDParas() {
            const _grdFilterDParas = [this.pImpPk];
            return _grdFilterDParas;
        },
        grdInitDHeader() {
            const _grdInitDHeader = [{
                    dataField: "SEQ",
                    caption: this.$t("seq"),
                    width: "auto"
                }, {
                    dataField: "TR_DATE",
                    caption: this.$t("date"),
                    width: "auto",
                    dataType: "date"
                }, {
                    dataField: "TR_TIME",
                    caption: this.$t("time"),
                    width: "auto"
                }, {
                    dataField: "BANK",
                    caption: this.$t("bank"),
                    width: "auto"
                }, {
                    dataField: "ACCOUNT_NO",
                    caption: this.$t("account_no"),
                    width: "auto"
                }, {
                    dataField: "ACCOUNT_TYPE",
                    caption: this.$t("account_type"),
                    width: "auto",
                }, {
                    dataField: "DEPOSIT",
                    caption: this.$t("deposit"),
                    width: "auto",
                    dataType: "number",
                    formatFloat: 2
                }, {
                    dataField: "WITHDRAWAL",
                    caption: this.$t("withdrawal"),
                    width: "auto",
                    dataType: "number",
                    formatFloat: 2
                }, {
                    dataField: "BALANCE",
                    caption: this.$t("balance"),
                    width: "auto",
                    dataType: "number",
                    formatFloat: 2
                }, {
                    dataField: "REMARKS",
                    caption: this.$t("remark"),
                    width: "auto"
                }, {
                    dataField: "MEMO",
                    caption: this.$t("memo"),
                    width: "auto"
                },
                {
                    dataField: "CREATE_DATE",
                    caption: this.$t("create_date"),
                    width: "auto",
                    allowEditing: false,
                },
                {
                    dataField: "UPDATED_DATE",
                    caption: this.$t("updated_date"),
                    width: "auto",
                    allowEditing: false,
                }, {
                    dataField: "COMP_TAXCODE",
                    caption: this.$t("comp_taxcode"),
                    width: "auto",
                    allowEditing: false,
                }, {
                    dataField: "FILE_NAME",
                    caption: this.$t("file_name"),
                    width: "auto",
                    allowEditing: false,
                }, {
                    dataField: "PROCESS_YN",
                    caption: this.$t("process_yn"),
                    width: "auto",
                    allowEditing: false,
                }
            ];
            return _grdInitDHeader;
        },
        grdInitSHeight() {
            return this._calculateHeight(this.formContainerHeight, 70)
        },
        grdProcSSel() {
            const _grdProcSSel = "AC_SEL_6093080_01_NOCACHE";
            return _grdProcSSel;
        },
        grdFilterSParas() {
            const _grdFilterSParas = [this.selCompany, this.selBizPlace, this.dtFrom, this.dtTo, this.txtFileNmCrtBy];
            return _grdFilterSParas;
        },
        grdInitSHeader() {
            const _grdInitSHeader = [{
                dataField: "SEQ",
                caption: this.$t("SEQ"),
                width: "auto",
                allowEditing: false
            }, {
                dataField: "TR_DATE",
                caption: this.$t("imp_date"),
                width: "auto",
                allowEditing: false
            }, {
                dataField: "FILE_NAME",
                caption: this.$t("imp_filenm"),
                width: "auto",
                allowEditing: false
            }, {
                dataField: "CRT_DT",
                caption: this.$t("time"),
                width: "auto",
                allowEditing: false
            }];
            return _grdInitSHeader;
        },
        pImpTempFile() {
            const _pImpTempFile = "report/60/93/imp_6093080_bank_transaction.xlsx";
            return _pImpTempFile;
        },
        pImpProc() {
            const _pImpProc = 'AC_IMP_6093080_BANK_TRANSACTION_NOCACHE';
            const _pImpProc1 = 'AC_IMP_6093080_BANK_TRANS_NC';
            return _pImpProc1;
        }
    },
    /*===[B][mounted]======================*/
    mounted() {},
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
        /*[Import]*/
        onAfterImport(obj) {
            this.onClick("grdSearchSel");
        },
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
                    let _fileName = "rpt_6093080_bank_transaction";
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
                case 'grdDataDown':
                    console.info('start download file from db')
                    if (this.pImpPk == null || this.pImpPk == 0 || this.pImpPk == '') {
                        this.showNotification("warning", this.$t("pls_select_data_to_download"), "", 1000);
                        return;
                    }
                    const _dwnInfo = new FormData();
                    _dwnInfo.append('table_name', 'TAC_FILES');
                    _dwnInfo.append('pk', this.pImpPk);
                    const resultFile = await this.$axios({
                        method: 'post',
                        url: '/dso/getblob',
                        data: _dwnInfo
                    });
                    if (resultFile.data.length > 0) {
                        this._dowloadFile(resultFile.data[0])
                    }

                    break;
                case 'grdSearchSel':
                    this.$refs.grdSearch.loadData();
                    break;
            }
        },
        /*===[B][return dlg]==============*/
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
        /*[cell click][grdSearch]*/
        onGrdSCellClick(row) {
            if (row.data.TAC_FILES_PK && row.data.TAC_FILES_PK != undefined) {
                this.pImpPk = row.data.TAC_FILES_PK;
                this.pImpNm = row.data.FILE_NAME;
                this.pFileInfo = ": " + row.data.FILE_NAME + "; " + row.data.CRT_BY + "; (" + row.data.CNT + ")";
                this.onClick('grdDataSel');
            }
        },
        cellDblClickItem(row) {
            this.itemClickRow = row;
            // this.$refs.partnerDialog.dialogIsShow = true
        },
        mappingPartner(item) {
            // this.$refs.grdData.setCellValue("PARTNER_INFO", item.PARTNER_ID + " - " + item.PARTNER_NAME, this.itemClickRow.data.PK);
            // this.$refs.grdData.setCellValue("TCO_BUSPARTNER_PK", item.PK, this.itemClickRow.data.PK);
        },
        /*[grdData] add new row]*/
        onGrdDataNew() {
            if (this.pImpPk == null || this.pImpPk == 0 || this.pImpPk == '') {
                this.showNotification("warning", this.$t("pls_select_data_to_add"), "", 1000);
                return;
            }
            // const _newRow = {
            //     PK: "",
            //     TCO_COMPANY_PK: "",
            //     TCO_BUSPLACE_PK: "",
            //     TCO_BUSPARTNER_PK: "",
            //     ACCOUNT_NO: "",
            //     CCY: "VND",
            //     TR_DATE: "",
            //     TR_TIME: "",
            //     TR_IO: "D",
            //     TR_AMT: "",
            //     TR_AMT_BAL: "",
            //     DPST_PN_NM: "",
            //     RCV_NM: "",
            //     TRX_MEMO: "",
            //     FILE_NAME: this.pImpNm,
            //     GROUP_KEY: "",
            //     IMP_SEQ: "",
            //     TAC_FILES_PK: this.pImpPk
            // };
            // this.$refs.grdData.addRowStruct(_newRow);
        }
        /*===[E]][event grid]==============*/
    }
};
</script>
<!--===[E][script]============================================================== [E][script] ===========================================================[E][script]===-->
<!--=================================================================
[Form info: 603080 RPA Bank Transaction]
[crate][vng-154/dvg 2023.02.22] 
*********************Modify info********************** 

******************************************************
Notes: 
=====================================================================-->
