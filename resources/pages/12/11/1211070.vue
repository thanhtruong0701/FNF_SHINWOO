
<template>
  <v-container fluid class="px-0 pt-0"  v-resize="onResize">
    <BaseTabs>
        <BaseTab :name="$t('salary')" :eager="false">
            <v-row align="center" class="px-2">
                <hr-basic-filter ref="filter"
                    @onsearch="onSearch" :buttons="['search']"
                    @orgchanged="orgchanged"
                ></hr-basic-filter>
            </v-row>

            <v-row class="px-4 py-1" justify="center" align="center">
                <v-col cols="12" lg="3" class="py-1 px-1">
                   <BaseDatePicker v-model="selectedMonth" outlined  :label="$t('month')" default class="px-0" month></BaseDatePicker>
                </v-col>

                <v-col cols="12" lg="3" class="px-1 py-1">
                    <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('money_kind')" :lstData="lstMoneyKind" v-model="selectedMoneyKind" > </BaseSelect>
                </v-col>

                <v-col cols="12" lg="3" class="px-0 py-1">
                    <v-row no-gutters >
                        <v-col cols="12" lg="6" class="px-1 ">
                            <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('option')" :lstData="lstOpt" v-model="selectedOpt" > </BaseSelect>
                        </v-col>
                        <v-col cols="12" lg="6" class="px-1 ">
                            <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('filter')" :lstData="lstFilter" v-model="selectedFilter" > </BaseSelect>
                        </v-col>
                    </v-row>
                </v-col>

                <v-col cols="12" lg="3" class="px-0 py-1">
                    <v-row no-gutters >
                        <v-col cols="12" :lg="selectedFilter !== 'between' ? 12 : 6" class="px-1 ">
                            <BaseInput  :outlined="true" :label="$t('value')" v-model="selectedFromValue" ></BaseInput>
                        </v-col>
                        <v-col cols="12" :lg="selectedFilter !== 'between' ? 0 : 6" class="px-1 ">
                            <BaseInput  :outlined="true" :label="$t('to_value')" v-model="selectedToValue"  v-show="selectedFilter === 'between'"></BaseInput>
                        </v-col>
                    </v-row>
                </v-col>

            </v-row>

            <v-row>
                <BaseGridView :headertype="1" ref='idGrid'  :height="limitHeight - 45 " :header="header1" :editable="false" @onRowPrepared="changeBackground"  
                    :id="'idGrid1'"  :customTables="['THR_EMPLOYEE', 'THR_SALARY_MANAGE']" :menu_cd="'1211070'"  
                ></BaseGridView>
            </v-row>

          
        </BaseTab>

        <BaseTab :name="$t('salary_change')" :eager="false">

            <v-row align="center" class="px-2">
                <hr-basic-filter ref="filter2"
                    @onsearch="onSearch2" :buttons="['search']"
                    @orgchanged="orgchanged2"
                ></hr-basic-filter>
            </v-row>

            <v-row class="px-4 py-1" justify="center" align="center">
                <v-col cols="12" lg="3" class="py-1 px-1">
                   <BaseDatePicker v-model="selectedMonth2" outlined  :label="$t('month')" default class="px-0" month></BaseDatePicker>
                </v-col>

                <v-col cols="12" lg="3" class="px-1 py-1">
                    <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('money_kind')" :lstData="lstMoneyKind2" v-model="selectedMoneyKind2" > </BaseSelect>
                </v-col>

                <v-col cols="12" lg="3" class="px-0 py-1">
                    <v-row no-gutters >
                        <v-col cols="12" lg="6" class="px-1 ">
                            <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('option')" :lstData="lstOpt2" v-model="selectedOpt2" > </BaseSelect>
                        </v-col>
                        <v-col cols="12" lg="6" class="px-1 ">
                            <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('filter')" :lstData="lstFilter" v-model="selectedFilter2" > </BaseSelect>
                        </v-col>
                    </v-row>
                </v-col>

                <v-col cols="12" lg="3" class="px-0 py-1">
                    <v-row no-gutters >
                        <v-col cols="12" :lg="selectedFilter2 !== 'between' ? 12 : 6" class="px-1 ">
                            <BaseInput  :outlined="true" :label="$t('value')" v-model="selectedFromValue2" ></BaseInput>
                        </v-col>
                        <v-col cols="12" :lg="selectedFilter2 !== 'between' ? 0 : 6" class="px-1 ">
                            <BaseInput  :outlined="true" :label="$t('to_value')" v-model="selectedToValue2" v-show="selectedFilter2 === 'between'" ></BaseInput>
                        </v-col>
                    </v-row>
                </v-col>

            </v-row>

            <v-row>
                <BaseGridView :headertype="1" ref='idGrid2'  :height="limitHeight - 45 " :header="header2" :editable="false" @onRowPrepared="changeBackground2"  
                    :id="'idGrid2'"  :customTables="['THR_EMPLOYEE', 'THR_SALARY_MANAGE']" :menu_cd="'1211070'"  
                ></BaseGridView>
            </v-row>
           
        </BaseTab>

        <BaseTab :name="$t('salary_year')" :eager="false">

            <v-row align="center" class="px-2">
                <hr-basic-filter ref="filter3"
                    @onsearch="onSearch3" :buttons="['search']"
                    @orgchanged="orgchanged3"
                ></hr-basic-filter>
            </v-row>

            <v-row class="px-4 py-1" justify="center" align="center">
                <v-col cols="12" lg="3" class="py-1 px-1">
                   <BaseDatePicker v-model="selectedYear3" outlined  :label="$t('year')" default class="px-0" year></BaseDatePicker>
                </v-col>

                <v-col cols="12" lg="3" class="px-1 py-1">
                    <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('money_kind')" :lstData="lstMoneyKind3" v-model="selectedMoneyKind3" > </BaseSelect>
                </v-col>

                <v-col cols="12" lg="3" class="px-0 py-1">
                    <v-row no-gutters >
                        <v-col cols="12" lg="6" class="px-1 ">
                            <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('option')" :lstData="lstOpt3" v-model="selectedOpt3" > </BaseSelect>
                        </v-col>
                        <v-col cols="12" lg="6" class="px-1 ">
                            <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('option')" :lstData="lstFilter" v-model="selectedFilter3" > </BaseSelect>
                        </v-col>
                    </v-row>
                </v-col>

                <v-col cols="12" lg="3" class="px-0 py-1">
                    <v-row no-gutters >
                        <v-col cols="12" :lg="selectedFilter3 !== 'between' ? 12 : 6" class="px-1 ">
                            <BaseInput  :outlined="true" :label="$t('value')" v-model="selectedFromValue3" ></BaseInput>
                        </v-col>
                        <v-col cols="12" :lg="selectedFilter3 !== 'between' ? 0 : 6" class="px-1 ">
                            <BaseInput  :outlined="true" :label="$t('to_value')" v-model="selectedToValue3" v-show="selectedFilter3 === 'between'"></BaseInput>
                        </v-col>
                    </v-row>
                </v-col>

            </v-row>

            <v-row>
                <BaseGridView :headertype="1" ref='idGrid3'  :height="limitHeight - 45 " :header="header3" :editable="false" 
                   
                ></BaseGridView>
            </v-row>
           
        </BaseTab>

        <BaseTab :name="$t('salary_event')" :eager="false">
           <v-row align="center" class="px-2">
                <hr-basic-filter ref="filter4"
                    @onsearch="onSearch4" :buttons="['search']"
                    @orgchanged="orgchanged4"
                ></hr-basic-filter>
            </v-row>

            <v-row class="px-4 py-1" justify="center" align="center">
                <v-col cols="12" lg="3" class="py-1 px-1">
                   <BaseDatePicker v-model="selectedMonth4" outlined  :label="$t('from_month')" default class="px-0" month></BaseDatePicker>
                </v-col>

                <v-col cols="12" lg="3" class="px-1 py-1">
                    <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('money_kind')" :lstData="lstMoneyKind4" v-model="selectedMoneyKind4" > </BaseSelect>
                </v-col>

                <v-col cols="12" lg="3" class="px-0 py-1">
                    <v-row no-gutters >
                        <v-col cols="12" lg="6" class="px-1 ">
                            <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('option')" :lstData="lstOpt4" v-model="selectedOpt4" > </BaseSelect>
                        </v-col>
                        <v-col cols="12" lg="6" class="px-1 ">
                            <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('filter')" :lstData="lstFilter" v-model="selectedFilter4" > </BaseSelect>
                        </v-col>
                    </v-row>
                </v-col>

                <v-col cols="12" lg="3" class="px-0 py-1">
                    <v-row no-gutters >
                        <v-col cols="12" :lg="selectedFilter4 !== 'between' ? 12 : 6" class="px-1 ">
                            <BaseInput  :outlined="true" :label="$t('value')" v-model="selectedFromValue4" ></BaseInput>
                        </v-col>
                        <v-col cols="12" :lg="selectedFilter4 !== 'between' ? 0 : 6" class="px-1 ">
                            <BaseInput  :outlined="true" :label="$t('to_value')" v-model="selectedToValue4" v-show="selectedFilter4 === 'between'"></BaseInput>
                        </v-col>
                    </v-row>
                </v-col>

            </v-row>

            <v-row>
                <BaseGridView :headertype="1" ref='idGrid4'  :height="limitHeight - 45 " :header="header4" :editable="false" @onRowPrepared="changeBackground4"  
                    :id="'idGrid4'"  :customTables="['THR_EMPLOYEE', 'THR_SALARY_MANAGE']" :menu_cd="'1211070'"  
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
import moment from "moment";


  export default {
    layout: 'default',
    middleware: 'user',

    components: { 
      'hr-grid' :HRBasicGrid ,
      'hr-basic-filter' :HRBasicFilter ,
    },

    data: () => ({
        selectedCompany :null,
        selectedCompany2 :null,
        selectedCompany3 :null,
        selectedCompany4 :null,


        selectedMonth:null,
        selectedMoneyKind:'ALL',
        selectedOpt:"basic_sal",
        selectedFilter: 'between',
        selectedFromValue:null,
        selectedToValue:null,

        selectedMonth2:null,
        selectedMoneyKind2:'ALL',
        selectedOpt2:"basic_sal",
        selectedFilter2: 'between',
        selectedFromValue2:null,
        selectedToValue2:null,

        selectedYear3:null,
        selectedMoneyKind3:'ALL',
        selectedOpt3:"01",
        selectedFilter3: 'between',
        selectedFromValue3:null,
        selectedToValue3:null,

        selectedMonth4:null,
        selectedMoneyKind4:'ALL',
        selectedOpt4:"basic_sal",
        selectedFilter4: 'between',
        selectedFromValue4:null,
        selectedToValue4:null,

        lstMoneyKind:[],
        posList:[],
        lstAllowance: [],
        lstOpt:[],

        lstMoneyKind2:[],
        posList2:[],
        lstAllowance2: [],
        lstOpt2:[],

        lstMoneyKind3:[],
        lstOpt3:[],

        lstMoneyKind4:[],
        posList4:[],
        lstAllowance4: [],
        lstOpt4:[],


        lstFilter:[], 
        header1:[],
        header2:[],
        header3:[],
        header4:[],
    }),

    computed:
    {
      user: function()
      {
          return this.$store.getters["auth/user"];
      },
      limitHeight() { return this.windowHeight - 260 },
     
    },

    created() {
      this.createHeader();
    },

    

    methods: {


        async prepareCommonData(){
            this.lstOrg = await this._getOrgByUser(this.user.PK);

            this.lstOpt3 = [
                { CODE: "01", NAME: this.$t("jan") },
                { CODE: "02", NAME: this.$t("feb") },
                { CODE: "03", NAME: this.$t("mar") },
                { CODE: "04", NAME: this.$t("apr") },
                { CODE: "05", NAME: this.$t("may") },
                { CODE: "06", NAME: this.$t("jun") },
                { CODE: "07", NAME: this.$t("jul") },
                { CODE: "08", NAME: this.$t("aug") },
                { CODE: "09", NAME: this.$t("sep") },
                { CODE: "10", NAME: this.$t("oct") },
                { CODE: "11", NAME: this.$t("nov") },
                { CODE: "12", NAME: this.$t("dec") },
            ];

            this.lstFilter = [
                { CODE: "=", NAME: this.$t("=") },
                { CODE: ">", NAME: this.$t(">") },
                { CODE: "<", NAME: this.$t("<") },
                { CODE: ">=", NAME: this.$t(">=") },
                { CODE: "<=", NAME: this.$t("<=") },
                { CODE: "between", NAME: this.$t("between") },
            ];
        },

        async orgchanged(org_pk, org){
            console.log(`${this.selectedCompany } ----${org["TCO_COMPANY_PK"]}`)
            if( this.selectedCompany != org["TCO_COMPANY_PK"] ) {
                this.selectedCompany = org["TCO_COMPANY_PK"];

                let parentCodes = [
                    "HR0040", 'HR0008', 'HR0019'
                ] ;
                let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompany  );
                this.lstMoneyKind = listCommonCode[0];
                this.lstMoneyKind.push({CODE:'ALL', NAME:this.$t('select_all')});

                this.posList = listCommonCode[1];
                this.lstAllowance = listCommonCode[2];

                this.lstOpt = [
                    { CODE: "basic_sal", NAME: this.$t("basic_sal") },
                    { CODE: "level1_sal", NAME: this.$t("level1_sal") },
                ];
                
                

                this.lstAllowance.forEach( q => {
                    if( q.NUM1 === '1') {
                        this.lstOpt.push( {  CODE: q.CODE.toLowerCase() , NAME: q.NAME  } );
                    }
                });

                this.changeHeader1();
 
                
            }
        },   

        changeHeader1(){
            this.header1 = [
                { title: this.$t("tco_org_pk" )     , field:"TCO_ORG_PK"        , type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.lstOrg}, width:200},
                { title: this.$t("emp_id" )         , field:"EMP_ID"            , type: ""},
                { title: this.$t("full_name")       , field:"FULL_NAME"         , type: "", width:200},
                { title: this.$t("join_dt")         , field:"JOIN_DT"           , type: "date",format: this.curLang.DATE_FORMAT },

                { title: this.$t("pos_type")        ,  field: "POS_TYPE"        ,  type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.posList}, group1: this.$t("current_salary_allowance"), cellclassname: this.changeBackground },
                { title: this.$t("level_1")         ,  field: "LEVEL1_SAL"      ,  type: ""    , format:"###,###,###.##" , group1: this.$t("current_salary_allowance"), cellclassname: this.changeBackground},
                { title: this.$t("level_2")         ,  field: "BASIC_SAL"       ,  type: ""     , format:"###,###,###.##", group1: this.$t("current_salary_allowance"), cellclassname: this.changeBackground},
                { title: this.$t("confirm_dt")      ,  field: "CONFIRM_DT"      ,  type: "date"                          , group1: this.$t("current_salary_allowance"), cellclassname: this.changeBackground },
                { title: this.$t("allow_1")         ,  field: "ALLOW_1"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("current_salary_allowance"), cellclassname: this.changeBackground},
                { title: this.$t("allow_2")         ,  field: "ALLOW_2"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("current_salary_allowance"), cellclassname: this.changeBackground},
                { title: this.$t("allow_3")         ,  field: "ALLOW_3"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("current_salary_allowance"), cellclassname: this.changeBackground},
                { title: this.$t("allow_4")         ,  field: "ALLOW_4"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("current_salary_allowance"), cellclassname: this.changeBackground},
                { title: this.$t("allow_5")         ,  field: "ALLOW_5"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("current_salary_allowance"), cellclassname: this.changeBackground},
                { title: this.$t("allow_6")         ,  field: "ALLOW_6"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("current_salary_allowance"), cellclassname: this.changeBackground},
                { title: this.$t("allow_7")         ,  field: "ALLOW_7"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("current_salary_allowance"), cellclassname: this.changeBackground},
                { title: this.$t("allow_8")         ,  field: "ALLOW_8"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("current_salary_allowance"), cellclassname: this.changeBackground},
                { title: this.$t("allow_9")         ,  field: "ALLOW_9"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("current_salary_allowance"), cellclassname: this.changeBackground},
                { title: this.$t("allow_10")        ,  field: "ALLOW_10"        ,  type: ""     , format:"###,###,###.##", group1: this.$t("current_salary_allowance"), cellclassname: this.changeBackground},

                { title: this.$t("pos_type")        ,  field: "M_POS_TYPE"        ,  type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.posList}, group1: this.$t("current_salary_allowance"), cellclassname: this.changeBackground },
                { title: this.$t("level_1")         ,  field: "M_LEVEL1_SAL"      ,  type: ""    , format:"###,###,###.##" , group1: this.$t("month_salary_allowance"), cellclassname: this.changeBackground},
                { title: this.$t("level_2")         ,  field: "M_BASIC_SAL"       ,  type: ""     , format:"###,###,###.##", group1: this.$t("month_salary_allowance"), cellclassname: this.changeBackground},
                { title: this.$t("confirm_dt")      ,  field: "M_CONFIRM_DT"      ,  type: "date"                          , group1: this.$t("month_salary_allowance"), cellclassname: this.changeBackground },
                { title: this.$t("allow_1")         ,  field: "M_ALLOW_1"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("month_salary_allowance"), cellclassname: this.changeBackground},
                { title: this.$t("allow_2")         ,  field: "M_ALLOW_2"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("month_salary_allowance"), cellclassname: this.changeBackground},
                { title: this.$t("allow_3")         ,  field: "M_ALLOW_3"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("month_salary_allowance"), cellclassname: this.changeBackground},
                { title: this.$t("allow_4")         ,  field: "M_ALLOW_4"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("month_salary_allowance"), cellclassname: this.changeBackground},
                { title: this.$t("allow_5")         ,  field: "M_ALLOW_5"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("month_salary_allowance"), cellclassname: this.changeBackground},
                { title: this.$t("allow_6")         ,  field: "M_ALLOW_6"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("month_salary_allowance"), cellclassname: this.changeBackground},
                { title: this.$t("allow_7")         ,  field: "M_ALLOW_7"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("month_salary_allowance"), cellclassname: this.changeBackground},
                { title: this.$t("allow_8")         ,  field: "M_ALLOW_8"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("month_salary_allowance"), cellclassname: this.changeBackground},
                { title: this.$t("allow_9")         ,  field: "M_ALLOW_9"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("month_salary_allowance"), cellclassname: this.changeBackground},
                { title: this.$t("allow_10")        ,  field: "M_ALLOW_10"        ,  type: ""     , format:"###,###,###.##", group1: this.$t("month_salary_allowance"), cellclassname: this.changeBackground},
            ];

            let currAllow = this.header1.filter( q => q.field.startsWith("ALLOW") );
            let monthAllow = this.header1.filter( q => q.field.startsWith("M_ALLOW") );
            let monthCols = this.header1.filter( q => q.field.startsWith("M_") );

            let hiddenCols = [];
            
            currAllow.forEach( q => {
                let num = Number(q.field.replace("ALLOW_","")) ;
                let allow = this.lstAllowance.find(w => w.CODE === ("A"+num) );
                if(allow && allow["NUM1"] === '1') {
                    q["title"] = allow.NAME
                } else {
                    hiddenCols.push(q.field);
                }
            } );

            monthAllow.forEach( q => {
                let num = Number(q.field.replace("M_ALLOW_","")) ;
                let allow = this.lstAllowance.find(w => w.CODE === ("A"+num) );
                if(allow && allow["NUM1"] === '1') {
                    q["title"] = allow.NAME
                } else {
                    hiddenCols.push(q.field);
                }
            } );

            monthCols.forEach(q => {
                let month = moment(this.selectedMonth, 'YYYYMM').format(this.curLang.MONTH_FORMAT);
                q["group1"] = `${month} - ${this.$t("month_salary_allowance")}`;
            })

            //xoa luon cac cot bi hidden di do ko can thiet hide (hide su dung await nen ko dc muot lam)
            this.header1 = this.header1.filter( q => {
                return !hiddenCols.includes(q.field);
            })
            
            this.$refs.idGrid.Clear();
        },


        async orgchanged2(org_pk, org){ 
            if( this.selectedCompany2 != org["TCO_COMPANY_PK"] ) {
                this.selectedCompany2 = org["TCO_COMPANY_PK"];

                let parentCodes = [
                    "HR0040", 'HR0008', 'HR0019'
                ] ;
                let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompany2  );
                this.lstMoneyKind2 = listCommonCode[0];
                this.lstMoneyKind2.push({CODE:'ALL', NAME:this.$t('select_all')});

                this.posList2 = listCommonCode[1];
                this.lstAllowance2 = listCommonCode[2];

                this.lstOpt2 = [
                    { CODE: "basic_sal", NAME: this.$t("basic_sal") },
                    { CODE: "level1_sal", NAME: this.$t("level1_sal") },
                ];

                this.lstAllowance2.forEach( q => {
                    if( q.NUM1 === '1') {
                        this.lstOpt2.push( {  CODE: q.CODE.toLowerCase() , NAME: q.NAME  } );
                    }
                });


                this.header2 = [
                    { title: this.$t("tco_org_pk" )     , field:"TCO_ORG_PK"        , type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.lstOrg}, width:200},
                    { title: this.$t("emp_id" )         , field:"EMP_ID"            , type: ""},
                    { title: this.$t("full_name")       , field:"FULL_NAME"         , type: "", width:200},
                    { title: this.$t("join_dt")         , field:"JOIN_DT"           , type: "date",format: this.curLang.DATE_FORMAT },

                    { title: this.$t("pos_type")        ,  field: "POS_TYPE"        ,  type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.posList2}, group1: this.$t("old_salary_allowance"), cellclassname: this.changeBackground2 },
                    { title: this.$t("level_1")         ,  field: "LEVEL1_SAL"      ,  type: ""    , format:"###,###,###.##" , group1: this.$t("old_salary_allowance"), cellclassname: this.changeBackground2},
                    { title: this.$t("level_2")         ,  field: "BASIC_SAL"       ,  type: ""     , format:"###,###,###.##", group1: this.$t("old_salary_allowance"), cellclassname: this.changeBackground2},
                    { title: this.$t("confirm_dt")      ,  field: "CONFIRM_DT"      ,  type: "date"                          , group1: this.$t("old_salary_allowance"), cellclassname: this.changeBackground2 },
                    { title: this.$t("allow_1")         ,  field: "ALLOW_1"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("old_salary_allowance"), cellclassname: this.changeBackground2},
                    { title: this.$t("allow_2")         ,  field: "ALLOW_2"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("old_salary_allowance"), cellclassname: this.changeBackground2},
                    { title: this.$t("allow_3")         ,  field: "ALLOW_3"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("old_salary_allowance"), cellclassname: this.changeBackground2},
                    { title: this.$t("allow_4")         ,  field: "ALLOW_4"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("old_salary_allowance"), cellclassname: this.changeBackground2},
                    { title: this.$t("allow_5")         ,  field: "ALLOW_5"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("old_salary_allowance"), cellclassname: this.changeBackground2},
                    { title: this.$t("allow_6")         ,  field: "ALLOW_6"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("old_salary_allowance"), cellclassname: this.changeBackground2},
                    { title: this.$t("allow_7")         ,  field: "ALLOW_7"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("old_salary_allowance"), cellclassname: this.changeBackground2},
                    { title: this.$t("allow_8")         ,  field: "ALLOW_8"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("old_salary_allowance"), cellclassname: this.changeBackground2},
                    { title: this.$t("allow_9")         ,  field: "ALLOW_9"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("old_salary_allowance"), cellclassname: this.changeBackground2},
                    { title: this.$t("allow_10")        ,  field: "ALLOW_10"        ,  type: ""     , format:"###,###,###.##", group1: this.$t("old_salary_allowance"), cellclassname: this.changeBackground2},

                    { title: this.$t("pos_type")        ,  field: "M_POS_TYPE"        ,  type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.posList2}, group1: this.$t("new_salary_allowance"), cellclassname: this.changeBackground2 },
                    { title: this.$t("level_1")         ,  field: "M_LEVEL1_SAL"      ,  type: ""    , format:"###,###,###.##" , group1: this.$t("new_salary_allowance"), cellclassname: this.changeBackground2},
                    { title: this.$t("level_2")         ,  field: "M_BASIC_SAL"       ,  type: ""     , format:"###,###,###.##", group1: this.$t("new_salary_allowance"), cellclassname: this.changeBackground2},
                    { title: this.$t("confirm_dt")      ,  field: "M_CONFIRM_DT"      ,  type: "date"                          , group1: this.$t("new_salary_allowance"), cellclassname: this.changeBackground2 },
                    { title: this.$t("allow_1")         ,  field: "M_ALLOW_1"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("new_salary_allowance"), cellclassname: this.changeBackground2},
                    { title: this.$t("allow_2")         ,  field: "M_ALLOW_2"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("new_salary_allowance"), cellclassname: this.changeBackground2},
                    { title: this.$t("allow_3")         ,  field: "M_ALLOW_3"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("new_salary_allowance"), cellclassname: this.changeBackground2},
                    { title: this.$t("allow_4")         ,  field: "M_ALLOW_4"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("new_salary_allowance"), cellclassname: this.changeBackground2},
                    { title: this.$t("allow_5")         ,  field: "M_ALLOW_5"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("new_salary_allowance"), cellclassname: this.changeBackground2},
                    { title: this.$t("allow_6")         ,  field: "M_ALLOW_6"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("new_salary_allowance"), cellclassname: this.changeBackground2},
                    { title: this.$t("allow_7")         ,  field: "M_ALLOW_7"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("new_salary_allowance"), cellclassname: this.changeBackground2},
                    { title: this.$t("allow_8")         ,  field: "M_ALLOW_8"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("new_salary_allowance"), cellclassname: this.changeBackground2},
                    { title: this.$t("allow_9")         ,  field: "M_ALLOW_9"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("new_salary_allowance"), cellclassname: this.changeBackground2},
                    { title: this.$t("allow_10")        ,  field: "M_ALLOW_10"        ,  type: ""     , format:"###,###,###.##", group1: this.$t("new_salary_allowance"), cellclassname: this.changeBackground2},
                    
                ];

                let currAllow = this.header2.filter( q => q.field.startsWith("ALLOW") );
                let monthAllow = this.header2.filter( q => q.field.startsWith("M_ALLOW") );

                let hiddenCols = [];
                
                currAllow.forEach( q => {
                    let num = Number(q.field.replace("ALLOW_","")) ;
                    let allow = this.lstAllowance2.find(w => w.CODE === ("A"+num) );
                    if(allow && allow["NUM1"] === '1') {
                        q["title"] = allow.NAME
                    } else {
                        hiddenCols.push(q.field);
                    }
                } );

                monthAllow.forEach( q => {
                    let num = Number(q.field.replace("M_ALLOW_","")) ;
                    let allow = this.lstAllowance2.find(w => w.CODE === ("A"+num) );
                    if(allow && allow["NUM1"] === '1') {
                        q["title"] = allow.NAME
                    } else {
                        hiddenCols.push(q.field);
                    }
                } );

                //xoa luon cac cot bi hidden di do ko can thiet hide (hide su dung await nen ko dc muot lam)
                this.header2 = this.header2.filter( q => {
                    return !hiddenCols.includes(q.field);
                })
                
                this.$refs.idGrid2.Clear();
            }

        },

        async orgchanged3(org_pk, org){ 
            if( this.selectedCompany3 != org["TCO_COMPANY_PK"] ) {
                this.selectedCompany3 = org["TCO_COMPANY_PK"];

                let parentCodes = [
                    "HR0040", 'HR0008', 'HR0019'
                ] ;
                let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompany2  );
                this.lstMoneyKind3 = listCommonCode[0];
                this.lstMoneyKind3.push({CODE:'ALL', NAME:this.$t('select_all')});

                this.header3 = [
                    { title: this.$t("tco_org_pk" )     , field:"TCO_ORG_PK"        , type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.lstOrg}, width:200},
                    { title: this.$t("emp_id" )         , field:"EMP_ID"            , type: ""},
                    { title: this.$t("full_name")       , field:"FULL_NAME"         , type: "", width:200},
                    { title: this.$t("join_dt")         , field:"JOIN_DT"           , type: "date",format: this.curLang.DATE_FORMAT },

                    { title: this.$t("level_1")         ,  field: "JAN_SALARY_LEVEL1"      ,  type: ""    , format:"###,###,###.##" , group1: this.$t("jan")},
                    { title: this.$t("level_2")         ,  field: "JAN_SALARY_LEVEL2"      ,  type: ""     , format:"###,###,###.##", group1: this.$t("jan")},
                    { title: this.$t("level_1")         ,  field: "FEB_SALARY_LEVEL1"      ,  type: ""    , format:"###,###,###.##" , group1: this.$t("feb")},
                    { title: this.$t("level_2")         ,  field: "FEB_SALARY_LEVEL2"      ,  type: ""     , format:"###,###,###.##", group1: this.$t("feb")},
                    { title: this.$t("level_1")         ,  field: "MAR_SALARY_LEVEL1"      ,  type: ""    , format:"###,###,###.##" , group1: this.$t("mar")},
                    { title: this.$t("level_2")         ,  field: "MAR_SALARY_LEVEL2"      ,  type: ""     , format:"###,###,###.##", group1: this.$t("mar")},
                    { title: this.$t("level_1")         ,  field: "APR_SALARY_LEVEL1"      ,  type: ""    , format:"###,###,###.##" , group1: this.$t("apr")},
                    { title: this.$t("level_2")         ,  field: "APR_SALARY_LEVEL2"      ,  type: ""     , format:"###,###,###.##", group1: this.$t("apr")},
                    { title: this.$t("level_1")         ,  field: "MAY_SALARY_LEVEL1"      ,  type: ""    , format:"###,###,###.##" , group1: this.$t("may")},
                    { title: this.$t("level_2")         ,  field: "MAY_SALARY_LEVEL2"      ,  type: ""     , format:"###,###,###.##", group1: this.$t("may")},
                    { title: this.$t("level_1")         ,  field: "JUN_SALARY_LEVEL1"      ,  type: ""    , format:"###,###,###.##" , group1: this.$t("jun")},
                    { title: this.$t("level_2")         ,  field: "JUN_SALARY_LEVEL2"      ,  type: ""     , format:"###,###,###.##", group1: this.$t("jun")},
                    { title: this.$t("level_1")         ,  field: "JUL_SALARY_LEVEL1"      ,  type: ""    , format:"###,###,###.##" , group1: this.$t("jul")},
                    { title: this.$t("level_2")         ,  field: "JUL_SALARY_LEVEL2"      ,  type: ""     , format:"###,###,###.##", group1: this.$t("jul")},
                    { title: this.$t("level_1")         ,  field: "AUG_SALARY_LEVEL1"      ,  type: ""    , format:"###,###,###.##" , group1: this.$t("aug")},
                    { title: this.$t("level_2")         ,  field: "AUG_SALARY_LEVEL2"      ,  type: ""     , format:"###,###,###.##", group1: this.$t("aug")},
                    { title: this.$t("level_1")         ,  field: "SEP_SALARY_LEVEL1"      ,  type: ""    , format:"###,###,###.##" , group1: this.$t("sep")},
                    { title: this.$t("level_2")         ,  field: "SEP_SALARY_LEVEL2"      ,  type: ""     , format:"###,###,###.##", group1: this.$t("sep")},
                    { title: this.$t("level_1")         ,  field: "OCT_SALARY_LEVEL1"      ,  type: ""    , format:"###,###,###.##" , group1: this.$t("oct")},
                    { title: this.$t("level_2")         ,  field: "OCT_SALARY_LEVEL2"      ,  type: ""     , format:"###,###,###.##", group1: this.$t("oct")},
                    { title: this.$t("level_1")         ,  field: "NOV_SALARY_LEVEL1"      ,  type: ""    , format:"###,###,###.##" , group1: this.$t("nov")},
                    { title: this.$t("level_2")         ,  field: "NOV_SALARY_LEVEL2"      ,  type: ""     , format:"###,###,###.##", group1: this.$t("nov")},
                    { title: this.$t("level_1")         ,  field: "DEC_SALARY_LEVEL1"      ,  type: ""    , format:"###,###,###.##" , group1: this.$t("dec")},
                    { title: this.$t("level_2")         ,  field: "DEC_SALARY_LEVEL2"      ,  type: ""     , format:"###,###,###.##", group1: this.$t("dec")},
                                    
                ];

                this.$refs.idGrid3.Clear();
            }

        },

        async orgchanged4(org_pk, org){ 
            if( this.selectedCompany4 != org["TCO_COMPANY_PK"] ) {
                this.selectedCompany4 = org["TCO_COMPANY_PK"];

                let parentCodes = [
                    "HR0040", 'HR0008', 'HR0019'
                ] ;
                let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompany4  );
                this.lstMoneyKind4 = listCommonCode[0];
                this.lstMoneyKind4.push({CODE:'ALL', NAME:this.$t('select_all')});

                this.posList4 = listCommonCode[1];
                this.lstAllowance4 = listCommonCode[2];

                this.lstOpt4 = [
                    { CODE: "basic_sal", NAME: this.$t("basic_sal") },
                    { CODE: "level1_sal", NAME: this.$t("level1_sal") },
                ];

                this.lstAllowance4.forEach( q => {
                    if( q.NUM1 === '1') {
                        this.lstOpt4.push( {  CODE: q.CODE.toLowerCase() , NAME: q.NAME  } );
                    }
                });

                this.header4 = [
                { title: this.$t("tco_org_pk" )     , field:"TCO_ORG_PK"        , type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.lstOrg}, width:200},
                { title: this.$t("emp_id" )         , field:"EMP_ID"            , type: ""},
                { title: this.$t("full_name")       , field:"FULL_NAME"         , type: "", width:200},
                { title: this.$t("join_dt")         , field:"JOIN_DT"           , type: "date",format: this.curLang.DATE_FORMAT },

                { title: this.$t("pos_type")        ,  field: "POS_TYPE"        ,  type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.posList4}, group1: this.$t("old_salary_allowance"), cellclassname: this.changeBackground4 },
                { title: this.$t("level_1")         ,  field: "LEVEL1_SAL"      ,  type: ""    , format:"###,###,###.##" , group1: this.$t("old_salary_allowance"), cellclassname: this.changeBackground4},
                { title: this.$t("level_2")         ,  field: "BASIC_SAL"       ,  type: ""     , format:"###,###,###.##", group1: this.$t("old_salary_allowance"), cellclassname: this.changeBackground4},
                { title: this.$t("confirm_dt")      ,  field: "CONFIRM_DT"      ,  type: "date"                          , group1: this.$t("old_salary_allowance"), cellclassname: this.changeBackground4 },
                { title: this.$t("allow_1")         ,  field: "ALLOW_1"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("old_salary_allowance"), cellclassname: this.changeBackground4},
                { title: this.$t("allow_2")         ,  field: "ALLOW_2"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("old_salary_allowance"), cellclassname: this.changeBackground4},
                { title: this.$t("allow_3")         ,  field: "ALLOW_3"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("old_salary_allowance"), cellclassname: this.changeBackground4},
                { title: this.$t("allow_4")         ,  field: "ALLOW_4"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("old_salary_allowance"), cellclassname: this.changeBackground4},
                { title: this.$t("allow_5")         ,  field: "ALLOW_5"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("old_salary_allowance"), cellclassname: this.changeBackground4},
                { title: this.$t("allow_6")         ,  field: "ALLOW_6"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("old_salary_allowance"), cellclassname: this.changeBackground4},
                { title: this.$t("allow_7")         ,  field: "ALLOW_7"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("old_salary_allowance"), cellclassname: this.changeBackground4},
                { title: this.$t("allow_8")         ,  field: "ALLOW_8"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("old_salary_allowance"), cellclassname: this.changeBackground4},
                { title: this.$t("allow_9")         ,  field: "ALLOW_9"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("old_salary_allowance"), cellclassname: this.changeBackground4},
                { title: this.$t("allow_10")        ,  field: "ALLOW_10"        ,  type: ""     , format:"###,###,###.##", group1: this.$t("old_salary_allowance"), cellclassname: this.changeBackground4},

                { title: this.$t("pos_type")        ,  field: "M_POS_TYPE"        ,  type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.posList}, group1: this.$t("new_salary_allowance") , cellclassname: this.changeBackground4},
                { title: this.$t("level_1")         ,  field: "M_LEVEL1_SAL"      ,  type: ""    , format:"###,###,###.##" , group1: this.$t("new_salary_allowance"), cellclassname: this.changeBackground4},
                { title: this.$t("level_2")         ,  field: "M_BASIC_SAL"       ,  type: ""     , format:"###,###,###.##", group1: this.$t("new_salary_allowance"), cellclassname: this.changeBackground4},
                { title: this.$t("confirm_dt")      ,  field: "M_CONFIRM_DT"      ,  type: "date"                          , group1: this.$t("new_salary_allowance"), cellclassname: this.changeBackground4 },
                { title: this.$t("allow_1")         ,  field: "M_ALLOW_1"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("new_salary_allowance"), cellclassname: this.changeBackground4},
                { title: this.$t("allow_2")         ,  field: "M_ALLOW_2"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("new_salary_allowance"), cellclassname: this.changeBackground4},
                { title: this.$t("allow_3")         ,  field: "M_ALLOW_3"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("new_salary_allowance"), cellclassname: this.changeBackground4},
                { title: this.$t("allow_4")         ,  field: "M_ALLOW_4"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("new_salary_allowance"), cellclassname: this.changeBackground4},
                { title: this.$t("allow_5")         ,  field: "M_ALLOW_5"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("new_salary_allowance"), cellclassname: this.changeBackground4},
                { title: this.$t("allow_6")         ,  field: "M_ALLOW_6"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("new_salary_allowance"), cellclassname: this.changeBackground4},
                { title: this.$t("allow_7")         ,  field: "M_ALLOW_7"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("new_salary_allowance"), cellclassname: this.changeBackground4},
                { title: this.$t("allow_8")         ,  field: "M_ALLOW_8"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("new_salary_allowance"), cellclassname: this.changeBackground4},
                { title: this.$t("allow_9")         ,  field: "M_ALLOW_9"         ,  type: ""     , format:"###,###,###.##", group1: this.$t("new_salary_allowance"), cellclassname: this.changeBackground4},
                { title: this.$t("allow_10")        ,  field: "M_ALLOW_10"        ,  type: ""     , format:"###,###,###.##", group1: this.$t("new_salary_allowance"), cellclassname: this.changeBackground4},
                
              ];

                let currAllow = this.header4.filter( q => q.field.startsWith("ALLOW") );
                let monthAllow = this.header4.filter( q => q.field.startsWith("M_ALLOW") );

                let hiddenCols = [];
                
                currAllow.forEach( q => {
                    let num = Number(q.field.replace("ALLOW_","")) ;
                    let allow = this.lstAllowance4.find(w => w.CODE === ("A"+num) );
                    if(allow && allow["NUM1"] === '1') {
                        q["title"] = allow.NAME
                    } else {
                        hiddenCols.push(q.field);
                    }
                } );

                monthAllow.forEach( q => {
                    let num = Number(q.field.replace("M_ALLOW_","")) ;
                    let allow = this.lstAllowance4.find(w => w.CODE === ("A"+num) );
                    if(allow && allow["NUM1"] === '1') {
                        q["title"] = allow.NAME
                    } else {
                        hiddenCols.push(q.field);
                    }
                } );

                //xoa luon cac cot bi hidden di do ko can thiet hide (hide su dung await nen ko dc muot lam)
                this.header4 = this.header4.filter( q => {
                    return !hiddenCols.includes(q.field);
                })

                this.$refs.idGrid4.Clear();
            }

        },

        async createHeader(){
            await this.prepareCommonData();
        },

        changeBackground(row, columnfield, value,rowdata) {
            try {
                let colName = columnfield;
                let compareCol = null;
                if(colName.startsWith("M_")) compareCol = columnfield.replace("M_","");
                else compareCol = "M_" + columnfield;

                if( compareCol && rowdata[colName] && rowdata[colName] !== rowdata[compareCol]  ) {
                    return "cellChanged1211070";
                }
                return this.cellClassStatus(rowdata);
            } catch {}
            
        },

        changeBackground2(row, columnfield, value,rowdata) {
            try {
                let colName = columnfield;
                let compareCol = null;
                if(colName.startsWith("M_")) compareCol = columnfield.replace("M_","");
                else compareCol = "M_" + columnfield;

                if( compareCol && rowdata[colName] && rowdata[colName] !== rowdata[compareCol]  ) {
                    return "cellChanged1211070";
                }
                return this.cellClassStatus(rowdata);
            } catch {}
        },

        changeBackground4(row, columnfield, value,rowdata) {
            try {
                let colName = columnfield;
                let compareCol = null;
                if(colName.startsWith("M_")) compareCol = columnfield.replace("M_","");
                else compareCol = "M_" + columnfield;

                if( compareCol && rowdata[colName] && rowdata[colName] !== rowdata[compareCol]  ) {
                    return "cellChanged1211070";
                }
                return this.cellClassStatus(rowdata);
            } catch {}
        },



        async onSearch(p_search) {
            let pa =p_search;
            pa.push(this.selectedMonth);
            pa.push(this.selectedMoneyKind);
            pa.push(this.selectedOpt);
            pa.push(this.selectedFilter);
            pa.push(this.selectedFromValue);
            pa.push(this.selectedToValue);
            

            const dso = {
                type: 'grid',
                selpro: 'hr_sel_1211070_salary_month',
                para: pa
            }

            this.$refs.idGrid.onSearch(dso);

            this.changeHeader1();
        },

        //tab change================

        


        async onSearch2(p_search) {
            let pa =p_search;
            pa.push(this.selectedMonth2);
            pa.push(this.selectedMoneyKind2);
            pa.push(this.selectedOpt2);
            pa.push(this.selectedFilter2);
            pa.push(this.selectedFromValue2);
            pa.push(this.selectedToValue2);

            const dso = {
                type: 'grid',
                selpro: 'hr_sel_1211070_salary_change',
                para: pa
            }

            this.$refs.idGrid2.onSearch(dso);
        },


        //tab year================

        async onSearch3(p_search) {
            let pa =p_search;
            pa.push(this.selectedYear3);
            pa.push(this.selectedMoneyKind3);
            pa.push(this.selectedOpt3);
            pa.push(this.selectedFilter3);
            pa.push(this.selectedFromValue3);
            pa.push(this.selectedToValue3);

            const dso = {
                type: 'grid',
                selpro: 'hr_sel_1211070_salary_year',
                para: pa
            }

            this.$refs.idGrid3.onSearch(dso);
        },

        async onSearch4(p_search) {
            let pa =p_search;
            pa.push(this.selectedMonth4);
            pa.push(this.selectedMoneyKind4);
            pa.push(this.selectedOpt4);
            pa.push(this.selectedFilter4);
            pa.push(this.selectedFromValue4);
            pa.push(this.selectedToValue4);

            const dso = {
                type: 'grid',
                selpro: 'hr_sel_1211070_salary_event',
                para: pa
            }

            this.$refs.idGrid4.onSearch(dso);
        },

    } 


  }
</script>
<style>
    .cellChanged1211070 {
        background-color: #ffb640 !important;
    }
</style>