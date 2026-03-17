<template>
  <v-container fluid class="px-0 pt-0"  v-resize="onResize">
    <BaseTabs>
        <BaseTab :name="$t('time_summary')">
            <v-row align="center" class="px-2">
                <hr-basic-filter ref="filter"
                    @onsearch="onSearch" :buttons="['search', 'export']"
                    @onReport2="onReport1"
                    :menu_cd="'1211040'" :tab_id="'time_summary'"
                ></hr-basic-filter>
            </v-row>

            <v-row class="px-4 py-1" justify="center" align="center">
                <v-col cols="12" lg="3" class="py-1 px-1">
                    <BaseSelect :outlined="true"   item-value="PK" item-text="TEXT" :label="$t('work_group')" :lstData="lstWG" v-model="selectedWG" > </BaseSelect>
                </v-col>

                <v-col cols="12" lg="3" class="px-1 py-1">
                    <BaseSelect :outlined="true"   item-value="PK" item-text="TEXT" :label="$t('work_shift')" :lstData="lstWS" v-model="selectedWS" > </BaseSelect>
                </v-col>

                <v-col cols="12" lg="3" class="px-0 py-1">
                    <v-row no-gutters >
                        <v-col cols="12" lg="6" class="px-1 ">
                            <BaseDatePicker v-model="selectedFromDate" outlined  :label="$t('from')" default class="px-0"></BaseDatePicker>
                        </v-col>
                        <v-col cols="12" lg="6" class="px-1 ">
                            <BaseDatePicker v-model="selectedToDate" outlined  :label="$t('to')" default class="px-0"></BaseDatePicker>
                        </v-col>
                    </v-row>
                </v-col>

                <v-col cols="12" lg="3" class="px-1 py-1" align="right" >
                    <BaseSelect :outlined="true"   item-value="CODE" item-text="NAME" :label="$t('type')" :lstData="lstType" v-model="selectedType" > </BaseSelect>
                </v-col>

            </v-row>

            <v-row>
                <BaseGridView :headertype="1" ref='idGrid' :height="limitHeight - 70 " :header="header" :editable="false" :multiselect="true"
                            :id="'idGrid1'"  :customTables="['THR_EMPLOYEE','THR_TIME_MACHINE', 'THR_WORK_SHIFT']" :menu_cd="'1211040'"
                ></BaseGridView>
          
            </v-row>
            
        </BaseTab>

        <BaseTab :name="$t('wt_n_ot')">
            <v-row align="center" class="px-2">
                <hr-basic-filter ref="filter2"
                    @onsearch="onSearch2" :buttons="['search' ,'export']"
                    :reports="report5" @onReport="onReport3"
                    :disabled="{selectedStatus: 'ALL'}"
                ></hr-basic-filter>
            </v-row>

            <v-row class="px-4 py-1" >
                <v-col cols="12" lg="3" class="px-1 py-1">
                    <BaseSelect :outlined="true"   item-value="CODE" item-text="NAME" :label="$t('option')" :lstData="lstOpt1" v-model="selectedOpt1" > </BaseSelect>
                </v-col>

                <v-col cols="12" lg="3" class="px-0 py-1">
                    <v-row no-gutters v-show="selectedOpt1 !=='period'">
                        <v-col cols="12" :lg="selectedOpt1 ==='year' ? 12: 0" v-show="selectedOpt1 ==='year'" class="px-1 ">
                            <BaseDatePicker v-model="selectedYear2" outlined  :label="$t('year')" default class="px-0" year ></BaseDatePicker>
                        </v-col>
                        <v-col cols="12" :lg="selectedOpt1 ==='month' ? 12: 0" v-show="selectedOpt1 ==='month'" class="px-1 ">
                           <BaseDatePicker v-model="selectedMonth2" outlined  :label="$t('month')" default class="px-0" month ></BaseDatePicker>
                        </v-col>
                    </v-row>
                    <v-row no-gutters v-show="selectedOpt1 ==='period'">
                        <v-col cols="12" lg="6" class="px-1 ">
                            <BaseDatePicker v-model="selectedFromDate2" outlined  :label="$t('from')" default class="px-0"></BaseDatePicker>
                        </v-col>
                        <v-col cols="12" lg="6" class="px-1 ">
                            <BaseDatePicker v-model="selectedToDate2" outlined  :label="$t('to')" default class="px-0"></BaseDatePicker>
                        </v-col>
                    </v-row>
                </v-col>

                <v-col cols="12" lg="3" class="px-0 py-1">
                    <v-row no-gutters >
                        <v-col cols="12" lg="6" class="px-1 ">
                            <BaseSelect :outlined="true"   item-value="CODE" item-text="NAME" :label="$t('option')" :lstData="lstOpt2" v-model="selectedOpt2" > </BaseSelect>
                        </v-col>
                        <v-col cols="12" lg="6" class="px-1 ">
                            <BaseSelect :outlined="true"   item-value="CODE" item-text="NAME" :label="$t('filter')" :lstData="lstFilter2" v-model="selectedFilter2" > </BaseSelect>
                        </v-col>
                    </v-row>
                </v-col>

                <v-col cols="12" lg="3" class="px-0 py-1">
                    <v-row no-gutters >
                        <v-col cols="12" :lg="selectedFilter2 !== 'between' ? 12 : 6" class="px-1 ">
                            <BaseInput  :outlined="true"    :label="$t('value')" v-model="selectedFromValue2"   ></BaseInput>
                        </v-col>
                        <v-col cols="12" :lg="selectedFilter2 !== 'between' ? 0 : 6" class="px-1 ">
                            <BaseInput  :outlined="true"    :label="$t('to_value')" v-model="selectedToValue2"  v-show="selectedFilter2 === 'between'" ></BaseInput>
                        </v-col>
                    </v-row>
                </v-col>


            </v-row>

            <v-row>
               <BaseGridView :headertype="1" ref='idGrid2' :height="limitHeight - 70 " :header="header2" :editable="false" :multiselect="true" 
                            :id="'idGrid2'"  :customTables="['THR_EMPLOYEE']" :menu_cd="'1211040'"
                ></BaseGridView>
            </v-row>
        </BaseTab>

        <BaseTab :name="$t('monthly_ot')">
            <v-row align="center" class="px-2">
                <hr-basic-filter ref="filter3"
                    @onsearch="onSearch3" :buttons="['search', 'export']"
                    @onReport2="onReport2"
                    :menu_cd="'1211040'" :tab_id="'monthly_ot'"
                ></hr-basic-filter>
            </v-row>
            <v-row class="px-4 py-1" >
                <v-col cols="12" lg="3" class="px-1 py-1">
                    <BaseDatePicker v-model="selectedYear3" outlined  :label="$t('year')" default class="px-0" year ></BaseDatePicker>
                </v-col>

                <v-col cols="12" lg="3" class="px-0 py-1">
                    <v-row no-gutters >
                        <v-col cols="12" lg="6" class="px-1 ">
                            <BaseSelect :outlined="true"   item-value="CODE" item-text="NAME" :label="$t('option')" :lstData="lstOpt3" v-model="selectedOpt3" > </BaseSelect>
                        </v-col>
                        <v-col cols="12" lg="6" class="px-1 ">
                            <BaseSelect :outlined="true"   item-value="CODE" item-text="NAME" :label="$t('filter')" :lstData="lstFilter3" v-model="selectedFilter3" > </BaseSelect>
                        </v-col>
                    </v-row>
                </v-col>

                <v-col cols="12" lg="3" class="px-0 py-1">
                    <v-row no-gutters >
                        <v-col cols="12" :lg="selectedFilter3 !== 'between' ? 12 : 6" class="px-1 ">
                            <BaseInput  :outlined="true"    :label="$t('value')" v-model="selectedFromValue3"   ></BaseInput>
                        </v-col>
                        <v-col cols="12" :lg="selectedFilter3 !== 'between' ? 0 : 6" class="px-1 ">
                            <BaseInput  :outlined="true"    :label="$t('to_value')" v-model="selectedToValue3"  v-show="selectedFilter3 === 'between'" ></BaseInput>
                        </v-col>
                    </v-row>
                </v-col>

                <v-col cols="12" lg="3" class="px-0 py-1">
                    
                </v-col>


            </v-row>

            <v-row>
               <BaseGridView :headertype="1" ref='idGrid3' :height=" limitHeight - 70 " :header="header3" :editable="false" :multiselect="true"
                            :id="'idGrid3'"  :customTables="['THR_EMPLOYEE']" :menu_cd="'1211040'"
                ></BaseGridView>
            </v-row>

        </BaseTab>
        
    </BaseTabs>
  </v-container>  
</template> 






<script>
import HRBasicGrid from '@/components/part/10/controls/hr_grid.vue';
import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';
import Swal from 'sweetalert2/dist/sweetalert2.js'
import 'sweetalert2/src/sweetalert2.scss'
import moment, { months } from "moment";


  export default {
    layout: 'default',
    middleware: 'user',

    components: { 
      'hr-grid' :HRBasicGrid ,
      'hr-basic-filter' :HRBasicFilter ,
    },

    data: () => ({
        header:[],
        header2:[],
        header3:[],
        lstWG:[],
        lstWS:[],
        lstType:[],
        lstOrg: [],
        lstOpt1:[],
        lstOpt2:[],
        lstOpt3:[],
        lstFilter2:[],
        lstFilter3:[],

        selectedWG: "ALL",
        selectedWS: "ALL",
        selectedType: "ALL",
        selectedFromDate:null,
        selectedToDate: null,

        selectedYear2: null,
        selectedMonth2: null,
        selectedFromDate2:null,
        selectedToDate2: null,
        selectedOpt1: null,
        selectedOpt2:'wt',
        selectedOpt3:'total',
        selectedFilter2: 'between',
        selectedFromValue2: null,
        selectedToValue2: null,
        selectedYear3:null,
        selectedFilter3: 'between',
        selectedFromValue3: null,
        selectedToValue3: null,
        selectedCompany: null,
        report1: [],
        report2: [],
        report3: [],
        report4: [],
        report5: [],
        menu_id:'1211040',
    }),

    computed:
    {
      user: function()
      {
          return this.$store.getters["auth/user"];
      },
      limitHeight() { return this.windowHeight / 3*2 },
     
    },

    async created() {
      this.selectedCompany = this.user.TCO_COMPANY_PK;      
      this.reportjs = require("./js/1211040.js");
      this.reportjs = this.reportjs.default;
      /* if(!!this.reportjs) {
          Object.assign(this, this.reportjs.default);
      } */
      await this.createHeader();
      this.selectedOpt1 = 'month';
    },

    watch:{
        selectedOpt1(val) {
            if(val !=='period') {
                this.changePeriod(val);
            }
            if (val =='month') {
                this.report5 = this.report4.filter(item => item.CODE == '01' || item.CODE == '21'|| item.CODE == '22')
            }
            if (val =='year') {
                this.report5 = this.report4.filter(item => item.CODE == '02' || item.CODE == '22')
            }
            if (val =='period') {
                this.report5 = this.report4.filter(item => (item.CODE == '03' || item.CODE == '20' || item.CODE == '22'))
            }
        },
        selectedMonth2(val) {
            this.changePeriod('month');
        }
    },


   
    methods: {

        changePeriod(obj) {
            if(obj === 'month') {
                let value = this.selectedMonth2;
                let dtFrom = moment(value+"01") .format("YYYYMMDD");
                let dtTo = moment(dtFrom).endOf("month").format("YYYYMMDD");

                this.selectedFromDate2 = dtFrom;
                this.selectedToDate2 = dtTo;
            } else if(obj === 'year') {
                this.selectedFromDate2 = this.selectedYear2 + '0101';
                this.selectedToDate2 = this.selectedYear2 + '1231';
            }
        },
      
        async prepareCommonData(){
            this.lstWS = await this._getWorkShift(this.user.TCO_COMPANY_PK);
            this.lstWG = await this._getWorkGroup(this.user.TCO_COMPANY_PK);
            this.lstOrg = await this._getOrgByUser(this.user.PK);

            this.lstWS.push({PK:"ALL", TEXT:this.$t('select_all')});
            this.lstWG.push({PK:"ALL", TEXT:this.$t('select_all')});
            this.report1 = await this._getReportList('1211040', 'time_summary', this.selectedCompany);
            this.report2 = await this._getReportList('1211040', 'monthly_ot', this.selectedCompany);
            this.report3 = await this._getReportList('1211040', 'wt_n_ot', this.selectedCompany);
            this.selectedOpt1 =='month'
            this.report4 = await this.reportjs.getReportList(this); // this.report3.filter(item => item.CODE == '01')
            this.report5 = [...this.report4]
            this.selectedWG = 'ALL';
            this.selectedWS = 'ALL';

            this.lstType = [
                { CODE: "1", NAME: this.$t("incorrect_time") },
                { CODE: "2", NAME: this.$t("in_lately") },
                { CODE: "3", NAME: this.$t("out_early") },
                { CODE: "4", NAME: this.$t("mod_by_hand") },
                { CODE: "6", NAME: this.$t("in_lately_or_out_early") },
                { CODE: "ALL", NAME: this.$t("select_all") },
            ];
            
            this.lstOpt1 = [
                { CODE: "month", NAME: this.$t("month") },
                { CODE: "year", NAME: this.$t("year") },
                { CODE: "period", NAME: this.$t("period") },
            ];
            this.lstOpt2 = [
                { CODE: "wt", NAME: this.$t("wt") },
                { CODE: "ot", NAME: this.$t("ot") },
                { CODE: "ht", NAME: this.$t("ht") },
                { CODE: "nt", NAME: this.$t("nt") },
                { CODE: "nt2", NAME: this.$t("nt2") },
                { CODE: "nt3", NAME: this.$t("nt3") },
                { CODE: "total_ot", NAME: this.$t("total_ot") },
                { CODE: "total_nt", NAME: this.$t("total_nt") },
            ];

            this.lstFilter2 = [
                { CODE: "=", NAME: this.$t("=") },
                { CODE: ">", NAME: this.$t(">") },
                { CODE: "<", NAME: this.$t("<") },
                { CODE: ">=", NAME: this.$t(">=") },
                { CODE: "<=", NAME: this.$t("<=") },
                { CODE: "between", NAME: this.$t("between") },
            ];

            this.lstOpt3 = [
                { CODE: "jan", NAME: this.$t("jan") },
                { CODE: "feb", NAME: this.$t("feb") },
                { CODE: "mar", NAME: this.$t("mar") },
                { CODE: "apr", NAME: this.$t("apr") },
                { CODE: "may", NAME: this.$t("may") },
                { CODE: "jun", NAME: this.$t("jun") },
                { CODE: "jul", NAME: this.$t("jul") },
                { CODE: "aug", NAME: this.$t("aug") },
                { CODE: "sep", NAME: this.$t("sep") },
                { CODE: "oct", NAME: this.$t("oct") },
                { CODE: "nov", NAME: this.$t("nov") },
                { CODE: "dec", NAME: this.$t("dec") },
                { CODE: "total", NAME: this.$t("total") },
            ];

            this.lstFilter3 = [
                { CODE: "=", NAME: this.$t("=") },
                { CODE: ">", NAME: this.$t(">") },
                { CODE: "<", NAME: this.$t("<") },
                { CODE: ">=", NAME: this.$t(">=") },
                { CODE: "<=", NAME: this.$t("<=") },
                { CODE: "between", NAME: this.$t("between") },
            ];

            this.changePeriod(this.selectedOpt1);
        },

        async createHeader(){

            await this.prepareCommonData();

            this.header = [
                { title: this.$t("tco_org_pk" )     , field:"TCO_ORG_PK"        , editable: false  , type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.lstOrg}, width:200},
                { title: this.$t("emp_id" )         , field:"EMP_ID"            , editable: false  , type: ""},
                { title: this.$t("full_name")       , field:"FULL_NAME"         , editable: false  , type: "", width:200},
                { title: this.$t("thr_wg_pk" )     , field:"THR_WG_PK"          , editable: false  , type: ""},
                { title: this.$t("thr_ws_pk" )     , field:"THR_WS_PK"          , editable: false  , type: ""},
                
                { title: this.$t("work_dt" )     , field:"WORK_DT"          , editable: false  , type: "date" , cellclassname: this.changeBackground},

                { title: this.$t("IN" )         , field:"IN"          , editable: false  , type: "",width:50},
                { title: this.$t("OUT" )        , field:"OUT"          , editable: false  , type: "",width:50},
                { title: this.$t("WT" )         , field:"WT"          , editable: false  , type: "",width:50, format:"###,###,###.##"},
                { title: this.$t("OT" )         , field:"OT"          , editable: false  , type: "",width:50, format:"###,###,###.##"},
                { title: this.$t("NT" )         , field:"NT"          , editable: false  , type: "",width:50, format:"###,###,###.##"},
                { title: this.$t("NT2" )        , field:"NT2"          , editable: false  , type: "",width:50, format:"###,###,###.##"},
                { title: this.$t("NT3" )        , field:"NT3"          , editable: false  , type: "",width:50, format:"###,###,###.##"},
                { title: this.$t("HT" )         , field:"HT"          , editable: false  , type: "",width:50, format:"###,###,###.##"},
                { title: this.$t("IN_LATELY" )     , field:"LATELY"          , editable: false  , type: "",width:100},
                { title: this.$t("OUT_EARLY" )      , field:"EARLY"          , editable: false  , type: "",width:100},
                { title: this.$t("BY_HAND" )     , field:"BY_HAND"          , editable: false  , type: ""},
                { title: this.$t("MOD_BY" )         , field:"MOD_BY"          , editable: false  , type: ""},
                { title: this.$t("NO_SCAN" )     , field:"NO_SCAN"          , editable: false  , type: ""},
               
            ];


            this.header2 = [
                { title: this.$t("tco_org_pk" )     , field:"TCO_ORG_PK"        , editable: false  , type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.lstOrg}, width:200},
                { title: this.$t("emp_id" )         , field:"EMP_ID"            , editable: false  , type: ""},
                { title: this.$t("full_name")       , field:"FULL_NAME"         , editable: false  , type: "", width:200},
                
                { title: this.$t("WT" )         , field:"WT"          , editable: false  , type: "",width:50, format:"###,###,###.##"},
                { title: this.$t("OT" )         , field:"OT"          , editable: false  , type: "",width:50, format:"###,###,###.##"},
                { title: this.$t("C_OT" )       , field:"C_OT_TIME"   , editable: false  , type: "",width:50, format:"###,###,###.##"},
                { title: this.$t("NT" )         , field:"NT"          , editable: false  , type: "",width:50, format:"###,###,###.##"},
                { title: this.$t("NT2" )        , field:"NT2"          , editable: false  , type: "",width:50, format:"###,###,###.##"},
                { title: this.$t("NT3" )        , field:"NT3"          , editable: false  , type: "",width:50, format:"###,###,###.##"},
                { title: this.$t("HT" )         , field:"HT"          , editable: false  , type: "",width:50, format:"###,###,###.##"},

                { title: this.$t("total_ot" )   , field:"TOTAL_OT"          , editable: false  , type: "",width:150, format:"###,###,###.##"},
                { title: this.$t("total_nt" )   , field:"TOTAL_NT"          , editable: false  , type: "",width:150, format:"###,###,###.##"},
            ];

            this.header3 = [
                { title: this.$t("tco_org_pk" )     , field:"TCO_ORG_PK"        , editable: false  , type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.lstOrg}, width:200},
                { title: this.$t("emp_id" )         , field:"EMP_ID"            , editable: false  , type: ""},
                { title: this.$t("full_name")       , field:"FULL_NAME"         , editable: false  , type: "", width:200},

                { title: this.$t("jan" )         , field:"JAN"  , group1:this.$t("month")        , editable: false  , type: "",width:75, format:"###,###,###.##"},
                { title: this.$t("feb" )         , field:"FEB"  , group1:this.$t("month")        , editable: false  , type: "",width:75, format:"###,###,###.##"},
                { title: this.$t("mar" )         , field:"MAR"  , group1:this.$t("month")        , editable: false  , type: "",width:75, format:"###,###,###.##"},
                { title: this.$t("apr" )         , field:"APR"  , group1:this.$t("month")        , editable: false  , type: "",width:75, format:"###,###,###.##"},
                { title: this.$t("may" )         , field:"MAY"  , group1:this.$t("month")        , editable: false  , type: "",width:75, format:"###,###,###.##"},
                { title: this.$t("jun" )         , field:"JUN"  , group1:this.$t("month")        , editable: false  , type: "",width:75, format:"###,###,###.##"},
                { title: this.$t("jul" )         , field:"JUL"  , group1:this.$t("month")        , editable: false  , type: "",width:75, format:"###,###,###.##"},
                { title: this.$t("aug" )         , field:"AUG"  , group1:this.$t("month")        , editable: false  , type: "",width:75, format:"###,###,###.##"},
                { title: this.$t("sep" )         , field:"SEP"  , group1:this.$t("month")        , editable: false  , type: "",width:75, format:"###,###,###.##"},
                { title: this.$t("oct" )         , field:"OCT"  , group1:this.$t("month")        , editable: false  , type: "",width:75, format:"###,###,###.##"},
                { title: this.$t("nov" )         , field:"NOV"  , group1:this.$t("month")        , editable: false  , type: "",width:75, format:"###,###,###.##"},
                { title: this.$t("dec" )         , field:"DEC"  , group1:this.$t("month")        , editable: false  , type: "",width:75, format:"###,###,###.##"},

                { title: this.$t("total" )         , field:"TOTAL"          , editable: false  , type: "",width:50, format:"###,###,###.##"},
            ];
           
        },
        async onReport1(reportInfo, p_search) {
            await this.reportjs.print(this, reportInfo, p_search);
        },
         async onReport2(reportInfo, p_search) {

            await this.reportjs.print2(this, reportInfo, p_search);
        },
        async onReport3(report_no, p_search) {
            this.isPrinting = true;
            let reportInfo = this.report4.find(x => x.CODE == report_no);
            await this.reportjs.print3(this, reportInfo, p_search);
            this.isPrinting = false;

        },
        changeBackground(row, columnfield, value,rowdata){
            try {
                if(rowdata.HOL_TYPE=='SUN') {
                     return "cellChanged1211040";
                }

                if(rowdata.HOL_TYPE=='HOL') {
                     return "cellChanged1211040_1";
                }
                return this.cellClassStatus(rowdata);
            } catch {}
          
        },


        async onSearch(p_search) {
            let pa = p_search;

            pa.push(this.selectedWG);
            pa.push(this.selectedWS);
            pa.push(this.selectedFromDate);
            pa.push(this.selectedToDate);
            pa.push(this.selectedType);
            
            const dso = {
                type: 'grid',
                selpro: 'hr_sel_1211040_time_summary',
                para: pa
            }
            this.$refs.idGrid.onSearch(dso);
        },


        async onSearch2(p_search) {
            let pa = p_search;
            pa.push(this.selectedFromDate2);
            pa.push(this.selectedToDate2);
            pa.push(this.selectedOpt2);
            pa.push(this.selectedFilter2);
            pa.push(this.selectedFromValue2);
            pa.push(this.selectedToValue2);
            const dso = {
                type: 'grid',
                selpro: 'hr_sel_1211040_time_summary_2',
                para: pa
            }

            this.$refs.idGrid2.onSearch(dso);
        },

        async onSearch3(p_search) {
            let pa = p_search;

            pa.push(this.selectedYear3);
            pa.push(this.selectedOpt3);
            pa.push(this.selectedFilter3);
            pa.push(this.selectedFromValue3);
            pa.push(this.selectedToValue3);

            const dso = {
                type: 'grid',
                selpro: 'hr_sel_1211040_time_summary_3',
                para: pa
            }

            this.$refs.idGrid3.onSearch(dso);
        },
        convertdate(value) {
            if (value) {
                const day1 = moment(value, "YYYYMMDD");
                const newval = day1.format("MM/YYYY");
                return newval;
            } else {
                return null;
            }
        },
    } 


  }
</script>
<style>
    .cellChanged1211040 {

        background-color: #3dc2ff !important;
        color: #FFFFFF;
    }
    .cellChanged1211040_1 {
        background-color: #ffcb3d !important;
        color: #000000;
    }
</style>