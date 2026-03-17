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
                    <v-select cache-items outlined clearable dense hide-details item-value="PK" item-text="TEXT" :label="$t('company', 'common')" :items="companyList" v-model="selectedCompany" @change="search"></v-select>
                  </v-col>
                  <v-col lg="1" sm="4" cols="12" class="pb-2">
                    <date-picker outlined :label="$t('month')"  :type="'month'" @returnValue="month = $event"></date-picker>
                  </v-col>
                  <v-col lg="2" sm="4" cols="12" class="pb-2">
                    <date-picker outlined :label="$t('approve_from')" :inputValue="proposeFrom" :defaultType="'startOfMonth'" @returnValue="proposeFrom = $event"></date-picker>
                  </v-col>
                  <v-col lg="2" sm="4" cols="12" class="pb-2">
                    <date-picker outlined :label="$t('approve_to')" :inputValue="proposeTo" :defaultType="'endOfMonth'" @returnValue="proposeTo = $event"></date-picker>
                  </v-col>
                  <v-col lg="4" sm="4" cols="12" class="pb-2">
                    <v-select cache-items outlined clearable dense hide-details item-value="CODE" item-text="NAME" :label="$t('language')" :items="languageList" v-model="selectedLang"></v-select>
                  </v-col>
                </v-row>
                <v-row dense outlined align="center" justify="space-between">
                  <v-col lg="3" sm="4" cols="12" class="pb-2">
                    <v-select cache-items outlined clearable dense hide-details item-value="VALUE" item-text="TEXT" :label="$t('slip_status')" :items="slipStatusList" v-model="slipStatus" @change="search"></v-select>
                  </v-col>
                  <v-col lg="3" cols="12" class="pb-2">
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
                  <v-col cols="4">
                    <v-row align="center" justify="space-between" no-gutters>
                      <v-col md="4">
                        <v-text-field
                          outlined
                          ref="txtAccountCode"
                          readonly
                          background-color="yellow lighten-3"
                          dense
                          clearable
                          hide-details
                          :label="$t('account_code')"
                          @keypress.enter="search"
                          @dblclick="openAccDialog('A')"
                          v-model="txtAccountCode"
                        ></v-text-field>
                      </v-col>
                      <v-col md="8" class="pl-2">
                        <v-text-field
                          readonly
                          outlined
                          background-color="yellow lighten-3"
                          dense
                          clearable
                          hide-details
                          :label="$t('account_name')"
                          @keypress.enter="search"
                          @dblclick="openAccDialog('A')"
                          v-model="txtAccountName"
                        ></v-text-field>
                      </v-col>
                    </v-row>
                  </v-col>
                  <v-col lg="2" cols="12" align-self="end">
                    <div class="error--text font-weight-bold">{{ $t('total_rows') }}: {{ totalRows }}</div>
                  
                    <!-- Search -->
                    <v-tooltip bottom>
                      <template v-slot:activator="{ on }">
                        <v-btn icon tile v-on="on" :color="currentTheme" :disabled="isProcessing" @click="search">
                          <v-icon>mdi-magnify</v-icon>
                        </v-btn>
                      </template>
                      <span>{{ $t("search") }}</span>
                    </v-tooltip>
                    <!-- Print Report -->
                    <v-tooltip bottom>
                      <template v-slot:activator="{ on }">
                        <v-btn icon tile v-on="on" color="success"   :disabled="isProcessing" @click="onPrint">
                          <v-icon>mdi-file-excel</v-icon>
                        </v-btn>
                      </template>
                      <span>{{ $t("print_report") }}</span>
                    </v-tooltip>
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
                sel_procedure="AC_SEL_6030065"
                upd_procedure=""
                :filter_paras="[
                   this.selectedCompany, 
                   this.proposeFrom, 
                   this.proposeTo, 
                   this.slipStatus,
                   this.lstOption,
                   this.selectedLang,
                   this.txtAccountCode
                ]"
              />
            </v-card>
          </v-col>
        </v-row>
      </v-col>
    </v-row>
      <account-dialog
      ref="accountDialog"
      @returnAccountInfo="getAccCodeItem" :TCO_COMPANY_PK= this.selectedCompany :sel_pro="storeProcedure"
    ></account-dialog>
  <daily-sl-new-dialog ref="dailySlDialog" :companyPK="selectedCompany" :accountItem="accountItem" :accountMCode="accountMCode" :accountSubCode="accountSubCode"  :fromDate="proposeFrom" :toDate="proposeTo" :status="slipStatus" :typeAccount="txtTypeAccount"></daily-sl-new-dialog>
  <alert-dialog ref="alertDialog"></alert-dialog>
  </v-container>
</template>

<script>
import AccountDialog from "@/components/dialog/AccountGetSPDialog.vue";
export default {
  layout: 'default',
  middleware: 'user',

  components: {
    "account-dialog": AccountDialog,
    DatePicker: () => import("@/components/control/DatePicker"),
    DailySlNewDialog: () => import("@/components/dialog/DailySlNewDialog"),
    AlertDialog: () => import("@/components/dialog/AlertDialog")
  },

  data: () => ({
    companyList: [],
    selectedCompany: '',
    proposeFrom: '',
    proposeTo: '',
    slipStatus: '2',
    languageList: [],
    selectedLang: '',
    totalRows: 0,
    itemInfoHeader:[],
    dataList: [],
    accountItem: {},
    accountMCode: {},
    accountSubCode: {},
    month :"",
    optionGrp:[],
    lstOption:"",
    storeProcedure:"",
    txtAccountName:"",
    txtAccountCode:"",
    txtAccountPK:"",
    txtTypeAccount:""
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
    user() { return this.$store.getters["auth/user"] },
    limitHeight() { 
      if(this.$vuetify.breakpoint.smAndUp) { 
        return this.windowHeight - 250 
      }
      return this.windowHeight - 400
    },
    slipStatusList() {
      return [
        { VALUE: '2', TEXT: this.$t('confirmed') },
        { VALUE: '0', TEXT: this.$t('approved') }
      ]
    },
  },

  methods: {
    async getListCodes() {
      const dso_company_list = { type: 'list', selpro: 'SYS_SEL_LIST_COMPANY', para: [ this.user.PK ] }
      this.companyList = await this._dsoCall(dso_company_list, 'select', false)
      this.selectedCompany = this.companyList[0].PK
      this.languageList = await this._getCommonCode('COAB0070')
      this.selectedLang = this.languageList[0].CODE
      this.optionGrp = await this._getCommonCode('ACJS0010')
      this.lstOption = this.optionGrp[0].CODE
    },

    async search() {
      this.headersDailyAgg();
      this.$refs.dataGrid.loadData();
      this.totalRows = this.$refs.dataGrid.dataList.length;
    },

    onRowDblClick({ rowType, data }) {
      if(this.lstOption === '0') 
      {
        if(rowType === "data") {
          this.accountItem = { PK: data.TAC_ABACCTCODE_PK, CODE: data.AC_CD, NAME: data.AC_NM };
          this.accountMCode = {};
          this.accountSubCode = {};
          this.txtTypeAccount = '0';
          this.$refs.dailySlDialog.dialogIsShow = true;
        }
      }else if(this.lstOption === '1') 
      {
        if(rowType === "data") {
          this.accountItem = { PK: data.TAC_ABACCTCODE_PK, CODE: data.STVAS_CODE, NAME: data.STVAS_NM };
          this.accountMCode = {};
          this.accountSubCode = {};
          this.txtTypeAccount = '1';
          this.$refs.dailySlDialog.dialogIsShow = true;
        }
      }else if(this.lstOption === '4'){
        if(rowType === "data") {
          this.accountItem  = { PK: data.TAC_ABACCTCODE_PK, CODE: data.STVAS_CODE, NAME: data.STVAS_NM };
          this.accountMCode = { PK: '', CODE: data.M_CODE,NAME: data.M_NAME };
          this.accountSubCode = { PK: '', CODE: data.SUB_CODE,NAME: data.SUB_NM };
          this.txtTypeAccount = '4';
          this.$refs.dailySlDialog.dialogIsShow = true;
        }
      }
    },

    customizeText({ value }) {
       return `${this._formatNumber(value, 0)}`;
     // return parseFloat(value).toFixed(2).replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")
    },
    headersDailyAgg() {
      const self = this
       if (this.lstOption == "0") {
          this.itemInfoHeader = [
            {
              dataField: 'AC_CD',
              caption: this.$t('acc_code'),
              allowEditing: true,
              width: '50'
            },
            {
              dataField: 'AC_LNM',
              caption: this.$t('acc_lnm'),
              allowEditing: true,
              width: '220'
            },
            {
              dataField: 'AC_NM',
              caption: this.$t('acc_nm'),
              allowEditing: true,
              width: '220'
            },
            {
              dataField: 'AC_KNM',
              caption: this.$t('acc_knm'),
              allowEditing: true,
              width: '220'
            },
            {
              dataField: 'DR_AMOUNT',
              caption: this.$t('dr_amt'),
              allowEditing: true,
              dataType: 'number',
              formatFloat: 0,
              summaryType:'sum',
              width: '130'
            },
            {
              dataField: 'CR_AMOUNT',
              caption: this.$t('dr_amt'),
              allowEditing: true,
              dataType: 'number',
              formatFloat: 0,
              summaryType:'sum',
              width: '130'
            }
          ];
        } else if (this.lstOption == "1") {
          this.itemInfoHeader = [
            {
              dataField: 'STVAS_CODE',
              caption: this.$t('stvas_code'),
              allowEditing: true,
              width: '50'
            },
            {
              dataField: 'STVAS_NM',
              caption: this.$t('stvas_nm'),
              allowEditing: true,
              width: '220'
            },
            {
              dataField: 'DR_AMOUNT',
              caption: this.$t('dr_amt'),
              allowEditing: true,
              dataType: 'number',
              formatFloat: 0,
              summaryType:'sum',
              width: '130'
            },
            {
              dataField: 'CR_AMOUNT',
              caption: this.$t('dr_amt'),
              allowEditing: true,
              dataType: 'number',
              formatFloat: 0,
              summaryType:'sum',
              width: '130'
            }
          ];
        } else if (this.lstOption == "2") {
          this.itemInfoHeader = [
            {
              dataField: 'SUB_CODE',
              caption: this.$t('sub_code'),
              allowEditing: true,
              width: '100'
            },
            {
              dataField: 'SUB_NM',
              caption: this.$t('sub_nm'),
              allowEditing: true,
              width: '220'
            },
            {
              dataField: 'DR_AMOUNT',
              caption: this.$t('dr_amt'),
              allowEditing: true,
              dataType: 'number',
              formatFloat: 0,
              summaryType:'sum',
              width: '130'
            },
            {
              dataField: 'CR_AMOUNT',
              caption: this.$t('dr_amt'),
              allowEditing: true,
              dataType: 'number',
              formatFloat: 0,
              summaryType:'sum',
              width: '130'
            }
          ];
        } else if (this.lstOption == "3") {
          this.itemInfoHeader = [
            {
              dataField: 'M_CODE',
              caption: this.$t('m_code'),
              allowEditing: true,
              width: '100'
            },
            {
              dataField: 'M_NAME',
              caption: this.$t('m_name'),
              allowEditing: true,
              width: '220'
            },
            {
              dataField: 'DR_AMOUNT',
              caption: this.$t('dr_amt'),
              allowEditing: true,
              dataType: 'number',
              formatFloat: 0,
              summaryType:'sum',
              width: '130'
            },
            {
              dataField: 'CR_AMOUNT',
              caption: this.$t('dr_amt'),
              allowEditing: true,
              dataType: 'number',
              formatFloat: 0,
              summaryType:'sum',
              width: '130'
            }
          ];
        } else if (this.lstOption == "4") {
          this.itemInfoHeader = [
            {
              dataField: 'STVAS_CODE',
              caption: this.$t('stvas_code'),
              allowEditing: true,
              width: '100'
            },
             {
              dataField: 'STVAS_NM',
              caption: this.$t('stvas_nm'),
              allowEditing: true,
              width: '200'
            },
            {
              dataField: 'SUB_CODE',
              caption: this.$t('sub_code'),
              allowEditing: true,
              width: '100'
            },
            {
              dataField: 'SUB_NM',
              caption: this.$t('sub_nm'),
              allowEditing: true,
              width: '200'
            },
            {
              dataField: 'M_CODE',
              caption: this.$t('m_code'),
              allowEditing: true,
              width: '100'
            },
            {
              dataField: 'M_NAME',
              caption: this.$t('m_name'),
              allowEditing: true,
              width: '200'
            },
            {
              dataField: 'DR_AMOUNT',
              caption: this.$t('dr_amt'),
              allowEditing: true,
              dataType: 'number',
              formatFloat: 0,
              summaryType:'sum',
              width: '130'
            },
            {
              dataField: 'CR_AMOUNT',
              caption: this.$t('dr_amt'),
              allowEditing: true,
              dataType: 'number',
              formatFloat: 0,
              summaryType:'sum',
              width: '130'
            }
          ];
        }else{
           this.itemInfoHeader = [
            {
              dataField: 'AC_CD',
              caption: this.$t('acc_code'),
              allowEditing: true,
              width: '50'
            },
            {
              dataField: 'AC_LNM',
              caption: this.$t('acc_lnm'),
              allowEditing: true,
              width: '220'
            },
            {
              dataField: 'AC_NM',
              caption: this.$t('acc_nm'),
              allowEditing: true,
              width: '220'
            },
            {
              dataField: 'AC_KNM',
              caption: this.$t('acc_knm'),
              allowEditing: true,
              width: '220'
            },
            {
              dataField: 'DR_AMOUNT',
              caption: this.$t('dr_amt'),
              allowEditing: true,
              dataType: 'number',
              formatFloat: 0,
              summaryType:'sum',
              width: '130'
            },
            {
              dataField: 'CR_AMOUNT',
              caption: this.$t('dr_amt'),
              allowEditing: true,
              dataType: 'number',
              formatFloat: 0,
              summaryType:'sum',
              width: '130'
            }
          ];
        }   
    },
    changeOption() {
          this.headersDailyAgg();
        },

    customizeText2({ value }) {
       return `${this._formatNumber(value, 0)}`;
      //return `${this.$t('total', 'common')}: ${parseFloat(value).toFixed(2).replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")}`
    },
    async openAccDialog(code) {
           switch (code) {
             case "A":
                    this.storeProcedure="ac_sel_acct_popup_6045026";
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
    getAccCodeItem(item) {
      this.txtAccountPK     = item.PK;
      this.txtAccountCode   = item.AC_CD;
      this.txtAccountName   = item.AC_NM;
    },
    //txtAccountName(val){
    //  this.txtAccountCode = val;
    //},
    async onPrint(){
      const cbo_ReportExcel =  await this._getCommonCode('ACRPT01', this.selectedCompany);  
      var company_info = this.companyList.find(x => x.PK == this.selectedCompany);
      var report_info = cbo_ReportExcel.find(x => x.CODE == "6030060");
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
                P_COMPANY: this.selectedCompany, P_FR_DATE: this.proposeFrom, P_FR_TO: this.proposeTo, P_STATUS : this.slipStatus, P_LANG : this.selectedLang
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
    }
  }
}
</script>
