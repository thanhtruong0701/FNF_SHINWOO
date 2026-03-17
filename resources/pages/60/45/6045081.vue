<template>
  <v-container fluid class="px-0 pt-0">
    <v-row justify="space-between" no-gutters>
      <v-col cols="12">
        <v-card>
          <v-container fluid>
            <v-row dense>
              <v-col cols="3">
                <v-select
                  dense
                  hide-details
                  item-value="PK"
                  item-text="TEXT"
                  :label="$t('company', 'common')"
                  :items="companyList"
                  v-model="selectedCompany"
                  @change="onChangeCompany()"
                ></v-select>
              </v-col>
              <v-col cols="2">
                <v-select
                  dense
                  hide-details
                  item-value="CODE"
                  item-text="NAME"
                  :label="$t('status')"
                  :items="statusList"
                  v-model="selectedStatus"
                ></v-select>
              </v-col>
              <v-col cols="3">
                <v-select
                  ref="lstStatementType"
                  dense
                  hide-details
                  background-color="yellow lighten-4"
                  item-value="CODE"
                  item-text="NAME"
                  :label="$t('statement_type')"
                  :items="statementTypeList"
                  v-model="selectedStatementType"
                ></v-select>
              </v-col>
              <v-col cols="3">
                <v-select
                  dense
                  hide-details
                  item-value="CODE"
                  item-text="NAME"
                  :label="$t('display_type')"
                  :items="displayTypeList"
                  v-model="selectedDisplayType"
                ></v-select>
              </v-col>
              <v-col cols="1" class="d-flex align-center justify-end">
                <v-tooltip bottom>
                  <template v-slot:activator="{ on }">
                    <v-btn
                      icon
                      tile
                      :color="currentTheme"
                      :disabled="isProcessing"
                      @click="search"
                      v-on="on"
                    >
                      <v-icon>mdi-magnify</v-icon>
                    </v-btn>
                  </template>
                  <span>{{ $t("search") }}</span>
                </v-tooltip>
                <v-tooltip bottom>
                  <template v-slot:activator="{ on }">
                    <v-btn
                      icon
                      tile
                      color="success"
                      :disabled="isProcessing"
                      @click="onPrint()"
                      v-on="on"
                    >
                      <v-icon>mdi-file-excel</v-icon>
                    </v-btn>
                  </template>
                  <span>{{ $t("export_excel") }}</span>
                </v-tooltip>
              </v-col>
            </v-row>
            <v-row dense>
              <v-col cols="2">
                <v-select
                  dense
                  hide-details
                  :rules="validationRule.require"
                  item-value="PK"
                  item-text="TEXT"
                  :label="$t('biz_place')"
                  :items="bizPlaceList"
                  v-model="lstBizPlace"
                ></v-select>
              </v-col>
              <v-col cols="1">
                <v-select
                  dense
                  hide-details
                  item-value="CODE"
                  item-text="NAME"
                  :label="$t('language', 'common')"
                  :items="languageList"
                  v-model="selectedLanguage"
                ></v-select>
              </v-col>
              <v-col cols="2" v-show="dateType == ''">
                <!--show month-->
                <v-select
                  dense
                  hide-details
                  item-value="CODE"
                  item-text="NAME"
                  :label="$t('period_type')"
                  :items="periodTypeList"
                  v-model="selectedPeriodType"
                ></v-select>
              </v-col>
              <v-col cols="1" v-show="dateType == 'year'">
                <!--show year-->
                <v-select
                  dense
                  hide-details
                  item-value="CODE"
                  item-text="NAME"
                  :label="$t('period_type')"
                  :items="periodTypeList"
                  v-model="selectedPeriodType"
                ></v-select>
              </v-col>
              <v-col cols="1" v-show="dateType == 'year'">
                <BaseDatePicker
                  year
                  :label="$t('year')"
                  v-model="year"
                  default
                />
              </v-col>
              <v-col cols="1" v-show="dateType == 'year'">
                <v-text-field
                  dense
                  readonly
                  :label="$t('month_from')"
                  v-model="monthFrom"
                ></v-text-field>
              </v-col>
              <v-col cols="1">
                <datePicker
                  :inputValue="monthTo"
                  :label="$t('month_to')"
                  :type="'month'"
                  v-model="monthTo"
                  @returnValue="monthTo = $event"
                ></datePicker>
              </v-col>
              <v-col cols="1">
                <v-text-field
                  dense
                  readonly
                  :label="$t('book_ccy')"
                  v-model="txtBookCCY"
                ></v-text-field>
              </v-col>
              <v-col cols="1">
                <v-text-field
                  dense
                  hide-details
                  readonly
                  :label="$t('book_exrate')"
                  v-model="txtBookExRate"
                ></v-text-field>
              </v-col>
              <v-col cols="1">
                <v-select
                  dense
                  hide-details
                  item-value="CODE"
                  item-text="CODE"
                  :label="$t('convert_ccy')"
                  :items="convertCCYList"
                  v-model="selectedConvertCCY"
                ></v-select>
              </v-col>
              <v-col cols="1">
                <v-text-field
                  clearable
                  dense
                  hide-details
                  :label="$t('exchange_rate', 'common')"
                  @keypress.enter="search"
                  v-model="txtConvertExRate"
                ></v-text-field>
              </v-col>
              <v-col cols="1">
                <v-text-field
                  clearable
                  dense
                  hide-details
                  :label="$t('divide_unit', 'common')"
                  @keypress.enter="search"
                  v-model="txtDivideUnit"
                ></v-text-field>
              </v-col>
            </v-row>
            <!-- Table -->
            <v-row align="center" justify="center">
              <v-col
                cols="12"
                class="py-0"
                v-show="
                  this.selectedDisplayType == 'Y' ||
                  this.selectedDisplayType == 'YP'
                "
              >
                <v-card tile v-resize="onResize">
                  <DataGridView
                    ref="grid_data"
                    :header="grdHeader"
                    sel_procedure="AC_SEL_6045081_EXPENSE_INQ"
                    select_mode="Single"
                    :filter_paras="[
                      this.selectedCompany,
                      this.monthTo,
                      this.selectedStatus,
                      this.selectedStatementType,
                      this.txtBookExRate,
                      this.txtConvertExRate,
                      this.txtDivideUnit,
                      this.lstBizPlace,
                      this.selectedPeriodType,
                    ]"
                    :is_allow_paste="false"
                    :max_height="limitHeight"
                    @cellClick="On_POPUP"
                    @cellDblClick="On_POPUP"
                    @onRowPrepared="onRowPrepared"
                    :filterRow="true"
                  />
                </v-card>
              </v-col>
            </v-row>
            <!-- Table -->
            <v-row align="center" justify="center">
              <v-col
                cols="12"
                class="py-0"
                v-show="this.selectedDisplayType == 'CD'"
              >
                <v-card tile v-resize="onResize">
                  <DataGridView
                    ref="grid_data_cons"
                    :header="grdHeader_CD"
                    sel_procedure="AC_SEL_6045081_CONSOLIDATE_NO_CACHE"
                    select_mode="Single"
                    :filter_paras="[
                      this.selectedCompany,
                      this.monthTo,
                      this.selectedStatus,
                      this.selectedStatementType,
                      this.txtBookExRate,
                      this.txtConvertExRate,
                      this.txtDivideUnit,
                      this.lstBizPlace,
                      this.selectedPeriodType,
                    ]"
                    :is_allow_paste="false"
                    :max_height="limitHeight"
                    @cellClick="On_POPUP"
                    @cellDblClick="On_POPUP"
                    @onRowPrepared="onRowPrepared"
                    :filterRow="true"
                  />
                </v-card>
              </v-col>
            </v-row>
            <!-- Pop Up -->
            <v-dialog v-model="dlg_View" width="1200">
              <v-card-title class="headline primary-gradient white--text py-2">
                <span>{{ $t("pop_up", "common") }}</span>
                <v-spacer></v-spacer>
                <v-icon dark @click="dlg_View = false">mdi-close-thick</v-icon>
              </v-card-title>
              <v-card class="pl-5 pr-5">
                <v-row>
                  <v-col cols="12">
                    <DataGridView
                      ref="grid_pop_detail"
                      :header="grdHeader_Popup"
                      select_mode="Single"
                      :auto_load="false"
                      :max_height="limitHeightPopUp"
                      sel_procedure="AC_SEL_6045081_POPUP_NO_CACHE"
                      upd_procedure=""
                      @cellDblClick="selectInquiryRow"
                      :filter_paras="[
                        this.selectedCompany,
                        this.vl,
                        this.selectedStatus,
                        this.txtBookExRate,
                        this.txtConvertExRate,
                        this.txtDivideUnit,
                        this.rowsSelected,
                        this.bizPlace[0].PK,
                      ]"
                      :update_paras="[]"
                    />
                  </v-col>
                </v-row>
              </v-card>
            </v-dialog>
          </v-container>
        </v-card>
      </v-col>
    </v-row>
    <account-dialog
      ref="accountDialog"
      @returnAccountInfo="mappingAccount"
    ></account-dialog>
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
    accountDialog: () => import("@/components/dialog/AccountDialog"),
    AccountSlipDialog: () => import("@/components/dialog/AccountSlipDialog"),
    AlertDialog: () => import("@/components/dialog/AlertDialog"),
    datePicker: () => import("@/components/control/DatePicker"),
    DateControl: () => import("@/components/control/DateControl"),
  },
  data: () => ({
    selectedCompany: "",
    txtAccountCode: "",
    txtAccountName: "",
    companyList: [],
    selectedDisplayType: "Y",
    selectedStatementType: "",
    selectedStatus: "2", //confirm
    selectedLanguage: "ENG",
    statementTypeList: [],
    displayTypeList: [],
    languageList: [],
    txtDivideUnit: 1,
    dataList: [],
    txtConvertExRate: "",
    txtBookExRate: "",
    selectedConvertCCY: "USD",
    txtBookCCY: "",
    convertCCYList: [],
    defaultHeaders: [],
    periodTypeList: [],
    monthFrom:
      "01" + "-" + new Date().toISOString().substr(0, 5).replace("-", ""),
    monthTo: new Date().toISOString().substr(0, 7).replace("-", ""),
    multiSelectMode: false,
    precision: 0,
    dlg_View: false,
    dxg_grid: [],
    rowsSelected: [],
    seqArray: [],
    currentSeq: null,
    statusList: [],
    selectedStatementType_NM: "",
    year: "",
    datetime: "",
    selectedPeriodType: "Y",
    dateType: "year",
    bizPlaceList: [],
    bizPlaceListR: [],
    lstBizPlace: "",
    bizPlace: [{ PK: "" }],
    yyyy: "",
    mm: "",
    vl: "",
  }),
  watch: {
    _language(val) {
      this.selectedLanguage = val;
    },
    selectedStatementType(val) {
      // this.search();
      this.statementTypeList.forEach((e) => {
        if (e.CODE == val) {
          this.selectedStatementType_NM = e.NAME;
        }
      });
      if (val == "19" && this.lstBizPlace == "138") {
        this.OnLoad();
      } else if (val != "19" || this.lstBizPlace != "138") {
        this.selectedDisplayType = "Y";
      }
    },
    selectedStatus() {
      this.search();
    },
    monthTo(val) {
      var l_ccy = this.selectedConvertCCY;
      this.getExchangeRate(val, this.selectedCompany, l_ccy);
    },
    year(val) {
      this.monthFrom = "01" + "-" + val;
      this.monthTo = val + "12";
    },
    selectedCompany(val) {
      // if(val == 0 && this.selectedStatementType == '19')
      // {
      //   this.OnLoad();
      // }
    },
    selectedDisplayType(val) {
      if (val == "CD") {
        this.$refs.grid_data_cons.reRender();
      } else {
        this.$refs.grid_data.reRender();
      }
    },
    selectedConvertCCY(val) {
      this.datetime = moment().format("YYYYMMDD"); // Date.now();
      this.getExchangeRate(this.monthTo, this.selectedCompany, val);
    },
    selectedPeriodType(val) {
      if (val == "M") {
        this.display = true;
        this.monthTo = moment().format("YYYYMM");
        this.dateType = "";
      } else {
        this.display = true;
        this.dateType = "year";
      }
    },
    lstBizPlace(val) {
      if (val == 138 && this.selectedStatementType == "19") {
        this.OnLoad();
      } else if (val != "138" || this.lstBizPlace != "19") {
        this.selectedDisplayType = "Y";
      }
    },
  },
  async created() {
    this.selectedCompany = this.user.TCO_COMPANY_PK;
    const self = this;
    this.getCompanyList();
    const commoncode = await this._getCommonCode2(
      ["ACBG0020", "EACAB066", "COAB0070", "ACAB0110", "ACBG0040", "ACJS0090"],
      this.selectedCompany
    );
    //this.statementTypeList = commoncode[0];
    var copy_statement = commoncode[0];
    copy_statement = copy_statement.filter((x) => x.CODE.substring(0, 1) == 1);
    this.statementTypeList = copy_statement;
    if (this.statementTypeList.length > 0) {
      this.selectedStatementType = this.statementTypeList[0].CODE;
    }
    this.displayTypeList = commoncode[1];
    this.languageList = commoncode[2];

    this.selectedLanguage = this.curLang.CODE;
    this.convertCCYList = commoncode[3];
    this.periodTypeList = commoncode[5];
    const result = commoncode[4];
    result.forEach((e) => {
      if (e.DEF_YN == "Y") {
        self.txtBookCCY = e.CODE;
        self.precision = e.VAL3;
        self.selectedConvertCCY = e.CODE;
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

    const result_status = await this._getCommonCode(
      "ACBG0010",
      this.selectedCompany
    );
    this.statusList = [...result_status.filter((x) => x.VAL1 == "Y")];

    const dso_bizplace_list = {
      type: "list",
      selpro: "SYS_SEL_BIZ_PLACE_V2",
      para: [this.selectedCompany, this.user.PK],
    };
    this.bizPlaceList = await this._dsoCall(dso_bizplace_list, "select", false);
    if (this.bizPlaceList.length > 0) {
      this.lstBizPlace = 138; //this.bizPlaceList[0].PK;
    }

    const dso_bizplace_listr = {
      type: "list",
      selpro: "SYS_SEL_BIZ_PLACE_V3",
      para: [this.selectedCompany, this.user.PK],
    };
    this.bizPlaceListR = await this._dsoCall(dso_bizplace_listr, "select", false);

  },
  computed: {
    limitHeight() {
      return this.windowHeight - 220;
    },
    limitHeightPopUp() {
      return this.windowHeight - 200;
    },
    amtTypeList() {
      return [
        { CODE: "1", NAME: this.$t("transaction") },
        { CODE: "2", NAME: this.$t("book") },
        { CODE: "3", NAME: this.$t("trans_book") },
      ];
    },
    // periodTypeList() {
    //   return [
    //     { CODE: "M", NAME: this.$t("month") },
    //     { CODE: "Y", NAME: this.$t("year") },
    //   ];
    // },
    /* statusList() {
      return [
        { CODE: "0", NAME: this.$t("approved") },
        { CODE: "2", NAME: this.$t("confirmed") }
      ];
    },*/
    accountTypeList() {
      return [
        { PK: "Y", TEXT: this.$t("posting") },
        { PK: "N", TEXT: this.$t("summary") },
        { PK: "%", TEXT: this.$t("select_all") },
      ];
    },
    user() {
      return this.$store.getters["auth/user"];
    },
    searchTypeList() {
      return [
        { text: this.$t("obj_id"), value: "OBJ_ID" },
        { text: this.$t("obj_name"), value: "OBJ_NAME" },
      ];
    },
    grdHeader() {
      let head1 = [];
      self = this;
      if (this.selectedLanguage == "ENG") {
        head1 = [
          {
            dataField: "PRN_ACNM",
            caption: this.$t("item_eng"),
            width: "100",
          },
        ];
      } else if (this.selectedLanguage == "VIE") {
        head1 = [
          {
            dataField: "PRN_LACNM",
            caption: this.$t("item_local"),
            width: "100",
          },
        ];
      } else if (this.selectedLanguage == "KOR") {
        head1 = [
          {
            dataField: "PRN_KACNM",
            caption: this.$t("item_kor"),
            width: "100",
          },
        ];
      } else if (this.selectedLanguage == "KOR-VIE") {
        head1 = [
          {
            dataField: "PRN_KACNM",
            caption: this.$t("item_kor"),
            width: "100",
          },
          {
            dataField: "PRN_LACNM",
            caption: this.$t("item_local"),
            width: "100",
          },
        ];
      } else if (this.selectedLanguage == "ENG-VIE") {
        head1 = [
          {
            dataField: "PRN_ACNM",
            caption: this.$t("item_eng"),
            width: "100",
          },
          {
            dataField: "PRN_LACNM",
            caption: this.$t("item_local"),
            width: "100",
          },
        ];
      } else if (this.selectedLanguage == "ENG-KOR") {
        head1 = [
          {
            dataField: "PRN_ACNM",
            caption: this.$t("item_eng"),
            width: "100",
          },
          {
            dataField: "PRN_KACNM",
            caption: this.$t("item_kor"),
            width: "100",
          },
        ];
      } else if (this.selectedLanguage == "ENG-VIE-KOR") {
        head1 = [
          {
            dataField: "PRN_ACNM",
            caption: this.$t("item_eng"),
            width: "100",
          },
          {
            dataField: "PRN_LACNM",
            caption: this.$t("item_local"),
            width: "100",
          },
          {
            dataField: "PRN_KACNM",
            caption: this.$t("item_kor"),
            width: "100",
          },
        ];
      }
      let head2 = [];
      //from Jan to Dec
      if (this.selectedDisplayType == "Y") {
        head2 = [
          {
            dataField: "ACCU",
            caption: this.$t("accu"),
          },
          {
            dataField: "JAN",
            caption: this.$t("jan"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 0)}`;
            },
            formatFloat: 0,
          },
          {
            dataField: "FEB",
            caption: this.$t("feb"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 0)}`;
            },
            formatFloat: 0,
          },
          {
            dataField: "MAR",
            caption: this.$t("mar"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 0)}`;
            },
            formatFloat: 0,
          },
          {
            dataField: "APR",
            caption: this.$t("apr"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 0)}`;
            },
            formatFloat: 0,
            width: "100",
          },
          {
            dataField: "MAY",
            caption: this.$t("may"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 0)}`;
            },
            formatFloat: 0,
          },
          {
            dataField: "JUN",
            caption: this.$t("jun"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 0)}`;
            },
            formatFloat: 0,
          },
          {
            dataField: "JUL",
            caption: this.$t("jul"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 0)}`;
            },
            formatFloat: 0,
          },
          {
            dataField: "AUG",
            caption: this.$t("aug"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 0)}`;
            },
            formatFloat: 0,
          },
          {
            dataField: "SEP",
            caption: this.$t("sep"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 0)}`;
            },
            formatFloat: 0,
          },
          {
            dataField: "OCT",
            caption: this.$t("oct"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 0)}`;
            },
            formatFloat: 0,
          },
          {
            dataField: "NOV",
            caption: this.$t("nov"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 0)}`;
            },
            formatFloat: 0,
          },
          {
            dataField: "DEC",
            caption: this.$t("dec"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 0)}`;
            },
            formatFloat: 0,
          },
        ];
      } else if (this.selectedDisplayType == "YP") {
        //from Dec to Jan
        head2 = [
          {
            dataField: "ACCU",
            caption: this.$t("accu"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 0)}`;
            },
            formatFloat: 0,
          },
          {
            dataField: "DEC",
            caption: this.$t("dec"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 0)}`;
            },
            formatFloat: 0,
          },
          {
            dataField: "NOV",
            caption: this.$t("nov"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 0)}`;
            },
            formatFloat: 0,
          },

          {
            dataField: "OCT",
            caption: this.$t("oct"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 0)}`;
            },
            formatFloat: 0,
          },
          {
            dataField: "SEP",
            caption: this.$t("sep"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 0)}`;
            },
            formatFloat: 0,
          },
          {
            dataField: "AUG",
            caption: this.$t("aug"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 0)}`;
            },
            formatFloat: 0,
          },
          {
            dataField: "JUL",
            caption: this.$t("jul"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 0)}`;
            },
            formatFloat: 0,
          },
          {
            dataField: "JUN",
            caption: this.$t("jun"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 0)}`;
            },
            formatFloat: 0,
          },
          {
            dataField: "MAY",
            caption: this.$t("may"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 0)}`;
            },
            formatFloat: 0,
          },
          {
            dataField: "APR",
            caption: this.$t("apr"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 0)}`;
            },
            formatFloat: 0,
          },
          {
            dataField: "MAR",
            caption: this.$t("mar"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 0)}`;
            },
            formatFloat: 0,
          },
          {
            dataField: "FEB",
            caption: this.$t("feb"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 0)}`;
            },
            formatFloat: 0,
          },
          {
            dataField: "JAN",
            caption: this.$t("jan"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 0)}`;
            },
            formatFloat: 0,
          },
        ];
      }
      return head1.concat(head2);
    },
    grdHeader_CD() {
      let head1 = [];
      self = this;
      if (this.selectedLanguage == "ENG") {
        head1 = [
          {
            dataField: "PRN_ACNM",
            caption: this.$t("item_eng"),
            width: "100",
          },
          {
            dataField: "AC_CD",
            caption: this.$t("ac_cd"),
            width: "100",
            alignment: "center",
          },
        ];
      } else if (this.selectedLanguage == "VIE") {
        head1 = [
          {
            dataField: "PRN_LACNM",
            caption: this.$t("item_local"),
            width: "100",
          },
          {
            dataField: "AC_CD",
            caption: this.$t("ac_cd"),
            width: "100",
            alignment: "center",
          },
        ];
      } else if (this.selectedLanguage == "KOR") {
        head1 = [
          {
            dataField: "PRN_KACNM",
            caption: this.$t("item_kor"),
            width: "100",
          },
          {
            dataField: "AC_CD",
            caption: this.$t("ac_cd"),
            width: "100",
            alignment: "center",
          },
        ];
      } else if (this.selectedLanguage == "KOR-VIE") {
        head1 = [
          {
            dataField: "PRN_KACNM",
            caption: this.$t("item_kor"),
            width: "100",
          },
          {
            dataField: "PRN_LACNM",
            caption: this.$t("item_local"),
            width: "100",
          },
          {
            dataField: "AC_CD",
            caption: this.$t("ac_cd"),
            width: "100",
            alignment: "center",
          },
        ];
      } else if (this.selectedLanguage == "ENG-VIE") {
        head1 = [
          {
            dataField: "PRN_ACNM",
            caption: this.$t("item_eng"),
            width: "100",
          },
          {
            dataField: "PRN_LACNM",
            caption: this.$t("item_local"),
            width: "100",
          },
          {
            dataField: "AC_CD",
            caption: this.$t("ac_cd"),
            width: "100",
            alignment: "center",
          },
        ];
      } else if (this.selectedLanguage == "ENG-KOR") {
        head1 = [
          {
            dataField: "PRN_ACNM",
            caption: this.$t("item_eng"),
            width: "100",
          },
          {
            dataField: "PRN_KACNM",
            caption: this.$t("item_kor"),
            width: "100",
          },
          {
            dataField: "AC_CD",
            caption: this.$t("ac_cd"),
            width: "100",
            alignment: "center",
          },
        ];
      } else if (this.selectedLanguage == "ENG-VIE-KOR") {
        head1 = [
          {
            dataField: "PRN_ACNM",
            caption: this.$t("item_eng"),
            width: "100",
          },
          {
            dataField: "PRN_LACNM",
            caption: this.$t("item_local"),
            width: "100",
          },
          {
            dataField: "PRN_KACNM",
            caption: this.$t("item_kor"),
            width: "100",
          },
          {
            dataField: "AC_CD",
            caption: this.$t("ac_cd"),
            width: "100",
            alignment: "center",
          },
        ];
      }
      let head2 = [];
      //from Jan to Dec
      if (this.selectedPeriodType == "M") {
        head2 = [
          {
            dataField: "ACCU",
            caption: this.$t("accu"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 0)}`;
            },
            formatFloat: 0,
            width: "100",
          },
          {
            dataField: "JAN",
            caption: this.$t("300101"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 0)}`;
            },
            formatFloat: 0,
            width: "100",
          },
          {
            dataField: "FEB",
            caption: this.$t("300102"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 0)}`;
            },
            formatFloat: 0,
            width: "100",
          },
          {
            dataField: "MAR",
            caption: this.$t("empty"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 0)}`;
            },
            formatFloat: 0,
            width: "100",
          },
          {
            dataField: "APR",
            caption: this.$t("empty"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 0)}`;
            },
            formatFloat: 0,
            width: "100",
          },
          {
            dataField: "MAY",
            caption: this.$t("empty"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 0)}`;
            },
            formatFloat: 0,
            width: "100",
          },
          {
            dataField: "JUN",
            caption: this.$t("empty"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 0)}`;
            },
            formatFloat: 0,
            width: "100",
          },
          {
            dataField: "JUL",
            caption: this.$t("empty"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 0)}`;
            },
            formatFloat: 0,
            width: "100",
          },
          {
            dataField: "AUG",
            caption: this.$t("empty"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 0)}`;
            },
            formatFloat: 0,
            width: "100",
          },
          {
            dataField: "SEP",
            caption: this.$t("empty"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 0)}`;
            },
            formatFloat: 0,
            width: "100",
          },
          {
            dataField: "OCT",
            caption: this.$t("empty"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 0)}`;
            },
            formatFloat: 0,
            width: "100",
          },
          {
            dataField: "NOV",
            caption: this.$t("empty"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 0)}`;
            },
            formatFloat: 0,
            width: "100",
          },
          {
            dataField: "DEC",
            caption: this.$t("empty"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 0)}`;
            },
            formatFloat: 0,
            width: "100",
          },
        ];
      } else {
        head2 = [
          {
            dataField: "ACCU",
            caption: this.$t("accu"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, 0)}`;
            },
            formatFloat: 0,
            width: "100",
          },

          {
            caption: this.$t("accu"),
            alignment: "center",
            columns: [
              {
                dataField: "B135_13",
                caption: this.$t("accu_135"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, 0)}`;
                },
                alignment: "right",
              },
              {
                dataField: "B136_13",
                caption: this.$t("accu_136"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, 0)}`;
                },
                alignment: "right",
              },
              {
                dataField: "B158_13",
                caption: this.$t("accu_158"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, 0)}`;
                },
                alignment: "right",
              },
            ],
          },
          {
            caption: this.$t("jan_h"),
            alignment: "center",
            columns: [
              {
                dataField: "B135_01",
                caption: this.$t("jan"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, 0)}`;
                },
                alignment: "right",
              },
              {
                dataField: "B136_01",
                caption: this.$t("jan_b2"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, 0)}`;
                },
                alignment: "right",
              },
              {
                dataField: "B158_01",
                caption: this.$t("jan_b3"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, 0)}`;
                },
                alignment: "right",
              },
            ],
          },
          {
            caption: this.$t("feb_h"),
            alignment: "center",
            columns: [
              {
                dataField: "B135_02",
                caption: this.$t("feb"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, 0)}`;
                },
                alignment: "right",
              },
              {
                dataField: "B136_02",
                caption: this.$t("feb_b2"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, 0)}`;
                },
                alignment: "right",
              },
              {
                dataField: "B158_02",
                caption: this.$t("feb_b3"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, 0)}`;
                },
                alignment: "right",
              },
            ],
          },
          {
            caption: this.$t("mar_h"),
            alignment: "center",
            columns: [
              {
                dataField: "B135_03",
                caption: this.$t("mar"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, 0)}`;
                },
                alignment: "right",
              },
              {
                dataField: "B136_03",
                caption: this.$t("mar_b2"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, 0)}`;
                },
                alignment: "right",
              },
              {
                dataField: "B158_03",
                caption: this.$t("mar_b3"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, 0)}`;
                },
                alignment: "right",
              },
            ],
          },
          {
            caption: this.$t("apr_h"),
            alignment: "center",
            columns: [
              {
                dataField: "B135_04",
                caption: this.$t("apr"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, 0)}`;
                },
                alignment: "right",
              },
              {
                dataField: "B136_04",
                caption: this.$t("apr_b2"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, 0)}`;
                },
                alignment: "right",
              },
              {
                dataField: "B158_04",
                caption: this.$t("apr_b3"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, 0)}`;
                },
                alignment: "right",
              },
            ],
          },
          {
            caption: this.$t("may_h"),
            alignment: "center",
            columns: [
              {
                dataField: "B135_05",
                caption: this.$t("may"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, 0)}`;
                },
                alignment: "right",
              },
              {
                dataField: "B136_05",
                caption: this.$t("may_b2"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, 0)}`;
                },
                alignment: "right",
              },
              {
                dataField: "B158_05",
                caption: this.$t("may_b3"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, 0)}`;
                },
                alignment: "right",
              },
            ],
          },
          {
            caption: this.$t("jun_h"),
            alignment: "center",
            columns: [
              {
                dataField: "B135_06",
                caption: this.$t("jun"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, 0)}`;
                },
                alignment: "right",
              },
              {
                dataField: "B136_06",
                caption: this.$t("jun_b2"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, 0)}`;
                },
                alignment: "right",
              },
              {
                dataField: "B158_06",
                caption: this.$t("jun_b3"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, 0)}`;
                },
                alignment: "right",
              },
            ],
          },
          {
            caption: this.$t("jul_h"),
            alignment: "center",
            columns: [
              {
                dataField: "B135_07",
                caption: this.$t("jul"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, 0)}`;
                },
                alignment: "right",
              },
              {
                dataField: "B136_07",
                caption: this.$t("jul_b2"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, 0)}`;
                },
                alignment: "right",
              },
              {
                dataField: "B158_07",
                caption: this.$t("jul_b3"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, 0)}`;
                },
                alignment: "right",
              },
            ],
          },
          {
            caption: this.$t("aug_h"),
            alignment: "center",
            columns: [
              {
                dataField: "B135_08",
                caption: this.$t("aug"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, 0)}`;
                },
                alignment: "right",
              },
              {
                dataField: "B136_08",
                caption: this.$t("aug_b2"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, 0)}`;
                },
                alignment: "right",
              },
              {
                dataField: "B158_08",
                caption: this.$t("aug_b3"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, 0)}`;
                },
                alignment: "right",
              },
            ],
          },
          {
            caption: this.$t("sep_h"),
            alignment: "center",
            columns: [
              {
                dataField: "B135_09",
                caption: this.$t("sep"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, 0)}`;
                },
                alignment: "right",
              },
              {
                dataField: "B136_09",
                caption: this.$t("sep_b2"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, 0)}`;
                },
                alignment: "right",
              },
              {
                dataField: "B158_09",
                caption: this.$t("sep_b3"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, 0)}`;
                },
                alignment: "right",
              },
            ],
          },
          {
            caption: this.$t("oct_h"),
            alignment: "center",
            columns: [
              {
                dataField: "B135_10",
                caption: this.$t("oct"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, 0)}`;
                },
                alignment: "right",
              },
              {
                dataField: "B136_10",
                caption: this.$t("oct_b2"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, 0)}`;
                },
                alignment: "right",
              },
              {
                dataField: "B158_10",
                caption: this.$t("oct_b3"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, 0)}`;
                },
                alignment: "right",
              },
            ],
          },
          {
            caption: this.$t("nov_h"),
            alignment: "center",
            columns: [
              {
                dataField: "B135_11",
                caption: this.$t("nov"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, 0)}`;
                },
                alignment: "right",
              },
              {
                dataField: "B136_11",
                caption: this.$t("nov_b2"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, 0)}`;
                },
                alignment: "right",
              },
              {
                dataField: "B158_11",
                caption: this.$t("nov_b3"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, 0)}`;
                },
                alignment: "right",
              },
            ],
          },
          {
            caption: this.$t("dec_h"),
            alignment: "center",
            columns: [
              {
                dataField: "B135_12",
                caption: this.$t("dec"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, 0)}`;
                },
                alignment: "right",
              },
              {
                dataField: "B136_12",
                caption: this.$t("dec_b2"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, 0)}`;
                },
                alignment: "right",
              },
              {
                dataField: "B158_12",
                caption: this.$t("dec_b3"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, 0)}`;
                },
                alignment: "right",
              },
            ],
          },
        ];
      }

      return head1.concat(head2);
    },
    grdHeader_Popup() {
      let head_popup = [];
      if (this.selectedLanguage == "ENG") {
        head_popup = [
          {
            dataField: "OPERATOR_",
            caption: this.$t("operator"),
          },
          {
            dataField: "PK",
            caption: this.$t("seq"),
            allowEditing: true,
          },
          {
            dataField: "TR_DATE",
            caption: this.$t("date"),
            allowEditing: true,
          },
          {
            dataField: "AC_CD",
            caption: this.$t("acc_code"),
            allowEditing: true,
          },
          {
            dataField: "AC_NM",
            caption: this.$t("acc_name"),
            allowEditing: true,
          },
          {
            dataField: "ST_CODE",
            caption: this.$t("st_code"),
            allowEditing: true,
          },
          {
            dataField: "ST_NAME",
            caption: this.$t("st_name"),
            allowEditing: true,
          },
          {
            dataField: "TR_BOOKAMT",
            caption: this.$t("book amount"),
            dataType: "number",
            formatFloat: 2,
            summaryType: "sum",
            // summaryTop:true
          },
          {
            dataField: "REMARK",
            caption: this.$t("remark"),
            allowEditing: true,
          },
          {
            dataField: "REMARK2",
            caption: this.$t("remark2"),
            allowEditing: false,
          },
          {
            dataField: "CRT_BY",
            caption: this.$t("crt_by"),
            allowEditing: false,
          },
        ];
      } else if (this.selectedLanguage == "VIE") {
        head_popup = [
          {
            dataField: "OPERATOR_",
            caption: this.$t("operator"),
          },
          {
            dataField: "PK",
            caption: this.$t("seq"),
            allowEditing: true,
          },
          {
            dataField: "TR_DATE",
            caption: this.$t("date"),
            allowEditing: true,
          },
          {
            dataField: "AC_CD",
            caption: this.$t("acc_code"),
            allowEditing: true,
          },
          {
            dataField: "AC_LNM",
            caption: this.$t("acc_lnm"),
            allowEditing: true,
          },
          {
            dataField: "ST_CODE",
            caption: this.$t("st_lname"),
            allowEditing: true,
          },
          {
            dataField: "ST_LNAME",
            caption: this.$t("st_name"),
            allowEditing: true,
          },
          {
            dataField: "TR_BOOKAMT",
            caption: this.$t("book amount"),
            dataType: "number",
            formatFloat: 2,
            summaryType: "sum",
            // summaryTop:true
          },
          {
            dataField: "REMARK",
            caption: this.$t("remark"),
            allowEditing: true,
          },
          {
            dataField: "REMARK2",
            caption: this.$t("remark2"),
            allowEditing: false,
          },
          {
            dataField: "CRT_BY",
            caption: this.$t("crt_by"),
            allowEditing: false,
          },
        ];
      } else if (this.selectedLanguage == "KOR") {
        head_popup = [
          {
            dataField: "OPERATOR_",
            caption: this.$t("operator"),
          },
          {
            dataField: "PK",
            caption: this.$t("seq"),
            allowEditing: true,
          },
          {
            dataField: "TR_DATE",
            caption: this.$t("date"),
            allowEditing: true,
          },
          {
            dataField: "AC_CD",
            caption: this.$t("acc_code"),
            allowEditing: true,
          },
          {
            dataField: "AC_KNM",
            caption: this.$t("acc_knm"),
            allowEditing: true,
          },
          {
            dataField: "ST_CODE",
            caption: this.$t("st_code"),
            allowEditing: true,
          },
          {
            dataField: "ST_KNAME",
            caption: this.$t("st_kname"),
            allowEditing: true,
          },
          {
            dataField: "TR_BOOKAMT",
            caption: this.$t("book amount"),
            dataType: "number",
            formatFloat: 2,
            summaryType: "sum",
            // summaryTop:true
          },
          {
            dataField: "REMARK",
            caption: this.$t("remark"),
            allowEditing: true,
          },
          {
            dataField: "REMARK2",
            caption: this.$t("remark2"),
            allowEditing: false,
          },
          {
            dataField: "CRT_BY",
            caption: this.$t("crt_by"),
            allowEditing: false,
          },
        ];
      } else if (this.selectedLanguage == "KOR-VIE") {
        head_popup = [
          {
            dataField: "OPERATOR_",
            caption: this.$t("operator"),
          },
          {
            dataField: "PK",
            caption: this.$t("seq"),
            allowEditing: true,
          },
          {
            dataField: "TR_DATE",
            caption: this.$t("date"),
            allowEditing: true,
          },
          {
            dataField: "AC_CD",
            caption: this.$t("acc_code"),
            allowEditing: true,
          },

          {
            dataField: "AC_KNM",
            caption: this.$t("acc_kname"),
            allowEditing: true,
          },
          {
            dataField: "AC_LNM",
            caption: this.$t("acc_lname"),
            allowEditing: true,
          },
          {
            dataField: "ST_CODE",
            caption: this.$t("st_code"),
            allowEditing: true,
          },
          {
            dataField: "ST_KNAME",
            caption: this.$t("st_kname"),
            allowEditing: true,
          },
          {
            dataField: "ST_LNAME",
            caption: this.$t("st_lname"),
            allowEditing: true,
          },
          {
            dataField: "TR_BOOKAMT",
            caption: this.$t("book amount"),
            dataType: "number",
            formatFloat: 2,
            summaryType: "sum",
            // summaryTop:true
          },
          {
            dataField: "REMARK",
            caption: this.$t("remark"),
            allowEditing: true,
          },
          {
            dataField: "REMARK2",
            caption: this.$t("remark2"),
            allowEditing: false,
          },
          {
            dataField: "CRT_BY",
            caption: this.$t("crt_by"),
            allowEditing: false,
          },
        ];
      } else if (this.selectedLanguage == "ENG-VIE") {
        head_popup = [
          {
            dataField: "OPERATOR_",
            caption: this.$t("operator"),
          },
          {
            dataField: "PK",
            caption: this.$t("seq"),
            allowEditing: true,
          },
          {
            dataField: "TR_DATE",
            caption: this.$t("date"),
            allowEditing: true,
          },
          {
            dataField: "AC_CD",
            caption: this.$t("acc_code"),
            allowEditing: true,
          },
          {
            dataField: "AC_NM",
            caption: this.$t("acc_name"),
            allowEditing: true,
          },
          {
            dataField: "AC_LNM",
            caption: this.$t("acc_lname"),
            allowEditing: true,
          },
          {
            dataField: "ST_CODE",
            caption: this.$t("st_code"),
            allowEditing: true,
          },
          {
            dataField: "ST_NAME",
            caption: this.$t("st_name"),
            allowEditing: true,
          },
          {
            dataField: "ST_LNAME",
            caption: this.$t("st_lname"),
            allowEditing: true,
          },
          {
            dataField: "TR_BOOKAMT",
            caption: this.$t("book amount"),
            dataType: "number",
            formatFloat: 2,
            summaryType: "sum",
            // summaryTop:true
          },
          {
            dataField: "REMARK",
            caption: this.$t("remark"),
            allowEditing: true,
          },
          {
            dataField: "REMARK2",
            caption: this.$t("remark2"),
            allowEditing: false,
          },
          {
            dataField: "CRT_BY",
            caption: this.$t("crt_by"),
            allowEditing: false,
          },
        ];
      } else if (this.selectedLanguage == "ENG-KOR") {
        head_popup = [
          {
            dataField: "OPERATOR_",
            caption: this.$t("operator"),
          },
          {
            dataField: "PK",
            caption: this.$t("seq"),
            allowEditing: true,
          },
          {
            dataField: "TR_DATE",
            caption: this.$t("date"),
            allowEditing: true,
          },
          {
            dataField: "AC_CD",
            caption: this.$t("acc_code"),
            allowEditing: true,
          },
          {
            dataField: "AC_NM",
            caption: this.$t("acc_name"),
            allowEditing: true,
          },
          {
            dataField: "AC_KNM",
            caption: this.$t("acc_kname"),
            allowEditing: true,
          },
          {
            dataField: "ST_CODE",
            caption: this.$t("st_code"),
            allowEditing: true,
          },
          {
            dataField: "ST_NAME",
            caption: this.$t("st_name"),
            allowEditing: true,
          },
          {
            dataField: "ST_KNAME",
            caption: this.$t("st_Kname"),
            allowEditing: true,
          },
          {
            dataField: "TR_BOOKAMT",
            caption: this.$t("book amount"),
            dataType: "number",
            formatFloat: 2,
            summaryType: "sum",
            // summaryTop:true
          },
          {
            dataField: "REMARK",
            caption: this.$t("remark"),
            allowEditing: true,
          },
          {
            dataField: "REMARK2",
            caption: this.$t("remark2"),
            allowEditing: false,
          },
          {
            dataField: "CRT_BY",
            caption: this.$t("crt_by"),
            allowEditing: false,
          },
        ];
      } else if (this.selectedLanguage == "ENG-VIE-KOR") {
        head_popup = [
          {
            dataField: "OPERATOR_",
            caption: this.$t("operator"),
          },
          {
            dataField: "PK",
            caption: this.$t("seq"),
            allowEditing: true,
          },
          {
            dataField: "TR_DATE",
            caption: this.$t("date"),
            allowEditing: true,
          },
          {
            dataField: "AC_CD",
            caption: this.$t("acc_code"),
            allowEditing: true,
          },
          {
            dataField: "AC_NM",
            caption: this.$t("acc_name"),
            allowEditing: true,
          },
          {
            dataField: "AC_LNM",
            caption: this.$t("acc_lname"),
            allowEditing: true,
          },
          {
            dataField: "AC_KNM",
            caption: this.$t("acc_kname"),
            allowEditing: true,
          },
          {
            dataField: "ST_CODE",
            caption: this.$t("st_code"),
            allowEditing: true,
          },
          {
            dataField: "ST_NAME",
            caption: this.$t("st_name"),
            allowEditing: true,
          },
          {
            dataField: "ST_LNAME",
            caption: this.$t("st_lname"),
            allowEditing: true,
          },
          {
            dataField: "ST_KNAME",
            caption: this.$t("st_kname"),
            allowEditing: true,
          },
          {
            dataField: "TR_BOOKAMT",
            caption: this.$t("book amount"),
            dataType: "number",
            formatFloat: 2,
            summaryType: "sum",
            // summaryTop:true
          },
          {
            dataField: "REMARK",
            caption: this.$t("remark"),
            allowEditing: true,
          },
          {
            dataField: "REMARK2",
            caption: this.$t("remark2"),
            allowEditing: false,
          },
          {
            dataField: "CRT_BY",
            caption: this.$t("crt_by"),
            allowEditing: false,
          },
        ];
      }
      return head_popup;
    },
  },
  methods: {
    async getExchangeRate(p_date, p_tco_company_pk, p_ccy) {
      this.txtConvertExRate = await this._getExchangeRate(
        p_date,
        p_tco_company_pk,
        p_ccy,
        "month"
      );
    },
    onRowPrepared(e) {
      if (e.rowType == "data") {
        if (e.data.FONT_STYPE == "B") {
          e.rowElement.style.fontWeight = "bold";
        }
        e.rowElement.style.backgroundColor = e.data.PRN_COLOR;
      }
    },
    openAccountDialog() {
      this.$refs.accountDialog.dialogIsShow = true;
    },
    mappingAccount(item) {
      this.txtAccountCode = item.AC_CD;
      this.txtAccountName = item.AC_NM;
    },
    /************Total************************/
    summaryBKAmt_footer({ value }) {
      return `${this.$t("total_amount")} : ${parseFloat(value)
        .toFixed(2)
        .replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")}`;
    },
    /************POP UP************************/
    On_POPUP(e) {
      //console.log(e);
      if (e.columnIndex >= 5) {
        this.dlg_View = true;
        this.DXG_GridData_POP(e);
      }
    },
    OnLoad() {
      this.selectedPeriodType = "M";
      this.dateType = "";
      this.monthTo = moment().format("YYYYMM");
      var l_ccy = "KRW";
      this.selectedConvertCCY = l_ccy;
      this.getExchangeRate(this.monthTo, this.selectedCompany, l_ccy);
      this.selectedDisplayType = "CD";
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
        this.lstBizPlace = this.bizPlaceList[0].PK;
      }
    },
    async DXG_GridData_POP(e) {
      var colum = e.column.dataField;
      const words = colum.split("_");
      ////console.log(words[0].substr(1));
      ////console.log(words[1]);
      this.yyyy = this.monthTo.substr(0, 4);
      this.vl = this.yyyy + words[1];
      this.rowsSelected = e.data.PK;
      this.bizPlace = [{ PK: words[0].substr(1) }];
      //console.log(this.rowsSelected);

      setTimeout(() => {
        this.$refs.grid_pop_detail.loadData();
        // //console.log(this.$refs.gridPopUp);
      }, 10);
    },
    selectInquiryRow({ rowType, data }) {
      if (rowType === "data") {
        this.currentSeq = data.PK;
        this.seqArray = this.dxg_grid.map((x) => x.PK);
        this.$refs.accountSlipDialog.dialogIsShow = true;
      }
    },
    async getCompanyList() {
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY_ALL",
        para: [this.user.PK],
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.companyList = result;
      } else {
        this.companyList = [];
      }
    },
    async search() {
      if (this.selectedDisplayType === "CD") {
        if (!this.selectedStatementType) {
          this.$refs.lstStatementType.focus();
          return this.showNotification(
            "warning",
            this.$t("please_select_statement_type"),
            "",
            3000
          );
        }
        this.$refs.grid_data_cons.loadData();
      } else {
        if (!this.selectedStatementType) {
          this.$refs.lstStatementType.focus();
          return this.showNotification(
            "warning",
            this.$t("please_select_statement_type"),
            "",
            3000
          );
        }
        this.$refs.grid_data.loadData();
      }
    },

    checkCountBizPlace() {
      let results = "";
      for (let i = 0; i < this.bizPlaceList.length; i++) {
        results += '" "';
      }
      return results;
    },
    addZero(x, n) {
      while (x.toString().length < n) {
        x = "0" + x;
      }
      return x;
    },
    checkMonth(value) {
      let results = "";
      switch (value) {
        case 1:
          results = "jan_h";
          break;
        case 2:
          results = "feb_h";
          break;
        case 3:
          results = "mar_h";
          break;
        case 4:
          results = "apr_h";
          break;
        case 5:
          results = "may_h";
          break;
        case 6:
          results = "jun_h";
          break;
        case 7:
          results = "jul_h";
          break;
        case 8:
          results = "aug_h";
          break;
        case 9:
          results = "sep_h";
          break;
        case 10:
          results = "oct_h";
          break;
        case 11:
          results = "nov_h";
          break;
        case 12:
          results = "dec_h";
          break;
      }

      return results;
    },
    async onExcel() {
      let report_path = "report/60/45/rpt_6045081_CONSOLIDATE.xlsx";
      let excel = [];
      let hiddenCols = [];

      let headerRows = [];
      let header1 = [
        this.$t("r_iteem"),
        this.$t("r_code"),
        this.$t("r_prn_seq"),
        this.$t("r_accu"),
        this.$t("r_accu"),
      ]; //"", this.$t('h_jan') ,"JAN", ""          ,"FEB", ""         ];

      for (let i = 0; i < this.bizPlaceListR.length-1; i++) {
        header1.push("");
      }
      console.log(header1);
      for (let i = 1; i < 13; i++) {
        header1.push(this.$t(this.checkMonth(i)));
        for (let k = 0; k < this.bizPlaceListR.length-1; k++) {
          header1.push("");
        }
      }
      console.log(header1);

      let header2 = ["", "", "", ""];
      // them 2 cột accu nữa
      for (let i = 0; i < 13; i++) {
        for (let k = 0; k < this.bizPlaceListR.length; k++) {
          header2.push(this.$t("r_" + this.bizPlaceListR[k].PK));
        }
      }

      console.log(header2);
      //merge:"cross"

      headerRows.push(header1);
      headerRows.push(header2);
      //return;
      excel = [
        {
          sheet: 1,
          // insertRange: [
          //     { range: "A1:E6", proc: "CW_RPT_CS50060_2_NOCACHE", params: [ this.selectedCompany, this.selectedBiz, this.consignorPK, this.fromDate, this.toDate   ]}
          // ],
          insertHeader: [
            {
              startRow: 1,
              column: "G",
              merge: "cross",
              data: headerRows,
            },
          ],
          insertRows: [
            {
              startRow: 3,
              by: "index",
              column: "G",
              proc: "AC_RPT_6045081_CONSOLIDATE",
              params: [
                this.selectedCompany,
                this.monthTo,
                this.selectedStatus,
                this.selectedStatementType,
                this.txtBookExRate,
                this.txtConvertExRate,
                this.txtDivideUnit,
                this.lstBizPlace,
                this.selectedPeriodType,
              ],
            },
          ],
        },
      ];
      const res = await this.$axios.$get("/dso/makereport", {
        responseType: "blob",
        params: { template: report_path, excel: JSON.stringify(excel) },
      });

      let file_nm =
        "rpt_6045081_CONSOLIDATE" + "_" + this.user.USER_ID + ".xlsx";
      if (res && res.size > 0) {
        this._ExcelSaveAs(res, file_nm);
      } else {
        this.showNotification(
          "danger",
          this.$t("fail_to_export_report"),
          "",
          4000
        );
      }
    },

    onPrint() {
      if (
        this.selectedDisplayType === "CD" &&
        this.selectedPeriodType === "Y"
      ) {
        this.onExcel();
      } else {
        this.onExcel1();
      }
    },
    async onExcel1() {
      var report_info = this.displayTypeList.find(
        (x) => x.CODE == this.selectedDisplayType
      );
      //console.log(this.displayTypeList);
      //console.log(report_info);
      var company_info = this.companyList.find(
        (x) => x.PK == this.selectedCompany
      );
      var BizPlace_info = this.bizPlaceList.find(
        (x) => x.PK == this.lstBizPlace
      );
      if (
        report_info.VAL1 == "" ||
        report_info.VAL1 == "null" ||
        report_info.VAL1 == null ||
        report_info.VAL1 == undefined
      ) {
        var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "EACAB066";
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
          P_MONTH_FR: this.monthTo,
          P_MONTH_TO: this.monthTo,
          P_STATUS: this.selectedStatus,
          P_STATEMENT_TYPE: this.selectedStatementType,
          P_CONVER_EXRATE: this.txtConvertExRate,
          P_BOOK_EXRATE: this.txtBookExRate,
          P_DIVIDE_UNIT: this.txtDivideUnit,
          P_LANG: this.selectedLanguage,
          P_BOOK_CCY: this.txtBookCCY,
          P_STATEMENT_NM: this.selectedStatementType_NM,
          P_TCO_BUSPLACE_PK: this.lstBizPlace,
          P_BIZ_ID: BizPlace_info.NAME,
          P_BIZ_NM: BizPlace_info.LOC_NM,
          P_BIZ_TAX: BizPlace_info.TAX_CD,
          P_BIZ_ADD: BizPlace_info.ADDR_NM1,
        },
      ];
      //console.log(param);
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
  },
};
</script>
