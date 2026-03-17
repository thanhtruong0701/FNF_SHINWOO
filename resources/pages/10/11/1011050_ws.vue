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
          selpro: 'hr_sel_1011050_children_ws',
          updpro: 'hr_upd_1011050_children_ws',
          elname:[
            "_rowstatus", 'PK', 'THR_EMP_PK', 'FULL_NAME', 'BIRTH_DT', 'BIRTH_PLACE', 'ADDRESS', 'TELEPHONE', 'JOB', "PER_ID", "BIRTH_CER_NO", "BIRTH_CER_BOOK" , "CHILD_START_DT", 'CHILD_END_DT'
          ],
          requirecol:[
            'FULL_NAME'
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
                { title: ("birth_dt"),  field: "BIRTH_DT",  type: "date" , editable: true},
                { title: ("birth_place"),  field: "BIRTH_PLACE",  type: "", editable: true},
                { title: ("address"),  field: "ADDRESS",  type: "", editable: true},
                { title: ("telephone"),  field: "TELEPHONE",  type: "", editable: true},
                { title: ("job"),  field: "JOB",  type: "", editable: true},
                { title: ("per_id"),  field: "PER_ID",  type: "", editable: true},

                { title: ("birth_cer_no"),  field: "BIRTH_CER_NO",  type: "", editable: true},
                { title: ("birth_cer_book"),  field: "BIRTH_CER_BOOK",  type: "", editable: true},
                { title: ("child_start_dt"),  field: "CHILD_START_DT",  type: "date", editable: true},
                { title: ("child_end_dt"),  field: "CHILD_END_DT",  type: "date", editable: true},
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
