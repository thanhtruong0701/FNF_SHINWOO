<template>
  <v-container fluid class="pa-0">
    <v-row no-gutters>
      <v-col cols="12">
        <!-- Search Panel -->
        <v-row align="center" justify="center">
          <v-col cols="12">
            <v-card outlined tile>
              <v-container fluid class="pb-0">
                <v-row dense outlined align="center" justify="space-between">
                  <v-col lg="3" sm="4" cols="12" class="pb-2">
                    <v-select
                      cache-items
                      outlined
                      clearable
                      dense
                      hide-details
                      item-value="PK"
                      item-text="TEXT"
                      :label="$t('company')"
                      :items="companyList"
                      v-model="selectedCompany"
                      @change="search"
                    ></v-select>
                  </v-col>
                  <v-col lg="2" sm="4" cols="12" class="pb-2">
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
                  <v-col lg="1" sm="4" cols="12" class="pb-2">
                    <date-picker
                      outlined
                      :label="$t('month')"
                      :type="'month'"
                      @returnValue="month = $event"
                    ></date-picker>
                  </v-col>
                  <v-col lg="2" sm="4" cols="12" class="pb-2">
                    <date-picker
                      outlined
                      :label="$t('approve_from')"
                      :inputValue="proposeFrom"
                      :defaultType="'startOfMonth'"
                      @returnValue="proposeFrom = $event"
                    ></date-picker>
                  </v-col>
                  <v-col lg="2" sm="4" cols="12" class="pb-2">
                    <date-picker
                      outlined
                      :label="$t('approve_to')"
                      :inputValue="proposeTo"
                      :defaultType="'endOfMonth'"
                      @returnValue="proposeTo = $event"
                    ></date-picker>
                  </v-col>
                  <v-col lg="2" sm="4" cols="12" class="pb-2">
                    <v-select
                      cache-items
                      outlined
                      clearable
                      dense
                      hide-details
                      item-value="CODE"
                      item-text="NAME"
                      :label="$t('language')"
                      :items="languageList"
                      v-model="selectedLang"
                    ></v-select>
                  </v-col>
                </v-row>
                <v-row dense outlined align="center" justify="space-between">
                  <v-col lg="3" sm="4" cols="12" class="pb-2">
                    <v-row
                      dense
                      outlined
                      align="center"
                      justify="space-between"
                    >
                      <v-col lg="6" cols="12" class="pb-2">
                        <v-select
                          cache-items
                          outlined
                          clearable
                          dense
                          hide-details
                          item-value="VALUE"
                          item-text="TEXT"
                          :label="$t('slip_status')"
                          :items="slipStatusList"
                          v-model="slipStatus"
                          @change="search"
                        ></v-select>
                      </v-col>
                      <v-col lg="6" cols="12" class="pb-2">
                        <v-select
                          dense
                          outlined
                          hide-details
                          item-value="CODE"
                          item-text="NAME"
                          :label="$t('type')"
                          :items="optionGrp"
                          v-model="lstOption"
                          @change="changeOption"
                        ></v-select>
                      </v-col>
                    </v-row>
                  </v-col>
                  <v-col lg="3" sm="4" cols="12" class="pb-2">
                    <v-text-field
                      outlined
                      background-color="yellow lighten-3"
                      dense
                      clearable
                      hide-details
                      :label="$t('account_name')"
                      @keypress.enter="onSearch"
                      @dblclick="openAccDialog('A')"
                      v-model="txtAccountName"
                    ></v-text-field>
                  </v-col>
                  <v-col lg="3" sm="4" cols="12" class="pb-2">
                    <v-text-field
                      outlined
                      background-color="yellow lighten-3"
                      dense
                      clearable
                      hide-details
                      :label="$t('st_name')"
                      @keypress.enter="onSearch"
                      @dblclick="openAccDialog('S')"
                      v-model="txtSTName"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="1"> </v-col>
                  <v-col lg="2" cols="12" align-self="end">
                    <div class="error--text font-weight-bold">
                      {{ $t("total_rows") }}: {{ totalRows }}
                    </div>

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
                    <!-- <v-tooltip bottom>
                      <template v-slot:activator="{ on }">
                        <v-btn
                          icon
                          tile
                          v-on="on"
                          color="success"
                          :disabled="isProcessing"
                          @click="onPrint"
                        >
                          <v-icon>mdi-file-excel</v-icon>
                        </v-btn>
                      </template>
                      <span>{{ $t("print_report") }}</span>
                    </v-tooltip> -->
                  </v-col>
                </v-row>
              </v-container>
            </v-card>
          </v-col>
        </v-row>
        <!-- Data Table -->
        <v-row align="center" justify="center">
          <v-col cols="12" class="py-0">
            <v-card outlined tile v-resize="onResize">
              <DataGridView
                ref="dataGrid"
                :header="itemInfoHeader"
                select_mode="Single"
                :auto_load="true"
                :filterRow="true"
                :max_height="limitHeight"
                @cellDblClick="onRowDblClick"
                sel_procedure="AC_SEL_6030067_LIST_NO_CACHE"
                upd_procedure=""
                :filter_paras="[
                  this.selectedCompany,
                  this.proposeFrom,
                  this.proposeTo,
                  this.slipStatus,
                  this.lstOption,
                  this.selectedLang,
                  this.txtAccountCode,
                  this.txtSTCode,
                  this.lstBizPlace
                ]"
              />
            </v-card>
          </v-col>
        </v-row>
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
              :header="itemHeader_Popup"
              select_mode="Single"
              :auto_load="false"
              :max_height="limitHeightPopUp"
              sel_procedure="AC_SEL_6030067_POPUP_NO_CACHE"
              upd_procedure=""
              @cellDblClick="selectInquiryRow"
              :filter_paras="[
                this.selectedCompany,
                this.proposeFrom,
                this.proposeTo,
                this.slipStatus,
                this.txtAccountBDPK,
                this.bizPlace[0].PK
              ]"
              :update_paras="[]"
            />
          </v-col>
        </v-row>
      </v-card>
    </v-dialog>
    <account-dialog
      ref="accountDialog"
      @returnAccountInfo="getAccCodeItem"
      :TCO_COMPANY_PK="this.selectedCompany"
      :sel_pro="storeProcedure"
    ></account-dialog>
    <daily-sl-new-dialog
      ref="dailySlDialog"
      :companyPK="selectedCompany"
      :accountItem="accountItem"
      :accountMCode="accountMCode"
      :accountSubCode="accountSubCode"
      :fromDate="proposeFrom"
      :toDate="proposeTo"
      :status="slipStatus"
      :typeAccount="txtTypeAccount"
    ></daily-sl-new-dialog>
    <alert-dialog ref="alertDialog"></alert-dialog>
    <account-dialog
      ref="accountDialog1"
      @returnAccountInfo="getSTAccountCode"
      :TCO_COMPANY_PK="this.selectedCompany"
      :sel_pro="storeProcedure"
    ></account-dialog>
    <account-slip-dialog ref="accountSlipDialog" :seqArray="seqArray" :currentSeq="currentSeq" :bizPlace="bizPlace" />
  </v-container>
</template>

<script>
import AccountDialog from "@/components/dialog/AccountGetSPDialog.vue";
export default {
  layout: "default",
  middleware: "user",

  components: {
    "account-dialog": AccountDialog,
    DatePicker: () => import("@/components/control/DatePicker"),
    DailySlNewDialog: () => import("@/components/dialog/DailySlNewDialog"),
    AlertDialog: () => import("@/components/dialog/AlertDialog"),
    AccountSlipDialog: () => import("@/components/dialog/AccountSlipDialog"),
  },

  data: () => ({
    companyList: [],
    selectedCompany: "",
    proposeFrom: "",
    proposeTo: "",
    slipStatus: "2",
    languageList: [],
    selectedLang: "",
    totalRows: 0,
    itemInfoHeader: [],
    dataList: [],
    itemHeader_Popup:[],
    accountItem: {},
    accountMCode: {},
    accountSubCode: {},
    month: "",
    lstOption: "",
    storeProcedure: "",
    txtAccountName: "",
    txtAccountCode: "",
    txtAccountPK: "",
    txtSTName: "",
    txtSTCode: "",
    txtSTPK: "",
    txtTypeAccount: "",
    txtAccountBDPK:"",
    dlg_View            :false,
    vl     : "", 
    bizPlaceList:[],
    lstBizPlace:"",
    bizPlace:[{ PK : ""}],
        seqArray: [],
    currentSeq: null,
  }),
  watch: {
    month(val) {
      if (val) {
        this.proposeFrom = val + "01";
        this.proposeTo = val + this._maxDateOfMonth(val);
      }
    },
  },
  created() {
    this.getListCodes();
    this.headersDailyAgg();
  },

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      if (this.$vuetify.breakpoint.smAndUp) {
        return this.windowHeight - 250;
      }
      return this.windowHeight - 400;
    },
    limitHeightPopUp() {
      return this.windowHeight - 200;
    },
    slipStatusList() {
      return [
        { VALUE: "2", TEXT: this.$t("confirmed") },
        { VALUE: "0", TEXT: this.$t("approved") },
      ];
    },
    optionGrp() {
      return [
        { CODE: "0", NAME: this.$t("original") }
      ];
    },
    grdHeader_Popup()
    {
      let head_popup = [];
       if (this.selectedLang == "ENG") {
        head_popup = [
                {
                  dataField: 'OPERATOR_',
                  caption: this.$t('operator'),
                },
                {
                  dataField: 'PK',
                  caption: this.$t('seq'),
                  allowEditing: true,
                },
                {
                  dataField: 'TR_DATE',
                  caption: this.$t('date'),
                  allowEditing: true,
                },
                {
                  dataField: 'AC_CD',
                  caption: this.$t('acc_code'),
                  allowEditing: true,
                },
                {
                  dataField: 'AC_NM',
                  caption: this.$t('acc_name'),
                  allowEditing: true,
                },
                {
                  dataField: 'ST_CODE',
                  caption: this.$t('st_code'),
                  allowEditing: true,
                },
                {
                  dataField: 'ST_NAME',
                  caption: this.$t('st_name'),
                  allowEditing: true,
                },
                {
                  dataField: 'TR_BOOKAMT',
                  caption: this.$t('book amount'),
                  dataType: 'number',
                  formatFloat: 2,
                  summaryType: 'sum',
                  // summaryTop:true
                },
                {
                  dataField: 'REMARK',
                  caption: this.$t('remark'),
                  allowEditing: true,
                },
                {
                  dataField: 'REMARK2',
                  caption: this.$t('remark2'),
                  allowEditing: false,
                },
                {
                  dataField: 'CRT_BY',
                  caption: this.$t('crt_by'),
                  allowEditing: false,
                },
              ];
      } else if (this.selectedLang == "VIE") {
        head_popup = [
                {
                  dataField: 'OPERATOR_',
                  caption: this.$t('operator'),
                },
                {
                  dataField: 'PK',
                  caption: this.$t('seq'),
                  allowEditing: true,
                },
                {
                  dataField: 'TR_DATE',
                  caption: this.$t('date'),
                  allowEditing: true,
                },
                {
                  dataField: 'AC_CD',
                  caption: this.$t('acc_code'),
                  allowEditing: true,
                },
                {
                  dataField: 'AC_LNM',
                  caption: this.$t('acc_lnm'),
                  allowEditing: true,
                },
                {
                  dataField: 'ST_CODE',
                  caption: this.$t('st_lname'),
                  allowEditing: true,
                },
                {
                  dataField: 'ST_LNAME',
                  caption: this.$t('st_name'),
                  allowEditing: true,
                },
                {
                  dataField: 'TR_BOOKAMT',
                  caption: this.$t('book amount'),
                  dataType: 'number',
                  formatFloat: 2,
                  summaryType: 'sum',
                  // summaryTop:true
                },
                {
                  dataField: 'REMARK',
                  caption: this.$t('remark'),
                  allowEditing: true,
                },
                {
                  dataField: 'REMARK2',
                  caption: this.$t('remark2'),
                  allowEditing: false,
                },
                {
                  dataField: 'CRT_BY',
                  caption: this.$t('crt_by'),
                  allowEditing: false,
                },
              ];
      } else if (this.selectedLang == "KOR") {
        head_popup = [
                {
                  dataField: 'OPERATOR_',
                  caption: this.$t('operator'),
                },
                {
                  dataField: 'PK',
                  caption: this.$t('seq'),
                  allowEditing: true,
                },
                {
                  dataField: 'TR_DATE',
                  caption: this.$t('date'),
                  allowEditing: true,
                },
                {
                  dataField: 'AC_CD',
                  caption: this.$t('acc_code'),
                  allowEditing: true,
                },
                {
                  dataField: 'AC_KNM',
                  caption: this.$t('acc_knm'),
                  allowEditing: true,
                },
                {
                  dataField: 'ST_CODE',
                  caption: this.$t('st_code'),
                  allowEditing: true,
                },
                {
                  dataField: 'ST_KNAME',
                  caption: this.$t('st_kname'),
                  allowEditing: true,
                },
                {
                  dataField: 'TR_BOOKAMT',
                  caption: this.$t('book amount'),
                  dataType: 'number',
                  formatFloat: 2,
                  summaryType: 'sum',
                  // summaryTop:true
                },
                {
                  dataField: 'REMARK',
                  caption: this.$t('remark'),
                  allowEditing: true,
                },
                {
                  dataField: 'REMARK2',
                  caption: this.$t('remark2'),
                  allowEditing: false,
                },
                {
                  dataField: 'CRT_BY',
                  caption: this.$t('crt_by'),
                  allowEditing: false,
                },
              ];
      } else if (this.selectedLang == "KOR-VIE") {
        head_popup = [
                {
                  dataField: 'OPERATOR_',
                  caption: this.$t('operator'),
                },
                {
                  dataField: 'PK',
                  caption: this.$t('seq'),
                  allowEditing: true,
                },
                {
                  dataField: 'TR_DATE',
                  caption: this.$t('date'),
                  allowEditing: true,
                },
                {
                  dataField: 'AC_CD',
                  caption: this.$t('acc_code'),
                  allowEditing: true,
                },
                
                {
                  dataField: 'AC_KNM',
                  caption: this.$t('acc_kname'),
                  allowEditing: true,
                },
                {
                  dataField: 'AC_LNM',
                  caption: this.$t('acc_lname'),
                  allowEditing: true,
                },
                {
                  dataField: 'ST_CODE',
                  caption: this.$t('st_code'),
                  allowEditing: true,
                },
                {
                  dataField: 'ST_KNAME',
                  caption: this.$t('st_kname'),
                  allowEditing: true,
                },
                {
                  dataField: 'ST_LNAME',
                  caption: this.$t('st_lname'),
                  allowEditing: true,
                },
                {
                  dataField: 'TR_BOOKAMT',
                  caption: this.$t('book amount'),
                  dataType: 'number',
                  formatFloat: 2,
                  summaryType: 'sum',
                  // summaryTop:true
                },
                {
                  dataField: 'REMARK',
                  caption: this.$t('remark'),
                  allowEditing: true,
                },
                {
                  dataField: 'REMARK2',
                  caption: this.$t('remark2'),
                  allowEditing: false,
                },
                {
                  dataField: 'CRT_BY',
                  caption: this.$t('crt_by'),
                  allowEditing: false,
                },
              ];
      } else if (this.selectedLang == "ENG-VIE") {
       head_popup = [
                {
                  dataField: 'OPERATOR_',
                  caption: this.$t('operator'),
                },
                {
                  dataField: 'PK',
                  caption: this.$t('seq'),
                  allowEditing: true,
                },
                {
                  dataField: 'TR_DATE',
                  caption: this.$t('date'),
                  allowEditing: true,
                },
                {
                  dataField: 'AC_CD',
                  caption: this.$t('acc_code'),
                  allowEditing: true,
                },
                {
                  dataField: 'AC_NM',
                  caption: this.$t('acc_name'),
                  allowEditing: true,
                },
                {
                  dataField: 'AC_LNM',
                  caption: this.$t('acc_lname'),
                  allowEditing: true,
                },
                {
                  dataField: 'ST_CODE',
                  caption: this.$t('st_code'),
                  allowEditing: true,
                },
                {
                  dataField: 'ST_NAME',
                  caption: this.$t('st_name'),
                  allowEditing: true,
                },
                {
                  dataField: 'ST_LNAME',
                  caption: this.$t('st_lname'),
                  allowEditing: true,
                },
                {
                  dataField: 'TR_BOOKAMT',
                  caption: this.$t('book amount'),
                  dataType: 'number',
                  formatFloat: 2,
                  summaryType: 'sum',
                  // summaryTop:true
                },
                {
                  dataField: 'REMARK',
                  caption: this.$t('remark'),
                  allowEditing: true,
                },
                {
                  dataField: 'REMARK2',
                  caption: this.$t('remark2'),
                  allowEditing: false,
                },
                {
                  dataField: 'CRT_BY',
                  caption: this.$t('crt_by'),
                  allowEditing: false,
                },
              ];
      } else if (this.selectedLang == "ENG-KOR") {
        head_popup = [
                {
                  dataField: 'OPERATOR_',
                  caption: this.$t('operator'),
                },
                {
                  dataField: 'PK',
                  caption: this.$t('seq'),
                  allowEditing: true,
                },
                {
                  dataField: 'TR_DATE',
                  caption: this.$t('date'),
                  allowEditing: true,
                },
                {
                  dataField: 'AC_CD',
                  caption: this.$t('acc_code'),
                  allowEditing: true,
                },
                {
                  dataField: 'AC_NM',
                  caption: this.$t('acc_name'),
                  allowEditing: true,
                },
                {
                  dataField: 'AC_KNM',
                  caption: this.$t('acc_kname'),
                  allowEditing: true,
                },
                {
                  dataField: 'ST_CODE',
                  caption: this.$t('st_code'),
                  allowEditing: true,
                },
                {
                  dataField: 'ST_NAME',
                  caption: this.$t('st_name'),
                  allowEditing: true,
                },
                {
                  dataField: 'ST_KNAME',
                  caption: this.$t('st_Kname'),
                  allowEditing: true,
                },
                {
                  dataField: 'TR_BOOKAMT',
                  caption: this.$t('book amount'),
                  dataType: 'number',
                  formatFloat: 2,
                  summaryType: 'sum',
                  // summaryTop:true
                },
                {
                  dataField: 'REMARK',
                  caption: this.$t('remark'),
                  allowEditing: true,
                },
                {
                  dataField: 'REMARK2',
                  caption: this.$t('remark2'),
                  allowEditing: false,
                },
                {
                  dataField: 'CRT_BY',
                  caption: this.$t('crt_by'),
                  allowEditing: false,
                },
              ];
      } else if (this.selectedLang == "ENG-VIE-KOR") {
        head_popup = [
                {
                  dataField: 'OPERATOR_',
                  caption: this.$t('operator'),
                },
                {
                  dataField: 'PK',
                  caption: this.$t('seq'),
                  allowEditing: true,
                },
                {
                  dataField: 'TR_DATE',
                  caption: this.$t('date'),
                  allowEditing: true,
                },
                {
                  dataField: 'AC_CD',
                  caption: this.$t('acc_code'),
                  allowEditing: true,
                },
                {
                  dataField: 'AC_NM',
                  caption: this.$t('acc_name'),
                  allowEditing: true,
                },
                {
                  dataField: 'AC_LNM',
                  caption: this.$t('acc_lname'),
                  allowEditing: true,
                },
                {
                  dataField: 'AC_KNM',
                  caption: this.$t('acc_kname'),
                  allowEditing: true,
                },
                {
                  dataField: 'ST_CODE',
                  caption: this.$t('st_code'),
                  allowEditing: true,
                },
                {
                  dataField: 'ST_NAME',
                  caption: this.$t('st_name'),
                  allowEditing: true,
                },
                {
                  dataField: 'ST_LNAME',
                  caption: this.$t('st_lname'),
                  allowEditing: true,
                },
                {
                  dataField: 'ST_KNAME',
                  caption: this.$t('st_kname'),
                  allowEditing: true,
                },
                {
                  dataField: 'TR_BOOKAMT',
                  caption: this.$t('book amount'),
                  dataType: 'number',
                  formatFloat: 2,
                  summaryType: 'sum',
                  // summaryTop:true
                },
                {
                  dataField: 'REMARK',
                  caption: this.$t('remark'),
                  allowEditing: true,
                },
                {
                  dataField: 'REMARK2',
                  caption: this.$t('remark2'),
                  allowEditing: false,
                },
                {
                  dataField: 'CRT_BY',
                  caption: this.$t('crt_by'),
                  allowEditing: false,
                },
              ];
      }
       
      return head_popup;
    }
  },

  methods: {
    async getListCodes() {
      const dso_company_list = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: [this.user.PK],
      };
      this.companyList = await this._dsoCall(dso_company_list, "select", false);
      this.selectedCompany = this.companyList[0].PK;
      this.languageList = await this._getCommonCode("COAB0070");
      this.selectedLang = this.languageList[0].CODE;
      //this.optionGrp = await this._getCommonCode("ACJS0010");
      this.lstOption = "0";
      const dso_bizplace_list = {
                      type: 'list',
                      selpro: 'SYS_SEL_BIZ_PLACE_V2',
                      para: [this.selectedCompany, this.user.PK]
                        }
      this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false);
      if(this.bizPlaceList.length > 0)
      {
        this.lstBizPlace = this.bizPlaceList[0].PK;
      }
    },
    onSearch() {
      this.txtAccountCode = this.txtAccountName;
      this.txtSTCode = this.txtSTName;
      this.search();
    },
    async search() {
      this.headersDailyAgg();
      this.$refs.dataGrid.loadData();
      this.totalRows = this.$refs.dataGrid.dataList.length;
    },
    async onSearchPopup(e)
    {
      console.log(e);
        this.txtAccountBDPK = e;
        setTimeout(() => {
            this.$refs.grid_pop_detail.loadData();
          }, 10); 
    
         
    },
    onRowDblClick({ rowType, data }) {
      this.dlg_View = true;
      this.bizPlace = [ { PK : data.TCO_BUSPLACE_PK }  ] ;
      this.onSearchPopup(data.TAC_ABACCTCODE_PK);
    },

    customizeText({ value }) {
      return `${this._formatNumber(value, 0)}`;
    },
    headersDailyAgg() {
      const self = this;
      if (this.lstOption == "0") {
        if (this.selectedLang == "ENG") {
          this.itemInfoHeader = [
            {
              dataField: "LOC_ID",
              caption: this.$t("loc_id"),
              allowEditing: true,
              width: "100",
            },
            {
              dataField: "AC_CD",
              caption: this.$t("acc_code"),
              allowEditing: true,
              width: "50",
            },
            {
              dataField: "AC_NM",
              caption: this.$t("ac_nm"),
              allowEditing: true,
              width: "220",
            },
            {
              dataField: "ST_CODE",
              caption: this.$t("st_code"),
              allowEditing: true,
              width: "50",
            },
            {
              dataField: "ST_NAME",
              caption: this.$t("st_name"),
              allowEditing: true,
              width: "220",
            },

            {
              dataField: "DR_AMOUNT",
              caption: this.$t("dr_amt"),
              allowEditing: true,
              dataType: "number",
              formatFloat: 0,
              summaryType: "sum",
              width: "130",
            },
            {
              dataField: "CR_AMOUNT",
              caption: this.$t("cr_amt"),
              allowEditing: true,
              dataType: "number",
              formatFloat: 0,
              summaryType: "sum",
              width: "130",
            },
          ];
        } else if (this.selectedLang == "VIE") {
          this.itemInfoHeader = [
            {
              dataField: "LOC_ID",
              caption: this.$t("loc_id"),
              allowEditing: true,
              width: "100",
            },
            {
              dataField: "AC_CD",
              caption: this.$t("acc_code"),
              allowEditing: true,
              width: "50",
            },
            {
              dataField: "AC_LNM",
              caption: this.$t("ac_lnm"),
              allowEditing: true,
              width: "220",
            },
            {
              dataField: "ST_CODE",
              caption: this.$t("st_code"),
              allowEditing: true,
              width: "50",
            },
            {
              dataField: "ST_LNAME",
              caption: this.$t("st_lname"),
              allowEditing: true,
              width: "220",
            },

            {
              dataField: "DR_AMOUNT",
              caption: this.$t("dr_amt"),
              allowEditing: true,
              dataType: "number",
              formatFloat: 0,
              summaryType: "sum",
              width: "130",
            },
            {
              dataField: "CR_AMOUNT",
              caption: this.$t("cr_amt"),
              allowEditing: true,
              dataType: "number",
              formatFloat: 0,
              summaryType: "sum",
              width: "130",
            },
          ];
        } else if (this.selectedLang == "KOR") {
          this.itemInfoHeader = [
            {
              dataField: "LOC_ID",
              caption: this.$t("loc_id"),
              allowEditing: true,
              width: "100",
            },
            {
              dataField: "AC_CD",
              caption: this.$t("acc_code"),
              allowEditing: true,
              width: "50",
            },
            {
              dataField: "AC_KNM",
              caption: this.$t("ac_knm"),
              allowEditing: true,
              width: "220",
            },
            {
              dataField: "ST_CODE",
              caption: this.$t("st_code"),
              allowEditing: true,
              width: "50",
            },
            {
              dataField: "ST_KNAME",
              caption: this.$t("st_kname"),
              allowEditing: true,
              width: "220",
            },

            {
              dataField: "DR_AMOUNT",
              caption: this.$t("dr_amt"),
              allowEditing: true,
              dataType: "number",
              formatFloat: 0,
              summaryType: "sum",
              width: "130",
            },
            {
              dataField: "CR_AMOUNT",
              caption: this.$t("cr_amt"),
              allowEditing: true,
              dataType: "number",
              formatFloat: 0,
              summaryType: "sum",
              width: "130",
            },
          ];
        } else if (this.selectedLang == "ENG-VIE") {
          this.itemInfoHeader = [
            {
              dataField: "LOC_ID",
              caption: this.$t("loc_id"),
              allowEditing: true,
              width: "100",
            },
            {
              dataField: "AC_CD",
              caption: this.$t("acc_code"),
              allowEditing: true,
              width: "50",
            },
            {
              dataField: "AC_NM",
              caption: this.$t("ac_nm"),
              allowEditing: true,
              width: "220",
            },
            {
              dataField: "AC_LNM",
              caption: this.$t("ac_lnm"),
              allowEditing: true,
              width: "220",
            },
            {
              dataField: "ST_CODE",
              caption: this.$t("st_code"),
              allowEditing: true,
              width: "50",
            },
            {
              dataField: "ST_NAME",
              caption: this.$t("st_name"),
              allowEditing: true,
              width: "220",
            },
            {
              dataField: "ST_LNAME",
              caption: this.$t("st_lname"),
              allowEditing: true,
              width: "220",
            },
            {
              dataField: "DR_AMOUNT",
              caption: this.$t("dr_amt"),
              allowEditing: true,
              dataType: "number",
              formatFloat: 0,
              summaryType: "sum",
              width: "130",
            },
            {
              dataField: "CR_AMOUNT",
              caption: this.$t("dr_amt"),
              allowEditing: true,
              dataType: "number",
              formatFloat: 0,
              summaryType: "sum",
              width: "130",
            },
          ];
        } else if (this.selectedLang == "ENG-KOR") {
          this.itemInfoHeader = [
           {
              dataField: "LOC_ID",
              caption: this.$t("loc_id"),
              allowEditing: true,
              width: "100",
            },
           {
              dataField: "AC_CD",
              caption: this.$t("acc_code"),
              allowEditing: true,
              width: "50",
            },
            {
              dataField: "AC_NM",
              caption: this.$t("ac_nm"),
              allowEditing: true,
              width: "220",
            },
            {
              dataField: "AC_KNM",
              caption: this.$t("ac_knm"),
              allowEditing: true,
              width: "220",
            },
            {
              dataField: "ST_CODE",
              caption: this.$t("st_code"),
              allowEditing: true,
              width: "50",
            },
            {
              dataField: "ST_NAME",
              caption: this.$t("st_name"),
              allowEditing: true,
              width: "220",
            },
            {
              dataField: "ST_KNAME",
              caption: this.$t("st_kname"),
              allowEditing: true,
              width: "220",
            },
            {
              dataField: "DR_AMOUNT",
              caption: this.$t("dr_amt"),
              allowEditing: true,
              dataType: "number",
              formatFloat: 0,
              summaryType: "sum",
              width: "130",
            },
            {
              dataField: "CR_AMOUNT",
              caption: this.$t("cr_amt"),
              allowEditing: true,
              dataType: "number",
              formatFloat: 0,
              summaryType: "sum",
              width: "130",
            },
          ];
        } else if (this.selectedLang == "KOR-VIE") {
          this.itemInfoHeader = [
            {
              dataField: "LOC_ID",
              caption: this.$t("loc_id"),
              allowEditing: true,
              width: "100",
            },
            {
              dataField: "AC_CD",
              caption: this.$t("acc_code"),
              allowEditing: true,
              width: "50",
            },
            {
              dataField: "AC_KNM",
              caption: this.$t("ac_knm"),
              allowEditing: true,
              width: "220",
            },
            {
              dataField: "AC_LNM",
              caption: this.$t("ac_nm"),
              allowEditing: true,
              width: "220",
            },
            {
              dataField: "ST_CODE",
              caption: this.$t("st_code"),
              allowEditing: true,
              width: "50",
            },
            {
              dataField: "ST_KNAME",
              caption: this.$t("st_kname"),
              allowEditing: true,
              width: "220",
            },
            {
              dataField: "ST_LNAME",
              caption: this.$t("st_lname"),
              allowEditing: true,
              width: "220",
            },
            {
              dataField: "DR_AMOUNT",
              caption: this.$t("dr_amt"),
              allowEditing: true,
              dataType: "number",
              formatFloat: 0,
              summaryType: "sum",
              width: "130",
            },
            {
              dataField: "CR_AMOUNT",
              caption: this.$t("cr_amt"),
              allowEditing: true,
              dataType: "number",
              formatFloat: 0,
              summaryType: "sum",
              width: "130",
            },
          ];
        } else if (this.selectedLang == "ENG-VIE-KOR") {
          this.itemInfoHeader = [
            {
              dataField: "LOC_ID",
              caption: this.$t("loc_id"),
              allowEditing: true,
              width: "100",
            },
            {
              dataField: "AC_CD",
              caption: this.$t("acc_code"),
              allowEditing: true,
              width: "50",
            },
            {
              dataField: "AC_NM",
              caption: this.$t("ac_nm"),
              allowEditing: true,
              width: "220",
            },
            {
              dataField: "AC_LNM",
              caption: this.$t("ac_nm"),
              allowEditing: true,
              width: "220",
            },
            {
              dataField: "AC_KNM",
              caption: this.$t("ac_knm"),
              allowEditing: true,
              width: "220",
            },
            {
              dataField: "ST_CODE",
              caption: this.$t("st_code"),
              allowEditing: true,
              width: "50",
            },
            {
              dataField: "ST_NAME",
              caption: this.$t("st_name"),
              allowEditing: true,
              width: "220",
            },
            {
              dataField: "ST_LNAME",
              caption: this.$t("st_lname"),
              allowEditing: true,
              width: "220",
            },
            {
              dataField: "ST_KNAME",
              caption: this.$t("st_kname"),
              allowEditing: true,
              width: "220",
            },
            {
              dataField: "DR_AMOUNT",
              caption: this.$t("dr_amt"),
              allowEditing: true,
              dataType: "number",
              formatFloat: 0,
              summaryType: "sum",
              width: "130",
            },
            {
              dataField: "CR_AMOUNT",
              caption: this.$t("cr_amt"),
              allowEditing: true,
              dataType: "number",
              formatFloat: 0,
              summaryType: "sum",
              width: "130",
            },
          ];
        }
      } else if (this.lstOption == "1") {
        this.itemInfoHeader = [
          {
            dataField: "STVAS_CODE",
            caption: this.$t("stvas_code"),
            allowEditing: true,
            width: "50",
          },
          {
            dataField: "STVAS_NM",
            caption: this.$t("stvas_nm"),
            allowEditing: true,
            width: "220",
          },
          {
            dataField: "DR_AMOUNT",
            caption: this.$t("dr_amt"),
            allowEditing: true,
            dataType: "number",
            formatFloat: 0,
            summaryType: "sum",
            width: "130",
          },
          {
            dataField: "CR_AMOUNT",
            caption: this.$t("cr_amt"),
            allowEditing: true,
            dataType: "number",
            formatFloat: 0,
            summaryType: "sum",
            width: "130",
          },
        ];
      } else if (this.lstOption == "2") {
        this.itemInfoHeader = [
          {
            dataField: "SUB_CODE",
            caption: this.$t("sub_code"),
            allowEditing: true,
            width: "100",
          },
          {
            dataField: "SUB_NM",
            caption: this.$t("sub_nm"),
            allowEditing: true,
            width: "220",
          },
          {
            dataField: "DR_AMOUNT",
            caption: this.$t("dr_amt"),
            allowEditing: true,
            dataType: "number",
            formatFloat: 0,
            summaryType: "sum",
            width: "130",
          },
          {
            dataField: "CR_AMOUNT",
            caption: this.$t("cr_amt"),
            allowEditing: true,
            dataType: "number",
            formatFloat: 0,
            summaryType: "sum",
            width: "130",
          },
        ];
      } else if (this.lstOption == "3") {
        this.itemInfoHeader = [
          {
            dataField: "M_CODE",
            caption: this.$t("m_code"),
            allowEditing: true,
            width: "100",
          },
          {
            dataField: "M_NAME",
            caption: this.$t("m_name"),
            allowEditing: true,
            width: "220",
          },
          {
            dataField: "DR_AMOUNT",
            caption: this.$t("dr_amt"),
            allowEditing: true,
            dataType: "number",
            formatFloat: 0,
            summaryType: "sum",
            width: "130",
          },
          {
            dataField: "CR_AMOUNT",
            caption: this.$t("cr_amt"),
            allowEditing: true,
            dataType: "number",
            formatFloat: 0,
            summaryType: "sum",
            width: "130",
          },
        ];
      } else if (this.lstOption == "4") {
        this.itemInfoHeader = [
          {
            dataField: "STVAS_CODE",
            caption: this.$t("stvas_code"),
            allowEditing: true,
            width: "100",
          },
          {
            dataField: "STVAS_NM",
            caption: this.$t("stvas_nm"),
            allowEditing: true,
            width: "200",
          },
          {
            dataField: "SUB_CODE",
            caption: this.$t("sub_code"),
            allowEditing: true,
            width: "100",
          },
          {
            dataField: "SUB_NM",
            caption: this.$t("sub_nm"),
            allowEditing: true,
            width: "200",
          },
          {
            dataField: "M_CODE",
            caption: this.$t("m_code"),
            allowEditing: true,
            width: "100",
          },
          {
            dataField: "M_NAME",
            caption: this.$t("m_name"),
            allowEditing: true,
            width: "200",
          },
          {
            dataField: "DR_AMOUNT",
            caption: this.$t("dr_amt"),
            allowEditing: true,
            dataType: "number",
            formatFloat: 0,
            summaryType: "sum",
            width: "130",
          },
          {
            dataField: "CR_AMOUNT",
            caption: this.$t("cr_amt"),
            allowEditing: true,
            dataType: "number",
            formatFloat: 0,
            summaryType: "sum",
            width: "130",
          },
        ];
      } else {
        this.itemInfoHeader = [
          {
            dataField: "AC_CD",
            caption: this.$t("acc_code"),
            allowEditing: true,
            width: "50",
          },
          {
            dataField: "AC_LNM",
            caption: this.$t("acc_lnm"),
            allowEditing: true,
            width: "220",
          },
          {
            dataField: "AC_NM",
            caption: this.$t("acc_nm"),
            allowEditing: true,
            width: "220",
          },
          {
            dataField: "AC_KNM",
            caption: this.$t("acc_knm"),
            allowEditing: true,
            width: "220",
          },
          {
            dataField: "DR_AMOUNT",
            caption: this.$t("dr_amt"),
            allowEditing: true,
            dataType: "number",
            formatFloat: 0,
            summaryType: "sum",
            width: "130",
          },
          {
            dataField: "CR_AMOUNT",
            caption: this.$t("cr_amt"),
            allowEditing: true,
            dataType: "number",
            formatFloat: 0,
            summaryType: "sum",
            width: "130",
          },
        ];
      }

        if (this.selectedLang == "ENG") {
        this.itemHeader_Popup  = [
                {
                  dataField: 'OPERATOR_',
                  caption: this.$t('operator'),
                },
                {
                  dataField: 'PK',
                  caption: this.$t('seq'),
                  allowEditing: true,
                },
                {
                  dataField: 'TR_DATE',
                  caption: this.$t('date'),
                  allowEditing: true,
                },
                {
                  dataField: 'AC_CD',
                  caption: this.$t('acc_code'),
                  allowEditing: true,
                },
                {
                  dataField: 'AC_NM',
                  caption: this.$t('acc_name'),
                  allowEditing: true,
                },
                {
                  dataField: 'ST_CODE',
                  caption: this.$t('st_code'),
                  allowEditing: true,
                },
                {
                  dataField: 'ST_NAME',
                  caption: this.$t('st_name'),
                  allowEditing: true,
                },
                {
                  dataField: 'TR_BOOKAMT',
                  caption: this.$t('book amount'),
                  dataType: 'number',
                  formatFloat: 2,
                  summaryType: 'sum',
                  // summaryTop:true
                },
                {
                  dataField: 'REMARK',
                  caption: this.$t('remark'),
                  allowEditing: true,
                },
                {
                  dataField: 'REMARK2',
                  caption: this.$t('remark2'),
                  allowEditing: false,
                },
                {
                  dataField: 'CRT_BY',
                  caption: this.$t('crt_by'),
                  allowEditing: false,
                },
              ];
      } else if (this.selectedLang == "VIE") {
        this.itemHeader_Popup  = [
                {
                  dataField: 'OPERATOR_',
                  caption: this.$t('operator'),
                },
                {
                  dataField: 'PK',
                  caption: this.$t('seq'),
                  allowEditing: true,
                },
                {
                  dataField: 'TR_DATE',
                  caption: this.$t('date'),
                  allowEditing: true,
                },
                {
                  dataField: 'AC_CD',
                  caption: this.$t('acc_code'),
                  allowEditing: true,
                },
                {
                  dataField: 'AC_LNM',
                  caption: this.$t('acc_lnm'),
                  allowEditing: true,
                },
                {
                  dataField: 'ST_CODE',
                  caption: this.$t('st_lname'),
                  allowEditing: true,
                },
                {
                  dataField: 'ST_LNAME',
                  caption: this.$t('st_name'),
                  allowEditing: true,
                },
                {
                  dataField: 'TR_BOOKAMT',
                  caption: this.$t('book amount'),
                  dataType: 'number',
                  formatFloat: 2,
                  summaryType: 'sum',
                  // summaryTop:true
                },
                {
                  dataField: 'REMARK',
                  caption: this.$t('remark'),
                  allowEditing: true,
                },
                {
                  dataField: 'REMARK2',
                  caption: this.$t('remark2'),
                  allowEditing: false,
                },
                {
                  dataField: 'CRT_BY',
                  caption: this.$t('crt_by'),
                  allowEditing: false,
                },
              ];
      } else if (this.selectedLang == "KOR") {
        this.itemHeader_Popup  = [
                {
                  dataField: 'OPERATOR_',
                  caption: this.$t('operator'),
                },
                {
                  dataField: 'PK',
                  caption: this.$t('seq'),
                  allowEditing: true,
                },
                {
                  dataField: 'TR_DATE',
                  caption: this.$t('date'),
                  allowEditing: true,
                },
                {
                  dataField: 'AC_CD',
                  caption: this.$t('acc_code'),
                  allowEditing: true,
                },
                {
                  dataField: 'AC_KNM',
                  caption: this.$t('acc_knm'),
                  allowEditing: true,
                },
                {
                  dataField: 'ST_CODE',
                  caption: this.$t('st_code'),
                  allowEditing: true,
                },
                {
                  dataField: 'ST_KNAME',
                  caption: this.$t('st_kname'),
                  allowEditing: true,
                },
                {
                  dataField: 'TR_BOOKAMT',
                  caption: this.$t('book amount'),
                  dataType: 'number',
                  formatFloat: 2,
                  summaryType: 'sum',
                  // summaryTop:true
                },
                {
                  dataField: 'REMARK',
                  caption: this.$t('remark'),
                  allowEditing: true,
                },
                {
                  dataField: 'REMARK2',
                  caption: this.$t('remark2'),
                  allowEditing: false,
                },
                {
                  dataField: 'CRT_BY',
                  caption: this.$t('crt_by'),
                  allowEditing: false,
                },
              ];
      } else if (this.selectedLang == "KOR-VIE") {
        this.itemHeader_Popup  = [
                {
                  dataField: 'OPERATOR_',
                  caption: this.$t('operator'),
                },
                {
                  dataField: 'PK',
                  caption: this.$t('seq'),
                  allowEditing: true,
                },
                {
                  dataField: 'TR_DATE',
                  caption: this.$t('date'),
                  allowEditing: true,
                },
                {
                  dataField: 'AC_CD',
                  caption: this.$t('acc_code'),
                  allowEditing: true,
                },
                
                {
                  dataField: 'AC_KNM',
                  caption: this.$t('acc_kname'),
                  allowEditing: true,
                },
                {
                  dataField: 'AC_LNM',
                  caption: this.$t('acc_lname'),
                  allowEditing: true,
                },
                {
                  dataField: 'ST_CODE',
                  caption: this.$t('st_code'),
                  allowEditing: true,
                },
                {
                  dataField: 'ST_KNAME',
                  caption: this.$t('st_kname'),
                  allowEditing: true,
                },
                {
                  dataField: 'ST_LNAME',
                  caption: this.$t('st_lname'),
                  allowEditing: true,
                },
                {
                  dataField: 'TR_BOOKAMT',
                  caption: this.$t('book amount'),
                  dataType: 'number',
                  formatFloat: 2,
                  summaryType: 'sum',
                  // summaryTop:true
                },
                {
                  dataField: 'REMARK',
                  caption: this.$t('remark'),
                  allowEditing: true,
                },
                {
                  dataField: 'REMARK2',
                  caption: this.$t('remark2'),
                  allowEditing: false,
                },
                {
                  dataField: 'CRT_BY',
                  caption: this.$t('crt_by'),
                  allowEditing: false,
                },
              ];
      } else if (this.selectedLang == "ENG-VIE") {
       this.itemHeader_Popup  = [
                {
                  dataField: 'OPERATOR_',
                  caption: this.$t('operator'),
                },
                {
                  dataField: 'PK',
                  caption: this.$t('seq'),
                  allowEditing: true,
                },
                {
                  dataField: 'TR_DATE',
                  caption: this.$t('date'),
                  allowEditing: true,
                },
                {
                  dataField: 'AC_CD',
                  caption: this.$t('acc_code'),
                  allowEditing: true,
                },
                {
                  dataField: 'AC_NM',
                  caption: this.$t('acc_name'),
                  allowEditing: true,
                },
                {
                  dataField: 'AC_LNM',
                  caption: this.$t('acc_lname'),
                  allowEditing: true,
                },
                {
                  dataField: 'ST_CODE',
                  caption: this.$t('st_code'),
                  allowEditing: true,
                },
                {
                  dataField: 'ST_NAME',
                  caption: this.$t('st_name'),
                  allowEditing: true,
                },
                {
                  dataField: 'ST_LNAME',
                  caption: this.$t('st_lname'),
                  allowEditing: true,
                },
                {
                  dataField: 'TR_BOOKAMT',
                  caption: this.$t('book amount'),
                  dataType: 'number',
                  formatFloat: 2,
                  summaryType: 'sum',
                  // summaryTop:true
                },
                {
                  dataField: 'REMARK',
                  caption: this.$t('remark'),
                  allowEditing: true,
                },
                {
                  dataField: 'REMARK2',
                  caption: this.$t('remark2'),
                  allowEditing: false,
                },
                {
                  dataField: 'CRT_BY',
                  caption: this.$t('crt_by'),
                  allowEditing: false,
                },
              ];
      } else if (this.selectedLang == "ENG-KOR") {
        this.itemHeader_Popup  = [
                {
                  dataField: 'OPERATOR_',
                  caption: this.$t('operator'),
                },
                {
                  dataField: 'PK',
                  caption: this.$t('seq'),
                  allowEditing: true,
                },
                {
                  dataField: 'TR_DATE',
                  caption: this.$t('date'),
                  allowEditing: true,
                },
                {
                  dataField: 'AC_CD',
                  caption: this.$t('acc_code'),
                  allowEditing: true,
                },
                {
                  dataField: 'AC_NM',
                  caption: this.$t('acc_name'),
                  allowEditing: true,
                },
                {
                  dataField: 'AC_KNM',
                  caption: this.$t('acc_kname'),
                  allowEditing: true,
                },
                {
                  dataField: 'ST_CODE',
                  caption: this.$t('st_code'),
                  allowEditing: true,
                },
                {
                  dataField: 'ST_NAME',
                  caption: this.$t('st_name'),
                  allowEditing: true,
                },
                {
                  dataField: 'ST_KNAME',
                  caption: this.$t('st_Kname'),
                  allowEditing: true,
                },
                {
                  dataField: 'TR_BOOKAMT',
                  caption: this.$t('book amount'),
                  dataType: 'number',
                  formatFloat: 2,
                  summaryType: 'sum',
                  // summaryTop:true
                },
                {
                  dataField: 'REMARK',
                  caption: this.$t('remark'),
                  allowEditing: true,
                },
                {
                  dataField: 'REMARK2',
                  caption: this.$t('remark2'),
                  allowEditing: false,
                },
                {
                  dataField: 'CRT_BY',
                  caption: this.$t('crt_by'),
                  allowEditing: false,
                },
              ];
      } else if (this.selectedLang == "ENG-VIE-KOR") {
        this.itemHeader_Popup  = [
                {
                  dataField: 'OPERATOR_',
                  caption: this.$t('operator'),
                },
                {
                  dataField: 'PK',
                  caption: this.$t('seq'),
                  allowEditing: true,
                },
                {
                  dataField: 'TR_DATE',
                  caption: this.$t('date'),
                  allowEditing: true,
                },
                {
                  dataField: 'AC_CD',
                  caption: this.$t('acc_code'),
                  allowEditing: true,
                },
                {
                  dataField: 'AC_NM',
                  caption: this.$t('acc_name'),
                  allowEditing: true,
                },
                {
                  dataField: 'AC_LNM',
                  caption: this.$t('acc_lname'),
                  allowEditing: true,
                },
                {
                  dataField: 'AC_KNM',
                  caption: this.$t('acc_kname'),
                  allowEditing: true,
                },
                {
                  dataField: 'ST_CODE',
                  caption: this.$t('st_code'),
                  allowEditing: true,
                },
                {
                  dataField: 'ST_NAME',
                  caption: this.$t('st_name'),
                  allowEditing: true,
                },
                {
                  dataField: 'ST_LNAME',
                  caption: this.$t('st_lname'),
                  allowEditing: true,
                },
                {
                  dataField: 'ST_KNAME',
                  caption: this.$t('st_kname'),
                  allowEditing: true,
                },
                {
                  dataField: 'TR_BOOKAMT',
                  caption: this.$t('book amount'),
                  dataType: 'number',
                  formatFloat: 2,
                  summaryType: 'sum',
                  // summaryTop:true
                },
                {
                  dataField: 'REMARK',
                  caption: this.$t('remark'),
                  allowEditing: true,
                },
                {
                  dataField: 'REMARK2',
                  caption: this.$t('remark2'),
                  allowEditing: false,
                },
                {
                  dataField: 'CRT_BY',
                  caption: this.$t('crt_by'),
                  allowEditing: false,
                },
              ];
      }

      
    },
    changeOption() {
      this.headersDailyAgg();
    },

    customizeText2({ value }) {
      return `${this._formatNumber(value, 0)}`;
    },
    selectInquiryRow({ rowType, data }) {
      if(rowType === "data") {
        console.log(data);
        this.currentSeq = data.PK;
        this.bizPlace = [ { PK : data.TCO_BUSPLACE_PK }  ] ;
        //this.seqArray = this.grid_pop_detail.map(x => x.PK)
        this.$refs.accountSlipDialog.dialogIsShow = true
      }
    },
    async openAccDialog(code) {
      switch (code) {
        case "A":
          this.storeProcedure = "ac_sel_acct_popup_6045026";
          this.$refs.accountDialog.dialogIsShow = true;
          break;
        case "S":
          this.storeProcedure = "AC_SEL_ACCT_POPUP_6015018";
          this.$refs.accountDialog1.dialogIsShow = true;
          break;

        case "M":
          this.storeProcedure = "AC_SEL_ACCT_POPUP_6015018_4";
          this.$refs.accountDialog2.dialogIsShow = true;
          break;
      }
    },
    getAccCodeItem(item) {
      this.txtAccountPK = item.PK;
      this.txtAccountCode = item.AC_CD;
      this.txtAccountName = item.AC_CD + "-" + item.AC_NM;
    },
    getSTAccountCode(item) {
      this.txtSTPK = item.PK;
      this.txtSTCode = item.AC_CD;
      this.txtSTName = item.AC_CD + "-" + item.AC_NM;
    },
    //txtAccountName(val){
    //  this.txtAccountCode = val;
    //},
    async onPrint() {
      const cbo_ReportExcel = await this._getCommonCode(
        "ACRPT01",
        this.selectedCompany
      );
      var company_info = this.companyList.find(
        (x) => x.PK == this.selectedCompany
      );
      var report_info = cbo_ReportExcel.find((x) => x.CODE == "6030060");
      if (
        report_info.VAL1 == "" ||
        report_info.VAL1 == "null" ||
        report_info.VAL1 == null ||
        report_info.VAL1 == undefined
      ) {
        var MSG_ERR = "pls_register_report_id_with_comoncode_acrpt01";
        this.$refs.alertDialog.showAlert("error", "Error", this.$t(MSG_ERR));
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
          P_FR_DATE: this.proposeFrom,
          P_FR_TO: this.proposeTo,
          P_STATUS: this.slipStatus,
          P_LANG: this.selectedLang,
        },
      ];
      var file_nm =
        report_info.VAL1 +
        "_" +
        report_info.VAL3 +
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
