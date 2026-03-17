<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <v-row no-gutters>
        <v-col cols="12">
            <!-- Search Panel -->
            <v-row align="center" justify="center">
                <v-col cols="12">
                    <v-card>
                        <v-row>
                            <v-col cols="12" >
                                <div class="d-flex justify-end">
                                    <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onSearch()" :disabled="isProcessing" />  
                                    <BaseButton icon_type="excel" :btn_text="$t('excel')" @onclick="onExportExcel()" :disabled="isProcessing" /> 
                                </div>
                            </v-col>
                        </v-row>
                        <v-row dense class="pl-2 pr-2 pt-1">
                            <v-col cols="2">
                                <v-select cache-items clearable dense hide-details item-value="PK" item-text="TEXT" :label="$t('company')" :items="companyList" v-model="lstCompany" @change="OnChangeCompany"></v-select>
                            </v-col>
                            <v-col cols="2">
                                <v-select dense hide-details :rules="validationRule.require" item-value="PK" item-text="TEXT" :label="$t('biz_place')" :items="bizPlaceList" v-model="lstBizPlace"></v-select>
                            </v-col>
                            <v-col cols="2">
                                <!-- <v-text-field clearable dense hide-details v-model="txtPartnerPK" v-show="false"></v-text-field>
                                <v-text-field clearable dense hide-details readonly :label="$t('ar_code')" @dblclick="openPartnerDialog" v-model="txtPartnerID"></v-text-field> -->
                                <BaseInput :label="$t('ar_code')" v-model="txtPartnerID" @dblClick="openPartnerDialog" :clearable="false">
                                    <template v-slot:append>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="openPartnerDialog">mdi-window-restore</v-icon>
                                            </template>
                                        </v-tooltip>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="txtPartnerPK = '', txtPartnerID = ''">mdi-eraser</v-icon>
                                            </template>
                                            <span>{{ $t('reset', 'common') }}</span>
                                        </v-tooltip>
                                    </template>
                                </BaseInput>
                            </v-col>
                            <v-col cols="2">
                                <!-- <v-text-field v-model="txtAccount_PK" v-show="false"></v-text-field>
                                <v-text-field clearable dense hide-details readonly :label="$t('account_cd')" @dblclick="openAccountDialog" v-model="txtAccount_CD"></v-text-field> -->
                                <BaseInput :label="$t('account_cd')" v-model="txtAccount_CD" @dblClick="openAccountDialog" :clearable="false">
                                    <template v-slot:append>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="openAccountDialog">mdi-window-restore</v-icon>
                                            </template>
                                        </v-tooltip>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="txtAccount_PK = '', txtAccount_CD = ''">mdi-eraser</v-icon>
                                            </template>
                                            <span>{{ $t('reset', 'common') }}</span>
                                        </v-tooltip>
                                    </template>
                                </BaseInput>
                            </v-col>
                            <v-col cols="2">
                                <!-- <v-text-field v-model="txtPL_PK" v-show="false"></v-text-field>
                                <v-text-field clearable dense hide-details :label="$t('pl_cd')" @dblclick="openPLUnitDialog" v-model="txtPL_CD"></v-text-field> -->
                                <BaseInput :label="$t('pl_cd')" v-model="txtPL_CD" @dblClick="openPLUnitDialog" :clearable="false">
                                    <template v-slot:append>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="openPLUnitDialog">mdi-window-restore</v-icon>
                                            </template>
                                        </v-tooltip>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="txtPL_PK = '', txtPL_CD = ''">mdi-eraser</v-icon>
                                            </template>
                                            <span>{{ $t('reset', 'common') }}</span>
                                        </v-tooltip>
                                    </template>
                                </BaseInput>
                            </v-col>
                            <v-col cols="1">
                                <v-text-field clearable dense hide-details :label="$t('seq')" v-model="txtSeq"></v-text-field>
                            </v-col>
                            <v-col cols="1">
                                <v-text-field clearable dense hide-details :label="$t('cino')" v-model="txtCINo"></v-text-field>
                            </v-col>
                        </v-row>
                        <v-row dense class="pl-2 pr-2 pt-1 pb-1">
                            <v-col cols="1">
                                <date-picker :label="$t('proposed_from')" @returnValue="transDateFrom = $event"></date-picker>
                            </v-col>
                            <v-col cols="1">
                                <date-picker :label="$t('proposed_to')" @returnValue="transDateTo = $event"></date-picker>
                            </v-col>
                            <v-col cols="1">
                                <v-select dense cache-items hide-details item-value="CODE" item-text="NAME" :label="$t('report_type')" :items="reportTypeList" v-model="lstReport_Type"></v-select>
                            </v-col>
                            <v-col cols="1">
                                <v-select dense cache-items hide-details item-value="CODE" item-text="NAME" :label="$t('type')" :items="typeList" v-model="lstType"></v-select>
                            </v-col>
                            <v-col cols="1">
                                <v-select dense cache-items hide-details item-value="CODE" item-text="NAME" :label="$t('voucher_type')" :items="voucherTypeList" v-model="lstVoucher_Type"></v-select>
                            </v-col>
                            <v-col cols="1">
                                <v-text-field clearable dense hide-details class="mr-2" :label="$t('voucher_no')" v-model="txtVoucherNo"></v-text-field>
                            </v-col>
                            <v-col cols="1">
                                <v-select dense cache-items hide-details item-value="CODE" item-text="NAME" :label="$t('comfirm')" :items="comfirmList" v-model="lstComfirm"></v-select>
                            </v-col>
                            <v-col cols="1">
                                <v-text-field clearable dense hide-details readonly :label="$t('po_no')" v-model="txtPO_No"></v-text-field>
                            </v-col>
                            <v-col cols="1">
                                <v-text-field clearable dense hide-details readonly :label="$t('invoice_no')" v-model="txtInvoice_No"></v-text-field>
                            </v-col>
                            <v-col cols="1">
                                <v-text-field clearable dense hide-details readonly :label="$t('style_no')" v-model="txtStyle_No"></v-text-field>
                            </v-col>
                            <v-col cols="1">
                                <v-checkbox dense hide-details class="my-1" :label="$t('received')" true-value="Y" false-value="N" v-model="chkReceived"></v-checkbox>
                            </v-col>
                            <!-- <v-col cols="1" class="text-sm-right text-center">
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-btn icon v-show="true" tile :color="currentTheme" @click="onExportExcel" :disabled="!btnPrint">
                                            <v-icon v-on="on">mdi-file-excel</v-icon>
                                        </v-btn>
                                    </template>
                                    <span>{{ $t('report') }}</span>
                                </v-tooltip>
                                <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onSearch">
                                    <v-icon>mdi-magnify</v-icon>
                                </v-btn> 
                            </v-col> -->
                        </v-row>
                    </v-card>
                </v-col>
            </v-row>
            <!-- Tabs & Tab Contents -->
            <v-row no-gutters align="center" justify="start" class="mb-2">
                <v-col cols="12">
                    <DataGridView ref="gridSearch" :header="deInquiryHeaders" :max_height="limitHeight" select_mode="Single" sel_procedure="" :filter_paras="[]" :filterRow='true' />

                    <!-- <DxDataGrid column-resizing-mode="widget"
                ref="gridSearch"  :data-source="dxg_gridSearch" 
                :allow-column-resizing="true" 
                :cache-enabled="false" 
                :column-auto-width="true" 
                :columns="deInquiryHeaders" 
                :height="limitHeight" 
                :loadPanel="{ enabled: isProcessing, text: $t('is_loading') }" 
                :no-data-text="$t('no_data')" 
                :paging="{ pageSize: dxg_gridSearch.length }"
                :selection="{ mode: 'single' }" 
                :show-borders="true" 
                :show-column-lines="true" 
                :show-row-lines="true">
                  <DxEditing mode="cell" start-edit-action="dblClick" :allow-updating="true" />
                  <DxSummary>
                    <DxTotalItem column="TR_FAMT" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                    <DxTotalItem column="TR_AMT" summary-type="sum" value-format="currency" :customize-text="summaryFooter2"/>
                    <DxTotalItem column="RECV_FAMT" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                    <DxTotalItem column="RECV_AMT" summary-type="sum" value-format="currency" :customize-text="summaryFooter2"/>
                    <DxTotalItem column="BAL_FAMT" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                    <DxTotalItem column="BAL_AMT" summary-type="sum" value-format="currency" :customize-text="summaryFooter2"/>
                </DxSummary>
              </DxDataGrid>  -->
                </v-col>
            </v-row>
        </v-col>
    </v-row>
    <cost-center-dialog ref="refPLCenter" :companyPK="user.TCO_COMPANY_PK" @returnData="mappingPLUnit"></cost-center-dialog>
    <partner-dialog ref="partnerDialog" @callBackData="mappingPartner" :AcntType="true" :companyPK="lstCompany"></partner-dialog>
    <account-dialog ref="accountDialog" @returnAccountInfo="handleReturnedAccount"></account-dialog>
    <dynamic-dialog ref="directInDialog" :autoSearch="true" :dialogTitle="dialogTitle" :codeLabel="$t('code')" :nameLabel="$t('name')" :procedure="'AC_SEL_DIRECT_INDIRECT_CODE'" :moreParas="moreParas" @returnData="handleReturnedCode"></dynamic-dialog>
</v-container>
</template>

<script>
import PlUnitDialog from "@/components/dialog/PlUnitDialog"; 
import moment from "moment"
export default {
    layout: 'default',
    middleware: 'user',

    components: {
        DatePicker: () => import("@/components/control/DatePicker"),
        AccountDialog: () => import("@/components/dialog/AccountDialog"),
        partnerDialog: () => import("@/components/dialog/PartnerEiDialog"),
        DynamicDialog: () => import("@/components/dialog/DynamicDialog"),
        CostCenterDialog: () => import("@/components/dialog/CostCenterDialog"),
        PlUnitDialog
    },

    data: () => ({
        comfirmList: [],
        lstComfirm: '',
        chkReceived: '',
        txtStyle_No: '',
        txtPO_No: '',
        txtSeq: '',
        txtCINo: '',
        txtVoucherNo: '',
        txtCustomer_CD: '',
        txtCustomer_NM: '',
        txtCustomer_Pk: '',
        txtPL_NM: '',
        typeList: [],
        lstType: '',
        fromNoList: [],
        lstFrom_No: '',
        lstSerial_No: '',
        serialNoList: [],
        txtInvoice_No: '',
        eiStatusList: [],
        lstEiStatus: '',
        invoiceTypeList: [],
        lstInvoiceType: '',
        lstReport_Type: '',
        txtPL_CD: '',
        txtPL_PK: '',
        originList: [],
        lstOrigin: '',
        companyList: [],
        lstCompany: null,
        voucherNo: '',
        seq: '',
        languageList: [],
        selectedLang: '',
        status: '2',
        transDateFrom: '',
        transDateTo: '',
        slipStatusList: [],
        voucherTypeList: [],
        lstVoucher_Type: '',
        lstSlip_Status: '',
        accCodeType: null,
        btnPrint: true,
        PK: '',

        inPK: '',
        in: '',
        dialogTitle: '',

        codeType: null,
        moreParas: [],

        dxg_gridSearch: [],

        reportTypeList: [],
        selectedReportType: '',

        tab: null,
        dailyEntryInquiryList: [],
        cashFlowAmtDirectList: [],
        cashFlowAmtIndirectList: [],
        dailyEntryACCDList: [],
        dailyEntryPartnerList: [],
        txtPartnerPK: "",
        txtPartnerID: "",
        txtAccount_PK: "",
        txtAccount_CD: "",
        bizPlaceList: [],
        lstBizPlace: ""
    }),

    created() {
        this.getListCodes();
        this.getCommonInit();
    },

    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        limitHeight() {
            if (this.$vuetify.breakpoint.smAndUp) {
                // console.log(this.windowHeight);
                return this.windowHeight - 280
            }
        }, // this.windowHeight },
        deInquiryHeaders() {
            const self = this;
            return [{
                    dataField: "ROWNUM",
                    caption: this.$t('rownum')
                },
                {
                    dataField: "PARTNER_ID",
                    caption: this.$t('partner_id')
                },
                {
                    dataField: "PARTNER_NAME",
                    caption: this.$t('partner_name')
                },
                {
                    dataField: "TR_FAMT",
                    caption: this.$t('tr_famt'),
                    summaryType: "sum",
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value)}`;
                    }
                },
                {
                    dataField: "TR_AMT",
                    caption: this.$t('tr_amt'),
                    summaryType: "sum",
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value,2)}`;
                    }
                },
                {
                    dataField: "RECV_FAMT",
                    caption: this.$t('recv_famt'),
                    summaryType: "sum",
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value)}`;
                    }
                },
                {
                    dataField: "RECV_AMT",
                    caption: this.$t('recv_amt'),
                    summaryType: "sum",
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value,2)}`;
                    }
                },
                {
                    dataField: "BAL_FAMT",
                    caption: this.$t('bal_famt'),
                    summaryType: "sum",
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value)}`;
                    }
                },
                {
                    dataField: "BAL_AMT",
                    caption: this.$t('bal_amt'),
                    summaryType: "sum",
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value,2)}`;
                    }
                },
                {
                    dataField: "PERCENTAGE",
                    caption: this.$t('percentage'),
                    cssClass: "cell-align-center"
                },
                {
                    dataField: "TCO_BUSPARTNER_PK",
                    caption: this.$t('tco_buspartner_pk'),
                    width: "0"
                }
            ]
        }
    },

    methods: {
        summaryFooter({
            value
        }) {
            const self = this;
            return `${self._formatNumber(value)}`;
        },
        summaryFooter2({
            value
        }) {
            const self = this;
            return `${self._formatNumber(value,2)}`;
        },
        async getListCodes() {
            const dso_company_list = {
                type: 'list',
                selpro: 'SYS_SEL_LIST_COMPANY',
                para: [this.user.PK]
            }
            this.companyList = await this._dsoCall(dso_company_list, 'select', false)
            this.lstCompany = this.companyList[0].PK
            this.languageList = await this._getCommonCode('COAB0070')

            //const parentCodes = ["EACAB002", "ACBG0130"]
            //const results = await this._getCommonCode2(parentCodes, this.user.TCO_COMPANY_PK)
            const results = await this._getCommonCode("EACAB002", '')
            if (results.length) {
                this.typeList = results;
                this.typeList.forEach((e) => {
                    if (e.DEF_YN == "Y") {
                        this.lstType = e.CODE;
                    }
                });

                //this.voucherTypeList = results[1] //ACBG0130
                //this.lstVoucher_Type = 'AR' //this.voucherTypeList[0].CODE

                this.comfirmList.unshift({
                    CODE: '2',
                    NAME: this.$t('confirmed')
                });
                this.comfirmList.unshift({
                    CODE: '0',
                    NAME: this.$t('approved')
                });
                this.lstComfirm = '2' //this.comfirmList[0].CODE;

                this.reportTypeList.unshift({
                    CODE: '1',
                    NAME: this.$t('transaction')
                });
                this.reportTypeList.unshift({
                    CODE: '0',
                    NAME: this.$t('balance')
                });
                this.lstReport_Type = "1"; //this.reportTypeList[0].CODE;
            }
            this.voucherTypeList = await this._callProcedure("ac_sel_voucher_type", [
                this.user.TCO_COMPANY_PK,
                "ACBG0130",
                "AR"
            ]);
            this.lstVoucher_Type = this.voucherTypeList[0].CODE; //this.voucherTypeList[0].CODE

            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_V2',
                para: [this.lstCompany, this.user.PK]
            }
            this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
            if (this.bizPlaceList.length > 0) {
                this.lstBizPlace = this.bizPlaceList[0].PK;
            }
        },
        async getCommonInit() {
            this.isProcessing = true;
            this.$axios
                .$post("dso/callproc", {
                    proc: "ac_sel_6060010_acnt_code_ar",
                    para: [this.user.TCO_COMPANY_PK, 'DO'],
                })
                .then((res) => {
                    if (res.data) {
                        const value = res.data[0];
                        this.txtAccount_PK = value.ACCOUNT_PK;
                        this.txtAccount_CD = value.ACCOUNT_CD + ' - ' + value.ACCOUNT_NM;
                    } else {
                        this.actionType = "i";
                        this.clearInput();
                    }
                })
                .catch((e) => {
                    this.showNotification(
                        "danger",
                        this.$t("error_occurs"),
                        e.message
                    );
                })
                .then(() => {
                    this.isProcessing = false;
                });
        },
        async clearInput() {
            this.txtAccount_PK = "";
            this.txtAccount_CD = "";
        },
        async OnChangeCompany() {

        },
        onSearch() {
            this.search();
        },
        onChange() {
            this.changeFormNo();
        },
        async changeFormNo() {
            const dso_serial_no = {
                type: 'list',
                selpro: 'AC_SERIAL_NO_EI_ALL_V2',
                para: [this.lstCompany, this.lstType]
            }
            this.serialNoList = await this._dsoCall(dso_serial_no, 'select', false)
            this.lstSerial_No = this.serialNoList[0].CODE

        },
        async search() {
            let pa = [
                this.lstCompany,
                this.transDateFrom.replace("-", "").replace("-", ""),
                this.transDateTo.replace("-", "").replace("-", ""),
                this.txtPartnerPK,
                this.txtAccount_PK,
                this.txtPL_PK,
                this.txtSeq,
                this.lstVoucher_Type,
                this.txtInvoice_No,
                this.txtPO_No,
                this.lstType,
                this.txtStyle_No,
                this.lstComfirm,
                this.lstReport_Type,
                this.chkReceived,
                this.lstBizPlace,
                this.txtVoucherNo
            ];
            //alert(this.fromDate); 
            const dso = {
                type: "grid",
                selpro: "AC_SEL_6060034_BAL_SUM",
                para: pa //type array[]
            };
            this.dxg_gridSearch = await this._dsoCall(dso, "select", false);
            this.$refs.gridSearch.setDataSource(this.dxg_gridSearch);
        },

        mappingPartner(value) {
            this.txtPartnerPK = value.PK;
            this.txtPartnerID = value.PARTNER_ID + "-" + value.PARTNER_NAME;
        },

        save() {},

        handleReturnedAccount(item) {
            this.txtAccount_PK = item.PK;
            this.txtAccount_CD = item.AC_CD + "-" + item.AC_NM;
        },
        mappingPLUnit(item) {
            this.txtPL_PK = item.PK;
            this.txtPL_CD = item.CODE + '-' + item.NAME;
        },
        openPartnerDialog() {
            this.$refs.partnerDialog.dialogIsShow = true;
        },
        openPLUnitDialog() {
            this.$refs.refPLCenter.dialogIsShow = true;
        },
        openCodeDialog(type) {
            this.$refs.directInDialog.dialogIsShow = true
            this.codeType = type
            if (type === 'direct') {
                this.dialogTitle = this.$t('direct_code')
                this.moreParas = ['EACAB022']
            } else {
                this.dialogTitle = this.$t('indirect_code')
                this.moreParas = ['EACAB026']
            }
        },

        handleReturnedCode(data) {},
        openAccountDialog() {
            this.$refs.accountDialog.dialogIsShow = true;
        },
        async onExportExcel() {
            
            let pa = [
                this.lstCompany,
                this.transDateFrom.replace("-", "").replace("-", ""),
                this.transDateTo.replace("-", "").replace("-", ""),
                this.txtPartnerPK,
                this.txtAccount_PK,
                this.txtPL_PK,
                this.txtSeq,
                this.lstVoucher_Type,
                this.txtInvoice_No,
                this.txtPO_No,
                this.lstType,
                this.txtStyle_No,
                this.lstComfirm,
                this.lstReport_Type,
                this.chkReceived,
                this.lstBizPlace,
                this.txtVoucherNo
            ];
            
            var BizPlace_info = this.bizPlaceList.find(x => x.PK == this.lstBizPlace); 
            let excel = [];
            let report_path = "";
            let report_name = "";
            let l_company = BizPlace_info.TEXT;
            let l_prinf_date = moment().format("DD/MM/YYYY");
            let l_date = moment(this.transDateFrom).format("DD/MM/YYYY") + " ~ " + moment(this.transDateTo).format("DD/MM/YYYY");
           
           
            report_path = "report/60/60/rpt_6060034_BalanceSummary.xlsx";
            report_name = "rpt_6060034_BalanceSummary" + "_" + this.user.USER_ID + ".xlsx";
            excel = [{
                sheet: 1,
                insertRange: [
                      {
                        range: "A1:I5",
                        data: {
                            PURCHASE: '',
                            BIZ: l_company,
                            CUS: this.txtPartnerID,
                            DATE: l_date, 
                            PRINT: l_prinf_date
                        }
                    }, //header
                ],
                insertRows: [{
                    startRow: 8,
                    proc: "AC_SEL_6060034_BAL_SUM",
                    params: [...pa], 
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
                this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
            }
        },
    },
}
</script>
