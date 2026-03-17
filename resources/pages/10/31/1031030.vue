<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">

    <v-row align="center" class="px-2">
      <hr-basic-filter  ref="filter"
        :records="rowNum" :isRecords="false"
        @onsearch="onSearch" @onsave="onSave" @onadd="onSelectEmployee" @ondelete="onDelete"
        @orgchanged="orgchanged"
      ></hr-basic-filter>
    </v-row>



    <v-row class="px-4 py-1" justify="center" align="center">
      <v-col cols="12" lg="3" class="py-1 px-1">
        <BaseSelect :outlined="true"   item-value="CODE" item-text="NAME" :label="$t('adj_type')" :lstData="adjustTypeList" v-model="selectedAdjust" > </BaseSelect>
      </v-col>

      <v-col cols="12" lg="3" class="px-0 py-1">
        <v-row no-gutters >
          <v-col cols="12" lg="6" class="px-1 ">
              <BaseDatePicker start  v-model="selectedFromDate" outlined  :label="$t('from_dt')"  class="px-0"></BaseDatePicker>
          </v-col>
          <v-col cols="12" lg="6" class="px-1 ">
              <BaseDatePicker end v-model="selectedToDate" outlined  :label="$t('to_dt')"  class="px-0"></BaseDatePicker>
          </v-col>
        </v-row>
      </v-col>

      <v-col cols="12" lg="3" class="px-0 py-1">
        <v-row no-gutters >
          <v-col cols="12" lg="6" class="px-1 ">
            <BaseSelect :outlined="true"   item-value="CODE" item-text="NAME" :label="$t('set_data')" :lstData="setColumnList" v-model="selectedSetColumn" > </BaseSelect>
          </v-col>
          <v-col cols="12" lg="6" class="px-1 ">
            <table style="width:100%; height:100%" cellspacing="0" cellpadding="0">
              <tr>
                <td>
                  <BaseDatePicker null v-model="setColumnValue" outlined  :label="$t('set_value')"  class="px-0" v-if="selectedSetColumn === 'ADJ_DT'"></BaseDatePicker>
                  <BaseInput :outlined="true"    dense hide-details  :label="$t('set_value')" v-model="setColumnValue" v-else-if="selectedSetColumn === 'ADJ_AMT' || selectedSetColumn === 'NOTE'" ></BaseInput>
                  <BaseSelect :outlined="true"  v-else item-value="CODE" item-text="NAME" :label="$t('set_value')" :lstData="selectedSetColumn === 'MONEY_KIND' ? moneykindList : ( selectedSetColumn === 'ADJ_TYPE' ? adjustTypeGrid : ynList)" v-model="setColumnValue" > </BaseSelect>
                </td>
                <td style="width: 15px"><BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" @onclick="onSet" v-bind:disabled.sync="isProcessing" /></td>
              </tr>
            </table>
              
          </v-col>
        </v-row>
      </v-col>

      <v-col cols="12" lg="3" class="px-0 py-1">
        <v-row no-gutters>
          <v-spacer></v-spacer>
          <BaseButton btn_type="default" icon_type="attachment"  :btn_text="$t('import_from_excel')" @onclick="onImport" v-bind:disabled.sync="isProcessing"/>
        </v-row>
         <!-- <hr-import :label="$t('import_adjust')" 
                      :tempfile="'report/10/30/standard/tmp_1030030_import_adjust.xlsx'"
                      :proc="'HR_IMP_1030030_ADJUST_SALARY'"
                      :start_row="3"
                      :add_param="imp_add_param"
                      :validate="imp_validate"
          ></hr-import> -->
       
      </v-col>
    </v-row>


     <BaseGridView ref='idGrid' :headertype="1"
        :editable="true" :multiselect='true'
        :gridfilter='true' :height="limitHeight - 45 "
        :header="header1" @rownum="setRowNum" 
         :showaggregates="true" :showstatusbar="true"
      ></BaseGridView>

    <employee-dialog ref="employeeDialog" @closeEmployeeDialog="employeeDialog = false" @callBackData="onAdd" :multiSelectMode="true"></employee-dialog>

    <HRImportDialog ref="popupImport" :title="'import_salary_adjustment'"
      search-pro="HR_PRO_1030030_ADJUST_SEARCH" delete-pro="HR_PRO_1030030_ADJUST_DELETE"
      import-pro="HR_IMP_1030030_ADJUST_NEW" :import-para="['INDEX','EMP_ID','FULL_NAME','ADJ_TYPE','ADJ_AMT','ADJ_DT','MONEY_KIND','CAL_TAX_YN','NOTE']"
      validate-pro="HR_IMP_1030030_ADJUST_VALIDATE" :validate-para="['INDEX', 'EMP_ID','FULL_NAME','ADJ_TYPE','ADJ_AMT','ADJ_DT','MONEY_KIND','CAL_TAX_YN','NOTE']"
      :duplicate-para="['EMP_ID','ADJ_TYPE','ADJ_AMT','ADJ_DT','MONEY_KIND','CAL_TAX_YN']"
      field-row="3" start-row="4" sequence-yn="Y"
      template="report/10/31/standard/tmp_1031030_import_adjust.xlsx"
      :prepareCommonData="prepareCommonDataImport"
      @callback="callbackImport"
    ></HRImportDialog>

</v-container>  
</template> 






<script>

  
  import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';
  import EmployeeDialog from '@/components/dialog/EmployeeDialog';

  import HRImport from '@/components/part/10/controls/hr_import.vue';
  import HRImportDialog from '@/components/part/10/controls/hr_import_dialog.vue';
  export default {
    layout: 'default',
    middleware: 'user',

    components: { 
      'hr-basic-filter' :HRBasicFilter ,
      'employee-dialog':EmployeeDialog,
      'hr-import' :HRImport ,
      HRImportDialog
    },

    data: () => ({
      dataOrgCompany:null,
      selectedTab: undefined,
      employeeDialog: false,
      menu:false,
      menu2:false,
      menu3:false,
      selectedFromDate:null,
      selectedToDate: null,
      
      selectedSetColumn:'ADJ_DT',
      setColumnValue:'',

      
      adjustTypeList:[],//HR0034
      adjustTypeGrid:[],//HR0034
      moneykindList:[], //HR0040
      ynList:[
       
      ],

      selectedAdjust:'ALL',
     

      //search tab 1
      companyList:[],
      rowNum:0,
      header1:[],
    
      gridAddPk:0,
      
      //import
      imp_validate: "",
      imp_add_param: [],

      dso : {
          type: 'grid',
          selpro: 'hr_sel_1030030_salary_adjust',
          updpro: 'hr_upd_1030030_salary_adjust',
          elname:[
            "_rowstatus", 'PK', 'THR_EMP_PK', 'FULL_NAME', 'ADJ_DT', 'ADJ_TYPE', 'ADJ_AMT', 'MONEY_KIND', 'CAL_TAX_YN', 'NOTE'
          ],
          requirecol:[
            'ADJ_DT', 'ADJ_TYPE', 'ADJ_AMT', 'MONEY_KIND'
          ]
        }
    }),

    watch:{
      selectedSetColumn(value){
        if(value)
        {
           this.setColumnValue="";
        }
      },
      selectedAdjust(value){
        if(!value || value === "ALL" ) {
          this.imp_validate = "please_select_adjust_type_to_import";
        } else {
          this.imp_validate = "";
          this.imp_add_param = [value];
        }
      }
    },

    created() {
      this.selectedCompany = this.user.TCO_COMPANY_PK;
      
      //this.createHeader();
    },



    computed:
    {
      user: function()
      {
        return this.$store.getters["auth/user"];
      },
      limitHeight() { return this.windowHeight - 220 },
      buttonCustom2(){
        return [
          { name: "Create", action: 'CREATE' },
          { name: "Delete", action: 'DELETE' }
        ]
      },
      setColumnList(){
        return [  
          { CODE: 'ADJ_DT', NAME: this.$t('adj_dt') },
          { CODE: 'ADJ_TYPE', NAME: this.$t('adj_type') },
          { CODE: 'ADJ_AMT', NAME: this.$t('adj_amt') },
          { CODE: 'MONEY_KIND', NAME: this.$t('money_kind') },
          { CODE: 'CAL_TAX_YN', NAME: this.$t('cal_tax_yn') },
          { CODE: 'NOTE', NAME: this.$t('note') }
        ]
      },
    },


    methods: {

      async orgchanged(org_pk, org){
        if( this.dataOrgCompany != org["TCO_COMPANY_PK"] ) {
          this.dataOrgCompany = org["TCO_COMPANY_PK"];
          await this.createHeader();
          this.$refs.idGrid.Clear();
        }
      },

      async prepareCommonData(){

        let parentCodes = [
            "HR0034", "HR0040"
        ] ;

        let listCommonCode = await this._getCommonCode2( parentCodes,  this.dataOrgCompany , true);

        this.adjustTypeGrid = listCommonCode[0];
        this.moneykindList = listCommonCode[1];

        this.adjustTypeList = JSON.parse(JSON.stringify(this.adjustTypeGrid));
        this.adjustTypeList.unshift({ CODE:'ALL', NAME:this.$t("select_all") });

        this.ynList = [
           { CODE: true, NAME: this.$t('yes') },
          { CODE: false, NAME: this.$t('no') },
        ];

        this.imp_validate = "please_select_adjust_type_to_import";
      },

      async createHeader(){

        await this.prepareCommonData();

        this.header1 = [
          { title: ("org"),  field: "ORG_NM",  type: "", width: 200},
          { title: ("emp_id"),  field: "EMP_ID",  type: ""},
          { title: ("full_name"),  field: "FULL_NAME",  type: "", width: 250},
          { title: ("left_date"),  field: "LEFT_DT",  type: "date"},
          { title: ("adj_dt"),  field: "ADJ_DT",  type: "date", editable: true},
          { title: ("adj_type"),  field: "ADJ_TYPE",  type: "list", editable: true, width: 250, datasource: { KEY: 'CODE', VALUE:'NAME', data: this.adjustTypeGrid}},
          { title: ("adj_amt"),  field: "ADJ_AMT",  type: "", editable: true, format:"###,###,###.##", summaryType:'sum'} ,
          { title: ("money_kind"),  field: "MONEY_KIND",  type: "list", editable: true, datasource: { KEY: 'CODE', VALUE:'NAME', data: this.moneykindList}},
          { title: ("cal_tax_yn"),  field: "CAL_TAX_YN",  type: "boolean", editable: true},
          { title: ("note"),  field: "NOTE",  type: "", width: 300, editable: true},
        ];
      },

      prepareCommonDataImport(){
        let _header = [
          { title: ("emp_id"),  field: "EMP_ID",  type: ""},
          { title: ("full_name"),  field: "FULL_NAME",  type: "", width: 250},
          { title: ("adj_type"),  field: "ADJ_TYPE",  type: "list", editable: false, width: 100, datasource: { KEY: 'CODE', VALUE:'NAME', data: this.adjustTypeGrid}},
          { title: ("adj_dt"),  field: "ADJ_DT",  type: "date", editable: false},
          { title: ("adj_amt"),  field: "ADJ_AMT",  type: "", editable: false, format:"###,###,###.##"} ,
          { title: ("money_kind"),  field: "MONEY_KIND",  type: "list", editable: false, datasource: { KEY: 'CODE', VALUE:'NAME', data: this.moneykindList}},
          { title: ("cal_tax_yn"),  field: "CAL_TAX_YN",  type: "", editable: false},
          { title: ("note"),  field: "NOTE",  type: "", width: 300, editable: false},

          { title: ("_"), field: "THR_EMP_PK", visible: false, type: "" , editable: false },
        ];

        return {
          header: _header
        };
      },

      

      setRowNum(value){
        this.rowNum = value;
      },




      //tab 1 process===================================================================
      //================================================================================
      async onSearch(p_search) {

        let pa = p_search;
        pa.push(this.selectedAdjust);
        pa.push(this.selectedFromDate);
        pa.push(this.selectedToDate);
        this.dso.para = pa

        this.$refs.idGrid.onSearch(this.dso);
      },

      onSet(){
        let setValue = this.setColumnValue ;
        this.$refs.idGrid.onSet(this.selectedSetColumn, setValue);
      },

      onSelectEmployee(){
        this.$refs.employeeDialog.dialogIsShow = true
      },

      onAdd(datas){
        if(datas && !Array.isArray(datas))
        {
          const selectedData = datas;

          let newRow = {
            PK: this.gridAddPk--,
            THR_EMP_PK: selectedData.PK,
            ORG_NM: selectedData.ORG_NM,
            EMP_ID: selectedData.EMP_ID,
            FULL_NAME: selectedData.FULL_NAME,
            _rowstatus: 'i'
          };

          this.$refs.idGrid.onAdd(newRow);
        }
        else
        {
          // xu ly array
          datas.forEach(x => {
            const selectedData = x;

            let newRow = {
              PK: this.gridAddPk--,
              THR_EMP_PK: selectedData.PK,
              ORG_NM: selectedData.ORG_NM,
              EMP_ID: selectedData.EMP_ID,
              FULL_NAME: selectedData.FULL_NAME,
              _rowstatus: 'i'
            };

            this.$refs.idGrid.onAdd(newRow);
          });
        }
      },

      onDelete(p_search){
        let pa = p_search;
        pa.push(this.selectedAdjust);
        pa.push(this.selectedFromDate);
        pa.push(this.selectedToDate);

        this.dso.para = pa;

        this.$refs.idGrid.onDelete(this.dso);
      },

      async onSave(p_search) {
        let pa = p_search;
        pa.push(this.selectedAdjust);
        pa.push(this.selectedFromDate);
        pa.push(this.selectedToDate);

        this.dso.para = pa;

        this.$refs.idGrid.onSave(this.dso);

      },


      onImport(){
        this.$refs.popupImport.dialogIsShow = true;
      },

      callbackImport(seq) {
        setTimeout(() => {
          this.onSearch( this.$refs.filter.onGetFilterParam() )
        }, 500);
        
      },

    }
  }
</script>
