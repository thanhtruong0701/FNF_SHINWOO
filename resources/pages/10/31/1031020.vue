<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize" >

    <BaseTabs>
        <BaseTab :name="$t('current_salary')" :eager="false">
            <v-row align="center" class="px-2">
                <hr-basic-filter ref="filter1"
                    :buttons="button1" :records="rowNum"
                    @onsearch="onSearch" @onsave="onSave"
                    @orgchanged="orgchanged"
                    :disabled="{ selectedNation: '01'}"
                ></hr-basic-filter>
            </v-row>

            <v-row class="px-4 py-1" justify="center" align="center" >
                <v-col cols="12" lg="3" class="py-1 px-1">
                    <BaseSelect :outlined="true"   item-value="CODE" item-text="NAME" :label="$t('set_data')" :lstData="setList" v-model="selectedSetColumn" > </BaseSelect>
                </v-col>

                <v-col cols="12" lg="3" class="px-0 py-1">
                    <v-row no-gutters >
                        <v-col cols="12" lg="6" class="px-1 ">
                            <BaseInput :outlined="true"  :label="$t('from_value')" v-model="selectedFromVal"  number ></BaseInput>
                        </v-col>
                        <v-col cols="12" lg="6" class="px-1 ">
                            <BaseInput :outlined="true"  :label="$t('to_value')" v-model="selectedToVal" number ></BaseInput>
                        </v-col>
                    </v-row>
                </v-col>

                <v-col cols="12" lg="3" class="px-0 py-1">
                    <v-row no-gutters >
                        <v-col cols="12" lg="4" class="px-1 ">
                            <BaseSelect :outlined="true"   item-value="CODE" item-text="NAME" :label="$t('operator')" :lstData="setListOperator" v-model="selectedSetOperator" > </BaseSelect>
                        </v-col>
                        <v-col cols="12" lg="8" class="px-1 ">
                            <BaseInput :outlined="true"  :label="$t('set_value')" v-model="selectedSetVal" number ></BaseInput>
                        </v-col>
                    </v-row>
                </v-col>
                <v-col cols="12" lg="3" class="py-1 px-1">
                    <v-row no-gutters>
                        <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" @onclick="onSet" v-bind:disabled.sync="isProcessing" />
                        <v-spacer></v-spacer>
                    </v-row>
                </v-col>
            </v-row>

            <BaseGridView ref='currentsal'
                :headertype="1"
                :editable="true" :height="limitHeight - 45 "
                :header="header1"  @row-updated="cellChanged"
            ></BaseGridView>
        </BaseTab>

        <BaseTab :name="$t('month_salary')" :eager="false" class="pt-3 pl-3">
            <v-row no-gutters justify="center" align="center">
                <v-col cols="12" lg="3" class="py-1 px-1">
                  <HROrg colspan="3" :lstData="lstOrg2" v-model="selectedOrg2" @orgchanged="orgchanged2"></HROrg>
                </v-col>

                <v-col cols="12" lg="3" class="py-1 px-1">
                  <BaseSelect colspan="3" :outlined="true" :label="$t('nation')" v-model="selectedNation2" :lstData="lstNation2" item-text="NAME" item-value="CODE"  />
                </v-col>

                <v-col cols="12" lg="3" class="py-1 px-1">
                    <v-row no-gutters>
                        <v-spacer></v-spacer>
                          <span class="red--text" style="font-weight: bold">{{ crtDate }}</span>
                    </v-row>
                </v-col>
                <v-col cols="12" lg="3" class="py-1 px-1">
                  <GwFlexBox colspan="3"  class="px-1 py-1" justify="end">
                      <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onSearch2"/>
                      <BaseButton btn_type="icon"  icon_type="save" :btn_text="$t('save')" @onclick="onProcessConfirm('SAVE', onSave2)" v-bind:disabled.sync="isProcessing"/>
                      <BaseButton btn_type="default"  icon_type="create" mdi-icon="mdi-file-edit-outline"   :btn_text="$t('create')" @onclick=" processAction='CREATE'; onProcessConfirm('CREATE', onProcess2)" v-bind:disabled.sync="isProcessing"/>
                      <BaseButton btn_type="default"  icon_type="delete" :btn_text="$t('delete')" @onclick=" processAction='DELETE'; onProcessConfirm('DELETE', onProcess2)" v-bind:disabled.sync="isProcessing"/>
                  </GwFlexBox>
                </v-col>
            </v-row>

            <v-row no-gutters justify="center" align="center">
                <v-col cols="12" lg="3" class="py-1 px-1">
                  <BaseSelect colspan="3" :outlined="true" :label="$t('employee_type')" v-model="selectedEmpType2" :lstData="lstEmpType2" item-text="NAME" item-value="CODE"  />
                </v-col>

                <v-col cols="12" lg="6" class="py-1 px-1">
                  <BaseInput   :outlined="true" :clearable="false"  :label="$t('name_id')" v-model="searchText2" @keyPressEnter="onSearch2"  ></BaseInput>
                </v-col>

                <v-col cols="12" lg="3" class="py-1 px-1">
                  
                </v-col>
            </v-row>


            
            <v-row no-gutters justify="start" align="center">
                <v-col cols="12" lg="3" class="py-1 px-1">
                    <BaseSelect :outlined="true"   item-value="CODE" item-text="NAME" :label="$t('salary_period')" :lstData="periodList2" v-model="selectedPeriod" > </BaseSelect>
                </v-col>

                <v-col cols="12" lg="3" class="py-1 px-1">
                    <BaseDatePicker default month v-model="selectedMonth" outlined  :label="$t('work_month')"  class="px-0" :clearable="false"></BaseDatePicker>
                </v-col>

                <v-col cols="12" lg="3" class="py-1 px-1">
                    <table width="100%" cellspacing="0" cellspading="0" >
                        <tr>
                            <td><BaseInput :outlined="true" :clearable="false"  :label="$t('emp_id')" v-model="selectedEmp" @click="selectEmployee" readonly  ></BaseInput></td>
                            <td width="25px"><BaseButton btn_type="icon" icon_type="reset" :btn_text="$t('reset')"  @onclick="selectedEmp = ''; selectedEmpPK=null;" /></td>
                        </tr>
                    </table>
                </v-col>
                <v-col cols="12" lg="3" class="py-1 px-1">
                  <v-row no-gutters>
                    <v-spacer></v-spacer>
                    <v-tooltip top>
                      <template v-slot:activator="{ on, attrs }">
                        <div  v-bind="attrs" v-on="on">
                          <v-switch v-model="showJoinLeftDate" inset hide-details ></v-switch> 
                        </div>
                        
                      </template>
                      <span>{{ showJoinLeftDate ?  $t('hide_join_left_date') : $t('show_join_left_date')}}</span>
                    </v-tooltip>
                  </v-row>
                </v-col>
            </v-row>

            <BaseGridView ref='monthsal' :headertype="1"
                :editable="true"  :height="limitHeight2 - 45 "
                :header="header2"  @row-updated="cellChanged2"
            ></BaseGridView>
        </BaseTab>
    </BaseTabs>
  <employee-dialog ref="employeeDialog" @closeEmployeeDialog="employeeDialog = false" @callBack="onReturnEmp" :multiSelectMode="false"></employee-dialog>
</v-container>  
</template> 






<script>

  import moment from "moment";
  
  import HRBasicGrid from '@/components/part/10/controls/hr_grid.vue';
  import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';
  import EmployeeDialog from '@/components/part/10/controls/hr_employee_dialog.vue';
  import HROrg from '@/components/part/10/controls/hr_organization.vue';
  export default {
    layout: 'default',
    middleware: 'user',

    components: { 
      'hr-grid' :HRBasicGrid ,
      'hr-basic-filter' :HRBasicFilter ,
      'employee-dialog' :EmployeeDialog,
      HROrg
    },

    data: () => ({
      employeeDialog:false,
      selectedSetColumn:null,
      selectedFromVal: null,
      selectedToVal:null,
      selectedSetOperator:"=",
      selectedSetVal: null,
      showJoinLeftDate:false,
      
      setListOperator:[],
      setList:[],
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
      lstOrg2:[],
      lstNation2:[],
      lstStatus2:[],
      lstEmpType2:[],
      selectedOrg2:null,
      selectedNation2:null,
      selectedStatus2: 'ALL',
      selectedEmpType2:null,
      searchText2:'',
      processAction:null,

      //tab2
      posList2:[],
      salaryStandard2:[],
      allowanceList2:[],
      periodList2:[],
      moneykindList2:[],
      accidentList2:[],
      allow2Level_2:'N',

      periodList:[],
      selectedPeriod: null,
      selectedMonth: null,
      menu: false,
      selectedEmp:'',
      selectedEmpPK:null,

      dataOrgCompany:null,
      dataOrgCompany2:null,

      crtDate:'',
    }),

    async created() {
      this.selectedCompany = this.user.TCO_COMPANY_PK;
      this.lstOrg2 = await this._getOrgByUser(this.user.PK);
      this.prepareCommonData();
      this.posDate();
    },



    computed:
    {
      user: function()
      {
        return this.$store.getters["auth/user"];
      },
      limitHeight() { return this.windowHeight - 260 },
      limitHeight2() { return this.windowHeight - 260 },
      buttonCustom2(){
        return [
            //{ name: "Create", action: 'CREATE' },
            //{ name: "Delete", action: 'DELETE' }
            { name: "create", action: 'CREATE', icon_type:"OPEN", mdi:"mdi-file-edit-outline" },
            { name: "delete", action: 'DELETE', icon_type:"DELETE" , mdi:"mdi-delete"}
        ]
      }
    
    },

    watch:{
      selectedMonth(val){
        if (val) {
          this.posDate();
        }
      },
      selectedPeriod(val){
        if (val) {
          this.posDate();
        }
      },
      showJoinLeftDate(val) {
        this.$refs.monthsal.setColumnsHidden( [ "JOIN_DT", "LEFT_DT" ], !val);
      },
    },


    mounted() {
      
    },

    methods: {
      async prepareCommonData(){

          this.setListOperator = [
            { CODE: "=",  NAME: this.$t("="), },
            { CODE: "+",  NAME: this.$t("+"), },
            { CODE: "%",  NAME: this.$t("%"), },
          ];
      },

      async orgchanged(org_pk, org){
        if( this.dataOrgCompany != org["TCO_COMPANY_PK"] ) {
          this.dataOrgCompany = org["TCO_COMPANY_PK"];

          let parentCodes = [
              "HR0008", "HR0006", "HR0019", "HR0030", "HR0040", "HR0074" //ACCIDENT HR0074
          ] ;
          let listCommonCode = await this._getCommonCode2( parentCodes,  this.dataOrgCompany  );

          this.posList = listCommonCode[0];
          this.salaryStandard = listCommonCode[1];
          this.allowanceList =  listCommonCode[2];
          this.periodList = listCommonCode[3];
          this.moneykindList =  listCommonCode[4];
          this.accidentList =  listCommonCode[5];

          this.posList.unshift({ CODE:'ALL', NAME:this.$t("select_all") });
          let idx = this.salaryStandard.findIndex(x => x.CODE == '22');
          this.allow2Level = this.salaryStandard[idx].VAL1;

          /*=====================================================GRID HEADER=================================================================*/
          let accidentIns = this.accidentList.find(  x => x["VAL1"] >= Math.max( ...Array.from(   this.accidentList, x => x["VAL1"]  ) ) );
          this.setList= [
              { CODE: "LEVEL1_SAL",  NAME: this.$t("level1_sal"), },
              { CODE: "BASIC_SAL",  NAME: this.$t("basic_sal"), },
          ];

          this.header1 = [
                { title: ("emp_id"),  field: "EMP_ID",  type: "", fixed: true},
                { title: ("full_name"),  field: "FULL_NAME",  type: "", width: 250, fixed: true},
                { title: ("pos_type"),  field: "POS_TYPE",  type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.posList}, width: 200},
                { title: ("level_1"),  field: "LEVEL1_SAL",  type: "", editable: true, format:"###,###,###.##", width: 150},
                { title: ("level_2"),  field: "BASIC_SAL",  type: "", editable: true, format:"###,###,###.##", width: 150},
                { title: ("confirm_dt"),  field: "CONFIRM_DT",  type: "date", editable: true, width: 150},
                { title: ("meal_yn"),  field: "MEAL_YN",  type: "boolean", editable: true, hidden: true},
          ];
          let loopAllow= 1;
          if( this.allow2Level == 'Y') loopAllow =2;

          for(let i = 0; i< loopAllow; i++)
          {
            let level = (i==0 && this.allow2Level== 'Y') ? ' LV1' : ( (i==1 && this.allow2Level== 'Y')  ? ' LV2' : '');
            this.allowanceList.forEach( (x, idx) => {
              if( x.NUM2 === '1' )
              {
                this.header1.push( { title: x.NAME + level ,  field: "ALLOW_AMT"+ (idx+1) + (this.allow2Level == 'Y' && i==0 ? '_L1' :''),  type: "", editable: true, format:"###,###,###.##", isAdditionColumn: true}, )
                this.setList.push( { CODE: "ALLOW_AMT"+ (idx+1) + (this.allow2Level == 'Y' && i==0 ? '_L1' :''),  NAME: x.NAME + level } )
              }
            });
          }
          this.header1.push({ title: ("money_kind"),  field: "MONEY_KIND",  type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.moneykindList}, editable: true}),
          this.header1.push( { title: ("insurance_sal" ),  field: "INSURANCE_SAL",  type: "", editable: true, format:"###,###,###.##", width: 150} )

          if(accidentIns["VAL10"] === "1") {
            this.header1.push( { title: ("accident_industrial_amt" ),  field: "ACCIDENT_INDUSTRIAL_AMT",  type: "", editable: true, format:"###,###,###.##", width: 150} )
          }

          this.setList.push( { CODE: "INSURANCE_SAL",  NAME: this.$t("insurance_sal" ) } )

          this.header1.push( { title: ("total_sal_l1" ),  field: "TOTAL_SAL_L1",  type: "", editable: false, format:"###,###,###.##", width: 150} )
          this.header1.push( { title: ("total_sal_l2" ),  field: "TOTAL_SAL_L2",  type: "", editable: false, format:"###,###,###.##", width: 150} )

          /*==================================================================================================================================*/
          /*==================================================================================================================================*/

          this.$refs.currentsal.Clear();
        }
      },


      async orgchanged2(org_pk, org){
        if( this.dataOrgCompany2 != org["TCO_COMPANY_PK"] ) {
          this.dataOrgCompany2 = org["TCO_COMPANY_PK"];

          let parentCodes = [
              "HR0008", "HR0006", "HR0019", "HR0030", "HR0040", "HR0074" //ACCIDENT HR0074
          ] ;
          let listCommonCode = await this._getCommonCode2( parentCodes,  this.dataOrgCompany2  );

          this.posList2 = listCommonCode[0];
          this.salaryStandard2 = listCommonCode[1];
          this.allowanceList2 =  listCommonCode[2];
          this.periodList2 = listCommonCode[3];
          this.moneykindList2 =  listCommonCode[4];
          this.accidentList2 =  listCommonCode[5];


          let parentCodes2 = [
              "HR0009","HR0022", "HR0017"
          ] ;
          let listCommonCode2 = await this._getCommonCode2( parentCodes2,  this.dataOrgCompany2);

          this.lstNation2 = [{ CODE:'ALL', NAME:this.$t("select_all") }, ...listCommonCode2[0], ];
          this.lstStatus2 = [{ CODE:'ALL', NAME:this.$t("select_all") }, ...listCommonCode2[1], ];
          this.lstEmpType2 =[{ CODE:'ALL', NAME:this.$t("select_all") }, ...listCommonCode2[2], ];


          let idx = this.salaryStandard2.findIndex(x => x.CODE == '22');
          this.allow2Level_2 = this.salaryStandard2[idx].VAL1;

          /*=====================================================GRID HEADER=================================================================*/
          let accidentIns = this.accidentList2.find(  x => x["VAL1"] >= Math.max( ...Array.from(   this.accidentList2, x => x["VAL1"]  ) ) );

          this.header2 = [
                { title: ("emp_id"),  field: "EMP_ID",  type: "", fixed: true},
                { title: ("full_name"),  field: "FULL_NAME",  type: "", width: 250, fixed: true},
                { title: ("join_dt"),  field: "JOIN_DT",  type: "date", visible: this.showJoinLeftDate},
                { title: ("left_dt"),  field: "LEFT_DT",  type: "date", visible: this.showJoinLeftDate},
                { title: ("pos_type"),  field: "POS_TYPE",  type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.posList2}, width: 200},
                { title: ("level_1"),  field: "LEVEL1_SAL",  type: "", editable: true, format:"###,###,###.##", width: 150},
                { title: ("level_2"),  field: "BASIC_SAL",  type: "", editable: true, format:"###,###,###.##", width: 150},
                { title: ("confirm_dt"),  field: "CONFIRM_DT",  type: "date", editable: true, width: 150},
                
                { title: ("meal_yn"),  field: "MEAL_YN",  type: "boolean", editable: true, hidden: true},
          ];
          let loopAllow= 1;
          if( this.allow2Level_2 == 'Y') loopAllow =2;

          for(let i = 0; i< loopAllow; i++)
          {
            let level = (i==0 && this.allow2Level_2== 'Y') ? ' LV1' : ( (i==1 && this.allow2Level_2== 'Y')  ? ' LV2' : '');
            this.allowanceList2.forEach( (x, idx) => {
              if( x.NUM2 === '1' )
              {
                this.header2.push( { title: x.NAME + level ,  field: "ALLOW_AMT"+ (idx+1) + (this.allow2Level_2 == 'Y' && i==0 ? '_L1' :''),  type: "", editable: true, format:"###,###,###.##", isAdditionColumn: true}, )
              }
            });
          }
          this.header2.push({ title: ("money_kind"),  field: "MONEY_KIND",  type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.moneykindList2}, editable: true}),
          this.header2.push( { title: ("insurance_sal" ),  field: "INSURANCE_SAL",  type: "", editable: true, format:"###,###,###.##", width: 150} )

          if(accidentIns["VAL10"] === "1") {
            this.header2.push( { title: ("accident_industrial_amt" ),  field: "ACCIDENT_INDUSTRIAL_AMT",  type: "", editable: true, format:"###,###,###.##", width: 150} )
          }

          this.header2.push( { title: ("total_sal_l1" ),  field: "TOTAL_SAL_L1",  type: "", editable: false, format:"###,###,###.##", width: 150} )
          this.header2.push( { title: ("total_sal_l2" ),  field: "TOTAL_SAL_L2",  type: "", editable: false, format:"###,###,###.##", width: 150} )
          /*==================================================================================================================================*/
          /*==================================================================================================================================*/

          this.$refs.monthsal.Clear();
        }
      },

      setRowNum(value){
        this.rowNum = value;
      },
      setRowNum2(value){
        this.rowNum2 = value;
      },


      cellChanged(args, rowData, isUpdated) {
        let cols = [
          "LEVEL1_SAL", "BASIC_SAL",
          "ALLOW_AMT1_L1", "ALLOW_AMT2_L1", "ALLOW_AMT3_L1", "ALLOW_AMT4_L1", "ALLOW_AMT5_L1", "ALLOW_AMT6_L1", "ALLOW_AMT7_L1", "ALLOW_AMT8_L1", "ALLOW_AMT9_L1", "ALLOW_AMT10_L1", 
          "ALLOW_AMT11_L1", "ALLOW_AMT12_L1", "ALLOW_AMT13_L1", "ALLOW_AMT14_L1", "ALLOW_AMT15_L1", "ALLOW_AMT16_L1", "ALLOW_AMT17_L1", "ALLOW_AMT18_L1",  "ALLOW_AMT19_L1", "ALLOW_AMT20_L1",
          "ALLOW_AMT1", "ALLOW_AMT2", "ALLOW_AMT3", "ALLOW_AMT4", "ALLOW_AMT5", "ALLOW_AMT6",  "ALLOW_AMT7", "ALLOW_AMT8", "ALLOW_AMT9", "ALLOW_AMT10", 
          "ALLOW_AMT11", "ALLOW_AMT12", "ALLOW_AMT13", "ALLOW_AMT14", "ALLOW_AMT15", "ALLOW_AMT16", "ALLOW_AMT17", "ALLOW_AMT18", "ALLOW_AMT19", "ALLOW_AMT20",
        ];

        if(cols.includes(args.datafield)) {
          let totalSal = this.sumRowSalary(rowData);
          this.$refs.currentsal.onSet("TOTAL_SAL_L1", totalSal.total_l1, false, args.rowindex, false);
          this.$refs.currentsal.onSet("TOTAL_SAL_L2", totalSal.total_l2, false, args.rowindex, false);
        }
      },

      cellChanged2(args, rowData, isUpdated) {
        let cols = [
          "LEVEL1_SAL", "BASIC_SAL",
          "ALLOW_AMT1_L1", "ALLOW_AMT2_L1", "ALLOW_AMT3_L1", "ALLOW_AMT4_L1", "ALLOW_AMT5_L1", "ALLOW_AMT6_L1", "ALLOW_AMT7_L1", "ALLOW_AMT8_L1", "ALLOW_AMT9_L1", "ALLOW_AMT10_L1", 
          "ALLOW_AMT11_L1", "ALLOW_AMT12_L1", "ALLOW_AMT13_L1", "ALLOW_AMT14_L1", "ALLOW_AMT15_L1", "ALLOW_AMT16_L1", "ALLOW_AMT17_L1", "ALLOW_AMT18_L1",  "ALLOW_AMT19_L1", "ALLOW_AMT20_L1",
          "ALLOW_AMT1", "ALLOW_AMT2", "ALLOW_AMT3", "ALLOW_AMT4", "ALLOW_AMT5", "ALLOW_AMT6",  "ALLOW_AMT7", "ALLOW_AMT8", "ALLOW_AMT9", "ALLOW_AMT10", 
          "ALLOW_AMT11", "ALLOW_AMT12", "ALLOW_AMT13", "ALLOW_AMT14", "ALLOW_AMT15", "ALLOW_AMT16", "ALLOW_AMT17", "ALLOW_AMT18", "ALLOW_AMT19", "ALLOW_AMT20",
        ];

        if(cols.includes(args.datafield)) {
          let totalSal = this.sumRowSalary(rowData);
          this.$refs.monthsal.onSet("TOTAL_SAL_L1", totalSal.total_l1, false, args.rowindex, false);
          this.$refs.monthsal.onSet("TOTAL_SAL_L2", totalSal.total_l2, false, args.rowindex, false);
        }
      },

      sumRowSalary(rowData) {
        let total_l1 = (rowData.LEVEL1_SAL ?? 0 ) 
                      + (this.allow2Level =="Y" ?
                          + (rowData.ALLOW_AMT1_L1 ?? 0) + (rowData.ALLOW_AMT2_L1 ?? 0) + (rowData.ALLOW_AMT3_L1 ?? 0) + (rowData.ALLOW_AMT4_L1 ?? 0) + (rowData.ALLOW_AMT5_L1 ?? 0)
                          + (rowData.ALLOW_AMT6_L1 ?? 0) + (rowData.ALLOW_AMT7_L1 ?? 0) + (rowData.ALLOW_AMT8_L1 ?? 0) + (rowData.ALLOW_AMT9_L1 ?? 0) + (rowData.ALLOW_AMT10_L1 ?? 0)
                          + (rowData.ALLOW_AMT11_L1 ?? 0) + (rowData.ALLOW_AMT12_L1 ?? 0) + (rowData.ALLOW_AMT13_L1 ?? 0) + (rowData.ALLOW_AMT14_L1 ?? 0) + (rowData.ALLOW_AMT15_L1 ?? 0)
                          + (rowData.ALLOW_AMT16_L1 ?? 0) + (rowData.ALLOW_AMT17_L1 ?? 0) + (rowData.ALLOW_AMT18_L1 ?? 0) + (rowData.ALLOW_AMT19_L1 ?? 0) + (rowData.ALLOW_AMT20_L1 ?? 0)
                        :
                          + (rowData.ALLOW_AMT1 ?? 0) + (rowData.ALLOW_AMT2 ?? 0) + (rowData.ALLOW_AMT3 ?? 0) + (rowData.ALLOW_AMT4 ?? 0) + (rowData.ALLOW_AMT5 ?? 0)
                          + (rowData.ALLOW_AMT6 ?? 0) + (rowData.ALLOW_AMT7 ?? 0) + (rowData.ALLOW_AMT8 ?? 0) + (rowData.ALLOW_AMT9 ?? 0) + (rowData.ALLOW_AMT10 ?? 0)
                          + (rowData.ALLOW_AMT11 ?? 0) + (rowData.ALLOW_AMT12 ?? 0) + (rowData.ALLOW_AMT13 ?? 0) + (rowData.ALLOW_AMT14 ?? 0) + (rowData.ALLOW_AMT15 ?? 0)
                          + (rowData.ALLOW_AMT16 ?? 0) + (rowData.ALLOW_AMT17 ?? 0) + (rowData.ALLOW_AMT18 ?? 0) + (rowData.ALLOW_AMT19 ?? 0) + (rowData.ALLOW_AMT20 ?? 0)
                      )
        ;
        let total_l2 = (rowData.BASIC_SAL ?? 0 ) 
                      + (rowData.ALLOW_AMT1 ?? 0) + (rowData.ALLOW_AMT2 ?? 0) + (rowData.ALLOW_AMT3 ?? 0) + (rowData.ALLOW_AMT4 ?? 0) + (rowData.ALLOW_AMT5 ?? 0)
                      + (rowData.ALLOW_AMT6 ?? 0) + (rowData.ALLOW_AMT7 ?? 0) + (rowData.ALLOW_AMT8 ?? 0) + (rowData.ALLOW_AMT9 ?? 0) + (rowData.ALLOW_AMT10 ?? 0)
                      + (rowData.ALLOW_AMT11 ?? 0) + (rowData.ALLOW_AMT12 ?? 0) + (rowData.ALLOW_AMT13 ?? 0) + (rowData.ALLOW_AMT14 ?? 0) + (rowData.ALLOW_AMT15 ?? 0)
                      + (rowData.ALLOW_AMT16 ?? 0) + (rowData.ALLOW_AMT17 ?? 0) + (rowData.ALLOW_AMT18 ?? 0) + (rowData.ALLOW_AMT19 ?? 0) + (rowData.ALLOW_AMT20 ?? 0)
        ;

        return {total_l1: total_l1, total_l2: total_l2};
      },


      //tab 1 process===================================================================
      //================================================================================
      async onSearch(p_search) {

        const dso = {
          type: 'grid',
          selpro: 'hr_sel_1030020_current_sal',
          para: p_search
        }

        await this.$refs.currentsal.onSearch(dso);
        await this.wait(100);
        this.totalSal(this.$refs.currentsal);
      },

      totalSal(grid){
        let datas = grid.getData();
        try {
          
          let control = grid.getControl();
          control.beginupdate();

          datas.forEach((q, idx) => {
            let total = this.sumRowSalary(q);
            control.setcellvalue(idx, "TOTAL_SAL_L1", total.total_l1);
            control.setcellvalue(idx, "TOTAL_SAL_L2", total.total_l2);
            // grid.onSet("TOTAL_SAL_L1", total.total_l1, false, idx, false);
            // grid.onSet("TOTAL_SAL_L2", total.total_l2, false, idx, false);
          });

          control.endupdate();
        }catch {}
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

        await this.$refs.currentsal.onSave(dso);
        await this.wait(100);
        this.totalSal(this.$refs.monthsal);

      },


      //tab 2 process===================================================================
      //================================================================================
      async posDate(p_search){
          const dso = {
              type: 'process',
              updpro: 'hr_pro_1031020_Get_PostDate',
              para: [this.selectedOrg2, this.selectedNation2, this.selectedStatus2, this.selectedEmpType2, this.searchText2, this.selectedPeriod, this.selectedMonth]
          }
      
          const result = await this._dsoCall(dso, 'process', false);
          if(result) {
              this.crtDate = result[0].CRT_DT;
          } 
      },
      selectEmployee(){
        this.$refs.employeeDialog.dialogIsShow = true;
      },
      onReturnEmp(data){
        if(!!!data) return;
        
        if( !Array.isArray(data))
        {
          this.selectedEmp = data.EMP_ID + " - " + data.FULL_NAME;
          this.selectedEmpPK = data.PK;
        } else {
          data = data[0];

          this.selectedEmp = data.EMP_ID + " - " + data.FULL_NAME;
          this.selectedEmpPK = data.PK;
        }
      },
      async onSearch2(p_search) {
        const dso = {
          type: 'grid',
          selpro: 'hr_sel_1030020_month_sal',
          para: [this.selectedOrg2, this.selectedNation2, this.selectedStatus2, this.selectedEmpType2, this.searchText2, this.selectedPeriod, this.selectedMonth]
        }

        await this.$refs.monthsal.onSearch(dso);
        await this.wait(100);
        this.totalSal(this.$refs.monthsal);
      },

      async onSave2(p_search) {
        const dso = {
          type: 'grid',
          selpro: 'hr_sel_1030020_month_sal',
          updpro: 'hr_upd_1030020_month_sal',
          para: [this.selectedOrg2, this.selectedNation2, this.selectedStatus2, this.selectedEmpType2, this.searchText2, this.selectedPeriod, this.selectedMonth],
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

        await this.$refs.monthsal.onSave(dso);
        await this.wait(100);
        this.totalSal(this.$refs.monthsal);
      },

      async onProcess2(action, p_search, p_params)
      {
        let pa = [this.processAction === "CREATE" ? "NEW" : "DEL", this.selectedMonth.replace(/[^0-9]/g,''), this.selectedOrg2, this.selectedPeriod , this.selectedEmpPK  ];

        const   dso={
          type:'process',
          selpro:null,
          updpro:'hr_pro_1030020_create_del_sal',
          para: pa      
        }

        const result = await this._dsoCall(dso,'update',true);
        if(result) {
           this.onSearch2();
           this. posDate();
        }
      },

        onSet(){
            let dataList =  [...this.$refs.currentsal.getData()];
            let selectedIndex = this.$refs.currentsal.onSelectedIndex();

            if(selectedIndex && !Array.isArray(selectedIndex))  {
                selectedIndex = [selectedIndex];
            }
            

            if(!!!dataList) {
                this.showNotification("warning", this.$t("no_row_selected"), '');
                return;
            }
            for(let i =0; i< dataList.length; i++) {
              if(selectedIndex.some( q => q == i )) {
                let data = dataList[i];
                let from = this.isNullOrEmpty(this.selectedFromVal) ?  -9999999999999 : this.selectedFromVal;
                let to = this.isNullOrEmpty(this.selectedToVal) ?  9999999999999 : this.selectedToVal;

                if(   this.isNullOrEmpty(this.selectedFromVal) &&    this.isNullOrEmpty(this.selectedToVal)   ) {
                    from = -9999999999999;
                    to = 9999999999999;
                }

                if((!!data[this.selectedSetColumn] && data[this.selectedSetColumn] >= from && data[this.selectedSetColumn] <= to)   || (data[this.selectedSetColumn] == null && from <=0 && to >=0 )) {
                    let val = !!data[this.selectedSetColumn] ? data[this.selectedSetColumn] : 0;
                    let setval = !!this.selectedSetVal  ? this.selectedSetVal : 0;
                    switch(this.selectedSetOperator) {
                        case '=' : {
                            data[this.selectedSetColumn] = setval;
                            break;
                        }
                        case '+' : {
                            data[this.selectedSetColumn] = val + setval;
                            break;
                        }
                        case '%' : {
                            data[this.selectedSetColumn] = val + (val * setval / 100) ;
                            break;
                        }
                    }
                    data._rowstatus = data._rowstatus !== "i" ? "u" : data._rowstatus;  
                }
              }
            }

            //console.log("this.selectedSetColumn", this.selectedSetColumn)
            //console.log(dataList);

            this.$refs.currentsal.setDataSource(dataList);
            this.totalSal(this.$refs.currentsal);
        },

        isNullOrEmpty(str){
            return str == null || str == "";
        },

    }
  }
</script>
