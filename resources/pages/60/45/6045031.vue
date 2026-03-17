<template>
  <v-container fluid class="px-0 pt-0">
    <v-row>
      <v-col cols="12">
        <v-card>
          <v-container fluid class="pt-0">
            <v-row dense>
              <v-col cols="4">
                <BaseSelect outlined :label="$t('company')" v-model="selectedCompany" :lstData="companyList" item-text="TEXT" item-value="PK" @change="onChangeCompany"/>
              </v-col>
              <v-col cols="4">
                <v-row dense align="center" justify="space-between">
                  <v-col md="8" cols="12">
                    <BaseSelect outlined :label="$t('biz_place')" v-model="lstBizPlace" :lstData="bizPlaceList" item-text="TEXT" item-value="PK"/>
                  </v-col>
                  <v-col md="4" cols="12">
                    <BaseSelect outlined :label="$t('status')" v-model="selectedStatus" :lstData="statusList" item-text="NAME" item-value="CODE"/>
                    </v-col>
                </v-row>
              </v-col>
              <v-col cols="1">
                  <BaseSelect outlined :label="$t('level')" v-model="selectedLevel" :lstData="levelList" item-text="NAME" item-value="CODE"/>
              </v-col>
              <v-col cols="3">
                 <v-row dense>
                    <v-col md="7" cols="12">
                      <BaseSelect outlined :label="$t('account_grp')" v-model="selectedAcntGroup" :lstData="acntGroupList" item-text="NAME" item-value="CODE"/>
                    </v-col>
                    <v-col md="5" cols="12">
                      <div class="d-flex">
                          <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="search" />
                          <BaseButton icon_type="excel" :btn_text="$t('excel')" :disabled="isProcessing" @onclick="On_Print" />
                      </div>               
                    </v-col>
                  </v-row>
              </v-col>
            </v-row>
            <v-row dense>
              <v-col cols="4" class="pb-2">
                <BaseInput outlined :label="$t('account_code')" :placeholder="$t('doubleclick_to_get_data')" v-model="txtAccountName" @dblClick="openAccountDialog" @keyPressEnter="search">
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
                <BaseSelect outlined :label="$t('amt_type')" v-model="selectedAmtType" :lstData="amtTypeList" item-text="NAME" item-value="CODE"/>
              </v-col>
              <v-col cols="2">
                  <BaseSelect outlined :label="$t('account_type')" v-model="selectedAccountType" :lstData="accountTypeList" item-text="TEXT" item-value="PK"/>
              </v-col>
              <v-col cols="3" class="pr-10">
                <BaseSelect outlined :label="$t('language')" v-model="selectedLanguage" :lstData="languageList" item-text="NAME" item-value="CODE"/>
              </v-col>
            </v-row>
            <v-row dense >
              <v-col cols="1">
                 <BaseDatePicker outlined :label="$t('month')" v-model="month" month default/>
                <!-- <datePicker
                  outlined
                  :label="$t('month')"
                  :type="'month'"
                  @returnValue="month = $event"
                ></datePicker> -->
              </v-col>
              <v-col cols="3">
                <v-row align="center" justify="space-between" no-gutters>
                     <v-col md="6">
                      <BaseDatePicker outlined :label="$t('from')" v-model="from_date" start/>
                      </v-col>
                    <v-col md="6" class="pl-2">
                      <BaseDatePicker outlined default :label="$t('to')" v-model="to_date"/>
                    </v-col>
                  </v-row>
              </v-col>
              <v-col cols="2">
                <BaseSelect outlined :label="$t('convert_ccy')" v-model="selectedConvertCCY" :lstData="convertCCYList" item-text="CODE" item-value="CODE"/>
              </v-col>
              <v-col cols="1">
                <BaseInput outlined :label="$t('book_ccy')" v-model="txtBookCCY"/>
              </v-col>
              <v-col cols="1">
                <BaseInput outlined :label="$t('book_exrate')" v-model="txtBookExRate"/>
              </v-col>
              <v-col cols="1">
                <BaseInput outlined :label="$t('exchange_rate')" v-model="txtConvertExRate" @keyPressEnter="search"/>
              </v-col>
              <v-col cols="2" class="pr-10">
                 <BaseInput outlined :label="$t('divide_unit')" v-model="txtDivideUnit" @keyPressEnter="search"/>
              </v-col>
            </v-row>
            <!-- Table -->
            <v-row align="center" justify="center">
              <v-col cols="12" class="py-0">
                <v-card tile v-resize="onResize">
                   <DataGridView
                    ref="grdData"
                    :header="grdHeader"
                    sel_procedure="ac_sel_6045031_detail"
                    select_mode="Multiple"
                    :auto_load="false"
                    :filter_paras="[
                      this.selectedCompany,
                      this.selectedLanguage,
                      this.from_date,
                      this.to_date,
                      this.selectedStatus,
                      this.selectedLevel, 
                      this.selectedAccountType,
                      this.txtAccountCode,
                      this.selectedAcntGroup,
                      this.selectedConvertCCY,
                      this.txtConvertExRate,
                      this.txtBookExRate,
                      this.txtDivideUnit,
                      this.lstBizPlace
                    ]"
                    :is_allow_paste="false"
                    :max_height="limitHeight"
                    @cellDblClick="onRowDblClick"
                    @onRowPrepared="onRowPrepared"
                  />
                </v-card>
              </v-col>
            </v-row>
          </v-container>
        </v-card>
      </v-col>
    </v-row>   

    <account-dialog ref="accountDialog" @returnAccountInfo="mappingAccount" :acc_type="selectedAccountType"></account-dialog>
     <daily-sl-dialog ref="dailySlDialog" :companyPK="selectedCompany" :accountItem="accountItem" :fromDate="from_date" :toDate="to_date" :status="selectedStatus" ccy="" :bizPlace="lstBizPlace" ></daily-sl-dialog>
  </v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",

  components: {
    accountDialog: () => import("@/components/dialog/AccountDialog"),
    datePicker: () => import("@/components/control/DatePicker"),
    DailySlDialog: () => import("@/components/dialog/DailySlDialog")
  },
  data: () => ({
    selectedCompany: "",
    txtAccountCode: "",
    txtAccountName: "",
    companyList: [],
    selectedLevel: "%",
    selectedAcntGroup: "ALL",
    selectedStatus: "2", //confirm
    selectedAmtType: "2",
    selectedLanguage: "ENG",
    levelList: [],
    acntGroupList: [],
    languageList: [],
    txtDivideUnit: 1,
    multiSelectMode: true,
    dataList: [],
    txtConvertExRate: "",
    txtBookExRate: "",
    selectedConvertCCY: "",
    txtBookCCY: "",
    convertCCYList: [],
    defaultHeaders: [],
    from_date: "",
    to_date: "",
    month: "",
    selectedAccountType: "%",
    precision: 0,
    statusList:[],
    accountItem: {},  
    bizPlaceList:[],
    lstBizPlace:"",
  }),

  watch: {
       _language(val) {
      this.selectedLanguage = val
    },
    selectedLevel() {
      this.search();
    },
    selectedAcntGroup() {
      this.search();
    },
    selectedStatus() {
      this.search();
    },
    txtAccountName(val){
      this.txtAccountCode = val;
    },
    // to_date() {
    //   this.search();
    // },
    month(val) {
      if (val) {
        this.from_date = val + "01";
        this.to_date = val + this._maxDateOfMonth(val);
      }
    },
    selectedConvertCCY(val) {
      this.getExchangeRate(this.to_date, this.selectedCompany, val);
    },
  },
  async created() {
    this.selectedCompany = this.user.TCO_COMPANY_PK;
    const seft = this;
    this.getCompanyList();
    const commoncode = await this._getCommonCode2(
      ["ACAB0020", "EACBK020", "COAB0070", "ACAB0110", "ACBG0040"],
      this.selectedCompany
    );
    //this.levelList = commoncode[0];
    const result_levelList = await this._getCommonCode('ACAB0020', ''); 
    this.levelList = result_levelList;
    //this.acntGroupList = commoncode[1];
    const result_AcntGroup = await this._getCommonCode('EACBK020', ''); 
    this.acntGroupList = result_AcntGroup;

    //this.languageList = commoncode[2];
    //this.selectedLanguage = this.curLang.CODE;
    const result_Lang = await this._getCommonCode('COAB0070', ''); 
    this.languageList = result_Lang;
    this.selectedLanguage = this.curLang.CODE;

    //this.convertCCYList = commoncode[3];
    const result_convertCCYList = await this._getCommonCode('ACAB0110', ''); 
    this.convertCCYList = result_convertCCYList;
    const result = commoncode[4];
    result.forEach((e) => {
      if (e.DEF_YN == "Y") {
        seft.txtBookCCY = e.CODE;
        self.selectedConvertCCY = e.CODE;
        self.precision = e.VAL3;
      }
    });
    this.txtBookExRate = await this._getExchangeRate(
      this.to_date,
      this.selectedCompany,
      this.txtBookCCY
    );
    this.getExchangeRate(
      this.to_date,
      this.selectedCompany,
      this.selectedConvertCCY
    );

    this.selectedConvertCCY = self.selectedConvertCCY;
    const result_status = await this._getCommonCode('ACBG0010', '');  
    this.statusList =  [...result_status.filter(x => x.VAL1 == 'Y')]; 

    const dso_bizplace_list = {
                        type: 'list',
                        selpro: 'SYS_SEL_BIZ_PLACE_V2',
                        para: [this.selectedCompany, this.user.PK]
                          }
    this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
    if(this.bizPlaceList.length > 0)
    {
      this.lstBizPlace = this.bizPlaceList[0].PK;
    }
  },
  computed: {
    limitHeight() {
      return this.windowHeight - 300;
    },
    amtTypeList() {
      return [
        { CODE: "1", NAME: this.$t("transaction") },
        { CODE: "2", NAME: this.$t("book") },
        { CODE: "3", NAME: this.$t("trans_book") },
      ];
    },
   /* statusList() {
      return [
        { CODE: "0", NAME: this.$t("approved") },
        { CODE: "2", NAME: this.$t("confirmed") },
      ];
    },*/
    accountTypeList() {
      return [
        { PK: "Y", TEXT: this.$t("posting") },
        { PK: "N", TEXT: this.$t("summary") },
        { PK: "%", TEXT: this.$t("select_all", "common") },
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
            dataField: "AC_CD",
            caption: this.$t("account_code"),
            width: "100",
          },
          {
            dataField: "AC_NM",
            caption: this.$t("account_name"),
            width: "100",
          },
        ];
      } else if (this.selectedLanguage == "VIE") {
        head1 = [
          {
            dataField: "AC_CD",
            caption: this.$t("account_code"),
            width: "100",
          },
          {
            dataField: "AC_LNM",
            caption: this.$t("account_name_local"),
            width: "200",
          },
        ];
      } else if (this.selectedLanguage == "KOR") {
        head1 = [
          {
            dataField: "AC_CD",
            caption: this.$t("account_code"),
            width: "100",
          },
          {
            dataField: "AC_FNM",
            caption: this.$t("account_name_foreign"),
            width: "200",
          },
        ];
      } else if (this.selectedLanguage == "ENG-VIE") {
        head1 = [
          {
            dataField: "AC_CD",
            caption: this.$t("account_code"),
            width: "100",
          },
          {
            dataField: "AC_NM",
            caption: this.$t("account_name_foreign"),
            width: "200",
          },
          {
            dataField: "AC_LNM",
            caption: this.$t("account_name_local"),
            width: "200",
          },
        ];
      } else if (this.selectedLanguage == "ENG-KOR") {
        head1 = [
          {
            dataField: "AC_CD",
            caption: this.$t("account_code"),
            width: "100",
          },
          {
            dataField: "AC_NM",
            caption: this.$t("account_name_foreign"),
            width: "200",
          },
          {
            dataField: "AC_FNM",
            caption: this.$t("account_name_foreign"),
            width: "200",
          },
        ];
      } else if (this.selectedLanguage == "KOR-VIE") {
        head1 = [
          {
            dataField: "AC_CD",
            caption: this.$t("account_code"),
            width: "100",
          },
          {
            dataField: "AC_FNM",
            caption: this.$t("account_name_foreign"),
            width: "200",
          },
          {
            dataField: "AC_LNM",
            caption: this.$t("account_name_local"),
            width: "200",
          },
        ];
      } else if (this.selectedLanguage == "ENG-VIE-KOR") {
        head1 = [
          {
            dataField: "AC_CD",
            caption: this.$t("account_code"),
            width: "100",
          },
          {
            dataField: "AC_NM",
            caption: this.$t("account_name_foreign"),
            width: "200",
          },
          {
            dataField: "AC_LNM",
            caption: this.$t("account_name_local"),
            width: "200",
          },
          {
            dataField: "AC_FNM",
            caption: this.$t("account_name_foreign"),
            width: "200",
          },
        ];
      }
      const head2 = [
        {
          dataField: "OPEN_DR",
          caption: this.$t("open_dr"),
          dataType: 'number', 
          formatFloat: 0,  
          summaryType:'sum',
        },
        {
          dataField: "OPEN_CR",
          caption: this.$t("open_cr"),
          dataType: 'number', 
          formatFloat: 0,  
          summaryType:'sum',
        },
        {
          dataField: "DR_SUM",
          caption: this.$t("dr_sum"),
          dataType: 'number', 
          formatFloat: 0,  
          summaryType:'sum',
        },
        {
          dataField: "CR_SUM",
          caption: this.$t("cr_sum"),
          dataType: 'number', 
          formatFloat: 0,  
          summaryType:'sum',
        },
        {
          dataField: "END_DR",
          caption: this.$t("end_dr"),
          dataType: 'number', 
          formatFloat: 0,  
          summaryType:'sum',
        },
        {
          dataField: "END_CR",
          caption: this.$t("end_cr"),
          dataType: 'number', 
          formatFloat: 0,  
          summaryType:'sum',
        }
      ];

      return head1.concat(head2);
    },
  },

  methods: {
    async getExchangeRate(p_date, p_tco_company_pk, p_ccy) {
      this.txtConvertExRate = await this._getExchangeRate(
        p_date,
        p_tco_company_pk,
        p_ccy
      );
    },
    onRowPrepared(e) {
      if (e.rowType == "data") {
        e.rowElement.style.backgroundColor = e.data.COLOR_CD;
      }
    },
    openAccountDialog() {
      this.$refs.accountDialog.dialogIsShow = true;
    },
    mappingAccount(item) {
      this.txtAccountCode = item.AC_CD;
      this.txtAccountName = item.AC_CD + ' - ' + item.AC_NM;
    },
    onClearACC() {
        this.txtAccountCode = '';
        this.txtAccountName = '';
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
      this.$refs.grdData.loadData();
      // const dso = {
      //   type: "grid",
      //   selpro: "ac_sel_6045030_detail",
      //   para: [
      //     this.selectedCompany,
      //     this.selectedLanguage,
      //     this.from_date,
      //     this.to_date,
      //     this.selectedStatus,
      //     this.selectedLevel,
      //     this.selectedAccountType,
      //     this.txtAccountCode,
      //     this.selectedAcntGroup,
      //     this.selectedConvertCCY,
      //     this.txtConvertExRate,
      //     this.txtBookExRate,
      //     this.txtDivideUnit,
      //   ],
      // };
      // const result = await this._dsoCall(dso, "select", false);
      // if (result) {
      //   this.$refs.grdData.instance.clearSorting();
      //   this.dataList = result;
      // } else {
      //   this.dataList = [];
      // }
    },
    async onChangeCompany()
    {
      this.bizPlaceList = [];
      const dso_bizplace_list = {
                        type: 'list',
                        selpro: 'SYS_SEL_BIZ_PLACE_v2',
                        para: [this.selectedCompany, this.user.PK]
                          }
      this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
      if(this.bizPlaceList.length > 0)
      {
        this.lstBizPlace = this.bizPlaceList[0].PK;
      }
    },
     onRowDblClick({ rowType, data }) {
      if(rowType === "data") {
        this.accountItem = { PK: data.TAC_ABACCTCODE_PK, CODE: data.AC_CD, NAME: data.AC_NM  }
        this.$refs.dailySlDialog.dialogIsShow = true
      }
    },
    async On_Print()
    {   
        var company_info       = this.companyList.find(x => x.PK == this.selectedCompany);
        const cbo_ReportExcel =  await this._getCommonCode("ACRPT01", '');   
        var report_info       = cbo_ReportExcel.find(x => x.CODE == "6045031");
        var param = 
        [{P_RPT_ID: report_info.VAL1, P_RPT_URL: report_info.VAL2, P_RPT_FILE: report_info.VAL3, 
          P_COMP_ID: company_info.PARTNER_ID, P_COMP_NM: company_info.TEXT, P_COMP_TAX: company_info.TAX_CODE, P_COMP_ADD: company_info.ADDR1, 
          P_COMPANY: this.selectedCompany, P_LANG   : this.selectedLanguage, P_FR_DT  : this.from_date, P_TO_DT  : this.to_date, P_STATUS : this.selectedStatus,
          P_LEVEL  : this.selectedLevel, P_POSSUM : this.selectedAccountType, P_ACCD   : this.txtAccountCode, P_ACGROUP: this.selectedAcntGroup,
          P_CCY    : this.selectedConvertCCY, P_EX_RATE: this.txtConvertExRate, P_BK_RATE: this.txtBookExRate, P_UNIT   : this.txtDivideUnit, P_TCO_BUSPLACE_PK : this.lstBizPlace
        }];
        var file_nm = report_info.VAL1+"_"+this.user.USER_ID+".xlsx";
        var url_path = "/report/"+  report_info.VAL1 + "/" + report_info.VAL3;
          try 
          {  
            const result = await this.$axios.$get(url_path, { responseType : "blob", params: {para: param}});  
            if (result) 
            {    
                this._ExcelSaveAs(result, file_nm); 
            }
            else 
            { 
                this.showNotification( "danger", this.$t("fail_to_export_report"), "", 4000 );
            }
        }  
        catch (e) 
        { 
            this.showNotification("danger", e.message, "", 4000);
        }
    }
  },
};
</script>
