<template>
  <v-container fluid class="px-0 pt-0">
    <v-row  no-gutters >
      <v-col cols="12">
        <v-btn-toggle
          dense
          mandatory
          :color="currentTheme"
          v-model="selectedTab"
        >
          <v-btn value="tab1">{{ $t('employee') }}</v-btn>
          <v-btn value="tab2">{{ $t('insurance') }}</v-btn>
        </v-btn-toggle>
      </v-col>
    </v-row>




    <v-row no-gutters v-show="selectedTab === 'tab1'">
      <v-col cols='12'>
        <v-card outlined tile v-resize="onResize" >
           <v-row align="center" class="px-2">
             <hr-basic-filter 
                  :records="rowNum" :buttons="button1"
                  @onsearch="onSearch" @onsave="onSave" 
                  :reports="report1" @onReport="onReport1"
                  :isProcess="isProcessing"
              ></hr-basic-filter>
            </v-row>

            <v-row align="center"  no-gutters>
              <v-col cols="12">
                <v-card outlined tile >
                  <hr-grid ref='idGrid'
                      :editable="true" :multiselect='true'
                      :gridfilter='true' :height="limitHeight"
                      :header="header1" @rownum="setRowNum" 
                      :filterDatas='filterDatas'
                      @openpopup="openGridDialog"
                  ></hr-grid>
                </v-card>
               </v-col>
             </v-row>
           </v-card>
        </v-col>
    </v-row>


    <v-row no-gutters v-show="selectedTab === 'tab2'">
      <v-col cols='12'>
        <v-card outlined tile v-resize="onResize" >
           <v-row align="center" class="px-2">
             <hr-basic-filter 
                  :records="rowNum2" :buttons="button2"
                  @onsearch="onSearch2" @onsave="onSave2" 
                  :isProcess="isProcessing" :reports="report2" @onReport="onReport2"
              ></hr-basic-filter>
            </v-row>

            <v-row align="center"  no-gutters>
              <v-col cols="12">
                <v-card outlined tile >
                  <hr-grid ref='idGrid2'
                      :editable="true" :multiselect='true'
                      :gridfilter='true' :height="limitHeight"
                      :header="header2" @rownum="setRowNum2" 
                  ></hr-grid>
                </v-card>
               </v-col>
             </v-row>
           </v-card>
        </v-col>
    </v-row>



     <cost-center-dialog  ref='costcenterdialog' :companyPK="selectedCompany" @returnData='callbackGridDialog'></cost-center-dialog>
  </v-container>  
</template> 






<script>
  import HRBasicGrid from '@/components/part/10/controls/hr_grid.vue';
  import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';

  import commonDialog from '@/components/dialog/CommonCodeDialog';
  import CostCenter from '@/components/dialog/CostCenterDialog';

  export default {
    layout: 'default',
    middleware: 'user',

    components: { 
      'hr-grid' :HRBasicGrid ,
      'hr-basic-filter' :HRBasicFilter ,
      'common-code-dialog' : commonDialog,
      'cost-center-dialog' : CostCenter
    },

    data: () => ({

      selectedTab:'tab1',

      button1:[ 'search','save'],
      button2:[ 'search','save'],

      employeeDialog: false,
      commonCodeDialog:false,

      relationList:[],//HR0024
      header1:[],
      rowNum:0,
      header2:[],
      rowNum2:0,
      selectedCompany:'',
      workingDataRow:'',
      parentCode:'',

      filterDatas:[],
      filterCommon:[],

      //tab1===========
      allowanceList:[],
      lstOrg:[],
      wgList:[],
      lstEmpStatus:[],
      lstResignType:[],
      lstEmpType:[],
      lstJobType:[],
      lstPosType:[],
      birthPlaceList:[],
      genderList:[],
      marriedList:[],
      placeIDList:[],
      nationList:[],
      eduList:[],
      ethnicList:[],
      religList:[],
      nativeCountryList:[],
      salPeriodList:[],
      salTypeList:[],
      payTypeList:[],
      moneyKindList:[],
      bankTypeList:[],
      bankBranchList:[],
      costgroupList:[],
      costkindList:[],
      probList:[],
      contractList:[],

      report1: [ ],
      report2: [ ],

      //TAB2============
      lstSocialPlace:[],
      lstHealthPlace:[],
      lstSocialBook:[],


      salary_security:'N'

    }),

    computed:
    {
      user: function()
      {
          return this.$store.getters["auth/user"];
      },
      limitHeight() { return this.windowHeight - 300 },
     
    },

    created() {
      this.selectedCompany = this.user.TCO_COMPANY_PK;
      
      this.createHeader();
    },


   
    methods: {
      
      async prepareCommonData(){
        this.lstOrg = await this._getOrgByUser(this.user.PK);
        this.wgList =  await this._getWorkGroup(this.selectedCompany);
        let TAC_ABPL_PK = await this._getCostCenter(this.user.TCO_COMPANY_PK, '','');

        let parentCodes = [
            "HR0019", "HR0024", "HR0022", "HR0004", "HR0017", "HR0010", "HR0008"
          , "HR0021", "HR0007", "HR0252", "HR0014", "HR0009", "HR0011", "HR0015"
          , "HR0016", "HR0021", "HR0030", "HR0056", "HR0023", "HR0040", "HR0020"

        ] ;

        let parentCodes2 = [
            "HR0116", "HR0092", "HR0093", "HR0002", "HR0001", "HR0013", "HR0012"
          , "HR0175"
        ] ;


        let listCommonCode = await this._getCommonCode2( parentCodes,  this.user.TCO_COMPANY_PK  );
        let listCommonCode2 = await this._getCommonCode2( parentCodes2,  this.user.TCO_COMPANY_PK  );


        this.allowanceList = listCommonCode[0];
        this.relationList = listCommonCode[1];
        this.lstEmpStatus = listCommonCode[2];
        this.lstResignType = listCommonCode[3];
        this.lstEmpType = listCommonCode[4];
        this.lstJobType = listCommonCode[5];
        this.lstPosType = listCommonCode[6];

        this.birthPlaceList = listCommonCode[7];
        this.genderList = listCommonCode[8];
        this.marriedList = listCommonCode[9];
        this.placeIDList = listCommonCode[10];
        this.nationList = listCommonCode[11];
        this.eduList = listCommonCode[12];
        this.ethnicList = listCommonCode[13];

        this.religList = listCommonCode[14];
        this.nativeCountryList =  listCommonCode[15];
        this.salPeriodList = listCommonCode[16];
        this.salTypeList = listCommonCode[17];
        this.payTypeList = listCommonCode[18];
        this.moneyKindList = listCommonCode[19];
        this.bankTypeList = listCommonCode[20];

        this.bankBranchList =listCommonCode2[0];
        this.costgroupList = listCommonCode2[1];
        this.costkindList = listCommonCode2[2];
        this.probList = listCommonCode2[3];
        this.contractList = listCommonCode2[4];
        //tab2 list:
        this.lstSocialPlace = listCommonCode2[5];
        this.lstHealthPlace = listCommonCode2[6];
        this.lstSocialBook = listCommonCode2[7];

        this.salary_security = await this._getSalarySecurity(this.user.PK);

        this.filterDatas=[
          {col: "TAC_ABPL_PK", datasource: TAC_ABPL_PK},
        ];

        this.report1 = await this._getReportList('1010020', 'EMPLOYEE', this.user.TCO_COMPANY_PK);
        this.report2 = await this._getReportList('1010020', 'INSURANCE', this.user.TCO_COMPANY_PK);

        console.log(this.report1);
       

      },

      async createHeader(){

        await this.prepareCommonData();

        let maritals = [
          { CODE: "N", NAME: this.$t("single")},
          { CODE: "Y", NAME: this.$t("married")},
          { CODE: "D", NAME: this.$t("divorced")},
        ]

        this.header1 = [
                { title: this.$t("tco_org_pk"     ) , field:"TCO_ORG_PK"       , editable: true  , type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.lstOrg}},
                { title: this.$t("thr_wg_pk"      ) , field:"THR_WG_PK"        , editable: true  , type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.wgList}},
                { title: this.$t("emp_id"         ) , field:"EMP_ID"           , editable: false  , type: ""},
                { title: this.$t("id_num"         ) , field:"ID_NUM"           , editable: true  , type: ""},
                { title: this.$t("full_name"      ) , field:"FULL_NAME"        , editable: true  , type: ""},
                { title: this.$t("join_dt"        ) , field:"JOIN_DT"          , editable: false  , type: "date",format: this.curLang.DATE_FORMAT },
                { title: this.$t("status"         ) , field:"STATUS"           , editable: false , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.lstEmpStatus}},
                { title: this.$t("left_dt"        ) , field:"LEFT_DT"          , editable: false  , type: "date",format: this.curLang.DATE_FORMAT },
                { title: this.$t("resign_type"    ) , field:"RESIGN_TYPE"      , editable: false  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.lstResignType}},
                { title: this.$t("employee_type"  ) , field:"EMPLOYEE_TYPE"    , editable: true  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.lstEmpType}},
                { title: this.$t("job_type"       ) , field:"JOB_TYPE"         , editable: true  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.lstJobType}},
                { title: this.$t("pos_type"       ) , field:"POS_TYPE"         , editable: true  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.lstPosType}},
                { title: this.$t("permanent_addr" ) , field:"PERMANENT_ADDR"   , editable: true  , type: ""},
                { title: this.$t("present_addr"   ) , field:"PRESENT_ADDR"     , editable: true  , type: ""},
                { title: this.$t("nation"         ) , field:"NATION"           , editable: true  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.nationList}},
                { title: this.$t("tel"            ) , field:"TEL"              , editable: true  , type: ""},
                { title: this.$t("email"          ) , field:"EMAIL"            , editable: true  , type: ""},
                { title: this.$t("birth_dt"       ) , field:"BIRTH_DT"         , editable: true  , type: "date",format: this.curLang.DATE_FORMAT },
                { title: this.$t("place_birth"    ) , field:"PLACE_BIRTH"      , editable: true  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.birthPlaceList}},
                { title: this.$t("married_yn"     ) , field:"MARRIED_YN"       , editable: true  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: maritals}},
                { title: this.$t("person_id"      ) , field:"PERSON_ID"        , editable: true  , type: ""},
                { title: this.$t("issue_dt"       ) , field:"ISSUE_DT"         , editable: true  , type: "date",format: this.curLang.DATE_FORMAT },
                { title: this.$t("place_per_id"   ) , field:"PLACE_PER_ID"     , editable: true  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.placeIDList}},
                { title: this.$t("native_country" ) , field:"NATIVE_COUNTRY"   , editable: true  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.nativeCountryList}},
                { title: this.$t("edu_type"       ) , field:"EDU_TYPE"         , editable: true  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.eduList}},
                //{ title: this.$t("ethnic_type"    ) , field:"ETHNIC_TYPE"      , editable: true  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.ethnicList}},
                { title: this.$t("relig_type"     ) , field:"RELIG_TYPE"       , editable: true  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.religList}},
                { title: this.$t("pass_port_no"   ) , field:"PASS_PORT_NO"     , editable: true  , type: ""},
                { title: this.$t("pass_port_dt"   ) , field:"PASS_PORT_DT"     , editable: true  , type: "date",format: this.curLang.DATE_FORMAT},
                { title: this.$t("prob_type"      ) , field:"PROB_TYPE"        , editable: false , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.probList}},
                { title: this.$t("begin_probation") , field:"BEGIN_PROBATION"  , editable: false , type: "date",format: this.curLang.DATE_FORMAT },
                { title: this.$t("end_probation"  ) , field:"END_PROBATION"    , editable: false , type: "date",format: this.curLang.DATE_FORMAT },
                { title: this.$t("contract_type"  ) , field:"CONTRACT_TYPE"    , editable: false , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.contractList}},
                { title: this.$t("contract_no"    ) , field:"CONTRACT_NO"      , editable: false , type: ""},
                { title: this.$t("begin_contract" ) , field:"BEGIN_CONTRACT"   , editable: false , type: "date",format: this.curLang.DATE_FORMAT },
                { title: this.$t("end_contract"   ) , field:"END_CONTRACT"     , editable: false , type: "date",format: this.curLang.DATE_FORMAT },
                { title: this.$t("pay_type"       ) , field:"PAY_TYPE"         , editable: true  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.payTypeList}},
                { title: this.$t("bank_type"      ) , field:"BANK_TYPE"        , editable: true  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.bankTypeList}},
                { title: this.$t("bank_branch"    ) , field:"BANK_BRANCH"      , editable: true  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.bankBranchList}},
                { title: this.$t("account"        ) , field:"ACCOUNT"          , editable: true  , type: ""},
                { title: this.$t("cost_group"     ) , field:"COST_GROUP"       , editable: true  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.costgroupList}},
                { title: this.$t("cost_kind"      ) , field:"COST_KIND"        , editable: true  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.costkindList}},
                { title: this.$t("tac_abpl_pk"    ) , field:"TAC_ABPL_PK"      , editable: true  , type: "popup"},
                { title: this.$t("union_yn"       ) , field:"UNION_YN"         , editable: true  , type: "boolean"},
                { title: this.$t("union_date"     ) , field:"UNION_DATE"       , editable: true  , type: "date",format: this.curLang.DATE_FORMAT },
                //{ title: this.$t("pit_tax_no"     ) , field:"PIT_TAX_NO"       , editable: true  , type: ""},
                { title: this.$t("remark"         ) , field:"REMARK"           , editable: true  , type: ""}

              ];

              

        if(this.salary_security === "Y"){
          this.header1.push( { title: this.$t("salary_yn"  )          , type: "boolean", field:"SALARY_YN" , editable:"true" });
          this.header1.push( { title: this.$t("ot_yn"      )          , type: "boolean", field:"OT_YN"     , editable:"true" });
          this.header1.push( { title: this.$t("sal_period" )          , field:"SAL_PERIOD"          , editable:"true"  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.salPeriodList}});
          this.header1.push( { title: this.$t("salary_type")          , field:"SALARY_TYPE"         , editable:"true"  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.salTypeList}});
          this.header1.push( { title: this.$t("pro_sal"    ) , type: "", field:"PRO_SAL"          , editable:"false", format:"###,###,###.##" });
          this.header1.push( { title: this.$t("basic_sal"  )       , type: "", field:"BASIC_SAL"          , editable:"false",  format:"###,###,###.##"  });


          this.allowanceList.forEach( (x, idx) => {
            if( x.NUM1 === '1' )
            {
              this.header1.push( { title: x.NAME  ,  field: "ALLOW_AMT"+ (x.CODE.replace("A","")),  type: "", editable: false, format:"###,###,###.##"} );
            }
          });
        }





        this.header2 = [
                { title: this.$t("tco_org_pk"     ), field:"TCO_ORG_PK"       , editable: false  , type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.lstOrg}},
                { title: this.$t("thr_wg_pk"      ), field:"THR_WG_PK"        , editable: false  , type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.wgList}},
                { title: this.$t("emp_id"         ), field:"EMP_ID"           , editable: false  , type: ""},
                { title: this.$t("full_name"      ), field:"FULL_NAME"        , editable: false  , type: ""},
                { title: this.$t("join_dt"        ), field:"JOIN_DT"          , editable: false  , type: "date", alignment:"right" },
                { title: this.$t("social_yn"      ), field:  "SOCIAL_YN"      , editable: true  ,  type: "boolean" },
                //{ title: this.$t("social_no_old"  ), field:  "SOCIAL_NO_OLD"  , editable: true  ,  type: "" },
                { title: this.$t("social_no"      ), field:  "SOCIAL_NO"      , editable: true  ,  type: "" },
                { title: this.$t("social_dt"      ), field:  "SOCIAL_DT"      , editable: true  ,  type: "month", alignment:"right" },
                { title: this.$t("social_place"   ), field:  "SOCIAL_PLACE"   , editable: true  ,  type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.lstSocialPlace}},
                { title: this.$t("health_yn"      ), field:  "HEALTH_YN"      , editable: true  ,  type: "boolean" },
                { title: this.$t("health_no"      ), field:  "HEALTH_NO"      , editable: true  ,  type: "" },
                { title: this.$t("health_dt"      ), field:  "HEALTH_DT"      , editable: true  ,  type: "month", alignment:"right" },
                { title: this.$t("health_place"   ), field:  "HEALTH_PLACE"   , editable: true  ,  type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.lstHealthPlace}},
                { title: this.$t("unemp_yn"       ), field:  "UNEMP_YN"       , editable: true  ,  type: "boolean" },
                { title: this.$t("unemp_dt"       ), field:  "UNEMP_DT"       , editable: true  ,  type: "month", alignment:"right" },
                { title: this.$t("social_book"    ), field:  "SOCIAL_BOOK"    , editable: true  ,  type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.lstSocialBook}}

                
                
        ];

        if(this.salary_security === "Y"){
          this.header2.push({ title: this.$t("insurance_sal"  ), field:  "INSURANCE_SAL"  , editable: true  ,  type: "" });
        }

        this.header2.push({ title: this.$t("book_submit_dt" ), field:  "BOOK_SUBMIT_DT" , editable: true  ,  type: "date", alignment:"right"});
        this.header2.push({ title: this.$t("book_return_dt" ), field:  "BOOK_RETURN_DT" , editable: true  ,  type: "date", alignment:"right" });
        this.header2.push({ title: this.$t("month_ins"      ), field:  "MONTH_INS"      , editable: true  ,  type: "" });
        this.header2.push({ title: this.$t("note_ins_01"    ), field:  "NOTE_INS_01"    , editable: true  ,  type: "" });
        this.header2.push({ title: this.$t("note_ins_02"    ), field:  "NOTE_INS_02"    , editable: true  ,  type: "" });

      },



      //================================TAB MANAGER==================================
      //=============================================================================
      async onSearch(p_search) {
        let pa = p_search;
        const dso = {
          type: 'grid',
          selpro: 'hr_sel_1010020_grid_manage',
          para: pa
        }

        this.$refs.idGrid.onSearch(dso);
      },


      openGridDialog(data){

        this.workingDataRow = data;
        if(this.workingDataRow.column.dataField ==='TAC_ABPL_PK')
        {
          this.$refs.costcenterdialog.dialogIsShow = true;
        }
      },

      callbackGridDialog(data){
        this.$refs.idGrid.changeValue(data === null || data === undefined ? '' : data.PK, this.workingDataRow.column.dataField, this.workingDataRow.data.PK, true);
      },

     


      async onSave(p_search) {
        let pa = p_search;

        const dso = {
          type: 'grid',
          selpro: 'hr_sel_1010020_grid_manage',
          updpro: 'hr_upd_1010020_grid_manage',
          para: pa,
          elname:[
            "_rowstatus", "PK", "TCO_ORG_PK", "THR_WG_PK", "ID_NUM", "FULL_NAME", "JOIN_DT", "LEFT_DT", "RESIGN_TYPE", 
            "EMPLOYEE_TYPE", "JOB_TYPE", "POS_TYPE", "PERMANENT_ADDR", "PRESENT_ADDR", "NATION", "TEL", "EMAIL", "BIRTH_DT", 
            "PLACE_BIRTH", "MARRIED_YN", "PERSON_ID", "ISSUE_DT", "PLACE_PER_ID", "NATIVE_COUNTRY ", "EDU_TYPE", "ETHNIC_TYPE", "RELIG_TYPE", 
            "PASS_PORT_NO", "PASS_PORT_DT", "PAY_TYPE", "BANK_TYPE", "BANK_BRANCH", "ACCOUNT", "COST_GROUP", "COST_KIND", "TAC_ABPL_PK", "UNION_YN", "UNION_DATE", 
            "PIT_TAX_NO", "REMARK", "SALARY_YN", "OT_YN", "SAL_PERIOD", "SALARY_TYPE"
          ],
          requirecol:[
            'FULL_NAME'
          ]
        }

        this.$refs.idGrid.onSave(dso);

      },

      setRowNum(value){
        this.rowNum = value;
      },

      //=============================================================================
      //=============================================================================


      //================================TAB INSURANCE================================
      //=============================================================================

      async onSearch2(p_search) {

        let pa = p_search;
        const dso = {
          type: 'grid',
          selpro: 'hr_sel_1010020_grid_insurance',
          para: pa
        }

        this.$refs.idGrid2.onSearch(dso);
      },

      async onSave2(p_search) {
        let pa = p_search;

        const dso = {
          type: 'grid',
          selpro: 'hr_sel_1010020_grid_insurance',
          updpro: 'hr_upd_1010020_grid_insurance',
          para: pa,
          elname:[
            "_rowstatus", "PK", "SOCIAL_YN", "SOCIAL_NO_OLD", "SOCIAL_NO", "SOCIAL_DT", "SOCIAL_PLACE", 
            "HEALTH_YN", "HEALTH_NO", "HEALTH_DT", "HEALTH_PLACE", "UNEMP_YN", "UNEMP_DT", 
            "SOCIAL_BOOK", "INSURANCE_SAL", "BOOK_SUBMIT_DT", "BOOK_RETURN_DT", "MONTH_INS", "NOTE_INS_01", "NOTE_INS_02"
          ]
        }

        this.$refs.idGrid2.onSave(dso);

      },


      setRowNum2(value){
        this.rowNum2 = value;
      },
      //=============================================================================
      //=============================================================================

          //REPORT

      //=============================================================================
      //=============================================================================






      async onReport1(report_no, p_search) {
        let p_param = [...p_search];
        p_param.push(this.salary_security);


        let reportInfo = this.report1.find(x => x.CODE === report_no);

        let report_path = reportInfo.REPORT_PATH;
        let report_name = reportInfo.NAME+".xlsx";
        let startSalCol = 12;
        let reportHeader = {};
        let hiddenCols = [];
        let excel = [];
        
        reportHeader={
          H1:  this.$t("no"), H2:  this.$t("organization"), H3:  this.$t("work_group"), H4: this.$t("emp_id"), H5: this.$t("old_id"),
          H6:  this.$t("full_name"), H7:  this.$t("photo"), H8:  this.$t("id_num"), H9: this.$t("join_dt"), H10: this.$t("employee_type"),
          H11: this.$t("project"), H12: this.$t("pro_sal"), H13: this.$t("basic_sal"),
          H34:  this.$t("birth_dt"), H35:  this.$t("place_birth"), H36:  this.$t("job_type"), H37: this.$t("pos_type"),
          USER_NAME: this.user.USER_NAME
        };
  

        switch(report_no) { 
          case "01": {
            if(this.salary_security === "Y"){

              for(let i = 1; i <= 20; i++) {

                let allowIdx = this.allowanceList.findIndex( x =>  Number(x.CODE.replace("A","")) == i);
                if(allowIdx >= 0) {
                  let allow = this.allowanceList[allowIdx];

                  if( allow.NUM1 === "1" ) {
                    reportHeader["H"+(startSalCol + 1 + Number((allow.CODE.replace("A","") ) ) ) ] = allow.NAME;
                  } else {
                    hiddenCols.push( (startSalCol + 1) + i); //(startSalCol + 1): 2 column salary
                  }

                } else {
                  hiddenCols.push( (startSalCol + 1) + i); //(startSalCol + 1): 2 column salary
                }
              }
            } else {
              hiddenCols = Array.from(Array(34), (_,x) => (x >= 12 && x <=33) ? x : null ).filter( x => x!=null);
            }


            excel = [
              {
                sheet: 1,
                insertRange: [
                  { range: "A2:AK5", data: reportHeader },//header
                ],
                insertRows: [
                  {   
                    sequence: "continue",
                    startRow: 6, proc: "hr_rpt_1010020_summary", params: [...p_param], imageColumns: ["BASE64"], dateColumns: [ "JOIN_DT", "BIRTH_DT" ] , stringColumns: [ "EMP_ID", "ID_NUM","OLD_ID" ],
                  }
                ],
                hideColumns: hiddenCols
              },
            ];

            break;
          }


          case "02": {
            
            startSalCol = 14;

            if(this.salary_security === "Y"){
              for(let i = 1; i <= 20; i++) {

                let allowIdx = this.allowanceList.findIndex( x =>  Number(x.CODE.replace("A","")) == i);
                if(allowIdx >= 0) {
                  let allow = this.allowanceList[allowIdx];

                  if( allow.NUM1 === "1" ) {
                    reportHeader["ALLOW_"+allow.CODE.replace("A","") ] = allow.NAME;
                  } else {
                    hiddenCols.push( (startSalCol + 1) + i); //(startSalCol + 1): 2 column salary
                  }

                } else {
                  hiddenCols.push( (startSalCol + 1) + i); //(startSalCol + 1): 2 column salary
                }
              }
            } else {
              report_path = "report/10/10/standard/1010020_detail_no_sal.xlsx"; 
              hiddenCols = Array.from(Array(67), (_,x) => (x >= 49 && x <=66) ? x : null ).filter( x => x!=null);
            }

            excel = [
              {
                sheet: 1,
                insertRange: [
                  { range: "A2:BN6", data: reportHeader },//header
                ],
                insertRows: [
                  {   
                    sequence: "continue",
                    startRow: 7, proc: "hr_rpt_1010020_detail", params: [...p_param], imageColumns: ["BASE64"], dateColumns: [ "JOIN_DT", "BIRTH_DT", "LEFT_DT", "BEGIN_PROBATION", "END_PROBATION", "BEGIN_CONTRACT", "END_CONTRACT" ] , stringColumns: [ "EMP_ID", "ID_NUM","OLD_ID","PERSON_ID", "ACCOUNT" ],
                  }
                ],
                hideColumns: hiddenCols
              },
            ];
            break;
          } 


          default: report_path=""; break;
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

      },


      async onReport2(report_no, p_search) {
        let p_param = [...p_search];

        let reportInfo = this.report2.find(x => x.CODE === report_no);


        let report_path = reportInfo.REPORT_PATH;
        let startSalCol = 12;
        let reportHeader = {};
        let hiddenCols = [];
        let excel = [];

        let report_name = reportInfo.NAME+".xlsx";

        reportHeader={
          USER_NAME: this.user.USER_NAME
        };


        switch(report_no) { 
          case "01": {
            excel = [
              {
                sheet: 1,
                insertRange: [
                  { range: "A2:X4", data: reportHeader },//header
                ],
                insertRows: [
                  {   
                    sequence: "continue",
                    startRow: 6, proc: "hr_rpt_1010020_insurance", params: [...p_param],  dateColumns: [ "JOIN_DT", "LEFT_DT", "SUBMIT_BOOK_DT", "RETURN_BOOK_DT" ] , stringColumns: [ "EMP_ID", "ID_NUM","OLD_ID" ],
                  }
                ],
              },
            ];

            break;
          }

          default: report_path=""; break;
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

        const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel),_db2:this.SECOND_DB_YN  } }  );
        if(res && res.size > 0){
          this._ExcelSaveAs(res, report_name); 
        } else {
          this.showNotification( "danger", this.$t("fail_to_export_report"), "", 4000 );
        }

        this.isProcessing = false;

      },









    } 


  }
</script>
