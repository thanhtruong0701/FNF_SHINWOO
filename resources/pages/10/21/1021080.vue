<template>
  <v-container fluid class="px-0 pt-0 font-weight-bold">

    <v-row align="center" class="px-2 py-2" no-gutters>
        <v-col cols="12" lg="3" class="px-1">
          <HROrg :lstData="lstOrg" v-model="selectedOrg" @orgchanged="orgchanged"></HROrg>
        </v-col>
        <v-col cols="12" lg="3">
            <v-row no-gutters>
                <v-col cols="12" lg="6" class="px-1">
                    <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('department_type')" :lstData="orgTypeList" v-model="selectedOrgType"> </BaseSelect>
                </v-col>
                <v-col cols="12" lg="6" class="px-1">
                    <BaseSelect  :outlined="true" item-value="PK" item-text="TEXT" :label="$t('word_group')" :lstData="wordGroupList" v-model="selectedWordGroup"> </BaseSelect>
                </v-col>
            </v-row>
        </v-col>
        <v-col cols="12" lg="3" class="px-1">
            <BaseSelect  :outlined="true" item-value="PK" item-text="TEXT" :label="$t('word_shift')" :lstData="workShiftList" v-model="selectedWorkShift"> </BaseSelect>
        </v-col>
        <v-col cols="12" lg="3" class="px-1">
          <v-row no-gutters>
            <v-spacer></v-spacer>
            <BaseButton btn_type="default" icon_type="search" :btn_text="$t('search')" @onclick="onSearch" />
            <BaseButton btn_type="default" icon_type="save" :btn_text="$t('save')"    @onclick="onSave" />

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
                    <BaseDatePicker start  v-model="selectedFrom" outlined  :label="$t('from_date')" :clearable="false"></BaseDatePicker>
                </v-col>
                <v-col cols="12" lg="6" class="px-1">
                    <BaseDatePicker default  v-model="selectedTo" outlined  :label="$t('to_date')" :clearable="false"></BaseDatePicker>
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
  export default {
    layout: 'default',
    middleware: 'user',

    components: {
      HROrg,

    },

    data: () => ({
      employeeDialog: false,
      commonCodeDialog:false,

      selectedCompany: null,
      lstOrg:[],
      wordGroupList:[],
      workShiftList:[],
      nationList:[],
      statusList:[],
      orgTypeList:[],
      report:[],
      selectedReport:'',
      selectedOrg:null,
      selectedWordGroup:'ALL',
      selectedNation: 'ALL',
      searchText:'',
      selectedStatus: 'A',
      selectedOrgType:'ALL',
      selectedWorkShift:'ALL',
      selectedFrom:'',
      selectedTo:'',
      header1:[],
      button1:[ 'search','save'],
      dso : {
        type: 'grid',
        selpro: 'HR_SEL_1021080_WORKING_RATE',
        updpro: 'HR_UPD_1021080_WORKING_RATE',
        elname: [
        "_rowstatus", "EMP_ID" ,"WT_RATE" ,"OT_RATE" ,"NT_RATE" ,"NT2_RATE" ,"NT3_RATE" ,"HT_RATE", "WT_PK"
        ],  
      }
    }),

  

    created() {
      this.createHeader();
      let reportjs = require("./js/1021080.js");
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

      },
      async createHeader() {
        this.lstOrg = await this._getOrgByUser(this.user.PK);
        this.prepareCommonData();
      },
      
      async orgchanged(org_pk, org){
        if( this.selectedCompany != org["TCO_COMPANY_PK"] ) {
          this.selectedCompany = org["TCO_COMPANY_PK"];
        }

         // this.selectedCompany = this.user.TCO_COMPANY_PK;
          
          this.wordGroupList = await this._getWorkGroup(this.selectedCompany);
          this.workShiftList = await this._getWorkShift(this.selectedCompany);
          this.report = await this._getReportList('1021080','', this.selectedCompany);
          this.wordGroupList.unshift({ PK:'ALL', TEXT:this.$t("select_all") });
          this.workShiftList.unshift({ PK:'ALL', TEXT:this.$t("select_all") });
          let parentCodes = [
             "HR0009","HR0022", "COEO0030",

          ] ;
          let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompany);
          this.nationList = listCommonCode[0];
          this.statusList = listCommonCode[1];
          this.orgTypeList = listCommonCode[2];

          this.nationList.unshift({ CODE:'ALL', NAME:this.$t("select_all") });
          this.statusList.unshift({ CODE:'ALL', NAME:this.$t("select_all") });
          this.orgTypeList.unshift({ CODE:'ALL', NAME:this.$t("select_all") });
          this.header1 = [
            { title: ("tco_org_pk") , field:"ORG_NM"            , editable: false  , type: "", width: 150},
            { title: ("emp_id")     , field:"EMP_ID"            , editable: false  , type: "" ,width: 100},
            { title: ("full_name")  , field:"FULL_NAME"         , editable: false  , type: "", width: 200},
            { title: ("work_shift") , field:"REMARK"            , editable: false  , type: "", width: 200},
            { title: ("work_date")  , field:"WORK_DT"           , editable: false  , type: "date",  width: 100},
            { title: ("wt")         , field:"WT"                , editable: false  , type: "number", width: 100, format: "###,###,###.##"},
            { title: ("wt_rate")    , field:"WT_RATE"           , editable: true   , type: "number", width: 100,  format: "###,###,###.##"},
            { title: ("ot")         , field:"OT"                , editable: false  , type: "number", width: 100, format: "###,###,###.##"},
            { title: ("ot_rate")    , field:"OT_RATE"           , editable: true   , type: "number", width: 100,  format: "###,###,###.##"},
            { title: ("nt")         , field:"NT"                , editable: false  , type: "number", width: 100, format: "###,###,###.##"},
            { title: ("nt_rate")    , field:"NT_RATE"           , editable: true   , type: "number", width: 100,  format: "###,###,###.##" },
            { title: ("nt2")        , field:"NT2"               , editable: false  , type: "number", width: 100, format: "###,###,###.##"},
            { title: ("nt2_rate")   , field:"NT2_RATE"          , editable: true   , type: "number", width: 100, format: "###,###,###.##" },
            { title: ("nt3")        , field:"NT3"               , editable: false  , type: "number", width: 100, format: "###,###,###.##"},
            { title: ("nt3_rate")   , field:"NT3_RATE"          , editable: true   , type: "number", width: 100,  format: "###,###,###.##"},
            { title: ("ht")         , field:"HT"                , editable: false  , type: "number", width: 100, format: "###,###,###.##"},
            { title: ("ht_rate")    , field:"HT_RATE"           , editable: true   , type: "number", width: 100, format: "###,###,###.##" },
            { title: ("wt_pk")      , field:"WT_PK"             , editable: false  , type: ""      , width: 150, hidden: true,},


        
          ]
          
        // }
      },
      
      onSearch(){
        let pa = [this.selectedOrg, this.selectedOrgType, this.selectedWorkShift, this.selectedWordGroup, this.selectedNation, this.selectedStatus, this.selectedFrom, this.selectedTo, this.searchText];
        this.dso.para = pa;
        this.$refs.idGrid.onSearch(this.dso);
      },
      async onSave() {
        let pa = [this.selectedOrg, this.selectedOrgType, this.selectedWorkShift, this.selectedWordGroup, this.selectedNation, this.selectedStatus, this.selectedFrom, this.selectedTo, this.searchText];
        this.dso.para = pa;
        await this.$refs.idGrid.onSave(this.dso);
      },
      async onReport() {
        let pa = [this.selectedOrg, this.selectedOrgType, this.selectedWorkShift, this.selectedWordGroup, this.selectedNation, this.selectedStatus, this.selectedFrom, this.selectedTo, this.searchText];
        let reportInfo = this.report.find((x) => x.CODE === this.selectedReport);
        await this.print(this, reportInfo, pa);
      },
      
    }
  }
</script>
