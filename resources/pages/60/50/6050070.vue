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
                        <BaseButton icon_type="excel" :btn_text="$t('excel')" @onclick="onClick('grdDataExcel')" :disabled="isProcessing" />
                    </div>
                </v-row>
                <v-row dense class="pl-1 pt-1">
                    <v-col cols="2">
                        <BaseSelect :label="$t('company')" v-model="selCompany" :lstData="cboCompany" item-text="TEXT" item-value="PK" />
                    </v-col>
                    <v-col cols="2">
                        <BaseSelect :label="$t('biz_place')" v-model="selBizPlace" :lstData="cboBizPlace" item-text="TEXT" item-value="PK" />
                    </v-col>
                    <v-col cols="1">
                        <BaseSelect :label="$t('origin')" v-model="selOrigin" :lstData="cboOrigin" item-text="NAME" item-value="CODE" />
                    </v-col>
                    <v-col cols="1">
                        <BaseSelect :label="$t('status')" v-model="selStatus" :lstData="cboStatus" item-text="NAME" item-value="CODE" :key_all="''" :text_all="$t('all')" />
                    </v-col>
                    <v-col cols="2">
                        <BaseInput :label="$t('partner')" v-model="txtBuspartnerID" @dblClick="$refs.partnerlstDialog.dialogIsShow = true" readonly>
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
                    <v-col cols="2">
                        <BaseInput :label="$t('partnernm')" v-model="txtBuspartnerNM" readonly />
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
                        <BaseSelect :label="$t('voucher_type')" v-model="selVoucherType" :lstData="cboVoucherType" item-text="NAME" item-value="CODE" />
                    </v-col>

                    <v-col cols="2">
                        <BaseInput :label="$t('voucher_no')" v-model="txtVoucherNo" />
                    </v-col>
                    <v-col cols="2">
                        <BaseInput :label="$t('serial_no')" v-model="txtSerialNo" />
                    </v-col>
                    <v-col cols="2">
                        <BaseInput :label="$t('invoice_no')" v-model="txtInvoiceNo" />
                    </v-col>
                    <v-col cols="2">
                        <BaseInput :label="$t('seq')" v-model="txtSeq" />
                    </v-col>
                </v-row>
            </v-card>
        </v-col>
        <v-col cols="12" class="pt-2">
            <BaseGridView ref="grdData" :selectionmode="'singlecell'" :max_height="grdInitMHeight" :header="grdInitMHeader" :sel_procedure="grdProcMSel" :filter_paras="grdFilterMParas" />
        </v-col>
    </v-row>
    <!--===[E][layout]===-->

    <!--===[B][include component tag]===-->
    <partner-dialog ref="partnerlstDialog" @callBackData="mappingPartner" :AcntType="true" :companyPK="selCompany"></partner-dialog>
    <!-- <account-dialog ref="accountDialog" @returnAccountInfo="mappingAccount"></account-dialog> -->
    <!-- <account-slip-dialog ref="accountSlipDialog" :seqArray="seqArray" :currentSeq="currentSeq" :bizPlace="[{ PK : Number(selBizPlace)}]" /> -->
    <GwLoading :visible="gwLoading" />
    <!--===[E][include component tag]===-->
</v-container>
</template>

<!--===[E][template]============================================================ [E][template] =========================================================[E][template]===-->
<!--===[B][script]============================================================== [B][script] ===========================================================[B][script]===-->

<script>
/*===[B][import components address]==================*/
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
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
        accountDialog,
        partnerDialog,
        AccountSlipDialog
    },
    /*===[B][data]=========================*/
    data: () =>
        ({
            actClick: 'Action CLick',
            actGrid: 'Action grid',
            seqArray: [],
            currentSeq: null,
            gwLoading: false,
            cboCompany: [],
            selCompany: "",
            cboBizPlace: [],
            selBizPlace: "",
            StxtBuspartnerPK: "",
            txtBuspartnerNM: "",
            txtBuspartnerID: "",
            dtFrom: "",
            dtTo: "",
            selVoucherType: "",
            cboVoucherType: [],
            txtVoucherNo: "",
            txtSerialNo: "",
            txtSeq: "",
            txtInvoiceNo: "",
            selOrigin: "DO",
            cboOrigin: [],
            selStatus: "",
            cboStatus: [],

        }),
    /*===[B][created]======================*/
    async created() {
        console.clear();
        this.getCompanyList();
        this.selCompany = this.user.TCO_COMPANY_PK;
        const rtnCommCode = await this._getCommonCode3(["CODC0120", "ACBG0130", "ACBG0010"], '');

        this.cboOrigin = rtnCommCode[0];
        // this.cboVoucherType = rtnCommCode[1];
        if (rtnCommCode)
            rtnCommCode[1].forEach(x => {
                if (x.VAL3 && x.VAL3 == 'AP') {
                    this.cboVoucherType.push(x);
                }
            });
        rtnCommCode[2].forEach(x => {
            if (x.CODE && x.CODE != '9') {
                this.cboStatus.push(x);
            }
        });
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
        grdInitMHeight() {
            let _grdInitMHeight = this._calculateHeight(this.formContainerHeight, 80) / 2;
            return (!this.showDetailAr ? _grdInitMHeight * 2 : _grdInitMHeight * 1 - 50);
        },
        grdProcMSel() {
            const _grdProcMSel = 'AC_SEL_6050070_01_NC';
            return _grdProcMSel;
        },
        grdFilterMParas() {
            const _grdFilterMParas = [this.selCompany, this.selBizPlace, this.dtFrom, this.dtTo, this.selVoucherType, this.txtVoucherNo, this.txtSeq, this.txtSerialNo, this.txtInvoiceNo, this.txtBuspartnerID, this.selStatus, this.selOrigin];
            return _grdFilterMParas;
        },
        grdInitMHeader() {
            let seft = this;
            const _grdInitMHeader = [{
                    dataField: "VOUCHER_TYPE",
                    caption: this.$t("voucher_type"),
                    width: "100",
                    fixed: true,
                    allowEditing: false
                },
                {
                    dataField: "AUTO_YN",
                    caption: this.$t("auto_yn"),
                    width: "100",
                    fixed: true,
                    allowEditing: false
                },
                {
                    dataField: "TR_SEQ",
                    caption: this.$t("tr_seq"),
                    width: "100",
                    fixed: true,
                    allowEditing: false
                },
                {
                    dataField: "VOUCHERNO",
                    caption: this.$t("voucherno"),
                    width: "100",
                    fixed: true,
                    allowEditing: false
                },
                {
                    dataField: "SEQ",
                    caption: this.$t("seq"),
                    width: "100",
                    fixed: true,
                    allowEditing: false
                },
                {
                    dataField: "TRANS_DT",
                    caption: this.$t("trans_dt"),
                    width: "100",
                    dataType: "date",
                    fixed: true,
                    allowEditing: false
                },
                {
                    dataField: "TR_CCY",
                    caption: this.$t("tr_ccy"),
                    width: "100",
                    allowEditing: false
                },
                {
                    dataField: "TR_RATE",
                    caption: this.$t("tr_rate"),
                    width: "100",
                    columntype:'numeric',
                    formatFloat:2,
                    allowEditing: false
                },
                {
                    dataField: "PARTNER_ID",
                    caption: this.$t("partner_id"),
                    width: "100",
                    allowEditing: false
                },
                {
                    dataField: "PARTNER_NAME",
                    caption: this.$t("partner_name"),
                    width: "100",
                    allowEditing: false
                },
                {
                    dataField: "INVOICE_DATE",
                    caption: this.$t("invoice_date"),
                    width: "100",
                    dataType: "date",
                    fixed: true,
                    allowEditing: false
                },
                {
                    dataField: "INVOICE_NO",
                    caption: this.$t("invoice_no"),
                    width: "100",
                    allowEditing: false
                },
                {
                    dataField: "STORAGE_FAMT",
                    caption: this.$t("storage_famt"),
                    width: "100",
                    columntype:'numeric',
                    formatFloat:2,
                    allowEditing: false
                },
                {
                    dataField: "STORAGE_AMT",
                    caption: this.$t("storage_amt"),
                    width: "100",
                    columntype:'numeric',
                    formatFloat:2,
                    allowEditing: false
                },
                {
                    dataField: "AP_COST_YN",
                    caption: this.$t("ap_cost_yn"),
                    width: "100",
                    allowEditing: false
                },
                {
                    dataField: "AP_TAX",
                    caption: this.$t("ap_tax"),
                    width: "100",
                    allowEditing: false
                },
                {
                    dataField: "AP_VATFAMT",
                    caption: this.$t("ap_vatfamt"),
                    width: "100",
                    columntype:'numeric',
                    formatFloat:2,
                    allowEditing: false
                },
                {
                    dataField: "AP_VATAMT",
                    caption: this.$t("ap_vatamt"),
                    width: "100",
                    columntype:'numeric',
                    formatFloat:2,
                    allowEditing: false
                },
                {
                    dataField: "TR_TYPE",
                    caption: this.$t("tr_type"),
                    width: "100",
                    allowEditing: false
                },
                {
                    dataField: "TR_TPNM",
                    caption: this.$t("tr_tpnm"),
                    width: "100",
                    allowEditing: false
                },
                {
                    dataField: "AC_CD",
                    caption: this.$t("ac_cd"),
                    width: "100",
                    allowEditing: false
                },
                {
                    dataField: "AC_NM",
                    caption: this.$t("ac_nm"),
                    width: "100",
                    allowEditing: false
                },
                {
                    dataField: "REMARK",
                    caption: this.$t("remark"),
                    width: "100",
                    allowEditing: false
                },
                {
                    dataField: "REMARK2",
                    caption: this.$t("remark2"),
                    width: "100",
                    allowEditing: false
                },
                {
                    dataField: "REMARK3",
                    caption: this.$t("remark3"),
                    width: "100",
                    allowEditing: false
                },
                {
                    dataField: "TR_STATUS",
                    caption: this.$t("tr_status"),
                    width: "100",
                    allowEditing: false
                },
                {
                    dataField: "APPO_TYPE",
                    caption: this.$t("appo_type"),
                    width: "100",
                    allowEditing: false
                },
                {
                    dataField: "APTR_TYPE",
                    caption: this.$t("aptr_type"),
                    width: "100",
                    allowEditing: false
                },
                {
                    dataField: "BK_RATE",
                    caption: this.$t("bk_rate"),
                    width: "100",
                    allowEditing: false
                },
                {
                    dataField: "APCI_TYPE",
                    caption: this.$t("apci_type"),
                    width: "100",
                    allowEditing: false
                },
                {
                    dataField: "DECL_NO",
                    caption: this.$t("decl_no"),
                    width: "100",
                    allowEditing: false
                },
                {
                    dataField: "DECL_DT",
                    caption: this.$t("decl_dt"),
                    width: "100",
                    dataType: "date",
                    allowEditing: false
                }
            ];
            return _grdInitMHeader;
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
        /*===[B][event click]==============*/
        async onClick(_action, _obj = "") {
            this.actClick = _action;
            this.actGrid = _action;
            switch (_action) {
                case 'grdDataSel':
                    this.onGrdAct(_action);
                    break;
                case 'grdDataExcel':
                    this.gwLoading = true;
                    let report_path = "/report/60/50/rpt_6050070_ap_history.xlsx";
                    let report_name = "6050070 AP History.xlsx";
                    let excel = [{
                        sheet: 1,
                        insertRows: [{
                            startRow: 6,
                            proc: this.grdProcMSel,
                            params: this.grdFilterMParas,
                        }, ],
                    }, ];
                    const res = await this.$axios.$get('/dso/makereport', {
                        responseType: "blob",
                        params: {
                            template: report_path,
                            excel: JSON.stringify(excel)
                        }
                    });
                    if (res && res.size > 0) {
                        this._ExcelSaveAs(res, report_name);
                    } else {
                        this.showNotification("info", this.$t("fail_to_export_report"), "", 4000);
                    }
                    this.gwLoading = false;
                    break;
            }
        },
        /*===[B][return dlg]==============*/
        mappingPartner(item) {
            this.txtBuspartnerPK = item.PK;
            this.txtBuspartnerID = item.PARTNER_ID;
            this.txtBuspartnerNM = item.PARTNER_ID + " - " + item.PARTNER_NAME;
        },
        /*===[B][event grid]==============*/
        async onGrdAct(_action) {
            this.actGrid = _action;
            switch (_action) {
                case 'grdDataSel':
                    this.$refs.grdData.loadData();
                    break;

            }
        },
        /*===[E]][event grid]==============*/
    }
};
</script>
<!--===[E][script]============================================================== [E][script] ===========================================================[E][script]===-->
<!--=================================================================
[Form info: 6050070 AP History]
[crate][vng-154/dvg 2023.03.27] 
*********************Modify info**********************  

******************************************************
Notes: 
=====================================================================-->
