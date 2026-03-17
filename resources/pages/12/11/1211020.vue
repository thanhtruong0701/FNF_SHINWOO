<template>
  <v-container fluid class="px-0 pt-0"  v-resize="onResize">
    <BaseTabs @tabchanged="tabchanged">
        <BaseTab :name="$t('daily')">
           <v-row class="px-4 py-1" justify="center" align="center">
                <v-col cols="12" lg="2" class="py-1 px-1">
                    <HROrg :lstData="lstOrg" v-model="selectedOrg" ></HROrg>
                </v-col>
                <v-col cols="12" lg="2" class="py-1 px-1">
                   <BaseDatePicker v-model="selectedDate" outlined  :label="$t('date')" default class="px-0"></BaseDatePicker>
                </v-col>

                <v-col cols="12" lg="2" class="px-0 py-0">
                    <v-row no-gutters>
                      <v-col cols="12" md="11"  class="px-1 py-0">
                        <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('report_list')" :lstData="reportList1" v-model="selectedReport1"  > </BaseSelect>
                      </v-col>
                      <v-col cols="12" md="1"  class="px-1 py-0">                        
                        <BaseButton btn_type="icon" icon_type="excel" setList:btn_text="$t('print')" @onclick="onReport1"  />
                      </v-col>
                    </v-row>  
                </v-col>

                <v-col cols="12" lg="2" class="px-0 py-1">
                    <v-row no-gutters  justify="center" align="center">
                        <span class="red--text "> {{ `${$t("status")}: ${dailyStatus}` }} </span>
                    </v-row>
                    
                </v-col>

                <v-col cols="12" lg="2" class="px-1 py-1">
                   <span class="red--text"> {{ `${$t("confirm_dt")}: ${dailyStatusDate}` }} </span>
                </v-col>
                
                <v-col cols="12" lg="2" class="px-1 py-1" >
                    <v-row no-gutters >
                        <v-spacer></v-spacer>
                        <BaseButton btn_type="icon" icon_type="confirm" :btn_text="$t('confirm')"  @onclick="onConfirm" />
                        <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" @onclick="onSearch" />
                    </v-row>
                </v-col>

                

            </v-row>

            <v-row>
                <BaseGridView :headertype="1" ref='idGrid' :height="limitHeight - 45 " :header="header1" :editable="false" :multiselect="false" @onCellDblClick="cellClick"></BaseGridView>
            </v-row>
        </BaseTab>

        <BaseTab :name="$t('monthly')">
            <v-row class="px-4 py-1" justify="center" align="center">
                <v-col cols="12" lg="4" class="py-1 px-1">
                    <HROrg :lstData="lstOrg" v-model="selectedOrg2" ></HROrg>
                </v-col>
                <!-- <v-col cols="12" lg="2" class="py-1 px-1">
                    <v-select dense hide-details outlined
                        item-value="CODE" item-text="NAME" :label="$t('nation')"
                        :items="lstNation" v-model="selectedNation2"
                        class="white"></v-select>
                </v-col> -->

                <v-col cols="12" lg="2" class="py-1 px-1">
                   <BaseDatePicker v-model="selectedMonth2" outlined  :label="$t('month')" default class="px-0" month></BaseDatePicker>
                </v-col>

                <v-col cols="12" lg="2" class="px-0 py-1">
                    <v-row no-gutters  justify="center" align="center">
                        <span class="red--text "> {{ `${$t("status")}: ${monthlyStatus}` }} </span>
                    </v-row>
                </v-col>

                <v-col cols="12" lg="2" class="px-1 py-1">
                   <span class="red--text"> {{ `${$t("confirm_dt")}: ${monthlyStatusDate}` }} </span>
                </v-col>
                
                <v-col cols="12" lg="2" class="px-1 py-1" >
                    <v-row no-gutters >
                        <v-spacer></v-spacer>
                        <BaseButton btn_type="icon" icon_type="confirm" :btn_text="$t('confirm')"  @onclick="onConfirm2" />
                        <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" @onclick="onSearch2" />
                    </v-row>
                </v-col>
            </v-row>

            <v-row>
                <BaseGridView :headertype="1" ref='idGrid2' :height="limitHeight - 45 " :header="header2" :editable="false" :multiselect="false" @onCellDblClick="cellClick2"></BaseGridView>
            </v-row>
        </BaseTab>

    </BaseTabs>
    <HREmpList ref="EmpList"></HREmpList>
  </v-container>  
</template> 






<script>
import HRBasicGrid from '@/components/part/10/controls/hr_grid.vue';
import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';
import HROrg from '@/components/part/10/controls/hr_organization.vue';
import HREmpList from '@/components/part/12/10/1210010_emp_list.vue';
import Swal from 'sweetalert2/dist/sweetalert2.js'
import 'sweetalert2/src/sweetalert2.scss'
import moment from "moment";


  export default {
    layout: 'default',
    middleware: 'user',

    components: { 
      'hr-grid' :HRBasicGrid ,
      'hr-basic-filter' :HRBasicFilter ,
      'HREmpList' :HREmpList ,
      HROrg
    },

    data: () => ({
        selectedDate: null,
        dailyStatus:"",
        dailyStatusDate: "",
        selectedOrg:null,
        selectedNation: 'ALL',
        selectedStatus: 'ALL',

        selectedMonth2: null,
        monthlyStatus:"",
        monthlyStatusDate: "",
        selectedOrg2:null,
        selectedNation2: 'ALL',

        lstOrg:[], 
        lstNation:[],
        lstStatus:[],
        header1:[],
        header2:[],

         reportList1:[],
        selectedReport1:"",

        
    }),

    computed:
    {
      user: function()
      {
          return this.$store.getters["auth/user"];
      },
      limitHeight() { return this.windowHeight / 4*3 },
     
    },

    created() {
      this.selectedCompany = this.user.TCO_COMPANY_PK;
      this.createHeader();

    let reportjs = require("./js/1211020.js");
          if(!!reportjs) {
                Object.assign(this, reportjs.default);
          }

    },

     watch:{
        
        selectedDate(val) {
            this.onCheckConfirm();
        },
        selectedMonth2(val) {
            this.onCheckConfirm2();
        }
    },

    methods: {


        async prepareCommonData(){
            this.lstOrg = await this._getOrgByUser(this.user.PK);
            this.selectedOrg = this.lstOrg[0].PK;
            this.selectedOrg2 = this.lstOrg[0].PK;

            let parentCodes = [
                "HR0009", "HR0022"
            ] ;
            let listCommonCode = await this._getCommonCode2( parentCodes,  this.user.TCO_COMPANY_PK  );
            
            this.lstNation = listCommonCode[0];
            this.lstNation.unshift({ CODE:'ALL', NAME:this.$t("select_all") });

            this.lstStatus = listCommonCode[0];
            this.lstStatus.unshift({ CODE:'ALL', NAME:this.$t("select_all") });

            this.reportList1 = await this._getReportList( "1211020",  "DAILY", this.selectedCompany );
        },

        async createHeader(){

            await this.prepareCommonData();

            this.header1 = [
                { title: this.$t("tco_org_pk" )     , field:"TCO_ORG_PK"        , editable: false  , type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.lstOrg}, width:200, fixed: true},

                { title: this.$t("male")  ,  field: "YMALE"  ,  type: "",  editable: false, group1: this.$t('yesterday') },
                { title: this.$t("female"),  field: "YFEMALE",  type: "",  editable: false, group1: this.$t('yesterday') },
                { title: this.$t("male")  ,  field: "TMALE"  ,  type: "",  editable: false, group1: this.$t('today') },
                { title: this.$t("female"),  field: "TFEMALE",  type: "",  editable: false, group1: this.$t('today') },

                { title: this.$t("male")  ,  field: "ATTMALE"  ,  type: "",  editable: false, group1: this.$t('attendance') },
                { title: this.$t("female"),  field: "ATTFEMALE",  type: "",  editable: false, group1: this.$t('attendance') },

                { title: this.$t("come_late"),  field: "COME_LATE",  type: "",  editable: false },
                { title: this.$t("out_early"),  field: "OUT_EARLY",  type: "",  editable: false },

                { title: this.$t("day_shift")  ,  field: "DAY_SHIFT",  type: "",  editable: false },
                { title: this.$t("night_shift"),  field: "NIGHT_SHIFT",  type: "",  editable: false },

                { title: this.$t("annual_leave")    ,  field: "ANNUAL_LEAVE"    ,  type: "",  editable: false, group1: this.$t('absence') },
                { title: this.$t("permission")      ,  field: "PERMISSION"      ,  type: "",  editable: false, group1: this.$t('absence') },
                { title: this.$t("non_permission")  ,  field: "NON_PERMISSION"  ,  type: "",  editable: false, group1: this.$t('absence') },
                { title: this.$t("maternity")       ,  field: "MATERNITY"       ,  type: "",  editable: false, group1: this.$t('absence') },

                { title: this.$t("male")  ,  field: "NMALE"  ,  type: "",  editable: false, group1: this.$t('newcomer') },
                { title: this.$t("female"),  field: "NFEMALE",  type: "",  editable: false, group1: this.$t('newcomer') },
                { title: this.$t("male")  ,  field: "RMALE"  ,  type: "",  editable: false, group1: this.$t('resign') },
                { title: this.$t("female"),  field: "RFEMALE",  type: "",  editable: false, group1: this.$t('resign') },
              ];

              this.header2 = [
                { title: this.$t("tco_org_pk" )     , field:"TCO_ORG_PK"        , editable: false  , type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.lstOrg}, width:200, fixed: true},

                { title: this.$t("male")    ,  field: "BMALE"  ,  type: "",  editable: false, group1: this.$t('beginning') },
                { title: this.$t("female")  ,  field: "BFEMALE"  ,  type: "",  editable: false, group1: this.$t('beginning') },
                { title: this.$t("total")   ,  field: "BTOTAL"  ,  type: "",  editable: false, group1: this.$t('beginning') },

                { title: this.$t("male")  ,  field: "NMALE"  ,  type: "",  editable: false, group1: this.$t('newcomer') },
                { title: this.$t("female"),  field: "NFEMALE",  type: "",  editable: false, group1: this.$t('newcomer') },
                { title: this.$t("male")  ,  field: "RMALE"  ,  type: "",  editable: false, group1: this.$t('resign') },
                { title: this.$t("female"),  field: "RFEMALE",  type: "",  editable: false, group1: this.$t('resign') },

                { title: this.$t("male")    ,  field: "EMALE"  ,  type: "",  editable: false, group1: this.$t('ending') },
                { title: this.$t("female")  ,  field: "EFEMALE"  ,  type: "",  editable: false, group1: this.$t('ending') },
                { title: this.$t("total")   ,  field: "ETOTAL"  ,  type: "",  editable: false, group1: this.$t('ending') },
                
              ];

            this.onCheckConfirm();
            this.onCheckConfirm2();
           
        },

        changeBackground(e){
            if(e.rowType === "data") {
                 e.rowElement.style.backgroundColor = e.data.LVL === 1 ? "#9ee7ff" : (e.data.LVL === 2 ? "#f7ff9e" : "#FFFFFF")  ;
                 //e.rowElement.style.color = "#FFFFFF";
            }
        },


        async onSearch() {
            let pa = [ this.selectedOrg, this.selectedNation, this.selectedDate ];
            const dso = {
                type: 'grid',
                selpro: 'hr_sel_1211020_dailly_nocache',
                para: pa
            }

            this.$refs.idGrid.onSearch(dso);
        },

        async onConfirm(){
            let pa = [ this.selectedOrg, this.selectedNation, this.selectedDate ];
            const dso = {
                type: 'process',
                updpro: 'hr_pro_1211020_confirm_dailly',
                para: pa
            };

            const result = await this._dsoCall(dso, 'process', true)
            if(result) {
                const rtn = result[0];
                this.onCheckConfirm();
            } 
        },

        async onCheckConfirm(){
            let pa = [ this.selectedOrg, this.selectedNation, this.selectedDate ];
            const dso = {
                type: 'process',
                updpro: 'hr_pro_1211020_check_confirm_d',
                para: pa
            };

            const result = await this._dsoCall(dso, 'process', false)
            if(result) {
                const rtn = result[0];
                this.dailyStatus = this.$t( rtn["STATUS"] );
                this.dailyStatusDate = rtn["CONFIRM_DT"] ?   rtn["CONFIRM_DT"] : ""  ;
            } 
        },

        cellClick(column, datas) {
            let col = column.dataField;
            let org = datas.TCO_ORG_PK;
            this.$refs.EmpList.searchData = null;

            let searchData ={
                org: org,
                nation: this.selectedNation,
                date: this.selectedDate,
                col: col,
            };
            this.$refs.EmpList.searchData = searchData;
            this.$refs.EmpList.formID = "1210020";
            this.$refs.EmpList.dialogIsShow = true;
        },


        //tab month================
        

        async onSearch2() {
            let pa = [ this.selectedOrg2, this.selectedNation2, this.selectedMonth2 ];
            const dso = {
                type: 'grid',
                selpro: 'hr_sel_1211020_monthly_nocache',
                para: pa
            }

            this.$refs.idGrid2.onSearch(dso);
        },

        async onConfirm2(){
            let pa = [ this.selectedOrg2, this.selectedNation2, this.selectedMonth2 ];
            const dso = {
                type: 'process',
                updpro: 'hr_pro_1211020_confirm_monthly',
                para: pa
            };

            const result = await this._dsoCall(dso, 'process', true)
            if(result) {
                const rtn = result[0];
                this.onCheckConfirm2();
            } 
        },

        async onCheckConfirm2(){
            let pa = [ this.selectedOrg2, this.selectedNation2, this.selectedMonth2 ];
            const dso = {
                type: 'process',
                updpro: 'hr_pro_1211020_check_confirm_m',
                para: pa
            };

            const result = await this._dsoCall(dso, 'process', false)
            if(result) {
                const rtn = result[0];
                this.monthlyStatus = this.$t( rtn["STATUS"] );
                this.monthlyStatusDate = rtn["CONFIRM_DT"] ?   rtn["CONFIRM_DT"] : ""  ;
            } 
        },

        cellClick2(column, datas) {
            let col = column.dataField;
            let org = datas.TCO_ORG_PK;
            this.$refs.EmpList.searchData = null;

            let searchData ={
                org: org,
                nation: this.selectedNation2,
                month: this.selectedMonth2,
                col: col,
            };
            this.$refs.EmpList.searchData = searchData;
            this.$refs.EmpList.formID = "1210020";
            this.$refs.EmpList.dialogIsShow = true;
        },

        tabchanged(e) {
            if(e == 0) {
                this.$refs.idGrid.refresh();
            }
            if(e == 1) {
                this.$refs.idGrid2.refresh();
            }
        },


        async onReport1(){
            let report_no = this.selectedReport1;
            let reportInfo = this.reportList1.find(x => x.CODE === report_no);
        
            let pa = [ this.selectedOrg, this.selectedDate ];
            let excel = null;

            let workDate = moment(String(this.selectedDate), "YYYYMMDD");

            let reportHeader = {
                USER_NAME: this.user.USER_NAME,
                REPORT_DT: moment().format("DD/MM/YYYY"),
                WORK_DT: workDate.format("DD/MM/YYYY")
            };
            //await this.print(this, reportInfo, pa );

            if(report_no == "01") {
                excel = [
                    {
                    sheet: 1,
                    insertRange: [ { range: "A1:Z10", data: reportHeader },  ],
                    insertRows: [
                        {
                            startRow: 4,
                            proc: "hr_rpt_1211020_daily_employee",
                            params: pa,
                            total:
                                [
                                    { column: "DEPT", isDisplay: true, type: "SUM", text: "Total $[0]" , isMerge: true, merge: { from: 1, to: 2 } },
                                    { column: null , isDisplay: true, type: "SUM", text: "Grand Total", isMerge: true, isGrandTotal: true, font: { size: 15, bold: true }, merge: { from: 1, to: 2 } },
                                ]
                        },
                    ],
                    },
                ];
                
                let res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params: { template: reportInfo.REPORT_PATH, excel: JSON.stringify(excel) } });
                if(res) {
                    this._ExcelSaveAs(res, reportInfo.NAME + ".xlsx");
                }
            }
        }

    } 


  }
</script>
