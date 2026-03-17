<!--===[B][template]============================================================ [B][template] =========================================================[B][template]===-->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <!--===[B][layout]===-->
    <div class="d-flex">
        <v-card class=" justify-center justify-space-between">
            <v-row no-gutters>
                <v-col />
                <v-spacer></v-spacer>
                <v-col cols="2">
                    <div class="d-flex">
                        <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClick('SEARCH')" :disabled="isProcessing" />
                        <BaseButton icon_type="excel" :btn_text="$t('excel')" @onclick="onClick('EXCEL')" :disabled="isProcessing" />
                    </div>
                </v-col>
            </v-row>
            <v-row dense class="pl-3">
                <v-col cols="3">
                    <BaseSelect :label="$t('company')" v-model="selCompany" :lstData="cboCompany" item-text="TEXT" item-value="PK" />
                </v-col>
                <v-col cols="2">
                    <BaseSelect :label="$t('biz_place')" v-model="selBizPlace" :lstData="cboBizPlace" item-text="TEXT" item-value="PK" />
                </v-col> 
                <v-col cols="1">
                    <BaseSelect :label="$t('option')" v-model="selOption" :lstData="cboOption" item-text="NAME" item-value="CODE" />
                </v-col>
                <v-col cols="1">
                    <BaseSelect :label="$t('status')" v-model="selStatus" :lstData="cboStatus" item-text="NAME" item-value="CODE" />
                </v-col>
                <v-col cols="1">
                    <BaseSelect :label="$t('ccy')" v-model="selCcy" :lstData="cboCcy" item-text="NAME" item-value="CODE" />
                </v-col>
                <v-col cols="1">
                    <BaseSelect :label="$t('language')" v-model="selLanguage" :lstData="cboLanguage" item-text="NAME" item-value="CODE" />
                </v-col>
            </v-row>
            <v-row dense class="pl-3">
                <v-col cols="1">
                    <BaseDatePicker :label="$t('month')" v-model="dtMonth" month default />
                </v-col>
                <v-col cols="1">
                    <BaseDatePicker :label="$t('from')" v-model="dtFrom" start />
                </v-col>
                <v-col cols="1">
                    <BaseDatePicker :label="$t('to')" v-model="dtTo" default />
                </v-col>
                <v-col cols="2">
                    <BaseInput ref="txtAccountCode" :label="$t('account_name')" :placeholder="$t('doubleclick_to_get_data')" v-model="txtAccountName" @dblClick="openAccountDialog" @keyPressEnter="onClick">
                        <template v-slot:append>
                            <v-tooltip bottom>
                                <template v-slot:activator="{ on }">
                                    <v-icon v-on="on" :color="currentTheme" @click="openAccountDialog">mdi-window-restore</v-icon>
                                </template>
                                <span>{{ $t('show_account') }}</span>
                            </v-tooltip>
                            <v-tooltip bottom>
                                <template v-slot:activator="{ on }">
                                    <v-icon v-on="on" :color="currentTheme" @click="onClearACC">mdi-eraser</v-icon>
                                </template>
                                <span>{{ $t('reset') }}</span>
                            </v-tooltip>
                        </template>
                    </BaseInput>
                </v-col>
                <v-col cols="2">
                    <BaseInput :label="$t('partner_name')" :placeholder="$t('doubleclick_to_get_data')" v-model="txtPartnerName" @dblClick="openPartnerDialog" @keyPressEnter="onClick">
                        <template v-slot:append>
                            <v-tooltip bottom>
                                <template v-slot:activator="{ on }">
                                    <v-icon v-on="on" :color="currentTheme" @click="openPartnerDialog">mdi-window-restore</v-icon>
                                </template>
                                <span>{{ $t('partner_name') }}</span>
                            </v-tooltip>
                            <v-tooltip bottom>
                                <template v-slot:activator="{ on }">
                                    <v-icon v-on="on" :color="currentTheme" @click="onClearPart">mdi-eraser</v-icon>
                                </template>
                                <span>{{ $t('reset') }}</span>
                            </v-tooltip>
                        </template>
                    </BaseInput>
                </v-col>
                <v-col cols="2">
                    <BaseSelect :label="$t('pb_company')" v-model="selPBCompany" :lstData="cboBPCompany" item-text="TEXT" item-value="PK" />
                </v-col>
                <v-col cols="2">
                    <BaseSelect :label="$t('bp_biz_place')" v-model="selBPBizPlace" :lstData="cboBPBizPlace" item-text="TEXT" item-value="PK" />
                </v-col>
            </v-row>
        </v-card>
    </div>
    <div class="d-flex">
        <v-row dense>
            <v-col cols="12" class="pa-2">
                <DataGridView ref="grdData" :editable="false" :filterRow="true" :max_height="grdHeight" :header="grdHeader" :sel_procedure="grdProcSel" :filter_paras="grdParasSel" />
            </v-col>
        </v-row>
    </div>
    <!--===[B][include component tag]===-->
    <account-dialog ref="accountDialog" @returnAccountInfo="mappingAccount" :acc_type="selSumPos"/>
    <account-slip-dialog ref="accountSlipDialog" :seqArray="seqArray" :currentSeq="currentSeq" />
    <partner-dialog ref="partnerDialog" @callBackData="mappingPartner" :companyPK="selCompany" :AcntType="true"/>
    <alert-dialog ref="alertDialog"/>
    <!--===[E][include component tag]===-->
</v-container>
<!--===[E][layout]===-->
</template>

<!--===[E][template]============================================================ [E][template] =========================================================[E][template]===-->
<!--===[B][script]============================================================== [B][script] ===========================================================[B][script]===-->

<script>
/*===[B][import components address]==================*/
import Accountdialog from "@/components/dialog/AccountDialog"
import Partnerdialog from "@/components/dialog/PartnerDialog"
import Accountslipdialog from "@/components/dialog/AccountSlipDialog";
import Alertdialog from "@/components/dialog/AlertDialog";
/*===[E][import components address]==================*/
export default {
    props: {
        customHeight: {
            type: Number,
            default: 0
        },
    },
    /*===[B][components]===================*/
    components: {
        Accountdialog,
        Partnerdialog,
        Accountslipdialog,
        Alertdialog
    },
    /*===[B][data]=========================*/
    data: () =>
        ({
            actClick: "",
            actGrid: "",
            txtKOSTL: "",
            txtFUNC_AREA: "",
            txtKTEXT: "",
            lblTotal: "0",
            selCompany: "",
            cboCompany: [],
            selBizPlace: "",
            cboBizPlace: [],
            selStatus: "",
            cboStatus: [],
            selCcy: "",
            cboCcy: [],
            selLanguage: "",
            cboLanguage: [],
            selOption: "",
            cboOption: [],
            dtMonth: "",
            dtFrom: "",
            dtTo: "",
            txtAccountName: "",
            txtPartnerName: "",
            selPBCompany: "",
            cboBPCompany: [],
            selBPBizPlace: "",
            cboBPBizPlace: [],
            selSumPos: "%",
            currentSeq: null,
            seqArray: [],
            txtBookCcy: "",
            precision: "",
        }),
    /*===[B][created]======================*/
    async created() {
        this.getCommonCode("COMPANY");
        this.initControl();
    },
    /*===[B][watch]========================*/
    watch: {
        selCompany(val) {
            if (val) {
                this.getCommonCode("BIZ_SEARCH");
            }
        }
    },
    /*===[B][computed]======================*/
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        parentHeight() {
            return 0;
        },
        initHeight() {

            let _initHeight = this.customHeight;
            if (_initHeight == 0) {
                _initHeight = this._calculateHeight(this.formContainerHeight, 40);
            }
            return _initHeight
        },
        grdHeight() {
            return this.initHeight;
        },
        grdProcSel() {
            const _grdProcSel = 'AC_SEL_6099070_01_CC';
            return _grdProcSel;
        },
        grdParasSel() {
            const _grdParasSel = [this.txtKOSTL, this.txtFUNC_AREA, this.txtKTEXT, ''];
            return _grdParasSel;
        },
        grdHeader() {
            let _grdHeader = [{
                dataField: 'MANDT',
                caption: this.$t('mandt'),
                allowEditing: false,
                width: 'auto'
            }];
            return _grdHeader;
        }
    },
    /*===[B][mounted]======================*/
    mounted() {},
    /*===[B][methods]======================*/
    methods: {
        /*===[B][initControl]==============*/
        initControl() {
            this.getCommonCode("BIZ_SEARCH");
            this.getCommonCode("STATUS");
            // this.getCommonCode("REPORT");
            this.getCommonCode("BOOK_INFO");
            this.getCommonCode("CCY");
            this.getCommonCode("LANGUAGE");
            this.getCommonCode("OPTION");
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
                case "BIZ_SEARCH":
                    dso = {
                        type: "list",
                        selpro: "SYS_SEL_BIZ_PLACE_V2",
                        para: [this.selCompany, this.user.PK]
                    };
                    break;
                case "STATUS":
                    Param = 'ACBG0010';
                    break;
                case "REPORT":
                    Param = " ";
                    break;
                case "BOOK_INFO":
                    Param = "ACBG0040";
                    break;
                case "CCY":
                    Param = "ACAB0110";
                    break;
                case "LANGUAGE":
                    Param = "COAB0070";
                    break;
                case "OPTION":
                    Param = "";
                    this.cboOption = [{
                        CODE: 'TYPE1',
                        NAME: this.$t('type1')
                    }, {
                        CODE: 'TYPE2',
                        NAME: this.$t('type2')
                    }];
                    break;
            }
            var _type = (obj == "COMPANY" || obj == "BIZ_SEARCH") ? 'dso' : (obj == "OPTION") ? '' : 'com';
            const result = (_type == 'dso') ? await this._dsoCall(dso, "select", false, 'acntStyle') : (_type == 'com') ? await this._getCommonCode(Param, this.sel_Company) : [];
            if (result && result.length > 0) {
                switch (obj) {
                    case "COMPANY":
                        this.cboCompany = result;
                        break;
                    case "BIZ_SEARCH":
                        this.cboBizPlace = result;
                        break;
                    case "STATUS":
                        this.cboStatus = result;
                        break;
                    case "REPORT":
                        // var copy_report = [...result];
                        // copy_report = copy_report.filter(x => x.DESCRIPTION == "RB" || x.DESCRIPTION == "ALL" || x.DESCRIPTION == "R" || x.DESCRIPTION == "P" || x.DESCRIPTION == "PB")
                        // this.cboReportType = copy_report.sort(function (a, b) {
                        //     return b.ORD - a.ORD;
                        // });
                        break;
                    case "BOOK_INFO":
                        result.forEach(e => {
                            if (e.DEF_YN == "Y") {
                                this.txtBookCcy = e.CODE;
                                this.precision = e.VAL3;
                            }
                        });
                        break;
                    case "CCY":
                        this.cboCcy = [...result];
                        break;
                    case "LANGUAGE":
                        this.cboLanguage = [...result];
                        break;

                }
            }
        },
        /*===[B][event click]==============*/
        async onClick(_action, _obj = "") {
            this.actClick = _action;
            switch (_action) {
                case 'SEARCH':
                    this.$refs.grdData.loadData();
                    break;
                case 'EXCEL':
                    alert('not yet make excel!');
                    break;
            }
        },
        openAccountDialog() {
            this.$refs.accountDialog.dialogIsShow = true;
        },
        mappingAccount(item) {
            this.txtAccountCode = item.AC_CD;
            this.txtAccountName = item.AC_CD + " - " + item.AC_NM;
            this.txtAccountPK = item.PK;
        },
        onClearACC() {
            this.txtAccountCode = '';
            this.txtAccountName = '';
            this.txtAccountPK = '';
        },
        openPartnerDialog() {
            this.$refs.partnerDialog.dialogIsShow = true;
        },
        mappingPartner(item) {
            this.txtPartnerID = item.PARTNER_ID;
            this.txtPartnerName = item.PARTNER_ID + " - " + item.PARTNER_NAME;
            this.txtPartnerPK = item.PK;
        },
        onClearPart() {
            this.txtPartnerID = '';
            this.txtPartnerName = '';
            this.txtPartnerPK = '';
        },
        async getAccountCode(p_Account_CD) {
            const dso = {
                type: "list",
                selpro: "SYS_SEL_ACCOUNT_CODE",
                para: [p_Account_CD, this.from_date.substring(0, 6), '', '', 'Y']
            };
            const result = await this._dsoCall(dso, "select", false);
            if (result.length > 0) {
                this.txtAccountCode = result[0].AC_CD;
                this.txtAccountName = result[0].AC_CD + " - " + result[0].AC_NM;
                this.txtAccountPK = result[0].PK;
            }

        },
        async OnPrint() {
            this.flag_rpt = true;
            var report_info = this.reportTypeList.find(x => x.CODE == this.selectedReportType);
            var company_info = this.companyList.find(x => x.PK == this.selectedCompany);
            var BizPlace_info = this.bizPlaceList.find(x => x.PK == this.lstBizPlace);
            if (!this.txtAccountCode) {
                this.flag_rpt = false;
                return this.showNotification(
                    "warning",
                    this.$t("please_select_account_code"),
                    "",
                    5000
                );
                return;
            }
            if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
                this.flag_rpt = false;
                var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "EACBK004";
                this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
                return;
            }
            var param = [{
                P_RPT_ID: report_info.VAL1,
                P_RPT_URL: report_info.VAL2,
                P_RPT_FILE: report_info.VAL3,
                P_COMP_ID: company_info.PARTNER_ID,
                P_COMP_NM: company_info.TEXT,
                P_COMP_TAX: company_info.TAX_CODE,
                P_COMP_ADD: company_info.ADDR1,
                P_COMPANY: this.selectedCompany,
                P_FR_DATE: this.from_date,
                P_FR_TO: this.to_date,
                P_ACC_PK: this.txtAccountPK,
                P_ACC_CD: this.txtAccountName,
                P_PARTNER_PK: this.txtPartnerPK,
                P_CCY: this.selectedCurrency,
                P_STATUS: this.selectedStatus,
                P_BOOK_CCY: this.txtBookCCY,
                P_CIRCULARS: this.selectedCirculars,
                P_TCO_BUSPLACE_PK: this.lstBizPlace,
                P_BIZ_ID: BizPlace_info.NAME,
                P_BIZ_NM: BizPlace_info.LOC_NM,
                P_BIZ_TAX: BizPlace_info.TAX_CD,
                P_BIZ_ADD: BizPlace_info.ADDR_NM1,
                P_LANG: this.selectedLanguage
            }];
            console.log(param);

            // var file_nm = report_info.VAL1+"_"+report_info.VAL3+"_"+this.user.USER_ID+".xlsx";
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
                this.flag_rpt = false;
                this.showNotification("danger", e.message, "", 4000);
            }
        }
    }
};
</script>
<!--===[E][script]============================================================== [E][script] ===========================================================[E][script]===-->
<!--=================================================================
[Form info: 6045130 ]
[create][vng-154/dvg 2022.08.22 
*********************Modify info********************** 

****************************************************** 
=====================================================================-->
