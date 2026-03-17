<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize" >
    <BaseTabs>
      <BaseTab :name="$t('labour_contract')" >
        <hr-basic-filter ref="filter" :buttons='button1' :isProcess="isProcessing"
            @onsearch="onSearch" @onsave="onSave" @ondelete="onDelete"
             @onReport2="onReport1" 
             @orgchanged="orgchanged" @bizchanged="bizchanged"
             :menu_cd="'1011030'" :tab_id="'CONTRACT'"
          ></hr-basic-filter>
        
        <v-row no-gutters class="px-2 py-0 pt-2" justify="center" align="center">
          <v-col cols="12" lg="3" class="px-1 py-1">
            <BaseSelect outlined  item-value="CODE" item-text="NAME" :label="$t('contract_type')" :lstData="contractTypeList" v-model="selectedContractType"></BaseSelect>
          </v-col>
          <v-col cols="12" lg="3" class="px-0 py-0">
            <v-row no-gutters>
              <v-col cols="12" md="6"  class="px-1 py-1">
                <BaseDatePicker null v-model="selectedFromDate" outlined  :label="$t('end_contract_from')"  class="px-0"></BaseDatePicker>
              </v-col>
              <v-col cols="12" md="6"  class="px-1 py-1">
                <BaseDatePicker null v-model="selectedToDate" outlined  :label="$t('end_contract_to')"  class="px-0"></BaseDatePicker>
              </v-col>
            </v-row>
          </v-col>
          <v-col cols="12" lg="3" class="px-0 py-0">
            <v-row no-gutters justify="start" align="center">
              <v-col cols="12" md="5" class="px-1 py-1">
                <BaseSelect outlined item-value="CODE" item-text="NAME" :label="$t('set_data')" :lstData="setColumnList" v-model="selectedSetColumn"></BaseSelect>
              </v-col>
              <!-- SET VALUE TEXT-->
              <v-col cols="12" md="6" class="px-1 py-1" v-if="selectedSetColumn==='CONTRACT_TYPE'" >
                <BaseSelect outlined item-value="CODE" item-text="NAME" :label="$t('set_data')" :lstData="contractTypeGrid" v-model="setColumnValue"></BaseSelect>
              </v-col>

              <v-col cols="12" md="1" class="px-1 py-1" v-else >
                <BaseCheckbox v-model="setColumnValue"  true-value="Y" false-value="N" />
              </v-col>

              <v-col cols="12" md="1" class="px-1 py-1" >
                <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')"      @onclick="onSet" v-bind:disabled.sync="isProcessing" />
              </v-col>
            </v-row>
          </v-col>
          <v-col cols="12" lg="3" class="px-1 py-1">
            <v-row no-gutters>
              <v-spacer></v-spacer>
              <BaseButton btn_type="default" icon_type="approve" :btn_text="$t('approve')" @onclick="onApprove"/> 
            </v-row>
          </v-col>
        </v-row>

        <BaseGridView :headertype="1" ref='idGrid'
            :editable="true"  :height="limitHeight"
            :header="header1" 
            :id="'idGrid'"  :menu_cd="'1011030'"  :tco_company_pk="dataOrgCompany" allow-cookie
            
          ></BaseGridView>
      </BaseTab>
      <BaseTab :name="$t('appendix')" :eager="false">
        <hr-basic-filter  :buttons='button2' :isProcess="isProcessing"
            @onsearch="onSearch2" @onsave="onSave2" @ondelete="onDelete2"
            @orgchanged="orgchanged2"  @bizchanged="bizchanged2"
            @onReport2="onReport2" 
            :menu_cd="'1011030'" :tab_id="'APPENDIX'"
          ></hr-basic-filter>

        <v-row no-gutters class="px-2 py-0" justify="center" align="center">
            <v-col cols="12" lg="3">
            <v-row no-gutters>
              <v-col cols="12" lg="6" class="px-1 py-1">
                <BaseSelect outlined item-value="CODE" item-text="NAME" :label="$t('have_appendix')" :lstData="ynList" v-model="selectedYN2"></BaseSelect>
              </v-col>
              <v-col cols="12" lg="6" class="px-1 py-1">
                <BaseSelect outlined item-value="CODE" item-text="NAME" :label="$t('contract_type')" :lstData="contractTypeList2" v-model="selectedContractType2"></BaseSelect>
              </v-col>
            </v-row>
          </v-col>
          <v-col cols="12" lg="3" class="px-0 py-0">
            <v-row no-gutters>
              <v-col cols="12" md="6"  class="px-1 py-1">
                <BaseDatePicker null v-model="selectedFromDate2" outlined  :label="$t('end_contract_from')"  class="px-0"></BaseDatePicker>
              </v-col>
              <v-col cols="12" md="6"  class="px-1 py-1">
                <BaseDatePicker null v-model="selectedToDate2" outlined  :label="$t('end_contract_to')"  class="px-0"></BaseDatePicker>
              </v-col>
            </v-row>
          </v-col>
          <v-col cols="12" lg="3" class="px-0 py-0">
            <v-row no-gutters justify="center" align="center">
              <v-col cols="12" md="5" class="px-1 py-1">
                <BaseSelect outlined item-value="CODE" item-text="NAME" :label="$t('set_data')" :lstData="setColumnList2" v-model="selectedSetColumn2"></BaseSelect>
              </v-col>
              <!-- SET VALUE TEXT-->
              <v-col cols="12" md="6" class="px-1 py-1" v-if="selectedSetColumn2==='SIGNATURE_DT'" >
                <BaseDatePicker null v-model="setColumnValue2" outlined  :label="$t('signature_dt')"  class="px-0"></BaseDatePicker>
              </v-col>

              <v-col cols="12" md="6" class="px-1 py-1" v-else >
                <BaseCheckbox v-model="setColumnValue2"  true-value="Y" false-value="N" />
              </v-col>

              <v-col cols="12" md="1" class="px-1 py-1">
                <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')"      @onclick="onSet2" v-bind:disabled.sync="isProcessing" />
              </v-col>
            </v-row>
          </v-col>
          <v-col cols="12" lg="3" class="px-1 py-1">
            <v-row no-gutters>
              <v-spacer></v-spacer>
              <BaseButton btn_type="default" icon_type="approve" :btn_text="$t('approve')" @onclick="onApprove2"/> 
            </v-row>
          </v-col>
        </v-row>

        <BaseGridView :headertype="1" ref='idGrid2'
            :editable="true"  :height="limitHeight"
            :header="header2" 
            :id="'idGrid2'"  :menu_cd="'1011030'"  :tco_company_pk="dataOrgCompany2" allow-cookie
          ></BaseGridView>
      </BaseTab>


      <BaseTab :name="$t('contract_history')" >
        <hr-basic-filter  :buttons='["search"]' :isProcess="isProcessing"
            @onsearch="onSearch3" 
            @orgchanged="orgchanged3" @bizchanged="bizchanged3"
            @onReport2="onReport3" 
            :menu_cd="'1011030'" :tab_id="'CONTRACT_HIS'"
          ></hr-basic-filter>
        
        <v-row no-gutters class="px-2 py-0" justify="center" align="center">
          <v-col cols="12" lg="3" class="px-1 py-1">
            <BaseSelect outlined  item-value="CODE" item-text="NAME" :label="$t('contract_type')" :lstData="contractTypeList3" v-model="selectedContractType3"></BaseSelect>
          </v-col>
          <v-col cols="12" lg="3" class="px-0 py-0">
            <v-row no-gutters>
              <v-col cols="12" md="6"  class="px-1 py-1">
                <BaseDatePicker null v-model="selectedFromDate3" outlined  :label="$t('end_contract_from')"  class="px-0"></BaseDatePicker>
              </v-col>
              <v-col cols="12" md="6"  class="px-1 py-1">
                <BaseDatePicker null v-model="selectedToDate3" outlined  :label="$t('end_contract_to')"  class="px-0"></BaseDatePicker>
              </v-col>
            </v-row>
          </v-col>
          <v-col cols="12" lg="3" class="px-0 py-0">
            
          </v-col>
          <v-col cols="12" lg="3" class="px-1 py-1">
            
          </v-col>
        </v-row>

        <BaseGridView :headertype="1" ref='idGrid3'
            :editable="false"  :height="limitHeight"
            :header="header3" 
            :id="'idGrid3'"  :menu_cd="'1011030'"  :tco_company_pk="dataOrgCompany3" allow-cookie
          ></BaseGridView>
      </BaseTab>


      <BaseTab :name="$t('appendix_his')" :eager="false">
        <hr-basic-filter  :buttons='["search"]' :isProcess="isProcessing"
            @onsearch="onSearch4"
            @orgchanged="orgchanged4"  @bizchanged="bizchanged4"
            @onReport2="onReport4" 
            :menu_cd="'1011030'" :tab_id="'APPENDIX_HIS'"
          ></hr-basic-filter>

        <v-row no-gutters class="px-2 py-0"  >
          <v-col cols="12" lg="3" class="px-1 py-1"  v-show="false">
            <BaseSelect outlined item-value="CODE" item-text="NAME" :label="$t('have_appendix')" :lstData="ynList" v-model="selectedYN4"></BaseSelect>
          </v-col>
          <v-col cols="12" lg="3" class="px-1 py-1">
            <BaseSelect outlined item-value="CODE" item-text="NAME" :label="$t('contract_type')" :lstData="contractTypeList4" v-model="selectedContractType4"></BaseSelect>
          </v-col>
          <v-col cols="12" lg="3" class="px-0 py-0">
            <v-row no-gutters>
              <v-col cols="12" md="6"  class="px-1 py-1">
                <BaseDatePicker null v-model="selectedFromDate4" outlined  :label="$t('end_contract_from')"  class="px-0"></BaseDatePicker>
              </v-col>
              <v-col cols="12" md="6"  class="px-1 py-1">
                <BaseDatePicker null v-model="selectedToDate4" outlined  :label="$t('end_contract_to')"  class="px-0"></BaseDatePicker>
              </v-col>
            </v-row>
          </v-col>
          <v-col cols="12" lg="3" class="px-0 py-0">
            
          </v-col>
          
        </v-row>

        <BaseGridView :headertype="1" ref='idGrid4'
            :editable="false"  :height="limitHeight"
            :header="header4" 
            :id="'idGrid4'"  :menu_cd="'1011030'"  :tco_company_pk="dataOrgCompany4" allow-cookie
          ></BaseGridView>
      </BaseTab>


      <BaseTab :name="$t('preparation')" :eager="false">
        <hr-basic-filter  :buttons='["search"]' :isProcess="isProcessing"
            @onsearch="onSearch5"
            @orgchanged="orgchanged5"  @bizchanged="bizchanged5"
            @onReport2="onReport5" 
            :menu_cd="'1011030'" :tab_id="'PREPARATION'"
          ></hr-basic-filter>

        <v-row no-gutters class="px-2 py-0 pt-2" align="center" >
          <v-col cols="12" lg="3" class="px-1 py-1"  >
            <span class="red--text text-h6"> {{$t("period_of_signing_labour_contract")}} </span>
          </v-col>
          <v-col cols="12" lg="3" class="px-1 py-1">
            <BaseSelect outlined item-value="CODE" item-text="NAME" :label="$t('current_contract')" :lstData="contractTypeList5" v-model="selectedContractType5"></BaseSelect>
          </v-col>
          <v-col cols="12" lg="3" class="px-0 py-0">
            <v-row no-gutters>
              <v-col cols="12" md="6"  class="px-1 py-1">
                <BaseDatePicker null v-model="selectedFromDate5" outlined  :label="$t('from_dt')"  class="px-0"></BaseDatePicker>
              </v-col>
              <v-col cols="12" md="6"  class="px-1 py-1">
                <BaseDatePicker null v-model="selectedToDate5" outlined  :label="$t('to_dt')"  class="px-0"></BaseDatePicker>
              </v-col>
            </v-row>
          </v-col>
          <v-col cols="12" lg="3" class="px-0 py-0">
           
          </v-col>
          
        </v-row>

        <BaseGridView :headertype="1" ref='idGrid5'
            :editable="false"  :height="limitHeight"
            :header="header5" 
            :id="'idGrid5'"  :menu_cd="'1011030'"  :tco_company_pk="dataOrgCompany5" allow-cookie
          ></BaseGridView>
      </BaseTab>

    </BaseTabs>

    <input type="textbox" id="txtLabourPK" v-show="false" />
    <button id="btnPrintLabour" v-show="false" @click="printLabourApprove">print</button>
        <input type="textbox" id="txtLabourPK2" v-show="false" />
    <button id="btnPrintLabour2" v-show="false" @click="printLabourApprove2">print</button>
</v-container>  
</template> 






<script>

  
  import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';
  export default {
    layout: 'default',
    middleware: 'user',

    components: { 
      'hr-basic-filter' :HRBasicFilter ,
    },

    data: () => ({
      dataOrgCompany:null,
      dataOrgCompany2:null,
      dataOrgCompany3:null,
      dataOrgCompany4:null,
      dataOrgCompany5:null,
      selectedBizPLace:[],
      selectedBizPLace2:[],
      selectedBizPLace3:[],
      selectedBizPLace4:[],
      selectedBizPLace5:[],

      selectedFromDate: null,
      selectedToDate: null,
      selectedFromDate2: null,
      selectedToDate2: null,
      selectedFromDate3: null,
      selectedToDate3: null,
      selectedFromDate4: null,
      selectedToDate4: null,
      selectedFromDate5: null,
      selectedToDate5: null,

      salaryStandard: [], // HR0006
      salaryStandard2: [], // HR0006
      salaryStandard3: [], // HR0006
      salaryStandard4: [], // HR0006
      salaryStandard5: [], // HR0006
      allowanceList: [], // HR0019
      allowanceList2: [], // HR0019
      allowanceList3: [], // HR0019
      allowanceList4: [], // HR0019
      allowanceList5: [], // HR0019
      allow2Level: 'N',
      allow2Level2: 'N',
      allow2Level3: 'N',
      allow2Level4: 'N',
      allow2Level5: 'N',

      contractTypeList:[], //HR0001
      contractTypeList2:[], //HR0001
      contractTypeList3:[], //HR0001
      contractTypeList4:[], //HR0001
      contractTypeList5:[], //HR0001
      contractTypeGrid:[], //HR0001
      contractTypeGrid2:[], //HR0001
      contractTypeGrid3:[], //HR0001
      contractTypeGrid4:[], //HR0001
      contractTypeGrid5:[], //HR0001
      probationTypeGrid:[] , //HR0002
      probationTypeGrid2:[] , //HR0002
      probationTypeGrid3:[] , //HR0002
      probationTypeGrid4:[] , //HR0002
      probationTypeGrid5:[] , //HR0002
      selectedContractType:'ALL',
      selectedContractType2:'ALL',
      selectedContractType3:'ALL',
      selectedContractType4:'ALL',
      selectedContractType5:null,
      link: null,
      selectedSetColumn:'CONTRACT_TYPE',
      setColumnValue:'',

      selectedSetColumn2:'CREATE_NEW',
      setColumnValue2:'',
      selectedYN2:'ALL',
      selectedYN4:'Y',

      header1:[],
      header2:[],
      header3:[],
      header4:[],
      header5:[],
      button1:[ 'search','save','delete'],
      button2:[ 'search','save','delete'],

      report2: [ ],
      report3: [ ],
      report4: [ ],
      report5: [ ],

      reportList:[ ],

      dsoLabourContract:{
        type: 'grid',
        selpro: 'hr_sel_1011030_labour_contract',
        updpro: 'hr_upd_1011030_labour_contract',
        elname:[
          "_rowstatus", 'PK', "THR_EMP_PK", "EMP_ID", "JOIN_DT", "CREATE_NEW", "PROB_TYPE", "OLD_CONTRACT_TYPE", "CONTRACT_TYPE",
          "BEGIN_PROBATION", "END_PROBATION", "BEGIN_CONTRACT", "END_CONTRACT", "GET_SALARY", "BASIC_SAL", 
          "ALLOW_AMT1", "ALLOW_AMT2", "ALLOW_AMT3", "ALLOW_AMT4", "ALLOW_AMT5", "ALLOW_AMT6", "ALLOW_AMT7", "ALLOW_AMT8", "ALLOW_AMT9", "ALLOW_AMT10",
          "ALLOW_AMT11", "ALLOW_AMT12", "ALLOW_AMT13", "ALLOW_AMT14", "ALLOW_AMT15", "ALLOW_AMT16", "ALLOW_AMT17", "ALLOW_AMT18", "ALLOW_AMT19","ALLOW_AMT20",
          "CONTRACT_TIMES", "NOTE", "APPROVED_YN"
        ]
      },
      dsoLabourNoCache:{
        type: 'grid',
        selpro: 'hr_sel_1011030_labour_contract',
       
      },

      dsoAppendix: {
        type: 'grid',
        selpro: 'hr_sel_1011030_appdx_contract',
        updpro: 'hr_upd_1011030_appdx_contract',
        elname:[
          "_rowstatus",  "THR_EMP_PK", "EMP_ID", "THR_LABOUR_CONTRACT_PK",  "APPENDIX_TIMES", "CONTRACT_NO", "CONTRACT_TYPE", 
          "APPENDIX_NO", "CREATE_NEW", "SIGNATURE_DT", "GET_SALARY", "GET_CONTRACT_DT", "BASIC_SAL",
          "ALLOW_AMT1", "ALLOW_AMT2", "ALLOW_AMT3", "ALLOW_AMT4", "ALLOW_AMT5", "ALLOW_AMT6", "ALLOW_AMT7", "ALLOW_AMT8", "ALLOW_AMT9", "ALLOW_AMT10",
          "ALLOW_AMT11", "ALLOW_AMT12", "ALLOW_AMT13", "ALLOW_AMT14", "ALLOW_AMT15", "ALLOW_AMT16", "ALLOW_AMT17", "ALLOW_AMT18", "ALLOW_AMT19","ALLOW_AMT20"
        ]
      },

      dsoLabourContractHis:{
        type: 'grid',
        selpro: 'hr_sel_1011030_labour_his',
      },

      dsoAppendixHis: {
        type: 'grid',
        selpro: 'hr_sel_1011030_appdx_his',
      },

      dsoPreparation: {
        type: 'grid',
        selpro: 'hr_sel_1011030_preparation',
      },

      reportjs:null
    }),

    watch:{
      selectedSetColumn(value){
        if(value)
        {
           this.setColumnValue="";
        }
      },

      selectedSetColumn2(value){
        if(value)
        {
           this.setColumnValue2="";
        }
      }
    },

    created() {
      //this.dataOrgCompany = this.user.TCO_COMPANY_PK;
       
      //this.createHeader();
      
      this.reportjs = require("./js/1011030.js");
      if(!!this.reportjs) {
          Object.assign(this, this.reportjs.default);
      }
    },

    computed:
    {
      user: function()
      {
        return this.$store.getters["auth/user"];
      },
      limitHeight() { return this.windowHeight - 330 },
      ynList(){
        return [  
           { CODE: 'Y', NAME: this.$t('have_appendix') },
           { CODE: 'N', NAME: this.$t('not_yet') },
           { CODE: 'ALL', NAME: this.$t('select_all') },
        ]
      },
      setColumnList(){
        return [  
           { CODE: 'CREATE_NEW', NAME: this.$t('create_new') },
           { CODE: 'CONTRACT_TYPE', NAME: this.$t('contract_type') },
           { CODE: 'GET_SALARY', NAME: this.$t('get_salary') },
           { CODE: 'APPROVED_YN', NAME: this.$t('approved_yn') },
        ]
      },
      setColumnList2(){
        return [  
           { CODE: 'CREATE_NEW', NAME: this.$t('create_new') },
           { CODE: 'GET_SALARY', NAME: this.$t('get_salary') },
           { CODE: 'GET_CONTRACT_DT', NAME: this.$t('get_contract_dt') },
           { CODE: 'SIGNATURE_DT', NAME: this.$t('signature_dt') },
        ]
      },
    },


    methods: {
      // async prepareCommonData(){ 
      //   this.createHeader();
      //   await this.getDynamicData();
      // },
      async orgchanged(org_pk, org) {
        if (this.dataOrgCompany != org["TCO_COMPANY_PK"]) {
            this.dataOrgCompany = org["TCO_COMPANY_PK"];
            await this.getDynamicData();
            this.createHeader();
            this.$refs.idGrid.Clear();
        }
        this.report5 = await this._getReportList('1011030','LABOURCONTRACT', this.selectedCompany);
      },

      async bizchanged(biz) {
        this.selectedBizPLace = [...biz];
        try {
          await this.getDynamicData();
          this.createHeader();
          this.$refs.idGrid.Clear();
        } catch {}
      },

      
      async orgchanged2(org_pk, org) {
        if (this.dataOrgCompany2 != org["TCO_COMPANY_PK"]) {
            this.dataOrgCompany2 = org["TCO_COMPANY_PK"];
            await this.getDynamicData2();
            await this.createHeader2();
            this.$refs.idGrid2.Clear();
        }
      },

      async bizchanged2(biz) {
        this.selectedBizPLace2 = [...biz];
        try {
          await this.getDynamicData2();
          await this.createHeader2();
          this.$refs.idGrid2.Clear();
        } catch {}
      },

      async orgchanged3(org_pk, org) {
        if (this.dataOrgCompany3 != org["TCO_COMPANY_PK"]) {
            this.dataOrgCompany3 = org["TCO_COMPANY_PK"];
            await this.getDynamicData3();
            this.createHeader3();
            this.$refs.idGrid3.Clear();
        }
      },

      async bizchanged3(biz) {
        this.selectedBizPLace3 = [...biz];
        try {
          await this.getDynamicData3();
          this.createHeader3();
          this.$refs.idGrid3.Clear();
        } catch {}
      },

      async orgchanged4(org_pk, org) {
        if (this.dataOrgCompany4 != org["TCO_COMPANY_PK"]) {
            this.dataOrgCompany4 = org["TCO_COMPANY_PK"];
            await this.getDynamicData4();
            await this.createHeader4();
            this.$refs.idGrid4.Clear();
        }
      },

      async bizchanged4(biz) {
        this.selectedBizPLace4 = [...biz];
        try {
          await this.getDynamicData4();
          await this.createHeader4();
          this.$refs.idGrid4.Clear();
        } catch {}
      },

      async orgchanged5(org_pk, org) {
        if (this.dataOrgCompany5 != org["TCO_COMPANY_PK"]) {
            this.dataOrgCompany5 = org["TCO_COMPANY_PK"];
            await this.getDynamicData5();
            await this.createHeader5();
            this.$refs.idGrid5.Clear();
        }
      },

      async bizchanged5(biz) {
        this.selectedBizPLace5 = [...biz];
        try {
          await this.getDynamicData5();
          await this.createHeader5();
          this.$refs.idGrid5.Clear();
        } catch {}
      },

      async getDynamicData(){
        let parentCodes = [
            "HR0001", "HR0002", "HR0006", "HR0019"
        ] ;
        let listCommonCode = await this._getCommonCode2( parentCodes,  this.dataOrgCompany );
        console.log("contract list: ", listCommonCode[0])
        this.contractTypeList = listCommonCode[0];
        this.probationTypeGrid= listCommonCode[1];
        this.salaryStandard = listCommonCode[2];
        this.allowanceList = listCommonCode[3];

        this.contractTypeGrid = JSON.parse(JSON.stringify(this.contractTypeList));
        this.contractTypeList.unshift({ CODE:'ALL', NAME:this.$t("select_all") });
        let idx = this.salaryStandard.findIndex(x => x.CODE == '22');
        this.allow2Level = 'N';
      },
      

      async getDynamicData2(){
        let parentCodes = [
            "HR0001", "HR0002", "HR0006", "HR0019"
        ] ;
        let listCommonCode = await this._getCommonCode2( parentCodes,  this.dataOrgCompany2 );

        this.contractTypeList2 = listCommonCode[0];
        this.probationTypeGrid2= listCommonCode[1];
        this.salaryStandard2 = listCommonCode[2];
        this.allowanceList2 = listCommonCode[3];

        this.contractTypeGrid2 = JSON.parse(JSON.stringify(this.contractTypeList2));
        this.contractTypeList2.unshift({ CODE:'ALL', NAME:this.$t("select_all") });
        let idx = this.salaryStandard2.findIndex(x => x.CODE == '22');
        this.allow2Level2 = 'N';
      },

      async getDynamicData3(){
        let parentCodes = [
            "HR0001", "HR0002", "HR0006", "HR0019"
        ] ;
        let listCommonCode = await this._getCommonCode2( parentCodes,  this.dataOrgCompany3 );

        this.contractTypeList3 = listCommonCode[0];
        this.probationTypeGrid3= listCommonCode[1];
        this.salaryStandard3 = listCommonCode[2];
        this.allowanceList3 = listCommonCode[3];

        this.contractTypeGrid3 = JSON.parse(JSON.stringify(this.contractTypeList3));
        this.contractTypeList3.unshift({ CODE:'ALL', NAME:this.$t("select_all") });
        let idx = this.salaryStandard3.findIndex(x => x.CODE == '22');
        this.allow2Level3 = 'N';
      },

      async getDynamicData4(){
        let parentCodes = [
            "HR0001", "HR0002", "HR0006", "HR0019"
        ] ;
        let listCommonCode = await this._getCommonCode2( parentCodes,  this.dataOrgCompany4 );

        this.contractTypeList4 = listCommonCode[0];
        this.probationTypeGrid4= listCommonCode[1];
        this.salaryStandard4 = listCommonCode[2];
        this.allowanceList4 = listCommonCode[3];

        this.contractTypeGrid4 = JSON.parse(JSON.stringify(this.contractTypeList4));
        this.contractTypeList4.unshift({ CODE:'ALL', NAME:this.$t("select_all") });
        let idx = this.salaryStandard4.findIndex(x => x.CODE == '22');
        this.allow2Level4 = 'N';
      },

      async getDynamicData5(){
        let parentCodes = [
            "HR0001", "HR0002", "HR0006", "HR0019"
        ] ;
        let listCommonCode = await this._getCommonCode2( parentCodes,  this.dataOrgCompany5, false, this.selectedBizPLace5 ? this.selectedBizPLace5.join(',') : '' );

        this.contractTypeList5 = listCommonCode[0];
        this.probationTypeGrid5= listCommonCode[1];
        this.salaryStandard5 = listCommonCode[2];
        this.allowanceList5 = listCommonCode[3];

        this.contractTypeGrid5 = JSON.parse(JSON.stringify(this.contractTypeList));

        let idx = this.salaryStandard5.findIndex(x => x.CODE == '22');
        this.allow2Level5 = 'N';
      },

      createHeader(){
        this.header1 = [
                { title: ("print"),  field: "DATA",  type: "html", width: 50, fixed: true, cellsrenderer: this.myCellHTML},
                { title: ("org"),  field: "ORG_NM",  type: "", width: 200, fixed: true},
                { title: ("emp_id"),  field: "EMP_ID",  type: "", fixed: true},
                { title: ("full_name"),  field: "FULL_NAME",  type: "", width: 250},
                { title: ("join_dt"),  field: "JOIN_DT",  type: "date", editable: false},
                { title: ("contract_no"),  field: "CONTRACT_NO",  type: "", width: 150},
                { title: ("create_new"),  field: "CREATE_NEW",  type: "boolean", editable: true},
                { title: ("prob_type"),  field: "PROB_TYPE",  type: "list", editable: true, datasource: { KEY: 'CODE', VALUE:'NAME', data: this.probationTypeGrid}},
                { title: ("begin_probation"),  field: "BEGIN_PROBATION",  type: "date", editable: true},
                { title: ("end_probation"),  field: "END_PROBATION",  type: "date", editable: true},
                { title: ("contract_type"),  field: "CONTRACT_TYPE",  type: "list", editable: true, datasource: { KEY: 'CODE', VALUE:'NAME', data: this.contractTypeGrid}},
                { title: ("begin_contract"),  field: "BEGIN_CONTRACT",  type: "date", editable: true},
                { title: ("end_contract"),  field: "END_CONTRACT",  type: "date", editable: true},
                { title: ("get_salary"),  field: "GET_SALARY",  type: "boolean", editable: true},
                { title: ("basic_sal"),  field: "BASIC_SAL",  type: "", editable: true, format:"###,###,###.##"},
              ];

        let loopAllow= 1;
        if( this.allow2Level == 'Y') loopAllow =2;

        for(let i = 0; i< loopAllow; i++)
        {
          let level = (i==0 && this.allow2Level== 'Y') ? ' LV1' : ( (i==1 && this.allow2Level== 'Y')  ? ' LV2' : '');
          this.allowanceList.forEach( (x, idx) => {
            if( x.NUM1 === '1' )
            {
              this.header1.push( { title: x.NAME + level ,  field: "ALLOW_AMT"+ (idx+1) + (this.allow2Level == 'Y' && i==0 ? '_L1' :''),  type: "number", editable: true , format:"###,###,###.##", isAdditionColumn: true}, )
            }
          });
        }

        this.header1.push( { title: ("contract_times") ,  field: "CONTRACT_TIMES",  type: "", editable: false}, )
        this.header1.push( { title: ("note") ,  field: "NOTE",  type: "", editable: true}, )
        this.header1.push( { title: ("approved_yn") ,  field: "APPROVED_YN",  type: "boolean", editable: true}, )
      },

      async createHeader2(){
        let loopAllow= 1;
        if( this.allow2Level2 == 'Y') loopAllow =2;

        this.header2 = [
                { title: ("print"),  field: "DATA",  type: "html", width: 50, fixed: true, cellsrenderer: this.myCellHTML2},
                { title: ("org"),  field: "ORG_NM",  type: "", width: 200, fixed: true},
                { title: ("emp_id"),  field: "EMP_ID",  type: "", fixed: true},
                { title: ("full_name"),  field: "FULL_NAME",  type: "", width: 250},
                { title: ("join_dt"),  field: "JOIN_DT",  type: "date", editable: false},
                { title: ("contract_no"),  field: "CONTRACT_NO",  type: "", width: 150},
                { title: ("contract_type"),  field: "CONTRACT_TYPE",  type: "list", editable: true, datasource: { KEY: 'CODE', VALUE:'NAME', data: this.contractTypeGrid2}},
                { title: ("appendix_no"),  field: "APPENDIX_NO",  type: ""},
                { title: ("create_new"),  field: "CREATE_NEW",  type: "boolean", editable: true},
                { title: ("signature_dt"),  field: "SIGNATURE_DT",  type: "date", editable: true},
                { title: ("get_salary"),  field: "GET_SALARY",  type: "boolean", editable: true},
                { title: ("get_contract_dt"),  field: "GET_CONTRACT_DT",  type: "boolean", editable: true},
                { title: ("basic_sal"),  field: "BASIC_SAL",  type: "", editable: true, format:"###,###,###.##"},
        ];

        for(let i = 0; i< loopAllow; i++)
        {
          let level = (i==0 && this.allow2Level2== 'Y') ? ' LV1' : ( (i==1 && this.allow2Level2== 'Y')  ? ' LV2' : '');
          this.allowanceList2.forEach( (x, idx) => {
            if( x.NUM1 === '1' )
            {
              this.header2.push( { title: x.NAME + level ,  field: "ALLOW_AMT"+ (idx+1) + (this.allow2Level2 == 'Y' && i==0 ? '_L1' :''),  type: "number", editable: true , format:"###,###,###.##", isAdditionColumn: true}, )
            }
          });
        }

        this.header2.push( { title: ("appendix_times") ,  field: "APPENDIX_TIMES",  type: "", editable: false}, );
        this.header2.push( { title: ("approved_yn") ,  field: "APPROVED_YN",  type: "boolean", editable: true}, );
      },

      createHeader3(){
        this.header3 = [
                { title: ("org"),  field: "ORG_NM",  type: "", width: 200, fixed: true},
                { title: ("emp_id"),  field: "EMP_ID",  type: "", fixed: true},
                { title: ("full_name"),  field: "FULL_NAME",  type: "", width: 250},
                { title: ("join_dt"),  field: "JOIN_DT",  type: "date", editable: false},
                { title: ("contract_no"),  field: "CONTRACT_NO",  type: "", width: 150},
                { title: ("prob_type"),  field: "PROB_TYPE",  type: "list", editable: false, datasource: { KEY: 'CODE', VALUE:'NAME', data: this.probationTypeGrid3}},
                { title: ("begin_probation"),  field: "BEGIN_PROBATION",  type: "date", editable: false},
                { title: ("end_probation"),  field: "END_PROBATION",  type: "date", editable: false},
                { title: ("contract_type"),  field: "CONTRACT_TYPE",  type: "list", editable: false, datasource: { KEY: 'CODE', VALUE:'NAME', data: this.contractTypeGrid3}},
                { title: ("begin_contract"),  field: "BEGIN_CONTRACT",  type: "date", editable: false},
                { title: ("end_contract"),  field: "END_CONTRACT",  type: "date", editable: false},
                { title: ("basic_sal"),  field: "BASIC_SAL",  type: "", editable: false, format:"###,###,###.##"},
              ];

        let loopAllow= 1;
        if( this.allow2Level3 == 'Y') loopAllow =2;

        for(let i = 0; i< loopAllow; i++)
        {
          let level = (i==0 && this.allow2Level3== 'Y') ? ' LV1' : ( (i==1 && this.allow2Level3== 'Y')  ? ' LV2' : '');
          this.allowanceList3.forEach( (x, idx) => {
            if( x.NUM1 === '1' )
            {
              this.header3.push( { title: x.NAME + level ,  field: "ALLOW_AMT"+ (idx+1) + (this.allow2Level3 == 'Y' && i==0 ? '_L1' :''),  type: "number", editable: false , format:"###,###,###.##", isAdditionColumn: true}, )
            }
          });
        }

        this.header3.push( { title: ("contract_times") ,  field: "CONTRACT_TIMES",  type: "", editable: false}, )
        this.header3.push( { title: ("note") ,  field: "NOTE",  type: "", editable: false}, )
      },

      async createHeader4(){
        let loopAllow= 1;
        if( this.allow2Level4 == 'Y') loopAllow = 2;

        this.header4 = [
                { title: ("org"),  field: "ORG_NM",  type: "", width: 200, fixed: true},
                { title: ("emp_id"),  field: "EMP_ID",  type: "", fixed: true},
                { title: ("full_name"),  field: "FULL_NAME",  type: "", width: 250},
                { title: ("join_dt"),  field: "JOIN_DT",  type: "date", editable: false},
                { title: ("contract_no"),  field: "CONTRACT_NO",  type: "", width: 150},
                { title: ("contract_type"),  field: "CONTRACT_TYPE",  type: "list", editable: true, datasource: { KEY: 'CODE', VALUE:'NAME', data: this.contractTypeGrid4}},
                { title: ("appendix_no"),  field: "APPENDIX_NO",  type: ""},
                { title: ("signature_dt"),  field: "SIGNATURE_DT",  type: "date", editable: true},
                { title: ("basic_sal"),  field: "BASIC_SAL",  type: "", editable: true, format:"###,###,###.##"},
        ];

        for(let i = 0; i< loopAllow; i++)
        {
          let level = (i==0 && this.allow2Level4== 'Y') ? ' LV1' : ( (i==1 && this.allow2Level4== 'Y')  ? ' LV2' : '');
          this.allowanceList4.forEach( (x, idx) => {
            if( x.NUM1 === '1' )
            {
              this.header4.push( { title: x.NAME + level ,  field: "ALLOW_AMT"+ (idx+1) + (this.allow2Level4 == 'Y' && i==0 ? '_L1' :''),  type: "number", editable: true , format:"###,###,###.##", isAdditionColumn: true}, )
            }
          });
        }

        this.header4.push( { title: ("appendix_times") ,  field: "APPENDIX_TIMES",  type: "", editable: false}, )
      },

      createHeader5(){
        this.header5 = [

                { title: ("org"),  field: "ORG_NM",  type: "", width: 200, fixed: true},
                { title: ("emp_id"),  field: "EMP_ID",  type: "", fixed: true},
                { title: ("full_name"),  field: "FULL_NAME",  type: "", width: 250},
                { title: ("join_dt"),  field: "JOIN_DT",  type: "date", editable: false},
                { title: ("contract_no"),  field: "CONTRACT_NO",  type: "", width: 150},
                { title: ("prob_type"),  field: "PROB_TYPE",  type: "list", editable: false, datasource: { KEY: 'CODE', VALUE:'NAME', data: this.probationTypeGrid5}},
                { title: ("begin_probation"),  field: "BEGIN_PROBATION",  type: "date", editable: false},
                { title: ("end_probation"),  field: "END_PROBATION",  type: "date", editable: false},
                { title: ("contract_type"),  field: "CONTRACT_TYPE",  type: "list", editable: false, datasource: { KEY: 'CODE', VALUE:'NAME', data: this.contractTypeGrid5}},
                { title: ("begin_contract"),  field: "BEGIN_CONTRACT",  type: "date", editable: false},
                { title: ("end_contract"),  field: "END_CONTRACT",  type: "date", editable: false},
                { title: ("next_contract_type"),  field: "NEXT_CONTRACT_TYPE",  type: "list", editable: false, datasource: { KEY: 'CODE', VALUE:'NAME', data: this.contractTypeGrid5}},
                { title: ("basic_sal"),  field: "BASIC_SAL",  type: "", editable: false, format:"###,###,###.##"},
              ];

        let loopAllow= 1;
        if( this.allow2Level5 == 'Y') loopAllow = 2;

        for(let i = 0; i< loopAllow; i++)
        {
          let level = (i==0 && this.allow2Level5== 'Y') ? ' LV1' : ( (i==1 && this.allow2Level5== 'Y')  ? ' LV2' : '');
          this.allowanceList5.forEach( (x, idx) => {
            if( x.NUM1 === '1' )
            {
              this.header5.push( { title: x.NAME + level ,  field: "ALLOW_AMT"+ (idx+1) + (this.allow2Level5 == 'Y' && i==0 ? '_L1' :''),  type: "number", editable: false , format:"###,###,###.##", isAdditionColumn: true}, )
            }
          });
        }

        this.header5.push( { title: ("contract_times") ,  field: "CONTRACT_TIMES",  type: "", editable: false}, )
        this.header5.push( { title: ("note") ,  field: "NOTE",  type: "", editable: false}, )
      },

      myCellHTML(row, column, value, cellhtml) {
        let grid = this.$refs.idGrid.getControl();
        let rowData = grid.getrowdata(row);
        if (rowData.APPROVED_YN == 'Y' || rowData.APPROVED_YN == true) {
          if(rowData._rowstatus == 'u'){
            return "";
          }else{
            let aaa = `<div style='display: flex; flex-direction: row; flex-wrap: wrap; justify-content: center; align-items: center; align-content: center;' 
                          onclick="document.getElementById('txtLabourPK').value = '${rowData.PK}'; 
                          document.getElementById('btnPrintLabour').click();">
                          <div style='padding: 5px 25px; margin: 1px; font-weight: bold; margin-top: 3px; border-radius: 5px; color: #fff;'>
                            <svg style="color: rgb(7, 136, 39);" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-printer-fill" viewBox="0 0 16 16"> 
                              <path d="M5 1a2 2 0 0 0-2 2v1h10V3a2 2 0 0 0-2-2H5zm6 8H5a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1z" fill="#078827"></path>
                              <path d="M0 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-1v-2a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2H2a2 2 0 0 1-2-2V7zm2.5 1a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1z" fill="#078827"></path> 
                            </svg>
                          </div>
                      </div>`
            return aaa;
            
          }
        }else{
           return "";
        }
       
      },

      async printLabourApprove(){
        let pk = document.getElementById("txtLabourPK").value;
         let dso = {
          type: "grid",
          selpro: 'HR_SEL_1011030_PRINT_DATA',
          para: [pk],
        }
        const data = await this._dsoCall(dso,"select", true);
        let dataPrint = [];
        if (data) {
          if (!data[0].DATA) {
            return this.showNotification("danger", this.$t("no_data_approved_yn"), "");
          }
          dataPrint = data[0].DATA.data
          let buf = new Buffer([...dataPrint]);
           let _blob = new Blob([buf], {
            type: "application/octet-stream",
          });
          let _url = window.URL.createObjectURL(_blob);
          var tag_a = document.createElement("a");
          document.body.appendChild(tag_a);
          tag_a.style = "display: none";
          tag_a.href = _url;
          tag_a.download = data[0].FULL_NAME + "_" + data[0].EMP_ID+ ".docx";
          tag_a.click();
          window.URL.revokeObjectURL(_url);
          tag_a.remove();
          this.showNotification("success", this.$t("export_completed"), "");
        }
      },
      
      //tab 1 process===================================================================
      //================================================================================
      onSet(){
        let setValue = this.setColumnValue ;
        this.$refs.idGrid.onSet(this.selectedSetColumn, setValue);
      },

      getParameters(p_search){
        let pa = p_search;
        pa.push(this.selectedContractType);
        if (this.selectedFromDate == null) {
          this.selectedFromDate = "";
        }
        if (this.selectedToDate == null) {
          this.selectedToDate = "";
        }
        pa.push(this.selectedFromDate);
        pa.push(this.selectedToDate);
        return pa;
      },

      async onSearch(p_search) {

        this.dsoLabourContract.para = this.getParameters(p_search);
        this.$refs.idGrid.onSearch(this.dsoLabourContract);
      },
      async onSearchPrint(p_search) {

        this.dsoLabourNoCache.para = this.getParameters(p_search);
        await this.$refs.idGrid.onSearch(this.dsoLabourNoCache);
      },
      async onSearch3(p_search) {
        let pa = p_search;
        pa.push(this.selectedContractType3);
        pa.push(this.selectedFromDate3);
        pa.push(this.selectedToDate3);

        this.dsoLabourContractHis.para = pa;
        this.$refs.idGrid3.onSearch(this.dsoLabourContractHis);
      },

      onDelete(p_search){
        this.dsoLabourContract.para = this.getParameters(p_search);
        this.$refs.idGrid.onDelete(this.dsoLabourContract);
      },

      async onSave(p_search) {
        this.dsoLabourContract.para = this.getParameters(p_search);
        if(this.validateLabour())
        {
          this.$refs.idGrid.onSave(this.dsoLabourContract);
        }
      },
      async onApprove(){
        let arrList = this.$refs.idGrid.getDataSource();
        let modData = arrList.filter(q => q['_rowstatus'] == 'u');
        if (modData.length == 0) {
          this.showNotification("warning", this.$t("no_row_changes"), '');
          return;
        }
        modData = Array.isArray(modData) ? modData : [modData];
        let dsoReportList = {
          type: 'grid',
          selpro: 'sys_sel_report_mng_list_v2',
          para: ['1011030', 'idGrid', this.dataOrgCompany],
        };

        const result = await this._dsoCall(dsoReportList, 'select', false);

        if (result) {
          this.reportList = result;
        }
         
        if (modData && modData.length > 0) {
          modData.forEach(q => {
            q.APPROVED_YN = q.APPROVED_YN || q.APPROVED_YN == 'Y' ?  'Y' : 'N';
          });
          let idx = 0;
          while(idx <  modData.length ) {
            let filters = this.$refs.filter.onGetFilterParam();
            let _data = modData[idx];
            console.log(idx, _data);
            let code = _data.CONTRACT_TYPE;
            let reportInfo = this.contractTypeList.find((x) => x.CODE == code);
            let NUM10 = reportInfo.NUM10
            let pk =  this.reportList.find((x) => x.TEMPLATE_TYPE == NUM10);
            let model = {
              PK: pk.PK,
              para: this.getParameters(filters),
              data: modData,
              selected: _data.PK
            };
            const res = await this.$axios.$post("/dso/makereport2", { responseType: "blob", model: model, rtnURL: 'Y' });
            console.log(res);
            if(res) {
              let url = res;
              let blob = await fetch(url).then(r => r.blob());
              let _blob = new Blob([blob], {
                  type: "application/octet-stream",
              });
              let file=this.blobToFile(_blob,"aaaa.xlsx")
              
              let params = [
                _data.PK, //p_tes_file_pk
                _data.APPROVED_YN, //p_approve_yn
                '', //p_table_name
                '', //p_master_table
                '' //p_master_table_pk
              ];

              const fd = new FormData();
              fd.append('file', file);
              fd.append('proc', 'hr_pro_upload_contract');
              fd.append('para', JSON.stringify(params));
              const res2 = await this.$axios({ method: 'post', url: '/dso/uploadfile', data: fd });
              console.log('upload')
            }
            await this.wait(100);
            console.log('wait')
            idx++;
          }
        }
        let p_search = this.$refs.filter.onGetFilterParam();
        this.onSearch(p_search)
      },
      validateLabour(){
        let dataLabours = this.$refs.idGrid.getData();
        let b = true;
        for(let i = 0; i< dataLabours.length; i++) {
          let x = dataLabours[i];
          if(x._rowstatus =='u' &&  (x.CREATE_NEW=='Y'||x.CREATE_NEW== true  )&&  x.OLD_CONTRACT_TYPE == x.CONTRACT_TYPE ){
            this.showNotification("danger", this.$t("select_new_contract_row") + " "+(i+1), "", 3000);
            b = false;
            break;
          }
          if (x._rowstatus =='u' &&  (x.CREATE_NEW=='N'||x.CREATE_NEW== false  ) && (x.APPROVED_YN=='Y'||x.APPROVED_YN== true)) {
            this.showNotification("danger", this.$t("select_choose_approved") + " "+(i+1), "", 3000);
            b = false;
            break;
          }
        }
        return b;
      },

      //tab 2 process===================================================================
      //================================================================================
       myCellHTML2(row, column, value, cellhtml) {
        let grid = this.$refs.idGrid2.getControl();
        let rowData = grid.getrowdata(row);
        if (rowData.APPROVED_YN == 'Y' || rowData.APPROVED_YN == true) {
          if(rowData._rowstatus == 'u'){
            return "";
          }else{
            let aaa = `<div style='display: flex; flex-direction: row; flex-wrap: wrap; justify-content: center; align-items: center; align-content: center;' 
                          onclick="document.getElementById('txtLabourPK2').value = '${rowData.PK}'; 
                          document.getElementById('btnPrintLabour2').click();">
                          <div style='padding: 5px 25px; margin: 1px; font-weight: bold; margin-top: 3px; border-radius: 5px; color: #fff;'>
                            <svg style="color: rgb(7, 136, 39);" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-printer-fill" viewBox="0 0 16 16"> 
                              <path d="M5 1a2 2 0 0 0-2 2v1h10V3a2 2 0 0 0-2-2H5zm6 8H5a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1z" fill="#078827"></path>
                              <path d="M0 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-1v-2a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2H2a2 2 0 0 1-2-2V7zm2.5 1a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1z" fill="#078827"></path> 
                            </svg>
                          </div>
                      </div>`
            return aaa;
            
          }
        }else{
           return "";
        }
       
      },
      async printLabourApprove2(){
        let pk = document.getElementById("txtLabourPK").value;
         let dso = {
          type: "grid",
          selpro: 'HR_SEL_1011030_PRINT_DATA_APPENDIX',
          para: [pk],
        }
        const data = await this._dsoCall(dso,"select", true);
        let dataPrint = [];
        if (data) {
          if (!data[0].DATA) {
            return this.showNotification("danger", this.$t("no_data_approved_yn"), "");
          }
          dataPrint = data[0].DATA.data
          let buf = new Buffer([...dataPrint]);
           let _blob = new Blob([buf], {
            type: "application/octet-stream",
          });
          let _url = window.URL.createObjectURL(_blob);
          var tag_a = document.createElement("a");
          document.body.appendChild(tag_a);
          tag_a.style = "display: none";
          tag_a.href = _url;
          tag_a.download = data[0].FULL_NAME + "_" + data[0].EMP_ID+ ".docx";
          tag_a.click();
          window.URL.revokeObjectURL(_url);
          tag_a.remove();
          this.showNotification("success", this.$t("export_completed"), "");
        }
      },
      async onApprove2(){
        let arrList = this.$refs.idGrid2.getDataSource();
        let modData = arrList.filter(q => q['_rowstatus'] == 'u');
        if (modData.length == 0) {
          this.showNotification("warning", this.$t("no_row_changes"), '');
          return;
        }
        modData = Array.isArray(modData) ? modData : [modData];
        let dsoReportList = {
          type: 'grid',
          selpro: 'sys_sel_report_mng_list_v2',
          para: ['1011030', 'idGrid2', this.dataOrgCompany],
        };

        const result = await this._dsoCall(dsoReportList, 'select', false);

        if (result) {
          this.reportList = result;
        }
        let filters = this.$refs.filter.onGetFilterParam();
        if (modData) {
          for (let i = 0; i < modData.length; i++) {
            if (modData[i]) {
              
              console.log('lỗi 1');
              let code = modData[i].CONTRACT_TYPE;
              let reportInfo = this.contractTypeList.find((x) => x.CODE == code);
              let NUM10 = reportInfo.NUM10
              let pk =  this.reportList.find((x) => x.TEMPLATE_TYPE == NUM10);
              if (pk) {
                let model = {
                  PK: pk.PK,
                  para: this.getParameters(filters),
                  data: modData,
                  selected: modData[i].PK_APPENDIX
                };
                modData[i].APPROVED_YN = modData[i].APPROVED_YN || modData[i].APPROVED_YN == 'Y' ?  'Y' : 'N';

                console.log(modData[i].APPROVED_YN);
                const res = await this.$axios.$post("/dso/makereport2", { responseType: "blob", model: model, rtnURL: 'Y' });
                if(res) {
                  let url = res;
                  let blob = await fetch(url).then(r => r.blob());
                  let _blob = new Blob([blob], {
                      type: "application/octet-stream",
                  });
                  let file=this.blobToFile(_blob,"aaaa.xlsx")
                  
                  let params = [
                    modData[i].PK_APPENDIX, //p_tes_file_pk
                    modData[i].APPROVED_YN, //p_approve_yn
                    '', //p_table_name
                    '', //p_master_table
                    '' //p_master_table_pk
                  ];

                  const fd = new FormData();
                  fd.append('file', file);
                  fd.append('proc', 'hr_pro_upload_contract');
                  fd.append('para', JSON.stringify(params));
                  const res2 = await this.$axios({ method: 'post', url: '/dso/uploadfile', data: fd });
                  
                }
              }
              
            }
          }
        }
        let p_search = this.$refs.filter.onGetFilterParam();
        
        this.onSearch2(p_search)
      },
      onSet2(){
        let setValue = this.selectedSetColumn2  === 'SIGNATURE_DT' ? this.setColumnValue2.replace(/[^0-9]/g,'') : this.setColumnValue2  ;
        this.$refs.idGrid2.onSet(this.selectedSetColumn2, setValue);
      },

      getParameters2(p_search) {
        let pa = p_search;
        pa.push(this.selectedYN2);
        pa.push(this.selectedContractType2);
        pa.push(this.selectedFromDate2);``
        pa.push(this.selectedToDate2);
        return pa
      },

      async onSearch2(p_search) {
        this.dsoAppendix.para = this.getParameters2(p_search);
        this.$refs.idGrid2.onSearch(this.dsoAppendix);
        
      },

      async onSearch4(p_search) {
        let pa = p_search;
        pa.push(this.selectedYN4);
        pa.push(this.selectedContractType4);
        pa.push(this.selectedFromDate4);
        pa.push(this.selectedToDate4);

        this.dsoAppendixHis.para = pa;
        this.$refs.idGrid4.onSearch(this.dsoAppendixHis);
      },

      onDelete2(p_search){
        this.dsoAppendix.para = this.getParameters2(p_search);
        this.$refs.idGrid2.onDelete(this.dsoAppendix);
      },

      async onSave2(p_search) {
        this.dsoAppendix.para = this.getParameters2(p_search);
        this.$refs.idGrid2.onSave(this.dsoAppendix);
      },
      
      onSearch5(p_search) {
        if( !(this.selectedFromDate5 && this.selectedToDate5) ) {
          this.showNotification("warning", this.$t("please_select_period"), "", 3000 );
          return;
        }

        let pa = p_search;
        pa.push(this.selectedContractType5);
        pa.push(this.selectedFromDate5);
        pa.push(this.selectedToDate5);
        this.dsoPreparation.para = pa;
        this.$refs.idGrid5.onSearch(this.dsoPreparation);

      },

      async onReport1(reportInfo, p_search) {
        await this.print(this, reportInfo, p_search);
      },

      async onReport2(reportInfo, p_search) {
        await this.print2(this, reportInfo, p_search);
      },

      async onReport3(reportInfo, p_search) {
        await this.print3(this, reportInfo, p_search);
      },

      async onReport4(reportInfo, p_search) {
        await this.print4(this, reportInfo, p_search);
      },

      async onReport5(reportInfo, p_search) {
        await this.print5(this, reportInfo, p_search);
      },

      


    }
  }
</script>
