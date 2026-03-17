<template>
	<div>
		<v-container fluid class="px-0 pt-0">
			<v-row>
				<v-col cols="12">
					<v-card>
						<v-container fluid class="pt-0">
							<v-row dense>
								<v-col cols="4">
									<BaseSelect outlined :label="$t('company')" v-model="selectedCompany" :lstData="companyList" item-text="TEXT" item-value="PK" @change="onChangeCompany()" />
								</v-col>
								<v-col cols="2">
									<BaseSelect outlined :label="$t('biz_place')" v-model="lstBizPlace" :lstData="bizPlaceList" item-text="TEXT" item-value="PK" />
								</v-col>
								<v-col cols="2">
									<BaseSelect outlined :label="$t('status')" v-model="selectedStatus" :lstData="statusList" item-text="NAME" item-value="CODE" />
								</v-col>
								<v-col cols="2">
									<BaseSelect outlined :label="$t('level')" v-model="selectedLevel" :lstData="levelList" item-text="NAME" item-value="CODE" />
								</v-col>
								<v-col cols="2">
									<BaseSelect outlined :label="$t('account_grp')" v-model="selectedAcntGroup" :lstData="acntGroupList" item-text="NAME" item-value="CODE" />
								</v-col>
							</v-row>
							<v-row dense>
								<v-col cols="2">
									<BaseSelect outlined :label="$t('amt_type')" v-model="selectedAmtType" :lstData="amtTypeList" item-text="NAME" item-value="CODE" />
								</v-col>
								<v-col cols="2">
									<BaseSelect outlined :label="$t('language')" v-model="selectedLanguage" :lstData="languageList" item-text="NAME" item-value="CODE" />
								</v-col>
								<v-col cols="2">
									<BaseSelect outlined :label="$t('account_type')" v-model="selectedAccountType" :lstData="accountTypeList" item-text="TEXT" item-value="PK" />
								</v-col>
								<v-col cols="3" class="pb-2">
									<!-- <v-text-field outlined dense hide-details :label="$t('account_code')" @dblclick="openAccountDialog" :placeholder="$t('doubleclick_to_get_data')" v-model="txtAccountName" @keypress.enter="search"> -->
									<BaseInput outlined :label="$t('account_code')" :placeholder="$t('doubleclick_to_get_data')" v-model="txtAccountName" @dblClick="openAccountDialog" @keyPressEnter="search">
										<template v-slot:append>
											<v-tooltip bottom>
												<template v-slot:activator="{ on }">
													<v-icon v-on="on" :color="currentTheme" @click="openAccountDialog">mdi-window-restore</v-icon>
												</template>
												<span>{{ $t("show_account") }}</span>
											</v-tooltip>
											<v-tooltip bottom>
												<template v-slot:activator="{ on }">
													<v-icon v-on="on" :color="currentTheme" @click="onClearACC">mdi-eraser</v-icon>
												</template>
												<span>{{ $t("reset") }}</span>
											</v-tooltip>
										</template>
									</BaseInput>
									<!-- </v-text-field> -->
								</v-col>
								<v-col cols="3">
									<BaseInput readonly outlined :label="$t('pl_unit')" :placeholder="$t('doubleclick_to_get_data')" v-model="PL_NM" @dblClick="openPLDialog()">
										<template v-slot:append>
											<v-tooltip bottom>
												<template v-slot:activator="{ on }">
													<v-icon v-on="on" :color="currentTheme" @click="openPLDialog()">mdi-window-restore</v-icon>
												</template>
												<span>{{ $t("show_plunit") }}</span>
											</v-tooltip>
											<v-tooltip bottom>
												<template v-slot:activator="{ on }">
													<v-icon v-on="on" :color="currentTheme" @click="onClearPL">mdi-eraser</v-icon>
												</template>
											</v-tooltip>
										</template>
									</BaseInput>
								</v-col>
							</v-row>
							<v-row dense>
								<v-col cols="1">
									<BaseSelect outlined :label="$t('type')" v-model="sel_Type" :lstData="cbo_Type" item-text="NAME" item-value="CODE" acntoutline />
								</v-col>
								<v-col cols="1" v-show="display">
									<BaseSelect outlined :label="$t(dateLabel)" v-model="sel_Quater" :lstData="cbo_Quater" item-text="NAME" item-value="CODE" acntoutline />
								</v-col>
								<v-col cols="1" v-show="dateType == 'month'">
									<BaseDatePicker outlined default month :label="$t('month')" v-model="month" acntoutline />
								</v-col>
								<v-col cols="1" v-show="dateType == 'year'">
									<BaseDatePicker outlined default year :label="$t('year')" v-model="year" acntoutline />
								</v-col>
								<v-col cols="1">
									<BaseDatePicker outlined :label="$t('from')" v-model="from_date" acntoutline />
								</v-col>
								<v-col cols="1">
									<BaseDatePicker outlined :label="$t('to')" v-model="to_date" acntoutline />
								</v-col>
								<v-col cols="1">
									<BaseInput outlined :label="$t('book_ccy')" v-model="txtBookCCY" disabled />
								</v-col>
								<v-col cols="1">
									<BaseInput outlined :label="$t('book_exrate')" v-model="txtBookExRate" disabled />
								</v-col>
								<v-col cols="1">
									<BaseSelect outlined :label="$t('convert_ccy')" v-model="selectedConvertCCY" :lstData="convertCCYList" item-text="CODE" item-value="CODE" />
								</v-col>
								<v-col cols="1">
									<BaseInput outlined :label="$t('exchange_rate')" v-model="txtConvertExRate" @keyPressEnter="search" />
								</v-col>
								<v-col cols="1">
									<BaseInput outlined :label="$t('divide_unit')" v-model="txtDivideUnit" @keyPressEnter="search" />
								</v-col>
								<v-col cols="2" class="text-right">
									<div class="d-flex">
										<BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="search" />
										<BaseButton icon_type="excel" :btn_text="$t('excel')" :disabled="isProcessing" @onclick="On_Print" />
									</div>
								</v-col>
							</v-row>
							<!-- Table -->
							<v-row align="center" justify="center">
								<v-col cols="12" class="py-0">
									<v-card tile v-resize="onResize">
										<DataGridView
											ref="grid_data"
											:header="grdHeader"
											sel_procedure="AC_SEL_6045032_DETAIL"
											select_mode="Multiple"
											:filter_paras="[this.selectedCompany, this.selectedLanguage, this.from_date, this.to_date, this.selectedStatus, this.selectedLevel, this.selectedAccountType, this.txtAccountCode, this.selectedAcntGroup, this.selectedConvertCCY, this.txtConvertExRate, this.txtBookExRate, this.txtDivideUnit, this.TAC_ABPL_PK, this.lstBizPlace]"
											:is_allow_paste="false"
											:max_height="limitHeight"
											@cellDblClick="onRowDblClick"
											:filterRow="true"
										/>
									</v-card>
								</v-col>
							</v-row>
						</v-container>
					</v-card>
				</v-col>
			</v-row>			
		</v-container>
		<dynamic-dialog ref="dlg_pop" :companyPK="selectedCompany" :header="dynamicHeader" :codeLabel="codeLabel" :nameLabel="nameLabel" :dialogTitle="dialogTitle" :procedure="procedure" :moreParas="moreParas" :autoSearch="autoSearch" @returnData="CallBack_DLG"> </dynamic-dialog>
		<account-dialog ref="accountDialog" @returnAccountInfo="mappingAccount" :acc_type="sel_SumPos"></account-dialog>
		<sl-for-pl-unit-dialog ref="SlforPLDialog" :companyPK="selectedCompany" :accountItem="accountItem" :fromDate="from_date" :toDate="to_date" :status="selectedStatus" ccy="" :plItem="plItem" :bizPlace="txtBizPlace"></sl-for-pl-unit-dialog>
		<alert-dialog ref="alertDialog"></alert-dialog>
		<!-- <cost-center-dialog ref="refPLCenter" :companyPK="selectedCompany" :selPro="sel_pro" @returnData="mappingPL"></cost-center-dialog> -->
		<pl-unit-dialog ref="plUnitDialog" @returnPlUnitInfo="mappingPlUnit"></pl-unit-dialog>
	</div>
</template>

<script>
import DynamicDialog from "@/components/dialog/DynamicDialog";
export default {
  layout: "default",
  middleware: "user",

  components: {
    accountDialog: () => import("@/components/dialog/AccountDialog"),
    datePicker: () => import("@/components/control/DatePicker"),
    SlForPlUnitDialog: () => import("@/components/dialog/SlForPlUnitV2Dialog"),
    CostCenterDialog: () => import("@/components/dialog/CostCenterDialog"),
    PlUnitDialog: () => import("@/components/dialog/PlUnitDialog"),
    DynamicDialog,
    AlertDialog: () => import("@/components/dialog/AlertDialog"),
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
    statusList: [],
    accountItem: {},
    plItem: {},
    TAC_ABPL_PK: "",
    PL_NM: "",
    PL_CD: "",
    dynamicHeader: [],
    codeLabel: "",
    nameLabel: "",
    dialogTitle: "",
    procedure: "",
    moreParas: null,
    autoSearch: false,
    action_dlg: "",
    bizPlaceList: [],
    lstBizPlace: "",
    txtBizPlace: "",
    sel_SumPos: "%",

    cbo_Type: [],
    sel_Type: "",
    sel_Quater: "",
    cbo_Quater: [],
    display: false,
    dateType: "month",
    dateLabel: "month",
    year: "",
    sel_pro: "SYS_SEL_COST_CENTER_DIALOG_2",
  }),

  watch: {
    _language(val) {
      this.selectedLanguage = val;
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
    to_date() {
      this.search();
    },
    selectedConvertCCY(val) {
      this.getExchangeRate(this.to_date, this.selectedCompany, val);
    },
    txtAccountName(val) {
      this.txtAccountCode = val;
    },
    PL_NM(val) {
      this.PL_CD = val;
    },
    sel_Type(val) {
      if (val == "1") {
        //month
        this.month = new Date().toISOString().substr(0, 7).replace("-", "");
        this.display = false;
        this.dateType = "month";
        this.dateLabel = "month";
        this.from_date = this.month + "01";
        this.to_date = this.month + this._maxDateOfMonth(this.month);
      } else if (val == "2") {
        this.cbo_Quater = [];
        this.cbo_Quater = [
          {
            CODE: 1,
            NAME: "I",
          },
          {
            CODE: 2,
            NAME: "II",
          },
          {
            CODE: 3,
            NAME: "III",
          },
          {
            CODE: 4,
            NAME: "IV",
          },
        ];
        this.display = true;
        this.sel_Quater = 1;
        this.dateType = "year";
        this.dateLabel = "quarter";
      } else if (val == "6") {
        //half of year
        this.cbo_Quater = [];
        this.cbo_Quater = [
          {
            CODE: 5,
            NAME: "First half of year",
          },
          {
            CODE: 6,
            NAME: "Second half of year",
          },
        ];
        this.display = true;
        this.sel_Quater = 5;
        this.dateType = "year";
        this.dateLabel = "year";
      } else if (val == "3") {
        //year
        this.from_date = this.year + "0101";
        this.to_date = this.year + "1231";
        this.display = false;
        this.dateType = "year";
        this.dateLabel = "year";
      } else {
        this.display = false;
        this.dateType = "other";
        this.dateLabel = "other";
      }
    },
    sel_Quater() {
      this.updateQuarterDate();
    },
    month(val) {
      if (val) {
        this.from_date = val + "01";
        this.to_date = val + this._maxDateOfMonth(val);
      }
    },
    year(val) {
      if (val && this.sel_Type == "3") {
        //year
        this.from_date = val + "0101";
        this.to_date = val + "1231";
      } else if (val && (this.sel_Type == "2" || this.sel_Type == "6")) {
        this.updateQuarterDate();
      }
    },
  },
  async created() {
    this.selectedCompany = this.user.TCO_COMPANY_PK;
    const seft = this;
    this.getCompanyList();
    const commoncode = await this._getCommonCode2(["ACAB0020", "EACBK020", "COAB0070", "ACAB0110", "ACBG0040", "EACBK056"], this.selectedCompany);
    //this.levelList = commoncode[0];
    const result_levelList = await this._getCommonCode("ACAB0020", "");
    this.levelList = result_levelList;

    //this.acntGroupList = commoncode[1];
    const result_AcntGroup = await this._getCommonCode("EACBK020", "");
    this.acntGroupList = result_AcntGroup;
    //this.languageList = commoncode[2];
    //this.selectedLanguage = this.curLang.CODE;
    const result_Lang = await this._getCommonCode("COAB0070", "");
    this.languageList = result_Lang;
    this.selectedLanguage = this.curLang.CODE;
    //this.convertCCYList = commoncode[3];
    const result_convertCCYList = await this._getCommonCode("ACAB0110", "");
    this.convertCCYList = result_convertCCYList;
    //this.cbo_Type = commoncode[5];
    const result_TypeList = await this._getCommonCode("EACBK056", "");
    this.cbo_Type = result_TypeList;
    const result = commoncode[4];
    result.forEach((e) => {
      if (e.DEF_YN == "Y") {
        seft.txtBookCCY = e.CODE;
        self.selectedConvertCCY = e.CODE;
        self.precision = e.VAL3;
      }
    });
    this.txtBookExRate = await this._getExchangeRate(this.to_date, this.selectedCompany, this.txtBookCCY);
    this.getExchangeRate(this.to_date, this.selectedCompany, this.selectedConvertCCY);

    this.selectedConvertCCY = self.selectedConvertCCY;
    const result_status = await this._getCommonCode("ACBG0010", "");
    this.statusList = [...result_status.filter((x) => x.VAL1 == "Y")];

    const dso_bizplace_list = {
      type: "list",
      selpro: "SYS_SEL_BIZ_PLACE_V2",
      para: [this.selectedCompany, this.user.PK],
    };
    this.bizPlaceList = await this._dsoCall(dso_bizplace_list, "select", false);
    if (this.bizPlaceList.length > 0) {
      this.lstBizPlace = this.bizPlaceList[0].PK;
    }
  },
  computed: {
    limitHeight() {
      return this.windowHeight - 300;
    },
    amtTypeList() {
      return [
        {
          CODE: "1",
          NAME: this.$t("transaction"),
        },
        {
          CODE: "2",
          NAME: this.$t("book"),
        },
        {
          CODE: "3",
          NAME: this.$t("trans_book"),
        },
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
        {
          PK: "Y",
          TEXT: this.$t("posting"),
        },
        {
          PK: "N",
          TEXT: this.$t("summary"),
        },
        {
          PK: "%",
          TEXT: this.$t("select_all", "common"),
        },
      ];
    },
    user() {
      return this.$store.getters["auth/user"];
    },
    searchTypeList() {
      return [
        {
          text: this.$t("obj_id"),
          value: "OBJ_ID",
        },
        {
          text: this.$t("obj_name"),
          value: "OBJ_NAME",
        },
      ];
    },
    grdHeader() {
      let head1 = [];
      self = this;
      head1 = [
        {
          dataField: "AC_CD",
          caption: this.$t("account_code"),
          width: "100",
        },
        {
          dataField: "AC_NM",
          caption: this.$t("account_name"),
          width: "150",
        },
        {
          dataField: "AC_LNM",
          caption: this.$t("account_name_local"),
          width: "150",
        },
        {
          dataField: "AC_KNM",
          caption: this.$t("account_name_foreign"),
          width: "150",
        },
        {
          caption: this.$t("pl"),
          columns: [
            {
              caption: this.$t("code"),
              dataField: "PL_CD",
              width: "100",
            },
            {
              caption: this.$t("name"),
              dataField: "PL_NM",
              width: "100",
            },
          ],
        },
      ];
      const head2 = [
        {
          caption: this.$t("beginning_balance_book"),
          columns: [
            {
              dataField: "DR_OP",
              caption: this.$t("debit"),
              dataType: "number",
              formatFloat: 0,
              summaryType: "sum",
              width: "100",
            },
            {
              dataField: "CR_OP",
              caption: this.$t("credit"),
              dataType: "number",
              formatFloat: 0,
              summaryType: "sum",
              width: "100",
            },
          ],
        },
        {
          caption: this.$t("period_balance_book"),
          columns: [
            {
              dataField: "DR_PS",
              caption: this.$t("debit"),
              dataType: "number",
              formatFloat: 0,
              summaryType: "sum",
              width: "100",
            },
            {
              dataField: "CR_PS",
              caption: this.$t("credit"),
              dataType: "number",
              formatFloat: 0,
              summaryType: "sum",
              width: "100",
            },
          ],
        },
        {
          caption: this.$t("cumulative_book"),
          columns: [
            {
              dataField: "DR_ACC",
              caption: this.$t("debit"),
              dataType: "number",
              formatFloat: 0,
              summaryType: "sum",
              width: "100",
            },
            {
              dataField: "CR_ACC",
              caption: this.$t("credit"),
              dataType: "number",
              formatFloat: 0,
              summaryType: "sum",
              width: "100",
            },
          ],
        },
        {
          caption: this.$t("ending_balance_book"),
          columns: [
            {
              dataField: "DR_BL",
              caption: this.$t("debit"),
              dataType: "number",
              formatFloat: 0,
              summaryType: "sum",
              width: "100",
            },
            {
              dataField: "CR_BL",
              caption: this.$t("credit"),
              dataType: "number",
              formatFloat: 0,
              summaryType: "sum",
              width: "100",
            },
          ],
        },
      ];

      return head1.concat(head2);
    },
  },

  methods: {
    async getExchangeRate(p_date, p_tco_company_pk, p_ccy) {
      this.txtConvertExRate = await this._getExchangeRate(p_date, p_tco_company_pk, p_ccy);
    },
    updateQuarterDate() {
      if (this.sel_Quater == "1") {
        this.from_date = this.year + "0101";
        this.to_date = this.year + "0331";
      } else if (this.sel_Quater == "2") {
        this.from_date = this.year + "0401";
        this.to_date = this.year + "0630";
      } else if (this.sel_Quater == "3") {
        this.from_date = this.year + "0701";
        this.to_date = this.year + "0930";
      } else if (this.sel_Quater == "4") {
        this.from_date = this.year + "1001";
        this.to_date = this.year + "1231";
      } else if (this.sel_Quater == "5") {
        this.from_date = this.year + "0101";
        this.to_date = this.year + "0630";
      } else if (this.sel_Quater == "6") {
        this.from_date = this.year + "0701";
        this.to_date = this.year + "1231";
      }
    },
    onRowPrepared(e) {
      if (e.rowType == "data") {
        e.rowElement.style.backgroundColor = e.data.COLOR;
      }
    },
    openAccountDialog() {
      this.$refs.accountDialog.dialogIsShow = true;
    },
    mappingAccount(item) {
      this.txtAccountCode = item.AC_CD;
      this.txtAccountName = item.AC_CD + " - " + item.AC_NM;
    },
    onClearACC() {
      this.txtAccountCode = "";
      this.txtAccountName = "";
    },
    async getCompanyList() {
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: [this.user.PK],
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.companyList = result;
      } else {
        this.companyList = [];
      }
    },
    async onChangeCompany() {
      this.bizPlaceList = [];
      const dso_bizplace_list = {
        type: "list",
        selpro: "SYS_SEL_BIZ_PLACE_v2",
        para: [this.selectedCompany, this.user.PK],
      };
      this.bizPlaceList = await this._dsoCall(dso_bizplace_list, "select", false);
      if (this.bizPlaceList.length > 0) {
        this.lstBizPlace = this.bizPlaceList[0].PK;
      }
    },
    async search() {
      this.$refs.grid_data.loadData();
      // const dso = {
      //   type: "grid",
      //   selpro: "AC_SEL_6045032_DETAIL",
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
      //     this.PL_CD,
      //     this.lstBizPlace
      //   ],
      // };
      // const result = await this._dsoCall(dso, "select", false);
      // if (result) {
      //   this.dataList = result;
      // } else {
      //   this.dataList = [];
      // }
    },
    onRowDblClick({ rowType, data }) {
      console.log(data);
      if (rowType === "data") {
        this.accountItem = {
          PK: data.TAC_ABACCTCODE_PK,
          CODE: data.AC_CD,
          NAME: data.AC_NM,
        };
        this.plItem = {
          PK: data.TAC_ABPL_PK,
          CODE: data.PL_CD,
          NAME: data.PL_NM,
        };
        this.txtBizPlace = data.TCO_BUSPLACE_PK;
        this.$refs.SlforPLDialog.dialogIsShow = true;
      }
    },
    openPLDialog() {
      // this.sel_pro = "SYS_SEL_COST_CENTER_DIALOG_2";
      //console.log(this.sel_pro);
      // this.$refs.refPLCenter.dialogIsShow = true;
      this.$refs.plUnitDialog.dialogIsShow = true;
    },
    // mappingPL(item) {
    //     this.TAC_ABPL_PK = item.PK;
    //     this.PL_NM = item.NAME;
    //     this.PL_CD = item.CODE;
    // },
    mappingPlUnit(item) {
      this.TAC_ABPL_PK = item.PK;
      this.PL_NM = item.PL_NM;
      this.PL_CD = item.PL_CD;
    },
    DLG_POP(obj) {
      var header = [];
      this.action_dlg = obj;
      this.dialogTitle = "";
      this.codeLabel = "";
      this.nameLabel = "";
      this.dynamicHeader = header;
      this.procedure = "";
      this.moreParas = null;
      switch (obj) {
        case "PL_UNIT":
          this.header = [
            {
              dataField: "PL_CD",
              caption: this.$t("pl_code"),
              width: 200,
            },
            {
              dataField: "PL_NM",
              caption: this.$t("pl_nm"),
            },
            {
              dataField: "PLC_CD",
              caption: this.$t("plc_cd"),
              width: 200,
            },
            {
              dataField: "PLC_NM",
              caption: this.$t("plc_nm"),
            },
          ];
          this.dialogTitle = this.$t("pl_center");
          this.codeLabel = this.$t("pl_code");
          this.nameLabel = this.$t("pl_name");
          this.dynamicHeader = this.header;
          this.procedure = "AC_SEL_PL_COMM_POPUP";
          this.moreParas = ["PL"];
          break;
      }
      this.autoSearch = true;
      this.$refs.dlg_pop.dialogIsShow = true;
    },
    CallBack_DLG(item) {
      switch (this.action_dlg) {
        case "PL_UNIT":
          this.TAC_ABPL_PK = item.PL_PK;
          this.PL_NM = item.PL_CD + " - " + item.PL_NM;
          this.PL_CD = item.PL_CD;
          break;
      }
    },
    onClearPL() {
      this.TAC_ABPL_PK = "";
      this.PL_NM = "";
      this.PL_CD = "";
    },
    async On_Print() {
      var company_info = this.companyList.find((x) => x.PK == this.selectedCompany);
      const cbo_ReportExcel = await this._getCommonCode("ACRPT01", "");
      var report_info = cbo_ReportExcel.find((x) => x.CODE == "6045032");
      if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
        var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "ACRPT01";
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
          P_LANG: this.selectedLanguage,
          P_FR_DT: this.from_date,
          P_TO_DT: this.to_date,
          P_STATUS: this.selectedStatus,
          P_LEVEL: this.selectedLevel,
          P_POSSUM: this.selectedAccountType,
          P_ACCD: this.txtAccountCode,
          P_ACGROUP: this.selectedAcntGroup,
          P_CCY: this.selectedConvertCCY,
          P_EX_RATE: this.txtConvertExRate,
          P_BK_RATE: this.txtBookExRate,
          P_UNIT: this.txtDivideUnit,
          P_PL: this.PL_CD,
          P_TCO_BUSPLACE_PK: this.lstBizPlace,
        },
      ];
      var file_nm = report_info.VAL1 + "_" + this.user.USER_ID + ".xlsx";
      var url_path = "/report/" + report_info.VAL1 + "/" + report_info.VAL3;
      try {
        const result = await this.$axios.$get(url_path, {
          responseType: "blob",
          params: {
            para: param,
          },
        });
        if (result) {
          this._ExcelSaveAs(result, file_nm);
        } else {
          this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
        }
      } catch (e) {
        this.showNotification("danger", e.message, "", 4000);
      }
    },
  },
};
</script>
