<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <v-row no-gutters class=" pl-2 pt-2">
        <v-col cols="10">
            <v-card>
                <v-row no-gutters>
                    <v-col cols="3" class="pl-7  pt-3">
                        <v-select dense hide-details item-value="PK" item-text="TEXT" :label="$t('company')" :items="cbo_Company" v-model="sel_Company" @change="onChangeCompany"></v-select>
                    </v-col>
                    <v-col cols="2" class="pl-7  pt-3">
                        <v-select dense hide-details :rules="validationRule.require" item-value="PK" item-text="TEXT" :label="$t('biz_place')" :items="bizPlaceList" v-model="lstBizPlace"></v-select>
                    </v-col>
                    <v-col cols="2" class="pl-5  pt-3">
                        <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('depreciation_method')" :items="cbo_DEPRE" v-model="sel_DEPRE"></v-select>
                    </v-col>
                    <v-col cols="5" class="pl-5 pr-5  pt-3">
                        <v-text-field dense :readonly="true" hide-details validate-on-blur :rules="validationRule.require" :label="$t('depr_acct')" v-model="txt_DeprAC_nm">
                            <template v-slot:append>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="On_Click('DEPR_ACC')">mdi-window-restore</v-icon>
                                    </template>
                                </v-tooltip>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="txt_DeprAC_cd = '', txt_DeprAC_nm = '', txt_DeprAC_pk = ''">mdi-eraser</v-icon>
                                    </template>
                                </v-tooltip>
                            </template>
                        </v-text-field>
                    </v-col>
                </v-row>
                <v-row>
                    <v-col cols="3" class="pl-9  pt-3">
                        <v-text-field clearable dense hide-details :label="$t('asset_code')" v-model="txt_Asset_CD"></v-text-field>
                    </v-col>
                    <v-col cols="2" class="pl-7 pt-5">
                        <date-control type='months' @returnValue="return_month"></date-control>
                    </v-col>
                    <v-col cols="2" class="pl-5 pt-5">
                        <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('type')" :items="cbo_Assettype" v-model="sel_Assettype"> </v-select>
                    </v-col>
                    <v-col cols="5" class="pl-5  pt-5 pr-7">
                        <v-text-field dense :readonly="true" hide-details validate-on-blur :rules="validationRule.require" :label="$t('expe_acct')" v-model="txt_ExpeAC_nm">
                            <template v-slot:append>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="On_Click('EXPE_ACC')">mdi-window-restore</v-icon>
                                    </template>
                                </v-tooltip>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="txt_ExpeAC_cd = '', txt_ExpeAC_nm = '', txt_ExpeAC_pk = ''">mdi-eraser</v-icon>
                                    </template>
                                </v-tooltip>
                            </template>
                        </v-text-field>
                    </v-col>
                </v-row>
            </v-card>
        </v-col>
        <v-col cols="2" class="pl-10">
            <v-card>
                <v-row no-gutters>
                    <v-col cols="2">
                        <v-btn icon tile color="cyan darken-1" :disabled="false" @click="On_Click('SEARCH')">
                            <v-icon dark> mdi-magnify</v-icon>
                        </v-btn>
                    </v-col>
                    <v-col cols="10" class="pl-13 pt-8" v-show="btn_process">
                        <v-btn icon tile color="primary" :disabled="false" @click="On_Click('PROCESS')">
                            <v-icon dark>mdi-loupe</v-icon>
                        </v-btn>
                        <v-btn icon tile color="red darken-2" :disabled="false" @click="On_Click('DELETE_PROCESS')">
                            <v-icon dark> mdi-window-close </v-icon>
                        </v-btn>
                    </v-col>
                    <v-col cols="10" class="pl-7 pt-8" v-show="btn_SLip">
                        <v-btn icon tile color="primary" :disabled="false" @click="On_Click('GENERATE')">
                            <v-icon dark> mdi-folder-plus</v-icon>
                        </v-btn>
                        <v-btn icon tile color="red darken-2" :disabled="false" @click="On_Click('DELETE_GENERATE')">
                            <v-icon dark> mdi-window-close </v-icon>
                        </v-btn>
                        <v-btn icon tile color="green darken-2" :disabled="false" @click="On_Click('VIEW_GENERATE')">
                            <v-icon dark> mdi-credit-card-multiple</v-icon>
                        </v-btn>
                    </v-col>
                </v-row>
                <v-row no-gutters>
                    <v-col cols="12" class="pl-5 pb-2 pt-2">
                        <v-radio-group dense hide-details class="ma-0 pt-0" row v-model="rd_option">
                            <v-radio :label="$t('detail')" color="orange darken-3" value="1"></v-radio>
                            <v-radio :label="$t('slip ')" color="primary" value="2"></v-radio>
                        </v-radio-group>
                    </v-col>
                </v-row>
            </v-card>
        </v-col>
    </v-row>
    <v-row no-gutters>
        <v-col cols="12" class="pt-2">
                 <DataGridView
                    ref="grid_data"
                    :header="[
                    {
                        dataField: 'FA_CD',
                        caption: this.$t('fa_cd'),
                        allowEditing: false,
                    },
                    {
                        dataField: 'FA_NM',
                        caption: this.$t('fa_nm'),
                        allowEditing: false
                    },
                    {
                        dataField: 'FA_KIND_CD',
                        caption: this.$t('fa_kind_cd'),
                        allowEditing: false
                    },
                    {
                        dataField: 'DEPR_AC_CD',
                        caption: this.$t('depr_ac_cd'),
                        allowEditing: false
                    },
                    {
                        dataField: 'EXPE_AC_CD',
                        caption: this.$t('expe_ac_cd'),
                        allowEditing: false
                    },
                    {
                        dataField: 'FA_FCOST', 
                        caption: this.$t('fa_fcost'),
                        allowEditing: false,
                        dataType: 'number', 
                        formatFloat: 2,  
                        summaryType:'sum'
                    },
                    {
                        dataField: 'FA_COST',
                        caption: this.$t('fa_cost'),
                        allowEditing: false,
                        dataType: 'number', 
                        formatFloat: 0,  
                        summaryType:'sum'
                    },
                    {
                        dataField: 'FD_DFAMT',
                        caption: this.$t('fd_dfamt'),
                        allowEditing: false,
                        dataType: 'number', 
                        formatFloat: 2,  
                        summaryType:'sum'
                    },
                    {
                        dataField: 'FD_DAMT',
                        caption: this.$t('fd_damt'),
                        allowEditing: false,
                        dataType: 'number', 
                        formatFloat: 0,  
                        summaryType:'sum'
                    },
                    {
                        dataField: 'ACC_FAMT',
                        caption: this.$t('acc_famt'),
                        allowEditing: false,
                        dataType: 'number', 
                        formatFloat: 2,  
                        summaryType:'sum'
                    },
                    {
                        dataField: 'ACC_AMT',
                        caption: this.$t('acc_amt'),
                        allowEditing: false,
                        dataType: 'number', 
                        formatFloat: 0,  
                        summaryType:'sum'
                    },
                    {
                        dataField: 'REMAIN_FAMT',
                        caption: this.$t('remain_famt'),
                        allowEditing: false,
                        dataType: 'number', 
                        formatFloat: 2,  
                        summaryType:'sum'
                    },
                    {
                        dataField: 'REMAIN_AMT',
                        caption: this.$t('remain_amt'),
                        allowEditing: false,
                        dataType: 'number', 
                        formatFloat: 0,  
                        summaryType:'sum'
                    },
                    ]"
                    select_mode="Single"
                    :auto_load="false"
                    :max_height="limitHeight"
                    sel_procedure="AC_SEL_6070045_01"
                    :filter_paras="[
                        this.sel_Company,
                        this.dt_month, 
                        this.txt_DeprAC_pk, 
                        this.txt_ExpeAC_pk, 
                        this.txt_Asset_CD, 
                        this.rd_option, 
                        this.sel_Assettype, 
                        this.lstBizPlace
                    ]"
                />
            <!-- <DxDataGrid ref="grid_data" :data-source="dxg_data" :height="limitHeight" :allow-column-resizing="true" :cache-enabled="false" :column-auto-width="$vuetify.breakpoint.smAndDown" column-resizing-mode="widget" :hoverStateEnabled="true" :no-data-text="$t('no_data')" :selection="{ mode: 'single' }" :show-borders="true" :show-column-lines="true" :show-row-lines="true">
                <DxColumn data-field="FA_CD" :caption="$t('fa_cd')"></DxColumn>
                <DxColumn data-field="FA_NM" :caption="$t('fa_nm')"></DxColumn>
                <DxColumn data-field="FA_KIND_CD" :caption="$t('fa_kind_cd')"></DxColumn>
                <DxColumn data-field="DEPR_AC_CD" :caption="$t('depr_ac_cd')"></DxColumn>
                <DxColumn data-field="EXPE_AC_CD" :caption="$t('expe_ac_cd')"></DxColumn>
                <DxColumn data-field="FA_FCOST" :caption="$t('fa_fcost')" :customizeText="_format2_amt" summary-type="sum"></DxColumn>
                <DxColumn data-field="FA_COST" :caption="$t('fa_cost')" :customizeText="_format_amt" summary-type="sum"></DxColumn>
                <DxColumn data-field="FD_DFAMT" :caption="$t('fd_dfamt')" :customizeText="_format2_amt" summary-type="sum"></DxColumn>
                <DxColumn data-field="FD_DAMT" :caption="$t('fd_damt')" :customizeText="_format_amt" summary-type="sum"></DxColumn>
                <DxColumn data-field="ACC_FAMT" :caption="$t('acc_famt')" :customizeText="_format2_amt" summary-type="sum"></DxColumn>
                <DxColumn data-field="ACC_AMT" :caption="$t('acc_amt')" :customizeText="_format_amt" summary-type="sum"></DxColumn>
                <DxColumn data-field="REMAIN_FAMT" :caption="$t('remain_famt')" :customizeText="_format2_amt" summary-type="sum"></DxColumn>
                <DxColumn data-field="REMAIN_AMT" :caption="$t('remain_amt')" :customizeText="_format_amt" summary-type="sum"></DxColumn>

                <DxEditing mode="cell" start-edit-action="Click" :allow-updating="false" />
                <DxPaging v-if="dxg_data.length < 500" :page-size="dxg_data.length" />
                <DxScrolling v-else mode="infinite" /> 
            </DxDataGrid> -->
        </v-col>
    </v-row>
    <confirm-dialog ref="dlg_Process" @onConfirm="On_CallBack_Data('PROCESS')"></confirm-dialog>
    <confirm-dialog ref="dlg_Generate" @onConfirm="On_CallBack_Data('GENERATE')"></confirm-dialog>
    <confirm-dialog ref="dlg_Delete_pro" @onConfirm="On_CallBack_Data('DELETE_PROCESS')"></confirm-dialog>
    <confirm-dialog ref="dlg_Delete_gener" @onConfirm="On_CallBack_Data('DELETE_GENERATE')"></confirm-dialog>
    <dynamic-dialog ref="dlg_ACC" :companyPK="user.TCO_COMPANY_PK" :header="dynamicHeader" :codeLabel="codeLabel" :nameLabel="nameLabel" :dialogTitle="dialogTitle" :procedure="procedure" :moreParas="moreParas" :autoSearch="autoSearch" @returnData="CallBack_DLG_ACC"></dynamic-dialog>
    <alert-dialog ref="alertDialog"></alert-dialog>
</v-container>
</template>

<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>
  /*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
  import ConfirmDialog from "@/components/dialog/ConfirmDialog";
  import AlertDialog from "@/components/dialog/AlertDialog";
  import DatePicker from '@/components/control/DatePicker';
  import DateControl from '@/components/control/DateControl';
  import NumberControl from '@/components/control/NumberControl.vue';
  import DynamicDialog from "@/components/dialog/DynamicDialog";
  import AccountDialog from "@/components/dialog/AccountDialog";
  import listToTree from "list-to-tree-lite"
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
          AccountDialog
      },
      /*############### data ##########################*/
      data: () =>
          ({
              rd_option: "1",
              btn_process: false,
              btn_SLip: false,
              cbo_Company: [],
              sel_Company: "",
              cbo_DEPRE: [],
              sel_DEPRE: "",
              txt_Bookccy: "",
              txt_DeprAC_cd: "",
              txt_DeprAC_nm: "",
              txt_DeprAC_pk: 0,
              txt_ExpeAC_cd: "",
              txt_ExpeAC_nm: "",
              txt_ExpeAC_pk: 0,
              txt_Asset_CD: "",
              cbo_Assettype: [],
              sel_Assettype: "",
              dt_month: "",
              dxg_data: [],
              txt_return: "",
              txt_action_type: "INSERT",

              dynamicHeader: [],
              codeLabel: "",
              nameLabel: "",
              dialogTitle: "",
              procedure: "",
              moreParas: null,
              autoSearch: false,
              action_dlg_acc: "AC1",
              bizPlaceList: [],
              lstBizPlace: ""

          }),
      /*############### created #######################*/
      created() {
          this.getCompanyList();
          this.rd_option = "1";
          this.btn_process = true;
          this.btn_SLip = false;
      },
      /*############### watch ######################*/
      watch: {
          sel_Company(val) {
              if (val) {
                  this.getCommonCode("DEPRE");
                  this.getCommonCode("ASSET");
                  this.getCommonCode("CCY");
              }
          },
          rd_option(val) {
              if (val) {
                  this.btn_process = (val == "1") ? true : false;
                  this.btn_SLip = (val == "1") ? false : true;
              }
          }
      },
      /*############### computed ######################*/
      computed: {
          user() {
              return this.$store.getters["auth/user"]
          },
          limitHeight() {
              return this.windowHeight - 260
          },
      },
      /*############### mounted #######################*/
      mounted() {
          this.sel_Company = this.user.TCO_COMPANY_PK;
      },
      /*############### methods #######################*/
      methods: {
          return_month(val) {
              this.dt_month = val;
          },
          async getCompanyList() {
              const dso = {
                  type: "list",
                  selpro: "sys_sel_list_company",
                  para: [this.user.PK]
              };
              const result = await this._dsoCall(dso, "select", false);
              if (result) {
                  this.cbo_Company = result;
                  this.sel_Company = this.cbo_Company[0].PK;
              } else {
                  this.cbo_Company = [];
                  this.sel_Company = "";
              }

              const dso_bizplace_list = {
                  type: 'list',
                  selpro: 'SYS_SEL_BIZ_PLACE_V3',
                  para: [this.sel_Company, this.user.PK]
              }
              this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
              if (this.bizPlaceList.length > 0) {
                  this.lstBizPlace = this.bizPlaceList[0].PK;
              }
          },
          async onChangeCompany() {
              this.bizPlaceList = [];
              const dso_bizplace_list = {
                  type: 'list',
                  selpro: 'SYS_SEL_BIZ_PLACE_v3',
                  para: [this.sel_Company, this.user.PK]
              }
              this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
              if (this.bizPlaceList.length > 0) {
                  this.lstBizPlace = this.bizPlaceList[0].PK;
              }
          },
          async getCommonCode(obj) {
              var Param = [];
              switch (obj) {
                  case "DEPRE":
                      this.Param = "ACDF0060";
                      break;
                  case "ASSET":
                      this.Param = "GFQC0025";
                      break;
                  case "CCY":
                      this.Param = "ACBG0040";
                      break;
              }
              const result = await this._getCommonCode(this.Param, this.sel_Company);
              if (result.length > 0) {
                  switch (obj) {
                      case "DEPRE":
                          this.cbo_DEPRE = result;
                          this.sel_DEPRE = result[0].CODE;
                          break;
                      case "ASSET":
                          //var copy_result = result;
                          //copy_result.push({CODE:"ALL", NAME: "SELECT ALL"});
                          this.cbo_Assettype = result;
                          this.sel_Assettype = result[0].CODE;
                          break;
                      case "CCY":
                          for (var i = 0; i < result.length; i++) {
                              if (result[i].DEF_YN == 'Y') {
                                  this.txt_Bookccy = result[i].CODE;
                              }
                          }
                          break;
                  }
              }
          },
          On_Click(obj) {
              switch (obj) {
                  case "DEPR_ACC":
                      this.DLG_ACC('AC1');
                      break;
                  case "EXPE_ACC":
                      this.DLG_ACC('AC2');
                      break;
                  case "SEARCH":
                      this.DXG_GridData(obj);
                      break;
                  case "PROCESS":
                      this.txt_action_type = "INSERT";
                      this.$refs.dlg_Process.showConfirm(this.$t("are_you_sure_to_process"));
                      break;
                  case "DELETE_PROCESS":
                      this.txt_action_type = "DELETE";
                      this.$refs.dlg_Delete_pro.showConfirm(this.$t("are_you_sure_to_cancel_process"));
                      break;
                  case "GENERATE":
                      this.txt_action_type = "INSERT";
                      this.$refs.dlg_Generate.showConfirm(this.$t("are_you_sure_to_generate_slip"));
                      break;
                  case "DELETE_GENERATE":
                      this.txt_action_type = "DELETE";
                      this.$refs.dlg_Delete_gener.showConfirm(this.$t("are_you_sure_to_cancel_generate_slip"));
                      break;
                  case "VIEW_GENERATE":
                      break;
              }
          },
          On_CallBack_Data(obj) { //console.log(obj)
              switch (obj) {
                  case "DEPR_ACC":
                      break;
                  case "EXPE_ACC":
                      break;
                  case "SEARCH":
                      break;
                  case "PROCESS":
                      this.ON_PROCESS_GENERARE_DELETE(obj);
                      break;
                  case "DELETE_PROCESS":
                      this.ON_PROCESS_GENERARE_DELETE('PROCESS');
                      break;
                  case "GENERATE":
                      this.ON_PROCESS_GENERARE_DELETE(obj);
                      break;
                  case "DELETE_GENERATE":
                      this.ON_PROCESS_GENERARE_DELETE(obj);
                      break;
                  case "VIEW_GENERATE":
                      break;
              }
          },
          async ON_PROCESS_GENERARE_DELETE(obj) { //console.log(obj)
              switch (obj) {
                  case "PROCESS":
                      const dso = {
                          type: "process",
                          updpro: "AC_SEL_6070045_PRO_01",
                          para: [this.txt_action_type, this.sel_Company, this.dt_month, this.sel_Assettype, this.lstBizPlace]
                      };
                      const result = await this._dsoCall(dso, "process", false);
                      console.log(result)
                      var color_msg = result[0].STATUS == 'E' ? "warning" : "success";
                      this.showNotification(color_msg, this.$t(result[0].ERROR_ID) + ": " + result[0].ERROR_NAME, "", 5000);
                      break;
                  case "GENERATE":
                      const dso1 = {
                          type: "process",
                          updpro: "AC_SEL_6070045_PRO_02",
                          para: [this.sel_Company, this.dt_month, this.sel_Assettype, this.lstBizPlace]
                      };
                      const result1 = await this._dsoCall(dso1, "process", false);
                      var color_msg1 = result1[0].STATUS == 'E' ? "warning" : "success";
                      this.showNotification(color_msg1, this.$t(result1[0].ERROR_ID) + ": " + result1[0].ERROR_NAME, "", 5000);
                      break;
                  case "DELETE_GENERATE":
                      const dso2 = {
                          type: "process",
                          updpro: "AC_SEL_6070045_PRO_03",
                          para: [this.sel_Company, this.dt_month, this.sel_Assettype, this.lstBizPlace]
                      };
                      const result2 = await this._dsoCall(dso2, "process", false);
                      var color_msg2 = result2[0].STATUS == 'E' ? "warning" : "success";
                      this.showNotification(color_msg2, this.$t(result2[0].ERROR_ID) + ": " + result2[0].ERROR_NAME, "", 5000);
                      break;
              }
              this.DXG_GridData('SEARCH');
          },
          async DXG_GridData(obj) {
            this.$refs.grid_data.loadData();
            //   var sp = "";
            //   switch (obj) {
            //       case 'SEARCH':
            //           this.sp = "AC_SEL_6070045_01";
            //           break;
            //   }
            //   const dso = {
            //       type: 'grid',
            //       selpro: this.sp,
            //       para: [this.sel_Company, this.dt_month, this.txt_DeprAC_pk, this.txt_ExpeAC_pk, this.txt_Asset_CD, this.rd_option, this.sel_Assettype, this.lstBizPlace]
            //   }
            //   //console.log(dso);
            //   this.dxg_data = await this._dsoCall(dso, 'select', false);
          },
          DLG_ACC(obj) {
              var header = [{
                      dataField: "AC_CODE",
                      caption: this.$t("code"),
                      width: 200
                  },
                  {
                      dataField: "AC_CD",
                      caption: this.$t("ac_code"),
                      width: 200
                  },
                  {
                      dataField: "ACC_NM",
                      caption: this.$t("acc_nm")
                  }
              ];
              this.action_dlg_acc = obj;
              this.dialogTitle = this.$t("account");
              this.codeLabel = this.$t("ac_cd");
              this.nameLabel = this.$t("acc_name");
              this.dynamicHeader = header;
              this.procedure = "AC_SEL_GROUP_CODE";
              switch (obj) {
                  case "AC1":
                      this.moreParas = ["A", "AD001"];
                      break;
                  case "AC2":
                      this.moreParas = ["A", "AE002"];
                      break;

              }
              this.autoSearch = true;
              this.$refs.dlg_ACC.dialogIsShow = true;
          },
          CallBack_DLG_ACC(item) {
              switch (this.action_dlg_acc) {
                  case 'AC1':
                      this.txt_DeprAC_nm = item.AC_CD + " - " + item.ACC_NM;
                      this.txt_DeprAC_cd = item.AC_CD;
                      this.txt_DeprAC_pk = item.TAC_ABACCTCODE_PK;
                      break;
                  case 'AC2':
                      this.txt_ExpeAC_nm = item.AC_CD + " - " + item.ACC_NM;
                      this.txt_ExpeAC_cd = item.AC_CD;
                      this.txt_ExpeAC_pk = item.TAC_ABACCTCODE_PK;
                      break;
              }
          },
          _format_amt({
              value
          }) {
              return `${this._formatNumber(value, 0)}`;
          },
          _format2_amt({
              value
          }) {
              return `${this._formatNumber(value, 2)}`;
          },
      }
  };
  /*==================================================================== END export default  ========================================================================================*/
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
