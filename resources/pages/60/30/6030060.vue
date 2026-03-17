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
                    <v-select cache-items outlined clearable dense hide-details item-value="PK" item-text="TEXT" :label="$t('company', 'common')" :items="companyList" v-model="selectedCompany" @change="onChangeCompany()"></v-select>
                  </v-col>
                  <v-col cols="2">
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
                    <date-picker outlined :label="$t('month')"  :type="'month'" @returnValue="month = $event"></date-picker>
                  </v-col>
                  <v-col lg="2" sm="4" cols="12" class="pb-2">
                    <date-picker outlined :label="$t('approve_from')" :inputValue="proposeFrom" :defaultType="'startOfMonth'" @returnValue="proposeFrom = $event"></date-picker>
                  </v-col>
                  <v-col lg="2" sm="4" cols="12" class="pb-2">
                    <date-picker outlined :label="$t('approve_to')" :inputValue="proposeTo" :defaultType="'endOfMonth'" @returnValue="proposeTo = $event"></date-picker>
                  </v-col>
                  <v-col lg="2" sm="4" cols="12" class="pb-2">
                    <v-select cache-items outlined clearable dense hide-details item-value="CODE" item-text="NAME" :label="$t('language')" :items="languageList" v-model="selectedLang"></v-select>
                  </v-col>
                  <v-col lg="3" sm="4" cols="12" class="pb-2">
                    <v-select cache-items outlined clearable dense hide-details item-value="VALUE" item-text="TEXT" :label="$t('slip_status')" :items="slipStatusList" v-model="slipStatus" @change="search"></v-select>
                  </v-col>
                  <v-col lg="3" sm="2" cols="8" align-self="end">
                    <div class="error--text font-weight-bold">{{ $t('total_rows') }}: {{ totalRows }}</div>
                  </v-col>
                  <v-col lg="3" sm="2" cols="4" offset-lg="3" offset="0" class="text-right">
                    <!-- Search -->
                     <div class="d-flex justify-end"> 
                        <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="search" :disabled="isProcessing" />
                        <BaseButton icon_type="excel" :btn_text="$t('excel')" @onclick="onPrint" :disabled="isProcessing || this.flag_rpt==true" />
                    </div>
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
                :header="[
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
                    formatFloat: this.txtBookCCY == 'VND' ? 0 : 2,
                    summaryType:'sum',
                    width: '130'
                  },
                  {
                    dataField: 'CR_AMOUNT',
                    caption: this.$t('cr_amt'),
                    allowEditing: true,
                    dataType: 'number',
                    formatFloat: this.txtBookCCY == 'VND' ? 0 : 2,
                    summaryType:'sum',
                    width: '130'
                  }
                ]"
                select_mode="Single"
                :auto_load="true"
                :filterRow="true"
                :max_height="limitHeight"
                @cellDblClick="onRowDblClick"
                sel_procedure="AC_SEL_6030060"
                upd_procedure=""
                :filter_paras="[
                   this.selectedCompany, 
                   this.proposeFrom, 
                   this.proposeTo, 
                   this.slipStatus,
                   this.lstBizPlace
                ]"
              />
            </v-card>
          </v-col>
        </v-row>
      </v-col>
    </v-row>

  <daily-sl-dialog ref="dailySlDialog" :companyPK="selectedCompany" :accountItem="accountItem" :fromDate="proposeFrom" :toDate="proposeTo" :status="slipStatus" :bizPlace="lstBizPlace"></daily-sl-dialog>
  <alert-dialog ref="alertDialog"></alert-dialog>
  </v-container>
</template>

<script>
export default {
  layout: 'default',
  middleware: 'user',

  components: {
    DatePicker: () => import("@/components/control/DatePicker"),
    DailySlDialog: () => import("@/components/dialog/DailySlDialog"),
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

    dataList: [],
    accountItem: {},
    month :"",
    bizPlaceList:[],
    lstBizPlace:"",
    txtBookCCY : "",
    flag_rpt: false,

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
    this.getListCodes()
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
    }
  },

  methods: {
    async getListCodes() {
      const dso_company_list = { type: 'list', selpro: 'SYS_SEL_LIST_COMPANY', para: [ this.user.PK ] }
      this.companyList = await this._dsoCall(dso_company_list, 'select', false)
      this.selectedCompany = this.companyList[0].PK
      this.languageList = await this._getCommonCode('COAB0070')
      this.selectedLang = this.languageList[0].CODE;

       const commoncode = await this._getCommonCode2(
             ["ACBG0040"],
             this.selectedCompany
         );
      const result = commoncode[0];
         result.forEach(e => {
             if (e.DEF_YN == "Y") {
                 this.txtBookCCY = e.CODE;
             }
         });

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

    async search() {
      this.$refs.dataGrid.loadData();
      // const params = this._formatNullValuesToEmpty([ this.selectedCompany, this.proposeFrom, this.proposeTo, this.slipStatus ])
      // const dso = { type: 'grid', selpro: 'AC_SEL_6030060', para: params }
      // const result = await this._dsoCall(dso, 'select', false)
      // if(result) {
      //   this.dataList = result
      //   this.totalRows = result.length
      // } else {
      //   this.dataList = []
      //   this.totalRows = 0
      // }
      // this.$refs.dataGrid.instance.clearSelection()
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
        this.accountItem = { PK: data.TAC_ABACCTCODE_PK, CODE: data.AC_CD, NAME: data.AC_NM }
        this.$refs.dailySlDialog.dialogIsShow = true
      }
    },

    customizeText({ value }) {
       return `${this._formatNumber(value, 0)}`;
     // return parseFloat(value).toFixed(2).replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")
    },
    
    customizeText2({ value }) {
       return `${this._formatNumber(value, 0)}`;
      //return `${this.$t('total', 'common')}: ${parseFloat(value).toFixed(2).replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")}`
    },
    async onPrint(){
      this.flag_rpt = true;
      const cbo_ReportExcel =  await this._getCommonCode('ACRPT01', this.selectedCompany);  
      var company_info = this.companyList.find(x => x.PK == this.selectedCompany);
      var report_info = cbo_ReportExcel.find(x => x.CODE == "6030060");
        if(report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined)
        { 
              this.flag_rpt = false;
              var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "ACRPT01";
              this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR );
              return;
        }
        var param =  
          [
              { P_RPT_ID: report_info.VAL1, P_RPT_URL: report_info.VAL2, P_RPT_FILE: report_info.VAL3,
                P_COMP_ID: company_info.PARTNER_ID, P_COMP_NM: company_info.TEXT, P_COMP_TAX: company_info.TAX_CODE, P_COMP_ADD: company_info.ADDR1,
                P_COMPANY: this.selectedCompany, P_FR_DATE: this.proposeFrom, P_FR_TO: this.proposeTo, P_STATUS : this.slipStatus, P_LANG : this.selectedLang, P_TCO_BUSPLACE_PK : this.lstBizPlace
            }
          ];
            var file_nm = report_info.VAL1+"_"+report_info.VAL3+"_"+this.user.USER_ID+".xlsx";
          var url_path = "/report/"+  report_info.VAL1 + "/" + report_info.VAL3;
          
            try 
            {  
              const result = await this.$axios.$get(url_path, { responseType : "blob", params: {para: param}});  
              if (result) 
              {  
                  this.flag_rpt = false;
                  this._ExcelSaveAs(result, file_nm); 
              }
              else 
              { 
                  this.flag_rpt = false;
                  this.showNotification( "danger", this.$t("fail_to_export_report"), "", 4000 );
              }
          }  
          catch (e) 
          { 
              this.flag_rpt = false;
              this.showNotification("danger", e.message, "", 4000);
          }
    }
  }
}
</script>
