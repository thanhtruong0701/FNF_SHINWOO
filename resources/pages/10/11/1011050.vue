<template>
  <v-container fluid class="px-0 pt-0">
      <v-row align="center" class="px-2">
        <hr-basic-filter 
          :records="rowNum" :isProcess="isProcessing"
          @onsearch="onSearch" @onsave="onSave" @onadd="onSelectEmployee" @ondelete="onDelete"
          @orgchanged="orgchanged"
        ></hr-basic-filter>
      </v-row>

      <BaseGridView :headertype="1" ref='idGrid'
        :editable="true" :multiselect='true'
        :gridfilter='true' :height="limitHeight - 45 "
        :header="header1" @rownum="setRowNum" 
        @cell-changed="cellChanged" @row-updated="cellChanged"

        :id="'idGrid'"  :customTables="['THR_FAMILY']" :menu_cd="'1011050'"  
        allow-save-custom
      ></BaseGridView>
    <employee-dialog ref="employeeDialog" @closeEmployeeDialog="employeeDialog = false" @callBack="onAdd" :multiSelectMode="true"></employee-dialog>
    <!-- <common-code-dialog ref="commoncode"  @returnData="callbackGridDialog" :multiSelectMode="false" :parentcode='parentCode' :filterDatas='filterCommon' :clearable="true"></common-code-dialog> -->
  </v-container>  
</template> 






<script>
  import HRBasicGrid from '@/components/part/10/controls/hr_grid.vue';
  import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';
  import EmployeeDialog from '@/components/part/10/controls/hr_employee_dialog.vue';

  import commonDialog from '@/components/dialog/CommonCodeDialog';

  export default {
    layout: 'default',
    middleware: 'user',

    components: { 
      'hr-grid' :HRBasicGrid ,
      'hr-basic-filter' :HRBasicFilter ,
      'employee-dialog':EmployeeDialog,
      'common-code-dialog' : commonDialog
    },

    data: () => ({
      employeeDialog: false,
      commonCodeDialog:false,
      relationList:[],//HR0024
      header1:[],
      rowNum:0,
      selectedCompany:null,

      workingDataRow:'',
      parentCode:'',

      filterDatas:[],
      filterCommon:[],

      dso: {
          type: 'grid',
          selpro: 'hr_sel_1011050_grid_relation',
          updpro: 'hr_upd_1011050_grid_relation',
          elname:[
            "_rowstatus", 'PK', 'THR_EMP_PK', 'FULL_NAME', 'RELATION', 'BIRTH_DT', 'BIRTH_PLACE', 'ADDRESS', 'TELEPHONE', 'JOB', 'SALARY', 'DEPEND_FLAG', 'START_DT', 'END_DT',
            "PER_ID", "NATION_ID", "CITY_ID", "WARD_ID", "DISTRICT_ID", "TAX_NO_RELATIVE", "BIRTH_CER_NO", "BIRTH_CER_BOOK" 
          ],
          requirecol:[
            'FULL_NAME', 'RELATION'
          ]
        },

      reportjs: null,

    }),

    computed:
    {
      user: function()
      {
          return this.$store.getters["auth/user"];
      },
      limitHeight() { return  this.windowHeight - 260 },
     
    },

    created() {
      this.reportjs = require("./js/1011050.js");
      if(!!this.reportjs) {
          Object.assign(this, this.reportjs.default);
      }
    },


   
    methods: {
      async orgchanged(org_pk, org){
        if( this.selectedCompany != org["TCO_COMPANY_PK"] ) {
          this.selectedCompany = org["TCO_COMPANY_PK"];

          let parentCodes = [
              "HR0024", "HR0009", "HR0203", "HR0204", "HR0205"
          ] ;

          let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompany  );
          this.relationList = listCommonCode[0];

          this.header1 = [
                { title: ("organization"),  field: "ORGANIZATION",  type: "", width: 200, fixed:true},
                { title: ("emp_id"),  field: "EMP_ID",  type: "", fixed:true},
                { title: ("emp_name"),  field: "EMP_NAME",  type: "", fixed:true},
                { title: ("full_name"),  field: "FULL_NAME",  type: "", width: 150, editable: true, fixed:true},
                { title: ("relation"),  field: "RELATION",  type: "list", editable: true, width: 150, datasource: { KEY: 'CODE', VALUE:'NAME', data: this.relationList}},
                { title: ("birth_dt"),  field: "BIRTH_DT",  type: "date" , editable: true},
                { title: ("birth_place"),  field: "BIRTH_PLACE",  type: "", editable: true},
                { title: ("address"),  field: "ADDRESS",  type: "", editable: true},
                { title: ("telephone"),  field: "TELEPHONE",  type: "", editable: true},
                { title: ("job"),  field: "JOB",  type: "", editable: true},
                //{ title: ("salary"),  field: "SALARY",  type: "", editable: true},
                { title: ("depend_flag"),  field: "DEPEND_FLAG",  type: "boolean", editable: true},
                { title: ("start_dt"),  field: "START_DT",  type: "date" , editable: true},
                { title: ("end_dt"),  field: "END_DT",  type: "date" , editable: true},
                { title: ("per_id"),  field: "PER_ID",  type: "", editable: true},
                 { title: ("tax_no_relative"),  field: "TAX_NO_RELATIVE",  type: "", editable: true},
                // { title: ("birth_cer_no"),  field: "BIRTH_CER_NO",  type: "", editable: true},
                // { title: ("birth_cer_book"),  field: "BIRTH_CER_BOOK",  type: "", editable: true},
                // { title: ("nation_id"),  field: "NATION_ID",  type: "popup" , editable: true, width: 130},
                // { title: ("city_id"),  field: "CITY_ID",  type: "popup" , editable: true, width: 130},
                // { title: ("district_id"),  field: "DISTRICT_ID",  type: "popup" , editable: true, width: 130},
                // { title: ("ward_id"),  field: "WARD_ID",  type: "popup" , editable: true, width: 130},
                

              ];

          this.$refs.idGrid.Clear();
        }
      },

      async onSearch(p_search) {

        let pa = p_search;
        this.dso.para = pa;
        this.$refs.idGrid.onSearch(this.dso);
      },


      onSelectEmployee(){
        this.$refs.employeeDialog.dialogIsShow = true
      },

      /*

      openGridDialog(data){

        this.workingDataRow = data;
        if(this.workingDataRow.column.dataField ==='NATION_ID')
        {

          this.parentCode = 'HR0009';
          this.filterCommon = null;
        }
        if(this.workingDataRow.column.dataField ==='CITY_ID')
        {

          this.parentCode = 'HR0203';
          this.filterCommon = null;
        }
        if(this.workingDataRow.column.dataField ==='DISTRICT_ID')
        {

          this.parentCode = 'HR0204';
          this.filterCommon = [{  col:"VAL5", val: this.workingDataRow.data.CITY_ID   }];
        }
        if(this.workingDataRow.column.dataField ==='WARD_ID')
        {

          this.parentCode = 'HR0205';
          this.filterCommon = [{  col:"VAL5", val: this.workingDataRow.data.DISTRICT_ID   }];
        }


        this.$refs.commoncode.dialogIsShow = true;

      },

      

      */
      //callbackGridDialog(data){
        //this.$refs.idGrid.changeValue(data === null || data === undefined ? '' : data.CODE, this.workingDataRow.column.dataField, this.workingDataRow.data.PK, true);
      //},

      onAdd(datas){
        if(datas && !Array.isArray(datas))
        {
          const selectedData = datas;

          let newRow = {
              PK: 0,
              THR_EMP_PK: selectedData.PK,
              ORGANIZATION: selectedData.ORG_NM,
              EMP_ID: selectedData.EMP_ID,
              EMP_NAME: selectedData.FULL_NAME,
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
              PK: 0,
              THR_EMP_PK: selectedData.PK,
              ORGANIZATION: selectedData.ORG_NM,
              EMP_ID: selectedData.EMP_ID,
              EMP_NAME: selectedData.FULL_NAME,
              _rowstatus: 'i'
            };

            this.$refs.idGrid.onAdd(newRow);
          });
        }
      },

      onDelete(p_search){
        let pa = p_search;
        this.dso.para = pa;
        this.$refs.idGrid.onDelete(this.dso);
      },

      async onSave(p_search) {
        let pa = p_search;
        this.dso.para = pa;
        this.$refs.idGrid.onSave(this.dso);

      },
     
      setRowNum(value){
        this.rowNum = value;
      },

      cellChanged(args, rowData) { 
        this.cellChangedCustom(this, args, rowData)
      }
    } 


  }
</script>
