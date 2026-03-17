<template>
  <v-container fluid class="px-0 pt-0"  v-resize="onResize">
    <v-row align="center" class="px-2">
        <hr-basic-filter ref="filter"
            @onsearch="onSearch" :buttons="['search']"
            :reports="report1" @onReport="onReport1"
        ></hr-basic-filter>
    </v-row>
    <v-row class="px-4 py-1" justify="center" align="center">
                <v-col cols="12" lg="3" class="py-1 px-1">
                   <BaseDatePicker v-model="selectedMonth" outlined  :label="$t('month')" default  month></BaseDatePicker>
                </v-col>

                <v-col cols="12" lg="3" class="px-0 py-1">
                  <v-row no-gutters >
                        <v-col cols="12" lg="4" class="px-1 ">
                           <BaseSelect :label="$t('ale_unused')" :outlined="true" v-model="selectedAleUnusedType" :lstData="lstUnusedType"  item-text="NAME" item-value="CODE" />
                        </v-col>
                        <v-col cols="12" lg="8" class="px-1 ">
                           <BaseInput :outlined="true" :label="$t('')" v-model="selectedAleUnused" />
                        </v-col>
                    </v-row>
                </v-col>

                <v-col cols="12" lg="3" class="px-0 py-1">
                    <v-row no-gutters >
                        <v-col cols="12" lg="6" class="px-1 ">
                            <BaseDatePicker v-model="selectedJoinFromDate" outlined  :label="$t('join_from')"  class="px-0"></BaseDatePicker>
                        </v-col>
                        <v-col cols="12" lg="6" class="px-1 ">
                            <BaseDatePicker v-model="selectedJoinToDate" outlined  :label="$t('join_to')"  class="px-0"></BaseDatePicker>
                        </v-col>
                    </v-row>
                </v-col>

                 <v-col cols="12" lg="3" class="px-0 py-1">
                    <v-row no-gutters >
                        <v-col cols="12" lg="6" class="px-1 ">
                            <BaseDatePicker v-model="selectedLeftFromDate" outlined  :label="$t('resigned_from')"  class="px-0"></BaseDatePicker>
                        </v-col>
                        <v-col cols="12" lg="6" class="px-1 ">
                            <BaseDatePicker v-model="selectedLeftToDate" outlined  :label="$t('resigned_to')"  class="px-0"></BaseDatePicker>
                        </v-col>
                    </v-row>
                </v-col>

            </v-row>

            <v-row>
                <BaseGridView :headertype="1" ref='idGrid' :height="limitHeight" :header="header1" :editable="false"></BaseGridView>
            </v-row>
  </v-container>  
</template> 






<script>
import HRBasicGrid from '@/components/part/10/controls/hr_grid.vue';
import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';
import Swal from 'sweetalert2/dist/sweetalert2.js'
import 'sweetalert2/src/sweetalert2.scss'
import moment from "moment";


  export default {
    layout: 'default',
    middleware: 'user',

    components: { 
      'hr-grid' :HRBasicGrid ,
      'hr-basic-filter' :HRBasicFilter ,
    },

    data: () => ({
        header1:[],
        lstOrg:[],
        lstUnusedType:[],
        report1: [ ],
        selectedMonth: null,
        selectedLeftFromDate:null,
        selectedLeftToDate:null,
        selectedJoinFromDate:null,
        selectedJoinToDate:null,
        selectedAleUnused: null,
        selectedAleUnusedType: '1',
    }),

    computed:
    {
      user: function()
      {
          return this.$store.getters["auth/user"];
      },
      limitHeight() { return this.windowHeight / 3*2 - 20 },
     
    },

    created() {
      this.selectedCompany = this.user.TCO_COMPANY_PK;
      this.createHeader();
    },

    
    methods: {


        async prepareCommonData(){
            this.lstOrg = await this._getOrgByUser(this.user.PK);
            this.report1 = await this._getReportList('1210200', '', this.user.TCO_COMPANY_PK);
            this.lstUnusedType = [
               {CODE: '1', NAME: '>='},
               {CODE: '2', NAME: '='},
               {CODE: '3', NAME: '<='},
            ];
          
        },

        async createHeader(){

            await this.prepareCommonData();

            this.header1 = [
                { title: this.$t("tco_org_pk" )     , field:"TCO_ORG_PK"        , type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.lstOrg}, width:200,fixed:true},
                { title: this.$t("emp_id" )         , field:"EMP_ID"            , editable: false  , type: "",fixed:true},
                { title: this.$t("full_name")       , field:"FULL_NAME"         , editable: false  , type: "",fixed:true, width: 200}, 
                { title: this.$t("join_dt")         , field:"JOIN_DT"         , editable: false  , type: "date"}, 
                { title: this.$t("al_total")        , field:"AL_TOTAL"         , editable: false  , type: "", round:2}, 
                { title: this.$t("al_used")         , field:"AL_USED"         , editable: false  , type: "", round:2}, 
                { title: this.$t("al_unused")       , field:"AL_UNUSED"         , editable: false  , type: "", round:2}, 
                { title: this.$t("jan")       , field:"JAN"         , editable: false  , type: "", round:2}, 
                { title: this.$t("feb")       , field:"FEB"         , editable: false  , type: "", round:2}, 
                { title: this.$t("mar")       , field:"MAR"         , editable: false  , type: "", round:2}, 
                { title: this.$t("apr")       , field:"APR"         , editable: false  , type: "", round:2}, 
                { title: this.$t("may")       , field:"MAY"         , editable: false  , type: "", round:2}, 
                { title: this.$t("jun")       , field:"JUN"         , editable: false  , type: "", round:2}, 
                { title: this.$t("jul")       , field:"JUL"         , editable: false  , type: "", round:2}, 
                { title: this.$t("aug")       , field:"AUG"         , editable: false  , type: "", round:2}, 
                { title: this.$t("sep")       , field:"SEP"         , editable: false  , type: "", round:2}, 
                { title: this.$t("oct")       , field:"OCT"         , editable: false  , type: "", round:2}, 
                { title: this.$t("nov")       , field:"NOV"         , editable: false  , type: "", round:2}, 
                { title: this.$t("dec")       , field:"DEC"         , editable: false  , type: "", round:2}, 
            ];


            
           
        },

        async onSearch(p_search) {
           let pa =p_search;
            pa.push(this.selectedMonth);
            pa.push(this.selectedAleUnusedType);
            pa.push(this.selectedAleUnused);
            pa.push(this.selectedJoinFromDate);
            pa.push(this.selectedJoinToDate);
            pa.push(this.selectedLeftFromDate);
            pa.push(this.selectedLeftToDate);

            const dso = {
                type: 'grid',
                selpro: 'hr_sel_1211200_ale',
                para: pa
            }

            this.$refs.idGrid.onSearch(dso);
        },

        async onReport1(report_no, p_search) {
            let pa = p_search;
            pa.push(this.selectedMonth);
            pa.push(this.selectedAleUnusedType);
            pa.push(this.selectedAleUnused);
            pa.push(this.selectedJoinFromDate);
            pa.push(this.selectedJoinToDate);
            pa.push(this.selectedLeftFromDate);
            pa.push(this.selectedLeftToDate);

            let excel = [];
            let report_path = "";
            let report_name = "";
            debugger;
            switch(report_no) { 
                case "01": {
                    let reportInfo = this.report1.find(x => x.CODE === report_no);

                    report_path = reportInfo.REPORT_PATH;
                    report_name = reportInfo.NAME+".xlsx";
                    
                    excel = [
                    //sheet1
                    {
                        sheet: 1,
                        insertRange: [
                            { 
                                range: "A1:AA3"
                                , data:{
                                    USER_NAME: this.user.USER_NAME, 
                                    MONTH: `${this.selectedMonth.substring(4,6)}/${this.selectedMonth.substring(0,4)}`
                                }
                            },//header
                        ],
                        insertRows: [
                        {   
                            sequence: "continue",
                            startRow: 7, proc: "hr_rpt_1211200_ale", params: [...pa], dateColumns: [ "JOIN_DT", "BIRTH_DT" ] , stringColumns: [ "EMP_ID", "ID_NUM","OLD_ID" ],
                            total: [
                            {   column: null, isDisplay: true, type: "SUM", text: "Total: $[1] record(s) ", isMerge: true, isGrandTotal: true , font: {  size: 15, bold: true }, merge:{ from:1, to:6 },  fill: { type: 'pattern', pattern:'solid',  fgColor:{argb:'f9ffa8'},  bgColor:{argb:'f9ffa8'}}    },
                            ]
                        },
                        ],
                        
                    },
                    ];
                    break;
                }
            }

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
        }

    } 


  }
</script>
