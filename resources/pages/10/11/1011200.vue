<template>
  <v-container fluid class="px-0 pt-0 font-weight-bold">

    <v-row align="center" class="px-2 py-2" no-gutters>
        <v-col cols="12" lg="3" class="px-1">
          <HROrg :lstData="lstOrg" v-model="selectedOrg" @orgchanged="orgchanged"></HROrg>
        </v-col>
        <v-col cols="12" lg="3" class="px-1">
          <BaseSelect  :outlined="true" item-value="PK" item-text="TEXT" :label="$t('word_group')" :lstData="wordGroupList" v-model="selectedWordGroup"> </BaseSelect>
        </v-col>
        <v-col cols="12" lg="3" >
          <v-row no-gutters>
            <v-col cols="12" lg="6" class="px-1">
              <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('nation')" :lstData="nationList" v-model="selectedNation" > </BaseSelect>
            </v-col>
             <v-col cols="12" lg="6" class="px-1">
              <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('status')" :lstData="statusList" v-model="selectedStatus"> </BaseSelect>
            </v-col>
          </v-row>
        </v-col>
        <v-col cols="12" lg="3" class="text-right">
          <v-row no-gutters>
            <v-spacer></v-spacer>
            <BaseButton btn_type="default" icon_type="search" :btn_text="$t('search')" @onclick="onSearch" />
            <BaseButton btn_type="default" icon_type="save" :btn_text="$t('save')"    @onclick="onSave" />

          </v-row>
        </v-col>
    </v-row>

    <v-row align="center" class="px-2 py-2" no-gutters>
      <v-col cols="3" class="px-1">
        <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('employee_type')" :lstData="employeeTypeList" v-model="selectedEmployeeType"> </BaseSelect>
      </v-col>
      <v-col cols="3" class="px-1">
        <BaseInput :outlined="true" :clearable="false"  :label="$t('name_id')" v-model="searchText" @keyPressEnter="onSearch"  ></BaseInput>     
      </v-col>  
      <v-col cols="3" >
        <v-row no-gutters>
          <v-col cols="10" class="px-1">
            <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('reset')" :lstData="resetList" v-model="selectedClear"> </BaseSelect>
          </v-col>
          <v-col cols="2" class="px-1">
            <BaseButton btn_type="icon" icon_type="clear" :btn_text="$t('clear')" @onclick="onClear" />
          </v-col>
        </v-row>     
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
        @cellClick="openGridDialog"
      ></BaseGridView>
    </v-row>

 <!-- <employee-dialog ref="employeeDialog" @closeEmployeeDialog="employeeDialog = false" @returnEmployeeInfo="onAdd" :multiSelectMode="true"></employee-dialog> -->
    <common-code-dialog ref="commoncode"  @returnData="callbackGridDialog" :multiSelectMode="false" :parentcode="parentCode" :filterDatas='filterCommon' :clearable="true"></common-code-dialog>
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
      nationList:[],
      statusList:[],
      employeeTypeList:[],
      relationList:[],
      resetList:[],
      filterDatas:[],
      filterCommon:[],
      report:[],
      selectedReport:'',
      selectedOrg:null,
      selectedWordGroup:'ALL',
      selectedEmployeeType: 'ALL',
      selectedNation: 'ALL',
      searchText:'',
      selectedStatus: 'A',
      selectedClear:'ALL',
      workingDataRow:'',
      parentCode:'',

      header1:[],
      button1:[ 'search','save'],
      dso : {
          type: 'grid',
          selpro: 'HR_SEL_1011200_EMPADDRESS',
          updpro: 'HR_UPD_1011200_EMPADDRESS',
          elname: [
          "_rowstatus", "PK" ,"PERMANENT_ADDR" ,"PER_ADDR_CITY" ,"PER_ADDR_DISTRICT" ,"PER_ADDR_WARD" ,"PER_ADDR_NO" ,"PRESENT_ADDR"
          ,"CUR_ADDR_CITY" ,"CUR_ADDR_DISTRICT" ,"CUR_ADDR_WARD" ,"CUR_ADDR_NO" ,"PLACE_BIRTH_ADDR" ,"BIRTH_ADDR_CITY" ,"BIRTH_ADDR_DISTRICT"
          ,"BIRTH_ADDR_WARD" ,"BIRTH_ADDR_NO" ,"FAMILY_BOOK_ADDR" ,"FAMILY_BOOK_ADDR_CITY" ,"FAMILY_BOOK_ADDR_DISTRICT","FAMILY_BOOK_ADDR_WARD" 
          ,"FAMILY_BOOK_NO" ,"HOUSE_YN" ,"HOUSE_NM" ,"FAMILY_BOOK_RELATION" ,"FAMILY_BOOK_ADDR_VILLAGE" 

          ],
      }
    }),

  

    created() {
      this.createHeader();
      this.reportjs = require("./js/1011200.js");
      if(!!this.reportjs) {
        Object.assign(this, this.reportjs.default);
      }
    },



    computed:
    {
      user: function () {
        return this.$store.getters["auth/user"];
      },
      limitHeight() {return this.windowHeight - 250 },
      
    },

   
    methods: {

      async prepareCommonData() {
          this.orgchanged();
      },
      async createHeader() {
        this.prepareCommonData();
      },
      
      async orgchanged(org_pk, org){
        // if( this.selectedCompany != org["TCO_COMPANY_PK"] ) {
        //   this.selectedCompany = org["TCO_COMPANY_PK"];

          this.selectedCompany = this.user.TCO_COMPANY_PK;
          this.lstOrg = await this._getOrgByUser(this.user.PK);
          this.wordGroupList = await this._getWorkGroup(this.selectedCompany);
          this.report = await this._getReportList('1011200','', this.selectedCompany);
          this.wordGroupList.unshift({ PK:'ALL', TEXT:this.$t("select_all") });
          let parentCodes = [
              "HR0009","HR0022", "HR0017", "HR0024",

          ] ;
          let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompany);
          this.nationList = listCommonCode[0];
          this.statusList = listCommonCode[1];
          this.employeeTypeList = listCommonCode[2];
          this.relationList= listCommonCode[3];

          this.nationList.unshift({ CODE:'ALL', NAME:this.$t("select_all") });
          this.employeeTypeList.unshift({ CODE:'ALL', NAME:this.$t("select_all") });
          this.resetList = [
              { CODE: 'ALL', NAME: this.$t('reset_all') },
              { CODE: 'PER_ADDR_CITY', NAME: this.$t('per_province') },
              { CODE: 'PER_ADDR_DISTRICT', NAME: this.$t('per_district') },
              { CODE: 'PER_ADDR_WARD', NAME: this.$t('per_ward') },
              { CODE: 'CUR_ADDR_CITY', NAME: this.$t('temprovince') },
              { CODE: 'CUR_ADDR_DISTRICT', NAME: this.$t('tem_dis') },
              { CODE: 'CUR_ADDR_WARD', NAME: this.$t('tem_ward') },
              { CODE: 'BIRTH_ADDR_CITY', NAME: this.$t('birth_province') },
              { CODE: 'BIRTH_ADDR_DISTRICT', NAME: this.$t('birth_dis') },
              { CODE: 'BIRTH_ADDR_WARD', NAME: this.$t('family_book_city') },
              { CODE: 'FAMILY_BOOK_ADDR_CITY', NAME: this.$t('birth_province') },
              { CODE: 'FAMILY_BOOK_ADDR_DISTRICT', NAME: this.$t('family_book_dis') },
              { CODE: 'FAMILY_BOOK_ADDR_WARD', NAME: this.$t('family_book_ward') },
          ]

          this.header1 = [
            { title: ("tco_org_pk"     ) , field:"TCO_ORG_PK"       , editable: false  , type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.lstOrg}, width: 200},
            { title: ("emp_id"         ) , field:"EMP_ID"           , editable: false  , type: ""},
            { title: ("full_name"      ) , field:"FULL_NAME"        , editable: false  , type: "", width: 200},
            { title: ("join_dt"        ) , field:"JOIN_DT"          , editable: false  , type: ""},
            { title: ("premanet_addr"  ) , field:"PERMANENT_ADDR"       , editable: true  , type: "", width: 200},

            { title: ("per_province_code"  ) , field:"PER_ADDR_CITY"           , editable: true  , type: "popup", width: 0,  hidden: true,},
            { title: ("per_province"  ) , field:"PER_ADDR_CITY_NM"           , editable: true  , type: "popup", width: 170 },    
            { title: ("per_district_code") , field:"PER_ADDR_DISTRICT"        , editable: true  , type: "popup", width: 0, hidden: true,},
            { title: ("per_district"  ) , field:"PER_ADDR_DISTRICT_NM"           , editable: true  , type: "popup", width: 170 }, 
            { title: ("per_ward_code"        ) , field:"PER_ADDR_WARD"          , editable: true  , type: "popup", width: 0,hidden: true,},
            { title: ("per_ward"  ) , field:"PER_ADDR_WARD_NM"           , editable: true  , type: "popup", width: 170 }, 

            { title: ("per_no"        ) , field:"PER_ADDR_NO"          , editable: true  , type: ""},
            { title: ("temporary_addr"        ) , field:"PRESENT_ADDR"          , editable: true  , type: ""},

            { title: ("temprovince"        ) , field:"CUR_ADDR_CITY"          , editable: true  , type: "popup",  hidden: true},
            { title: ("temprovince_nm"  ) , field:"CUR_ADDR_CITY_NM"           , editable: true  , type: "popup", width: 170 },
            { title: ("tem_dis"        ) , field:"CUR_ADDR_DISTRICT"          , editable: true  , type: "popup",  hidden: true},
            { title: ("tem_dis_nm"  ) , field:"CUR_ADDR_DISTRICT_NM"           , editable: true  , type: "popup", width: 170 },
            { title: ("tem_ward"        ) , field:"CUR_ADDR_WARD"          , editable: true  , type: "popup",  hidden: true},
            { title: ("tem_ward_nm"  ) , field:"CUR_ADDR_WARD_NM"           , editable: true  , type: "popup", width: 170 },

            { title: ("tem_no"        ) , field:"CUR_ADDR_NO"          , editable: true  , type: ""},
            { title: ("birth_place_addr"        ) , field:"PLACE_BIRTH_ADDR"          , editable: false  , type: ""},

            { title: ("birth_province"        ) , field:"BIRTH_ADDR_CITY "          , editable: true  , type: "popup",  hidden: true},
            { title: ("birth_province_nm"  ) , field:"BIRTH_ADDR_CITY_NM"           , editable: true  , type: "popup", width: 170 },
            { title: ("birth_dis"        ) , field:"BIRTH_ADDR_DISTRICT"          , editable: true  , type: "",  hidden: true},
            { title: ("birth_dis_nm"  ) , field:"BIRTH_ADDR_DISTRICT_NM"           , editable: true  , type: "popup", width: 170 },
            { title: ("birth_ward"        ) , field:"BIRTH_ADDR_WARD"          , editable: true  , type: "popup",  hidden: true},
            { title: ("birth_ward_nm"  ) , field:"BIRTH_ADDR_WARD_NM"           , editable: true  , type: "popup", width: 170 },
            
            { title: ("birth_no"        ) , field:"BIRTH_ADDR_NO"          , editable: true  , type: ""},
            { title: ("health_yn"        ) , field:"HEALTH_YN"          , editable: true  , type: "boolean"},
            { title: ("householder"        ) , field:"HOUSE_YN"          , editable: true  , type: "boolean"},
            { title: ("householder_nm"        ) , field:"HOUSE_NM"          , editable: true  , type: ""},
            { title: ("family_book_no"        ) , field:"FAMILY_BOOK_NO"          , editable: true  , type: ""},
            { title: ("family_book_kind"        ) , field:"FAMILY_BOOK_KIND"          , editable: true  , type: ""},
            { title: ("relation_e"        ) , field:"FAMILY_BOOK_RELATION"          , editable: true  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.relationList}, width: 100},

            { title: ("family_book_city"          ) , field:"FAMILY_BOOK_ADDR_CITY"          , editable: true  , type: "popup",  hidden: true},
            { title: ("family_book_city_nm"  ) , field:"FAMILY_BOOK_ADDR_CITY_NN"           , editable: true  , type: "popup", width: 170 },
            { title: ("family_book_dis"            ) , field:"FAMILY_BOOK_ADDR_DISTRICT"          , editable: true  , type: "popup",  hidden: true},
            { title: ("family_book_dis_nm"  ) , field:"FAMILY_BOOK_ADDR_DISTRICT_NM"           , editable: true  , type: "popup", width: 170 },
            { title: ("family_book_ward"           ) , field:"FAMILY_BOOK_ADDR_WARD"          , editable: true  , type: "popup",  hidden: true},
            { title: ("family_book_ward_nm"  ) , field:"FAMILY_BOOK_ADDR_WARD_NM"           , editable: true  , type: "popup", width: 170 },


            { title: ("family_book_village"        ) , field:"FAMILY_BOOK_ADDR_VILLAGE"          , editable: false  , type: ""},
          ]
          
        // }
      },
      
      onSearch(){
        let pa = [this.selectedOrg, this.selectedWordGroup, this.selectedNation, this.selectedStatus, this.selectedEmployeeType, this.searchText];
        this.dso.para = pa;
        this.$refs.idGrid.onSearch(this.dso);
      },
      async onSave() {
        let pa = [this.selectedOrg, this.selectedWordGroup, this.selectedNation, this.selectedStatus, this.selectedEmployeeType, this.searchText];
        this.dso.para = pa;
        await this.$refs.idGrid.onSave(this.dso);
      },
      async onReport() {
        let pa = [this.selectedOrg, this.selectedWordGroup, this.selectedNation, this.selectedStatus, this.selectedEmployeeType, this.searchText];
        let reportInfo = this.report.find((x) => x.CODE === this.selectedReport);
        await this.print(this, reportInfo, pa);
      },
      openGridDialog(data){
        this.workingDataRow = data;
        if(this.workingDataRow.column.columntype === 'popup' ){
          if(this.workingDataRow.column.datafield ==='PER_ADDR_CITY_NM'){

            this.parentCode = 'HR0203';
            this.filterCommon = null;

          }
          if(this.workingDataRow.column.datafield ==='PER_ADDR_DISTRICT_NM'){

            this.parentCode = 'HR0204';
            this.filterCommon = [{  col:"VAL5", val: this.workingDataRow.data.PER_ADDR_CITY   }];

          }
          if(this.workingDataRow.column.datafield ==='PER_ADDR_WARD_NM'){

            this.parentCode = 'HR0205';
            this.filterCommon = [{  col:"VAL5", val: this.workingDataRow.data.PER_ADDR_DISTRICT   }];

          }

          
          if(this.workingDataRow.column.datafield ==='CUR_ADDR_CITY_NM')
          {

            this.parentCode = 'HR0203';
            this.filterCommon = null;
          }
          if(this.workingDataRow.column.datafield ==='CUR_ADDR_DISTRICT_NM')
          {

            this.parentCode = 'HR0204';
            this.filterCommon = [{  col:"VAL5", val: this.workingDataRow.data.CUR_ADDR_CITY   }];
          }
          if(this.workingDataRow.column.datafield ==='CUR_ADDR_WARD_NM')
          {

            this.parentCode = 'HR0205';
            this.filterCommon = [{  col:"VAL5", val: this.workingDataRow.data.CUR_ADDR_DISTRICT   }];
          }


          if(this.workingDataRow.column.datafield ==='BIRTH_ADDR_CITY_NM')
          {

            this.parentCode = 'HR0203';
            this.filterCommon = null;
          }
          if(this.workingDataRow.column.datafield ==='BIRTH_ADDR_DISTRICT_NM')
          {

            this.parentCode = 'HR0204';
            this.filterCommon = [{  col:"VAL5", val: this.workingDataRow.data.BIRTH_ADDR_CITY}];
          }
          if(this.workingDataRow.column.datafield ==='BIRTH_ADDR_WARD_NM')
          {

            this.parentCode = 'HR0205';
            this.filterCommon = [{  col:"VAL5", val: this.workingDataRow.data.BIRTH_ADDR_DISTRICT}];
          }
        

          if(this.workingDataRow.column.datafield ==='FAMILY_BOOK_ADDR_CITY_NM')
          {

            this.parentCode = 'HR0203';
            this.filterCommon = null;
          }
          if(this.workingDataRow.column.datafield ==='FAMILY_BOOK_ADDR_DISTRICT_NM')
          {

            this.parentCode = 'HR0204';
            this.filterCommon = [{  col:"VAL5", val: this.workingDataRow.data.FAMILY_BOOK_ADDR_CITY}];
          }
          if(this.workingDataRow.column.datafield ==='FAMILY_BOOK_ADDR_WARD_NM')
          {

            this.parentCode = 'HR0205';
            this.filterCommon = [{  col:"VAL5", val: this.workingDataRow.data.FAMILY_BOOK_ADDR_DISTRICT}];
          }

          this.$refs.commoncode.dialogIsShow = true;
        } 
      },
      callbackGridDialog(data){

        let setValue1 = data.CODE ;
        let setValue2 = data.NAME ;
        if(this.workingDataRow.column.datafield ==='PER_ADDR_CITY_NM'){

          this.$refs.idGrid.onSet("PER_ADDR_CITY", setValue1);
          this.$refs.idGrid.onSet(this.workingDataRow.column.datafield, setValue2);

        }else if(this.workingDataRow.column.datafield ==='PER_ADDR_DISTRICT_NM'){

          this.$refs.idGrid.onSet("PER_ADDR_DISTRICT", setValue1);
          this.$refs.idGrid.onSet(this.workingDataRow.column.datafield, setValue2);

        } else if(this.workingDataRow.column.datafield ==='PER_ADDR_WARD_NM'){

          this.$refs.idGrid.onSet("PER_ADDR_WARD", setValue1);
          this.$refs.idGrid.onSet(this.workingDataRow.column.datafield, setValue2);

        }else if(this.workingDataRow.column.datafield ==='CUR_ADDR_CITY_NM'){

          this.$refs.idGrid.onSet("CUR_ADDR_CITY", setValue1);
          this.$refs.idGrid.onSet(this.workingDataRow.column.datafield, setValue2);

        }else if(this.workingDataRow.column.datafield ==='CUR_ADDR_DISTRICT_NM'){

          this.$refs.idGrid.onSet("CUR_ADDR_DISTRICT", setValue1);
          this.$refs.idGrid.onSet(this.workingDataRow.column.datafield, setValue2);

        } else if(this.workingDataRow.column.datafield ==='CUR_ADDR_WARD_NM'){

          this.$refs.idGrid.onSet("CUR_ADDR_WARD", setValue1);
          this.$refs.idGrid.onSet(this.workingDataRow.column.datafield, setValue2);

        }else if(this.workingDataRow.column.datafield ==='BIRTH_ADDR_CITY_NM'){

          this.$refs.idGrid.onSet("BIRTH_ADDR_CITY", setValue1);
          this.$refs.idGrid.onSet(this.workingDataRow.column.datafield, setValue2);

        }else if(this.workingDataRow.column.datafield ==='BIRTH_ADDR_DISTRICT_NM'){

          this.$refs.idGrid.onSet("BIRTH_ADDR_DISTRICT", setValue1);
          this.$refs.idGrid.onSet(this.workingDataRow.column.datafield, setValue2);

        } else if(this.workingDataRow.column.datafield ==='BIRTH_ADDR_WARD_NM'){

          this.$refs.idGrid.onSet("BIRTH_ADDR_WARD", setValue1);
          this.$refs.idGrid.onSet(this.workingDataRow.column.datafield, setValue2);

        } else if(this.workingDataRow.column.datafield ==='FAMILY_BOOK_ADDR_CITY_NM'){

          this.$refs.idGrid.onSet("FAMILY_BOOK_ADDR_CITY", setValue1);
          this.$refs.idGrid.onSet(this.workingDataRow.column.datafield, setValue2);

        }else if(this.workingDataRow.column.datafield ==='BIRTH_ADDR_DISTRICT_NM'){

          this.$refs.idGrid.onSet("BIRTH_ADDR_DISTRICT", setValue1);
          this.$refs.idGrid.onSet(this.workingDataRow.column.datafield, setValue2);

        } else if(this.workingDataRow.column.datafield ==='FAMILY_BOOK_ADDR_WARD_NM'){

          this.$refs.idGrid.onSet("FAMILY_BOOK_ADDR_WARD", setValue1);
          this.$refs.idGrid.onSet(this.workingDataRow.column.datafield, setValue2);

        } 

      },
      onAdd(){

      },
      
      onClear(){
          if (this.selectedClear === 'ALL') {
            for (let i = 1; i < this.resetList.length; i++) {
              this.$refs.idGrid.onSet(this.resetList[i].CODE+"_NM", "");
              this.$refs.idGrid.onSet(this.resetList[i].CODE, "");
              
            }
          }else{
              this.$refs.idGrid.onSet(this.selectedClear+"_NM", "");
              this.$refs.idGrid.onSet(this.selectedClear, "");
          }

      },
    }
  }
</script>
