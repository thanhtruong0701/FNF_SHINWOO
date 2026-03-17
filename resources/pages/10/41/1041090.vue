<template>
  <v-container fluid class="px-0 pt-0 font-weight-bold">

    <v-row align="center" class="px-2 py-2" no-gutters>
        <v-col cols="12" lg="3" class="px-1">
          <HROrg :lstData="lstOrg" v-model="selectedOrg" @orgchanged="orgchanged"></HROrg>
        </v-col>
        <v-col cols="12" lg="3" class="px-1">
          <BaseSelect  :outlined="true" item-value="PK" item-text="TEXT" :label="$t('word_group')" :lstData="wordGroupList" v-model="selectedWordGroup"> </BaseSelect>
        </v-col>
        <v-col cols="12" lg="3" class="px-1">
            <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('kind')" :lstData="wordKindList" v-model="selectedWordKind"> </BaseSelect>
        </v-col>
        <v-col cols="12" lg="3" class="text-right">
          <v-row no-gutters>
            <v-spacer></v-spacer>
            <BaseButton btn_type="default" icon_type="search" :btn_text="$t('search')" @onclick="onSearch" />
          </v-row>
        </v-col>
    </v-row>

    <v-row align="center" class="px-2 py-2" no-gutters>
      <v-col cols="3" >
        <v-row no-gutters>
          <v-col cols="12" lg="6" class="px-1">
            <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('nation')" :lstData="nationList" v-model="selectedNation" > </BaseSelect>
          </v-col>
            <v-col cols="12" lg="6" class="px-1">
            <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('status')" :lstData="statusList" v-model="selectedStatus"> </BaseSelect>
          </v-col>
        </v-row>
      </v-col> 
      <v-col cols="3" >
        <v-row no-gutters>
          <v-col cols="12" lg="6" class="px-1">
            <BaseDatePicker default month v-model="selectedFromMonth" outlined  :label="$t('from_month')" :clearable="false"></BaseDatePicker>
          </v-col>
          <v-col cols="12" lg="6" class="px-1">
            <BaseDatePicker default month v-model="selectedToMonth" outlined  :label="$t('to_month')" :clearable="false"></BaseDatePicker>
          </v-col>
        </v-row>
      </v-col>
      <v-col cols="3" class="px-1">
        <BaseInput :outlined="true" :clearable="false"  :label="$t('name_id')" v-model="searchText" @keyPressEnter="onSearch"  ></BaseInput>     
      </v-col>  
      <v-col cols="3" > 
        <v-row no-gutters class="d-flex align-center ">
          <v-col cols="12" lg="10" class="px-1">
              <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('report_list')" :lstData="report" v-model="selectedReport" class="d-flex justify-start pl-1 pr-2 py-1"> </BaseSelect>
          </v-col>
          <v-col cols="12" lg="2" class="px-1">
              <BaseButton btn_type="icon" icon_type="excel" :btn_text="$t('print')" @onclick="onReport" v-bind:disabled.sync="isProcessing"  class="d-flex justify-end px-1 py-1"/>
          </v-col>
        </v-row> 
      </v-col>
    </v-row>

    <v-row align="center" class="px-2 py-2" no-gutters>
      <BaseGridView ref='idGrid' :headertype="1"
        :editable="true" :multiselect='true'
        :height="limitHeight"
        :header="header1"
      ></BaseGridView>
    </v-row>

  </v-container>  
</template>






<script>



    import HROrg from '@/components/part/10/controls/hr_organization.vue';
    import EmployeeDialog from '@/components/dialog/EmployeeDialog';

   import commonDialog from '@/components/dialog/CommonCodeDialog';
  export default {
    layout: 'default',
    middleware: 'user',

    components: {
      HROrg,
      'employee-dialog':EmployeeDialog,
      'common-code-dialog' : commonDialog
    },

    data: () => ({
      employeeDialog: false,
      commonCodeDialog:false,

      selectedCompany: null,
      lstOrg:[],
      wordGroupList:[],
      wordKindList:[],
      nationList:[],
      statusList:[],
      relationList:[],
      resetList:[],
      filterDatas:[],
      filterCommon:[],
      report:[],
      selectedReport:'',
      selectedOrg:null,
      selectedWordGroup:'ALL',
      selectedWordKind:'ALL',
      selectedNation: 'ALL',
      searchText:'',
      selectedStatus: 'A',
      selectedFromMonth:'',
      selectedToMonth:'',
      workingDataRow:'',
      parentCode:'',

      header1:[],
      button1:[ 'search'],
      dso: {
				type: 'grid',
				selpro: 'HR_SEL_1041090_INS_ENENTS',
			
			}
    }),

  

    created() {
      this.createHeader();
      let reportjs = require("./js/1041090.js");
      if(!!reportjs) {
          Object.assign(this, reportjs.default);
      }
    },



    computed:
    {
      user: function () {
        return this.$store.getters["auth/user"];
      },
      limitHeight() { return this.windowHeight - 260 },
      
    },

   
    methods: {

      async prepareCommonData() {
        this.lstOrg = await this._getOrgByUser(this.user.PK);
      },
      async createHeader() {
        this.prepareCommonData();
      },
      
      async orgchanged(org_pk, org){
        if( this.selectedCompany != org["TCO_COMPANY_PK"] ) {
          this.selectedCompany = org["TCO_COMPANY_PK"];
        }
        this.wordGroupList = await this._getWorkGroup(this.selectedCompany);
        this.report = await this._getReportList('1041090', '', this.selectedCompany);
        this.wordGroupList.unshift({ PK:'ALL', TEXT:this.$t("select_all") });
        let parentCodes = [
            "HR0009","HR0022", "HR0017", "HR0024", "HR0041"
        ] ;
        let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompany);
        this.nationList = listCommonCode[0];
        this.statusList = listCommonCode[1];
        this.relationList= listCommonCode[3];
        this.wordKindList= listCommonCode[4];
        this.nationList.unshift({ CODE:'ALL', NAME:this.$t("select_all") });
        this.wordKindList.unshift({ CODE:'ALL', NAME:this.$t("select_all") });
        this.header1 = [
          { title: ("organization"), field: "ORG_NM", editable: false, type: "", width: 150, fixed: true },
          { title: ("emp_id"), field: "EMP_ID", editable: false, type: "", width: 100, fixed: true },
          { title: ("full_name"), field: "FULL_NAME", editable: false, type: "", width: 150 },
          { title: ("join_date"), field: "JOIN_DT", editable: false, type: "date", width: 150 },
          { title: ("ins_month"), field: "THANG_BC", editable: false, type: "", width: 150 },
          { title: ("ins_kind"), field: "LOAI_BH", editable: false, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.wordKindList }, width: 150 },
          { title: ("basic_salary"), field: "BASIC_SALARY", editable: false, type: "", width: 150, format: "###,###,###.##"},
          { title: ("ins_salary"), field: "INS_SALARY", editable: false, type: "", width: 150, format: "###,###,###.##" },
        ]
          
        // }
      },

      getParameter(){
        let pa = [this.selectedOrg, this.selectedWordGroup, this.selectedWordKind, this.selectedNation, this.selectedStatus,this.selectedFromMonth, this.selectedToMonth, this.searchText];
        return pa;
      },

      onSearch(){
        this.dso.para = this.getParameter();
        this.$refs.idGrid.onSearch(this.dso, false);
      },

      async onReport() {
        let reportInfo = this.report.find(x => x.CODE === this.selectedReport);
        let param = this.getParameter();
        await this.print(this, reportInfo, param);
      },
      
    }
  }
</script>
