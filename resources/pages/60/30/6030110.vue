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
                  <v-col lg="3" sm="6" cols="12" class="pb-2">
                    <v-select
                      outlined
                      cache-items
                      clearable
                      dense
                      hide-details
                      item-value="PK"
                      item-text="TEXT"
                      :label="$t('company')"
                      :items="companyList"
                      v-model="selectedCompany"
                      @change="onChangeCompany"
                    ></v-select>
                  </v-col>
                  <v-col lg="3" sm="3" cols="12" class="pb-2">
                    <v-row dense align="center" justify="space-between">
                      <!-- Status -->
                      <v-col lg="6" cols="12">
                        <v-select
                          cache-items
                          clearable
                          dense
                          outlined
                          hide-details
                          item-value="VALUE"
                          item-text="TEXT"
                          :label="$t('status')"
                          :items="statusList"
                          v-model="status"
                          @change="search"
                        ></v-select>
                      </v-col>
                      <!-- Seq -->
                      <v-col lg="6" cols="12">
                        <v-text-field
                          clearable
                          dense
                          outlined
                          hide-details
                          :label="$t('seq')"
                          v-model="seq"
                        ></v-text-field>
                      </v-col>
                    </v-row>
                  </v-col>
                  <v-col lg="3" sm="3" cols="12" class="pb-2">
                    <v-row dense align="center" justify="space-between">
                      <!-- Voucher Type -->
                      <v-col lg="6" cols="12">
                        <v-select
                          cache-items
                          clearable
                          dense
                          outlined
                          hide-details
                          item-value="CODE"
                          item-text="NAME"
                          :label="$t('voucher_type')"
                          :items="voucherTypeList"
                          v-model="selectedVoucherType"
                        ></v-select>
                      </v-col>
                      <!-- Voucher No -->
                      <v-col lg="6" cols="12">
                        <v-text-field
                          clearable
                          dense
                          outlined
                          hide-details
                          :label="$t('voucher_no')"
                          v-model="voucherNo"
                        ></v-text-field>
                      </v-col>
                    </v-row>
                  </v-col>
                  <!-- Partner -->
                  <v-col lg="3" sm="6" cols="12" class="pb-2">
                    <v-text-field
                      outlined
                      dense
                      hide-details
                      readonly
                      :label="$t('partner')"
                      v-model="partner"
                    >
                      <template v-slot:append>
                        <v-tooltip bottom>
                          <template v-slot:activator="{ on }">
                            <v-icon
                              v-on="on"
                              :color="currentTheme"
                              @click="$refs.partnerDialog.dialogIsShow = true"
                              >mdi-window-restore</v-icon
                            >
                          </template>
                          <span>{{ $t("show_customer") }}</span>
                        </v-tooltip>
                        <v-tooltip bottom>
                          <template v-slot:activator="{ on }">
                            <v-icon
                              v-on="on"
                              :color="currentTheme"
                              @click="(partnerPK = ''), (partner = '')"
                              >mdi-eraser</v-icon
                            >
                          </template>
                          <span>{{ $t("reset") }}</span>
                        </v-tooltip>
                      </template>
                    </v-text-field>
                  </v-col>
                </v-row>
                <v-row dense align="center" justify="space-between">
                  <!-- Biz Place -->
                  <v-col lg="2" sm="6" cols="12" class="pb-2">
                    <v-select
                      dense
                      outlined
                      hide-details
                      :rules="validationRule.require"
                      item-value="PK"
                      item-text="TEXT"
                      :label="$t('biz_place')"
                      :items="bizPlaceList"
                      v-model="lstBizPlace"
                    ></v-select>
                  </v-col>
                  <v-col
                    lg="1"
                    sm="3"
                    cols="12"
                    class="pb-2"
                    v-show="dateType == 'month'"
                  >
                    <date-picker
                      outlined
                      :label="$t('month')"
                      :type="'month'"
                      v-model="monthTo"
                      @returnValue="monthTo = $event"
                    ></date-picker>
                  </v-col>
                  <v-col lg="3" sm="3" cols="12" class="pb-2">
                    <v-row dense align="center" justify="space-between">
                      <!-- Proposed From -->
                      <v-col lg="6" cols="12">
                        <date-picker
                          outlined
                          :inputValue="proposedFrom"
                          :label="$t('proposed_from')"
                          @returnValue="proposedFrom = $event"
                        ></date-picker>
                      </v-col>
                      <!-- Proposed To -->
                      <v-col lg="6" cols="12">
                        <date-picker
                          outlined
                          :inputValue="proposedTo"
                          :label="$t('proposed_to')"
                          @returnValue="proposedTo = $event"
                        ></date-picker>
                      </v-col>
                    </v-row>
                  </v-col>
                  <!-- Acc Code -->
                  <v-col lg="3" sm="6" cols="12" class="pb-2">
                    <v-text-field
                      outlined
                      dense
                      hide-details
                      readonly
                      @dblclick="$refs.accountDialog.dialogIsShow = true"
                      :label="$t('acc_code')"
                      v-model="accCode"
                    >
                      <template v-slot:append>
                        <v-tooltip bottom>
                          <template v-slot:activator="{ on }">
                            <v-icon
                              v-on="on"
                              :color="currentTheme"
                              @click="$refs.accountDialog.dialogIsShow = true"
                              >mdi-window-restore</v-icon
                            >
                          </template>
                          <span>{{ $t("show_account") }}</span>
                        </v-tooltip>
                        <v-tooltip bottom>
                          <template v-slot:activator="{ on }">
                            <v-icon
                              v-on="on"
                              :color="currentTheme"
                              @click="(accCodePK = ''), (accCode = '')"
                              >mdi-eraser</v-icon
                            >
                          </template>
                          <span>{{ $t("reset") }}</span>
                        </v-tooltip>
                      </template>
                    </v-text-field>
                  </v-col>
                  <!-- PL Unit -->
                  <v-col lg="3" sm="6" cols="12" class="pb-2">
                    <v-text-field
                      outlined
                      dense
                      hide-details
                      readonly
                      @dblclick="$refs.plUnitDialog.dialogIsShow = true"
                      :label="$t('pl_unit')"
                      v-model="plUnit"
                    >
                      <template v-slot:append>
                        <v-tooltip bottom>
                          <template v-slot:activator="{ on }">
                            <v-icon
                              v-on="on"
                              :color="currentTheme"
                              @click="$refs.plUnitDialog.dialogIsShow = true"
                              >mdi-window-restore</v-icon
                            >
                          </template>
                          <span>{{ $t("show_pl_unit") }}</span>
                        </v-tooltip>
                        <v-tooltip bottom>
                          <template v-slot:activator="{ on }">
                            <v-icon
                              v-on="on"
                              :color="currentTheme"
                              @click="(plUnitPK = ''), (plUnit = '')"
                              >mdi-eraser</v-icon
                            >
                          </template>
                          <span>{{ $t("reset") }}</span>
                        </v-tooltip>
                      </template>
                    </v-text-field>
                  </v-col>
                </v-row>
                <v-row dense align="center" justify="space-between">
                  <v-col lg="3" sm="3" cols="12" class="pb-2">
                    <v-row dense align="center" justify="space-between">
                      <!-- Amount -->
                      <v-col lg="6" cols="12">
                        <v-select
                          cache-items
                          clearable
                          dense
                          outlined
                          hide-details
                          item-value="CODE"
                          item-text="NAME"
                          :label="$t('amount')"
                          :items="amountList"
                          v-model="selectedAmount"
                          @change="search"
                        ></v-select>
                      </v-col>
                      <!-- Description -->
                      <v-col lg="6" cols="12">
                        <v-text-field
                          clearable
                          dense
                          outlined
                          hide-details
                          :label="$t('description')"
                          v-model="description"
                        ></v-text-field>
                      </v-col>
                    </v-row>
                  </v-col>
                  <!-- Language -->
                  <v-col lg="2" sm="4" cols="12" class="pb-2">
                    <v-select
                      cache-items
                      clearable
                      dense
                      outlined
                      hide-details
                      item-value="CODE"
                      item-text="NAME"
                      :label="$t('language')"
                      :items="languageList"
                      v-model="selectedLang"
                    ></v-select>
                  </v-col>
                  <v-col lg="7" sm="3" cols="12" class="pb-2">
                    <v-row dense align="center" justify="space-between">
                      <v-col lg="8" cols="12">
                        <v-row dense align="center" justify="space-between">
                          <v-col cols="2">
                            <v-text-field
                              dense
                              outlined
                              hide-details
                              readonly
                              :label="$t('book_ccy')"
                              v-model="txtBookCCY"
                            ></v-text-field>
                          </v-col>
                          <v-col cols="3">
                            <v-text-field
                              dense
                              outlined
                              hide-details
                              readonly
                              :label="$t('book_exrate')"
                              v-model="txtBookExRate"
                            ></v-text-field>
                          </v-col>
                          <v-col cols="2">
                            <v-select
                              dense
                              outlined
                              hide-details
                              item-value="CODE"
                              item-text="CODE"
                              :label="$t('convert_ccy')"
                              :items="convertCCYList"
                              v-model="selectedConvertCCY"
                            ></v-select>
                          </v-col>
                          <v-col cols="3">
                            <v-text-field
                              clearable
                              dense
                              outlined
                              hide-details
                              :label="$t('exchange_rate')"
                              @keypress.enter="search"
                              v-model="txtConvertExRate"
                            ></v-text-field>
                          </v-col>
                          <v-col cols="2">
                            <v-text-field
                              clearable
                              dense
                              outlined
                              hide-details
                              :label="$t('divide_unit', 'common')"
                              @keypress.enter="search"
                              v-model="txtDivideUnit"
                            ></v-text-field>
                          </v-col>
                        </v-row>
                      </v-col>

                      <!-- Report Type -->
                      <v-col lg="2" cols="12">
                        <v-select
                          cache-items
                          clearable
                          dense
                          outlined
                          hide-details
                          item-value="CODE"
                          item-text="NAME"
                          :label="$t('report_type')"
                          :items="reportTypeList"
                          v-model="selectedReportType"
                        ></v-select>

                        
                      </v-col>
                      <!-- Buttons -->
                      <v-col
                        lg="2"
                        sm="2"
                        cols="12"
                        class="text-lg-right text-center"
                      >
                        <!-- Search -->
                        <v-tooltip bottom>
                          <template v-slot:activator="{ on }">
                            <v-btn
                              icon
                              tile
                              v-on="on"
                              :color="currentTheme"
                              :disabled="isProcessing"
                              @click="search"
                            >
                              <v-icon>mdi-magnify</v-icon>
                            </v-btn>
                          </template>
                          <span>{{ $t("search") }}</span>
                        </v-tooltip>
                        <!-- Print Report -->
                        <v-tooltip bottom>
                          <template v-slot:activator="{ on }">
                            <v-btn
                              icon
                              tile
                              v-on="on"
                              :color="currentTheme"
                              :disabled="isProcessing"
                              @click="onPrint"
                            >
                              <v-icon>mdi-file-excel</v-icon>
                            </v-btn>
                          </template>
                          <span>{{ $t("print_report") }}</span>
                        </v-tooltip>
                      </v-col>
                    </v-row>
                  </v-col>
                </v-row>
              </v-container>
            </v-card>
          </v-col>
        </v-row>
        <!-- Tabs & Tab Contents -->
        <v-row no-gutters align="center" justify="start" class="mb-2">
          <v-col cols="12">
            <DataGridView
              ref="inquiryGrid"
              :header="inquiryHeaders"
              sel_procedure="AC_SEL_6030110_DAILY_INQUIRY_NO_CACHE"
              select_mode="Single"
              :filter_paras="[
                this.selectedCompany,
                this.proposedFrom,
                this.proposedTo,
                this.accCodePK,
                this.partnerPK,
                this.plUnitPK,
                this.status,
                this.voucherNo,
                this.seq,
                this.description,
                this.selectedLang,
                this.selectedVoucherType,
                this.lstBizPlace,
                this.txtBookExRate,
                this.txtConvertExRate,
                this.txtDivideUnit,
              ]"
              :is_allow_paste="false"
              :max_height="limitHeight - 50"
              @cellDblClick="selectInquiryRow"
              :filterRow="true"
            />
          </v-col>
        </v-row>
      </v-col>
    </v-row>

    <account-dialog
      ref="accountDialog"
      @returnAccountInfo="handleReturnedAccount"
      :acc_type="sel_SumPos"
    ></account-dialog>
    <partner-dialog
      ref="partnerDialog"
      @callBackData="handleReturnedPartner"
    ></partner-dialog>
    <pl-unit-dialog
      ref="plUnitDialog"
      @returnPlUnitInfo="handleReturnedPlUnit"
    ></pl-unit-dialog>
    <account-slip-dialog
      ref="accountSlipDialog"
      :seqArray="seqArray"
      :currentSeq="currentSeq"
    />
    <alert-dialog ref="alertDialog"></alert-dialog>
  </v-container>
</template>

<script>
import moment from "moment";
export default {
  layout: "default",
  middleware: "user",

  components: {
    DatePicker: () => import("@/components/control/DatePicker"),
    AccountDialog: () => import("@/components/dialog/AccountDialog"),
    PartnerDialog: () => import("@/components/dialog/PartnerDialog"),
    PlUnitDialog: () => import("@/components/dialog/PlUnitDialog"),
    AccountSlipDialog: () => import("@/components/dialog/AccountSlipDialog"),
    AlertDialog: () => import("@/components/dialog/AlertDialog"),
  },

  data: () => ({
    companyList: [],
    selectedCompany: null,
    accCodePK: "",
    accCode: "",
    voucherNo: "",
    seq: "",
    proposedFrom: "",
    proposedTo: "",
    partnerPK: "",
    partner: "",
    amountList: [],
    selectedAmount: "",
    languageList: [],
    selectedLang: "",
    status: "2",
    plUnitPK: "",
    plUnit: "",
    reportTypeList: [],
    selectedReportType: "",
    description: "",
    voucherTypeList: [],
    selectedVoucherType: "ALL",
    circularList: [],
    selectedCircular: "",

    tab: null,
    inquiryList: [],
    totalDC: [],
    totalDebit: 0,
    totalCredit: 0,
    inquirySumList: [],
    seqArray: [],
    currentSeq: null,
    txtBookCCY: "",
    txtBookExRate: "",
    datetime: "",
    monthTo: "",
    dateType: "month",
    bizPlaceList: [],
    lstBizPlace: "",
    sel_SumPos: "%",
    txtConvertExRate: "",
    selectedConvertCCY: "USD",
    convertCCYList: [],
    txtDivideUnit:1
  }),
  watch: {
    monthTo(val) {
      if (val) {
        this.proposedFrom = val + "01";
        this.proposedTo = val + this._maxDateOfMonth(val);
        var l_ccy = this.selectedConvertCCY;
        this.getExchangeRate(val, this.selectedCompany, l_ccy);
      }
    },
    selectedConvertCCY(val) {
      this.datetime = moment().format("YYYYMMDD"); // Date.now();
      this.getExchangeRate(this.monthTo, this.selectedCompany, val);
    },
    lstBizPlace(val) {
      console.log(val);
      if (val == 138 ) {
        this.OnLoad();
      } else if (val != "138" ) {
        this.selectedDisplayType = "Y";
      }
    },
  },
  created() {
    this.getListCodes();
  },

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      if (this.$vuetify.breakpoint.lgAndUp) {
        return this.windowHeight - 350;
      } else {
        return this.windowHeight - 450;
      }
    },
    statusList() {
      return [
        { VALUE: "3", TEXT: this.$t("all") },
        { VALUE: "1", TEXT: this.$t("saved") },
        { VALUE: "2", TEXT: this.$t("confirmed") },
        { VALUE: "0", TEXT: this.$t("approved") },
      ];
    },
    inquiryHeaders() {
      return [
        {
          dataField: "RSM_FISCAL_YM",
          caption: this.$t("rsm_fiscal_ym"),
          cssClass: "cell-align-center",
        },
        {
          dataField: "RSM_RSLT_TYPE_GUBUN",
          caption: this.$t("rsm_rslt_type_gubun"),
          cssClass: "cell-align-center",
        },
        {
          dataField: "RSM_RSLT_SEQ",
          caption: this.$t("rsm_rslt_seq"),
          cssClass: "cell-align-right",
        },
        {
          dataField: "RSM_ACCT_UNIT_CD",
          caption: this.$t("rsm_acct_unit_cd"),
          cssClass: "cell-align-center",
        },
        {
          dataField: "RSM_ACCT_CD",
          caption: this.$t("rsm_acct_cd"),
          cssClass: "cell-align-center",
        },
        {
          dataField: "RSM_RSLT_AMT",
          caption: this.$t("rsm_rslt_amt"),
          formatFloat: "0",
        },
        { dataField: "RSM_ADJ_REASON", caption: this.$t("rsm_adj_reason") },
        {
          dataField: "RSM_ORG_ACCT_UNIT_CD",
          caption: this.$t("rsm_org_acct_unit_cd"),
          cssClass: "cell-align-center",
        },
        {
          dataField: "RSM_ORG_ACCT_CD",
          caption: this.$t("rsm_org_acct_cd"),
          cssClass: "cell-align-center",
        },
        {
          dataField: "RSM_REGANT_ID",
          caption: this.$t("rsm_regant_id"),
          cssClass: "cell-align-center",
        },
        { dataField: "RSM_REG_DATE", caption: this.$t("rsm_reg_date") },
        {
          dataField: "RSM_UPDER_ID",
          caption: this.$t("rsm_upder_id"),
          cssClass: "cell-align-center",
        },
        { dataField: "RSM_UPD_DATE", caption: this.$t("rsm_upd_date") },
        {
          dataField: "RSM_UPDN_GUBUN",
          caption: this.$t("rsm_updn_gubun"),
          cssClass: "cell-align-center",
          dataType: "checkbox",
        },
        { dataField: "RSM_UPDN_DATE", caption: this.$t("rsm_updn_date") },
        {
          dataField: "RSM_CR_JSYB",
          caption: this.$t("rsm_cr_jsyb"),
          cssClass: "cell-align-center",
          dataType: "checkbox",
        },
        { dataField: "RSM_CR_DATE", caption: this.$t("rsm_cr_date") },
        { dataField: "TRH_SEQ", caption: this.$t("seq") },
      ];
    },
    inquirySumHeaders() {
      return [
        { dataField: "PK", caption: this.$t("seq") },
        {
          dataField: "TR_DATE",
          caption: this.$t("trans_date"),
          dataType: "date",
          format: this.curLang.DATE_FOMAT,
        },
        { dataField: "VOUCHERNO", caption: this.$t("voucher_no") },
        {
          dataField: "TR_BOOKD",
          caption: this.$t("total_books_amt_credit"),
          cssClass: "cell-align-right",
        },
        {
          dataField: "TR_BOOKC",
          caption: this.$t("total_books_amt_debit"),
          cssClass: "cell-align-right",
        },
        {
          dataField: "DIFF",
          caption: this.$t("diff_amt"),
          cssClass: "cell-align-right",
        },
      ];
    },
  },

  methods: {
    async getListCodes() {
      this.selectedCompany = this.user.TCO_COMPANY_PK;
      const dso_company_list = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY_ALL",
        para: [this.user.PK],
      };
      this.companyList = await this._dsoCall(dso_company_list, "select", false);
      this.selectedCompany = this.companyList[0].PK;
      const parentCodes = [
        "ACBG0170",
        "COAB0070",
        "EACBK005",
        "ACBG0130",
        "AC150001",
        "ACBG0040",
        "ACAB0110",
      ];
      const results = await this._getCommonCode2(
        parentCodes,
        this.user.TCO_COMPANY_PK
      );
      if (results.length) {
        this.amountList = results[0];
        this.languageList = results[1];
        this.selectedLang = this.languageList[0].CODE;
        this.reportTypeList = results[2];
        if (this.reportTypeList.length > 0) {
          this.selectedReportType = "HQ-02"; //this.reportTypeList[0].CODE;
        }
        this.voucherTypeList = results[3];
        this.circularList = results[4];
        this.selectedCircular = this.circularList[0].CODE;
        if (this.voucherTypeList.length) {
          this.voucherTypeList.unshift({
            CODE: "ALL",
            NAME: this.$t("select_all"),
          });
        }
        this.convertCCYList = results[6];
      }
      const result_bookccy = results[5];
      result_bookccy.forEach((e) => {
        if (e.DEF_YN == "Y") {
          this.txtBookCCY = e.CODE;
          //seft.precision = e.VAL3;
        }
      });
      this.txtBookExRate = await this._getExchangeRate(
        this.to_date,
        this.selectedCompany,
        this.txtBookCCY
      );
      this.getExchangeRate(
      this.monthTo,
      this.selectedCompany,
      this.selectedConvertCCY
    );
      this.datetime = moment().format("DDMMYYYY"); // Date.now();
      const dso_bizplace_list = {
        type: "list",
        selpro: "SYS_SEL_BIZ_PLACE_V2",
        para: [this.selectedCompany, this.user.PK],
      };
      this.bizPlaceList = await this._dsoCall(
        dso_bizplace_list,
        "select",
        false
      );
      if (this.bizPlaceList.length > 0) {
        this.lstBizPlace = 138; //this.bizPlaceList[0].PK;
      }
      
    },

    async search() {
      this.$refs.inquiryGrid.loadData();
    },
    async onPrint() {
      var report_info = this.reportTypeList.find(
        (x) => x.CODE == this.selectedReportType
      );
      var company_info = this.companyList.find(
        (x) => x.PK == this.selectedCompany
      );
      if (
        report_info.VAL1 == "" ||
        report_info.VAL1 == "null" ||
        report_info.VAL1 == null ||
        report_info.VAL1 == undefined
      ) {
        var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "EACBK005";
        this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
        return;
      }
      var param = [
        {
          P_RPT_ID: report_info.VAL1,
          P_RPT_URL: report_info.VAL2,
          P_RPT_FILE: report_info.VAL3,
          P_COMP_ID: company_info.PARTNER_ID,
          P_COMP_NM: company_info.TEXT,
          P_COMP_TAX: company_info.TAX_CODE,
          P_COMP_ADD: company_info.ADDR1,
          P_COMPANY: this.selectedCompany,
          P_FR_DATE: this.proposedFrom,
          P_FR_TO: this.proposedTo,
          P_ACC_PK: this.accCodePK,
          P_PARTNER_PK: this.partnerPK,
          P_STATUS: this.status,
          P_VOUCHER_NO: this.voucherNo,
          P_SEQ: this.seq,
          P_BOOK_CCY: this.txtBookCCY,
          P_VOUCHER_TYPE: this.selectedVoucherType,
          P_CIRCULARS: this.selectedCircular,
          P_LANG: this.selectedLang,
          P_DATE_NOW: this.datetime,
          P_PL: this.plUnitPK,
          P_DESCRIPTION: this.description,
          P_TITLE: this.selectedReportType,
          P_TITLE: report_info.FNAME,
          P_TCO_BUSPLACE_PK: this.lstBizPlace,
        },
      ];
      var file_nm =
        report_info.VAL1 +
        "_" +
        report_info.NAME +
        "_" +
        this.user.USER_ID +
        ".xlsx";
      var url_path = "/report/" + report_info.VAL1 + "/" + report_info.VAL3;

      try {
        const result = await this.$axios.$get(url_path, {
          responseType: "blob",
          params: { para: param },
        });
        if (result) {
          this._ExcelSaveAs(result, file_nm);
        } else {
          this.showNotification(
            "danger",
            this.$t("fail_to_export_report"),
            "",
            4000
          );
        }
      } catch (e) {
        this.showNotification("danger", e.message, "", 4000);
      }
    },
    async onChangeCompany() {
      this.bizPlaceList = [];
      const dso_bizplace_list = {
        type: "list",
        selpro: "SYS_SEL_BIZ_PLACE_v2",
        para: [this.selectedCompany, this.user.PK],
      };
      this.bizPlaceList = await this._dsoCall(
        dso_bizplace_list,
        "select",
        false
      );
      if (this.bizPlaceList.length > 0) {
        this.lstBizPlace = 138; //this.bizPlaceList[0].PK;
      }
      this.search();
    },
    handleReturnedAccount(data) {
      this.accCodePK = data.PK;
      this.accCode = `${data.AC_CD} - ${data.AC_NM}`;
    },

    handleReturnedPartner(data) {
      this.partnerPK = data.PK;
      this.partner = `${data.PARTNER_ID} - ${data.PARTNER_NAME}`;
    },

    handleReturnedPlUnit(data) {
      this.plUnitPK = data.PK;
      this.plUnit = `${data.PL_CD} - ${data.PL_NM}`;
    },

    selectInquiryRow({ rowType, data }) {
      if (rowType === "data") {
        this.currentSeq = data.PK;
        this.seqArray = this.$refs.inquiryGrid.getDataSource().map((x) => x.PK);
        //this.seqArray = this.inquiryList.map(x => x.PK)
        this.$refs.accountSlipDialog.dialogIsShow = true;
      }
    },

    selectInquirySumRow({ rowType, data }) {
      if (rowType === "data") {
        this.currentSeq = data.PK;
        this.seqArray = this.inquirySumList.map((x) => x.PK);
        this.$refs.accountSlipDialog.dialogIsShow = true;
      }
    },
    async getExchangeRate(p_date, p_tco_company_pk, p_ccy) {
      this.txtConvertExRate = await this._getExchangeRate(
        p_date,
        p_tco_company_pk,
        p_ccy,
        "month"
      );
    },
    OnLoad() {
      this.monthTo = moment().format("YYYYMM");
      var l_ccy = "KRW";
      this.selectedConvertCCY = l_ccy;
      this.getExchangeRate(this.monthTo, this.selectedCompany, l_ccy);
    },
  },
};
</script>
