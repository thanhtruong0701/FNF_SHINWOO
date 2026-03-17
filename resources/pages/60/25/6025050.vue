<template>
<v-container fluid class="pa-0">
    <v-row no-gutters>
        <v-col cols="12">
            <!-- Search Panel -->
            <v-row align="center" justify="center">
                <v-col cols="12">
                    <v-card outlined tile>
                        <v-container fluid class="pb-0">
                            <v-row dense align="center" justify="space-between">
                                <!-- Company -->
                                <v-col lg="3" sm="6" cols="12" class="pb-1">
                                    <BaseSelect :label="$t('company')" v-model="selectedCompany" :lstData="companyList" item-text="TEXT" item-value="PK" @change="changeCompany" acntoutlined />
                                </v-col>
                                <!-- Biz Place -->
                                <v-col lg="2" sm="6" cols="12" class="pb-1">
                                    <BaseSelect :label="$t('biz_place')" v-model="lstBizPlace" :lstData="bizPlaceList" item-text="TEXT" item-value="PK" acntoutlined />
                                </v-col>
                                <!-- Voucher Type -->
                                <v-col lg="2" sm="6" cols="12" class="pb-1">
                                    <BaseSelect :label="$t('voucher_type')" v-model="selectedVoucherType" :lstData="voucherTypeList" item-text="NAME" item-value="CODE" @change="search" :text_all="$t('select_all')" acntoutlined/>
                                </v-col>
                                <!-- Seq -->
                                <v-col lg="2" sm="6" cols="12" class="pb-1">
                                    <BaseInput :label="$t('seq')" v-model="seq" @keypress.enter="search" acntoutlined />
                                </v-col>
                                <!-- Partner -->
                                <v-col lg="3" sm="6" cols="12" class="pb-1">
                                    <BaseInput :label="$t('partner')" readonly v-model="partner" acntoutlined>
                                        <template v-slot:append>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="$refs.partnerDialog.dialogIsShow = true">mdi-window-restore</v-icon>
                                                </template>
                                                <span>{{ $t('partner') }}</span>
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
                                <!-- Trans Date -->
                                <v-col lg="3" sm="6" cols="12" class="d-flex align-center justify-space-between pb-1">
                                    <BaseDatePicker start :label="$t('trans_date_from')" v-model="dateFrom" acntoutlined />
                                    <div class="mx-2"></div>
                                    <BaseDatePicker default :label="$t('trans_date_to')" v-model="dateTo" acntoutlined />
                                </v-col>
                                <!-- Voucher No -->
                                <v-col lg="3" sm="6" cols="12" class="pb-1">
                                    <BaseInput :label="$t('voucher_no')" v-model="voucherNo" @keypress.enter="search" acntoutlined />
                                </v-col>
                                <!-- Status -->
                                <v-col lg="3" sm="6" cols="12" class="pb-1">
                                    <BaseSelect :label="$t('status')" v-model="selectedStatus" :lstData="rbStatusList" item-text="NAME" item-value="CODE" acntoutlined @change="search" :text_all="$t('select_all')"/>
                                </v-col>
                                <!-- Report Location -->
                                <!-- <v-col lg="3" sm="6" cols="12" class="pb-1">
                                    <BaseSelect :label="$t('report_location')" v-model="selectedReportLocation" :lstData="reportLocationList" item-text="NAME" item-value="CODE" acntoutlined />
                                </v-col> -->
                                <!-- R/P Person -->
                                <v-col lg="3" sm="6" cols="12" class="pb-1">
                                    <BaseInput :label="$t('rp_person')" v-model="rpPerson" @keypress.enter="search" acntoutlined />
                                </v-col>
                                <!-- Description -->
                                <v-col lg="3" sm="6" cols="12" class="pb-1">
                                    <BaseInput :label="$t('description')" v-model="description" @keypress.enter="search" acntoutlined />
                                </v-col>
                                <!-- Description (LC) -->
                                <v-col lg="3" sm="6" cols="12" class="pb-1">
                                    <BaseInput :label="$t('description_local')" v-model="descriptionLocal" @keypress.enter="search" acntoutlined />
                                </v-col>
                                <!-- Language -->
                                <v-col lg="3" sm="6" cols="12" class="pb-1">
                                    <BaseSelect :label="$t('language')" v-model="selectedLang" :lstData="languageList" item-text="NAME" item-value="CODE" acntoutlined />
                                </v-col>
                                <!-- Deposit No -->
                                <v-col lg="3" sm="6" cols="12" class="pb-1">
                                    <BaseSelect :label="$t('deposit_no')" v-model="selectedDepositNo" :lstData="depositNoList" item-text="NAME" item-value="CODE" acntoutlined />
                                </v-col>
                                <!-- Reports -->
                                <v-col lg="3" sm="6" cols="12" class="pb-1">
                                    <BaseSelect :label="$t('report')" v-model="selectedReport" :lstData="reportList" item-text="NAME" item-value="CODE" acntoutlined />
                                </v-col>
                                <!-- Buttons -->
                                <v-spacer />
                                <div class="d-flex">
                                    <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="search" />
                                    <BaseButton icon_type="excel" :btn_text="$t('excel')" :disabled="isProcessing" @onclick="print" />
                                </div>
                            </v-row>
                        </v-container>
                    </v-card>
                </v-col>
            </v-row>
            <!-- Data Table -->
            <v-row class="pa-1">
                <v-col cols="12">
                    <DataGridView ref="dataGrid" :max_height="limitHeight-120" :select_mode="multiSelectMode== true?'Multiple':'Single'" @is_process="isProcessing=$event" :header="headers" @cellDblClick="onRowDblClick" @onSelectionChanged="onSelectionRow" sel_procedure="AC_SEL_6025050_GRD_DTL_RP_VC" :filter_paras="[selectedCompany,dateFrom, dateTo, partnerPK, selectedStatus, voucherNo, selectedVoucherType, seq, rpPerson, description, descriptionLocal, lstBizPlace]" />
                </v-col>
            </v-row>
        </v-col>
    </v-row>
    <partner-dialog ref="partnerDialog" @callBackData="handleReturnedPartner" :companyPK="selectedCompany"/>
    <account-slip-dialog ref="accountSlipDialog" :seqArray="seqArray" :currentSeq="currentSeq" />
    <alert-dialog ref="alertDialog"></alert-dialog>
</v-container>
</template>

<script>
export default {
    layout: "default",
    middleware: "user",

    components: {
        DatePicker: () => import("@/components/control/DatePicker"),
        PartnerDialog: () => import("@/components/dialog/PartnerDialog"),
        AccountSlipDialog: () => import("@/components/dialog/AccountSlipDialog"),
        AlertDialog: () => import("@/components/dialog/AlertDialog")
    },

    data: () => ({
        companyList: [],
        selectedCompany: '',
        voucherTypeList: [],
        selectedVoucherType: '',
        seq: '',
        partnerPK: '',
        partner: '',
        dateFrom: '',
        dateTo: '',
        voucherNo: '',
        rbStatusList: [],
        selectedStatus: '2',
        reportLocationList: [],
        selectedReportLocation: '',
        rpPerson: '',
        description: '',
        descriptionLocal: '',
        languageList: [],
        selectedLang: '',
        depositNoList: [],
        selectedDepositNo: '',
        reportList: [],
        selectedReport: '',

        dataList: [],
        seqArray: [],
        currentSeq: null,
        bizPlaceList: [],
        lstBizPlace: "",
        multiSelectMode: true,
        select_data_row: [],
        l_seq: [],
        SelectMode: true,
        excelJS:  require("@/plugins/exceljs.js")
    }),

    created() {
        this.getListCodes()
    },
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        limitHeight() {
            if (this.$vuetify.breakpoint.lgAndUp) {
                return this.formContainerHeight - 260
            } else if (this.$vuetify.breakpoint.mdAndDown && !this.$vuetify.breakpoint.xsOnly) {
                return this.formContainerHeight - 400
            } else {
                return
            }

        },
        headers() {
            return [{
                    dataField: "ROWN",
                    caption: this.$t("row")
                },
                {
                    dataField: "SEQ",
                    caption: this.$t("seq")
                },
                {
                    dataField: "VOUCHERNO",
                    caption: this.$t("voucher_no")
                },
                {
                    dataField: "TRS_DATE",
                    caption: this.$t("trans_date"),
                    dataType: "date",
                    format: this.curLang.DATE_FORMAT
                },
                {
                    dataField: "PARTNER_ID",
                    caption: this.$t("partner_code")
                },
                {
                    dataField: "PARTNER_NAME",
                    caption: this.$t("partner_name")
                },
                {
                    dataField: "TOTAL",
                    caption: this.$t("total_amt"),
                    alignment: "right"
                },
                {
                    dataField: "REMARK",
                    caption: this.$t("description")
                },
                {
                    dataField: "REMARK2",
                    caption: this.$t("description_local")
                }
            ]
        }
    },
    mounted() {
        this.selectedCompany = this.user.TCO_COMPANY_PK;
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
            const parentCodes = ["ACBG0130", "ACBG0010", "EACAB019", "COAB0070", "GFQC0029"]
            const results = await this._getCommonCode2(parentCodes, this.user.TCO_COMPANY_PK)
            if (results.length) {
                this.voucherTypeList = results[0]
                this.rbStatusList = results[1]
                this.reportLocationList = results[2]
                this.languageList = results[3]
                this.selectedLang = this.languageList[0].CODE;
                this.reportList = results[4]
                this.selectedReport = this.reportList[0].CODE
            }
            this.depositNoList = await this._getBank(this.selectedCompany);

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

        async changeCompany() {
            this.depositNoList = await this._getBank(this.selectedCompany);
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
             // voucher type
             const commoncode = await this._getCommonCode2(
                ["ACBG0130"],
                this.selectedCompany
            );
            this.voucherTypeList = commoncode[0];
            await this.search()
        },

        handleReturnedPartner(data) {
            this.partnerPK = data.PK
            this.partner = `${data.PARTNER_ID} - ${data.PARTNER_NAME}`
        },

        async search() {
            this.$refs.dataGrid.loadData();
            // const params = this._formatNullValuesToEmpty([this.selectedCompany, this.dateFrom, this.dateTo, this.partnerPK, this.selectedStatus, this.voucherNo, this.selectedVoucherType, this.seq, this.rpPerson, this.description, this.descriptionLocal, this.lstBizPlace])
            // const dso = {
            //     type: "grid",
            //     selpro: "AC_SEL_6025050_GRD_DTL_RP_VC",
            //     para: params
            // }
            // const result = await this._dsoCall(dso, "select", false)
            // this.dataList = result ? result : []
            // this.$refs.dataGrid.instance.clearSelection()
        },

        onRowDblClick({
            rowType,
            data
        }) {
            if (rowType === "data") {
                this.currentSeq = data.SEQ
                this.seqArray = this.$refs.dataGrid.getDataSource().map(x => x.SEQ)
                this.$refs.accountSlipDialog.dialogIsShow = true
            }
        },
        onSelectionRow({
            selectedRowsData
        }) {  
            this.select_data_row = selectedRowsData;
            console.log(selectedRowsData);
        },
        async print() {
            var txtBookCCY = "";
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
            for(let i = 0; i < this.select_data_row.length; i++){
                this.l_seq += this.select_data_row[i].SEQ + ",";
            }
             //l_seq = this.select_data_row[0].SEQ;
             console.log('SEQ: ', this.l_seq);
            //select voucher no row
            if (this.selectedReport == '02') {
                if (this.select_data_row.length == 0 || this.l_seq == undefined) {
                    this.showNotification("warning", "warning", "please_choose_1_voucher_no_to_print");
                    return;
                }
            }else if(this.selectedReport == '1020_v5' ){
                if(this.select_data_row.length == 0 || this.l_seq == undefined && this.selectedVoucherType == 'PT'){
                    this.showNotification("warning", "warning", "please_choose_voucher_type_and_voucher_no_to_print");
                    return;
                }
            }else if(this.selectedReport == '1020_v6' ){
                if(this.select_data_row.length == 0 || this.l_seq == undefined && this.selectedVoucherType == 'PC'){
                    this.showNotification("warning", "warning", "please_choose_voucher_type_and_voucher_no_to_print");
                    return;
                }
            }

            var report_info = this.reportList.find(x => x.CODE == this.selectedReport);
            if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
                var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "GFQC0029";
                this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
                return;
            }
            /*const commoncode = await this._getCommonCode2( [ "ACBG0040"],  this.selectedCompany );
            const result = commoncode[0];
            result.forEach(e => {
              if (e.DEF_YN == "Y") {
                txtBookCCY = e.CODE; 
              }
            }); */
            var R_FILE_TYPE = report_info.VAL8 == "" || report_info.VAL8 == "null" || report_info.VAL8 == null ? ".xlsx" : report_info.VAL8; 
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
                P_SEQ: this.seq,
                P_VOUCHER_TYPE: this.selectedVoucherType,
                P_CUST_CD: this.partner,
                P_STATUS: this.selectedStatus,
                P_VOUCHER_NO: this.voucherNo,
                P_TR_FR_DT: this.dateFrom,
                P_TR_TO_DT: this.dateTo,
                P_RP_PERSON: this.rpPerson,
                P_DESC1: this.description,
                P_DESC2: this.descriptionLocal,
                P_LANG: this.selectedLang,
                P_TCO_BUSPLACE_PK: this.lstBizPlace,
                P_SEQ_GRD: this.l_seq,
                P_SEQ_COUNT : this.select_data_row.length
            }];
            console.log(param);
            var file_nm = report_info.VAL3 + "_" + this.user.USER_ID + ".xlsx";
            var url_file = report_info.VAL2 + "/" + report_info.VAL3;
            var url_path = "/report/" + report_info.VAL1 + "/" + report_info.VAL3;
            try {
                if(report_info.VAL5 != undefined && report_info.VAL5 == 'VueJs'){
                    let exceljs = this.excelJS;
                    if(!!exceljs) {
                        exceljs = exceljs.default;
                    }  
                    await exceljs.createWorkbook(this,  url_file + '.xlsx');
                        const dso = {type: 'list', selpro: 'AC_RPT_6025050_LGL', para: [this.selectedCompany,this.l_seq,'', '','','' ] };
                        let _datas = await this._dsoCall(dso, 'select', false);
                        for(let i = 0; i < _datas.length; i++){
                            _datas[i].AMOUNT_IN_WORD=  this._num2VieText(_datas[i].AMOUNT_IN_WORD);
                        }
                        exceljs.insertRange2(this, "A1:N45", _datas );
                    if(R_FILE_TYPE == '.xlsx') 
                        exceljs.dowloadWorkbook(this, file_nm + '' + R_FILE_TYPE); 
                    else 
                        exceljs.convertToPdfAndDownload(this, url_file+ '' + R_FILE_TYPE); 
                }else{
                    const result = await this.$axios.$get(url_path, {
                        responseType: "blob",
                        params: {
                            para: param
                        }
                    });

                    if (result) {

                        this._ExcelSaveAs(result, file_nm);
                    } else {
                        this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
                    }
                }
            } catch (e) {
                this.showNotification("danger", e.message, "", 4000);
            }
        }
    }
}
</script>
