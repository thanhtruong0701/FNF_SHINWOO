<template>
  <v-container fluid class="px-0 pt-0"  v-resize="onResize">
    <BaseTabs>
        <BaseTab :name="$t('basic_salary')">
            <v-row align="center" class="px-2">
                <hr-basic-filter ref="filter"
                    @onsearch="onSearch" :buttons="['search']"
                ></hr-basic-filter>
            </v-row>

            <v-row class="px-4 py-1" justify="center" align="center">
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

                <v-col cols="12" lg="3" class="px-1 py-1">
                   <v-select dense hide-details outlined
                        item-value="CODE" item-text="NAME" :label="$t('money_kind')"
                        :items="lstMoneyKind" v-model="selectedMoneyKind"
                        class="white"></v-select>
                </v-col>

                <v-col cols="12" lg="3" class="px-0 py-1">
                    <v-row no-gutters >
                        <v-col cols="12" lg="6" class="px-1 ">
                            <v-select dense hide-details outlined
                                item-value="CODE" item-text="NAME" :label="$t('option')"
                                :items="lstOpt" v-model="selectedOpt"
                                class="white"></v-select>
                        </v-col>
                        <v-col cols="12" lg="6" class="px-1 ">
                            <v-select dense hide-details outlined
                                item-value="CODE" item-text="NAME" :label="$t('filter')"
                                :items="lstFilter" v-model="selectedFilter"
                                class="white"></v-select>
                        </v-col>
                    </v-row>
                </v-col>

                <v-col cols="12" lg="3" class="px-0 py-1">
                    <v-row no-gutters >
                        <v-col cols="12" :lg="selectedFilter !== 'between' ? 12 : 6" class="px-1 ">
                            <v-text-field clearable dense hide-details outlined  :label="$t('value')" v-model="selectedFromValue" ></v-text-field>
                        </v-col>
                        <v-col cols="12" :lg="selectedFilter !== 'between' ? 0 : 6" class="px-1 ">
                            <v-text-field clearable dense hide-details outlined  :label="$t('to_value')" v-model="selectedToValue" v-show="selectedFilter === 'between'"></v-text-field>
                        </v-col>
                    </v-row>
                </v-col>

            </v-row>

            <v-row>
                <hr-grid ref='idGrid'  :height="limitHeight" :header="header1" :editable="false" @onRowPrepared="changeBackground"  ></hr-grid>
            </v-row>

          
        </BaseTab>

        <BaseTab :name="$t('salary_change')">

            <v-row align="center" class="px-2">
                <hr-basic-filter ref="filter2"
                    @onsearch="onSearch2" :buttons="['search']"
                ></hr-basic-filter>
            </v-row>

            <v-row class="px-4 py-1" justify="center" align="center">
                <v-col cols="12" lg="3" class="px-0 py-1">
                    <v-row no-gutters >
                        <v-col cols="12" lg="6" class="px-1 ">
                            <BaseDatePicker v-model="selectedFromMonth2" outlined  :label="$t('from_month')" default class="px-0" month></BaseDatePicker>
                        </v-col>
                        <v-col cols="12" lg="6" class="px-1 ">
                            <BaseDatePicker v-model="selectedToMonth2" outlined  :label="$t('to_month')" default class="px-0" month></BaseDatePicker>
                        </v-col>
                    </v-row>
                </v-col>

                <v-col cols="12" lg="3" class="px-1 py-1">
                   <v-select dense hide-details outlined
                        item-value="CODE" item-text="NAME" :label="$t('money_kind')"
                        :items="lstMoneyKind" v-model="selectedMoneyKind2"
                        class="white"></v-select>
                </v-col>

                <v-col cols="12" lg="3" class="px-0 py-1">
                    <v-row no-gutters >
                        <v-col cols="12" lg="6" class="px-1 ">
                            <v-select dense hide-details outlined
                                item-value="CODE" item-text="NAME" :label="$t('option')"
                                :items="lstOpt" v-model="selectedOpt2"
                                class="white"></v-select>
                        </v-col>
                        <v-col cols="12" lg="6" class="px-1 ">
                            <v-select dense hide-details outlined
                                item-value="CODE" item-text="NAME" :label="$t('filter')"
                                :items="lstFilter" v-model="selectedFilter2"
                                class="white"></v-select>
                        </v-col>
                    </v-row>
                </v-col>

                <v-col cols="12" lg="3" class="px-0 py-1">
                    <v-row no-gutters >
                        <v-col cols="12" :lg="selectedFilter2 !== 'between' ? 12 : 6" class="px-1 ">
                            <v-text-field clearable dense hide-details outlined  :label="$t('value')" v-model="selectedFromValue2" ></v-text-field>
                        </v-col>
                        <v-col cols="12" :lg="selectedFilter2 !== 'between' ? 0 : 6" class="px-1 ">
                            <v-text-field clearable dense hide-details outlined  :label="$t('to_value')" v-model="selectedToValue2" v-show="selectedFilter2 === 'between'"></v-text-field>
                        </v-col>
                    </v-row>
                </v-col>

            </v-row>

            <v-row>
                <hr-grid ref='idGrid2'  :height="limitHeight" :header="header2" :editable="false" @onRowPrepared="changeBackground2"  ></hr-grid>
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
import moment from "moment";


  export default {
    layout: 'default',
    middleware: 'user',

    components: { 
      'hr-grid' :HRBasicGrid ,
      'hr-basic-filter' :HRBasicFilter ,
    },

    data: () => ({
        selectedMonth:null,
        selectedFromDate:null,
        selectedToDate:null,
        selectedMoneyKind:'ALL',
        selectedOpt:"basic_sal",
        selectedFilter: 'between',
        selectedFromValue:null,
        selectedToValue:null,

        selectedFromMonth2:null,
        selectedToMonth2:null,
        selectedMoneyKind2:'ALL',
        selectedOpt2:"basic_sal",
        selectedFilter2: 'between',
        selectedFromValue2:null,
        selectedToValue2:null,

    
        lstMoneyKind:[],
        posList:[],
        lstAllowance: [],
        lstOpt:[],
        lstFilter:[], 
        header1:[],
        header2:[],
    }),

    computed:
    {
      user: function()
      {
          return this.$store.getters["auth/user"];
      },
      limitHeight() { return this.windowHeight / 3*2 },
     
    },

    created() {
      this.selectedCompany = this.user.TCO_COMPANY_PK;
      this.createHeader();
    },

    watch:{
      selectedMonth(val) {
          this.headerAllowance();
      }
    },

    methods: {


        async prepareCommonData(){
            this.lstOrg = await this._getOrgByUser(this.user.PK);

            this.lstOpt = [
                { CODE: "basic_sal", NAME: this.$t("basic_sal") },
                { CODE: "level1_sal", NAME: this.$t("level1_sal") },
            ];

            this.lstFilter = [
                { CODE: "=", NAME: this.$t("=") },
                { CODE: ">", NAME: this.$t(">") },
                { CODE: "<", NAME: this.$t("<") },
                { CODE: ">=", NAME: this.$t(">=") },
                { CODE: "<=", NAME: this.$t("<=") },
                { CODE: "between", NAME: this.$t("between") },
            ];

            let parentCodes = [
                "HR0040", 'HR0008', 'HR0019'
            ] ;
            let listCommonCode = await this._getCommonCode2( parentCodes,  this.user.TCO_COMPANY_PK  );
            this.lstMoneyKind = listCommonCode[0];
            this.lstMoneyKind.push({CODE:'ALL', NAME:this.$t('select_all')});

            this.posList = listCommonCode[1];
            this.lstAllowance = listCommonCode[2];

            this.lstAllowance.forEach( q => {
                if( q.NUM1 === '1') {
                    this.lstOpt.push( {  CODE: q.CODE.toLowerCase() , NAME: q.NAME  } );
                }
            });
        },

        async createHeader(){

            await this.prepareCommonData();

            this.header1 = [
                { title: this.$t("tco_org_pk" )     , field:"TCO_ORG_PK"        , type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.lstOrg}, width:200},
                { title: this.$t("emp_id" )         , field:"EMP_ID"            , type: ""},
                { title: this.$t("full_name")       , field:"FULL_NAME"         , type: "", width:200},
                { title: this.$t("join_dt")         , field:"JOIN_DT"           , type: "date",format: this.curLang.DATE_FORMAT },

                { title: this.$t("level_1")         ,  field: "LEVEL1_SAL"      ,  type: ""    , format:"###,###,###.##" , group1: this.$t("salary_allowance")},
                { title: this.$t("level_2")         ,  field: "BASIC_SAL"       ,  type: ""     , format:"###,###,###.##", group1: this.$t("salary_allowance")},
                { title: this.$t("confirm_dt")      ,  field: "CONFIRM_DT"      ,  type: "date"                          , group1: this.$t("salary_allowance") },
                { title: this.$t("allow_1_l1")      ,  field: "ALLOW_1_L1"      ,  type: ""     , format:"###,###,###.##", group1: this.$t("salary_allowance")},
                { title: this.$t("allow_1")         ,  field: "ALLOW_1"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("salary_allowance")},
                { title: this.$t("allow_2_l1")      ,  field: "ALLOW_2_L1"      ,  type: ""     , format:"###,###,###.##", group1: this.$t("salary_allowance")},
                { title: this.$t("allow_2")         ,  field: "ALLOW_2"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("salary_allowance")},
                { title: this.$t("allow_3_l1")      ,  field: "ALLOW_3_L1"      ,  type: ""     , format:"###,###,###.##", group1: this.$t("salary_allowance")},
                { title: this.$t("allow_3")         ,  field: "ALLOW_3"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("salary_allowance")},
                { title: this.$t("allow_4_l1")      ,  field: "ALLOW_4_L1"      ,  type: ""     , format:"###,###,###.##", group1: this.$t("salary_allowance")},
                { title: this.$t("allow_4")         ,  field: "ALLOW_4"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("salary_allowance")},
                { title: this.$t("allow_5_l1")      ,  field: "ALLOW_5_L1"      ,  type: ""     , format:"###,###,###.##", group1: this.$t("salary_allowance")},
                { title: this.$t("allow_5")         ,  field: "ALLOW_5"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("salary_allowance")},
                { title: this.$t("allow_6_l1")      ,  field: "ALLOW_6_L1"      ,  type: ""     , format:"###,###,###.##", group1: this.$t("salary_allowance")},
                { title: this.$t("allow_6")         ,  field: "ALLOW_6"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("salary_allowance")},
                { title: this.$t("allow_7_l1")      ,  field: "ALLOW_7_L1"      ,  type: ""     , format:"###,###,###.##", group1: this.$t("salary_allowance")},
                { title: this.$t("allow_7")         ,  field: "ALLOW_7"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("salary_allowance")},
                { title: this.$t("allow_8_l1")      ,  field: "ALLOW_8_L1"      ,  type: ""     , format:"###,###,###.##", group1: this.$t("salary_allowance")},
                { title: this.$t("allow_8")         ,  field: "ALLOW_8"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("salary_allowance")},
                { title: this.$t("allow_9_l1")      ,  field: "ALLOW_9_L1"      ,  type: ""     , format:"###,###,###.##", group1: this.$t("salary_allowance")},
                { title: this.$t("allow_9")         ,  field: "ALLOW_9"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("salary_allowance")},
                { title: this.$t("allow_10_l1")     ,  field: "ALLOW_10_L1"     ,  type: ""     , format:"###,###,###.##", group1: this.$t("salary_allowance")},
                { title: this.$t("allow_10")        ,  field: "ALLOW_10"        ,  type: ""     , format:"###,###,###.##", group1: this.$t("salary_allowance")},

                { title: this.$t("mod_dt")       , field:"MOD_DT"         , type: "", width:200},
                { title: this.$t("mod_by")       , field:"MOD_BY"         , type: "", width:200},
                { title: this.$t("remark")       , field:"REMARK"         , type: "", width:200},
              ];

              await this.headerAllowance() ;

              this.header2 = [
                { title: this.$t("tco_org_pk" )     , field:"TCO_ORG_PK"        , type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.lstOrg}, width:200},
                { title: this.$t("emp_id" )         , field:"EMP_ID"            , type: ""},
                { title: this.$t("full_name")       , field:"FULL_NAME"         , type: "", width:200},
                { title: this.$t("join_dt")         , field:"JOIN_DT"           , type: "date",format: this.curLang.DATE_FORMAT },
                { title: this.$t("work_mon")       , field:"WORK_MON"           , type: "month"},
                { title: this.$t("level_1")         ,  field: "LEVEL1_SAL"      ,  type: ""    , format:"###,###,###.##" , group1: this.$t("salary_allowance")},
                { title: this.$t("level_2")         ,  field: "BASIC_SAL"       ,  type: ""     , format:"###,###,###.##", group1: this.$t("salary_allowance")},
                { title: this.$t("confirm_dt")      ,  field: "CONFIRM_DT"      ,  type: "date"                          , group1: this.$t("salary_allowance") },
                { title: this.$t("allow_1_l1")      ,  field: "ALLOW_1_L1"      ,  type: ""     , format:"###,###,###.##", group1: this.$t("salary_allowance")},
                { title: this.$t("allow_1")         ,  field: "ALLOW_1"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("salary_allowance")},
                { title: this.$t("allow_2_l1")      ,  field: "ALLOW_2_L1"      ,  type: ""     , format:"###,###,###.##", group1: this.$t("salary_allowance")},
                { title: this.$t("allow_2")         ,  field: "ALLOW_2"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("salary_allowance")},
                { title: this.$t("allow_3_l1")      ,  field: "ALLOW_3_L1"      ,  type: ""     , format:"###,###,###.##", group1: this.$t("salary_allowance")},
                { title: this.$t("allow_3")         ,  field: "ALLOW_3"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("salary_allowance")},
                { title: this.$t("allow_4_l1")      ,  field: "ALLOW_4_L1"      ,  type: ""     , format:"###,###,###.##", group1: this.$t("salary_allowance")},
                { title: this.$t("allow_4")         ,  field: "ALLOW_4"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("salary_allowance")},
                { title: this.$t("allow_5_l1")      ,  field: "ALLOW_5_L1"      ,  type: ""     , format:"###,###,###.##", group1: this.$t("salary_allowance")},
                { title: this.$t("allow_5")         ,  field: "ALLOW_5"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("salary_allowance")},
                { title: this.$t("allow_6_l1")      ,  field: "ALLOW_6_L1"      ,  type: ""     , format:"###,###,###.##", group1: this.$t("salary_allowance")},
                { title: this.$t("allow_6")         ,  field: "ALLOW_6"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("salary_allowance")},
                { title: this.$t("allow_7_l1")      ,  field: "ALLOW_7_L1"      ,  type: ""     , format:"###,###,###.##", group1: this.$t("salary_allowance")},
                { title: this.$t("allow_7")         ,  field: "ALLOW_7"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("salary_allowance")},
                { title: this.$t("allow_8_l1")      ,  field: "ALLOW_8_L1"      ,  type: ""     , format:"###,###,###.##", group1: this.$t("salary_allowance")},
                { title: this.$t("allow_8")         ,  field: "ALLOW_8"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("salary_allowance")},
                { title: this.$t("allow_9_l1")      ,  field: "ALLOW_9_L1"      ,  type: ""     , format:"###,###,###.##", group1: this.$t("salary_allowance")},
                { title: this.$t("allow_9")         ,  field: "ALLOW_9"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("salary_allowance")},
                { title: this.$t("allow_10_l1")     ,  field: "ALLOW_10_L1"     ,  type: ""     , format:"###,###,###.##", group1: this.$t("salary_allowance")},
                { title: this.$t("allow_10")        ,  field: "ALLOW_10"        ,  type: ""     , format:"###,###,###.##", group1: this.$t("salary_allowance")},

                { title: this.$t("mod_dt")       , field:"MOD_DT"         , type: "", width:200},
                { title: this.$t("mod_by")       , field:"MOD_BY"         , type: "", width:200},
                { title: this.$t("remark")       , field:"REMARK"         , type: "", width:200},
              ];
               await this.headerAllowance2() ;

           
        },

        async headerAllowance() {
            let currAllow = this.header1.filter( q => q.field.startsWith("ALLOW") );

            let hiddenCols = [];
            
            currAllow.forEach( q => {
                let isLevel1 = q.field.endsWith("_L1");
                let num = !isLevel1 ? Number(q.field.replace("ALLOW_",""))  : Number(q.field.replace("ALLOW_","").replace("_L1","")) ;
                let allow = this.lstAllowance.find(w => w.CODE === ("A"+num) );
                if(allow && allow["NUM1"] === '1') {
                    q["title"] = `${allow.NAME} ${(isLevel1 ?  this.$t("level1") : "" )} `;
                } else {
                    hiddenCols.push(q.field);
                }
            } );

            //xoa luon cac cot bi hidden di do ko can thiet hide (hide su dung await nen ko dc muot lam)
            this.header1 = this.header1.filter( q => {
                return !hiddenCols.includes(q.field);
            })
            
            this.$refs.idGrid.rebuildHeader();
            //await this.$refs.idGrid.setColumnsHidden(hiddenCols, true);
        },

        changeBackground(e){
            if(e.rowType === "data") {
              
                let cells = e.cells;
                let salCols = cells.filter( q => q.column.name.startsWith("ALLOW_") || q.column.name == "LEVEL1_SAL" || q.column.name == "BASIC_SAL" || q.column.name == "CONFIRM_DT" );
                
                salCols.forEach( q => {
                    let colName = q.column.name;
                    let compareCol = "PREV_"+colName;
                    if( e.data["PREV_EMP_ID"] && e.data["PREV_EMP_ID"] === e.data["EMP_ID"] ) {
                        if(compareCol && e.data[colName] && e.data[colName] !== e.data[compareCol] ) {
                            q.cellElement.style.backgroundColor =  "#ffb640";
                            //compareCol.cellElement.style.backgroundColor =  "#ffb640";
                        }
                    }
                    
                })
          }
        },

        async onSearch(p_search) {
            let pa =p_search;
            pa.push(this.selectedFromDate);
            pa.push(this.selectedToDate);
            pa.push(this.selectedMoneyKind);
            pa.push(this.selectedOpt);
            pa.push(this.selectedFilter);
            pa.push(this.selectedFromValue);
            pa.push(this.selectedToValue);

            const dso = {
                type: 'grid',
                selpro: 'hr_sel_1210110_basic_log',
                para: pa
            }

            this.$refs.idGrid.onSearch(dso);
        },

        //tab change================

        changeBackground2(e){
            if(e.rowType === "data") {
              
                let cells = e.cells;
                let salCols = cells.filter( q => q.column.name.startsWith("ALLOW_") || q.column.name == "LEVEL1_SAL" || q.column.name == "BASIC_SAL" || q.column.name == "CONFIRM_DT" );
                
                salCols.forEach( q => {
                    let colName = q.column.name;
                    let compareCol = "PREV_"+colName;
                    if( e.data["PREV_EMP_ID"] && e.data["PREV_EMP_ID"] === e.data["EMP_ID"] ) {
                        if(compareCol && e.data[colName] && e.data[colName] !== e.data[compareCol] ) {
                            q.cellElement.style.backgroundColor =  "#ffb640";
                            //compareCol.cellElement.style.backgroundColor =  "#ffb640";
                        }
                    }
                    
                })
          }
        },

        async headerAllowance2() {
            let currAllow = this.header2.filter( q => q.field.startsWith("ALLOW") );

            let hiddenCols = [];
            
            currAllow.forEach( q => {
                let isLevel1 = q.field.endsWith("_L1");
                let num = !isLevel1 ? Number(q.field.replace("ALLOW_",""))  : Number(q.field.replace("ALLOW_","").replace("_L1","")) ;
                let allow = this.lstAllowance.find(w => w.CODE === ("A"+num) );
                if(allow && allow["NUM1"] === '1') {
                    q["title"] = `${allow.NAME} ${(isLevel1 ?  this.$t("level1") : "" )} `;
                } else {
                    hiddenCols.push(q.field);
                }
            } );

            //xoa luon cac cot bi hidden di do ko can thiet hide (hide su dung await nen ko dc muot lam)
            this.header2 = this.header2.filter( q => {
                return !hiddenCols.includes(q.field);
            })
            
            this.$refs.idGrid.rebuildHeader();
            //await this.$refs.idGrid.setColumnsHidden(hiddenCols, true);
        },
        

        async onSearch2(p_search) {
            let pa =p_search;
            pa.push(this.selectedFromMonth2);
            pa.push(this.selectedToMonth2);
            pa.push(this.selectedMoneyKind2);
            pa.push(this.selectedOpt2);
            pa.push(this.selectedFilter2);
            pa.push(this.selectedFromValue2);
            pa.push(this.selectedToValue2);

            const dso = {
                type: 'grid',
                selpro: 'hr_sel_1210110_month_log',
                para: pa
            }

            this.$refs.idGrid2.onSearch(dso);
        },


    } 


  }
</script>
