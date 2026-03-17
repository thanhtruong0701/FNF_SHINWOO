<template>
  <v-container fluid class="px-0 pt-0" >


    <v-row  no-gutters>
      <v-col cols="12">
        <v-btn-toggle
          dense
          mandatory
          :color="currentTheme"
          v-model="selectedTab"
        >
          <v-btn value="tab1">{{ $t('current_salary') }}</v-btn>
          <v-btn value="tab2">{{ $t('month_salary') }}</v-btn>
        </v-btn-toggle>
      </v-col>
    </v-row>
    <v-row no-gutters>
      <v-col cols='12'>
        <v-card outlined tile v-resize="onResize" v-show= "selectedTab == undefined || selectedTab == 'tab1'">
           <v-row align="center" class="px-2">
             <hr-basic-filter 
                :buttons="button1" :records="rowNum"
                @onsearch="onSearch" @onsave="onSave"
              ></hr-basic-filter>
           </v-row>

           <v-row align="center"  no-gutters>
             <v-col cols="12">
                <v-card outlined tile >
                  <hr-grid ref='currentsal'
                    :editable="true"
                    :gridfilter='true' :height="limitHeight"
                    :header="header1" @rownum="setRowNum"
                  ></hr-grid>
                </v-card>
             </v-col>
           </v-row>
         </v-card>

         <v-card outlined tile v-resize="onResize" v-show= "selectedTab == 'tab2'">
           <v-row align="center" class="px-2">
             <hr-basic-filter   
                :buttons="button1" :buttonCustoms="buttonCustom2"
                :records="rowNum2" :isRecords="false"
                @onsearch="onSearch2" @onsave="onSave2" @onprocess="onProcess2"
             ></hr-basic-filter>
           </v-row>
           <v-row align="center" class="px-2">
             <v-col cols='12' lg='3' class='pr-1'>
                <v-select dense cache-items hide-details outlined item-value="CODE" item-text="NAME" :label="$t('salary_period')" :items="periodList" v-model="selectedPeriod"></v-select>
             </v-col>
             <v-col cols='12' lg='3' class='pl-1 pr-2'>
               <v-menu ref="menu"  v-model="menu" :close-on-content-click="false" :return-value.sync="selectedMonth" transition="scale-transition" offset-y max-width="290px"  min-width="290px" >
                  <template v-slot:activator="{ on, attrs }">
                    <v-text-field v-model="selectedMonth" :label="$t('work_month')" readonly outlined hide-details dense v-bind="attrs" v-on="on" ></v-text-field>
                  </template>
                  <v-date-picker v-model="selectedMonth" type="month" no-title scrollable >
                    <v-spacer></v-spacer>
                    <v-btn text color="primary" @click="menu = false" >Cancel</v-btn>
                    <v-btn text color="primary" @click="$refs.menu.save(selectedMonth)" >OK</v-btn>
                  </v-date-picker>
                </v-menu>
             </v-col>
             <v-col cols='12' lg='3' class='pl-1 pr-2'>
              <v-row no-gutters>
                 <v-col cols="12" lg="11" class="pr-1">
                   <v-text-field 
                       dense hide-details outlined  class="light-blue lighten-4"
                      :label="$t('emp_id')" v-model="selectedEmp" readonly @click='selectEmployee'>
                    </v-text-field>
                 </v-col>
                 
                 <v-col cols="12" lg="1" class="pl-1" >
                    <v-tooltip top>
                      <template v-slot:activator="{ on, attrs }">
                        <v-btn small icon tile color="primary"  v-bind="attrs"  v-on="on" @click="selectedEmp = ''; selectedEmpPK=null;">
                          <v-icon medium>mdi-eraser</v-icon>
                        </v-btn>
                      </template>
                      <span>Clear</span>
                    </v-tooltip>
                    
                 </v-col>
               </v-row>


               
             </v-col>
             <v-col cols="12" lg="3" class="text-right">
                <!-- <v-chip class="ma-2" color="red"  label text-color="white" >
                  <v-icon left>mdi-menu</v-icon>
                  {{ rowNum2 }} {{ $t('records') }}
                </v-chip> -->
              </v-col>
           </v-row>

           <v-row align="center"  no-gutters>
             <v-col cols="12">
                <v-card outlined tile >
                  <hr-grid ref='monthsal' 
                    :editable="true"
                    :gridfilter='true' :height="limitHeight2"
                    :header="header2" @rownum="setRowNum2"
                  ></hr-grid>
                </v-card>
             </v-col>
           </v-row>
         </v-card>
      </v-col>
    </v-row>
  <employee-dialog ref="employeeDialog" @closeEmployeeDialog="employeeDialog = false" @callBackData="onReturnEmp" :multiSelectMode="false"></employee-dialog>
</v-container>  
</template> 






<script>

  import moment from "moment";
  
  import HRBasicGrid from '@/components/part/10/controls/hr_grid.vue';
  import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';
  import EmployeeDialog from '@/components/dialog/EmployeeDialog';
  export default {
    layout: 'default',
    middleware: 'user',

    components: { 
      'hr-grid' :HRBasicGrid ,
      'hr-basic-filter' :HRBasicFilter ,
      'employee-dialog' :EmployeeDialog 
    },

    data: () => ({
      selectedTab: undefined,
      employeeDialog:false,
      
      posList: [],
      allow2Level: 'N',
      filterLists:[],
      salaryStandard: [], // HR0006
      allowanceList: [], // HR0019
      moneykindList:[], //HR0040
      accidentList:[], //HR0074

      //search tab 1
      companyList:[],
      rowNum:0,
      rowNum2:0,
      header1:[],
      header2:[],

      button1:[ 'search','save'],

      //tab2
      periodList:[],
      selectedPeriod:'01',
      selectedMonth: new Date().toISOString().substr(0, 7),
      menu: false,
      selectedEmp:'',
      selectedEmpPK:null,

      

    }),

    created() {
      this.selectedCompany = this.user.TCO_COMPANY_PK;
      this.createHeader();
      
    },



    computed:
    {
      user: function()
      {
        return this.$store.getters["auth/user"];
      },
      limitHeight() { return this.windowHeight - 300 },
      limitHeight2() { return this.windowHeight - 360 },
      buttonCustom2(){
        return [
          { name: "Create", action: 'CREATE' },
          { name: "Delete", action: 'DELETE' }
        ]
      }
    },

    watch:{
      
    },


    mounted() {
      
    },

    filters: {
      formatOrg(value, orgList) {
        let text = ''
        const found = orgList.find(item => item.PK === value)
        if(found) {
          text = found.TEXT.replace(/\./g, '')
        }
        return text
      }
    },

    methods: {
      async prepareCommonData(){

        let parentCodes = [
            "HR0008", "HR0006", "HR0019", "HR0030", "HR0040", "HR0074" //ACCIDENT HR0074
        ] ;

        let listCommonCode = await this._getCommonCode2( parentCodes,  this.user.TCO_COMPANY_PK  );




        this.posList = listCommonCode[0];
        this.salaryStandard = listCommonCode[1];
        this.allowanceList =  listCommonCode[2];
        this.periodList = listCommonCode[3];
        this.moneykindList =  listCommonCode[4];
        this.accidentList =  listCommonCode[5];


        this.posList.unshift({ CODE:'ALL', NAME:this.$t("select_all") });
        let idx = this.salaryStandard.findIndex(x => x.CODE == '22');
        this.allow2Level = this.salaryStandard[idx].VAL1;
      },




      async createHeader(){

        await this.prepareCommonData();

        let accidentIns = this.accidentList.find(  x => x["VAL1"] >= Math.max( ...Array.from(   this.accidentList, x => x["VAL1"]  ) ) );

        this.header1 = [
              { title: this.$t("emp_id"),  field: "EMP_ID",  type: ""},
              { title: this.$t("full_name"),  field: "FULL_NAME",  type: "", width: 180},
              { title: this.$t("level_1"),  field: "LEVEL1_SAL",  type: "", editable: true, format:"###,###,###.##"},
              { title: this.$t("level_2"),  field: "BASIC_SAL",  type: "", editable: true, format:"###,###,###.##"},
              { title: this.$t("confirm_dt"),  field: "CONFIRM_DT",  type: "date", editable: true},
              { title: this.$t("pos_type"),  field: "POS_TYPE",  type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.posList}},
              { title: this.$t("meal_yn"),  field: "MEAL_YN",  type: "boolean", editable: true},
              ];
        let loopAllow= 1;
        if( this.allow2Level == 'Y') loopAllow =2;

        for(let i = 0; i< loopAllow; i++)
        {
          let level = (i==0 && this.allow2Level== 'Y') ? ' LV1' : ( (i==1 && this.allow2Level== 'Y')  ? ' LV2' : '');
          this.allowanceList.forEach( (x, idx) => {
            if( x.NUM1 === '1' )
            {
              this.header1.push( { title: x.NAME + level ,  field: "ALLOW_AMT"+ (idx+1) + (this.allow2Level == 'Y' && i==0 ? '_L1' :''),  type: "", editable: true, format:"###,###,###.##"}, )
            }
          });
        }
        this.header1.push({ title: this.$t("money_kind"),  field: "MONEY_KIND",  type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.moneykindList}, editable: true}),
        this.header1.push( { title: this.$t("insurance_sal" ),  field: "INSURANCE_SAL",  type: "", editable: true, format:"###,###,###.##"} )

        if(accidentIns["VAL10"] === "1") {
          this.header1.push( { title: this.$t("accident_industrial_amt" ),  field: "ACCIDENT_INDUSTRIAL_AMT",  type: "", editable: true, format:"###,###,###.##"} )
        }
        
        //this.header2 = [...this.header1];
        this.header1.forEach( x => {
          let col = {...x};
          col.added = false;
          this.header2.push(col);
        });
        //this.header2.map(x => x.added = false);
        this.header2.push( { title: this.$t("salary_note") ,  field: "SALARY_NOTE",  type: "", editable: true} )
      },

      

      setRowNum(value){
        this.rowNum = value;
      },
      setRowNum2(value){
        this.rowNum2 = value;
      },


      //tab 1 process===================================================================
      //================================================================================
      async onSearch(p_search) {

        const dso = {
          type: 'grid',
          selpro: 'hr_sel_1030020_current_sal',
          para: p_search
        }

        this.$refs.currentsal.onSearch(dso);
      },

      async onSave(p_search) {

        const dso = {
          type: 'grid',
          selpro: 'hr_sel_1030020_current_sal',
          updpro: 'hr_upd_1030020_current_sal',
          para: p_search,
          elname:[
            "_rowstatus", 'PK', "LEVEL1_SAL", "BASIC_SAL", 'CONFIRM_DT', "POS_TYPE", "TABLE_SALARY_PK",
             "ALLOW_AMT1_L1", "ALLOW_AMT2_L1", "ALLOW_AMT3_L1", "ALLOW_AMT4_L1", "ALLOW_AMT5_L1", "ALLOW_AMT6_L1",
             "ALLOW_AMT7_L1", "ALLOW_AMT8_L1", "ALLOW_AMT9_L1", "ALLOW_AMT10_L1", "ALLOW_AMT11_L1", "ALLOW_AMT12_L1",
             "ALLOW_AMT13_L1", "ALLOW_AMT14_L1", "ALLOW_AMT15_L1", "ALLOW_AMT16_L1", "ALLOW_AMT17_L1", "ALLOW_AMT18_L1",  "ALLOW_AMT19_L1", "ALLOW_AMT20_L1",
             "ALLOW_AMT1", "ALLOW_AMT2", "ALLOW_AMT3", "ALLOW_AMT4", "ALLOW_AMT5", "ALLOW_AMT6",
             "ALLOW_AMT7", "ALLOW_AMT8", "ALLOW_AMT9", "ALLOW_AMT10", "ALLOW_AMT11", "ALLOW_AMT12",
             "ALLOW_AMT13", "ALLOW_AMT14", "ALLOW_AMT15", "ALLOW_AMT16", "ALLOW_AMT17", "ALLOW_AMT18", "ALLOW_AMT19", "ALLOW_AMT20",
             "MONEY_KIND", 'INSURANCE_SAL', 'ACCIDENT_INDUSTRIAL_AMT', 'MEAL_YN'
          ]
        }

        this.$refs.currentsal.onSave(dso);

      },


      //tab 2 process===================================================================
      //================================================================================
      selectEmployee(){
        this.$refs.employeeDialog.dialogIsShow = true;
      },
      onReturnEmp(data){
        if(data)
        {
          this.selectedEmp = data.EMP_ID + " - " + data.FULL_NAME;
          this.selectedEmpPK = data.PK;
        }
      },
      async onSearch2(p_search) {
        let pa = p_search;
        pa.push(this.selectedPeriod);
        pa.push(this.selectedMonth.replace(/[^0-9]/g,''));
        const dso = {
          type: 'grid',
          selpro: 'hr_sel_1030020_month_sal',
          para: pa
        }

        this.$refs.monthsal.onSearch(dso);
      },

      async onSave2(p_search) {
        let pa = p_search;
        pa.push(this.selectedPeriod);
        pa.push(this.selectedMonth.replace(/[^0-9]/g,''));
        const dso = {
          type: 'grid',
          selpro: 'hr_sel_1030020_month_sal',
          updpro: 'hr_upd_1030020_month_sal',
          para: pa,
          elname:[
            "_rowstatus", 'PK', "LEVEL1_SAL", "BASIC_SAL", 'CONFIRM_DT', "POS_TYPE", "TABLE_SALARY_PK",
             "ALLOW_AMT1_L1", "ALLOW_AMT2_L1", "ALLOW_AMT3_L1", "ALLOW_AMT4_L1", "ALLOW_AMT5_L1", "ALLOW_AMT6_L1",
             "ALLOW_AMT7_L1", "ALLOW_AMT8_L1", "ALLOW_AMT9_L1", "ALLOW_AMT10_L1", "ALLOW_AMT11_L1", "ALLOW_AMT12_L1",
             "ALLOW_AMT13_L1", "ALLOW_AMT14_L1", "ALLOW_AMT15_L1", "ALLOW_AMT16_L1", "ALLOW_AMT17_L1", "ALLOW_AMT18_L1",  "ALLOW_AMT19_L1", "ALLOW_AMT20_L1",
             "ALLOW_AMT1", "ALLOW_AMT2", "ALLOW_AMT3", "ALLOW_AMT4", "ALLOW_AMT5", "ALLOW_AMT6",
             "ALLOW_AMT7", "ALLOW_AMT8", "ALLOW_AMT9", "ALLOW_AMT10", "ALLOW_AMT11", "ALLOW_AMT12",
             "ALLOW_AMT13", "ALLOW_AMT14", "ALLOW_AMT15", "ALLOW_AMT16", "ALLOW_AMT17", "ALLOW_AMT18", "ALLOW_AMT19", "ALLOW_AMT20",
             'INSURANCE_SAL', "SALARY_NOTE", "WORK_MON", 'ACCIDENT_INDUSTRIAL_AMT','MEAL_YN'
          ]
        }

        this.$refs.monthsal.onSave(dso);
      },

      async onProcess2(action, p_search, p_params)
      {

        let pa = [action === "CREATE" ? "NEW" : "DEL", this.selectedMonth.replace(/[^0-9]/g,''), p_params.TCO_ORG_PK, this.selectedPeriod , this.selectedEmpPK  ];


        const   dso={
          type:'process',
          selpro:null,
          updpro:'hr_pro_1030020_create_del_sal',
          para: pa      
        }

        const result = await this._dsoCall(dso,'update',true);
        if(result) {
           this.onSearch2(p_search);
        }
      }

    }
  }
</script>
