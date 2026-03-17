<!--===[B][template]============================================================ [B][template] =========================================================[B][template]===-->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <!--===[B][layout]===-->
    <v-row no-gutters>
        <!--right panel-->
        <v-col class="pa-1" cols="12">
            <v-row dense>
                <v-col cols="12">
                    <v-card>
                        <v-row dense>
                            <v-spacer></v-spacer>
                            <div class="d-flex">
                                <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClick('grdDataSel')" :disabled="isProcessing" />
                                <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClick('grdDataUpd')" :disabled="isProcessing" />
                                <BaseButton icon_type="excel" :btn_text="$t('excel')" @onclick="onClick('grdDataExcel','xlsx')" :disabled="isProcessing" />
                                <BaseButton icon_type="pdf" :btn_text="$t('pdf')" @onclick="onClick('grdDataExcel','pdf')" :disabled="isProcessing" />
                            </div>
                        </v-row>
                        <v-row dense class="pl-1">
                            <v-col cols="3">
                                <BaseSelect :label="$t('company')" v-model="selCompany" :lstData="cboCompany" item-text="TEXT" item-value="PK" />
                            </v-col>
                            <v-col cols="3">
                                <BaseSelect :label="$t('biz_place')" v-model="selBizPlace" :lstData="cboBizPlace" item-text="TEXT" item-value="PK" />
                            </v-col>

                            <v-col cols="2">
                                <BaseDatePicker start :label="$t('from')" v-model="dtFrom" />
                            </v-col>
                            <v-col cols="2">
                                <BaseDatePicker default :label="$t('to')" v-model="dtTo" />
                            </v-col>
                        </v-row>
                        <v-row dense class="pl-1">
                            <v-col cols="3">
                                <BaseInput   :label="$t('partner')" v-model="txtBuspartnerNM" @dblClick="$refs.partnerlstDialog.dialogIsShow = true" readonly>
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
                                <BaseInput :label="$t('account_no')" v-model="txtAccountNo" />
                            </v-col>
                            <v-col cols="3">
                                <BaseInput :label="$t('dpst_pn_nm')" v-model="txtDpstPnNm" />
                            </v-col>
                            <v-col cols="3">
                                <GwRadioGroup row :label="$t('type')" :items="lstRdTypeAmt" v-model="rdTypeAmt" />
                            </v-col>
                        </v-row>
                    </v-card>
                </v-col>
            </v-row>
            <v-row no-gutters>
                <v-col cols="12" class="pt-2">
                    <DataGridView ref="grdData" @onSelectionChanged="selectionGrid" select_mode="Multiple" :filterRow="true" :max_height="grdInitDHeight" :header="grdInitDHeader" :sel_procedure="grdProcDSel" :filter_paras="grdFilterDParas" :upd_procedure="grdProcDUpd" :update_paras="grdUpdDParas" @cellDblClick=" cellDblClickItem" />
                </v-col>
            </v-row>
        </v-col>
    </v-row>

    <!--===[E][layout]===-->

    <!--===[B][include component tag]===-->
    <partner-dialog ref="partnerlstDialog" @callBackData="mappingPartnerlst" :AcntType="true" :companyPK="selCompany"></partner-dialog>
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
            }],
            rdTypeAmt: 0,
            txtBuspartnerPK: "",
            txtBuspartnerNM: "",
            txtBuspartnerID: "",
            txtAccountNo: "",
            txtDpstPnNm:"",
            arrGridData: []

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
        grdInitDHeight() {
            return this._calculateHeight(this.formContainerHeight, 75)
        },
        grdProcDSel() {
            const _grdProcDSel = 'AC_SEL_6097060_02_NOCACHE';
            return _grdProcDSel;
        },
        grdProcDUpd() {
            const _grdProcDUpd = 'AC_UPD_6097060_02';
            return _grdProcDUpd;
        },
        grdUpdDParas() {
            const _grdUpdDParas = ['PK', 'TCO_COMPANY_PK', 'TCO_BUSPLACE_PK', 'TCO_BUSPARTNER_PK', 'ACCOUNT_NO', 'ACCOUNT_TYPE', 'CCY', 'TR_DATE', 'TR_TIME', 'TR_IO', 'TR_AMT', 'TR_AMT_BAL', 'DPST_PN_NM', 'RCV_NM', 'TRX_MEMO', 'FILE_NAME', 'GROUP_KEY', 'IMP_SEQ', 'TAC_FILES_PK'];
            return _grdUpdDParas;
        },
        grdFilterDParas() {
            const _grdFilterDParas = [this.selCompany, this.selBizPlace, this.txtBuspartnerPK, this.txtDpstPnNm, this.txtAccountNo, this.rdTypeAmt, this.dtFrom, this.dtTo];
            return _grdFilterDParas;
        },
        grdInitDHeader() {
            const _grdInitDHeader = [{
                dataField: "TR_DATE",
                caption: this.$t("date"),
                width: "auto",
                dataType: "date"
            }, {
                dataField: "TR_TIME",
                caption: this.$t("time"),
                width: "auto"
            }, {
                dataField: "DPST_PN_NM",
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
                // lookup: {
                //     displayExpr: "CODE",
                //     valueExpr: "CODE",
                //     dataSource: this.cboCcy
                // },
            }, {
                dataField: "CCY",
                caption: this.$t("ccy"),
                width: "auto",
                lookup: {
                    displayExpr: "CODE",
                    valueExpr: "CODE",
                    dataSource: this.cboCcy
                },
            }, {
                dataField: "DEPOSIT_AMT",
                caption: this.$t("deposit"),
                width: "auto",
                dataType: "number",
                formatFloat: 2
            }, {
                dataField: "WITHDRAWAL_AMT",
                caption: this.$t("withdrawal"),
                width: "auto",
                dataType: "number",
                formatFloat: 2
            }, {
                dataField: "TR_AMT_BAL",
                caption: this.$t("balance"),
                width: "auto",
                dataType: "number",
                formatFloat: 2
            }, {
                dataField: "RCV_NM",
                caption: this.$t("remark"),
                width: "auto"
            }, {
                dataField: "TRX_MEMO",
                caption: this.$t("memo"),
                width: "auto"
            }, {
                dataField: "PARTNER_INFO",
                caption: this.$t("partner"),
                width: "auto",
                allowEditing: false,
            }, {
                dataField: "FILE_NAME",
                caption: this.$t("file_name"),
                width: "auto",
                allowEditing: false,
            }];
            return _grdInitDHeader;
        },
        grdInitSHeight() {
            return this._calculateHeight(this.formContainerHeight, 70)
        },
        grdProcSSel() {
            const _grdProcSSel = "AC_SEL_6097010_01_NOCACHE";
            return _grdProcSSel;
        },
        grdFilterSParas() {
            const _grdFilterSParas = [this.selCompany, this.selBizPlace, this.dtFrom, this.dtTo, this.txtFileNmCrtBy];
            return _grdFilterSParas;
        },
        grdInitSHeader() {
            const _grdInitSHeader = [{
                dataField: "PK",
                caption: this.$t("SEQ"),
                width: "auto",
                editable: false
            }, {
                dataField: "TR_DATE",
                caption: this.$t("imp_date"),
                width: "auto",
                editable: false
            }, {
                dataField: "FILE_NAME",
                caption: this.$t("imp_filenm"),
                width: "auto",
                editable: false
            }, {
                dataField: "CRT_DT",
                caption: this.$t("time"),
                width: "auto",
                editable: false
            }, {
                dataField: "IMP_BY",
                caption: this.$t("imp_by"),
                width: "auto",
                editable: false
            }, ];
            return _grdInitSHeader;
        },
        pImpTempFile() {
            const _pImpTempFile = "report/60/97/imp_6097010_bank_transaction.xlsx";
            return _pImpTempFile;
        },
        pImpProc() {
            const _pImpProc = 'AC_PRO_60110040_GETRATE_BYMED';
            return _pImpProc;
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
                this.colsLeft = 3;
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
                    let _fileName = "rpt_6097010_bank_transaction";
                    let _fileExt = _obj;
                    let _fileFullNm = _fileName + '.' + _fileExt;
                    let _filePath = "report/60/97/" + _fileName + '.xlsx';
                    let _fileContent = [{
                        sheet: 1,
                        /*insertRange: [{
                                range: "A1:Q3",
                                proc: "CW_RPT_COMPANY_INFO",
                                params: [TCO_COMPANY_PK]
                            }, //header

                        ],*/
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
            if (row.data.PK && row.data.PK != undefined) {
                this.pImpPk = row.data.PK;
                this.pImpNm = row.data.FILE_NAME;
                this.pFileInfo = ": " + row.data.FILE_NAME + "; " + row.data.CRT_BY + "; " + row.data.IMP_BY + "; (" + row.data.CNT + ")";
                this.onClick('grdDataSel');
            }
        },
        cellDblClickItem(row) {
            this.itemClickRow = row;
            this.$refs.partnerDialog.dialogIsShow = true;
        },
        mappingPartner(item) {
            this.$refs.grdData.setCellValue("PARTNER_INFO", item.PARTNER_ID + " - " + item.PARTNER_NAME, this.itemClickRow.data.PK);
            this.$refs.grdData.setCellValue("TCO_BUSPARTNER_PK", item.PK, this.itemClickRow.data.PK);
        },
        mappingPartnerlst(item) {
            this.txtBuspartnerPK = item.PK; 
            this.txtBuspartnerID = item.PARTNER_ID ; 
            this.txtBuspartnerNM =  item.PARTNER_ID + " - " + item.PARTNER_NAME;
            // console.log('[vng-154/dvg] > file: 6097060.vue:468 > this.arrGridData', this.arrGridData);
            // this.$refs.grdData.setCellValue("PARTNER_INFO", item.PARTNER_ID + " - " + item.PARTNER_NAME, this.itemClickRow.data.PK);
            // this.$refs.grdData.setCellValue("TCO_BUSPARTNER_PK", item.PK, this.itemClickRow.data.PK);
        },onSetPartner() { 
            for(let i = 0; i< this.arrGridData.length; i++)
            { 
                this.$refs.grdData.setCellValue("PARTNER_INFO", this.txtBuspartnerNM, this.arrGridData[i]);
                this.$refs.grdData.setCellValue("TCO_BUSPARTNER_PK", this.txtBuspartnerPK, this.arrGridData[i]);
            }
            // console.log('[vng-154/dvg] > file: 6097060.vue:468 > this.arrGridData', this.arrGridData);
            // this.$refs.grdData.setCellValue("PARTNER_INFO", item.PARTNER_ID + " - " + item.PARTNER_NAME, this.itemClickRow.data.PK);
            // this.$refs.grdData.setCellValue("TCO_BUSPARTNER_PK", item.PK, this.itemClickRow.data.PK);
        },
        selectionGrid({
            selectedRowsData
        }) {
            this.arrGridData = selectedRowsData.map(x => x.PK);
        },
        /*[grdData] add new row]*/
        onGrdDataNew() {
            if (this.pImpPk == null || this.pImpPk == 0 || this.pImpPk == '') {
                this.showNotification("warning", this.$t("pls_select_data_to_add"), "", 1000);
                return;
            }
            const _newRow = {
                PK: "",
                TCO_COMPANY_PK: "",
                TCO_BUSPLACE_PK: "",
                TCO_BUSPARTNER_PK: "",
                ACCOUNT_NO: "",
                CCY: "VND",
                TR_DATE: "",
                TR_TIME: "",
                TR_IO: "D",
                TR_AMT: "",
                TR_AMT_BAL: "",
                DPST_PN_NM: "",
                RCV_NM: "",
                TRX_MEMO: "",
                FILE_NAME: this.pImpNm,
                GROUP_KEY: "",
                IMP_SEQ: "",
                TAC_FILES_PK: this.pImpPk
            };
            this.$refs.grdData.addRowStruct(_newRow);
        }
        /*===[E]][event grid]==============*/
    }
};
</script>
<!--===[E][script]============================================================== [E][script] ===========================================================[E][script]===-->
<!--=================================================================
[Form info: 6097060 Bank Transaction History]
[crate][vng-154/dvg 2023.01.09] 
*********************Modify info**********************  

******************************************************
Notes: 
=====================================================================-->
