<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
  <v-container fluid class="pa-0" v-resize="onResize">
    <v-row no-gutters class="pl-2 pt-2">
      <v-col cols="12">
        <v-card>
          <v-row no-gutters>
            <v-col cols="12" class="pl-7 pt-3 pb-3">
              <div class="d-flex justify-end">
                <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="On_Click('SEARCH')" :disabled="isProcessing" />
                <BaseButton icon_type="excel" :btn_text="$t('excel')" @onclick="OnPrint()" :disabled="isProcessing" />
              </div>
            </v-col>
          </v-row>
          <!---col 1--->
          <v-row no-gutters>
            <v-col cols="4" class="pl-7">
              <BaseSelect :label="$t('company')" v-model="sel_Company" :lstData="cbo_Company" item-value="PK" item-text="TEXT" />
            </v-col>
            <v-col cols="4" class="pl-3 ml-3">
              <v-text-field dense :readonly="true" hide-details validate-on-blur :rules="validationRule.require" :label="$t('asset_acc')" v-model="txt_AssetAC_nm">
                <template v-slot:append>
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-icon v-on="on" :color="currentTheme" @click="On_Click('ASSET_ACC')">mdi-window-restore</v-icon>
                    </template>
                  </v-tooltip>
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-icon v-on="on" :color="currentTheme" @click="(txt_AssetAC_cd = ''), (txt_AssetAC_nm = ''), (txt_AssetAC_pk = '')">mdi-eraser</v-icon>
                    </template>
                  </v-tooltip>
                </template>
              </v-text-field>
            </v-col>
            <v-col cols="3" class="pl-3 ml-3">
              <BaseSelect :label="$t('status')" v-model="sel_Status" :lstData="cbo_Status" item-value="CODE" item-text="NAME" />
            </v-col>
          </v-row>
          <!---col 2--->
          <v-row no-gutters>
            <v-col cols="2" class="pt-3 pl-7">
              <BaseSelect :label="$t('biz_place')" v-model="lstBizPlace" :lstData="bizPlaceList" item-value="PK" item-text="TEXT" />
            </v-col>
            <v-col cols="2" class="pt-3 pl-7">
              <BaseSelect :label="$t('kind')" v-model="sel_Kind" :lstData="cbo_Kind" item-value="CODE" item-text="NAME" />
            </v-col>
            <v-col cols="4" class="pt-3 pl-3 ml-3">
              <v-text-field dense :readonly="true" hide-details validate-on-blur :rules="validationRule.require" :label="$t('depr_acc')" v-model="txt_DeprAC_nm">
                <template v-slot:append>
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-icon v-on="on" :color="currentTheme" @click="On_Click('DEPR_ACC')">mdi-window-restore</v-icon>
                    </template>
                  </v-tooltip>
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-icon v-on="on" :color="currentTheme" @click="(txt_DeprAC_cd = ''), (txt_DeprAC_nm = ''), (txt_DeprAC_pk = '')">mdi-eraser</v-icon>
                    </template>
                  </v-tooltip>
                </template>
              </v-text-field>
            </v-col>
            <v-col cols="3" class="pt-3 pl-3 ml-3">
              <v-text-field dense :readonly="true" hide-details validate-on-blur background-color="yellow lighten-4" :rules="validationRule.require" :label="$t('department')" v-model="txt_Depar_nm">
                <template v-slot:append>
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-icon v-on="on" :color="currentTheme" @click="On_Open_Depart">mdi-window-restore</v-icon>
                    </template>
                  </v-tooltip>
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-icon v-on="on" :color="currentTheme" @click="(txt_Depar_cd = ''), (txt_Depar_nm = ''), (txt_Depar_pk = '')">mdi-eraser</v-icon>
                    </template>
                  </v-tooltip>
                </template>
              </v-text-field>
            </v-col>
          </v-row>
          <!---col 3--->
          <v-row no-gutters>
            <v-col cols="2" class="pl-7 pt-3">
              <BaseDatePicker :label="$t('fr_date')" v-model="dt_from" month default />
            </v-col>
            <v-col cols="2" class="pl-7 pt-3">
              <BaseDatePicker :label="$t('to_date')" v-model="dt_to" month default />
            </v-col>
            <v-col cols="4" class="pl-3 pt-3 ml-3">
              <v-text-field dense :readonly="true" hide-details validate-on-blur :rules="validationRule.require" :label="$t('expe_acc')" v-model="txt_ExpeAC_nm">
                <template v-slot:append>
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-icon v-on="on" :color="currentTheme" @click="On_Click('EXPE_ACC')">mdi-window-restore</v-icon>
                    </template>
                  </v-tooltip>
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-icon v-on="on" :color="currentTheme" @click="(txt_ExpeAC_cd = ''), (txt_ExpeAC_nm = ''), (txt_ExpeAC_pk = '')">mdi-eraser</v-icon>
                    </template>
                  </v-tooltip>
                </template>
              </v-text-field>
            </v-col>
            <v-col cols="3" class="pl-3 pt-3 ml-3">
              <BaseSelect :label="$t('report_type')" v-model="sel_Reporttype" :lstData="cbo_Reporttype" item-value="CODE" item-text="NAME" />
            </v-col>
          </v-row>
          <!---col 4--->
          <v-row no-gutters class="pb-3">
            <v-col cols="4" class="pl-7 pt-3">
              <BaseSelect :label="$t('asset_type')" v-model="sel_Assettype" :lstData="cbo_Assettype" item-value="CODE" item-text="NAME" />
            </v-col>
            <v-col cols="4" class="pl-3 pt-3 ml-3">
              <BaseInput :label="$t('asset_name')" v-model="txt_Asset_NM" />
            </v-col>
            <v-col cols="3" class="pl-3 pt-3 ml-3">
              <BaseSelect :label="$t('language')" v-model="sel_Lang" :lstData="cbo_Lang" item-value="CODE" item-text="NAME" />
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>
    <v-row no-gutters>
      <v-col cols="12" class="pt-2">
        <DataGridView
          ref="grdData"
          :max_height="this.windowHeight - 330"
          :header="headers"
          sel_procedure="AC_SEL_6070060_01"
          :filter_paras="[this.sel_Company, this.sel_Kind, this.txt_Depar_pk, this.dt_from, this.dt_to, this.txt_AssetAC_pk, this.txt_DeprAC_pk, this.txt_ExpeAC_pk, this.sel_Status, this.txt_Bookccy, this.txt_Asset_NM, this.sel_Assettype, this.lstBizPlace, this.sel_Lang]"
          select_mode="MultipleHideBox"
          :auto_load="false"
          @is_process="isProcessing = $event"
          @onRowPrepared="onRowPrepared"
        />
      </v-col>
    </v-row>
    <v-dialog v-model="dlg_GetDPM" width="500">
      <v-card class="pl-10 pr-10">
        <v-row>
          <v-col cols="8" class="pl-7">
            <v-select dense hide-details item-value="PK" item-text="TEXT" :label="$t('company')" :items="cbo_Company_p" v-model="sel_Company_p"></v-select>
          </v-col>
          <v-col cols="2">
            <v-btn icon tile color="success" :disabled="false" @click="DXG_GridData_POP">
              <v-icon>mdi-magnify</v-icon>
            </v-btn>
          </v-col>
          <v-col cols="2">
            <v-btn icon tile color="success" :disabled="false" @click="On_GETDPM"> <v-icon>mdi-hand-pointing-right</v-icon>{{ $t("selected") }} </v-btn>
          </v-col>
        </v-row>
      </v-card>
      <v-card class="pl-10 pr-10">
        <v-row>
          <v-col cols="12">
            <v-treeview activatable dense hoverable return-object transition class="pointer" item-key="PK" item-text="PLC_INFO" :active.sync="active" :color="currentTheme" :items="listTreeDep" @update:active="onSelectAccNode"> </v-treeview>
          </v-col>
        </v-row>
      </v-card>
    </v-dialog>
    <alert-dialog ref="alertDialog"></alert-dialog>
    <dynamic-dialog ref="dlg_ACC" :companyPK="user.TCO_COMPANY_PK" :header="dynamicHeader" :codeLabel="codeLabel" :nameLabel="nameLabel" :dialogTitle="dialogTitle" :procedure="procedure" :moreParas="moreParas" :autoSearch="autoSearch" @returnData="CallBack_DLG_ACC"></dynamic-dialog>
  </v-container>
</template>
<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= -->

<script>
/*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import DatePicker from "@/components/control/DatePicker";
import DateControl from "@/components/control/DateControl";
import NumberControl from "@/components/control/NumberControl.vue";
import DynamicDialog from "@/components/dialog/DynamicDialog";
import AccountDialog from "@/components/dialog/AccountDialog";
import listToTree from "list-to-tree-lite";
/*==================================================================== END IMPORT COMPONENT & BEGIN export default==================================================================*/
export default {
  /*############### DEFAULT #######################*/
  layout: "default",
  middleware: "user",
  /*############### components ####################*/
  components: {
    ConfirmDialog,
    AlertDialog,
    DatePicker,
    DateControl,
    NumberControl,
    DynamicDialog,
    AccountDialog,
  },
  /*############### data ##########################*/
  data: () => ({
    cbo_Company: [],
    sel_Company: "",
    cbo_Company_p: [],
    sel_Company_p: "",
    txt_AssetAC_cd: "",
    txt_AssetAC_nm: "",
    txt_AssetAC_pk: "",
    cbo_Status: [],
    sel_Status: "",

    cbo_Kind: [],
    sel_Kind: "",
    txt_DeprAC_cd: "",
    txt_DeprAC_nm: "",
    txt_DeprAC_pk: "",
    txt_Depar_cd: "",
    txt_Depar_nm: "",
    txt_Depar_pk: "",

    dt_from: "",
    dt_to: "",
    txt_ExpeAC_cd: "",
    txt_ExpeAC_nm: "",
    txt_ExpeAC_pk: "",
    cbo_Reporttype: "",
    sel_Reporttype: "",

    cbo_Assettype: [],
    sel_Assettype: "",
    txt_Asset_NM: "",
    cbo_Lang: [],
    sel_Lang: "",
    txt_Bookccy: "",

    dxg_data: [],
    ARR_ITEM: [],
    dlg_GetDPM: false,
    active: [],
    /*****Pop Up *****/
    dynamicHeader: [],
    codeLabel: "",
    nameLabel: "",
    dialogTitle: "",
    procedure: "",
    moreParas: null,
    autoSearch: false,
    action_dlg_acc: "AC1",
    listTreeDep: [],
    lstBizPlace: "",
    bizPlaceList: [],
    excelJS: require("@/plugins/exceljs.js"),
  }),
  /*############### created #######################*/
  async created() {
    self = this;
    this.selectedCompany = this.user.TCO_COMPANY_PK;
    this.getCompanyList();
    const commoncode = await this._getCommonCode2(["ACDF0071", "ACDF0010", "COAB0070", "ACDF0070", "GFQC0025", "ACBG0040"], this.selectedCompany);
    // this.cbo_Reporttype = commoncode[0];
    //this.sel_Reporttype = this.cbo_Reporttype[0].CODE;
    this.cbo_Kind = commoncode[1];
    this.cbo_Kind.push({ CODE: "ALL", NAME: this.$t("select all") });
    this.sel_Kind = "ALL";
    const result_rpt = await this._getCommonCode("ACDF0071", "");
    this.cbo_Reporttype = result_rpt;
    this.cbo_Reporttype.forEach((e) => {
      if (e.DEF_YN == "Y") {
        this.sel_Reporttype = e.CODE;
      }
    });

    // this.sel_Status =  [...result_status.filter(x => x.VAL1 == 'Y')];
    this.cbo_Lang = commoncode[2];
    this.sel_Lang = this.cbo_Lang.length > 0 ? this.cbo_Lang[0].CODE : "";
    this.cbo_Status = commoncode[3];
    this.sel_Status = this.cbo_Status.length > 0 ? this.cbo_Status[0].CODE : "";
    this.cbo_Assettype = commoncode[4];
    this.cbo_Assettype.push({ CODE: "ALL", NAME: this.$t("all") });
    this.sel_Assettype = "ALL";
    const result = commoncode[5];
    result.forEach((e) => {
      if (e.DEF_YN == "Y") {
        this.txt_Bookccy = e.CODE;
        self.precision = e.VAL3;
      }
    });
    console.clear();
  },
  /*############### watch ######################*/
  watch: {
    sel_Company(val) {
      if (val) {
        this.getBiz_place();
      }
    },
  },
  /*############### computed ######################*/
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this.windowHeight - 260;
    },

    headers() {
      const self = this;
      return [
        {
          dataField: "NO",
          caption: this.$t("no"),
          allowEditing: false,
        },
        {
          dataField: "FA_CD",
          caption: this.$t("fa_cd"),
          allowEditing: false,
        },
        {
          dataField: "FA_NM",
          caption: this.$t("fa_nm"),
          allowEditing: false,
          width: 250,
        },
        {
          dataField: "PL_NM",
          caption: this.$t("pl_nm"),
          allowEditing: false,
          width: 150,
        },
        {
          dataField: "FA_KIND_CD",
          caption: this.$t("fa_kind_cd"),
        },
        {
          dataField: "FA_QTY",
          caption: this.$t("fa_qty"),
          allowEditing: false,
          dataType: "number",
        },
        {
          dataField: "FA_USE_DATE",
          caption: this.$t("fa_use_date"),
          allowEditing: false,
          dataType: "date",
          format: this.curLang.DATE_FORMAT,
        },
        {
          dataField: "FA_DEPR_DATE",
          caption: this.$t("fa_depr_date"),
          allowEditing: false,
          dataType: "date",
          format: this.curLang.DATE_FORMAT,
        },
        {
          dataField: "FA_DEPR_DATE_ORG",
          caption: this.$t("org_date"),
          allowEditing: false,
          dataType: "date",
          format: this.curLang.DATE_FORMAT,
        },
        {
          dataField: "FA_DEPR_YYYY",
          caption: this.$t("fa_depr_yyyy"),
          allowEditing: false,
          width: 100,
        },
        {
          dataField: "FA_DEPR_MM",
          caption: this.$t("fa_depr_mm"),
          allowEditing: false,
          width: 100,
        },
        {
          dataField: "FA_COST",
          caption: this.$t("fa_cost"),
          allowEditing: false,
          dataType: "number",
          formatFloat: this.txt_Bookccy == "VND" ? 0 : 2,
          summaryType: "sum",
        },
        {
          dataField: "FA",
          caption: this.$t("fa"),
          allowEditing: false,
          dataType: "number",
          formatFloat: this.txt_Bookccy == "VND" ? 0 : 2,
          summaryType: "sum",
        },
        {
          dataField: "FD_DAMT",
          caption: this.$t("fd_damt"),
          allowEditing: false,
          dataType: "number",
          formatFloat: this.txt_Bookccy == "VND" ? 0 : 2,
          summaryType: "sum",
        },
        {
          dataField: "FA_DEPR_ACCUM",
          caption: this.$t("fa_depr_accum"),
          allowEditing: false,
          dataType: "number",
          formatFloat: this.txt_Bookccy == "VND" ? 0 : 2,
          summaryType: "sum",
        },
        {
          dataField: "FA_REMAIN_AMT",
          caption: this.$t("fa_remain_amt"),
          allowEditing: false,
          dataType: "number",
          formatFloat: this.txt_Bookccy == "VND" ? 0 : 2,
          summaryType: "sum",
        },
        {
          dataField: "AC_CD",
          caption: this.$t("ac_cd"),
          allowEditing: false,
        },
        {
          dataField: "DERP_CD",
          caption: this.$t("derp_cd"),
          allowEditing: false,
        },
        {
          dataField: "EXEPE_CD",
          caption: this.$t("exepe_cd"),
          allowEditing: false,
        },
      ];
    },
  },
  /*############### mounted #######################*/
  mounted() {
    this.sel_Company = this.user.TCO_COMPANY_PK;
    this.sel_Company_p = this.user.TCO_COMPANY_PK;
  },
  /*############### methods #######################*/
  methods: {
    async getCompanyList() {
      const dso = { type: "list", selpro: "sys_sel_list_company", para: [this.user.PK] };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.cbo_Company = result;
        this.cbo_Company_p = result;
        this.sel_Company = this.cbo_Company[0].PK;
      } else {
        this.cbo_Company = [];
        this.cbo_Company_p = [];
        this.sel_Company = "";
      }
    },
    async getBiz_place() {
      const dso_bizplace_list = {
        type: "list",
        selpro: "SYS_SEL_BIZ_PLACE_V2",
        para: [this.sel_Company, this.user.PK],
      };
      this.bizPlaceList = await this._dsoCall(dso_bizplace_list, "select", false);
      if (this.bizPlaceList.length > 0) {
        this.lstBizPlace = this.bizPlaceList[0].PK;
      }
    },
    onRowPrepared(e) {
      if (e.rowType == "data") {
        if (e.data.FA_COST != "1") {
          e.rowElement.style.fontWeight = "bold";
        }

        if (e.data.ORD == "4") {
          var prn_color = "RED";
          e.rowElement.style.color = prn_color;
        }

        if (e.data.ORD == "0") {
          var prn_color = "#e6f2ff";
          e.rowElement.style.backgroundColor = prn_color;
          e.rowElement.style.color = "#0080ff";
        }
      }
    },
    /*************POP UP***************/
    On_Click(obj) {
      switch (obj) {
        case "ASSET_ACC":
          this.DLG_ACC("AC1");
          break;
        case "DEPR_ACC":
          this.DLG_ACC("AC2");
          break;
        case "EXPE_ACC":
          this.DLG_ACC("AC3");
          break;
        case "SEARCH":
          this.DXG_GridData(obj);
          break;
      }
    },
    DLG_ACC(obj) {
      var header = [
        {
          dataField: "AC_CODE",
          caption: this.$t("code"),
          width: 200,
        },
        {
          dataField: "AC_CD",
          caption: this.$t("ac_code"),
          width: 200,
        },
        {
          dataField: "ACC_NM",
          caption: this.$t("acc_nm"),
        },
      ];
      this.action_dlg_acc = obj;
      this.dialogTitle = this.$t("account");
      this.codeLabel = this.$t("ac_cd");
      this.nameLabel = this.$t("acc_name");
      this.dynamicHeader = header;
      this.procedure = "AC_SEL_GROUP_CODE";
      switch (obj) {
        case "AC1":
          this.moreParas = ["A", "AF001"];
          break;
        case "AC2":
          this.moreParas = ["A", "AD001"];
          break;
        case "AC3":
          this.moreParas = ["A", "AE002"];
          break;
      }
      this.autoSearch = true;
      this.$refs.dlg_ACC.dialogIsShow = true;
    },
    CallBack_DLG_ACC(item) {
      switch (this.action_dlg_acc) {
        case "AC1":
          this.txt_AssetAC_nm = item.AC_CD + " - " + item.ACC_NM;
          this.txt_AssetAC_cd = item.AC_CD;
          this.txt_AssetAC_pk = item.TAC_ABACCTCODE_PK;
          break;
        case "AC2":
          this.txt_DeprAC_nm = item.AC_CD + " - " + item.ACC_NM;
          this.txt_DeprAC_cd = item.AC_CD;
          this.txt_DeprAC_pk = item.TAC_ABACCTCODE_PK;
          break;
        case "AC3":
          this.txt_ExpeAC_nm = item.AC_CD + " - " + item.ACC_NM;
          this.txt_ExpeAC_cd = item.AC_CD;
          this.txt_ExpeAC_pk = item.TAC_ABACCTCODE_PK;
          break;
      }
    },
    async DXG_GridData(obj) {
      var sp = "";
      switch (obj) {
        case "SEARCH":
          this.$refs.grdData.loadData();
          // this.sp = "AC_SEL_6070060_01";
          break;
      }
      // const dso = { type: 'grid',  selpro: this.sp, para: [this.sel_Company, this.sel_Kind, this.txt_Depar_pk,  this.dt_from, this.dt_to, this.txt_AssetAC_pk, this.txt_DeprAC_pk, this.txt_ExpeAC_pk, this.sel_Status, this.txt_Bookccy , this.txt_Asset_NM , this.sel_Assettype, this.lstBizPlace, this.sel_Lang] }
      //console.log(dso);
      //this.dxg_data = await this._dsoCall(dso, 'select', false) ;
    },
    On_Open_Depart() {
      this.dlg_GetDPM = true;
    },
    onSelectAccNode() {
      if (!this.active.length) {
        this.selectedNode = [];
        this.txt_Depar_pk = "";
      } else {
        this.selectedNode = { ...this.active[0] };
      }
    },
    On_GETDPM() {
      this.txt_Depar_pk = this.selectedNode.PK;
      this.txt_Depar_nm = this.selectedNode.PLC_INFO;
      this.dlg_GetDPM = false;
    },
    _format_amt({ value }) {
      var l_round = this.txt_Bookccy == "VND" ? 0 : 2;
      return `${this._formatNumber(value, l_round)}`;
    },
    async DXG_GridData_POP() {
      const dso = { type: "list", selpro: "AC_SEL_6070050_POP_01", para: [this.sel_Company_p] };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.listTreeDep = listToTree(result, { idKey: "PK", parentKey: "P_PK" /*, childrenKey: 'childMenu'*/ });
      } else {
        this.listTreeDep = [];
      }
    },
    onRowPrepared(e) {
      if (e.rowType == "data") {
        e.rowElement.style.backgroundColor = "#FFFFFF";
      }
    },
    async OnPrint() {
      var l_not_para = "Not para";
      var BizPlace_info = this.bizPlaceList.find((x) => x.PK == this.lstBizPlace);
      var report_info = this.cbo_Reporttype.find((x) => x.CODE == this.sel_Reporttype);
      var company_info = this.cbo_Company.find((x) => x.PK == this.sel_Company);

      if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
        var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "ACDF0071";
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
          P_COMPANY: this.sel_Company,
          P_FR_DATE: this.dt_from,
          P_FR_TO: this.dt_to,
          P_KIND_CODE: this.sel_Kind,
          P_DERT: this.txt_Depar_pk,
          P_STATUS: this.sel_Status,
          P_ASSET_TYPE: this.sel_Assettype,
          P_ACC_CD: this.txt_AssetAC_cd,
          P_LANG: this.sel_Lang,
          P_BOOK_CCY: this.txt_Bookccy,
          P_TCO_BUSPLACE_PK: this.lstBizPlace,
          P_BIZ_ID: BizPlace_info.NAME,
          P_BIZ_NM: BizPlace_info.LOC_NM,
          P_BIZ_TAX: BizPlace_info.TAX_CD,
          P_BIZ_ADD: BizPlace_info.ADDR_NM1,
          P_NOT_PARA: l_not_para,
        },
      ];
      var file_nm = report_info.VAL3 + "_" + this.user.USER_ID + ".xlsx";
      var url_path = "/report/" + report_info.VAL1 + "/" + report_info.VAL3;
      var R_FILE_TYPE = report_info.VAL8 == "" || report_info.VAL8 == "null" || report_info.VAL8 == null ? ".xlsx" : report_info.VAL8;
      var url_file = report_info.VAL2 + "/" + report_info.VAL3;

      try {
        if (report_info.VAL5 != undefined && report_info.VAL5 == "VueJs") {
          let exceljs = this.excelJS;
          if (!!exceljs) {
            exceljs = exceljs.default;
          }
          await exceljs.createWorkbook(this, url_file + ".xlsx");
          const dsoComp = { type: "list", selpro: "AC_RPT_6070060_HEADER", para: [this.sel_Company, this.lstBizPlace, this.dt_from, this.dt_to, this.sel_Lang] };
          const dso = { type: "list", selpro: "AC_RPT_6070060_PL_NC", para: [this.dt_from, this.dt_to, this.sel_Company, this.sel_Kind, this.txt_Depar_pk, this.sel_Status, this.sel_Assettype, this.txt_AssetAC_cd, this.sel_Lang, this.lstBizPlace] };
          let dataComp = await this._dsoCall(dsoComp, "select", false);
          let _datas = await this._dsoCall(dso, "select", false);
          // console.log("OnPrint [vng-304] _datas:", _datas);
          for (let i = 0; i < _datas.length; i++) {
            _datas[i].COLOR = "";
            if (_datas[i].ORD == null && _datas[i].DEPR_YN == null && _datas[i].FA_KIND_CD == null && _datas[i].FA_CD == null) {
              _datas[i].ORD = "";
              _datas[i].FA_CD = "Grand total:";
              _datas[i].COLOR = "FF66CC";
            }
            if (_datas[i].ORD == null && _datas[i].DEPR_YN != null && _datas[i].FA_KIND_CD == null && _datas[i].FA_CD == null) {
              _datas[i].ORD = "";
              _datas[i].FA_CD = "Total:";
              _datas[i].COLOR = "FFCC00";
            }
            if (_datas[i].ORD != null && _datas[i].DEPR_YN != null && _datas[i].FA_KIND_CD != null && _datas[i].FA_CD == null) {
              _datas[i].ORD = "";
              _datas[i].FA_CD = "Sub Total:";
              _datas[i].COLOR = "99CCFF";
            } 
              if ((_datas[i].DEPR_MONTH_AMT+"").toString().trim() == null || (_datas[i].DEPR_MONTH_AMT+"").toString().trim() == "null") {
                _datas[i].DEPR_MONTH_AMT = null;
                // console.log("O111111111:", _datas[i].DEPR_MONTH_AMT)
              } else{
                _datas[i].DEPR_MONTH_AMT = Number((_datas[i].DEPR_MONTH_AMT+"").toString().trim());
                // console.log("OnPrint [vng-304] _datas[i].DEPR_MONTH_AMT:", _datas[i].DEPR_MONTH_AMT)
              }
          }

          exceljs.insertRange(this, "A1:BN5", dataComp[0]);
          exceljs.insertRange2(this, "A9:BN9", _datas);

          for (let i = 0; i < _datas.length; i++) {
            let _rowIdx = 9 + i;
            for (let j = 1; j < 66; j++) {
              let _colIdx = j;
              let cellIdx = exceljs.getCellByIndex(this, _rowIdx, _colIdx);
              if (_datas[i].COLOR != "") {
                cellIdx.fill = { type: "pattern", pattern: "solid", fgColor: { argb: _datas[i].COLOR } };
              }
            }
          }
          if (R_FILE_TYPE == ".xlsx") exceljs.dowloadWorkbook(this, file_nm + "" + R_FILE_TYPE);
          else exceljs.convertToPdfAndDownload(this, url_file + "" + R_FILE_TYPE);
        } else {
          const result = await this.$axios.$get(url_path, { responseType: "blob", params: { para: param } });
          if (result) {
            this._ExcelSaveAs(result, file_nm);
          } else {
            this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
          }
        }
      } catch (e) {
        this.showNotification("danger", e.message, "", 4000);
      }
    },
  },
};
/*==================================================================== END export default  ========================================================================================*/
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
