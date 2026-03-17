<template>
  <v-container fluid class="px-0 pt-0">
    <v-row>
      <v-col cols="12">
        <v-card>
          <v-container fluid class="pt-0">
            <v-row dense>
              <v-col cols="3">
                <v-select
                  dense
                  outlined
                  hide-details
                  item-value="PK"
                  item-text="TEXT"
                  :label="$t('company')"
                  :items="companyList"
                  v-model="selectedCompany"
                  @change="onChangeCompany()"
                ></v-select>
              </v-col>
              <v-col cols="3">
                <v-row align="center" justify="space-between" no-gutters>
                    <v-col md="7">
                      <v-select
                        dense
                        outlined
                        hide-details
                        item-value="CODE"
                        item-text="NAME"
                        :label="$t('status')"
                        :items="statusList"
                        v-model="selectedStatus"
                      ></v-select>
                    </v-col>
                    <v-col md="5" class="pl-2">
                      <v-select
                        dense
                        outlined
                        hide-details
                        item-value="CODE"
                        item-text="NAME"
                        :label="$t('level')"
                        :items="levelList"
                        v-model="selectedLevel"
                      ></v-select>
                    </v-col>
                </v-row>
              </v-col>
              <v-col cols="3">
                <v-row align="center" justify="space-between" no-gutters>
                    <v-col md="6">
                      <v-select
                        dense
                        outlined
                        hide-details
                        item-value="CODE"
                        item-text="NAME"
                        :label="$t('amt_type')"
                        :items="amtTypeList"
                        v-model="selectedAmtType"
                      ></v-select>
                    </v-col>
                    <v-col md="6" class="pl-2">
                      <v-select
                        dense
                        outlined
                        hide-details
                        item-value="CODE"
                        item-text="NAME"
                        :label="$t('account_grp')"
                        :items="acntGroupList"
                        v-model="selectedAcntGroup"
                      ></v-select>
                    </v-col>
                </v-row>
              </v-col>
              <v-col cols="2">
                <v-select
                  dense
                  outlined
                  hide-details
                  item-value="CODE"
                  item-text="NAME"
                  :label="$t('language')"
                  :items="languageList"
                  v-model="selectedLanguage"
                ></v-select>
              </v-col>
              <v-col cols="1" class="text-right">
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
                      @click="On_Print"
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
              <v-col cols = "3">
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
              <v-col cols="3" class="pb-2">
                <v-text-field outlined dense hide-details :label="$t('account_code')" @dblclick="openAccountDialog('A')" :placeholder="$t('doubleclick_to_get_data')" v-model="txtAccountName" @keypress.enter="search">
                  <template v-slot:append>
                    <v-tooltip bottom>
                      <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" @click="openAccountDialog('A')">mdi-window-restore</v-icon>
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
                </v-text-field>
              </v-col>
              <v-col cols="3" class="pb-2">
                <v-text-field outlined dense hide-details :label="$t('sub_code')" @dblclick="openAccountDialog('S')" :placeholder="$t('doubleclick_to_get_data')" v-model="txtSubName" @keypress.enter="search">
                  <template v-slot:append>
                    <v-tooltip bottom>
                      <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" @click="openAccountDialog('S')">mdi-window-restore</v-icon>
                      </template>
                      <span>{{ $t('show_sub_code') }}</span>
                    </v-tooltip>
                    <v-tooltip bottom>
                      <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" @click="onClearSubCode">mdi-eraser</v-icon>
                      </template>
                      <span>{{ $t('reset') }}</span>
                    </v-tooltip>
                  </template>
                </v-text-field>
              </v-col>
              <v-col cols="3" class="pb-2">
                <v-text-field outlined dense hide-details :label="$t('m_code')" @dblclick="openAccountDialog('M')" :placeholder="$t('doubleclick_to_get_data')" v-model="txtMName" @keypress.enter="search">
                  <template v-slot:append>
                    <v-tooltip bottom>
                      <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" @click="openAccountDialog('M')">mdi-window-restore</v-icon>
                      </template>
                      <span>{{ $t('show_m_code') }}</span>
                    </v-tooltip>
                    <v-tooltip bottom>
                      <template v-slot:activator="{ on }">
                        <v-icon v-on="on" :color="currentTheme" @click="onClearMCode">mdi-eraser</v-icon>
                      </template>
                      <span>{{ $t('reset') }}</span>
                    </v-tooltip>
                  </template>
                </v-text-field>
              </v-col>
            </v-row>
            <v-row dense>
               <v-col cols="3">
                <v-row align="center" justify="space-between" no-gutters>
                     <v-col md="4">
                        <datePicker
                          outlined
                          :label="$t('month')"
                          :type="'month'"
                          @returnValue="month = $event"
                        ></datePicker>
                      </v-col>
                    <v-col md="8" class="pl-2">
                      <datePicker
                          outlined
                          :inputValue="from_date"
                          :label="$t('from')"
                          :defaultType="'startOfMonth'"
                          @returnValue="from_date = $event"
                      ></datePicker>
                    </v-col>
                  </v-row>
              </v-col>
              <v-col cols="3">
                <v-row align="center" justify="space-between" no-gutters>
                    <v-col md="6">
                      <datePicker
                        outlined
                        :inputValue="to_date"
                        :label="$t('to')"
                        :defaultType="'endOfMonth'"
                        @returnValue="to_date = $event"
                      ></datePicker>
                    </v-col>
                    <v-col md="6" class="pl-2">
                      <v-select
                        dense
                        outlined
                        hide-details
                        item-value="PK"
                        item-text="TEXT"
                        :label="$t('account_type')"
                        :items="accountTypeList"
                        v-model="selectedAccountType"
                      ></v-select>
                    </v-col>
                  </v-row>
              </v-col>
              <v-col cols="1">
                <v-text-field
                  dense
                  outlined
                  hide-details
                  readonly
                  :label="$t('book_ccy')"
                  v-model="txtBookCCY"
                ></v-text-field>
              </v-col>
              <v-col cols="1">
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
              <v-col cols="1">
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
              <v-col cols="1">
                <v-text-field
                  clearable
                  dense
                  outlined
                  hide-details
                  :label="$t('divide_unit')"
                  @keypress.enter="search"
                  v-model="txtDivideUnit"
                ></v-text-field>
              </v-col>
            </v-row>
            <v-row dense>
              <!-- Option -->
              <v-col cols="2">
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
              <!-- All (checkbox) -->
              <v-col cols="2" align-self="end">
                <v-checkbox dense hide-details class="my-0 py-0" true-value="Y" false-value="N" :label="$t('m_code')" v-model="checkMCode" @change="changeOption"></v-checkbox>
              </v-col>
            </v-row>
            <!-- Table -->
            <v-row align="center" justify="center">
              <v-col cols="12" class="py-0">
                <v-card tile v-resize="onResize">
                   <DataGirdView ref="gridData"
                    :header="this.headerGrid"
                    sel_procedure ="AC_SEL_6045033_DETAIL"
                    upd_procedure =""
                    :struct_obj ="['PK', 'PARENT_FLEX_VALUE','STVAS_NM', 'STVAS_LNM', 'STVAS_FNM', 'FLEX_VALUE', 'FLEX_NM','FLEX_LNM','FLEX_FNM','REMARK','TABLE_NM','TCO_COMPANY_PK','AUTO_YN','ACTIVE_YN']"
                    select_mode ="MultipleHideBox"
                    :update_paras ="['PK', 'PARENT_FLEX_VALUE','STVAS_NM', 'STVAS_LNM', 'STVAS_FNM', 'FLEX_VALUE', 'FLEX_NM','FLEX_LNM','FLEX_FNM','REMARK','TABLE_NM','TCO_COMPANY_PK','AUTO_YN','ACTIVE_YN']"
                    :paste_cols   ="['PK', 'PARENT_FLEX_VALUE','STVAS_NM', 'STVAS_LNM', 'STVAS_FNM', 'FLEX_VALUE', 'FLEX_NM','FLEX_LNM','FLEX_FNM','REMARK','TABLE_NM','TCO_COMPANY_PK','AUTO_YN','ACTIVE_YN']"
                    :auto_load="false"
                    :default_value  ="{ TCO_COMPANY_PK:this.selectedCompany }"
                    :filter_paras="[this.selectedCompany,
                                    this.selectedLanguage,
                                    this.from_date,
                                    this.to_date,
                                    this.selectedStatus,
                                    this.selectedLevel,
                                    this.selectedAccountType,
                                    this.txtAccountCode,
                                    this.txtSubCode,
                                    this.txtMCode,
                                    this.selectedAcntGroup,
                                    this.selectedConvertCCY,
                                    this.txtConvertExRate,
                                    this.txtBookExRate,
                                    this.txtDivideUnit,
                                    this.lstOption,
                                    this.checkMCode,
                                    this.lstBizPlace
                                    ]"
                    :max_height="limitHeight"
                    @onSelectionChanged ="selectionGrid"  
                    @callSaveResult="afterSave"
                    :filterRow="true"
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
    <daily-sl-dialog ref="dailySlDialog" :companyPK="selectedCompany" :accountItem="accountItem" :fromDate="from_date" :toDate="to_date" :status="selectedStatus"  ccy=""></daily-sl-dialog>
    <account-get-s-p-dialog  
      ref="accountDialog1"
      @returnAccountInfo="getAccCodeItem1" :TCO_COMPANY_PK= this.selectedCompany :sel_pro="storeProcedure"
    ></account-get-s-p-dialog>
    <account-get-s-p-dialog  
      ref="accountDialog2"
      @returnAccountInfo="getAccCodeItem2" :TCO_COMPANY_PK= this.selectedCompany :sel_pro="storeProcedure"
    ></account-get-s-p-dialog>
  </v-container>
</template>
<script>
import DataGirdView from '@/components/control/DataGridView.vue';
export default {
  layout: "default",
  middleware: "user",

  components: {
    accountGetSPDialog: () => import("@/components/dialog/AccountGetSPDialog"),
    accountDialog: () => import("@/components/dialog/AccountDialog"),
    datePicker: () => import("@/components/control/DatePicker"),
    DailySlDialog: () => import("@/components/dialog/DailySlDialog"),
    DataGirdView
  },
  data: () => ({
    selectedCompany: "",
    txtAccountCode: "",
    txtAccountName: "",
    txtSubCode: "",
    txtSubName: "",
    txtMCode: "",
    txtMName: "",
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
    headerGrid:[], 
    storeProcedure:"",
    optionGrp:[],
    lstOption: "",
    checkMCode:"Y",
    bizPlaceList: [],
    lstBizPlace: "",
  }),

  watch: {
       _language(val) {
      this.selectedLanguage = val
    },
    selectedLevel() {
     // this.search();
    },
    selectedAcntGroup() {
     // this.search();
    },
    selectedStatus() {
     // this.search();
    },
    to_date() {
     // this.search();
    },
    month(val) {
      if (val) {
        this.from_date = val + "01";
        this.to_date = val + this._maxDateOfMonth(val);
      }
    },
    // txtAccountName(val){
    //   this.txtAccountCode = val;
    // },
    // txtSubName(val){
    //   this.txtSubCode = val;
    // },
    // txtMName(val){
    //   this.txtMCode = val;
    // },
    selectedConvertCCY(val) {
      this.getExchangeRate(this.to_date, this.selectedCompany, val);
    },
  },
  async created() {
    this.itemInfoHeader();
    this.selectedCompany = this.user.TCO_COMPANY_PK;
    const seft = this;
    this.getCompanyList();
    const commoncode = await this._getCommonCode2(
      ["ACAB0020", "EACBK020", "COAB0070", "ACAB0110", "ACBG0040","ACJS0020"],
      this.selectedCompany
    );
    this.levelList = commoncode[0];
    this.acntGroupList = commoncode[1];
    this.languageList = commoncode[2];
    this.selectedLanguage = this.curLang.CODE;
    this.convertCCYList = commoncode[3];
    const result = commoncode[4];
    result.forEach((e) => {
      if (e.DEF_YN == "Y") {
        seft.txtBookCCY = e.CODE;
        self.selectedConvertCCY = e.CODE;
        self.precision = e.VAL3;
      }
    });

    this.optionGrp = commoncode[5];
    this.lstOption = this.optionGrp[0].CODE;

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
    const result_status = await this._getCommonCode('ACBG0010', this.selectedCompany);  
    this.statusList =  [...result_status.filter(x => x.VAL1 == 'Y')]; 
    
  },
  computed: {
    limitHeight() {
      return this.windowHeight - 320;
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
    openAccountDialog(code) {
     
      switch (code) {
              case "A":
                    this.$refs.accountDialog.dialogIsShow = true;
              break;

              case "S":
                    this.storeProcedure="AC_SEL_ACCT_POPUP_6015018_2";
                    this.$refs.accountDialog1.dialogIsShow = true;   
              break;

              case "M":
                    this.storeProcedure="AC_SEL_ACCT_POPUP_6015018_4";
                    this.$refs.accountDialog2.dialogIsShow = true;   
              break;
           }
    },
    mappingAccount(item) {
      this.txtAccountCode = item.AC_CD;
      this.txtAccountName = item.AC_CD +' - '+ item.AC_NM;
    },
    onClearACC() {
        this.txtAccountCode = '';
        this.txtAccountName = '';
    },
    onClearSubCode()
    {
      this.txtSubName =  "";
      this.txtSubCode = "";
    },
    onClearMCode()
    {
      this.txtMCode =  "";
      this.txtMName = "";
    },
    getAccCodeItem1(item) {
      this.txtSubCode = item.AC_CD;
      this.txtSubName = item.AC_CD +' - '+ item.AC_NM;
    },
    getAccCodeItem2(item) {
      this.txtMCode   = item.AC_CD;
      this.txtMName   = item.AC_CD +' - '+ item.AC_NM;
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
    async search() {
      this.itemInfoHeader();
      this.$refs.gridData.loadData();
    },
    onRowDblClick(data) {
      console.log(data);
      if(data.rowType === "data") {
         this.accountItem = { PK: data.data.TAC_ABACCTCODE_PK, CODE: data.data.AC_CD, NAME: data.data.AC_NM }
         console.log(this.lstb);
         this.$refs.dailySlDialog.dialogIsShow = true
       }
    },
    async On_Print()
    {    
      let pa = [this.selectedCompany,
                this.lstBizPlace,
                this.selectedLanguage,
                this.from_date,
                this.to_date,
                this.selectedStatus,
                this.selectedLevel,
                this.selectedAccountType,
                this.txtAccountCode,
                this.txtSubCode,
                this.txtMCode,
                this.selectedAcntGroup,
                this.selectedConvertCCY,
                this.txtConvertExRate,
                this.txtBookExRate,
                this.txtDivideUnit,
                this.lstOption,
                this.checkMCode ];  
      let report_no = this.sel_Report;       
      let excel = [];
      let report_path = "";
      let report_name = "";
      if (this.lstOption == "S")
      {
        if(this.checkMCode == "Y")
        {
          report_path = "report/60/45/rpt6045033_MCode_Y_S.xlsx";
          report_name = "rpt6045033_MCode_Y_S.xlsx";
        }else
        {
          report_path = "report/60/45/rpt6045033_MCode_N_S.xlsx";
          report_name = "rpt6045033_MCode_N_S.xlsx";
        }
      }else if (this.lstOption == "D")
      {
        
        if(this.checkMCode == "Y")
        {
          report_path = "report/60/45/rpt6045033_MCode_Y_D.xlsx";
          report_name = "rpt6045033_MCode_Y_D.xlsx";
          
        }else
        {
          report_path = "report/60/45/rpt6045033_MCode_N_D.xlsx";
          report_name = "rpt6045033_MCode_N_D.xlsx";
        }  
      }

      excel = [
            {
              sheet: 1,
              insertRange: [
                { range: "A1:BY5", proc: "AC_SEL_6045033_MASTER", params: [this.selectedCompany, this.lstBizPlace, this.from_date, this.to_date]  },//header
              ],
              insertRows: [
                {   
                  startRow: 9, proc: "AC_RPT_6045033_DETAIL", params: [...pa],  subStyle: { font : {   bold: true   } } ,
                  /*total: [
                      {   column: "ORG", isDisplay: false, type: "SUM", text: "Total $[0]: $[1] record(s) ", isMerge: true  },
                      {   column: null, isDisplay: true, type: "SUM", text: "Total: $[1] record(s) ", isMerge: true, isGrandTotal: true , font: {  size: 15, bold: true }, merge:{ from:1, to:4 },  fill: { type: 'pattern', pattern:'solid',  fgColor:{argb:'f9ffa8'},  bgColor:{argb:'f9ffa8'}}    },
                    ]*/
                },
              ],
            },
          ];
      if(!report_path) {
        this.showNotification(
            "danger",
            this.$t("please_select_report"),
            "",
            4000
          );
        return;
      }

      this.isProcessing = true;

      const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel)  } }  );
      if(res && res.size > 0){
        this._ExcelSaveAs(res, report_name); 
      } else {
        this.showNotification( "danger", this.$t("fail_to_export_report"), "", 4000 );
      }
      this.isProcessing = false;
    },
    afterSave(data){
       if(data)
       {
          this.showNotification('success', this.$t('alert'), 'UPDATE_SUSCESS');
          this.$refs.gridData.loadData();
       }   
    },
      selectionGrid({ selectedRowsData }) {
        this.selectedAccCodeInqKeys = selectedRowsData.map(x => x.PK);
      },
      itemInfoHeader() {
      const self = this;
      if (this.selectedLanguage == "ENG") {
        if (this.checkMCode == "Y") 
        {
            this.headerGrid = [
            {
              dataField: "STVAS_CODE",
              caption: this.$t("account_code"),
              width: "30",
            },
            {
              dataField: "STVAS_NM",// AC_NM 
              caption: this.$t("account_name"),
              width: "150"
            },
            {
              dataField: "FLEXGROUP_CD",
              caption: this.$t("flexgroup_cd"),
              width: "0",
              visible: false
            },
            {
              dataField: "FLEXGROUP_NM",
              caption: this.$t("flexgroup_nm"),
              width: "0",
              visible: false
            },
            {
              dataField: "SUB_CODE",
              caption: this.$t("sub_code"),
              width: "30",
            },
            {
              dataField: "SUB_NM",
              caption: this.$t("sub_nm"),
              width: "100",
            },
            {
              dataField: "M_CODE",
              caption: this.$t("m_code"),
              width: "30",
            },
            {
              dataField: "M_NM",
              caption: this.$t("m_nm"),
              width: "100",
            },
            {
              dataField: "OPEN_DR",
              caption: this.$t("open_dr"),
              customizeText: function ({ value }) {
                return `${self._formatNumber(value, self.precision)}`;
              },
            },
            {
              dataField: "OPEN_CR",
              caption: this.$t("open_cr"),
              customizeText: function ({ value }) {
                return `${self._formatNumber(value, self.precision)}`;
              },
            },
            {
              dataField: "DR_SUM",
              caption: this.$t("dr_sum"),
              customizeText: function ({ value }) {
                return `${self._formatNumber(value, self.precision)}`;
              },
            },
            {
              dataField: "CR_SUM",
              caption: this.$t("cr_sum"),
              customizeText: function ({ value }) {
                return `${self._formatNumber(value, self.precision)}`;
              },
            },
            {
              dataField: "END_DR",
              caption: this.$t("end_dr"),
              customizeText: function ({ value }) {
                return `${self._formatNumber(value, self.precision)}`;
              },
            },
            {
              dataField: "END_CR",
              caption: this.$t("end_cr"),
              customizeText: function ({ value }) {
                return `${self._formatNumber(value, self.precision)}`;
              },
            },
          ];
        }
        else
        {
          if( this.lstOption === 'D')
          {
            this.headerGrid = [
            {
              dataField: "STVAS_CODE",
              caption: this.$t("account_code"),
              width: "30",
            },
            {
              dataField: "STVAS_NM",// AC_NM 
              caption: this.$t("account_name"),
              width: "150"
            },
             {
              dataField: "SUB_CODE",
              caption: this.$t("sub_code"),
              width: "30",
            },
            {
              dataField: "SUB_NM",
              caption: this.$t("sub_nm"),
              width: "100",
            },
            {
              dataField: "FLEXGROUP_CD",
              caption: this.$t("flexgroup_cd"),
              width: "0",
              visible: false
            },
            {
              dataField: "FLEXGROUP_NM",
              caption: this.$t("flexgroup_nm"),
              width: "0",
              visible: false
            },
            {
              dataField: "OPEN_DR",
              caption: this.$t("open_dr"),
              customizeText: function ({ value }) {
                return `${self._formatNumber(value, self.precision)}`;
              },
            },
            {
              dataField: "OPEN_CR",
              caption: this.$t("open_cr"),
              customizeText: function ({ value }) {
                return `${self._formatNumber(value, self.precision)}`;
              },
            },
            {
              dataField: "DR_SUM",
              caption: this.$t("dr_sum"),
              customizeText: function ({ value }) {
                return `${self._formatNumber(value, self.precision)}`;
              },
            },
            {
              dataField: "CR_SUM",
              caption: this.$t("cr_sum"),
              customizeText: function ({ value }) {
                return `${self._formatNumber(value, self.precision)}`;
              },
            },
            {
              dataField: "END_DR",
              caption: this.$t("end_dr"),
              customizeText: function ({ value }) {
                return `${self._formatNumber(value, self.precision)}`;
              },
            },
            {
              dataField: "END_CR",
              caption: this.$t("end_cr"),
              customizeText: function ({ value }) {
                return `${self._formatNumber(value, self.precision)}`;
              },
            },
          ];
          } 
          else
          {
            /// 
            this.headerGrid = [
              {
                dataField: "STVAS_CODE",
                caption: this.$t("account_code"),
                width: "30",
              },
              {
                dataField: "STVAS_NM",// AC_NM 
                caption: this.$t("account_name"),
                width: "150"
              },
              {
                dataField: "FLEXGROUP_CD",
                caption: this.$t("flexgroup_cd"),
                width: "0",
                visible: false
              },
              {
                dataField: "FLEXGROUP_NM",
                caption: this.$t("flexgroup_nm"),
                width: "0",
                visible: false
              },
              {
                dataField: "OPEN_DR",
                caption: this.$t("open_dr"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, self.precision)}`;
                },
              },
              {
                dataField: "OPEN_CR",
                caption: this.$t("open_cr"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, self.precision)}`;
                },
              },
              {
                dataField: "DR_SUM",
                caption: this.$t("dr_sum"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, self.precision)}`;
                },
              },
              {
                dataField: "CR_SUM",
                caption: this.$t("cr_sum"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, self.precision)}`;
                },
              },
              {
                dataField: "END_DR",
                caption: this.$t("end_dr"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, self.precision)}`;
                },
              },
              {
                dataField: "END_CR",
                caption: this.$t("end_cr"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, self.precision)}`;
                },
              },
            ];  
          } 
        }
      } else if (this.selectedLanguage == "VIE") {
          if (this.checkMCode == "Y") {
            this.headerGrid = [
              {
                dataField: "AC_CD",//  AC_CD
                caption: this.$t("account_code"),
                width: "30",
              },
              {
                dataField: "AC_LNM",  //STVAS_NM
                caption: this.$t("account_name_local"),
                width: "150",
              },
              {
                dataField: "FLEXGROUP_CD",
                caption: this.$t("flexgroup_cd"),
                width: "0",
                visible: false
              },
              {
                dataField: "FLEXGROUP_NM",
                caption: this.$t("flexgroup_nm"),
                width: "0",
                visible: false
              },
              {
                dataField: "SUB_CODE",
                caption: this.$t("sub_code"),
                width: "100",
              },
              {
                dataField: "SUB_NM",
                caption: this.$t("sub_nm"),
                width: "200",
              },
              {
                dataField: "M_CODE",
                caption: this.$t("m_code"),
                width: "100",
              },
              {
                dataField: "M_NM",
                caption: this.$t("m_nm"),
                width: "200",
              },
              {
                dataField: "OPEN_DR",
                caption: this.$t("open_dr"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, self.precision)}`;
                },
              },
              {
                dataField: "OPEN_CR",
                caption: this.$t("open_cr"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, self.precision)}`;
                },
              },
              {
                dataField: "DR_SUM",
                caption: this.$t("dr_sum"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, self.precision)}`;
                },
              },
              {
                dataField: "CR_SUM",
                caption: this.$t("cr_sum"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, self.precision)}`;
                },
              },
              {
                dataField: "END_DR",
                caption: this.$t("end_dr"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, self.precision)}`;
                },
              },
              {
                dataField: "END_CR",
                caption: this.$t("end_cr"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, self.precision)}`;
                },
              },
            ];
          }
          else{
            this.headerGrid = [
              {
                dataField: "AC_CD",//  AC_CD
                caption: this.$t("account_code"),
                width: "30",
              },
              {
                dataField: "AC_LNM",
                caption: this.$t("account_name_local"),
                width: "150",
              },
              {
                dataField: "FLEXGROUP_CD",
                caption: this.$t("flexgroup_cd"),
                width: "0",
                visible: false
              },
              {
                dataField: "FLEXGROUP_NM",
                caption: this.$t("flexgroup_nm"),
                width: "0",
                visible: false
              },
              
              {
                dataField: "OPEN_DR",
                caption: this.$t("open_dr"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, self.precision)}`;
                },
              },
              {
                dataField: "OPEN_CR",
                caption: this.$t("open_cr"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, self.precision)}`;
                },
              },
              {
                dataField: "DR_SUM",
                caption: this.$t("dr_sum"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, self.precision)}`;
                },
              },
              {
                dataField: "CR_SUM",
                caption: this.$t("cr_sum"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, self.precision)}`;
                },
              },
              {
                dataField: "END_DR",
                caption: this.$t("end_dr"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, self.precision)}`;
                },
              },
              {
                dataField: "END_CR",
                caption: this.$t("end_cr"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, self.precision)}`;
                },
              },
            ];
          }  
      } else if (this.selectedLanguage == "KOR") {
        if (this.checkMCode == "Y") {
          this.headerGrid = [
            {
              dataField: "AC_CD",
              caption: this.$t("account_code"),
              width: "30",
            },
            {
              dataField: "AC_FNM", //AC_FNM STVAS_NM
              caption: this.$t("account_name_foreign"),
              width: "150",
            },
            {
              dataField: "FLEXGROUP_CD",
              caption: this.$t("flexgroup_cd"),
              width: "0",
              visible: false
            },
            {
              dataField: "FLEXGROUP_NM",
              caption: this.$t("flexgroup_nm"),
              width: "0",
              visible: false
            },
            {
              dataField: "SUB_CODE",
              caption: this.$t("sub_code"),
              width: "100",
            },
            {
              dataField: "SUB_NM",
              caption: this.$t("sub_nm"),
              width: "200",
            },
            {
              dataField: "M_CODE",
              caption: this.$t("m_code"),
              width: "100",
            },
            {
              dataField: "M_NM",
              caption: this.$t("m_nm"),
              width: "200",
            },
            {
              dataField: "OPEN_DR",
              caption: this.$t("open_dr"),
              customizeText: function ({ value }) {
                return `${self._formatNumber(value, self.precision)}`;
              },
            },
            {
              dataField: "OPEN_CR",
              caption: this.$t("open_cr"),
              customizeText: function ({ value }) {
                return `${self._formatNumber(value, self.precision)}`;
              },
            },
            {
              dataField: "DR_SUM",
              caption: this.$t("dr_sum"),
              customizeText: function ({ value }) {
                return `${self._formatNumber(value, self.precision)}`;
              },
            },
            {
              dataField: "CR_SUM",
              caption: this.$t("cr_sum"),
              customizeText: function ({ value }) {
                return `${self._formatNumber(value, self.precision)}`;
              },
            },
            {
              dataField: "END_DR",
              caption: this.$t("end_dr"),
              customizeText: function ({ value }) {
                return `${self._formatNumber(value, self.precision)}`;
              },
            },
            {
              dataField: "END_CR",
              caption: this.$t("end_cr"),
              customizeText: function ({ value }) {
                return `${self._formatNumber(value, self.precision)}`;
              },
            },
          ];
        }
        else{
          this.headerGrid = [
            {
              dataField: "AC_CD",
              caption: this.$t("account_code"),
              width: "30",
            },
            {
              dataField: "AC_FNM", //AC_FNM
              caption: this.$t("account_name_foreign"),
              width: "150",
            },
            {
              dataField: "FLEXGROUP_CD",
              caption: this.$t("flexgroup_cd"),
              width: "0",
              visible: false
            },
            {
              dataField: "FLEXGROUP_NM",
              caption: this.$t("flexgroup_nm"),
              width: "0",
              visible: false
            },
            {
              dataField: "SUB_CODE",
              caption: this.$t("sub_code"),
              width: "100",
            },
            {
              dataField: "OPEN_DR",
              caption: this.$t("open_dr"),
              customizeText: function ({ value }) {
                return `${self._formatNumber(value, self.precision)}`;
              },
            },
            {
              dataField: "OPEN_CR",
              caption: this.$t("open_cr"),
              customizeText: function ({ value }) {
                return `${self._formatNumber(value, self.precision)}`;
              },
            },
            {
              dataField: "DR_SUM",
              caption: this.$t("dr_sum"),
              customizeText: function ({ value }) {
                return `${self._formatNumber(value, self.precision)}`;
              },
            },
            {
              dataField: "CR_SUM",
              caption: this.$t("cr_sum"),
              customizeText: function ({ value }) {
                return `${self._formatNumber(value, self.precision)}`;
              },
            },
            {
              dataField: "END_DR",
              caption: this.$t("end_dr"),
              customizeText: function ({ value }) {
                return `${self._formatNumber(value, self.precision)}`;
              },
            },
            {
              dataField: "END_CR",
              caption: this.$t("end_cr"),
              customizeText: function ({ value }) {
                return `${self._formatNumber(value, self.precision)}`;
              },
            },
          ];
        }  
      } else if (this.selectedLanguage == "ENG-VIE") {
        if (this.checkMCode == "Y") {
          this.headerGrid = [
          {
            dataField: "AC_CD",
            caption: this.$t("account_code"),
            width: "30",
          },
          {
            dataField: "STVAS_NM", // AC_NM
            caption: this.$t("account_name_foreign"),
            width: "150",
          },
          {
            dataField: "AC_LNM",
            caption: this.$t("account_name_local"),
            width: "200",
          },
          {
            dataField: "FLEXGROUP_CD",
            caption: this.$t("flexgroup_cd"),
            width: "0",
            visible: false
          },
           {
            dataField: "FLEXGROUP_NM",
            caption: this.$t("flexgroup_nm"),
            width: "0",
            visible: false
          },
          {
            dataField: "SUB_CODE",
            caption: this.$t("sub_code"),
            width: "100",
          },
          {
            dataField: "SUB_NM",
            caption: this.$t("sub_nm"),
            width: "200",
          },
          {
            dataField: "M_CODE",
            caption: this.$t("m_code"),
            width: "100",
          },
          {
            dataField: "M_NM",
            caption: this.$t("m_nm"),
            width: "200",
          },
          {
            dataField: "OPEN_DR",
            caption: this.$t("open_dr"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, self.precision)}`;
            },
          },
          {
            dataField: "OPEN_CR",
            caption: this.$t("open_cr"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, self.precision)}`;
            },
          },
          {
            dataField: "DR_SUM",
            caption: this.$t("dr_sum"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, self.precision)}`;
            },
          },
          {
            dataField: "CR_SUM",
            caption: this.$t("cr_sum"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, self.precision)}`;
            },
          },
          {
            dataField: "END_DR",
            caption: this.$t("end_dr"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, self.precision)}`;
            },
          },
          {
            dataField: "END_CR",
            caption: this.$t("end_cr"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, self.precision)}`;
            },
          },
        ];
        }else
        {
           this.headerGrid = [
            {
              dataField: "AC_CD",
              caption: this.$t("account_code"),
              width: "30",
            },
            {
              dataField: "STVAS_NM", // AC_NM
              caption: this.$t("account_name_foreign"),
              width: "150",
            },
            {
              dataField: "AC_LNM",
              caption: this.$t("account_name_local"),
              width: "200",
            },
            {
              dataField: "FLEXGROUP_CD",
              caption: this.$t("flexgroup_cd"),
              width: "0",
              visible: false
            },
            {
              dataField: "FLEXGROUP_NM",
              caption: this.$t("flexgroup_nm"),
              width: "0",
              visible: false
            },
            {
              dataField: "OPEN_DR",
              caption: this.$t("open_dr"),
              customizeText: function ({ value }) {
                return `${self._formatNumber(value, self.precision)}`;
              },
            },
            {
              dataField: "OPEN_CR",
              caption: this.$t("open_cr"),
              customizeText: function ({ value }) {
                return `${self._formatNumber(value, self.precision)}`;
              },
            },
            {
              dataField: "DR_SUM",
              caption: this.$t("dr_sum"),
              customizeText: function ({ value }) {
                return `${self._formatNumber(value, self.precision)}`;
              },
            },
            {
              dataField: "CR_SUM",
              caption: this.$t("cr_sum"),
              customizeText: function ({ value }) {
                return `${self._formatNumber(value, self.precision)}`;
              },
            },
            {
              dataField: "END_DR",
              caption: this.$t("end_dr"),
              customizeText: function ({ value }) {
                return `${self._formatNumber(value, self.precision)}`;
              },
            },
            {
              dataField: "END_CR",
              caption: this.$t("end_cr"),
              customizeText: function ({ value }) {
                return `${self._formatNumber(value, self.precision)}`;
              },
            },
          ];
        } 
      } else if (this.selectedLanguage == "ENG-KOR") {
           if (this.checkMCode == "Y") {
             this.headerGrid = [
                {
                  dataField: "AC_CD",
                  caption: this.$t("account_code"),
                  width: "30",
                },
                {
                  dataField: "STVAS_NM", // AC_NM
                  caption: this.$t("account_name_foreign"),
                  width: "150",
                },
                {
                  dataField: "AC_FNM",
                  caption: this.$t("account_name_foreign"),
                  width: "200",
                },
                {
                  dataField: "FLEXGROUP_CD",
                  caption: this.$t("flexgroup_cd"),
                  width: "0",
                  visible: false
                },
                {
                  dataField: "FLEXGROUP_NM",
                  caption: this.$t("flexgroup_nm"),
                  width: "0",
                  visible: false
                },
                {
                  dataField: "SUB_CODE",
                  caption: this.$t("sub_code"),
                  width: "100",
                },
                {
                  dataField: "SUB_NM",
                  caption: this.$t("sub_nm"),
                  width: "200",
                },
                {
                  dataField: "M_CODE",
                  caption: this.$t("m_code"),
                  width: "100",
                },
                {
                  dataField: "M_NM",
                  caption: this.$t("m_nm"),
                  width: "200",
                },
                {
                  dataField: "OPEN_DR",
                  caption: this.$t("open_dr"),
                  customizeText: function ({ value }) {
                    return `${self._formatNumber(value, self.precision)}`;
                  },
                },
                {
                  dataField: "OPEN_CR",
                  caption: this.$t("open_cr"),
                  customizeText: function ({ value }) {
                    return `${self._formatNumber(value, self.precision)}`;
                  },
                },
                {
                  dataField: "DR_SUM",
                  caption: this.$t("dr_sum"),
                  customizeText: function ({ value }) {
                    return `${self._formatNumber(value, self.precision)}`;
                  },
                },
                {
                  dataField: "CR_SUM",
                  caption: this.$t("cr_sum"),
                  customizeText: function ({ value }) {
                    return `${self._formatNumber(value, self.precision)}`;
                  },
                },
                {
                  dataField: "END_DR",
                  caption: this.$t("end_dr"),
                  customizeText: function ({ value }) {
                    return `${self._formatNumber(value, self.precision)}`;
                  },
                },
                {
                  dataField: "END_CR",
                  caption: this.$t("end_cr"),
                  customizeText: function ({ value }) {
                    return `${self._formatNumber(value, self.precision)}`;
                  },
                },
              ];
           }else
           {
             this.headerGrid = [
              {
                dataField: "AC_CD",
                caption: this.$t("account_code"),
                width: "30",
              },
              {
                dataField: "STVAS_NM", // AC_NM
                caption: this.$t("account_name_foreign"),
                width: "150",
              },
              {
                dataField: "AC_FNM",
                caption: this.$t("account_name_foreign"),
                width: "200",
              },
              {
                dataField: "OPEN_DR",
                caption: this.$t("open_dr"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, self.precision)}`;
                },
              },
              {
                dataField: "OPEN_CR",
                caption: this.$t("open_cr"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, self.precision)}`;
                },
              },
              {
                dataField: "DR_SUM",
                caption: this.$t("dr_sum"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, self.precision)}`;
                },
              },
              {
                dataField: "CR_SUM",
                caption: this.$t("cr_sum"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, self.precision)}`;
                },
              },
              {
                dataField: "END_DR",
                caption: this.$t("end_dr"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, self.precision)}`;
                },
              },
              {
                dataField: "END_CR",
                caption: this.$t("end_cr"),
                customizeText: function ({ value }) {
                  return `${self._formatNumber(value, self.precision)}`;
                },
              },
            ];
           }

        
      } else if (this.selectedLanguage == "KOR-VIE") {
        this.headerGrid = [
          {
            dataField: "AC_CD",
            caption: this.$t("account_code"),
            width: "30",
          },
          {
            dataField: "STVAS_NM", // AC_FNM
            caption: this.$t("account_name_foreign"),
            width: "30",
          },
          {
            dataField: "AC_LNM",
            caption: this.$t("account_name_local"),
            width: "200",
          },
          {
            dataField: "FLEXGROUP_CD",
            caption: this.$t("flexgroup_cd"),
            width: "0",
            visible: false
          },
          {
            dataField: "FLEXGROUP_NM",
            caption: this.$t("flexgroup_nm"),
            width: "0",
            visible: false
          },
          {
            dataField: "SUB_CODE",
            caption: this.$t("sub_code"),
            width: "100",
          },
          {
            dataField: "SUB_NM",
            caption: this.$t("sub_nm"),
            width: "200",
          },
          {
            dataField: "M_CODE",
            caption: this.$t("m_code"),
            width: "100",
          },
          {
            dataField: "M_NM",
            caption: this.$t("m_nm"),
            width: "200",
          },
          {
            dataField: "OPEN_DR",
            caption: this.$t("open_dr"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, self.precision)}`;
            },
          },
          {
            dataField: "OPEN_CR",
            caption: this.$t("open_cr"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, self.precision)}`;
            },
          },
          {
            dataField: "DR_SUM",
            caption: this.$t("dr_sum"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, self.precision)}`;
            },
          },
          {
            dataField: "CR_SUM",
            caption: this.$t("cr_sum"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, self.precision)}`;
            },
          },
          {
            dataField: "END_DR",
            caption: this.$t("end_dr"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, self.precision)}`;
            },
          },
          {
            dataField: "END_CR",
            caption: this.$t("end_cr"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, self.precision)}`;
            },
          },
        ];
      } else if (this.selectedLanguage == "ENG-VIE-KOR") {
       if (this.checkMCode == "Y") {
            this.headerGrid = [
            {
              dataField: "AC_CD",
              caption: this.$t("account_code"),
              width: "30",
            },
            {
              dataField: "STVAS_NM", //AC_NMAC_NM
              caption: this.$t("account_name_foreign"),
              width: "30",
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
            {
              dataField: "FLEXGROUP_CD",
              caption: this.$t("flexgroup_cd"),
              width: "0",
              visible: false
            },
            {
              dataField: "FLEXGROUP_NM",
              caption: this.$t("flexgroup_nm"),
              width: "0",
              visible: false
            },
            {
              dataField: "SUB_CODE",
              caption: this.$t("sub_code"),
              width: "200",
            },
            {
              dataField: "SUB_NM",
              caption: this.$t("sub_nm"),
              width: "200",
            },
            {
              dataField: "M_CODE",
              caption: this.$t("m_code"),
              width: "200",
            },
            {
              dataField: "M_NM",
              caption: this.$t("m_nm"),
              width: "200",
            },
            {
              dataField: "OPEN_DR",
              caption: this.$t("open_dr"),
              customizeText: function ({ value }) {
                return `${self._formatNumber(value, self.precision)}`;
              },
            },
            {
              dataField: "OPEN_CR",
              caption: this.$t("open_cr"),
              customizeText: function ({ value }) {
                return `${self._formatNumber(value, self.precision)}`;
              },
            },
            {
              dataField: "DR_SUM",
              caption: this.$t("dr_sum"),
              customizeText: function ({ value }) {
                return `${self._formatNumber(value, self.precision)}`;
              },
            },
            {
              dataField: "CR_SUM",
              caption: this.$t("cr_sum"),
              customizeText: function ({ value }) {
                return `${self._formatNumber(value, self.precision)}`;
              },
            },
            {
              dataField: "END_DR",
              caption: this.$t("end_dr"),
              customizeText: function ({ value }) {
                return `${self._formatNumber(value, self.precision)}`;
              },
            },
            {
              dataField: "END_CR",
              caption: this.$t("end_cr"),
              customizeText: function ({ value }) {
                return `${self._formatNumber(value, self.precision)}`;
              },
            },
          ];
       }else
       {
           this.headerGrid = [
          {
            dataField: "AC_CD",
            caption: this.$t("account_code"),
            width: "30",
          },
          {
            dataField: "STVAS_NM", //AC_NMAC_NM
            caption: this.$t("account_name_foreign"),
            width: "30",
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
          {
            dataField: "OPEN_CR",
            caption: this.$t("open_cr"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, self.precision)}`;
            },
          },
          {
            dataField: "DR_SUM",
            caption: this.$t("dr_sum"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, self.precision)}`;
            },
          },
          {
            dataField: "CR_SUM",
            caption: this.$t("cr_sum"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, self.precision)}`;
            },
          },
          {
            dataField: "END_DR",
            caption: this.$t("end_dr"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, self.precision)}`;
            },
          },
          {
            dataField: "END_CR",
            caption: this.$t("end_cr"),
            customizeText: function ({ value }) {
              return `${self._formatNumber(value, self.precision)}`;
            },
          },
        ];
       }
       
      
      } 
    },

    changeOption() {
      this.itemInfoHeader();
    },
  },
};
</script>
