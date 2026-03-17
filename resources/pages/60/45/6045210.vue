<template>
<v-container fluid class="px-0 pt-0" font-weight-boldv-resize="onResize">
    <v-row dense>
        <v-col cols="12">
            <v-card>
                <v-container fluid class="pt-0">
                    <v-row dense>
                        <!-- Company -->
                        <v-col cols="3" class="font-weight-bold">
                            <BaseSelect outlined :label="$t('company')" v-model="selectedCompany" :lstData="companyList" item-text="TEXT" item-value="PK" @change="onChangeCompany()"/>
                        </v-col>
                        <v-col cols="2" class="font-weight-bold">
                            <BaseSelect outlined :label="$t('biz_place')" v-model="lstBizPlace" :lstData="bizPlaceList" item-text="TEXT" item-value="PK"/>
                        </v-col>
                        <!-- Status -->
                        <v-col cols="2" class="pl-2 font-weight-bold">
                            <BaseSelect outlined :label="$t('status')" v-model="selectedStatus" :lstData="statusList" item-text="NAME" item-value="CODE"/>
                        </v-col>
                        <!-- Aount Type -->
                        <v-col cols="2" class="pl-2 font-weight-bold">
                            <BaseSelect outlined :label="$t('amt_type')" v-model="selectedAmtType" :lstData="amtTypeList" item-text="NAME" item-value="CODE"/>
                        </v-col>
                         <v-col cols="1" class="text-right">
                            <div class='d-flex'>
                                <BaseButton icon_type="excel" :btn_text="$t('excel')" :disabled="isProcessing || this.flag_rpt==true" @onclick="OnPrint" />
                            </div>
                        </v-col>
                        <!-- Print Voucher No -->
                        <v-col cols="2" class="pl-2 font-weight-bold">
                            
                        </v-col>
                         <div style="display:none">
                       
                            <BaseSelect outlined :label="$t('print_Voucher_No')" v-model="selectedPrintVoucherNo" :lstData="printVoucherNoList" item-text="NAME" item-value="CODE"/>
                      
                          </div>
                        <!-- Excel -->
                       
                    </v-row>
                    <v-row dense>
                        <v-col cols="1" class="pl-2 font-weight-bold">
                            <BaseDatePicker outlined :label="$t('month')" v-model="month" month default/>
                        </v-col>
                        <v-col cols="2">
                            <v-row align="center" justify="space-between" no-gutters>
                                <v-col md="6" class="pl-2 font-weight-bold">
                                    <BaseDatePicker outlined :label="$t('from_date')" v-model="from_date" start/>
                                </v-col>
                                <v-col md="6" class="pl-2 font-weight-bold">
                                    <BaseDatePicker outlined :label="$t('to')" v-model="to_date"/>
                                </v-col>
                            </v-row>
                        </v-col>
                        <!-- Language -->
                        <v-col cols="2" class="font-weight-bold">
                            <BaseSelect outlined :label="$t('language')" v-model="selectedLanguage" :lstData="languageList" item-text="NAME" item-value="CODE"/>
                        </v-col>
                        <!-- Circulars -->
                        <v-col lg="2" sm="4" cols="12" class="pb-2 pl-2 font-weight-bold">
                            <BaseSelect outlined :label="$t('circulars')" v-model="selectedCircular" :lstData="circularList" item-text="NAME" item-value="CODE"/>
                        </v-col>
                        <!-- Account code -->
                        <v-col cols="3" class="pl-2 font-weight-bold">
                            <BaseInput outlined ref="txtAccountCode" :label="$t('account_code')" :placeholder="$t('doubleclick_to_get_data')" v-model="txtAccountCode" @dblClick="openAccountDialog">
                                <template v-slot:append>
                                    <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                        <v-icon v-on="on"  :color="currentTheme" @click="openAccountDialog">mdi-window-restore</v-icon>
                                        </template> 
                                        <span>{{ $t('account_code') }}</span>
                                    </v-tooltip> 
                                    <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                        <v-icon v-on="on"  :color="currentTheme" @click="onClearAcc">mdi-eraser</v-icon>
                                        </template> 
                                    </v-tooltip>
                                </template> 
                            </BaseInput>
                        </v-col>
                        <!-- Currency -->
                        <v-col cols="1" class="font-weight-bold">
                            <BaseSelect outlined :label="$t('currency')" v-model="selectedCurrency" :lstData="currencyList" item-text="NAME" item-value="CODE"/>
                        </v-col>
                    </v-row>
                      <v-row dense>
                        <v-col cols="5" class="pl-2 font-weight-bold">  
                             <BaseInput outlined :label="$t('partner_name')" :placeholder="$t('doubleclick_to_get_data')" v-model="txtPartnerName" @dblClick="openPartnerDialog" > 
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
                         <v-col cols="7" class="pl-2 font-weight-bold">  </v-col>
                   </v-row>          
                </v-container>
            </v-card>
        </v-col>
    </v-row>
    <v-row dense>
        <v-col cols="12" class="pt-2">
            <v-card v-scroll.self="onScroll" class="overflow-y-auto" :max-height="scroll_height">
                <v-radio-group v-model="checkedReport" :label="$t('')" :row="true" :hide-details="false" @click="changACC()">
                     <v-col cols="3">
                        <v-radio :label="$t('general_ledger_detail_books')" value="8"></v-radio>
                    </v-col>
                    
                    <v-col cols="9">
                        <v-row no-gutters>
                            <v-col cols="4" class="mr-5 font-weight-bold">
                                <BaseSelect outlined :label="$t('report_type')" v-model="selectedreportListGLDT" :lstData="reportListGLDT" item-text="NAME" item-value="CODE"/>
                            </v-col>
                            <v-col cols="3" class="mr-5 font-weight-bold">
                                <BaseSelect outlined :label="$t('')" v-model="selectedOptionListGLDT" :lstData="optionListGLDT" item-text="NAME" item-value="CODE"/>
                            </v-col>
                            <v-col cols="2" class="mr-5 font-weight-bold">
                                <BaseSelect outlined :label="$t('')" v-model="selectedPostSum" :lstData="postSumList" item-text="NAME" item-value="CODE"/>
                            </v-col>
                             <v-col cols="3" class="mr-5 font-weight-bold">
                                
                            </v-col>
                        </v-row>
                    </v-col>
                    <v-col cols="3">
                        <v-radio :label="$t('general_journal')" value="1"></v-radio>
                    </v-col>
                    <v-col cols="3" class="font-weight-bold">
                        <v-select cache-items outlined clearable dense hide-details item-value="CODE" item-text="NAME" :label="$t('report_type', 'common')" :items="reportTypeGJ" v-model="selectedReportTypeGJ"></v-select>
                    </v-col>
                    <v-col cols="3">
                        
                    </v-col>
                     <div style="display:none">
                    <v-col cols="3">
                        <v-radio :label="$t('general_ledger')" value="4"></v-radio>
                    </v-col>
                     </div>
                    <v-col cols="3"></v-col>
                  
                            <v-col cols="2">
                                <v-radio :label="$t('summary_of_receivable')" value="12"></v-radio>
                            </v-col>
                            <v-col cols="1">
                                <v-btn icon tile
                                    :color="currentTheme"
                                    :disabled="isProcessing"
                                    @click="openAccDialog('M')"
                                >
                                <v-icon>mdi-image-filter-none</v-icon>
                                </v-btn>
                            </v-col>
                             <v-col cols="3" class="mr-5 font-weight-bold">
                                  <BaseSelect outlined :label="$t('report_type')" v-model="selected_ar_report" :lstData="ar_rptList" item-text="NAME" item-value="CODE"/>
                            </v-col>
                            <v-col cols="5" class="font-weight-bold">
                            </v-col>
                            <v-col cols="2">
                                <v-radio :label="$t('detail_of_receivable')" value="13"></v-radio>
                            </v-col>
                            <v-col cols="1">
                                <v-btn icon tile
                                    :color="currentTheme"
                                    :disabled="isProcessing"
                                    @click="openAccDialog('D')"
                                >
                                <v-icon>mdi-image-filter-none</v-icon>
                                </v-btn>
                            </v-col>
                             <v-col cols="3" class="mr-5 font-weight-bold">
                                  <BaseSelect outlined :label="$t('report_type')" v-model="selected_ard_report" :lstData="ar_rptList" item-text="NAME" item-value="CODE"/>
                            </v-col>
                            <v-col cols="5"></v-col>
                            <v-col cols="2">
                                <v-radio :label="$t('summary_of_payable')" value="14"></v-radio>
                            </v-col>
                             <v-col cols="1">
                                <v-btn icon tile
                                    :color="currentTheme"
                                    :disabled="isProcessing"
                                    @click="openAccDialog('M')"
                                >
                                <v-icon>mdi-image-filter-none</v-icon>
                                </v-btn>
                                </v-col>
                             <v-col cols="3" class="mr-5 font-weight-bold">
                                  <BaseSelect outlined :label="$t('report_type')" v-model="selected_ap_report" :lstData="ar_rptList" item-text="NAME" item-value="CODE"/>
                            </v-col>     
                            <v-col cols="5"></v-col>
                            <v-col cols="2">
                                <v-radio :label="$t('detail_of_payable')" value="15"></v-radio>
                            </v-col>
                             <v-col cols="1">
                                <v-btn icon tile
                                    :color="currentTheme"
                                    :disabled="isProcessing"
                                    @click="openAccDialog('D')"
                                >
                                <v-icon>mdi-image-filter-none</v-icon>
                                </v-btn>
                                </v-col>
                             <v-col cols="3" class="mr-5 font-weight-bold">
                                  <BaseSelect outlined :label="$t('report_type')" v-model="selected_apd_report" :lstData="ar_rptList" item-text="NAME" item-value="CODE"/>
                            </v-col>    
                            <v-col cols="5"></v-col>
                    
                    <!--Report row 2--->
                   
                    <!--Report row 3--->
                    <div style="display:none">
                        <v-col cols="3">
                            <v-radio :label="$t('cash_books_receipt')" value="2"></v-radio>
                        </v-col>
                        <v-col cols="3"></v-col>
                        <v-col cols="3">
                            <v-radio :label="$t('cash_books_payment')" value="3"></v-radio>
                        </v-col>
                        <v-col cols="3"></v-col>
                        <!--Report row 4--->
                        <v-col cols="3">
                            <v-radio :label="$t('cash_books')" value="5"></v-radio>
                        </v-col>
                        <v-col cols="3"></v-col>
                        <v-col cols="3">
                            <v-radio :label="$t('cash_detail_books')" value="6"></v-radio>
                        </v-col>
                        <v-col cols="3"></v-col>
                        <!--Report row 5--->
                        <v-col cols="3">
                            <v-radio :label="$t('bank_statement_books')" value="7"></v-radio>
                        </v-col>
                        <v-col cols="3" class="font-weight-bold">
                            <BaseSelect outlined :label="$t('bank')" v-model="selectedBank" :lstData="bankList" item-text="BANK_ID" item-value="PK"/>
                        </v-col>
                        <v-col cols="6">
                            <v-radio :label="$t('bank_statement_books_2')" value="11"></v-radio>
                        </v-col>
                        <!--Report row 6--->
                        <v-col cols="6">
                            <v-radio :label="$t('trial_balance_period')" value="9"></v-radio>
                        </v-col>
                        <v-col cols="6">
                            <v-radio :label="$t('trial_balance_cash')" value="10"></v-radio>
                        </v-col>
                    </div>    
                </v-radio-group>
            </v-card>
        </v-col>
    </v-row>
    <!-- Data Table -->
    <account-dialog ref="accountDialog" @returnAccountInfo="mappingAccount"></account-dialog>
    <alert-dialog ref="alertDialog"></alert-dialog>
     <partner-dialog
      ref="partnerDialog"
      @callBackData="mappingPartner"
      :companyPK="this.selectedCompany"
      :AcntType="true"
    ></partner-dialog>
    <MPartner-dialog
      ref="MPartnerDialog"
      :companyPK="selectedCompany" :accountItem="accountItem" :p_month="month" :fromDate="from_date" :toDate="to_date" :PartnerItem="PartnerItem" :status="selectedStatus" ccy="" :bizPlace="lstBizPlace">
    </MPartner-dialog>
     <sl-for-partner-dialog ref="refSlForPartnerDialog" :companyPK="selectedCompany" :accountItem="accountItem" :fromDate="from_date" :toDate="to_date" :status="selectedStatus" ccy="" :PartnerItem="PartnerItem" :bizPlace="lstBizPlace" ></sl-for-partner-dialog>
      
</v-container>
</template>

<script>
export default {
    layout: "default",
    middleware: "user",

    components: {
        accountDialog: () => import("@/components/dialog/AccountDialog"),
        datePicker: () => import("@/components/control/DatePicker"),
        AlertDialog: () => import("@/components/dialog/AlertDialog"),
        partnerDialog: () => import("@/components/dialog/PartnerDialog"),
        MPartnerDialog: () => import("@/components/dialog/MonthlyPartnerDialog"),
        SlForPartnerDialog: () => import("@/components/dialog/SlForPartnerDialog")
    },

    data: () => ({
        from_date: "",
        to_date: "",
        selectedTab: undefined,
        selectedCompany: "",
        txtAccountCode: "",
        TAC_ABACCTCODE_PK: "",
        companyList: [],
        statusList: [],
        selectedStatus: "2",
        printVoucherNoList: [],
        selectedPrintVoucherNo: "2",
        amtTypeList: [],
        selectedAmtType: "",
        languageList: [],
        selectedLanguage: "",
        circularList: [],
        selectedCircular: '',
        precision: 0,
        txtBookCCY: "",
        reportTypeGJ: [],
        selectedReportTypeGJ: "",
        bankList: [],
        selectedBank: "",
        currencyList: [],
        selectedCurrency: "%",
        reportListGLDT: [],
        selectedreportListGLDT: "",
        optionListGLDT: [],
        selectedOptionListGLDT: "",
        selectedPostSum: "Y",
        checkedReport: "",
        partnerPK: "",
        voucherNo: "",
        seq: "",
        selectedVoucherType: "ALL",
        datetime: "",
        description: "",
        plUnitPK: "",
        scrollInvoked: 0,
        l_enclone: "",
        bank_CCY: "",
        month: "",
        bizPlaceList: [],
        lstBizPlace: "",

        txtClosingData: "N",
        flag_rpt : false,
        txtPartnerID: "",
        txtPartnerName: "",
        txtPartnerPK: "",
        accountItem: {},
        PartnerItem:{},
        selected_ar_report: "",
        ar_rptList: [],
        selected_ard_report: "",
        selected_ap_report: "",
        selected_apd_report: "",

    }),
    async created() {

        this.getCompanyList();

    },
    computed: {
        user() {
            return this.$store.getters["auth/user"];
        },
        scroll_height() {
            return (this.windowHeight - 250)
        },
        postSumList() {
            return [{
                    CODE: "Y",
                    NAME: this.$t("Posting")
                },
                {
                    CODE: "N",
                    NAME: this.$t("Summary")
                }
            ];
        },
    },
    watch: {
        _language(val) {
            this.selectedLanguage = val
        },
        selectedCompany(val) {
            if (val) {
                this.Get_Comm(val);
            }
        },
        checkedReport() {
            if (this.checkedReport === '7') {
                this.TAC_ABACCTCODE_PK = this.bankList[0].TAC_ABACCTCODE_PK;
                this.txtAccountCode = this.bankList[0].AC_CD + " " + this.bankList[0].AC_NM;
                this.bank_CCY = this.bankList[0].CCY;
            }
        },
        selectedBank(val) {
            if (this.checkedReport === '7') {
                this.bankList.forEach(e => {
                    if (e.PK == val) {
                        this.TAC_ABACCTCODE_PK = e.TAC_ABACCTCODE_PK;
                        this.txtAccountCode = e.AC_CD + " " + e.AC_NM;
                        this.bank_CCY = e.CCY;
                    }
                });
            }
        },
        txtAccountCode(val) {
            if (!val) {
                this.TAC_ABACCTCODE_PK = "";
                this.txtAccountCode = '';
            }
        },
        month(val) {
            if (val) {
                console.log(val);
                this.from_date = val + "01";
                this.to_date = val + this._maxDateOfMonth(val);
            }
        },
    },
    mounted() {
        this.selectedCompany = this.user.TCO_COMPANY_PK;
    },
    methods: {
        async Get_Comm(val) {
            const commoncode = await this._getCommonCode2(
                ["CODC0010", "COAB0070", "EACBK003", "ACAB0110", "ACBG0040", "AC150001", "ACBG0189", "EACBK005", "EACBK002", "EACBK058", "ACBG0170"],
                val
            );
            this.languageList = commoncode[1];
            this.ar_rptList = commoncode[2];
            this.selectedLanguage = this.curLang.CODE;

            //this.printVoucherNoList = commoncode[6];
            const result_printVoucherNoList = await this._getCommonCode('ACBG0189', ''); 
            this.printVoucherNoList = result_printVoucherNoList;
            //this.currencyList = commoncode[3];
            const result_currencyList = await this._getCommonCode('ACAB0110', ''); 
            this.currencyList = result_currencyList;
            this.currencyList.push({
                CODE: "%",
                NAME: this.$t("ALL")
            });
            const result_bookccy = commoncode[4];
            result_bookccy.forEach(e => {
                if (e.DEF_YN == "Y") {
                    this.txtBookCCY = e.CODE;
                    //seft.precision = e.VAL3;
                }
            });
            const result_status = await this._getCommonCode('ACBG0010', '');
            this.statusList = [...result_status.filter(x => x.VAL1 == 'Y')];
            //this.circularList = commoncode[5]
            //this.selectedCircular = this.circularList[0].CODE;
            const result_Circular = await this._getCommonCode('AC150001', ''); 
            this.circularList = result_Circular;
            this.circularList.forEach((e) => {
                if (e.DEF_YN == "Y") {
                    this.selectedCircular = e.CODE;
                }
            });
            //this.reportTypeGJ = commoncode[7];
            //this.selectedReportTypeGJ = this.reportTypeGJ[0].CODE;
             const result_reportTypeGJ = await this._getCommonCode('EACBK005', ''); 
            this.reportTypeGJ = result_reportTypeGJ;
            this.reportTypeGJ.forEach((e) => {
                if (e.DEF_YN == "Y") {
                    this.selectedReportTypeGJ = e.CODE;
                }
            });
            this.bankList = await this._getDepositAccount(val);
            if (this.bankList.length > 0) {
                this.selectedBank = this.bankList[0].PK;
            }
            
            //this.reportListGLDT = commoncode[8];
            //this.reportListGLDT = this.reportListGLDT.filter(x => x.VAL7 === "Y")
           // this.selectedreportListGLDT = this.reportListGLDT[0].CODE;
            const result_reportListGLDT = await this._getCommonCode('EACBK002', '');
            this.reportListGLDT = [...result_reportListGLDT.filter(x => x.VAL7 == 'Y')];
            this.reportListGLDT.forEach((e) => {
                    this.selectedreportListGLDT = e.CODE;
            });
            //this.optionListGLDT = commoncode[9];
            //this.selectedOptionListGLDT = this.optionListGLDT[0].CODE;
            const result_optionListGLDT = await this._getCommonCode('EACBK058', '');
            this.optionListGLDT = result_optionListGLDT;
            this.optionListGLDT.forEach((e) => {
                if (e.DEF_YN == "Y") {
                    this.selectedOptionListGLDT = e.CODE;
                }
            });
            //this.amtTypeList = commoncode[10];
            const result_amtTypeList = await this._getCommonCode('ACBG0170', ''); 
            this.amtTypeList = result_amtTypeList;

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
        openPartnerDialog() {
        this.$refs.partnerDialog.dialogIsShow = true;
        },
       mappingPartner(item) {
           
        this.txtPartnerID = item.PARTNER_ID;
        this.txtPartnerName = item.PARTNER_ID + " - " + item.PARTNER_NAME;
        this.txtPartnerPK = item.PK;
        
        },
         onClearPart(){
        this.txtPartnerID = '';
        this.txtPartnerName = '';
        this.txtPartnerPK = '';
        },
        onScroll() {
            this.scrollInvoked++;
        },
        customizeText2({
            value
        }) {
            return `${this._formatNumber(value, 0)}`;
            this.datetime = moment().format("DDMMYYYY") // Date.now();
        },
        async changACC() {
            if (this.checkedReport != '7') {
                this.TAC_ABACCTCODE_PK = "";
                this.txtAccountCode = '';
            } else {}
        },
        async OnPrint() {
            var BizPlace_info      = this.bizPlaceList.find(x => x.PK == this.lstBizPlace); 
            this.flag_rpt = true;
            //---------------------Report General Journal no1------------------------
            if (this.checkedReport == '1') {
                   //---------check closing
                     const dso = {
                        type: "process",
                        updpro: "AC_PRO_6045035_check",
                        para: [this.selectedCompany ,this.from_date, this.to_date,this.lstBizPlace],
                        };
                        const result = await this._dsoCall(dso, "process", false);  
                        if (result != undefined  && result[0].STATUS==0) {
                         this.flag_rpt = false;  
                         return this.showNotification(
                            "warning",
                            this.$t("Please_process_6040010_closing_entry_in_period"),
                            "",
                            5000
                        );
                        return;

                        }
                        
                      
                //---------

                var report_info = this.reportTypeGJ.find(x => x.CODE == this.selectedReportTypeGJ);
                var company_info = this.companyList.find(x => x.PK == this.selectedCompany);

                if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
                    var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "EACBK005";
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
                    P_ACC_PK: this.TAC_ABACCTCODE_PK,
                    P_FR_DATE: this.from_date,
                    P_FR_TO: this.to_date,
                    P_CCY: this.selectedCurrency,
                    P_STATUS: this.selectedStatus,
                    P_BOOK_CCY: this.txtBookCCY,
                    P_CIRCULARS: this.selectedCircular,
                    P_PRINT_VOUCHER_NO: this.selectedPrintVoucherNo,
                    P_OPTION: this.selectedOptionListGLDT,
                    P_POST_SUM: this.selectedPostSum,
                    P_AMT_TYPE: this.selectedAmtType,
                    P_LANG: this.selectedLanguage,
                    P_DATE_NOW: this.datetime,
                    P_PARTNER_PK: this.partnerPK,
                    P_VOUCHER_NO: this.voucherNo,
                    P_SEQ: this.seq,
                    P_VOUCHER_TYPE: this.selectedVoucherType,
                    P_PL: this.plUnitPK,
                    P_DESCRIPTION: this.description,
                    P_TITLE: report_info.FNAME,
                    P_TCO_BUSPLACE_PK: this.lstBizPlace,
                    P_BIZ_ID: BizPlace_info.NAME, P_BIZ_NM: BizPlace_info.LOC_NM, P_BIZ_TAX: BizPlace_info.TAX_CD, P_BIZ_ADD: BizPlace_info.ADDR_NM1
                }];
                var file_nm = report_info.VAL1 + "_" + report_info.VAL3 + "_" + this.user.USER_ID + ".xlsx";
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
            /*********************** Cash books(Receipt) no2************************/
            else if (this.checkedReport == '2') {
                 //---------check closing
                     const dso = {
                        type: "process",
                        updpro: "AC_PRO_6045035_check",
                        para: [this.selectedCompany ,this.from_date, this.to_date,this.lstBizPlace],
                        };
                        const result = await this._dsoCall(dso, "process", false);
                        if (result != undefined  && result[0].STATUS==0) {
                        this.flag_rpt = false;  
                         return this.showNotification(
                            "warning",
                            this.$t("Please_process_6040010_closing_entry_in_period"),
                            "",
                            5000
                        );
                        return;

                        }
                //---------
                const cbo_ReportExcel = await this._getCommonCode('ACRPT01', '');
                var company_info = this.companyList.find(x => x.PK == this.selectedCompany);
                var report_info = cbo_ReportExcel.find(x => x.CODE == "6045035");
                if (!this.txtAccountCode) {
                    this.$refs.txtAccountCode.focus();
                    return this.showNotification(
                        "warning",
                        this.$t("please_select_account_code"),
                        "",
                        5000
                    );
                }
                if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
                    var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "ACRPT01";
                    this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
                    return;
                }
                /* if(this.selectedLanguage === 'VIE')
                 {
                   var param =  
                   [
                       { P_RPT_ID: report_info.VAL1, P_RPT_URL: report_info.VAL2, P_RPT_FILE: report_info.VAL3,
                         P_COMP_ID: company_info.PARTNER_ID, P_COMP_NM: company_info.TEXT, P_COMP_TAX: company_info.TAX_CODE, P_COMP_ADD: company_info.ADDR1,
                         P_COMPANY: this.selectedCompany,P_ACC_PK: this.TAC_ABACCTCODE_PK, P_FR_DATE: this.from_date, P_FR_TO: this.to_date, 
                         P_CCY: this.selectedCurrency, P_STATUS: this.selectedStatus, P_BOOK_CCY: this.txtBookCCY, P_CIRCULARS: this.selectedCircular, P_PRINT_VOUCHER_NO : this.selectedPrintVoucherNo, 
                         P_OPTION: this.selectedOptionListGLDT, P_POST_SUM : this.selectedPostSum, P_AMT_TYPE: this.selectedAmtType, 
                         P_LANG : this.selectedLanguage, P_DATE_NOW: this.datetime, P_PARTNER_PK: this.partnerPK,  P_VOUCHER_NO: this.voucherNo, P_SEQ: this.seq, P_VOUCHER_TYPE: this.selectedVoucherType,
                         P_PL: this.plUnitPK, P_DESCRIPTION: this.description 
                     }
                   ];
                     var file_nm = report_info.VAL1+"_"+report_info.VAL3+"_"+this.user.USER_ID+".xlsx";
                   var url_path = "/report/"+  report_info.VAL1 + "/" + report_info.VAL3;
                 }*/
                var param = [{
                    P_RPT_ID: report_info.VAL1,
                    P_RPT_URL: report_info.VAL2,
                    P_RPT_FILE: report_info.VAL3,
                    P_COMP_ID: company_info.PARTNER_ID,
                    P_COMP_NM: company_info.TEXT,
                    P_COMP_TAX: company_info.TAX_CODE,
                    P_COMP_ADD: company_info.ADDR1,
                    P_COMPANY: this.selectedCompany,
                    P_ACC_PK: this.TAC_ABACCTCODE_PK,
                    P_FR_DATE: this.from_date,
                    P_FR_TO: this.to_date,
                    P_STATUS: this.selectedStatus,
                    P_BOOK_CCY: this.txtBookCCY,
                    P_CIRCULARS: this.selectedCircular,
                    P_PRINT_VOUCHER_NO: this.selectedPrintVoucherNo,
                    P_LANG: this.selectedLanguage,
                    P_TCO_BUSPLACE_PK: this.lstBizPlace,
                    P_BIZ_ID: BizPlace_info.NAME, P_BIZ_NM: BizPlace_info.LOC_NM, P_BIZ_TAX: BizPlace_info.TAX_CD, P_BIZ_ADD: BizPlace_info.ADDR_NM1
                }];
                var file_nm = report_info.VAL1 + "_" + report_info.VAL3 + "_" + this.user.USER_ID + ".xlsx";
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
            /*********************** Cash books(Payment) no3************************/
            else if (this.checkedReport == '3') {
                
                const cbo_ReportExcel = await this._getCommonCode('ACRPT01', '');
                var company_info = this.companyList.find(x => x.PK == this.selectedCompany);
                var report_info = cbo_ReportExcel.find(x => x.CODE == "6045035_T2");
                if (this.txtAccountCode == "") {
                    this.$refs.txtAccountCode.focus();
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
                    var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "ACRPT01";
                    this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
                    return;
                }
                /* if(this.selectedLanguage === 'VIE')
                 {
                   var param =  
                   [
                       { P_RPT_ID: report_info.VAL1, P_RPT_URL: report_info.VAL2, P_RPT_FILE: report_info.VAL3,
                         P_COMP_ID: company_info.PARTNER_ID, P_COMP_NM: company_info.TEXT, P_COMP_TAX: company_info.TAX_CODE, P_COMP_ADD: company_info.ADDR1,
                         P_COMPANY: this.selectedCompany,P_ACC_PK: this.TAC_ABACCTCODE_PK, P_FR_DATE: this.from_date, P_FR_TO: this.to_date, 
                         P_STATUS: this.selectedStatus, P_BOOK_CCY: this.txtBookCCY, P_CIRCULARS: this.selectedCircular, 
                         P_PRINT_VOUCHER_NO : this.selectedPrintVoucherNo, P_LANG : this.selectedLanguage
                     }
                   ];
                     var file_nm = report_info.VAL1+"_"+report_info.VAL3+"_"+this.user.USER_ID+".xlsx";
                   var url_path = "/report/"+  report_info.VAL1 + "/" + report_info.VAL3;
                 }*/
                var param = [{
                    P_RPT_ID: report_info.VAL1,
                    P_RPT_URL: report_info.VAL2,
                    P_RPT_FILE: report_info.VAL3,
                    P_COMP_ID: company_info.PARTNER_ID,
                    P_COMP_NM: company_info.TEXT,
                    P_COMP_TAX: company_info.TAX_CODE,
                    P_COMP_ADD: company_info.ADDR1,
                    P_COMPANY: this.selectedCompany,
                    P_ACC_PK: this.TAC_ABACCTCODE_PK,
                    P_FR_DATE: this.from_date,
                    P_FR_TO: this.to_date,
                    P_STATUS: this.selectedStatus,
                    P_BOOK_CCY: this.txtBookCCY,
                    P_CIRCULARS: this.selectedCircular,
                    P_PRINT_VOUCHER_NO: this.selectedPrintVoucherNo,
                    P_LANG: this.selectedLanguage,
                    P_TCO_BUSPLACE_PK: this.lstBizPlace,
                    P_BIZ_ID: BizPlace_info.NAME, P_BIZ_NM: BizPlace_info.LOC_NM, P_BIZ_TAX: BizPlace_info.TAX_CD, P_BIZ_ADD: BizPlace_info.ADDR_NM1
                }];
                var file_nm = report_info.VAL1 + "_" + report_info.VAL3 + "_" + this.user.USER_ID + ".xlsx";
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
            /*********************** General Ledger no4************************/
            else if (this.checkedReport == '4') {
                const cbo_ReportExcel = await this._getCommonCode('ACRPT01', '');
                var company_info = this.companyList.find(x => x.PK == this.selectedCompany);
                var report_info = cbo_ReportExcel.find(x => x.CODE == "6045035_T3");
                if (this.txtAccountCode == "") {
                    this.flag_rpt = false;  
                    this.$refs.txtAccountCode.focus();
                    return this.showNotification(
                        "warning",
                        this.$t("please_select_account_code"),
                        "",
                        5000
                    );
                    return;
                }

                if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
                    var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "ACRPT01";
                    this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
                    return;
                }
                /* if(this.selectedLanguage === 'VIE')
                 {
                   var param =  
                   [
                       { P_RPT_ID: report_info.VAL1, P_RPT_URL: report_info.VAL2, P_RPT_FILE: report_info.VAL3,
                         P_COMP_ID: company_info.PARTNER_ID, P_COMP_NM: company_info.TEXT, P_COMP_TAX: company_info.TAX_CODE, P_COMP_ADD: company_info.ADDR1,
                         P_COMPANY: this.selectedCompany,P_ACC_PK: this.TAC_ABACCTCODE_PK, P_FR_DATE: this.from_date, P_FR_TO: this.to_date, 
                         P_STATUS: this.selectedStatus, P_BOOK_CCY: this.txtBookCCY, P_CIRCULARS: this.selectedCircular, 
                         P_LANG : this.selectedLanguage, P_PRINT_VOUCHER_NO : this.selectedPrintVoucherNo
                     }
                   ];
                     var file_nm = report_info.VAL1+"_"+report_info.VAL3+"_"+this.user.USER_ID+".xlsx";
                   var url_path = "/report/"+  report_info.VAL1 + "/" + report_info.VAL3;
                 }*/
                var param = [{
                    P_RPT_ID: report_info.VAL1,
                    P_RPT_URL: report_info.VAL2,
                    P_RPT_FILE: report_info.VAL3,
                    P_COMP_ID: company_info.PARTNER_ID,
                    P_COMP_NM: company_info.TEXT,
                    P_COMP_TAX: company_info.TAX_CODE,
                    P_COMP_ADD: company_info.ADDR1,
                    P_COMPANY: this.selectedCompany,
                    P_ACC_PK: this.TAC_ABACCTCODE_PK,
                    P_FR_DATE: this.from_date,
                    P_FR_TO: this.to_date,
                    P_STATUS: this.selectedStatus,
                    P_BOOK_CCY: this.txtBookCCY,
                    P_CIRCULARS: this.selectedCircular,
                    P_PRINT_VOUCHER_NO: this.selectedPrintVoucherNo,
                    P_LANG: this.selectedLanguage,
                    P_TCO_BUSPLACE_PK: this.lstBizPlace,
                    P_BIZ_ID: BizPlace_info.NAME, P_BIZ_NM: BizPlace_info.LOC_NM, P_BIZ_TAX: BizPlace_info.TAX_CD, P_BIZ_ADD: BizPlace_info.ADDR_NM1
                }];
                //console.log(param);
                var file_nm = report_info.VAL1 + "_" + report_info.VAL3 + "_" + this.user.USER_ID + ".xlsx";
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
            /***********************Cash Books no5************************/
            else if (this.checkedReport == '5') {
                 //---------check closing
                     const dso = {
                        type: "process",
                        updpro: "AC_PRO_6045035_check",
                        para: [this.selectedCompany ,this.from_date, this.to_date,this.lstBizPlace],
                        };
                        const result = await this._dsoCall(dso, "process", false);
                        if (result != undefined  && result[0].STATUS==0) {
                         this.flag_rpt = false;  
                         return this.showNotification(
                            "warning",
                            this.$t("Please_process_6040010_closing_entry_in_period"),
                            "",
                            5000
                        );
                        return;

                        }
                        
                      
                //---------
                const cbo_ReportExcel = await this._getCommonCode('ACRPT01', '');
                var company_info = this.companyList.find(x => x.PK == this.selectedCompany);
                var report_info = cbo_ReportExcel.find(x => x.CODE == "6045035_T4");
                if (this.txtAccountCode == "") {
                    this.$refs.txtAccountCode.focus();
                    return this.showNotification(
                        "warning",
                        this.$t("please_select_account_code"),
                        "",
                        5000
                    );
                    return;
                }

                if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
                    var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "ACRPT01";
                    this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
                    return;
                }
                /* if(this.selectedLanguage === 'VIE')
                 {
                   var param =  
                   [
                       { P_RPT_ID: report_info.VAL1, P_RPT_URL: report_info.VAL2, P_RPT_FILE: report_info.VAL3,
                         P_COMP_ID: company_info.PARTNER_ID, P_COMP_NM: company_info.TEXT, P_COMP_TAX: company_info.TAX_CODE, P_COMP_ADD: company_info.ADDR1,
                         P_COMPANY: this.selectedCompany,P_ACC_PK: this.TAC_ABACCTCODE_PK, P_FR_DATE: this.from_date, P_FR_TO: this.to_date, 
                         P_STATUS: this.selectedStatus, P_BOOK_CCY: this.txtBookCCY, P_CIRCULARS: this.selectedCircular, 
                         P_PRINT_VOUCHER_NO : this.selectedPrintVoucherNo, P_LANG : this.selectedLanguage
                     }
                   ];
                     var file_nm = report_info.VAL1+"_"+report_info.VAL3+"_"+this.user.USER_ID+".xlsx";

                   var url_path = "/report/"+  report_info.VAL1 + "/" + report_info.VAL3;
                 }*/
                var param = [{
                    P_RPT_ID: report_info.VAL1,
                    P_RPT_URL: report_info.VAL2,
                    P_RPT_FILE: report_info.VAL3,
                    P_COMP_ID: company_info.PARTNER_ID,
                    P_COMP_NM: company_info.TEXT,
                    P_COMP_TAX: company_info.TAX_CODE,
                    P_COMP_ADD: company_info.ADDR1,
                    P_COMPANY: this.selectedCompany,
                    P_ACC_PK: this.TAC_ABACCTCODE_PK,
                    P_FR_DATE: this.from_date,
                    P_FR_TO: this.to_date,
                    P_STATUS: this.selectedStatus,
                    P_BOOK_CCY: this.txtBookCCY,
                    P_CIRCULARS: this.selectedCircular,
                    P_PRINT_VOUCHER_NO: this.selectedPrintVoucherNo,
                    P_LANG: this.selectedLanguage,
                    P_TCO_BUSPLACE_PK: this.lstBizPlace,
                    P_BIZ_ID: BizPlace_info.NAME, P_BIZ_NM: BizPlace_info.LOC_NM, P_BIZ_TAX: BizPlace_info.TAX_CD, P_BIZ_ADD: BizPlace_info.ADDR_NM1
                }];
                var file_nm = report_info.VAL1 + "_" + report_info.VAL3 + "_" + this.user.USER_ID + ".xlsx";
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
            /*********************** Cash Detail Books  no6************************/
            else if (this.checkedReport == '6') {
                const cbo_ReportExcel = await this._getCommonCode('ACRPT01', '');
                var company_info = this.companyList.find(x => x.PK == this.selectedCompany);
                var report_info = cbo_ReportExcel.find(x => x.CODE == "6045035_T5");
                if (this.txtAccountCode == "") {
                    this.$refs.txtAccountCode.focus();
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
                    var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "ACRPT01";
                    this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
                    return;
                }
                /* if(this.selectedLanguage === 'VIE')
                 {
                   var param =  
                   [
                       { P_RPT_ID: report_info.VAL1, P_RPT_URL: report_info.VAL2, P_RPT_FILE: report_info.VAL3,
                         P_COMP_ID: company_info.PARTNER_ID, P_COMP_NM: company_info.TEXT, P_COMP_TAX: company_info.TAX_CODE, P_COMP_ADD: company_info.ADDR1,
                         P_COMPANY: this.selectedCompany,P_ACC_PK: this.TAC_ABACCTCODE_PK, P_FR_DATE: this.from_date, P_FR_TO: this.to_date, 
                         P_STATUS: this.selectedStatus, P_BOOK_CCY: this.txtBookCCY, P_CIRCULARS: this.selectedCircular, 
                         P_PRINT_VOUCHER_NO : this.selectedPrintVoucherNo, P_LANG : this.selectedLanguage
                     }
                   ];
                     var file_nm = report_info.VAL1+"_"+report_info.VAL3+"_"+this.user.USER_ID+".xlsx";
                   var url_path = "/report/"+  report_info.VAL1 + "/" + report_info.VAL3;
                 }*/
                var param = [{
                    P_RPT_ID: report_info.VAL1,
                    P_RPT_URL: report_info.VAL2,
                    P_RPT_FILE: report_info.VAL3,
                    P_COMP_ID: company_info.PARTNER_ID,
                    P_COMP_NM: company_info.TEXT,
                    P_COMP_TAX: company_info.TAX_CODE,
                    P_COMP_ADD: company_info.ADDR1,
                    P_COMPANY: this.selectedCompany,
                    P_ACC_PK: this.TAC_ABACCTCODE_PK,
                    P_FR_DATE: this.from_date,
                    P_FR_TO: this.to_date,
                    P_STATUS: this.selectedStatus,
                    P_BOOK_CCY: this.txtBookCCY,
                    P_CIRCULARS: this.selectedCircular,
                    P_PRINT_VOUCHER_NO: this.selectedPrintVoucherNo,
                    P_LANG: this.selectedLanguage,
                    P_TCO_BUSPLACE_PK: this.lstBizPlace,
                    P_BIZ_ID: BizPlace_info.NAME, P_BIZ_NM: BizPlace_info.LOC_NM, P_BIZ_TAX: BizPlace_info.TAX_CD, P_BIZ_ADD: BizPlace_info.ADDR_NM1
                }];
                var file_nm = report_info.VAL1 + "_" + report_info.VAL3 + "_" + this.user.USER_ID + ".xlsx";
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
            /*********************** Bank statement books  no7************************/
            else if (this.checkedReport == '7') {
                 //---------check closing
                     const dso = {
                        type: "process",
                        updpro: "AC_PRO_6045035_check",
                        para: [this.selectedCompany ,this.from_date, this.to_date,this.lstBizPlace],
                        };
                        const result = await this._dsoCall(dso, "process", false);
                        if (result != undefined  && result[0].STATUS==0) {  
                         this.flag_rpt = false;  
                         return this.showNotification(
                            "warning",
                            this.$t("Please_process_6040010_closing_entry_in_period"),
                            "",
                            5000
                        );
                        return;

                        }
                        
                      
                //---------
                if (this.txtAccountCode == "") {
                    const cbo_ReportExcel = await this._getCommonCode('EACBK001', this.selectedCompany);
                    var company_info = this.companyList.find(x => x.PK == this.selectedCompany);
                    var report_info = cbo_ReportExcel.find(x => x.CODE == "S08-DN-CUST_sheet");

                    if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
                        var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "EACBK001";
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
                        P_ACC_PK: this.TAC_ABACCTCODE_PK,
                        P_FR_DATE: this.from_date,
                        P_FR_TO: this.to_date,
                        P_CCY: this.selectedCurrency,
                        P_STATUS: this.selectedStatus,
                        P_BOOK_CCY: this.txtBookCCY,
                        P_CIRCULARS: this.selectedCircular,
                        P_PRINT_VOUCHER_NO: this.selectedPrintVoucherNo,
                        P_LANG: this.selectedLanguage,
                        P_BANK: this.selectedBank,
                        P_BANK_CCY: this.bank_CCY,
                        P_TCO_BUSPLACE_PK: this.lstBizPlace,
                        P_BIZ_ID: BizPlace_info.NAME, P_BIZ_NM: BizPlace_info.LOC_NM, P_BIZ_TAX: BizPlace_info.TAX_CD, P_BIZ_ADD: BizPlace_info.ADDR_NM1
                    }];
                    var file_nm = report_info.VAL1 + "_" + report_info.VAL3 + "_" + this.user.USER_ID + ".xlsx";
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
                } else {
                    const cbo_ReportExcel = await this._getCommonCode('ACRPT01', '');
                    var company_info = this.companyList.find(x => x.PK == this.selectedCompany);
                    var report_info = cbo_ReportExcel.find(x => x.CODE == "6045035_T6");
                    if (this.txtAccountCode == "") {
                        this.$refs.txtAccountCode.focus();
                        return this.showNotification(
                            "warning",
                            this.$t("please_select_account_code"),
                            "",
                            5000
                        );
                        return;
                    }

                    if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
                        var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "ACRPT01";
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
                        P_ACC_PK: this.TAC_ABACCTCODE_PK,
                        P_FR_DATE: this.from_date,
                        P_FR_TO: this.to_date,
                        P_CCY: this.selectedCurrency,
                        P_STATUS: this.selectedStatus,
                        P_BOOK_CCY: this.txtBookCCY,
                        P_CIRCULARS: this.selectedCircular,
                        P_PRINT_VOUCHER_NO: this.selectedPrintVoucherNo,
                        P_LANG: this.selectedLanguage,
                        P_BANK: this.selectedBank,
                        P_BANK_CCY: this.bank_CCY,
                        P_TCO_BUSPLACE_PK: this.lstBizPlace,
                        P_BIZ_ID: BizPlace_info.NAME, P_BIZ_NM: BizPlace_info.LOC_NM, P_BIZ_TAX: BizPlace_info.TAX_CD, P_BIZ_ADD: BizPlace_info.ADDR_NM1
                    }];
                    var file_nm = report_info.VAL1 + "_" + report_info.VAL3 + "_" + this.user.USER_ID + ".xlsx";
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
            //-------------------------report General ledger detail books no8---------------------------------
            if (this.checkedReport == '8') {
               // txtClosingData 
                //---------check closing
                    //  const dso = {
                    //     type: "process",
                    //     updpro: "AC_PRO_6045035_check",
                    //     para: [this.selectedCompany ,this.from_date, this.to_date,this.lstBizPlace],
                    //     };
                    //     const result = await this._dsoCall(dso, "process", false);
                    //     if (result != undefined  && result[0].STATUS==0) {
                    //      return this.showNotification(
                    //         "warning",
                    //         this.$t("Please_process_6040010_closing_entry_in_period"),
                    //         "",
                    //         5000
                    //     );
                    //     return;

                    //     }
                        
                      
                //---------
                var report_info = this.reportListGLDT.find(x => x.CODE == this.selectedreportListGLDT);
                var company_info = this.companyList.find(x => x.PK == this.selectedCompany);
                //alert(this.selectedreportListGLDT)
                //alert(this.selectedLanguage)
                if (this.selectedreportListGLDT == "S38-DN2") {
                    if (this.txtAccountCode == "") {
                        this.$refs.txtAccountCode.focus();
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
                        var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "EACBK002";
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
                        P_ACC_PK: this.TAC_ABACCTCODE_PK,
                        P_FR_DATE: this.from_date,
                        P_FR_TO: this.to_date,
                        P_CCY: this.selectedCurrency,
                        P_STATUS: this.selectedStatus,
                        P_BOOK_CCY: this.txtBookCCY,
                        P_CIRCULARS: this.selectedCircular,
                        P_PRINT_VOUCHER_NO: this.selectedPrintVoucherNo,
                        P_OPTION: this.selectedOptionListGLDT,
                        P_POST_SUM: this.selectedPostSum,
                        P_AMT_TYPE: this.selectedAmtType,
                        P_LANG: this.selectedLanguage,
                        P_DATE_NOW: this.datetime,
                        P_TCO_BUSPLACE_PK: this.lstBizPlace,
                    P_BIZ_ID: BizPlace_info.NAME, P_BIZ_NM: BizPlace_info.LOC_NM, P_BIZ_TAX: BizPlace_info.TAX_CD, P_BIZ_ADD: BizPlace_info.ADDR_NM1
                    }];
                    var file_nm = report_info.VAL1 + "_" + report_info.VAL3 + "_" + this.user.USER_ID + ".xlsx";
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
                else if (this.selectedreportListGLDT == "S38-DN") {
                    if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
                        var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "EACBK002";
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
                        P_ACC_PK: this.TAC_ABACCTCODE_PK,
                        P_FR_DATE: this.from_date,
                        P_FR_TO: this.to_date,
                        P_CCY: this.selectedCurrency,
                        P_STATUS: this.selectedStatus,
                        P_BOOK_CCY: this.txtBookCCY,
                        P_CIRCULARS: this.selectedCircular,
                        P_PRINT_VOUCHER_NO: this.selectedPrintVoucherNo,
                        P_OPTION: this.selectedOptionListGLDT,
                        P_POST_SUM: this.selectedPostSum,
                        P_AMT_TYPE: this.selectedAmtType,
                        P_LANG: this.selectedLanguage,
                        P_DATE_NOW: this.datetime,
                        P_TCO_BUSPLACE_PK: this.lstBizPlace,
                        P_BIZ_ID: BizPlace_info.NAME, P_BIZ_NM: BizPlace_info.LOC_NM, P_BIZ_TAX: BizPlace_info.TAX_CD, P_BIZ_ADD: BizPlace_info.ADDR_NM1
                    }];
                    var file_nm = report_info.VAL1 + "_" + report_info.VAL3 + "_" + this.user.USER_ID + ".xlsx";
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
                }else if (this.selectedreportListGLDT == "S38-DN2.2") {
                    //   if (this.txtAccountCode == "") {
                    //     this.$refs.txtAccountCode.focus();
                    //     this.flag_rpt = false;  
                    //     return this.showNotification(
                    //         "warning",
                    //         this.$t("please_select_account_code"),
                    //         "",
                    //         5000
                    //     );
                    //     return;
                    // } 
                    if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
                        var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "EACBK002";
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
                        P_ACC_PK: this.TAC_ABACCTCODE_PK,
                        P_PARTNER_PK : '',
                        P_FR_DATE: this.from_date,
                        P_FR_TO: this.to_date,
                        P_CCY: this.selectedCurrency,
                        P_STATUS: this.selectedStatus,
                        P_BOOK_CCY: this.txtBookCCY,
                        P_CIRCULARS: this.selectedCircular,
                        P_PRINT_VOUCHER_NO: this.selectedPrintVoucherNo,
                        P_OPTION: this.selectedOptionListGLDT,
                        P_POST_SUM: this.selectedPostSum,
                        P_AMT_TYPE: this.selectedAmtType,
                        P_LANG: this.selectedLanguage,
                        P_DATE_NOW: this.datetime,
                        P_TCO_BUSPLACE_PK: this.lstBizPlace,
                        P_BIZ_ID: BizPlace_info.NAME, P_BIZ_NM: BizPlace_info.LOC_NM, P_BIZ_TAX: BizPlace_info.TAX_CD, P_BIZ_ADD: BizPlace_info.ADDR_NM1
                    }];
                    var file_nm = report_info.VAL1 + "_" + report_info.VAL3 + "_" + this.user.USER_ID + ".xlsx";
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
                else {
                    return false;
                }
            }

            /*********************** Trial Balance(Period) no9************************/
            else if (this.checkedReport == '9') {
                 //---------check closing
                     const dso = {
                        type: "process",
                        updpro: "AC_PRO_6045035_check",
                        para: [this.selectedCompany ,this.from_date, this.to_date,this.lstBizPlace],
                        };
                        const result = await this._dsoCall(dso, "process", false);
                        if (result != undefined  && result[0].STATUS==0) {
                         this.flag_rpt = false;  
                         return this.showNotification(
                            "warning",
                            this.$t("Please_process_6040010_closing_entry_in_period"),
                            "",
                            5000
                        );
                        return;

                        }
                //---------
                const cbo_ReportExcel = await this._getCommonCode('ACRPT01', '');
                var company_info = this.companyList.find(x => x.PK == this.selectedCompany);
                var report_info = cbo_ReportExcel.find(x => x.CODE == "6045035_T7");
                if (this.txtAccountCode == "") {
                    this.$refs.txtAccountCode.focus();
                    return this.showNotification(
                        "warning",
                        this.$t("please_select_account_code"),
                        "",
                        5000
                    );
                    return;
                }
                if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
                    var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "ACRPT01";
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
                    P_ACC_PK: this.TAC_ABACCTCODE_PK,
                    P_FR_DATE: this.from_date,
                    P_FR_TO: this.to_date,
                    P_CCY: this.selectedCurrency,
                    P_STATUS: this.selectedStatus,
                    P_BOOK_CCY: this.txtBookCCY,
                    P_CIRCULARS: this.selectedCircular,
                    P_PRINT_VOUCHER_NO: this.selectedPrintVoucherNo,
                    P_LANG: this.selectedLanguage,
                    P_BANK: this.selectedBank,
                    P_ENCLOSE: this.l_enclone,
                    P_TCO_BUSPLACE_PK: this.lstBizPlace,
                    P_BIZ_ID: BizPlace_info.NAME, P_BIZ_NM: BizPlace_info.LOC_NM, P_BIZ_TAX: BizPlace_info.TAX_CD, P_BIZ_ADD: BizPlace_info.ADDR_NM1
                }];
                var file_nm = report_info.VAL1 + "_" + report_info.VAL3 + "_" + this.user.USER_ID + ".xlsx";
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
            /*********************** Trial Balance(Cash)  no10************************/
            else if (this.checkedReport == '10') {
                const cbo_ReportExcel = await this._getCommonCode('ACRPT01', '');
                var company_info = this.companyList.find(x => x.PK == this.selectedCompany);
                var report_info = cbo_ReportExcel.find(x => x.CODE == "6045035_T8");
                if (this.txtAccountCode == "") {
                    this.$refs.txtAccountCode.focus();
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
                    var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "ACRPT01";
                    this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
                    return;
                }
                /* if(this.selectedLanguage === 'VIE')
                  {
                    var param =  
                    [
                        { P_RPT_ID: report_info.VAL1, P_RPT_URL: report_info.VAL2, P_RPT_FILE: report_info.VAL3,
                          P_COMP_ID: company_info.PARTNER_ID, P_COMP_NM: company_info.TEXT, P_COMP_TAX: company_info.TAX_CODE, P_COMP_ADD: company_info.ADDR1,
                          P_COMPANY: this.selectedCompany,P_ACC_PK: this.TAC_ABACCTCODE_PK, P_FR_DATE: this.from_date, P_FR_TO: this.to_date, 
                          P_CCY: this.selectedCurrency, P_STATUS: this.selectedStatus, P_BOOK_CCY: this.txtBookCCY, P_CIRCULARS: this.selectedCircular, 
                          P_PRINT_VOUCHER_NO : this.selectedPrintVoucherNo, P_LANG : this.selectedLanguage, P_BANK: this.selectedBank, P_ENCLOSE : this.l_enclone
                      }
                    ];
                      var file_nm = report_info.VAL1+"_"+report_info.VAL3+"_"+this.user.USER_ID+".xlsx";
                    var url_path = "/report/"+  report_info.VAL1 + "/" + report_info.VAL3;
                  }*/
                var param = [{
                    P_RPT_ID: report_info.VAL1,
                    P_RPT_URL: report_info.VAL2,
                    P_RPT_FILE: report_info.VAL3,
                    P_COMP_ID: company_info.PARTNER_ID,
                    P_COMP_NM: company_info.TEXT,
                    P_COMP_TAX: company_info.TAX_CODE,
                    P_COMP_ADD: company_info.ADDR1,
                    P_COMPANY: this.selectedCompany,
                    P_ACC_PK: this.TAC_ABACCTCODE_PK,
                    P_FR_DATE: this.from_date,
                    P_FR_TO: this.to_date,
                    P_CCY: this.selectedCurrency,
                    P_STATUS: this.selectedStatus,
                    P_BOOK_CCY: this.txtBookCCY,
                    P_CIRCULARS: this.selectedCircular,
                    P_PRINT_VOUCHER_NO: this.selectedPrintVoucherNo,
                    P_LANG: this.selectedLanguage,
                    P_BANK: this.selectedBank,
                    P_ENCLOSE: this.l_enclone,
                    P_TCO_BUSPLACE_PK: this.lstBizPlace,
                    P_BIZ_ID: BizPlace_info.NAME, P_BIZ_NM: BizPlace_info.LOC_NM, P_BIZ_TAX: BizPlace_info.TAX_CD, P_BIZ_ADD: BizPlace_info.ADDR_NM1
                }];
                var file_nm = report_info.VAL1 + "_" + report_info.VAL3 + "_" + this.user.USER_ID + ".xlsx";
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
            /*********************** Bank statement books (2) no11 ************************/
            else if (this.checkedReport == '11') {
                const cbo_ReportExcel = await this._getCommonCode('ACRPT01', '');
                var company_info = this.companyList.find(x => x.PK == this.selectedCompany);
                var report_info = cbo_ReportExcel.find(x => x.CODE == "6045035_T9");
                if (this.txtAccountCode == "") {
                    this.$refs.txtAccountCode.focus();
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
                    var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "ACRPT01";
                    this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
                    return;
                }
                /* if(this.selectedLanguage === 'VIE')
                  {
                    var param =  
                    [
                        { P_RPT_ID: report_info.VAL1, P_RPT_URL: report_info.VAL2, P_RPT_FILE: report_info.VAL3,
                          P_COMP_ID: company_info.PARTNER_ID, P_COMP_NM: company_info.TEXT, P_COMP_TAX: company_info.TAX_CODE, P_COMP_ADD: company_info.ADDR1,
                          P_COMPANY: this.selectedCompany,P_ACC_PK: this.TAC_ABACCTCODE_PK, P_FR_DATE: this.from_date, P_FR_TO: this.to_date, 
                          P_CCY: this.selectedCurrency, P_STATUS: this.selectedStatus, P_BOOK_CCY: this.txtBookCCY, P_CIRCULARS: this.selectedCircular, 
                          P_PRINT_VOUCHER_NO : this.selectedPrintVoucherNo, P_LANG : this.selectedLanguage, P_BANK: this.selectedBank, P_ENCLOSE : this.l_enclone
                      }
                    ];
                      var file_nm = report_info.VAL1+"_"+report_info.VAL3+"_"+this.user.USER_ID+".xlsx";
                    var url_path = "/report/"+  report_info.VAL1 + "/" + report_info.VAL3;
                  }*/
                var param = [{
                    P_RPT_ID: report_info.VAL1,
                    P_RPT_URL: report_info.VAL2,
                    P_RPT_FILE: report_info.VAL3,
                    P_COMP_ID: company_info.PARTNER_ID,
                    P_COMP_NM: company_info.TEXT,
                    P_COMP_TAX: company_info.TAX_CODE,
                    P_COMP_ADD: company_info.ADDR1,
                    P_COMPANY: this.selectedCompany,
                    P_ACC_PK: this.TAC_ABACCTCODE_PK,
                    P_FR_DATE: this.from_date,
                    P_FR_TO: this.to_date,
                    P_CCY: this.selectedCurrency,
                    P_STATUS: this.selectedStatus,
                    P_BOOK_CCY: this.txtBookCCY,
                    P_CIRCULARS: this.selectedCircular,
                    P_PRINT_VOUCHER_NO: this.selectedPrintVoucherNo,
                    P_LANG: this.selectedLanguage,
                    P_BANK: this.selectedBank,
                    P_ENCLOSE: this.l_enclone,
                    P_TCO_BUSPLACE_PK: this.lstBizPlace,
                    P_BIZ_ID: BizPlace_info.NAME, P_BIZ_NM: BizPlace_info.LOC_NM, P_BIZ_TAX: BizPlace_info.TAX_CD, P_BIZ_ADD: BizPlace_info.ADDR_NM1
                }];
                var file_nm = report_info.VAL1 + "_" + report_info.VAL3 + "_" + this.user.USER_ID + ".xlsx";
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
            }else if (this.checkedReport == '12') {
                this.flag_rpt = true;  
                var report_info = this.ar_rptList.find(x => x.CODE == this.selected_ar_report);
                var company_info = this.companyList.find(x => x.PK == this.selectedCompany);
                var BizPlace_info  = this.bizPlaceList.find(x => x.PK == this.lstBizPlace); 
                switch(report_info.CODE)
                    {
                    case'AL' : 
                        if(this.selectedTab == "tabTransAmt")
                        {
                        this.flag_rpt = false; 
                        return this.showNotification(
                            "warning",
                            this.$t("please_choose_report_print_trans_books_ccy"),
                            "",
                            5000
                        );
                        return; 
                        }
                        if(this.selectedTab == "tabBookingAmt")
                        {
                        this.flag_rpt = false; 
                        return this.showNotification(
                            "warning",
                            this.$t("please_choose_report_print_books_ccy"),
                            "",
                            5000
                        );
                        return; 
                        }
                        else{
                        let l_P_RPT_FILE = "";
                        if(this.selectedAmtType == "trans-book"){
                            l_P_RPT_FILE = report_info.VAL4;
                        }
                        else{
                            l_P_RPT_FILE = report_info.VAL3;
                        }
                        if(report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined)
                        { 
                                var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "EACBK003";
                                this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR );
                                return;
                        }
                        var param =  
                            [
                                {   P_RPT_ID: report_info.VAL1, P_RPT_URL: report_info.VAL2, P_RPT_FILE: l_P_RPT_FILE,//report_info.VAL4,
                                P_COMP_ID: company_info.PARTNER_ID, P_COMP_NM: company_info.TEXT, P_COMP_TAX: company_info.TAX_CODE, P_COMP_ADD: company_info.ADDR1,
                                P_COMPANY: this.selectedCompany, P_FR_DATE: this.from_date, P_FR_TO: this.to_date, P_ACC_PK: this.TAC_ABACCTCODE_PK, P_ACC_CD: this.txtAccountCode, 
                                P_CUST_PK: this.TCO_BUSPARTNER_PK, P_STATUS: this.selectedStatus, P_CCY: this.selectedCcy, P_PARTNER_TYPE: this.selectedPartnerType, P_LANG : this.selectedLanguage ,P_TCO_BUSPLACE_PK : this.lstBizPlace,
                                P_BIZ_ID: BizPlace_info.NAME, P_BIZ_NM: BizPlace_info.LOC_NM, P_BIZ_TAX: BizPlace_info.TAX_CD, P_BIZ_ADD: BizPlace_info.ADDR_NM1
                                }
                            ];
                        var file_nm = report_info.VAL1+"_"+report_info.NAME+"_"+this.user.USER_ID+".xlsx";
                        var url_path = "/report/"+  report_info.VAL1 + "/" + l_P_RPT_FILE;//report_info.VAL4; 
                        
                            try 
                            {  
                            const result = await this.$axios.$get(url_path, { responseType : "blob", params: {para: param}});  
                            if (result) 
                            {  
                                this.flag_rpt = false;  
                                this._ExcelSaveAs(result, file_nm); 
                            }
                            else 
                            { 
                                this.flag_rpt = false;  
                                this.showNotification( "danger", this.$t("fail_to_export_report"), "", 4000 );
                            }
                        }  
                        catch (e) 
                        { 
                            this.flag_rpt = false;  
                            this.showNotification("danger", e.message, "", 4000);
                        }
                        return false;
                        }
                    break;
                    case'OB' : 
                        if(this.selectedTab == "tabTransAmt")
                        {
                        this.flag_rpt = false; 
                        return this.showNotification(
                            "warning",
                            this.$t("please_choose_report_print_trans_books_ccy"),
                            "",
                            5000
                        );
                        return; 
                        }
                        if(this.selectedTab == "tabAccountCodeCustomer" || this.selectedTab == "tabAccountCode")
                        {
                        this.flag_rpt = false; 
                        return this.showNotification(
                            "warning",
                            this.$t("please_choose_report_print_all_account_code"),
                            "",
                            5000
                        );
                        return; 
                        }
                        else{
                        this.onPrintLoad();
                        }
                    break;
                    case'TB' : 
                        if(this.selectedTab == "tabBookingAmt")
                        {
                        this.flag_rpt = false; 
                        return this.showNotification(
                            "warning",
                            this.$t("please_choose_report_print_books_ccy"),
                            "",
                            5000
                        );
                        return; 
                        }
                        if(this.selectedTab == "tabAccountCodeCustomer" || this.selectedTab == "tabAccountCode")
                        {
                        this.flag_rpt = false; 
                        return this.showNotification(
                            "warning",
                            this.$t("please_choose_report_print_all_account_code"),
                            "",
                            5000
                        );
                        return; 
                        }
                        else{
                        this.onPrintLoad();
                        }
                    break;
                    }
            }

        },
        openAccDialog(value)
        {
            switch (value) {
                case "M":
                    this.accountItem = { PK: this.TAC_ABACCTCODE_PK, CODE: this.txtAccountCode, NAME: this.txtAccountCode }
                    this.PartnerItem  = { PK: this.txtPartnerPK, CODE: this.txtPartnerID, NAME: this.txtPartnerName }
                    this.$refs.MPartnerDialog.dialogIsShow = true;
                break;
                case "D":
                    this.accountItem = { PK: this.TAC_ABACCTCODE_PK, CODE: this.txtAccountCode, NAME: this.txtAccountCode }
                    this.PartnerItem  = { PK: this.txtPartnerPK, CODE: this.txtPartnerID, NAME: this.txtPartnerName }
                    this.$refs.refSlForPartnerDialog.dialogIsShow = true;
                break;
            }
        },

        openAccountDialog() {
            this.$refs.accountDialog.dialogIsShow = true;
        },
       
        mappingAccount(item) {
            this.txtAccountCode = item.AC_CD + " " + item.AC_NM;
            this.TAC_ABACCTCODE_PK = item.PK;
        },
        onClearAcc(){
            this.txtAccountCode = "";
            this.TAC_ABACCTCODE_PK = "";
        },
        async getCompanyList() {
            const dso = {
                type: "list",
                selpro: "SYS_SEL_LIST_COMPANY",
                para: [this.user.PK]
            };
            const result = await this._dsoCall(dso, "select", false);
            if (result) {
                this.companyList = result;
            } else {
                this.companyList = [];
            }
            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_V2',
                para: [this.selectedCompany, this.user.PK]
            }
            this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false);
            if (this.bizPlaceList.length > 0) {
                this.lstBizPlace = this.bizPlaceList[0].PK;
            }
        }
    }
};
</script>
