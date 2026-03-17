<template>
  <v-container fluid class="px-0 pt-0">

    <v-row no-gutters>
      <v-col cols='12'>
        <v-card outlined tile v-resize="onResize">
          <v-row align="center" class="px-2">
            <hr-basic-filter :records="rowNum" :isRecords="false" ref="idGridFilter" @onsearch="onSearch"
              @onsave="onSave" :buttons="button1" @onprocess="onProcess"
              :disabled="{ nationList: true, selectedNation: '09' }" :reports="report1"
              @onReport="onReport1"></hr-basic-filter>
          </v-row>


          <v-row align="center" class="px-2">
            <v-col cols='12' lg='3' class='pr-1'>
              <date-picker :outlined="true" :type="'month'" @returnValue="selectedMonth = $event"
                :label="$t('work_mon')"></date-picker>
            </v-col>
            <v-col cols='12' lg='3' class='pl-1 pr-1'>
              <v-row no-gutters align="center">
                <v-col cols="12" lg="6">
                  <number-control :inputValue="exchangeRate" @returnValue="exchangeRate = $event"
                    :label="$t('exchange_rate')" :outlined="true"></number-control>
                </v-col>
                <v-col cols="12" lg="6" class="pl-1">
                  <number-control :inputValue="wdInMonth" @returnValue="wdInMonth = $event" :label="$t('wd_month')"
                    :outlined="true"></number-control>
                </v-col>
              </v-row>
            </v-col>
            <v-col cols="12" lg="3" class="text-right pl-1">
              <date-picker :outlined="true" :type="'month'" @returnValue="selectedMonthGET = $event"
                :label="$t('get_from_mon')"></date-picker>
            </v-col>
            <v-col cols="12" lg="3" class="text-right">
              <v-row no-gutters align="left">
                <v-col cols="12" lg="2">
                  <v-tooltip top>
                    <template v-slot:activator="{ on, attrs }">
                      <v-btn hide-details small color="#74afcf" class='white--text mx-1'
                        @click="onProcessConfirm('GET')" v-bind="attrs" v-on="on" v-bind:disabled.sync="flagCloseYN">
                        <v-icon>mdi-database-edit</v-icon>
                      </v-btn>
                    </template>
                    <span>{{ $t('get_data') }}</span>
                  </v-tooltip>
                </v-col>
                <v-col cols="12" lg="2">
                  <v-tooltip top>
                    <template v-slot:activator="{ on, attrs }">
                      <v-btn hide-details small color="#74afcf" class='white--text mx-1'
                        @click="onProcessConfirm('PROCESS')" v-bind="attrs" v-on="on"
                        v-bind:disabled.sync="flagCloseYN">
                        <v-icon>mdi-database-sync</v-icon>
                      </v-btn>
                    </template>
                    <span>{{ $t('process') }}</span>
                  </v-tooltip>
                </v-col>
                <v-col cols="12" lg="2">
                  <v-tooltip top>
                    <template v-slot:activator="{ on, attrs }">
                      <v-btn hide-details small color="#74afcf" class='white--text mx-1'
                        @click="onProcessConfirm('DELETE')" v-bind="attrs" v-on="on" v-bind:disabled.sync="flagCloseYN">
                        <v-icon>mdi-database-remove</v-icon>
                      </v-btn>
                    </template>
                    <span>{{ $t('delete') }}</span>
                  </v-tooltip>
                </v-col>
                <v-col cols="12" lg="3">
                  <v-tooltip top>
                    <template v-slot:activator="{ on, attrs }">
                      <v-btn hide-details small color="#74afcf" class='white--text mx-1'
                        @click="onProcessConfirm('OPEN')" v-bind="attrs" v-on="on" v-bind:disabled.sync="flagCloseYN2">
                        {{ $t('open') }}
                      </v-btn>
                    </template>
                    <span>{{ $t('open') }}</span>
                  </v-tooltip>
                </v-col>
                <v-col cols="12" lg="3">
                  <v-tooltip top>
                    <template v-slot:activator="{ on, attrs }">
                      <v-btn hide-details small color="#74afcf" class='white--text mx-1'
                        @click="onProcessConfirm('CLOSE')" v-bind="attrs" v-on="on" v-bind:disabled.sync="flagCloseYN">
                        {{ $t('close') }}
                      </v-btn>
                    </template>
                    <span>{{ $t('close') }}</span>
                  </v-tooltip>
                </v-col>
              </v-row>
            </v-col>
          </v-row>
          <!-- <v-row align="center"  no-gutters>
             <v-col cols="12">
                <v-card outlined tile >
                  <hr-grid ref='idGrid'
                    :editable="true" :multiselect='true'
                    :gridfilter='false' :height="limitHeight"
                    :header="header1" 
                  ></hr-grid>
                </v-card>
             </v-col>
           </v-row> -->
          <v-row align="center">
            <v-col cols="12">
              <BaseGridView ref='idGrid' :headertype="1" :height="limitHeight" :header="header1" :editable="true">
              </BaseGridView>
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>






<script>


import HRBasicGrid from '@/components/part/10/controls/hr_grid.vue';
import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';
import EmployeeDialog from '@/components/dialog/EmployeeDialog';
import DatePicker from '@/components/control/DatePicker';
import NumberControl from '@/components/control/NumberControl.vue';

import Swal from 'sweetalert2/dist/sweetalert2.js'
import 'sweetalert2/src/sweetalert2.scss'

export default {
  layout: 'default',
  middleware: 'user',

  components: {
    'hr-grid': HRBasicGrid,
    'hr-basic-filter': HRBasicFilter,
    'employee-dialog': EmployeeDialog,
    'date-picker': DatePicker,
    'number-control': NumberControl,
  },

  data: () => ({
    selectedTab: undefined,
    employeeDialog: false,

    moneykindList: [], //HR0040

    selectedAdjust: 'ALL',
    selectedMoneyKind: '',


    //search tab 1
    companyList: [],
    rowNum: 0,
    header1: [],
    button1: ['search', 'save'],
    listMoneyKind: [
      { CODE: '01', NAME: 'VND' },
      { CODE: '02', NAME: 'USD' }
    ],
    gridAddPk: 0,
    exchangeRate: 1,
    wdInMonth: 1,
    flagCloseYN: false,
    flagCloseYN2: false,
    selectedMonth: new Date().toISOString().substr(0, 7),
    selectedMonthGET: new Date().toISOString().substr(0, 7),
    actionProcess: "",
    report1: [],
  }),

  watch: {
    selectedMonth: function (value) {
      if (value) {
        this.onGetMonthInfo();
      }
    },
    flagCloseYN: function (value) {
      if (value) {
        this.button1 = ["search"];
      } else {
        this.button1 = ["search", "save"];
      }
    }
  },


  created() {
    this.selectedCompany = this.user.TCO_COMPANY_PK;
    console.log("comapny create db: " + this.selectedCompany)
    this.createHeader();
  },



  computed:
  {
    user: function () {
      return this.$store.getters["auth/user"];
    },
    limitHeight() { return this.windowHeight - 300 },
    limitHeight2() { return this.windowHeight - 360 },
    // buttonCustom(){
    //   return [
    //     { name: "Open", action: 'OPEN' },
    //     { name: "Close", action: 'CLOSE' }
    //   ]
    // },
  },

  filters: {
    formatOrg(value, orgList) {
      let text = ''
      const found = orgList.find(item => item.PK === value)
      if (found) {
        text = found.TEXT.replace(/\./g, '')
      }
      return text
    }
  },

  methods: {

    async prepareCommonData() {
      this.report1 = await this._getReportList('1030061', '', this.user.TCO_COMPANY_PK);

    },

    async createHeader() {

      console.log("comapny create: " + this.selectedCompany)

      await this.prepareCommonData();

      await this.$nextTick(() => {
        this.header1 = [
          { title: this.$t("org"), field: "ORG_NM", type: "", width: 200, fixed: true },
          { title: this.$t("emp_id"), field: "EMP_ID", type: "", fixed: true },
          { title: this.$t("full_name"), field: "FULL_NAME", type: "", width: 200, fixed: true },
          { title: this.$t("tax_10_yn"), field: "TAX_10_YN", editable: true, hidden: true, type: "boolean" },
          { title: this.$t("tax_20_yn"), field: "TAX_20_YN", editable: true, hidden: true, type: "boolean" },
          { title: this.$t("money_kind"), field: "MONEY_KIND", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.listMoneyKind } },
          { title: this.$t("basic_sal"), field: "BASIC_SAL", type: "", editable: true, format: "###,###,###.##" },
          { title: this.$t("allow_amt1"), field: "ALLOW_AMT1", type: "", hidden: true, editable: true, format: "###,###,###.##" },
          { title: this.$t("allow_amt2"), field: "ALLOW_AMT2", type: "", hidden: true, editable: true, format: "###,###,###.##" },
          { title: this.$t("working_day"), field: "WORKING_DAY", type: "", editable: true },
          { title: this.$t("bonus_by_bank_vnd"), field: "BONUS_BY_BANK", type: "", editable: true, format: "###,###,###.##" },
          { title: this.$t("bonus_by_cash_vnd"), field: "BONUS_BY_CASH", type: "", editable: true, format: "###,###,###.##" },
          { title: this.$t("total_gross_vnd"), field: "TOTAL_GROSS_VND", type: "", editable: false, format: "###,###,###.##" },
          { title: this.$t("house_fee_vnd"), field: "HOUSE_FEE_VND", type: "", editable: false, format: "###,###,###.##" },
          { title: this.$t("social_emp_amt"), field: "SOCIAL_EMP_AMT", type: "", editable: false, format: "###,###,###.##" },
          { title: this.$t("health_emp_amt"), field: "HEALTH_EMP_AMT", type: "", editable: false, format: "###,###,###.##" },
          { title: this.$t("income_before_tax"), field: "INCOME_BEFORE_TAX", type: "", editable: false, format: "###,###,###.##" },
          { title: this.$t("income_tax"), field: "INCOME_TAX", type: "", editable: false, format: "###,###,###.##" },
          { title: this.$t("pit_10"), field: "PIT_10", type: "", editable: false, hidden: true, format: "###,###,###.##" },
          { title: this.$t("pit_20"), field: "PIT_20", type: "", editable: false, hidden: true, format: "###,###,###.##" },
          { title: this.$t("net_amt"), field: "NET_AMT", type: "", editable: false, format: "###,###,###.##" },
          { title: this.$t("work_mon"), field: "WORK_MON", editable: false, type: "month", alignment: "right" },
          { title: this.$t("ex_rate"), field: "EX_RATE", type: "", editable: false, format: "###,###,###.##" },
          { title: this.$t("days_in_month"), field: "DAYS_IN_MONTH", type: "", editable: false },
          { title: this.$t("mod_by_hand"), field: "MOD_BY_HAND", editable: true, type: "boolean" },
          { title: this.$t("net_kind"), field: "NET_KIND", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.listMoneyKind } },
          { title: this.$t("paid_by_bank"), field: "PAID_BY_BANK", editable: true, type: "boolean" },


          // { title: this.$t("bonus_usd"),  field: "BONUS_USD",  type: "", editable: true, format:"###,###,###.##"},
          // { title: this.$t("other_no_pit_usd"),  field: "OTHER_NO_PIT_USD",  type: "", editable: true, format:"###,###,###.##"},
          // { title: this.$t("health_ins"),  field: "HEALTH_INS",  type: "", editable: false, format:"###,###,###.##"},
          // { title: this.$t("total_other_amt"),  field: "TOTAL_OTHER_AMT",  type: "", editable: false, format:"###,###,###.##"},
          // { title: this.$t("total_net_before_deduct_housing"),  field: "TOTAL_NET_AMT1",  type: "", editable: false, format:"###,###,###.##"},
          // { title: this.$t("total_assessable_net_before_deduct_housing"),  field: "TOTAL_NET_AMT2",  type: "", editable: false, format:"###,###,###.##"},
          // { title: this.$t("deduction"),  field: "DEDUCT_PIT",  type: "", editable: false, format:"###,###,###.##"},
          // { title: this.$t("total_net_before_housing"),  field: "TOTAL_NET_AMT3",  type: "", editable: false, format:"###,###,###.##"},
          // { title: this.$t("total_gross_before_housing"),  field: "TOTAL_GROSS_AMT1",  type: "", editable: false, format:"###,###,###.##"},
          // { title: this.$t("housing_fee_usd"),  field: "HOUSING_FEE1",  type: "", editable: true, format:"###,###,###.##"},
          // { title: this.$t("assessable_housing"),  field: "HOUSING_FEE2",  type: "", editable: false, format:"###,###,###.##"},
          // { title: this.$t("net_before_deduction"),  field: "TOTAL_NET_AMT4",  type: "", editable: false, format:"###,###,###.##"},
          // { title: this.$t("gross_after_deduct"),  field: "TOTAL_GROSS_AMT2",  type: "", editable: false, format:"###,###,###.##"},
          // { title: this.$t("assessable_income_vnd_tnct"),  field: "TOTAL_GROSS_AMT3",  type: "", editable: false, format:"###,###,###.##"},
          // { title: this.$t("korean_income_usd"),  field: "KOREAN_INCOME_USD",  type: "", editable: true, format:"###,###,###.##"},
          // { title: this.$t("total_gross_taxable_income"),  field: "TOTAL_GROSS_AMT4",  type: "", editable: false, format:"###,###,###.##"},
          // { title: this.$t("assessable_income_tnct_27"),  field: "ASS_INCOME_TNCT",  type: "", editable: false, format:"###,###,###.##"},
          // { title: this.$t("assessable_income_of_tax_payer_31"),  field: "ASS_INCOME_OF_TAX_PAYER",  type: "", editable: false, format:"###,###,###.##"},
          // { title: this.$t("pit"),  field: "PIT",  type: "", editable: false, format:"###,###,###.##"},
          // { title: this.$t("pit_10"),  field: "PIT_10",  type: "", editable: false, format:"###,###,###.##"},
          // { title: this.$t("pit_20"),  field: "PIT_20",  type: "", editable: false, format:"###,###,###.##"},
          // { title: this.$t("total_pit_usd"),  field: "TOTAL_PIT_USD",  type: "", editable: false, format:"###,###,###.##"},
          // { title: this.$t("tax_in_korea_usd"),  field: "TAX_IN_KOREA_USD",  type: "", editable: true, format:"###,###,###.##"},
          // { title: this.$t("deduct_pit_in_korea_vnd"),  field: "DEDUCT_PIT_IN_KOREA",  type: "", editable: false, format:"###,###,###.##"},
          // { title: this.$t("actual_pit"),  field: "ACTUAL_PIT",  type: "", editable: false, format:"###,###,###.##"},
          // { title: this.$t("work_mon"      ), field:  "WORK_MON"      , editable: false  ,  type: "month", alignment:"right" },
          // { title: this.$t("ex_rate"),  field: "EX_RATE",  type: "", editable: false, format:"###,###,###.##"},
          // { title: this.$t("days_in_month"),  field: "DAYS_IN_MONTH",  type: "", editable: false},
        ];
      });



    },

    async onProcessConfirm(action) {

      this.actionProcess = action;
      //this.actionDialog = true;

      let promise = Swal.fire({
        icon: 'question',
        title: this.$t(`do_you_want_to_${action.toLowerCase()}`),
        showCancelButton: true,
        confirmButtonText: this.$t("yes"),
        cancelButtonText: this.$t("no")
      }).then((result) => {
        if (result.isConfirmed) {
          this.onProcess();
        }
      });

      await promise;

    },

    async onGetMonthInfo() {
      let filters = this.$refs.idGridFilter.onGetFilter();
      let org = filters.TCO_ORG_PK;

      const dso = {
        type: 'process',
        updpro: 'hr_pro_1030061_month_info_org',
        para: [this.selectedMonth, org]
      }

      const result = await this._dsoCall(dso, 'process', false)
      if (result) {
        const rtn = result[0];
        this.exchangeRate = rtn["EX_RATE"];
        this.wdInMonth = rtn["DAYS_IN_MONTH"];
        this.flagCloseYN = rtn["RESULT"] === "1" ? true : false;
        this.flagCloseYN2 = !this.flagCloseYN; //ko su dung dc ! trong disabled 
      }
    },

    async onProcess(_action) {
      this.actionProcess = _action ? _action : this.actionProcess;
      if (this.actionProcess === 'GET') {
        this.onGetData();
      }

      if (this.actionProcess === 'PROCESS') {
        //set exchange rate
        this.$refs.idGrid.onSetAll("EX_RATE", this.exchangeRate, true);

        //set wd
        this.$refs.idGrid.onSetAll("WORKING_DAY", this.wdInMonth, true);
        this.$refs.idGrid.onSetAll("DAYS_IN_MONTH", this.wdInMonth, true);

        this.$refs.idGridFilter.onSave();

      }

      if (this.actionProcess === 'DELETE') {
        this.onOpenCloseDelete('DELETE');
      }

      if (this.actionProcess === 'OPEN') {
        this.onOpenCloseDelete('OPEN');
      }

      if (this.actionProcess === 'CLOSE') {
        this.onOpenCloseDelete('CLOSE');
      }

    },

    async onOpenCloseDelete(_action) {
      let filters = this.$refs.idGridFilter.onGetFilter();
      let org = filters.TCO_ORG_PK;

      const dso = {
        type: 'process',
        updpro: 'hr_pro_1030061_open_close_del',
        para: [this.selectedMonth, _action, org]
      }

      const result = await this._dsoCall(dso, 'process', true)
      if (result) {
        const rtn = result[0];
        this.onGetMonthInfo();
        this.$refs.idGridFilter.onSearch();
      }

    },

    async onGetData() {
      let filters = this.$refs.idGridFilter.onGetFilter();
      let org = filters.TCO_ORG_PK;

      const dso = {
        type: 'process',
        updpro: 'hr_pro_1030061_get_sal_org',
        para: [this.selectedMonth, this.selectedMonthGET, org]
      }

      const result = await this._dsoCall(dso, 'process', true)
      if (result) {
        const rtn = result[0];
        this.onGetMonthInfo();
        this.$refs.idGridFilter.onSearch();
      }

    },

    //tab 1 process===================================================================
    //================================================================================
    async onSearch(p_search) {

      let pa = p_search;
      pa.push(this.selectedMonth);
      const dso = {
        type: 'grid',
        selpro: 'hr_sel_1030061_sal_foreigner',
        para: pa
      }

      this.$refs.idGrid.onSearch(dso);
    },

    async onSave(p_search) {
      let pa = p_search;
      pa.push(this.selectedMonth);
      const dso = {
        type: 'grid',
        selpro: 'hr_sel_1030061_sal_foreigner',
        updpro: 'hr_upd_1030061_sal_foreigner',
        para: pa,
        elname: [
          "_rowstatus", "PK", "THR_EMP_PK", "ORG_NM", "EMP_ID", "FULL_NAME", "TAX_10_YN", "TAX_20_YN", "MONEY_KIND", "BASIC_SAL", "ALLOW_AMT1", "ALLOW_AMT2"
          , "WORKING_DAY", "TOTAL_GROSS_VND", "SOCIAL_EMP_AMT", "HEALTH_EMP_AMT", "HOUSE_FEE_VND", "INCOME_BEFORE_TAX", "INCOME_TAX", "PIT_10", "PIT_20"
          , "NET_AMT", "WORK_MON", "EX_RATE", "DAYS_IN_MONTH", "MOD_BY_HAND", "BONUS_BY_BANK", "BONUS_BY_CASH", "NET_KIND", "PAID_BY_BANK"
        ],
      }

      this.$refs.idGrid.onSave(dso);

    },

    async onReport1(report_no, p_search) {
      let pa = p_search;
      pa.push(this.selectedMonth);


      let excel = [];
      let report_path = "";
      let report_name = "";

      switch (report_no) {
        case "01": {
          let reportInfo = this.report1.find(x => x.CODE === report_no);

          report_path = reportInfo.REPORT_PATH;
          report_name = reportInfo.NAME + ".xlsx";
          console.log("comapny: " + this.selectedCompany);
          excel = [
            //sheet1
            {
              sheet: 1,
              insertRange: [
                { range: "A1:O25", proc: "HR_RPT_1030061_REPORT_INFO", params: [this.selectedCompany, this.selectedMonth.replace(/[^0-9]/g, '')] },//header
              ],
              insertRows: [
                {
                  sequence: "continue",
                  startRow: 11, proc: "HR_RPT_1030061_FOR_SAL", params: [...pa],
                  total: [
                    { column: null, isDisplay: true, type: "SUM", text: "Total: $[1] record(s) ", isMerge: true, isGrandTotal: true, font: { size: 8, bold: true }, merge: { from: 1, to: 3 }, fill: { type: 'pattern', pattern: 'solid', fgColor: { argb: 'f9ffa8' }, bgColor: { argb: 'f9ffa8' } } },
                  ]
                },
              ],

            },
          ];
          break;
        }
        // case "02": {
        //   let reportInfo = this.report1.find(x => x.CODE === report_no);

        //   report_path = reportInfo.REPORT_PATH;
        //   report_name = reportInfo.NAME+".xlsx";

        //   excel = [
        //     //sheet1
        //     {
        //       sheet: 1,
        //       insertRange: [
        //         { range: "A1:BG20", proc: "hr_rpt_1030050_company_info", params: [this.selectedCompany, this.selectedMonth.replace(/[^0-9]/g,'')]  },//header
        //       ],
        //       insertRows: [
        //         {   
        //           sequence: "continue",
        //           startRow: 13, proc: "HR_RPT_1030060_PAYROLL_FOR", params: [...pa], imageColumns: ["BASE64"], dateColumns: [ "JOIN_DT", "BIRTH_DT" ] , stringColumns: [ "EMP_ID", "ID_NUM","OLD_ID" ],
        //           total: [
        //             //{   column: "DIV", isDisplay: true, type: "SUM", text:  this.$t("total") + " $[0] $[1] Employee(s)"  , isMerge: false, merge: { from: 2, to: 8 }    }, //"Total $[0]: $[1] record(s) "
        //             {   column: null, isDisplay: true, type: "SUM", text: this.$t("grand_total") + " $[1] Employee(s)" 
        //                 , isMerge: true
        //                 , isGrandTotal: true 
        //                 , font: {  name:'Times New Roman', size: 16, bold: true } 
        //                 , merge: { from: 1, to: 5 }  
        //                 , fill: {
        //                   type: 'pattern',
        //                   pattern:'solid',
        //                   fgColor:{ argb: 'f5ff96'}, 
        //                   bgColor:{ argb: 'f5ff96'}
        //                 }
        //             }, //"Grand total: $[1] record(s) "
        //           ]
        //         },
        //       ],

        //     },
        //   ];
        //   break;
        // }
      }




      if (!report_path) {
        this.showNotification(
          "danger",
          this.$t("please_select_report"),
          "",
          4000
        );
        return;
      }

      this.isProcessing = true;

      const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params: { template: report_path, excel: JSON.stringify(excel) } });
      if (res && res.size > 0) {
        this._ExcelSaveAs(res, report_name);
      } else {
        this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
      }
      this.isProcessing = false;
    }

  }
}
</script>
