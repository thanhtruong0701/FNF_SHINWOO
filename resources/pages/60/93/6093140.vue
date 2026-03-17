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
                                <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClick('grdDataDel')" :disabled="isProcessing" />
                                <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClick('grdDataUpd')" :disabled="isProcessing" />
                                <BaseButton icon_type="excel" :btn_text="$t('excel')" @onclick="onClick('grdDataExcel','xlsx')" :disabled="isProcessing" />
                                <BaseButton icon_type="pdf" :btn_text="$t('pdf')" @onclick="onClick('grdDataExcel','pdf')" :disabled="isProcessing" />
                            </div>
                        </v-row>
                        <v-row dense class="pa-1">
                            <v-col cols="3">
                                <BaseSelect :label="$t('company')" v-model="selCompany" :lstData="cboCompany" item-text="TEXT" item-value="PK" />
                            </v-col>
                            <v-col cols="3">
                                <BaseSelect :label="$t('biz_place')" v-model="selBizPlace" :lstData="cboBizPlace" item-text="TEXT" item-value="PK" />
                            </v-col>
                        </v-row>
                        <v-row dense class="pa-1">
                            <v-col cols="2">
                                <BaseInput start :label="$t('acc_kind')" v-model="txtACC_KIND" />
                            </v-col>
                            <v-col cols="2">
                                <BaseInput default :label="$t('acc_purpose')" v-model="txtACC_PURPOSE" />
                            </v-col>
                            <v-col cols="2">
                                <BaseInput default :label="$t('acc_desc')" v-model="txtACC_DESC" />
                            </v-col>
                            <v-col cols="2">
                                <BaseInput default :label="$t('comp_nation')" v-model="txtCOMP_NATION" />
                            </v-col>
                            <v-col cols="2">
                                <BaseInput default :label="$t('comp_taxcode')" v-model="txtCOMP_TAXCODE" />
                            </v-col>
                        </v-row>
                    </v-card>
                </v-col>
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
            cboCcy: []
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
            return this._calculateHeight(this.formContainerHeight, 75)
        },
        grdProcDSel() {
            const _grdProcDSel = 'AC_SEL_6093140_02_NOCACHE';
            return _grdProcDSel;
        },
        grdProcDUpd() {
            const _grdProcDUpd = 'AC_UPD_6093140_02';
            return _grdProcDUpd;
        },
        grdUpdDParas() {
            const _grdUpdDParas = ['ACC_KIND', 'ACC_PURPOSE', 'ACC_DESC', 'ACC_TYPE', 'ACC_CATEGORY', 'USE_YN', 'ORD', 'CREATE_DATE', 'UPDATED_DATE', 'COMP_NATION', 'COMP_TAXCODE']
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
            }, {
                dataField: "UPDATED_DATE",
                caption: this.$t("updated_date"),
                width: "auto",
                allowEditing: true,
            }, {
                dataField: "COMP_NATION",
                caption: this.$t("comp_nation"),
                width: "auto",
                allowEditing: false,
            }, {
                dataField: "COMP_TAXCODE",
                caption: this.$t("comp_taxcode"),
                width: "auto",
                allowEditing: false,
            }];
            return _grdInitDHeader;
        },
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
                selpro: "SYS_SEL_LIST_COMPANY",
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
        cellDblClickItem(row) {
            this.itemClickRow = row;
            // this.$refs.partnerDialog.dialogIsShow = true
        },
        /*[grdData] add new row]*/
        onGrdDataNew() {
            const _newRow = {
                ACC_KIND: '',
                ACC_PURPOSE: '',
                ACC_DESC: '',
                ACC_TYPE: '',
                ACC_CATEGORY: '',
                USE_YN: 'N',
                ORD: '',
                CREATE_DATE: '',
                UPDATED_DATE: '',
                COMP_NATION: '',
                COMP_TAXCODE: ''
            };
            this.$refs.grdData.addRowStruct(_newRow);
        }
        /*===[E]][event grid]==============*/
    }
};
</script>
<!--===[E][script]============================================================== [E][script] ===========================================================[E][script]===-->
<!--=================================================================
[Form info: 6093140 Account/Purporse Setting]
[crate][vng-154/dvg 2023.02.23] 
*********************Modify info********************** 

******************************************************
Notes: 
=====================================================================-->
