<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
        <v-row no-gutters class=" pl-2 pt-2"> 
          <v-col cols="12">
            <v-card>
              <v-container fluid class="pt-0">
                    <v-row  no-gutters>
                        <v-col cols="3" class="pl-5 pt-3"> 
                            <BaseSelect outlined :label="$t('company')" v-model="selectedCompany" :lstData="companyList" item-text="TEXT" item-value="PK" @change="getBizPlaceList"/>
                         </v-col> 
                       <v-col  cols="1" class="pl-5 pt-3">  
                            <BaseDatePicker outlined v-model="period_from" :label="$t('period_from')" month default></BaseDatePicker>
                        </v-col> 
                        <v-col  cols="1" class="pl-5 pt-3">  
                            <BaseDatePicker outlined v-model="period_to" :label="$t('period_to')" month default></BaseDatePicker>
                        </v-col> 
                        <v-col cols="2" class="pl-5 pt-3">
                              <BaseSelect outlined :label="$t('wh_name')" v-model="selectedWH" :lstData="lstWH" item-text="NAME" item-value="PK"/> 
                              <!-- <v-select outlined dense hide-details item-value="PK" item-text="NAME" :label="$t('wh_name')" :items="lstWH"  v-model="selectedWH"></v-select> -->
                         </v-col> 
                        <v-col cols="3" class="pl-5 pt-3">
                          <BaseInput outlined :label="$t('item')" ref="txtItemName" v-model="txtItemName" :placeholder="$t('doubleclick_to_get_data')" @dblClick="openItemInfoDialog">
                            <template v-slot:append>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="openItemInfoDialog">mdi-window-restore</v-icon>
                                    </template>
                                    <span>{{ $t('show_account') }}</span>
                                </v-tooltip>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="onClearItem">mdi-eraser</v-icon>
                                    </template>
                                    <span>{{ $t('reset') }}</span>
                                </v-tooltip>
                            </template>
                          </BaseInput>
                        </v-col>
                         <v-col cols="2" class="pt-3">
                          <div class="d-flex justify-end">
                              <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="On_Click('SEARCH')" :disabled="isProcessing" />
                              <BaseButton icon_type="excel" :btn_text="$t('excel')" @onclick="onPrint" :disabled="isProcessing" />
                          </div>
                        </v-col>
                     <v-row  no-gutters>
                        <!-- biz place-->
                        <v-col cols="3"  class="pl-5 pt-3">
                            <BaseSelect outlined :label="$t('biz_place')" v-model="lstBizPlace" :lstData="bizPlaceList" item-text="TEXT" item-value="PK"/> 
                        </v-col>
                       <!-- Account code -->
                       <v-col cols="4"  class="pl-5 pt-3">
                          <BaseInput outlined :label="$t('account_code')" ref="txtAccountCode" v-model="txtAccountCode" :placeholder="$t('doubleclick_to_get_data')" @dblClick="openAccountDialog">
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
                         <!-- pl code -->
                        <v-col cols="3"  class="pl-5 pt-3">
                          <BaseInput outlined :label="$t('pl_code')" v-model="txtPLCode" :placeholder="$t('doubleclick_to_get_data')" @dblClick="openPlUnitDialog">
                            <template v-slot:append>
                              <v-tooltip bottom>
                                <template v-slot:activator="{ on }">
                                  <v-icon v-on="on" :color="currentTheme" @click="openPlUnitDialog">mdi-window-restore</v-icon>
                                </template>
                                <span>{{ $t('show_common_pl') }}</span>
                              </v-tooltip>
                              <v-tooltip bottom>
                                <template v-slot:activator="{ on }">
                                  <v-icon v-on="on" :color="currentTheme" @click="onClearPL">mdi-eraser</v-icon>
                                </template>
                                <span>{{ $t('reset') }}</span>
                              </v-tooltip>
                            </template>
                          </BaseInput>
                        </v-col>
                        <v-col cols="2" class="pl-5 pt-3"> 
                            <BaseSelect outlined :label="$t('report_type')" v-model="lstReportType" :lstData="reportTypeList" item-text="NAME" item-value="CODE" @change="getBizPlaceList"/>
                         </v-col> 
                      </v-row>
                    </v-row>
              </v-container>
            </v-card>
          </v-col>
        </v-row> 
      <v-row dense>
        <v-col cols="12"> 
                    <v-row>
                        <v-col cols="12"> 
                            <DataGridView
                              ref="gridData"
                              :header="[
                                {
                                  dataField: 'CHK',
                                  caption: this.$t('grand_total'),
                                  allowEditing: true,
                                  groupIndex:0,
                                },
                                {
                                  dataField: 'AC_CD',
                                  caption: this.$t('ac_cd'),
                                  allowEditing: true,
                                  groupIndex:1,
                                },
                                {
                                  dataField: 'AC_NM',
                                  caption: this.$t('ac_nm'),
                                  allowEditing: true
                                },
                                {
                                  dataField: 'ITEM_CODE',
                                  caption: this.$t('item_code'),
                                  allowEditing: true
                                },
                                {
                                  dataField: 'ITEM_NAME',
                                  caption: this.$t('item_name'),
                                  allowEditing: true
                                },
                                {
                                  dataField: 'UOM',
                                  caption: this.$t('uom'),
                                  allowEditing: false
                                },
                                {
                                  dataField: 'WH_NAME',
                                  caption: this.$t('wh'),
                                  allowEditing: true
                                },
                                {
                                  dataField: 'PL_CD', 
                                  caption: this.$t('pl_cd'),
                                  allowEditing: false
                                },
                                {
                                  dataField: 'PL_NM', 
                                  caption: this.$t('pl_nm'),
                                  allowEditing: false
                                },
                                {
                                    dataField: 'LAST_QTY',
                                    caption: this.$t('begin_qty'),
                                    allowEditing: false,
                                    dataType: 'number',
                                    formatFloat: 2,
                                    summaryType:'sum',
                                    summaryTop:true
                                },
                                {
                                    dataField: 'LAST_AMT',
                                    caption: this.$t('begin_amt'),
                                    allowEditing: false,
                                    dataType: 'number',
                                    formatFloat: 2,
                                    summaryType:'sum'
                                },
                                {
                                    dataField: 'INPUT_QTY',
                                    caption: this.$t('in_qty'),
                                    allowEditing: false,
                                    dataType: 'number',
                                    formatFloat: 2,
                                    summaryType:'sum'
                                },
                                {
                                    dataField: 'INPUT_AMT',
                                    caption: this.$t('in_amt'),
                                    allowEditing: false,
                                    dataType: 'number',
                                    formatFloat: 2,
                                    summaryType:'sum'
                                },
                                {
                                    dataField: 'OUTPUT_QTY',
                                    caption: this.$t('out_qty'),
                                    allowEditing: false,
                                    dataType: 'number',
                                    formatFloat: 2,
                                    summaryType:'sum'
                                },
                                {
                                    dataField: 'OUTPUT_AMT',
                                    caption: this.$t('out_amt'),
                                    allowEditing: false,
                                    dataType: 'number',
                                    formatFloat: 2,
                                    summaryType:'sum'
                                },
                                {
                                    dataField: 'THIS_QTYBAL',
                                    caption: this.$t('end_qty'),
                                    allowEditing: false,
                                    dataType: 'number',
                                    formatFloat: 2,
                                    summaryType:'sum'
                                },
                                {
                                    dataField: 'THIS_AMTBAL',
                                    caption: this.$t('end_amt'),
                                    allowEditing: false,
                                    dataType: 'number',
                                    formatFloat: 2,
                                    summaryType:'sum'
                                }
                              ]"
                              select_mode="Single"
                              :auto_load="true"
                              :gridGroupPanel="false"
                              :gridexpandAll="true"
                              :max_height="this.windowHeight - 250"
                              sel_procedure="AC_SEL_6085070"
                              upd_procedure=""
                              :filter_paras="[
                                this.selectedCompany,
                                this.period_from,
                                this.period_to,
                                this.TAC_ABACCTCODE_PK,
                                this.TAC_ITEM_PK,
                                this.TAC_ABPL_PK,
                                this.selectedWH,
                                this.lstBizPlace,
                              ]"
                              :update_paras="[
                              ]"
                            />
                        </v-col>
                    </v-row> 
             </v-col>
    </v-row>
    <!-- Data Table -->
    <alert-dialog ref="alertDialog"></alert-dialog>
    <!-- <dynamic-dialog ref="refItem" 
            :companyPK="Number(selectedCompany)" :header="dynamicHeader"    :codeLabel="codeLabel"
            :nameLabel="nameLabel"   :dialogTitle="dialogTitle" :procedure="procedure"
            :moreParas="moreParas"   :autoSearch="autoSearch"
            @returnData="mappingItem"
        ></dynamic-dialog>  -->
    <account-dialog ref="accountDialog" @returnAccountInfo="mappingAccount"></account-dialog>
    <pl-unit-dialog ref="plUnitDialog" @returnPlUnitInfo="mappingPlUnit"></pl-unit-dialog>
    <item-acc-group-dialog ref="itemInfoDialog" @returnGrpItemInfo="mappingItem"></item-acc-group-dialog>
  </v-container>
</template>   

<script>
export default { 
  layout: "default",
  middleware: "user", 

  components: {
    DataGridView: () => import("@/components/control/DataGridView"),
    accountDialog: () => import("@/components/dialog/AccountDialog"),
    datePicker: () => import("@/components/control/DatePicker"),
    AlertDialog: () => import("@/components/dialog/AlertDialog"),
    ConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
    partnerDialog: () => import("@/components/dialog/PartnerDialog"),
    transactionTypeDialog: () => import("@/components/dialog/TransactionTypeDialog"),
    DynamicDialog: () => import("@/components/dialog/DynamicDialog"),
    PlUnitDialog: () => import("@/components/dialog/PlUnitDialog"),
    ItemAccGroupDialog: () => import("@/components/dialog/ItemAccGroupDialog"),
  },

  data: () => ({
    selectedCompany: "",
    companyList: [],
    status     : "",
    period_from   : "",
    period_to   : "",
    month      : "",
    l_pk        :"",
    l_status    :"",
    l_status_code   :"",

    txtItemName     : "",
    txtItemCode     : "",
    TAC_ITEM_PK     : "",
    dynamicHeader       : [],
    codeLabel           : "",
    nameLabel           : "",
    dialogTitle         : "",
    procedure           : "", 
    moreParas           : null,
    autoSearch          : false,
    action_dlg_acc      : "AC1",

    lstWH               :[],
    selectedWH          : "",
    txtAccountCode      : "",
    TAC_ABACCTCODE_PK   : "",
    txtPLCode           : "",
    txtPlName           : "",
    TAC_ABPL_PK         : "",
    bizPlaceList        : [],
    lstBizPlace         : "",
    lstReportType       : "",
    reportTypeList      : [],

  }),
  async created() {
    this.selectedCompany = this.user.TCO_COMPANY_PK;
    this.getCompanyList();
    this.getBizPlaceList();
    const result_ReportType = await this._getCommonCode('ACJS0230', '');
      this.reportTypeList = result_ReportType; 
      this.reportTypeList.forEach((e) => {
              if (e.DEF_YN == "Y") {
                  this.lstReportType = e.CODE;
              }
          });
   /* const commoncode = await this._getCommonCode2(
      ["HR0092", "HR0093","HR0201"],
      this.selectedCompany
    );*/
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
  },
  watch: { 
    selectedCompany(val)
            {
                if(val)
                {
                    this.getWH();
                    // this.getGridAccount();
                }
            }
  },
  methods: {
     onScroll () 
      {
          this.scrollInvoked++;
      },
    async getBizPlaceList() {
      const dso_bizplace_list = {
                          type: 'list',
                          selpro: 'SYS_SEL_BIZ_PLACE_V2',
                          para: [this.selectedCompany,  this.user.PK]
                            }
      this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
      this.lstBizPlace = this.bizPlaceList[0].PK;
    },
    async OnPrint() {},
     /*-------openDialog ---------------*/
     openAccountDialog() {
      this.$refs.accountDialog.dialogIsShow = true;
    },
    mappingAccount(item) {
      this.txtAccountCode = item.AC_CD + " "+ item.AC_NM;
      this.TAC_ABACCTCODE_PK = item.PK;
    },
    onClearACC() {
      this.txtAccountCode = '';
      this.TAC_ABACCTCODE_PK = '';
    },
    openPlUnitDialog() {
      this.$refs.plUnitDialog.dialogIsShow = true;
    },
    mappingPlUnit(item) {
      this.txtPLCode = item.PL_CD + " " + item.PL_NM;
      this.TAC_ABPL_PK = item.PK;
    },
    onClearPL() {
      this.txtPLCode = '';
      this.TAC_ABPL_PK = '';
    },
    openItemInfoDialog(){
        this.$refs.itemInfoDialog.dialogIsShow = true;
     },
    mappingItem(item) 
    {
        //console.log(item);
        this.TAC_ITEM_PK = item.PK;
        this.txtItemName = item.ITEM_CODE+" - "+item.ITEM_NAME;
        this.txtItemCode = item.ITEM_CODE;
    },
    onClearItem(){
      this.TAC_ITEM_PK = '';
      this.txtItemName = '';
      this.txtItemCode = '';
    },
    openDialog(row){ },
    async On_Click(obj)
    {
          switch(obj)
            { 
                case "SEARCH": 
                    const dso = { type: "process",  updpro: "LG_PRO_6085030", 
                    para: [ this.period_from, this.selectedCompany, this.lstBizPlace] };  
                    const result = await this._dsoCall(dso, "process", false);   
                    this.l_pk = result[0].MST_PK;
                    this.status = result[0].STATUS;
                    this.$refs.gridData.loadData();
                break; 
            }
    },
    async getWH()
        {
            const dso = { type: "list", selpro: "ACNT_SP_SEL_WH", para: [this.sel_Company] };
            const result = await this._dsoCall(dso, "select", false); 
            var add_result = {PK:"ALL", NAME:this.$t("select_all")};
            if (result) 
            {
                result.push(add_result);
                this.lstWH = result; 
                this.selectedWH = "ALL";
            } 
            else 
            {
                this.lstWH = add_result; 
            }
            
        },
    async onPrint(){
      var company_info = this.companyList.find(x => x.PK == this.selectedCompany);
      var report_info = this.reportTypeList.find(x => x.CODE == this.lstReportType);
        if(report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined)
        { 
              var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "ACRPT01";
              this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR );
              return;
        }
        var param =  
          [
              { P_RPT_ID: report_info.VAL1, P_RPT_URL: report_info.VAL2, P_RPT_FILE: report_info.VAL3,
                P_COMP_ID: company_info.PARTNER_ID, P_COMP_NM: company_info.TEXT, P_COMP_TAX: company_info.TAX_CODE, P_COMP_ADD: company_info.ADDR1,
                P_COMPANY: this.selectedCompany, P_TCO_BUSPLACE_PK : this.lstBizPlace ,P_ACC_PK: this.TAC_ABACCTCODE_PK, P_FR_MONTH: this.period_from, P_TO_MONTH: this.period_to, 
                P_ITEM_CODE: this.txtItemCode, P_ABPL_PK: this.TAC_ABPL_PK,
                P_WH : this.selectedWH, P_LANG : this.selectedLanguage
            }
          ];
            var file_nm = report_info.VAL1+"_"+report_info.VAL3+"_"+this.user.USER_ID+".xlsx";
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
    }
  }
};
</script>
