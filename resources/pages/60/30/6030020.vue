<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row no-gutters>
        <v-col cols="12">
            <!-- Search Panel -->
            <v-row align="center" justify="center">
                <v-col cols="12">
                    <v-card outlined tile>
                        <v-container fluid>
                            <v-row dense>
                                <!-- Company -->
                                <v-col cols="4">
                                    <BaseSelect outlined :label="$t('company')" v-model="selectedCompany" :lstData="companyList" item-text="TEXT" item-value="PK" @change="onChangeCompany" />
                                </v-col>
                                <!-- Biz Place -->
                                <v-col cols="4">
                                    <BaseSelect outlined :label="$t('biz_place')" v-model="lstBizPlace" :lstData="bizPlaceList" item-text="TEXT" item-value="PK" />
                                </v-col>
                                <!-- Status -->
                                <!-- Voucher No / Seq -->
                                <v-col cols="4" class="pl-1">
                                    <v-row align="center" justify="space-between" no-gutters>
                                        <v-col md="4">
                                            <BaseSelect outlined :label="$t('status')" v-model="selectedStatus" :lstData="statusList" item-text="NAME" item-value="CODE" @change="search" />
                                        </v-col>
                                        <v-col md="4" class="pl-2">
                                            <BaseInput outlined :label="$t('voucher_no')" v-model="voucherNo" @keyPressEnter="search" />
                                        </v-col>
                                        <v-col md="4" class="pl-2">
                                            <BaseInput outlined :label="$t('seq')" v-model="seq" @keyPressEnter="search" />
                                        </v-col>
                                    </v-row>
                                </v-col>
                            </v-row>
                            <v-row dense>
                                <!-- Amount -->
                                <v-col cols="2">
                                    <BaseInput outlined :label="$t('amount')" v-model="amount" @keyPressEnter="search" />
                                </v-col>
                                <!-- voucher type -->
                                <v-col cols="2">
                                    <BaseSelect outlined :label="$t('voucher_type')" v-model="selectedVoucherType" :lstData="voucherTypeList" item-text="NAME" item-value="CODE" @change="search" :text_all="$t('select_all')" />
                                </v-col>
                                <!-- Trans Type -->
                                <v-col cols="4">
                                    <BaseInput outlined :label="$t('trans_type')" v-model="transType" @dblClick="$refs.transTypeDialog.dialogIsShow = true">
                                        <template v-slot:append>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="$refs.transTypeDialog.dialogIsShow = true">mdi-window-restore</v-icon>
                                                </template>
                                                <span>{{ $t('show_trans_type') }}</span>
                                            </v-tooltip>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="transTypePK = '', transType = ''">mdi-eraser</v-icon>
                                                </template>
                                                <span>{{ $t('reset') }}</span>
                                            </v-tooltip>
                                        </template>
                                    </BaseInput>
                                </v-col>
                                <!-- Partner -->
                                <v-col cols="4">
                                    <BaseInput outlined :label="$t('partner')" v-model="partner" @dblClick="$refs.partnerDialog.dialogIsShow = true">
                                        <template v-slot:append>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="$refs.partnerDialog.dialogIsShow = true">mdi-window-restore</v-icon>
                                                </template>
                                                <span>{{ $t('show_partner') }}</span>
                                            </v-tooltip>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="partnerPK = '', partner = ''">mdi-eraser</v-icon>
                                                </template>
                                                <span>{{ $t('reset') }}</span>
                                            </v-tooltip>
                                        </template>
                                    </BaseInput>
                                </v-col>
                            </v-row>
                            <v-row dense>
                                <!-- Reports -->
                                <v-col cols="2">
                                    <BaseSelect outlined :label="$t('report')" v-model="selectedReport" :lstData="reportTypeList" item-text="NAME" item-value="CODE" @change="search" />
                                </v-col>
                                <!-- Date Type -->
                                <v-col cols="2">
                                    <BaseSelect outlined :label="$t('date_type')" v-model="selectedDateType" :lstData="dateTypeList" item-text="TEXT" item-value="PK" @change="search" />
                                </v-col>
                                <!-- From / To Date -->
                                <v-col cols="4" class="pl-1">
                                    <v-row align="center" justify="space-between" no-gutters>
                                        <v-col md="3">
                                            <BaseDatePicker outlined default month :label="$t('month')" v-model="month" />
                                        </v-col>
                                        <v-col md="4" class="pl-2">
                                            <BaseDatePicker outlined start :label="$t('from_date')" v-model="fromDate" />
                                        </v-col>
                                        <v-col md="5" class="pl-2">
                                            <BaseDatePicker outlined default :label="$t('to_date')" v-model="toDate" />
                                        </v-col>
                                    </v-row>
                                </v-col>
                                <!-- Description /Total rows /Search-->
                                <v-col cols="4" class="pl-1">
                                    <v-row align="center" justify="space-between" no-gutters>
                                        <v-col md="5">
                                            <BaseInput outlined :label="$t('description')" v-model="description" @keyPressEnter="search" />
                                        </v-col>
                                        <v-col md="2" class="pl-2">
                                            <div class="d-flex justify-end">
                                                <b style="color:red"> {{total_rows}} </b> &nbsp;
                                                {{$t("rows")}} &nbsp;
                                            </div>
                                        </v-col>
                                        <v-col md="5" class="pl-2">
                                            <div class="d-flex justify-end">
                                                <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="search()" :disabled="isProcessing" />
                                                <BaseButton icon_type="excel" :btn_text="$t('excel')" @onclick="onPrint()" :disabled="isProcessing || this.flag_rpt==true" />
                                            </div>
                                        </v-col>
                                    </v-row>
                                </v-col>
                                <!-- <v-col cols="3">
                    <BaseInput outlined :label="$t('description')" v-model="description" @keyPressEnter="search"/>
                  </v-col>
                  <v-col cols="1">
                    <div class="d-flex justify-end">
                        <b style="color:red"> {{total_rows}} </b> &nbsp;
                        {{$t("rows")}} &nbsp;
                      <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="search()" :disabled="isProcessing" />
                    </div>
                  </v-col> -->
                            </v-row>
                        </v-container>
                    </v-card>
                </v-col>
            </v-row>
            <!-- Data Table -->
            <v-row align="center" justify="center">
                <v-col cols="12" class="py-0">
                    <v-card outlined tile v-resize="onResize">
                        <DataGridView ref="dataGrid" :header="headers" sel_procedure="AC_SEL_6030020_SI_LIST" select_mode="Multiple" :filter_paras="[
                   this.selectedCompany, 
                   this.fromDate,
                   this.toDate, 
                   this.selectedStatus, 
                   this.voucherNo, 
                   this.seq, 
                   this.selectedVoucherType, 
                   this.transTypePK, 
                   this.description, 
                   this.amount, 
                   this.selectedDateType, 
                   this.partnerPK,
                   this.lstBizPlace
                  ]" :is_allow_paste="false" :max_height="limitHeight" @cellDblClick="onRowDblClick" @setDataSource="onAfterLoad" :filterRow="true" @onSelectionChanged="onSelectionChanged" />
                    </v-card>
                </v-col>
            </v-row>
        </v-col>
    </v-row>

    <transaction-type-dialog ref="transTypeDialog" @returnTransactionTypeInfo="handleReturnedTransType" />
    <partner-dialog ref="partnerDialog" @callBackData="handleReturnedPartner" />
    <account-slip-dialog ref="accountSlipDialog" :seqArray="seqArray" :currentSeq="currentSeq" />
</v-container>
</template>

<script>
export default {
    layout: 'default',
    middleware: 'user',
    DataGridView: () => import("@/components/control/DataGridView"),

    components: {
        DatePicker: () => import("@/components/control/DatePicker"),
        TransactionTypeDialog: () => import("@/components/dialog/TransactionTypeDialog"),
        PartnerDialog: () => import("@/components/dialog/PartnerDialog"),
        AccountSlipDialog: () => import("@/components/dialog/AccountSlipDialog"),
    },

    data: () => ({
        companyList: [],
        selectedCompany: null,
        description: '',
        statusList: [],
        selectedStatus: "9",
        transTypePK: '',
        transType: '',
        voucherNo: '',
        seq: '',
        amount: '',
        voucherTypeList: [],
        selectedVoucherType: '',
        selectedDateType: "1",
        month: "",
        fromDate: '',
        toDate: '',
        reportTypeList: [],
        selectedReport: '1290_v2',
        partnerPK: '',
        partner: '',
        dataList: [],
        selectedRowKeys: [],
        seqArray: [],
        currentSeq: null,
        bizPlaceList: [],
        lstBizPlace: "",
        total_rows: 0,
        l_seq: [],
        flag_rpt: false,
    }),

    created() {
        this.getListCodes()
    },
    watch: {
        month(val) {
            if (val) {
                this.fromDate = val + "01";
                this.toDate = val + this._maxDateOfMonth(val);
            }
        },
    },
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        limitHeight() {
            if (this.$vuetify.breakpoint.lgAndUp) {
                return this.windowHeight - 280
            } else if (this.$vuetify.breakpoint.mdAndDown && !this.$vuetify.breakpoint.xsOnly) {
                return this.windowHeight - 450
            } else {
                return
            }
        },
        dateTypeList() {
            return [{
                    PK: '1',
                    TEXT: this.$t('trans_date')
                },
                {
                    PK: '2',
                    TEXT: this.$t('created_date')
                },
                {
                    PK: '3',
                    TEXT: this.$t('modified_date')
                }
            ]
        },
        headers() {
            const self = this
            return [{
                    dataField: "ROWNUM",
                    caption: this.$t("row")
                },
                {
                    dataField: "PK",
                    caption: this.$t("seq")
                },
                {
                    dataField: "VOUCHER_NO",
                    caption: this.$t("voucher_no")
                },
                {
                    dataField: "TR_DATE",
                    caption: this.$t("trans_date"),
                    dataType: "date",
                    format: this.curLang.DATE_FORMAT
                },
                {
                    dataField: "APP_DATE",
                    caption: this.$t("approval_date"),
                    dataType: "date",
                    format: this.curLang.DATE_FORMAT
                },
                {
                    dataField: "AMT",
                    caption: this.$t("amount"),
                    alignment: "right"
                },
                {
                    dataField: "REMARK",
                    caption: this.$t("description"),
                    width: 80
                },
                {
                    dataField: "REMARK2",
                    caption: this.$t("local_description"),
                    width: 80
                },
                {
                    dataField: "TR_STATUS",
                    caption: this.$t("status")
                },
                {
                    dataField: "TR_AMT",
                    caption: this.$t("tr_amt"),
                    alignment: "right",
                    calculateCellValue: function (rowData) {
                        return self._formatNumber(rowData.TR_AMT, 0)
                    }
                },
                {
                    dataField: "CRT_BY",
                    caption: this.$t("proposed_by")
                },
                {
                    dataField: "CRT_DT",
                    caption: this.$t("created_date")
                },
                {
                    dataField: "MOD_DT",
                    caption: this.$t("modified_date")
                },
                {
                    dataField: "MOD_BY",
                    caption: this.$t("modified_by")
                },
                {
                    dataField: "SIGN_DATE",
                    caption: this.$t("sign_date")
                },
                {
                    dataField: "SIGN_MEMB",
                    caption: this.$t("sign_by")
                },
                {
                    dataField: "CANCEL_DATE",
                    caption: this.$t("cancel_date")
                },
                {
                    dataField: "CANCEL_MEMB",
                    caption: this.$t("cancel_by")
                },
                {
                    dataField: "CANCEL_CAUSE",
                    caption: this.$t("cancel_cause")
                },
                {
                    dataField: "FORM_NAME",
                    caption: this.$t("form_name")
                },
                {
                    dataField: "TRANS_TYPE",
                    caption: this.$t("trans_type")
                }
            ]
        }
    },

    methods: {
        async getListCodes() {
            const dso_company_list = {
                type: 'list',
                selpro: 'SYS_SEL_LIST_COMPANY',
                para: [this.user.PK]
            }
            this.companyList = await this._dsoCall(dso_company_list, 'select', false)
            this.selectedCompany = this.companyList[0].PK
            this.statusList = await this._getCommonCode('ACBG0010')
            if (this.statusList.length) {
                this.statusList.unshift({
                    CODE: "9",
                    NAME: this.$t("select_all")
                })
            }
            this.voucherTypeList = await this._getCommonCode('ACBG0130');
           // this.reportTypeList = await this._getCommonCode('GFQC0016');
            var copy_report = await this._getCommonCode("GFQC0016", ""); //[...commoncode[3]];
            this.reportTypeList = copy_report.filter((x) => x.CODE == "1290_v2");
            

            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_V2',
                para: [this.selectedCompany, this.user.PK]
            }
            this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
            if (this.bizPlaceList.length > 0) {
                this.lstBizPlace = this.bizPlaceList[0].PK;
            }
        },

        async search() {
            this.$refs.dataGrid.loadData();
            setTimeout(() => {
                this.$refs.dataGrid.instance.clearSelection();
            }, 1000);
        },
        async onPrint() {
            this.flag_rpt = true;
            var txtBookCCY = "";
            const result = await this._getCommonCode("ACBG0040", 0);
            result.forEach((e) => {
                if (e.DEF_YN == "Y") {
                    txtBookCCY = e.CODE;
                }
            });
            var print_amt_info = "";
            var company_info = this.companyList.find(x => x.PK == this.selectedCompany);
            const lst_print_amt_info = await this._getCommonCode("TPS0055", 0);
            if (lst_print_amt_info.length > 0) {
                print_amt_info = lst_print_amt_info.find(x => x.DEF_YN == "Y").CODE;
            }
            const lst_CIRCULARS = await this._getCommonCode("AC150001", 0);
            var CIRCULARS_info = "";
            if (lst_CIRCULARS.length > 0) {
                CIRCULARS_info = lst_CIRCULARS[0].CODE;
            }
            for(let i = 0; i < this.selectedRowKeys.length; i++){
                this.l_seq += this.selectedRowKeys[i].PK + ",";
            }
             //l_seq = this.selectedRowKeys[0].PK;
             console.log('SEQ: ', this.l_seq);
            //select voucher no row
            if (this.selectedRowKeys.length == 0 || this.l_seq == undefined) {
                this.flag_rpt = false;
                this.showNotification("warning", "warning", "PLEASE_CHOOSE_1_VOUCHER_NO_TO_PRINT");
                return;
            }
            var report_info = this.reportTypeList.find(x => x.CODE == this.selectedReport);
            if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
                var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "GFQC0016 - CODE : 1290_v2";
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
                P_COMP_ADD: company_info.ADDR2,
                P_CIRCULARS: CIRCULARS_info,
                P_PRINT_AMOUNT: print_amt_info,
                P_BOOK_CCY: txtBookCCY,
                P_COMPANY: this.selectedCompany,
                P_SEQ_GRD: this.l_seq,
                P_SEQ_COUNT : this.selectedRowKeys.length
            }];
            console.log(param);
            var file_nm = report_info.VAL3 + "_" + this.user.USER_ID + ".xlsx";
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
                this.showNotification("danger", e.message, "", 4000);
            }
        },
        handleReturnedTransType(data) {
            this.transTypePK = data.trans.PK
            this.transType = `${data.trans.TR_TYPE} - ${data.trans.TR_TPNM}`
        },

        handleReturnedPartner(data) {
            this.partnerPK = data.PK
            this.partner = `${data.PARTNER_ID} - ${data.PARTNER_NAME}`
        },

        onSelectionChanged({
            selectedRowsData
        }) {
            this.selectedRowKeys = selectedRowsData
            console.log(this.selectedRowKeys);
        },

        async onChangeCompany() {
            this.bizPlaceList = [];
            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_v2',
                para: [this.selectedCompany, this.user.PK]
            }
            this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
            if (this.bizPlaceList.length > 0) {
                this.lstBizPlace = this.bizPlaceList[0].PK;
            }

        },
        onAfterLoad() {
            this.total_rows = this.$refs.dataGrid.getDataSource().length;
        },
        onRowDblClick({
            rowType,
            data
        }) {
            if (rowType === "data") {
                //this.currentSeq= key
                this.currentSeq = data.PK;
                // console.log(this.currentSeq);
                this.seqArray = this.$refs.dataGrid.getDataSource().map(x => x.PK)
                //console.log(this.seqArray);
                this.$refs.accountSlipDialog.dialogIsShow = true
            }
        }
    }
}
</script>
