<template>
  <v-container fluid class="px-0 pt-0" >

    <v-row align="center" class="px-2">
      <hr-basic-filter 
        :records="rowNum" :isRecords="false"
        @onsearch="onSearch" @onsave="onSave"  @ondelete="onDelete" :buttons="['save','delete', 'search']"
        @orgchanged="orgchanged"
      ></hr-basic-filter>
    </v-row>

    <v-row class="px-4 py-1" justify="center" align="center" >
        <v-col cols="12" lg="3" class="py-1 px-1">
          <BaseSelect :outlined="true"   item-value="CODE" item-text="NAME" :label="$t('allowance')" :lstData="allowList" v-model="selectedAllow" > </BaseSelect>
        </v-col>

        <v-col cols="12" lg="3" class="px-1 py-1">
          <BaseDatePicker default month v-model="selectedMonth" outlined  :label="$t('work_mon')"  class="px-0"></BaseDatePicker>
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
                        <BaseInput :outlined="true"  :label="$t('set_data')" v-model="setColumnValue"  number v-if="selectedSetColumn === 'AMOUNT' " ></BaseInput>
                        <BaseSelect :outlined="true"   item-value="CODE" item-text="NAME" :label="$t('set_data')" :lstData="byHandList" v-model="setColumnValue" v-else > </BaseSelect>
                    </td>
                    <td style="width: 15px"><BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" @onclick="onSet" v-bind:disabled.sync="isProcessing" /></td>
                  </tr>
                </table>
               
              </v-col>
          </v-row>
        </v-col>

        
        <v-col cols="12" lg="3" class="py-1 px-1">
          <v-row no-gutters>
            <v-spacer></v-spacer>
            <BaseButton btn_type="default" icon_type="attachment"  :btn_text="$t('import_from_excel')" @onclick="onImport" v-bind:disabled.sync="isProcessing"/>
          </v-row>
          <!-- <hr-import :label="$t('import_adjust')" 
                      :tempfile="'report/10/30/standard/tmp_1030070_import_unfix.xlsx'"
                      :proc="'HR_IMP_1030070_IMPORT_UNFIX'"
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
    ></BaseGridView>



    <HRImportDialog ref="popupImport" :title="'import_unfix_allowance'" search-by="month"
      search-pro="HR_PRO_1031070_UNFIX_SEARCH" delete-pro="HR_PRO_1031070_UNFIX_DELETE"
      import-pro="HR_IMP_1031070_UNFIX_NEW" :import-para="['INDEX','EMP_ID','FULL_NAME','WORK_MON','ALLOWANCE_KIND','AMOUNT','NOTE']"
      validate-pro="HR_IMP_1031070_UNFIX_VALIDATE" :validate-para="['INDEX','EMP_ID','FULL_NAME','WORK_MON','ALLOWANCE_KIND','AMOUNT','NOTE']"
      :duplicate-para="['EMP_ID','WORK_MON','ALLOWANCE_KIND' ]"
      field-row="3" start-row="4" sequence-yn="Y"
      template="report/10/31/standard/tmp_1031070_import_unfix.xlsx"
      :prepareCommonData="prepareCommonDataImport"
      @callback="callbackImport"
    ></HRImportDialog>

</v-container>  
</template> 






<script>

  
  import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';
  import HRImport from '@/components/part/10/controls/hr_import.vue';
  import HRImportDialog from '@/components/part/10/controls/hr_import_dialog.vue';

  export default {
    layout: 'default',
    middleware: 'user',

    components: { 
      'hr-basic-filter' :HRBasicFilter ,
      'hr-import' :HRImport ,
      HRImportDialog
    },

    data: () => ({
      dataOrgCompany:null,
      
      selectedSetColumn:'AMOUNT',
      setColumnValue:'',

      
      adjustTypeList:[],//HR0034
      adjustTypeGrid:[],//HR0034
      moneykindList:[], //HR0040

      selectedAllow:'ALL',
     

      //search tab 1
      companyList:[],
      rowNum:0,
      header1:[],
    
      gridAddPk:0,

      selectedMonth:null,
      allowList:[],
      allowListGrid:[],
      byHandList:[],

      //import
      imp_validate: "",
      imp_add_param: [],

      dso: {
        type: 'grid',
        selpro: 'hr_sel_1030070_allowance',
        updpro: 'hr_upd_1030070_allowance',
        elname:[
          "_rowstatus", 'PK', 'THR_EMP_PK', 'WORK_MON', 'ALLOWANCE_KIND', 'AMOUNT', 'BYHAND_YN', 'NOTE'
        ],
      }
    }),

    watch:{
      selectedSetColumn(value){
        if(value)
        {
           this.setColumnValue="";
        }
      },

      selectedAllow(value){
        if(!value || value === "ALL" ) {
          this.imp_validate = "please_select_allowance_type_to_import";
        } else {
          this.imp_validate = "";
          this.imp_add_param = [value, this.selectedMonth];
        }
      },

      selectedMonth(value){
        if(!this.selectedAllow || this.selectedAllow === "ALL" ) {
          this.imp_validate = "please_select_allowance_type_to_import";
        } else {
          this.imp_validate = "";
          this.imp_add_param = [this.selectedAllow, value];
        }
      },
      
    },

    created() {
      this.prepareCommonData();
    },



    computed:
    {
      user: function()
      {
        return this.$store.getters["auth/user"];
      },
      limitHeight() { return this.windowHeight - 200 },
     
      setColumnList(){
        return [  
          { CODE: 'AMOUNT', NAME: this.$t('amount') },
          { CODE: 'BYHAND_YN', NAME: this.$t('byhand_yn') },
        ]
      },
    },

    

    methods: {

      async prepareCommonData(){
        this.byHandList = [
            {CODE: 'Y', NAME: this.$t('yes')},
            {CODE: 'N', NAME: this.$t('no')},
        ]

      },

      async orgchanged(org_pk, org){
        if( this.dataOrgCompany != org["TCO_COMPANY_PK"] ) {
          this.dataOrgCompany = org["TCO_COMPANY_PK"];

          let parentCodes = [  "HR0035"  ] ;
          let listCommonCode = await this._getCommonCode2( parentCodes,  this.dataOrgCompany, true  );

          this.allowList = listCommonCode[0] ? listCommonCode[0] : [];
          this.allowListGrid = this.allowList && this.allowList.length > 0 ? [...this.allowList] : [];
          this.allowList.unshift({ CODE:'ALL', NAME:this.$t("select_all") });

          this.header1 = [
              { title: ("org"),  field: "ORG_NM",  type: "", width: 200},
              { title: ("emp_id"),  field: "EMP_ID",  type: ""},
              { title: ("full_name"),  field: "FULL_NAME",  type: "", width: 250},
              { title: ("allowance_kind"),  field: "ALLOWANCE_KIND",  type: "list", editable: false, width: 250, datasource: { KEY: 'CODE', VALUE:'NAME', data: this.allowListGrid}},
              { title: ("amount"),  field: "AMOUNT",  type: "", editable: true, format:"###,###,###.##", width: 150},
              { title: ("byhand_yn"),  field: "BYHAND_YN",  type: "boolean", editable: true},
              { title: ("remark"),  field: "NOTE",  type: "", width: 500, editable: true},
          ];

          if(this.selectedAllow == "ALL") this.imp_validate = "please_select_allowance_type_to_import";

          this.$refs.idGrid.Clear();
        }
      },  
      
      prepareCommonDataImport(){

        let _header = [
          { title: ("emp_id"),  field: "EMP_ID",  type: ""},
          { title: ("full_name"),  field: "FULL_NAME",  type: "", width: 250},
          { title: ("work_mon"),  field: "WORK_MON",  type: "month"},
          { title: ("allowance_kind"),  field: "ALLOWANCE_KIND",  type: "list", width: 150, datasource: { KEY: 'CODE', VALUE:'NAME', data: this.allowListGrid}},
          { title: ("amount"),  field: "AMOUNT",  type: "", format:"###,###,###.##", width: 150},
          { title: ("remark"),  field: "NOTE",  type: "", width: 250},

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
      getParameters(p_search) {
        let pa = p_search;
        pa.push(this.selectedAllow);
        pa.push(this.selectedMonth);
        return pa;
      },

      async onSearch(p_search) {
        this.dso.para  = this.getParameters(p_search);
        this.$refs.idGrid.onSearch(this.dso);
      },

      onSet(){
        if( this.selectedSetColumn === 'AMOUNT' && isNaN(this.setColumnValue) ) {
            this.showNotification("danger", this.$t("please_input_number"), "", this.POPUP_ERROR_DELAY);
        }
        this.$refs.idGrid.onSet(this.selectedSetColumn, this.setColumnValue);
      },
      
      onDelete(p_search){
        this.dso.para  = this.getParameters(p_search);
        this.$refs.idGrid.onSetAll("WORK_MON", this.selectedMonth, false);
        this.$refs.idGrid.onDelete(this.dso);
      },

      async onSave(p_search) {
        this.dso.para  = this.getParameters(p_search);
        this.$refs.idGrid.onSetAll("WORK_MON", this.selectedMonth, false);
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
